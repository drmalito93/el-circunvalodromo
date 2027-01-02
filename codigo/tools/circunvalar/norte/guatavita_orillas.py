"""Anden y cuneta de concreto, bosques altos, tapias y setos de la via de Guatavita a Guasca, entre los metros 18800 y 28900 de NOR.

Uso, desde codigo/, una sola vez, al final de todo:
  python3 tools/circunvalar/norte/guatavita_orillas.py vias.json && python3 tools/circunvalar/dorso.py vias.json norte arregla
Las tablas se leyeron a ojo en 94 fotos, una cada 100 m mas o menos: de donde a donde va cada cosa es aproximado a unos 20 m.
I y D son los costados de quien va a Guasca. Se saltan casas, entradas y cruces: ahi el anden baja en rampa hasta el piso.
La clase 126 de arboles.bin es un eucalipto, aunque quede junto a la via (src/circunvalar/scene.js); la 127, un cipres de cerca.
"""
import collections
import json
import pathlib
import sys
import tempfile

import numpy as np
from scipy.spatial import cKDTree

AQUI = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI.parent))
import patios  # noqa: E402
import ronda  # noqa: E402
from bordes import Piezas, alza, guarda, lee, muro, suave  # noqa: E402
from frentes import seto  # noqa: E402
from mundo import CERROS, une  # noqa: E402

patios.CERROS = ronda.CERROS = CERROS.parent / 'norte'
ANDEN = [(18830, 21900, 'I'), (22260, 23470, 'I'), (28100, 28250, 'I'), (27600, 28880, 'D')]
CUNETA = [(23500, 24200, 'I'), (24600, 25000, 'I'), (25100, 25700, 'I'), (27600, 27950, 'I')]
# de, a, costado, clase, metros desde el asfalto, alto, filas
BOSQUES = [
    (19020, 19070, 'I', 'pino', 7, 10, 1), (20200, 20300, 'D', 'acacia', 7, 10, 1), (20500, 20600, 'D', 'acacia', 7, 9, 2), (20640, 20720, 'D', 'euc', 6, 17, 3),
    (20960, 21000, 'I', 'euc', 10, 18, 2), (20960, 21040, 'D', 'acacia', 7, 10, 1), (21040, 21140, 'D', 'euc', 7, 16, 2), (21310, 21350, 'I', 'euc', 8, 14, 2),
    (21330, 21420, 'D', 'euc', 7, 13, 2), (22150, 22360, 'I', 'euc', 8, 13, 2), (22180, 22420, 'D', 'acacia', 6.5, 7, 1), (22480, 22560, 'I', 'euc', 8, 17, 3),
    (22500, 22600, 'D', 'euc', 25, 15, 3), (22740, 22800, 'I', 'euc', 8, 15, 2), (22780, 22850, 'D', 'pino', 18, 15, 3), (22850, 22900, 'I', 'euc', 15, 12, 2),
    (23050, 23200, 'D', 'mixto', 20, 15, 3), (23600, 23760, 'I', 'acacia', 7, 9, 1), (23850, 24000, 'I', 'acacia', 7, 11, 2), (24030, 24080, 'I', 'acacia', 7, 9, 1),
    (24130, 24180, 'I', 'acacia', 7, 9, 1), (24380, 24440, 'D', 'cipres', 14, 17, 2), (24500, 24600, 'I', 'euc', 8, 13, 2), (24550, 24700, 'D', 'cipres', 15, 15, 2),
    (24600, 24760, 'I', 'euc', 16, 14, 2), (24830, 24880, 'I', 'cipres', 10, 12, 1), (24950, 25000, 'I', 'acacia', 7, 10, 1), (24960, 25060, 'D', 'euc', 8, 16, 3),
    (25060, 25250, 'I', 'euc', 14, 16, 3), (25260, 25330, 'I', 'cipres', 10, 11, 1), (25270, 25350, 'D', 'pino', 7, 13, 2), (25370, 25420, 'D', 'euc', 10, 17, 2),
    (25370, 25420, 'I', 'cipres', 9, 12, 1), (25860, 25890, 'I', 'acacia', 4.5, 7, 1), (26150, 26330, 'I', 'euc', 7, 15, 2), (26250, 26330, 'D', 'euc', 7, 14, 2),
    (26370, 26520, 'I', 'euc', 10, 20, 3), (26580, 26680, 'D', 'pino', 6, 9, 1), (26680, 26960, 'I', 'cerca', 6, 5, 1), (26700, 26960, 'D', 'euc', 5.5, 20, 1),
    (26990, 27060, 'I', 'euc', 7, 18, 2), (27010, 27110, 'D', 'cerca', 9, 5, 1), (27230, 27310, 'D', 'euc', 7, 17, 2), (27340, 27480, 'I', 'euc', 8, 19, 2),
    (27350, 27420, 'D', 'euc', 5.5, 19, 1), (27450, 27520, 'D', 'acacia', 7, 13, 1), (27738, 27744, 'I', 'euc', 7, 15, 1), (27940, 27970, 'I', 'cipres', 6, 8, 1),
    (28240, 28300, 'I', 'acacia', 7, 12, 1), (28250, 28330, 'D', 'euc', 9, 15, 2), (28350, 28420, 'I', 'pino', 6, 13, 2), (28350, 28450, 'D', 'acacia', 7, 7, 1),
    (28460, 28700, 'I', 'acacia', 6.5, 12, 1), (28640, 28720, 'D', 'acacia', 7, 8, 1), (28835, 28865, 'I', 'euc', 7, 13, 1), (28835, 28865, 'D', 'euc', 7, 13, 1)]
