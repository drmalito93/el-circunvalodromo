"""Dibujos de las fachadas de los edificios altos: cuatro tipos por seis materiales, y sus ventanas encendidas.

Cada dibujo mide 12 m de ancho por 9 m de alto (tres pisos) y casa por los cuatro lados. El tipo dice donde van las
ventanas (v: sueltas, c: en cinta, b: con balcones, p: entre pilares) y es igual para todos los materiales, asi que las luces
de noche solo dependen del tipo. Materiales, vistos en las fotos: L ladrillo naranja, O ladrillo oscuro, A ladrillo ocre,
B panete blanco, G concreto o piedra gris, R panete rosado.
"""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ANCHO, ALTO, S = 12., 9., 2048   # metros, metros, pixeles de trabajo
MATERIALES = dict(L=((188, 134, 106), 'ladrillo'), O=((146, 98, 82), 'ladrillo'), A=((200, 167, 126), 'ladrillo'),
                  B=((208, 206, 200), 'panete'), G=((104, 105, 106), 'placa'), R=((196, 150, 144), 'panete'))
MARCO = dict(L=(58, 54, 52), O=(150, 148, 142), A=(48, 46, 45), B=(70, 72, 75), G=(38, 39, 41), R=(205, 203, 198))


def nube(g, n, m=None):
    """Manchas suaves que casan en los bordes, de media 0 y desviacion 1."""
    m = m or n
    a = Image.fromarray(np.tile(g.random((m, n)), (3, 3)).astype('f4')).resize((3 * S, 3 * S) if n < 40 else (3 * S, 3 * S), Image.BICUBIC)
    a = np.asarray(a)[S:2 * S, S:2 * S]
    return (a - a.mean()) / a.std()


def pared(material, g):
    c, clase = MATERIALES[material]
    y, x = np.mgrid[:S, :S]
    base = np.ones((S, S, 1)) * np.array(c, float)
    if clase == 'ladrillo':
        filas, largo = 108, 44   # hiladas de 8,3 cm y piezas de 27 cm
        f = y * filas // S
        px = (x / S * largo + (f % 2) * .5) % largo
        j = px.astype(int)
        t = g.normal(0, 1, (filas, largo))[f, j]
        base *= (1 + .075 * t)[..., None]
        base += (g.normal(0, 5, (filas, largo)) * 1.)[f, j][..., None] * np.array((1, .5, 0))
        junta = np.maximum((y * filas / S % 1 > .86), (px % 1 > .95)).astype(float)
        mezcla = np.array(c) * .45 + np.array((168, 158, 146)) * .5
        base = base * (1 - .62 * junta[..., None]) + mezcla * .62 * junta[..., None]
    elif clase == 'placa':
        f, j = y * 6 // S, x * 8 // S
        base *= (1 + .05 * g.normal(0, 1, (6, 8))[f, j])[..., None]
        junta = ((y * 6 / S % 1 < .012) | (x * 8 / S % 1 < .008))[..., None]
        base = np.where(junta, base * .55, base)
    base *= (1 + .035 * nube(g, 5) + .03 * nube(g, 24) + .02 * nube(g, 200))[..., None]
    chorro = np.clip(nube(g, 160, 3), 0, 2)   # agua que baja
    return base * (1 - .035 * chorro)[..., None]


