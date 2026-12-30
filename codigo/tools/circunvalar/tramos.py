"""Los tramos que faltaban de la avenida, segun fotos cada 10 m: gaviones, escaleras y murales junto al Parque Nacional,
la reja de lamas, las ventanas del tunel y las jardineras de ladrillo del norte, y el parqueadero de ladrillo de N 7464.

Uso, desde codigo/ y una sola vez sobre el mapa que dejo murales.py:
  python3 tools/circunvalar/tramos.py vias.json corte
Despues va dorso.py `arregla repaso` y cercas.mjs.
La planta del parqueadero sale de la ortofoto 2025 de Bogota (IDECA, CC BY 4.0) y su altura, de dos fotos. Lo demas es a ojo.
"""
import collections
import sys

import numpy as np
from scipy.ndimage import minimum_filter1d
from scipy.spatial import cKDTree
from shapely import points
from shapely.geometry import Polygon
from shapely.ops import unary_union

import frentes
import izquierda
import murales
import ronda
from bordes import Piezas, alza, guarda, lee, suave
from mundo import Escena, archivos, une

C, L, O, CLARO, G, AMAR = 'concreto_muro', 'ladrillo', 'lad_osc', 'lad_claro', 'i_mampos', 'i_qamar'
FRONTERA = dict(de=1704.5, a=1696.6, piezas=[('FRONTERA', 8, 0, 1)], alto=(.08, .92), fondo='negro', borde=('blanco', 'negro'), letra='rojo')
TABLA = [
    # Calzada norte-sur, costado occidental
    ('S', 327, 367, 'lamas', 2, 1.5, dict(cambia=1, hasta=3.2)),
    ('S', 443, 541, 'piso', 0, 4, {}),
    ('S', 446, 461, 'jardinera', 1.6, .9, dict(piel=O)),
    ('S', 463, 488, 'jardinera', 1.9, .5, dict(piel=O)),
    ('S', 466, 482, 'muro', 3.7, 2.1, dict(piel=O)),
    ('S', 490, 511, 'jardinera', 1.6, .7, dict(piel=O)),
    ('S', 519, 535, 'jardinera', 1.6, .9, dict(piel=O)),
    ('S', 524, 561, 'nada', 1.5, 0, dict(cambia=1, hasta=3)),
    ('S', 540, 550, 'muro', 1.7, 1.2, dict(piel=CLARO)),
    ('S', 552, 562, 'jardinera', 1.6, .45, dict(piel='metal_osc')),
    # Calzada sur-norte, costado oriental: el Parque Nacional
    ('N', 1662, 1717, 'nada', 1.5, 0, dict(cambia=1, hasta=4)),
    ('N', 1728, 1757, 'nada', 1.5, 0, dict(cambia=1, hasta=4)),
    ('N', 1757, 1784, 'nada', 1.5, 0, dict(cambia=1, hasta=4)),
    ('N', 2674, 2702, 'nada', 1.5, 0, dict(cambia=1, hasta=4)),
    ('N', 1670.5, 1677.5, 'gradas', 1.4, 2.6, {}),
    ('N', 1679, 1686, 'contiene', 1.5, 1.5, dict(piel=C, paneles=[(1686, 'siko'), (1682.5, 'kaze_plata'), (1679,)])),
    ('N', 1685.5, 1692, 'gradas', 1.4, 2.8, {}),
    ('N', 1691, 1696.5, 'muralla', 1.3, 1.5, dict(piel=C, plano=1, paneles=[(1696.5, 'azul'), (1693.7, 'rayos'), (1691,)])),
    ('N', 1696.5, 1704.5, 'muralla', 1.3, 1.5, dict(piel=C, plano=1, frase=FRONTERA)),
    ('N', 1704.5, 1710, 'muralla', 1.3, 1.5, dict(piel=C, plano=1, paneles=[(1710, 'flores'), (1707.2, 'pajaro'), (1704.5,)])),
    ('N', 1709.5, 1716, 'gradas', 1.4, 2.8, {}),
    ('N', 1670, 1712, 'parapeto', 10.6, .55, {}),
    ('N', 1728, 1757, 'talud', 1.2, .14, dict(piel=C, plano=1, matas=1)),
    ('N', 1757, 1783, 'gavion', 1.3, 2.85, dict(piel=G, plano=1.5)),
    ('N', 2640, 2702, 'talud', 1.2, .12, dict(piel=C, plano=1, matas=2)),
    ('N', 2688, 2702, 'baranda', .75, .8, {}),
]
TUNEL = [376, 436, 5.2]   # S: de, a, cada cuantos metros hay una ventana
PARQUEADERO = np.array([(-518.3, 1733.2), (-535.3, 1736.7), (-538.3, 1730.4), (-531.2, 1721.6), (-517.2, 1726)])
ALTO, RANURAS = 7.7, ((3.05, 3.5), (5.6, 6.05))
ARBOLES = [('S', 444, 3.2), ('S', 485, 3.4), ('S', 523, 2.4), ('S', 530, 2.6)]


