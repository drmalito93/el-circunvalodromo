"""Edificios reconocibles del centro, uno por uno: Residencias Fenicia, Torres Blancas, BD Bacata, Hotel Tequendama, Hospital Militar,
Fonade, Avianca, San Martin, Torres del Parque, CityU y World Service, y el aviso de la torre Davivienda sobre su fachada.

Uso (una sola vez sobre el mapa anterior):  python3 tools/circunvalar/hitos.py
Quita esos edificios de z-2.bin, z-3.bin, lejos.bin y luces.bin (lo quitado queda aplastado: a los triangulos de la avenida los senala
cerros/cortes.bin por numero) y los pone de nuevo al final de cada malla. Escribe h0.webp y luces1.webp, y sus capas en pista.js.
Solo los dibujos, sin tocar el mapa:  python3 tools/circunvalar/hitos.py dibujos

Las plantas y los pisos (datos/hitos.json) son de Catastro (IDECA, CC BY 4.0), en metros del juego: x crece al oeste y z al norte.
"""
import json
import pathlib
import re
import sys

import numpy as np
import shapely
from shapely.geometry import Polygon

import hitos_tex as tex
import javeriana_tex
from bordes import JS, PISTA, Piezas, guarda, lee
from luces_med import compacta
from mundo import hojas, une

DATOS = json.loads((pathlib.Path(__file__).parent / 'datos/hitos.json').read_text())
LUZ0 = 64   # las luces nuevas empiezan en su segunda pagina
PISOS = 8   # los que trae cada dibujo


def cruz(v):
    return v / max(np.linalg.norm(v), 1e-9)


class Obra:
    def __init__(self, R, tipo='lejos', afuera=.3):
        self.w, self.l = Piezas(dict(R, a=R['a'])), Piezas(dict(a=R['l'], b=[], c=[]))
        self.w.capa.update({n: ('h', i) for i, n in enumerate(R['h'])})
        self.tipo, self.afuera = tipo, afuera

    def muro(self, a, b, y0, y1, n, capa, ancho=None, piso=3.2, u0=0., arriba=None, luz=True, sale=0.):
        """Pared entre a y b (planta) que mira hacia n. ancho: metros de un dibujo, o None si ocupa toda la pared. arriba: donde empieza la v."""
        a, b, n = np.array(a, float), np.array(b, float), cruz(np.array(n, float))
        # de izquierda a derecha para quien la mira: arriba x n
        if (b - a) @ np.array([n[1], -n[0]]) < 0:
            a, b = b, a
        largo = np.hypot(*(b - a))
        if largo < .05 or y1 - y0 < .02:
            return
        a, b = a + n * sale, b + n * sale
        arriba = y1 if arriba is None else arriba
        v0, v1 = (arriba - y1) / (PISOS * piso), (arriba - y0) / (PISOS * piso)
        u1 = u0 + (largo / ancho if ancho else 1.)
        self.cuadro([[a[0], y1, a[1]], [b[0], y1, b[1]], [b[0], y0, b[1]], [a[0], y0, a[1]]], [[u0, v0], [u1, v0], [u1, v1], [u0, v1]], [n[0], 0, n[1]], capa, luz)

    def cuadro(self, q, uv, n, capa, luz=False):
        self.w.cara(q, uv, n, capa, self.tipo)
        if luz and 'luz_' + capa in self.l.capa:
            self.l.cara(np.array(q, float) + cruz(np.array(n, float)) * self.afuera, uv, n, 'luz_' + capa, 'luz')

    def liso(self, q, n, color):
        u0, v0, u1, v1 = tex.VARIOS[color]
        self.cuadro(q, [[u0, v0], [u1, v0], [u1, v1], [u0, v1]], n, 'h_varios')

    def pano(self, a, b, y0, y1, n, color, sale=0.):
        """Pared de un color liso o un aviso, entera."""
        a, b, n = np.array(a, float), np.array(b, float), cruz(np.array(n, float))
        if (b - a) @ np.array([n[1], -n[0]]) < 0:
            a, b = b, a
        a, b = a + n * sale, b + n * sale
        u0, v0, u1, v1 = tex.VARIOS[color]
        self.cuadro([[a[0], y1, a[1]], [b[0], y1, b[1]], [b[0], y0, b[1]], [a[0], y0, a[1]]], [[u0, v0], [u1, v0], [u1, v1], [u0, v1]], [n[0], 0, n[1]],
                    'h_varios', color in ('davivienda', 'tequendama'))

    def tapa(self, g, y, color='cubierta', arriba=True):
        n = [0, 1 if arriba else -1, 0]
        for t in shapely.constrained_delaunay_triangles(g).geoms:
            q = np.array(t.exterior.coords)[[0, 1, 2, 2]]
            self.liso(np.c_[q[:, 0], np.full(4, y), q[:, 1]], n, color)

    def lados(self, g):
        """Lados de la planta con su normal hacia afuera, su largo y lo recorrido."""
        for p in getattr(g, 'geoms', [g]):
            for i, anillo in enumerate([p.exterior, *p.interiors]):
                q = np.array(anillo.coords)
                s = 1 if anillo.is_ccw == (i == 0) else -1   # los patios miran hacia su propio hueco
                va = 0
                for a, b in zip(q[:-1], q[1:]):
                    d = b - a
                    L = np.hypot(*d)
                    if L > .02:
                        yield a, b, s * np.array([d[1], -d[0]]) / L, L, va
                        va += L

    def caja(self, g, y0, y1, color, tapa='cubierta', abajo=False):
        for a, b, n, L, _ in self.lados(g):
            self.pano(a, b, y0, y1, n, color)
        self.tapa(g, y1, tapa)
        if abajo:
            self.tapa(g, y0, color, False)

    def poste(self, c, lado, y0, y1, color, giro=(1, 0)):
        t = np.array(giro) * lado / 2
        n = np.array([-t[1], t[0]])
        self.caja(Polygon([c + t + n, c + t - n, c - t - n, c - t + n]), y0, y1, color, color)


