"""Los puentes peatonales del juego, uno por uno: tablero, cercha, barandas, columnas, escaleras y rampas como en sus fotos.

Uso, desde codigo/, una sola vez y despues de los demas pasos de cada zona:
  python3 tools/circunvalar/pasarelas.py vias.json septima     (vias de La Septima)
  python3 tools/circunvalar/pasarelas.py vias.json calera      (via LCG)
  python3 tools/circunvalar/pasarelas.py vias.json tocancipa   (via TCN)
  python3 tools/circunvalar/pasarelas.py vias.json cerros      (via CAL)
  python3 tools/circunvalar/pasarelas.py vias.json avenida     (vias S y N)
y luego dorso.py en esa zona. Las plantas salen de OpenStreetMap (ODbL); el tipo de puente, hacia donde bajan las escaleras y las rampas y los
colores, de fotos de Mapillary. Alturas y medidas de las piezas son aproximadas. En SEN 19630, 20672 y 21924 no hay fotos: van como sus vecinos.
Lo viejo queda aplastado en su puesto y lo nuevo va al final. Imprime lo que cae sobre una calzada.
"""
import collections
import json
import sys

import numpy as np
import shapely
from scipy.spatial import cKDTree

import ronda
from bordes import PISTA, Piezas, guarda, lee
from mundo import CERROS, Escena, hojas, une