def pie_y(K, v, ii, q, y0):
    """El suelo a q metros del borde."""
    X, z = v.pone(ii, q, 'D')
    f, t = K.pisos.rayo(np.c_[X + .003, np.full(len(ii), 12.) + y0, z + .004], np.tile([0, -1., 0], (len(ii), 1)))
    return np.where(f >= 0, y0 + 12 - t, y0)


def lamas(Z, K, v, ii, e, P, n, s, alto, x):
    """Viga de concreto sobre bloques amarillos y encima laminas verticales giradas."""
    d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P[:, [0, 2]], axis=0), axis=1))]
    en = lambda q: np.array([np.interp(q, d, P[:, k]) for k in range(3)])
    frentes.muro(Z, P - n * .12, n, s, .34, C)
    A, B = alza(P + n * .16, .34), alza(P + n * .16, .62)
    Z.cinta(A, B, s / 4, .2, 0, n, C, 'medio')
    Z.cinta(B, alza(P - n * .28, .62), s / 4, 0, .1, [0, 1, 0], 'concreto', 'medio')
    Z.cinta(alza(P - n * .28, .34), alza(P - n * .28, .62), s / 4, .2, 0, -n, C, 'medio')
    Z.cinta(A, alza(P - n * .28, .34), s / 4, 0, .1, [0, -1, 0], 'concreto', 'medio')
    for q in np.arange(.13, d[-1] - .1, .21):
        p, t = en(q), en(min(q + .2, d[-1])) - en(max(q - .2, 0))
        t = t[[0, 2]] / np.hypot(*t[[0, 2]])
        g = np.array([t[0] * .72 - t[1] * .69, t[0] * .69 + t[1] * .72])
        Z.caja(p[[0, 2]] - n[0][[0, 2]] * .06, g, .2, .05, p[1] + .6, p[1] + .62 + alto, 'concreto')
    for q in np.arange(1.2, d[-1] - .5, 4.6):
        p, t = en(q), en(min(q + .2, d[-1])) - en(max(q - .2, 0))
        k = n[np.abs(d - q).argmin()]
        Z.caja((p + k * .12)[[0, 2]], t[[0, 2]] / np.hypot(*t[[0, 2]]), .5, .34, p[1] - .2, p[1] + .5, AMAR, 'medio')
    for a in (.2, .85):   # los dos travesanos de atras
        Z.cinta(alza(P - n * .2, .62 + a), alza(P - n * .2, .7 + a), s / 4, 0, .02, -n, 'concreto', 'cerca')


