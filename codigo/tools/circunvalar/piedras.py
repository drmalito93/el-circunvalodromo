"""Las ventas de piedra de la via a Patios: bloques de arenisca, arrumes de laja, fuentes, estatuas, casetas y telas negras.

Uso, desde codigo/: python3 tools/circunvalar/piedras.py vias.json     (una sola vez, despues de patios.py y pasarelas.py cerros, y antes de dorso.py)
                    python3 tools/circunvalar/piedras.py texturas      (dibuja las cuatro piedras en cerros/b2.webp; se puede repetir)
Los puestos salen de fotos cada 14 m entre los metros 2590 y 2815, al lado derecho de quien baja. Las tablas van en metros de la via
y metros desde el sardinel. Las esculturas son formas propias y sencillas, no copias.
"""
import collections
import json
import re
import sys

import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter

import patios
import ronda
from bordes import JS, Piezas, guarda, lee
from mundo import CERROS, hojas, une

UP, L = np.array([0, 1., 0]), 512
PIEDRAS = {'arenisca': (200, 166, 122), 'laja_gris': (104, 107, 112), 'laja_verde': (146, 153, 140), 'laja_morada': (98, 80, 84)}
# metro, distancia, medio largo, medio fondo, alto, piedra, lado del bloque
BLOQUES = [(2690.5, 4.2, 3.2, 2.2, 1.9, 'arenisca', .75), (2732.5, 4.6, 3.4, 2.3, 2.1, 'arenisca', 1.0), (2740, 3.6, 1.6, 1.2, .9, 'arenisca', .5), (2763.5, 4.4, 3.9, 2.4, 2.0, 'arenisca', .52),
           (2648, 4.6, 2.1, 1.5, 1.4, 'arenisca', .34), (2657.5, 4.6, 1.8, 1.4, 1.4, 'arenisca', .34), (2643, 4.4, 2, 1.4, .8, 'arenisca', .5), (2630, 5.2, 2.6, 1.8, 1.2, 'arenisca', 1.1),
           (2676.5, 4, 1.8, 1.2, .7, 'arenisca', .45), (2801, 4.6, 1.6, 1.2, .9, 'arenisca', .45)]
# metro, distancia, radio, alto, piedra
LAJAS = [(2600.5, 4.6, 2.1, 1.9, 'laja_gris'), (2604.4, 4.6, 1.9, 1.7, 'laja_gris'), (2607.6, 4.8, 1.5, 1.4, 'arenisca'), (2611, 4.4, 1.7, 1.9, 'laja_verde'), (2614.4, 4.6, 1.6, 1.6, 'laja_morada'),
         (2662.2, 4.4, 1.7, 1.2, 'laja_gris'), (2665.4, 4.6, 1.5, 1.4, 'laja_morada'), (2669, 4.2, 2.0, 2.0, 'arenisca'), (2680, 4, 1.5, 1.5, 'laja_gris'), (2683.4, 4.4, 1.7, 1.6, 'laja_gris'),
         (2769.4, 4.4, 2.0, 1.6, 'arenisca'), (2803.4, 4.8, 1.7, 1.7, 'laja_morada'), (2807.2, 4.6, 2.4, 2.4, 'laja_verde'), (2811, 4.6, 1.6, 1.5, 'laja_gris'), (2814, 4.8, 1.7, 1.7, 'arenisca')]
# metro, distancia, alto y cuantos platos
FUENTES = [(2593.4, 4.4, 1.5, 2), (2591, 4.6, 1.4, 2), (2621, 5, 1.6, 2), (2625, 5, 1.5, 2), (2673, 4.2, 1.5, 1), (2774.4, 4.2, 2.5, 3), (2777.4, 4, 1.2, 1), (2780, 4.2, 1.5, 1),
           (2791, 4.4, 2.2, 3), (2793.6, 4.2, 1.9, 2), (2796.4, 4.2, 1.4, 1), (2798.4, 4.6, 1.6, 2)]
