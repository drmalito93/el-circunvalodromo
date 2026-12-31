"""Edificios reconocibles de la Septima, uno por uno: Fundacion Santa Fe, Santa Ana Medical Center, hotel Hampton, Hacienda Santa Barbara, Lumina, W y sus
vecinos, Teatro Patria, la torre sin terminar de la calle 100, muro del Canton Norte, Usaquen Plaza, hotel bh con el Zeekr House, torre BYD, Colsubsidio,
Autogermana, Palatino, Quick Oil, North Point, Hospital Simon Bolivar, muro de Servita y las casas de La Mariposa.

Uso (una sola vez sobre lo que escribe septima_obra.py):  python3 tools/circunvalar/norte/septima_hitos.py
Quita las cajas genericas de public/circunvalar/septima/z-*.bin y pone las nuevas al final. Cambia choques.bin y arboles.bin (los arboles que estorban se mudan
a La Mariposa: la forma de cada uno depende de su numero y no se borran). Escribe h1.webp y luces2.webp, y sus capas en pista.js.
Solo los dibujos, sin tocar el mapa:  python3 tools/circunvalar/norte/septima_hitos.py dibujos

Las plantas (datos/septima_hitos.json) son de Catastro (IDECA, CC BY 4.0), en metros de la Septima: x crece al oeste y z al norte. Los que Catastro aun no
tiene (Lumina, la W) salen de la ortofoto 2025 y de los rumbos de sus esquinas en varias fotos.
"""
import gzip
import json
import pathlib
import re
import sys

import numpy as np
import shapely
from scipy.spatial import cKDTree
from shapely.geometry import LineString, Point, Polygon, box

AQUI = pathlib.Path(__file__).resolve().parent
sys.path[:0] = [str(AQUI.parent), str(AQUI)]
import septima_hitos_tex as tex  # noqa: E402
from bordes import JS, PISTA, RAIZ, guarda, lee  # noqa: E402
from hitos import Obra, cerca_de, cruz, rumbo  # noqa: E402
from mundo import hojas, une  # noqa: E402

SEPT = RAIZ / 'public/circunvalar/septima'
D = json.loads((AQUI / 'datos/septima_hitos.json').read_text())
H0, L0 = 64, 128   # primeras capas de sus paginas
E_, O_, N_, S_ = 90, 270, 0, 180
G = lambda *q: Polygon(q)
union = lambda *g: shapely.union_all([q.buffer(.12, join_style=2) for q in g]).buffer(-.12, join_style=2)


def cat(sitio, *quien):
    """Union de plantas de Catastro."""
    g = union(*[shapely.make_valid(Polygon(D[sitio][str(i)]['q'][0], D[sitio][str(i)]['q'][1:])) for i in quien]).simplify(.3)
    return max(getattr(g, 'geoms', [g]), key=lambda q: q.area)


def partes(g):
    return [q for q in getattr(g, 'geoms', [g]) if q.geom_type == 'Polygon' and q.area > .3]


class Obra7(Obra):
    def __init__(self, R, terreno):
        super().__init__(R, 'medio', .06)
        self.y = terreno
        self.choque = []   # paredes nuevas que pueden tocarse

    def vista(self, a, b, n):
        """a queda a la izquierda de quien mira la pared."""
        a, b, n = np.array(a, float), np.array(b, float), cruz(np.array(n, float))
        return (b, a, n) if (b - a) @ np.array([n[1], -n[0]]) < 0 else (a, b, n)

    def rect(self, a, b, y0, y1, n, uv, capa, sale=0., luz=False):
        a, b, n = self.vista(a, b, n)
        if y1 - y0 < .02 or np.hypot(*(b - a)) < .05:
            return
        a, b = a + n * sale, b + n * sale
        u0, v0, u1, v1 = uv
        self.cuadro([[a[0], y1, a[1]], [b[0], y1, b[1]], [b[0], y0, b[1]], [a[0], y0, a[1]]], [[u0, v0], [u1, v0], [u1, v1], [u0, v1]], [n[0], 0, n[1]], capa, luz)

    def liso(self, q, n, color):
        u0, v0, u1, v1 = tex.celda(color)
        self.cuadro(q, [[u0, v0], [u1, v0], [u1, v1], [u0, v1]], n, 's_varios')

    def pano(self, a, b, y0, y1, n, color, sale=0.):
        self.rect(a, b, y0, y1, n, tex.celda(color), 's_varios', sale)

    def tira(self, a, b, y0, y1, n, capa, k, ancho=None, filas=1, sale=0., u0=0., luz=True, de=8):
        """Una o varias franjas del dibujo estiradas entre y0 y y1. ancho: metros de un dibujo."""
        L = np.hypot(*(np.array(b, float) - np.array(a, float)))
        veces = max(1, round(L / ancho * 2) / 2) if ancho and L > ancho * .4 else (L / ancho if ancho else 1)
        self.rect(a, b, y0, y1, n, (u0, k / de + .0015, u0 + veces, (k + filas) / de - .0015), capa, sale, luz)

    def pisos(self, a, b, y0, y1, n, capa, ancho, piso, luz=True, sale=0., entero=True, u0=0.):
        """Fachada de pisos iguales contados desde arriba."""
        L = np.hypot(*(np.array(b, float) - np.array(a, float)))
        if L < .05 or y1 - y0 < .02:
            return
        m = max(1, round(L / ancho * 2) / 2) if entero and L > ancho * .4 else L / ancho
        self.rect(a, b, y0, y1, n, (u0, 0, u0 + m, (y1 - y0) / piso / 8), capa, sale, luz)

    def aviso(self, a, b, y0, y1, n, cual, sale=.08, luz=True, canto=None):
        """Letrero sobre la pared; canto: metros que sobresale, con sus lados."""
        capa, uv = tex.region(cual)
        self.rect(a, b, y0, y1, n, uv, capa, sale if canto is None else canto, luz)
        if canto:
            a, b, n = self.vista(a, b, n)
            t = cruz(b - a)
            for p, m in ((a, -t), (b, t)):
                self.pano(p, p + n * canto, y0, y1, m, 'gris_osc')
            for y, m in ((y0, -1), (y1, 1)):
                self.liso([[v[0], y, v[1]] for v in (a, b, b + n * canto, a + n * canto)], [0, m, 0], 'gris_osc')

    def centrado(self, a, b, n, medio, ancho):
        """Trozo de la pared a-b: medio (0 a 1, de izquierda a derecha de quien mira) y ancho en metros."""
        a, b, n = self.vista(a, b, n)
        t = cruz(b - a)
        c = a + (b - a) * medio
        return c - t * ancho / 2, c + t * ancho / 2

    def escalones(self, piezas, base, pared, techo='cubierta', borde=0., colorborde='concreto', toca=True):
        """Volumen de piezas con alturas distintas, sin muros por dentro. pared(a, b, y0, y1, n, L, tope): pinta una pared."""
        H = sorted({h for _, h in piezas})
        antes = base
        for i, h in enumerate(H):
            g = union(*[q for q, k in piezas if k >= h])
            for p in partes(g):
                for a, b, n, L, _ in self.lados(p):
                    pared(a, b, antes, h, n, L, h)
                    if i == 0 and toca:
                        self.choque.append((a, b, base, h))
            arriba = union(*[q for q, k in piezas if k > h]) if i + 1 < len(H) else None
            for p in partes(g.difference(arriba.buffer(-.02)) if arriba is not None else g):
                for t in partes(p):
                    self.tapa(t, h, techo)
            if borde:   # antepecho por las dos caras, sobre lo que queda a la vista
                for p in partes(g):
                    d = p.buffer(-.25, join_style=2)
                    if d.is_empty:
                        continue
                    for a, b, n, L, _ in self.lados(p):
                        self.pano(a, b, h, h + borde, n, colorborde)
                    for a, b, n, L, _ in self.lados(d):
                        self.pano(a, b, h, h + borde, -n, colorborde)
                    self.tapa(p.difference(d), h + borde, colorborde)
            antes = h

    def tapa(self, g, y, color='cubierta', arriba=True):
        for p in partes(g):
            super().tapa(p, y, color, arriba)

    def suelo_de(self, g):
        q = shapely.get_coordinates(g)
        y = self.y(q[:, 0], q[:, 1])
        return float(y.min()), float(y.max())

    def losa(self, g, y0, y1, color, abajo=None):
        """Placa que se ve por todas sus caras."""
        self.caja(g, y0, y1, color, color)
        self.tapa(g, y0, abajo or color, False)

    def aguas(self, a, b, ancho, y, alto, alero=.7, teja='teja'):
        """Cubierta de teja a cuatro aguas sobre el rectangulo de eje a-b."""
        a, b = np.array(a, float), np.array(b, float)
        t = cruz(b - a)
        w = np.array([-t[1], t[0]])
        m = ancho / 2 + alero
        A, B = a - t * alero, b + t * alero
        q = [A + w * m, B + w * m, B - w * m, A - w * m]
        c, d = A + t * m, B - t * m
        if (d - c) @ t < 0:
            c = d = (A + B) / 2
        P = lambda p, h: [p[0], y + h, p[1]]
        Lg, lado = np.hypot(*(B - A)) / 2.4, np.hypot(m, alto) / 2.4
        for u, v, r, s, n in ((q[0], q[1], d, c, w), (q[2], q[3], c, d, -w)):
            for color, z in (('teja', 0.), (None, -.16)):
                Q = [P(u, z), P(v, z), P(r, alto + z), P(s, alto + z)]
                N = np.array([n[0] * alto, m, n[1] * alto])
                self.cuadro(Q, [[0, lado], [Lg, lado], [Lg - m / 2.4, 0], [m / 2.4, 0]], N, teja) if color else self.liso(Q, -N, 'rojo')
        for u, v, r, n in ((q[1], q[2], d, t), (q[3], q[0], c, -t)):
            for color, z in (('teja', 0.), (None, -.16)):
                Q = [P(u, z), P(v, z), P(r, alto + z), P(r, alto + z)]
                N = np.array([n[0] * alto, m, n[1] * alto])
                self.cuadro(Q, [[0, lado], [m / 1.2, lado], [m / 2.4, 0], [m / 2.4, 0]], N, teja) if color else self.liso(Q, -N, 'rojo')
        for i in range(4):
            u, v = q[i], q[(i + 1) % 4]
            n = np.array([(v - u)[1], -(v - u)[0]])
            n = n if n @ ((u + v) / 2 - (A + B) / 2) > 0 else -n
            self.pano(u, v, y - .16, y, n, 'rojo')

    def malla(self, a, b, y0a, y0b, alto, capa='reja_negra', ancho=2.):
        """Reja calada, por las dos caras."""
        a, b = np.array(a, float), np.array(b, float)
        L = np.hypot(*(b - a))
        if L < .1:
            return
        self.w.cara([[a[0], y0a + alto, a[1]], [b[0], y0b + alto, b[1]], [b[0], y0b, b[1]], [a[0], y0a, a[1]]], [[0, .01], [L / ancho, .01], [L / ancho, .99], [0, .99]],
                    [(b - a)[1], 0, -(b - a)[0]], capa, 'cerca')

    def murete(self, a, b, alto, grueso, color=None, capa=None, k=None, m=4., hunde=.5, mitad=True):
        """Muro bajo que sigue el suelo, con sus dos caras, tapa y puntas."""
        a, b = np.array(a, float), np.array(b, float)
        L = np.hypot(*(b - a))
        n = max(1, round(L / 6))
        P = [a + (b - a) * i / n for i in range(n + 1)]
        Y = [float(self.y(np.array([p[0]]), np.array([p[1]]))[0]) for p in P]
        t = cruz(b - a)
        w = np.array([-t[1], t[0]]) * grueso / 2
        for i in range(n):
            p, q, y, z = P[i], P[i + 1], Y[i], Y[i + 1]
            for s in (1, -1):
                Q = [[*(p + s * w)[:1], y + alto, (p + s * w)[1]], [(q + s * w)[0], z + alto, (q + s * w)[1]], [(q + s * w)[0], z - hunde, (q + s * w)[1]], [(p + s * w)[0], y - hunde, (p + s * w)[1]]]
                if capa:
                    u0, u1 = i * L / n / m, (i + 1) * L / n / m
                    v0, v1 = (0, (alto + hunde) / m) if k is None else k
                    if s == 1:
                        u0, u1 = -u0, -u1
                    self.cuadro(Q, [[u0, v0], [u1, v0], [u1, v1], [u0, v1]], [s * w[0], 0, s * w[1]], capa)
                else:
                    self.liso(Q, [s * w[0], 0, s * w[1]], color)
            self.liso([[(p + w)[0], y + alto, (p + w)[1]], [(q + w)[0], z + alto, (q + w)[1]], [(q - w)[0], z + alto, (q - w)[1]], [(p - w)[0], y + alto, (p - w)[1]]], [0, 1, 0], color or 'concreto')
            self.choque.append((p, q, min(y, z) - .3, max(y, z) + max(alto, 1.2)))
        for p, y, s in ((a, Y[0], -1), (b, Y[-1], 1)):
            self.pano(p + w, p - w, y - hunde, y + alto, s * t, color or 'ladrillo')
        return list(zip(P, Y))

    def verja(self, a, b, bajo=.6, alto=1.8, reja='reja_negra', color='ladrillo', grueso=.3):
        """Murete de ladrillo con reja encima."""
        P = self.murete(a, b, bajo, grueso, color)
        for (p, y), (q, z) in zip(P[:-1], P[1:]):
            self.malla(p, q, y + bajo, z + bajo, alto, reja)

    def cilindro(self, c, r, y0, y1, color, n=14, tapa=None):
        t = np.arange(n) * 2 * np.pi / n
        self.caja(Polygon(np.c_[c[0] + r * np.cos(t), c[1] + r * np.sin(t)]), y0, y1, color, tapa or color)