# clase: numeros en arboles.bin, paso entre arboles, ancho por metro de alto
CLASES = {'euc': ((126,), 4.2, .5), 'mixto': ((126, 126, 72, 73), 4.2, .5), 'acacia': ((76, 78), 7, .95), 'pino': ((72, 73, 74), 4.6, .6),
          'cipres': ((127,), 4., .5), 'cerca': ((127,), 2.1, .85)}
TAPIAS = [(20940, 21040, 'I', 2.2, 6, 'i_cal', True), (27210, 27330, 'I', 1.6, 5.5, 'concreto_muro', False), (27690, 27850, 'I', 1., 5.5, 'piedra', False)]
SETOS = [(21045, 21100, 'I', 1.8, 5.5, 1.2), (28020, 28230, 'I', 2.2, 4.4, 1.2), (28110, 28200, 'D', 1.8, 6, 1.2)]
VIAL = ('losa', 'asfalto', 'destapado', 'grava', 'patio', 'anden', 'concreto')


def libre(V, de, a, lado, d, cada):
    """Puntos del tramo, y cuales no caen en una casa, un cruce ni una entrada."""
    signo, s = 1 if lado == 'D' else -1, np.arange(de, a + .1, cada)
    b = V.b(s, signo)
    P, n = V.suelo(s, (b + d) * signo)
    hueco = ~np.isfinite(P[:, 1])   # el rayo cayo justo entre dos triangulos
    P[hueco], n[hueco] = V.suelo(s[hueco] + .07, (b + d + .05)[hueco] * signo)
    dentro, _ = V.suelo(s, (b + d - 1.03) * signo)
    u = (dentro - P) * [1, 0, 1]
    pisado = np.array([str(k).startswith(VIAL) for k in n])
    return s, P, u / np.linalg.norm(u, axis=1)[:, None], (V.fachada(s, signo) > min(d + 1.6, 13)) & ~pisado & np.isfinite(P[:, 1] + u.sum(1))


