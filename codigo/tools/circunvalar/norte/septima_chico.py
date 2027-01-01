"""La cerca de piedra y los portones del parque del Museo del Chico (Mercedes Sierra de Perez) hacia la Septima, entre la Calle 92 y el conjunto vecino.

Uso, una sola vez y despues de septima_116_134.py:  python3 tools/circunvalar/norte/septima_chico.py
Despues va dorso.py `septima arregla`. Solo los dibujos:  python3 tools/circunvalar/norte/septima_chico.py dibujos

Los puntos (datos/septima_chico.json, x al oeste y z al norte) salen de cruzar los rumbos de cada pieza en varias fotos de 2025 y 2026: 6 cm de error o menos
cuando la ven dos o mas. Los que solo ve una foto estan en la linea de la cerca. Alturas y formas, del alzado a escala que da proyectar las fotos 360
sobre el plano del muro. De norte a sur: reja con pares de columnas, plazoleta con taquilla, porton del museo, reja, garita y torre, torre con arquitos,
porton del castillo, otra torre con arquitos, machones de piedra y las dos torres de la Calle 92.
La piedra y la placa estan en los sitios libres de u_avisos2 y u_avisos0 (septima_116_134_tex.py): no gasta capas y no toca pista.js.
"""
import gzip
import json
import sys

import numpy as np
import shapely
from shapely.geometry import LineString, Polygon, box

import septima_116_134 as s7
from septima_116_134 import SEPT, guarda, hojas, lee, sh, tex, tex2, une
from hitos import Obra, cruz

Q = {k: np.array(v) for k, v in json.loads((s7.AQUI / 'datos/septima_chico.json').read_text()).items()}
V0, ANCHO = tex2.PIEDRA, 5.        # la piedra: 5 m de ancho por dibujo
HILADA = (1 - V0) * ANCHO - .03
PARQUE = np.array([1230., -10540.])      # hacia adentro


def suave(a, b, t):
    return a + (b - a) * t


