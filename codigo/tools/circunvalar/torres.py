"""Torres y edificios reconocibles que se ven desde la Circunvalar y la Septima y aun eran cajas genericas.

Centro y Chapinero: Jimenez de Quesada, calle 19, Barichara, Barcelona, City Inn, la Tadeo, KLM y su vecina verde, la torre de aletas de la 26, la coral y azul,
Residencias Tequendama, Banco de Occidente, Bulevar Tequendama, Parque Central Bavaria, Allianz, Panorama, DIAN, Bancolombia, Kandinsky, Segal, la calle 45, Quintessence y dos de San Jose.
La Septima: calle 98, Capital Tower, World Trade Center, la vecina de la 113, Torres Unidas, Quinta Santa Ana, Chico, Mirador del Bosque, Septima Avenida,
Rioja, Dos Torres, Barrancas, Pino Foresta, Villa Verde, Piedra Luna y la Hacienda El Cedro.

Uso (una sola vez, sobre el mapa anterior):  python3 tools/circunvalar/torres.py
Quita las cajas de lejos.bin y luces.bin (aplastadas: a los triangulos de la avenida los senala cerros/cortes.bin por numero) y de septima/z-*.bin, y pone las
nuevas al final. Cambia septima/choques.bin y esconde los arboles que quedan dentro. Escribe h2.webp y luces3.webp, y sus capas en pista.js.
Solo los dibujos, sin tocar el mapa:  python3 tools/circunvalar/torres.py dibujos

Las plantas y los pisos (datos/torres.json) son de Catastro (IDECA, CC BY 4.0), en metros de cada region: x crece al oeste y z al norte.
"""
import gzip
import json
import pathlib
import re
import sys

import numpy as np
import shapely
from scipy.spatial import cKDTree
from shapely.geometry import LineString, Polygon

AQUI = pathlib.Path(__file__).resolve().parent
sys.path[:0] = [str(AQUI), str(AQUI / 'norte')]
import septima_hitos as sh  # noqa: E402
import torres_tex as tex  # noqa: E402
from bordes import JS, PISTA, guarda, lee  # noqa: E402
from hitos import cerca_de, corona, cruz, dentro, rumbo  # noqa: E402
from luces_med import compacta  # noqa: E402
from mundo import hojas, une  # noqa: E402
from septima_hitos_tex import COLORES  # noqa: E402

D = json.loads((AQUI / 'datos/torres.json').read_text())
H0, L0 = 128, 192   # primeras capas de sus paginas
SEPT = sh.SEPT


def poligono(p):
    g = shapely.make_valid(Polygon(p['q'][0], [h for h in p['q'][1:] if Polygon(h).area > 4]))
    return max(getattr(g, 'geoms', [g]), key=lambda q: q.area)


def piezas(L, k=.25):
    """(planta, pisos). Los retazos de Catastro toman los pisos del cuerpo que mas tocan."""
    P = [[poligono(p).simplify(k), p['p']] for p in L]
    grandes = [p for p in P if p[0].area >= 30]
    for p in P:
        if p[0].area < 30 and grandes:
            t = [q[0].buffer(.3).intersection(p[0].buffer(.3)).area for q in grandes]
            if max(t) > 0:
                p[1] = grandes[int(np.argmax(t))][1]
    return [(g, n) for g, n in P if g.area > 1]


class Torre(sh.Obra7):
    def __init__(self, R, terreno=None, tipo='medio', afuera=.06):
        super().__init__(R, terreno)
        self.tipo, self.afuera = tipo, afuera

    def liso(self, q, n, color):
        super().liso(q, n, 'ladrillo_osc' if color == 'rojo' else color)

    def pano(self, a, b, y0, y1, n, color, sale=0.):
        super().pano(a, b, y0, y1, n, 'ladrillo_osc' if color == 'rojo' else color, sale)

    def trozo(self, a, b, n, t0, t1):
        """De t0 a t1 (0 a 1), de izquierda a derecha de quien mira la pared."""
        a, b, n = self.vista(a, b, n)
        return a + (b - a) * t0, a + (b - a) * t1

    def pinta(self, a, b, y0, y1, n, que, H, sale=0., tope=None):
        """que: un color, un ladrillo ('t_lad_...'), (dibujo, metros[, u0]) o una lista de (parte, que)."""
        tope = y1 if tope is None else tope
        if isinstance(que, list):
            s, total = 0., sum(q[0] for q in que)
            for w, q in que:
                p, r = self.trozo(a, b, n, s / total, (s + w) / total)
                s += w
                self.pinta(p, r, y0, y1, n, q, H, sale, tope)
        elif isinstance(que, str) and que in COLORES:
            self.pano(a, b, y0, y1, n, que, sale)
        elif isinstance(que, str):
            L = np.hypot(*(np.array(b) - a))
            self.rect(a, b, y0, y1, n, (0, (3000 - y1) / 8, L / 8, (3000 - y0) / 8), que, sale)
        else:
            capa, ancho, *u = que
            L = np.hypot(*(np.array(b) - a))
            m = max(1, round(L / ancho * 2) / 2) if L > ancho * .4 and not u else L / ancho
            u = u[0] if u else 0.
            v = tope - y1
            self.rect(a, b, y0, y1, n, (u, v / H / 8, u + m, (tope - y0) / H / 8), capa, sale, True)

    def cuerpo(self, a, b, n, t0, t1, y0, y1, d, que, H, lado):
        """Volumen que sobresale d metros de la pared, con sus costados, tapa y piso."""
        p, q = self.trozo(a, b, n, t0, t1)
        n = cruz(np.array(n, float))
        t = cruz(q - p)
        self.pinta(p, q, y0, y1, n, que, H, d)
        for c, m in ((p, -t), (q, t)):
            self.pinta(c, c + n * d, y0, y1, m, lado, H)
        for y, m in ((y0, -1), (y1, 1)):
            self.liso([[v[0], y, v[1]] for v in (p, q, q + n * d, p + n * d)], [0, m, 0], lado if lado in COLORES else 'concreto')

    def balcones(self, a, b, n, t0, t1, y0, y1, H, d, baranda, losa=None, alto=.95):
        """Un balcon por piso, contados desde arriba: antepecho por las dos caras, piso y cielo."""
        p, q = self.trozo(a, b, n, t0, t1)
        n = cruz(np.array(n, float))
        t = cruz(q - p)
        losa = losa or baranda
        for k in range(1, int((y1 - y0) / H + .2)):
            y = y1 - k * H
            u, v = p + n * d, q + n * d
            self.pano(u, v, y - .18, y + alto, n, baranda)
            self.pano(u - n * .08, v - n * .08, y, y + alto, -n, baranda)
            self.liso([[c[0], y + alto, c[1]] for c in (u, v, v - n * .08, u - n * .08)], [0, 1, 0], baranda)
            for c, m in ((p, -t), (q, t)):
                self.pano(c, c + n * d, y - .18, y + alto, m, baranda)
                self.pano(c - m * .06, c + n * d - m * .06, y, y + alto, -m, baranda)
            for h, m in ((y, 1), (y - .18, -1)):
                self.liso([[c[0], h, c[1]] for c in (p, q, v, u)], [0, m, 0], losa)

    def losas(self, a, b, n, y0, y1, H, d, grueso, c, baja=0., t0=0., t1=1.):
        """Aleros corridos, uno por piso."""
        p, q = self.trozo(a, b, n, t0, t1)
        n = cruz(np.array(n, float))
        t = cruz(q - p)
        for k in range(int((y1 - y0) / H + .01)):
            y = y1 - k * H - baja
            self.pano(p, q, y - grueso, y, n, c, d)
            for z, m in ((y, 1), (y - grueso, -1)):
                self.liso([[v[0], z, v[1]] for v in (p, q, q + n * d, p + n * d)], [0, m, 0], c)
            for v, m in ((p, -t), (q, t)):
                self.pano(v, v + n * d, y - grueso, y, m, c)

    def costillas(self, a, b, n, y0, y1, donde, ancho, d, c):
        """Nervios verticales; donde: metros desde la izquierda."""
        L = np.hypot(*(np.array(b, float) - np.array(a, float)))
        for s in donde:
            if ancho / 2 <= s <= L - ancho / 2:
                self.cuerpo(a, b, n, (s - ancho / 2) / L, (s + ancho / 2) / L, y0, y1, d, c, 3., c)

    def torre(self, P, base, H, pared, borde=1., colorborde='concreto', cuarto=None, techo='cubierta', extra=0.):
        """P: (planta, pisos). pared(a, b, n, L, r, y0, y1, tope, abajo) pinta un lado; abajo dice si llega al suelo."""
        self.escalones([(g, base + k * H + extra) for g, k in P], base,
                       lambda a, b, y0, y1, n, L, tope: pared(a, b, n, L, rumbo(n), y0, y1, tope, abs(y0 - base) < .01), techo, borde, colorborde)
        if cuarto:
            c, h = cuarto
            k = max(k for _, k in P)
            for g in sh.partes(sh.union(*[g for g, j in P if j == k])):
                d = g.buffer(-min(5., np.sqrt(g.area) * .26), join_style=2)
                for q in sh.partes(d):
                    if q.area > 6:
                        q = q.minimum_rotated_rectangle.intersection(g.buffer(-.6))
                        for q in sh.partes(q):
                            self.caja(q, base + k * H + extra, base + k * H + extra + h, c)


