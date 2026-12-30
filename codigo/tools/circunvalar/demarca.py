"""Flechas, letreros y zigzags de paradero que estan pintados en la calzada segun las fotos y faltaban en el juego.

Uso, desde codigo/ y una sola vez:
  python3 tools/circunvalar/demarca.py vias.json corte
Vuelve a dibujar las flechas de pintura.webp (4 x 4 celdas), que eran un hilo, pone la de giro en la celda libre y agrega cada marca al final de la malla 'pintura' de su sitio.
Los metros son los de vias.json; el costado se mide desde el centro de la calzada, a la derecha del sentido de marcha.
"""
import collections
import sys

import numpy as np
from PIL import Image, ImageDraw

import frentes
from bordes import PISTA, guarda, lee

CELDA = {'30': 0, 'despacio': 3, 'recta': 5, 'recta_der': 6, 'recta_izq': 7, 'blanco': 10, 'giro': 15}
# via, metro del centro, costado, marca, ancho, largo, extra: -1 al reves (para el otro sentido), 2 en espejo
TABLA = [
    ('S', 2811, 1.7, 'giro', 2, 4.6, 0),
    ('N', 293, 1.9, 'recta', 1.15, 4.8, 0),
    ('N', 1336, 1.8, 'giro', 2, 4.6, 0),
    ('N', 2173, -1.9, 'recta', 1.2, 5.2, 0), ('N', 2173, 1.9, 'recta', 1.2, 5.2, 0),
    ('N', 2853, -1.8, 'recta', 1.2, 5.2, 0), ('N', 2853, 1.6, 'recta_der', 2.4, 5.4, 0),
    ('N', 4732, 0, 'despacio', 5.2, 2.6, 0),
    ('N', 4968, 0, 'despacio', 5.2, 2.6, -1),
    ('N', 5010, -2.6, '30', 2.6, 4.2, -1),
    ('N', 6731, 1.8, 'recta', 1.15, 4.8, 0),
    ('N', 8556, -1.8, 'recta', 1.2, 5.2, 0), ('N', 8556, 1.6, 'recta_der', 2.4, 5.4, 0),
]
# Zigzag blanco de los paraderos: via, de, a, costado de adentro y de afuera
ZIGZAG = [('N', 688, 714, .5, 3.2), ('N', 1651, 1663, .9, 3.5), ('N', 7412, 7428, .6, 3)]


FLECHAS = {   # en centesimas de la celda, con la punta hacia arriba
    'recta': [(50, 1), (88, 40), (61, 37), (61, 99), (39, 99), (39, 37), (12, 40)],
    'recta_der': [(34, 1), (52, 37), (39, 35), (39, 62), (62, 50), (60, 40), (92, 47), (76, 72), (71, 62), (39, 80), (39, 99), (29, 99), (29, 35), (16, 37)],
    'giro': [(60, 99), (60, 38), (56, 31), (48, 27), (36, 27), (36, 41), (6, 21), (36, 1), (36, 15), (52, 15), (68, 21), (76, 34), (76, 99)],
}


