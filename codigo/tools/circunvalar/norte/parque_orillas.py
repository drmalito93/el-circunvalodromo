"""Vias del Parque Nacional (PNA 0 a 2194) como en las fotos: prado cortado bajo arboles altos, barandas, muros bajos de piedra y pintura.

Uso, desde codigo/, una sola vez, despues de verjon_casas.py y antes de dorso.py; al final hay que repetir cercas.mjs:
  python3 tools/circunvalar/norte/parque_orillas.py vias.json
Las tablas se leyeron a ojo en 32 fotos de Mapillary de 2018 a 2022 y 7 panoramicas de 2025 (estas solo cubren la Carrera 5): los metros son
aproximados a unos 20 m. I y D son los costados de quien avanza en metros. Esta via vive en los archivos de la avenida (pista/), que cerros/cortes.bin
cita por numero: aqui nada se borra ni cambia de puesto. Lo que sobra se encoge a un punto y lo nuevo va al final.
"""
import collections
import gzip
import json
import pathlib
import re
import sys

import numpy as np
from scipy.ndimage import median_filter
from scipy.spatial import cKDTree

AQUI = pathlib.Path(__file__).resolve().parent
sys.path[:0] = [str(AQUI.parent)]
import patios  # noqa: E402
import ronda  # noqa: E402
from bordes import PISTA, Piezas, alza, baranda, guarda, lee, muro, suave  # noqa: E402
from mundo import CERROS, Escena, hojas, une  # noqa: E402

FRANJA = PISTA / 'z-1.bin'
# de, a, costado, hasta cuantos metros del borde se corta el pasto, y que arbol domina
PRADOS = [(0, 60, 'I', 9, 'euc'), (20, 110, 'D', 3, 'euc'), (200, 300, 'D', 7, 'euc'), (290, 540, 'I', 20, 'euc'), (300, 480, 'D', 16, 'euc'), (480, 560, 'D', 5, 'euc'),
          (540, 640, 'I', 9, 'euc'), (560, 700, 'D', 24, 'mixto'), (640, 735, 'I', 16, 'mixto'), (700, 735, 'D', 16, 'mixto'), (830, 1115, 'I', 22, 'pino'), (880, 1115, 'D', 9, 'pino'),
          (1140, 1330, 'I', 14, 'pino'), (1140, 1500, 'D', 18, 'mixto'), (1330, 1520, 'I', 10, 'mixto'), (1540, 1720, 'I', 15, 'euc'), (1540, 1680, 'D', 13, 'euc'), (1880, 1980, 'D', 16, 'euc'),
          (1890, 2060, 'I', 16, 'mixto'), (2050, 2165, 'D', 20, 'mixto'), (2060, 2150, 'I', 9, 'euc')]
PELADOS = [(2060, 2150, 'D', 13), (880, 1000, 'I', 9), (1215, 1290, 'D', 8), (1380, 1500, 'D', 9), (650, 700, 'D', 11)]   # lomas sin arboles
BARANDAS = [(14, 190, 'D'), (476, 545, 'D'), (548, 640, 'I'), (644, 702, 'D'), (1446, 1530, 'I'), (1706, 1752, 'I'), (1756, 1800, 'D'), (1826, 1884, 'D'), (1992, 2062, 'I')]
MUROS = [(2, 62, 'I', .6), (1236, 1428, 'D', .75), (1440, 1512, 'D', 1.)]
LLANTAS = (556, 622, 'D')
MUROS_ALTOS = (884, 1112, 'I', .95, .42)    # los de la Carrera 5 se bajan: alto que queda y pendiente del prado de atras
AMARILLA = (1886, 2150)                     # una sola raya amarilla y sin rayas de borde
REDUCTORES = [(442, 2), (722, 3), (2084, 3)]
OVALOS = [424]
BLANCO, DORADO = (.625, .625), (.875, .625)


