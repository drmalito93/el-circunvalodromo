"""Murales de la avenida panel por panel, letreros pintados y muros de dos pisos, segun fotos cada 8 a 10 m.

Uso, desde codigo/ y una sola vez sobre el mapa que dejo izquierda.py:
  python3 tools/circunvalar/murales.py vias.json corte
Cambia la capa mural1 por los paneles de murales_tex.py. Despues va dorso.py `arregla repaso` y cercas.mjs.
Los letreros van en poligonos, asi que se leen nitidos de cerca. Lo demas son dibujos propios, no copias de las obras.
"""
import collections
import sys

import numpy as np
from scipy.ndimage import minimum_filter1d
from scipy.spatial import ConvexHull

import frentes
import izquierda
import murales_tex
import ronda
from bordes import PISTA, Piezas, alza, guarda, lee, suave
from mundo import Escena, archivos, une
from separador import recorte

C, O = 'concreto_muro', 'ladrillo'
# Pedazos de las hojas que traen una pieza completa: capa, fila, desde y hasta (metros de los 16 de la fila)
PZ = dict(
    quinde=('graf_muro', 0, .2, 5.8), tren=('graf_muro', 0, 6.6, 11), kaze_plata=('graf_muro', 0, 11.4, 15.9), vedo=('graf_muro', 1, .1, 7), parce=('graf_muro', 1, 7.2, 14),
    calavera=('graf_muro', 1, 14, 15.9), kaze=('graf_muro', 2, .1, 4.7), cerro=('graf_muro', 2, 4.8, 10.4), ozka=('graf_muro', 2, 10.6, 15.9),
    ozka_lad=('graf_arte', 0, .2, 3.8), kaze_lad=('graf_arte', 0, 4.2, 8), siko_lad=('graf_arte', 0, 8.2, 11.8), vedo_lad=('graf_arte', 0, 12.2, 15.9), quindes=('graf_arte', 2, 8.45, 13),
    siko_azul=('graf_otro', 0, .2, 4.1), ozka_azul=('graf_otro', 0, 4.6, 8.7), rumba_azul=('graf_otro', 0, 9.4, 15.8),
    siko=('graf_otro', 1, .1, 4.6), rumba=('graf_otro', 1, 4.7, 10.4), nomo=('graf_otro', 1, 10.9, 15.9), fraile=('graf_otro', 2, .1, 7), fraile2=('graf_otro', 2, 7.2, 14.2),
    monserrate=('mural1', 0, .05, 7.95), flores=('mural1', 0, 8.05, 11.95), flores_rev=('mural1', 0, 11.95, 8.05), jardin=('mural1', 0, 12.05, 15.95), pajaro=('mural1', 1, .05, 3.95),
    azul=('mural1', 1, 4.05, 7.95), rayos=('mural1', 1, 8.05, 11.95), gato=('mural1', 1, 12.05, 15.95), nevado=('mural1', 2, .05, 3.95), canon=('mural1', 2, 4.05, 7.95), lago=('mural1', 2, 8.05, 11.95))
# Los paneles se escriben de izquierda a derecha, como se ven desde la via: metro donde empieza cada uno y su pieza. El ultimo metro cierra.
DOLOR = dict(de=2148, a=2108, piezas=[('EL', 2, 0, 1), ('DOLOR', 5, 0, 1), ('DE', 1.7, .54, 1), ('LAS', 1.7, 0, .46), ('MADRES', 6, 0, 1), ('NO', 1.2, .54, 1), ('SE', 1.2, 0, .46), ('BORRA', 5, 0, 1), ('!!!', 1.8, 0, 1)],
             alto=(.09, .78), fondo='negro', borde=('rojo', 'blanco'), letra='amarillo')
