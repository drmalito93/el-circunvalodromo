"""Detalles de las vias del Parque Nacional: muro bajo junto al puente peatonal, malla y pinos de la Carrera 5, escalera de piedra y DESPACIO.

Uso, desde codigo/, una sola vez, despues de parque_orillas.py y antes de dorso.py; al final hay que repetir cercas.mjs:
  python3 tools/circunvalar/norte/parque_detalles.py vias.json
Lo nuevo va al final de pista/z-1.bin, como en parque_orillas.py.
"""
import collections
import sys

import numpy as np
from scipy.spatial import cKDTree

import parque_orillas as parque
from bordes import Piezas, alza, guarda, lee, suave
from frentes import reja
from mundo import une

ronda, patios, FRANJA = parque.ronda, parque.patios, parque.FRANJA
ALTO, SUBE = (.95, 1.55), .5               # muro que queda, hasta empalmar con el que bajo parque_orillas.py, y pendiente del prado de atras
MURO = (836, 906)
MALLAS = [(848, 884, 'D', 2.9), (884, 1096, 'D', 2.6)]
PINOS = (852, 1096, 'D', 4.2, 5.)          # detras de la malla: desde que distancia y cada cuanto
ESCALERA = (1434, 'D', .9, 9.4, 2.2)       # metro, costado, de donde a donde sube y ancho
DESPACIO = 1926
# trazos de cada letra en una casilla de 1 x 1: x0, y0, x1, y1
T = .22
LETRAS = dict(
    D=[(0, 0, T, 1), (T, 0, .8, .14), (T, .86, .8, 1), (.78, .1, 1, .9)], E=[(0, 0, T, 1), (T, 0, 1, .14), (T, .43, .8, .57), (T, .86, 1, 1)],
    S=[(0, 0, 1, .14), (1 - T, .14, 1, .43), (0, .43, 1, .57), (0, .57, T, .86), (0, .86, 1, 1)], P=[(0, 0, T, 1), (T, .86, 1, 1), (T, .43, 1, .57), (1 - T, .57, 1, .86)],
    A=[(0, 0, T, 1), (1 - T, 0, 1, 1), (T, .86, 1 - T, 1), (T, .4, 1 - T, .54)], C=[(0, 0, T, 1), (T, 0, 1, .14), (T, .86, 1, 1)],
    I=[(.39, 0, .61, 1)], O=[(0, 0, T, 1), (1 - T, 0, 1, 1), (T, 0, 1 - T, .14), (T, .86, 1 - T, 1)])


def baja_muro(V, cuenta):
    """El muro que rodea la esquina del puente tenia mas de cuatro metros: queda a 95 cm, y el talud de atras baja con el."""
    mallas, piedra = lee(FRANJA), V.R['a'].index('piedra')
    W = []
    for m in mallas:
        if m['t'] == 'medio' and m['k'] == 'a' and len(m['f']):
            v = np.unique(m['f'][m['l'][m['f'][:, 0]] == piedra])
            s, q = V.lugar(m['p'][v, 0], m['p'][v, 2])
            W.append(m['p'][v[(s > MURO[0]) & (s < MURO[1]) & (q < -6.5) & (q > -23)]])
    W = np.vstack(W).astype(float)
    u, i = np.unique(np.round(W[:, [0, 2]] * 4), axis=0, return_inverse=True)
    i = i.ravel()
    pie, cima = (np.array([f(W[i == j, 1]) for j in range(len(u))]) for f in (np.min, np.max))
    X = np.array([W[i == j][:, [0, 2]].mean(0) for j in range(len(u))])
    arbol = cKDTree(X)
    for m in mallas:
        if not len(m['p']) or m['t'] not in ('suelo', 'medio') or m['k'] not in ('a', 'b'):
            continue
        p = m['p'].astype(float).copy()
        d, j = arbol.query(p[:, [0, 2]])
        n = np.array(V.R[m['k']])[m['l']]
        techo = pie[j] + .2 + np.interp(V.lugar(*X.T)[0], (866, 902), ALTO)[j]
        if m['t'] == 'suelo':
            k = (d < 18) & np.isin(n, ('prado', 'pasto', 'bosque', 'tierra')) & (p[:, 1] < cima[j] + 9)
            techo = techo + np.maximum(d - .4, 0) * SUBE - .05
        else:
            k = (d < .6) & np.isin(n, ('piedra', 'concreto')) & (p[:, 1] < cima[j] + .4)
            techo = techo + np.where(n == 'concreto', .05, 0)
        k &= p[:, 1] > techo
        p[k, 1] = techo[k]
        m['p'] = p
        cuenta['puntos bajados'] += int(k.sum())
    guarda(FRANJA, mallas)


