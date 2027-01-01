"""Los paraderos del SITP que faltaban en la Septima: techo claro, postes oscuros, banca y aviso al final.

Uso, desde codigo/, una sola vez y despues de septima_pintura.py:  python3 tools/circunvalar/norte/septima_paraderos.py vias.json
Va uno junto a cada zigzag pintado que no tenia paradero cerca. Si hay un arbol, un poste o una pared en el sitio, se corre unos metros sobre el
anden. El aviso es un dibujo de colores nuestro, sin marcas. Las mallas y los choques van al final de los que habia.
"""
import collections
import gzip
import json
import pathlib
import sys

import numpy as np

sys.path[:0] = [str(pathlib.Path(__file__).resolve().parent), str(pathlib.Path(__file__).resolve().parent.parent)]
import mundo  # noqa: E402
from bordes import RAIZ, guarda, lee  # noqa: E402
from septima_pintura import SEN, SET, Calle, archivo  # noqa: E402

CLARO, OSCURO, METAL, CREMA, AZUL, VERDE, NARANJA = 0, 4, 5, 6, 9, 8, 11   # franjas de pal_ext
AVISOS = ((AZUL, CREMA, NARANJA), (VERDE, CLARO, AZUL), (NARANJA, CREMA, OSCURO))


def tabla(ruta, columnas):
    return np.frombuffer(gzip.decompress(ruta.read_bytes()), '<i4').reshape(columnas, -1).T.copy()