class Chico(sh.Obra7):
    def alto(self, p):
        return float(self.y(np.array([p[0]]), np.array([p[1]]))[0])

    def base(self, a, b):
        """Direccion de a hacia b y normal hacia la via."""
        t = cruz(np.array(b, float) - a)
        n = np.array([-t[1], t[0]])
        return t, n if n[0] < 0 else -n

    def tapa(self, g, y, color='cubierta', arriba=True):
        Obra.tapa(self, g, y, color, arriba)      # la de Obra7 se salta las piezas de menos de .3 m2

    # --- piedra
    def sillar(self, q, s, n):
        """Cuadrilatero de piedra: q en el mundo, s la distancia de cada punto a lo largo de la pared."""
        q = np.array(q, float)
        y = q[:, 1].max()
        self.cuadro(q, [[u / ANCHO, V0 + .004 + min(y - p[1], HILADA) / ANCHO] for u, p in zip(s, q)], n, 'u_avisos2')

    def muro(self, a, b, y0, y1, n, s=0., a1=None, b1=None):
        """Pared de piedra de a a b. a1 y b1: las esquinas de arriba, si se inclina."""
        a, b = np.array(a, float), np.array(b, float)
        a1, b1 = a if a1 is None else np.array(a1, float), b if b1 is None else np.array(b1, float)
        L, k = np.hypot(*(b - a)), max(1, int(np.ceil((y1 - y0) / HILADA)))
        for i in range(k):
            f, g = i / k, (i + 1) / k
            A, B, C, E = suave(a, a1, f), suave(b, b1, f), suave(b, b1, g), suave(a, a1, g)
            u, v = suave(y0, y1, f), suave(y0, y1, g)
            self.sillar([[E[0], v, E[1]], [C[0], v, C[1]], [B[0], u, B[1]], [A[0], u, A[1]]], [s + i * 1.7, s + L + i * 1.7, s + L + i * 1.7, s + i * 1.7], [n[0], 0, n[1]])

    def bloque(self, g, y0, y1, arriba='piedra_osc', abajo=False, s=0.):
        """Prisma de piedra."""
        for a, b, n, L, _ in self.lados(g):
            self.muro(a, b, y0, y1, n, s)
            s += L
        self.tapa(g, y1, arriba)
        if abajo:
            self.tapa(g, y0, 'concreto_osc', False)

    def rectangulo(self, c, t, largo, fondo):
        c, t = np.array(c, float), np.array(t, float)
        w = np.array([-t[1], t[0]])
        return Polygon([c + t * largo / 2 * i + w * fondo / 2 * j for i, j in ((1, 1), (-1, 1), (-1, -1), (1, -1))])

    def arco(self, a, b, ya, yb, n, color, m=8, curva=True):
        """Vano de a a b con remate en medio punto rebajado, de un color liso."""
        a, b = np.array(a, float), np.array(b, float)
        r = min(np.hypot(*(b - a)) / 2, (yb - ya) * .45) if curva else 0
        e = np.linspace(0, 1, m + 1 if curva else 2)
        h = yb - r + r * np.sqrt(np.clip(1 - (2 * e - 1) ** 2, 0, 1))
        for i in range(len(e) - 1):
            p, q = suave(a, b, e[i]), suave(a, b, e[i + 1])
            self.liso([[p[0], h[i], p[1]], [q[0], h[i + 1], q[1]], [q[0], ya, q[1]], [p[0], ya, p[1]]], [n[0], 0, n[1]], color)

    def ventana(self, c, n, ancho, y0, y1, curva=True, reja=True):
        """Vano oscuro pegado a una pared, con marco de piedra clara y barrotes."""
        n = cruz(np.array(n, float))
        t = np.array([-n[1], n[0]])
        c = np.array(c, float)
        self.arco(c - t * (ancho / 2 + .08) + n * .02, c + t * (ancho / 2 + .08) + n * .02, y0 - (.1 if y0 else 0), y1 + .09, n, 'piedra_vieja', curva=curva)
        self.arco(c - t * (ancho / 2 + .08) + n * .02, c + t * (ancho / 2 + .08) + n * .02, y0 - (.1 if y0 else 0), y1 + .09, -n, 'piedra_vieja', curva=curva)
        self.arco(c - t * ancho / 2 + n * .05, c + t * ancho / 2 + n * .05, y0, y1, n, 'cipres', curva=curva)
        if reja:
            k = max(2, round(ancho / .15))
            for i in range(1, k):
                p = c - t * ancho / 2 + t * ancho * i / k + n * .09
                r = min(ancho / 2, (y1 - y0) * .45) if curva else 0
                h = y1 - r + r * np.sqrt(max(0, 1 - (2 * i / k - 1) ** 2))
                self.pano(p - t * .022, p + t * .022, y0, h - .02, n, 'negro')
            for h in ((y0 + y1) / 2, y0 + .12):
                self.pano(c - t * ancho / 2, c + t * ancho / 2, h, h + .04, n, 'negro', .1)

    # --- columnas y reja
    fuste = 'panete'

    def columna(self, c, H=2.5):
        y = self.alto(c)
        self.poste(c, .46, y - .3, y + .16, 'concreto')
        for r0, r1, a, b, color in ((.17, .15, .16, H - .42, self.fuste), (.21, .21, H - .42, H - .34, 'concreto'), (.23, .23, H - .28, H - .2, 'concreto')):
            self.torno(c, [(r0, y + a), (r1, y + b)], color, 8, 'concreto')
        self.torno(c, [(.16, y + H - .34), (.16, y + H - .28)], self.fuste, 8)
        self.torno(c, [(.07, y + H - .2), (.15, y + H - .1), (.13, y + H + .02), (.0, y + H + .1)], 'concreto', 8)

    def torno(self, c, perfil, color, m=10, tapa=None, piedra=False):
        """Solido de revolucion: perfil de (radio, alto) de abajo a arriba."""
        c, a = np.array(c, float), np.arange(m + 1) * 2 * np.pi / m
        u = np.c_[np.cos(a), np.sin(a)]
        for (r, y), (q, z) in zip(perfil[:-1], perfil[1:]):
            for i in range(m):
                p0, p1, p2, p3 = c + u[i] * r, c + u[i + 1] * r, c + u[i + 1] * q, c + u[i] * q
                d = u[i] + u[i + 1]
                if piedra:
                    self.muro(p0, p1, y, z, cruz(d), i * 2 * np.pi * r / m, p3, p2)
                else:
                    self.liso([[p3[0], z, p3[1]], [p2[0], z, p2[1]], [p1[0], y, p1[1]], [p0[0], y, p0[1]]], [d[0], (r - q) / max(z - y, .01) * 2, d[1]], color)
        if tapa:
            r, y = perfil[-1]
            self.tapa(Polygon(c + u[:-1] * r), y, tapa)

    def par(self, c, t, H=2.5):
        for s in (-.27, .27):
            self.columna(np.array(c) + np.array(t) * s, H)

    def reja(self, a, b, H=1.75, choca=True, puntas=True):
        """Reja de lanzas con dos hileras de puntas blancas."""
        a, b = np.array(a, float), np.array(b, float)
        L = np.hypot(*(b - a))
        if L < .3:
            return
        t, n = self.base(a, b)
        k = max(1, round(L / 3.5))
        P = [suave(a, b, i / k) for i in range(k + 1)]
        Y = [self.alto(p) for p in P]
        for p, q, y, z in zip(P[:-1], P[1:], Y[:-1], Y[1:]):
            self.malla(p, q, y + .1, z + .1, H - .1, 'reja_negra')
            for s in (1, -1):
                A, B = p + n * .09 * s, q + n * .09 * s
                self.liso([[A[0], y + .12, A[1]], [B[0], z + .12, B[1]], [B[0], z - .3, B[1]], [A[0], y - .3, A[1]]], [n[0] * s, 0, n[1] * s], 'concreto_osc')
            A, B, C, E = p + n * .09, q + n * .09, q - n * .09, p - n * .09
            self.liso([[A[0], y + .12, A[1]], [B[0], z + .12, B[1]], [C[0], z + .12, C[1]], [E[0], y + .12, E[1]]], [0, 1, 0], 'concreto')
        if puntas:
            m = int(L / .24)
            for i in range(m):
                c = suave(a, b, (i + .5) / m)
                y = float(np.interp((i + .5) / m, np.linspace(0, 1, k + 1), Y))
                for h in ((H + .06, H - .42) if i % 2 else (H + .06,)):
                    for s in (1, -1):
                        p = c + n * .003 * s
                        self.liso([[p[0], y + h + .11, p[1]], [(p + t * .042)[0], y + h, (p + t * .042)[1]], [p[0], y + h - .06, p[1]], [(p - t * .042)[0], y + h, (p - t * .042)[1]]], [n[0] * s, 0, n[1] * s], 'blanco')
        if choca:
            self.choque.append((a, b, min(Y) - .3, max(Y) + H))

    def tramo(self, *c, H=1.75):
        """Reja entre columnas: c son los centros de los pares, con medio metro libre en cada punta."""
        for a, b in zip(c[:-1], c[1:]):
            t = cruz(np.array(b) - a)
            self.reja(np.array(a) + t * .4, np.array(b) - t * .4, H)

    # --- torres
    def almenas(self, c, r, y, m=8, alto=.5, ancho=.46, fondo=.34):
        for i in range(m):
            a = (i + .5) * 2 * np.pi / m
            u = np.array([np.cos(a), np.sin(a)])
            self.bloque(self.rectangulo(np.array(c) + u * (r - fondo / 2), (-u[1], u[0]), ancho, fondo), y, y + alto * (1.25 if i % 2 else 1.), 'piedra_osc', s=i * .9)

    def torre(self, c, r, H, corona=True, m=12, almenas=8, talud=.1):
        """Torre redonda. H: hasta la base de las almenas."""
        y = self.alto(c)
        alto = H - (.62 if corona else 0)
        self.torno(c, [(r + talud, y - .4), (r, y + alto)], None, m, 'concreto_osc', True)
        if corona:             # canecillos y anillo volado
            for i in range(m):
                a = (i + .5) * 2 * np.pi / m
                u = np.array([np.cos(a), np.sin(a)])
                self.bloque(self.rectangulo(np.array(c) + u * (r + .08), u, .34, .2), y + alto - .1, y + alto + .24, 'piedra_osc', True, i * .7)
            anillo = Polygon(np.array(c) + (r + .24) * np.c_[np.cos(np.arange(m) * 2 * np.pi / m), np.sin(np.arange(m) * 2 * np.pi / m)])
            self.bloque(anillo, y + alto + .24, y + H, 'concreto_osc', True)
        self.almenas(c, r + (.24 if corona else 0), y + H, almenas)
        k = r + .1
        for a, b in (((-k, 0), (k, 0)), ((0, -k), (0, k))):
            self.choque.append((np.array(c) + a, np.array(c) + b, y - .4, y + H))
        return y

    def boca(self, c, r, giro, n, ancho, y0, y1, **k):
        """Ventana en una torre redonda: giro en grados desde la normal n."""
        a = np.radians(giro)
        u = np.array([n[0] * np.cos(a) - n[1] * np.sin(a), n[0] * np.sin(a) + n[1] * np.cos(a)])
        self.ventana(np.array(c) + u * (r + .06), u, ancho, y0, y1, **k)

    def arcada(self, a, b, vanos, H=1.5, grueso=.42, curva=True, remates=True):
        """Muro bajo de piedra calado, con sus dos caras, el grueso de cada vano, barrotes y piedras de remate."""
        a, b = np.array(a, float), np.array(b, float)
        t, n = self.base(a, b)
        L, y = np.hypot(*(b - a)), (self.alto(a) + self.alto(b)) / 2
        paso = L / vanos
        w = min(.95, paso * .6)
        y0, y1, top = y + .32, y + H - .36, y + H
        P = lambda s, f: a + t * s + n * grueso / 2 * f
        e = np.linspace(0, 1, 9 if curva else 2)
        r = min(w / 2, .42) if curva else 0
        arco = y1 - r + r * np.sqrt(np.clip(1 - (2 * e - 1) ** 2, 0, 1))
        for f in (1, -1):
            N = n * f
            for i in range(vanos):
                s0, s1 = i * paso + (paso - w) / 2, i * paso + (paso + w) / 2
                self.muro(P(i * paso, f), P(s0, f), y - .4, top, N, i * paso)
                self.muro(P(s1, f), P((i + 1) * paso, f), y - .4, top, N, s1)
                self.muro(P(s0, f), P(s1, f), y - .4, y0, N, s0)
                for j in range(len(e) - 1):
                    u, v = s0 + w * e[j], s0 + w * e[j + 1]
                    p, q = P(u, f), P(v, f)
                    self.sillar([[p[0], top, p[1]], [q[0], top, q[1]], [q[0], arco[j + 1], q[1]], [p[0], arco[j], p[1]]], [u, v, v, u], [N[0], 0, N[1]])
        for i in range(vanos):     # grueso del vano
            s0, s1 = i * paso + (paso - w) / 2, i * paso + (paso + w) / 2
            for s, m, h in ((s0, t, arco[0]), (s1, -t, arco[-1])):
                self.muro(P(s, 1), P(s, -1), y0, h, m)
            A, B, C, E = P(s0, 1), P(s1, 1), P(s1, -1), P(s0, -1)
            self.liso([[v[0], y0, v[1]] for v in (A, B, C, E)], [0, 1, 0], 'piedra_osc')
            for j in range(len(e) - 1):
                u, v = s0 + w * e[j], s0 + w * e[j + 1]
                A, B, C, E = P(u, 1), P(v, 1), P(v, -1), P(u, -1)
                self.liso([[A[0], arco[j], A[1]], [B[0], arco[j + 1], B[1]], [C[0], arco[j + 1], C[1]], [E[0], arco[j], E[1]]], [0, -1, 0], 'concreto_osc')
            for k in range(1, 6):
                u = s0 + w * k / 6
                h = float(np.interp(k / 6, e, arco))
                for f in (1, -1):
                    p = P(u, 0)
                    self.pano(p - t * .015, p + t * .015, y0, h, n * f, 'carbon')
        A, B, C, E = P(0, 1), P(L, 1), P(L, -1), P(0, -1)
        self.liso([[v[0], top, v[1]] for v in (A, B, C, E)], [0, 1, 0], 'piedra_osc')
        for s, m in ((0, -t), (L, t)):
            self.muro(P(s, 1), P(s, -1), y - .4, top, m)
        if remates:
            for i in range(2 * vanos + 1):
                c = a + t * np.clip(L * i / (2 * vanos), .2, L - .2)
                if i % 2:
                    self.torno(c, [(.17, top), (.14, top + .2), (0, top + .5)], 'piedra_osc', 5)
                else:
                    self.bloque(self.rectangulo(c, t, .36, grueso * .9), top, top + .3, 'piedra_osc', s=i * .6)
        self.choque.append((a, b, y - .4, y + H))

    def machon(self, c, t, H=1.75, largo=.95, fondo=.5):
        y = self.alto(c)
        self.bloque(self.rectangulo(c, t, largo, fondo), y - .4, y + H, 'piedra_osc', s=c[1] % 4)
        k = np.array(t) * largo / 2
        self.choque.append((np.array(c) - k, np.array(c) + k, y - .4, y + H))

    def farol(self, c, y):
        self.poste(c, .05, y - .35, y, 'negro')
        self.torno(c, [(.09, y), (.17, y + .34), (.02, y + .5)], 'vidrio_claro', 6)
        self.torno(c, [(.19, y + .34), (.02, y + .56)], 'negro', 6)