UP = np.array([0, 1., 0])
PAL = dict(blanco=0, azul=1, amarillo=2, rojo=3, oscuro=4, gris=5, crema=6, cafe=7, cemento=12, negro=14)
PALETA = dict(azul=0, negro=1, blanco=2, gris=3, oscuro=3, cemento=3, amarillo=4, rojo=5, crema=6, cafe=7)   # la de la avenida
# Cada puente: via, metro, estilo, alto del tablero sobre la via, puntos del tablero (metro, distancia al eje) y sus dos accesos.
# Acceso: ('escalera', sentido) o ('rampa', [puntos], vueltas). Sentido +1: baja hacia adelante; -1: hacia atras; 0: sigue derecho.
# Con tres vueltas la ultima pasa debajo de la primera.
PUENTES = dict(
    septima=[
        ('SEN', 4201, 'concreto', 5.7, [(4202, -28.5), (4200, 7.8)], [('escalera', 0)], [('escalera', 1)]),
        ('SEN', 6898, 'concreto', 5.7, [(6896, -29.2), (6898, 9.2)], [('rampa', [(6860, -29.4), (6860, -32.2), (6894, -32)], 2)],
         [('rampa', [(6934, 9.4), (6934, 12.2), (6900, 12)], 2)]),
        ('SEN', 7876, 'arco', 5.6, [(7876, -25.4), (7876, 10.9)], [('escalera', -1)], [('escalera', 0)]),
        ('SEN', 10348, 'modular', 5.6, [(10352, -22.5), (10346, 28.8)], [('rampa', [(10368, -49.7), (10371, -47.8), (10358, -25.2)], 2)],
         [('rampa', [(10320, 24.2), (10320, 21.4), (10343, 25.2)], 2)]),
        ('SEN', 18278, 'concreto', 5.8, [(18278, -18.9), (18279, 6.3)], [('rampa', [(18299, -19.4), (18299, -22.1), (18277, -21.6)], 3)],
         [('rampa', [(18258, 6.6), (18258, 9.3), (18280, 9)], 3)]),
        ('SEN', 18564, 'concreto', 5.8, [(18562, -20.6), (18562, 6.4)], [('rampa', [(18540, -20.2), (18540, -22.9), (18562, -23.3)], 3)],
         [('rampa', [(18584, 6.2), (18584, 8.9), (18562, 9.1)], 3)]),
        ('SEN', 19630, 'concreto', 5.8, [(19623, -24.6), (19638, 7.6)], [('rampa', [(19623, -42), (19626, -42), (19626, -24.8)], 3)],
         [('rampa', [(19636, 28.2), (19633, 28.2), (19635, 7.8)], 3)]),
        ('SEN', 20672, 'concreto', 5.8, [(20681, -19.9), (20681, 5.6)], [('rampa', [(20660, -19.8), (20660, -22.5), (20681, -22.6)], 3)],
         [('rampa', [(20660, 5.9), (20660, 8.6), (20681, 8.3)], 3)]),
        ('SEN', 21924, 'concreto', 5.8, [(21922, -22.8), (21924, 5)], [('escalera', 1)], [('escalera', -1)]),
    ],
    calera=[('LCG', 3862, 'viga', 5.7, [(3862, -8.4), (3862, 8.4)], [('rampa', [(3826, -8.6), (3826, -11.3), (3859, -11.3)], 2), ('escalera', 1)],
             [('rampa', [(3898, 8.6), (3898, 11.3), (3865, 11.3)], 2), ('escalera', -1)])],
    cerros=[('CAL', 4464, 'modular', 5.6, [(4464, -9.6), (4464, 9.6)], [('escalera', -1)], [('escalera', -1)])],
    # Autopista Norte: el tablero cruza las dos calzadas. Plantas de OpenStreetMap, corridas uno o dos metros donde pisaban la berma
    tocancipa=[
        ('TCN', 641, 'concreto', 5.7, [(634, -50.5), (634, 9.6)], [('rampa', [(655, -51.6), (655, -54.3), (635, -54.3)], 2)], [('rampa', [(614, 10.7), (614, 13.4), (634, 13.4)], 2)]),
        ('TCN', 3388, 'concreto', 5.7, [(3382, -47.2), (3382, 10.2)], [('rampa', [(3471, -48.5)], 1)], [('escalera', 1)]),
        ('TCN', 4966, 'concreto', 5.7, [(4959, -49.5), (4961, 9.6)], [('rampa', [(4881, -50)], 1)], [('rampa', [(4933, 10.7), (4933, 13.4), (4961, 13.4)], 2)]),
        ('TCN', 5498, 'concreto', 5.7, [(5491, -48.9), (5493, 9.6)], [('rampa', [(5412, -49.4)], 1)], [('rampa', [(5548, 10.8)], 1)]),
        ('TCN', 7834, 'concreto', 5.7, [(7829, -42), (7829, 9.6)], [('rampa', [(7806, -43.1), (7806, -45.8), (7829, -45.8)], 2)], [('rampa', [(7850, 10.7), (7850, 13.4), (7829, 13.4)], 2)]),
        ('TCN', 9819, 'concreto', 5.7, [(9813, -47.2), (9814, 11.6)], [('rampa', [(9836, -48.3), (9836, -45.6), (9813, -45.6)], 2)], [('rampa', [(9792, 12.7), (9792, 15.4), (9814, 15.4)], 2)]),
        ('TCN', 12978, 'concreto', 5.7, [(12973, -49.4), (12973, 11)], [('rampa', [(12948, -50.5), (12948, -47.8), (12973, -47.8)], 2)], [('rampa', [(12943, 12.1), (12943, 14.8), (12973, 14.8)], 2)]),
        ('TCN', 18230, 'concreto', 5.7, [(18226, -27), (18225, 10.6)], [('rampa', [(18244, -28.1), (18244, -25.4), (18226, -25.4)], 3)], [('rampa', [(18243, 11.7), (18243, 14.4), (18225, 14.4)], 3)]),
        ('TCN', 18891, 'concreto', 5.7, [(18878, -44.3), (18885, 9.6)], [('rampa', [(18896, -45.4), (18896, -48.1), (18878, -48.1)], 3)], [('rampa', [(18909, 10.7), (18909, 13.4), (18886, 13.4)], 3)]),
        ('TCN', 19480, 'concreto', 5.7, [(19475, -29.6), (19475, 10.5)], [('rampa', [(19453, -30.7), (19453, -28), (19475, -28)], 3)], [('rampa', [(19453, 11.6), (19453, 14.3), (19475, 14.3)], 3)]),
        ('TCN', 23842, 'modular', 5.7, [(23842, -12.3), (23842, 9.6)], [('rampa', [(23822, -13.4), (23822, -16.1), (23842, -16.1)], 2)], [('rampa', [(23863, 10.7), (23863, 13.4), (23843, 13.4)], 2)]),
        ('TCN', 34293, 'concreto', 5.8, [(34293, -22.2), (34293, 14.1)], [('rampa', [(34270, -23.3), (34270, -26), (34293, -26)], 3)], [('paso', (34293, 20))]),
    ],
    avenida=[
        ('S', 5729, 'arco', 5.6, [(5726, 8.2), (5733, -20)], [('rampa', [(5688, 9.4), (5688, 13.6), (5721, 13.6)], 2)], [('rampa', [(5688, -20)], 1)]),
        ('S', 3158, 'negro', 5.9, [(3158, 11), (3158, -21)], [('torre', 0), ('escalera', -1)], [('torre', 1), ('escalera', -1), ('paso', (3156, -40))]),
        ('S', 3578, 'concreto', 5.8, [(3578, 7.5), (3578, -17.5)], [('escalera', 1)], [('escalera', 1)]),
    ],
)
VIEJAS = {   # puentes de antes que no iban por el mismo sitio: via, puntos
    'septima': [('SEN', [(18274, -21.4), (18298, -23), (18298, -20.3), (18278, -18.9), (18280, 5.4), (18258, 6.8), (18260, 10.8), (18284, 9.1)]),
                ('SEN', [(18572, -24.1), (18540, -22.6), (18540, -20.2), (18562, -21.5), (18562, 6.4), (18588, 5.9), (18588, 9.3), (18558, 9.9)]),
                ('SEN', [(19628, -23.4), (19628, -41.2), (19622, -41.5), (19622, -26.2), (19640, 7.4), (19636, 28.4), (19632, 27.9), (19636, 7.7)]),
                ('SEN', [(20682, -23.9), (20662, -23.6), (20662, -19.6), (20680, -19.9), (20680, 5.3), (20664, 5.6), (20664, 9.7), (20682, 9.3)]),
                ('SEN', [(10342, 24.1), (10320, 20.4), (10320, 23.9), (10346, 28.8), (10352, -22.5), (10368, -49.7), (10370, -47.5), (10358, -24.9)]),
                ('SEN', [(4202, -30.5), (4202, -11.3), (4200, 7.8)]), ('SEN', [(6896, -29.2), (6898, 8.5)]), ('SEN', [(7876, -28.1), (7876, 10.9)]),
                ('SEN', [(21922, -22.8), (21924, -6), (21924, 4)])],
    'calera': [('LCG', [(3862, -9.2), (3862, 9.2)])], 'cerros': [('CAL', [(4464, -9.2), (4464, 9.2)])],
    'avenida': [('S', [(5739, 5), (5739, 9.5), (5727, 15.5), (5697, 15.5), (5680, 14), (5680, 6.5), (5726, 5), (5739, 5)]), ('S', [(5726, 6), (5733, -20)]),
                ('S', [(5741, -18.5), (5741, -27), (5730, -25), (5682, -23.5), (5682, -17.5), (5731, -17.5), (5741, -18.5)]),
                ('S', [(3163, 16), (3155, 16), (3155, 7.5), (3155, -20), (3141, -19), (3141, -22), (3154, -41), (3158, -41), (3166, -24), (3166, -19), (3160, -18), (3162, 8), (3163, 16)]),
                ('S', [(3603, 4.5), (3603, 8.5), (3577, 9), (3576, -18), (3594, -18), (3594, -14.5), (3580, -15), (3580, 5), (3603, 4.5)])]}   # cerrados: toda la planta