def gradas(Z, K, v, ii, e, P, n, s, alto, x):
    """Escalera de ladrillo que sube el talud."""
    m, u = len(ii) // 2, np.array([0, 1., 0])
    dentro, t = -n[m], P[-1] - P[0]
    largo, base = np.hypot(t[0], t[2]), P[:, 1].min()
    t = np.array([t[0], 0, t[2]]) / largo
    c0 = np.array([P[:, 0].mean(), 0, P[:, 2].mean()])
    paso, N = .4, int(round(alto / .165))
    for k in range(N):
        fondo = paso if k < N - 1 else 1.6
        c, y = c0 + dentro * (paso * k + fondo / 2), base + alto * (k + 1) / N
        a, b, d = t * largo / 2, dentro * fondo / 2, u
        F = c - b
        Z.cara([F - a + u * (y - alto / N - (.5 if k == 0 else .02)), F + a + u * (y - alto / N - (.5 if k == 0 else .02)), F + a + u * y, F - a + u * y], [[0, .06], [largo / 3, .06], [largo / 3, 0], [0, 0]], -dentro, O, 'medio')
        Z.cara([c - a - b + u * y, c + a - b + u * y, c + a + b + u * y, c - a + b + u * y], [[0, 0], [largo / 3, 0], [largo / 3, fondo / 3], [0, fondo / 3]], u, L, 'medio')
        for w in (-1, 1):
            q = c + a * w
            Z.cara([q - b + u * (base - .6), q + b + u * (base - .6), q + b + u * y, q - b + u * y], [[0, 1], [.1, 1], [.1, 1 - (y - base) / 3], [0, 1 - (y - base) / 3]], t * w, O, 'medio')
    F = c0 + dentro * (paso * (N - 1) + 1.6)
    a = t * largo / 2
    Z.cara([F - a + u * (base - .5), F + a + u * (base - .5), F + a + u * (base + alto), F - a + u * (base + alto)], [[0, 1], [largo / 3, 1], [largo / 3, 0], [0, 0]], dentro, O, 'medio')
    for w in (-1, 1):   # la alfajia de los lados
        q = c0 + a * w
        A, B = q + u * (base - .1), q + dentro * (paso * N) + u * (base + alto)
        for j in range(4):
            p0, p1 = A + (B - A) * j / 4, A + (B - A) * (j + 1) / 4
            for g, h in ((t * .12, t), (-t * .12, -t)):
                Z.cara([p0 + g - u * .5, p1 + g - u * .5, p1 + g + u * .3, p0 + g + u * .3], [[0, .3], [.4, .3], [.4, 0], [0, 0]], h, O, 'medio')
            Z.cara([p0 - t * .12 + u * .3, p0 + t * .12 + u * .3, p1 + t * .12 + u * .3, p1 - t * .12 + u * .3], [[0, 0], [.06, 0], [.06, .4], [0, .4]], u, 'concreto', 'medio')
        Z.cara([A - t * .12 - u * .5, A + t * .12 - u * .5, A + t * .12 + u * .3, A - t * .12 + u * .3], [[0, .3], [.06, .3], [.06, 0], [0, 0]], -dentro, O, 'medio')
    Z.choque(np.array([c0 - a + u * base, c0 + u * base, c0 + a + u * base]), .8, 0)


def parapeto(Z, K, v, ii, e, P, n, s, alto, x):
    """El murete amarillo del parqueadero, arriba del talud."""
    Q = np.c_[P[:, 0], suave(pie_y(K, v, ii, e, v.y[ii]), 3), P[:, 2]]
    frentes.muro(Z, Q, n, s, alto, C)
    Z.cinta(alza(Q + n * .13, -.05), alza(Q + n * .13, alto + .01), s / 4, .2, 0, n, AMAR, 'medio')
    Z.cinta(alza(Q + n * .13, alto + .01), alza(Q - n * .13, alto + .01), s / 4, 0, .07, [0, 1, 0], AMAR, 'medio')