# --- De norte a sur --------------------------------------------------------------
def reja_norte(o):
    """Columnas pareadas desde el conjunto vecino hasta la plazoleta de la entrada, con la taquilla."""
    o.fuste = 'piedra'
    a1 = Q['a2'] * 2 - Q['a3'] + (.4, 0)
    L = [a1] + [Q[k] for k in ('a2', 'a3', 'a4', 'a5', 'a6', 'a7', 'b1', 'b2', 'b3', 'c64', 'c67', 'c70')]
    for i, c in enumerate(L):
        o.par(c, cruz(L[min(i + 1, len(L) - 1)] - L[max(i - 1, 0)]))
    o.tramo(*L)
    for a, b in zip(L[:-4], L[1:-3]):       # enredadera por dentro de la reja
        t, n = o.base(a, b)
        k = len(o.choque)
        o.murete(a - n * .55, b - n * .55, 1.5, .5, 'cipres', 'seto', None, 2.)
        del o.choque[k:]
    d0, d1, d2 = Q['d0'], Q['d1'], Q['d2']
    o.columna(d0)
    for c, t in ((d1, d2 - d0), (d2, d2 - d1)):
        o.par(c, cruz(t))
    o.tramo(d0, d1, d2)
    # el porton de la plazoleta: dos hojas a cada lado de la taquilla
    c = Q['boo'] + (.8, -.3)
    t, n = o.base(Q['c70'], d0)
    o.reja(Q['c70'] + t * .5, c - t * .9, 1.9)
    o.reja(c + t * .9, d0 - t * .2, 1.9)
    y = o.alto(c)
    o.bloque(o.rectangulo(c, t, 2.1, 1.9), y - .3, y + .9, 'hueso')
    o.caja(o.rectangulo(c, t, 1.7, 1.5), y + .9, y + 2.3, 'hueso', 'hueso')
    o.losa(o.rectangulo(c, t, 2.3, 2.1), y + 2.3, y + 2.6, 'crema')
    for s in (1, -1):
        m = n * s
        o.pano(c + m * .75 - t * .55, c + m * .75 + t * .55, y + 1., y + 2.1, m, 'vidrio_osc', .03)
    o.choque.append((c - t, c + t, y - .3, y + 2.6))