def rumbo(n):
    """Hacia donde mira: 0 norte, 90 este, 180 sur, 270 oeste."""
    return np.degrees(np.arctan2(-n[0], n[1])) % 360


def cerca_de(a, b, tol=45):
    return abs((a - b + 180) % 360 - 180) <= tol


def planta(p, k=.06):
    g = shapely.make_valid(Polygon(p['planta'])).simplify(k)
    return max(getattr(g, 'geoms', [g]), key=lambda q: q.area)


# --- Los edificios. base: suelo mas bajo que tocaba el edificio anterior ----
def fenicia(o, P, alto):
    """Tres torres de dos cuerpos blancos corridos y unidos por un nucleo hundido."""
    H = 3.09
    for i, p in enumerate(P):
        g = planta(p)
        y0, y1 = alto(g)
        nucleo = g.area < 80
        if nucleo:
            y1 -= .4
        for a, b, n, L, _ in o.lados(g):
            if L > 14 and not nucleo:
                corre = (i % 3) * PISOS_FEN[i % 3] * H
                o.muro(a, b, y0, y1, n, 'h_fenicia', None, H, (i % 2) * .5, y1 + corre)
                # el antepecho sale 14 cm de los vidrios
                t = cruz(b - a) * .22
                for k in range(int((y1 - y0) / H) + 1):
                    s = y1 - k * H
                    o.muro(a + t, b - t, max(s - H * .455, y0), s, n, 'h_fenicia_lado', 60., H, .03, s, False, .14)
                    for c, m in ((a + t, -t), (b - t, t)):
                        o.pano(c, c + n * .14, max(s - H * .455, y0), s, m, 'blanco')
                    if s - H * .455 > y0:
                        q = [a + t, b - t, b - t + n * .14, a + t + n * .14]
                        o.liso([[c[0], s - H * .455, c[1]] for c in q], [0, -1, 0], 'blanco')
                    if k:
                        o.liso([[c[0], s, c[1]] for c in [a + t, b - t, b - t + n * .14, a + t + n * .14]], [0, 1, 0], 'blanco')
            else:
                o.muro(a, b, y0, y1, n, 'h_fenicia_lado', max(L, 5.) if L > 2 else 60., H, 0, y1)
        o.tapa(g, y1)
        if nucleo:
            c = np.array(g.centroid.coords[0])
            o.caja(g.buffer(-.8), y1, y1 + 3.1, 'blanco')
            o.poste(c + [1.2, 0], 2., y1 + 3.1, y1 + 4.6, 'gris')
        else:   # murete de la cubierta
            for a, b, n, L, _ in o.lados(g):
                o.pano(a, b, y1, y1 + .9, n, 'blanco')
            for a, b, n, L, _ in o.lados(g.buffer(-.2, join_style=2)):
                o.pano(a, b, y1, y1 + .9, -n, 'blanco')
            o.tapa(g.difference(g.buffer(-.2, join_style=2)), y1 + .9, 'blanco')


PISOS_FEN = [0, 3, 5]