class Via(patios.Via):
    def __init__(self, vias, nombre='PNA'):
        V = np.array(json.load(open(vias))[nombre])
        self.nombre, self.R = nombre, hojas()
        self.s, self.x, self.y, self.z, self.h = V[:, 0], V[:, 1], V[:, 2], V[:, 3], np.unwrap(V[:, 4])
        self.eje = cKDTree(np.c_[self.x, self.z])
        self.mira()

    def mira(self):
        P, N = {'suelo': [], 'medio': []}, {'suelo': [], 'medio': []}
        for m in lee(FRANJA):
            if m['t'] in P and m['k'] in ('a', 'b') and len(m['f']):
                P[m['t']].append(m['p'][m['f']].reshape(-1, 3))
                N[m['t']] += [self.R[m['k']][k] for k in m['l'][m['f'][:, 0]]]
        self.E = {k: Escena(np.vstack(p), np.arange(sum(map(len, p))).reshape(-1, 3)) for k, p in P.items()}
        self.N = {k: np.array(n) for k, n in N.items()}
        q = np.arange(2, 9, .1)
        S, Q = np.meshgrid(self.s, q, indexing='ij')
        self.borde = {}
        for signo in (-1, 1):
            via = np.char.startswith(self.suelo(S, Q * signo)[1].astype(str), 'asfalto')
            self.borde[signo] = median_filter(np.where(via.all(1), 9, q[(~via).argmax(1)]), 5)

    def lugar(self, x, z):
        """Metro y distancia al eje, a la derecha positiva. Lejos de la via, metro -1e6."""
        d, i = self.eje.query(np.c_[x, z])
        dx, dz, c, s = x - self.x[i], z - self.z[i], np.cos(self.h[i]), np.sin(self.h[i])
        q, a = dx * c + dz * s, dx * s - dz * c
        return np.where((d < 70) & (np.abs(a) < 4), self.s[i] + a, -1e6), q


def tramo(V, s, q, a, b, lado, hasta, desde=-1.):
    signo = 1 if lado == 'D' else -1
    e = q * signo - V.b(s, signo)
    return (s >= a) & (s < b) & (e > desde) & (e < hasta)


def linea(V, a, b, lado, d, cada=2.):
    """Puntos a lo largo del borde, normal hacia la via y cuales tienen pasto o tierra debajo."""
    signo, s = 1 if lado == 'D' else -1, np.arange(a, b + .1, cada)
    borde = suave(V.b(s, signo), 5)
    P, n = V.suelo(s, (borde + d) * signo)
    dentro = np.stack(V.en(s, (borde + d - 1) * signo), -1)
    u = (dentro - P) * [1, 0, 1]
    libre = np.isfinite(P[:, 1]) & np.isin(n, ('pasto', 'bosque', 'tierra', 'prado')) & (V.fachada(s, signo) > d + .8)
    return s, P, u / np.linalg.norm(u, axis=1)[:, None], libre


def llantas(Z, V, cuenta):
    """Llantas enterradas hasta la mitad y pintadas, que cuidan el prado por dentro de la curva."""
    s, P, n, libre = linea(V, *LLANTAS, .45, 5.)
    for i in np.flatnonzero(libre):
        t, up = np.array([-n[i][2], 0, n[i][0]]), np.array([0, 1., 0])
        a = np.linspace(0, np.pi, 6)
        aro = [[P[i] - up * .06 + t * r * np.cos(x) + up * r * np.sin(x) for x in a] for r in (.36, .2)]
        for j in range(5):
            (A, B), (C, D) = (aro[0][j:j + 2], aro[1][j:j + 2])
            for lado in (1, -1):
                w = n[i] * .1 * lado
                Z.cara([A + w, B + w, D + w, C + w], [[0, 0], [.1, 0], [.1, .1], [0, .1]], w, 'metal_osc', 'cerca')
            w = n[i] * .1
            Z.cara([A - w, B - w, B + w, A + w], [[0, 0], [.1, 0], [.1, .1], [0, .1]], A + B - 2 * P[i], 'metal_osc', 'cerca')
        cuenta['llantas'] += 1


def encoge(m, fuera):
    m['f'] = m['f'].copy()
    m['f'][fuera] = m['f'][fuera][:, :1]