def casa(o):
    """La casa blanca de teja que se ve detras de la reja."""
    a, b = CASA[0], CASA[1]
    t, n = o.base(a, b)
    L = np.hypot(*(b - a))
    y = o.alto((a + b) / 2)
    for c, largo, fondo in (((a + b) / 2 - n * 3.75, L, 7.5), ((a + b) / 2 - n * 13.5 + t * 1.5, 7.5, 13.)):
        g = o.rectangulo(c, t, largo, fondo)
        for p, q, m, k, _ in o.lados(g):
            o.pano(p, q, y - .6, y + .35, m, 'concreto_osc')
            o.pano(p, q, y + .35, y + 2.9, m, 'blanco_sucio')
            o.choque.append((p, q, y - .6, y + 2.9))
            d = cruz(q - p)
            e = max(1, round(k / 2.9))
            for i in range(e):
                v, puerta = p + d * k * (i + .5) / e, i % 3 == 1
                o.pano(v - d * .5, v + d * .5, y + (.1 if puerta else 1.05), y + 2.25, m, 'caoba', .05)
                o.pano(v - d * .4, v + d * .4, y + (.2 if puerta else 1.15), y + 2.15, m, 'negro', .12)
        if largo > fondo:
            o.aguas(c - t * largo / 2, c + t * largo / 2, fondo, y + 2.9, 2.1, .8)
        else:
            o.aguas(c - n * fondo / 2, c + n * fondo / 2, largo, y + 2.9, 2., .8)