class Lienzo:
    def __init__(self, material, semilla):
        self.g, self.m = np.random.default_rng(semilla), material
        self.a = pared(material, np.random.default_rng(7 + 'LOABGR'.index(material)))
        self.vanos = []   # para las luces: x0, y0, x1, y1 en metros desde la esquina de abajo

    def caja(self, x0, y0, x1, y1):
        q = lambda v, t: int(round(v / t * S))
        return q(x0, ANCHO), S - q(y1, ALTO), q(x1, ANCHO), S - q(y0, ALTO)

    def pinta(self, x0, y0, x1, y1, color, ruido=.02):
        i0, j0, i1, j1 = self.caja(x0, y0, x1, y1)
        i0, i1, j0, j1 = max(i0, 0), min(i1, S), max(j0, 0), min(j1, S)
        if i1 > i0 and j1 > j0:
            h = np.array(color, float) * np.ones((j1 - j0, i1 - i0, 1))
            self.a[j0:j1, i0:i1] = h * (1 + self.g.normal(0, ruido, (j1 - j0, i1 - i0, 1)))

    def sombra(self, x0, y0, x1, y1, fuerza, difusa=.05):
        i0, j0, i1, j1 = self.caja(x0, y0, x1, y1)
        b = max(1, int(difusa / ALTO * S))
        I0, I1, J0, J1 = max(i0 - 3 * b, 0), min(i1 + 3 * b, S), max(j0 - 3 * b, 0), min(j1 + 3 * b, S)
        m = Image.new('L', (I1 - I0, J1 - J0))
        ImageDraw.Draw(m).rectangle((i0 - I0, j0 - J0, i1 - I0 - 1, j1 - J0 - 1), fill=255)
        m = np.asarray(m.filter(ImageFilter.GaussianBlur(b))) / 255.
        self.a[J0:J1, I0:I1] *= 1 - fuerza * m[..., None]

    def vidrio(self, x0, y0, x1, y1, abierto=False):
        """Vidrio con reflejo del cielo, el cuarto oscuro atras y a veces cortina."""
        i0, j0, i1, j1 = self.caja(x0, y0, x1, y1)
        i0, i1 = max(i0, 0), min(i1, S)
        h, w = j1 - j0, i1 - i0
        if w < 2 or h < 2:
            return
        t = np.linspace(0, 1, h)[:, None]
        u = np.linspace(0, 1, w)[None]
        k = self.g.random()
        a = np.ones((h, w, 1)) * np.array((66, 73, 79.)) * (1 - .35 * t)[..., None]
        r = np.clip(1.15 - 1.3 * t + .35 * np.sin(u * 3 + k * 9), 0, 1) * (.4 + .5 * self.g.random())   # cielo
        a = a * (1 - r[..., None] * .62) + np.array((168, 186, 200.)) * r[..., None] * .62
        if k < .48 and not abierto:   # cortina o persiana, casi siempre a medio correr
            tono = np.array(((198, 192, 180), (176, 168, 152), (208, 206, 202), (150, 140, 126))[self.g.integers(4)], float)
            ancho = self.g.choice([.3, .45, .6, 1])
            en = (u < ancho) if self.g.random() < .5 else (u > 1 - ancho)
            pliegue = 1 + .1 * np.sin(u * w / 5.5)
            if self.g.random() < .3:
                en, pliegue = t < self.g.choice([.4, .7, 1]), 1 + .07 * np.sign(np.sin(t * h / 3))
            c = tono * (np.ones((h, w)) * pliegue * (.92 - .25 * t))[..., None]
            q = (np.ones((h, w)) * en)[..., None] * .72
            a = a * (1 - q) + c * q
        self.a[j0:j1, i0:i1] = a

    def ventana(self, x0, y0, x1, y1, hojas=2, hondo=.14, antepecho=True, zocalo=0, abierto=False):
        """Vano con marco, hojas y sombra del dintel."""
        marco, e = np.array(MARCO[self.m], float), .045
        self.pinta(x0, y0, x1, y1, np.array(MATERIALES[self.m][0]) * .62)
        self.pinta(x0 + .03, y0, x1 - .03, y1 - .04, marco)
        n = (x1 - x0 - .06) / hojas
        for i in range(hojas):
            a, b = x0 + .03 + i * n + e, x0 + .03 + (i + 1) * n - e / (1 if i == hojas - 1 else 2)
            self.vidrio(a, y0 + e + zocalo, b, y1 - .04 - e, abierto)
            if zocalo:
                self.vidrio(a, y0 + e, b, y0 + zocalo - e / 2, abierto)
        self.vanos.append((x0, y0, x1, y1, hojas))
        self.sombra(x0, y1 - hondo * 1.5, x1, y1, .62)
        self.sombra(x0, y0, x0 + hondo * .7, y1, .42)
        if antepecho:
            claro = {'B': (176, 173, 166), 'G': (96, 96, 95), 'R': (208, 205, 198)}.get(self.m, tuple(np.array(MATERIALES[self.m][0]) * .8 + 28))
            self.pinta(x0 - .06, y0 - .07, x1 + .06, y0, claro)
            self.sombra(x0 - .04, y0 - .2, x1 + .06, y0 - .07, .4)
            for _ in range(2):   # mugre que baja del antepecho
                x = self.g.uniform(x0, x1)
                self.sombra(x - .05, y0 - self.g.uniform(.5, 1), x + .05, y0 - .1, .1, .09)

    def balcon(self, x0, y0, x1, y1, tipo):
        """Terraza metida: fondo oscuro con puerta de vidrio y antepecho de vidrio, de reja o de la misma pared."""
        c = np.array(MATERIALES[self.m][0], float)
        self.pinta(x0, y0, x1, y1, c * .5)
        self.ventana(x0 + .25, y0 + .02, x1 - .35, y1 - .2, 3, .05, False)
        self.sombra(x0, y0 + 1.1, x1, y1, .34, .16)
        self.sombra(x0, y1 - .5, x1, y1, .5, .12)
        self.sombra(x0, y0, x0 + .3, y1, .38, .08)
        self.pinta(x0 - .08, y0 - .2, x1 + .08, y0, {'B': (186, 184, 178), 'G': (104, 104, 103)}.get(self.m, (150, 142, 132)))
        self.sombra(x0 - .08, y0 - .5, x1 + .08, y0 - .2, .42, .07)
        if tipo == 'muro':
            i0, j0, i1, j1 = self.caja(x0 - .08, y0, x1 + .08, y0 + .95)
            p = pared(self.m, np.random.default_rng(5))[j0:j1, max(i0, 0):i1]
            self.a[j0:j1, max(i0, 0):i1] = p * 1.06
            self.pinta(x0 - .1, y0 + .95, x1 + .1, y0 + 1.02, (160, 154, 146))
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