RAMPAS = {'calera': [('LCG', [(3826, -8.6), (3826, -11.3), (3859, -11.3), (3862, -8.6), (3880, -9)]), ('LCG', [(3898, 8.6), (3898, 11.3), (3865, 11.3), (3862, 8.6), (3845, 9)])]}


class Eje:
    def __init__(self, filas):
        self.s, self.x, self.y, self.z, h = np.array([f[:5] for f in filas], float).T
        self.h = np.unwrap(h)

    def en(self, s, q=0.):
        h = np.interp(s, self.s, self.h)
        return np.array([np.interp(s, self.s, self.x) + q * np.cos(h), np.interp(s, self.s, self.y), np.interp(s, self.s, self.z) + q * np.sin(h)])

    def adelante(self, s):
        h = np.interp(s, self.s, self.h)
        return np.array([np.sin(h), 0, -np.cos(h)])


class Suelo:
    """El terreno y la calzada, cerca de los puentes."""

    def __init__(self, archivos, centros, R):
        P, N = [], []
        for mallas in archivos.values():
            for m in mallas:
                if m['t'] != 'suelo' or not len(m['f']):
                    continue
                p = m['p'][m['f']]
                k = (np.hypot(p[:, 0, None, 0] - centros[:, 0], p[:, 0, None, 2] - centros[:, 1]) < 110).any(1)
                P.append(p[k].reshape(-1, 3))
                N += list(np.array(R[m['k']])[m['l'][m['f'][k][:, 0]]]) if m['k'] in 'ab' else ['foto'] * int(k.sum())
        P = np.vstack(P)
        self.E, self.N = Escena(P, np.arange(len(P)).reshape(-1, 3)), np.array(N)

    def __call__(self, p):
        p = np.atleast_2d(p)
        f, t = self.E.rayo(np.c_[p[:, 0] + .003, np.full(len(p), 4000.), p[:, 2] + .002], np.tile([0, -1., 0], (len(p), 1)))
        return np.where(f >= 0, 4000. - t, np.nan), np.where(f >= 0, self.N[f], '')

    def y(self, p, si_no):
        y = self(p)[0][0]
        return y if np.isfinite(y) else si_no


def unit(v):
    v = v * [1, 0, 1]
    return v / np.linalg.norm(v)


