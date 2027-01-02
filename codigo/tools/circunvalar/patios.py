"""La via de la Calle 92 a Patios como en las fotos: piso frente a las casas, muros, setos, reductores pintados, puente peatonal y paradero.

Uso, desde codigo/ y una sola vez sobre el mapa anterior:
  python3 tools/circunvalar/patios.py vias.json
La tabla se lleno a ojo con una foto cada 60 m, asi que cada tramo puede correrse unos 15 m. Los metros son los de CAL en vias.json, desde la
Calle 92. D es el costado derecho bajando a Bogota e I el izquierdo; las distancias salen del borde de la calzada. El piso sigue el terreno y para
donde empieza una casa o una pendiente. Todo va al final de los archivos de cerros/, y los arboles que estorban quedan con alto negativo, sin cambiar de numero.
"""
import collections
import json
import sys

import numpy as np
from scipy.ndimage import median_filter
from scipy.spatial import cKDTree

import ronda
from bordes import Piezas, alza, guarda, lee, muro, suave
from frentes import machones, reja, seto
from mundo import CERROS, Escena, hojas, une

# de, a, costado, ancho mayor, textura
PISOS = [
    (5640, 5868, 'D', 5, 'patio'), (5560, 5640, 'D', 6, 'patio'), (5478, 5560, 'D', 5, 'patio'), (5735, 5810, 'I', 3, 'patio'),
    (5690, 5735, 'I', 3, 'grava'), (5400, 5440, 'D', 5, 'patio'), (5310, 5400, 'D', 4, 'grava'),
    (5195, 5290, 'I', 5, 'patio'), (5205, 5235, 'D', 4, 'grava'), (4970, 5000, 'I', 4, 'grava'), (4845, 4865, 'D', 4, 'grava'),
    (4520, 4600, 'D', 6, 'patio'), (4655, 4690, 'D', 2.4, 'grava'), (4470, 4520, 'D', 3, 'patio'), (4440, 4535, 'I', 6, 'grava'),
    (4396, 4460, 'D', 9, 'i_qanden'), (4285, 4335, 'D', 6, 'grava'), (4150, 4230, 'D', 5, 'patio'), (4150, 4232, 'I', 4, 'patio'),
    (4060, 4105, 'I', 3, 'patio'), (3945, 4045, 'I', 4, 'patio'), (3995, 4025, 'D', 2.4, 'patio'), (3690, 3765, 'I', 7, 'patio'),
    (3640, 3770, 'D', 7, 'patio'), (3500, 3565, 'D', 8, 'grava'), (3440, 3500, 'D', 3, 'patio'), (3330, 3440, 'D', 7, 'patio'),
    (3330, 3400, 'I', 3, 'patio'), (3395, 3425, 'I', 2, 'grava'), (2915, 2965, 'D', 8, 'patio'), (2625, 2805, 'D', 6, 'grava'),
    (2590, 2680, 'I', 3, 'patio'), (2480, 2575, 'I', 7, 'grava'), (1365, 1462, 'D', 9, 'grava'),
]
# de, a, costado, distancia, alto, textura, y lo que lleva encima
MUROS = [
    (3958, 3994, 'D', 2.7, 2.3, 'ladrillo_tag', {}), (3994, 4028, 'D', 3.2, 2.5, 'ladrillo_tag', {}), (4028, 4108, 'D', 2.7, 2.3, 'ladrillo_tag', {}),
    (3788, 3876, 'D', 2.3, 1.8, 'piedra', dict(encima=('concertina', .5))),
    (5426, 5476, 'D', 2.4, 2.2, 'lad_claro', dict(machon=1)),
    (4772, 4822, 'I', 1.7, 1.8, 'piedra', dict(encima=('reja_negra', 1.4))),
    (3368, 3392, 'I', 1.4, 1.7, 'i_qpiedra', dict(encima=('reja', 1.2))),
    (2700, 2742, 'I', 1.6, 2.7, 'ladrillo_tag', {}),
]
SETOS = [(5122, 5178, 'I', 1.6, 1.7, .8), (3565, 3625, 'I', 2.2, 2, 1)]
MALLAS = [(6272, 6312, 'D', 1.6, 9), (6345, 6400, 'D', 1.6, 7)]   # taludes con malla verde: de donde a donde sube
# Reductores: metro de la primera franja que pisa quien baja y cuantas van, cada 2,2 m
FRANJAS = [(473, 9), (722, 9), (1134, 10), (1598, 10), (3246, 10), (4856, 12), (5163, 9)]
PUENTE, PARADERO = 4464, (4418, 4430)
PLAZOLETA = (4394, 4452, 'D', 5.5, 9.)   # de, a, costado, hasta donde es plana y donde vuelve al terreno
MOJON = {'blanco': 0, 'amarillo': 2, 'oscuro': 4, 'gris': 5, 'verde': 8, 'metal': 12, 'negro': 14}   # franjas de pal_ext