def escalera(Z, V, cuenta):
    s0, lado, d0, d1, ancho = ESCALERA
    signo = 1 if lado == 'D' else -1
    b, d = float(V.b(s0, signo)), np.arange(d0, d1, .55)
    P = np.stack([V.suelo(np.full(len(d), s0 + e), (b + d + .3) * signo)[0] for e in (-ancho / 2, 0, ancho / 2)])
    y = np.maximum.accumulate(suave(P[..., 1].max(0), 3) + .05)
    antes = V.suelo(s0, (b + d0) * signo)[0][1]
    E = lambda e, x, h: np.array([*V.en(s0 + e, (b + x) * signo)])[[0, 1, 2]] * [1, 0, 1] + [0, h, 0]
    fuera = E(0, 0, 0) - E(0, 1, 0)
    lados = E(1, 1, 0) - E(0, 1, 0)
    w = ancho / 2
    for x, h in zip(d, y):
        uv = lambda a, c: [[0, 0], [a / 4, 0], [a / 4, c / 4], [0, c / 4]]
        Z.cara([E(-w, x, antes - .1), E(w, x, antes - .1), E(w, x, h), E(-w, x, h)], uv(ancho, .3), fuera, 'piedra', 'medio')
        Z.cara([E(-w, x, h), E(w, x, h), E(w, x + .56, h), E(-w, x + .56, h)], uv(ancho, .55), [0, 1, 0], 'concreto', 'medio')
        for t in (-1, 1):
            Z.cara([E(w * t, x, h - .7), E(w * t, x + .56, h - .7), E(w * t, x + .56, h), E(w * t, x, h)], uv(.56, .7), lados * t, 'piedra', 'medio')
        antes = h
        cuenta['escalones'] += 1


def despacio(V, mallas, cuenta):
    """Se lee bajando en metros, que es como viene el trafico de la Circunvalar."""
    modelo, caras = next(m for m in mallas if m['k'] == 'pintura'), []
    ancho, hueco, largo = .5, .14, 1.9
    total = 8 * ancho + 7 * hueco
    for i, letra in enumerate('DESPACIO'):
        for x0, y0, x1, y1 in LETRAS[letra]:
            q = [total / 2 - i * (ancho + hueco) - x * ancho for x in (x0, x1, x1, x0)]
            s = [DESPACIO - y * largo for y in (y0, y0, y1, y1)]
            P = V.suelo(s, q)[0] + [0, .014, 0]
            if np.cross(P[1] - P[0], P[2] - P[0])[1] < 0:
                P = P[::-1]
            caras.append(P)
    n = len(caras)
    cuenta['trazos'] = n
    return dict(modelo, p=np.vstack(caras), uv=np.tile(parque.BLANCO, (4 * n, 1)), n=np.tile([0, 127, 0], (4 * n, 1)), l=np.zeros(4 * n, int),
                f=(np.arange(0, 4 * n, 4)[:, None] + [[0, 1, 2, 0, 2, 3]]).reshape(-1, 3))


def pinos(V, cuenta):
    K, g = type('A', (), {'cerros': False}), np.random.default_rng(54)
    G = ronda.lee_tabla(K, 'arboles.bin', 6)
    a, b, lado, d, paso = PINOS
    s, q = V.lugar(G[:, 0] / 10, G[:, 1] / 10)
    quita = parque.tramo(V, s, q, a, b, lado, 9, 2) & (G[:, 3] > 0)
    G[quita, 3] *= -1
    t = np.arange(a, b, paso)
    t = t + g.uniform(-1, 1, len(t))
    P, n = V.suelo(t, V.b(t, 1) + d + g.uniform(0, 2.4, len(t)))
    ok = np.isfinite(P[:, 1]) & np.isin(n, ('prado', 'pasto', 'bosque', 'tierra'))
    h = g.uniform(11, 17, len(t))
    xz = np.round(P[:, [0, 2]] * 10)
    cota = G[cKDTree(G[:, :2]).query(xz[ok])[1], 2]
    N = np.c_[xz[ok], cota, h[ok] * 20, h[ok] * g.uniform(.34, .46, ok.sum()) * 20, g.choice([127, 127, 72, 73], ok.sum())]
    G = np.vstack([G, np.round(N).astype(G.dtype)])
    ronda.deja(K, 'arboles.bin', G, np.ones(len(G), bool))
    cuenta['matas y arboles quitados'], cuenta['pinos'] = int(quita.sum()), len(N)


def principal(vias):
    cuenta = collections.Counter()
    V = parque.Via(vias)
    baja_muro(V, cuenta)
    V.mira()
    Z = Piezas(V.R)
    for a, b, lado, d in MALLAS:
        s, P, n, libre = parque.linea(V, a, b, lado, d)
        for i in patios.seguidos(libre, 4):
            reja(Z, P[i], n[i], s[i], .05, 1.75, 'malla')
            Z.choque(P[i], 1.75, 1)
            cuenta['metros de malla'] += int(np.ptp(s[i]))
    escalera(Z, V, cuenta)
    nuevas, mallas = Z.mallas(), lee(FRANJA)
    assert list(nuevas) == ['z-1'], list(nuevas)
    cuenta['triangulos'] = sum(len(m['f']) for m in nuevas['z-1'])
    guarda(FRANJA, une(mallas, nuevas['z-1'] + [despacio(V, mallas, cuenta)]))
    K = type('A', (), {'cerros': False})
    q = np.array(Z.choques, float)
    q[:, 4:6] -= 2000
    q[:, :6] = np.round(q[:, :6] * 100)
    C = ronda.lee_tabla(K, 'choques.bin', 8)
    C = np.vstack([C, q.astype(C.dtype)])
    ronda.deja(K, 'choques.bin', C, np.ones(len(C), bool))
    pinos(V, cuenta)
    print(dict(cuenta))


if __name__ == '__main__':
    principal(sys.argv[1])