VERDAD = dict(de=3842.6, a=3866, piezas=[('YO', 2, 0, 1), (' ', .4, 0, 1), ('APOYO', 5, 0, 1), (' ', .4, 0, 1), ('LA', 1.7, 0, 1), (' ', .4, 0, 1), ('VERDAD', 6, 0, 1)], alto=(.1, .84), fondo='crema', borde=('rojo', 'negro'), letra='morado')
TABLA = [
    # Lo viejo se quita desde un poco adentro, para que en las puntas no quede hueco
    ('N', 1924, 2064, 'nada', 1.5, 0, dict(cambia=1, hasta=3.5)),
    ('N', 2108, 2149, 'nada', 1.5, 0, dict(cambia=1, hasta=3.2)),
    ('N', 2184, 2200, 'nada', 1.5, 0, dict(cambia=1, hasta=3.2)),
    ('N', 2220, 2295, 'nada', 1.5, 0, dict(cambia=1, hasta=5)),
    ('N', 1922, 2066, 'talud', 1, .95, dict(piel=C, plano=1, matas=1)),
    ('N', 2214, 2226, 'talud', 1.4, (.9, 1.2), dict(piel=C, plano=1)),
    ('N', 2284, 2297, 'talud', 1.4, (2, 1.4), dict(piel=C, plano=1)),
    ('N', 2106, 2151, 'talud', 1.6, 3, dict(piel=C, plano=1, frase=DOLOR)),
    ('N', 2151, 2182, 'contiene', 4.3, 3.6, dict(piel=C, paneles=[(2182, 'fraile2'), (2173, 'fraile'), (2166.5, 'cerro'), (2158, 'kaze'), (2151,)])),
    ('N', 2182, 2202, 'talud', 1.9, 2.6, dict(piel=C, plano=1, paneles=[(2202, 'ozka'), (2195, 'parce'), (2188, 'siko'), (2182,)])),
    ('N', 2226, 2246, 'talud', 1.4, (1.2, 2.3), dict(piel=C, plano=1, paneles=[(2246, 'flores'), (2241, 'flores_rev'), (2236, 'flores'), (2231, 'flores_rev'), (2226,)])),
    ('N', 2246, 2268, 'talud', 1.4, 2.9, dict(piel=O, plano=1, paneles=[(2268, 'pajaro'), (2262.5, 'quindes'), (2256.5, 'jardin'), (2251, 'flores'), (2246,)])),
    ('N', 2268, 2284, 'talud', 1.4, 2.6, dict(piel=O, plano=1, paneles=[(2283.8, 'monserrate'), (2268,)])),
    ('Ni', 3622, 3696, 'tapia', 1.7, 2.5, dict(cambia=1, hasta=6, reja=1.3, paneles=[
        (3622, 'ozka'), (3627, 'kaze_lad'), (3631, 'quinde'), (3637, 'kaze'), (3642, 'siko'), (3646.5, 'gato'), (3651, 'azul'), (3655, 'rayos'), (3659.5, 'vedo'), (3665, 'tren'), (3669, 'pajaro'),
        (3673.5, 'nomo'), (3678, 'fraile2'), (3684, 'ozka_lad'), (3688, 'siko_azul'), (3692, 'cerro'), (3696,)])),
    ('Ni', 3696, 3773, 'doble', 1.7, 1.35, dict(cambia=1, hasta=6, paneles=[
        (3696, 'ozka_azul'), (3699, 'kaze_plata'), (3702.5, 'cerro'), (3706.5, 'siko'), (3710, 'tren'), (3714, 'fraile2'), (3719, 'quinde'), (3723.5, 'ozka'), (3727, 'fraile'), (3732, 'vedo'), (3737.5, 'kaze'),
        (3741.5, 'quinde'), (3746, 'parce'), (3751.5, 'kaze_plata'), (3755.5, 'rumba'), (3760, 'nomo'), (3764, 'tren'), (3768.5, 'siko_azul'), (3773,)], arriba=[
        (3696, 'siko_lad'), (3700, 'ozka_lad'), (3704, 'siko_lad'), (3708, 'kaze_lad'), (3712, 'vedo_lad'), (3716, 'siko_azul'), (3720, 'jardin'), (3724, 'rayos'), (3728, 'siko_lad'), (3732, 'ozka_lad'), (3736, 'siko_lad'),
        (3740, 'kaze_lad'), (3744, 'siko_lad'), (3748, 'ozka_azul'), (3752, 'ozka_lad'), (3756, 'siko_lad'), (3760, 'vedo_lad'), (3764, 'siko_lad'), (3768, 'ozka_lad'), (3773,)])),
    ('Ni', 3848, 3869, 'nada', 1.5, 0, dict(cambia=1, hasta=4)),
    ('Ni', 3868, 3902, 'contiene', 1.5, (4.3, 1.7), dict(piel=C, cambia=1, hasta=2.8, banda=2, paneles=[(3870, 'parce'), (3877, 'vedo'), (3884, 'calavera'), (3886, 'parce'), (3893, 'vedo'), (3900,)])),
]
SOBRE = [('Ni', 3841.5, 3867, dict(frase=VERDAD, tope=3)), ('N', 8488, 8535, dict(marcos=('nevado', 'canon', 'lago'), tope=2.5))]