def blancas(o, P, alto):
    H = 3.1
    for p in P:
        g = planta(p)
        y0, _ = alto(g)
        y1 = y0 + 31 * H + 1
        for a, b, n, L, _ in o.lados(g):
            r = rumbo(n)
            if L > 12 and (cerca_de(r, 90) or cerca_de(r, 270)):
                # arriba, un antepecho ciego de dos pisos
                o.muro(a, b, y0, y1 - 5.6, n, 'h_blancas', None, H)
                o.muro(a, b, y1 - 5.6, y1, n, 'h_concreto', 24., H, sale=.0)
                t = cruz(b - a) * .1
                for k in range(int((y1 - 5.6 - y0) / H)):
                    s = y1 - 5.6 - k * H
                    for y, m in ((s - H * .5, -1), (s, 1)):
                        if m < 0 or k:
                            o.liso([[c[0], y, c[1]] for c in [a + t, b - t, b - t + n * .5, a + t + n * .5]], [0, m, 0], 'beige')
                    o.muro(a + t, b - t, s - H * .5, s, n, 'h_blancas', None, H, 0, s, False, .5)
                    for c, m in ((a + t, -t), (b - t, t)):
                        o.pano(c, c + n * .5, s - H * .5, s, m, 'beige')
            else:
                o.muro(a, b, y0, y1, n, 'h_blancas_lado', 9., H)
        o.tapa(g, y1)
        o.caja(g.buffer(-6), y1, y1 + 3.2, 'beige')


def bacata(o, P, alto):
    H = 3.22
    base = alto(shapely.union_all([planta(p) for p in P]))[0]
    sur, norte = {67, 58, 50, 41, 32, 23, 14}, {55, 46, 38, 24, 17}
    for p in P:
        g, k = planta(p), p['pisos']
        y1 = base + k * H
        torre = 'sur' if k in sur else 'norte' if k in norte else 'zocalo'
        for a, b, n, L, va in o.lados(g):
            r = rumbo(n)
            este, sur_, nor = cerca_de(r, 118, 40), cerca_de(r, 208, 44), cerca_de(r, 28, 44)
            if torre == 'zocalo':
                o.muro(a, b, base, y1, n, 'h_bacata_malla', 14., H, va / 14)
            elif torre == 'sur':
                if este:
                    o.muro(a, b, base, y1, n, 'h_bacata_este', 14., H, va / 14)
                    # pisos tecnicos, oscuros y hundidos en la foto
                    for q in range(1, 5):
                        if k > 50 and y1 - q * 14 * H > base:
                            o.pano(a, b, y1 - q * 14 * H, y1 - q * 14 * H + 3.6, n, 'oscuro', .12)
                elif nor:
                    o.muro(a, b, base, y1, n, 'h_bacata_bandas', 16., H, va / 16)
                elif k == 67:
                    o.muro(a, b, base, y1, n, 'h_concreto', 12., H, va / 12, luz=False)
                else:
                    o.muro(a, b, base, y1, n, 'h_bacata_malla', 14., H, va / 14)
            else:
                if este and L > 8:
                    o.muro(a, b, base, y1, n, 'h_bacata_norte', None, H)
                    if k == 55:
                        o.pano(a, b, y1 - 28 * H, y1 - 28 * H + 3.4, n, 'oscuro', .12)
                elif nor or este:
                    o.muro(a, b, base, y1, n, 'h_bacata_bandas', 16., H, va / 16)
                else:
                    o.muro(a, b, base, y1, n, 'h_bacata_malla', 14., H, va / 14)
        o.tapa(g, y1)
        if k in (67, 55):   # remate: marco abierto
            corona(o, g, y1, 6. if k == 67 else 3.6, 'oscuro' if k == 67 else 'beige', 1.)
        elif torre != 'zocalo':
            corona(o, g, y1, 1.5, 'gris', None)


def corona(o, g, y, h, color, viga):
    """Con viga: postes y anillo abiertos arriba. Sin ella: un murete por las dos caras."""
    dentro = g.buffer(-.5 if viga else -.25, join_style=2)
    y0 = y + h - viga if viga else y
    if dentro.is_empty:
        return
    for a, b, n, L, _ in o.lados(g):
        o.pano(a, b, y0, y + h, n, color)
        if viga:
            m = max(1, int(L / 5))
            for t in range(m):
                o.poste(a + (b - a) * t / m - n * .3 + cruz(b - a) * .3, .55, y, y0, color, cruz(b - a))
    for a, b, n, L, _ in o.lados(dentro):
        o.pano(a, b, y0, y + h, -n, color)
    o.tapa(g.difference(dentro), y + h, color)
    if viga:
        o.tapa(g.difference(dentro), y0, color, False)


