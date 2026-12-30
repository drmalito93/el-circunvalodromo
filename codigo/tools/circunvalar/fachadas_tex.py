"""Dibujos de las fachadas: edificios (cuatro tipos por seis materiales, y otros ocho para los medidos), casas (once acabados), locales y sus ventanas de noche.

Los edificios miden 12 m de ancho por 9 m de alto (tres pisos) y las casas 12 x 3 m (un piso); casan por los cuatro lados. Las
paredes salen de fotos de superficies con licencia CC0 (Poly Haven, public/ground). Cada dibujo tiene ademas un
relieve: que tan hondo esta cada punto, donde hay vidrio y que ventana es. El juego lo usa para hundir los vanos, darles
sombra con el sol del momento y reflejar el cielo (ver relief en src/circunvalar/materials.js). El relieve depende
solo del tipo, no del material, y lo mismo las luces de noche.
Materiales de edificio, vistos en las fotos: L ladrillo naranja, O ladrillo oscuro, A ladrillo ocre, B panete blanco,
G concreto o piedra gris, R panete rosado, C ladrillo pardo, W panete blanco nuevo.
"""
import functools
import pathlib

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

FOTOS = pathlib.Path(__file__).resolve().parents[2] / 'public/ground'
ANCHO, S = 12., 2048   # metros y pixeles de trabajo
FRENTE, HONDO = .06, 1.2   # la pared va 6 cm detras de lo mas salido; 1,2 m es el fondo maximo del relieve
MATERIALES = dict(L=((197, 138, 110), 'ladrillo'), O=((154, 104, 86), 'ladrillo'), A=((208, 164, 136), 'ladrillo'),
                  B=((208, 206, 199), 'panete'), G=((122, 121, 118), 'placa'), R=((190, 146, 138), 'panete'), C=((150, 134, 116), 'ladrillo'), W=((246, 246, 242), 'panete'))
MARCO = dict(L=(58, 54, 52), O=(150, 148, 142), A=(48, 46, 45), B=(70, 72, 75), G=(38, 39, 41), R=(205, 203, 198), C=(44, 43, 42), W=(150, 152, 154))
# Casas: pared, acabado, zocalo, puertas.
CASAS = dict(
    ladr=((180, 118, 90), 'ladrillo', (150, 146, 138), (92, 92, 90)), blanca=((214, 211, 203), 'panete', (126, 124, 118), (104, 70, 46)),
    ocre=((202, 168, 104), 'panete', (134, 76, 52), (112, 66, 42)), azul=((112, 140, 162), 'panete', (206, 204, 198), (58, 78, 96)),
    rosa=((186, 134, 134), 'panete', (206, 200, 194), (120, 118, 114)), verde=((132, 154, 114), 'panete', (64, 92, 66), (74, 78, 70)),
    colonial=((210, 205, 192), 'panete', (128, 62, 48), (58, 84, 66)),
    rojo=((142, 74, 64), 'panete', (92, 44, 40), (196, 192, 184)), gris=((160, 155, 145), 'crudo', (138, 133, 124), (112, 104, 94)),
    piedra=((176, 160, 134), 'piedra', None, (96, 62, 40)), madera=((132, 94, 66), 'tabla', (150, 142, 128), (78, 52, 36)))


@functools.lru_cache(None)
def foto(nombre):
    ruta = pathlib.Path(__file__).with_name('fotos') / f'{nombre}_diff.webp'   # las que el juego no usa enteras
    return np.asarray(Image.open(ruta if ruta.exists() else FOTOS / f'{nombre}_diff.webp').convert('RGB')).astype('f4')


@functools.lru_cache(12)
def mosaico(nombre, lado, alto, liso=0, corre=False):
    """La foto repetida cada `lado` metros, con su color dividido por el promedio. `liso` quita las manchas grandes y `corre`
    desplaza cada fila de fotos, para que no se note la repeticion."""
    f = foto(nombre)
    if liso:
        g = np.tile(f, (3, 3, 1)).clip(0, 255).astype('u1')
        n = f.shape[0]
        b = np.asarray(Image.fromarray(g).filter(ImageFilter.GaussianBlur(n * liso))).astype('f4')[n:2 * n, n:2 * n]
        f = f / np.maximum(b, 1) * b.mean((0, 1))
    nx, ny = round(ANCHO / lado), round(alto / lado)
    y, x = np.linspace(0, S, ny + 1).round().astype(int), np.linspace(0, S, nx + 1).round().astype(int)
    chica = Image.fromarray(f.clip(0, 255).astype('u1'))
    g, o = np.random.default_rng(8), np.empty((S, S, 3), 'f4')
    for a, b in zip(y[:-1], y[1:]):
        fila = np.hstack([np.asarray(chica.resize((d - c, b - a), Image.LANCZOS)) for c, d in zip(x[:-1], x[1:])])
        o[a:b] = np.roll(fila, int(g.integers(S)) if corre else 0, 1)
    return o / o.mean((0, 1))