class Taller:
    """Las piezas de un puente."""

    def __init__(self, Z, suelo, avenida):
        self.Z, self.suelo, self.avenida = Z, suelo, avenida

    def pinta(self, q, n, color, tipo='medio'):
        u, hoja = ((PALETA[color] + .5) / 8, 'paleta') if self.avenida else ((PAL[color] + .5) / 16, 'pal_ext')
        self.Z.cara(q, [[u, .2], [u, .8], [u, .8], [u, .2]], n, hoja, tipo)

    def barra(self, A, B, grueso, color, tipo='cerca'):
        t = (B - A) / np.linalg.norm(B - A)
        e = np.cross(t, UP if abs(t[1]) < .9 else [1., 0, 0])
        e *= grueso / 2 / np.linalg.norm(e)
        g = np.cross(t, e)
        for o, w in ((e, g), (-e, g), (g, e), (-g, e)):
            self.pinta([A + o - w, B + o - w, B + o + w, A + o + w], o, color, tipo)

    def lisa(self, q, n, color):
        """Cara de concreto, con la textura a escala, o de color."""
        if color != 'concreto':
            return self.pinta(q, n, color)
        q = np.array(q)
        a, b = np.linalg.norm(q[1] - q[0]) / 4, np.linalg.norm(q[3] - q[0]) / 4
        self.Z.cara(q, [[0, b], [a, b], [a, 0], [0, 0]], n, 'concreto', 'medio')

    def viga(self, A, B, ancho, arriba, abajo, color):
        """Prisma de A a B: el eje, con su alto medido hacia arriba y hacia abajo."""
        n = np.cross(unit(B - A), UP) * ancho / 2
        a, b = UP * arriba, UP * abajo
        for g in (1, -1):
            self.lisa([A + n * g - b, B + n * g - b, B + n * g + a, A + n * g + a], n * g, color)
        self.lisa([A - n + a, B - n + a, B + n + a, A + n + a], UP, color)
        self.lisa([A - n - b, B - n - b, B + n - b, A + n - b], -UP, color)
        t = unit(B - A)
        for P, o in ((A, -t), (B, t)):
            self.lisa([P - n - b, P + n - b, P + n + a, P - n + a], o, color)

    def baranda(self, A, B, color, alto=1.1, travesanos=3, cada=1.9):
        n = max(1, round(np.linalg.norm(B - A) / cada))
        for k in range(n + 1):
            P = A + (B - A) * k / n
            self.barra(P - UP * .1, P + UP * alto, .075, color)
        for k in range(1, travesanos + 1):
            self.barra(A + UP * alto * k / travesanos, B + UP * alto * k / travesanos, .055 if k < travesanos else .075, color)

    def columna(self, P, techo, lado=.42, color='concreto', t=None):
        y = self.suelo.y(P, techo - 5)
        if techo - y < .9:
            return
        t = np.array([1., 0, 0]) if t is None else t
        n = np.cross(t, UP)
        for v, w in ((t, n), (n, t)):
            for g in (1, -1):
                c = P * [1, 0, 1] + v * g * lado / 2
                self.lisa([c - w * lado / 2 + UP * (y - .5), c + w * lado / 2 + UP * (y - .5), c + w * lado / 2 + UP * techo, c - w * lado / 2 + UP * techo], v * g, color)
        self.Z.choques.append([P[0] - t[0] * lado / 2, P[2] - t[2] * lado / 2, P[0] + t[0] * lado / 2, P[2] + t[2] * lado / 2, y - .3, techo, 0, 0])

    def panel(self, A, B, h0, h1, color, paso, grueso, tipo='cerca'):
        """Cercha plana entre dos cordones: h0 y h1 son funciones de la fraccion recorrida. Montantes y una diagonal por casilla, en espejo."""
        n = max(2, 2 * round(np.linalg.norm(B - A) / paso / 2))
        P = [A + (B - A) * k / n for k in range(n + 1)]
        a, b = [p + UP * h0(k / n) for k, p in enumerate(P)], [p + UP * h1(k / n) for k, p in enumerate(P)]
        for k in range(n + 1):
            self.barra(a[k], b[k], grueso * .7, color, tipo)
        for k in range(n):
            self.barra(a[k], a[k + 1], grueso, color, 'medio')
            self.barra(b[k], b[k + 1], grueso, color, 'medio')
            i, j = (k, k + 1) if k < n / 2 else (k + 1, k)
            self.barra(b[i], a[j], grueso * .6, color, tipo)
        return b

    # -- tramos rectos, de A a B por el eje del piso
    def tramo(self, A, B, estilo, ancho=2.3, principal=False):
        t = unit(B - A)
        n = np.cross(t, UP)
        L = np.linalg.norm(B - A)
        m = n * ancho / 2
        if estilo in ('concreto', 'viga'):
            self.viga(A, B, ancho, 0, .28, 'concreto')
            if principal:
                if estilo == 'viga':
                    for g in (.62, -.62):
                        self.viga(A - UP * .28 + n * g, B - UP * .28 + n * g, .34, 0, .75, 'oscuro')
                else:
                    self.viga(A - UP * .28, B - UP * .28, 1.15, 0, .62, 'concreto')
            for g in (1, -1):
                e = m * g * .95
                self.baranda(A + e, B + e, 'amarillo')
            return
        color = 'negro' if estilo == 'negro' else 'gris' if not self.avenida else 'blanco'
        flecha = .3 if principal and estilo in ('arco', 'modular') else 0
        k = max(1, round(L / 3)) if flecha else 1
        f = lambda x: flecha * 4 * x * (1 - x)
        P = [A + (B - A) * i / k + UP * f(i / k) for i in range(k + 1)]
        for a, b in zip(P, P[1:]):
            self.viga(a, b, ancho, 0, .1, 'cemento' if estilo != 'negro' else 'oscuro')
        for g in (1, -1):
            e = m * g
            if estilo == 'arco' and principal:   # cercha alta, con el cordon de arriba levemente arqueado
                alto = self.panel(A + e, B + e, lambda x: f(x) - .12, lambda x: f(x) + 2.15 + .75 * 4 * x * (1 - x), color, 2.2, .13)
                if g == 1:
                    otro = alto
                else:
                    for i, (p, q) in enumerate(zip(otro, alto)):
                        self.barra(p, q, .08, color)
                        if i:
                            self.barra(otro[i - 1], q, .05, color)
                for a, b in zip(P, P[1:]):
                    for h in (.4, .75, 1.1):
                        self.barra(a + e * .95 + UP * h, b + e * .95 + UP * h, .05, 'amarillo')
            elif estilo == 'negro' and principal:
                self.panel(A + e, B + e, lambda x: -.35, lambda x: 2.5, color, 3., .16)
                for h in (.35, .7, 1.05):
                    self.barra(A + e * .95 + UP * h, B + e * .95 + UP * h, .04, color)
            elif estilo == 'negro' or estilo == 'arco':
                self.barra(A + e - UP * .16, B + e - UP * .16, .22, color, 'medio')
                self.baranda(A + e * .95, B + e * .95, 'negro' if estilo == 'negro' else 'amarillo')
            else:   # modular: cordon de abajo, piso y pasamanos, con diagonales abajo y malla de barras arriba
                self.panel(A + e, B + e, lambda x: f(x) - .62, lambda x: f(x) - .02, color, 1.5, .1)
                for i, (a, b) in enumerate(zip(P, P[1:])):
                    for h, r in ((.3, .035), (.55, .035), (.8, .035), (1.05, .035), (1.3, .1)):
                        self.barra(a + e + UP * h, b + e + UP * h, r, color, 'medio' if r > .05 else 'cerca')
                c = max(1, round(L / 1.5))
                for i in range(c + 1):
                    p = A + (B - A) * i / c + UP * f(i / c) + e
                    self.barra(p, p + UP * 1.3, .07, color)
        if estilo == 'negro' and principal:
            self.viga(A + UP * 2.62, B + UP * 2.62, ancho + .5, .06, .08, 'negro')

    def descanso(self, P, t, largo, ancho, estilo, cerrados):
        """Rellano: piso plano y baranda en los lados que se piden (vectores hacia afuera)."""
        n = np.cross(t, UP)
        color = 'concreto' if estilo in ('concreto', 'viga') else 'oscuro' if estilo == 'negro' else 'cemento'
        self.viga(P - t * largo / 2, P + t * largo / 2, ancho, 0, .28, color)
        fierro = 'negro' if estilo == 'negro' else 'gris' if estilo == 'modular' else 'amarillo'
        for d in cerrados:
            a, b = (t, largo / 2), (n, ancho / 2)
            (v, x), (w, y) = (a, b) if abs(d @ t) > .5 else (b, a)
            c = P + v * np.sign(d @ v) * x * .95
            self.baranda(c - w * y * .95, c + w * y * .95, fierro)

    def escalera(self, P, u, estilo, ancho=2.0):
        """Baja desde P hacia u hasta tocar el piso, con un descanso a media altura."""
        n = np.cross(u, UP)
        color = 'concreto' if estilo in ('concreto', 'viga') else 'cemento' if estilo != 'negro' else 'oscuro'
        fierro = 'negro' if estilo == 'negro' else 'gris' if estilo == 'modular' else 'amarillo'
        huella, contra = .3, .172
        total = P[1] - self.suelo.y(P + u * 9, P[1] - 5.6)
        mitad, y, x, k, inicio, corridas = max(4, round(total / contra / 2)), P[1], 0., 0, 0., []
        a = P
        while k < 70:
            y -= contra
            p = a + u * huella
            q0, q1 = a * [1, 0, 1] + UP * y, p * [1, 0, 1] + UP * y
            m = n * ancho / 2
            self.lisa([a - m, a + m, q0 + m, q0 - m], u, color)
            self.lisa([q0 - m, q1 - m, q1 + m, q0 + m], UP, color)
            a, k = q1, k + 1
            piso = self.suelo.y(a, y - 9)
            if y - piso < contra * .8:
                break
            if k == mitad:
                corridas.append((P if not corridas else corridas[-1][1], a))
                b = a + u * 1.3
                self.viga(a, b, ancho, 0, .24, color)
                for g in (1, -1):
                    self.baranda(a + m * g * .95, b + m * g * .95, fierro)
                self.columna((a + b) / 2, y - .24, .36, 'concreto', u)
                corridas.append((b, None))
                a = b
        corridas = [(corridas[0][0], corridas[0][1]), (corridas[1][0], a)] if corridas else [(P, a)]
        for A, B in corridas:
            m = n * ancho / 2
            for g in (1, -1):   # zanca, y la baranda encima
                e = m * g
                self.lisa([A + e - UP * .42, B + e - UP * .42, B + e + UP * .06, A + e + UP * .06], e, color)
                self.lisa([A + e * .93 - UP * .42, B + e * .93 - UP * .42, B + e * .93 + UP * .06, A + e * .93 + UP * .06], -e, color)
                self.lisa([A + e * .93 + UP * .06, B + e * .93 + UP * .06, B + e + UP * .06, A + e + UP * .06], UP, color)
                self.baranda(A + e * .96 + UP * .06, B + e * .96 + UP * .06, fierro)
            self.lisa([A - m - UP * .4, B - m - UP * .4, B + m - UP * .4, A + m - UP * .4], -UP, color)
        A, B = corridas[-1]
        for g in (1, -1):
            e = n * ancho / 2 * g
            c = B - u * min(5., np.linalg.norm((B - A)[[0, 2]]))   # solo choca donde el paso queda a la altura del carro
            self.Z.choques.append([c[0] + e[0], c[2] + e[2], B[0] + e[0], B[2] + e[2], B[1] - .4, B[1] + 2.4, 0, 0])
        return a

    def rampa(self, P, t0, puntos, vueltas, estilo, ancho=2.2):
        """De la punta del puente P baja por los puntos (x, z). Con tres vueltas repite la primera por debajo."""
        N = [P * [1, 0, 1]] + [np.array(p) * [1, 0, 1] for p in puntos]
        if len(N) == 2:
            F = [(N[0], N[1])]
        else:
            F = [(N[0], N[1]), (N[2], N[3])]
            if vueltas == 3:
                F.append((N[0], N[1]))
        d = [unit(b - a) for a, b in F]
        E = []
        for i, (a, b) in enumerate(F):   # cada vuelta deja lugar a los rellanos
            E.append([a + d[i] * (1.2 if i != 1 else 0), b - d[i] * (1.1 if i < len(F) - 1 else 0)])
        largo = [np.linalg.norm(b - a) for a, b in E]
        fin = self.suelo.y(E[-1][1] + UP * 9999, P[1] - 5.6)
        baja = P[1] - fin - .04
        y = P[1] - np.r_[0, np.cumsum(largo) / sum(largo)] * baja
        lado = unit(N[2] - N[1]) if len(N) > 2 else np.cross(d[0], UP)
        for i, (a, b) in enumerate(E):
            A, B = a + UP * y[i], b + UP * y[i + 1]
            self.tramo(A, B, estilo, ancho)
            n = np.cross(d[i], UP)
            for g in (1, -1):   # cerca del piso, un murete cierra el lado; y contra el choca el carro
                s = np.linspace(0, 1, max(3, int(largo[i] / 2)))
                Q = A + (B - A) * s[:, None] + n * ancho / 2 * g
                piso = np.array([self.suelo.y(q, q[1] - 9) for q in Q])
                for j in range(len(Q) - 1):
                    if max(Q[j, 1] - piso[j], Q[j + 1, 1] - piso[j + 1]) < 1.5:
                        p, q = Q[j], Q[j + 1]
                        self.lisa([p * [1, 0, 1] + UP * (piso[j] - .3), q * [1, 0, 1] + UP * (piso[j + 1] - .3), q - UP * .1, p - UP * .1], n * g, 'concreto')
                bajo = np.flatnonzero(Q[:, 1] - piso < 2.6)
                if len(bajo) > 1:
                    p, q = Q[bajo[0]], Q[bajo[-1]]
                    self.Z.choques.append([p[0], p[2], q[0], q[2], min(piso[bajo]) - .3, max(p[1], q[1]) + 1.1, 0, 0])
            if i < len(E) - 1:   # rellano que une esta vuelta con la siguiente
                c = (b + E[i + 1][0]) / 2 + d[i] * (1.1 if i == 0 else 1.2) * (1 if i == 0 else 1)
                c = c * [1, 0, 1] + UP * y[i + 1]
                w = np.linalg.norm((E[i + 1][0] - b) @ np.cross(d[i], UP)) + ancho
                n = np.cross(d[i], UP)
                self.descanso(c, d[i], 2.2, w, estilo, [d[i], n, -n])
                self.columna(c, y[i + 1] - .28, .5, 'concreto', d[i])
        # Columnas entre las dos franjas, con su viga cruzada
        if len(N) > 2:
            medio = lambda x: (N[0] + (N[1] - N[0]) * x + N[3] + (N[2] - N[3]) * x) / 2
            c = max(2, round(np.linalg.norm(N[1] - N[0]) / 8))
            for i in range(c):
                x = (i + .5) / c
                p = medio(x)
                alturas = [y[0] - baja * 0 + (y[1] - y[0]) * x, y[2] + (y[1] - y[2]) * x] + ([y[2] + (y[3] - y[2]) * x] if len(E) > 2 else [])
                techo = max(alturas) - .3 - (.55 if estilo == 'modular' else 0)
                self.columna(p, techo, .36, 'concreto' if estilo != 'modular' else 'gris', d[0])
                for h in alturas:
                    if h - self.suelo.y(p, h - 9) > 1.6:
                        q = p * [1, 0, 1] + UP * (h - .29 - (.6 if estilo == 'modular' else 0))
                        cruz = lado * (np.linalg.norm(N[2] - N[1]) / 2 + .7)
                        self.viga(q - cruz, q + cruz, .34, 0, .3, 'concreto' if estilo != 'modular' else 'gris')
        else:
            for x in np.arange(.12, .95, .2):
                p = E[0][0] + (E[0][1] - E[0][0]) * x
                self.columna(p, y[0] - baja * x - .3, .4, 'concreto', d[0])

    def torre(self, P, u, afuera):
        """Ascensor: caja de perfiles negros y vidrio opaco, junto a la punta del puente."""
        c, r = P + afuera * 2.6, 1.15
        y = self.suelo.y(c, P[1] - 5.6)
        for a, b in ((u, afuera), (-u, afuera), (afuera, u), (-afuera, u)):
            q = c * [1, 0, 1] + a * r
            self.pinta([q - b * r + UP * (y - .4), q + b * r + UP * (y - .4), q + b * r + UP * (P[1] + 2.9), q - b * r + UP * (P[1] + 2.9)], a, 'oscuro')
            for h in np.arange(y + .1, P[1] + 3, 1.5):
                self.barra(q + a * .04 - b * r + UP * h, q + a * .04 + b * r + UP * h, .09, 'negro')
            for g in (1, -1):
                self.barra(q + a * .02 + b * r * g + UP * (y - .3), q + a * .02 + b * r * g + UP * (P[1] + 3.6), .16, 'negro', 'medio')
        t = c * [1, 0, 1] + UP * (P[1] + 3.6)
        self.viga(t - u * (r + .1), t + u * (r + .1), 2 * r + .2, 0, .75, 'negro')
        self.Z.choques.append([c[0] - u[0] * r, c[2] - u[2] * r, c[0] + u[0] * r, c[2] + u[2] * r, y - .3, P[1], 0, 0])