def gavion(Z, K, v, ii, e, P, n, s, alto, x):
    """Cajas de malla llenas de piedra, en hiladas que se van metiendo."""
    murales.talud(Z, K, v, ii, e, P, n, s, alto, x)
    retorno(Z, P, n, alto, G)
    hilada = alto / 5
    for k in range(5):
        g = .34 - .05 * k
        A, B = alza(P + n * g, k * hilada - (.4 if k == 0 else 0)), alza(P + n * (g - .015), (k + 1) * hilada)
        Z.cinta(A, B, s / 1.3 + k * .37, .45 * (k + 1), .45 * k, n, G, 'medio')
        Z.cinta(B, alza(P + n * (g - .07 if k < 4 else .1), (k + 1) * hilada + .002), s / 2, 0, .04, [0, 1, 0], G, 'medio')
        Z.cinta(alza(P + n * (g + .004), (k + 1) * hilada - .05), alza(P + n * (g + .004), (k + 1) * hilada), s / 4, 0, .01, n, 'metal_osc', 'medio')
    for j, o in ((0, -1), (-1, 1)):
        t = P[1] - P[0] if j == 0 else P[-1] - P[-2]
        a, b, u = P[j] + n[j] * .34, P[j] + n[j] * .1, np.array([0, 1., 0])
        Z.cara([a - u * .4, b - u * .4, b + u * alto, P[j] + n[j] * .14 + u * alto], [[0, 1.4], [.12, 1.4], [.12, 0], [0, 0]], t * o, G, 'medio')


def retorno(Z, P, n, alto, piel, fondo=2.2):
    """Las puntas del muro doblan hacia el talud y tapan su costado."""
    u = np.array([0, 1., 0])
    for j, o in ((0, -1), (-1, 1)):
        t = (P[1] - P[0] if j == 0 else P[-1] - P[-2]) * [1, 0, 1]
        t = t / np.linalg.norm(t) * o
        a, b = P[j] + n[j] * .11 + t * .06, P[j] - n[j] * fondo + t * .06
        for w in (0, -.12):
            q = t * w
            Z.cara([a + q - u * .4, b + q - u * .4, b + q + u * (alto + .25), a + q + u * alto], [[0, (alto + .4) / 4], [fondo / 4, (alto + .4) / 4], [fondo / 4, 0], [0, 0]], t if w == 0 else -t, piel, 'medio')
        Z.cara([a + u * alto, b + u * (alto + .25), b - t * .12 + u * (alto + .25), a - t * .12 + u * alto], [[0, 0], [fondo / 4, 0], [fondo / 4, .04], [0, .04]], u, piel, 'medio')


def muralla(Z, K, v, ii, e, P, n, s, alto, x):
    murales.talud(Z, K, v, ii, e, P, n, s, alto, x)
    retorno(Z, P, n, alto, C)


frentes.EXTRA.update(muralla=muralla, lamas=lamas, gradas=gradas, parapeto=parapeto, gavion=gavion)


def rebaja(cuenta):
    """En N 7464 el terreno hacia una loma donde esta el parqueadero: se baja al nivel del anden."""
    frente = Polygon([(-516.5, 1733), (-519, 1745), (-538, 1743), (-537, 1736), (-538.3, 1730.4), (-531.2, 1721.6), (-517.2, 1726)])
    zona, y0 = unary_union([frente, Polygon(PARQUEADERO).buffer(.8)]), None
    def baja(p, y):
        d = zona.distance(points(p))
        meta = 2642.72 + .02 * np.maximum(1743 - p[:, 1], 0)
        return np.where(d < 4, np.maximum(y - meta, 0) * (1 - np.clip(d / 4, 0, 1) ** 2 * (3 - 2 * np.clip(d / 4, 0, 1))), 0)
    calles = [i for i, h in enumerate(cuenta['hojas']) if h.startswith('asfalto')]
    calle = cKDTree(np.vstack([m['p'][np.isin(m['l'], calles)] for ruta in archivos() for m in lee(ruta) if m['t'] == 'suelo' and m['k'] == 'a'])[:, [0, 2]])
    for ruta in archivos():
        mallas, toca = lee(ruta), False
        for m in mallas:
            cerca = np.abs(m['p'][:, [0, 2]] - [-528, 1734]).max(1) < 26
            if not cerca.any() or m['t'] not in ('suelo', 'medio', 'cerca'):
                continue
            w = np.flatnonzero(cerca)
            p = m['p'][w]
            if m['t'] == 'suelo':
                # las calles no se mueven, y lo que las toca tampoco
                delta = baja(p[:, [0, 2]], p[:, 1]) * np.clip((calle.query(p[:, [0, 2]])[0] - .1) / 1.6, 0, 1)
                m['p'] = m['p'].copy()
                m['p'][w, 1] -= delta
                cuenta['rebajados'] += int((delta > .05).sum())
                toca |= bool((delta > .01).any())
        if toca:
            guarda(ruta, mallas)
    return baja