ESTATUAS = [(2589, 2595, 3.2, 4, 1), (2617, 2627, 4, 5.5, 2), (2745, 2756, 3.2, 6.8, 4), (2773, 2782, 3, 3.4, 1), (2789, 2799, 3, 3.4, 1)]   # de, a, primera y ultima fila, filas
TABLAS = [(2654.6, 2650.4, 6.2, 1.5), (2776, 2782.5, 5.8, 1.7), (2789, 2799, 5.8, 1.9), (2617, 2622, 6.4, 1.7)]   # losas paradas: de, a, distancia, alto
TELAS = [(2716, 2730, 3.4, 1.9), (2685.5, 2688, 3.6, 1.9), (2756.4, 2756.9, 3, 2.2)]   # de, a, distancia, alto
CASETAS = [(2757, 2760, 3.4, 2.8, 2.5, 'tabla_roja'), (2742, 2744.8, 4.2, 2.6, 2.3, 'oscuro'), (2783.8, 2788, 3.6, 3.2, 2.5, 'oscuro')]   # de, a, distancia, fondo, alto, color
SACOS = [(2597, 3.8, 1.2, .9, 1.1), (2786, 4.4, 1.2, .8, .8)]
PATIO = [(2588, 2698, 7.5), (2731, 2818, 7.5)]   # la franja de tierra de los puestos: primero se empareja a la altura del sardinel
COLOR = dict(rojo=3, oscuro=4, negro=14, blanco=0, madera=13, cemento=12)


def dibuja(tono, semilla):
    """Piedra partida: vetas, caras con distinta luz y grano. 4 x 4 veces por hoja, sin costura."""
    g = np.random.default_rng(semilla)

    def r(sy, sx):
        a = gaussian_filter(g.standard_normal((L, L)), (sy, sx), mode='wrap')
        return a / a.std()
    x, y = np.gradient(r(30, 30) + .35 * r(9, 9))
    cara = (x * .8 + y * .6) * 26   # facetas del golpe, sin una direccion que parezca veta de madera
    c = np.array(tono) * (1 + .13 * r(64, 64) + .06 * np.clip(cara, -2.2, 2.2) + .04 * r(3, 3) + .05 * r(1.1, 1.1))[..., None]
    oxido = np.clip(r(34, 30) - .7, 0, 1)[..., None] * .32
    c = c * (1 - oxido) + np.array(tono) * np.array([.96, .78, .56]) * oxido
    c *= (1 - .28 * np.clip(r(5, 5) - 1.7, 0, 1))[..., None]
    return np.clip(c, 0, 255).astype('u1')