class Via:
    def __init__(self, vias, nombre='CAL', hasta=1e9):
        self.nombre = nombre
        V = np.array(json.load(open(vias))[nombre])
        V = V[V[:, 0] <= hasta]
        self.s, self.x, self.y, self.z, self.h = V[:, 0], V[:, 1], V[:, 2], V[:, 3], np.unwrap(V[:, 4])
        P, N = {'suelo': [], 'medio': []}, {'suelo': [], 'medio': []}
        R, self.R = hojas(True), hojas(True)
        self.archivos = []
        for f in sorted(CERROS.glob('z-*_*.bin')):
            lo = np.array([int(i) for i in f.stem[2:].split('_')]) * 1024
            if not ((self.x > lo[0] - 40) & (self.x < lo[0] + 1064) & (self.z > lo[1] - 40) & (self.z < lo[1] + 1064)).any():
                continue
            self.archivos.append(f)
            for m in lee(f):
                if m['t'] == 'suelo' or m['t'] == 'medio' and m['k'] in 'ab':
                    P[m['t']].append(m['p'][m['f']].reshape(-1, 3))
                    N[m['t']] += [R[m['k']][k] if m['k'] in R and m['k'] in 'ab' else 'foto' for k in m['l'][m['f'][:, 0]]]
        self.E = {k: Escena(np.vstack(p), np.arange(sum(map(len, p))).reshape(-1, 3)) for k, p in P.items()}
        self.N = {k: np.array(n) for k, n in N.items()}

        # El borde de verdad: donde se acaba la calzada pintada en el mapa, con su sardinel.
        q = np.arange(3, 11, .1)
        S, Q = np.meshgrid(self.s, q, indexing='ij')
        self.borde = {}
        for signo in (-1, 1):
            n = self.suelo(S, Q * signo)[1].astype(str)
            via = np.char.startswith(n, 'losa') | np.char.startswith(n, 'asfalto') | (n == 'concreto')
            self.borde[signo] = median_filter(np.where(via.all(1), 11, q[(~via).argmax(1)]), 5)

    def b(self, s, signo):
        return np.interp(s, self.s, self.borde[signo])

    def en(self, s, q):
        """Punto a q metros del eje: a la derecha de quien baja si es negativo."""
        h = np.interp(s, self.s, self.h)
        return np.interp(s, self.s, self.x) + q * np.cos(h), np.interp(s, self.s, self.y), np.interp(s, self.s, self.z) + q * np.sin(h)

    def suelo(self, s, q, que='suelo'):
        s, q = np.broadcast_arrays(np.asarray(s, float), np.asarray(q, float))
        x, y, z = self.en(s.ravel(), q.ravel())
        f, t = self.E[que].rayo(np.c_[x + .002, y + 30, z + .003], np.tile([0, -1., 0], (len(x), 1)))
        alto = np.where(f >= 0, y + 30 - t, np.nan).reshape(s.shape)
        return np.stack([x.reshape(s.shape), alto, z.reshape(s.shape)], -1), np.where(f >= 0, self.N[que][f], '').reshape(s.shape)

    def encima(self, s, b, d, signo, r, salto=.5):
        """El terreno tiene lomos entre punto y punto: manda el mas alto de alrededor, para que no asome."""
        P, _ = self.suelo(s, (b + d) * signo)
        Y = np.stack([self.suelo(s + c, (b + np.where(d < .6, d, d + e)) * signo)[0][..., 1] for c in (-r, 0, r) for e in (-r, 0, r)])
        Y = np.where(np.abs(Y - P[..., 1]) < salto, Y, -1e9).max(0)
        P[..., 1] = np.where(np.isfinite(P[..., 1]), np.maximum(P[..., 1], Y), np.interp(s, self.s, self.y))
        return P

    def fachada(self, s, signo):
        """A que distancia del borde empieza la primera casa."""
        q = np.arange(.3, 14, .2)
        b = self.b(s, signo)
        S, Q = np.meshgrid(s, q, indexing='ij')
        P, n = self.suelo(S, (Q + b[:, None]) * signo, 'medio')
        y = np.interp(s, self.s, self.y)[:, None]
        hay = (P[..., 1] > y + 1) & ~np.isin(n, ['concreto', 'eternit', 'teja', 'corteza', 'pal_ext'])   # un alero no tapa el piso
        O, _ = self.suelo(s, (b + .1) * signo)
        lejos, _ = self.suelo(s, (b + 1.1) * signo)
        D = (lejos - O) * [1, 0, 1]
        D /= np.linalg.norm(D, axis=1)[:, None]
        # Una pared se ve de lado: rayos desde la via, a dos alturas.
        out = np.where(hay.any(1), q[hay.argmax(1)], 99.)
        for alto in (.8, 1.7):
            f, t = self.E['medio'].rayo(O * [1, 0, 1] + np.c_[y[:, 0] * 0, y[:, 0] + alto, y[:, 0] * 0], D)
            out = np.minimum(out, np.where(f >= 0, t + .1, 99))
        return out