def fachada(tipo, material):
    """Imagen de 1024 x 1024 y vanos para las luces."""
    L = Lienzo(material, 11 + 'vcbp'.index(tipo))
    for p in range(3):
        y = 3. * p
        if tipo == 'v':
            for x0, x1, a, b, n in ((.75, 2.75, .95, 2.45, 3), (3.75, 4.35, 1.5, 2.3, 1), (5.2, 6.9, .95, 2.45, 2), (7.75, 9.25, .95, 2.45, 2), (10.3, 11.3, .95, 2.45, 1)):
                L.ventana(x0, y + a, x1, y + b, n)
        elif tipo == 'c':
            for x0, x1, n in ((.35, 5.55, 5), (6.45, 11.65, 5)):
                L.ventana(x0, y + .95, x1, y + 2.5, n, .16)
        elif tipo == 'b':
            L.balcon(.7, y + .2, 4.5, y + 2.75, {'L': 'muro', 'O': 'muro', 'R': 'muro', 'G': 'reja'}.get(material, 'vidrio'))
            L.ventana(5.3, y + .95, 7.3, y + 2.5, 3)
            L.ventana(8., y + 1.45, 8.6, y + 2.3, 1)
            L.ventana(9.3, y + .95, 11.4, y + 2.5, 2)
        else:
            for x0 in (.45, 3.45, 6.45, 9.45):
                L.pinta(x0, y, x0 + 2.1, y + .55, (62, 62, 64) if material != 'B' else (112, 114, 116))
                L.sombra(x0, y + .4, x0 + 2.1, y + .55, .3)
                L.ventana(x0, y + .55, x0 + 2.1, y + 2.98, 2, .03, False, .7)
    if tipo == 'p':
        for x0 in (.45, 3.45, 6.45, 9.45):
            L.sombra(x0, 0, x0 + .3, ALTO, .4, .06)
    im = Image.fromarray(np.clip(L.a, 0, 255).astype('u1')).resize((1024, 1024), Image.LANCZOS)
    return im, L.vanos