def puente(T, V, metro, estilo, alto, tablero, *accesos):
    adelante = V.adelante(metro)
    A, B = (V.en(*p) for p in tablero)
    # El alto se mide sobre lo mas alto de la calzada que cruza
    X = A + (B - A) * np.linspace(0, 1, 60)[:, None]
    y, nombre = T.suelo(X)
    via = np.char.startswith(nombre.astype(str), 'asfalto') | np.char.startswith(nombre.astype(str), 'losa')
    A[1] = B[1] = (np.nanmax(y[via]) if via.any() else V.en(metro)[1]) + alto
    t = unit(B - A)
    ancho = 2.4
    T.tramo(A, B, estilo, ancho, True)
    # Columnas: una en cada punta y otras donde hay separador
    hondo = {'concreto': .9, 'viga': 1.03}.get(estilo, .2 if estilo != 'modular' else .65)
    cerca = lambda i: ~via[max(0, i - 2):i + 3].any()
    n = np.cross(t, UP)
    for P, o in ((A, t), (B, -t)):
        T.columna(P + o * .5, P[1] - hondo, .75, 'concreto', n)
        T.viga(P + o * .5 - n * 1.25 - UP * (hondo - .01), P + o * .5 + n * 1.25 - UP * (hondo - .01), .8, 0, .45, 'concreto')
    libres = [i for i in range(9, 51) if cerca(i)]
    if libres and estilo in ('concreto', 'arco'):
        grupos = np.split(np.array(libres), np.flatnonzero(np.diff(libres) > 1) + 1)
        g = max(grupos, key=len)
        P = X[int(g.mean())]
        T.columna(P, A[1] - hondo, .7, 'concreto', n)
    for P, afuera, lista in ((A, -t, accesos[0]), (B, t, accesos[1])):
        recto = any(a[0] == 'escalera' and a[1] == 0 for a in lista)
        abiertos = []
        c = P + afuera * 1.15
        for a in lista:
            if a[0] == 'escalera':
                u = afuera if a[1] == 0 else unit(adelante * a[1])
                if a[1]:   # a escuadra con el puente
                    u = unit(u - t * (u @ t))
                T.escalera(c + u * 1.2 if a[1] else P + afuera * 2.3, u, estilo)
                abiertos.append(u)
            elif a[0] == 'rampa':
                Q = [V.en(*p) for p in a[1]]
                T.rampa(c, t, Q, a[2], estilo)
                abiertos.append(unit(Q[0] - c))
            elif a[0] == 'paso':   # sigue a nivel hasta la ladera
                Q = V.en(*a[1])
                Q[1] = np.clip(T.suelo.y(Q, P[1]) + .05, P[1] - 2.5, P[1] + 2.5)
                T.tramo(P + afuera * 2.3, Q, estilo, 2.2)
                T.columna((P + afuera * 2.3 + Q) / 2, (P[1] + Q[1]) / 2 - .2, .4, 'concreto', n)
                abiertos.append(afuera)
            else:   # 0: en la punta; 1 o -1: a un lado, adelante o atras
                u = unit(adelante * a[1]) if a[1] else afuera
                T.torre(c, unit(np.cross(u, UP)), u)
                abiertos.append(u)
        cierra = [v for v in (afuera, n, -n) if not any(v @ u > .7 for u in abiertos)]
        T.descanso(c, t, 2.3, ancho, estilo, cierra)
    for i in (0, 1):   # aviso
        for a in accesos[i]:
            if a[0] == 'rampa':
                for p in a[1]:
                    k = T.suelo(V.en(*p))[1][0]
                    if str(k).startswith(('asfalto', 'losa')):
                        print('rampa sobre calzada', metro, p, k)