def aplana(V, de, a, lado, plano, fin, tope=3):
    """Baja el terreno de una plazoleta a la altura del sardinel; hacia atras vuelve al talud."""
    signo, movidos = -1 if lado == 'D' else 1, 0
    for f in V.archivos:
        mallas, toca = lee(f), False
        for m in mallas:
            if m['t'] != 'suelo' and m['k'] != 'bordes':
                continue
            x, y, z = m['p'].T
            q = np.full(len(x), np.nan)
            s = q.copy()
            i = np.flatnonzero((V.s > de - 12) & (V.s < a + 12))
            cerca = np.flatnonzero((x > V.x[i].min() - 15) & (x < V.x[i].max() + 15) & (z > V.z[i].min() - 15) & (z < V.z[i].max() + 15))
            if not len(cerca):
                continue
            j = i[cKDTree(np.c_[V.x[i], V.z[i]]).query(np.c_[x[cerca], z[cerca]])[1]]
            dx, dz = x[cerca] - V.x[j], z[cerca] - V.z[j]
            h = V.h[j]
            s[cerca] = V.s[j] + np.sign(np.interp(V.s[j] + 1, V.s, V.x) * -np.sin(h) - V.x[j] * -np.sin(h)
                                        + (np.interp(V.s[j] + 1, V.s, V.z) - V.z[j]) * np.cos(h)) * (-dx * np.sin(h) + dz * np.cos(h))
            q[cerca] = (dx * np.cos(h) + dz * np.sin(h)) * signo
            with np.errstate(invalid='ignore'):
                d = q - np.interp(np.nan_to_num(s), V.s, V.borde[signo])
                w = np.clip((fin - d) / (fin - plano), 0, 1) * np.clip(np.minimum(s - de, a - s) / 5 + 1, 0, 1)
                w = np.where((d > .15) & np.isfinite(w), w * w * (3 - 2 * w), 0)
                meta = np.interp(np.nan_to_num(s), V.s, V.y) + .1
                w[~(np.abs(y - meta) < tope)] = 0
            m['p'][:, 1] += w * (meta - y)
            m['n'] = np.where(w[:, None] > .5, np.array([0, 127, 0]), m['n']).astype(m['n'].dtype)
            movidos += int((w > 0).sum())
            toca |= (w > 0).any()
        if toca:
            guarda(f, mallas)
    print('plazoleta: puntos de terreno movidos', movidos)