def tequendama(o, P, alto):
    H = 3.3
    todo = shapely.union_all([planta(p).buffer(.05, join_style=2) for p in P])
    todo = max(getattr(todo, 'geoms', [todo]), key=lambda q: q.area).simplify(.3)
    base = alto(todo)[0]
    y1 = base + 16 * H
    for a, b, n, L, va in o.lados(todo):
        if L > 6:   # ventanas en franjas, con las esquinas de ladrillo
            m = 1.1
            t = cruz(b - a) * m
            o.muro(a + t, b - t, base + H, y1, n, 'h_tequendama', (L - 2 * m) / max(1, round((L - 2 * m) / 3.6)) * 4, H)
            for c, d in ((a, a + t), (b - t, b)):
                o.pano(c, d, base + H, y1, n, 'teja')
        else:
            o.pano(a, b, base + H, y1, n, 'teja')
        o.pano(a, b, base, base + H, n, 'oscuro')
        # galeria del ultimo piso: losa clara, vanos en sombra y columnas
        if L > 6:
            for t in np.arange(0, L + .1, L / max(1, round(L / 3.6))):
                o.poste(a + (b - a) * np.clip(t, .3, L - .3) / L - n * .35, .5, y1, y1 + 3, 'blanco', cruz(b - a))
        else:
            o.pano(a, b, y1, y1 + 3, n, 'verdoso')
    for a, b, n, L, _ in o.lados(todo.buffer(-.8, join_style=2)):
        o.pano(a, b, y1, y1 + 3.2, n, 'oscuro')
    o.tapa(todo, y1, 'verdoso')
    o.caja(todo.buffer(.35, join_style=2), y1 + 3, y1 + 3.7, 'verdoso', 'cubierta', True)
    # el aviso, en un tablero sobre la cubierta del ala larga
    ala = planta(max(P, key=lambda p: planta(p).area))
    c = np.array(ala.centroid.coords[0])
    a, b, n, L, _ = max(o.lados(ala), key=lambda l: l[3])
    t = cruz(b - a)
    c = c + t * 6
    q = [c + t * 13 + n * .5, c + t * 13 - n * .5, c - t * 13 - n * .5, c - t * 13 + n * .5]
    for a, b, m, L, _ in o.lados(Polygon(q)):
        o.pano(a, b, y1 + 4.4, y1 + 8.6, m, 'tequendama' if L > 5 else 'gris')
    o.tapa(Polygon(q), y1 + 8.6, 'gris')
    o.tapa(Polygon(q), y1 + 4.4, 'gris', False)
    o.caja(Polygon([c + t * 11 + n * .3, c + t * 11 - n * 4, c - t * 11 - n * 4, c - t * 11 + n * .3]), y1 + 3.7, y1 + 6.5, 'gris')


def hospital(o, P, alto):
    H = 3.5
    p = next(p for p in P if p['pisos'] == 13)
    g = planta(p, .3)
    y0 = alto(g)[0]
    y1 = y0 + 13 * H
    for a, b, n, L, _ in o.lados(g):
        if L > 7:
            o.muro(a, b, y0, y1, n, 'h_hospital', L / max(1, round(L / 2.7)) * 6, H)
        else:
            o.muro(a, b, y0, y1, n, 'h_concreto', 24., H)
    o.tapa(g, y1)
    corona(o, g, y1, 1.2, 'beige', None)
    c = np.array(g.centroid.coords[0])
    o.caja(Polygon(c + np.array([[7, 5], [7, -5], [-7, -5], [-7, 5]])).intersection(g.buffer(-1)), y1, y1 + 4, 'beige')


def fonade(o, P, alto):
    H = 3.42
    g = planta(P[0], .25)
    y0 = alto(g)[0]
    y1 = y0 + 34 * H
    medio = y0 + 17 * H
    for a, b, n, L, va in o.lados(g):
        r = rumbo(n)
        if L > 2 and (cerca_de(r, 127, 24) or cerca_de(r, 307, 24)):
            o.muro(a, b, y0, y1, n, 'h_fonade', 16., H, va / 16)
            o.pano(a, b, medio, medio + 1.1, n, 'gris', .12)
        else:
            o.muro(a, b, y0, y1, n, 'h_concreto', 26., H, va / 26, luz=False)
    # ranuras oscuras entre los paneles de concreto
    for a, b, n, L, va in o.lados(g):
        if L > 6 and not (cerca_de(rumbo(n), 127, 24) or cerca_de(rumbo(n), 307, 24)):
            m = (a + b) / 2
            o.pano(m - cruz(b - a) * .35, m + cruz(b - a) * .35, y0, y1 - 3, n, 'oscuro', .12)
    o.tapa(g, y1)
    corona(o, g, y1, 1.4, 'beige', None)
    o.caja(g.buffer(-7), y1, y1 + 4, 'beige')