def quita(archivos, zona, ejes, suelo, R, cuenta):
    """Aplasta el puente viejo: piezas de concreto y de color sobre su planta, con sus escaleras."""
    planta = []
    if zona not in VIEJAS:   # aqui nunca hubo otros
        return shapely.Polygon()
    calzada = np.vstack([ejes[v].en(np.mean([s for s, _ in q])) for v, q in VIEJAS[zona]])   # alto de la via en cada puente
    for via, puntos in VIEJAS[zona]:
        V = ejes[via]
        P = np.array([V.en(*p) for p in puntos])
        if puntos[0] == puntos[-1]:
            planta.append(shapely.buffer(shapely.polygons(P[:, [0, 2]]), 1.3))
            continue
        planta.append(shapely.buffer(shapely.linestrings(P[:, [0, 2]]), 2.7))
        for p, (s, q) in zip(P[[0, -1]], (puntos[0], puntos[-1])):
            u = V.adelante(s)
            planta.append(shapely.buffer(shapely.linestrings([(p - u * 10.6)[[0, 2]], (p + u * 10.6)[[0, 2]]]), 1.6, cap_style='flat'))
    planta = shapely.unary_union(planta)
    shapely.prepare(planta)
    caja, hay = planta.bounds, {}
    for n, mallas in archivos.items():
        for m in mallas:
            if m['t'] not in ('medio', 'cerca') or m['k'] not in 'bc' or not len(m['f']):
                continue
            p = m['p'][m['f']]
            capa = np.array(R[m['k']])[m['l'][m['f'][:, 0]]]
            k = np.isin(capa, ['concreto', 'pal_ext', 'paleta', 'reja', 'panete'] if zona == 'avenida' else ['concreto', 'pal_ext'])
            k &= (p[..., 0] > caja[0]).all(1) & (p[..., 0] < caja[2]).all(1) & (p[..., 2] > caja[1]).all(1) & (p[..., 2] < caja[3]).all(1)
            i = np.flatnonzero(k)
            if not len(i):
                continue
            i = i[shapely.contains_xy(planta, p[i][..., 0].ravel(), p[i][..., 2].ravel()).reshape(-1, 3).all(1)]
            if not len(i):
                continue
            piso = suelo(p[i].mean(1))[0]
            c = p[i].mean(1)
            piso = np.maximum(piso, calzada[cKDTree(calzada[:, [0, 2]]).query(c[:, [0, 2]])[1], 1])
            alto = np.ptp(p[i][..., 1], 1)
            i = i[(p[i][..., 1].max(1) > suelo(c)[0] + .3) & (p[i][..., 1].max(1) < piso + (8.6 if zona != 'avenida' else np.where(np.isin(capa[i], ['concreto', 'reja', 'panete']), 13, 7.6))) & (alto < 8.4)]   # los postes de luz son mas altos
            if len(i):
                m['f'] = m['f'].copy()
                m['f'][i] = m['f'][i][:, :1]
                cuenta['quitados'] += len(i)
    return planta