izquierda.LETRAS.update({
    ' ': [],
    'D': [[(0, 0), (.32, 0), (.32, 1), (0, 1)], [(0, .8), (.72, .8), (.72, 1), (0, 1)], [(0, 0), (.72, 0), (.72, .2), (0, .2)], [(.68, 0), (.72, 0), (1, .2), (1, .8), (.72, 1), (.68, 1)]],
    'A': [[(0, 0), (.3, 0), (.64, 1), (.36, 1)], [(.7, 0), (1, 0), (.64, 1), (.36, 1)], [(.2, .2), (.8, .2), (.72, .42), (.28, .42)]],
    'N': [[(0, 0), (.3, 0), (.3, 1), (0, 1)], [(.7, 0), (1, 0), (1, 1), (.7, 1)], [(0, 1), (.32, 1), (1, 0), (.68, 0)]],
    'B': [[(0, 0), (.32, 0), (.32, 1), (0, 1)], [(0, .82), (.8, .82), (.94, .9), (.8, 1), (0, 1)], [(0, .42), (.8, .42), (.9, .5), (.8, .6), (0, .6)], [(0, 0), (.85, 0), (1, .1), (.9, .18), (0, .18)], [(.62, .5), (.95, .56), (.95, .9), (.62, .9)], [(.66, .1), (1, .1), (1, .44), (.66, .52)]],
    'P': [[(0, 0), (.32, 0), (.32, 1), (0, 1)], [(0, .8), (.8, .8), (.95, .9), (.8, 1), (0, 1)], [(.66, .45), (1, .5), (1, .88), (.66, .92)], [(0, .38), (.85, .38), (1, .5), (.9, .58), (0, .58)]],
    'Y': [[(0, 1), (.33, 1), (.66, .4), (.36, .4)], [(.67, 1), (1, 1), (.64, .4), (.34, .4)], [(.34, 0), (.66, 0), (.66, .5), (.34, .5)]],
    'F': [[(0, 0), (.32, 0), (.32, 1), (0, 1)], [(0, .78), (.95, .78), (.95, 1), (0, 1)], [(0, .39), (.85, .39), (.85, .61), (0, .61)]],
    'T': [[(.34, 0), (.66, 0), (.66, 1), (.34, 1)], [(0, .78), (1, .78), (1, 1), (0, 1)]],
    '!': [[(.3, .3), (.7, .3), (.8, 1), (.2, 1)], [(.3, 0), (.7, 0), (.7, .2), (.3, .2)]],
})
del izquierda.LETRAS['O']   # con las esquinas cortadas
izquierda.LETRAS['O'] = [[(0, .15), (.32, .15), (.32, .85), (0, .85)], [(.68, .15), (1, .15), (1, .85), (.68, .85)], [(0, .84), (.2, 1), (.8, 1), (1, .84), (.7, .78), (.3, .78)], [(0, .16), (.3, .22), (.7, .22), (1, .16), (.8, 0), (.2, 0)]]


def tinte(color, x, y):
    """Lugar de la hoja donde esta esa pintura. x solo la mancha un poco; y va de 0 abajo a 1 arriba."""
    i = murales_tex.TIRAS.index(color)
    return [(768 + 36.75 * (i + .5) + 9 * np.sin(x * 1.7)) / 1024, (682 + 12 + (1 - np.clip(y, 0, 1)) * 312) / 1024]