def ladrillo(o, capa='s_lad_naranja', m=8.):
    def f(a, b, y0, y1, n, L, tope=None):
        o.rect(a, b, y0, y1, n, (0, (3000 - y1) / m, L / m, (3000 - y0) / m), capa)
    return f


def color(o, c):
    return lambda a, b, y0, y1, n, L, tope=None: o.pano(a, b, y0, y1, n, c)


# --- Usaquen, de sur a norte ---------------------------------------------------
def lumina(o):
    """Caja blanca de dos pisos de vidrio, volada sobre una base de ladrillo."""
    A, B, C, Dd = (56., -8397.), (60.5, -8415.5), (-25., -8444.), (-31.5, -8425.)
    g = G(A, B, C, Dd)
    y = float(o.y(np.array([50.]), np.array([-8410.]))[0])
    base = G((49., -8399.5), (52.6, -8413.), (-23., -8441.6), (-30., -8426.))
    yb = o.suelo_de(base)[0] - .5
    y1, y2, y3 = y + 5.6, y + 7., y + 15.2
    lad = ladrillo(o)
    for a, b, n, L, _ in o.lados(base):
        lad(a, b, yb, y1 + .1, n, L)
        o.choque.append((a, b, yb, y1))
        if L > 40 and cerca_de(rumbo(n), 200, 40):   # costado de la calle 115
            p, q = o.centrado(a, b, n, .42, 36.)
            o.tira(p, q, y + .2, y1 - .4, n, 's_lumina', 3, 18., sale=.06)
            p, q = o.centrado(a, b, n, .80, 12.)
            o.pano(p, q, yb, y1 - .2, n, 'blanco', .07)
            p, q = o.centrado(a, b, n, .92, 7.)
            o.tira(p, q, y + .8, y1 - .6, n, 's_locales', 7, 10., sale=.08)
        elif L < 16 and cerca_de(rumbo(n), O_, 50):
            p, q = o.centrado(a, b, n, .55, 8.)
            o.pano(p, q, y, y + 3.6, n, 'sombra', .06)
            p, q = o.centrado(a, b, n, .55, 5.)
            o.aviso(p, q, y + 3.7, y + 4.5, n, 'entrada', .1)
            p, q = o.centrado(a, b, n, .12, 3.)
            o.tira(p, q, y, y + 4.2, n, 's_locales', 4, 8., sale=.07)
    o.tapa(g, y1, 'blanco', False)
    for a, b, n, L, _ in o.lados(g):
        a, b, n = o.vista(a, b, n)
        t = cruz(b - a)
        P = lambda s: a + t * s   # noqa: B023
        o.pano(a, b, y1, y2, n, 'blanco')
        o.pano(a, b, y3 - .8, y3 + .5, n, 'blanco')
        if L < 25 and cerca_de(rumbo(n), O_, 50):    # la esquina de vidrio sobre la Septima
            o.tira(a, b, y2, y3 - .8, n, 's_lumina', 0, 12., filas=2)
            o.pano(P(0), P(.5), y2, y3 - .8, n, 'blanco', .03)
        elif cerca_de(rumbo(n), 200, 40):
            # de la esquina hacia el oriente: vidrio, letrero, y tramos de vidrio y ranuras
            s, turno = 0., [('v', 13.), ('r', 11.), ('v', 15.), ('r', 11.), ('v', 15.), ('r', 11.), ('v', 20.)]
            for q, w in turno:
                w = min(w, L - s)
                if w <= 0:
                    break
                o.tira(P(s), P(s + w), y2, y3 - .8, n, 's_lumina', 0 if q == 'v' else 2, 12., filas=2 if q == 'v' else 1)
                o.pano(P(s), P(s + .35), y2, y3 - .8, n, 'blanco', .04)
                s += w
        else:
            cer = o.vista(a, b, n)
            o.tira(cer[0], cer[1], y2, y3 - .8, n, 's_lumina', 4, 24., luz=False)
            if cerca_de(rumbo(n), 20, 40):   # costado norte: dos ventanas grandes y el resto ciego
                o.tira(P(L - 1.), P(L - 9.), y2 + .2, y3 - 1., n, 's_lumina', 0, 8., filas=2, sale=.05)
                o.tira(P(L - 10.), P(L - 17.), y2 + .2, y3 - 1., n, 's_lumina', 2, 14., sale=.05)
        if cerca_de(rumbo(n), 200, 40):   # el letrero vertical, inclinado sobre la calle
            o.aviso(P(5.6), P(9.8), y1 - 1.6, y3 + 1.6, n, 'lumina', canto=.9)
            o.pano(P(5.6), P(9.8), y3 + .5, y3 + 1.6, -n, 'carbon')
    den = g.buffer(-.4, join_style=2)
    for a, b, n, L, _ in o.lados(den):
        o.pano(a, b, y3 - .2, y3 + .5, -n, 'blanco_sucio')
    o.tapa(g.difference(den), y3 + .5, 'blanco')
    o.tapa(den, y3 - .2, 'cubierta')
    alto = G((20., -8408.), (17.8, -8415.), (-14., -8425.5), (-12., -8418.5))
    o.caja(alto, y3 - .2, y3 + 3.4, 'gris', 'cubierta')
    # jardinera de helechos junto al anden de la calle 115
    e = [np.array(p) for p in ((47., -8414.5), (12., -8427.5))]
    P_ = o.murete(e[0], e[1], .7, .3, 'concreto')
    o.w.cara([[e[0][0], P_[0][1] + 1.2, e[0][1]], [e[1][0], P_[-1][1] + 1.2, e[1][1]], [e[1][0] + .4, P_[-1][1] + 1.6, e[1][1] + 1.6], [e[0][0] + .4, P_[0][1] + 1.6, e[0][1] + 1.6]],
             [[0, 1], [18, 1], [18, 0], [0, 0]], [0, 1, -.4], 'seto', 'medio')
    o.w.cara([[e[0][0], P_[0][1] + 1.2, e[0][1]], [e[1][0], P_[-1][1] + 1.2, e[1][1]], [e[1][0], P_[-1][1] + .4, e[1][1]], [e[0][0], P_[0][1] + .4, e[0][1]]],
             [[0, 0], [18, 0], [18, .4], [0, .4]], [-.35, 0, -.93], 'seto', 'medio')


