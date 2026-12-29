"""Miramonte: las casas de ladrillo claro al oriente de la curva de la Javeriana.

Uso, desde codigo/: python3 tools/circunvalar/miramonte.py
Las plantas salen de la ortofoto 2025 de Bogota (IDECA, CC BY 4.0) y las alturas, de cruzar cuatro fotos de la avenida.
Quita las casas genericas que habia en ese sitio y levanta el conjunto, su muro con ranuras y la porteria. Correr una sola vez.
"""
import types

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

import fachadas_tex as ft
from bordes import PISTA, Piezas, guarda, lee
from capas_b import pon
from fachadas_fotos import edificios
from mundo import Escena, hojas, une
from ronda import deja, lee_tabla

VIA = 2635.89              # altura de la calzada frente al conjunto
ZONA = (-40, 57.5, 221, 304)
VIEJOS = 18300, 18443
QUITA = ['concreto', 'concreto_muro', 'f_casa_blanca1', 'f_casa_azul1', 'ladrillo_hueco', 'paleta', 'panete', 'terraza', 'f_casa_ocre1']
# Cada fila: frente de un extremo a otro, fondo, altura de la terraza (None: la del terreno) y si cada casa sube hacia el final (1) o hacia el comienzo (0).
FILAS = [
    ([(49.3, 242.5), (49.5, 250.6), (49.7, 258)], 8.2, 10.3, (1, 0)),
    ([(51, 261.8), (51.3, 269.4), (52.6, 276.6), (53.4, 284), (54.8, 291.2), (55.4, 299)], 7.8, 10.3, (0, 1, 0, 1, 0)),
    ([(30.4, 299.2), (30.1, 291.7), (28.9, 284.2), (28.6, 277), (27.8, 269.6), (27, 262.2)], 8, 12.2, (1, 0, 1, 0, 1)),
    ([(26.2, 259), (25.7, 251.6), (24.8, 244.6)], 8, 11.6, (0, 1)),
    ([(14.6, 257.5), (16.9, 264), (18.3, 270.8), (19.2, 278.2), (19.9, 285)], 6.8, None, (1, 0, 1, 0)),
    ([(24, 294.6), (17.6, 296.6), (10.5, 295), (3, 296.5), (-3.2, 298)], -7, None, (1, 0, 1, 0)),
    ([(17.8, 246.6), (10.6, 246.6), (3.8, 246.6), (-2.9, 246.6), (-9.6, 246.6)], 6.8, None, (1, 0, 1, 0)),
    ([(-1.2, 285), (-3.2, 278.5), (-4.6, 271.6), (-5.6, 264.8), (-6.8, 258.4)], 6.4, None, (1, 0, 1, 0)),
    ([(-19, 260.5), (-16.8, 266.8), (-14.6, 273), (-12.2, 279.4), (-9.8, 286)], 7, None, (1, 0, 1, 0)),
    ([(-6, 297), (-12.8, 298.2), (-20, 299.8), (-26.6, 301.2), (-33, 302.4), (-39.4, 303.4)], -6.8, None, (1, 0, 1, 0, 1)),
    ([(-31, 288), (-33.6, 280.6), (-36, 274.4), (-38.4, 268.6)], 6.8, None, (1, 0, 1)),
    ([(17.6, 222.6), (10, 223), (3, 223.4), (-4.4, 223.6), (-11.8, 224)], 8, 9.8, (1, 0, 1, 0)),
    ([(-18, 224.6), (-25, 227.2), (-32, 230.4), (-39, 233.4)], 7.5, None, (1, 0, 1)),
]
MURO = [(48.2, 241.4), (49.9, 258), (51.2, 262), (53.8, 275), (54.8, 283), (57, 283.2), (57.3, 290.2), (56, 290.5), (57, 300.2), (50.8, 300.9), (34, 302.6)]
CIMA = 11.3                # remate del muro sobre la calzada
CLARO, VANO, TEJA = 'lad_claro', 'mira_vano', 'teja'
UP = np.array([0, 1., 0])