class Pared:
    """Una pared vista de frente: m crece hacia la derecha de quien la mira, y es la altura en metros."""

    def __init__(self, Z, P, n, s, h, signo):
        self.Z, self.signo = Z, signo
        k = np.argsort(-s)
        self.m, self.P, self.n, self.h = -s[k], P[k], n[k], np.broadcast_to(h, s.shape)[k]

    def en(self, m):
        return [np.array([np.interp(m, self.m, A[:, k]) for k in range(3)]) for A in (self.P, self.n)] + [np.interp(m, self.m, self.h)]

    def punto(self, m, y, fuera):
        p, n, _ = self.en(m)
        return p + n * fuera + [0, y, 0]

    def cuadro(self, a, b, y0, y1, uv, fuera, capa):
        """Rectangulo pegado a la pared. y0 e y1 reciben la altura del muro; uv recibe x e y entre 0 y 1."""
        a, b = max(a, self.m[0]), min(b, self.m[-1])
        if b - a < .3:
            return
        corte = np.unique(np.r_[a, self.m[(self.m > a + .05) & (self.m < b - .05)], b])
        for c, d in zip(corte, corte[1:]):
            q, w = [], []
            for m, arriba in ((c, 0), (d, 0), (d, 1), (c, 1)):
                h = self.en(m)[2]
                q.append(self.punto(m, y1(h) if arriba else y0(h), fuera))
                w.append(uv((m - a) / (b - a), arriba))
            self.Z.cara(q, w, self.en((c + d) / 2)[1], capa, 'medio')

    def panel(self, a, b, pieza, y0, y1, fuera=.13):
        capa, fila, u0, u1 = PZ[pieza]
        self.cuadro(a, b, y0, y1, lambda x, y: [(u0 + (u1 - u0) * x) / 16, (fila + .985 - .97 * y) / 3], fuera, capa)

    def paneles(self, lista, y0=lambda h: 0, y1=lambda h: h - .02):
        for (a, pieza), b in zip(lista[:-1], [q[0] for q in lista[1:]]):
            self.panel(a * self.signo, b * self.signo, pieza, y0, y1)

    def frase(self, de, a, piezas, alto, fondo, borde, letra):
        """Fondo de un color y letras de poligonos con dos bordes."""
        a0, b0 = de * self.signo, a * self.signo
        lomo = .86 if fondo == 'negro' else .93
        self.cuadro(self.m[0], self.m[-1], lambda h: 0, lambda h: h * lomo, lambda x, y: tinte(fondo, x * 9, y), .115, 'mural1')
        if fondo == 'negro':   # encima queda la franja blanca del muro
            self.cuadro(self.m[0], self.m[-1], lambda h: h * lomo, lambda h: h - .01, lambda x, y: tinte('blanco', x * 9, y), .115, 'mural1')
        unidad = (b0 - a0) / sum(p[1] if i == 0 or p[2:] != (0, .46) else 0 for i, p in enumerate(piezas))
        x = a0
        for texto, ancho, f0, f1 in piezas:
            if (f0, f1) == (0, .46):   # la palabra chiquita de abajo va debajo de la anterior
                x -= ancho * unidad
            w = ancho * unidad / len(texto)
            for i, l in enumerate(texto):
                for j, poli in enumerate(izquierda.LETRAS[l]):
                    q = np.array(poli, float)
                    h = self.en(x + (i + .5) * w)[2]
                    alza_ = lambda y: h * (alto[0] + (alto[1] - alto[0]) * (f0 + (f1 - f0) * y))
                    q = np.c_[x + (i + .07 + .86 * q[:, 0]) * w, alza_(q[:, 1])]
                    base, tope = alza_(0), alza_(1)
                    for e, color, fuera in ((.17, borde[0], .125), (.09, borde[1], .135), (0, letra, .145)):
                        r = q
                        if e:
                            r = (q[:, None] + np.array([[e, e * .4], [e * .4, e], [-e * .4, e], [-e, e * .4], [-e, -e * .4], [-e * .4, -e], [e * .4, -e], [e, -e * .4]])).reshape(-1, 2)
                            r = r[ConvexHull(r).vertices]
                        r = np.c_[r[:, 0], np.maximum(r[:, 1], .02)]
                        Q, U = [self.punto(m, y, fuera + .0016 * j) for m, y in r], [tinte(color, m, (y - base) / (tope - base)) for m, y in r]
                        for c in range(1, len(r) - 1, 2):   # en cuadrilateros; el ultimo puede ser un triangulo
                            c = [0, c, c + 1, min(c + 2, len(r) - 1)]
                            self.Z.cara([Q[z] for z in c], [U[z] for z in c], self.en(x + i * w)[1], 'mural1', 'medio')
            x += ancho * unidad