# --- El centro y Chapinero. base(g): suelo mas bajo que tocaba la caja anterior ----
def simple(regla, H, borde=1., colorborde='concreto', cuarto=None, techo='cubierta', junta=True, extra=0.):
    """Torre que solo escoge dibujo segun el largo y el rumbo de cada lado."""
    def f(o, P, base):
        P = piezas(P)
        grupos = sh.partes(sh.union(*[g.buffer(.2) for g, _ in P])) if junta else []
        for g in grupos or [None]:
            Q = [p for p in P if g is None or g.buffer(.1).contains(p[0].representative_point())]
            if Q:
                o.torre(Q, base(sh.union(*[q for q, _ in Q])), H, lambda a, b, n, L, r, y0, y1, tope, abajo: regla(o, a, b, n, L, r, y0, y1, tope, abajo, H),
                        borde, colorborde, cuarto, techo, extra)
    return f


def por_largo(*casos):
    """casos: (largo minimo, que), de mayor a menor."""
    def regla(o, a, b, n, L, r, y0, y1, tope, abajo, H):
        for m, que in casos:
            if L > m:
                return o.pinta(a, b, y0, y1, n, que, H, 0., tope)
    return regla


def jimenez(o, P, base):
    H = 3.05
    for i, p in enumerate(sorted(P, key=lambda p: -poligono(p).centroid.y)):
        gris = i in (1, 4)
        simple(por_largo((3.4, ('t_gjq_gris' if gris else 't_gjq', 12.)), (0, 'gris' if gris else 't_lad_tostado')), H, 1.2, 'gris' if gris else 'piedra_osc',
               ('gris' if gris else 'piedra_osc', 4.2))(o, [p], base)


def barcelona(o, a, b, n, L, r, y0, y1, tope, abajo, H):
    oriente = cerca_de(r, 113, 60) or cerca_de(r, 203, 30)
    o.pinta(a, b, y0, y1, n, ('t_barcelona' if oriente else 't_barcelona_azul', 11.4 if oriente else 12.) if L > 3 else ('gris_osc' if oriente else 'acero'), H, 0., tope)


def city(o, a, b, n, L, r, y0, y1, tope, abajo, H):
    y = y0 + 5. if abajo else y0
    if abajo:
        o.pinta(a, b, y0, y, n, 'carbon', H)
    o.pinta(a, b, y, y1, n, ('t_city', 17.) if L > 2 else 'carbon', H, 0., tope)


def klm(o, a, b, n, L, r, y0, y1, tope, abajo, H):
    y = y0 + 2 * H if abajo else y0
    if abajo:
        o.pinta(a, b, y0, y, n, 'carbon', H)
    o.pinta(a, b, y, y1, n, ('t_klm', 12.), H, 0., tope)
    if L > 4:     # los antepechos salen de los vidrios
        o.losas(a, b, n, y + H * .3, y1 + .01, H, .55, H * .3, 'gris_osc', H * .68)


def finas(o, a, b, n, L, r, y0, y1, tope, abajo, H):
    y = y0 + 9. if abajo else y0
    if abajo:
        o.pinta(a, b, y0, y, n, 'sombra', H)
        o.pano(a, b, y - 1.6, y, n, 'piedra', .1)
    o.pinta(a, b, y, y1 - 2.4, n, ('t_aletas', 10.) if L > 1.5 else 'piedra', H, 0., tope)
    o.pano(a, b, y1 - 2.4, y1, n, 'piedra', .05)
    m = max(1, round(L / 8.5))
    if L > 4:
        o.costillas(a, b, n, y0, y1 + 1.4, [np.clip(L * k / m, .85, L - .85) for k in range(m + 1)], 1.6, .9, 'piedra')


def coral(o, a, b, n, L, r, y0, y1, tope, abajo, H):
    if L > 12:
        o.pinta(a, b, y0, y1, n, [(.3, 't_lad_terra'), (.4, ('t_coral_azul', 10.)), (.3, 't_lad_terra')], H, 0., tope)
        o.cuerpo(a, b, n, .32, .68, y0 + 6, y1 - H, 1.2, ('t_coral_azul', 10.), H, 'azul')
    else:
        o.pinta(a, b, y0, y1, n, ('t_coral_azul', 10.) if L > 4 and int(L * 10) % 2 else 't_lad_terra', H, 0., tope)


def restequendama(o, P, base):
    H = 3.0
    g = Polygon(np.array(poligono(P[0]).minimum_rotated_rectangle.exterior.coords))
    y0 = base(g)
    y1 = y0 + 30 * H + 4.
    for a, b, n, L, _ in o.lados(g):
        if L > 38:
            o.pinta(a, b, y0, y1 - 4.2, n, ('t_resteq', 13.6), H, -.35)
            o.pano(a, b, y1 - 4.2, y1, n, 'piedra')
            q = o.vista(a, b, n)
            o.liso([[c[0], y1 - 4.2, c[1]] for c in (q[0], q[1], q[1] - q[2] * .35, q[0] - q[2] * .35)], [0, -1, 0], 'piedra')
            for t0, t1 in ((0, .035), (.965, 1.)):
                p, q = o.trozo(a, b, n, t0, t1)
                o.pano(p, q, y0, y1 - 4.2, n, 'piedra')
            for t, m in ((.035, 1), (.965, -1)):
                p, _ = o.trozo(a, b, n, t, 1.)
                s = cruz(np.subtract(*o.trozo(a, b, n, 0, 1)[::-1]))
                o.pano(p, p - np.array(n) * .35, y0, y1 - 4.2, s * m, 'piedra')
        else:
            o.pinta(a, b, y0, y1, n, [(.46, 'piedra'), (.05, 'sombra'), (.49, 'piedra')], H)
            p, q = o.trozo(a, b, n, .02, .98)
            o.rect(p, q, y1 - 4.4, y1 - .4, n, tex.region('resteq'), 't_avisos', .12, True)
    o.tapa(g, y1)
    corona(o, g, y1, 1., 'piedra', None)
    o.caja(g.buffer(-8), y1, y1 + 3.4, 'piedra')