def ladrillo_claro(px=512):
    """3 x 3 m de ladrillo claro con pegas gruesas y manchas de mortero."""
    n = int(ft.S * 3 / ft.ANCHO)
    f = ft.mosaico('brick_wall_12', 1.5, 12., .08)[:n, :n]
    gris = f.mean(2, keepdims=True)
    f = gris + .5 * (f - gris)
    g = np.random.default_rng(31)
    y, x = np.mgrid[:n, :n]
    hilada, pieza = y * 40 // n, (x + (y * 40 // n % 2) * n // 24) * 12 // n % 12
    tono = g.normal(0, .07, (40, 12))[hilada, pieza][:, :, None]
    calor = g.random((40, 12))[hilada, pieza][:, :, None]
    base = np.array((210, 162, 125.)) * (1 - calor) + np.array((217, 180, 149.)) * calor
    mancha = np.zeros((n, n))
    for k in (4, 9, 21):
        t = Image.fromarray(np.tile(g.random((k, k)), (3, 3)).astype('f4')).resize((3 * n, 3 * n), Image.BICUBIC)
        mancha += np.asarray(t)[n:2 * n, n:2 * n] - .5
    velo = np.clip(mancha * .8, 0, .4)[:, :, None]
    im = base * (1 + tono) * f ** .8 * (1 - velo) + np.array((220, 200, 180.)) * f ** .5 * velo
    return np.asarray(Image.fromarray(im.clip(0, 255).astype('u1')).resize((px, px), Image.LANCZOS)).astype(float)