def terreno(V, cuenta):
    """Baja los muros de la Carrera 5 y el terreno de atras, encoge las rayas que sobran y vuelve prado el suelo cortado."""
    mallas, R = lee(FRANJA), V.R
    a, b, lado, alto, sube = MUROS_ALTOS
    signo = 1 if lado == 'D' else -1
    for m in mallas:
        if not len(m['f']):
            continue
        p = m['p'].astype(float).copy()
        s, q = V.lugar(p[:, 0], p[:, 2])
        via = np.interp(s, V.s, V.y)
        if m['t'] == 'suelo' or m['t'] == 'medio' and m['k'] == 'a':
            k = np.isin(np.array(R[m['k']])[m['l']], ('piedra', 'concreto_muro', 'pasto', 'bosque', 'tierra', 'prado')) if m['k'] in R else np.zeros(len(p), bool)
            k &= (s > a) & (s < b) & (q * signo > 0) & (q * signo < 30)
            d = q * signo - V.b(s, signo)
            punta = np.clip(np.minimum(s - a, b - s) / 14, 0, 1)
            techo = via + alto + np.maximum(d - 1.2, 0) * sube + (1 - punta) * 6
            baja = k & (p[:, 1] > techo) & (p[:, 1] < via + 14)
            p[baja, 1] = techo[baja] if m['t'] == 'suelo' else techo[baja] + .06
            cuenta['puntos bajados'] += int(baja.sum())
            m['p'] = p
        if m['t'] == 'medio' and m['k'] == 'b':   # la tapa de concreto baja con su muro
            d = q * signo - V.b(s, signo)
            punta = np.clip(np.minimum(s - a, b - s) / 14, 0, 1)
            techo = via + alto + np.maximum(d - 1.2, 0) * sube + (1 - punta) * 6 + .06
            k = (m['l'] == R['b'].index('concreto')) & (s > a) & (s < b) & (d > 0) & (d < 7) & (p[:, 1] > techo) & (p[:, 1] < via + np.where(s > 905, 14, 4.5))
            p[k, 1] = techo[k]
            m['p'] = p
            cuenta['puntos de la tapa'] += int(k.sum())
        c = m['p'][m['f']].mean(1)
        s, q = V.lugar(c[:, 0], c[:, 2])
        if m['t'] == 'suelo' and m['k'] == 'a':
            n = np.array(R['a'])[m['l'][m['f'][:, 0]]]
            verde = np.zeros(len(n), bool)
            for de, hasta, l, ancho, _ in PRADOS:
                verde |= tramo(V, s, q, de, hasta, l, ancho)
            verde &= np.isin(n, ('pasto', 'bosque', 'tierra'))
            if verde.any():   # con vertices propios: la capa se interpola, y un triangulo mezclado mostraria las laminas de en medio
                v, i = np.unique(m['f'][verde], return_inverse=True)
                m['f'] = m['f'].copy()
                m['f'][verde] = len(m['p']) + i.reshape(-1, 3)
                for campo in ('p', 'n', 'uv'):
                    m[campo] = np.vstack([m[campo], m[campo][v]])
                m['l'] = np.r_[m['l'], np.full(len(v), R['a'].index('prado'))]
            cuenta['triangulos de prado'] += int(verde.sum())
        if m['t'] == 'medio' and m['k'] == 'b':   # la casa de encima del muro es blanca
            ladrillo, blanca = (R['b'].index(x) for x in ('f_casa_ladr0', 'f_casa_blanca0'))
            casa = (s > 1470) & (s < 1550) & (q > 4) & (q < 20) & (m['l'][m['f'][:, 0]] == ladrillo)
            m['l'] = m['l'].copy()
            m['l'][np.unique(m['f'][casa])] = blanca
        if m['t'] == 'medio' and m['k'] == 'a':
            casa = (s > 1470) & (s < 1550) & (q > 4) & (q < 20) & (m['l'][m['f'][:, 0]] == R['a'].index('ladrillo_hueco'))
            m['l'] = m['l'].copy()
            m['l'][np.unique(m['f'][casa])] = R['a'].index('concreto_muro')
        if m['k'] == 'pintura':
            en = (s > AMARILLA[0]) & (s < AMARILLA[1])
            oro = m['uv'][m['f']].mean(1)[:, 0] > .75
            fuera = en & (oro & (np.abs(q) < 1.2) | ~oro & (np.abs(q) > 1.9) & (np.abs(q) < 3.4))
            encoge(m, fuera)
            cuenta['triangulos de raya quitados'] += int(fuera.sum())
    guarda(FRANJA, mallas)