def piso(Z, V, de, a, lado, ancho, textura, azar):
    """Franja que sigue el terreno entre la calzada y la casa, con el filo de afuera disparejo."""
    signo, s = -1 if lado == 'D' else 1, np.arange(de, a + .1)
    b = V.b(s, signo)
    q = np.arange(0, ancho + .01, .5)
    S, Q = np.meshgrid(s, q, indexing='ij')
    G, n = V.suelo(S, (b[:, None] + Q) * signo)
    y = G[..., 1]
    via = np.char.startswith(n.astype(str), 'losa') | (n == 'concreto') | np.char.startswith(n.astype(str), 'asfalto')
    desde = np.array([q[(~v).argmax()] if (~v).any() else 99 for v in via])
    pend = np.abs(np.diff(y, axis=1, append=y[:, -1:])) / .5
    alto = np.abs(y - np.interp(s, V.s, V.y)[:, None])
    mal = (pend > .26) & (q > 1) | (alto > .22 + .13 * q) | ~np.isfinite(y)
    tope = np.where(mal.any(1), q[mal.argmax(1)], ancho)
    casa = V.fachada(s, signo)
    onda = np.interp(s, s[::3], azar.uniform(-.5, .15, len(s[::3])))
    hasta = np.where(casa < tope + 1.5, np.minimum(casa + .15, tope + 1.5), np.minimum(tope, ancho) + onda)   # llega a la pared
    hasta = np.minimum(hasta, median_filter(hasta, 5))
    fin = np.minimum(s - de, a - s)
    hasta = np.minimum(hasta, desde + 1.2 + fin * 1.2)
    bien = (hasta - desde > 1.3) & (desde < 2)
    hecho = 0
    for i in range(len(s) - 1):
        if not (bien[i] and bien[i + 1]):
            continue
        k = max(2, int(np.ceil(max(hasta[i] - desde[i], hasta[i + 1] - desde[i + 1]) / 1.)) + 1)
        fila = []
        for j in (i, i + 1):
            d = np.linspace(max(desde[j] - .25, .0), hasta[j], k)
            P = V.encima(np.full(k, s[j]), b[j], d, signo, .5)
            P[:, 1] += np.minimum(.04, .01 + d * .06)
            fila.append((d, P))
        (d0, P0), (d1, P1) = fila
        L = {'grava': 4, 'i_qanden': 3}.get(textura, 5)
        for j in range(k - 1):
            Z.cara([P0[j], P1[j], P1[j + 1], P0[j + 1]], [[s[i] / L, d0[j] / L], [s[i + 1] / L, d1[j] / L], [s[i + 1] / L, d1[j + 1] / L], [s[i] / L, d0[j + 1] / L]],
                   [0, 1, 0], textura, 'suelo')
        hecho += 1
    return hecho, (s, b, desde, np.where(bien, hasta, 0), signo)


def linea(V, de, a, lado, d):
    signo, s = -1 if lado == 'D' else 1, np.arange(de, a + .1, 2.)
    b = V.b(s, signo)
    P, _ = V.suelo(s, (b + d) * signo)
    casa = V.fachada(s, signo)
    P[:, 1] = suave(np.where(np.isfinite(P[:, 1]), P[:, 1], np.interp(s, V.s, V.y)), 3)
    dentro, _ = V.suelo(s, (b + d - 1) * signo)
    n = (dentro - P) * [1, 0, 1]
    return s, P, n / np.linalg.norm(n, axis=1)[:, None], casa > d + .3


def pintado(Z, P, n, s, alto, textura):
    """Muro con las letras de la hoja al alcance de la mano: la foto de 16 x 8 m se apoya en el piso."""
    antes = {k: len(c) for k, c in Z.caras.items()}
    muro(Z, P, n, s, alto, textura)
    k, capa = Z.capa[textura]
    for clave, caras in Z.caras.items():
        for i in range(antes.get(clave, 0), len(caras)):
            q, uv, g, c = caras[i]
            if c == capa and clave[2] == k:
                pie = np.interp(q[:, 0] * 0 + q[:, 1], [q[:, 1].min(), q[:, 1].max()], [0, 1])
                u = uv[:, 0] - np.floor(uv[:, 0].min())
                w = 1.05 - np.where(pie > .5, alto + .4, 0) / 8
                caras[i] = (q, np.c_[u, w], g, c)