def decora(Z, P, n, s, h, x, signo):
    W = Pared(Z, P, n, s, h, signo)
    if 'frase' in x:
        W.frase(**x['frase'])
    if 'paneles' in x:
        W.paneles(x['paneles'], y1=(lambda t: min(t - .02, x['banda'])) if 'banda' in x else (lambda t: t - .02))
    return W


def contiene(Z, K, v, ii, e, P, n, s, alto, x):
    izquierda.contiene(Z, K, v, ii, e, P, n, s, alto, x)
    a, b = alto if isinstance(alto, tuple) else (alto, alto)
    decora(Z, P, n, s, suave(np.interp(-s, x['tramo'], (a, b))), x, x['signo'])


MATAS = []   # donde van las matas de los taludes


def talud(Z, K, v, ii, e, P, n, s, alto, x):
    """Muro bajo y detras un talud de pasto que tapa el corte vertical del terreno."""
    contiene(Z, K, v, ii, e, P, n, s, alto, x)
    a, b = alto if isinstance(alto, tuple) else (alto, alto)
    h = suave(np.interp(-s, x['tramo'], (a, b)))
    q = np.arange(.1, 3.6, .1)
    X, Zz = v.pone(ii[:, None], e[:, None] + q, 'D')
    f, t = K.pisos.rayo(np.c_[X.ravel() + .003, np.repeat(v.y[ii] + 9, len(q)), Zz.ravel() + .004], np.tile([0, -1., 0], (X.size, 1)))
    y = np.where(f >= 0, np.repeat(v.y[ii] + 9, len(q)) - t, np.nan).reshape(X.shape)
    y = np.where(np.isfinite(y), y, P[:, 1:2])
    y[:, 0] = P[:, 1]   # el pie del muro
    sube = np.diff(y, axis=1) > .3
    k = np.where(sube.any(1), len(q) - 1 - sube[:, ::-1].argmax(1), 12)
    for _ in range(2):
        k = np.maximum(np.maximum(k, np.r_[k[1:], k[-1]]), np.r_[k[0], k[:-1]])
    k = np.minimum(k + 7, len(q) - 1)
    r = np.arange(len(ii))
    lejos, fin = q[k], np.maximum(y[r, k], P[:, 1] + h) + .1
    antes, viene = alza(P - n * .1, h - .03), 0
    alto_t = np.max([np.roll(y, w, 1) for w in (-1, 0, 1)], 0)   # el filo del corte no puede asomar
    alto_t = np.maximum(alto_t, np.minimum(np.maximum(np.r_[alto_t[1:], alto_t[-1:]], np.r_[alto_t[:1], alto_t[:-1]]), alto_t + .5))
    for c in (.25, .45, .6, .7, .8, .9, 1.):
        X, Zz = v.pone(ii, e + .1 + (lejos - .1) * c, 'D')
        parejo = P[:, 1] + h - .03 + (fin - P[:, 1] - h + .03) * (c + .35 * np.sin(np.pi * c) * (c < 1))
        esta = np.c_[X, np.maximum(parejo, alto_t[r, np.clip(np.round((lejos * c - q[0]) / .1).astype(int), 1, len(q) - 2)] + .06), Zz]
        Z.cinta(antes, esta, s / 7, .1 + .3 * viene, .1 + .3 * c, [0, 1, 0], 'prado', 'suelo')
        antes, viene = esta, c
        if c in (.25, .7):
            MATAS.extend(esta[1:-1:x.get('matas', 3)])
    for j, o in ((0, -1), (-1, 1)):
        t = P[1] - P[0] if j == 0 else P[-1] - P[-2]
        a, b = P[j] - n[j] * .1, antes[j]
        Z.cara([a - [0, .3, 0], [b[0], a[1] - .3, b[2]], b, a + [0, h[j] - .03, 0]], [[0, .3], [.3, .3], [.3, 0], [0, .1]], t * o, 'prado', 'medio')