CASA = np.array([(1161.6, -10551.5), (1166.2, -10562.2), (1186., -10553.5), (1179.5, -10535.), (1164., -10535.)])


def museo(o):
    """El porton con la placa: pilono al norte, torre al sur y, al fondo, la portada con arco."""
    P, T = Q['pylon'], Q['torreS']
    t, n = o.base(P, T)
    w = -n                                  # hacia adentro
    # pilono
    c = P + w * 1.0
    y = o.alto(P)
    o.bloque(o.rectangulo(c, t, 1.95, 2.3), y - .4, y + 2.35, 'piedra_osc')
    o.bloque(o.rectangulo(c, t, 2.15, 2.5), y + 2.35, y + 2.55, 'piedra_osc', True)
    o.bloque(o.rectangulo(c, t, 1.7, 2.0), y + 2.55, y + 3.65, 'piedra_osc', s=2.)
    for s in (-1, 1):
        for f in (-1, 1):
            o.bloque(o.rectangulo(c + t * .66 * s + w * .8 * f, t, .42, .42), y + 3.65, y + 4.25, 'piedra_osc', s=s + f)
            o.bloque(o.rectangulo(c + t * .66 * s + w * .8 * f, t, .54, .54), y + 4.1, y + 4.2, 'piedra_osc', True)
    capa, r = 'u_avisos0', tex2.CHICO
    cara = P - w * .17
    o.rect(cara - t * .95, cara + t * .95, y + 1.72, y + 2.3, n, (r[0] + .003, r[1] + .003, r[2] - .003, r[3] - .003), capa)
    o.ventana(P - w * .15, n, .5, y + .75, y + 1.5, False)
    o.ventana(c + t * .975, t, .6, y + .75, y + 1.5, False)
    for m, s in ((n, 1.0), (-n, 1.0), (t, .85), (-t, .85)):
        o.ventana(c + np.array(m) * s, m, .5, y + 2.7, y + 3.45, True, False)
    # torre sur, de tres cuerpos
    z = o.alto(T)
    c2 = T + w * .9
    for a, b, l, v in ((-.4, 2.7, 1.95, False), (2.85, 4.3, 1.8, False), (4.5, 5.75, 1.55, True)):
        o.bloque(o.rectangulo(c2, t, l, l), z + a, z + b, 'piedra_osc', s=a)
        o.bloque(o.rectangulo(c2, t, l + .25, l + .25), z + b, z + b + .17, 'piedra_osc', True)
        for m in (n, -n, t, -t):
            m = np.array(m)
            p = c2 + m * l / 2
            if v:
                o.ventana(p, m, .55, z + a + .2, z + b - .15, True, False)
            elif a < 0:
                o.ventana(p, m, .62, z + .95, z + 1.85, False)
                k = np.array([-m[1], m[0]])
                for s in (-.62, .62):
                    o.pano(p + k * (s - .07), p + k * (s + .07), z + .95, z + 1.85, m, 'sombra', .03)
            else:
                k = np.array([-m[1], m[0]])
                for s in (-.35, .35):
                    o.ventana(p + k * s, m, .3, z + 3.05, z + 3.75, False, False)
    for s in (-1, 1):
        for f in (-1, 1):
            o.bloque(o.rectangulo(c2 + t * .6 * s + w * .6 * f, t, .4, .4), z + 5.9, z + 6.4, 'piedra_osc', s=s * 2 + f)
    o.farol(c + t * 1.1 + n * 1.0, y + 2.9)
    o.farol(c2 - t * 1.2 + n * .6, z + 3.)
    for p, h in ((c, 3.6), (c2, 5.9)):
        o.choque.append((p - t * 1. + w * 0, p + t * 1., y - .4, y + h))
        o.choque.append((p - w * 1.1, p + w * 1.1, y - .4, y + h))
    # portada del fondo, con arco y espadana
    m = (P + T) / 2 + w * 8.2
    h = o.alto(m)
    A, B = m - t * 2.9, m + t * 2.9
    for s0, s1 in ((0, 1.55), (4.25, 5.8)):
        o.bloque(o.rectangulo(A + t * (s0 + s1) / 2, t, s1 - s0, .8), h - .4, h + 3.5, 'piedra_osc', s=s0)
    e = np.linspace(0, 1, 11)
    arco = h + 1.75 + 1.3 * np.sqrt(np.clip(1 - (2 * e - 1) ** 2, 0, 1))
    for f in (1, -1):
        for j in range(10):
            u, v = 1.55 + 2.7 * e[j], 1.55 + 2.7 * e[j + 1]
            p, q = A + t * u + n * .4 * f, A + t * v + n * .4 * f
            o.sillar([[p[0], h + 3.5, p[1]], [q[0], h + 3.5, q[1]], [q[0], arco[j + 1], q[1]], [p[0], arco[j], p[1]]], [u, v, v, u], [n[0] * f, 0, n[1] * f])
    for j in range(10):
        u, v = 1.55 + 2.7 * e[j], 1.55 + 2.7 * e[j + 1]
        a, b = A + t * u, A + t * v
        o.liso([[(a + n * .4)[0], arco[j], (a + n * .4)[1]], [(b + n * .4)[0], arco[j + 1], (b + n * .4)[1]], [(b - n * .4)[0], arco[j + 1], (b - n * .4)[1]], [(a - n * .4)[0], arco[j], (a - n * .4)[1]]], [0, -1, 0], 'concreto_osc')
    o.bloque(o.rectangulo(m, t, 6.1, 1.), h + 3.5, h + 3.68, 'piedra_osc', True)
    for s in (-1.7, 1.7):
        o.bloque(o.rectangulo(m + t * s, t, .8, .7), h + 3.68, h + 5.2, 'piedra_osc', s=s + 3)
    o.bloque(o.rectangulo(m, t, 4.4, .75), h + 5.0, h + 5.35, 'piedra_osc', True)
    for s in np.linspace(-1.9, 1.9, 5):
        o.bloque(o.rectangulo(m + t * s, t, .42, .6), h + 5.35, h + 5.8, 'piedra_osc', s=s + 3)
    for s in (-1, 1):
        o.choque.append((m + t * 1.35 * s, m + t * 2.9 * s, h - .4, h + 3.5))
    # muros que la unen con las torres
    for a, b in ((c + w * 1.15 - t * .3, A + t * .4), (c2 + w * .9 + t * .3, B - t * .4)):
        k = cruz(b - a)
        v = np.array([-k[1], k[0]])
        o.bloque(o.rectangulo((a + b) / 2, k, np.hypot(*(b - a)), .45), h - .5, h + 2.3, 'piedra_osc')
        o.choque.append((a, b, h - .4, h + 2.3))
    # calle empedrada
    o.reja(Q['d2'] + t * .4, P - t * 1.0 + w * .4)