def parqueadero(Z, y0):
    """Tres pisos de ladrillo con dos ranuras de ventilacion, y la terraza de tableta arriba."""
    P, u = PARQUEADERO, np.array([0, 1., 0])
    centro, tope = P.mean(0), y0 + ALTO
    en = lambda q, y: np.array([q[0], y, q[1]])
    recorre = 0
    for i, a in enumerate(P):
        b = P[(i + 1) % len(P)]
        t = (b - a) / np.linalg.norm(b - a)
        w = np.array([t[1], -t[0]])
        w = w if w @ ((a + b) / 2 - centro) > 0 else -w
        n, largo = np.array([w[0], 0, w[1]]), np.linalg.norm(b - a)
        def cuadro(d0, d1, h0, h1, piel, saca=0, esc=3):
            q0, q1 = a + t * d0 + w * saca, a + t * d1 + w * saca
            Z.cara([en(q0, y0 + h0), en(q1, y0 + h0), en(q1, y0 + h1), en(q0, y0 + h1)], [[(recorre + d0) / esc, -h0 / esc], [(recorre + d1) / esc, -h0 / esc], [(recorre + d1) / esc, -h1 / esc], [(recorre + d0) / esc, -h1 / esc]], n, piel, 'medio')
        vano = (.55, largo - .55) if i in (0, 1, 4) else None
        nivel = -1.5
        for r0, r1 in RANURAS if vano else ():
            cuadro(0, largo, nivel, r0, O)
            cuadro(0, vano[0], r0, r1, O)
            cuadro(vano[1], largo, r0, r1, O)
            cuadro(*vano, r0, r1, 'metal_osc', -.35)
            q0, q1 = a + t * vano[0], a + t * vano[1]
            for h, lado in ((r0, u), (r1, -u)):   # el fondo del vano
                Z.cara([en(q0, y0 + h), en(q1, y0 + h), en(q1 - w * .35, y0 + h), en(q0 - w * .35, y0 + h)], [[0, 0], [largo / 4, 0], [largo / 4, .1], [0, .1]], lado, 'concreto', 'medio')
            for d, o in ((vano[0], 1), (vano[1], -1)):
                q = a + t * d
                Z.cara([en(q, y0 + r0), en(q - w * .35, y0 + r0), en(q - w * .35, y0 + r1), en(q, y0 + r1)], [[0, 0], [.1, 0], [.1, .1], [0, .1]], np.array([t[0], 0, t[1]]) * o, 'concreto', 'medio')
            for d in np.arange(vano[0] + 1.4, vano[1] - .6, 4.2):   # machones
                cuadro(d, d + .32, r0, r1, 'concreto', -.06, 4)
            for d in np.arange(vano[0] + .15, vano[1], .3):   # las varillas
                cuadro(d, d + .035, r0, r1, 'baranda_vieja', -.12, 4)
            nivel = r1
        cuadro(0, largo, nivel, ALTO, O)
        cuadro(0, largo, ALTO - .16, ALTO + .02, 'concreto', .05, 4)
        q0, q1 = a, b
        Z.cara([en(q0 + w * .05, tope + .02), en(q1 + w * .05, tope + .02), en(q1 - w * .25, tope + .02), en(q0 - w * .25, tope + .02)], [[0, 0], [largo / 4, 0], [largo / 4, .08], [0, .08]], u, 'concreto', 'medio')
        Z.cara([en(q0 - w * .25, tope - .75), en(q1 - w * .25, tope - .75), en(q1 - w * .25, tope + .02), en(q0 - w * .25, tope + .02)], [[0, .25], [largo / 3, .25], [largo / 3, 0], [0, 0]], -n, O, 'medio')
        recorre += largo
    for i in range(1, len(P) - 1, 2):
        q = [P[0], P[i], P[i + 1], P[min(i + 2, len(P) - 1)]]
        Z.cara([en(x, tope - .7) for x in q], [np.array(x) / 3 for x in q], u, 'ladrillo_hueco', 'medio')
    Z.choque(np.array([en(P[0], y0), en((P[0] + P[1]) / 2, y0), en(P[1], y0)]), ALTO, 0)