def seguidos(ok, minimo=4):
    corte = np.flatnonzero(np.diff(np.r_[False, ok, False].astype(int)))
    return [slice(p, q) for p, q in zip(corte[::2], corte[1::2]) if q - p >= minimo]


def barra(Z, A, B, grueso, color, tipo='cerca'):
    """Perfil cuadrado de A a B, de un color de pal_ext."""
    A, B, u = np.array(A, float), np.array(B, float), (MOJON[color] + .5) / 16
    t = (B - A) / np.linalg.norm(B - A)
    e = np.cross(t, [0, 1., 0] if abs(t[1]) < .9 else [1., 0, 0])
    e *= grueso / 2 / np.linalg.norm(e)
    g = np.cross(t, e)
    for o, w in ((e, g), (-e, g), (g, e), (-g, e)):
        Z.cara([A + o - w, B + o - w, B + o + w, A + o + w], [[u, .2], [u, .8], [u, .8], [u, .2]], o, 'pal_ext', tipo)


def tapa(Z, q, n, color, tipo='medio'):
    u = (MOJON[color] + .5) / 16
    Z.cara(q, [[u, .2], [u, .8], [u, .8], [u, .2]], n, 'pal_ext', tipo)


def puente(Z, V, PUENTE=PUENTE, color='blanco'):
    """Puente peatonal metalico: tablero en arco suave, cerchas a los lados, apoyos en V y una escalera en cada orilla."""
    q = np.linspace(-9.2, 9.2, 13)
    x, y, z = V.en(np.full(13, float(PUENTE)), q)
    h = np.interp(PUENTE, V.s, V.h)
    t, o = np.array([np.cos(h), 0, np.sin(h)]), np.array([-np.sin(h), 0, np.cos(h)])   # a lo largo del puente, y de la via
    P = np.c_[x, y + 5.5 + .55 * (1 - (q / 9.2) ** 2), z]
    up = np.array([0, 1., 0])
    for a, b in zip(P[:-1], P[1:]):
        for s in (1, -1):
            tapa(Z, [a - o, b - o, b + o, a + o] if s > 0 else [a - o - up * .12, b - o - up * .12, b + o - up * .12, a + o - up * .12], up * s, 'metal')
    for lado in (1, -1):
        Q = P + o * lado
        for a, b in zip(Q[:-1], Q[1:]):
            barra(Z, a - up * .08, b - up * .08, .16, color)
            barra(Z, a + up * 1.15, b + up * 1.15, .1, color)
            barra(Z, a + up * .55, b + up * .55, .05, color)
            barra(Z, a, b + up * 1.15, .06, color)
        for a in Q:
            barra(Z, a, a + up * 1.15, .07, color)
    for i, signo in ((1, -1), (-2, 1)):
        pie, _ = V.suelo(np.full(1, float(PUENTE)), np.array([q[i]]))
        for w in (.9, -.9):
            barra(Z, pie[0] - up * .3 + o * w * .5, P[i] + o * w - t * .9 * signo, .26, 'gris', 'medio')
            barra(Z, pie[0] - up * .3 + o * w * .5, P[i] + o * w + t * .9 * signo, .26, 'gris', 'medio')
        Z.caja(pie[0][[0, 2]], t[[0, 2]], .9, 1.6, pie[0][1] - .4, pie[0][1] + .35, 'concreto', 'medio')
        c = pie[0]
        Z.choques.append([c[0] - o[0] * .8, c[2] - o[2] * .8, c[0] + o[0] * .8, c[2] + o[2] * .8, c[1] - .5, c[1] + 5, 0, 0])
        # Escalera: baja hacia Bogota pegada al extremo.
        S = PUENTE - 1 - np.linspace(0, 1, 23) * 9.5
        e = np.full(23, q[-1] * signo - .2 * signo)
        X, Y, W = V.en(S, e)
        g, _ = V.suelo(S, e)
        final = g[-1, 1]
        F = np.c_[X, np.linspace(P[0 if signo < 0 else -1][1], final + .15, 23), W]
        for a, b in zip(F[:-1], F[1:]):
            c = np.array([b[0], a[1], b[2]])
            tapa(Z, [a - t * .8, c - t * .8, c + t * .8, a + t * .8], up, 'gris')
            tapa(Z, [c - t * .8, b - t * .8, b + t * .8, c + t * .8], b - a, 'gris')
        for w in (.8, -.8):
            for sube in (0, 1.05):
                barra(Z, F[0] + t * w + up * sube, F[-1] + t * w + up * sube, .1, color)
            for j in range(0, 23, 4):
                barra(Z, F[j] + t * w, F[j] + t * w + up * 1.05, .05, color)
        barra(Z, [*g[11][[0]], g[11][1] - .3, g[11][2]], F[11], .16, 'gris')