def pintura(V, mallas, cuenta):
    """Bandas blancas de los reductores y el 30 de las dos calzadas, copiado del que el mapa ya tiene."""
    modelo = next(m for m in mallas if m['k'] == 'pintura')
    caras, uvs = [], []
    for s0, n in REDUCTORES:
        for j in range(n):
            s = s0 + j * 2.1
            q = np.linspace(-V.b(s, -1) + .25, V.b(s, 1) - .25, 9)
            for a, b in zip(q, q[1:]):
                P = V.suelo([s, s, s + .42, s + .42], [a, b, b, a])[0] + [0, .014, 0]
                caras.append(P)
                uvs.append(np.tile(BLANCO, (4, 1)))
            cuenta['bandas'] += 1
    s = np.arange(AMARILLA[0], AMARILLA[1] + .1, 1.5)   # la raya amarilla, de un solo trazo
    L, R = (V.suelo(s, np.full(len(s), x))[0] + [0, .012, 0] for x in (-.07, .07))
    for i in range(len(s) - 1):
        caras.append(np.array([L[i], R[i], R[i + 1], L[i + 1]]))
        uvs.append(np.tile(DORADO, (4, 1)))
    P, U = np.array(caras), np.array(uvs)
    g = np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0])
    P = np.where((g[:, 1] < 0)[:, None, None], P[:, ::-1], P)
    f = np.arange(0, 4 * len(P), 4)[:, None] + [[0, 1, 2, 0, 2, 3]]
    nuevas = [dict(modelo, p=P.reshape(-1, 3), uv=U.reshape(-1, 2), n=np.tile([0, 127, 0], (4 * len(P), 1)), l=np.zeros(4 * len(P), int), f=f.reshape(-1, 3))]
    for m in mallas:
        if m['k'] != 'pintura' or not len(m['f']):
            continue
        s, q = V.lugar(*m['p'][m['f']].mean(1)[:, [0, 2]].T)
        k = (s > 95) & (s < 150) & (m['uv'][m['f']].mean(1)[:, 0] < .5)
        if not k.any():
            continue
        v, f = np.unique(m['f'][k], return_inverse=True)
        sv, qv = V.lugar(m['p'][v, 0], m['p'][v, 2])
        print('ovalo', s[k].min(), s[k].max(), q[k].min(), q[k].max(), k.sum())
        for s0 in OVALOS:
            for gira in (1, -1):
                S, Q = s0 + gira * (sv - sv.mean()), gira * qv
                x, _, z = V.en(S, Q)
                y = V.suelo(S, Q)[0][:, 1] + .015
                nuevas.append(dict(m, p=np.c_[x, y, z], uv=m['uv'][v], n=m['n'][v], l=m['l'][v], f=f.reshape(-1, 3)))
                cuenta['ovalos'] += 1
    return nuevas


def flecos(V, cuenta):
    """El pasto que muerde el asfalto entraba hasta medio metro: queda en una cuarta parte."""
    for f in sorted(CERROS.glob('z-*_-1.bin')):
        mallas, toca = lee(f), 0
        for m in mallas:
            if m['k'] != 'bordes' or not len(m['p']):
                continue
            s, q = V.lugar(m['p'][:, 0], m['p'][:, 2])
            signo = np.where(q < 0, -1, 1)
            b = np.where(signo > 0, V.b(s, 1), V.b(s, -1))
            e = b - np.abs(q)
            k = (s > 2) & (s < 2190) & (e > 0) & (e < 1.6) & ~((s > 735) & (s < 840)) & ~((s > 1115) & (s < 1140))
            h = np.interp(s, V.s, V.h)
            m['p'] = m['p'].astype(float).copy()
            m['p'][k, 0] += (signo * e * .7 * np.cos(h))[k]
            m['p'][k, 2] += (signo * e * .7 * np.sin(h))[k]
            toca += int(k.sum())
        if toca:
            guarda(f, mallas)
            cuenta['puntos de fleco'] += toca


