"""La pintura de la Septima como esta en la calle: carril de buses, paraderos, flechas, velocidades y zonas escolares.

Uso, desde codigo/, una sola vez y despues de equis.py:  python3 tools/circunvalar/norte/septima_pintura.py vias.json
`vias.json` trae los ejes SEN (Calle 92 a La Caro) y SET (al reves): metro, x, y, z, rumbo, media calzada.
Quita las lineas blancas pegadas al anden entre la Calle 92 y la 170, que en la calle no existen, y las rayas que separan el carril de buses donde de
verdad hay linea continua o corta. Lo demas se dibuja al final de la malla 'marca' de su sitio, con trazos, sin imagenes. Los metros se leyeron de la
ortofoto 2025 de IDECA (CC BY 4.0). La foto no va en el juego.
"""
import collections
import json
import pathlib
import sys

import numpy as np
from scipy.ndimage import median_filter

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))
import mundo  # noqa: E402
from bordes import guarda, lee  # noqa: E402

FIN = 10480   # de ahi en adelante es carretera y si tiene linea de borde
BLANCO, ROJO, AMARILLO, NARANJA = 6, 3, 2, 15   # franjas de pal_ext
SEN = dict(
    # metro donde empieza CARRIL; BUS va 4 m mas adelante
    bus=[12, 45, 295, 499, 670, 926, 986, 1505, 1691, 1928, 2020, 2215, 2351, 2685, 2812, 3793, 3966, 4307],
    continua=[(50, 104), (447, 498), (505, 690), (892, 924), (1150, 1240), (1250, 1285), (1516, 1580), (1815, 1850), (2035, 2088), (2182, 2214), (4369, 4419)],
    corta=[(0, 12), (105, 200), (307, 350), (690, 745), (812, 890), (1075, 1150), (1390, 1500), (1590, 1640), (2097, 2126), (2330, 2350), (2358, 2395),
           (2790, 2812), (2820, 2835), (3650, 3740), (3800, 3895), (4544, 4627)],
    naranja=[(20, 44), (52, 200), (325, 350), (420, 498), (505, 669), (677, 760), (905, 925), (935, 985), (1000, 1040), (1071, 1240), (1260, 1300), (1390, 1424),
             (1442, 1457), (1475, 1504), (1514, 1600), (1675, 1690), (1699, 1717), (1735, 1750), (1777, 1780), (1813, 1850), (1915, 1927), (1936, 1950), (2030, 2088),
             (2098, 2126), (2141, 2165), (2183, 2214), (2223, 2250), (2358, 2400), (2440, 2469), (2790, 2811), (3340, 3367), (3465, 3478), (3537, 3600), (3657, 3740),
             (3800, 3850), (4080, 4096), (4112, 4128)],
    zigzag=[(200, 221), (323, 330), (1042, 1070), (1425, 1441), (1458, 1474), (1718, 1734), (1781, 1796), (1797, 1812), (2089, 2097), (2127, 2140), (2166, 2182),
            (2470, 2482), (2595, 2608), (2700, 2712), (2718, 2736), (3314, 3324), (3522, 3536), (3641, 3656), (4097, 4111), (5822, 5837), (6020, 6026), (6051, 6056),
            (6367, 6381), (6597, 6608), (6618, 6632), (7506, 7522), (7536, 7545), (8330, 8346), (8601, 8617), (8646, 8662), (9010, 9026), (9064, 9080),
            (9815, 9831), (9863, 9879), (10049, 10066), (10086, 10101), (10271, 10287), (10322, 10337)],
    flecha=[(252, (-3, 0, 3)), (799, (-3, 0, 3)), (1637, (3,)), (1851, (-2, 1)), (1950, (-2,)), (2402, (-2, 2)), (2632, (-2, 2)), (2847, (-4, 0)), (2913, (-3, 0)),
            (3005, (-3, 3)), (3105, (-3, 0)), (3197, (-3, 0)), (3923, (-3, 0)), (4031, (-3, 0, 3)), (4114, (-3, 0, 3)), (4825, (0,)), (5322, (-3, 0)),
            (6127, (-3, 0, 3)), (6403, (-3, 0, 3)), (6672, (3,)), (7419, (-3, 0)), (8816, (-3, 0, 3)), (10373, (-1, 3))],
    escuela=[(1597, (-2, 2)), (4211, (-1, 3)), (4335, (-3, 0)), (5992, (-3, 0, 3)), (8149, (-3,)), (8562, (0, 3)), (9039, (-3, 0, 3))],
    limite=[(109, '50', (-3, 0, 3)), (8545, '30', (-3, 0, 3)), (8993, '30', (-3, 0, 3))],
    letrero=[(1588, 'DESPACIO'), (1612, 'ESCOLAR'), (2666, 'DESPACIO'), (4226, 'ZONA'), (4231, 'ESCOLAR'), (6001, 'ZONA'), (6006, 'ESCOLAR')],
    orilla=[(5530, 5662), (5935, 5956), (6351, 6478)])   # linea corta contra la calzada lateral