def franja(Z, V, de, a, lado, anden, piel='concreto', raso=None):
    """Cuneta a ras de la calzada y, si va, sardinel y losas. Devuelve los metros hechos y los puntos que tapa.
    Con `raso`, solo donde el terreno no sube mas que eso sobre la calzada: si no, el talud la taparia a pedazos."""
    signo, s = 1 if lado == 'D' else -1, np.arange(de, a + .1, 2.5)
    b = V.b(s, signo)
    hondo = 3. if anden else 1.1
    q = np.arange(.5, hondo + .3, .5)
    G, n = V.suelo(s[:, None], (b[:, None] + q) * signo)
    limpio = ~np.array([[str(k).startswith(VIAL) for k in f] for f in n]).any(1) & (np.isfinite(G[..., 1]).sum(1) > len(q) - 2)
    ok = limpio & (V.fachada(s, signo) > hondo + .5) & (b < 5.5)
    via = V.suelo(s, (b - .25) * signo)[0][:, 1]
    via = suave(np.where(np.isfinite(via), via, np.interp(s, V.s, V.y)), 3)
    if raso is not None:
        ok &= np.nanmax(np.where(np.isfinite(G[..., 1]), G[..., 1], -1e9), 1) - via < raso
    hecho, tapa, bajo = 0, [], []
    for i in patios.seguidos(ok, 6):
        t, y, b0 = s[i], via[i], suave(b[i], 3)
        P = lambda d, h: np.c_[V.suelo(t, (b0 + d) * signo)[0][:, 0], h, V.suelo(t, (b0 + d) * signo)[0][:, 2]]
        fuera = P(0, y) - P(1, y)   # hacia la via
        fuera /= np.linalg.norm(fuera, axis=1)[:, None]
        borde, fondo = P(-.12, y + .012), P(.85, y - .035)
        Z.cinta(borde, fondo, t / 4, 0, .24, [0, 1, 0], piel, 'suelo')
        if anden:
            cima = suave(np.maximum(y + .17, np.nanmax(G[i][:, 2:, 1], 1) + .03), 3)
            cima[[0, -1]] = y[[0, -1]] - .03
            arriba, filo, atras = P(.88, cima), P(1.06, cima + .004), P(2.75, cima + .03)
            Z.cinta(fondo, arriba, t / 4, 0, .05, fuera, 'concreto', 'suelo')
            Z.cinta(arriba, filo, t / 4, .5, .545, [0, 1, 0], 'concreto', 'suelo')
            Z.cinta(filo, atras, t / 3, .0, .56, [0, 1, 0], 'anden', 'suelo')
        else:
            atras = P(1.02, y + .05)
            Z.cinta(fondo, atras, t / 4, .24, .29, [0, 1, 0], piel, 'suelo')
        pie = alza(atras, -.5)
        Z.cinta(atras, pie, t / 4, .0, .12, -fuera, 'concreto', 'suelo')
        tapa += [np.r_[p[[0, 2]]] for d in ((1., 2.3) if anden else (.6,)) for p in P(d, y)]
        fino = np.arange(t[0], t[-1], .5)
        bajo += [V.en(fino, (np.interp(fino, t, b0) + d) * signo) for d in np.arange(.1, hondo - .2, .4)]
        hecho += int(np.ptp(t))
    return hecho, tapa, [np.c_[x, z] for x, _, z in bajo]