def arboles(V, cuenta):
    """Fuera las matas del prado; los arboles bajos dan paso a eucaliptos y pinos altos, menos y mas separados."""
    K, g = type('A', (), {'cerros': False}), np.random.default_rng(1934)
    G = ronda.lee_tabla(K, 'arboles.bin', 6)
    s, q = V.lugar(G[:, 0] / 10, G[:, 1] / 10)
    vivo, mata = G[:, 3] > 0, G[:, 5] % 64 > 31
    nuevos, quita = [], np.zeros(len(G), bool)
    for a, b, lado, d in PELADOS:
        quita |= tramo(V, s, q, a, b, lado, d)
    for a, b, lado, ancho, clase in PRADOS:
        k = tramo(V, s, q, a, b, lado, ancho) & vivo & ~quita
        quita |= k & mata
        for i in np.flatnonzero(k & ~mata):
            alto = G[i, 3] / 20
            suerte = g.random()
            if alto > 15 and suerte < .7:
                continue
            quita[i] = True
            if suerte > .55:
                tipo = {'euc': 126, 'pino': g.choice([72, 73, 74, 72]), 'mixto': g.choice([126, 72, 76])}[clase]
                h = g.uniform(15, 25) if tipo == 126 else g.uniform(11, 19)
                nuevos.append([G[i, 0], G[i, 1], G[i, 2], round(h * 20), round(h * g.uniform(.36, .5) * 20), tipo])
    for a, b, lado in BARANDAS:
        quita |= tramo(V, s, q, a, b, lado, 1.6) & mata
    quita &= vivo
    G[quita, 3] *= -1
    cuenta['matas quitadas'], cuenta['arboles quitados'], cuenta['arboles altos'] = int((quita & mata).sum()), int((quita & ~mata).sum()), len(nuevos)
    G = np.vstack([G, np.array(nuevos, G.dtype)])
    ronda.deja(K, 'arboles.bin', G, np.ones(len(G), bool))


def cobertura(V, cuenta):
    """cobertura.bin: 5 es prado de ciudad, cortado y sin ganado."""
    raiz = AQUI.parents[2]
    x0, z0, paso, nx, nz = [float(v) for v in re.search(r'coverMap=\{x:([\d.]+),z:([\d.]+),step:(\d+),nx:(\d+),nz:(\d+)\}', (raiz / 'src/circunvalar/fields.js').read_text()).groups()]
    ruta = CERROS / 'cobertura.bin'
    B = np.frombuffer(gzip.decompress(ruta.read_bytes()), np.uint8).reshape(int(nz), int(nx)).copy()
    i, j = np.meshgrid(np.arange(int((x0 - 400) // paso), int((x0 + 480) // paso)), np.arange(int((z0 + 250) // paso), int((z0 + 1000) // paso)))
    s, q = V.lugar(x0 - (i.ravel() + .5) * paso, z0 - (j.ravel() + .5) * paso)
    k = np.zeros(len(s), bool)
    for a, b, lado, ancho, _ in PRADOS:
        k |= tramo(V, s, q, a, b, lado, ancho, -3.2)
    B[j.ravel()[k], i.ravel()[k]] = 5
    cuenta['cuadros de prado'] = int(k.sum())
    ruta.write_bytes(gzip.compress(B.tobytes(), 9, mtime=0))


def principal(vias):
    cuenta = collections.Counter()
    V = Via(vias)
    terreno(V, cuenta)
    flecos(V, cuenta)
    V.mira()
    Z = Piezas(V.R)
    for a, b, lado in BARANDAS:
        s, P, n, libre = linea(V, a, b, lado, .75)
        for i in patios.seguidos(libre, 5):
            baranda(Z, P[i], n[i], s[i], 'baranda')
            cuenta['metros de baranda'] += int(np.ptp(s[i]))
    for a, b, lado, alto in MUROS:
        s, P, n, libre = linea(V, a, b, lado, .55)
        for i in patios.seguidos(libre, 4):
            P[i, 1] = suave(np.interp(s[i], V.s, V.y), 3)
            muro(Z, P[i], n[i], s[i], alto, 'piedra', .35)
            cuenta['metros de muro'] += int(np.ptp(s[i]))
    llantas(Z, V, cuenta)
    nuevas = Z.mallas()
    assert list(nuevas) == ['z-1'], list(nuevas)
    mallas = lee(FRANJA)
    cuenta['triangulos'] = sum(len(m['f']) for m in nuevas['z-1'])
    guarda(FRANJA, une(mallas, nuevas['z-1'] + pintura(V, mallas, cuenta)))
    K = type('A', (), {'cerros': False})
    q = np.array(Z.choques, float)
    q[:, 4:6] -= 2000
    q[:, :6] = np.round(q[:, :6] * 100)
    C = ronda.lee_tabla(K, 'choques.bin', 8)
    C = np.vstack([C, q.astype(C.dtype)])
    ronda.deja(K, 'choques.bin', C, np.ones(len(C), bool))
    cuenta['choques'] = len(q)
    arboles(V, cuenta)
    cobertura(V, cuenta)
    print(dict(cuenta))


if __name__ == '__main__':
    principal(sys.argv[1])