def vanos(L=1024):
    """Cuatro dibujos: ventana, vidrio alto, puerta del balcon y ranura con metal oscuro."""
    im = Image.new('RGB', (L, L), (30, 28, 27))
    d, h, g = ImageDraw.Draw(im), L // 2, np.random.default_rng(5)

    def vidrio(x0, y0, x1, y1, cortina=0., marco=(196, 197, 194), m=9):
        d.rectangle([x0, y0, x1, y1], fill=marco)
        for y in range(y0 + m, y1 - m):
            t = (y - y0) / (y1 - y0)
            c = np.array((128, 146, 160.)) * (1 - t) + np.array((44, 52, 58.)) * t
            d.line([(x0 + m, y), (x1 - m, y)], fill=tuple(c.astype(int)))
        w = int((x1 - x0) * cortina)
        for x in range(x0 + m, x0 + m + w):
            k = .8 + .13 * np.sin(x / 7.) + g.normal(0, .01)
            d.line([(x, y0 + m + 5), (x, y1 - m)], fill=tuple(int(v * k) for v in (208, 204, 194)))
        d.line([(x0, y0), (x1, y0)], fill=(60, 58, 55), width=4)

    vidrio(0, 0, h // 2, 340, .5)
    vidrio(h // 2, 0, h - 1, 340)
    vidrio(0, 340, h - 1, h - 1)
    vidrio(h, 0, L - 1, h - 1, 0, (150, 152, 150), 6)
    vidrio(0, h, h // 2, L - 1, 0, (42, 40, 39), 14)
    vidrio(h // 2, h, h - 1, L - 1, .7, (42, 40, 39), 14)
    return np.asarray(im.filter(ImageFilter.GaussianBlur(1))).astype(float)


VENTANA, ALTO, PUERTA, NEGRO = (.004, .004, .496, .496), (.508, .008, .99, .49), (.004, .504, .496, .996), (.6, .6, .9, .9)


class Casa:
    """Medidas en metros: t a lo largo del frente desde el lado bajo, y sobre la terraza, f hacia la calle."""

    def __init__(self, Z, bajo, alto, hacia, fondo, y0):
        self.Z, self.o = Z, np.array([bajo[0], y0, bajo[1]])
        d = np.array([alto[0] - bajo[0], 0, alto[1] - bajo[1]])
        self.w = np.linalg.norm(d)
        self.t, self.n, self.k, self.fondo = d / self.w, hacia, self.w / 7.5, fondo

    def p(self, t, y, f=0.):
        return self.o + self.t * t + UP * y + self.n * f

    def pared(self, esquinas, n, piel=CLARO, lado=3.):
        """esquinas: (t, y, f). La textura va a escala, con el piso abajo."""
        q = np.array([self.p(*e) for e in esquinas])
        h = np.cross(UP, n)
        h = h / np.linalg.norm(h) if np.linalg.norm(h) > .1 else self.t
        uv = np.c_[q @ h, -q[:, 1] if abs(n[1]) < .7 else q @ np.cross(h, n)] / lado
        self.Z.cara(q, uv, n, piel, 'medio')

    def vano(self, a, b, y0, y1, dib, f=.03, y2=None):
        """Ventana entre a y b; con y2 el lado de b llega mas alto."""
        u0, v0, u1, v1 = dib
        y2 = y1 if y2 is None else y2
        tope = max(y1, y2)
        v = lambda y: v1 - (v1 - v0) * (y - y0) / (tope - y0)
        self.Z.cara([self.p(a, y0, f), self.p(b, y0, f), self.p(b, y2, f), self.p(a, y1, f)], [[u0, v1], [u1, v1], [u1, v(y2)], [u0, v(y1)]], self.n, VANO, 'medio')

    def caja(self, a, b, y0, y1, f0, f1, piel, bajo=None, arriba=True):
        n, t = self.n, self.t
        self.pared([(a, y0, f1), (b, y0, f1), (b, y1, f1), (a, y1, f1)], n, piel)
        self.pared([(a, y0, f0), (a, y0, f1), (a, y1, f1), (a, y1, f0)], -t, piel)
        self.pared([(b, y0, f0), (b, y0, f1), (b, y1, f1), (b, y1, f0)], t, piel)
        self.pared([(a, y0, f0), (b, y0, f0), (b, y0, f1), (a, y0, f1)], -UP, bajo or piel)
        if arriba:
            self.pared([(a, y1, f0), (b, y1, f0), (b, y1, f1), (a, y1, f1)], UP, 'concreto')

    def levanta(self, sola_baja, sola_alta, detalle=True):
        w, D, n, t, k = self.w, self.fondo, self.n, self.t, self.k
        L, H, B, P = 7.7, 12.8, 9.4, -5.
        techo = lambda x: L + (H - L) * x / w
        self.pared([(0, P, 0), (w, P, 0), (w, H, 0), (0, L, 0)], n)
        self.pared([(0, P, -D), (w, P, -D), (w, B, -D), (0, H, -D)], -n)
        if sola_baja:
            self.pared([(0, P, 0), (0, P, -D), (0, H, -D), (0, L, 0)], -t)
            if detalle:   # el costado libre tambien tiene balcon y ventanas
                e = Casa(self.Z, self.p(0, 0)[[0, 2]], self.p(0, 0, -D)[[0, 2]], -t, 1, self.o[1])
                e.caja(.58 * D, .82 * D, 5.6, 6.6, 0, 1, CLARO, 'concreto')
                e.vano(.6 * D, .8 * D, 6.6, 8.7, PUERTA)
                e.vano(.2 * D, .3 * D, 4.6, 5.6, ALTO)
                e.Z.cara([e.p(.58 * D, 6.6, .95), e.p(.82 * D, 6.6, .95), e.p(.82 * D, 7.5, .95), e.p(.58 * D, 7.5, .95)], [[0, 1], [1, 1], [1, 0], [0, 0]], -t, 'i_baranda5', 'medio')
        if sola_alta:
            self.pared([(w, P, 0), (w, P, -D), (w, B, -D), (w, H, 0)], t)
        F0, FS, BS, B0 = self.p(0, L), self.p(w, H), self.p(w, B, -D), self.p(0, H, -D)
        r = 2.4
        s1, s2 = np.hypot(w, H - L) / r, np.hypot(D, H - L) / r
        self.Z.cara([F0, FS, BS, BS], [[0, s1], [0, 0], [D / r, 0], [D / r, 0]], UP, TEJA, 'medio')
        self.Z.cara([F0, BS, B0, B0], [[0, s2], [w / r, 0], [0, 0], [0, 0]], UP, TEJA, 'medio')
        # Remate claro del hastial.
        o = [(0, L - .1, .07), (w, H - .1, .07), (w, H + .07, .07), (0, L + .07, .07)]
        self.pared(o, n, 'concreto')
        self.pared([(0, L + .07, .07), (w, H + .07, .07), (w, H + .07, -.12), (0, L + .07, -.12)], UP, 'concreto')
        self.pared([(0, L - .1, 0), (w, H - .1, 0), (w, H - .1, .07), (0, L - .1, .07)], -UP, 'concreto')
        self.pared([(0, L - .1, -.12), (w, H - .1, -.12), (w, H + .07, -.12), (0, L + .07, -.12)], -n, 'concreto')
        # Ventanas del lado bajo: la baja, la grande y el vidrio que sigue el techo.
        a, b = .55 * k, 2.75 * k
        self.vano(a, b, 1.1, 3.1, VENTANA)
        self.vano(a, b, 4.1, 6.55, VENTANA)
        self.vano(a, b, 6.7, techo(a) - .42, ALTO, y2=techo(b) - .42)
        # Balcon: caja de ladrillo, piso de concreto y puerta detras.
        a, b, y0, y1, f = 3.75 * k, 5.6 * k, 3.75, 6.55, 1.15
        self.caja(a, b, y0, y1, 0, f, CLARO, 'concreto')
        self.vano(a + .15, b - .15, y1, 8.65, PUERTA)
        self.vano(a - .75 * k, a - .1, y1 + .5, 8.4, ALTO)
        self.vano((a + b) / 2 - .3, (a + b) / 2 + .3, y0 + 1.5, y0 + 2.2, ALTO, f + .03)
        if detalle:
            for q, u in ((((a, f - .06), (b, f - .06)), n), (((a + .05, 0), (a + .05, f)), -t), (((b - .05, 0), (b - .05, f)), t)):
                (a0, f0), (a1, f1) = q
                self.Z.cara([self.p(a0, y1, f0), self.p(a1, y1, f1), self.p(a1, y1 + .9, f1), self.p(a0, y1 + .9, f0)], [[0, 1], [1, 1], [1, 0], [0, 0]], u, 'i_baranda5', 'medio')
            # Bajante oscuro en el lado bajo y chimenea.
            self.caja(.05, .2, -1, L + .9, .02, .17, 'poste_osc' if 'poste_osc' in self.Z.capa else 'corteza')
            # Junta clara donde se encuentran dos casas.
            self.pared([(w - .16, P, .05), (w, P, .05), (w, H - .1, .05), (w - .16, H - .1 - .16 * (H - L) / w, .05)], n, 'concreto')


def muro(Z, E, ranuras=True):
    """Muro de ladrillo con ranuras verticales en grupos."""
    g = 0.
    Q = np.array(MURO, float)
    for i, (a, b) in enumerate(zip(Q[:-1], Q[1:])):
        d = b - a
        L = np.hypot(*d)
        d /= L
        t, n = np.array([d[0], 0, d[1]]), np.array([d[1], 0, -d[0]])
        medio = np.array([a + d * L / 2])
        n = n if n @ np.array([45 - medio[0, 0], 0, 270 - medio[0, 1]]) < 0 else -n
        cima = VIA + CIMA + (1.3 if i in (5, 6, 7) else 0)
        nq = max(1, round(L / 4))
        X = a + np.outer(np.linspace(-.12, L + .12, nq + 1), d)   # las esquinas se cruzan para no dejar rendija
        S = piso(E, X)
        pt = lambda j, y, f=0.: np.array([X[j, 0], y, X[j, 1]]) + n * f
        for j in range(nq):
            for lado, base in ((1, -.8), (-1, -.8)):
                q = [pt(j, S[j] + base, .12 * lado), pt(j + 1, S[j + 1] + base, .12 * lado), pt(j + 1, cima, .12 * lado), pt(j, cima, .12 * lado)]
                Z.cara(q, [[(r @ t) / 3, -r[1] / 3] for r in q], n * lado, CLARO, 'medio')
            q = [pt(j, cima, .16), pt(j + 1, cima, .16), pt(j + 1, cima, -.16), pt(j, cima, -.16)]
            Z.cara(q, [[0, 0], [1, 0], [1, .08], [0, .08]], UP, 'concreto', 'medio')
        if ranuras and L > 5 and i < 8:
            s = 1.
            while s < L - .8:
                if g % 9 < 7:
                    x = a + d * s
                    y = np.interp(s, np.linspace(0, L, nq + 1), S)
                    y0, y1 = max(y + .9, cima - 3.0), cima - .75
                    if y1 - y0 > .8:
                        p = lambda w, yy: np.array([x[0], yy, x[1]]) + t * w + n * .135
                        u0, v0, u1, v1 = NEGRO
                        Z.cara([p(-.1, y0), p(.1, y0), p(.1, y1), p(-.1, y1)], [[u0, v1], [u1, v1], [u1, v0], [u0, v0]], n, VANO, 'medio')
                s += .55
                g += 1
        Z.choque(np.array([[x[0], y, x[1]] for x, y in zip(X, S)]), 3.5, 0)
    # Terraza detras del muro.
    y = VIA + 10.3
    for q in ([(48.2, 241.4), (49.9, 258), (38, 258), (38, 241.6)], [(49.9, 258), (51.2, 262), (38, 262), (38, 258)], [(51.2, 262), (54.8, 283), (40, 283), (38, 262)],
              [(54.8, 283), (57, 300.2), (40, 301.5), (40, 283)]):
        Z.cara([[a, y, b] for a, b in q], [[a / 3, b / 3] for a, b in q], UP, 'patio' if 'patio' in Z.capa else 'terraza', 'medio')
    # Costado sur, hacia la glorieta.
    for a, b in (((48.2, 241.4), (24.6, 243.9)),):
        P = np.array([a, b], float)
        S = piso(E, P)
        for s in (1, -1):
            q = [[P[0, 0], S[0] - .8, P[0, 1]], [P[1, 0], S[1] - .8, P[1, 1]], [P[1, 0], VIA + 13, P[1, 1]], [P[0, 0], VIA + CIMA, P[0, 1]]]
            Z.cara(np.array(q) + np.array([0, 0, -.1 * s]), [[r[0] / 3, -r[1] / 3] for r in q], [0, 0, -s], CLARO, 'medio')


def piedra(Z, E):
    """Murete de piedra al pie del prado, junto a la entrada."""
    Q = np.array([(57.2, 243.6), (59.4, 248), (61.2, 253), (62.8, 259), (64.2, 265), (65.2, 270)])
    S = piso(E, Q)
    alto = np.array([.7, 1.1, 1.2, 1.2, .9, .2])
    p = lambda i, y, f: np.array([Q[i, 0] + f, S[i] + y, Q[i, 1]])
    for i in range(len(Q) - 1):
        n = np.array([Q[i + 1, 1] - Q[i, 1], 0, Q[i, 0] - Q[i + 1, 0]])
        n /= np.linalg.norm(n)
        for s in (1, -1):
            q = [p(i, -.9, .25 * s), p(i + 1, -.9, .25 * s), p(i + 1, alto[i + 1], .25 * s), p(i, alto[i], .25 * s)]
            Z.cara(q, [[r[2] / 3, -r[1] / 3] for r in q], n * s, 'piedra', 'medio')
        q = [p(i, alto[i], -.25), p(i + 1, alto[i + 1], -.25), p(i + 1, alto[i + 1], .25), p(i, alto[i], .25)]
        Z.cara(q, [[r[0] / 3, r[2] / 3] for r in q], UP, 'piedra', 'medio')
    Z.choque(np.c_[Q[:, 0], S, Q[:, 1]], 1., 2)


def porteria(Z, E):
    c = np.array([41., 222.5])
    y = piso(E, np.array([c]))[0]
    m = Casa(Z, (44, 226), (37.6, 226), np.array([0, 0, 1.]), 5, y)
    m.caja(0, m.w, -1, 2.7, -5, 0, CLARO)
    m.caja(-.6, m.w + .6, 2.7, 3.05, -5.6, .7, 'concreto')
    m.vano(.5, 2.8, .9, 2.4, VENTANA)
    m.vano(3.6, 4.6, 0, 2.3, PUERTA)
    o = Casa(Z, (44, 221), (44, 226), np.array([1., 0, 0]), 1, y)
    o.vano(.6, 4.2, .9, 2.4, VENTANA)
    # Reja de la entrada, entre la porteria y el muro.
    P = np.linspace([43.6, 226.5], [47.8, 241.2], 6)
    S = piso(E, P)
    n = np.array([1., 0, -.28])
    for i in range(5):
        a, b = np.array([P[i, 0], S[i] + .1, P[i, 1]]), np.array([P[i + 1, 0], S[i + 1] + .1, P[i + 1, 1]])
        Z.cara([a, b, b + UP * 1.7, a + UP * 1.7], [[0, 1], [1.5, 1], [1.5, 0], [0, 0]], n, 'reja_negra', 'medio')


def piso(E, X):
    X = np.asarray(X, float)
    i, d = E.rayo(np.c_[X[:, 0], np.full(len(X), VIA + 90), X[:, 1]], np.tile([0, -1., 0], (len(X), 1)))
    assert (i >= 0).all()
    return VIA + 90 - d


def principal():
    P, F, I, N, nom, num = edificios()
    tipo = np.array([m[2] for m in N])[I[:, 0]]
    suelo = Escena(P, F[tipo == 'suelo'])
    c = P[F].mean(1)
    x0, x1, z0, z1 = ZONA
    en = (c[:, 0] > x0) & (c[:, 0] < x1) & (c[:, 2] > z0) & (c[:, 2] < z1)
    fuera = (tipo == 'medio') & (np.isin(num, VIEJOS) | (en & (num != 18077) & np.isin(nom, QUITA)))
    pon('b', {CLARO: ladrillo_claro(), VANO: vanos()})
    Z = Piezas(hojas())
    for q, fondo, y0, sube in FILAS:
        q = np.array(q, float)
        d = q[-1] - q[0]
        n = np.array([-d[1], 0, d[0]]) / np.hypot(*d)   # el fondo queda a la izquierda de quien recorre la fila
        n = -n if fondo > 0 else n
        cen = np.array([q.mean(0) - n[[0, 2]] * abs(fondo) / 2])
        for i in range(len(q) - 1):
            a, b = (q[i], q[i + 1]) if sube[i] else (q[i + 1], q[i])
            dd = b - a
            m = np.array([-dd[1], 0, dd[0]]) / np.hypot(*dd)
            m = m if m @ n > 0 else -m
            y = VIA + y0 if y0 else piso(suelo, [(a + b) / 2 - n[[0, 2]] * abs(fondo) / 2])[0] - .3
            uno, otro = i == 0, i == len(q) - 2
            baja, alta = (uno, otro) if sube[i] else (otro, uno)
            Casa(Z, a, b, m, abs(fondo), y).levanta(baja or not y0, alta or not y0, bool(y0))
    muro(Z, suelo)
    piedra(Z, suelo)
    porteria(Z, suelo)
    M = Z.mallas()
    for j, (ruta, k, *_) in enumerate(N):
        if fuera[I[:, 0] == j].any():
            M.setdefault(ruta.stem, [])
    for banda, nuevas in M.items():
        ruta = PISTA / f'{banda}.bin'
        L = lee(ruta)
        for j, (r, k, *_) in enumerate(N):
            if r.stem == banda:
                s = I[:, 0] == j
                f = I[s & fuera, 1]
                if len(f):
                    L[k]['f'] = L[k]['f'].copy()
                    L[k]['f'][f] = L[k]['f'][f][:, :1]   # aplastados: los demas conservan su numero
        guarda(ruta, une(L, nuevas))
    A = types.SimpleNamespace(cerros=False)
    C = lee_tabla(A, 'choques.bin', 8)
    q = np.array(Z.choques, float).reshape(-1, 8)
    q[:, 4:6] -= 2000
    q[:, :6] = np.round(q[:, :6] * 100)
    C = np.vstack([C, q.astype(int)])
    deja(A, 'choques.bin', C, np.ones(len(C), bool))
    G = lee_tabla(A, 'arboles.bin', 6)
    x, z = G[:, 0] / 10, G[:, 1] / 10
    borde = np.interp(z, [p[1] for p in MURO[:4]] + [283, 300], [p[0] for p in MURO[:4]] + [57, 57.5]) + 1
    casas = (x > -40) & (x < borde) & (z > 241) & (z < 303) | (x > -40) & (x < 18.5) & (z > 221) & (z < 241) | (x > 22) & (x < 57) & (z > 221) & (z < 241)
    prado = (z > 243) & (z < 300) & (x >= borde) & (x < borde + 16)
    pasa = ~(casas | prado & ((G[:, 5] <= 31) | (np.arange(len(G)) % 2 > 0)))
    deja(A, 'arboles.bin', G, pasa)
    print('triangulos quitados', int(fuera.sum()), 'nuevos', sum(len(m['f']) for v in M.values() for m in v), 'arboles quitados', int((~pasa).sum()), 'en el prado quedan', int((prado & pasa).sum()))


if __name__ == '__main__':
    principal()