def paradero(Z, V):
    s, up = np.array(PARADERO, float), np.array([0, 1., 0])
    b = V.b(s, -1)
    F, _ = V.suelo(s, -(b + 1.6))
    B, _ = V.suelo(s, -(b + 3.1))
    F, B = F * [1, 0, 1] + up * F[:, 1].max(), B * [1, 0, 1] + up * F[:, 1].max()
    for k in np.linspace(0, 1, 4):
        a, c = F[0] + (F[1] - F[0]) * k, B[0] + (B[1] - B[0]) * k
        barra(Z, c - up * .4, c + up * 2.45, .11, 'gris', 'medio')
        barra(Z, c + up * 2.45, a + up * 2.7, .09, 'gris', 'medio')
        Z.choques.append([c[0], c[2], .1, 0, c[1] - .3, c[1] + 2.5, 3, 0])
    for o in (1, -1):
        tapa(Z, [B[0] + up * (2.5 + .02 * o), B[1] + up * (2.5 + .02 * o), F[1] + up * (2.75 + .02 * o), F[0] + up * (2.75 + .02 * o)], up * o, 'blanco')
    barra(Z, B[0] + up * 1.1, B[1] + up * 1.1, .07, 'gris')
    m = (F - B) * .25
    barra(Z, B[0] + m[0] + up * .45, B[1] + m[1] + up * .45, .3, 'metal')
    a = F[1] + (F[1] - F[0]) / np.linalg.norm(F[1] - F[0]) * 1.2
    n = (F[1] - B[1]) / np.linalg.norm(F[1] - B[1])
    Z.caja(a[[0, 2]], n[[0, 2]], 1.2, .22, a[1] - .2, a[1] + 2.3, 'metal_osc', 'medio')


def malla(Z, V, de, a, lado, d0, d1, azar):
    """Malla verde sobre el talud, con el filo de arriba y los extremos disparejos."""
    signo, s = -1 if lado == 'D' else 1, np.arange(de, a + .1, 2.)
    b = V.b(s, signo)
    hasta = d0 + (d1 - d0) * np.minimum(1, .35 + np.minimum(s - de, a - s) / 9) * azar.uniform(.86, 1.05, len(s))
    k = 7
    T = np.linspace(0, 1, k)
    d = d0 + (hasta - d0)[:, None] * T
    P = V.encima(np.repeat(s[:, None], k, 1), b[:, None], d, signo, .5, .9)
    sube = P[:, -1, 1] - P[:, 0, 1]
    P[..., 1] += .06
    if np.median(sube) < 1:
        print('sin talud para la malla', de, a, lado, sube.round(1))
        return
    for i in range(len(s) - 1):
        for j in range(k - 1):
            q = [P[i, j], P[i + 1, j], P[i + 1, j + 1], P[i, j + 1]]
            if np.isfinite(q).all():
                Z.cara(q, [[s[i] / 2.2, d[i, j] / 2.2], [s[i + 1] / 2.2, d[i + 1, j] / 2.2], [s[i + 1] / 2.2, d[i + 1, j + 1] / 2.2], [s[i] / 2.2, d[i, j + 1] / 2.2]], [0, 1, 0], 'seto', 'medio')