def tablas(tono, semilla):
    """Tablas paradas de 20 cm, con la pintura gastada."""
    g = np.random.default_rng(semilla)

    def r(sy, sx):
        a = gaussian_filter(g.standard_normal((L, L)), (sy, sx), mode='wrap')
        return a / a.std()
    n = 8
    x = np.arange(L)[None].repeat(L, 0)
    c = np.array(tono) * (1 + .16 * g.uniform(-1, 1, n)[x * n // L] + .10 * r(60, 2) + .06 * r(30, 30))[..., None]
    gasto = np.clip(r(30, 3) + .5 * r(12, 12) - 1.1, 0, 1)[..., None] * .6
    c = c * (1 - gasto) + np.array([116, 96, 82]) * gasto
    c[(x * n % L) < 3 * n] *= .35
    return np.clip(c, 0, 255).astype('u1')


def texturas():
    ruta = JS.with_name('cerros.js')
    texto = ruta.read_text('utf8')
    capas = json.loads(re.search(r'export const layers=(\{.*\})\n', texto)[1])
    vieja = Image.open(CERROS / 'b2.webp').convert('RGB')
    hoja = Image.new('RGB', (8 * L, 2 * L), (128, 124, 116))
    hoja.paste(vieja, (0, 0))
    for i, (n, tono) in enumerate({**PIEDRAS, 'tabla_roja': (134, 48, 40)}.items()):
        if n not in capas['b']['names']:
            capas['b']['names'].append(n)
        k = capas['b']['names'].index(n)
        assert k < 16
        hoja.paste(Image.fromarray((tablas if n == 'tabla_roja' else dibuja)(tono, 61 + i)), (k % 8 * L, k // 8 * L))
    hoja.save(CERROS / 'b2.webp', quality=90, method=6)
    ruta.write_text(re.sub(r'(export const layers=)\{.*\}\n', lambda m: m[1] + json.dumps(capas, separators=(',', ':')) + '\n', texto), 'utf8')


class Puesto:
    """Coloca piezas segun el metro de la via y la distancia al sardinel derecho."""

    def __init__(self, V, Z, azar):
        self.V, self.Z, self.g = V, Z, azar

    def en(self, s, d):
        P = self.V.encima(np.array([float(s)]), self.V.b(np.array([float(s)]), -1), np.array([float(d)]), -1, .3)[0]
        return P

    def ejes(self, s):
        """A lo largo de la via y hacia afuera."""
        h = np.interp(s, self.V.s, self.V.h)
        u = np.subtract(self.V.en(s + 1, 0), self.V.en(s, 0)) * [1, 0, 1]
        return u / np.linalg.norm(u), -np.array([np.cos(h), 0, np.sin(h)])

    def cara(self, q, n, piel, tipo='cerca'):
        if piel == 'tabla_roja':
            q = np.array(q)
            a, b = np.linalg.norm(q[1] - q[0]) / 1.6, np.linalg.norm(q[2] - q[1]) / 1.6
            return self.Z.cara(q, [[0, b], [a, b], [a, 0], [0, 0]], n, piel, tipo)
        if piel in COLOR:
            u = (COLOR[piel] + .5) / 16
            return self.Z.cara(q, [[u, .2], [u, .8], [u, .8], [u, .2]], n, 'pal_ext', tipo)
        q = np.array(q)
        a, b = np.linalg.norm(q[1] - q[0]) / 1.6, np.linalg.norm(q[2] - q[1]) / 1.6
        o = self.g.uniform(0, 1, 2)
        self.Z.cara(q, o + np.array([[0, b], [a, b], [a, 0], [0, 0]]), n, piel, tipo)

    def bloque(self, c, lados, giro, vuelco, piel, desorden=.17, tipo='cerca'):
        """Bloque partido a golpes: una caja con las esquinas corridas."""
        a, b = np.cos(giro), np.sin(giro)
        X, Y = np.array([a, 0, b]), UP.copy()
        W = np.cross(X, Y)
        ca, sa = np.cos(vuelco), np.sin(vuelco)
        X, Y = X * ca + Y * sa, Y * ca - X * sa
        E = np.array([[i, j, k] for i in (-1, 1) for j in (-1, 1) for k in (-1, 1)]) * (.5 + self.g.uniform(-desorden, 0, (8, 3)))
        P = c + (E * lados) @ np.array([X, Y, W])
        for f in ((4, 5, 7, 6), (0, 1, 3, 2), (2, 3, 7, 6), (1, 5, 7, 3), (0, 4, 6, 2)):
            q = P[list(f)]
            self.cara(q, q.mean(0) - P.mean(0), piel, tipo)

    def domo(self, c, u, w, rs, rd, alto, piel):
        """Relleno del arrume, para que no se vea por entre las piedras."""
        t = np.linspace(0, 2 * np.pi, 9)
        aro = lambda k, h: c + u * (rs * k * np.cos(t))[:, None] + w * (rd * k * np.sin(t))[:, None] + UP * h
        A, B, C = aro(1, -.3), aro(.86, alto * .5), aro(.45, alto * .86)
        for a, b in ((A, B), (B, C)):
            for i in range(8):
                q = [a[i], a[i + 1], b[i + 1], b[i]]
                self.cara(q, np.mean(q, 0) - c + UP * .2, piel, 'medio')
        self.cara([C[0], C[2], C[4], C[6]], UP, piel, 'medio')

    def choca(self, s, d, rs, rd, alto):
        c, (u, w) = self.en(s, d), self.ejes(s)
        q = [c - u * rs + w * rd, c - u * rs * .8 - w * rd * .8, c + u * rs * .8 - w * rd * .8, c + u * rs + w * rd]
        self.Z.choque(np.array(q), alto, 2)

    def arrume(self, s, d, rs, rd, alto, piel, lado):
        c, (u, w), g = self.en(s, d), self.ejes(s), self.g
        self.domo(c, u, w, rs * .86, rd * .86, alto * .82, piel)
        n = int(np.clip(5.2 * rs * rd / lado ** 1.7, 14, 90))
        for i in range(n):
            r, t = np.sqrt((i + .5) / n) * 1.06, i * 2.39996 + g.uniform(-.3, .3)
            p = c + u * rs * r * np.cos(t) + w * rd * r * np.sin(t)
            piso = self.en(s + rs * r * np.cos(t), max(.5, d + rd * r * np.sin(t)))[1]
            m = lado * g.uniform(.65, 1.3)
            p[1] = max(piso, c[1] + alto * .82 * max(0, 1 - r ** 1.6)) + m * .3
            self.bloque(p, np.array([m * g.uniform(1, 1.6), m * g.uniform(.7, 1), m * g.uniform(.8, 1.2)]), g.uniform(0, 7), g.uniform(-.55, .55), piel)
        self.choca(s, d, rs, rd, alto)

    def lajas(self, s, d, r, alto, piel):
        """Lajas recostadas en hileras, como escamas."""
        c, (u, w), g = self.en(s, d), self.ejes(s), self.g
        self.domo(c, u, w, r * .84, r * .74, alto * .84, piel)
        o = g.uniform(0, 7, 2)
        giba = lambda t: 1 + .13 * np.sin(2 * t + o[0]) + .09 * np.sin(3 * t + o[1])   # ningun arrume es redondo
        filas = max(4, int(round(alto / .3)))
        for k in range(filas):
            sube0 = k / filas
            m = max(5, int(r * (11 - 6.5 * sube0)))
            for i in range(m):
                f = min(.97, max(0, sube0 + g.uniform(-.06, .06))) * np.pi / 2   # perfil de cupula
                t = 2 * np.pi * (i + g.uniform(-.35, .35) + .5 * (k % 2)) / m
                fuera = u * np.cos(t) + w * np.sin(t) * .9
                x = np.cross(UP, fuera)
                sube = UP * alto * max(.12, np.cos(f)) - fuera * r * np.sin(f)
                sube /= np.linalg.norm(sube)
                a = g.uniform(-.6, .6)
                x, sube = x * np.cos(a) + sube * np.sin(a), sube * np.cos(a) - x * np.sin(a)
                p = c + fuera * r * giba(t) * np.cos(f) ** 1.25 + UP * alto * np.sin(f) * giba(t + 2) + fuera * g.uniform(.04, .16)
                aa, bb = g.uniform(.17, .34), g.uniform(.2, .38)
                e = g.uniform(.75, 1.1, 4)
                cara = np.cross(x, sube)
                cara *= np.sign(cara @ fuera)
                P = np.array([p - x * aa * e[0], p + x * aa * e[1], p + x * aa * e[2] * .8 + sube * 2 * bb, p - x * aa * e[3] * .7 + sube * 1.8 * bb])
                self.cara(P, cara, piel)
                Q = P - cara * .06
                for i0, i1 in ((3, 2), (2, 1), (0, 3)):
                    v = [P[i0], P[i1], Q[i1], Q[i0]]
                    self.cara(v, np.mean(v, 0) - P.mean(0), piel)
        self.choca(s, d, r, r * .8, alto)

    def torno(self, c, perfil, piel, n=8):
        t = np.linspace(0, 2 * np.pi, n + 1)
        aro = [c + np.c_[np.cos(t) * r, np.full(n + 1, y), np.sin(t) * r] for r, y in perfil]
        for (r0, y0), (r1, y1), A, B in zip(perfil, perfil[1:], aro, aro[1:]):
            for i in range(n):
                f = np.array([np.cos((t[i] + t[i + 1]) / 2), 0, np.sin((t[i] + t[i + 1]) / 2)])
                nn = f * (y1 - y0) + UP * (r0 - r1)
                self.cara([A[i], A[i + 1], B[i + 1], B[i]], nn, piel)

    def fuente(self, s, d, alto, platos):
        c = self.en(s, d) - UP * .05
        r, y, P = .30 + .14 * platos, 0., [(.3 + .12 * platos, 0), (.26 + .1 * platos, .14)]
        paso = (alto - .3) / platos
        for i in range(platos):
            k = r * (1 - .27 * i)
            P += [(.13, y + .2), (.12, y + paso * .62), (k, y + paso * .84), (k + .03, y + paso), (k - .06, y + paso), (.1, y + paso * .88)]
            y += paso
        P += [(.09, y + .1), (.14, y + .2), (.02, y + .32)]
        self.torno(c, P, 'arenisca')

    def estatua(self, s, d):
        g, c = self.g, self.en(s, d)
        tipo, h, giro = g.integers(0, 6), g.uniform(.7, 1.35), np.arctan2(self.ejes(s)[0][2], self.ejes(s)[0][0]) + g.uniform(-.3, .3)
        if tipo == 0:   # matera
            self.torno(c, [(.16, 0), (.12, .12), (.3, .42), (.33, .5), (.26, .5), (.2, .4), (.02, .38)], 'arenisca')
        elif tipo == 1:   # columna con esfera
            self.torno(c, [(.2, 0), (.18, .1), (.1, .16), (.09, h * .7), (.17, h * .78), (.17, h * .84), (.06, h * .85), (.15, h * .95), (.16, h * 1.03), (.1, h * 1.12), (.01, h * 1.15)], 'arenisca')
        elif tipo == 2:   # obelisco
            self.torno(c, [(.24, 0), (.24, .2), (.16, .22), (.1, h), (.01, h + .12)], 'arenisca', 4)
        elif tipo == 3:   # figura de pie sobre su base
            self.torno(c, [(.24, 0), (.22, .22), (.15, .24), (.2, .3 + h * .15), (.12, h * .62), (.18, h * .74), (.06, h * .86), (.1, h * .95), (.09, h * 1.04), (.01, h * 1.1)], 'arenisca', 7)
        elif tipo == 4:   # nicho o lapida
            self.bloque(c + UP * h * .35, np.array([.55, h * .7, .16]), giro, 0, 'arenisca', .02)
        else:   # banca
            self.bloque(c + UP * .42, np.array([1.0, .12, .38]), giro, 0, 'arenisca', .02)
            for k in (-.33, .33):
                self.bloque(c + UP * .18 + np.array([np.cos(giro), 0, np.sin(giro)]) * k, np.array([.14, .38, .32]), giro, 0, 'arenisca', .02)

    def tabla(self, s, d, alto):
        g, (u, _) = self.g, self.ejes(s)
        h = alto * g.uniform(.75, 1.08)
        self.bloque(self.en(s, d) + UP * h * .47, np.array([g.uniform(.34, .5), h, .08]), np.arctan2(u[2], u[0]), g.uniform(-.05, .05), 'arenisca', .03)

    def tela(self, de, a, d, alto):
        """Cerca de tela negra colgada de palos, con pliegues; se ve por los dos lados."""
        S = np.arange(de, a + .01, max(.5, (a - de) / max(1, round((a - de) / .9))))
        P = np.array([self.en(s, d) for s in S])
        w = self.ejes((de + a) / 2)[1]
        O = P + w * self.g.uniform(-.09, .09, (len(S), 1))
        h = alto + self.g.uniform(-.16, .06, len(S))
        for i in range(len(S) - 1):
            q = [O[i] + UP * .05, O[i + 1] + UP * .05, P[i + 1] + UP * h[i + 1], P[i] + UP * h[i]]
            self.cara(q, -w, 'negro', 'medio')
            self.cara(q, w, 'negro', 'medio')
        for p in P[::3]:
            self.torno(p, [(.05, -.2), (.045, alto + .35)], 'madera', 4)
        self.Z.choque(P[[0, -1]], alto, 1)

    def caseta(self, de, a, d, fondo, alto, color):
        """Puesto de tablas con techo de una agua y el frente abierto a media altura."""
        m, (u, w) = (de + a) / 2, self.ejes((de + a) / 2)
        c, l, f = self.en(m, d + fondo / 2), (a - de) / 2, fondo / 2
        c[1] = min(self.en(s, q)[1] for s in (de, a) for q in (d, d + fondo)) + .03
        e = lambda x, y, z: c + u * x * l + w * z * f + UP * y
        for x in (-1, 1):   # costados y espalda, por los dos lados
            q = [e(x, -.2, -1), e(x, -.2, 1), e(x, alto - .35, 1), e(x, alto, -1)]
            self.cara(q, u * x, color, 'medio')
            self.cara(q, -u * x, color, 'medio')
        for q, n in (([e(-1, -.2, 1), e(1, -.2, 1), e(1, alto - .35, 1), e(-1, alto - .35, 1)], w), ([e(-1, -.2, -1), e(1, -.2, -1), e(1, 1.0, -1), e(-1, 1.0, -1)], w)):
            if color == 'oscuro' and q[2][1] < c[1] + 1.2:
                continue   # el de tela va abierto
            self.cara(q, n, color, 'medio')
            self.cara(q, -n, color, 'medio')
        t = [c + u * x * (l + .3) + w * z + UP * y for x, z, y in ((-1, -f - .5, alto + .08), (1, -f - .5, alto + .08), (1, f + .2, alto - .32), (-1, f + .2, alto - .32))]
        self.cara(t, UP, 'tabla_roja' if color == 'tabla_roja' else 'cemento', 'medio')
        self.cara([p - UP * .06 for p in t], -UP, 'madera', 'medio')
        for x in (-1, 0, 1):   # listones que separan las tablas
            self.torno(e(x, 0, -1.01), [(.05, -.2), (.05, alto)], 'madera' if color != 'tabla_roja' else 'oscuro', 4)
        if color == 'tabla_roja':
            self.cara([e(-.55, 1.5, -1.03), e(.75, 1.5, -1.03), e(.75, 2.2, -1.03), e(-.55, 2.2, -1.03)], -w, 'blanco')   # tablero sin letras
        self.Z.choque(np.array([e(-1, 0, 1), e(-1, 0, -1), e(1, 0, -1), e(1, 0, 1)]), alto, 0)


def principal(vias):
    azar, R = np.random.default_rng(23), hojas(True)
    V = patios.Via(vias, hasta=3000)
    for de, a, ancho in PATIO:
        patios.aplana(V, de, a, 'D', ancho, ancho + 5)
    V, Z, cuenta = patios.Via(vias, hasta=3000), Piezas(R), collections.Counter()
    K = Puesto(V, Z, azar)
    for de, a, ancho in PATIO:
        cuenta['piso'] += patios.piso(Z, V, de, a, 'D', ancho, 'grava', azar)[0]
    for t in BLOQUES:
        K.arrume(*t)
    for t in LAJAS:
        K.lajas(*t)
    for t in FUENTES:
        K.fuente(*t)
    for de, a, d0, d1, filas in ESTATUAS:
        for d in np.linspace(d0, d1, filas):
            for s in np.arange(de + azar.uniform(0, .5), a, .85):
                if not any(abs(s - f[0]) < .9 and abs(d - f[1]) < .9 for f in FUENTES):
                    K.estatua(s + azar.uniform(-.2, .2), d + azar.uniform(-.2, .2))
        K.choca((de + a) / 2, (d0 + d1) / 2, (a - de) / 2, max(.4, (d1 - d0) / 2), 1.)
    for de, a, d, alto in TABLAS:
        for s in np.arange(min(de, a), max(de, a), .56):
            K.tabla(s, d, alto)
    for t in TELAS:
        K.tela(*t)
    for t in CASETAS:
        K.caseta(*t)
    for s, d, rs, rd, alto in SACOS:
        c, (u, w) = K.en(s, d), K.ejes(s)
        for i in range(16):
            r, t = np.sqrt((i + .5) / 16), i * 2.4
            K.bloque(c + u * rs * r * np.cos(t) + w * rd * r * np.sin(t) + UP * (alto * (1 - r * .8) + .1), np.array([.7, .3, .45]), azar.uniform(0, 7), azar.uniform(-.3, .3), 'blanco', .16)
        K.choca(s, d, rs, rd, alto)
    nuevas = collections.defaultdict(list)
    for m in [m for M in Z.mallas().values() for m in M]:
        c = (m['p'].min(0) + m['p'].max(0)) / 2
        nuevas['z-%d_%d' % (np.floor(c[0] / 1024), np.floor(c[2] / 1024))].append(m)
        cuenta['triangulos'] += len(m['f'])
    for n, mallas in nuevas.items():
        guarda(CERROS / (n + '.bin'), une(lee(CERROS / (n + '.bin')), mallas))
    A = type('A', (), {'cerros': True})
    q = np.array(Z.choques, float).reshape(-1, 8)
    q[:, 4:6] -= 2000
    q[:, :6] = np.round(q[:, :6] * 100)
    T = np.vstack([ronda.lee_tabla(A, 'choques.bin', 8), q.astype(int)])
    ronda.deja(A, 'choques.bin', T, np.ones(len(T), bool))
    cuenta['choques'] = len(q)
    # Ni arboles entre las piedras: con alto negativo el juego no los siembra
    G = ronda.lee_tabla(A, 'arboles.bin', 6)
    s = np.arange(2588, 2817, 1.)
    b = V.b(s, -1)
    fuera = np.zeros(len(G), bool)
    for d in np.arange(.5, 7.6, 1.):
        x, _, z = V.en(s, -(b + d))
        for a, c in zip(x, z):
            fuera |= np.hypot(G[:, 0] / 10 - a, G[:, 1] / 10 - c) < .9
    fuera &= G[:, 3] > 0
    G[fuera, 3] *= -1
    ronda.deja(A, 'arboles.bin', G, np.ones(len(G), bool))
    cuenta['arboles quitados'] = int(fuera.sum())
    print(dict(cuenta))


if __name__ == '__main__':
    texturas() if sys.argv[1] == 'texturas' else principal(sys.argv[1])