def flechas():
    """Las flechas, anchas como las de la calle, con la pintura gastada de la celda blanca."""
    im = Image.open(PISTA / 'pintura.webp').convert('RGBA')
    T = im.width // 4
    gasto = np.asarray(im.crop((2 * T, 2 * T, 3 * T, 3 * T))).copy()
    formas = dict(FLECHAS, recta_izq=[(100 - x, y) for x, y in FLECHAS['recta_der']])
    for i, (celda, forma) in enumerate(formas.items()):
        m = Image.new('L', (T, T))
        ImageDraw.Draw(m).polygon([(x * T / 100, y * T / 100) for x, y in forma], 255)
        b = np.rot90(gasto, i).copy()
        b[..., 3] = b[..., 3].astype(int) * np.asarray(m) // 255
        im.paste(Image.fromarray(b), (CELDA[celda] % 4 * T, CELDA[celda] // 4 * T))
    im.save(PISTA / 'pintura.webp', quality=92, method=6, exact=True)


class Pintor:
    def __init__(self, vias, corte):
        self.K, self.nuevas, self.cuenta = frentes.Calle(vias, corte), [], collections.Counter()
        self.suelo = np.flatnonzero(np.array([x[2] == 'suelo' for x in self.K.nombres])[self.K.I[:, 0]])

    def punto(self, via, s, q):
        v = self.K.A.V[via]
        h = np.interp(s, v.s, np.unwrap(v.h))
        x, y, z = (np.interp(s, v.s, c) for c in (v.x, v.y, v.z))
        x, z = x + q * np.cos(h), z + q * np.sin(h)
        f, t = self.K.pisos.rayo(np.c_[x + .002, y + 3, z + .003], np.tile([0, -1., 0], (len(x), 1)))
        if (f < 0).any() or not all(str(self.K.piel(self.suelo[k])).startswith('asfalto') for k in f):
            self.cuenta['fuera de la calzada'] += 1
            return None
        return np.c_[x, y + 3 - t + .02, z]

    def malla(self, celda, via, S, Q, U, W):
        """Rejilla de puntos: metros S y costados Q; U, W en la celda."""
        n, m = S.shape
        P = self.punto(via, S.ravel(), Q.ravel())
        if P is None:
            print('fuera', via, S.mean().round())
            return
        k = CELDA[celda]
        uv = np.c_[(k % 4 + .004 + .992 * U.ravel()) / 4, (k // 4 + .004 + .992 * W.ravel()) / 4]
        i = (np.arange(n - 1)[:, None] * m + np.arange(m - 1)).ravel()
        f = np.vstack([np.c_[i, i + 1, i + m + 1], np.c_[i, i + m + 1, i + m]])
        a, b, c = P[f].transpose(1, 0, 2)
        if np.cross(b - a, c - a)[:, 1].mean() < 0:
            f = f[:, ::-1]
        self.nuevas.append((P, uv, f))
        self.cuenta[celda] += 1

    def marca(self, via, s, q, que, ancho, largo, extra):
        n, m = max(3, int(np.ceil(largo / .8)) + 1), max(3, int(np.ceil(ancho / .8)) + 1)
        a, b = np.meshgrid(np.linspace(-.5, .5, n), np.linspace(-.5, .5, m), indexing='ij')
        o = -1 if extra == -1 else 1
        self.malla(que, via, s + a * largo, q + b * ancho, (o * b if extra != 2 else -b) + .5, .5 - o * a)

    def zigzag(self, via, de, a, q0, q1, grueso=.3):
        n = max(2, round((a - de) / 4.5))
        for k in range(n):
            s0, s1 = de + (a - de) * k / n, de + (a - de) * (k + 1) / n
            t = np.linspace(0, 1, 6)
            q = q0 + (q1 - q0) * (t if k % 2 else 1 - t)
            S = np.c_[s0 + (s1 - s0) * t - grueso / 2, s0 + (s1 - s0) * t + grueso / 2]
            self.malla('blanco', via, S, np.c_[q, q], np.c_[t, t], np.c_[t * 0 + .3, t * 0 + .4])

    def pone(self):
        porfranja = collections.defaultdict(list)
        for P, uv, f in self.nuevas:
            porfranja[int(np.floor((np.floor(P[:, 2].mean() / 256) + .5) * 256 / 1024))].append((P, uv, f))
        for franja, L in porfranja.items():
            ruta = PISTA / ('z%d.bin' % franja)
            mallas = lee(ruta)
            for P, uv, f in L:
                c = P.mean(0)
                M = min((m for m in mallas if m['k'] == 'pintura'), key=lambda m: np.abs((m['p'].min(0) + m['p'].max(0)) / 2 - c).max())
                M['f'] = np.vstack([M['f'], f + len(M['p'])])
                M['p'], M['uv'] = np.vstack([M['p'], P]), np.vstack([M['uv'], uv])
                M['n'] = np.vstack([M['n'], np.tile([0, 127, 0], (len(P), 1))])
                M['l'] = np.r_[M['l'], np.zeros(len(P), M['l'].dtype)]
            guarda(ruta, mallas)


def principal(vias, corte):
    Z = Pintor(vias, corte)
    for t in TABLA:
        Z.marca(*t)
    for t in ZIGZAG:
        Z.zigzag(*t)
    flechas()
    Z.pone()
    print(dict(Z.cuenta))


if __name__ == '__main__':
    principal(*sys.argv[1:3])