def avianca(o, P, alto):
    H = 4.05
    g = Polygon(np.array(planta(P[0], 1.6).minimum_rotated_rectangle.exterior.coords))
    y0 = alto(planta(P[0]))[0]
    y1 = y0 + 37 * H
    for a, b, n, L, _ in o.lados(g):
        t = cruz(b - a)
        m = 3.6
        o.muro(a, b, y0, y1, n, 'h_avianca', 20., H, sale=-.9)
        o.pano(a, b, y1 - 26 * H, y1 - 26 * H + H, n, 'beige', -.75)
        # columnas de las esquinas, y el dintel de arriba
        for c, d in ((a, a + t * m), (b - t * m, b)):
            o.muro(c, d, y0, y1, n, 'h_concreto', 30., H, luz=False)
        o.pano(a + t * m, a + t * m - n * .9, y0, y1, t, 'beige')
        o.pano(b - t * m, b - t * m - n * .9, y0, y1, -t, 'beige')
        o.pano(a, b, y1, y1 + 2.4, n, 'beige')
        q = [a, b, b - n * .9, a - n * .9]
        o.liso([[c[0], y1, c[1]] for c in q], [0, -1, 0], 'beige')
    o.tapa(g, y1 + 2.4)
    o.caja(g.buffer(-9, join_style=2), y1 + 2.4, y1 + 5.6, 'gris')


def san_martin(o, P, alto):
    H = 3.2
    base = alto(shapely.union_all([planta(p) for p in P]))[0]
    for p in P:
        g = planta(p, .3)
        y1 = base + p['pisos'] * H
        for a, b, n, L, va in o.lados(g):
            r = rumbo(n)
            ciego = L < 2.6 or (p['pisos'] == 41 and (cerca_de(r, 160, 40) or cerca_de(r, 340, 40)) and L < 9)
            if ciego:
                o.pano(a, b, base, y1, n, 'marron')
            else:
                o.muro(a, b, base, y1, n, 'h_sanmartin', L / max(1, round(L / 5.5)) * 2, H, 0)
        o.tapa(g, y1, 'marron')
        if g.area > 60:
            corona(o, g, y1, 1.3, 'marron', None)
        if g.area > 300:
            o.caja(g.buffer(-6), y1, y1 + 4.5, 'marron')


def parque(o, P, alto):
    H = 3.15
    for p in P:
        g = planta(p, .25)
        y0 = alto(planta(p).buffer(1))[0]
        k = p['pisos']
        y1 = y0 + k * H
        for a, b, n, L, va in o.lados(g):
            if L > 1.5:
                o.muro(a, b, y0, y1, n, 'h_parque', 15., H, va / 15)
            else:
                o.pano(a, b, y0, y1, n, 'naranja')
        o.tapa(g, y1, 'naranja')
        corona(o, g, y1, 1.1, 'naranja', None)
        # muros de escalera y chimeneas que asoman, los mas altos arriba
        if g.area > 90:
            c = np.array(g.representative_point().coords[0])
            a, b, n, L, _ = max(o.lados(g), key=lambda l: l[3])
            t = cruz(b - a)
            for d, w, h in ((0, 5., 4.4), (4., 2.4, 7.)):
                m = c + t * d
                q = Polygon([m + t * w / 2 + n * 1.2, m + t * w / 2 - n * 1.2, m - t * w / 2 - n * 1.2, m - t * w / 2 + n * 1.2]).intersection(g)
                if q.geom_type == 'Polygon' and q.area > 2:
                    o.caja(q, y1, y1 + (h if k > 20 else h * .6), 'naranja', 'naranja')