def jardin(o):
    """Reja con columnas frente a la casa, porton pequeno, garita con cupula y la torre con muros calados."""
    o.fuste = 'panete'
    T, L = Q['torreS'], [Q[k] for k in ('p1', 'p2', 'p3', 'p4', 'p5')]
    t, _ = o.base(T, L[0])
    o.reja(T + t * 1.1, L[0] - t * .4)
    for i, c in enumerate(L):
        o.par(c, cruz(L[min(i + 1, 4)] - L[max(i - 1, 0)]))
    o.tramo(*L)
    o.columna(Q['porN'], 2.6)
    o.tramo(L[-1], Q['porN'])
    g = Q['garita']
    t, n = o.base(Q['porN'], g)
    o.reja(Q['porN'] + t * .25, g - t * .9, 1.6)
    y = o.alto(g)
    o.torno(g, [(1., y - .4), (.92, y + .55)], None, 8, 'piedra_osc', True)
    o.torno(g, [(.88, y + .55), (.88, y + 1.8)], None, 8, None, True)
    o.torno(g, [(1.02, y + 1.8), (1.02, y + 1.98)], 'concreto_osc', 8, 'concreto_osc')
    o.torno(g, [(.96, y + 1.98), (.88, y + 2.4), (.62, y + 2.78), (.26, y + 3.02), (.07, y + 3.08)], 'concreto_osc', 12)
    o.torno(g, [(.05, y + 3.05), (.12, y + 3.2), (.05, y + 3.32), (0, y + 3.4)], 'concreto_osc', 6)
    for a in (22.5, -22.5 - 45, 22.5 + 45 + 90, -22.5 + 0):
        o.boca(g, .78, a, n, .42, y + .75, y + 1.5, curva=False)
    o.choque.append((g - t * .9, g + t * .9, y - .4, y + 3.))
    c = Q['torre1']
    H = 3.7
    o.arcada(g + t * .85, c - t * 1.1, 3, 1.25, curva=False)
    y = o.torre(c, 1.15, H, almenas=6, talud=.16)
    for a, h in ((0, 2.2), (70, 1.2), (-60, 2.2), (150, 2.)):
        o.boca(c, 1.19, a, n, .3, y + h, y + h + .7, curva=False, reja=False)
    o.arcada(c + t * 1.1, Q['fin1'], 3, 1.25, curva=False)
    L = [Q['fin1'] - t * .35] + [Q[k] for k in ('q1', 'q2', 'q3')] + [Q['mur2Nf'] + t * .3]
    for c in L[1:-1]:
        o.par(c, t)
    o.tramo(*L)


def con_arquitos(o, N, c, S):
    """Torre con puerta en arco, y a cada lado un muro de tres arquitos."""
    t, n = o.base(N, S)
    o.arcada(N, c - t * 1.1, 3, 1.5)
    o.arcada(c + t * 1.1, S, 3, 1.5)
    y = o.torre(c, 1.2, 4., almenas=8, talud=.2)
    o.boca(c, 1.3, 0, n, .85, y + .05, y + 2.0)
    for a in (48, -48):
        o.boca(c, 1.27, a, n, .3, y + 1.35, y + 1.65, curva=False, reja=False)