def hacienda(o):
    """La casona colonial sobre la Septima, el portal de piedra y el centro comercial de ladrillo que la rodea."""
    a, b = np.array([11.6, -8250.]), np.array([34.6, -8309.5])     # frente, de norte a sur
    t = cruz(b - a)
    n = np.array([-t[1], t[0]])
    n = n if n[0] > 0 else -n       # hacia la Septima
    L = np.hypot(*(b - a))
    q = np.array([a + t * s for s in np.linspace(0, L, 9)])
    y = float(np.median(o.y(q[:, 0], q[:, 1])))
    yb = float(o.y(q[:, 0], q[:, 1]).min()) - .6
    H, f = 7.4, 9.
    alas = [(a + t * 0 - n * f / 2, a + t * L - n * f / 2)] + [(a + t * s - n * f, a + t * s - n * 31.) for s in (4.2, L * .5, L - 4.2)] + [(a - n * 30.5 + t * 0, a - n * 30.5 + t * L)]
    cuerpo = union(*[LineString([p, r]).buffer(w / 2, cap_style=2) for (p, r), w in zip(alas, (f, 8.4, 8.4, 8.4, 8.))])

    for p in partes(cuerpo):
        for i, k, m, l, _ in o.lados(p):
            if l > 5:
                veces = max(1, round(l / 14.))
                o.rect(i, k, y, y + H, m, (0, 0, veces, 1), 's_hacienda', 0, True)
                o.pano(i, k, yb, y, m, 'piedra_osc')
            else:
                o.pano(i, k, yb, y + H, m, 'blanco')
            o.choque.append((i, k, yb, y + H))
    for (p, r), w in zip(alas, (f, 8.4, 8.4, 8.4, 8.)):
        o.aguas(p, r, w, y + H, 2.7 if w == f else 2.5)
    for s in (.32, .78):     # chimeneas
        c = a + t * L * s - n * 4.5
        o.poste(c, .9, y + H + 1.6, y + H + 4.2, 'blanco')
        o.poste(c, 1.25, y + H + 4.2, y + H + 4.5, 'piedra_osc')
    # portada de piedra con frontis
    c = a + t * L * .40
    P = lambda s, h, z: [*(c + t * s + n * z)[:1], y + h, (c + t * s + n * z)[1]]
    for s in (-1.35, 1.05):
        o.caja(Polygon([c + t * s, c + t * (s + .3), c + t * (s + .3) + n * .3, c + t * s + n * .3]), yb, y + 3., 'piedra')
    o.caja(Polygon([c - t * 1.6, c + t * 1.6, c + t * 1.6 + n * .4, c - t * 1.6 + n * .4]), y + 3., y + 3.35, 'piedra', 'piedra', True)
    o.liso([P(-1.5, 3.35, .35), P(1.5, 3.35, .35), P(0, 4.3, .35), P(0, 4.3, .35)], [n[0], 0, n[1]], 'piedra')
    o.pano(c - t * 1.05, c + t * 1.05, y - .1, y + 2.95, n, 'rojo', .1)
    # portal del centro comercial, al norte de la casona
    p0, p1 = a - t * 9.5 - n * 1., a - t * .2 - n * 1.
    for s0, s1 in ((0, 2.), (7.3, 9.3)):
        o.caja(Polygon([p0 + t * s0, p0 + t * s1, p0 + t * s1 - n * 2, p0 + t * s0 - n * 2]), yb, y + 5., 'piedra', 'piedra')
    o.caja(Polygon([p0, p1, p1 - n * 2, p0 - n * 2]), y + 4.4, y + 7.2, 'piedra', 'piedra', True)
    o.aviso(p0 + t * .4, p1 - t * .4, y + 4.8, y + 6.9, n, 'hsb', .06)
    o.aviso(p0 + t * .4, p1 - t * .4, y + 4.8, y + 6.9, -n, 'hsb', 2.06)
    o.malla(p0 + t * 2 - n * 1, p0 + t * 7.3 - n * 1, y, y, 4.4)
    # muro de piedra del parqueadero y su aviso luminoso
    m0, m1 = np.array([35.6, -8312.5]), np.array([46.5, -8339.])
    P_ = o.murete(m0, m1, 1.15, .4, 'piedra', 's_patria', (.505, .745), 8.)
    for (p, h), (q_, z) in zip(P_[:-1], P_[1:]):
        o.malla(p, q_, h + 1.15, z + 1.15, 1.5)
    c = np.array([41., -8341.])
    h = float(o.y(c[:1], c[1:])[0])
    pie = Polygon([c + t * i * 1.5 + n * j * 1. for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1))])
    o.caja(pie, h - .4, h + 2.4, 'negro', 'negro')
    o.caja(pie.buffer(-.02), h + 2.4, h + 10.6, 'azul', 'negro')
    for s in (1, -1):
        o.aviso(c - t * 1.45, c + t * 1.45, h + 2.6, h + 10.4, s * n, 'totem', 1.04)
    # centro comercial de ladrillo
    lad = ladrillo(o)

    def mall(a_, b_, y0, y1, m, l, tope):
        lad(a_, b_, y0, y1, m, l)
        if l > 9 and tope - y0 > 4:
            k = int((y1 - y0 - 1.2) // 4.2)
            for i in range(max(1, k)):
                top = y1 - 1.4 - i * 4.2
                o.tira(a_, b_, top - 2.2, top, m, 's_locales', 4 if i % 2 else 7, 16., sale=.05)
    nor = cat('hsb', 27)
    y0 = o.suelo_de(nor)[0]
    o.escalones([(nor, y0 + 18.5)], y0 - .5, mall, 'canela', 1.1, 'ladrillo')
    sur = cat('hsb', 67)
    y0 = o.suelo_de(sur)[0]
    o.escalones([(sur, y0 + 9.)], y0 - .5, mall, 'cubierta', .8, 'ladrillo')
    # local rojo y pantalla, al norte de Lumina
    lo = cat('hsb', 1)
    y0, ya = o.suelo_de(lo)
    o.escalones([(lo, ya + 8.2)], y0 - .5, mall, 'cubierta', .8, 'blanco')
    for a_, b_, m, l, _ in o.lados(lo):
        if cerca_de(rumbo(m), O_, 45) and l > 15:
            p, r = o.centrado(a_, b_, m, .74, 13.)
            o.tira(p, r, ya + 1.8, ya + 8.4, m, 's_lumina', 6, None, 2, sale=.35)
            for e, w in ((p, p - r), (r, r - p)):
                o.pano(e, e + cruz(m) * .35, ya + 1.8, ya + 8.4, w, 'negro')
            p, r = o.centrado(a_, b_, m, .30, 6.)
            o.pano(p, r, y0 - .4, ya + 8.8, m, 'rojo_vivo', .3)
            for e, w in ((p, p - r), (r, r - p)):
                o.pano(e, e + cruz(m) * .3, y0 - .4, ya + 8.8, w, 'rojo_vivo')
            o.aviso(p, r, ya + 6.9, ya + 8.4, m, 'olimpica', .36)
            p, r = o.centrado(a_, b_, m, .30, 3.4)
            o.pano(p, r, y0, ya + 6.2, m, 'sombra', .34)


def avenida116(o):
    """Frente a la Hacienda: la torre del W y las tres que la acompanan."""
    def torre(g, h, capa, piso, base, colorbase='concreto', techo='cubierta', ancho=12.):
        y0, y1 = o.suelo_de(g)

        def pared(a, b, u, v, n, L, tope):
            corte = y1 + base
            o.pano(a, b, u, min(v, corte), n, colorbase)
            if L > 6:
                o.tira(a, b, y1 + .3, corte - .8, n, 's_locales', 4, 16., sale=.05)
            o.pisos(a, b, max(u, corte), v, n, capa, ancho, piso)
        o.escalones([(q, y1 + k) for q, k in (h if isinstance(h, list) else [(g, h)])], y0 - .5, pared, techo, 1.1, colorbase if capa != 's_w' else 'carbon')
        return y1
    # W: hombro ancho y torre mas angosta encima
    hombro = G((209., -8376.), (186., -8308.), (212., -8299.), (235., -8367.))
    alta = G((207., -8364.), (192., -8317.), (215., -8309.), (230., -8356.))
    y = torre(hombro, [(hombro, 62.), (alta, 106.)], 's_w', 3.55, 5.5, 'gris_osc')
    # el costado de vidrio lleva dos lineas verticales claras
    v = cruz(np.array([-23., 68.]))
    n = cruz(np.array([-68., -23.]))
    p = np.array([209., -8376.]) + v * 8.
    o.pano(p, p + v * .35, y + 6, y + 62, n, 'cromo', .08)
    p = np.array([209., -8376.]) + v * 60.
    o.aviso(p, p + v * 4.5, y + 62.4, y + 65.6, n, 'marcaw', .1)
    o.pano(p, p + v * 4.5, y + 62.4, y + 65.6, -n, 'gris_osc', -.05)
    torre(cat('wh', 64, 104), 72., 's_beige_azul', 3.5, 6., 'concreto')
    torre(cat('wh', 58, 78), 56., 's_beige_azul', 3.5, 7., 'crema')
    g = cat('wh', 50, 113, 122)
    torre(g, 58., 's_granito', 3.5, 6.5, 'concreto')


def patria(o):
    """Teatro Patria: portico gris con columnas, bloques escalonados y la sala de ladrillo que baja hacia atras."""
    f0, f1, f2, f3 = (np.array(p) for p in ((359.4, -9219.8), (373., -9246.), (388.9, -9238.), (373.8, -9212.5)))
    y = float(np.median(o.y(np.array([366., 372., 360.]), np.array([-9232., -9243., -9222.])))) + 1.1
    yb = o.suelo_de(G(f0, f1, f2, f3))[0] - .6
    n = cruz(np.array([f0[1] - f1[1], f1[0] - f0[0]]))
    n = n if n[0] < 0 else -n
    t = cruz(f1 - f0)
    L = np.hypot(*(f1 - f0))
    # gradas de la plazoleta
    for i, c in enumerate(('ladrillo', 'mango', 'mango', 'mango')):
        h = y - .28 * i
        g = Polygon([f0 - t * 2 - n * 1 + n * 0, f0 - t * 2 + n * (3.2 + i * .45), f1 + t * .5 + n * (3.2 + i * .45), f1 + t * .5 - n * 1])
        o.caja(g, yb, h - .001 * i, c, 'concreto' if i == 0 else c)
    # portico: columnas oscuras, fondo de piedra y puertas, cornisa
    fondo0, fondo1 = f0 - n * 4.6, f1 - n * 4.6
    o.tira(fondo0, fondo0 + t * 7., y, y + 4., n, 's_patria', 2, 8., de=4, luz=False)
    o.tira(fondo0 + t * 7., fondo0 + t * 21., y, y + 4., n, 's_patria', 3, 14., de=4)
    o.pano(fondo0 + t * 21., fondo1, y, y + 4., n, 'gris')
    for s in np.linspace(.6, L - .6, 8):
        o.cilindro(f0 + t * s + n * .4, .27, y - .1, y + 4., 'gris_osc', 10)
    corn = Polygon([f0 - t * 1.2 + n * 1.2, f1 + t * .4 + n * 1.2, f1 + t * .4 - n * 6, f0 - t * 1.2 - n * 6])
    o.losa(corn, y + 4., y + 5.7, 'gris', 'blanco_sucio')
    o.aviso(f0 + t * (L / 2 - 6.5), f0 + t * (L / 2 + 6.5), y + 4.15, y + 5.55, n, 'patria', 1.24)
    # la cornisa voltea por el costado de la calle 103
    lado = -t
    o.losa(Polygon([f0 - n * 6 - t * 1.2, f3 - t * 1.2 - n * 2, f3 + t * 1, f0 - n * 6 + t * 1]), y + 4., y + 5.7, 'gris', 'blanco_sucio')
    for s in (3., 9.):
        o.cilindro(f0 - n * s - t * .6, .27, yb, y + 4., 'gris_osc', 10)
    # vestibulo, bloque del segundo piso y torre del escenario
    v0 = Polygon([fondo0, fondo1, f2, f3])
    o.escalones([(v0, y + 6.)], yb, color(o, 'gris'), 'cubierta')
    b1 = Polygon([f0 - n * 5.4 + t * 5, f1 - n * 5.4 - t * 2.5, f2 - t * 2.5, f3 + t * 5])
    o.escalones([(b1, y + 10.4)], y + 5.9, color(o, 'blanco_sucio'), 'cubierta', toca=False)
    a_, b_ = f0 - n * 5.4 + t * 8, f1 - n * 5.4 - t * 6.
    m = (a_ + b_) / 2
    for z, s in ((0., 1), (9., -1)):   # frontis a dos aguas
        A, B, M = a_ - n * z, b_ - n * z, m - n * z
        o.liso([[A[0], y + 10.4, A[1]], [B[0], y + 10.4, B[1]], [M[0], y + 13.2, M[1]], [M[0], y + 13.2, M[1]]], [s * n[0], 0, s * n[1]], 'gris')
        o.pano(A, B, y + 10.3, y + 10.5, s * n, 'gris')
    for A, w in ((a_, -t), (b_, t)):
        o.liso([[A[0], y + 10.4, A[1]], [(A - n * 9)[0], y + 10.4, (A - n * 9)[1]], [(m - n * 9)[0], y + 13.2, (m - n * 9)[1]], [m[0], y + 13.2, m[1]]], [w[0] * 2.8, 9, w[1] * 2.8], 'cubierta')
    # ventanas del segundo piso hacia la calle 103
    o.tira(f0 - n * 6.5 + t * 4.94, f0 - n * 12.5 + t * 4.94, y + 7., y + 9., lado, 's_lumina', 5, 8.)
    # la sala
    s0, s1, s2, s3 = (np.array(p) for p in ((373.8, -9212.7), (417.1, -9194.7), (424.6, -9211.), (380.6, -9229.6)))
    yr = o.suelo_de(G(s0, s1, s2, s3))[0] - .5
    A0, A1 = y + 12.4, y + 7.6
    for p, q, w in ((s0, s1, np.array([-.384, .923])), (s3, s2, np.array([.384, -.923]))):
        l = np.hypot(*(q - p))
        u = l / 8.
        Q = [[p[0], A0, p[1]], [q[0], A1, q[1]], [q[0], yr, q[1]], [p[0], yr, p[1]]]
        o.cuadro(Q, [[0, .002], [u, .002], [u, .498], [0, .498]], [w[0], 0, w[1]], 's_patria')
        o.choque.append((p, q, yr, A1))
    o.pano(s1, s2, yr, A1, s1 - s0, 'ladrillo')
    o.pano(s0, s3, y + 5.9, A0, s0 - s1, 'blanco_sucio')
    o.choque.append((s1, s2, yr, A1))
    o.liso([[s0[0], A0, s0[1]], [s1[0], A1, s1[1]], [s2[0], A1, s2[1]], [s3[0], A0, s3[1]]], [.05, 1, .02], 'cubierta')


def torre100(o):
    """La torre sin terminar de la calle 100: vidrio espejo, la franja de losas a la vista y el podio en obra negra."""
    slab, podio = cat('c100', 7, 11, 14, 15, 18), cat('c100', 0, 2, 7, 8, 9, 10, 11, 14, 15, 17, 18, 19)
    slab, podio = slab.simplify(1.2), podio.simplify(1.2)
    y0, y = o.suelo_de(podio)
    Hp, Ht = y + 30., y + 104.

    def pared(a, b, u, v, n, L, tope):
        r = rumbo(n)
        o.pano(a, b, u, min(v, y + 4.6), n, 'sombra')
        u = max(u, y + 4.6)
        if v <= Hp + .1:
            if cerca_de(r, 125, 45):    # hacia la Septima, vidrio hasta abajo
                o.pisos(a, b, u, v, n, 's_torre', 12., 3.6, False)
            else:
                o.pisos(a, b, u, v, n, 's_torre_negra', 14., 4., False)
        else:
            o.pisos(a, b, u, v, n, 's_torre', 12., 3.6, False)
    o.escalones([(podio, Hp), (slab, Ht)], y0 - .5, pared, 'cubierta_osc', 1.2, 'carbon')
    # losas sin vidrio en la esquina que mira a la via, y una segunda franja en el frente
    q = np.array(slab.exterior.coords)[:-1]
    esq = q[np.argmin(q[:, 0] - q[:, 1] * .35)]
    frente = [(a, b, n, L) for a, b, n, L, _ in o.lados(slab) if L > 9]
    for a, b, n, L in frente:
        for p, r in ((a, b), (b, a)):
            if np.hypot(*(p - esq)) < .6:
                t = cruz(r - p)
                o.pano(p, p + t * 2.4, Hp - 4, Ht, n, 'negro', .1)
                for k in range(27):
                    h = Hp + k * 3.6
                    if h + .4 < Ht:
                        o.losa(Polygon([p, p + t * 2.4, p + t * 2.4 + n * .7, p + n * .7]), h, h + .4, 'concreto_osc')
    a, b, n, L = max((f for f in frente if cerca_de(rumbo(f[2]), 125, 45)), key=lambda f: f[3])
    p, r = o.centrado(a, b, n, .2, 1.6)
    o.pano(p, r, y + 4.6, Ht - 4, n, 'negro', .06)
    for k in range(24):
        o.pano(p, r, y + 7 + k * 3.95, y + 7.5 + k * 3.95, n, 'concreto_osc', .1)
    # barandas de obra en la cubierta
    for p in partes(slab):
        c = np.array(p.exterior.coords)
        for a, b in zip(c[:-1], c[1:]):
            o.malla(a, b, Ht + 1.2, Ht + 1.2, 1.4, 'malla', 3.)
    # columnas del primer piso y cerramiento con afiches
    for a, b, n, L in [(a, b, n, L) for a, b, n, L, _ in o.lados(podio) if L > 12]:
        for s in np.arange(3, L, 7.):
            c = a + cruz(b - a) * s + n * .5
            o.poste(c, .9, y0 - .5, y + 4.6, 'concreto', cruz(b - a))
    F = [(554., -9658.), (538., -9630.), (524.5, -9603.), (541., -9584.), (566., -9571.)]
    for i, (p, q_) in enumerate(zip(F[:-1], F[1:])):
        P_ = o.murete(p, q_, 2.6, .12, 'negro' if i < 2 else 'verde_osc' if i == 3 else 'negro')
        for k in range(0, len(P_) - 1, 2):
            (u, h), (v, z) = P_[k], P_[k + 1]
            m = cruz(np.array([-(v - u)[1], (v - u)[0]]))
            m = m if m @ (np.array([575., -9620.]) - u) < 0 else -m
            w = cruz(v - u)
            cual = ('aviso1', 'aviso2', 'pendon', 'ensenanza')[(i + k // 2) % 4]
            an = dict(aviso1=4., aviso2=4., pendon=1.6, ensenanza=4.)[cual]
            al = dict(aviso1=2., aviso2=2., pendon=2.1, ensenanza=.6)[cual]
            o.aviso(u + w * .6, u + w * (.6 + an), min(h, z) + .35, min(h, z) + .35 + al, m, cual, .09, luz=False)


def orilla(o, via, z0, z1, paso, sobra, asfalto):
    """Puntos junto a una calzada, del lado oriental, por fuera del anden y sin pisar asfalto."""
    v = D['vias'][via]
    x, z, r = (np.array(v[k]) for k in ('x', 'z', 'right'))
    k = (z > z0) & (z < z1)
    x, z, r = x[k], z[k], r[k]
    d = np.r_[0, np.cumsum(np.hypot(np.diff(x), np.diff(z)))]
    s = np.arange(0, d[-1], paso)
    X, Z, R = np.interp(s, d, x), np.interp(s, d, z), np.interp(s, d, r)
    T = np.gradient(np.c_[X, Z], axis=0)
    T /= np.linalg.norm(T, axis=1)[:, None]
    N = np.c_[-T[:, 1], T[:, 0]]
    N *= np.where(N[:, 0] < 0, 1, -1)[:, None]    # al oriente, x menor
    e = R + sobra
    for i in range(len(s)):
        while e[i] < R[i] + sobra + 14 and asfalto(*(np.array([X[i], Z[i]]) + N[i] * e[i]), 1.8):
            e[i] += .5
    e = np.array([e[max(0, i - 4):i + 5].max() for i in range(len(e))])
    e = np.convolve(np.pad(e, 3, 'edge'), np.ones(7) / 7, 'valid')
    P = np.c_[X, Z] + N * e[:, None]
    ok = np.array([not asfalto(*p, .8) for p in P])
    return P, ok


def canton(o, asfalto):
    """Muro del Canton Norte: murete y pilares de ladrillo con reja blanca en medio."""
    n = 0
    for z0, z1 in ((-9790., -9236.), (-9188., -8962.)):
        P, ok = orilla(o, 'SEN', z0, z1, 4.6, 4.6, asfalto)
        Y = o.y(P[:, 0], P[:, 1])
        for i in range(len(P) - 1):
            if not (ok[i] and ok[i + 1]) or np.hypot(*(P[i + 1] - P[i])) > 7:
                continue
            a, b, t = P[i], P[i + 1], cruz(P[i + 1] - P[i])
            o.murete(a, b, .95, .28, 'ladrillo_osc', 's_lad_naranja', None, 8.)
            y, z = Y[i], Y[i + 1]
            o.malla(a, b, y + .95, z + .95, 1.35, 'i_cerca', 2.7)
            for h in (1.0, 2.26):   # tubos blancos
                w = np.array([-t[1], t[0]])
                for s in (1, -1):
                    q = [[*(a + w * .03 * s), y + h], [*(b + w * .03 * s), z + h]]
                    o.liso([[q[0][0], q[0][2] + .06, q[0][1]], [q[1][0], q[1][2] + .06, q[1][1]], [q[1][0], q[1][2], q[1][1]], [q[0][0], q[0][2], q[0][1]]], [w[0] * s, 0, w[1] * s], 'blanco')
            for s in np.linspace(0, 1, 13)[1:-1]:   # barrotes blancos
                c = a + (b - a) * s
                h = y + (z - y) * s
                w = np.array([-t[1], t[0]])
                for m in (1, -1):
                    o.pano(c - t * .03, c + t * .03, h + .95, h + 2.3, w * m, 'blanco')
            for p, h in ((a, y), (b, z)):
                if p is b and i + 2 < len(P) and ok[i + 2]:
                    continue
                o.poste(p, .62, h - .5, h + 2.45, 'ladrillo', t)
                o.poste(p, .74, h + 2.45, h + 2.57, 'concreto', t)
            n += 1
    print('  tramos de muro del canton', n)


# --- Calle 119 a 127 -------------------------------------------------------------
def santafe(o):
    """Fundacion Santa Fe por el lado de la Septima: urgencias, la torre de rendijas y los bloques ciegos de ladrillo."""
    lad = ladrillo(o)
    q = lambda *p: Polygon([(110 - a / 5.294, -7960 - b / 5.294) for a, b in p])
    emb = q((685, 672), (627, 546), (560, 556), (585, 690))
    alto = q((683, 670), (658, 616), (580, 630), (590, 688))
    torre = q((612, 395), (627, 546), (540, 556), (528, 400))
    dado = q((643, 487), (738, 480), (742, 532), (652, 548))
    norte = q((615, 415), (735, 385), (745, 482), (643, 489))
    ne = q((735, 385), (770, 372), (770, 335), (808, 322), (832, 440), (795, 450), (745, 470))
    y = float(np.median(o.y(np.array([-24., -28.]), np.array([-8072., -8066.]))))
    todo = union(emb, torre, dado, norte, ne)
    yb = o.suelo_de(todo)[0] - .5
    P = [(emb, y + 8.6), (alto, y + 14.8), (torre, y + 20.4), (dado, y + 12.2), (norte, y + 9.2), (ne, y + 9.)]

    def pared(a, b, u, v, n, L, tope):
        lad(a, b, u, v, n, L)
        r = rumbo(n)
        m = (a + b) / 2
        if not cerca_de(r, E_, 60) or L < 4:
            return
        if tope <= y + 8.7 and emb.buffer(.5).contains(Point(m)):
            o.tira(a, b, y, y + 3.5, n, 's_santafe', 5, 18., sale=.05)
            p, w = o.centrado(a, b, n, .62, L * .62)
            o.tira(p, w, y + 3.7, y + 6., n, 's_santafe', 4, 14., sale=.06)
            p, w = o.centrado(a, b, n, .60, L * .7)
            o.tira(p, w, y + 6.4, y + 8.2, n, 's_santafe', 6, 14., sale=.06)
            p, w = o.centrado(a, b, n, .17, 7.6)
            o.aviso(p, w, y + 3.9, y + 5.8, n, 'santafe', .09)
        elif tope > y + 20 and torre.buffer(.5).contains(Point(m)):
            o.tira(a, b, max(u, y + 9.4), y + 19.6, n, 's_santafe', 0, 14., 4, sale=.06)
        elif norte.union(ne).buffer(.5).contains(Point(m)) and tope < y + 9.5:
            p, w = o.centrado(a, b, n, .5, L * .8)
            o.tira(p, w, y + 3.6, y + 6.6, n, 's_santafe', 7, 12., sale=.06)
    o.escalones(P, yb, pared, 'cubierta', .5, 'ladrillo')
    # boveda de ladrillo sobre el bloque del norte
    c = np.array([-25.5, -8046.])
    o.cilindro(c, 6.4, y + 8.8, y + 11.6, 'ladrillo_osc', 18)
    for k, (r0, r1, h0, h1) in enumerate(((6.4, 5.2, 11.6, 13.), (5.2, 3., 13., 14.1), (3., 0., 14.1, 14.6))):
        for i in range(18):
            A, B = (i * 2 * np.pi / 18, (i + 1) * 2 * np.pi / 18)
            p = lambda r, w, h: [c[0] + r * np.cos(w), y + h, c[1] + r * np.sin(w)]
            w = (A + B) / 2
            o.liso([p(r0, A, h0), p(r0, B, h0), p(r1, B, h1), p(r1, A, h1)], [np.cos(w), 1., np.sin(w)], 'ladrillo')
    # el resto del hospital, hacia la carrera 9
    def fondo(a, b, u, v, n, L, tope):
        lad(a, b, u, v, n, L)
        if L > 8 and v - u > 5:
            for i in range(int((v - u - 1.5) // 3.7)):
                p, w = o.centrado(a, b, n, .5, L * .86)
                o.tira(p, w, v - 1.2 - i * 3.7 - 2., v - 1.2 - i * 3.7, n, 's_santafe', i % 4, 14., sale=.05)
    medio = cat('santafe', 26).difference(todo.buffer(.05))
    nuevo = G((68., -8057.), (76.5, -8016.), (35., -8007.5), (28.5, -8049.))
    yn = o.suelo_de(nuevo)[1]
    o.escalones([(max(partes(medio), key=lambda g: g.area), y + 13.5), (nuevo, yn + 36.)], yb, fondo, 'cubierta', .8, 'ladrillo')
    # cerramiento del parqueadero de ambulancias y marquesina
    F = [np.array(p) for p in ((-20.5, -8101.), (-29.5, -8085.), (-39.5, -8066.), (-46.5, -8051.5))]
    o.verja(F[0], F[1])
    o.verja(F[1] + cruz(F[2] - F[1]) * 5, F[2])
    o.verja(F[2], F[3])
    m = np.array([-19.5, -8070.])
    o.losa(Polygon([m, m + [-6, 2.5], m + [-10., 11.], m + [-3.5, 9.]]), y + 2.9, y + 3.1, 'negro')
    for d in ((-5.6, 2.8), (-9.4, 10.6)):
        o.poste(m + np.array(d), .14, y - .2, y + 2.9, 'negro')


def santaana(o):
    g = cat('santafe', 113)
    y0, y = o.suelo_de(g)

    def pared(a, b, u, v, n, L, tope):
        o.pano(a, b, u, min(v, y + 4.4), n, 'piedra')
        if L > 6:
            o.tira(a, b, y + .3, y + 3.7, n, 's_locales', 4, 16., sale=.05)
        o.pisos(a, b, max(u, y + 4.4), v, n, 's_santaana', 12., 3.55)
    o.escalones([(g, y + 33.)], y0 - .5, pared, 'cubierta', 1., 'crema')
    q = cat('santafe', 113).buffer(-6)
    o.caja(max(partes(q), key=lambda w: w.area), y + 33., y + 36.5, 'gris', 'cubierta')


def hampton(o):
    """Hotel Hampton: base de piedra con locales, cinco pisos de ladrillo con aleros rojos y extremos de concreto."""
    g = cat('hampton', 4, 5, 17)
    y0, y = o.suelo_de(g)
    B, H = y + 4.7, y + 21.8

    def pared(a, b, u, v, n, L, tope):
        o.pano(a, b, u, B, n, 'crema')
        if L < 3.5 or cerca_de(rumbo(n), 130, 30):
            o.pano(a, b, B, v, n, 'concreto')
        else:
            o.pisos(a, b, B, v, n, 's_hampton', 14.4, 3.42)
    o.escalones([(g, H)], y0 - .5, pared, 'cubierta', .9, 'concreto')
    a, b, n, L = max(((a, b, n, L) for a, b, n, L, _ in o.lados(g) if cerca_de(rumbo(n), O_, 50)), key=lambda f: f[3])
    a, b, n = o.vista(a, b, n)       # a: norte... izquierda de quien mira desde la via
    t = cruz(b - a)
    # locales
    o.tira(a, b, y - .1, y + 3.1, n, 's_locales', 0, 16., sale=.07)
    s = .8
    for cual, w in (('avvillas', 9.), ('opticas', 5.), ('drogueria', 6.5)):
        if s + w < L - 4:
            o.aviso(a + t * s, a + t * (s + w), y + 3.1, y + 4.2, n, cual, canto=.25)
        s += w + .7
    o.losa(Polygon([a, b, b + n * .5, a + n * .5]), y + 4.25, B + .3, 'crema')
    o.aviso(b - t * 9., b - t * 1., B + .35, B + 2.35, n, 'hampton', .5)
    o.pano(b - t * 9., b - t * 1., B + .35, B + 2.35, -n, 'gris_osc', -.45)
    # machones de concreto en las dos puntas y pergola roja arriba
    for p, w in ((a, t), (b, -t)):
        q = Polygon([p, p + w * 2.6, p + w * 2.6 + n * 1.5, p + n * 1.5])
        o.caja(q, B + .3, H + .9, 'concreto', 'concreto', True)
        for k in range(5):
            m = [B + 1.3 + k * 3.42, B + 3.1 + k * 3.42]
            o.pano(p + w * 1.9, p + w * 2.6, m[0], m[1], n, 'vidrio_osc', 1.54)
    o.losa(Polygon([a + n * 1.2, b + n * 1.2, b + n * 1.5, a + n * 1.5]), H + .5, H + .9, 'concreto')
    for s in np.arange(3.4, L - 2.6, 1.7):
        c = a + t * s
        o.losa(Polygon([c, c + t * .22, c + t * .22 + n * 1.2, c + n * 1.2]), H + .5, H + .75, 'rojo')


def zeekr(o):
    """Hotel bh: concreto gris, dos pisos de vidrio verde y, abajo, el Zeekr House."""
    g = cat('usq', 37)
    y0, y = o.suelo_de(g)
    Z, V, H = y + 4.3, y + 12.2, y + 31.4

    def pared(a, b, u, v, n, L, tope):
        o.pano(a, b, u, y, n, 'gris_osc')
        if L < 2.5:
            o.pano(a, b, y, v, n, 'gris_osc')
            return
        o.tira(a, b, y, Z - .7, n, 's_bh_base', 4, 12., 4)
        o.pano(a, b, Z - .7, Z, n, 'negro')
        o.tira(a, b, Z, V, n, 's_bh_base', 0, 12., 2)
        o.pano(a, b, V - .25, V + .25, n, 'gris_osc', .12)
        o.pisos(a, b, V, v, n, 's_bh', 12., 3.2)
        t = cruz(b - a)
        for s in np.arange(0, L + .1, L / max(1, round(L / 7))):     # columnas de la doble altura
            p = a + t * min(s, L - .5)
            o.pano(p, p + t * .5, y, V, n, 'gris', .1)
        o.pano(a, b, Z - .1, Z + .05, n, 'rojo_vivo', .16)
    o.escalones([(g, H)], y0 - .5, pared, 'cubierta', 1., 'gris')
    F = sorted(((a, b, n, L) for a, b, n, L, _ in o.lados(g)), key=lambda f: -f[3])
    for a, b, n, L in F:
        if cerca_de(rumbo(n), 120, 50) and L > 9:
            p, r = o.centrado(a, b, n, .5, 7.)
            o.aviso(p, r, Z - .75, Z + .15, n, 'zeekr', .22)
            p, r = o.centrado(a, b, n, .22, 2.8)
            o.aviso(p, r, H - 5.2, H - 2.4, n, 'bh', .14)
        if cerca_de(rumbo(n), 200, 40) and L > 9:
            p, r = o.centrado(a, b, n, .5, 7.)
            o.aviso(p, r, Z - .75, Z + .15, n, 'zeekr', .22)
            p, r = o.centrado(a, b, n, .75, 2.8)
            o.aviso(p, r, H - 5.2, H - 2.4, n, 'bh', .14)


def usaquen(o):
    """Usaquen Plaza: dos cuerpos de panel gris sobre vitrinas de carros, con una hendidura verde en medio."""
    g = cat('usq', 11, 14, 48, 54, 12)
    y0, y = o.suelo_de(g)
    B, H = y + 7.6, y + 22.6

    def pared(a, b, u, v, n, L, tope):
        o.pano(a, b, u, y, n, 'gris_osc')
        if L > 4:
            o.tira(a, b, y, y + 3.6, n, 's_locales', 1, 16.)
            o.pano(a, b, y + 3.6, y + 4.6, n, 'gris')
            o.tira(a, b, y + 4.6, B - .5, n, 's_locales', 7, 16.)
            o.pano(a, b, B - .5, B, n, 'carbon')
        else:
            o.pano(a, b, y, B, n, 'carbon')
    o.escalones([(g, B)], y0 - .5, pared, 'cubierta')
    alto = g.buffer(.9, join_style=2).simplify(.6)
    a, b, n, L = max(((a, b, n, L) for a, b, n, L, _ in o.lados(alto) if cerca_de(rumbo(n), O_, 55)), key=lambda f: f[3])
    a, b, n = o.vista(a, b, n)
    t = cruz(b - a)
    m = a + t * L * .5
    hueco = Polygon([m - t * 3, m + t * 3, m + t * 3 - n * 5, m - t * 3 - n * 5])
    dos = alto.difference(hueco)
    o.tapa(alto, B, 'crema', False)
    for p in partes(dos):
        for i, k, w, l, _ in o.lados(p):
            if hueco.buffer(.2).contains(LineString([i, k])):
                o.pano(i, k, B, H, w, 'carbon')
            else:
                o.pisos(i, k, B, H, w, 's_usaquen', 14., 3.75)
        d = p.buffer(-.3, join_style=2)
        for i, k, w, l, _ in o.lados(d):
            o.pano(i, k, H - .9, H, -w, 'gris')
        o.tapa(p.difference(d), H, 'gris')
        o.tapa(d, H - .9, 'agua')
    o.tapa(hueco, B + .01, 'carbon')
    c = m - n * 4.9
    o.rect(c - t * 1.1, c + t * 1.1, B, H, n, (0, 0, 1, 6), 'seto', .06)
    # avisos y marquesina
    f = m - n * .9
    o.losa(Polygon([f - t * 4.2, f + t * 4.2, f + t * 4.2 + n * 1.8, f - t * 4.2 + n * 1.8]), y + 3.4, y + 4.5, 'carbon')
    o.aviso(f - t * 3.4, f + t * 3.4, y + 3.55, y + 4.35, n, 'usaquen', 1.86)
    o.aviso(f - t * 2., f + t * 2., y + 4.7, y + 5.7, n, 'inchcape', .1)
    for s, cual in ((-20., 'subaru'), (12., 'suzuki'), (26., 'gwm')):
        c = f + t * s + n * 30
        i = LineString([c, c - n * 60]).intersection(g.exterior)
        if not i.is_empty:      # la fachada no es recta: cada letrero va sobre su tramo
            e = min(shapely.get_coordinates(i), key=lambda v: np.hypot(*(v - c)))
            o.aviso(e - t * 2.6, e + t * 2.6, y + 3.55, y + 4.75, n, cual, .3)


def torre_byd(o):
    """Torre de fajas de ladrillo claro con el concesionario de doble altura, y a su lado el edificio de vidrio."""
    A, B, C, Dd = (np.array(p) for p in ((-319., -7721.5), (-357., -7697.5), (-344., -7677.5), (-306., -7700.5)))
    g = Polygon([A, B, C, Dd])
    y0, y = o.suelo_de(g)
    V, piso = y + 7.4, 3.65
    lad = ladrillo(o, 's_lad_canela')
    u = cruz(B - A)
    for a, b, n, L, _ in o.lados(g):
        o.pano(a, b, y0 - .5, y, n, 'gris_osc')
        o.tira(a, b, y, V - 2.4, n, 's_locales', 1, 16.)
        o.tira(a, b, V - 2.4, V, n, 's_locales', 7, 12.)
        o.choque.append((a, b, y0, V))
        t = cruz(b - a)
        k = max(1, round(L / 9.))
        for i in range(k + 1):
            p = a + t * np.clip(i * L / k - .6, 0, L - 1.2)
            lad(*o.vista(p + n * .12, p + t * 1.2 + n * .12, n)[:2], y0 - .5, V, n, 1.2)
    antes = None
    for k in range(9):       # los cuatro ultimos pisos se recogen hacia el sur
        r = max(0, k - 4) * 2.6
        q = Polygon([A + u * r, B, C, Dd + u * r])
        y1 = V + k * piso
        if antes is None:
            o.tapa(q, y1, 'canela', False)
        elif antes.difference(q).area > 1:
            o.tapa(antes.difference(q), y1, 'canela')
        for a, b, n, L, _ in o.lados(q):
            o.rect(a, b, y1, y1 + piso, n, (0, (8 - k % 8 - 1) / 8, max(1, round(L / 12)), (8 - k % 8) / 8), 's_byd', 0, True)
        antes = q
    T = V + 9 * piso
    d = antes.buffer(-.3, join_style=2)
    for a, b, n, L, _ in o.lados(antes):
        lad(a, b, T, T + 1., n, L)
    for a, b, n, L, _ in o.lados(d):
        o.pano(a, b, T, T + 1., -n, 'canela')
    o.tapa(antes.difference(d), T + 1., 'canela')
    o.tapa(d, T, 'cubierta')
    o.caja(max(partes(antes.buffer(-7)), key=lambda w: w.area), T, T + 3.4, 'gris', 'cubierta')
    a, b, n = o.vista(A, B, [B[1] - A[1], A[0] - B[0]] if (np.array([B[1] - A[1], A[0] - B[0]]) @ (A - Dd)) > 0 else [A[1] - B[1], B[0] - A[0]])
    t = cruz(b - a)
    L = np.hypot(*(b - a))
    for s, w, cual, h in ((L * .30, 6., 'byd', (-2.3, -.5)), (L * .55, 7., 'spaces', (-2.2, -.6)), (L * .80, 6., 'motorysa', (-2.1, -.8))):
        o.aviso(a + t * (s - w / 2), a + t * (s + w / 2), V + h[0], V + h[1], n, cual, .16)
    # edificio de vidrio
    v = Polygon([(-357.6, -7696.6), (-363.5, -7689.), (-351.5, -7676.), (-344.6, -7677.6)]).buffer(.4, join_style=2).buffer(-.4, join_style=2)
    y0, yv = o.suelo_de(v)

    def pared(i, k, u0, u1, m, l, tope):
        o.pano(i, k, u0, yv, m, 'gris_osc')
        o.tira(i, k, yv, yv + 3.6, m, 's_locales', 6, 16.)
        o.pano(i, k, yv + 3.6, yv + 5., m, 'carbon')
        o.pisos(i, k, yv + 5., u1, m, 's_vidrio', 12., 3.6)
    o.escalones([(v, yv + 26.6)], y0 - .5, pared, 'cubierta', .9, 'azul_marino')
    i, k, m, l = max(((i, k, m, l) for i, k, m, l, _ in o.lados(v) if cerca_de(rumbo(m), 110, 60)), key=lambda f: f[3])
    p, r = o.centrado(i, k, m, .5, min(l - .6, 7.5))
    o.aviso(p, r, yv + 3.7, yv + 4.9, m, 'davivienda', .1)


def colsubsidio(o):
    """Edificio curvo de ladrillo con cintas de vidrio verde."""
    g = cat('byd', 142, 151, 152, 158, 157)
    y0, y = o.suelo_de(g)
    B, H = y + 5.2, y + 22.4

    def pared(a, b, u, v, n, L, tope):
        o.pano(a, b, u, y, n, 'ladrillo_osc')
        if cerca_de(rumbo(n), 110, 75):
            o.tira(a, b, y, y + 3.5, n, 's_locales', 3, 16.)
        else:
            o.pano(a, b, y, y + 3.5, n, 'ladrillo_osc')
        o.pano(a, b, y + 3.5, B, n, 'carbon')
        o.rect(a, b, B, v, n, (0, 0, L / 12, (v - B) / 4.3 / 8), 's_colsub', 0, True)
    o.escalones([(g, H)], y0 - .5, pared, 'cubierta_roja', 1.2, 'ladrillo')
    F = [(a, b, n, L) for a, b, n, L, _ in o.lados(g) if cerca_de(rumbo(n), 115, 60) and L > 4]
    # letreros repartidos por la curva
    borde = sorted(F, key=lambda f: f[0][1])
    total, nombres = 0, ['colsubsidio', 'drogueria', 'ara', 'colsubsidio', 'locatel', 'ara']
    for a, b, n, L in borde:
        w = min(8., L - .6)
        p, r = o.centrado(a, b, n, .5, w)
        o.aviso(p, r, y + 3.6, y + 3.6 + min(1.4, w / 5.5), n, nombres[total % len(nombres)], .12)
        total += 1
    a, b, n, L = max(F, key=lambda f: f[3])
    p, r = o.centrado(a, b, n, .5, 9.)
    o.aviso(p, r, H + 1.3, H + 2.6, n, 'colsubsidio', .1)
    o.pano(p, r, H + 1.2, H + 2.6, -n, 'gris_osc', -.05)


# --- Calle 134 al norte -------------------------------------------------------------
def autogermana(o):
    """Autogermana: lamina perforada sobre la vitrina de los carros, y el BMW Plaza de vidrio en la esquina."""
    hall = G((-436.7, -7075.), (-434.2, -7134.5), (-414.5, -7134.5), (-417.5, -7075.))
    atras = G((-417.4, -7075.), (-413.5, -7126.), (-384., -7126.), (-388., -7074.))
    y = float(np.median(o.y(np.full(5, -437.5), np.linspace(-7080, -7130, 5))))
    yb = min(o.suelo_de(hall)[0], o.suelo_de(atras)[0]) - .5

    def pared(a, b, u, v, n, L, tope):
        if cerca_de(rumbo(n), E_, 30) and tope < y + 12.2:
            o.pano(a, b, u, y + 1.7, n, 'carbon')
            o.tira(a, b, y + 1.7, y + 5., n, 's_locales', 2, 17.)
            o.rect(a, b, y + 5., v, n, (0, 0, L / 8, .47), 's_bmw')
        else:
            o.rect(a, b, u, v, n, (0, 0, L / 8, .47), 's_bmw')
    o.escalones([(hall, y + 12.), (atras, y + 14.5)], yb, pared, 'acero', .6, 'gris')
    a, b, n = o.vista((-436.7, -7075.), (-434.2, -7134.5), (-1, 0))
    t = cruz(b - a)
    L = np.hypot(*(b - a))
    for s in np.arange(0, L + .1, L / 14):   # pilares de la vitrina
        p = a + t * min(s, L - .3)
        o.pano(p, p + t * .3, y + 1.7, y + 5., n, 'blanco', .06)
    o.aviso(a + t * 1., a + t * 9., y + 2.6, y + 4.8, n, 'autogermana', .12)
    o.pano(a + t * 13., a + t * 17., y + 7.6, y + 9.6, n, 'vidrio_osc', .06)
    # muro blanco del norte y jardinera
    m = G((-436.9, -7065.), (-436.7, -7075.), (-421., -7075.), (-421., -7065.))
    o.escalones([(m, y + 9.2)], yb, color(o, 'blanco'), 'cubierta')
    # BMW Plaza
    g = G((-433.2, -7136.), (-432., -7167.), (-407.5, -7166.), (-408.5, -7136.))
    y0, y = o.suelo_de(g)[0], float(o.y(np.array([-434.5]), np.array([-7150.]))[0])
    V, H = y + 5.2, y + 16.2

    def plaza(a, b, u, v, n, L, tope):
        o.pano(a, b, u, y + 2., n, 'gris_osc')
        o.tira(a, b, y + 2., V, n, 's_locales', 4, 16.)
    o.escalones([(g, V)], y0 - .5, plaza)
    caja = g.buffer(.7, join_style=2)
    o.tapa(caja, V, 'blanco', False)
    for a, b, n, L, _ in o.lados(caja):
        o.rect(a, b, V, H, n, (0, .5015, max(1, round(L / 12 * 2) / 2), .5 + 3.05 / 8), 's_bmw', 0, True)
    o.losa(caja.buffer(1.6, join_style=2), H, H + .5, 'gris')
    a, b, n = o.vista((-433.2, -7136.), (-432., -7167.), (-1, 0))
    t = cruz(b - a)
    L = np.hypot(*(b - a))
    a, b = a + n * .7, b + n * .7
    sur = b if b[1] < a[1] else a
    nor = a if b[1] < a[1] else b
    d = cruz(nor - sur)
    o.caja(Polygon([sur - d * .4, sur + d * 2.4, sur + d * 2.4 + n * .9, sur - d * .4 + n * .9]), y0 - .5, H + 1.8, 'blanco')
    o.caja(Polygon([nor + d * .1, nor + d * .8, nor + d * .8 + n * .9, nor + d * .1 + n * .9]), y0 - .5, H + .8, 'blanco')
    o.aviso(sur + d * 3., sur + d * 8.4, y + .9, y + 1.8, n, 'bmwplaza', -.62)
    # lamina con el emblema
    o.pano(sur + d * 4., sur + d * 12., H - 2.6, H + .3, n, 'blanco', .1)
    c = sur + d * 6.6 + n * .16
    for r, k in ((1., 'azul_marino'), (.78, 'blanco'), (.7, 'azul')):
        w = np.arange(16) * 2 * np.pi / 16
        for i in range(16):
            q = [c + n * (.02 * (1.1 - r)), c + d * r * np.cos(w[i]) + n * (.02 * (1.1 - r)), c + d * r * np.cos(w[i] + np.pi / 8) + n * (.02 * (1.1 - r))]
            hh = [H - 1.2, H - 1.2 + r * np.sin(w[i]), H - 1.2 + r * np.sin(w[i] + np.pi / 8)]
            col = k if k != 'azul' or (i // 4) % 2 else 'blanco'
            o.liso([[q[0][0], hh[0], q[0][1]], [q[1][0], hh[1], q[1][1]], [q[2][0], hh[2], q[2][1]], [q[2][0], hh[2], q[2][1]]], [n[0], 0, n[1]], col)


def palatino(o):
    """Centro comercial Palatino: olas turquesa, esquina redonda, portales de columnas y costado sur de ladrillo claro."""
    g = cat('pala', 95)
    c, r = np.array([-402., -5797.]), 13.6
    w = np.arange(28) * 2 * np.pi / 28
    disco = Polygon(np.c_[c[0] + r * np.cos(w), c[1] + r * np.sin(w)])
    g = g.difference(box(-430, -5803., -380, -5770.))
    g = max(partes(g), key=lambda q: q.area).simplify(.5)
    y0, y = o.suelo_de(g)[0], float(np.median(o.y(np.full(6, -423.), np.linspace(-5800, -5900, 6))))
    lad = ladrillo(o, 's_lad_canela')
    B, H = y + 4.8, y + 14.4

    def olas(a, b, u, v, n, L, z0=0., verde=False, largo=24.):
        a, b, n = o.vista(a, b, n)
        o.rect(a, b, u, v, n, (z0 / largo, (.5 if verde else 0) + .003, (z0 + L) / largo, (1. if verde else .5) - .003), 's_palatino', 0)

    def pared(a, b, u, v, n, L, tope):
        q = rumbo(n)
        if cerca_de(q, E_, 35) and L > 3:        # la Septima
            o.pano(a, b, u, y + 1.4, n, 'canela')
            o.tira(a, b, y + 1.4, B, n, 's_locales', 7, 14.)
            i, k, n = o.vista(a, b, n)
            t = cruz(k - i)
            cortes = [0., L]
            for z in (-5852., -5876.):
                s = (z - i[1]) / t[1] if abs(t[1]) > .1 else -1
                if 1 < s < L - 1:
                    cortes.append(s)
            cortes = sorted(cortes)
            for s0, s1 in zip(cortes[:-1], cortes[1:]):
                m = (i + t * (s0 + s1) / 2)[1]
                olas(i + t * s0, i + t * s1, B, v, n, s1 - s0, s0 if not -5876 < m < -5852 else 0, -5876 < m < -5852)
        else:
            lad(a, b, u, v, n, L)
            if L > 20:
                p, e = o.centrado(a, b, n, .5, L * .8)
                o.pano(p, e, y + 5., y + 5.6, n, 'vidrio_osc', .05)
                p, e = o.centrado(a, b, n, .5, L * .7)
                o.pano(p, e, y + 11., y + 11.6, n, 'vidrio_osc', .05)
                p, e = o.centrado(a, b, n, .62, 7.)
                o.pano(p, e, y + 4.6, v - .5, n, 'acero', .12)
                o.pano(p, e, y0, y + 4.4, n, 'sombra', .06)
                p, e = o.centrado(a, b, n, .62, 4.)
                o.aviso(p, e, y + 4.7, y + 5.6, n, 'entrada', .2)
    o.escalones([(g, H)], y0 - .5, pared, 'blanca_teja', .9, 'blanco')
    # tambor de la esquina
    o.tapa(disco, y + 12., 'cubierta')
    va = 0.
    for a, b, n, L, _ in o.lados(disco):
        lad(a, b, y0 - .5, y + 6., n, L)
        olas(a, b, y + 6., y + 11.4, n, L, va, largo=30.)
        o.pano(a, b, y + 11.4, y + 12.6, n, 'gris', 0)
        o.pano(a, b, y + 12., y + 12.6, -n, 'gris', 0)
        o.choque.append((a, b, y0, y + 11))
        va += L
        k = int(round(va / L))
        if k % 7 in (2, 3):
            o.pano(a, b, y + 7.4, y + 10.2, n, 'vidrio_osc', .05)
        if k % 7 in (4, 5) and cerca_de(rumbo(n), 60, 90):
            o.pano(a, b, y + 1.8, y + 4.6, n, 'vidrio_osc', .05)
    alto = Polygon(np.c_[c[0] + 9.4 * np.cos(w), c[1] + 9.4 * np.sin(w)])
    va = 0.
    for a, b, n, L, _ in o.lados(alto):
        olas(a, b, y + 12., y + 16.2, n, L, va, largo=30.)
        va += L
    o.tapa(alto, y + 16.2, 'blanca_teja')
    # portales: hueco oscuro, columnas y marquesina turquesa
    x = min(q[0] for q in g.exterior.coords)
    for z0, z1, letra in ((-5819., -5805., 'palatino'), (-5899., -5887., 'bienvenidos')):
        a, b, n = o.vista((x, z0), (x, z1), (-1, 0))
        t = cruz(b - a)
        L = np.hypot(*(b - a))
        o.pano(a, b, y - .1, y + 9.6, n, 'carbon', .1)
        o.tira(a, b, y, y + 3.8, n, 's_locales', 4, 16., sale=.16)
        o.losa(Polygon([a + n * .1, b + n * .1, b + n * 4.4, a + n * 4.4]), y + 9.6, H + .9, 'blanco')
        for s0, s1, m, u in ((a + n * 4.4, b + n * 4.4, n, L), (a + n * .1, a + n * 4.4, -t, 4.3), (b + n * .1, b + n * 4.4, t, 4.3)):
            i, k, m = o.vista(s0, s1, m)
            olas(i + m * .05, k + m * .05, y + 9.7, H + .8, m, u)
        for s in (.8, L - .8):
            o.cilindro(a + t * s + n * 3.7, .55, y - .4, y + 9.6, 'concreto', 14)
        for k in range(8):    # marquesina curva
            f0, f1 = k / 8, (k + 1) / 8
            h = lambda f: y + 4.2 + 1.2 * np.sin(np.pi * f)
            p, q = a + t * L * (.15 + .7 * f0), a + t * L * (.15 + .7 * f1)
            Q = [[p[0], h(f0), p[1]], [q[0], h(f1), q[1]], [(q + n * 5)[0], h(f1), (q + n * 5)[1]], [(p + n * 5)[0], h(f0), (p + n * 5)[1]]]
            o.liso(Q, [0, 1, 0], 'turquesa')
            o.liso(Q, [0, -1, 0], 'turquesa')
        o.aviso(a + t * (L / 2 - 3.6), a + t * (L / 2 + 3.6), y + 6.6, y + 7.7, n, letra, .2)
    a, b, n = o.vista((x, -5824.), (x, -5835.), (-1, 0))
    o.aviso(a, b, y + 8.6, y + 13.6, n, 'familia', .22)


def quickoil(o):
    """Quick Oil: casa blanca de tres bahias en medio del prado, con su reja verde."""
    g = union(cat('quick', 5), cat('quick', 15)).minimum_rotated_rectangle
    y0, y = o.suelo_de(g)
    H = y + 5.4

    def pared(a, b, u, v, n, L, tope):
        o.pano(a, b, u, y + .6, n, 'verde_osc')
        o.pano(a, b, y + .6, v, n, 'blanco')
    o.escalones([(g, H)], y0 - .4, pared, 'blanca_teja', .35, 'blanco')
    for a, b, n, L, _ in o.lados(g):
        a, b, n = o.vista(a, b, n)
        t = cruz(b - a)
        if cerca_de(rumbo(n), E_, 44) or cerca_de(rumbo(n), O_, 44):
            w = (L - 2.4) / 3
            for k in range(3):
                p = a + t * (.9 + k * (w + .3))
                o.pano(p, p + t * (w - .5), y, y + 3.4, n, 'sombra', .04)
                for h in (1.1, 2.4):
                    o.pano(p + t * .4, p + t * (w - .9), y + h, y + h + .12, n, 'amarillo', .06)
        o.aviso(a + t * .2, b - t * .2, y + 4.2, y + 5.3, n, 'quickoil', .1)
        o.aviso(a + t * (L * .18), b - t * (L * .18), y + 3.55, y + 4.1, n, 'diezmin', .1)
        if cerca_de(rumbo(n), N_, 44):
            o.pano(a + t * 1.2, a + t * 3., y + 2.2, y + 3.4, n, 'verde_osc', .3)
    # cupula de bloque de vidrio en la esquina norte
    q = np.array(g.exterior.coords)[:-1]
    e = q[np.argmax(q[:, 1] - q[:, 0])]
    c = e + cruz(e - np.array(g.centroid.coords[0])) * .2
    o.cilindro(c, 1.5, y - .3, y + 2.2, 'acero', 12)
    for i in range(12):
        A, B = i * np.pi / 6, (i + 1) * np.pi / 6
        for r0, r1, h0, h1 in ((1.5, 1.1, 2.2, 3.2), (1.1, 0, 3.2, 3.6)):
            p = lambda r, w, h: [c[0] + r * np.cos(w), y + h, c[1] + r * np.sin(w)]
            o.liso([p(r0, A, h0), p(r0, B, h0), p(r1, B, h1), p(r1, A, h1)], [np.cos((A + B) / 2), 1, np.sin((A + B) / 2)], 'vidrio_verde')
    # reja verde del anden
    F = [np.array(p) for p in ((-716.8, -5062.), (-717.4, -5080.), (-718.2, -5088.), (-718.8, -5108.), (-719.2, -5116.), (-719.6, -5124.))]
    for i, (p, r) in enumerate(zip(F[:-1], F[1:])):
        if i in (1, 3):     # las dos entradas
            continue
        P = o.murete(p, r, .22, .25, 'concreto')
        for (u, h), (v, z) in zip(P[:-1], P[1:]):
            o.malla(u, v, h + .2, z + .2, 1.5)
            for s in (0, 1):
                o.poste(u + (v - u) * s, .16, min(h, z) - .2, max(h, z) + 1.95, 'verde_osc')


def northpoint(o):
    """North Point: torres 1, 2 y 3, y el podio de lamas con Krystal y la Torre E encima."""
    # torres 1 y 2 y el edificio bajo que las une
    for i, h in ((631, 18), (630, 19)):
        g = cat('north', i).buffer(1.5, join_style=2)
        y0, y = o.suelo_de(g)
        B, H = y + 5.4, y + 5.4 + h * 3.5

        def pared(a, b, u, v, n, L, tope):
            o.pano(a, b, u, y, n, 'concreto')
            o.tira(a, b, y, y + 4.2, n, 's_locales', 4, 16.)
            o.pano(a, b, y + 4.2, B, n, 'blanco')
            o.pisos(a, b, B, v, n, 's_np_blanca', 13., 3.5)
            if h == 19 and L > 8:      # mirador curvo de vidrio de la torre 2
                p, r = o.centrado(a, b, n, .5, L * .66)
                o.pisos(p, r, v - 13.5, v - 3.2, n, 's_np_curva', 14., 3.4, sale=.35)
                o.pano(p, r, v - 14., v - 13.5, n, 'blanco', .4)
                o.pano(p, r, v - 3.2, v - 2.6, n, 'blanco', .4)
            t = cruz(b - a)
            for p in (a, b - t * 1.1):    # machones grises de las esquinas
                o.pano(p, p + t * 1.1, y, v, n, 'concreto', .07)
        o.escalones([(g, H)], y0 - .5, pared, 'blanca_teja', 1., 'blanco')
        o.caja(g.buffer(-4, join_style=2), H, H + 3.4, 'gris', 'cubierta')
        if h == 19:
            o.losa(g.buffer(1.4, join_style=2).difference(g.buffer(-3, join_style=2)), H + 2.8, H + 3.3, 'gris')
        else:
            a, b, n, L = max(((a, b, n, L) for a, b, n, L, _ in o.lados(g) if cerca_de(rumbo(n), O_, 45)), key=lambda f: f[3])
            p, r = o.centrado(a, b, n, .5, 8.)
            o.aviso(p, r, B - 1.15, B - .1, n, 'northpoint', .1)
    g = G((-1026., -3938.), (-1035., -3972.), (-1045., -3970.), (-1037., -3936.))
    y0, y = o.suelo_de(g)
    o.escalones([(g, y + 12.)], y0 - .5, lambda a, b, u, v, n, L, tope: o.rect(a, b, u, v, n, (0, 0, L / 20, .5), 's_np_lama'), 'blanca_teja', .4, 'blanco')
    # torre 3
    g = cat('north', 268, 298, 299, 342, 479, 480).simplify(1.5).buffer(1., join_style=2)
    y0, y = o.suelo_de(g)
    m = g.minimum_rotated_rectangle
    alta = m.buffer(-3.2, join_style=2)

    def t3(a, b, u, v, n, L, tope):
        o.pano(a, b, u, min(v, y + .1), n, 'concreto')
        u = max(u, y)
        if u < y + 6:
            o.tira(a, b, u, y + 4.6, n, 's_locales', 4, 16.)
            o.pano(a, b, y + 4.6, y + 6., n, 'blanco')
            u = y + 6.
        o.pisos(a, b, u, v, n, 's_np_curva', 12., 3.4)
    o.escalones([(m, y + 98.), (alta, y + 110.)], y0 - .5, t3, 'cubierta', 1.2, 'acero')
    # podio: frente redondeado hacia la Septima
    k, e = cat('north', 253), cat('north', 281)
    todo = union(k, e, shapely.convex_hull(union(k, e)).intersection(box(-1064, -4130, -1012, -4052)))
    todo = max(partes(todo), key=lambda q: q.area).simplify(1.).buffer(-7).buffer(9)
    y0, y = o.suelo_de(todo)
    P0, P1 = y + 5.6, y + 37.
    va = [0.]

    def podio(a, b, u, v, n, L, tope):
        o.pano(a, b, u, y, n, 'concreto')
        o.rect(a, b, y, P0, n, (va[0] / 16, 4 / 8 + .002, (va[0] + L) / 16, 5 / 8 - .002), 's_locales', 0, True)
        o.rect(a, b, P0, v, n, (va[0] / 20, 0, (va[0] + L) / 20, 1.), 's_np_lama')
        va[0] += L
    o.escalones([(todo, P1)], y0 - .5, podio, 'cubierta_osc', 1.4, 'blanco')
    o.losa(todo.buffer(1.6), P0 - .5, P0, 'blanco')
    for a, b, n, L, _ in o.lados(todo.buffer(1.1).simplify(.8)):
        if L > 1 and cerca_de(rumbo(n), O_, 100):
            t = cruz(b - a)
            for s in np.arange(.5, L, 6.5):
                o.cilindro(a + t * s, .42, y0 - .3, P0 - .4, 'cromo', 12)
    lados = [(a, b, n, L) for a, b, n, L, _ in o.lados(todo) if cerca_de(rumbo(n), 200, 40)]
    a, b, n, L = max(lados, key=lambda f: f[3])
    if L > 8:
        p, r = o.centrado(a, b, n, .5, min(L - 1, 13.))
        o.aviso(p, r, P0 + 2., P0 + 8.5, n, 'npmall', .12)
    # torres: vidrio en los frentes, balcones hacia el sur y el norte
    for g, h, capa in ((k, 150., 's_np_krystal'), (e, 184., 's_np_torre_e')):
        m = g.minimum_rotated_rectangle.buffer(-2.6, join_style=2)
        alto = m.buffer(-2.2, join_style=2)

        def pared(a, b, u, v, n, L, tope):
            if cerca_de(rumbo(n), O_, 50) or cerca_de(rumbo(n), E_, 50):
                o.pisos(a, b, u, v, n, capa, 12., 3.6)      # noqa: B023
                p, r = o.centrado(a, b, n, .42, L * .16)     # ranura oscura de arriba abajo
                o.pano(p, r, u, v, n, 'negro', .07)
            else:
                p, r = o.centrado(a, b, n, .5, L)
                t = cruz(r - p)
                o.pisos(p, p + t * L * .52, u, v, n, 's_np_balcon', 12., 3.6)
                o.pisos(p + t * L * .52, r, u, v, n, capa, 12., 3.6)      # noqa: B023
        o.escalones([(m, y + h * .955), (alto, y + h)], P1, pared, 'cubierta_osc', 1.2, 'carbon', toca=False)


def bolivar(o):
    """Hospital Simon Bolivar: seis pisos de paneles de ladrillo, piso alto de ventanas corridas y el letrero en la cornisa."""
    g, bajo = cat('bol', 2, 50, 83), cat('bol', 16)
    y0, y = o.suelo_de(g)
    y = (y0 + y) / 2
    B, H = y + 6.6, y + 6.6 + 6 * 3.35
    lad = ladrillo(o)

    def pared(a, b, u, v, n, L, tope):
        o.pano(a, b, u, B, n, 'panete')
        if L > 6:
            o.tira(a, b, y + .8, y + 2.6, n, 's_santafe', 4, 14., sale=.05)
            o.tira(a, b, y + 4., y + 5.4, n, 's_santafe', 7, 12., sale=.05)
        m = max(1, round(L / 5.5)) / 2 if L > 3 else L / 11
        o.rect(a, b, B, H, n, (0, 0, m, 6 / 8), 's_bolivar', 0, True)
        o.tira(a, b, H, H + 1.5, n, 's_locales', 7, 16.)
        lad(a, b, H + 1.5, v, n, L)
    o.escalones([(g, H + 3.7)], y0 - .5, pared, 'cubierta', .5, 'ladrillo')
    c = g.centroid
    o.caja(box(c.x - 9, c.y - 10, c.x + 6, c.y + 9), H + 3.7, H + 6.4, 'ladrillo', 'cubierta')
    a, b, n, L = max(((a, b, n, L) for a, b, n, L, _ in o.lados(g) if cerca_de(rumbo(n), E_, 40)), key=lambda f: f[3])
    p, r = o.centrado(a, b, n, .5, 26.)
    o.aviso(p, r, H + 1.7, H + 3.5, n, 'bolivar', .08)
    y0, y1 = o.suelo_de(bajo)

    def ala(a, b, u, v, n, L, tope):
        lad(a, b, u, v, n, L)
        if L > 6:
            for i in range(3):
                o.tira(a, b, y1 + 1. + i * 3.4, y1 + 2.8 + i * 3.4, n, 's_santafe', 4, 14., sale=.05)
    o.escalones([(bajo.difference(g.buffer(.1)), y1 + 10.8)], y0 - .5, ala, 'cubierta', .5, 'ladrillo')


def cerca_bolivar(o):
    """Malla del anden del hospital; el seto que habia era inventado."""
    F = [np.array(p) for p in ((-1150.4, -2902.), (-1149.9, -2878.), (-1150.2, -2850.), (-1150.9, -2814.))]
    for a, b in zip(F[:-1], F[1:]):
        P = o.murete(a, b, .18, .2, 'concreto')
        for (p, h), (q, z) in zip(P[:-1], P[1:]):
            o.malla(p, q, h + .15, z + .15, 2.2, 'malla', 3.)
            o.poste(p, .09, h - .2, h + 2.45, 'acero')


def servita(o, asfalto):
    """El muro pintado frente al hospital."""
    P, ok = orilla(o, 'SEN', -3004., -2918., 9., 5.2, asfalto)
    for i in range(len(P) - 1):
        if ok[i] and ok[i + 1]:
            a, b = P[i + 1], P[i]
            o.murete(a, b, 1.9, .3, 'gris_osc')
            y, z = o.y(np.array([a[0], b[0]]), np.array([a[1], b[1]]))
            t = cruz(b - a)
            for s in (1, -1):
                n = np.array([-t[1], t[0]]) * s
                p, q, n = o.vista(a, b, n)
                yp, yq = (y, z) if np.allclose(p, a) else (z, y)
                capa, uv = tex.region('graf1' if i % 2 else 'graf2')
                p, q = p + n * .16, q + n * .16
                o.cuadro([[p[0], yp + 1.85, p[1]], [q[0], yq + 1.85, q[1]], [q[0], yq + .05, q[1]], [p[0], yp + .05, p[1]]], [[uv[0], uv[1]], [uv[2], uv[1]], [uv[2], uv[3]], [uv[0], uv[3]]],
                         [n[0], 0, n[1]], capa)


def mariposa(o):
    """Las casas del macromural: planta y pisos de Catastro, y el color segun la altura de la ladera, como se ve desde la Septima."""
    r = np.random.default_rng(164)
    casas = [(shapely.make_valid(Polygon(c['q'])).simplify(.5), c['p'], c['l']) for c in D['mariposa']]
    casas = [(max(partes(g), key=lambda q: q.area), p, l) for g, p, l in casas if g.area > 12 and partes(g)]
    g = np.array([c[0] for c in casas], object)
    pisos = np.array([max(1, min(5, c[1] or 1)) for c in casas])
    q = [shapely.get_coordinates(v.exterior) for v in g]
    corte = np.cumsum([0] + [len(v) for v in q])
    todo = np.concatenate(q)
    ys = o.y(todo[:, 0], todo[:, 1])
    bajo = np.array([ys[a:b].min() for a, b in zip(corte[:-1], corte[1:])])
    alto = np.array([ys[a:b].max() for a, b in zip(corte[:-1], corte[1:])])
    piso = np.where(alto - bajo < 2., alto, (alto + bajo) / 2 + .6)
    tope = piso + pisos * 2.6 + .35
    arbol = shapely.STRtree(g)
    lote = {}
    n = 0
    for i in range(len(g)):
        c = g[i].centroid
        e = bajo[i] - 2582.      # metros sobre la Septima
        ola = 9 * np.sin(c.y / 55.) + 5 * np.sin(c.x / 31.)
        e += ola
        if casas[i][2] not in lote:
            u = r.random()
            if u < .2:
                nombre = 's_mari_ladrillo'
            elif e < 14:
                nombre = ['s_mari_ladrillo', 's_mari_naranja'][int(r.random() < .45)]
            elif e < 38:
                nombre = ['s_mari_naranja', 's_mari_lima'][int(r.random() < .25)]
            elif e < 64:
                nombre = ['s_mari_lima', 's_mari_naranja', 's_mari_rosa'][int(r.choice(3, p=[.78, .12, .1]))]
            elif e < 112:
                nombre = ['s_mari_azul', 's_mari_rosa', 's_mari_lima'][int(r.choice(3, p=[.76, .18, .06]))]
            else:
                nombre = ['s_mari_rosa', 's_mari_ladrillo', 's_mari_azul'][int(r.integers(3))]
            lote[casas[i][2]] = nombre, int(r.integers(4)), int(r.integers(4))
        nombre, col, fila = lote[casas[i][2]]
        h = pisos[i]
        for p in [g[i].exterior]:
            v = np.array(p.coords)
            s = 1 if p.is_ccw else -1
            for a, b in zip(v[:-1], v[1:]):
                L = np.hypot(*(b - a))
                if L < .6:
                    continue
                m = s * np.array([(b - a)[1], -(b - a)[0]]) / L
                # lo que tapan los vecinos, visto en tres puntos: basta un trozo libre para pintarla entera
                tapa = [[tope[j] for j in arbol.query(Point(a + (b - a) * w + m * .3), 'intersects') if j != i] for w in (.04, .5, .96)]
                desde = min(max(v, default=-1e9) for v in tapa)
                if desde > tope[i] - .1:
                    continue
                y0 = bajo[i] - .5
                if desde > piso[i]:
                    y0 = desde - .3
                w = min(.235, L / 6 * .25)
                x0 = col / 4 + .0075 + (0.235 - w) / 2
                veces = max(1, round(L / 6.5))
                t = (b - a) / veces
                for k in range(veces):
                    v1 = (fila + h) / 8 if fila + h <= 8 else 1.
                    o.rect(a + t * k, a + t * (k + 1), y0, tope[i], m, (x0 if veces == 1 else col / 4 + .0075, v1 - (tope[i] - y0) / 2.6 / 8, x0 + w if veces == 1 else col / 4 + .2425, v1), nombre, 0,
                           desde < piso[i] and L > 3)
                    n += 1
        o.tapa(g[i], tope[i], ['cubierta', 'concreto', 'blanca_teja', 'cubierta_roja', 'azul', 'gris'][int(r.choice(6, p=[.36, .22, .17, .1, .06, .09]))])
    print('  casas de La Mariposa', len(g), 'paredes', n)


# --- Terreno, lo que se quita y lo que se guarda ------------------------------------
class Terreno:
    """Alto del suelo del juego en cualquier punto, y donde hay asfalto."""

    def __init__(self, M, R):
        T, As = [], []
        asf = [i for i, q in enumerate(R['a']) if re.match(r'asfalto|cemento_|destapado|losa_', q or '')]
        for t in ('suelo', 'lejos'):
            P = []
            for m in M:
                if m['t'] == t and (m['k'] in ('a', 'b') or m['k'].startswith('o-')) and len(m['f']):
                    f = m['f']
                    P.append(m['p'][f])
                    if t == 'suelo' and m['k'] == 'a':
                        As.append(m['p'][f][np.isin(m['l'][f[:, 0]], asf)])
            T.append(np.concatenate(P))
        self.capas = []
        for p in T:
            n = np.cross(p[:, 1] - p[:, 0], p[:, 2] - p[:, 0])
            p = p[np.abs(n[:, 1]) > .25 * np.linalg.norm(n, axis=1)]
            self.capas.append((p, shapely.STRtree(shapely.polygons(p[:, :, [0, 2]]))))
        self.arbol = shapely.STRtree(shapely.polygons(np.concatenate(As)[:, :, [0, 2]]))

    def asfalto(self, x, z, cerca=0.):
        return len(self.arbol.query(Point(x, z), 'dwithin', distance=cerca)) > 0

    def __call__(self, x, z):
        x, z = np.asarray(x, float), np.asarray(z, float)
        y = np.full(len(x), np.nan)
        q = shapely.points(x, z)
        for p, a in self.capas:
            falta = np.where(np.isnan(y))[0]
            if not len(falta):
                break
            for modo in ('intersects', 'cerca'):
                falta = np.where(np.isnan(y))[0]
                if modo == 'intersects':
                    i, t = a.query(q[falta], 'intersects')
                elif len(falta):
                    i, t = a.query_nearest(q[falta], max_distance=6.)
                else:
                    continue
                v = p[t]
                u, w = v[:, 1] - v[:, 0], v[:, 2] - v[:, 0]
                d = u[:, 0] * w[:, 2] - u[:, 2] * w[:, 0]
                k = np.abs(d) > 1e-6
                i, v, u, w, d = i[k], v[k], u[k], w[k], d[k]
                dx, dz = x[falta[i]] - v[:, 0, 0], z[falta[i]] - v[:, 0, 2]
                b, c = (dx * w[:, 2] - dz * w[:, 0]) / d, (u[:, 0] * dz - u[:, 2] * dx) / d
                if modo == 'cerca':
                    b, c = np.clip(b, 0, 1), np.clip(c, 0, 1)
                h = v[:, 0, 1] + b * u[:, 1] + c * w[:, 1]
                alto = np.full(len(falta), -1e9)
                np.maximum.at(alto, i, h)
                y[falta] = np.where(alto > 0, alto, np.nan)
        return np.where(np.isnan(y), np.nanmedian(y) if np.isfinite(y).any() else 2580., y)


def de_adentro(p, f, fuera):
    """Triangulos de los edificios de `fuera`: cada pared se busca un poco hacia adentro de su propio edificio, asi no se lleva la del vecino."""
    t = p[f].astype(float)
    n = np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0])
    n /= np.maximum(np.linalg.norm(n, axis=1), 1e-9)[:, None]
    c = t.mean(1) - n * .4
    return shapely.contains_xy(fuera, c[:, 0], c[:, 2])


def medianeras(o, fuera, mallas, nombres):
    """Las cajas genericas no traen pared contra el vecino. Al quitar el vecino, esa pared se pone."""
    P, Q = [], []
    k = [i for i, q in enumerate(nombres['b']) if re.match(r'ciu_techo|teja|eternit|concreto|f_', q or '')]
    for m in mallas:
        if m['t'] == 'medio' and m['k'] == 'b' and len(m['f']):
            f = m['f'][np.isin(m['l'][m['f'][:, 0]], k)]
            c = m['p'][f].mean(1)
            P.append(c[:, [0, 2]])
            Q.append(m['p'][f][..., 1].max(1))
    P, Q = np.concatenate(P), np.concatenate(Q)
    n = 0
    for q in D['vecinos']:
        g = max(partes(shapely.make_valid(Polygon(q))), key=lambda v: v.area).simplify(.1)
        b = g.bounds
        i = (P[:, 0] > b[0]) & (P[:, 0] < b[2]) & (P[:, 1] > b[1]) & (P[:, 1] < b[3])
        i[i] = shapely.contains_xy(g.buffer(-.1), *P[i].T)
        if not i.any():
            continue
        # sin contar aleros ni paredes de vecinos mas altos: el techo que tiene adentro
        alto, y0 = float(np.median(Q[i])), o.suelo_de(g)[0]
        for a, b, w, L, _ in o.lados(g):
            if L > .4 and any(shapely.contains_xy(fuera, *(a + (b - a) * v + w * .5)) for v in (.1, .5, .9)):
                o.pano(a, b, y0 - .4, alto, w, 'panete', -.06)
                n += 1
    print('  medianeras', n)


def dibujos():
    C = tex.capas()
    R = hojas()
    pon = lambda viejas, desde, nuevas: viejas[:desde] + [''] * (desde - len(viejas)) + nuevas
    R['h'], R['l'] = pon(R['h'], H0, list(C)), pon(R['l'], L0, ['luz_' + n for n in C])
    tex.hoja([c[0] for c in C.values()]).save(PISTA / 'h1.webp', quality=88, method=6)
    tex.hoja([c[1] for c in C.values()]).save(PISTA / 'luces2.webp', quality=80, method=6)
    JS.write_text(re.sub(r'export const sheets=\{.*\}\n', lambda _: 'export const sheets=' + json.dumps(R, separators=(',', ':')) + '\n', JS.read_text('utf8')), 'utf8')
    return R


# Edificios de Catastro que se cambian. El resto de cada manzana queda como estaba.
QUITA = dict(santafe=(7, 10, 26, 74, 100, 101, 102, 104, 113, 132, 165), hampton=(0, 4, 5, 17), hsb=(1, 7, 18, 27, 39, 47, 67, 69, 72, 79), wh=(0, 50, 58, 59, 63, 64, 74, 78, 81, 84, 95, 96, 104, 109, 113, 117, 122, 123),
             patria=(6, 22), c100=(0, 2, 7, 8, 9, 10, 11, 14, 15, 17, 18, 19, 22, 23), usq=(11, 12, 14, 37, 48, 54, 71), byd=(57, 60, 64, 65, 66, 142, 148, 151, 152, 157, 158),
             bmw=(7, 8, 9, 10, 12, 13, 14, 16, 17, 19, 20, 21, 23, 24, 25, 26, 29, 30, 32, 33, 34, 35), pala=(13, 33, 40, 95), quick=(5, 15), north=(245, 253, 268, 281, 298, 299, 342, 479, 480, 630, 631, 632),
             bol=(2, 10, 16, 17, 44, 50, 68, 83))
# Zonas donde los muros, setos y rejas al azar dan paso a los de verdad.
LIMPIA = [box(-52, -8105, -10, -8040), box(-105, -8080, -80, -8030), box(5, -8345, 60, -8240), box(-35, -8450, 66, -8395), box(340, -9252, 425, -9190), box(515, -9665, 560, -9565),
          box(-240, -7965, -150, -7880), box(-160, -7912, -112, -7860), box(-365, -7735, -300, -7672), box(-398, -7698, -355, -7635), box(-445, -7170, -425, -7060), box(-440, -5915, -415, -5775),
          box(-726, -5130, -690, -5055), box(-1018, -4135, -1004, -3900), box(-1152.5, -2906, -1126, -2812)]
MUROS = {'a': ('ladrillo', 'piedra', 'seto', 'muro_tag', 'ladrillo_tag'), 'b': ('lad_osc', 'lad_ocr', 'lad_claro', 'i_cal', 'concreto'), 'c': ('reja_negra', 'reja', 'malla')}


def principal():
    R = dibujos()
    if sys.argv[1:] == ['dibujos']:
        return
    completas = hojas(True)
    M = {r.name: lee(r) for r in sorted(SEPT.glob('z-*.bin'))}
    todas = [m for L in M.values() for m in L]
    tierra = Terreno(todas, completas)
    print('terreno listo')

    # --- quitar
    casas = [Polygon(c['q']) for c in D['mariposa']]
    fuera = shapely.union_all([shapely.make_valid(Polygon(D[s][str(i)]['q'][0])) for s, L in QUITA.items() for i in L] + [shapely.make_valid(g) for g in casas] + [shapely.make_valid(Polygon(q)) for q in D['dentro']]).buffer(.15)
    franja = []
    for z0, z1, w in ((-9796., -9230., 15.), (-9194., -8956., 15.), (-3010., -2912., 14.)):
        P, _ = orilla(None, 'SEN', z0, z1, 6., 1.2, lambda *a: False)
        T = np.gradient(P, axis=0)
        N = np.c_[-T[:, 1], T[:, 0]] / np.linalg.norm(T, axis=1)[:, None]
        N *= np.where(N[:, 0] < 0, 1, -1)[:, None]
        franja.append(Polygon(np.vstack([P, (P + N * w)[::-1]])))
    limpia = shapely.union_all(LIMPIA + franja)
    shapely.prepare(fuera)
    shapely.prepare(limpia)
    blanca = {completas['b'].index(f'f_casa_{c}{k}'): completas['b'].index(f'f_casa_blanca{k}') for c in ('ladr', 'ocre', 'gris', 'piedra', 'rojo', 'rosa', 'verde', 'azul') for k in (0, 1)}
    teja, eternit = completas['b'].index('teja'), completas['b'].index('eternit')
    cuartel = shapely.union_all([Polygon([(700, -9790), (478, -9640), (330, -9230), (255, -8960), (60, -8960), (150, -9790)]), box(-1260, -3025, -1200, -2985)])
    cuenta = [0, 0, 0]
    cambiados = set()
    for n, m in [(n, m) for n, L in M.items() for m in L]:
        f = m['f']
        if m['t'] not in ('medio', 'cerca') or m['k'] not in 'abc' or not len(f):
            continue
        t = m['p'][f]
        c = t.mean(1)
        l = m['l'][f[:, 0]]
        nombres = completas[m['k']]
        esmuro = np.isin(l, [i for i, q in enumerate(nombres) if q in MUROS[m['k']]])
        q = np.zeros(len(f), bool)
        if m['k'] == 'b' and m['t'] == 'medio':
            edificio = np.isin(l, [i for i, w in enumerate(nombres) if re.match(r'f_|teja|eternit|ciu_techo|concreto|panete', w or '')])
            q |= edificio & de_adentro(m['p'], f, fuera)
            cuenta[0] += int(q.sum())
            # las casas del Canton Norte y la de Servita son blancas con teja
            e = shapely.contains_xy(cuartel, c[:, 0], c[:, 2]) & ~q
            for a, b in blanca.items():
                if (e & (l == a)).any():
                    m['l'][np.unique(f[e & (l == a)])] = b
                    cambiados.add(n)
            m['l'][np.unique(f[e & (l == eternit)])] = teja
            cuenta[2] += int((e & np.isin(l, list(blanca))).sum())
        p = esmuro & shapely.contains_xy(limpia, c[:, 0], c[:, 2]) & (np.ptp(t[..., 1], axis=1) < 6)
        cuenta[1] += int((p & ~q).sum())
        q |= p
        if q.any():
            m['f'] = f[~q]
            cambiados.add(n)
    print('quitados', cuenta[0], 'triangulos de edificio y', cuenta[1], 'de muros; casas blancas', cuenta[2])

    # --- poner
    o = Obra7(R, tierra)
    antes = 0
    for f in (lumina, hacienda, avenida116, patria, torre100, santafe, santaana, hampton, zeekr, usaquen, torre_byd, colsubsidio, autogermana, palatino, quickoil, northpoint, bolivar, mariposa):
        f(o)
        n = sum(map(len, o.w.caras.values()))
        print(f.__name__, 2 * (n - antes))
        antes = n
    medianeras(o, fuera, todas, completas)
    canton(o, tierra.asfalto)
    cerca_bolivar(o)
    servita(o, tierra.asfalto)
    grupo = {}
    for x, luz in ((o.w, False), (o.l, True)):
        for L in x.mallas().values():
            for m in L:
                c = (m['p'].min(0) + m['p'].max(0)) / 2
                n = f'z-{int(np.floor(c[0] / 1024))}_{int(np.floor(c[2] / 1024))}.bin'
                grupo.setdefault(n, []).append(dict(m, k='l', t='luz', r=None) if luz else m)
    for n, L in grupo.items():
        M[n] = une(M[n], L)
    for n in cambiados | set(grupo):
        guarda(SEPT / n, M[n])

    # --- choques: fuera los de las cajas y muros que ya no estan; entran las paredes nuevas cerca de la via
    lee_ = lambda n, c: np.frombuffer(gzip.decompress((SEPT / n).read_bytes()), '<i4').reshape(c, -1).copy()
    C = lee_('choques.bin', 8)
    a, b = C[[0, 1]] / 100, C[[2, 3]] / 100
    medio = (a + b) / 2
    q = shapely.contains_xy(fuera, *a) & shapely.contains_xy(fuera, *b) | shapely.contains_xy(limpia, *medio)
    q &= C[6] == 0
    eje = np.vstack([np.c_[v['x'], v['z']] for v in D['vias'].values()])
    K = cKDTree(eje)
    nuevos = []
    for a, b, y0, y1 in o.choque:
        if K.query((np.array(a) + b) / 2)[0] < 48:
            nuevos.append([a[0] * 100, a[1] * 100, b[0] * 100, b[1] * 100, (y0 - 2000) * 100, (y1 - 2000) * 100, 0, 0])
    print('choques quitados', int(q.sum()), 'puestos', len(nuevos))
    C = np.concatenate([C[:, ~q], np.round(np.array(nuevos)).astype('<i4').T], 1).astype('<i4')
    (SEPT / 'choques.bin').write_bytes(gzip.compress(C.tobytes(), 9, mtime=0))

    # --- arboles dentro de un edificio o sobre un muro nuevo: se mudan a la ladera de La Mariposa
    A = lee_('arboles.bin', 6)
    x, z = A[0] / 10, A[1] / 10
    nuevas = shapely.union_all([LineString([a, b]).buffer(.9) for a, b, *_ in o.choque] + [shapely.make_valid(Polygon(v)) for v in plantas(o)])
    shapely.prepare(nuevas)
    q = np.where(shapely.contains_xy(nuevas, x, z))[0]
    r = np.random.default_rng(7)
    ladera = shapely.union_all([shapely.make_valid(g) for g in casas]).buffer(2.5)
    shapely.prepare(ladera)
    sitio = []
    while len(sitio) < len(q):
        p = np.c_[r.uniform(-1560, -1290, 400), r.uniform(-3600, -3080, 400)]
        p = p[~shapely.contains_xy(ladera, *p.T)]
        sitio += list(p)
    sitio = np.array(sitio[:len(q)]).reshape(-1, 2)
    if len(q):
        A[0, q], A[1, q] = np.round(sitio * 10).T
        A[2, q] = np.round((tierra(sitio[:, 0], sitio[:, 1]) - 2000) * 20)
    # las coniferas oscuras del anden del Simon Bolivar, y arboles bajos entre las casas de la ladera
    k = np.where((A[0] < -11300) & (A[0] > -11500) & (A[1] > -29050) & (A[1] < -28100))[0]
    A[5, k], A[3, k], A[4, k] = 8 + k % 4, np.round(r.uniform(9, 14, len(k)) * 20), np.round(r.uniform(5, 7, len(k)) * 20)
    k = np.where(shapely.contains_xy(ladera.buffer(1.5), A[0] / 10, A[1] / 10) & (A[3] > 70))[0]
    A[4, k] = A[4, k] * 70 // A[3, k]
    A[3, k] = 70
    print('arboles mudados', len(q), 'recortados', len(k))
    # y ningun bosque sembrado encima de las casas
    a = re.search(r'export const cover=(\{.*?\})', (RAIZ / 'src/circunvalar/septima.js').read_text('utf8'))
    a = json.loads(a[1])
    B = np.frombuffer(gzip.decompress((SEPT / 'cobertura.bin').read_bytes()), np.uint8).reshape(a['nz'], a['nx']).copy()
    j, i = np.mgrid[:a['nz'], :a['nx']]
    x, z = a['x'] - (i + .5) * a['step'], a['z'] - (j + .5) * a['step']
    k = (x < -1130) & (x > -1760) & (z > -3860) & (z < -3040)
    k[k] = shapely.contains_xy(ladera.buffer(2.5), x[k], z[k]) & (np.random.default_rng(8).random(k.sum()) > .03)
    B[k & (B != 4)] = 3
    (SEPT / 'cobertura.bin').write_bytes(gzip.compress(B.tobytes(), 9, mtime=0))
    (SEPT / 'arboles.bin').write_bytes(gzip.compress(A.astype('<i4').tobytes(), 9, mtime=0))


def plantas(o):
    """Contorno de todo lo que tapa el suelo, para los arboles: las cubiertas."""
    P = []
    for (_, tipo, k, _, _), L in o.w.caras.items():
        for q, _, g, _ in L:
            if g[1] > .5 and tipo == 'medio' and np.ptp(q[:, 1]) < 3:
                v = Polygon(q[:, [0, 2]])
                if v.is_valid and v.area > 1:
                    P.append(q[:, [0, 2]])
    return P


if __name__ == '__main__':
    principal()