def franjas(V, cuenta):
    """Rayas atravesadas, en la hoja de pintura del suelo de la avenida: celda 10, blanco gastado."""
    out = []
    for s0, n in FRANJAS:
        for i in range(n):
            s = s0 - 2.2 * i
            q = np.linspace(-1, 1, 11) * (min(V.b(s, 1), V.b(s, -1), 4.9) - .62)
            S = np.repeat([[s - .13], [s + .13]], 11, 1)
            P, capa = V.suelo(S, np.repeat(q[None], 2, 0))
            if not np.char.startswith(capa.astype(str), 'losa').all():
                cuenta['franjas fuera'] += 1
                continue
            P[..., 1] += .025
            u, w = np.meshgrid([.3, .4], np.linspace(.05, .95, 11), indexing='ij')
            uv = np.c_[(2 + w.ravel()) / 4, (2 + u.ravel()) / 4]
            j = np.arange(10)
            f = np.vstack([np.c_[j, j + 1, j + 12], np.c_[j, j + 12, j + 11]])
            p = P.reshape(-1, 3)
            e = p[f]
            if np.cross(e[:, 1] - e[:, 0], e[:, 2] - e[:, 0])[:, 1].mean() < 0:
                f = f[:, ::-1]
            out.append(dict(t='cerca', k='pintura', r=None, p=p, n=np.tile([0, 127, 0], (22, 1)), uv=uv, l=np.zeros(22, int), f=f))
            cuenta['franjas'] += 1
    return out


def dentro(V, zonas, x, z, margen):
    """Que puntos caen sobre un piso nuevo."""
    out = np.zeros(len(x), bool)
    for s, b, desde, hasta, signo in zonas:
        cx, _, cz = V.en(s, 0)
        cerca = np.flatnonzero((x > cx.min() - 25) & (x < cx.max() + 25) & (z > cz.min() - 25) & (z < cz.max() + 25))
        h = np.interp(s, V.s, V.h)
        for i in np.flatnonzero(hasta > 0):
            dx, dz = x[cerca] - cx[i], z[cerca] - cz[i]
            q, l = dx * np.cos(h[i]) + dz * np.sin(h[i]), -dx * np.sin(h[i]) + dz * np.cos(h[i])
            out[cerca[(np.abs(l) < .6) & (q * signo > b[i] + .2) & (q * signo < b[i] + hasta[i] + margen)]] = True
    return out