def occidente(o, a, b, n, L, r, y0, y1, tope, abajo, H):
    if cerca_de(r, 32, 20) or cerca_de(r, 212, 20):
        o.pinta(a, b, y0, y1, n, 'blanco' if L < 9 else [(.3, 'blanco'), (.05, 'sombra'), (.3, 'blanco'), (.05, 'sombra'), (.3, 'blanco')], H, 0., tope)
    else:
        o.pinta(a, b, y0, y1, n, ('t_occidente_malla', 14.) if L > 34 else ('t_occidente', 12.6) if L > 2 else 'blanco', H, 0., tope)


def bulevar(o, a, b, n, L, r, y0, y1, tope, abajo, H):
    o.pinta(a, b, y0, y1, n, ('t_amarillo', max(L, 8.)) if cerca_de(r, 118, 40) and L > 3 else ('t_bulevar', 8.) if L > 2 else 'mango', H, 0., tope)


def central(o, P, base):
    H = 3.0
    P = piezas(P)
    y = base(sh.union(*[g for g, _ in P]))

    def pared(a, b, n, L, r, y0, y1, tope, abajo):
        if L > 18:
            o.pinta(a, b, y0, y1, n, [(.44, ('t_central', 10.4)), (.12, 'gris_osc'), (.44, ('t_central', 10.4))], H, 0., tope)
        else:
            o.pinta(a, b, y0, y1, n, ('t_central', 10.4) if L > 2.4 else 't_lad_terra', H, 0., tope)
    o.torre(P, y, H, pared, 0., 'ladrillo')
    alta = max(P, key=lambda p: p[1])
    corona(o, max(sh.partes(alta[0]), key=lambda q: q.area), y + alta[1] * H, 5., 'ladrillo', 1.5)
    o.caja(alta[0].buffer(-6), y + alta[1] * H, y + alta[1] * H + 3.4, 'ladrillo')


def allianz(o, a, b, n, L, r, y0, y1, tope, abajo, H):
    y = y0 + 8. if abajo else y0
    if abajo:
        o.pinta(a, b, y0, y, n, 't_lad_naranja', H)
    if L > 5:
        o.pinta(a, b, y, y1, n, [(.1, 't_lad_naranja'), (.8, ('t_allianz', 12.)), (.1, 't_lad_naranja')], H, 0., tope)
        if cerca_de(r, 100, 45) or cerca_de(r, 280, 45):
            o.losas(a, b, n, y + H * .4, y1 + .01, H, .9, H * .42, 'ladrillo', H * .58, .1, .9)
    else:
        o.pinta(a, b, y, y1, n, 't_lad_naranja', H, 0., tope)


def dian(o, P, base):
    """Dos costados negros y dos frentes de losas claras y vidrio verdoso, dentro de un marco gris; al pie, una caja de listones."""
    H = 3.35
    g = Polygon(np.array(poligono(P[0]).minimum_rotated_rectangle.exterior.coords))
    y = base(g)
    y1 = y + 22 * H + 1.2
    pie = y + 9.
    for a, b, n, L, _ in o.lados(g):
        if L > 40:
            o.pinta(a, b, pie, y1, n, [(.82, ('t_dian_lado', 24.)), (.18, 'gris_osc')] if cerca_de(rumbo(n), 12, 40) else ('t_dian_lado', 24.), H)
        else:
            o.pano(a, b, pie, y1, n, 'gris_osc')
            t = 1.1 / L
            p, q = o.trozo(a, b, n, t, 1 - t)
            o.pinta(p, q, pie, y1 - 1.2, n, ('t_dian', 13.), H, .05)
            o.losas(a, b, n, pie + 1., y1 - 1.2 + .01, H, 1.05, .32, 'crema', H * .8, t, .78)
            for t0, t1 in ((0, t), (1 - t, 1.)):
                o.cuerpo(a, b, n, t0, t1, pie, y1, 1.1, 'gris_osc', H, 'gris_osc')
            o.cuerpo(a, b, n, t, 1 - t, y1 - 1.2, y1, 1.1, 'gris_osc', H, 'gris_osc')
        o.pano(a, b, y, pie, n, 'sombra')
    o.tapa(g, y1)
    corona(o, g, y1, 1.2, 'gris_osc', None)
    o.caja(g.buffer(-7), y1, y1 + 3.5, 'gris_osc')
    z = g.buffer(1.8, join_style=2)
    for a, b, n, L, _ in o.lados(z):
        o.pinta(a, b, y + 4.2, pie, n, ('t_liston', 9.), 3.)
    o.tapa(z.difference(g), pie, 'piedra_osc')
    o.tapa(z, y + 4.2, 'sombra', False)


def bancolombia(o, P, base):
    H = 3.45
    g = max(sh.partes(sh.union(*[poligono(p) for p in P])), key=lambda q: q.area).simplify(.6)
    y = base(g)
    y1 = y + 25 * H
    for a, b, n, L, _ in o.lados(g):
        o.pano(a, b, y, y + 7., n, 'sombra')
        o.pinta(a, b, y + 7., y1 - 3.6, n, ('t_bancolombia', 12.), H)
        o.pano(a, b, y1 - 3.6, y1 + 1., n, 'crema', .15)
        o.pano(a, b, y + 13 * H, y + 13 * H + 1.8, n, 'negro', .06)
        if L > 6:
            o.costillas(a, b, n, y, y1, (L / 2 - 1.5, L / 2 + 1.5), .9, .55, 'crema')
    o.tapa(g, y1)
    d = g.buffer(-.3, join_style=2)
    for a, b, n, L, _ in o.lados(d):
        o.pano(a, b, y1, y1 + 1., -n, 'crema')
    o.tapa(g.buffer(.15, join_style=2).difference(d), y1 + 1., 'crema')
    o.caja(g.buffer(-6), y1, y1 + 3.6, 'crema')


def kandinsky(o, a, b, n, L, r, y0, y1, tope, abajo, H):
    o.pinta(a, b, y0, y1, n, ('t_kandinsky', 9.) if L > 3 else 't_lad_naranja', H, 0., tope)
    if L > 7:
        o.costillas(a, b, n, y0, y1 + 1.2, np.arange(.7, L, max(3.4, (L - 1.4) / max(1, round((L - 1.4) / 4.4)))), .8, .6, 'ladrillo')


def calle45(o, a, b, n, L, r, y0, y1, tope, abajo, H):
    y = max(y0, tope - 2 * H)
    if y > y0:
        o.pinta(a, b, y0, y, n, [(.38, 'mango'), (.62, ('t_calle45', 8.))] if L > 6 else 'mango' if L > 3 else 't_lad_terra', H, 0., tope)
    o.pinta(a, b, y, y1, n, ('t_calle45', 8.) if L > 6 else 't_lad_terra', H, 0., tope)