def cityu(o, P, alto):
    H = 3.3
    for p in P:
        g = planta(p, .12)
        y0 = alto(g)[0]
        k = p['pisos']
        zoc = 3 * H   # zocalo
        y1 = y0 + k * H
        for a, b, n, L, va in o.lados(g):
            r = rumbo(n)
            capa = 'h_cityu_mezcla' if k == 30 else 'h_cityu_verde' if cerca_de(r, 206, 44) else 'h_cityu_azul'
            piso = (y1 - y0 - zoc) / PISOS   # el dibujo cubre la torre entera
            if L > 5:
                m = 1 if L < 13 else round(L / 18) or 1
                parte = .5 if L < 13 else 1.
                t = (b - a) / m
                for i in range(m):
                    # media fachada: un solo cuerpo
                    x = np.array([a + t * i, a + t * (i + 1)])
                    o.muro(x[0], x[1], y0 + zoc, y1, n, capa, L / m / parte * .999, piso, 0 if L >= 13 or va % 2 < 1 else .5)
                o.pano(a, b, y0 + .2, y0 + zoc, n, 'oscuro')
                o.pano(a, b, y0 + zoc - .9, y0 + zoc, n, 'gris', .1)
            else:
                o.muro(a, b, y0, y1, n, 'h_gris', 30., H, luz=False)
        o.tapa(g, y1)
        corona(o, g, y1, 4.4, 'gris', 1.1)


def world_service(o, P, alto):
    """Un piso por piso: banda blanca que sale y vidrio hundido; los pisos altos se retiran hacia el sur y el techo sube en curva hacia el norte."""
    H = 3.5
    F = [(p['pisos'], planta(p, .12).buffer(.12, join_style=2)) for p in P]
    todo = shapely.union_all([g for _, g in F])
    base = alto(todo)[0]
    # eje largo: de sur a norte
    e = cruz(np.array(todo.minimum_rotated_rectangle.exterior.coords)[:2][1] - np.array(todo.minimum_rotated_rectangle.exterior.coords)[0])
    caja = np.array(todo.minimum_rotated_rectangle.exterior.coords)
    d = caja[1] - caja[0], caja[2] - caja[1]
    e = cruz(max(d, key=np.linalg.norm))
    e = e if e[1] > 0 else -e
    sur = min(np.array(todo.exterior.coords) @ e)
    limpio = lambda g: max(getattr(g, 'geoms', [g]), key=lambda q: q.area)
    lat = np.array([-e[1], e[0]])
    lejos = lambda s0, s1: Polygon([e * s0 + lat * 3000, e * s1 + lat * 3000, e * s1 - lat * 3000, e * s0 - lat * 3000])
    pilar = lejos(sur - 5, sur + 7)
    for f in range(20):
        g = limpio(shapely.union_all([q for k, q in F if k > f])).simplify(.15).difference(pilar)
        g = limpio(g)
        y = base + f * H
        hondo = limpio(g.buffer(-1.0, join_style=2))
        if f == 0:
            o.caja(hondo, y, y + H, 'oscuro')
            continue
        color = 'bronce' if f == 1 else 'blanco'
        for a, b, n, L, _ in o.lados(g):
            o.pano(a, b, y, y + H * .55, n, color)
        o.tapa(g, y, color, False)
        o.tapa(g, y + H * .55, 'cubierta')
        sobre = hondo.difference(limpio(shapely.union_all([q for k, q in F if k > min(f + 1, 19)])).simplify(.15))
        if not sobre.is_empty:   # terraza del piso que se retira
            for q in getattr(sobre, 'geoms', [sobre]):
                if q.geom_type == 'Polygon':
                    o.tapa(q, y + H, 'cubierta')
        for a, b, n, L, va in o.lados(hondo):
            o.muro(a, b, y + H * .55, y + H + .05, n, 'h_world', 20., H, va / 20 + f * .37, y + H * (1.55 + f % PISOS))
    # remate curvo
    g = limpio(limpio(shapely.union_all([q for k, q in F if k >= 20])).simplify(.15).difference(pilar))
    s0, s1 = (f(np.array(g.exterior.coords) @ e) for f in (min, max))
    y = base + 20 * H
    sube = lambda s: 1.6 + 8.6 * np.clip((s - s0) / (s1 - s0), 0, 1) ** 1.8
    cortes = np.linspace(s0, s1, 11)
    hondo = limpio(g.buffer(-.8, join_style=2))
    for q, dentro in ((g, False), (hondo, True)):
        for a, b, n, L, va in o.lados(q):
            sa, sb = a @ e, b @ e
            ts = sorted({0., 1., *[(c - sa) / (sb - sa) for c in cortes if abs(sb - sa) > .5 and 0 < (c - sa) / (sb - sa) < 1]})
            for t0, t1 in zip(ts[:-1], ts[1:]):
                p0, p1 = a + (b - a) * t0, a + (b - a) * t1
                h0, h1 = sube(p0 @ e), sube(p1 @ e)
                if dentro:   # vidrio bajo el alero
                    o.w.cara([[p0[0], y, p0[1]], [p1[0], y, p1[1]], [p1[0], y + h1, p1[1]], [p0[0], y + h0, p0[1]]],
                             [[va / 20 + L * t0 / 20, .999], [va / 20 + L * t1 / 20, .999], [va / 20 + L * t1 / 20, .95], [va / 20 + L * t0 / 20, .95]], [n[0], 0, n[1]], 'h_world', o.tipo)
                    continue
                grueso = 1.5
                for z0, z1, m in ((h0 - grueso, h1 - grueso, None),):
                    o.liso([[p0[0], y + h0, p0[1]], [p1[0], y + h1, p1[1]], [p1[0], y + z1, p1[1]], [p0[0], y + z0, p0[1]]], [n[0], 0, n[1]], 'blanco')
                # pisos intermedios del remate
                for z in (H * .55 + .0, H * 1.0 + H * .55):
                    c0, c1 = min(z, h0 - grueso), min(z, h1 - grueso)
                    b0 = z - H * .55
                    if max(c0, c1) > b0 + .1:
                        o.liso([[p0[0], y + max(c0, b0), p0[1]], [p1[0], y + max(c1, b0), p1[1]], [p1[0], y + b0, p1[1]], [p0[0], y + b0, p0[1]]], [n[0], 0, n[1]], 'blanco')
    for c0, c1 in zip(cortes[:-1], cortes[1:]):
        t = limpio(g.intersection(lejos(c0, c1)))
        for v in shapely.constrained_delaunay_triangles(t).geoms:
            q = np.array(v.exterior.coords)[[0, 1, 2, 2]]
            for baja, m in ((0, 1), (1.5, -1)):
                o.liso([[c[0], y + sube(c @ e) - baja, c[1]] for c in q], [0, m, 0], 'blanco')
    # la torre blanca del extremo sur, con su ranura
    g = limpio(shapely.union_all([q for k, q in F if k >= 18]).intersection(pilar))
    o.caja(g, base, y + 2.2, 'blanco')
    for a, b, n, L, _ in o.lados(g):
        if cerca_de(rumbo(n), rumbo(-e), 40) and L > 3:
            m = (a + b) / 2
            t = cruz(b - a)
            o.pano(m - t * .8, m + t * .8, base, y + 2.2, n, 'oscuro', .12)
        elif L > 5:
            c = a if a @ e < b @ e else b
            o.pano(c + e * 3.2, c + e * 5., base, y + 2.2, n, 'oscuro', .12)