def postes(Z, P, t, alto):
    """Un pilar de concreto en cada punto; t es la direccion del muro."""
    for p in P:
        Z.caja(p[[0, 2]], t[[0, 2]] / np.hypot(t[0], t[2]), .2, .3, p[1] - .4, p[1] + alto + .03, 'concreto')


def tapia(Z, K, v, ii, e, P, n, s, alto, x):
    """Muro suelto pintado, con reja negra encima."""
    frentes.muro(Z, P, n, s, alto, C)
    decora(Z, P, n, s, alto, x, x['signo'])
    frentes.reja(Z, P, n, s, alto, x['reja'], 'reja_negra')


def doble(Z, K, v, ii, e, P, n, s, alto, x):
    """Muro bajo de concreto, un escalon de pasto y detras el muro alto de ladrillo con su reja."""
    frentes.muro(Z, P, n, s, alto, C)
    decora(Z, P, n, s, alto, x, x['signo'])
    Q = P - n * 1.15
    total = alto + 2.25
    frentes.muro(Z, Q, n, s, total, O)
    Z.cinta(alza(P - n * .1, alto - .03), alza(Q + n * .1, alto + .16), s / 7, 0, .16, [0, 1, 0], 'prado', 'medio')
    W = Pared(Z, Q, n, s, total, x['signo'])
    W.paneles(x['arriba'], y0=lambda h: alto + .1)
    for m, *_ in x['arriba']:
        i = np.abs(-s * x['signo'] - m).argmin()
        postes(Z, W.en(m * x['signo'])[0][None], P[min(i + 1, len(P) - 1)] - P[max(i - 1, 0)], total)
    frentes.reja(Z, Q, n, s, total, 1.1, 'reja_negra')
    for j, o in ((0, -1), (-1, 1)):   # las puntas del escalon
        t = P[1] - P[0] if j == 0 else P[-1] - P[-2]
        a, b = P[j], Q[j]
        Z.cara([a - [0, .4, 0], b - [0, .4, 0], b + [0, alto + .16, 0], a + [0, alto - .03, 0]], [[0, 1], [.3, 1], [.3, .6], [0, .6]], t * o, C, 'medio')


frentes.EXTRA.update(contiene=contiene, tapia=tapia, doble=doble, talud=talud, nada=lambda *_: None)