def sanjose(o, a, b, n, L, r, y0, y1, tope, abajo, H):
    o.pinta(a, b, y0, y1, n, ('t_sanjose', 5.6) if L > 1.8 else 'blanco', H, 0., tope)
    if L > 3:   # cada piso saca su antepecho
        o.losas(a, b, n, y0 + H, y1 + .01, H, .35, H * .36, 'blanco', H * .6)


def quintessence(o, a, b, n, L, r, y0, y1, tope, abajo, H):
    if L < 24 and cerca_de(r, 90, 55):   # el canto ciego de piedra rosada, mas alto que el vidrio
        o.pinta(a, b, y0, y1, n, 'panete', H)
        if L > 4:
            o.cuerpo(a, b, n, 0., 1., y0, y1 + 1.6, .6, 'panete', H, 'panete')
        return
    o.pinta(a, b, y0, y1, n, ('t_quintessence', 12.) if L > 1.5 else 'gris', H, 0., tope)
    if L > 5:
        o.losas(a, b, n, y0 + H, y1 + .01, H, .4, .22, 'blanco_sucio', 0.)


CERCA = dict(sanjose=simple(sanjose, 2.95, 1.1, 'blanco', ('blanco', 3.)), quintessence=simple(quintessence, 3.4, 1.2, 'gris', ('gris', 3.4)),
             quintabajo=simple(por_largo((1.5, ('t_quintessence', 12.)), (0, 'gris')), 3.4, 1.1, 'gris', ('gris', 3.)))
CENTRO = dict(
    gjq=jimenez, cl19=simple(por_largo((9., ('t_19_balcon', 12.)), (1.6, ('t_19', 12.)), (0, 't_lad_tostado')), 2.95, 1.3, 'piedra_osc', ('piedra_osc', 3.6)),
    barichara=simple(por_largo((13.5, ('t_barichara', 12.)), (3.4, ('t_barichara_ciego', 12.)), (0, 'piedra')), 2.95, 1.1, 'piedra', ('piedra', 3.4)),
    barcelona=simple(barcelona, 2.95, 1.1, 'gris_osc', ('gris_osc', 3.)), citinn=simple(city, 3.05, 1.2, 'carbon', ('gris', 3.)),
    utadeo=simple(por_largo((3., ('t_utadeo', 12.)), (0, 'crema')), 3.1, 1.1, 'crema', ('crema', 3.4)), klm=simple(klm, 3.3, 1.1, 'gris_osc', ('gris_osc', 3.6)),
    klmverde=simple(por_largo((3., ('t_klm_verde', 12.)), (0, 'crema')), 2.9, 1.1, 'crema', ('crema', 3.2)), finas=simple(finas, 3.6, 0., 'piedra', ('gris', 3.4)),
    coral=simple(coral, 3.0, 1.1, 'ladrillo', ('ladrillo', 3.4)), restequendama=restequendama, occidente=simple(occidente, 3.45, 1.2, 'blanco', ('blanco_sucio', 4.)),
    bulevar=simple(bulevar, 2.95, 1.1, 'gris', ('ladrillo', 3.2)), pcentral=central, allianz=simple(allianz, 3.4, 1.2, 'ladrillo', ('ladrillo', 4.)),
    panorama=simple(por_largo((4., ('t_panorama', 10.6)), (0, 't_lad_naranja')), 2.95, 1.1, 'ladrillo', ('ladrillo', 3.2)), dian=dian, bancolombia=bancolombia,
    kandinsky=simple(kandinsky, 2.9, 1.1, 'ladrillo', ('ladrillo', 3.2)), segal=simple(por_largo((3., ('t_segal', 8.2)), (0, 't_lad_naranja')), 2.9, 1.1, 'ladrillo', ('ladrillo', 3.2)),
    calle45=simple(calle45, 2.9, 1.1, 'ladrillo', ('ladrillo', 3.)))


# --- La Septima -----------------------------------------------------------------
def suelo(o):
    return lambda g: o.suelo_de(g)[0] - .4


def porche(o, g, y0, y1, hondo, c, vidrio=('s_locales', 4, 16.), cada=8., grueso=.9, cielo='concreto'):
    """Planta baja retirada, con columnas al borde y vitrinas al fondo."""
    d = max(sh.partes(g.buffer(-hondo, join_style=2)), key=lambda q: q.area)
    piso = o.suelo_de(g)[1]
    for a, b, n, L, _ in o.lados(d):
        o.pano(a, b, y0, y1, n, 'sombra')
        if L > 5:
            o.tira(a, b, piso + .1, min(piso + 4.4, y1 - .3), n, vidrio[0], vidrio[1], vidrio[2], sale=.05)
        o.choque.append((a, b, y0, y1))
    o.tapa(g.difference(d), y1, cielo, False)
    o.tapa(g, piso + .06, 'concreto')
    sigue = .8
    for a, b, n, L, _ in o.lados(g):
        o.pano(a, b, y0, piso + .06, n, 'concreto')
        while sigue < L:
            o.poste(a + cruz(b - a) * sigue - n * (.3 + grueso / 2), grueso, piso, y1, c, cruz(b - a))
            sigue += cada
        sigue -= L


def ladrillo98(o, P):
    """Ladrillo terracota con miradores de vidrio que sobresalen y chimeneas arriba."""
    P, H = piezas(P), 2.85
    g = sh.union(*[q for q, _ in P])
    y = suelo(o)(g)

    def pared(a, b, n, L, r, y0, y1, tope, abajo):
        o.pinta(a, b, y0, y1, n, ('t_98', 10.4) if L > 5 else 't_lad_terra', H, 0., tope)
        if abajo:
            o.pinta(a, b, y0, y0 + 4.2, n, 't_lad_terra', H, .04)
        if L > 5 and abajo:
            m = max(1, round(L / 10.4 * 2) / 2)
            for k in range(int(np.ceil(m))):
                if (k + .615) / m <= 1.01:
                    o.cuerpo(a, b, n, (k + .2) / m, min(1, (k + .63) / m), y0 + 4.2, y1 - .02, .8, ('t_98', L / m, .2), H, 'ladrillo')
                if (k + 1) / m <= 1.01:
                    o.balcones(a, b, n, (k + .77) / m, min(1, (k + .99) / m), y0 + 4.2, y1, H, .7, 'ladrillo')
    o.torre(P, y, H, pared, 1., 'ladrillo', ('ladrillo', 3.2))
    a, b, n, L, _ = max(o.lados(max(sh.partes(g), key=lambda q: q.area)), key=lambda l: l[3])
    alto = y + 15 * H
    for t in (.15, .5, .85):
        c = a + (b - a) * t - n * 2.
        s = cruz(b - a)
        o.caja(Polygon([c + s * 1.6 + n * 1.2, c + s * 1.6 - n * 1.2, c - s * 1.6 - n * 1.2, c - s * 1.6 + n * 1.2]), alto, alto + 4., 'ladrillo', 'ladrillo')