SET = dict(
    bus=[5691, 6128, 6303, 6603, 6752, 6843, 7049, 7504, 7893, 9006, 9640, 9806, 10255, 10450],
    continua=[(6350, 6394), (6571, 6600), (6611, 6652), (7903, 7911), (9760, 9805), (9816, 10045), (10390, 10449)],
    corta=[(5721, 5750), (5760, 5860), (5887, 6000), (6060, 6090), (6138, 6165), (6315, 6349), (6395, 6406), (6868, 6908), (6931, 7000), (7570, 7600), (7618, 7643),
           (7671, 7688), (7706, 7750), (7930, 7937), (7955, 8000), (9215, 9250), (9374, 9400), (9500, 9630), (9665, 9678), (9694, 9707), (10100, 10165), (10265, 10290)],
    naranja=[(5700, 5704), (6311, 6406), (6425, 6480), (6572, 6602), (6612, 6690), (7902, 7911), (7929, 7937), (7955, 8000), (8850, 8861), (8876, 8938), (9020, 9170),
             (9186, 9204), (9212, 9240), (9300, 9335), (9440, 9475), (9650, 9678), (9694, 9707), (9727, 9745), (9760, 9805), (9816, 10048), (10060, 10074), (10312, 10385),
             (10390, 10449), (10458, 10480)],
    zigzag=[(190, 206), (234, 248), (357, 366), (381, 396), (646, 657), (902, 917), (937, 949), (1410, 1424), (1903, 1919), (1941, 1956), (2115, 2121), (2125, 2131),
            (2149, 2159), (2940, 2960), (2975, 2991), (3177, 3192), (3223, 3237), (4059, 4074), (4290, 4304), (4798, 4809), (4869, 4880), (5086, 5098), (5427, 5439),
            (5455, 5466), (5705, 5721), (6407, 6410), (6541, 6549), (6561, 6571), (6853, 6867), (6909, 6930), (7145, 7158), (7394, 7404), (7601, 7617), (7644, 7670),
            (7689, 7705), (7912, 7928), (7938, 7954), (8008, 8023), (8044, 8049), (8862, 8875), (8939, 8955), (9171, 9184), (9205, 9211), (9476, 9482), (9679, 9693),
            (9708, 9726), (10075, 10096), (10296, 10311)],
    flecha=[(1278, (-3, 0, 3)), (1648, (-3,)), (2182, (-3,)), (2579, (-3, 0)), (2668, (3,)), (2927, (-3,)), (3034, (-3, 0, 3)), (3142, (0, 3)), (4633, (-3, 0, 3)),
            (4731, (-3, 0, 3)), (4937, (-3, 0, 3)), (5119, (-3,)), (5251, (-3, 0)), (5477, (-3,)), (5819, (3,)), (6428, (0, 3)), (6655, (3,)), (6762, (-3, 0, 3)),
            (6803, (-3, 0, 3)), (7162, (-3, 3)), (7259, (-3,)), (7409, (-3, 0)), (8053, (0,)), (8144, (0,)), (8400, (-2, 2)), (8579, (-2, 2)), (9037, (-2, 2)),
            (9238, (-2, 2)), (9325, (2,)), (10139, (-2,)), (10168, (-2, 2))],
    escuela=[(715, (-3,)), (2321, (-3, 0, 3))],
    limite=[(9955, '50', (0, 3)), (10246, '50', (0, 3))],
    letrero=[(8721, 'DESPACIO'), (10048, 'DETECCION'), (10053, 'ELECTRONICA')],
    orilla=[(4106, 4230)])