def davivienda(o, alto):
    """Solo el aviso: letras sobre el concreto del borde, en los dos frentes largos, con el piso oscuro debajo."""
    q = np.array([[86.2, -70.5], [77.5, -76.1], [75.8, -79.4], [76.4, -95.4], [29.8, -70.8], [43.4, -62.3], [44.9, -58.9], [44.5, -43.], [90.9, -67.4]])
    g = Polygon(np.c_[1131.25 - q[:, 0], q[:, 1] - 1178.98])
    y = alto
    for a, b, n, L, _ in o.lados(g):
        if L < 50:
            continue
        o.pano(a, b, y - 10., y - 6.4, n, 'oscuro', .06)
        o.pano(a, b, y - 6.4, y + 1.1, n, 'davivienda', 1.9)
        for c, t in ((a, a - b), (b, b - a)):
            o.pano(c, c + n * 1.9, y - 6.4, y + 1.1, t, 'beige')
        r = [a, b, b + n * 1.9, a + n * 1.9]
        for h, m in ((y - 6.4, -1), (y + 1.1, 1)):
            o.liso([[c[0], h, c[1]] for c in r], [0, m, 0], 'beige')
        o.pano(a, b, y, y + 1.1, -n, 'beige')


# --- Poner y quitar ---------------------------------------------------------
def dibujos():
    C = tex.capas() | javeriana_tex.capas()   # las de la Javeriana van despues
    R = hojas()
    # las paginas siguientes son de norte/septima_hitos.py
    pagina = lambda nuevas, resto: nuevas + ([''] * (64 - len(nuevas)) + resto if resto else [])
    R['l'] = R['l'][:LUZ0] + [''] * (LUZ0 - len(R['l'])) + pagina(['luz_' + n for n in C], R['l'][LUZ0 + 64:])
    R['h'] = pagina(list(C), R['h'][64:])
    tex.hoja([c[0] for c in C.values()]).save(PISTA / 'h0.webp', quality=88, method=6)
    tex.hoja([c[1] for c in C.values()]).save(PISTA / 'luces1.webp', quality=80, method=6)
    JS.write_text(re.sub(r'export const sheets=\{.*\}\n', lambda _: 'export const sheets=' + json.dumps(R, separators=(',', ':')) + '\n', JS.read_text('utf8')), 'utf8')
    return R