def sobre(K, cuenta):
    """Pintura sobre paredes que ya estan: se busca su cara con rayos desde la via."""
    Z = Piezas(K.R)
    E = Escena(K.p, K.f[np.array([x[2] == 'medio' for x in K.nombres])[K.I[:, 0]]])
    for via, de, a, x in SOBRE:
        v, signo = K.A.V[via], 1 if via.endswith('i') else -1
        real = -v.s if signo > 0 else v.s
        ii = np.flatnonzero((real > de - 1) & (real < a + 1))
        d = np.c_[np.cos(v.h[ii]), np.zeros(len(ii)), np.sin(v.h[ii])]
        q = np.zeros(len(ii))
        for h in (1.2, 1.7):
            f, t = E.rayo(np.c_[v.x[ii], v.y[ii] + h, v.z[ii]], d)
            q = np.maximum(q, np.where((f >= 0) & (t < 16), t, 0))
        bien = q > 1
        print(via, de, 'pared a', q.round(2))
        ii, q = ii[bien], q[bien]
        q = np.where(np.abs(q - np.median(q)) < 1.5, q, np.median(q))
        X, z = v.pone(ii, q, 'D')
        y = K.alto(*v.pone(ii, q - .5, 'D'), v.y[ii])
        P = np.c_[X, suave(y, 3), z]
        X, z = v.pone(ii, q - 1, 'D')
        n = np.c_[X, P[:, 1], z] - P
        W = Pared(Z, P - n * .09, n, v.s[ii], x['tope'], signo)
        if 'frase' in x:
            W.frase(**x['frase'])
        for k, c in enumerate(np.arange(W.m[0] + 2, W.m[-1], 4) if 'marcos' in x else ()):
            W.cuadro(c - 1.62, c + 1.62, lambda h: .52, lambda h: 2.28, lambda p, o: tinte('negro', p, o), .115, 'mural1')
            W.panel(c - 1.52, c + 1.52, x['marcos'][k * 2 % 3], lambda h: .62, lambda h: 2.18, .13)
        cuenta['sobre'] += 1
    # El filo del corte se dobla hacia la calle y ahi el terreno se ve por detras: se le pone la otra cara.
    pq = K.p[K.f]
    n = np.cross(pq[:, 1] - pq[:, 0], pq[:, 2] - pq[:, 0])
    n /= np.maximum(np.linalg.norm(n, axis=1), 1e-9)[:, None]
    tipo, da = np.array([x[2] for x in K.nombres])[K.I[:, 0]], np.zeros(len(K.f), bool)
    for via, de, a in (('N', 1918, 2300), ('Ni', -3872, -3862)):
        en, d, y = K.lugar(via, de, a, K.cen[:, 0], K.cen[:, 2])
        v = K.A.V[via]
        i = v.lugar(K.cen[:, 0], K.cen[:, 2])[2]
        da |= en & (tipo == 'suelo') & (d > .4) & (d < 5) & (K.cen[:, 1] - y > .8) & (n[:, 0] * np.cos(v.h[i]) + n[:, 2] * np.sin(v.h[i]) > .08)
    s, q, _ = K.A.V['N'].lugar(K.cen[:, 0], K.cen[:, 2])[:3]
    da |= (s > 2248) & (s < 2253) & (q > 13) & (q < 15.5) & (tipo == 'medio') & np.isin(K.clase, [8])
    for j in np.flatnonzero(da):
        p, piel = pq[j], str(K.piel(j))
        Z.cara([*p, p[2]], (p[:, [0, 2]] / 7 + (p[:, 1:2] / 7))[[0, 1, 2, 2]], -n[j], piel, 'medio')
    cuenta['reversos'] = int(da.sum())
    for ruta in archivos():
        if ruta.stem in Z.mallas():
            guarda(ruta, une(lee(ruta), Z.mallas()[ruta.stem]))


def siembra(K, cuenta):
    """Matas en los taludes nuevos, copiadas de las que ya hay. Van al final de la tabla."""
    g, G = np.random.default_rng(21), ronda.lee_tabla(K.A, 'arboles.bin', 6)
    ejemplo = G[(G[:, 5] > 31)]
    ejemplo = ejemplo[ejemplo[:, 3] > np.median(ejemplo[:, 3])]
    M = np.array(MATAS) + np.c_[g.uniform(-.5, .5, len(MATAS)), np.full(len(MATAS), -.1), g.uniform(-.5, .5, len(MATAS))]
    N = np.c_[M[:, 0] * 10, M[:, 2] * 10, (M[:, 1] - 2000) * 20, ejemplo[g.integers(len(ejemplo), size=len(M)), 3:]]
    G = np.vstack([G, np.round(N).astype(G.dtype)])
    ronda.deja(K.A, 'arboles.bin', G, np.ones(len(G), bool))
    cuenta['matas'] = len(M)