def casas(archivos, zona, ejes, R, cuenta):
    """Aplasta enteras las casas que quedaban donde van las rampas; las fotos no las muestran."""
    franja = []
    for via, puntos in RAMPAS.get(zona, []):
        franja.append(shapely.buffer(shapely.linestrings(np.array([ejes[via].en(*p)[[0, 2]] for p in puntos])), 1.4))
    if not franja:
        return shapely.Polygon()
    franja = shapely.unary_union(franja)
    zona_, T = franja.buffer(40).bounds, []
    for m in (m for M in archivos.values() for m in M):
        if m['t'] != 'medio' or m['k'] not in 'bc' or not len(m['f']):
            continue
        capa = np.array(R[m['k']])[m['l'][m['f'][:, 0]]].astype(str)
        k = np.char.startswith(capa, 'f_') | np.isin(capa, ['teja', 'eternit', 'panete', 'zinc'])
        p = m['p'][m['f'][k]]
        c = p.mean(1)
        T.append(p[(c[:, 0] > zona_[0]) & (c[:, 0] < zona_[2]) & (c[:, 2] > zona_[1]) & (c[:, 2] < zona_[3])][..., [0, 2]])
    T = shapely.buffer(shapely.convex_hull(shapely.multipoints(np.vstack(T))), .35)
    plantas = [g for g in shapely.get_parts(shapely.unary_union(T)) if g.intersects(franja)]
    cuenta['casas quitadas'] = len(plantas)
    planta = shapely.buffer(shapely.unary_union(plantas), .8)
    shapely.prepare(planta)
    for m in (m for M in archivos.values() for m in M):
        if m['t'] not in ('medio', 'cerca') or m['k'] not in 'bc' or not len(m['f']):
            continue
        p = m['p'][m['f']]
        i = np.flatnonzero(shapely.contains_xy(planta, p[..., 0].ravel(), p[..., 2].ravel()).reshape(-1, 3).all(1))
        if len(i):
            m['f'] = m['f'].copy()
            m['f'][i] = m['f'][i][:, :1]
    print('casas', [round(g.area) for g in plantas])
    return planta