def castillo(o):
    """El porton grande: dos torres con corona, puente con almenas y dos torres menores a cada lado."""
    con_arquitos(o, Q['mur2Nf'], Q['torre2'], Q['mur2S'])
    N, S = Q['ctN'], Q['ctS']
    t, n = o.base(N, S)
    menores = [(Q['cs1'], 1.0, 3.5), (Q['cs2'], .82, 2.75)]
    menores += [(N + S - c, r, h) for c, r, h in menores]
    L = [Q['mur2S'] - t * .3, Q['r1'], Q['r2'], Q['r3'], menores[3][0] - t * .5]
    for c in L[1:-1]:
        o.par(c, t)
    o.tramo(*L)
    for c in (N, S):
        y = o.torre(c, 1.35, 5.6, almenas=9, talud=.18)
        o.boca(c, 1.42, 0, n, .8, y + 1.05, y + 2.75)
        for a in (62, -62):
            o.boca(c, 1.36, a, n, .3, y + 3.5, y + 3.85, curva=False, reja=False)
    for c, r, h in menores:
        y = o.torre(c, r, h, corona=False, almenas=7, talud=.1)
        o.boca(c, r + .05, 0, n, .6, y + .95, y + 2.2)
    for a, b in ((N, menores[2]), (menores[2][0], menores[3]), (S, menores[0]), (menores[0][0], menores[1])):
        b = b[0]
        o.reja(a, b, 1.5)
    # puente
    A, B = N + t * 1.25, S - t * 1.25
    L = np.hypot(*(B - A))
    y = (o.alto(N) + o.alto(S)) / 2
    e = np.linspace(0, 1, 13)
    arco = y + 2.9 + .8 * np.sqrt(np.clip(1 - (2 * e - 1) ** 2, 0, 1))
    for f in (1, -1):
        for j in range(12):
            p, q = suave(A, B, e[j]) + n * .3 * f, suave(A, B, e[j + 1]) + n * .3 * f
            o.sillar([[p[0], y + 4.25, p[1]], [q[0], y + 4.25, q[1]], [q[0], arco[j + 1], q[1]], [p[0], arco[j], p[1]]], [e[j] * L, e[j + 1] * L, e[j + 1] * L, e[j] * L], [n[0] * f, 0, n[1] * f])
    for j in range(12):
        a, b = suave(A, B, e[j]), suave(A, B, e[j + 1])
        o.liso([[(a + n * .3)[0], arco[j], (a + n * .3)[1]], [(b + n * .3)[0], arco[j + 1], (b + n * .3)[1]], [(b - n * .3)[0], arco[j + 1], (b - n * .3)[1]], [(a - n * .3)[0], arco[j], (a - n * .3)[1]]], [0, -1, 0], 'concreto_osc')
    o.tapa(o.rectangulo((A + B) / 2, t, L, .6), y + 4.25, 'piedra_osc')
    for i in range(5):
        o.bloque(o.rectangulo(suave(A, B, (i + .5) / 5), t, .4, .5), y + 4.25, y + 4.75, 'piedra_osc', s=i)
    o.reja(A, B, 2.7)
    # hacia el sur
    c2 = menores[1][0]
    L = [c2 + t * .5, Q['t1'], Q['t2'], Q['t3'], Q['mur3N'] + t * .3]
    for c in L[1:3]:
        o.par(c, t)
    o.columna(L[3] - t * .35)
    o.machon(L[3] + t * .3, t, largo=.6)
    o.tramo(*L)
    con_arquitos(o, Q['mur3N'], Q['torre3'], Q['mur3S'])


def calle92(o):
    """Machones de piedra, muro calado y las dos torres de la esquina."""
    L = [Q[k] for k in ('mb1', 'mb2', 'mb3')]
    t, n = o.base(L[0], L[-1])
    for c in L:
        o.machon(c, t)
    o.tramo(Q['mur3S'] - t * .35, *L, Q['mur4N'] + t * .3)
    a, b = Q['chica'], Q['grande']
    o.arcada(Q['mur4N'], a - t * .6, 3, 1.4, curva=False)
    y = o.torre(a, .78, 2.9, corona=False, almenas=6, talud=.06)
    y = o.torre(b, 1.2, 3.3, corona=False, almenas=8, talud=.1)
    for g in (-35, 30, 150):
        o.boca(b, 1.18, g, n, .36, y + 1.9, y + 2.4, curva=False, reja=False)
    o.reja(a + t * .7, b - t * 1.1, 1.5)


LINEA = [Q[k] for k in ('a2', 'a4', 'a7', 'b1')]
LINEA2 = [Q[k] for k in ('p1', 'p4', 'garita', 'q1', 'mur2Nf', 'torre2', 'r1', 'r3', 'cg', 't1', 'torre3', 'mb1', 'mb3', 'grande')]
LIMPIA = LineString([Q[k] for k in ('p1', 'p3', 'porN', 'garita', 'torre1')]).buffer(3.5).union(LineString([Q[k] for k in ('a2', 'a4', 'a6')]).buffer(4.5))