def blanca98(o, P):
    P, H = piezas(P), 2.85
    g = sh.union(*[q for q, _ in P])
    y = suelo(o)(g)
    bajo = o.suelo_de(g)[1] + 4.
    for q in sh.partes(g):
        porche(o, q, y, bajo, 3., 'concreto', cada=7.)
    o.escalones([(q, bajo + 11 * H) for q, _ in P], bajo,
                lambda a, b, y0, y1, n, L, tope: o.pinta(a, b, y0, y1, n, ('t_98_blanca', 11.) if L > 4 else 'blanco', H, 0., tope), 'cubierta', 0., 'carbon', False)
    for q in sh.partes(g):   # cornisa oscura que vuela
        o.losa(q.buffer(.7, join_style=2), bajo + 11 * H, bajo + 11 * H + .8, 'carbon')
        o.caja(q.buffer(-6), bajo + 11 * H + .8, bajo + 11 * H + 3.6, 'blanco')


def capital(o, P):
    """Dos torres gris carbon de ventanas cuadradas, esquinas negras, base de vidrio y corona verdosa."""
    P, H = [p for p in piezas(P, .8) if p[0].area > 12], 3.55
    for q in sh.partes(sh.union(*[g.buffer(.3) for g, _ in P]).buffer(1.2, join_style=2).buffer(-1.2, join_style=2)):
        Q = [p for p in P if q.contains(p[0].representative_point())]
        if q.area < 120:
            continue
        y = suelo(o)(q)

        def pared(a, b, n, L, r, y0, y1, tope, abajo):
            z = y0 + 7.5 if abajo else y0
            if abajo:
                o.pano(a, b, y0, z, n, 'carbon')
                if L > 6:
                    o.tira(a, b, y0 + 1.2, z - .8, n, 's_locales', 4, 16., sale=.06)
            if tope > y + 18.5 * H:   # corona de vidrio
                o.pinta(a, b, z, y1, n, ('t_vidrio_teal', 12.), H, 0., tope)
            elif L > 9:
                o.pinta(a, b, z, y1, n, [(1.6, 'negro'), (L - 3.2, ('t_capital', 11.9)), (1.6, 'negro')], H, 0., tope)
                if abajo:
                    o.costillas(a, b, n, y0, y1, (.35, L - .35), .5, .3, 'negro')
            else:
                o.pinta(a, b, z, y1, n, ('t_capital', 11.9) if L > 1.6 else 'negro', H, 0., tope)
        o.torre(Q, y, H, pared, 1., 'carbon')


def wtc(o, P):
    P, H = [p for p in piezas(P)], 3.7
    disco = [p for p in P if p[1] == 14]
    P = [p for p in P if p[1] != 14]
    for q in sh.partes(sh.union(*[g.buffer(.2) for g, _ in P])):
        Q = [p for p in P if q.contains(p[0].representative_point())]
        if q.area < 300:
            continue
        y = suelo(o)(q)

        def pared(a, b, n, L, r, y0, y1, tope, abajo):
            z = y0 + 2.4 * H if abajo else y0
            if abajo:
                o.pano(a, b, y0, z, n, 'blanco')
                o.pano(a, b, y0, y0 + 4.2, n, 'sombra', .05)
                if L > 6:
                    o.tira(a, b, y0 + .9, y0 + 4., n, 's_locales', 4, 16., sale=.1)
            o.pinta(a, b, z, y1, n, ('t_wtc', 14.) if L > 1.5 else 'blanco', H, 0., tope)
            if L > 26 and abajo and (cerca_de(r, 27, 50) or cerca_de(r, 129, 50)):
                p, s = o.centrado(a, b, n, .32, 24.)
                o.rect(p, s, y0 + 5.2, y0 + 7.6, n, tex.region('wtc'), 't_avisos', .12, True)
                if L > 34:
                    p, s = o.centrado(a, b, n, .82, 9.)
                    o.rect(p, s, y0 + 6., y0 + 10.6, n, tex.region('pantalla'), 't_avisos', .3, True)
        o.torre(Q, y, H, pared, 1., 'blanco', ('blanco_sucio', 3.2))
        for g, k in disco:
            if q.buffer(2).intersects(g):
                c = np.array(g.centroid.coords[0])
                t = y + max(k for _, k in Q) * H
                o.cilindro(c, 9., t + .02, t + 1.6, 'blanco', 20)
                o.cilindro(c, 8.6, t + 1.6, t + 3.2, 'vidrio_osc', 20)
                o.cilindro(c, 9.2, t + 3.2, t + 4.6, 'blanco', 20)


def radisson(o, P):
    P, H = piezas(P), 3.5
    y = suelo(o)(P[0][0])

    def pared(a, b, n, L, r, y0, y1, tope, abajo):
        z = y0 + 6. if abajo else y0
        if abajo:
            o.pano(a, b, y0, z, n, 'gris_osc')
            if L > 6:
                o.tira(a, b, y0 + .8, z - .6, n, 's_locales', 4, 16., sale=.05)
        if L > 34:
            o.pinta(a, b, z, y1, n, [(.36, ('t_radisson', 12.)), (.28, ('t_vidrio_teal', 12.)), (.36, ('t_radisson', 12.))], H, 0., tope)
        else:
            o.pinta(a, b, z, y1, n, ('t_radisson', 12.) if L > 3 else 'crema', H, 0., tope)
    o.torre(P, y, H, pared, 1.2, 'crema', ('crema', 4.))


def unidas(o, P):
    """Piedra beige con ventanas grandes de tres hojas; arriba y abajo, un piso de huecos pequenos."""
    P, H = piezas(P), 3.75
    y = suelo(o)(sh.union(*[g for g, _ in P]))

    def pared(a, b, n, L, r, y0, y1, tope, abajo):
        z = y0 + 9. if abajo else y0
        if abajo:
            o.pano(a, b, y0, z, n, 'crema')
            if L > 6:
                o.tira(a, b, y0 + 1.2, y0 + 5., n, 's_locales', 4, 16., sale=.05)
                o.pinta(a, b, z - H, z, n, ('t_unidas_banda', 12.), H, .03)
        piedra = lambda p, q, u, w: o.rect(p, q, u, w, n, (.002, 0, .03, (w - u) / H / 8), 't_unidas')
        if L < 6:
            return piedra(a, b, z, y1)
        t = max(z, tope - H) if tope > y + 13 * H else y1
        o.pinta(a, b, t, y1, n, ('t_unidas_banda', 12.), H, 0., tope)
        m = 1.6 / L
        if t > z:
            for t0, t1 in ((0, m), (1 - m, 1.)):
                p, q = o.trozo(a, b, n, t0, t1)
                piedra(p, q, z, t)
            p, q = o.trozo(a, b, n, m, 1 - m)
            o.pinta(p, q, z, t, n, ('t_unidas', 13.2), H)
    o.torre(P, y, H, pared, 1.1, 'crema', ('crema', 3.6))


def balcon_de(capa, ancho, partes, baranda, H, losa=None, d=1.1, corto='t_lad_naranja', minimo=5., pie=None, desde=1.):
    """Regla de fachada con balcones de verdad donde el dibujo los trae. partes: (u0, u1) de cada balcon en el dibujo."""
    def regla(o, a, b, n, L, r, y0, y1, tope, abajo, _=None):
        if L < minimo:
            return o.pinta(a, b, y0, y1, n, (capa, ancho) if L > max(2.6, ancho * .28) and isinstance(corto, str) and corto.startswith('t_') else corto, H, 0., tope)
        o.pinta(a, b, y0, y1, n, (capa, ancho), H, 0., tope)
        z = y0
        if abajo and pie:
            z = y0 + 4.
            o.pinta(a, b, y0, z, n, pie, H, .04)
        m = max(1, round(L / ancho * 2) / 2)
        for k in range(int(np.ceil(m))):
            for u0, u1 in partes:
                if (k + u1) / m <= 1.001:
                    o.balcones(a, b, n, (k + u0) / m, (k + u1) / m, z + (desde - 1) * H, y1, H, d, baranda, losa)
    return regla