def ventanas(K, Z, cuenta):
    """Las ranuras del muro del tunel, por donde entra la luz, y los garabatos blancos de abajo."""
    v = K.A.V['S']
    E = Escena(K.p, K.f[np.array([x[2] == 'medio' for x in K.nombres])[K.I[:, 0]]])
    ii = np.flatnonzero((v.s > TUNEL[0] - 1) & (v.s < TUNEL[1] + 1))
    d = np.c_[np.cos(v.h[ii]), np.zeros(len(ii)), np.sin(v.h[ii])]
    f, t = E.rayo(np.c_[v.x[ii], v.y[ii] + 2, v.z[ii]], d)
    bien = (f >= 0) & (t < 9)
    ii, q = ii[bien], t[bien]
    print('muro del tunel a', q.round(1))
    X, z = v.pone(ii, q, 'D')
    P = np.c_[X, v.y[ii], z]
    X, z = v.pone(ii, q - 1, 'D')
    n = np.c_[X, P[:, 1], z] - P
    W = murales.Pared(Z, P, n, v.s[ii], 5, -1)
    y = lambda h: lambda _: h
    for c in np.arange(W.m[0] + 3, W.m[-1] - 2, TUNEL[2]):
        W.cuadro(c - .52, c + .52, y(2.25), y(4.15), lambda a, b: [a * .25, b * .4], .03, 'concreto')
        W.cuadro(c - .4, c + .4, y(2.4), y(4), lambda a, b: murales.tinte('negro', a, b), .045, 'mural1')
        W.cuadro(c - .17, c + .17, y(2.6), y(3.85), lambda a, b: [.4 + a * .05, .4 + b * .1], .06, 'i_qblanco')
        cuenta['ventanas'] += 1
    for a, b, pieza in ((-431, -426, 'kaze_plata'), (-422, -418, 'tren'), (-414, -409, 'kaze'), (-407, -402, 'kaze_plata'), (-397, -393, 'tren'), (-389, -384, 'kaze_plata')):
        W.panel(a, b, pieza, y(.1), y(2), .04)