def principal(vias, rango=(18650, 29050), tablas=None, via='NOR'):
    """`tablas` cambia las de este archivo por las de otro tramo (autopista_orillas.py)."""
    X = dict(ANDEN=ANDEN, CUNETA=CUNETA, BOSQUES=BOSQUES, TAPIAS=TAPIAS, SETOS=SETOS) if tablas is None else tablas
    g, cuenta = np.random.default_rng(733), collections.Counter()
    T = {via: [f for f in json.load(open(vias))[via] if rango[0] < f[0] < rango[1]]}
    corto = pathlib.Path(tempfile.mkdtemp()) / 'vias.json'
    corto.write_text(json.dumps(T))
    V = patios.Via(corto, via)
    Z, arboles, tapado, bajo = Piezas(V.R), [], [], []
    for anden, tabla in ((True, X['ANDEN']), (False, X['CUNETA'])):
        for de, a, lado in tabla:
            m, t, u = franja(Z, V, de, a, lado, anden, **X.get('cuneta', {}))
            cuenta['metros de anden' if anden else 'metros de cuneta'] += m
            tapado += t
            bajo += u
    for de, a, lado, clase, d, alto, filas in X['BOSQUES']:
        tipos, paso, ancho = CLASES[clase]
        for f in range(filas):
            s, P, n, ok = libre(V, de + f * paso / 2, a, lado, d + f * 4.5, paso)
            for i in np.flatnonzero(ok):
                if f and g.random() < .15:
                    continue
                lado_s = np.array([-n[i][2], 0, n[i][0]])
                p = P[i] - n[i] * g.uniform(-.3, 1.6) * (.4 if clase == 'cerca' else 1) + lado_s * g.uniform(-.3, .3) * paso
                h = alto * (g.uniform(.9, 1.08) if clase == 'cerca' else g.uniform(.68, 1.14))
                arboles.append((p[0], p[2], h, max(2.5, h * ancho) * g.uniform(.85, 1.2), g.choice(tipos)))
                cuenta[clase] += 1
    for de, a, lado, alto, d, piel, teja in X['TAPIAS']:
        s, P, n, ok = libre(V, de, a, lado, d, 2.)
        for i in patios.seguidos(ok):
            muro(Z, P[i], n[i], s[i], alto, piel, .24)
            for w in (n[i], -n[i]) if teja else ():
                Z.cinta(alza(P[i] + w * .3, alto - .04), alza(P[i], alto + .16), s[i] / 2.2, 0, .18, w * .5 + [0, 1, 0], 'teja', 'medio')
            cuenta['metros de tapia'] += int(np.ptp(s[i]))
    for de, a, lado, alto, d, fondo in X['SETOS']:
        s, P, n, ok = libre(V, de, a, lado, d, 2.)
        for i in patios.seguidos(ok):
            seto(Z, P[i], n[i], s[i], alto, fondo, g)
            cuenta['metros de seto'] += int(np.ptp(s[i]))
    orilla = X['ademas'](Z, V, g, cuenta) if 'ademas' in X else None   # puntos que deben quedar sin matas
    nuevas = collections.defaultdict(list)
    for m in [m for M in Z.mallas().values() for m in M]:
        clave = np.floor(m['p'][m['f']].mean(1)[:, [0, 2]] / 1024).astype(int)
        for u in np.unique(clave, axis=0):
            nuevas['z-%d_%d' % tuple(u)].append(dict(m, f=m['f'][(clave == u).all(1)]))
        cuenta['triangulos'] += len(m['f'])
    bajo, tapado = (np.vstack(q) if q else np.full((1, 2), 1e9) for q in (bajo, tapado))
    bajo = cKDTree(bajo)
    cerca = [np.full((1, 3), 1e9)]   # alambrados que quedarian delante de una tapia
    for de, a, lado, d in X.get('sin_cerca', []):
        s, signo = np.arange(de, a + .1, 1.), 1 if lado == 'D' else -1
        cerca += [np.c_[x, y, z] for x, y, z in (V.en(s, (V.b(s, signo) + e) * signo) for e in np.arange(.8, d + .1, .6))]
    cerca = np.vstack(cerca)
    alambre = cKDTree(cerca[:, [0, 2]])
    suelta = [i for i, n in enumerate(V.R['b']) if n in ('corteza', 'pal_ext')]
    for f in V.archivos:
        if f.stem in nuevas or 'malla' in X:
            mallas = lee(f)
            for m in mallas:
                if 'malla' in X:
                    X['malla'](V, m, cuenta)
                if m['t'] == 'marca' and len(m['f']):   # flecos de pasto seco y la cuneta vieja, que se verian encima del concreto
                    q3 = m['p'][m['f']][..., [0, 2]]
                    fuera = bajo.query(q3.mean(1))[0] < .3
                    if m['k'] == 'bordes':
                        fuera |= (bajo.query(q3)[0] < .22).any(1)
                    m['f'] = m['f'][~fuera]
                    cuenta['triangulos de flecos quitados'] += int(fuera.sum())
                if m['t'] == 'cerca' and m['k'] == 'b' and len(m['f']):
                    c = m['p'][m['f']].mean(1)
                    e, i = alambre.query(c[:, [0, 2]])
                    fuera = (e < .8) & np.isin(m['l'][m['f'][:, 0]], suelta)
                    fuera[fuera] = np.abs(c[fuera, 1] - cerca[i[fuera], 1]) < 2.2
                    m['f'] = m['f'][~fuera]
                    cuenta['triangulos de alambrado quitados'] += int(fuera.sum())
            guarda(f, une(mallas, nuevas.pop(f.stem, [])))
    assert not nuevas, list(nuevas)
    K = type('A', (), {'cerros': True})
    q = np.array(Z.choques, float).reshape(-1, 8)
    q[:, 4:6] -= 2000
    q[:, :6] = np.round(q[:, :6] * 100)
    C = ronda.lee_tabla(K, 'choques.bin', 8)
    sobra = (C[:, 6] == 4) & (alambre.query((C[:, :2] + C[:, 2:4]) / 200)[0] < .8)
    C[sobra, 5] = C[sobra, 4]   # sin alto no frena: la barrera es ahora la tapia
    ronda.deja(K, 'choques.bin', np.vstack([C, q.astype(int)]), np.ones(len(C) + len(q), bool))
    G = ronda.lee_tabla(K, 'arboles.bin', 6)
    xz = G[:, :2] / 10
    viejos = (G[:, 3] > 0) & ((cKDTree(tapado).query(xz)[0] < 1.9) | (G[:, 3] < 90) & (cKDTree([a[:2] for a in arboles]).query(xz)[0] < 1.8))
    if orilla is not None:
        viejos |= (G[:, 3] > 0) & (G[:, 3] < 90) & (cKDTree(orilla).query(xz)[0] < 1.6)
    G[viejos, 3] *= -1   # matas que quedaban sobre el anden o pegadas a un tronco
    cuenta['matas quitadas'] = int(viejos.sum())
    N = np.array([[x * 10, z * 10, G[np.hypot(*(xz - [x, z]).T).argmin(), 2], h * 20, w * 20, k] for x, z, h, w, k in arboles])
    ronda.deja(K, 'arboles.bin', np.vstack([G, np.round(N).astype(G.dtype)]), np.ones(len(G) + len(N), bool))
    cuenta['choques'] = len(q)
    print(dict(cuenta))


if __name__ == '__main__':
    principal(sys.argv[1])