def septima_simple(regla, H, borde, cuarto):
    def f(o, P):
        simple(regla, H, borde[0], borde[1], cuarto)(o, P, suelo(o))
    return f


def chico(o, P):
    """Torres de ladrillo en cuna, con cintas de ventanas y chimeneas altas."""
    H = 2.85
    for p in P:
        g = poligono(p).simplify(.4)
        y = suelo(o)(g)
        alto = y + p['p'] * H

        def pared(a, b, n, L, r, y0, y1, tope, abajo):
            o.pinta(a, b, y0, y1, n, ('t_chico', 9.2) if L > 4.2 else 't_lad_terra', H, 0., tope)
            if L > 7 and abajo:
                o.losas(a, b, n, y0 + H, y1 + .01, H, .28, .3, 'ladrillo', H * .58)
        o.torre([(g, p['p'])], y, H, pared, 1.1, 'ladrillo')
        lados = sorted(o.lados(g), key=lambda l: -l[3])[:3]
        for (a, b, n, L, _), h in zip(lados, (5.5, 4., 3.)):
            c, s = a + (b - a) * .12 - n * 1.3, cruz(b - a)
            q = Polygon([c + s * .9 + n * 1.3, c + s * .9 - n * 1.6, c - s * .9 - n * 1.6, c - s * .9 + n * 1.3])
            o.caja(q, y + H, alto + h, 'ladrillo', 'ladrillo')
        d = g.buffer(-3.5, join_style=2)
        for q in sh.partes(d):
            if q.area > 40:   # el ultimo piso, retirado
                for a, b, n, L, _ in o.lados(q):
                    o.pinta(a, b, alto, alto + H, n, ('t_chico', 9.2) if L > 4.2 else 't_lad_terra', H)
                o.tapa(q, alto + H)


def mirador(o, P):
    H = 2.8
    P = piezas(P)
    g = sh.union(*[q for q, _ in P])
    y = suelo(o)(g)
    q = shapely.get_coordinates(g)
    esquina = q[np.argmin(q.sum(1))]
    f = balcon_de('t_mirador', 9., ((.63, .99),), 'gris_osc', H, 'concreto', 1.2, pie='t_lad_naranja')

    def pared(a, b, n, L, r, y0, y1, tope, abajo):
        f(o, a, b, n, L, r, y0, y1, tope, abajo)
        # la esquina suroriental: un volumen de piedra clara que empieza en el cuarto piso
        if L > 9 and abajo and min(np.hypot(*(a - esquina)), np.hypot(*(b - esquina))) < 2.5 and (cerca_de(r, 113, 40) or cerca_de(r, 203, 40)):
            w = 5.4 / L
            t0, t1 = (0., w) if cerca_de(r, 113, 40) else (1 - w, 1.)
            o.cuerpo(a, b, n, t0, t1, y0 + 4 * H, y1 + 1.2, 1.35, ('t_mirador_piedra', 9.6), H, 'crema')
    o.torre(P, y, H, pared, 1.1, 'gris', ('ladrillo', 3.))


def rioja(o, a, b, n, L, r, y0, y1, tope, abajo, H):
    if L > 9:
        RIOJA(o, a, b, n, L, r, y0, y1, tope, abajo)
    else:
        o.pinta(a, b, y0, y1, n, ('t_rioja_gris', 7.2) if L > 2 else 't_lad_naranja', H, 0., tope)


RIOJA = balcon_de('t_rioja', 8.3, ((.69, .99),), 'gris_osc', 2.6, 'gris_osc', .9)


def dostorres(o, a, b, n, L, r, y0, y1, tope, abajo, H):
    if L > 6:
        balcon_de('t_dostorres', 6., ((.01, .39),), 'gris_osc', H, 'gris_osc', .8)(o, a, b, n, L, r, y0, y1, tope, abajo)
    else:
        o.pinta(a, b, y0, y1, n, 'gris_osc' if L > 1.6 else 't_lad_naranja', H, 0., tope)


def barrancas(o, P):
    """Blanco y naranja con rendijas oscuras, y miradores de vidrio con losas que vuelan en los extremos."""
    H = 2.95
    g = poligono(P[0]).simplify(.5)
    y = suelo(o)(g)

    def pared(a, b, n, L, r, y0, y1, tope, abajo):
        if L > 20:
            o.pinta(a, b, y0, y1, n, [(.42, ('t_barrancas', 10.)), (.2, ('t_pino', 11.)), (.38, ('t_pino_blanco', 10.))], H, 0., tope)
        elif L > 9:
            o.pinta(a, b, y0, y1, n, [(.4, ('t_barrancas_nar', 10.)), (.1, 'sombra'), (.5, ('t_barrancas_vidrio', 10.))], H, 0., tope)
            o.cuerpo(a, b, n, .5, 1., y0 + 4, y1 - 1., 1., ('t_barrancas_vidrio', 10.), H, 'blanco')
            p, q = o.trozo(a, b, n, .48, 1.)
            v = o.vista(a, b, n)[2]
            o.losas(p + v, q + v, n, y0 + 6, y1 - 1., H, .7, .22, 'gris_osc', 0.)
        else:
            o.pinta(a, b, y0, y1, n, 'piedra' if L < 1 else ('t_barrancas', 10.), H, 0., tope)
    o.torre([(g, 20)], y, H, pared, 1.1, 'blanco')
    c = np.array(g.centroid.coords[0])
    o.caja(Polygon(c + np.array([[2, 3], [2, -3], [-2, -3], [-2, 3]])), y + 20 * H, y + 20 * H + 4.5, 'mango')


def frente_cedro(P):
    """Planta de la casa, sus esquinas desde el frente que mira a la Septima, su centro y el punto de la via mas cercano."""
    g = poligono(P[0]).minimum_rotated_rectangle
    q = np.array(g.exterior.coords)[:4]
    via = np.vstack([np.c_[v['x'], v['z']] for v in sh.D['vias'].values()])
    c = q.mean(0)
    v = via[np.argmin(np.hypot(*(via - c).T))]
    i = max(range(4), key=lambda i: cruz((q[i] + q[(i + 1) % 4]) / 2 - c) @ cruz(v - c))
    return (g, *(q[(i + k) % 4] for k in range(4)), c, v)