if __name__ == '__main__':
    from mundo import hojas
    cuenta = collections.Counter()
    cuenta['hojas'] = hojas()['a']
    baja = rebaja(cuenta)
    del cuenta['hojas']
    K = izquierda.calle(*sys.argv[1:3])
    A, v = K.A, K.A.V['S']
    A.libre['S'] = A.libre['S'] | (v.s > 320) & (v.s < 566)   # al costado derecho no hay otra via hasta La Calera
    pintado = np.array([c == frentes.CASAS and str(K.piel(j)) in ('graf_muro', 'graf_arte', 'graf_otro') for j, c in enumerate(K.clase)])
    K.clase = np.where(pintado, 8, K.clase)
    monte = np.array([c == frentes.CASAS and str(K.piel(j)) == 'bosque' for j, c in enumerate(K.clase)])
    K.casas = Escena(K.p, K.f[(K.clase == frentes.CASAS) & ~monte & np.array([x[2] == 'medio' for x in K.nombres])[K.I[:, 0]]])
    K.viejo = pintado | (K.clase == 8) & np.array([str(K.piel(j)) == C for j in range(len(K.f))]) & (np.ptp(K.p[K.f][:, :, 1], 1) < 8)
    frentes.TABLA = [(via, de, a, que, d, alto, dict(x, signo=-1, tramo=(-a, -de))) for via, de, a, que, d, alto, x in TABLA]
    linea, cierre, corte = K.linea, frentes.tapa, K.escalon
    K.linea = lambda via, de, a, d, fondo=0, al_corte=True: linea(via, de, a, d, fondo, via == 'N' and d < 2)

    def escalon(v, ii, hasta):
        pie = np.nan_to_num(corte(v, ii, hasta), nan=hasta - 1.6)
        return np.maximum(minimum_filter1d(np.minimum(pie, hasta - 1.6), 9, mode='nearest') - .3, .75)

    K.escalon = escalon
    frentes.tapa = lambda Z, K, v, via, de, a, ancho: cierre(Z, K, v, via, de + 1, a - 1, ancho)
    frentes.principal(*sys.argv[1:3], K)
    M = np.array(murales.MATAS)
    s, _, i = A.V['N'].lugar(M[:, 0], M[:, 2])
    M = M[(s > 1729) & (s < 1756)]   # en ese talud el matorral es cerrado
    g = np.random.default_rng(8)
    for sube in (.05, .1, .15):
        murales.MATAS.extend(M + np.c_[g.uniform(-.9, .9, len(M)), np.full(len(M), sube), g.uniform(-.9, .9, len(M))])
    murales.MATAS.extend(np.array([(-534.2, 2642.8, 1738.3), (-531.5, 2642.8, 1737.4), (-522.4, 2642.8, 1735.6), (-520.8, 2642.8, 1735.3), (-537.3, 2643, 1738.6)]))
    murales.siembra(K, cuenta)

    K = izquierda.calle(*sys.argv[1:3])
    Z = Piezas(K.R)
    ventanas(K, Z, cuenta)
    parqueadero(Z, 2642.75)
    for j in np.flatnonzero((np.linalg.norm(K.cen - [451.3, 2650.8, -1892.2], axis=1) < .7) & np.array([x[2] == 'suelo' for x in K.nombres])[K.I[:, 0]]):
        p = K.p[K.f[j]]   # la punta del corte del terreno se ve por detras
        Z.cara([*p, p[2]], (p[:, [0, 2]] / 7)[[0, 1, 2, 2]], -np.cross(p[1] - p[0], p[2] - p[0]), 'prado', 'medio')
        cuenta['reversos'] += 1
    T, g = ronda.lee_tabla(A, 'arboles.bin', 6), np.random.default_rng(4)
    p = T[:, :2] / 10
    toca = (np.abs(p - [-528, 1734]).max(1) < 26) & (np.abs(T[:, 2] / 20 + 2000 - 2646) < 9)
    dentro = Polygon(PARQUEADERO).buffer(1.2).contains(points(p))
    T[toca, 2] -= np.round(baja(p[toca], T[toca, 2] / 20 + 2000) * 20).astype(T.dtype)
    T[toca & dentro, 2] -= 20 * 14
    ejemplo, nuevos = T[(T[:, 5] < 30) & (T[:, 3] > 90) & (T[:, 3] < 170)], []
    for via, s, d in ARBOLES:
        v = K.A.V[via]
        k = np.array([np.abs(v.s - s).argmin()])
        q = v.borde['D'][k] + min(d, K.fachada(v, k)[0] - .8)
        x, z = v.pone(k, q, 'D')
        nuevos.append([x[0] * 10, z[0] * 10, (K.alto(x, z, v.y[k])[0] - 2000) * 20, *ejemplo[g.integers(len(ejemplo)), 3:]])
    T = np.vstack([T, np.round(nuevos).astype(T.dtype)])
    ronda.deja(K.A, 'arboles.bin', T, np.ones(len(T), bool))
    C8 = ronda.lee_tabla(K.A, 'choques.bin', 8)
    q = np.array(Z.choques, float).reshape(-1, 8)
    q[:, 4:6] -= 2000
    q[:, :6] = np.round(q[:, :6] * 100)
    C8 = np.vstack([C8, q.astype(int)])
    ronda.deja(K.A, 'choques.bin', C8, np.ones(len(C8), bool))
    for ruta in archivos():
        if ruta.stem in Z.mallas():
            guarda(ruta, une(lee(ruta), Z.mallas()[ruta.stem]))
    print(dict(cuenta))