def primer_piso(material):
    """Planta baja de un edificio: porteria de vidrio, porton del parqueadero y rejillas. 12 x 3 m."""
    global ALTO
    ALTO, antes = 3., ALTO   # el lienzo sigue cuadrado: solo cambia la escala vertical
    try:
        L = Lienzo.__new__(Lienzo)
        L.g, L.m, L.vanos = np.random.default_rng(77), material, []
        a = pared(material, np.random.default_rng(9))
        L.a = np.repeat(a[S * 2 // 3:], 3, axis=0)[:S].copy()
        c = np.array(MATERIALES[material][0], float)
        L.pinta(.5, 0, 5.1, 2.45, c * .35)
        porton = np.array((104, 74, 50) if material in 'LA' else (70, 72, 75), float)
        for i, x in enumerate(np.arange(.6, 5., .22)):
            L.pinta(x, .03, x + .2, 2.35, porton * (1 + .08 * np.sin(i * 2.4)))
        L.sombra(.5, 2.1, 5.1, 2.45, .5, .1)
        L.pinta(6.1, 0, 8.5, 2.6, c * .4)
        L.ventana(6.2, 0, 8.4, 2.5, 3, .1, False, 0, True)
        L.pinta(5.8, 2.6, 8.8, 2.78, (150, 146, 138))
        L.sombra(5.8, 2.2, 8.8, 2.6, .4, .1)
        L.ventana(9.5, 1.3, 11.4, 2.3, 3)
        return Image.fromarray(np.clip(L.a, 0, 255).astype('u1')).resize((512, 512), Image.LANCZOS)
    finally:
        ALTO = antes


def liso(material):
    """La misma pared sin ventanas, 4 x 4 m."""
    a = pared(material, np.random.default_rng(3))[S - S * 4 // 9:, :S // 3]
    im = Image.fromarray(np.clip(a, 0, 255).astype('u1')).resize((512, 512), Image.LANCZOS)
    a = np.asarray(im).astype(float)   # que case en los bordes
    t = np.clip(np.arange(512) / 48., 0, 1)[None, :, None]
    a = a * t + np.roll(a, 1, 1)[:, ::-1] * (1 - t)
    return Image.fromarray(a.astype('u1'))


def luces(tipo):
    """Ventanas encendidas, en dos por dos repeticiones para que no se note: 512 x 512, se suma sobre la fachada."""
    _, vanos = fachada(tipo, 'L')
    g, a = np.random.default_rng(40 + 'vcbp'.index(tipo)), np.zeros((1024, 1024, 3))
    for rx in (0, 1):
        for ry in (0, 1):
            for x0, y0, x1, y1, n in vanos:
                if g.random() > .34:
                    continue
                c = np.array(((255, 196, 118), (255, 214, 150), (226, 232, 255), (240, 170, 90))[g.choice(4, p=[.45, .3, .1, .15])], float) * g.uniform(.45, 1)
                w = (x1 - x0) / n
                for i in range(n):
                    if g.random() < .8:
                        i0, i1 = (int((x0 + i * w + .06 + rx * ANCHO) / (2 * ANCHO) * 1024), int((x0 + (i + 1) * w - .04 + rx * ANCHO) / (2 * ANCHO) * 1024))
                        j0, j1 = (1024 - int((v + ry * ALTO) / (2 * ALTO) * 1024) for v in (y1 - .1, y0 + .08))
                        a[j0:j1, i0:i1] = c * (g.uniform(.6, 1) * np.linspace(1, .72, j1 - j0))[:, None, None]
    return Image.fromarray(np.clip(a, 0, 255).astype('u1')).resize((512, 512), Image.LANCZOS)


if __name__ == '__main__':
    import sys
    o = Image.new('RGB', (6 * 420, 4 * 315 + 210))
    for i, t in enumerate('vcbp'):
        for j, m in enumerate(MATERIALES):
            o.paste(fachada(t, m)[0].resize((416, 312), Image.LANCZOS), (j * 420, i * 315))
        o.paste(luces(t).resize((280, 206)), (i * 290, 4 * 315))
    o.save(sys.argv[1], quality=90)