def anden(o, todas, completas):
    """El anden llega hasta la cerca: calca los triangulos de pasto que hay entre las dos cosas, 3 cm encima. Tambien la entrada del porton."""
    zonas = []
    for L in (LINEA, LINEA2):
        L = np.array(L)
        t = L[-1] - L[0]
        n = cruz(np.array([-t[1], t[0]]))
        n = n if n[0] < 0 else -n
        zonas.append(Polygon(np.r_[L - n * .1, (L + n * 11)[::-1]]).buffer(0))
    t, n = o.base(Q['pylon'], Q['torreS'])
    zonas.append(Polygon([Q['pylon'] + n * 6, Q['torreS'] + n * 6, Q['torreS'] - n * 20, Q['pylon'] - n * 20]))
    zonas.append(Polygon([Q['d2'], Q['pylon'], Q['torreS'], Q['p1'], Q['p1'] + n * 11, Q['d2'] + n * 14]).buffer(0))
    zona = shapely.union_all(zonas).buffer(.3).buffer(-.3)
    shapely.prepare(zona)
    bueno = [i for i, w in enumerate(completas['a']) if w in ('prado', 'patio')]
    k = 0
    for m in todas:
        if m['t'] != 'suelo' or not (m['k'] == 'a' or m['k'].startswith('o-')) or not len(m['f']):
            continue
        f = m['f'][np.isin(m['l'][m['f'][:, 0]], bueno)] if m['k'] == 'a' else m['f']
        P = m['p'][f]
        P = P[shapely.intersects(zona, shapely.polygons(P[:, :, [0, 2]]))] if len(f) else P
        for p in P:
            g = Polygon(p[:, [0, 2]]).intersection(zona)
            A = np.linalg.lstsq(np.c_[p[:, [0, 2]], np.ones(3)], p[:, 1], rcond=None)[0]
            for q in sh.partes(g):
                for c in shapely.constrained_delaunay_triangles(q).geoms:
                    v = np.array(c.exterior.coords)[[0, 1, 2, 2]]
                    y = v @ A[:2] + A[2] + .03
                    o.w.cara(np.c_[v[:, 0], y, v[:, 1]], v / 2, [0, 1, 0], 'anden', 'suelo')
                    k += 1
    print('anden', k)


def principal():
    s7.une_dibujos()
    C = tex.capas()
    tex.hoja([c[0] for c in C.values()]).save(sh.PISTA / 'h1.webp', quality=88, method=6)
    if sys.argv[1:] == ['dibujos']:
        return
    R, completas = hojas(), hojas(True)
    M = {r.name: lee(r) for r in sorted(SEPT.glob('z-*.bin'))}
    todas = [m for L in M.values() for m in L]
    o = Chico(R, sh.Terreno(todas, completas))
    shapely.prepare(LIMPIA)
    cambiados, n0 = set(), 0
    for n, L in M.items():
        for m in L:
            f = m['f']
            if m['t'] not in ('medio', 'cerca') or m['k'] not in 'abc' or not len(f):
                continue
            c = m['p'][f].mean(1)
            q = np.isin(m['l'][f[:, 0]], [i for i, w in enumerate(completas[m['k']]) if w in sh.MUROS[m['k']] and w not in ('i_cal', 'concreto')]) & shapely.contains_xy(LIMPIA, c[:, 0], c[:, 2])
            if m['k'] == 'b' and m['t'] == 'medio':      # la tapa del muro viejo y la casa generica
                q |= shapely.contains_xy(LIMPIA, c[:, 0], c[:, 2]) & np.isin(m['l'][f[:, 0]], [completas['b'].index('concreto')])
                q |= shapely.contains_xy(Polygon(CASA).buffer(1.2), c[:, 0], c[:, 2]) & np.isin(m['l'][f[:, 0]], [i for i, w in enumerate(completas['b']) if w in ('panete', 'ciu_techo', 'f_casa_gris0', 'f_casa_gris1')])
            if q.any():
                m['f'] = f[~q]
                n0 += int(q.sum())
                cambiados.add(n)
    print('quitados', n0)
    for f in (reja_norte, museo, casa, jardin, castillo, calle92):
        antes = sum(map(len, o.w.caras.values()))
        f(o)
        print(f.__name__, 2 * (sum(map(len, o.w.caras.values())) - antes))
    anden(o, todas, completas)
    grupo = {}
    for L in o.w.mallas().values():
        for m in L:
            c = (m['p'].min(0) + m['p'].max(0)) / 2
            grupo.setdefault(f'z-{int(np.floor(c[0] / 1024))}_{int(np.floor(c[2] / 1024))}.bin', []).append(m)
    for n in cambiados | set(grupo):
        guarda(SEPT / n, une(M[n], grupo.get(n, [])))
    print('cuadros', sorted(cambiados | set(grupo)))
    lee_ = lambda n, c: np.frombuffer(gzip.decompress((SEPT / n).read_bytes()), '<i4').reshape(c, -1).copy()
    C = lee_('choques.bin', 8)
    q = shapely.contains_xy(LIMPIA, *(C[[0, 1]] / 100)) & shapely.contains_xy(LIMPIA, *(C[[2, 3]] / 100)) & (C[6] == 0)
    nuevos = [[a[0] * 100, a[1] * 100, b[0] * 100, b[1] * 100, (y0 - 2000) * 100, (y1 - 2000) * 100, 0, 0] for a, b, y0, y1 in o.choque]
    print('choques quitados', int(q.sum()), 'puestos', len(nuevos))
    C = np.concatenate([C[:, ~q], np.round(np.array(nuevos)).astype('<i4').T], 1).astype('<i4')
    (SEPT / 'choques.bin').write_bytes(gzip.compress(C.tobytes(), 9, mtime=0))
    A = lee_('arboles.bin', 6)
    g = shapely.union_all([LineString([a, b]).buffer(1.) for a, b, *_ in o.choque] + [Polygon([Q['pylon'], Q['torreS'], Q['torreS'] + (9, 2), Q['pylon'] + (9, 2)])])
    shapely.prepare(g)
    q = shapely.contains_xy(g, A[0] / 10, A[1] / 10) & (A[3] > 0)
    A[3, q] = 0
    print('arboles quitados', int(q.sum()))
    (SEPT / 'arboles.bin').write_bytes(gzip.compress(A.astype('<i4').tobytes(), 9, mtime=0))


if __name__ == '__main__':
    principal()