def principal(vias):
    aplana(Via(vias), *PLAZOLETA)
    V, azar, cuenta = Via(vias), np.random.default_rng(92), collections.Counter()
    Z = Piezas(V.R)
    zonas, lineas = [], []
    for t in PISOS:
        hecho, zona = piso(Z, V, *t, azar)
        zonas.append(zona)
        cuenta['piso'] += hecho
        if hecho < .5 * (t[1] - t[0]):
            print('poco piso', t, hecho)
    for de, a, lado, d, alto, piel, x in MUROS:
        s, P, n, ok = linea(V, de, a, lado, d)
        for i in seguidos(ok):
            (pintado if piel.endswith('_tag') else muro)(Z, P[i], n[i], s[i], alto, piel)
            if 'machon' in x:
                machones(Z, P[i], n[i], alto)
            if 'encima' in x:
                reja(Z, P[i], n[i], s[i], alto, x['encima'][1], x['encima'][0])
            lineas.append(P[i])
            cuenta['muro'] += round(np.ptp(s[i]))
    for de, a, lado, d, alto, fondo in SETOS:
        s, P, n, ok = linea(V, de, a, lado, d)
        for i in seguidos(ok):
            seto(Z, P[i], n[i], s[i], alto, fondo, azar)
            lineas.append(P[i])
            cuenta['seto'] += round(np.ptp(s[i]))
    for t in MALLAS:
        malla(Z, V, *t, azar)
    puente(Z, V)
    paradero(Z, V)
    pintura = franjas(V, cuenta)
    # Los arboles que quedaron sobre un piso o contra un muro quedan con alto negativo; ninguno se borra.
    A = type('A', (), {'cerros': True})
    G = ronda.lee_tabla(A, 'arboles.bin', 6)
    x, z = G[:, 0] / 10, G[:, 1] / 10
    fuera = dentro(V, zonas, x, z, .5)
    for P in lineas:
        for p in P:
            fuera |= np.hypot(x - p[0], z - p[2]) < 1.3
    G[fuera, 3] = -np.abs(G[fuera, 3])   # con alto negativo el juego no los siembra
    cuenta['arboles quitados'] = int(fuera.sum())
    ronda.deja(A, 'arboles.bin', G, np.ones(len(G), bool))
    T = ronda.lee_tabla(A, 'choques.bin', 8)
    q = np.array(Z.choques, float).reshape(-1, 8)
    q[:, 4:6] -= 2000
    q[:, :6] = np.round(q[:, :6] * 100)
    T = np.vstack([T, q.astype(int)])
    # Las cercas de alambre que cruzaban lo que ahora es piso, y sus choques, quedan en un punto.
    suelto = (T[:, 6] < 3) & dentro(V, zonas, (T[:, 0] + T[:, 2]) / 200, (T[:, 1] + T[:, 3]) / 200, .2) & (T[:, 5] - T[:, 4] < 170) & (T[:, 6] == 1)
    suelto[-len(q):] = False
    T[suelto, 2:4], T[suelto, 4:6] = T[suelto, :2], 0
    cuenta['choques de cercas'] = int(suelto.sum())
    ronda.deja(A, 'choques.bin', T, np.ones(len(T), bool))
    nuevas = collections.defaultdict(list)
    for m in [m for L in Z.mallas().values() for m in L] + pintura:
        c = (m['p'].min(0) + m['p'].max(0)) / 2
        nuevas['z-%d_%d' % (np.floor(c[0] / 1024), np.floor(c[2] / 1024))].append(m)
    for f in V.archivos:
        mallas = lee(f)
        for m in mallas:   # la roca de los taludes de esta via es parda, no azul
            if m['t'] == 'suelo' and m['k'] == 'a':
                k = m['l'] == V.R['a'].index('roca')
                if k.any():
                    i = np.flatnonzero(k)
                    d = np.sqrt(((m['p'][i][:, None, [0, 2]] - np.c_[V.x, V.z][None, ::8]) ** 2).sum(-1)).min(1)
                    m['l'] = m['l'].copy()
                    m['l'][i[d < 45]] = V.R['a'].index('roca_clara')
                    cuenta['roca'] += int((d < 45).sum())
        for m in mallas:
            if not len(m['f']) or m['t'] == 'medio' or m['k'].startswith(('o-', 'l-')):
                continue
            p, capa = m['p'][m['f']], m['l'][m['f'][:, 0]]
            if m['t'] == 'marca' and m['k'] == 'bordes':
                k = np.ones(len(p), bool)
            elif m['t'] == 'cerca' and m['k'] == 'b':   # postes de madera y alambres: bajitos, y largos o de corteza
                yv = V.y[cKDTree(np.c_[V.x, V.z]).query(p.mean(1)[:, [0, 2]])[1]]
                largo = np.linalg.norm(np.ptp(p, 1)[:, [0, 2]], axis=1)
                k = (p[..., 1].max(1) < yv + 1.9) & ((capa == V.R['b'].index('corteza')) | (capa == V.R['b'].index('strada_metal')) & (largo > 1.4))
            else:
                continue
            k &= dentro(V, zonas, *p.mean(1)[:, [0, 2]].T, .3)
            if k.any():
                m['f'] = m['f'].copy()
                m['f'][k] = m['f'][k][:, :1]
                cuenta['quitado ' + m['k']] += int(k.sum())
        guarda(f, une(mallas, nuevas.pop(f.stem, [])))
    if nuevas:
        print('sin archivo', list(nuevas))
    print(dict(cuenta))


if __name__ == '__main__':
    principal(sys.argv[1])