def caja(out, c, t, largo, ancho, y0, y1, color, cae=0):
    """Caja acostada en la direccion t. `cae`: cuanto baja el lado de la calle."""
    n = np.array([-t[1], t[0]])   # hacia la derecha
    e = [c + t * i * largo / 2 + n * j * ancho / 2 for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
    b = [0 if j > 0 else cae for j in (-1, -1, 1, 1)]
    lo, hi = [np.array([p[0], y0 - k, p[1]]) for p, k in zip(e, b)], [np.array([p[0], y1 - k, p[1]]) for p, k in zip(e, b)]
    m = (sum(lo) + sum(hi)) / 8
    for q in ([hi[0], hi[1], hi[2], hi[3]], [lo[3], lo[2], lo[1], lo[0]], *[[lo[i], lo[(i + 1) % 4], hi[(i + 1) % 4], hi[i]] for i in range(4)]):
        q = np.array(q)
        g = np.cross(q[1] - q[0], q[2] - q[0])
        g /= max(np.linalg.norm(g), 1e-9)
        if g @ (q.mean(0) - m) < 0:
            q, g = q[::-1], -g
        out.append((q, g, color))


def paradero(out, choques, p, t, y, k):
    n = np.array([-t[1], t[0]])
    caja(out, p, t, 4.4, 1.6, y + 2.5, y + 2.58, CLARO, .14)
    for d in (-1.9, 0, 1.9):
        caja(out, p + t * d + n * .55, t, .09, .09, y - .1, y + 2.5, OSCURO)
        caja(out, p + t * d, t, .07, 1.5, y + 2.4, y + 2.5, OSCURO, .07)
    caja(out, p + n * .55, t, 3.8, .05, y + 2.3, y + 2.4, OSCURO)
    caja(out, p + n * .3, t, 2.6, .36, y + .44, y + .5, METAL)
    for d in (-1, 1):
        caja(out, p + t * d + n * .3, t, .06, .3, y - .1, y + .44, OSCURO)
    a = p + t * 2.35
    caja(out, a, t, .16, 1.15, y + .35, y + 2.3, OSCURO)
    caja(out, a, t, .14, .6, y - .1, y + .35, METAL)
    for h0, h1, c, w in zip((.48, 1.0, 1.75), (1.0, 1.75, 2.18), AVISOS[k % 3], (.95, .95, .95)):
        caja(out, a, t, .19, w, y + h0, y + h1, c)
    for A, B in ((p - t * 1.95 + n * .55, p + t * 1.95 + n * .55), (a - n * .57, a + n * .57)):
        choques.append([A[0], A[1], B[0], B[1], y - .3, y + 2.4, 1, 0])


def principal(ejes):
    ejes = json.loads(pathlib.Path(ejes).read_text())
    R, cuenta = mundo.hojas(True), collections.Counter()
    capa = R['b'].index('pal_ext')
    carpeta = RAIZ / 'public/circunvalar/septima'
    P, F, _, I, nombres = mundo.carga('septima', ('suelo',))
    piel = np.array([str(R[nombres[a][3]][k]) if nombres[a][3] in R else 'foto' for a, _, k in I])
    calzada, piso = np.char.startswith(piel, 'asfalto') | np.char.startswith(piel, 'losa'), mundo.Escena(P, F)
    P2, F2, _, I2, N2 = mundo.carga('septima', ('cerca', 'medio'))
    obra = mundo.Escena(P2, F2)
    T = P2[F2]
    c = T.mean(1)
    puntos = np.vstack([P2[np.unique(F2)], c])
    lisa = (np.ptp(T[..., 1], axis=1) < .05) & np.array([str(R[N2[a][3]][k]) == 'pal_ext' if N2[a][3] in R else False for a, _, k in I2])
    area = np.linalg.norm(np.cross(T[:, 1] - T[:, 0], T[:, 2] - T[:, 0]), axis=1) / 2
    techos = c[lisa & (area > 2.5) & (area < 8)]
    arboles = tabla(carpeta / 'arboles.bin', 6)
    arboles = arboles[arboles[:, 3] > 0][:, :2] / 10
    C_ = tabla(carpeta / 'choques.bin', 8)
    nuevas, choques, hechos = collections.defaultdict(list), [], []
    for nombre, D in (('SEN', SEN), ('SET', SET)):
        C = Calle(ejes[nombre])
        for a, b in D['zigzag']:
            m = (a + b) / 2
            p = C.donde([(m, C.ancho(m)[0] + 1.9)])[0]
            y = C.en(m, C.v[:, 2])
            if ((np.hypot(*(techos[:, [0, 2]] - p).T) < 16) & (np.abs(techos[:, 1] - y - 2.6) < .8)).any() or any(np.hypot(*(p - q)) < 11 for q in hechos):
                cuenta['ya habia'] += 1
                continue
            for corre, fuera in [(s, f) for f in (1.75, 2.3, 3) for s in (0, 2, -2, 4, -4, 6, -6, 8, -8, 11, -11)]:
                s = m + corre
                u, w = np.meshgrid(np.linspace(-2.6, 2.8, 8), np.linspace(-.95, .95, 5))
                g = C.donde(np.c_[s + u.ravel(), C.ancho(s)[0] + fuera + w.ravel()])
                y = C.en(s, C.v[:, 2])
                o = np.c_[g[:, 0] + .002, np.full(len(g), y + 2.75), g[:, 1] + .003]
                abajo = np.tile([0, -1., 0], (len(g), 1))
                f, t = piso.rayo(o, abajo)
                k, l = obra.rayo(o, abajo)
                h = o[:, 1] - t
                if (f < 0).any() or calzada[f].any() or np.ptp(h) > .5 or abs(h.mean() - y) > .9 or ((k >= 0) & (l < t - .15)).any():
                    continue
                p = C.donde([(s, C.ancho(s)[0] + fuera)])[0]
                if (np.hypot(*(arboles - p).T) < 1.5).any():
                    continue
                q = C.donde([(s + 1, C.ancho(s)[0] + fuera)])[0] - p
                q /= np.linalg.norm(q)
                r = puntos[:, [0, 2]] - p   # ni senales ni postes dentro
                if ((np.abs(r @ q) < 3.3) & (np.abs(r @ [-q[1], q[0]]) < 1.3) & (puntos[:, 1] > y + .4) & (puntos[:, 1] < y + 4.5)).any():
                    continue
                piezas = []
                paradero(piezas, choques, p, q, float(h.max()), len(hechos))
                nuevas[archivo(p)].append((p, piezas))
                hechos.append(p)
                cuenta['paraderos'] += 1
                cuenta['corridos'] += corre != 0
                break
            else:
                print('sin lugar', nombre, a)
    for ruta in mundo.archivos('septima'):
        if ruta.name not in nuevas:
            continue
        mallas = lee(ruta)
        L = [m for m in mallas if m['t'] == 'cerca' and m['k'] == 'b']
        for p, Q in nuevas.pop(ruta.name):
            v = np.array([q for q, _, _ in Q]).reshape(-1, 3)
            n = np.repeat(np.round(np.array([g for _, g, _ in Q]) * 127).astype(int), 4, 0)
            uv = np.repeat([[(k + .5) / 16, .5] for _, _, k in Q], 4, 0)
            f = (np.arange(0, len(v), 4)[:, None, None] + np.array([[0, 1, 2], [0, 2, 3]])).reshape(-1, 3)
            cuenta['triangulos'] += len(f)
            lejos = [np.abs((m['p'].min(0) + m['p'].max(0)) / 2 - v.mean(0))[[0, 2]].max() for m in L]
            if lejos and min(lejos) < 180:
                m = L[int(np.argmin(lejos))]
                m['f'] = np.vstack([m['f'], f + len(m['p'])])
                m['p'], m['uv'], m['n'], m['l'] = np.vstack([m['p'], v]), np.vstack([m['uv'], uv]), np.vstack([m['n'], n]), np.r_[m['l'], np.full(len(v), capa, m['l'].dtype)]
            else:
                mallas.append(dict(t='cerca', k='b', r=None, p=v, n=n, uv=uv, l=np.full(len(v), capa), f=f))
        guarda(ruta, mallas)
    q = np.array(choques)
    q = np.c_[q[:, :4] * 100, (q[:, 4:6] - 2000) * 100, q[:, 6:]]
    C_ = np.vstack([C_, np.round(q).astype(C_.dtype)])
    (carpeta / 'choques.bin').write_bytes(gzip.compress(C_.astype('<i4').T.tobytes(), 9, mtime=0))
    print(dict(cuenta), 'sin archivo', list(nuevas))


if __name__ == '__main__':
    principal(sys.argv[1])
