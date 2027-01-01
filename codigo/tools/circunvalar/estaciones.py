"""Las 28 estaciones de combustible junto a las vias del juego: marquesina, surtidores, totem de precios, tiendas, piso, jardineras y luces de noche.

Uso (despues de todos los demas scripts, una sola vez sobre lo que ellos escriben):  python3 tools/circunvalar/estaciones.py
Solo los dibujos, sin tocar el mapa:                                                 python3 tools/circunvalar/estaciones.py dibujos
Cambia z*.bin, choques.bin y arboles.bin de pista/, cerros/, septima/, calera/, norte/, yerbabuena/ y tocancipa/. Escribe pista/estaciones.webp y las capas 96 a 99 de
luces1.webp, y sus nombres en pista.js.

datos/estaciones.json trae cada una, en metros de su zona (x crece al oeste y z al norte): esquinas de cada marquesina, lote, totem [x, z, alto], tiendas
(frente de punta a punta), jardineras y muros. Las plantas salen de la ortofoto 2025 de IDECA y de OpenStreetMap; marca, colores y muebles, de fotos de 2024 a
2026. `copias` repite la estacion en la zona vecina cuando dos mapas muestran el mismo sitio. `via`: punto mas cercano de la via y su rumbo.
Los triangulos, choques y arboles que sobran se aplastan en su puesto: cerros/cortes.bin los señala por numero.
"""
import collections
import gzip
import json
import pathlib
import re
import sys

import numpy as np
import shapely
from PIL import Image
from shapely.geometry import LineString, Point, Polygon

import estaciones_tex as tex
from bordes import JS, PISTA, Piezas, guarda, lee
from mundo import hojas, une

AQUI = pathlib.Path(__file__).resolve().parent
PUB = PISTA.parent
LUZ0, NOMBRES = 96, ['luz_estaciones%d' % i for i in range(4)]
FRANJA = 1.   # alto de la franja de la marquesina
# Franja por tramos: (bajo, alto, sale abajo, sale arriba). La de Terpel se abre hacia arriba.
PERFIL = {'terpel': [(0., .48, 0., 0.), (.48, 1., .02, .42)]}
CARPETA = {'bogota': 'cerros'}
unir = lambda g: shapely.union_all(list(g))


def cruz(v):
    v = np.asarray(v, float)
    return v / np.hypot(*v)


def partes(g):
    return [q for q in getattr(g, 'geoms', [g]) if q.geom_type == 'Polygon' and q.area > .05]


class Suelo:
    """Alto de lo que se pisa cerca de una estacion, y donde ya hay calzada o anden."""

    def __init__(self, mallas, R, c, radio=95):
        self.capas, via, calzada = [], [], []
        for tipos in (('suelo', 'marca'), ('lejos',)):
            P = []
            for m in mallas:
                if m['t'] not in tipos or not len(m['f']) or not (m['k'] in 'ab' or m['k'].startswith('o-')):
                    continue
                t = m['p'][m['f']]
                k = (np.abs(t.mean(1)[:, [0, 2]] - c) < radio).all(1)
                n = np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0])
                k &= np.abs(n[:, 1]) > .3 * np.linalg.norm(n, axis=1) + 1e-6
                P.append(t[k])
                if m['k'] == 'a' and m['t'] == 'suelo':
                    es = np.array([bool(re.match('asfalto|anden|losa_|cemento_', n)) for n in R['a']])[m['l'][m['f'][:, 0]]]
                    via.append(t[k & es])
                    calzada.append(t[k & np.array([n.startswith(('asfalto', 'losa_')) for n in R['a']])[m['l'][m['f'][:, 0]]]])
            p = np.concatenate(P) if P else np.zeros((0, 3, 3))
            self.capas.append((p, shapely.STRtree(shapely.polygons(p[:, :, [0, 2]]))))
        v = np.concatenate(via) if via else np.zeros((0, 3, 3))
        c_ = np.concatenate(calzada) if calzada else v
        self.calzada = unir(shapely.make_valid(shapely.polygons(c_[:, :, [0, 2]]))) if len(c_) else Polygon()
        self.via = unir(shapely.make_valid(shapely.polygons(v[:, :, [0, 2]]))).buffer(.05) if len(v) else Polygon()

    def __call__(self, x, z):
        x, z = np.atleast_1d(np.asarray(x, float)), np.atleast_1d(np.asarray(z, float))
        y, q = np.full(len(x), np.nan), shapely.points(x, z)
        for p, a in self.capas:
            for lejos in (0., 5.):
                f = np.flatnonzero(np.isnan(y))
                if not len(f) or not len(p):
                    break
                i, t = a.query(q[f]) if not lejos else a.query_nearest(q[f], max_distance=lejos)
                if not lejos:
                    k = shapely.intersects(q[f][i], a.geometries[t])
                    i, t = i[k], t[k]
                A, B, C = p[t, 0], p[t, 1], p[t, 2]
                X, Z = x[f][i], z[f][i]
                d = (B[:, 0] - A[:, 0]) * (C[:, 2] - A[:, 2]) - (C[:, 0] - A[:, 0]) * (B[:, 2] - A[:, 2])
                ok = np.abs(d) > 1e-6
                u = ((X - A[:, 0]) * (C[:, 2] - A[:, 2]) - (C[:, 0] - A[:, 0]) * (Z - A[:, 2]))[ok] / d[ok]
                v = ((B[:, 0] - A[:, 0]) * (Z - A[:, 2]) - (X - A[:, 0]) * (B[:, 2] - A[:, 2]))[ok] / d[ok]
                if lejos:
                    u, v = u.clip(0, 1), v.clip(0, 1)
                h = A[ok, 1] + u * (B[ok, 1] - A[ok, 1]) + v * (C[ok, 1] - A[ok, 1])
                np.fmax.at(y, f[i[ok]], h)
        return y