def nube(g, n, m=None):
    """Manchas suaves que casan en los bordes, de media 0 y desviacion 1."""
    m = m or n
    a = Image.fromarray(np.tile(g.random((m, n)), (3, 3)).astype('f4')).resize((3 * S, 3 * S), Image.BICUBIC)
    a = np.asarray(a)[S:2 * S, S:2 * S]
    return (a - a.mean()) / a.std()


def ladrillo(color, alto):
    cual = 'factory_brick' if color[0] < 160 else 'brick_wall_12' if color[1] > 150 else 'red_brick'
    f = mosaico(cual, 1.5, alto, .08, True)
    gris = f.mean(2, keepdims=True)
    return (gris + .3 * (f - gris)) ** (1.25 if cual == 'brick_wall_12' else .9)


@functools.lru_cache(24)
def pared(color, clase, alto, semilla=3):
    g = np.random.default_rng(semilla)
    y, x = np.mgrid[:S, :S]
    base = np.ones((S, S, 1)) * np.array(color, float)
    grano = mosaico('white_plaster_02', 3, alto, .06)
    if clase == 'ladrillo':
        base *= ladrillo(color, alto)
    elif clase == 'placa':
        con = mosaico('concrete_layers', 3, alto, .12)
        f, j = y * round(alto / 1.5) // S, x * 8 // S
        base *= (1 + .045 * g.normal(0, 1, (round(alto / 1.5), 8))[f, j])[..., None] * con ** .9
        junta = ((y * round(alto / 1.5) / S % 1 < .012 * 9 / alto / 2) | (x * 8 / S % 1 < .008))[..., None]
        base = np.where(junta, base * .5, base)
    elif clase == 'crudo':
        base *= mosaico('concrete_layers', 6 if alto > 3 else 3, alto, .3) ** .8 * grano
    elif clase == 'piedra':
        base = base * mosaico('old_stone_wall', 3, alto, .3) ** 1.05
    elif clase == 'tabla':
        base = base * mosaico('weathered_brown_planks', 3, alto, .25)
    else:
        base *= grano ** .75
    base *= (1 + .03 * nube(g, 5) + .025 * nube(g, 24))[..., None]
    chorro = np.clip(nube(g, 160, 3), 0, 2.5)   # agua que baja
    return (base * (1 - .035 * chorro)[..., None]).astype('f4')


@functools.lru_cache(2)
def metal(alto):
    return mosaico('concrete_layers', 3, alto, .1) ** .55 * mosaico('white_plaster_02', 3, alto, .06) ** .4