ARCO = [(1, .8), (.8, 1), (.2, 1), (0, .8)]
TRAZOS = {   # en un cuadro de 1 x 1, con la base abajo
    'A': [[(0, 0), (0, .75), (.3, 1), (.7, 1), (1, .75), (1, 0)], [(0, .42), (1, .42)]],
    'B': [[(0, 0), (0, 1), (.75, 1), (.95, .88), (.95, .64), (.75, .53), (0, .53)], [(.75, .53), (1, .4), (1, .13), (.75, 0), (0, 0)]],
    'C': [ARCO + [(0, .2), (.2, 0), (.8, 0), (1, .2)]], 'D': [[(0, 0), (0, 1), (.7, 1), (1, .8), (1, .2), (.7, 0), (0, 0)]],
    'E': [[(1, 1), (0, 1), (0, 0), (1, 0)], [(0, .52), (.8, .52)]], 'I': [[(.5, 0), (.5, 1)]], 'L': [[(0, 1), (0, 0), (1, 0)]],
    'N': [[(0, 0), (0, 1), (1, 0), (1, 1)]], 'O': [ARCO + [(0, .2), (.2, 0), (.8, 0), (1, .2), (1, .8)]], 'P': [[(0, 0), (0, 1), (.8, 1), (1, .87), (1, .6), (.8, .47), (0, .47)]],
    'R': [[(0, 0), (0, 1), (.8, 1), (1, .87), (1, .62), (.8, .5), (0, .5)], [(.5, .5), (1, 0)]],
    'S': [ARCO + [(0, .65), (.2, .53), (.8, .47), (1, .33), (1, .2), (.8, 0), (.2, 0), (0, .2)]], 'T': [[(0, 1), (1, 1)], [(.5, 1), (.5, 0)]],
    'U': [[(0, 1), (0, .2), (.2, 0), (.8, 0), (1, .2), (1, 1)]], 'Z': [[(0, 1), (1, 1), (0, 0), (1, 0)]],
    '0': [ARCO + [(0, .2), (.2, 0), (.8, 0), (1, .2), (1, .8)]], '3': [[(0, .9), (.2, 1), (.8, 1), (1, .85), (1, .62), (.75, .52), (1, .4), (1, .15), (.8, 0), (.2, 0), (0, .1)]],
    '5': [[(1, 1), (0, 1), (0, .58), (.75, .58), (1, .45), (1, .15), (.8, 0), (.2, 0), (0, .1)]]}