class Kit:
    def __init__(self, R, sitio, suelo, marca):
        self.Z, self.S, self.y, self.marca = Piezas(R), sitio, suelo, marca
        self.Z.capa.update({'est': ('estaciones', 0), **{'luz%d' % i: ('l', LUZ0 + i) for i in range(4)}})
        self.pisos = []

    def cuadro(self, q, n, dibujo, tipo='medio', corte=(0, 0, 1, 1), luz=False, base=True):
        """q: arriba izquierda, arriba derecha, abajo derecha, abajo izquierda."""
        u0, v0, u1, v1 = self.S[dibujo]
        a, b, c, d = corte
        x0, x1, y0, y1 = u0 + (u1 - u0) * a, u0 + (u1 - u0) * c, v0 + (v1 - v0) * b, v0 + (v1 - v0) * d
        uv = np.array([[x0, y0], [x1, y0], [x1, y1], [x0, y1]])
        if base:
            self.Z.cara(q, uv, n, 'est', tipo)
        if luz:
            k = int(u0 >= .5) + 2 * int(v0 >= .5)
            n = np.array(n, float)
            self.Z.cara(np.array(q, float) + n / np.linalg.norm(n) * .012, uv * 2 - [k % 2, k // 2], n, 'luz%d' % k, 'luz')

    def pared(self, a, b, y0, y1, n, dibujo, sale=0., tipo='medio', corte=(0, 0, 1, 1), luz=False, sale1=None):
        """Pared entre a y b vista desde n; sale: metros hacia afuera abajo, sale1: arriba."""
        a, b, n = np.array(a, float), np.array(b, float), cruz(n)
        if (b - a) @ np.array([n[1], -n[0]]) < 0:
            a, b = b, a
        d, u = n * sale, n * (sale if sale1 is None else sale1)
        self.cuadro([[a[0] + u[0], y1, a[1] + u[1]], [b[0] + u[0], y1, b[1] + u[1]], [b[0] + d[0], y0, b[1] + d[1]], [a[0] + d[0], y0, a[1] + d[1]]], [n[0], 0, n[1]], dibujo, tipo, corte, luz)

    def caja(self, c, u, largo, ancho, y0, y1, dibujo, tipo='cerca', frente=None, luz=False, tapa=True):
        """Caja con eje u. frente: dibujo de las dos caras que miran a los lados del eje."""
        c, u = np.array(c, float), cruz(u)
        v = np.array([-u[1], u[0]])
        A, B = u * largo / 2, v * ancho / 2
        for s in (1, -1):
            self.pared(c + s * B - A, c + s * B + A, y0, y1, s * v, frente or dibujo, tipo=tipo, luz=luz)
            self.pared(c + s * A - B, c + s * A + B, y0, y1, s * u, dibujo, tipo=tipo, luz=luz)
        if tapa:
            q = [c - A - B, c + A - B, c + A + B, c - A + B]
            self.cuadro([[p[0], y1, p[1]] for p in q], [0, 1, 0], dibujo, tipo)

    def tapa(self, q, y, dibujo, arriba=True, tipo='medio', **k):
        self.cuadro([[p[0], y, p[1]] for p in q], [0, 1 if arriba else -1, 0], dibujo, tipo, **k)

    def muro_choque(self, a, b, y0, y1, clase=0):
        self.Z.choques.append([a[0], a[1], b[0], b[1], y0, y1, clase, 0])

    def poste_choque(self, c, r, y0, y1):
        self.Z.choques.append([c[0], c[1], r, 0, y0, y1, 3, 0])

    def alto(self, *q):
        q = np.array(q, float)
        return self.y(q[:, 0], q[:, 1])

    # --- piezas -----------------------------------------------------------------
    def marquesina(self, M, puntos=False, luz_libre=4.7):
        m, M = self.marca, np.array(M, float)
        c, e1, e2 = M.mean(0), (M[1] - M[0] + M[2] - M[3]) / 2, (M[2] - M[1] + M[3] - M[0]) / 2
        if np.hypot(*e1) < np.hypot(*e2):
            e1, e2 = e2, e1
        L, W, u = np.hypot(*e1), np.hypot(*e2), cruz(e1)
        v = np.array([-u[1], u[0]])
        esq = lambda o: [c + s * u * (L / 2 + o) + r * v * (W / 2 + o) for s, r in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
        h = self.alto(c, *esq(-.5))
        y0 = max(float(np.nanmean(h)) + luz_libre, float(np.nanmax(h)) + 4.3)
        y1 = y0 + FRANJA
        # franja y nombres
        for p0, p1, o0, o1 in PERFIL.get(m, [(0., 1., 0., 0.)]):
            A, B = esq(o0), esq(o1)
            for i, n in enumerate((-v, u, v, -u)):
                a0, b0, a1, b1 = A[i], A[(i + 1) % 4], B[i], B[(i + 1) % 4]
                if (b0 - a0) @ np.array([n[1], -n[0]]) < 0:
                    a0, b0, a1, b1 = b0, a0, b1, a1
                t, l = cruz(b0 - a0), np.hypot(*(b0 - a0))
                q = lambda a, b, d, e, s=0.: [[(d + n * s)[0], y0 + p1, (d + n * s)[1]], [(e + n * s)[0], y0 + p1, (e + n * s)[1]], [(b + n * s)[0], y0 + p0, (b + n * s)[1]], [(a + n * s)[0], y0 + p0, (a + n * s)[1]]]
                self.cuadro(q(a0, b0, a1, b1), [n[0], 0, n[1]], 'franja_' + m, corte=(0, 1 - p1, 1, 1 - p0))
                ancho = min(5., l * .8)
                k = ancho / 5.   # el nombre se corta parejo si el lado es angosto
                sitios = [(l * w - ancho / 2, l * w + ancho / 2) for w in ((.5,) if l < 24 else (.2, .8))]
                orillas = [0., *[v_ for s_ in sitios for v_ in s_], l]
                for s0, s1 in zip(orillas[::2], orillas[1::2]):    # la franja prende donde no hay nombre
                    A0, A1, sube = a0 + t * s0, a0 + t * s1, n * (o1 - o0)
                    B0, B1 = a1 if s0 == 0 else A0 + sube, b1 if s1 == l else A1 + sube
                    self.cuadro(q(A0, A1, B0, B1), [n[0], 0, n[1]], 'franja_' + m, corte=(0, 1 - p1, 1, 1 - p0), luz=True, base=False)
                for s0, s1 in sitios:
                    self.cuadro(q(a0 + t * s0, a0 + t * s1, a0 + n * (o1 - o0) + t * s0, a0 + n * (o1 - o0) + t * s1, .03), [n[0], 0, n[1]], 'logo_' + m, corte=(.5 - k / 2, 1 - p1, .5 + k / 2, 1 - p0), luz=True)
                if puntos and i % 2 and p0 == 0:
                    self.cuadro([[*(a0 + t * (l * .5 + s) + n * .06)[:1], y0 + h_, (a0 + t * (l * .5 + s) + n * .06)[1]] for s, h_ in ((-1.4, -.02), (1.4, -.02), (1.4, -1.), (-1.4, -1.))], [n[0], 0, n[1]], 'puntos', luz=True)
            if p1 == 1.:
                self.tapa(B, y1 - .02, 'c_cubierta')
        # cielo raso por laminas de unos 4 m
        nl, nw = max(1, round(L / 4)), max(1, round(W / 4))
        E = esq(0.)
        for i in range(nl):
            for j in range(nw):
                p = lambda a, b: E[0] + u * L * a / nl + v * W * b / nw
                self.tapa([p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1)], y0 + .01, 'techo', False, luz=True)
        # islas
        eje = W < 9.4 or L / W > 2.6
        sitios = []
        if eje:
            n = max(1, round(L / 7.6))
            for i in range(n):
                sitios.append((c + u * L * ((i + .5) / n - .5), u, 4.4, [0.], [-1.25, 1.25]))
        else:
            n = max(2, round(L / 6.6))
            for i in range(n):
                q = W / 2 - 2.
                sitios.append((c + u * L * ((i + .5) / n - .5), v, W - 2.4, [-q + .2, q - .2], [-1., 1.] if q < 3.4 else [-1.5, 1.5]))
        for p, t, largo, cols, sur in sitios:
            self.isla(p, t, largo, cols, sur, y0)
        # piso iluminado
        g = [c + s * u * (L / 2 + 3) + r * v * (W / 2 + 3) for s, r in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
        gy = self.alto(*g)
        gy = np.where(np.isnan(gy), np.nanmean(h), gy)
        self.brillo.append((g, max(3, round(L / 5)), max(3, round(W / 4))))
        return c, u, v, L, W, y0

    def isla(self, c, t, largo, columnas, surtidores, techo):
        m, w = self.marca, np.array([-t[1], t[0]])
        y = float(np.nanmax(self.alto(c, c + t * largo / 2, c - t * largo / 2))) + .17
        for s in (1, -1):    # sardinel amarillo y negro
            for a, b in zip(np.linspace(-largo / 2, largo / 2, 3)[:-1], np.linspace(-largo / 2, largo / 2, 3)[1:]):
                self.pared(c + t * a + s * w * .55, c + t * b + s * w * .55, y - .5, y, s * w, 'bordillo', tipo='cerca')
            self.pared(c + s * t * largo / 2 - w * .55, c + s * t * largo / 2 + w * .55, y - .5, y, s * t, 'bordillo', tipo='cerca', corte=(0, 0, .5, 1))
        self.tapa([c + t * a * largo / 2 + w * b * .55 for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1))], y, 'c_concreto', tipo='cerca')
        for s in columnas:
            p = c + t * s
            self.caja(p, t, .42, .42, y, y + 1.3, 'c_' + m, 'medio', tapa=False, luz=True)
            self.caja(p, t, .36, .36, y + 1.2, techo + .1, 'c_primax' if m == 'primax' else 'c_blanco', 'medio', tapa=False, luz=True)
            for r in (1, -1):
                self.pared(p - t * .2 + r * w * .22, p + t * .2 + r * w * .22, y + 1.5, y + 1.8, r * w, 'nofume', tipo='cerca')
            self.poste_choque(p, .3, y - 1, techo)
        for s in surtidores:
            p = c + t * s
            self.caja(p, t, 1., .52, y, y + 2.05, 'c_blanco', 'cerca', 'surtidor_' + m, True)
            for r in (1, -1):
                for lado in (-1, 1):    # mangueras
                    a = p + t * lado * .42 + r * w * .29
                    self.pared(a - t * .02, a + t * .02, y + .28, y + 1.62, r * w, 'c_caucho', sale=.16, sale1=0., tipo='cerca')
                    self.pared(a - t * .02 - lado * t * .05, a + t * .02 - lado * t * .05, y + .28, y + 1.2, r * w, 'c_caucho', sale=.16, sale1=.02, tipo='cerca')
            self.muro_choque(p - t * .6, p + t * .6, y - .5, y + 2.)
        for s in (1, -1):    # tubo protector y caneca
            p = c + s * t * (largo / 2 - .22)
            self.caja(p, t, .13, .7, y, y + .75, 'c_amarillo', 'cerca')
            self.poste_choque(p, .3, y - .4, y + .8)
        p = c + t * (largo / 2 - .75) + w * .25
        self.caja(p, t, .34, .34, y, y + .85, 'c_gris_osc', 'cerca')
        self.caja(c - t * (largo / 2 - .7) + w * .2, t, .22, .2, y, y + .65, 'c_rojo', 'cerca', 'extintor')

    def totem(self, x, z, alto, via):
        p, t = np.array([x, z]), cruz(via)
        w = np.array([-t[1], t[0]])
        y = float(np.nanmin(self.alto(p))) - .1
        panel = min(alto - .5, 5.1)
        ancho = panel / 3
        self.caja(p, w, ancho + .7, 1.1, y - .4, y + .28, 'c_concreto', 'medio')
        self.caja(p, w, ancho, .36, y + .28, y + alto, 't_' + self.marca, 'medio')
        for s in (1, -1):
            self.pared(p - w * ancho / 2, p + w * ancho / 2, y + alto - panel, y + alto, s * t, 'totem_' + self.marca, .2, luz=True)
        self.muro_choque(p - w * ancho / 2, p + w * ancho / 2, y - .5, y + alto, 1)

    def tienda(self, f, fondo, d, alto, centro, mira=1, techo='cubierta'):
        a, b = np.array(f, float)
        t, L = cruz(b - a), np.hypot(*(b - a))
        n = np.array([-t[1], t[0]])
        n = n if n @ (centro - (a + b) / 2) * mira > 0 else -n
        q = [a, b, b - n * fondo, a - n * fondo]
        h = self.alto(*q, (a + b) / 2)
        y, y0 = float(np.nanmax(h[[0, 1, 4]])) + .1, float(np.nanmin(h)) - .8
        k = max(1, round(L / (8. * alto / 3.5)))
        for i in range(k):
            self.pared(a + (b - a) * i / k, a + (b - a) * (i + 1) / k, y, y + alto, n, d, luz=True, corte=(0, 0, 1, 1) if L / k > 5.5 else (0, 0, .62, 1))
        self.pared(a, b, y0, y, n, 'c_gris')
        for i in (1, 2, 3):
            p, r = q[i], q[(i + 1) % 4]
            m = [None, t, -n, -t][i]
            for j in range(max(1, round(np.hypot(*(r - p)) / 6))):
                g = max(1, round(np.hypot(*(r - p)) / 6))
                self.pared(p + (r - p) * j / g, p + (r - p) * (j + 1) / g, y, y + alto, m, 'reja' if i == 2 and L > 9 else 'c_hueso')
            self.pared(p, r, y0, y, m, 'c_gris')
        for i, m in enumerate((n, t, -n, -t)):    # antepecho
            p, r = q[i], q[(i + 1) % 4]
            for s in (1, -1):
                self.pared(p, r, y + alto, y + alto + .4, s * m, 'c_blanco', sale=0 if s > 0 else .2)
            self.muro_choque(p, r, y0, y + alto)
        self.tapa(q, y + alto + .02, 'c_' + techo)
        # alero corto sobre la entrada y un equipo de aire en la cubierta
        e = [a, b, b + n * 1.1, a + n * 1.1]
        self.tapa(e, y + alto * .775 + .06, 'c_blanco')
        self.tapa(e, y + alto * .775, 'c_blanco', False)
        self.pared(a + n * 1.1, b + n * 1.1, y + alto * .775, y + alto * .775 + .06, n, 'c_gris')
        c = (q[0] + q[2]) / 2
        self.caja(c + t * L * .2, t, 1.6, 1.1, y + alto, y + alto + 1., 'c_acero', 'cerca')
        self.brillo.append(([a, b, b + n * 5, a + n * 5], max(2, round(L / 5)), 2))
        return Polygon(q)

    def fachada(self, a, b, alto, color, d, donde, ancho):
        """Pared lisa delante de un edificio que ya estaba, con su nombre arriba. Mira hacia la izquierda de a-b."""
        a, b = np.array(a, float), np.array(b, float)
        t, L, h = cruz(b - a), np.hypot(*(b - a)), self.alto(a, b)
        n, y = np.array([-t[1], t[0]]), float(np.nanmax(h))
        k = max(1, round(L / 5))
        for i in range(k):
            p, q = a + (b - a) * i / k, a + (b - a) * (i + 1) / k
            self.pared(p, q, float(np.nanmin(h)) - .5, y + alto, n, 'c_' + color)
            self.pared(p + t * .06, q, y + alto * .52, y + alto * .52 + .05, n, 'c_carbon', .01)
            self.pared(p, p + t * .05, y, y + alto, n, 'c_carbon', .01)
        for p, m in ((a, -t), (b, t)):
            self.pared(p, p - n * .5, float(np.nanmin(h)) - .5, y + alto, m, 'c_' + color)
        self.tapa([a, b, b - n * .5, a - n * .5], y + alto, 'c_gris')
        self.pared(a, b, y, y + 3.2, n, 'c_vidrio', .02)
        u0, v0, u1, v1 = self.S[d]
        c = a + (b - a) * donde
        self.pared(c - t * ancho / 2, c + t * ancho / 2, y + alto - .5 - ancho * (v1 - v0) / (u1 - u0), y + alto - .5, n, d, .08, luz=True)

    def muro(self, linea, alto, color):
        P = np.array(linea, float)
        for a, b in zip(P[:-1], P[1:]):
            L = np.hypot(*(b - a))
            t, k = cruz(b - a), max(1, round(L / 6))
            n = np.array([-t[1], t[0]])
            q = [a + (b - a) * i / k for i in range(k + 1)]
            h = self.alto(*q)
            for i in range(k):
                y0, y1 = min(h[i:i + 2]) - .6, max(h[i:i + 2]) + alto
                for s in (1, -1):
                    self.pared(q[i], q[i + 1], y0, y1, s * n, 'c_' + color, .1)
                    self.pared(q[i] if s < 0 else q[i + 1], (q[i] if s < 0 else q[i + 1]) + n * .1, y0, y1, s * t, 'c_' + color)
                self.tapa([q[i] - n * .14, q[i + 1] - n * .14, q[i + 1] + n * .14, q[i] + n * .14], y1, 'c_gris')
                self.muro_choque(q[i], q[i + 1], y0, y1)

    def jardinera(self, g, azar):
        g = shapely.geometry.polygon.orient(Polygon(g), 1)
        P = shapely.get_coordinates(g)[:-1]
        d = shapely.get_coordinates(shapely.geometry.polygon.orient(g.buffer(-.18, join_style=2), 1))[:-1]
        cen = np.array(g.centroid.coords[0])
        h = self.alto(*P)
        y = float(np.nanmax(h)) + .2
        for i in range(len(P)):
            a, b = P[i], P[(i + 1) % len(P)]
            n = np.array([(b - a)[1], -(b - a)[0]])
            k = max(1, round(np.hypot(*n) / 2.6))
            for j in range(k):
                p, r = a + (b - a) * j / k, a + (b - a) * (j + 1) / k
                self.pared(p, r, y - .28, y, n, 'bordillo')
                self.pared(p, r, min(h) - .3, y - .28, n, 'c_concreto')
            self.muro_choque(a, b, y - .8, y + .05)
        self.tapa_poli(g, y - .04, 'c_concreto')
        self.pisos.append((g.buffer(-.18, join_style=2), lambda x, z: np.full(np.shape(x), y + .02), 'prado', 4., 9.))
        # matas: bloques irregulares de follaje
        x0, z0, x1, z1 = g.bounds
        for _ in range(int(g.area * 1.1) + 2):
            p = np.array([azar.uniform(x0, x1), azar.uniform(z0, z1)])
            if not g.buffer(-.6).contains(Point(p)):
                continue
            r, al, u = azar.uniform(.45, .8), azar.uniform(.45, .85), cruz(azar.normal(size=2))
            w = np.array([-u[1], u[0]])
            q = [p - u * r - w * r * .8, p + u * r - w * r * .8, p + u * r + w * r * .8, p - u * r + w * r * .8]
            e = [p + (k_ - p) * .68 for k_ in q]
            for i in range(4):
                a, b, c, f = q[i], q[(i + 1) % 4], e[(i + 1) % 4], e[i]
                n = (a + b) / 2 - p
                self.Z.cara([[f[0], y + al, f[1]], [c[0], y + al, c[1]], [b[0], y, b[1]], [a[0], y, a[1]]], [[0, 0], [r * .7, 0], [r, al * .6], [0, al * .6]], [n[0], .6, n[1]], 'seto', 'medio')
            self.Z.cara([[k_[0], y + al, k_[1]] for k_ in e], [[0, 0], [r, 0], [r, r], [0, r]], [0, 1, 0], 'seto', 'medio')

    def tapa_poli(self, g, y, dibujo):
        for t in triangulos(g):
            self.tapa([*t, t[2]], y, dibujo)

    def letrero(self, d, x, z, alto, via, ancho=None):
        p, t = np.array([x, z]), cruz(via)
        w = np.array([-t[1], t[0]])
        u0, v0, u1, v1 = self.S[d]
        h = alto * (.45 if alto > 6 else .72) if ancho is None else ancho * (v1 - v0) / (u1 - u0)
        ancho = ancho or h * (u1 - u0) / (v1 - v0)
        y = float(np.nanmin(self.alto(p))) - .3
        for s in ((-.38, .38) if alto < 8 or ancho > 5 else (0,)):
            self.caja(p + w * s * ancho, t, .16, .16, y, y + alto + .3 - h * .1, 'c_gris_osc', 'medio')
            self.poste_choque(p + w * s * ancho, .15, y, y + alto)
        self.caja(p, w, ancho, .24, y + alto + .3 - h, y + alto + .3, 'c_blanco', 'medio')
        for s in (1, -1):
            self.pared(p - w * ancho / 2, p + w * ancho / 2, y + alto + .3 - h, y + alto + .3, s * t, d, .14, luz=True)

    def pinta(self, d, x, z, hacia, largo, ancho, sobre):
        p, t = np.array([x, z]), cruz(hacia)
        w = np.array([-t[1], t[0]])
        q = [p + t * largo / 2 - w * ancho / 2, p + t * largo / 2 + w * ancho / 2, p - t * largo / 2 + w * ancho / 2, p - t * largo / 2 - w * ancho / 2]
        if not sobre.contains(Polygon(q)):
            return False
        n = 4
        L = [(q[0] + (q[3] - q[0]) * i / n, q[1] + (q[2] - q[1]) * i / n) for i in range(n + 1)]
        h = self.alto(*[p for par in L for p in par]).reshape(-1, 2)
        if np.isnan(h).any():
            return False
        for i in range(n):
            self.cuadro([[a[0], y + ALZA + .04, a[1]] for a, y in ((L[i][0], h[i][0]), (L[i][1], h[i][1]), (L[i + 1][1], h[i + 1][1]), (L[i + 1][0], h[i + 1][0]))], [0, 1, 0], d, 'cerca',
                        (0, i / n, 1, (i + 1) / n))
        return True


ALZA = .05   # el piso nuevo va por encima del suelo que ya estaba


def triangulos(g):
    out = []
    for p in partes(g):
        for t in shapely.constrained_delaunay_triangles(p).geoms:
            q = shapely.get_coordinates(t)[:3]
            a, b = q[1] - q[0], q[2] - q[0]
            if abs(a[0] * b[1] - a[1] * b[0]) > 2e-3:
                out.append(q)
    return out


def culatas(K, techos, muros, abierto):
    """Las casas pegadas no traen pared entre ellas: al quitar una, a su vecina se le pone la que falta, lisa."""
    grupo = collections.defaultdict(list)
    for t, y in techos:
        grupo[round(y / .4)].append((Polygon(t).buffer(.03), y))
    seg = [(LineString([t[np.argmin(t @ cruz([-n[1], n[0]]))], t[np.argmax(t @ cruz([-n[1], n[0]]))]]), n) for t, n in muros]
    arbol, hechas = shapely.STRtree([q for q, _ in seg]), 0
    todos = [(q, y) for L in grupo.values() for q, y in L]
    for L in grupo.values():
        y = min(v for _, v in L)
        for g in partes(unir([q for q, _ in L]).simplify(.1)):
            if g.area < 12 or g.distance(abierto) > 3:
                continue
            P = shapely.get_coordinates(shapely.geometry.polygon.orient(g, 1).exterior)
            for a, b in zip(P[:-1], P[1:]):
                l, c = np.hypot(*(b - a)), (a + b) / 2
                n = np.array([(b - a)[1], -(b - a)[0]]) / max(l, 1e-6)
                if l < 1.5 or not abierto.contains(Point(c + n * 1.8)):
                    continue
                if any(v > y - 1 and q.contains(Point(c + n * .6)) for q, v in todos):
                    continue
                if any(seg[i][1] @ n > .9 for i in arbol.query(Point(c), 'dwithin', distance=1.1)):
                    continue
                h = K.alto(a - n * .3, b - n * .3)
                if np.isnan(h).any() or y - h.max() < 2:
                    continue
                y0, e = float(h.min()) - .6, -n * .12
                K.Z.cara([[*(a + e)[:1], y, (a + e)[1]], [(b + e)[0], y, (b + e)[1]], [(b + e)[0], y0, (b + e)[1]], [(a + e)[0], y0, (a + e)[1]]],
                         [[0, 0], [l / 4, 0], [l / 4, (y - y0) / 4], [0, (y - y0) / 4]], [n[0], 0, n[1]], 'panete', 'medio')
                K.muro_choque(a, b, y0, y)
                hechas += 1
    return hechas


def recorta(m, f, pedazos):
    """Parte de un triangulo de m que queda por fuera del lote, con su altura y su textura."""
    if not pedazos:
        return None
    q = np.array(pedazos).reshape(-1, 2)
    p = m['p'][f]
    M = np.vstack([p[:, [0, 2]].T, [1, 1, 1]])
    w = np.linalg.solve(M, np.vstack([q.T, np.ones(len(q))])).T
    F = np.arange(len(q)).reshape(-1, 3)
    a, b = q[F[:, 1]] - q[F[:, 0]], q[F[:, 2]] - q[F[:, 0]]
    F[a[:, 0] * b[:, 1] - a[:, 1] * b[:, 0] > 0] = F[a[:, 0] * b[:, 1] - a[:, 1] * b[:, 0] > 0][:, ::-1]    # hacia arriba
    return dict(t=m['t'], k=m['k'], r=m['r'], p=w @ p, n=np.repeat(m['n'][f[:1]], len(q), 0), uv=w @ m['uv'][f], l=np.full(len(q), m['l'][f[0]]), f=F)


def malla_piso(g, y, capa, metros, paso):
    """Piso que sigue el suelo, en triangulos de unos `paso` metros. Cada celda de 256 m, su malla."""
    x0, z0, x1, z1 = g.bounds
    P = []
    for i in np.arange(np.floor(x0 / paso), np.ceil(x1 / paso)):
        for j in np.arange(np.floor(z0 / paso), np.ceil(z1 / paso)):
            c = shapely.box(i * paso, j * paso, (i + 1) * paso, (j + 1) * paso).intersection(g)
            if not c.is_empty:
                P += triangulos(c)
    if not P:
        return []
    P = np.array(P)
    v = P.reshape(-1, 2)
    h = np.asarray(y(v[:, 0], v[:, 1]), float)
    h = np.where(np.isnan(h), np.nanmedian(h), h)
    T = np.dstack([v[:, 0], h, v[:, 1]]).reshape(-1, 3, 3)
    n = np.cross(T[:, 1] - T[:, 0], T[:, 2] - T[:, 0])
    T[n[:, 1] < 0] = T[n[:, 1] < 0][:, ::-1]
    n = np.abs(n) * 0 + np.where(n[:, 1:2] < 0, -n, n)
    n /= np.linalg.norm(n, axis=1)[:, None]
    out = []
    cel = np.floor(T.mean(1)[:, [0, 2]] / 256).astype(int)
    for k in np.unique(cel, axis=0):
        t = T[(cel == k).all(1)]
        m = n[(cel == k).all(1)]
        p = t.reshape(-1, 3)
        uv = p[:, [0, 2]] / metros
        out.append(dict(t='suelo', k='a', r=None, p=p, n=np.round(np.repeat(m, 3, 0) * 127).astype(int), uv=uv - np.floor(uv.min(0)), l=np.full(len(p), capa), f=np.arange(len(p)).reshape(-1, 3)))
    return out


def mueve(e, dx, dz):
    """La misma estacion en los metros de otra zona."""
    def f(o):
        return [f(v) for v in o] if o and isinstance(o[0], (list, tuple)) else [o[0] + dx, o[1] + dz, *o[2:]]
    e = dict(e)
    for k in ('marquesinas', 'lote', 'jardin', 'totem', 'via', 'valla', 'quita'):
        if e.get(k):
            e[k] = f(e[k])
    e['tiendas'] = [dict(t, f=f(t['f'])) for t in e['tiendas']]
    e['muros'] = [[f(m[0]), *m[1:]] for m in e.get('muros', [])]
    for k in ('pintura', 'letrero'):
        e[k] = [[p[0], p[1] + dx, p[2] + dz, *p[3:]] for p in e.get(k, [])]
    return e


def estacion(e, mallas, R, sitio, azar, cuenta):
    """Quita lo que hay en el lote y devuelve mallas y choques nuevos, y donde no puede haber arboles."""
    C = np.array([np.mean(m, 0) for m in e['marquesinas']])
    via = np.array(e['via'])
    lote = Polygon(e['lote']).buffer(0) if e.get('lote') else Polygon()
    techos = unir([Polygon(m).buffer(1.2, join_style=2) for m in e['marquesinas']])
    ocupa = [Polygon(m) for m in e['marquesinas']]
    for t in e['tiendas']:
        a, b = np.array(t['f'], float)
        n = np.array([-(b - a)[1], (b - a)[0]]) / np.hypot(*(b - a))
        n = n if n @ (C[0] - (a + b) / 2) * t.get('mira', 1) < 0 else -n
        ocupa.append(Polygon([a, b, b + n * t['fondo'], a + n * t['fondo']]).buffer(.6, join_style=2))
    if e.get('quita'):
        fuera = unir([Polygon(e['quita']), techos, *ocupa])
    elif e.get('conserva'):
        fuera = unir([techos.buffer(1.5), *ocupa])
    else:
        fuera = unir([lote.buffer(.6), techos, *ocupa])
    if e.get('limpia'):
        fuera = fuera.union(Polygon(e['limpia']))
    shapely.prepare(fuera)
    casas, techos_, muros_, reves = [], [], [], []
    for m in mallas:
        if m['t'] not in ('medio', 'cerca', 'luz') or not len(m['f']):
            continue
        T = m['p'][m['f']][:, :, [0, 2]]
        cerca = np.flatnonzero((np.abs(T.mean(1) - C[0]) < 80).all(1))
        if not len(cerca):
            continue
        dentro = shapely.contains_xy(fuera, T[cerca].reshape(-1, 2)).reshape(-1, 3).all(1)
        if m['k'] == 'a':    # el seto del lindero sale entero
            dentro |= (m['l'][m['f'][cerca, 0]] == R['a'].index('seto')) & shapely.contains_xy(fuera.buffer(3.5), T[cerca].reshape(-1, 2)).reshape(-1, 3).all(1)
        k = cerca[dentro]
        if len(k):
            m['f'] = m['f'].copy()
            m['f'][k] = m['f'][k][:, :1]
            m['toca'] = True
            cuenta['triangulos quitados'] += len(k)
        q = cerca[~dentro]
        if m['t'] == 'medio' and m['k'] in ('a', 'b', 'h'):
            v = m['p'][m['f'][q]]
            n = np.cross(v[:, 1] - v[:, 0], v[:, 2] - v[:, 0])
            s = (np.abs(n[:, 1]) > .5 * np.linalg.norm(n, axis=1)) & (np.linalg.norm(n, axis=1) > 6)
            casas += list(shapely.polygons(v[s][:, :, [0, 2]]))
            techos_ += [(t[:, [0, 2]], t[:, 1].min()) for t in v[s & (n[:, 1] > 0)]]
            w = (np.abs(n[:, 1]) < .1 * np.linalg.norm(n, axis=1)) & (np.linalg.norm(n, axis=1) > .5)
            cerca_v = np.flatnonzero(w)[shapely.dwithin(shapely.points(v[w].mean(1)[:, [0, 2]]), fuera, 25)]
            if len(cerca_v):    # con el lote abierto se ven por dentro: se les pone el otro lado
                i = m['f'][q[cerca_v]][:, ::-1].ravel()
                reves.append(dict(t='medio', k=m['k'], r=m['r'], p=m['p'][i], n=-m['n'][i], uv=m['uv'][i], l=m['l'][i], f=np.arange(len(i)).reshape(-1, 3)))
            muros_ += [(t[:, [0, 2]], cruz(k_[[0, 2]])) for t, k_ in zip(v[w], n[w])]
    # las entradas pintadas sobre el suelo quedan debajo del piso nuevo
    cortes_ = []
    if not lote.is_empty:
        for m in mallas:
            if m['t'] == 'marca' and len(m['f']) and m['k'] in ('a', 'bordes'):
                T = shapely.polygons(m['p'][m['f']][:, :, [0, 2]])
                k = np.flatnonzero(shapely.is_valid(T) & (shapely.area(T) > 1e-4) & shapely.intersects(T, lote))
                for i in k:
                    resto = T[i].difference(lote)
                    if not resto.is_empty:
                        cortes_.append(recorta(m, m['f'][i], triangulos(resto)))
                if len(k):
                    m['f'] = m['f'].copy()
                    m['f'][k] = m['f'][k][:, :1]
    y = Suelo(mallas, R, C[0])
    K = Kit(R, sitio, y, e['marca'])
    K.brillo = []
    cuenta['culatas'] += culatas(K, techos_, muros_, unir([fuera, lote]))
    casas = unir([q.buffer(.02) for q in casas]).buffer(-1.7).buffer(1.7) if casas else Polygon()   # sin escaleras ni rampas de puente
    libre = lote.difference(y.via).difference(casas)
    jar = [Polygon(j) for j in e.get('jardin', [])]
    if not lote.is_empty:
        piso = unir(partes(libre.buffer(-.05).buffer(.05)))
        K.pisos.append((piso, lambda x, z: y(x, z) + ALZA, 'patio', 6., 2.))
    else:
        piso = Polygon()
    marcos = [K.marquesina(m, bool(e.get('puntos'))) for m in e['marquesinas']]
    if e.get('totem'):
        p = np.array(e['totem'][:2])
        while not e.get('quita') and y.calzada.distance(Point(p)) < 1.7:    # nunca sobre la calzada
            p = p + cruz(C[0] - p) * .25
        K.totem(*p, e['totem'][2], via[2:4])
    for t in e['tiendas']:
        K.tienda(t['f'], t['fondo'], t['d'], t['alto'], C[0], t.get('mira', 1), t.get('techo', 'cubierta'))
    for f in e.get('fachadas', []):
        K.fachada(*f)
    for m in e.get('muros', []):
        K.muro(*m)
    for j in e.get('jardin', []):
        K.jardinera(j, azar)
    for q in e.get('letrero', []):
        K.letrero(q[0], q[1], q[2], q[3], via[2:4])
    if e.get('valla'):
        K.letrero('valla', *e['valla'], 11., via[2:4], 8.)
    # pintura: flechas a los dos lados de las islas y lo que diga la tabla
    sobre = lote.difference(unir([*jar, *ocupa[len(C):], Polygon()])) if not lote.is_empty else techos.buffer(4)
    for c, u, v, L, W, _ in marcos:
        lado = 2.6 if W < 9.4 else 0.
        for s in (1, -1):
            for r in ((-1, 1) if lado else (0,)):
                cuenta['pinturas'] += K.pinta('flecha', *(c + s * u * (L / 2 + 2.2) + r * v * lado), u if r >= 0 else -u, 2.6, .95, sobre)
    for q in e.get('pintura', []):
        cuenta['pinturas'] += K.pinta(q[0], q[1], q[2], [-via[3], via[2]], 1.5, 6., lote.union(y.via))
    # luz sobre el piso
    for g, a, b in K.brillo:
        g = np.array(g)
        w = lambda i, j: g[0] + (g[1] - g[0]) * i / a + (g[3] - g[0]) * j / b
        P = np.array([[w(i, j) for j in range(b + 1)] for i in range(a + 1)])
        H = y(P[..., 0].ravel(), P[..., 1].ravel()).reshape(a + 1, b + 1)
        H = np.where(np.isnan(H), np.nanmedian(H), H) + ALZA + .04
        for i in range(a):
            for j in range(b):
                q = [(i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1)]
                K.cuadro([[P[k][0], H[k], P[k][1]] for k in q], [0, 1, 0], 'brillo', corte=(i / a, j / b, (i + 1) / a, (j + 1) / b), luz=True, base=False)
    nuevas = [q for q in cortes_ if q] + reves + [m for L in K.Z.mallas().values() for m in L]
    for g, h, capa, metros, paso in K.pisos:
        if not g.is_empty:
            nuevas += malla_piso(g, h, R['a'].index(capa), metros, paso)
    cuenta['estaciones'] += 1
    cerca_ = [round(d, 2) for q in K.Z.choques if (d := y.calzada.distance(Point(q[:2]) if q[6] == 3 else LineString([q[:2], q[2:4]]))) < 1.]
    if cerca_:
        print('  choques a menos de 1 m de la calzada', e['id'], cerca_)
    return nuevas, K.Z.choques, fuera, unir([sobre, techos.buffer(1.5), *ocupa]) if not lote.is_empty else unir([techos.buffer(1.5), *ocupa])


def tabla(ruta, n):
    return np.frombuffer(gzip.decompress(ruta.read_bytes()), '<i4').reshape(n, -1).T.copy()


def escribe(ruta, T):
    ruta.write_bytes(gzip.compress(T.astype('<i4').T.tobytes(), 9, mtime=0))


def dibujos():
    im, luz, sitio = tex.atlas()
    im.save(PISTA / 'estaciones.webp', quality=86, method=6, exact=True)
    v = Image.open(PISTA / 'luces1.webp').convert('RGB')
    h = Image.new('RGB', (4096, max(v.height, ((LUZ0 + 3 - 64) // 8 + 1) * 512)))
    h.paste(v)
    a = np.asarray(luz)
    for i in range(4):
        k = LUZ0 + i - 64
        h.paste(Image.fromarray(a[i // 2 * 512:i // 2 * 512 + 512, i % 2 * 512:i % 2 * 512 + 512]), (k % 8 * 512, k // 8 * 512))
    h.save(PISTA / 'luces1.webp', quality=90, method=6)
    js = JS.read_text('utf8')
    m = re.search(r'export const sheets=(\{.*\})\n', js)
    R = json.loads(m[1])
    for i, n in enumerate(NOMBRES):
        assert R['l'][LUZ0 + i] in ('', n), 'capa de luces ocupada'
        R['l'][LUZ0 + i] = n
    JS.write_text(js.replace(m[1], json.dumps(R, separators=(',', ':'), ensure_ascii=False)), 'utf8')
    return sitio


def principal():
    sitio = dibujos()
    if 'dibujos' in sys.argv:
        return
    R, D, cuenta = hojas(True), json.loads((AQUI / 'datos/estaciones.json').read_text('utf8')), collections.Counter()
    zonas = collections.defaultdict(list)
    for e in D:
        zonas[e['zona']].append(e)
        for z, dx, dz in e.get('copias', []):
            zonas[z].append(mueve(e, dx, dz))
    solo = [a for a in sys.argv[1:] if a in zonas] or zonas
    for z in solo:
        dir_, azar = PUB / CARPETA.get(z, z), np.random.default_rng(7)
        nombre = (lambda i, j: 'z%d' % j) if z == 'pista' else (lambda i, j: 'z-%d_%d' % (i, j))
        choques, fueras, sin = [], [], []
        abiertos = {}
        for e in zonas[z]:
            c = np.mean(e['marquesinas'][0], 0)
            # la avenida reparte sus piezas por franjas; las demas zonas, por cuadros de 1024 m
            q = {nombre(int(np.floor((c[0] + a) / 1024)), int(np.floor((c[1] + b) / 1024))) for a in (-60, 60) for b in (-60, 60)}
            for f in q:
                if f not in abiertos and (dir_ / (f + '.bin')).exists():
                    abiertos[f] = lee(dir_ / (f + '.bin'))
            nuevas, ch, fuera, sobre = estacion(e, [m for f in q if f in abiertos for m in abiertos[f]], R, sitio, azar, cuenta)
            choques += ch
            fueras.append(fuera)
            sin.append(sobre)
            grupo = collections.defaultdict(list)
            for m in nuevas:
                g = (m['p'].min(0) + m['p'].max(0)) / 2
                grupo[nombre(int(np.floor(g[0] / 1024)), int(np.floor(g[2] / 1024)))].append(m)
            for f, L in grupo.items():
                abiertos[f] = une(abiertos[f], L)
            cuenta['triangulos nuevos'] += sum(len(m['f']) for m in nuevas)
        for f, mallas in abiertos.items():
            guarda(dir_ / (f + '.bin'), mallas)
        T = tabla(dir_ / 'choques.bin', 8)
        X = T / 100.
        F = unir(fueras)
        poste = T[:, 6] == 3
        s = shapely.contains_xy(F, X[:, 0], X[:, 1]) & (poste | shapely.contains_xy(F, X[:, 2], X[:, 3])) & (T[:, 5] > T[:, 4])
        T[s, 4:6] = 0
        T[s & ~poste, 2:4] = T[s & ~poste, :2]
        T[s & poste, 2] = 0
        q = np.array(choques, float)
        q[:, 4:6] -= 2000
        q[:, :6] = np.round(q[:, :6] * 100)
        escribe(dir_ / 'choques.bin', np.vstack([T, q.astype(int)]))
        G = tabla(dir_ / 'arboles.bin', 6)
        s = shapely.contains_xy(unir(sin), G[:, 0] / 10., G[:, 1] / 10.) & (G[:, 3] > 0)
        G[s, 3] = -np.abs(G[s, 3])   # con alto negativo el juego no los siembra
        escribe(dir_ / 'arboles.bin', G)
        cuenta['choques nuevos'] += len(q)
        cuenta['arboles quitados'] += int(s.sum())
        print(z, len(zonas[z]), dict(cuenta), flush=True)


if __name__ == '__main__':
    principal()