def dentro(m, g):
    """Triangulos con sus tres puntas dentro de la planta."""
    p = shapely.contains_xy(g, m['p'][:, 0], m['p'][:, 2])
    return p[m['f']].all(1)


def principal():
    R = dibujos()
    if sys.argv[1:] == ['dibujos']:
        return
    rutas = {n: PISTA / f'{n}.bin' for n in ('z-2', 'z-3', 'lejos', 'luces')}
    M = {n: lee(r) for n, r in rutas.items()}
    G = {n: shapely.union_all([planta(p) for p in L]) for n, L in DATOS.items()}
    G['hospital'] = planta(next(p for p in DATOS['hospital'] if p['pisos'] == 13))
    aviso = R['c'].index('ciu_aviso')
    viejo, y_davi = {n: [] for n in G}, None
    for f in ('z-2', 'z-3', 'lejos'):
        for m in M[f]:
            capa = m['l'][m['f'][:, 0]]
            fuera = np.zeros(len(capa), bool)
            if f == 'lejos' and m['k'] == 'c':
                fuera |= capa == aviso
                if fuera.any():
                    y_davi = float(m['p'][m['f'][fuera]][..., 1].min()) - .3
            elif m['k'] == 'b' and m['t'] in ('medio', 'lejos'):
                for n in (['fenicia'] if f != 'lejos' else [n for n in G if n != 'fenicia']):
                    k = dentro(m, G[n].buffer(1.3 if n == 'fenicia' else .7))
                    if k.any():
                        viejo[n].append(m['p'][m['f'][k]].reshape(-1, 3))
                        fuera |= k
            m['f'][fuera] = m['f'][fuera][:, :1]
    luces = 0
    for m in M['luces']:
        k = np.zeros(len(m['f']), bool)
        capa = np.array(R['l'])[m['l'][m['f'][:, 0]]]
        for n, g in G.items():
            s = dentro(m, g.buffer(1.7 if n == 'fenicia' else 1.2))
            k |= s & ((capa == 'luz_i_fenicia') | (np.char.startswith(capa.astype(str), 'luz_f')) if n == 'fenicia' else np.char.startswith(capa.astype(str), 'luz_ciu'))
        k |= np.char.startswith(capa.astype(str), 'luz_ciu_aviso')
        luces += int(k.sum())
        compacta(m, ~k)
    M['luces'] = [m for m in M['luces'] if len(m['f'])]
    print('aviso de Davivienda en', y_davi, '| luces quitadas', luces)

    cerca, lejos = Obra(R, 'medio', .06), Obra(R)
    hacer = dict(fenicia=fenicia, blancas=blancas, bacata=bacata, tequendama=tequendama, hospital=hospital, fonade=fonade, avianca=avianca,
                 sanmartin=san_martin, parque=parque, cityu=cityu, worldservice=world_service)
    for n, f in hacer.items():
        v = np.vstack(viejo[n])

        def alto(g):
            for margen in (1.3, 6, 25, 80):
                k = shapely.contains_xy(g.buffer(margen), v[:, 0], v[:, 2])
                if k.any():
                    break
            return float(v[k, 1].min()), float(v[k, 1].max())
        o = cerca if n == 'fenicia' else lejos
        antes = sum(map(len, o.w.caras.values()))
        f(o, DATOS[n], alto)
        print(n, 'quitados', len(v) // 3, 'puestos', 2 * (sum(map(len, o.w.caras.values())) - antes), 'alturas', v[:, 1].min().round(1), v[:, 1].max().round(1))
    davivienda(lejos, y_davi)
    for f, malla in cerca.w.mallas().items():
        M[f] = une(M[f], malla)
    M['lejos'] = une(M['lejos'], [m for x in lejos.w.mallas().values() for m in x])
    M['luces'] = une(M['luces'], [dict(m, k='l', t=M['luces'][0]['t']) for o in (cerca, lejos) for x in o.l.mallas().values() for m in x])
    for n, r in rutas.items():
        for m in M[n]:
            if m['l'].dtype != np.uint8 and m['l'].max() < 256:
                m['l'] = m['l'].astype(np.int64)
        guarda(r, M[n])


if __name__ == '__main__':
    principal()