def libera(K, cuenta):
    """Lo que llevaba mural1 es, en las fotos, un muro bajo de concreto sin pintar."""
    A = K.R['a']
    v = K.A.V['N']
    for ruta in archivos():
        mallas, toca = lee(ruta), False
        for m in mallas:
            if m['k'] == 'a' and m['t'] == 'suelo':   # filos del terreno que habian quedado pintados
                w = np.flatnonzero(np.isin(m['l'], [A.index(n) for n in ('graf_muro', 'graf_arte', 'graf_otro')]))
                s = v.lugar(m['p'][w, 0], m['p'][w, 2])[0]
                w = w[(s > 2100) & (s < 2300)]
                if len(w):
                    m['l'], m['uv'], toca = m['l'].copy(), m['uv'].copy(), True
                    m['l'][w] = A.index('prado')
                    m['uv'][w] = (m['p'][w][:, [0, 2]] - m['p'][w][:, [0, 2]].min(0)) / 7
                    cuenta['filos'] += len(w)
            w = np.flatnonzero(m['l'] == A.index('mural1')) if m['k'] == 'a' else ()
            if not len(w):
                continue
            s, _, i = v.lugar(m['p'][w, 0], m['p'][w, 2])
            m['l'], m['uv'] = m['l'].copy(), m['uv'].copy()
            m['l'][w] = A.index(C)
            m['uv'][w] = np.c_[(2300 - np.nan_to_num(s, nan=2000)) / 4, 2 - (m['p'][w, 1] - v.y[i]) / 4]
            cuenta['mural1'] += len(w)
            toca = True
        if toca:
            guarda(ruta, mallas)


def hoja(R):
    paginas, i = {}, R.index('mural1')
    recorte(paginas, i, np.asarray(murales_tex.capa()).astype(float))
    paginas[i // 16].save(PISTA / f'a{i // 16}.webp', quality=88, method=5)


if __name__ == '__main__':
    K, cuenta = izquierda.calle(*sys.argv[1:3]), collections.Counter()
    # Los muros pintados viejos estan en la clase de las casas: aqui cuentan como muros, para poder quitarlos.
    viejo = np.isin([str(K.piel(j)) if c == frentes.CASAS else '' for j, c in enumerate(K.clase)], ['graf_muro', 'graf_arte', 'graf_otro'])
    K.clase = np.where(viejo, 8, K.clase)
    monte = np.array([c == frentes.CASAS and str(K.piel(j)) == 'bosque' for j, c in enumerate(K.clase)])   # cortes del terreno, no casas
    K.casas = Escena(K.p, K.f[(K.clase == frentes.CASAS) & ~monte & np.array([x[2] == 'medio' for x in K.nombres])[K.I[:, 0]]])
    # Las espaldas de esos muros miden mas de 5 m con lo enterrado, y frentes.py las tomaria por postes.
    K.viejo = viejo | (K.clase == 8) & np.array([str(K.piel(j)) == C for j in range(len(K.f))]) & (np.ptp(K.p[K.f][:, :, 1], 1) < 8)
    libera(K, cuenta)
    hoja(K.R['a'])
    frentes.TABLA = []
    for via, de, a, que, d, alto, x in TABLA:
        espejo = via.endswith('i')
        x = dict(x, signo=1 if espejo else -1, tramo=(de, a) if espejo else (-a, -de))
        frentes.TABLA.append((via, -a, -de, que, d, alto, x) if espejo else (via, de, a, que, d, alto[::-1] if isinstance(alto, tuple) else alto, x))
    en, *_ = K.lugar('Ni', -3869, -3846, K.cen[:, 0], K.cen[:, 2])
    K.viejo &= viejo | ~en
    K.clase = np.where(en & ~viejo, frentes.CASAS, K.clase)   # ahi solo se quita lo pintado, no el puente
    linea, cierre, corte = K.linea, frentes.tapa, K.escalon
    K.linea = lambda via, de, a, d, fondo=0, al_corte=True: linea(via, de, a, d, fondo, via == 'N' and d < 4)

    def escalon(v, ii, hasta):
        """El corte mas cercano en 8 m a la redonda, y un poco mas aca para que quepa el talud."""
        pie = np.nan_to_num(corte(v, ii, hasta), nan=hasta - 1.6)
        return np.maximum(minimum_filter1d(np.minimum(pie, hasta - 1.6), 9, mode='nearest') - .55, .75)

    K.escalon = escalon
    frentes.tapa = lambda Z, K, v, via, de, a, ancho: cierre(Z, K, v, via, de + 1, a - 1, ancho)
    frentes.principal(*sys.argv[1:3], K)
    siembra(K, cuenta)
    sobre(izquierda.calle(*sys.argv[1:3]), cuenta)
    print(dict(cuenta))