class Lienzo:
    def __init__(self, material, semilla, alto=9., marco=None):
        self.g, self.m, self.alto = np.random.default_rng(semilla), material, alto
        color, clase = (MATERIALES.get(material) or CASAS[material])[:2]
        self.c = np.array(color, float)
        self.marco = np.array(marco or MARCO.get(material, (92, 90, 86)), float)
        self.a = pared(color, clase, alto).copy()
        self.h = np.full((S, S), FRENTE, 'f4')   # que tan hondo esta cada punto, en metros
        self.v, self.k, self.vidrios = np.zeros((S, S), 'f4'), np.zeros((S, S), 'f4'), 0
        self.vanos = []   # para las luces: x0, y0, x1, y1 en metros desde la esquina de abajo

    def caja(self, x0, y0, x1, y1):
        q = lambda v, t: int(round(v / t * S))
        i0, j0, i1, j1 = q(x0, ANCHO), S - q(y1, self.alto), q(x1, ANCHO), S - q(y0, self.alto)
        return max(i0, 0), max(j0, 0), min(i1, S), min(j1, S)

    def fondo(self, x0, y0, x1, y1, h, vidrio=None):
        i0, j0, i1, j1 = self.caja(x0, y0, x1, y1)
        self.h[j0:j1, i0:i1] = h
        if vidrio is not None:
            self.v[j0:j1, i0:i1] = vidrio

    def pinta(self, x0, y0, x1, y1, color, h=None, textura=None):
        i0, j0, i1, j1 = self.caja(x0, y0, x1, y1)
        if i1 > i0 and j1 > j0:
            t = (metal(self.alto) if textura is None else textura)[j0:j1, i0:i1]
            self.a[j0:j1, i0:i1] = np.array(color, float) * t
            self.v[j0:j1, i0:i1] = 0
            if h is not None:
                self.h[j0:j1, i0:i1] = h

    def sombra(self, x0, y0, x1, y1, fuerza, difusa=.05):
        i0, j0, i1, j1 = self.caja(x0, y0, x1, y1)
        bx, by = max(1, int(difusa / ANCHO * S)), max(1, int(difusa / self.alto * S))
        I0, I1, J0, J1 = max(i0 - 3 * bx, 0), min(i1 + 3 * bx, S), max(j0 - 3 * by, 0), min(j1 + 3 * by, S)
        if i1 <= i0 or j1 <= j0:
            return
        m = Image.new('L', (I1 - I0, J1 - J0))
        ImageDraw.Draw(m).rectangle((i0 - I0, j0 - J0, i1 - I0 - 1, j1 - J0 - 1), fill=255)
        m = np.asarray(m.filter(ImageFilter.GaussianBlur((bx, by)))) / 255.
        self.a[J0:J1, I0:I1] *= 1 - fuerza * m[..., None]

    def vidrio(self, x0, y0, x1, y1, h, abierto=False):
        """El cuarto oscuro detras del vidrio y a veces cortina. El reflejo del cielo lo pone el juego."""
        i0, j0, i1, j1 = self.caja(x0, y0, x1, y1)
        a, b = j1 - j0, i1 - i0
        if b < 2 or a < 2:
            return
        t, u, k = np.linspace(0, 1, a)[:, None], np.linspace(0, 1, b)[None], self.g.random()
        c = np.ones((a, b, 1)) * np.array((58, 64, 69.)) * (1.05 - .4 * t)[..., None]
        r = np.clip(1.1 - 1.3 * t + .3 * np.sin(u * 3 + k * 9), 0, 1) * (.25 + .3 * self.g.random())
        c = c * (1 - r[..., None] * .5) + np.array((150, 168, 182.)) * r[..., None] * .5
        if k < .55 and not abierto:
            tono = np.array(((204, 198, 186), (182, 172, 154), (212, 210, 205), (158, 146, 130))[self.g.integers(4)], float)
            ancho = self.g.choice([.3, .45, .6, 1])
            en = (u < ancho) if self.g.random() < .5 else (u > 1 - ancho)
            pliegue = 1 + .11 * np.sin(u * (x1 - x0) * 52) + .05 * np.sin(u * (x1 - x0) * 91 + 1)
            if self.g.random() < .3:
                en, pliegue = t < self.g.choice([.4, .7, 1]), 1 + .08 * np.sign(np.sin(t * (y1 - y0) * 110))
            q = (np.ones((a, b)) * en)[..., None] * .74
            c = c * (1 - q) + tono * (np.ones((a, b)) * pliegue * (.9 - .22 * t))[..., None] * q
        self.a[j0:j1, i0:i1] = c
        self.vidrios += 1
        self.h[j0:j1, i0:i1], self.v[j0:j1, i0:i1], self.k[j0:j1, i0:i1] = h, 1, (self.vidrios * 97 % 251) / 251

    def ventana(self, x0, y0, x1, y1, hojas=2, hondo=.14, antepecho=True, zocalo=0, abierto=False, reja=None, base=FRENTE):
        """Vano con marco, hojas y sombra del dintel."""
        e, h = .045, base + hondo
        self.pinta(x0, y0, x1, y1, self.c * .6, h)
        self.pinta(x0 + .03, y0, x1 - .03, y1 - .04, self.marco, h - .02)
        n = (x1 - x0 - .06) / hojas
        for i in range(hojas):
            a, b = x0 + .03 + i * n + e, x0 + .03 + (i + 1) * n - e / (1 if i == hojas - 1 else 2)
            self.vidrio(a, y0 + e + zocalo, b, y1 - .04 - e, h + .02, abierto)
            if zocalo:
                self.vidrio(a, y0 + e, b, y0 + zocalo - e / 2, h + .02, abierto)
        self.vanos.append((x0, y0, x1, y1, hojas))
        self.sombra(x0, y1 - hondo, x1, y1, .42)
        self.sombra(x0, y0, x0 + hondo * .5, y1, .25)
        if reja is not None:
            for x in np.arange(x0 + .05, x1, .115):
                self.pinta(x, y0 + .02, x + .022, y1 - .03, reja, base)
            for y in (y0 + .08, (y0 + y1) / 2, y1 - .12):
                self.pinta(x0, y, x1, y + .03, reja, base)
        if antepecho:
            claro = {'B': (182, 179, 172), 'G': (112, 111, 109), 'R': (208, 205, 198)}.get(self.m, tuple(self.c * .55 + 76))
            self.pinta(x0 - .06, y0 - .07, x1 + .06, y0, claro, 0)
            self.sombra(x0 - .04, y0 - .18, x1 + .06, y0 - .07, .3)
            for _ in range(2):   # mugre que baja del antepecho
                x = self.g.uniform(x0, x1)
                self.sombra(x - .05, y0 - self.g.uniform(.4, .8), x + .05, y0 - .1, .12, .08)

    def balcon(self, x0, y0, x1, y1, tipo):
        """Terraza metida: fondo oscuro con puerta de vidrio y antepecho de vidrio, de reja o de la misma pared."""
        H = 1.05
        self.pinta(x0, y0, x1, y1, self.c * .5, H)
        self.ventana(x0 + .25, y0 + .02, x1 - .35, y1 - .2, 3, .05, False, base=H)
        self.sombra(x0, y0 + 1.1, x1, y1, .3, .16)
        self.sombra(x0, y1 - .5, x1, y1, .42, .12)
        self.sombra(x0, y0, x0 + .3, y1, .3, .08)
        self.pinta(x0 - .08, y0 - .2, x1 + .08, y0, {'B': (186, 184, 178), 'G': (118, 117, 115)}.get(self.m, (156, 149, 138)), 0)
        self.sombra(x0 - .08, y0 - .45, x1 + .08, y0 - .2, .34, .07)
        # El relieve es el mismo para los tres antepechos, porque lo comparten todos los materiales.
        if tipo == 'muro':
            color, clase = MATERIALES[self.m]
            self.pinta(x0 - .08, y0, x1 + .08, y0 + .95, (1.05,) * 3, 0, pared(color, clase, self.alto, 5))
            self.pinta(x0 - .1, y0 + .95, x1 + .1, y0 + 1.02, (164, 158, 149), 0)
        elif tipo == 'vidrio':
            i0, j0, i1, j1 = self.caja(x0 - .05, y0, x1 + .05, y0 + 1)
            t = np.linspace(1, .4, j1 - j0)[:, None, None]
            self.a[j0:j1, i0:i1] = self.a[j0:j1, i0:i1] * .55 + np.array((142, 160, 166.)) * .42 * t
            self.pinta(x0 - .05, y0 + 1, x1 + .05, y0 + 1.05, (186, 188, 190))
            for x in np.linspace(x0, x1, 4)[1:-1]:
                self.pinta(x - .015, y0, x + .015, y0 + 1, (120, 128, 130))
        else:
            for x in np.arange(x0, x1, .13):
                self.pinta(x, y0, x + .03, y0 + 1, (34, 34, 36))
            self.pinta(x0 - .05, y0 + 1, x1 + .05, y0 + 1.05, (34, 34, 36))
        self.fondo(x0 - .08, y0 - .2, x1 + .08, y0 + 1.02, 0, 0)

    def porton(self, x0, y0, x1, y1, color, tabla=.2, hondo=.12, lamas=False):
        """Puerta o porton de lamina, de tablas o de lamas que se enrollan."""
        self.pinta(x0, y0, x1, y1, np.array(color) * .55, FRENTE + hondo)
        i0, j0, i1, j1 = self.caja(x0 + .04, y0, x1 - .04, y1 - .05)
        x, y = np.linspace(0, x1 - x0, i1 - i0)[None], np.linspace(y1 - y0, 0, j1 - j0)[:, None]
        f = (y if lamas else x) / (.09 if lamas else tabla) % 1
        c = (1 + .13 * np.sin(f * 2 * np.pi)) if lamas else np.where(f < .07, .55, 1.) * (1 + .03 * np.sin((x / tabla).astype(int) * 2.4))
        self.a[j0:j1, i0:i1] = np.array(color, float) * (c * np.ones((j1 - j0, i1 - i0)))[..., None] * metal(self.alto)[j0:j1, i0:i1] ** 1.3
        if not lamas:
            self.pinta(x1 - .22, y0 + .95, x1 - .16, y0 + 1.12, (40, 38, 36))
        self.sombra(x0, y1 - .16, x1, y1, .42)
        self.sombra(x0, y0, x0 + .07, y1, .25)
        self.sombra(x0, y0, x1, y0 + .12, .25, .08)

    def letrero(self, x0, y0, x1, y1, fondo, texto, tinta):
        self.pinta(x0, y0, x1, y1, fondo, 0)
        i0, j0, i1, j1 = self.caja(x0, y0, x1, y1)
        px, ppm = 200, S / ANCHO
        f = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', px)
        l, t, r, b = f.getbbox(texto)
        m = Image.new('L', (r - l + 60, b - t + 90))
        ImageDraw.Draw(m).text((30 - l, 45 - t), texto, font=f, fill=255)
        m = np.asarray(m.resize((i1 - i0, j1 - j0), Image.LANCZOS))[..., None] / 255.
        self.a[j0:j1, i0:i1] = self.a[j0:j1, i0:i1] * (1 - m) + np.array(tinta, float) * m
        self.sombra(x0, y0 - .18, x1, y0, .35)

    def imagen(self, lado):
        return Image.fromarray(np.clip(self.a, 0, 255).astype('u1')).resize((lado, lado), Image.LANCZOS)

    def relieve(self, lado=512):
        """Rojo: que tan hondo. Verde: vidrio. Azul: cual vidrio."""
        paso = S // lado
        o = np.stack([self.h / HONDO, self.v, self.k], -1)[paso // 2::paso, paso // 2::paso]
        return Image.fromarray((np.clip(o, 0, 1) * 255 + .5).astype('u1'))


@functools.lru_cache(None)
def lienzo(tipo, material):
    """tipo: v, c, b, p (edificio, tres pisos), 1 (su planta baja), casa0, casa1, local0, local1, vidrio, pbv."""
    if tipo in ('casa0', 'casa1', 'local0', 'local1', '1'):
        return bajo(tipo, material)
    if tipo in ('vidrio', 'pbv'):
        return cortina(tipo)
    if tipo in MEDIDOS:
        return medido(tipo, material)
    L = Lienzo(material, 11 + 'vcbp'.index(tipo))
    for p in range(3):
        y = 3. * p
        if tipo == 'v':
            for x0, x1, a, b, n in ((.75, 2.75, .95, 2.45, 3), (3.75, 4.35, 1.5, 2.3, 1), (5.2, 6.9, .95, 2.45, 2), (7.75, 9.25, .95, 2.45, 2), (10.3, 11.3, .95, 2.45, 1)):
                L.ventana(x0, y + a, x1, y + b, n, .18)
        elif tipo == 'c':
            for x0, x1, n in ((.35, 5.55, 5), (6.45, 11.65, 5)):
                L.ventana(x0, y + .95, x1, y + 2.5, n, .2)
        elif tipo == 'b':
            L.balcon(.7, y + .2, 4.5, y + 2.75, {'L': 'muro', 'O': 'muro', 'R': 'muro', 'G': 'reja'}.get(material, 'vidrio'))
            L.ventana(5.3, y + .95, 7.3, y + 2.5, 3, .18)
            L.ventana(8., y + 1.45, 8.6, y + 2.3, 1, .18)
            L.ventana(9.3, y + .95, 11.4, y + 2.5, 2, .18)
        else:
            for x0 in (.45, 3.45, 6.45, 9.45):
                L.pinta(x0, y, x0 + 2.1, y + .55, (66, 66, 68) if material != 'B' else (116, 118, 120), .34)
                L.sombra(x0, y + .4, x0 + 2.1, y + .55, .3)
                L.ventana(x0, y + .55, x0 + 2.1, y + 2.98, 2, .02, False, .7, base=.34)
    if tipo == 'p':
        for x0 in (.45, 3.45, 6.45, 9.45):
            L.sombra(x0, 0, x0 + .3, 9, .3, .06)
    return L


# Tipos sacados de edificios concretos (ver medidos.py), y cuantas veces se repite el dibujo en 12 m.
MEDIDOS = dict(g=2, d=2, f=2, x=2, k=8, m=1, q=3, h=2, t=2, s=1)


def medido(tipo, material):
    """g ventanales, d terraza corrida, f franjas de panete, x columna de vidrio, k vidrio con reticula blanca, m casi ciego,
    q machones de ladrillo con terrazas entre ellos, h balcon pequeno de losa blanca y una ventana,
    t ventanas de piso a techo entre franjas oscuras,
    s marco de ladrillo alrededor de un ventanal de abajo arriba."""
    L, n = Lienzo(material, 21 + list(MEDIDOS).index(tipo)), MEDIDOS[tipo]
    a, claro = ANCHO / n, (206, 202, 193)
    if tipo == 'k':
        L.pinta(0, 0, ANCHO, 9, (230, 231, 229), FRENTE)
    for y in (0., 3., 6.):
        for i in range(n):
            x = i * a
            if tipo == 'g':
                L.ventana(x + .35, y + .85, x + 4.05, y + 2.62, 3, .16, False)
                L.pinta(x + .35, y + 1.12, x + 4.05, y + 1.16, (40, 40, 42), .1)
                L.ventana(x + 4.55, y + 1.05, x + 5.65, y + 2.62, 1, .16, False)
            elif tipo == 'd':
                L.pinta(x, y, x + a, y + 3, L.c * .5, 1.05)
                L.ventana(x + .3, y + .1, x + 4.1, y + 2.55, 4, .05, False, base=1.05)
                L.ventana(x + 4.5, y + .1, x + 5.7, y + 2.55, 1, .05, False, base=1.05)
                L.sombra(x, y + 2.1, x + a, y + 2.8, .4, .14)
                L.pinta(x, y + 2.8, x + a, y + 3, claro, 0)
                if material in 'LAOW':
                    color, clase = (tuple(L.c), 'ladrillo') if material in 'LA' else (claro, 'panete')
                    L.pinta(x, y, x + a, y + .95, (1.,) * 3, 0, pared(color, clase, 9.))
                else:
                    L.pinta(x, y, x + a, y + .12, claro, 0)
                    for h in (.35, .6, .85, 1.02):
                        L.pinta(x, y + h, x + a, y + h + .03, (70, 72, 74), 0)
            elif tipo == 'f':
                L.ventana(x, y + 1.05, x + a, y + 2.6, 4, .22, False)
                L.sombra(x, y + .7, x + a, y + 1.02, .08, .1)
            elif tipo == 'h':
                L.pinta(x + .4, y + .1, x + 3., y + 2.75, L.c * .5, .8)
                L.ventana(x + .55, y + .12, x + 2.85, y + 2.6, 3, .05, False, base=.8)
                L.sombra(x + .4, y + 2.2, x + 3., y + 2.75, .4, .12)
                L.pinta(x + .3, y - .02, x + 3.1, y + .26, claro, 0)
                L.ventana(x + 3.95, y + 1., x + 5.4, y + 2.45, 2, .16)
            elif tipo == 's':
                losa = (66, 64, 62) if material == 'C' else (150, 149, 145)
                L.pinta(x + 1.2, y, x + 10.8, y + 3, L.c * .4, .3)
                for u, v in ((1.25, 4.35), (4.45, 7.55), (7.65, 10.75)):
                    L.ventana(x + u, y + .3, x + v, y + 2.9, 3, .3, False, base=.3)
                L.pinta(x + 1.2, y, x + 10.8, y + .3, losa, .12)
                L.pinta(x + 1.2, y + 1.18, x + 10.8, y + 1.23, (70, 70, 72), .12)
            elif tipo == 't':
                k = i + round(y)   # las ventanas no caen una encima de otra
                L.ventana(x + (.5, .9, .3)[k % 3], y + .4, x + (1.7, 2., 1.4)[k % 3], y + 2.78, 1, .16, False)
                L.ventana(x + (3.4, 3.1, 3.8)[k % 3], y + .4, x + (4.4, 4.5, 5.1)[k % 3], y + 2.78, 2, .16, False)
                L.pinta(x, y, x + a, y + .38, (58, 58, 58), 0)
            elif tipo == 'x':
                L.ventana(x + .5, y + .75, x + 2.5, y + 2.98, 2, .1, False)
                L.pinta(x + .53, y, x + 2.47, y + .75, (92, 116, 126), .17)
                L.ventana(x + 3.7, y + 1.1, x + 5.1, y + 2.35, 2, .14)
            elif tipo == 'k':
                L.vidrio(x + .06, y + .95, x + a - .06, y + 2.8, FRENTE + .08, i % 3 == 0)
                if i % 4 != 1:
                    L.vanos.append((x + .06, y + .95, x + a - .06, y + 2.8, 1))
                L.vidrio(x + .06, y + .22, x + a - .06, y + .9, FRENTE + .08, True)
                for v0, v1 in ((.95, 2.8), (.22, .9)):   # vidrio claro, entre azul y verde
                    i0, j0, i1, j1 = L.caja(x + .06, y + v0, x + a - .06, y + v1)
                    k = (.62, .3, .5, .68, .42, .56)[(i * 5 + round(y)) % 6]
                    L.a[j0:j1, i0:i1] = L.a[j0:j1, i0:i1] * (1 - k) + np.array((172, 200, 200.)) * k
                if i % 4 == 1:
                    L.pinta(x + .06, y + .22, x + a - .06, y + 2.8, (234, 235, 233), FRENTE)
            elif tipo == 'm':
                L.ventana(x + 1.4, y + 1., x + 3.1, y + 2.4, 2, .16)
                L.ventana(x + 5.6, y + 1., x + 7.3, y + 2.4, 2, .16)
                L.ventana(x + 9.7, y + 1.3, x + 10.6, y + 2.4, 1, .16)
            else:
                L.pinta(x + .9, y, x + a, y + 3, (66, 66, 66), 1.05)
                L.ventana(x + 1.05, y + .12, x + a - .1, y + 2.6, 2, .05, False, base=1.05)
                L.sombra(x + .9, y + 2.2, x + a, y + 2.8, .4, .14)
                L.pinta(x + .9, y + 2.8, x + a, y + 3.02, (84, 84, 84), .12)
                for h in np.arange(x + .95, x + a, .13):
                    L.pinta(h, y, h + .025, y + 1, (30, 30, 32), .15)
                L.pinta(x + .9, y + 1, x + a, y + 1.05, (30, 30, 32), .15)
    return L


def bajo(tipo, material):
    """Lo que mide un piso: planta baja de edificio, casas y locales. 12 x 3 m."""
    if tipo == '1':
        L = Lienzo(material, 77, 3.)
        L.porton(.5, 0, 5.1, 2.45, (108, 78, 54) if material in 'LA' else (78, 80, 82), .22, .3)
        L.ventana(6.1, 0, 8.5, 2.6, 3, .3, False, 0, True)
        L.pinta(5.8, 2.6, 8.8, 2.78, (156, 152, 144), 0)
        L.sombra(5.8, 2.3, 8.8, 2.6, .35, .1)
        L.ventana(9.5, 1.3, 11.4, 2.3, 3)
        return L
    if tipo.startswith('local'):
        L = Lienzo(material, 31 + int(tipo[-1]), 3.)
        L.a *= .97
        if tipo == 'local0':
            for x0, x1, color, texto, fondo, tinta in ((.35, 3.45, (92, 112, 134), 'FERRETERÍA', (222, 186, 58), (32, 32, 34)),
                                                       (5.0, 8.2, (150, 150, 146), 'MISCELÁNEA', (52, 108, 78), (240, 238, 230)),
                                                       (8.7, 11.6, (142, 62, 52), 'MONTALLANTAS', (228, 226, 218), (168, 40, 36))):
                L.porton(x0, 0, x1, 2.25, color, lamas=True, hondo=.2)
                L.letrero(x0 - .1, 2.38, x1 + .1, 2.86, fondo, texto, tinta)
            L.porton(3.85, 0, 4.7, 2.15, (92, 66, 48))
        else:
            for x0, x1, n, texto, fondo, tinta in ((.4, 4.3, 3, 'PANADERÍA Y CAFETERÍA', (190, 52, 44), (246, 236, 206)),
                                                   (6.2, 11.5, 4, 'RESTAURANTE  ·  ASADERO', (44, 72, 116), (244, 242, 236))):
                L.ventana(x0, 0, x1, 2.3, n, .25, False, .55, True)
                L.letrero(x0 - .1, 2.4, x1 + .1, 2.88, fondo, texto, tinta)
            L.porton(4.8, 0, 5.75, 2.2, (120, 118, 114))
        return L
    color, clase, zocalo, puerta = CASAS[material]
    blanca = material not in ('blanca', 'ocre', 'piedra', 'madera', 'colonial')
    marco = (206, 204, 198) if blanca else (88, 60, 42) if material != 'ocre' else (104, 48, 38)
    reja = (212, 210, 204) if blanca else (44, 42, 42)
    L = Lienzo(material, 51 + (tipo == 'casa1'), 3., marco)
    if tipo == 'casa0':
        if zocalo:
            for x0, x1, y1 in ((0, 6, .75), (6, 12, .6)):
                L.pinta(x0, 0, x1, y1, zocalo)
        L.porton(.55, 0, 3.35, 2.35, puerta, .23, .16)
        L.porton(4.1, 0, 5.05, 2.15, np.array(puerta) * .8, .24)
        L.ventana(6.6, .95, 8.3, 2.2, 2, .13, reja=reja)
        L.porton(8.85, 0, 9.8, 2.15, puerta, .32)
        L.ventana(10.35, .95, 11.55, 2.2, 2, .13, reja=reja)
    else:
        if clase in ('ladrillo', 'crudo'):   # placa y columnas a la vista
            for x in (0, 5.85, 11.85):
                L.pinta(x, 0, x + .15 + .15 * (x == 5.85), 3, (158, 152, 142), .03)
        L.pinta(0, 0, 12, .18, (164, 158, 148) if clase != 'panete' else np.array(color) * .86, .02)
        L.sombra(0, 2.86, 12, 3, .22, .06)
        L.ventana(.7, .3, 2.2, 2.35, 2, .15, False)
        L.pinta(.45, .22, 2.45, .3, (150, 146, 138), 0)
        for x in np.arange(.5, 2.42, .12):
            L.pinta(x, .3, x + .025, 1.2, (40, 38, 38), 0)
        L.pinta(.45, 1.2, 2.45, 1.25, (40, 38, 38), 0)
        L.ventana(3.3, 1, 4.9, 2.3, 2, .13)
        L.ventana(6.6, .95, 8.6, 2.3, 3, .13)
        L.ventana(9.5, 1, 11.1, 2.3, 2, .13, reja=reja)
    return L


def fachada(tipo, material, lado=1024):
    return lienzo(tipo, material).imagen(lado)


def cortina(tipo):
    """Fachada de vidrio completa: paneles de 1,5 m y antepecho opaco en cada piso. `pbv` es su planta baja."""
    if tipo == 'pbv':
        L = Lienzo('G', 6, 3.)
        L.ventana(.1, .05, 11.9, 2.6, 8, .2, False, 0, True)
        L.pinta(0, 2.6, 12, 2.85, (96, 100, 102), 0)
        return L
    L = Lienzo('G', 5)
    L.pinta(0, 0, 12, 9, (74, 80, 84), FRENTE)
    for p in range(3):
        for i in range(8):
            L.vidrio(i * 1.5 + .03, 3 * p + .85, i * 1.5 + 1.47, 3 * p + 2.97, FRENTE + .03)
            L.vidrio(i * 1.5 + .03, 3 * p + .03, i * 1.5 + 1.47, 3 * p + .8, FRENTE + .03, True)
        L.sombra(0, 3 * p, 12, 3 * p + .8, .3, .02)
    return L


def liso(material):
    """La misma pared sin ventanas, 4 x 4 m."""
    color, clase = MATERIALES[material]
    if clase == 'ladrillo':   # tres fotos de 1,5 m, que casan solas
        a = np.array(color) * ladrillo(color, 12.)[:S * 3 // 8, :S * 3 // 8]
    else:
        a = pared(color, clase, 12.)[:S // 3, :S // 3]
    a = np.asarray(Image.fromarray(np.clip(a, 0, 255).astype('u1')).resize((512, 512), Image.LANCZOS)).astype(float)
    if clase != 'ladrillo':   # que case en los bordes
        t = np.clip(np.arange(512) / 48., 0, 1)[None, :, None]
        a = a * t + np.roll(a, 1, 1)[:, ::-1] * (1 - t)
    return Image.fromarray(a.astype('u1'))


def luces(tipo):
    """Ventanas encendidas, en dos por dos repeticiones para que no se note: 512 x 512, se suma sobre la fachada."""
    L = lienzo(tipo, 'blanca' if tipo.startswith('casa') else 'L')
    g, a = np.random.default_rng(40 + sum(map(ord, tipo))), np.zeros((1024, 1024, 3))
    for rx in (0, 1):
        for ry in (0, 1):
            for x0, y0, x1, y1, n in L.vanos:
                if g.random() > .36:
                    continue
                c = np.array(((255, 196, 118), (255, 214, 150), (226, 232, 255), (240, 170, 90))[g.choice(4, p=[.45, .3, .1, .15])], float) * g.uniform(.45, 1)
                w = (x1 - x0) / n
                for i in range(n):
                    if g.random() < .8:
                        i0, i1 = (int((x0 + i * w + .06 + rx * ANCHO) / (2 * ANCHO) * 1024), int((x0 + (i + 1) * w - .04 + rx * ANCHO) / (2 * ANCHO) * 1024))
                        j0, j1 = (1024 - int((v + ry * L.alto) / (2 * L.alto) * 1024) for v in (y1 - .1, y0 + .08))
                        a[j0:j1, i0:i1] = c * (g.uniform(.6, 1) * np.linspace(1, .72, j1 - j0))[:, None, None]
    return Image.fromarray(np.clip(a, 0, 255).astype('u1')).resize((512, 512), Image.LANCZOS)


if __name__ == '__main__':
    import sys
    o = Image.new('RGB', (6 * 420, 4 * 315 + 5 * 116 + 316))
    for i, t in enumerate('vcbp'):
        for j, m in enumerate(MATERIALES):
            o.paste(fachada(t, m).resize((416, 312), Image.LANCZOS), (j * 420, i * 315))
    for j, m in enumerate([*CASAS, 'local0', 'local1']):
        for k in ((1, 0) if m in CASAS else (0,)):
            im = fachada(f'casa{k}', m) if m in CASAS else fachada(m, 'blanca')
            o.paste(im.resize((416, 104), Image.LANCZOS), (j % 6 * 420, 4 * 315 + j // 6 * 220 + (1 - k) * 104))
    for j, t in enumerate(['v', 'c', 'b', 'p', 'casa0', 'casa1']):
        o.paste(lienzo(t, 'L' if len(t) < 2 else 'blanca').relieve().resize((416, 312)), (j * 420, 4 * 315 + 2 * 220))
    o.save(sys.argv[1], quality=90)