class Calle:
    def __init__(self, filas):
        v = np.array(filas)
        self.v, self.m = v, v[:, 0]
        self.media = v[:, 5]
        self.carriles = np.clip(np.round(median_filter(self.media, 101) * 2 / 3.35), 2, 4)
        t = np.gradient(v[:, [1, 3]], axis=0)
        self.t = t / np.linalg.norm(t, axis=1)[:, None]
        self.cuadros = []   # (esquinas en metro y distancia al eje, franja)

    def en(self, s, c):
        return np.interp(s, self.m, c)

    def donde(self, sd):
        """De metro y distancia al eje (derecha positiva) a x, z."""
        s, d = np.asarray(sd, float).T
        tx, tz = self.en(s, self.t[:, 0]), self.en(s, self.t[:, 1])
        return np.c_[self.en(s, self.v[:, 1]) - tz * d, self.en(s, self.v[:, 3]) + tx * d]

    def ancho(self, s):
        return float(self.en(s, self.media)), int(self.carriles[np.abs(self.m - s).argmin()])

    def bus(self, s):
        """Los dos lados del carril de la derecha."""
        h, n = self.ancho(s)
        return -h + 2 * h * (n - 1) / n, h - .35

    def centro(self, s, d):
        """El centro del carril mas cercano."""
        h, n = self.ancho(s)
        c = -h + 2 * h * (np.arange(n) + .5) / n
        return c[np.abs(c - d * h / 5).argmin()]

    def trazo(self, puntos, grueso, color, cierra=False):
        """Linea quebrada de puntos (metro, distancia), cortada cada 2 m para que siga el piso."""
        p = np.array(puntos, float)
        for a, b in zip(p[:-1], p[1:]):
            l = np.linalg.norm(b - a)
            if l < .01:
                continue
            u = (b - a) / l
            n, e = np.array([-u[1], u[0]]) * grueso / 2, u * grueso * .35
            k = max(1, int(np.ceil(l / 2)))
            q = np.linspace(a - e, b + e, k + 1)
            for i in range(k):
                self.cuadros.append(([q[i] - n, q[i + 1] - n, q[i + 1] + n, q[i] + n], color))

    def raya(self, a, b, lado, grueso, color, corta=False):
        for s in np.arange(a, b - .5, 3. if corta else 2.):
            e = min(b, s + (1.5 if corta else 2.))
            self.cuadros.append(([(s, lado(s) - grueso / 2), (e, lado(e) - grueso / 2), (e, lado(e) + grueso / 2), (s, lado(s) + grueso / 2)], color))

    def texto(self, s, d, letras, ancho, alto, color=BLANCO, grueso=.17):
        paso = ancho / len(letras)
        for i, c in enumerate(letras):
            x0, w = d - ancho / 2 + paso * (i + .14), paso * .72
            for t in TRAZOS[c]:
                self.trazo([(s + y * alto, x0 + x * w) for x, y in t], min(grueso, paso * .26), color)

    def flecha(self, s, d):
        self.cuadros.append(([(s, d - .08), (s, d + .08), (s + 2.9, d + .08), (s + 2.9, d - .08)], BLANCO))
        self.cuadros.append(([(s + 2.9, d - .4), (s + 2.9, d), (s + 5, d), (s + 5, d)], BLANCO))
        self.cuadros.append(([(s + 2.9, d), (s + 2.9, d + .4), (s + 5, d), (s + 5, d)], BLANCO))

    def escuela(self, s, d):
        """La casita amarilla con el nino."""
        self.trazo([(s, d - .8), (s + 2.6, d - .8), (s + 4.4, d), (s + 2.6, d + .8), (s, d + .8), (s, d - .8)], .16, AMARILLO)
        for t in ([(.5, -.3), (1.5, 0), (.5, .3)], [(1.4, 0), (2.5, 0)], [(1.6, -.4), (2.3, 0), (1.6, .4)], [(2.75, 0), (3.2, 0)]):
            self.trazo([(s + y, d + x) for y, x in t], .24, AMARILLO)

    def limite(self, s, d, n):
        a = np.linspace(0, 2 * np.pi, 17)
        self.trazo(np.c_[s + 2.2 + 2.2 * np.cos(a), d + 1.05 * np.sin(a)], .16, ROJO if n == '50' else BLANCO)
        self.texto(s + 1, d, n, 1.25, 2.4, grueso=.18)

    def dibuja(self, T):
        for s in T['bus']:
            a, b = self.bus(s + 3)
            w = min(2.5, (b - a) * .86)
            self.texto(s, (a + b) / 2, 'CARRIL', w, 3.1)
            self.texto(s + 4.4, (a + b) / 2, 'BUS', w * .78, 3.1)
        for a, b in T['continua']:
            self.raya(a, b, lambda s: self.bus(s)[0], .16, BLANCO)
        for a, b in T['corta']:
            self.raya(a, b, lambda s: self.bus(s)[0], .16, BLANCO, True)
        for a, b in T['naranja']:
            self.raya(a, b, lambda s: sum(self.bus(s)) / 2, .24, NARANJA)
        for a, b in T['orilla']:
            self.raya(a, b, lambda s: self.ancho(s)[0] - .3, .15, BLANCO, True)
        for a, b in T['zigzag']:
            k = max(1, round((b - a) / 2.65))
            p = []
            for i, s in enumerate(np.linspace(a, b, k + 1)):
                l, r = self.bus(s)
                p.append((s, l + .35 if i % 2 == 0 else r - .05))
            self.trazo(p, .2, BLANCO)
            if any(x < b + 20 and y > a - 20 for x, y in T['naranja']):   # en el carril de buses va dentro de un marco naranja
                for lado in (0, 1):
                    self.raya(a - .5, b + .5, lambda s: self.bus(s)[lado] + (.05 if lado == 0 else .18), .22, NARANJA)
                for s in (a - .5, b + .5):
                    l, r = self.bus(s)
                    self.trazo([(s, l), (s, r + .2)], .22, NARANJA)
        for s, D in T['flecha']:
            for d in D:
                self.flecha(s, self.centro(s, d))
        for s, D in T['escuela']:
            for d in D:
                self.escuela(s, self.centro(s, d))
        for s, n, D in T['limite']:
            for d in D:
                self.limite(s, self.centro(s, d), n)
        for s, t in T['letrero']:
            h, n = self.ancho(s)
            self.texto(s, 0, t, min(2 * h * .8, len(t) * .72), 2.6)