def principal(vias, zona):
    avenida = zona == 'avenida'
    J, cuenta = json.load(open(vias)), collections.Counter()
    ejes = {v: Eje(J[v]) for v in {t[0] for t in PUENTES[zona]}}
    carpeta = PISTA if avenida else CERROS.parent / zona
    ronda.CERROS = carpeta
    A, R = type('A', (), {'cerros': not avenida}), hojas(not avenida)
    centros = np.array([ejes[t[0]].en(t[1])[[0, 2]] for t in PUENTES[zona]])
    archivos = {}
    for f in sorted(carpeta.glob('z*.bin') if avenida else carpeta.glob('z-*_*.bin')):
        lo = np.array([int(i) for i in f.stem[2:].split('_')] if not avenida else [-9, int(f.stem[1:])]) * 1024.
        hi = lo + 1024 + (9e4 if avenida else 0)
        if ((centros > lo - 130) & (centros < hi + 130)).all(1).any():
            archivos[f.stem] = lee(f)
    suelo = Suelo(archivos, centros, R)
    planta = quita(archivos, zona, ejes, suelo, R, cuenta)
    casa = casas(archivos, zona, ejes, R, cuenta)
    Z = Piezas(R)
    for via, metro, estilo, alto, tablero, a, b in PUENTES[zona]:
        antes = sum(map(len, Z.caras.values()))
        puente(Taller(Z, suelo, avenida), ejes[via], metro, estilo, alto, tablero, a, b)
        cuenta[f'{via} {metro}'] = sum(map(len, Z.caras.values())) - antes
    nuevas = collections.defaultdict(list)
    for m in [m for L in Z.mallas().values() for m in L]:
        c = (m['p'].min(0) + m['p'].max(0)) / 2
        nuevas['z%d' % np.floor(c[2] / 1024) if avenida else 'z-%d_%d' % (np.floor(c[0] / 1024), np.floor(c[2] / 1024))].append(m)
    for n, mallas in archivos.items():
        guarda(carpeta / (n + '.bin'), une(mallas, nuevas.pop(n, [])))
    if nuevas:
        print('sin archivo', list(nuevas))
    # Choques: los postes del puente viejo quedan en un punto y los nuevos van al final
    C = ronda.lee_tabla(A, 'choques.bin', 8)
    x, z = np.where(C[:, 6] == 3, C[:, 0], (C[:, 0] + C[:, 2]) / 2) / 100, np.where(C[:, 6] == 3, C[:, 1], (C[:, 1] + C[:, 3]) / 2) / 100
    k = shapely.contains_xy(planta, x, z) & ((C[:, 6] == 3) & (C[:, 2] >= 25) | (C[:, 6] == 0)) & (C[:, 5] - C[:, 4] > 300) & (C[:, 5] - C[:, 4] < 700) | shapely.contains_xy(casa, x, z)
    C[k, 2] = np.where(C[k, 6] == 3, 1, C[k, 0])
    C[k, 3] = np.where(C[k, 6] == 3, 0, C[k, 1])
    C[k, 4:6] = 0
    cuenta['choques quitados'] = int(k.sum())
    q = np.array(Z.choques, float).reshape(-1, 8)
    q[:, 4:6] -= 2000
    q[:, :6] = np.round(q[:, :6] * 100)
    C = np.vstack([C, q.astype(int)])
    ronda.deja(A, 'choques.bin', C, np.ones(len(C), bool))
    # Ni arboles atravesados en el puente nuevo: con alto cero el juego no los siembra
    p = np.vstack([q for L in Z.caras.values() for q, *_ in L])
    p = np.unique(np.round(p[:, [0, 2]]), axis=0)
    G = ronda.lee_tabla(A, 'arboles.bin', 6)
    k = (cKDTree(p).query(G[:, :2] / 10)[0] < 1.6) & (G[:, 3] > 0)
    G[k, 3] = 0
    ronda.deja(A, 'arboles.bin', G, np.ones(len(G), bool))
    cuenta['arboles quitados'] = int(k.sum())
    print(dict(cuenta))


if __name__ == '__main__':
    principal(*sys.argv[1:3])
