"""Los edificios de los dos costados de la Septima entre las calles 116 y 134, uno por uno, y los moteles La Cita y Rocamar junto al Simon Bolivar.

Uso, una sola vez y despues de todos los demas de la Septima:  python3 tools/circunvalar/norte/septima_116_134.py
Quita las cajas genericas de esos lotes en public/circunvalar/septima/z-*.bin y pone las nuevas al final. Cambia choques.bin y arboles.bin (alto cero donde
estorban), h1.webp y luces2.webp (dibujos de septima_116_134_tex.py). Despues va dorso.py `septima arregla`.
Solo los dibujos:  python3 tools/circunvalar/norte/septima_116_134.py dibujos

Las plantas y los pisos (datos/septima_116_134.json) son de Catastro (IDECA, CC BY 4.0). Alturas, colores, letreros y balcones salen de mirar fotos.
Las fotos de los frentes son de 2025: lo que ya estaba demolido queda como lote, con su cerca.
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
import septima_116_134_tex as tex2  # noqa: E402
import septima_hitos as sh  # noqa: E402
import septima_hitos_tex as tex  # noqa: E402
from bordes import guarda, lee  # noqa: E402
from hitos import cerca_de, cruz, rumbo  # noqa: E402
from mundo import hojas, une  # noqa: E402

SEPT = sh.SEPT
D = json.loads((AQUI / 'datos/septima_116_134.json').read_text())
partes, union = sh.partes, sh.union
EJE = {k: np.c_[v['x'], v['z']] for k, v in sh.D['vias'].items()}
VIA = np.vstack(list(EJE.values()))
ARBOL = cKDTree(VIA)


def une_dibujos():
    """Los dibujos nuevos van despues de los de septima_hitos_tex.py; sus letreros se buscan primero en los nuevos."""
    viejos, vieja = tex.capas, tex.region
    tex.capas = lambda: {**viejos(), **tex2.capas()}
    tex.region = lambda n, *a: tex2.region(n, *a) if n in tex2.SITIO else vieja(n, *a)


def poligono(q):
    g = shapely.make_valid(Polygon(q))
    return max(partes(g), key=lambda v: v.area)


class Frente:
    """Una pared mirada de frente. Las medidas a lo largo van de 0 a 1, de izquierda a derecha de quien la mira; las alturas, sobre el anden."""

    def __init__(self, o, g, hacia, orden=0, ancho=None, y=None):
        self.o = o
        L = []
        for a, b, n, w, _ in o.lados(g):
            if n @ hacia > .55 and w > .8:
                a, b, n = o.vista(a, b, n)
                L.append((a, b, n, w, n @ a))
        planos = []
        for a, b, n, w, d in sorted(L, key=lambda v: -v[3]):
            for p in planos:
                if p[0][2] @ n > .985 and abs(p[0][2] @ a - p[0][4]) < .7:
                    p.append((a, b, n, w, d))
                    break
            else:
                planos.append([(a, b, n, w, d)])
        # el plano mas largo, con ventaja para el que queda mas cerca de la via
        lejos = max(hacia @ (v[0] + v[1]) / 2 for v in L)
        planos.sort(key=lambda p: -sum(v[3] for v in p) + 1.2 * (lejos - hacia @ (p[0][0] + p[0][1]) / 2))
        p = planos[min(orden, len(planos) - 1)]
        self.n = p[0][2]
        self.t = np.array([-self.n[1], self.n[0]])
        if self.t @ (p[0][1] - p[0][0]) < 0:
            self.t = -self.t
        q = np.array([v for w in p for v in w[:2]])
        s = q @ self.t
        fuera = max(v @ self.n for v in q)
        self.a = self.t * s.min() + self.n * fuera
        self.L = s.max() - s.min()
        self.b = self.a + self.t * self.L
        m = np.array([self.a + self.t * self.L * k + self.n * .5 for k in (.1, .3, .5, .7, .9)])
        self.y = float(np.median(o.y(m[:, 0], m[:, 1]))) if y is None else y

    def p(self, s, sale=0.):
        return self.a + self.t * self.L * s + self.n * sale

    def pano(self, s0, s1, y0, y1, color, sale=.05):
        self.o.pano(self.p(s0), self.p(s1), self.y + y0, self.y + y1, self.n, color, sale)

    def tira(self, s0, s1, y0, y1, capa, k, ancho=12., filas=1, sale=.05, luz=True, u0=0.):
        self.o.tira(self.p(s0), self.p(s1), self.y + y0, self.y + y1, self.n, capa, k, ancho, filas, sale, u0, luz)

    def pisos(self, s0, s1, y0, y1, capa, ancho, piso, sale=.05):
        self.o.pisos(self.p(s0), self.p(s1), self.y + y0, self.y + y1, self.n, capa, ancho, piso, sale=sale)

    def aviso(self, medio, ancho, y0, y1, cual, sale=.12, canto=None):
        c = self.p(medio)
        self.o.aviso(c - self.t * ancho / 2, c + self.t * ancho / 2, self.y + y0, self.y + y1, self.n, cual, sale, True, canto)

    def cuerpo(self, s0, s1, y0, y1, prof, color, techo=None, capa=None, k=0, ancho=12., filas=1, atras=0., piso=None):
        """Volumen que sale de la pared. capa: dibujo de su cara; con piso, fachada de pisos iguales."""
        g = Polygon([self.p(s0, -atras), self.p(s1, -atras), self.p(s1, prof), self.p(s0, prof)])
        self.o.caja(g, self.y + y0, self.y + y1, color, techo or color, True)
        if capa and piso:
            self.pisos(s0, s1, y0, y1, capa, ancho, piso, prof + .03)
        elif capa:
            self.tira(s0, s1, y0, y1, capa, k, ancho, filas, prof + .03)
        if y0 < 1 and prof > .5:
            self.o.choque.append((self.p(s0, prof), self.p(s1, prof), self.y - .4, self.y + y1))

    def balcones(self, tramos, y0, piso, n, prof=1.1, color='hueso', alto=1., losa=None):
        """Balcones de verdad: losa y antepecho por piso."""
        for i in range(n):
            for s0, s1 in tramos:
                y = y0 + i * piso
                if losa:      # antepecho de vidrio o reja sobre una losa delgada
                    self.cuerpo(s0, s1, y - .22, y, prof, losa, atras=3.)
                    self.cuerpo(s0, s1, y, y + alto, prof - .06, color, atras=0. if color.startswith('vidrio') else 3.)
                else:
                    self.cuerpo(s0, s1, y - .22, y + alto, prof, color, atras=3.)

    def toldo(self, s0, s1, y, prof, color, cae=.7):
        q = [self.p(s0, .04), self.p(s1, .04), self.p(s1, prof), self.p(s0, prof)]
        h = [self.y + y, self.y + y, self.y + y - cae, self.y + y - cae]
        Q = [[v[0], z, v[1]] for v, z in zip(q, h)]
        n = np.array([self.n[0] * cae, prof, self.n[1] * cae])
        self.o.liso(Q, n, color)
        self.o.liso([[a, b - .03, c] for a, b, c in Q], -n, color)
        self.pano(s0, s1, y - cae - .25, y - cae, color, prof)

    def reja(self, s0, s1, sale, alto=2., capa='reja_negra'):
        a, b = self.p(s0, sale), self.p(s1, sale)
        self.o.malla(a, b, self.y, self.y, alto, capa)
        self.o.choque.append((a, b, self.y - .4, self.y + alto))


class Barrio(sh.Obra7):
    def material(self, a, b, y0, y1, n, m):
        """Pared de un solo material: color liso, ladrillo, o (dibujo, franja, metros)."""
        if y1 - y0 < .02:
            return
        if isinstance(m, tuple):
            self.tira(a, b, y0, y1, n, m[0], m[1], m[2], luz=False)
        elif m.startswith('s_lad'):
            sh.ladrillo(self, m)(a, b, y0, y1, n, np.hypot(*(np.array(b) - a)))
        else:
            self.pano(a, b, y0, y1, n, m)

    def lote(self, i, H, capa, ancho=12., lado=None, piso=3., base=3.6, tira=None, zocalo=None, mat='s_lad_naranja', borde=.9, colorborde=None, techo='cubierta', alto={}, sin=(), solo=None,
             cuarto=True, atras=None, minimo=3.2):
        """Levanta un lote con las plantas de Catastro. H es la altura del cuerpo de mas pisos y los demas van en proporcion, salvo los de `alto`.
        capa: dibujo del frente (y de los costados si no hay `lado`). tira: vitrinas del primer piso hacia la via. Devuelve planta, altura y frente."""
        P = [(k, poligono(q), n) for k, (q, n) in enumerate(D['lotes'][str(i)]['pol'])]
        P = [(k, g, n) for k, g, n in P if (n > 0 or k in alto) and k not in sin and (solo is None or k in solo) and g.area > 3]
        nm = max(n for k, _, n in P if k not in alto) if any(k not in alto for k, *_ in P) else 1
        piezas = [(g.buffer(.04, join_style=2), alto.get(k, max(minimo, H * n / nm))) for k, g, n in P]
        todo = union(*[g for g, _ in piezas])
        c = np.array(todo.centroid.coords[0])
        v = VIA[ARBOL.query(c)[1]]
        t = VIA[min(len(VIA) - 1, ARBOL.query(c)[1] + 3)] - v     # la via da el rumbo
        hacia = cruz(np.array([-t[1], t[0]])) if np.hypot(*t) > .1 and np.hypot(*t) < 60 else cruz(v - c)
        hacia = hacia if hacia @ (v - c) > 0 else -hacia
        y0, y1 = self.suelo_de(todo)
        q = shapely.get_coordinates(todo)
        d = (q - v) @ hacia
        cerca = d.max()
        y = float(np.median(self.y(*q[d > cerca - 5].T)))     # el anden del frente es el piso cero
        pisos_ = max(1, round((H - base) / piso))
        p = max(2.4, (H - base) / pisos_)
        tope_ = y + base + pisos_ * p
        # la rejilla de pisos se cuenta desde el primer piso, para que coincida entre cuerpos de distinta altura
        ref = y + base + 8 * p * (np.ceil(pisos_ / 8) + 1)
        barra = colorborde or ('ladrillo' if isinstance(mat, str) and mat.startswith('s_lad') else mat if isinstance(mat, str) else 'gris')

        def pared(a, b, u, w, n, L, tope):
            corte = min(y + base, w)
            frente = n @ hacia > .55
            if tope - y < base + 2.:
                corte = min(w, y + base) if tira and frente else w
            elif not tira and capa and not zocalo:       # sin locales, las ventanas bajan hasta el anden
                corte = min(w, y + .5)
            if u < corte:
                if tira and frente and L > 2.5 and hacia @ (np.array(a) - v) > cerca - 9:
                    self.pano(a, b, u, y, n, 'concreto_osc')
                    k, an, fi = (*tira[1:], 1)[:3]        # si la pared va por tramos, cada uno lleva su parte del dibujo
                    v0, v1 = (k / 8 + .0015 + (fi / 8 - .003) * (y + base - h) / base for h in (corte, max(u, y)))
                    self.rect(a, b, max(u, y), corte, n, (0, v0, max(1, round(L / an * 2) / 2) if L > an * .4 else L / an, v1), tira[0], 0, True)
                else:
                    self.material(a, b, u, corte, n, zocalo or mat)
            if w - corte < .05:
                return
            cual = capa if frente or not lado else (atras or lado) if n @ hacia < -.55 else lado
            if L < 2. or w - corte < 2. or cual is None:
                self.material(a, b, max(u, corte), w, n, mat)
                return
            cual, an = cual if isinstance(cual, tuple) else (cual, ancho)
            z0, z1 = max(u, corte), min(w, tope_)
            m = max(1, round(L / an * 2) / 2) if L > an * .4 else L / an
            self.rect(a, b, z0, z1, n, (0, (ref - z1) / (8 * p), m, (ref - z0) / (8 * p)), cual, 0, True)
            if w > z1:
                self.material(a, b, z1, w, n, mat)
        self.escalones([(g, y + h) for g, h in piezas], y0 - .6, pared, techo, borde, barra)
        if cuarto and H > 17:
            g = max(partes(union(*[g for g, h in piezas if h > H * .9])), key=lambda q: q.area)
            g = g.buffer(-3.2, join_style=2)
            if not g.is_empty:
                g = max(partes(g), key=lambda q: q.area)
                r = g.representative_point()
                g = g.intersection(shapely.affinity.rotate(box(r.x - 4, r.y - 2.6, r.x + 4, r.y + 2.6), np.degrees(np.arctan2(hacia[0], -hacia[1])), origin=r))
                for q in partes(g):
                    self.caja(q, y + H, y + H + 2.9, barra, 'cubierta')
        self.hacia, self.todo, self.ys = hacia, todo, y
        self.cuerpos = {k: g for (k, *_), (g, _) in zip(P, piezas)}
        return Frente(self, todo, hacia)

    def cara(self, k=None, az=None, orden=0, y=None):
        """Otra pared del ultimo lote: de un cuerpo (k) y hacia un rumbo (az)."""
        g = self.todo if k is None else union(*[self.cuerpos[j] for j in ([k] if isinstance(k, int) else k)])
        r = self.hacia if az is None else np.array([-np.sin(np.radians(az)), np.cos(np.radians(az))])
        return Frente(self, g, r, orden, y=self.ys if y is None else y)

    def lote_vacio(self, i):
        return union(*[poligono(q) for q, n in D['lotes'][str(i)]['pol'] if n])

    def totem(self, c, hacia, w, y0, y1, cual, grueso=.5, color='negro', pie=0.):
        """Aviso de pie, por las dos caras."""
        c, n = np.array(c, float), cruz(np.array(hacia, float))
        t = np.array([-n[1], n[0]])
        h = float(self.y(c[:1], c[1:])[0])
        if y0 > .1:
            for s in ((-.32, .32) if w > 3 else (0,)):
                self.poste(c + t * w * s, .28, h - .4, h + y0, 'gris_osc', tuple(t))
        g = Polygon([c + t * w / 2 + n * grueso / 2, c - t * w / 2 + n * grueso / 2, c - t * w / 2 - n * grueso / 2, c + t * w / 2 - n * grueso / 2])
        self.caja(g, h + (y0 if y0 > .1 else -.4), h + y1, color, color, True)
        for s in (1, -1):
            self.aviso(c - t * w / 2, c + t * w / 2, h + max(y0, pie) + .05, h + y1 - .05, s * n, cual, grueso / 2 + .03)
        self.choque.append((c - t * w / 2, c + t * w / 2, h - .3, h + 2.5))

    def tapia(self, P, alto, capa, k, m=12., grueso=.25, tapa='concreto'):
        """Muro o cerca de obra que sigue el suelo por varios puntos, con un dibujo de tiras en las dos caras."""
        for a, b in zip(P[:-1], P[1:]):
            a, b = np.array(a, float), np.array(b, float)
            L = np.hypot(*(b - a))
            n = max(1, round(L / 6))
            t = cruz(b - a)
            w = np.array([-t[1], t[0]]) * grueso / 2
            Q = [a + (b - a) * i / n for i in range(n + 1)]
            Y = [float(self.y(np.array([p[0]]), np.array([p[1]]))[0]) for p in Q]
            for i in range(n):
                p, q, y, z = Q[i], Q[i + 1], Y[i], Y[i + 1]
                for s in (1, -1):
                    u0, u1 = i * L / n / m, (i + 1) * L / n / m
                    if s == -1:          # por la otra cara se lee al reves
                        u0, u1 = np.ceil(L / m) - u0, np.ceil(L / m) - u1
                    A, B = p + s * w, q + s * w
                    self.cuadro([[A[0], y + alto, A[1]], [B[0], z + alto, B[1]], [B[0], z - .3, B[1]], [A[0], y - .3, A[1]]],
                                [[u0, k / 8 + .0015], [u1, k / 8 + .0015], [u1, (k + 1) / 8 - .0015], [u0, (k + 1) / 8 - .0015]], [s * w[0], 0, s * w[1]], capa)
                self.liso([[(p + w)[0], y + alto, (p + w)[1]], [(q + w)[0], z + alto, (q + w)[1]], [(q - w)[0], z + alto, (q - w)[1]], [(p - w)[0], y + alto, (p - w)[1]]], [0, 1, 0], tapa)
                self.choque.append((p, q, min(y, z) - .3, max(y, z) + max(alto, 1.2)))
            for p, y, s in ((a, Y[0], -1), (b, Y[-1], 1)):
                self.pano(p + w, p - w, y - .3, y + alto, s * t, 'negro' if capa == 'u_motel' else tapa)

    def techo_teja(self, g, y, alto=1.6, alero=.5):
        """Cubierta a cuatro aguas sobre el rectangulo que encierra la planta. En L o con patio no cabe: queda la placa."""
        if g.area < .72 * g.minimum_rotated_rectangle.area:
            return
        q = np.array(g.minimum_rotated_rectangle.exterior.coords)[:4]
        a, b, c, d = q
        if np.hypot(*(b - a)) < np.hypot(*(c - b)):
            a, b, c, d = b, c, d, a
        self.aguas((a + d) / 2, (b + c) / 2, np.hypot(*(d - a)), y, alto, alero)


# --- Costado oriental, de sur a norte ------------------------------------------
TI, LO, SA, CA, PI, MU = 'u_tiendas', 's_locales', 'u_salones', 'u_casonas', 'u_piel', 'u_murales'
ROJO, NAR = 'lad_rojo', 'lad_naranja'


def oriente1(o):
    """De la calle 116 a la 122: consultorios, comercio y concesionarios."""
    f = o.lote(4, 17.5, 'u_medicis', 11., base=3.8, tira=(CA, 4, 12.), mat=ROJO, piso=3.3)
    f.cuerpo(0, 1, 3.7, 4., .35, 'canela')
    f.cuerpo(0, 1, 13.9, 14.2, .25, 'canela')
    f.aviso(.5, min(12., f.L * .8), 12.6, 13.7, 'medicis', .1)

    f = o.lote(7, 7., 'u_negro', base=3.2, tira=(TI, 0, 12.), mat='beige', borde=.6, colorborde='carbon')
    f.cuerpo(0, 1, 2.9, 3.9, .25, 'rojo_vivo')
    f.aviso(.5, 4., 2.95, 3.85, 'oxxo', .3)
    for s in (.2, .5, .8):       # marcos turquesa del segundo piso
        f.cuerpo(s - .09, s + .09, 4.4, 6.3, .12, 'turquesa')
        f.tira(s - .075, s + .075, 4.55, 6.15, LO, 7, 10., sale=.16)

    f = o.lote(8, 23., 'u_franjas', 12., base=4.4, piso=3.5, tira=(TI, 0, 12.), mat='s_lad_canela', lado='u_franjas')
    f.cuerpo(.715, .85, 0, 25.4, .5, 'canela')
    f.aviso(.782, 2.6, 19.6, 23.2, 'mlogo', .56)
    f.pano(.03, .15, 4.6, 22.6, 'negro', .1)
    for y in np.arange(5.2, 22.4, .7):
        f.pano(.032, .148, y, y + .16, 'gris_osc', .14)
    f.cuerpo(0, 1, 3.4, 4.5, .3, 'gris_osc')
    for s, w, n, c in ((.10, 4., 'vitalea', 'verde'), (.33, 5., 'miniso', 'rojo_vivo'), (.55, 5.4, 'ducati', 'rojo_vivo'), (.92, 4.6, 'motos', 'rojo_vivo')):
        f.aviso(s, w, 3.45, 4.45, n, .36)
    f.tira(.46, .71, .0, 3.4, TI, 1, 12., sale=.07)
    f.tira(.86, .995, .0, 3.4, TI, 1, 12., sale=.07)
    f.pano(.86, .995, 4.6, 8.0, 'rojo_vivo', .06)

    f = o.lote(9, 22., None, base=3.6, tira=(TI, 7, 12.), mat='gris', piso=3.1, colorborde='gris')
    f.cuerpo(.30, .72, 3.6, 22., .3, 'gris_claro', capa='u_aqua', ancho=12., piso=3.1)
    for h in np.arange(6.7, 22, 3.1):
        f.pano(0, 1, h, h + .06, 'gris_osc', .02)
    f = o.lote(10, 12.5, 's_usaquen', 14., base=3.6, tira=(LO, 7, 12.), mat='hueso', piso=3.)
    f.cuerpo(0, 1, 2.9, 3.8, .3, 'negro')
    f.aviso(.5, 5., 2.95, 3.75, 'philippe', .35)
    f.balcones([(.05, .52)], 6.6, 3., 2, .5, 'concreto', .8)

    # McDonald's: caja de ladrillo, totem rojo y caja de listones oscuros
    f = o.lote(14, 4.6, None, base=3.2, tira=(LO, 4, 16.), mat=(PI, 1, 12.), borde=.5, colorborde='carbon', cuarto=False)
    f.cuerpo(0, .36, 0, 4.8, .5, 'ladrillo')
    f.tira(.06, .30, .7, 3.2, LO, 4, 14., sale=.55)
    f.cuerpo(.385, .455, 0, 8.4, 1.1, 'rojo_vivo')
    f.aviso(.42, 1.7, 6.2, 8.1, 'mcd', 1.15)
    f.aviso(.18, 2.2, 3.35, 4.7, 'mcd', .56)
    f.cuerpo(.48, 1, 2.9, 4.8, .5, 'carbon', capa=PI, k=1)
    f.cuerpo(.5, .98, 0, .75, 1.6, 'verde_osc')

    f = o.lote(18, 20., 'u_sabana', 14., base=4., piso=3.2, tira=(LO, 7, 12.), lado='u_ventanas', mat=ROJO, alto={0: 7., 3: 7., 4: 4.}, techo='cubierta')
    f = o.cara((1, 2))
    f.cuerpo(0, .05, 4., 20.8, .4, ROJO)
    f.cuerpo(.95, 1, 4., 20.8, .4, ROJO)
    f.cuerpo(0, 1, 3.3, 4.2, .5, 'negro')
    for s in np.linspace(.02, .98, 8):
        f.cuerpo(s - .008, s + .008, 0, 3.4, .5, 'negro')
    f.balcones([(.06, .94)], 7.2, 3.2, 4, .8, 'negro', .95, losa='concreto_osc')
    f.cuerpo(0, 1, 18.6, 21., .3, ROJO)
    f.aviso(.5, 13., 19.2, 20.4, 'sabana', .34)
    f.cuerpo(0, 1, 4.2, 5.8, .3, ROJO)
    f = o.cara(0)
    f.pano(0, 1, 3.6, 7.4, 'negro', .05)
    f.aviso(.3, 4.5, 3.7, 4.6, 'drogueria', .12)
    f.aviso(.72, 4.5, 3.7, 4.6, 'opticas', .12)

    f = o.lote(20, 6.8, None, base=3.2, tira=(LO, 7, 12.), mat='gris_osc', borde=.7, colorborde='gris_osc', alto={0: 6.8})
    f.cuerpo(0, .1, 0, 7.5, .5, 'gris_osc')
    f.cuerpo(.9, 1, 0, 7.5, .5, 'gris_osc')
    f.pano(.16, .84, 4.5, 6.9, 'vidrio_azul', .1)
    f.pano(.18, .48, 4.7, 6.7, 'blanco_sucio', .13)
    f.aviso(.5, min(8., f.L * .7), 3.4, 4.3, 'aural', .12)
    p, t = np.array(D['lotes']['20']['pol'][0][0]).mean(0), o.hacia
    c = f.p(1.15 if f.t[1] < 0 else -.15, .2)
    o.totem(c, f.n, 5.6, 3.5, 4.5, 'parqueadero', .3, 'amarillo')
    f = o.lote(21, 8., None, base=5., tira=(SA, 0, 12., 2), mat='negro', borde=.6, colorborde='negro', minimo=8.)
    f = o.cara()
    f.cuerpo(0, 1, 5., 8.4, .3, 'negro')
    f.aviso(.25, 3.6, 5.8, 6.9, 'ktm', .36)
    f.cuerpo(.45, .95, 5.5, 7.8, .4, 'blanco')
    f.aviso(.7, 4., 6., 7.2, 'motos', .45)


def oriente2(o):
    """De la calle 122 a la 125: comidas, ferreterias, Paseo Real y las torres de la loma."""
    f = o.lote(23, 11., None, base=3.9, tira=(LO, 4, 16.), mat='blanco_sucio', borde=.6, colorborde='blanco_sucio', minimo=11.)
    f.cuerpo(0, 1, 3.5, 5.1, .4, 'madera', capa=PI, k=5)
    f.cuerpo(0, 1, 5.1, 5.4, .45, 'rojo')
    f.aviso(.12, 3.6, 3.75, 4.85, 'dominos', .46)
    f.aviso(.41, 1.7, 3.5, 5.2, 'burgerking', .5)
    f.aviso(.70, 7., 3.7, 4.9, 'bktexto', .47)
    for h in (6.6, 8.2, 9.8):
        f.pano(0, 1, h, h + .05, 'gris', .03)
    for s in (.30, .52, .74):
        f.cuerpo(s - .06, s + .06, 6.2, 9., .1, 'gris')
        f.tira(s - .05, s + .05, 6.35, 8.85, LO, 7, 8., sale=.14)
    f = o.lote(24, 5.5, None, base=2.9, tira=(TI, 2, 12.), mat='blanco_sucio', borde=.3, colorborde='concreto', alto={0: 4.4})
    for s0, s1, k, n, c in ((0, .34, 2, 'myd', 'blanco'), (.35, .67, 7, 'polleria', 'rojo_vivo'), (.68, 1, 0, 'cafeteria', 'turquesa')):
        f.tira(s0, s1, 0, 2.9, CA if k == 7 else TI, k, 12., sale=.08)
        f.cuerpo(s0, s1, 2.8, 4., .35, c)
        f.pano(s0, s1, 4., 5.6, c if c != 'turquesa' else 'terracota', .06)
        f.aviso((s0 + s1) / 2, (s1 - s0) * f.L * .92, 2.9, 3.9, n, .4)
    f.toldo(.36, .66, 2.9, 1.5, 'rojo_vivo')
    for k in o.cuerpos:
        o.techo_teja(o.cuerpos[k], o.ys + (4.4 if k == 0 else 5.5), 1.2, .3)
    for i, h, k, c, L in ((25, 6.4, 3, ROJO, (('carnes', .5, 6.6),)), (26, 6.2, 2, ROJO, (('ferreteria', .4, 5.), ('pavco', .85, 1.6)))):
        f = o.lote(i, h, 'u_ventanas', 9., base=2.9, tira=(TI, k, 12.), mat=c, borde=.5, colorborde='ladrillo')
        for n, s, w in L:
            f.aviso(s, min(w, f.L * .9), 2.95, 3.75, n, .1, canto=.2)
    # esquina amarilla de la ferreteria, con pilastras de ladrillo
    for i in (28, 27):
        f = o.lote(i, 4.6, None, base=3., tira=(TI, 2, 12.) if i == 27 else None, mat='casa_amarilla', borde=.5, colorborde='casa_amarilla', techo='cubierta_osc')
        for F in ([f] if i == 27 else [f, o.cara(az=0)]):
            m = max(2, round(F.L / 5))
            for k in range(m + 1):
                s = np.clip(k / m, .35 / F.L, 1 - .35 / F.L)
                F.cuerpo(s - .3 / F.L, s + .3 / F.L, 0, 5., .2, ROJO)
                if i == 28 and F is not f and k < m:       # puestos de la calle lateral
                    F.tira(s + .5 / F.L, s + (F.L / m - .5) / F.L, 0, 2.9, TI, 5 if k % 3 == 1 else 2, 12., sale=.07)
                    if k % 2:
                        F.toldo(s + .5 / F.L, s + (F.L / m - .5) / F.L, 3., 1.3, 'rojo_vivo', .5)
            if F is f:
                F.cuerpo(0, 1, 3.6, 4.9, .3, 'blanco_sucio')
                F.aviso(.5, min(11., F.L * .7), 3.7, 4.8, 'consorcio', .34)
    f.aviso(.09, 2.6, 3.7, 4.8, 'pintuco', .36)
    for s in (.27, .5):
        f.pano(s, s + .12, 0, 3.4, 'casa_amarilla', .08)

    # Paseo Real: ladrillo cafe de dos pisos con ventana corrida y toldos verdes
    f = o.lote(32, 9., 'u_cinta', 14., base=4.2, tira=(LO, 0, 16.), mat='s_lad_naranja', alto={0: 9., 1: 9., 4: 9., 5: 5.4, 6: 4.}, piso=4.)
    for F, w in ((f, 1.), (o.cara(orden=1), 1.), (o.cara(az=0), 1.)):
        F.cuerpo(0, 1, 4., 4.7, .3, 'ladrillo_osc')
        m = max(1, round(F.L / 7))
        for k in range(m):
            F.toldo((k + .12) / m, (k + .88) / m, 3.7, 1.2, 'verde_osc', .6)
    f.aviso(.3, 8., 7.3, 8.6, 'paseoreal', .12)
    f.aviso(.72, 7., 7.2, 8.7, 'carulla', .12, canto=.25)
    f = o.lote(33, 36., 'u_cinta', 13., lado='u_ventanas', base=4., mat='s_lad_naranja', tira=(LO, 4, 16.))
    f.balcones([(.02, .16), (.84, .98)], 7.2, 2.95, 10, 1.1, 'ladrillo')
    o.lote(34, 14., 'u_balcon', 12., lado='u_ventanas', base=2.9, mat='s_lad_naranja', piso=2.9)

    f = o.lote(36, 45., 'u_balcon', 13., lado='u_ventanas', base=4., mat='s_lad_naranja', tira=(LO, 7, 12.), solo=(3,))
    f.cuerpo(.46, .54, 0, 46.5, .35, 'blanco_sucio')
    f.balcones([(.06, .24), (.76, .94)], 7., 2.93, 13, 1.2, 'hueso')
    for k in (0, 1):
        f = o.lote(37, 48., 'u_cinta', 13., lado='u_ventanas', base=4., mat='s_lad_naranja', tira=(LO, 4, 16.), solo=(k,), cuarto=False)
        for F in (f, o.cara(az=0), o.cara(az=180)):
            for s in np.linspace(.04, .96, max(3, round(F.L / 4.5))):
                F.cuerpo(s - .22 / F.L, s + .22 / F.L, 0, 50.6, .55, 'concreto', atras=.3)
        o.caja(o.todo.buffer(-4), o.ys + 48, o.ys + 52, 'ladrillo', 'cubierta')
    f = o.lote(38, 36., 'u_cinta', 13., lado='u_ventanas', base=4., mat='s_lad_naranja', tira=(LO, 4, 16.), sin=(0, 2))
    f = o.cara(1)
    c, r = f.p(.5, -1.6), 4.6          # balcones curvos del centro
    for k in range(11):
        t = np.linspace(-np.pi / 2, np.pi / 2, 9)
        g = Polygon([c + f.t * r * np.sin(a) + f.n * r * np.cos(a) for a in t])
        o.caja(g, f.y + 6.8 + k * 2.9, f.y + 7.95 + k * 2.9, 'beige', 'beige', True)
    f = o.lote(38, 5., None, base=3.4, tira=(LO, 4, 16.), mat='beige', borde=.5, colorborde='beige', solo=(0, 2), minimo=4.)
    f.cuerpo(.2, .8, 3.1, 3.5, 2.4, 'negro')
    f = o.lote(39, 38., 'u_balcon', 13., lado='u_lad_beige', base=4., mat='s_lad_naranja', tira=(LO, 7, 12.))
    for k in (0, 1, 2):
        F = o.cara(k)
        F.balcones([(.03, .30), (.70, .97)], 6.8, 2.83, 11, 1.2, 'hueso' if k != 1 else 'ladrillo')


def oriente3(o):
    """De la calle 127 a la 134: la casona, el Centro Empresarial 128 y los conjuntos de ladrillo."""
    f = o.lote(40, 48., 'u_aqua', 12., base=5., mat='blanco', tira=(SA, 4, 12., 2), sin=(0, 3, 4), alto={5: 7.}, piso=3.6, borde=1.2, colorborde='blanco')
    F = o.cara(1)
    F.cuerpo(0, .035, 0, 50., .7, 'blanco')
    F.cuerpo(.965, 1, 0, 50., .7, 'blanco')
    F.cuerpo(0, 1, 47., 50., .7, 'blanco')
    F.cuerpo(0, 1, 4.6, 5.4, .7, 'blanco')
    F.aviso(.85, 5.6, 42.8, 46.6, 'c128', .74)
    F.aviso(.5, 4.5, 5.8, 8.8, 'c128', .74)
    f = o.lote(40, 7., None, base=0, mat='blanco', solo=(0, 3, 4), borde=0, alto={0: 7., 3: 6.2, 4: 3.6})
    f = o.cara(0)
    for F in (f, o.cara(0, orden=1), o.cara(0, az=0), o.cara(0, az=180)):
        for y in (.5, 3.9):
            F.tira(.03, .97, y, y + 2.7, CA, 0, 12., sale=.05)
        F.cuerpo(0, 1, 3.35, 3.6, .15, 'piedra')
    f.cuerpo(.36, .64, 0, 7.4, .6, 'piedra_vieja')
    for h in (0, 1.85, 3.7, 5.55):
        f.tira(.36, .64, h, h + 1.85, MU, 7, 12., sale=.63)
    for s in (.42, .5, .58):
        f.pano(s - .026, s + .026, 4.2, 6.1, 'hueso', .66)
        f.pano(s - .02, s + .02, 4.3, 6., 'vidrio_osc', .69)
    f.pano(.45, .55, 0, 3., 'sombra', .66)
    A, B, C, z = f.p(.355, .7), f.p(.645, .7), f.p(.5, .7), f.y
    o.liso([[A[0], z + 7.4, A[1]], [B[0], z + 7.4, B[1]], [C[0], z + 9.6, C[1]], [C[0], z + 9.6, C[1]]], [f.n[0], 0, f.n[1]], 'piedra_vieja')
    o.techo_teja(o.cuerpos[0], o.ys + 7., 2.8, .7)
    o.techo_teja(o.cuerpos[3], o.ys + 6.2, 1.8, .5)
    f = o.lote(41, 36., 'u_balcon', 12., lado='u_cinta', base=4., mat='s_lad_naranja', tira=(LO, 7, 12.), alto={1: 4., 3: 4.})
    for k in (0, 2):
        F = o.cara(k)
        F.balcones([(.04, .30), (.70, .96)], 6.9, 2.9, 10, 1.2, 'hueso')
        F.cuerpo(.48, .52, 4., 37.4, .4, 'hueso')
    f = o.lote(42, 4.2, None, base=0, mat=(CA, 2, 12.), borde=0, alto={3: 6.})
    for k in o.cuerpos:
        o.techo_teja(o.cuerpos[k], o.ys + (6. if k == 3 else 4.2), 1.8, .5)
    for i in (43, 44):
        f = o.lote(i, 30., 'u_altas', 12., base=4., mat='s_lad_naranja', tira=(CA, 4, 12.), piso=3.1)
        for F in (f, o.cara(az=0), o.cara(az=180)):
            F.cuerpo(0, 1, 26.3, 26.7, .45, 'canela')
            F.tira(.02, .98, 26.8, 29.8, CA, 4, 14., sale=.05)
            F.cuerpo(-.01, 1.01, 30., 30.9, .7, 'canela')
            F.cuerpo(0, 1, 3.9, 4.3, .3, 'canela')
        f.balcones([(.40, .60)], 7.2, 3.1, 6, .9, 'canela')
    f = o.lote(45, 31., 'u_blanco', 12., lado='u_blanco', base=3.8, mat='blanco', tira=(LO, 7, 12.), colorborde='blanco', alto={0: 31., 1: 31.})
    f.balcones([(0, 1.)], 6.7, 2.72, 9, .5, 'blanco')
    f.balcones([(-.04, .14), (.86, 1.04)], 6.7, 2.72, 9, 1.5, 'blanco_sucio')
    f = o.lote(47, 35., 'u_balcon', 12., lado='u_ventanas', base=4., mat='s_lad_naranja', tira=(LO, 7, 12.))
    o.lote(49, 9., 'u_lad_claro', 12., base=3., mat='s_lad_naranja', techo='blanca_teja', alto={0: 4.5, 1: 4.5}, cuarto=False)
    o.lote(50, 22., 'u_lad_claro', 12., base=3.4, mat='s_lad_canela', piso=3.)
    for k in o.cuerpos:
        F = o.cara(k)
        F.balcones([(.05, .24), (.76, .95)], 6.2, 3.1, 5, 1.2, 'hueso')
        c = F.p(0 if k % 2 else 1, -.6)      # torres redondas de vidrio en las esquinas
        t = np.arange(12) * np.pi / 6
        g = Polygon(np.c_[c[0] + 2.3 * np.cos(t), c[1] + 2.3 * np.sin(t)])
        for a, b, n, L, _ in o.lados(g):
            o.pisos(a, b, F.y, F.y + 23.4, n, 'u_verde', 12., 3.1, entero=False)
        o.tapa(g, F.y + 23.4, 'cubierta')
    o.lote(51, 19., 'u_beige', 12., base=3.4, mat='beige')
    f = o.lote(52, 3.6, None, base=0, mat='s_lad_naranja', borde=0)
    o.aguas(f.p(.05, -f.L * 0 - 3.4), f.p(.95, -3.4), 7., o.ys + 3.6, 2., .8, 'teja')
    o.lote(53, 20., 'u_beige', 12., base=3.4, mat='beige')
    for k in o.cuerpos:
        for q in (0, 1):
            o.cara(k, orden=q).balcones([(.04, .28), (.40, .60), (.72, .96)], 6.3, 2.77, 5, 1.2, 'hueso')
    f = o.lote(54, 25., 'u_lad_beige', 12., lado='u_ventanas', base=.4, mat='s_lad_naranja', piso=2.9)
    m = max(1, round(f.L / 22))
    for k in range(m):         # frontones, y balcones en el extremo
        A, B, C, z = f.p((k + .3) / m, .04), f.p((k + .7) / m, .04), f.p((k + .5) / m, .04), f.y + 25.8
        A2, B2, C2 = (v - f.n * 5. for v in (A, B, C))
        for a, b, c, q in ((A, B, C, 1), (A2, B2, C2, -1)):
            o.liso([[a[0], z, a[1]], [b[0], z, b[1]], [c[0], z + 3., c[1]], [c[0], z + 3., c[1]]], [q * f.n[0], 0, q * f.n[1]], 'ladrillo')
        for a, a2, q in ((A, A2, -1), (B, B2, 1)):
            o.liso([[a[0], z, a[1]], [C[0], z + 3., C[1]], [C2[0], z + 3., C2[1]], [a2[0], z, a2[1]]], [q * f.t[0], 1.2, q * f.t[1]], 'terracota')
        f.balcones([((k + .78) / m, (k + .94) / m)], 3.6, 2.9, 7, .8, 'concreto', .9)
    a, b = f.p(-.02, 4.8), f.p(1.02, 4.8)       # 2 m libres hasta la calzada
    o.tapia([a, f.p(.25, 6.2), f.p(.5, 6.7), f.p(.75, 6.2), b], 1.6, PI, 7, 12., .3, 'gris')
    f = o.lote(55, 28., 'u_cinta', 12., lado='u_ventanas', base=3.6, mat='s_lad_naranja', piso=2.9)
    for k in o.cuerpos:
        for F in (o.cara(k), o.cara(k, az=0)):
            for s in np.linspace(.05, .95, max(3, round(F.L / 5))):
                F.cuerpo(s - .2 / F.L, s + .2 / F.L, 0, 29.6, .5, 'concreto', atras=.2)


# --- Costado occidental, de sur a norte ----------------------------------------
def occidente1(o):
    """De la calle 116 a la 123."""
    f = o.lote(59, 60., 'u_gris', 12., lado='u_gris', base=5., mat='carbon', piso=3.45, tira=(SA, 4, 12., 2), borde=1.4, colorborde='blanco')
    F = o.cara(az=0)
    for a, b, n, L, _ in o.lados(o.todo):         # el frente curvo del norte, de fajas blancas
        if cerca_de(rumbo(n), 0, 62) and L > 1:
            o.pisos(a, b, o.ys + 5., o.ys + 58., n, 'u_blanco', 12., 3.45, sale=.12)
            o.pano(a, b, o.ys + 57.6, o.ys + 61.4, n, 'blanco', .16)
    F.aviso(.5, 13., 58.1, 60.9, 'cusezar', .5)
    f.balcones([(.05, .30), (.70, .95)], 8.4, 3.45, 14, 1.1, 'gris_osc')
    f.aviso(.5, 11., 58., 60.6, 'cusezar', .14)
    o.lote(60, 21., 'u_cinta', 12., base=4., mat='s_lad_naranja', piso=3.3, alto={1: 4., 3: 4.})
    F = o.cara(2)
    F.cuerpo(0, 1, 20.2, 21.6, .6, 'concreto')
    F.cuerpo(.76, .97, 4., 20.2, .4, 'concreto', capa='u_aqua', piso=3.3)
    F.cuerpo(.97, 1., 0, 20.4, .6, 'concreto')
    o.lote(61, 27., 'u_ventanas', 12., base=3.6, mat='s_lad_naranja', alto={2: 4.2})
    f = o.cara(2)
    f.cuerpo(0, 1, 3.4, 4.4, .4, 'hueso')
    # lote demolido: plazoleta con materas y un muro pintado
    g = o.lote_vacio(71)
    q = Frente(o, g, np.array([-1., 0.]) if g.centroid.x > 0 else np.array([-.9, -.3]))
    o.tapia([q.p(0, -9.), q.p(1, -9.)], 3., MU, 4, 12., .25)
    for s in (.15, .5, .85):
        c = q.p(s, -1.)
        z = float(o.y(c[:1], c[1:])[0])
        b = Polygon([c + q.t * i * 1.6 + q.n * j * .7 for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1))])
        o.caja(b, z - .3, z + .55, 'concreto', 'grama')
        o.caja(b.buffer(-.18), z + .5, z + 1.1, 'verde_osc', 'grama')

    f = o.lote(81, 8., None, base=3.6, tira=(LO, 4, 16.), mat='blanco', borde=.3, colorborde='amarillo', alto={2: 8.})
    f.cuerpo(0, 1, 3.4, 4.3, .5, 'rojo_vivo')
    f.cuerpo(0, .05, 0, 3.4, .5, 'rojo_vivo')
    f.aviso(.5, 1.8, 2.9, 4.7, 'd1', .6, canto=.7)
    for s0, s1 in ((.06, .15), (.17, .44), (.56, .80), (.82, .99)):       # vidrio esmerilado
        f.pano(s0, s1, .15, 3.3, 'blanco_sucio' if s0 < .1 else 'vidrio_claro', .06)
    f.tira(0, 1, 4.3, 7., LO, 7, 12., sale=.06)
    f.pano(0, .14, 4.3, 7., 'caoba', .1)
    f.cuerpo(0, 1, 7., 8., .7, 'amarillo')
    f.aviso(.5, 8., 7.05, 7.95, 'sopas', .74)
    f.balcones([(0, 1)], 8.1, 3., 1, .7, 'vidrio_claro', .7, losa='amarillo')
    for k in range(10):          # cubierta plegada
        s0, s1 = .2 + k * .06, .26 + k * .06
        f.cuerpo(s0, s1 - .008, 8.4 + k % 2 * .2, 10.6 + k % 2 * .3, .3 - k % 2 * .5, 'gris_osc', capa=PI, k=1, ancho=8., atras=3.)
    f = o.lote(82, 7., None, base=3., tira=(TI, 3, 12.), mat='blanco_sucio', borde=.4, colorborde='concreto', alto={0: 6.6})
    f = o.cara(1)
    f.tira(.1, .9, 0, 2.8, TI, 7, 9., sale=.08)
    f.aviso(.5, min(4.4, f.L * .8), 3.3, 4.2, 'palmera', .1)
    f.tira(.15, .85, 4.6, 6., LO, 7, 10., sale=.08)
    f = o.cara(0)
    for s0, s1, k, n, c, m in ((0, .42, 2, 'carniceria', 'rojo', 'carbon'), (.43, 1, 6, 'rebaja', 'amarillo', 'gris_claro')):
        f.pano(s0, s1, 3., 7.2, m, .04)
        f.tira(s0, s1, 0, 3., TI, k, 12., sale=.07)
        f.cuerpo(s0, s1, 3., 4.1, .3, c)
        f.aviso((s0 + s1) / 2, (s1 - s0) * f.L * .93, 3.05, 4.05, n, .35)
        f.tira(s0 + .05, s1 - .05, 4.9, 6.4, LO, 7, 10., sale=.07)
    f.toldo(0, .42, 3., 1.4, 'rojo', .6)
    f = o.lote(83, 8., None, base=5.6, tira=(SA, 4, 12., 2), mat='gris_claro', borde=0, alto={0: 6.8, 1: 5.})
    f.cuerpo(0, 1, 5.5, 5.9, .4, 'verde')
    f.cuerpo(.12, .15, 0, 7.8, .4, 'verde')
    f.cuerpo(0, 1, 5.9, 8., .3, 'gris')
    f.aviso(.55, 5., 6.3, 7.5, 'cruzverde', .35)
    f.aviso(.92, 1.2, 6.3, 7.5, 'palmita', .36)
    A, B, C, E, z = f.p(-.03, .9), f.p(1.03, .9), f.p(1.03, -11.), f.p(-.03, -11.), f.y
    Q = [[A[0], z + 8.5, A[1]], [B[0], z + 8.5, B[1]], [C[0], z + 6.9, C[1]], [E[0], z + 6.9, E[1]]]      # techo inclinado
    o.liso(Q, [0, 1, 0], 'blanca_teja')
    o.liso([[a, b - .2, c] for a, b, c in Q], [0, -1, 0], 'gris')
    o.pano(A, B, z + 8.3, z + 8.5, f.n, 'gris_osc')
    for P_, W, m in ((A, E, -f.t), (B, C, f.t)):
        for q in (1, -1):
            o.liso([[P_[0], z + 6.7, P_[1]], [P_[0], z + 8.5, P_[1]], [W[0], z + 6.9, W[1]], [W[0], z + 6.7, W[1]]], [q * m[0], 0, q * m[1]], 'gris')
    o.lote(85, 15., 'u_lad_beige', 12., lado='u_ventanas', base=3.2, mat='s_lad_naranja')
    f = o.lote(88, 8., 'u_negro', 12., base=3.4, tira=(TI, 2, 12.), mat='carbon', borde=.4, colorborde='negro', alto={0: 7., 1: 8., 2: 8., 3: 4.})
    f.cuerpo(0, 1, 3.3, 3.6, .35, 'negro')
    f.aviso(.5, min(6., f.L * .6), 3.7, 4.8, 'copia', .3, canto=.35)
    f.cuerpo(0, .04, 0, 8.4, .4, 'negro')
    f.cuerpo(.96, 1, 0, 8.4, .4, 'negro')
    f = o.lote(89, 8.5, None, base=6., tira=(SA, 0, 12., 2), mat='gris_claro', borde=.6, colorborde='gris_claro', alto={0: 8.5, 1: 5.})
    f.cuerpo(0, 1, 6., 8.8, .6, 'gris_claro')
    f.aviso(.30, 7.6, 6.5, 8.2, 'honda', .66)
    f.cuerpo(0, .03, 0, 6., .6, 'gris_claro')
    f.cuerpo(.97, 1, 0, 6., .6, 'gris_claro')
    f.cuerpo(.74, .97, 0, 6., .5, 'madera', capa=PI, k=5, filas=1)
    f.aviso(.855, 3.6, 4.6, 5.5, 'servicio', .58)
    f = o.lote(90, 6., 's_usaquen', 14., base=3., tira=(TI, 3, 12.), mat='gris', borde=.3)
    f = o.lote(91, 8., None, base=3.4, tira=(TI, 6, 12.), mat='bermellon', borde=.5, colorborde='bermellon', minimo=5.)
    f.aviso(.5, min(8., f.L * .85), 6.4, 7.9, 'cebapets', .08)
    for s, c, m in ((.2, 'turquesa', 'negro'), (.5, 'mango', 'hueso'), (.8, 'turquesa', 'gris')):
        f.pano(s - .11, s + .11, 3.9, 6.1, c, .08)
        f.pano(s - .05, s + .05, 3.9, 5.4, m, .1)
    for s in (0, .33, .64, .95):
        f.cuerpo(s, s + .05, 0, 3.5, .15, 'bermellon')
    f = o.lote(92, 21., 'u_lad_crema', 12., base=3.8, tira=(TI, 0, 12.), mat=ROJO, piso=3.4, alto={1: 4.4, 3: 4.4})
    f = o.cara(2)
    f.cuerpo(0, 1, 3.7, 4.2, .4, ROJO)
    f.cuerpo(-.005, 1.005, 20.6, 21.8, .35, ROJO)
    for s in (.33, .66):
        f.cuerpo(s - .012, s + .012, 4.2, 20.6, .1, 'gris')
    f.balcones([(.93, 1.03)], 7.6, 3.44, 4, .9, 'vidrio_claro', 1., losa='hueso')
    f.aviso(.16, 4., 3.0, 3.8, 'opticas', .3)


def occidente2(o):
    """De la calle 124 a la 128."""
    f = o.lote(97, 23., None, lado='u_medicis', base=4.2, mat=(PI, 6, 12.), piso=3.1, borde=.8, colorborde='coral', atras='u_ventanas')
    f.pano(.44, .56, 4.2, 23., 'sombra', .06)
    f.pisos(.46, .54, 4.4, 22.8, 'u_negro', 12., 3.1, .1)
    F = o.cara(az=0)
    c = F.p(1 if (F.p(1) - F.p(0)) @ f.n > 0 else 0, -2.6) - F.t * (2.6 if (F.p(1) - F.p(0)) @ f.n > 0 else -2.6)
    t = np.arange(16) * np.pi / 8
    g = Polygon(np.c_[c[0] + 3.4 * np.cos(t), c[1] + 3.4 * np.sin(t)])
    for a, b, n, L, _ in o.lados(g):
        o.pano(a, b, o.ys - .6, o.ys + 4.2, n, 'negro')
        o.pisos(a, b, o.ys + 4.2, o.ys + 22.4, n, 'u_espejo', 12., 3.1, entero=False)
    o.tapa(g, o.ys + 22.4, 'cubierta')
    F.cuerpo(0, 1, 3.6, 4.5, .4, 'negro')
    f = o.lote(98, 7., None, base=3.3, tira=(TI, 0, 12.), mat='blanco', borde=.5, colorborde='blanco', minimo=7.)
    f.aviso(.5, min(6., f.L * .9), 4., 5.4, 'chicago', .1, canto=.25)
    f = o.lote(99, 5., None, base=3., tira=(TI, 6, 12.), mat='blanco_sucio', borde=0, minimo=4.6)
    f.cuerpo(0, 1, 3., 4.2, .3, 'azul')
    f.aviso(.5, min(6., f.L * .85), 3.1, 4.1, 'rebaja', .35)
    o.techo_teja(o.todo, o.ys + 5., 1.6, .4)
    f = o.lote(100, 19., 'u_negro', 12., base=3.8, tira=(LO, 7, 12.), mat='negro', piso=3.3, colorborde='negro', alto={1: 15.6, 2: 15.6})
    f.pisos(.08, .92, 4.2, 15.2, 'u_espejo', 12., 3.3, .08)
    f.aviso(.5, min(7., f.L * .7), 14.6, 15.9, 'jomedical', .16)
    f = o.cara(0)
    f.cuerpo(0, .06, 0, 19.8, .4, 'negro')
    f.cuerpo(.94, 1, 0, 19.8, .4, 'negro')
    f.cuerpo(0, 1, 19., 19.8, .4, 'negro')
    f = o.lote(101, 11., None, base=4.4, tira=(TI, 5, 12.), mat='beige', borde=.5, colorborde='beige', minimo=11.)
    f.pano(0, 1, 4.4, 11.2, 'beige', .05)
    f.tira(.08, .92, 6.4, 9.4, LO, 4, 16., sale=.08)
    f.pano(.3, .97, 4.3, 6.2, 'negro', .1)
    f.aviso(.63, min(8., f.L * .62), 4.7, 5.9, 'baterias', .14)
    f = o.cara(orden=1)
    f.tira(.08, .92, 6.4, 9.4, LO, 4, 16., sale=.08)
    # lotes demolidos: cerca de zinc rojo con grafitis y la retroexcavadora adentro
    g = union(o.lote_vacio(102))
    q = Frente(o, g, o.hacia)
    e = 7. / q.L
    o.tapia([q.p(0, .4), q.p(1 + e, .4)], 2.8, MU, 3, 12., .12, 'rojo')
    c = q.p(.6, -4.)
    z = float(o.y(c[:1], c[1:])[0])
    P = lambda u, v: c + q.t * u + q.n * v
    o.caja(Polygon([P(-1.6, -1.2), P(1.6, -1.2), P(1.6, 1.2), P(-1.6, 1.2)]), z - .1, z + .9, 'negro', 'negro')
    o.caja(Polygon([P(-1.5, -1.1), P(1.7, -1.1), P(1.7, 1.1), P(-1.5, 1.1)]), z + .9, z + 2.3, 'amarillo', 'amarillo', True)
    o.caja(Polygon([P(-1.4, -1.), P(0, -1.), P(0, .1), P(-1.4, .1)]), z + 2.3, z + 3.2, 'vidrio_osc', 'amarillo')
    for (u0, y0), (u1, y1) in (((-1.4, 1.6), (-3.6, 6.8)), ((-3.6, 6.8), (-6.4, 4.2))):
        for s in (1, -1):
            a, b = P(u0, .6 + .16 * s), P(u1, .6 + .16 * s)
            o.liso([[a[0], z + y0 + .5, a[1]], [b[0], z + y1 + .5, b[1]], [b[0], z + y1, b[1]], [a[0], z + y0, a[1]]], [s * q.n[0], 0, s * q.n[1]], 'amarillo')
    f = o.lote(104, 33., 'u_blanco', 12., lado='u_beige', base=3.6, mat='blanco', colorborde='blanco')
    f = o.lote(105, 8., None, base=3.4, tira=(TI, 0, 12.), mat='blanco_sucio', borde=.5, colorborde='blanco_sucio', alto={0: 8., 1: 8., 2: 8.})
    T = [(0, .17, TI, 4, 'salsas', 'rojo_vivo', 'beige'), (.17, .33, CA, 7, 'daquei', 'verde_osc', 'hueso'), (.33, .50, LO, 4, 'pollo', 'blanco', 'blanco'), (.50, .66, TI, 0, 'oxxo', 'rojo_vivo', 'beige'),
         (.66, .83, TI, 6, 'locatel', 'verde', 'blanco'), (.83, 1., TI, 4, 'laika', 'morado', 'morado')]
    if f.t[1] < 0:        # el turno es de sur a norte
        T = [(1 - b, 1 - a, *r) for a, b, *r in T]
    for s0, s1, c, k, n, fondo, arriba in T:
        w = (s1 - s0) * f.L
        f.pano(s0, s1, 3.4, 8.2, arriba, .05)
        f.tira(s0 + .004, s1 - .004, 0, 3.4, c, k, 12., sale=.06)
        f.cuerpo(s0, s1, 3.4, 4.6, .35, fondo)
        f.aviso((s0 + s1) / 2, min(w * .92, 6.4), 3.5, 4.5, n, .4)
        if arriba != 'morado':
            f.tira(s0 + .025, s1 - .025, 5.4, 7.2, LO, 7, 10., sale=.09)
        else:
            f.aviso((s0 + s1) / 2, w * .8, 5.4, 7.2, n, .1)
        f.cuerpo(s0, s0 + .006, 0, 8.4, .2, 'concreto')
    f = o.lote(108, 9., None, base=3.8, tira=(SA, 0, 12., 2), mat='beige', piso=3.6, borde=.5, colorborde='beige', alto={6: 9., 3: 11.6, 2: 11.6})
    f.cuerpo(0, 1, 4., 4.5, 1.1, 'gris_osc')
    f.cuerpo(0, 1, 4.5, 8.4, 1., 'beige')
    f.tira(.04, .60, 5.2, 7.6, LO, 7, 10., sale=1.05)
    f.tira(.64, .97, 4.9, 8., PI, 5, 12., sale=1.05)
    f.cuerpo(0, 1, 8.4, 8.8, 1.1, 'gris_osc')
    f.aviso(.32, min(4.6, f.L * .5), 5.9, 6.9, 'vanpan', 1.1)
    f.balcones([(.0, 1.)], 9.1, 3.6, 1, .9, 'vidrio_osc', .8, losa='gris_osc')
    f.reja(-.05, 1.05, 4.5, 1.6)
    # torre oscura escalonada de fajas verdes, detras
    o.lote(177, 42., 'u_verde', 12., lado='u_verde', base=4.4, mat='carbon', piso=3.1, tira=(LO, 7, 12.), colorborde='negro', atras='u_gris')
    f = o.cara()
    f = o.lote(109, 7., None, base=3.6, tira=(TI, 5, 12.), mat='blanco_sucio', borde=.5, colorborde='blanco_sucio', minimo=5.)
    f.cuerpo(0, 1, 6., 7.4, .4, 'azul')
    f.cuerpo(.7, 1, 6., 7.4, .44, 'rojo_vivo')
    f.aviso(.36, min(7., f.L * .66), 6.1, 7.3, 'acdelco', .46)
    for s in (.18, .5, .82):
        f.pano(s - .12, s + .12, 4., 5.8, 'azul_osc', .06)
        f.pano(s - .06, s + .04, 4.3, 5.4, 'rojo_vivo' if s > .6 else 'blanco', .08)
    f = o.lote(110, 6., 'u_medicis', 11., base=3.2, tira=(TI, 5, 12.), mat='s_lad_naranja', borde=0, alto={2: 4.2})
    g = Polygon([f.p(.02, -.5), f.p(.98, -.5), f.p(.98, 3.4), f.p(.02, 3.4)])
    o.losa(g, f.y + 3.9, f.y + 4.9, 'amarillo', 'blanco')
    f.aviso(.5, 6., 4., 4.8, 'energiteca', 3.46)
    for s in (.06, .94):
        o.cilindro(f.p(s, 3.), .18, f.y - .2, f.y + 3.9, 'blanco')
        o.choque.append((f.p(s, 3.) - f.t * .2, f.p(s, 3.) + f.t * .2, f.y - .3, f.y + 3.9))
    f = o.lote(111, 6., 'u_medicis', 11., base=3., tira=(TI, 4, 12.), mat='s_lad_naranja', borde=0)
    f.cuerpo(0, 1, 3., 3.9, .6, 'amarillo')
    for k in o.cuerpos:
        if o.cuerpos[k].area > 60:
            o.techo_teja(o.cuerpos[k], o.ys + 6., 1.6, .5)
    o.lote(112, 13., 'u_medicis', 12., base=3.2, mat=ROJO, alto={0: 6.4})
    o.lote(114, 22., 'u_blanco', 12., lado='u_beige', base=3.4, mat='blanco', colorborde='blanco')
    # lotes demolidos: tela verde de obra
    g = union(o.lote_vacio(115), o.lote_vacio(116))
    q = Frente(o, g.convex_hull, o.hacia)
    o.tapia([q.p(0, .3), q.p(1, .3)], 2.6, PI, 4, 12., .1, 'verde')
    c = q.p(.45, -6)
    z = float(o.y(c[:1], c[1:])[0])
    for i in range(5):        # tubos arrumados
        a = c + q.n * (i % 3 * .7) + q.n * (.35 if i > 2 else 0)
        r = Polygon([a - q.t * 3 - q.n * .3, a + q.t * 3 - q.n * .3, a + q.t * 3 + q.n * .3, a - q.t * 3 + q.n * .3])
        o.caja(r, z - .1 + (.6 if i > 2 else 0), z + .55 + (.6 if i > 2 else 0), 'concreto', 'concreto')
    o.lote(119, 36., 'u_beige', 12., lado='u_beige', base=3.8, mat='beige', colorborde='beige')
    for k in (0, 1, 3):
        F = o.cara(k)
        F.balcones([(.05, .32), (.68, .95)], 6.7, 2.93, 10 if k in (0, 3) else 5, 1.2, 'beige')


def occidente3(o):
    """De la calle 128 a la 134."""
    # Bogota Regency: cilindro de vidrio partido en dos conchas
    f = o.lote(120, 7., 'u_blanco', 12., base=3.4, tira=(LO, 4, 16.), mat='blanco', sin=(2,), alto={0: 7., 1: 6.4, 4: 3.6}, techo='cubierta_roja', borde=.4, colorborde='blanco')
    f.aviso(.5, 4., 4.2, 5., 'entrada', .1)
    g = poligono(D['lotes']['120']['pol'][2][0])
    c, r = np.array(g.centroid.coords[0]), np.sqrt(g.area / np.pi)
    y0, y = o.suelo_de(g)
    corte = cruz(o.hacia + np.array([-o.hacia[1], o.hacia[0]]) * .45)
    w = np.array([-corte[1], corte[0]])
    t = np.linspace(0, np.pi, 19)
    for s, h in ((1, 50.), (-1, 46.5)):
        m = c + w * s * .9
        g = Polygon([m + corte * r * np.cos(a) + w * s * r * np.sin(a) for a in t])
        for a, b, n, L, _ in o.lados(g):
            curva = L < r
            filo = curva and abs(cruz((a + b) / 2 - m) @ corte) > .955      # los cantos blancos de cada concha
            o.pano(a, b, y0 - .5, y + 3.4, n, 'vidrio_osc' if curva else 'blanco')
            o.pano(a, b, y + 3.4, y + 6.6, n, 'blanco')
            if curva:
                o.tira(a, b, y + 4.2, y + 5.5, n, LO, 7, 10., sale=.03)
            if filo:
                o.pano(a, b, y + 6.6, y + h, n, 'blanco')
            elif curva:
                o.rect(a, b, y + 6.6, y + h - 3.2, n, (0, 0, L / 12, (h - 9.8) / 24.8), 'u_espejo', 0, True)
                o.pano(a, b, y + h - 3.2, y + h, n, 'blanco')
            else:
                o.pano(a, b, y + 6.6, y + h, n, 'blanco_sucio')
            o.choque.append((a, b, y0 - .5, y + 6))
        o.tapa(g, y + h, 'cubierta')
    nucleo = Polygon([c + corte * u * r * .82 + w * v * 1. for u, v in ((-1, -1), (1, -1), (1, 1), (-1, 1))])
    o.caja(nucleo, y0, y + 44., 'vidrio_osc', 'cubierta')
    c = f.p(.12, 3.)
    o.totem(c, np.array([f.t[0], f.t[1]]), 1.7, 0, 9.4, 'hotel', .6, 'negro', pie=1.5)

    # edificio de balcones largos y cielo rojizo
    f = o.lote(123, 23., 'u_country', 13., lado='u_country', base=4.6, piso=3.7, tira=(LO, 7, 12.), mat='gris', colorborde='gris_osc')
    p = (23 - 4.6) / 5
    der = .74 if f.t[1] > 0 else 0.      # el cuerpo de vidrio espejo va al norte
    izq = 0. if der else .26
    f.balcones([(izq + .005, izq + .735)], 4.6 + p, p, 4, 1.3, 'vidrio_claro', .95, losa='rojo')
    f.balcones([(izq + .005, izq + .735)], 4.7, p, 1, 1.3, 'vidrio_claro', .95, losa='blanco')
    f.cuerpo(der, der + .26, 4.6, 23.2, 1.3, 'gris_osc', capa='u_espejo', piso=3.7)
    f.cuerpo(0, 1, 22.7, 23.8, 1.5, 'gris_osc')
    f.cuerpo(0, 1, 3.3, 4.5, .6, 'azul_marino')
    f.aviso(.5, 9., 3.4, 4.4, 'imagenes', .64)
    f.cuerpo(.17, .27, 0, 4.5, .7, 'naranja')
    f.cuerpo(.62, .9, .6, 4.5, .7, 'blanco')
    for a in (0, 180):
        F = o.cara(az=a)
        F.balcones([(.05, .95)], 4.6 + p, p, 4, .9, 'vidrio_claro', .95, losa='rojo')
    o.lote(124, 20., 'u_lad_claro', 12., lado='u_ventanas', base=3.4, mat='s_lad_canela')

    # obra de la calle 131: cerca blanca, valla y grua
    q = Frente(o, o.lote_vacio(132).convex_hull, o.hacia)
    o.tapia([q.p(0, .5), q.p(1, .5)], 2.6, MU, 5, 12., .12, 'blanco')
    o.totem(q.p(.35, -2.5), q.n + q.t * .5, 10., 3.6, 8.6, 'amarilo', .3, 'gris')
    c = q.p(.6, -24.)
    z = float(o.y(c[:1], c[1:])[0])
    grua(o, c, z, cruz(q.t * .9 + q.n * .35))

    f = o.lote(134, 21., 'u_cinta', 12., lado='u_ventanas', base=3.4, mat='s_lad_naranja')
    f.balcones([(0, .24), (.76, 1.)], 6.3, 2.93, 5, 1.3, 'ladrillo')
    f = o.lote(136, 8., None, base=6., tira=(SA, 0, 12., 2), mat='negro', borde=.5, colorborde='negro', alto={0: 8., 1: 4.})
    f = o.cara(0)
    f.cuerpo(0, 1, 5.8, 8.6, .8, 'negro')
    f.aviso(.3, 5.6, 6.4, 7.8, 'mazda', .86)
    f.cuerpo(0, .03, 0, 5.8, .8, 'negro')
    f.cuerpo(.97, 1, 0, 5.8, .8, 'negro')
    f = o.lote(137, 24., 'u_balcon', 12., lado='u_ventanas', base=3.6, mat='s_lad_naranja', alto={0: 3.6})
    F = o.cara(2)
    F.balcones([(.04, .18), (.42, .58), (.82, .96)], 6.4, 2.9, 7, 1.2, 'hueso')
    # Audi: faja plateada y curva sobre vidrio, en tres lotes
    L = []
    for i in (138, 139, 140):
        f = o.lote(i, 6.6, None, base=6., tira=(SA, 2, 12., 2), mat='blanco', borde=0, minimo=6.6)
        L += [f.a, f.b]
    a, b = max(((a, b) for a in L for b in L), key=lambda v: (v[1] - v[0]) @ f.t)
    n = np.array([(b - a)[1], -(b - a)[0]])
    F = Frente.__new__(Frente)
    F.o, F.a, F.b, F.L, F.y, F.t = o, a, b, np.hypot(*(b - a)), f.y, cruz(b - a)
    F.n = cruz(n) if n @ f.n > 0 else -cruz(n)
    k = np.linspace(0, 1, 13)
    q = [F.p(s, .8 + 1.8 * np.sin(np.pi * s)) for s in k]
    g = Polygon([*q, F.p(1, -3.), F.p(0, -3.)])
    o.losa(g, F.y + 5.9, F.y + 8.7, 'cromo', 'blanco')
    for a, b in zip(q[:-1], q[1:]):
        o.tira(a, b, F.y + 5.95, F.y + 8.65, F.n, PI, 2, 12., sale=.03, luz=False)
    F.aviso(.5, 9., 6.6, 7.9, 'audi', 2.72)
    o.lote(141, 21., 'u_balcon', 12., lado='u_ventanas', base=3.4, mat='s_lad_naranja')
    o.lote(142, 21., 'u_cinta', 12., lado='u_ventanas', base=3.4, mat='s_lad_naranja')
    for i, n in ((143, 'hyundai'), (144, 'automotor')):
        f = o.lote(i, 7.6, None, base=5., tira=(SA, 2, 12., 2), mat='blanco', borde=.5, colorborde='blanco', minimo=6.)
        f.cuerpo(0, 1, 5., 7.9, .6, 'blanco')
        f.cuerpo(0, 1, 4.8, 5.1, .7, 'gris')
        f.aviso(.5, min(6.4, f.L * .85), 5.7, 7.1, n, .66)
    f = o.lote(145, 24., 'u_lad_beige', 12., base=3.6, mat='s_lad_naranja')
    F = o.cara()
    F.balcones([(.05, .45), (.55, .95)], 6.5, 2.93, 6, 1.2, 'beige')
    f = o.lote(146, 18., 'u_ventanas', 12., base=3.4, mat='s_lad_naranja')
    f.cuerpo(.12, .42, 3.6, 17., .8, 'gris_osc', capa='u_negro', piso=2.95)
    f.cuerpo(.58, .88, 3.6, 17., .8, 'gris_osc', capa='u_negro', piso=2.95)
    o.lote(147, 21., 'u_cinta', 12., lado='u_ventanas', base=3.4, mat='s_lad_naranja')
    o.lote(149, 21., 'u_balcon', 12., lado='u_ventanas', base=3.4, mat='s_lad_naranja')
    f = o.lote(150, 27., 'u_lad_claro', 12., base=3.6, mat='s_lad_canela')
    f.balcones([(.06, .30), (.70, .94)], 6.5, 2.93, 7, 1.1, 'hueso')

    f = o.lote(151, 7.5, None, base=5.4, tira=(SA, 0, 12., 2), mat='negro', borde=.4, colorborde='negro', minimo=7.5)
    f.cuerpo(0, 1, 5.2, 7.8, .6, 'negro')
    for s, w, n in ((.12, 3.2, 'peugeot'), (.32, 2.4, 'jeep'), (.48, 2.4, 'ram'), (.63, 2.4, 'fiat'), (.85, 4.4, 'demcautos')):
        f.aviso(s, w, 6., 7.1, n, .66)
    f = o.lote(152, 7.6, None, base=4.6, tira=(LO, 6, 16.), mat='gris', borde=.4, colorborde='gris_osc', minimo=7.6)
    f.cuerpo(0, .5, 4.4, 8., .5, 'negro')
    f.aviso(.25, 7., 5.4, 6.9, 'parra', .56)
    f.cuerpo(.5, 1, 4.4, 8., .5, 'azul_osc', capa=PI, k=0)
    f.aviso(.72, 7., 5.4, 6.9, 'farmatodo', .58)
    f.cuerpo(.93, 1., 0, 10.6, .9, 'azul_osc', capa=PI, k=0, filas=1)
    f.tira(0, .5, 0, 4.4, SA, 0, 12., 2, .06)

    o.lote(168, 8., 'u_lad_claro', 12., base=3., mat='blanco', borde=0)
    for k in o.cuerpos:
        if o.cuerpos[k].area > 100:
            o.techo_teja(o.cuerpos[k], o.ys + (8. if k else 6.), 2.4, .7)
    f = o.lote(170, 4.2, None, base=0, mat=(CA, 3, 12.), borde=0, alto={1: 6.4})
    for k in o.cuerpos:
        o.techo_teja(o.cuerpos[k], o.ys + (6.4 if k == 1 else 4.2), 1.9, .5)
    f = o.lote(171, 18., 'u_cinta', 12., lado='u_ventanas', base=3.4, mat='s_lad_naranja')
    f.balcones([(.04, .3)], 6.3, 2.92, 4, 1.1, 'ladrillo')
    f = o.lote(172, 21., 'u_medicis', 11., base=3.8, tira=(CA, 4, 12.), mat=ROJO, piso=2.9)
    for s in (.06, .40, .74):
        f.cuerpo(s, s + .2, 4., 20.4, .8, ROJO, capa='u_lad_crema', ancho=9., piso=2.87)
    f.cuerpo(0, 1, 20.8, 21.5, .5, 'canela')
    o.lote(174, 18., 'u_gris', 12., base=3.4, mat='gris_osc', alto={0: 8., 1: 4.}, colorborde='gris_osc')
    f = o.lote(176, 18., 'u_gris', 12., base=4., mat='gris_osc', piso=3.5, colorborde='gris_osc', tira=(LO, 7, 12.))
    s = 0. if f.p(0) @ np.array([0, 1.]) < f.p(1) @ np.array([0, 1.]) else .72
    f.cuerpo(s, s + .28, .2, 18.6, .5, 'gris_osc', capa='u_verde', piso=3.5)


def grua(o, c, z, d, alto=46.):
    """Torre grua naranja y blanca: mastil de reja, brazo, contrapeso y cabina."""
    w = np.array([-d[1], d[0]])
    colores = ('naranja', 'blanco')
    for i in range(int(alto // 4)):
        y0, y1, m = z + i * 4 - (.5 if i == 0 else 0), z + i * 4 + 4, colores[i % 2]
        for s in (1, -1):
            for r in (1, -1):
                o.poste(c + d * s * .8 + w * r * .8, .2, y0, y1, m)
        for u, v, n in ((d, w, 1), (d, w, -1), (w, d, 1), (w, d, -1)):
            a, b = c + v * n * .8 - u * .8, c + v * n * .8 + u * .8
            for e, k in ((0, 0.), (1, 0.)):
                p, q = (a, b) if (i + e) % 2 else (b, a)
                if e:
                    continue
                for s in (1, -1):
                    o.liso([[p[0], y0 + .15, p[1]], [q[0], y1 + .15, q[1]], [q[0], y1 - .1, q[1]], [p[0], y0 - .1, p[1]]], [s * n * v[0], 0, s * n * v[1]], m)
            o.pano(a, b, y1 - .15, y1, v * n, m)
            o.pano(a, b, y1 - .15, y1, -v * n, m)
    T = z + alto // 4 * 4
    P = lambda u, v: c + d * u + w * v
    for u0, u1, m in ((-14, 0, 'naranja'), (0, 12, 'blanco'), (12, 24, 'naranja'), (24, 36, 'blanco'), (36, 46, 'naranja')):
        for v in (.65, -.65):
            o.losa(Polygon([P(u0, v - .1), P(u1, v - .1), P(u1, v + .1), P(u0, v + .1)]), T, T + .22, m)
        o.losa(Polygon([P(u0, -.1), P(u1, -.1), P(u1, .1), P(u0, .1)]), T + 1.4, T + 1.6, m)
        for k in range(int((u1 - u0) // 2)):
            for v in (.65, -.65):
                a, b = P(u0 + k * 2, v), P(u0 + k * 2 + 1, 0)
                e = P(u0 + k * 2 + 2, v)
                for p, q in ((a, b), (e, b)):
                    for s in (1, -1):
                        o.liso([[p[0], T + .3, p[1]], [q[0], T + 1.55, q[1]], [q[0], T + 1.4, q[1]], [p[0], T + .12, p[1]]], [s * w[0], 0, s * w[1]], m)
    o.losa(Polygon([P(-14, -.9), P(-11, -.9), P(-11, .9), P(-14, .9)]), T - 1.6, T + .2, 'concreto')
    o.losa(Polygon([P(.9, .8), P(2.6, .8), P(2.6, 2.2), P(.9, 2.2)]), T - 1.8, T + .3, 'blanco')
    o.poste(c, .5, T, T + 6., 'naranja')
    for u in (-12., 28.):           # tirantes
        a, b = P(0, 0), P(u, 0)
        for s in (1, -1):
            o.liso([[a[0], T + 6., a[1]], [b[0], T + 1.7, b[1]], [b[0], T + 1.55, b[1]], [a[0], T + 5.8, a[1]]], [s * w[0], 0, s * w[1]], 'gris_osc')


# --- Moteles -------------------------------------------------------------------
def la_cita(o):
    """Motel La Cita: pilares terracota y piedra calada hacia la Septima, patio de asfalto y aviso triangular con corazones."""
    p = {k: poligono(q) for k, q in D['cita'].items()}
    y = float(np.median(o.y(np.array([-1147., -1146.]), np.array([-2590., -2610.]))))
    H = 6.2

    def cuerpo(g, frente, garaje):
        y0 = o.suelo_de(g)[0]
        for a, b, n, L, _ in o.lados(g):
            r = rumbo(n)
            if frente(a, b, n, L):
                o.tira(a, b, y, y + H, n, 'u_motel', 0, 12., 2, luz=False)
                o.pano(a, b, y0 - .6, y, n, 'concreto_osc')
            elif cerca_de(r, 180, 40) and garaje == 'calle':       # hacia la calle 163: rojo oscuro con celosias
                o.pano(a, b, y0 - .6, y + H, n, 'cubierta_roja')
                o.tira(a, b, y + 3.6, y + 5.1, n, 'u_motel', 2, 12., sale=.06, luz=False)
            else:
                o.pano(a, b, y0 - .6, y, n, 'concreto')
                if L > 3:
                    o.tira(a, b, y, y + 3.1, n, 'u_motel', 6, 12., luz=False)
                    o.pano(a, b, y + 3.1, y + H, n, 'hueso')
                    o.tira(a, b, y + 4.1, y + 5.3, n, LO, 7, 14., sale=.05)
                else:
                    o.pano(a, b, y, y + H, n, 'rosa')
            o.choque.append((a, b, y0 - .5, y + H))
        o.tapa(g, y + H, 'blanca_teja')
        d = g.buffer(-.25, join_style=2)
        for a, b, n, L, _ in o.lados(g):
            o.pano(a, b, y + H, y + H + .6, n, 'rosa')
        for a, b, n, L, _ in o.lados(d):
            o.pano(a, b, y + H, y + H + .6, -n, 'rosa')
        o.tapa(g.difference(d), y + H + .6, 'hueso')
    cuerpo(p['11'].simplify(.2), lambda a, b, n, L: cerca_de(rumbo(n), 90, 45) and (a[0] + b[0]) / 2 < -1140, 'calle')
    cuerpo(p['28'].union(p['30'].intersection(p['28'].buffer(1.5))).simplify(.5), lambda *a: False, None)
    # la pantalla de la fachada tapa el patio; al sur de la mitad esta la entrada
    A, B = np.array([-1144.2, -2580.]), np.array([-1147.4, -2605.6])
    t = cruz(B - A)
    n = np.array([t[1], -t[0]])
    n = n if n[0] < 0 else -n
    L = np.hypot(*(B - A))
    P = lambda s, z=0.: A + t * s + n * z
    for s0, s1, y0 in ((0, 11.2, 0.), (11.2, 17.4, 3.9), (17.4, L, 0.)):
        g = Polygon([P(s0, .2), P(s1, .2), P(s1, -.2), P(s0, -.2)])
        h0 = y - .5 if y0 == 0 else y + y0
        o.caja(g, h0, y + H + .6, 'rosa', 'hueso', True)
        for s, z in ((1, .23), (-1, .23)):
            if y0 == 0:
                o.tira(P(s0), P(s1), y, y + H, s * n, 'u_motel', 0, 12., 2, sale=z, luz=False)
                o.choque.append((P(s0), P(s1), y - .4, y + H))
    # entrada: portal rojo, tabla de precios y bordillos de tigre
    for s in (11.2, 17.0):
        o.caja(Polygon([P(s, .5), P(s + .4, .5), P(s + .4, -4.), P(s, -4.)]), y - .4, y + 3.9, 'cubierta_roja', 'cubierta_roja')
    o.losa(Polygon([P(11.2, .9), P(17.4, .9), P(17.4, -4.), P(11.2, -4.)]), y + 3.7, y + 4.3, 'rojo_vivo', 'sombra')
    o.pano(P(11.4), P(17.2), y + 4.3, y + H + .5, n, 'gris', .24)
    o.aviso(P(12.6), P(16.), y + 4.4, y + 6.5, n, 'tarifas', .3)
    for s in (10.6, 17.7):
        g = Polygon([P(s, 5.), P(s + .4, 5.), P(s + .4, .3), P(s, .3)])
        for k in range(6):
            q = Polygon([P(s, .3 + k * .8), P(s + .3, .3 + k * .8), P(s + .3, 1.1 + k * .8), P(s, 1.1 + k * .8)])
            o.caja(q, y - .3, y + .22, 'amarillo' if k % 2 else 'negro', 'amarillo' if k % 2 else 'negro')
    # aviso triangular en el techo de la esquina
    c, w = P(L - 1., .2), 3.7
    q = [c + n * 1.6, c - n * 1.6 + t * w, c - n * 1.6 - t * w]
    for i in range(3):
        a, b = q[i], q[(i + 1) % 3]
        m = cruz(np.array([(b - a)[1], -(b - a)[0]]))
        m = m if m @ ((a + b) / 2 - sum(q) / 3) > 0 else -m
        o.pano(a, b, y + H + .9, y + H + 3.9, m, 'blanco')
        if np.hypot(*(b - a)) > 2:
            u = (b - a) * .02
            o.aviso(a + u, b - u, y + H + 1., y + H + 3.8, m, 'corazones', .05)
    g = Polygon(q)
    o.tapa(g, y + H + 3.9, 'blanco')
    o.tapa(g, y + H + .9, 'gris', False)
    for v in q:
        o.poste(v * .9 + sum(q) / 3 * .1, .2, y + H - .2, y + H + 1., 'gris_osc')
    # setos y coniferas recortadas del antejardin
    for s, u in ((1., 10.), (19., 24.5)):
        g = Polygon([P(s, 1.4), P(u, 1.4), P(u, 2.5), P(s, 2.5)])
        z = o.suelo_de(g)[0]
        o.caja(g, z - .2, z + .95, 'cipres', 'cipres')
    for s in (5., 9.4, 19., 23.):
        v = P(s, 3.7)
        z = float(o.y(v[:1], v[1:])[0])
        cono(o, v, 1.15, z, z + 4.4)


def cono(o, c, r, y0, y1, color='cipres', n=9):
    t = np.arange(n + 1) * 2 * np.pi / n
    q = [c + r * np.array([np.cos(a), np.sin(a)]) for a in t]
    for a, b in zip(q[:-1], q[1:]):
        m = cruz((a + b) / 2 - c)
        o.liso([[a[0], y0, a[1]], [b[0], y0, b[1]], [c[0], y1, c[1]], [c[0], y1, c[1]]], [m[0], .3, m[1]], color)


def rocamar(o):
    """Motel Rocamar: muro negro con filo naranja, jardin, pabellones negros de dientes de sierra y la boveda oscura entre ellos."""
    p = {k: poligono(q) for k, q in D['roca'].items()}
    muro = [(-1133.4, -2464.), (-1134.3, -2470.), (-1136.6, -2485.), (-1140.2, -2509.), (-1140., -2513.5), (-1137.6, -2517.6), (-1133.2, -2519.4), (-1124., -2519.2)]
    o.tapia(muro, 3.1, 'u_motel', 4, 12., .3, 'bermellon')
    o.tapia([(-1133.4, -2464.), (-1111., -2466.)], 3.1, 'u_motel', 4, 12., .3, 'bermellon')
    o.tapia([(-1117.5, -2517.6), (-1045., -2511.)], 3.1, 'u_motel', 4, 12., .3, 'bermellon')
    y = float(np.median(o.y(np.array([-1136., -1138., -1134.]), np.array([-2482., -2498., -2470.]))))
    H = 7.2
    for ks in (('18', '20'), ('22', '30'), ('26',)):
        g = union(*[p[k] for k in ks]).buffer(.3, join_style=2).buffer(-.3, join_style=2)
        for q in partes(g):
            y0 = o.suelo_de(q)[0]
            for a, b, n, L, _ in o.lados(q):
                o.pano(a, b, y0 - .6, y, n, 'negro')
                o.tira(a, b, y, y + 3.4, n, 'u_motel', 5, 12.)
                o.pano(a, b, y + 3.4, y + H, n, 'carbon')
                o.pano(a, b, y + H - .2, y + H, n, 'rojo_vivo', .05)
                o.choque.append((a, b, y0 - .5, y + H))
            o.tapa(q, y + H, 'cubierta_osc')
    # boveda de canon negra entre el pabellon del medio y el del sur
    q = np.array(p['22'].minimum_rotated_rectangle.exterior.coords)[:4]
    i = int(np.argmax([np.hypot(*(q[(k + 1) % 4] - q[k])) for k in range(4)]))
    t = cruz(q[(i + 1) % 4] - q[i])
    t = t if t[0] < 0 else -t                 # hacia la Septima
    w = np.array([-t[1], t[0]])
    w = w if w[1] < 0 else -w                 # hacia el sur
    s22 = shapely.get_coordinates(p['22'])
    s26 = shapely.get_coordinates(p['26'])
    u0, u1 = max((s22 @ t).min(), (s26 @ t).min()), min((s22 @ t).max(), (s26 @ t).max()) - 2.
    v0, v1 = np.percentile(s22 @ w, 90), np.percentile(s26 @ w, 10)
    if v1 - v0 < 5:
        v0, v1 = (v0 + v1) / 2 - 4.6, (v0 + v1) / 2 + 4.6
    P = lambda u, a: (t * u + w * ((v0 + v1) / 2 - (v1 - v0) / 2 * np.cos(a)), y + 5. + 4.2 * np.sin(a))
    A = np.linspace(0, np.pi, 11)
    e = np.linspace(u0, u1, 9)
    for a, b in zip(A[:-1], A[1:]):
        for m0, m1 in zip(e[:-1], e[1:]):
            c = [P(m0, a), P(m1, a), P(m1, b), P(m0, b)]
            m = (a + b) / 2
            n = [*(w * -np.cos(m))[:1], np.sin(m), (w * -np.cos(m))[1]]
            o.cuadro([[v[0], h, v[1]] for v, h in c], [[0, 7 / 8 + .002], [(m1 - m0) / 12, 7 / 8 + .002], [(m1 - m0) / 12, 1 - .002], [0, 1 - .002]], n, 'u_motel')
    for u, s in ((u0, -1), (u1, 1)):
        base, _ = P(u, 0)
        fin, _ = P(u, np.pi)
        o.pano(base, fin, y - .4, y + 5., s * t, 'negro')
        for a, b in zip(A[:-1], A[1:]):
            (g, h), (k, j) = P(u, a), P(u, b)
            o.liso([[g[0], h, g[1]], [k[0], j, k[1]], [k[0], y + 5., k[1]], [g[0], y + 5., g[1]]], [s * t[0], 0, s * t[1]], 'negro')
    # cubo rojo en la punta del pabellon del sur, y aviso ovalado sobre su torre negra
    c = s26[np.argsort(s26 @ t)[-4:]].mean(0) - t * 1.5
    o.losa(Polygon([c + t * i * 2.4 + w * j * 1.8 for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1))]), y + 4.4, y + 7.6, 'rojo_vivo')
    c = np.array([-1134.8, -2493.])
    z = float(o.y(c[:1], c[1:])[0])
    n = cruz(np.array([.10, 1.]))
    u = np.array([-n[1], n[0]])
    o.caja(Polygon([c + u * i * 1.2 + n * j * 1.1 for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1))]), z - .4, z + 5.6, 'negro', 'negro')
    o.choque.append((c - u * 1.2, c + u * 1.2, z - .3, z + 3.))
    capa, (u0, v0, u1, v1) = tex.region('rocamar')
    e = np.linspace(-1, 1, 15)
    h = np.sqrt(np.maximum(0, 1 - np.abs(e) ** 2.6))
    for s in (1, -1):
        for a, b, p_, q_ in zip(e[:-1], e[1:], h[:-1], h[1:]):
            P = lambda x, y_: [*(c + u * x * 2.7 * -s + n * s * .3)[:1], z + 6.7 + y_ * 1.15, (c + u * x * 2.7 * -s + n * s * .3)[1]]
            U = lambda x, y_: [u0 + (u1 - u0) * (x + 1) / 2, v0 + (v1 - v0) * (1 - y_) / 2]
            o.cuadro([P(a, p_), P(b, q_), P(b, -q_), P(a, -p_)], [U(a, p_), U(b, q_), U(b, -q_), U(a, -p_)], [s * n[0], 0, s * n[1]], capa, True)
            if s == 1:      # canto
                for g in (1, -1):
                    A, B = P(a, p_ * g), P(b, q_ * g)
                    C, E = [B[0] - n[0] * .6, B[1], B[2] - n[1] * .6], [A[0] - n[0] * .6, A[1], A[2] - n[1] * .6]
                    m = -u * (p_ - q_) * -1. / max(b - a, .01) * .4
                    o.liso([A, B, C, E], [m[0], g, m[1]], 'negro')
    for v in ((-1128., -2475.), (-1130., -2484.), (-1131., -2503.), (-1127., -2509.)):
        v = np.array(v)
        z = float(o.y(v[:1], v[1:])[0])
        cono(o, v, 1.1, z, z + 2.2)


# --- El mapa -------------------------------------------------------------------
QUITADOS = shapely.union_all([poligono(q) for v in D['lotes'].values() for q, n in v['pol'] if n] + [poligono(q) for s in ('cita', 'roca') for q in D[s].values()])
# muros y setos al azar que estorban a los de verdad
LIMPIA = [box(-1152, -2606, -1143, -2580), box(-1146, -2521, -1110, -2463), box(-1117, -2520, -1044, -2510), box(-464, -6824, -444, -6792)]


def principal():
    une_dibujos()
    R = sh.dibujos()
    if sys.argv[1:] == ['dibujos']:
        return
    completas = hojas(True)
    M = {r.name: lee(r) for r in sorted(SEPT.glob('z-*.bin'))}
    todas = [m for L in M.values() for m in L]
    tierra = sh.Terreno(todas, completas)
    print('terreno listo')
    fuera = QUITADOS.buffer(.15)
    limpia = shapely.union_all(LIMPIA + [QUITADOS.buffer(.8)])
    shapely.prepare(fuera)
    shapely.prepare(limpia)
    cuenta, cambiados = [0, 0], set()
    for n, m in [(n, m) for n, L in M.items() for m in L]:
        f = m['f']
        if m['t'] not in ('medio', 'cerca') or m['k'] not in 'abc' or not len(f):
            continue
        t = m['p'][f]
        c, l, nombres = t.mean(1), m['l'][f[:, 0]], completas[m['k']]
        q = np.zeros(len(f), bool)
        if m['k'] == 'b' and m['t'] == 'medio':
            q = np.isin(l, [i for i, w in enumerate(nombres) if re.match(r'f_|teja|eternit|ciu_techo|concreto|panete', w or '')]) & sh.de_adentro(m['p'], f, fuera)
            cuenta[0] += int(q.sum())
        k = np.isin(l, [i for i, w in enumerate(nombres) if w in sh.MUROS[m['k']]]) & shapely.contains_xy(limpia, c[:, 0], c[:, 2]) & (np.ptp(t[..., 1], axis=1) < 6)
        cuenta[1] += int((k & ~q).sum())
        q |= k
        if q.any():
            m['f'] = f[~q]
            cambiados.add(n)
    print('quitados', *cuenta, '(edificio, muro)')
    o = Barrio(R, tierra)
    antes = 0
    for f in (oriente1, oriente2, oriente3, occidente1, occidente2, occidente3, la_cita, rocamar):
        f(o)
        n = sum(map(len, o.w.caras.values()))
        print(f.__name__, 2 * (n - antes))
        antes = n
    sh.D['vecinos'] = D['vecinos']
    sh.medianeras(o, fuera, todas, completas)
    grupo = {}
    for x, luz in ((o.w, False), (o.l, True)):
        for L in x.mallas().values():
            for m in L:
                c = (m['p'].min(0) + m['p'].max(0)) / 2
                n = f'z-{int(np.floor(c[0] / 1024))}_{int(np.floor(c[2] / 1024))}.bin'
                grupo.setdefault(n, []).append(dict(m, k='l', t='luz', r=None) if luz else m)
    for n in cambiados | set(grupo):
        guarda(SEPT / n, une(M[n], grupo.get(n, [])))
    # --- choques
    lee_ = lambda n, c: np.frombuffer(gzip.decompress((SEPT / n).read_bytes()), '<i4').reshape(c, -1).copy()
    C = lee_('choques.bin', 8)
    a, b = C[[0, 1]] / 100, C[[2, 3]] / 100
    ancho = shapely.union_all([fuera.buffer(.3), *LIMPIA])
    shapely.prepare(ancho)
    q = shapely.contains_xy(ancho, *a) & shapely.contains_xy(ancho, *b) & (C[6] == 0)
    nuevos = [[a[0] * 100, a[1] * 100, b[0] * 100, b[1] * 100, (y0 - 2000) * 100, (y1 - 2000) * 100, 0, 0] for a, b, y0, y1 in o.choque
              if ARBOL.query((np.array(a) + b) / 2)[0] < 48]
    print('choques quitados', int(q.sum()), 'puestos', len(nuevos))
    C = np.concatenate([C[:, ~q], np.round(np.array(nuevos)).astype('<i4').T], 1).astype('<i4')
    (SEPT / 'choques.bin').write_bytes(gzip.compress(C.tobytes(), 9, mtime=0))
    # --- arboles dentro de lo nuevo: alto cero, el juego no los siembra
    A = lee_('arboles.bin', 6)
    g = shapely.union_all([LineString([a, b]).buffer(1.) for a, b, *_ in o.choque] + [shapely.make_valid(Polygon(v)) for v in sh.plantas(o)])
    shapely.prepare(g)
    q = shapely.contains_xy(g, A[0] / 10, A[1] / 10) & (A[3] > 0)
    A[3, q] = 0
    print('arboles quitados', int(q.sum()))
    (SEPT / 'arboles.bin').write_bytes(gzip.compress(A.astype('<i4').tobytes(), 9, mtime=0))


if __name__ == '__main__':
    principal()