def cedro(o, P):
    """Hacienda El Cedro: casa colonial blanca de dos pisos, teja de barro, balcon de madera, reja con pilares de piedra y el muro con su nombre."""
    g, a, b, e, f, c, v = frente_cedro(P)
    t, n = cruz(b - a), cruz((a + b) / 2 - c)
    L, W = np.hypot(*(b - a)), np.hypot(*(e - b))
    y0, y1 = o.suelo_de(g)
    h, m = 6.4, 8.4
    alas = [(a - n * m / 2, b - n * m / 2), (f + n * m / 2, e + n * m / 2), (a + t * m / 2, f + t * m / 2), (b - t * m / 2, e - t * m / 2)]
    cuerpo = sh.union(*[LineString([p, r]).buffer(m / 2, cap_style=2) for p, r in alas])
    for p in sh.partes(cuerpo):
        for u, w, k, l, _ in o.lados(p):
            veces = max(1, round(l / 14.))
            o.pano(u, w, y0 - .5, y1, k, 'piedra_osc')
            if l > 4:
                o.rect(u, w, y1, y1 + h, k, (0, .004, veces, .996), 't_cedro', 0, True)
            else:
                o.pano(u, w, y1, y1 + h, k, 'blanco')
            o.choque.append((u, w, y0, y1 + h))
    for p, r in alas:
        o.aguas(p, r, m, y1 + h - .05, 2.3)
    for s in (.3, .7):
        p = a + t * L * s - n * m * .5
        o.caja(Polygon([p + t * .5 + n * .4, p + t * .5 - n * .4, p - t * .5 - n * .4, p - t * .5 + n * .4]), y1 + h + 1., y1 + h + 3.4, 'blanco', 'rojo')
    # la reja, a mitad de camino entre la casa y el anden
    lejos = np.hypot(*(v - c)) - W / 2
    s = float(np.clip(lejos - 13., 4., 14.))
    p, r = a + n * s - t * 6., b + n * s + t * 10.
    if any(o.y.asfalto(*(p + (r - p) * k / 10), 1.) for k in range(11)):
        print('  la reja del Cedro caeria en la calzada')
        return
    K = np.hypot(*(r - p))
    x0, x1 = K * .3, K * .3 + 13.
    for u0, u1 in ((0, x0), (x1, K)):
        o.verja(p + t * u0, p + t * u1, .5, 1.9, color='piedra_osc', grueso=.45)
        for u in np.arange(u0, u1 + .1, (u1 - u0) / max(1, round((u1 - u0) / 5.5))):
            z = float(o.y(np.array([(p + t * u)[0]]), np.array([(p + t * u)[1]]))[0])
            o.poste(p + t * u, .75, z - .4, z + 2.7, 'piedra', t)
            o.poste(p + t * u, .95, z + 2.7, z + 2.95, 'piedra_osc', t)
    A, B = p + t * x0, p + t * x1
    z = o.y(np.array([A[0], B[0]]), np.array([A[1], B[1]]))
    lo, hi = float(z.min()) - .5, float(z.max()) + 2.5
    M = LineString([A, B]).buffer(.22, cap_style=2)
    o.caja(M, lo, hi, 'crema', 'piedra_osc')
    w0, w1 = o.trozo(A + n * .22, B + n * .22, n, .04, .96)
    o.rect(w0, w1, hi - 2.2, hi - .25, n, tex.region('cedro'), 't_avisos', .03, True)
    o.choque.append((A, B, lo, hi))


H7 = 2.75
SEPTIMA = dict(
    brick98=ladrillo98, blanca98=blanca98, capital=capital, wtc=wtc, radisson=radisson, unidas=unidas,
    santaana=septima_simple(balcon_de('t_santaana', 10.6, ((.435, .77),), 'blanco_sucio', 2.85, 'crema', 1.1, 't_lad_ocre', 5., 't_lad_ocre'), 2.85, (1.1, 'mango'), ('mango', 3.)),
    chico=chico, mirador=mirador,
    septimaav=septima_simple(lambda o, a, b, n, L, r, y0, y1, tope, abajo, H: o.pinta(a, b, y0, y1, n, ('t_septimaav', 10.6), H, 0., tope) if L > 9 else
                             balcon_de('t_septimaav_balcon', 6., ((.17, .66),), 'gris_osc', H, 'gris', .9, 't_lad_naranja', 4.)(o, a, b, n, L, r, y0, y1, tope, abajo),
                             H7, (1.1, 'ladrillo'), ('ladrillo', 3.)),
    rioja=septima_simple(rioja, 2.6, (1.1, 'gris_osc'), ('gris_osc', 3.)), dostorres=septima_simple(dostorres, 2.65, (1.1, 'gris_osc'), ('ladrillo', 3.4)), barrancas=barrancas,
    pinoforesta=septima_simple(lambda o, a, b, n, L, r, y0, y1, tope, abajo, H: balcon_de('t_pino', 10.8, ((.29, .58), (.70, .99)), 'blanco_sucio', H, 'gris', 1.1)(o, a, b, n, L, r, y0, y1, tope, abajo)
                               if L > 9 else o.pinta(a, b, y0, y1, n, ('t_pino_blanco', 10.) if L > 4 else 'blanco', H, 0., tope), 2.8, (1.1, 'blanco'), ('mango', 3.2)),
    villaverde=septima_simple(balcon_de('t_villaverde', 9.2, ((.335, .49), (.51, .665)), 'carbon', H7, 'concreto', .9), H7, (1.1, 'ladrillo'), ('ladrillo', 2.8)),
    piedra=septima_simple(lambda o, a, b, n, L, r, y0, y1, tope, abajo, H: balcon_de('t_piedra', 6.8, ((.465, .665),), 'carbon', H, 'gris', .6, 'gris', 3.)(o, a, b, n, L, r, y0, y1, tope, abajo),
                          2.6, (1.1, 'ladrillo'), ('gris', 3.)),
    cedro=cedro)


# --- Poner y quitar -------------------------------------------------------------
def dibujos():
    C = tex.capas()
    R = hojas()
    pon = lambda viejas, desde, nuevas: viejas[:desde] + [''] * (desde - len(viejas)) + nuevas + viejas[desde + 64:]
    R['h'], R['l'] = pon(R['h'], H0, list(C)), pon(R['l'], L0, ['luz_' + n for n in C])
    tex.hoja([c[0] for c in C.values()]).save(PISTA / 'h2.webp', quality=88, method=4)
    tex.hoja([c[1] for c in C.values()]).save(PISTA / 'luces3.webp', quality=80, method=4)
    JS.write_text(re.sub(r'export const sheets=\{.*\}\n', lambda _: 'export const sheets=' + json.dumps(R, separators=(',', ':')) + '\n', JS.read_text('utf8')), 'utf8')
    return R


def huella(L):
    return shapely.union_all([shapely.make_valid(Polygon(p['q'][0])).buffer(.05, join_style=2) for p in L])