def archivo(c):
    return 'z-%d_%d.bin' % (np.floor(c[0] / 1024), np.floor(c[1] / 1024))


def principal(ejes):
    ejes = json.loads(pathlib.Path(ejes).read_text())
    R, cuenta = mundo.hojas(True), collections.Counter()
    capa = R['b'].index('pal_ext')
    P, F, _, I, nombres = mundo.carga('septima', ('suelo',))
    piel = np.array([str(R[nombres[a][3]][k]) if nombres[a][3] in R else 'foto' for a, _, k in I])
    piso, calzada = mundo.Escena(P, F), np.char.startswith(piel, 'asfalto') | np.char.startswith(piel, 'losa')
    nuevas, calles = collections.defaultdict(list), []
    for nombre, T in (('SEN', SEN), ('SET', SET)):
        C = Calle(ejes[nombre])
        C.dibuja(T)
        calles.append((C, T))
        q = np.array([c[0] for c in C.cuadros])
        color = np.array([c[1] for c in C.cuadros])
        x = C.donde(q.reshape(-1, 2))
        y0 = C.en(q.reshape(-1, 2)[:, 0], C.v[:, 2]) + 3
        f, t = piso.rayo(np.c_[x[:, 0] + .002, y0, x[:, 1] + .003], np.tile([0, -1., 0], (len(x), 1)))
        bien = ((f >= 0) & calzada[np.maximum(f, 0)] & (np.abs(t - 3) < 1.5)).reshape(-1, 4).all(1)
        cuenta[nombre + ' cuadros'], cuenta[nombre + ' fuera'] = int(bien.sum()), int((~bien).sum())
        V = np.c_[x[:, 0], y0 - t + .014, x[:, 1]].reshape(-1, 4, 3)[bien]
        for v, c in zip(V, color[bien]):
            nuevas[archivo(v.mean(0)[[0, 2]])].append((v, c))
    for ruta in mundo.archivos('septima'):
        mallas, toca = lee(ruta), False
        for m in mallas:
            if m['t'] != 'marca' or m['k'] != 'b':
                continue
            t = m['p'][m['f']]
            vale = (m['l'][m['f'][:, 0]] == capa) & (m['f'][:, 0] != m['f'][:, 1]) & (np.abs(m['uv'][m['f'][:, 0], 0] * 16 - BLANCO - .5) < .3)
            sobra = np.zeros(len(t), bool)
            for C, T in calles:
                c = t.mean(1)[:, [0, 2]]
                i = np.linalg.norm(C.v[None, :, [1, 3]] - c[:, None], axis=2)
                j, d = i.argmin(1), i.min(1)
                r = t[..., [0, 2]] - C.v[j][:, None, [1, 3]]
                a, l = np.einsum('ijk,ik->ij', r, C.t[j]), np.einsum('ijk,ik->ij', r, np.c_[-C.t[j][:, 1], C.t[j][:, 0]])
                s, largo, ancho = C.m[j] + a.mean(1), np.ptp(a, axis=1), np.ptp(l, axis=1)
                fina = vale & (d < 11) & (s < FIN) & (ancho < .45)
                orilla = fina & (largo > 3.4) & (np.abs(np.abs(l.mean(1)) - C.media[j] + .28) < .3)
                raya = np.zeros(len(t), bool)
                for x, y in T['continua'] + T['corta'] + T['zigzag'] + [(k, k + 8) for k in T['bus']]:
                    raya |= (s > x - 1.5) & (s < y + 1.5)
                raya &= fina & (largo > 1.5) & (largo < 3.4) & (np.abs(l.mean(1) - np.array([C.bus(q)[0] for q in s])) < .4)
                cuenta['orillas'] += int(orilla.sum())
                cuenta['rayas'] += int(raya.sum())
                sobra |= orilla | raya
            if sobra.any():
                m['f'][sobra] = m['f'][sobra][:, :1]
                toca = True
        L = [m for m in mallas if m['t'] == 'marca' and m['k'] == 'b']
        grupos = collections.defaultdict(list)
        for v, c in nuevas.pop(ruta.name, []):
            grupos[tuple(np.floor(v.mean(0)[[0, 2]] / 256).astype(int))].append((v, c))
        for g, Q in grupos.items():
            V = np.array([v for v, _ in Q])
            T_ = np.arange(0, 4 * len(V), 4)[:, None, None] + np.array([[0, 1, 2], [0, 2, 3]])
            p, T_ = V.reshape(-1, 3), T_.reshape(-1, 3)
            e = np.cross(p[T_[:, 1]] - p[T_[:, 0]], p[T_[:, 2]] - p[T_[:, 0]])
            T_ = T_[np.abs(e[:, 1]) > 1e-4]
            atras = e[np.abs(e[:, 1]) > 1e-4][:, 1] < 0
            T_[atras] = T_[atras][:, ::-1]
            uv = np.tile([0, .5], (len(p), 1))
            uv[:, 0] = np.repeat([(c + .5) / 16 for _, c in Q], 4)
            n = np.tile([0, 127, 0], (len(p), 1))
            m = min(L, key=lambda m: np.abs((m['p'].min(0) + m['p'].max(0)) / 2 - p.mean(0))[[0, 2]].max(), default=None)
            if m is not None and np.abs((m['p'].min(0) + m['p'].max(0)) / 2 - p.mean(0))[[0, 2]].max() < 200:
                m['f'] = np.vstack([m['f'], T_ + len(m['p'])])
                m['p'], m['uv'], m['n'], m['l'] = np.vstack([m['p'], p]), np.vstack([m['uv'], uv]), np.vstack([m['n'], n]), np.r_[m['l'], np.full(len(p), capa, m['l'].dtype)]
            else:
                mallas.append(dict(t='marca', k='b', r=None, p=p, n=n, uv=uv, l=np.full(len(p), capa), f=T_))
            cuenta['triangulos'] += len(T_)
            toca = True
        if toca:
            guarda(ruta, mallas)
    print(dict(cuenta), 'sin archivo', {k: len(v) for k, v in nuevas.items()})


if __name__ == '__main__':
    principal(sys.argv[1])