def avenida(R):
    M = {n: lee(PISTA / f'{n}.bin') for n in ('lejos', 'luces', 'z3', 'z4')}
    G = {n: huella(L) for n, L in D['avenida'].items()}
    junto = shapely.union_all([G[n] for n in CERCA])
    fuera = shapely.union_all(list(G.values()))
    ancho = fuera.buffer(.7)
    shapely.prepare(ancho)
    viejo = []
    for m in M['lejos']:
        if m['k'] != 'b' or not len(m['f']):
            continue
        k = dentro(m, ancho)
        k[k] = sh.de_adentro(m['p'], m['f'][k], fuera.buffer(.3))
        viejo.append(m['p'][m['f'][k]].reshape(-1, 3))
        m['f'][k] = m['f'][k][:, :1]
    # las de junto a la avenida traen molduras: se va todo lo que cabe en su planta
    ancho = junto.buffer(1.3)
    shapely.prepare(ancho)
    for m in M['z3'] + M['z4']:
        if m['t'] not in ('medio', 'cerca') or m['k'] not in 'ab' or not len(m['f']):
            continue
        k = dentro(m, ancho)
        k[k] = sh.de_adentro(m['p'], m['f'][k], junto.buffer(.9))
        viejo.append(m['p'][m['f'][k]].reshape(-1, 3))
        m['f'][k] = m['f'][k][:, :1]
    v = np.vstack(viejo)
    luces, ancho = 0, fuera.buffer(1.2)
    shapely.prepare(ancho)
    for m in M['luces']:
        capa = np.array(R['l'])[m['l'][m['f'][:, 0]]].astype(str)
        k = dentro(m, ancho) & (np.char.startswith(capa, 'luz_ciu') | np.char.startswith(capa, 'luz_f_') | np.char.startswith(capa, 'luz_med'))
        t = m['p'][m['f'][k]].astype(float)
        n = np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0])
        c = t.mean(1) - n / np.maximum(np.linalg.norm(n, axis=1), 1e-9)[:, None] * .9
        k[k] = shapely.contains_xy(fuera.buffer(.3), c[:, 0], c[:, 2])
        luces += int(k.sum())
        compacta(m, ~k)
    M['luces'] = [m for m in M['luces'] if len(m['f'])]
    print('avenida: quitados', len(v) // 3, 'triangulos y', luces, 'de luz')

    def base(g):
        for margen in (.6, 3, 10, 40):
            k = shapely.contains_xy(g.buffer(margen), v[:, 0], v[:, 2])
            if k.any():
                return float(v[k, 1].min())
    c, antes = Torre(R), 0
    for n, f in CERCA.items():
        f(c, D['avenida'][n], base)
    for n, L in c.w.mallas().items():
        M[n] = une(M[n], L)
    o = Torre(R, None, 'lejos', .3)
    for n, f in CENTRO.items():
        f(o, D['avenida'][n], base)
        k = sum(map(len, o.w.caras.values()))
        s = shapely.contains_xy(G[n].buffer(.6), v[:, 0], v[:, 2])
        nuevo = max(c[0][:, 1].max() for L in o.w.caras.values() for c in L[-1:])
        print(' ', n, 2 * (k - antes), 'alturas viejas %.0f %.0f' % (v[s, 1].min(), v[s, 1].max()), 'ultima nueva %.0f' % nuevo)
        antes = k
    M['lejos'] = une(M['lejos'], [m for x in o.w.mallas().values() for m in x])
    M['luces'] = une(M['luces'], [dict(m, k='l', t=M['luces'][0]['t']) for z in (o, c) for x in z.l.mallas().values() for m in x])
    for n in M:
        for m in M[n]:
            if m['l'].dtype != np.uint8 and m['l'].max() < 256:
                m['l'] = m['l'].astype(np.int64)
        guarda(PISTA / f'{n}.bin', M[n])


def septima(R):
    completas = hojas(True)
    M = {r.name: lee(r) for r in sorted(SEPT.glob('z-*.bin'))}
    todas = [m for L in M.values() for m in L]
    tierra = sh.Terreno(todas, completas)
    fuera = shapely.union_all([huella(L) for L in D['septima'].values()] + [shapely.make_valid(Polygon(q)) for q in D['dentro']]).buffer(.15)
    shapely.prepare(fuera)
    # la reja y los setos al azar que tapaban el frente del Cedro
    _, a, b, _, _, c, v = frente_cedro(D['septima']['cedro'])
    t, n = cruz(b - a), cruz((a + b) / 2 - c)
    s = np.hypot(*(v - c)) - np.hypot(*((a + b) / 2 - c)) - 4.
    limpia = Polygon([a - t * 12 + n * .5, b + t * 16 + n * .5, b + t * 16 + n * s, a - t * 12 + n * s])
    cambiados, quitados = set(), 0
    for n, m in [(n, m) for n, L in M.items() for m in L]:   # noqa: B007
        f = m['f']
        if m['t'] not in ('medio', 'cerca') or m['k'] not in 'abc' or not len(f):
            continue
        muro = np.isin(m['l'][f[:, 0]], [i for i, w in enumerate(completas[m['k']]) if w in sh.MUROS[m['k']]])
        c = m['p'][f].mean(1)
        q = muro & shapely.contains_xy(limpia, c[:, 0], c[:, 2])
        if q.any():
            m['f'] = f = f[~q]
            cambiados.add(n)
        if m['t'] != 'medio' or m['k'] != 'b':
            continue
        edificio = np.isin(m['l'][f[:, 0]], [i for i, w in enumerate(completas['b']) if re.match(r'f_|teja|eternit|ciu_techo|concreto|panete', w or '')])
        q = edificio & sh.de_adentro(m['p'], f, fuera)
        if q.any():
            m['f'] = f[~q]
            quitados += int(q.sum())
            cambiados.add(n)
    print('Septima: quitados', quitados, 'triangulos')
    o, antes = Torre(R, tierra), 0
    for n, f in SEPTIMA.items():
        f(o, D['septima'][n])
        k = sum(map(len, o.w.caras.values()))
        print(' ', n, 2 * (k - antes))
        antes = k
    sh.D['vecinos'] = D['vecinos']
    sh.medianeras(o, fuera, todas, completas)
    grupo = {}
    for x, luz in ((o.w, False), (o.l, True)):
        for L in x.mallas().values():
            for m in L:
                c = (m['p'].min(0) + m['p'].max(0)) / 2
                grupo.setdefault(f'z-{int(np.floor(c[0] / 1024))}_{int(np.floor(c[2] / 1024))}.bin', []).append(dict(m, k='l', t='luz', r=None) if luz else m)
    for n, L in grupo.items():
        M[n] = une(M[n], L)
    for n in cambiados | set(grupo):
        guarda(SEPT / n, M[n])

    lee_ = lambda n, c: np.frombuffer(gzip.decompress((SEPT / n).read_bytes()), '<i4').reshape(c, -1).copy()
    C = lee_('choques.bin', 8)
    q = shapely.contains_xy(fuera, *C[[0, 1]] / 100) & shapely.contains_xy(fuera, *C[[2, 3]] / 100) 
    q = (q | shapely.contains_xy(limpia, *((C[[0, 1]] + C[[2, 3]]) / 200))) & (C[6] == 0)
    K = cKDTree(np.vstack([np.c_[v['x'], v['z']] for v in sh.D['vias'].values()]))
    nuevos = [[a[0] * 100, a[1] * 100, b[0] * 100, b[1] * 100, (y0 - 2000) * 100, (y1 - 2000) * 100, 0, 0] for a, b, y0, y1 in o.choque if K.query((np.array(a) + b) / 2)[0] < 48]
    print('choques quitados', int(q.sum()), 'puestos', len(nuevos))
    C = np.concatenate([C[:, ~q], np.round(np.array(nuevos)).astype('<i4').reshape(-1, 8).T], 1).astype('<i4')
    (SEPT / 'choques.bin').write_bytes(gzip.compress(C.tobytes(), 9, mtime=0))
    # los arboles no se borran (la forma de cada uno depende de su numero): los que estorban quedan sin alto
    A = lee_('arboles.bin', 6)
    nuevas = shapely.union_all([LineString([a, b]).buffer(.9) for a, b, *_ in o.choque if K.query((np.array(a) + b) / 2)[0] < 160] + [huella(L) for L in D['septima'].values()])
    shapely.prepare(nuevas)
    q = shapely.contains_xy(nuevas, A[0] / 10, A[1] / 10) & (A[3] > 0)
    A[3, q] = 0
    print('arboles escondidos', int(q.sum()))
    (SEPT / 'arboles.bin').write_bytes(gzip.compress(A.astype('<i4').tobytes(), 9, mtime=0))


def principal():
    R = dibujos()
    if sys.argv[1:] == ['dibujos']:
        return
    avenida(R)
    septima(R)


if __name__ == '__main__':
    principal()
