"""Edificios de la Javeriana, uno por uno: Fernando Baron, la torre de laboratorios de Ingenieria, Felix Restrepo (Ciencias), Pedro Arrupe
(Teologia) y Manuel Briceno (Ciencias Sociales).

Uso (una sola vez sobre el mapa anterior):  python3 tools/circunvalar/javeriana.py
Quita las cajas que habia en z-1.bin, lejos.bin y luces.bin (lo quitado queda aplastado: a los triangulos de la avenida los senala
cerros/cortes.bin por numero) y pone los nuevos al final. Los dibujos van en la hoja h, despues de los de hitos.py.

Plantas: Catastro y la ortofoto 2025 de Bogota (IDECA, CC BY 4.0); la de Ciencias, OpenStreetMap (ODbL). Las alturas salen de ubicar la camara
de una foto aerea del campus con nueve puntos del suelo y medir en ella 19 esquinas de techo: error de cerca de un metro.
Aqui e y n son metros al oriente de 4882000 y al norte de 2069000 (EPSG:9377), y las alturas son sobre el nivel del mar.
"""
import sys

import numpy as np
import shapely
from shapely.geometry import Polygon

import hitos
import javeriana_tex as tex
from bordes import PISTA, guarda, lee
from hitos import Obra, cruz, dentro
from luces_med import compacta
from mundo import une

G = lambda *q: Polygon([(287.25 - e, n - 369.98) for e, n in q])
P = lambda e, n: np.array([287.25 - e, n - 369.98])
OESTE, ESTE, SUR, NORTE = np.array([1., 0]), np.array([-1., 0]), np.array([0, -1.]), np.array([0, 1.])

# Lo que habia: plantas de Catastro.
VIEJO = dict(
    baron=[G((33.5, 298.1), (47.6, 295), (57.3, 292.3), (56.8, 291), (58.4, 290.6), (58.9, 287.8), (55.7, 288.6), (57.2, 287.2), (56.3, 283.6), (44.9, 287.7),
             (43, 280.3), (28.2, 284.2), (31.1, 295.5)),
           G((54, 324.1), (55.6, 323.7), (47.6, 295), (33.5, 298.1), (30.2, 299.1), (38.1, 328.1), (41, 327.4)),
           G((50, 343.3), (54, 324.1), (41, 327.5), (41.9, 330.8), (35.7, 332.4), (36.9, 336.7), (41.3, 335.5), (43.9, 345)),
           G((50, 343.3), (43.9, 345), (47.3, 357.3))],
    arrupe=[G((128.5, 295.3), (128.2, 289.9), (126.2, 290), (126.1, 286.6), (134, 286.3), (133.5, 275.8), (91.4, 277.4), (87.4, 279.3), (85, 282), (84.6, 284), (89.8, 287.5), (113, 287),
              (113, 291.5), (122, 296)),
            G((133, 275.8), (132.7, 272.5), (137.7, 272.4), (137.4, 264.3), (102, 271.9), (102.2, 273.7), (127.2, 272.8), (127.4, 276)),
            G((138.4, 294.9), (138, 286.1), (126.1, 286.6), (126.2, 290), (128.2, 289.9), (128.5, 295.3))],
    briceno=[G((197.4, 297.1), (196.3, 266.7), (197.4, 266.7), (197.4, 269.6), (202.8, 269.3), (202.6, 264.1), (198, 264.3), (197.9, 263.4), (206.2, 263.1), (205.9, 256.8), (169.7, 258.2),
               (169.7, 259.8), (162.8, 260.1), (160, 262.8), (160.1, 269.1), (185.8, 268.1), (186.7, 293.3), (190.7, 293.2), (193.1, 295.4)),
             G((163.1, 294), (162.7, 283.4), (138, 284.4), (138, 286.1), (138.4, 294.9)),
             G((163.1, 294), (168.8, 293.8), (164.4, 274.4), (162.4, 274.5), (162.7, 283.4))],
    ingenieria=[G((-5.4, 392.4), (-6, 392.4), (-2.4, 407.9), (36.5, 399.1), (40.1, 381.8))])


class J(Obra):
    def __init__(self, R, prendidas, **k):
        super().__init__(R, **k)
        self.r, self.prende = np.random.default_rng(1623), prendidas

    # Los colores lisos son los de javeriana_tex
    def liso(self, q, n, color):
        u0, v0, u1, v1 = tex.celda(color)
        self.cuadro(q, [[u0, v0], [u1, v0], [u1, v1], [u0, v1]], n, 'j_varios')

    def pano(self, a, b, y0, y1, n, color, sale=0.):
        a, b, n = self.vista(a, b, n)
        if y1 - y0 > .01 and np.hypot(*(b - a)) > .01:
            a, b = a + n * sale, b + n * sale
            self.liso([[a[0], y1, a[1]], [b[0], y1, b[1]], [b[0], y0, b[1]], [a[0], y0, a[1]]], [n[0], 0, n[1]], color)

    def tapa(self, g, y, color='baldosa', arriba=True):
        super().tapa(g, y, 'baldosa' if color == 'cubierta' else color, arriba)

    def vista(self, a, b, n):
        """a queda a la izquierda de quien mira la pared."""
        a, b, n = np.array(a, float), np.array(b, float), cruz(np.array(n, float))
        return (b, a, n) if (b - a) @ np.array([n[1], -n[0]]) < 0 else (a, b, n)

    def pared(self, a, b, y0, y1, n, capa, m=6.4, s0=0., luz=False):
        """Pared con el dibujo a su tamano real: m metros por lado."""
        a, b, n = self.vista(a, b, n)
        L = np.hypot(*(b - a))
        if L > .01 and y1 - y0 > .01:
            u0, u1, v0, v1 = s0 / m, (s0 + L) / m, (2700 - y1) / m, (2700 - y0) / m
            self.cuadro([[a[0], y1, a[1]], [b[0], y1, b[1]], [b[0], y0, b[1]], [a[0], y0, a[1]]], [[u0, v0], [u1, v0], [u1, v1], [u0, v1]], [n[0], 0, n[1]], capa, luz)

    def ventana(self, a, b, y0, y1, n):
        """Un vidrio con marco, distinto cada vez."""
        a, b, n = self.vista(a, b, n)
        i, j = self.r.integers(0, tex.VENTANAS, 2)
        u0, v0, e = i / 8 + .003, j / 8 + .003, 1 / 8 - .006
        self.cuadro([[a[0], y1, a[1]], [b[0], y1, b[1]], [b[0], y0, b[1]], [a[0], y0, a[1]]], [[u0, v0], [u0 + e, v0], [u0 + e, v0 + e], [u0, v0 + e]], [n[0], 0, n[1]],
                    'j_ventana', bool(self.prende[j, i]))

    def vanos(self, a, b, y0, y1, n, capa, huecos, borde='crema_osc'):
        """Pared con huecos de verdad. huecos: (s0, s1, y0, y1, hondo, que); que: 'ventanas:k', 'oscuro' o el nombre de un color."""
        a, b, n = self.vista(a, b, n)
        L = np.hypot(*(b - a))
        t = (b - a) / L
        Y = sorted({y0, y1, *[np.clip(v, y0, y1) for h in huecos for v in h[2:4]]})
        for c, d in zip(Y[:-1], Y[1:]):
            m, s = (c + d) / 2, 0.
            for h in sorted(h for h in huecos if h[2] < m < h[3]):
                self.pared(a + t * s, a + t * h[0], c, d, n, capa, s0=s)
                s = h[1]
            self.pared(a + t * s, b, c, d, n, capa, s0=s)
        for s0, s1, c, d, hondo, que in huecos:
            p, q, z = a + t * s0, a + t * s1, -n * hondo
            self.pano(p, p + z, c, d, t, borde)
            self.pano(q, q + z, c, d, -t, borde)
            if hondo > 1:   # una terraza se ve tambien desde la de la otra fachada
                self.pano(p, p + z, c, d, -t, borde)
                self.pano(q, q + z, c, d, t, borde)
                self.pano(p + z, q + z, c, d, -n, borde)
            for y, m in ((c, 1), (d, -1)):
                self.liso([[v[0], y, v[1]] for v in (p, q, q + z, p + z)], [0, m, 0], borde)
            if que.startswith('ventanas'):
                k = int(que[9:])
                w, e = (s1 - s0) / k, .13 * (s1 - s0) / k
                if k > 1:
                    self.pano(p + z, q + z, c, d, n, 'crema')
                for i in range(k):
                    x0, x1 = (p + t * (i * w + e), p + t * ((i + 1) * w - e)) if k > 1 else (p, q)
                    f = .14 * (d - c) if k > 1 else 0
                    self.ventana(x0 + z + n * .03, x1 + z + n * .03, c + f, d - f * .4, n)
            else:
                self.pano(p + z, q + z, c, d, n, que)

    def murete(self, g, y0, y1, color, grueso=.25, capa=None):
        """Antepecho de una cubierta, por las dos caras. Con capa, la de afuera lleva su dibujo."""
        den = g.buffer(-grueso, join_style=2)
        for a, b, n, L, va in self.lados(g):
            self.pared(a, b, y0, y1, n, capa) if capa else self.pano(a, b, y0, y1, n, color)
        for a, b, n, L, _ in self.lados(den):
            self.pano(a, b, y0, y1, -n, color)
        self.tapa(g.difference(den), y1, color)

    def bloque(self, g, y0, y1, capa, techo, antepecho=0., color='crema', salta=()):
        """Volumen con dibujo en sus paredes. salta: rumbos (vectores) de las paredes que se hacen aparte."""
        for a, b, n, L, _ in self.lados(g):
            if not any(n @ s > .94 for s in salta):
                self.pared(a, b, y0, y1, n, capa)
        if antepecho:
            self.murete(g, y1, y1 + antepecho, color, capa=capa)
        self.tapa(g, y1, techo)

    def viga(self, a, b, ancho, y0, y1, color):
        t = cruz(np.array(b) - a)
        w = np.array([-t[1], t[0]]) * ancho / 2
        self.caja(Polygon([a + w, b + w, b - w, a - w]), y0, y1, color, color, True)

    def piramide(self, g, y, h, color):
        c = np.array(g.centroid.coords[0])
        for a, b, n, L, _ in self.lados(g):
            self.liso([[a[0], y, a[1]], [b[0], y, b[1]], [c[0], y + h, c[1]], [c[0], y + h, c[1]]], [n[0], .8, n[1]], color)


# --- Teologia y Ciencias Sociales: concreto claro con ventanas hundidas ------
def tramos(o, a, b, y0, y1, n, cuerpos, filas, alto=3.3, ini=.35, fin=.35, cambia=lambda i, k: None, pilar=.75):
    """Fachada de cuerpos iguales entre machones: en cada piso, un nicho con sus ventanas."""
    L = np.hypot(*(np.array(b) - a))
    w = (L - ini - fin) / cuerpos
    H = []
    for i in range(cuerpos):
        for k in range(filas):
            h = (ini + i * w + pilar / 2, ini + (i + 1) * w - pilar / 2, y1 - 1.25 - k * alto - 2.3, y1 - 1.25 - k * alto, .55, 'ventanas:2')
            c = cambia(i, k)
            H.append(h if c is None else (*h[:2], *c) if c else None)
    o.vanos(a, b, y0, y1, n, 'j_crema', [h for h in H if h and h[2] > y0 + .3])


def arrupe(o):
    y0, y1 = 2616., 2644.
    q = [(84.7, 282.7), (85.4, 280.9), (86.8, 279.3), (89, 277.9), (92, 277), (97, 276.6), (134.6, 276), (134.6, 287.3), (129.2, 287.3), (129.2, 291), (113.5, 291), (113.5, 288.6), (91.6, 289.2), (89, 288),
         (86.6, 285.8)]
    g = G(*q)

    def sur(i, k):
        if k == 0 and i > 4:
            return y1 - 3.7, y1 - 1.1, 3., 'oscuro'        # terraza cubierta
        if k in (1, 2) and i == 4:
            return ()                                      # detras del mirador
        if i in (1, 2, 3) and k >= 5:
            return (2620.2, 2626.3, .8, 'ventanas:3') if k == 5 else ()
    for a, b, n, L, _ in o.lados(g):
        if L > 30:
            tramos(o, a, b, y0, y1, n, 7, 7, cambia=sur)
        elif n @ ESTE > .95 and L > 8:
            tramos(o, a, b, y0, y1, n, 2, 6, cambia=lambda i, k: (y1 - 3.7, y1 - 1.1, 3., 'oscuro') if k == 0 else None)
        elif L > 14:
            tramos(o, a, b, y0, y1, n, max(1, round(L / 5.3)), 6)
        else:
            o.pared(a, b, y0, y1, n, 'j_crema')
    # rendijas de la proa
    for k in range(1, 6):
        a, b = P(94, 276.84), P(95, 276.76)
        o.ventana(a + SUR * .04, b + SUR * .04, y1 - 1.6 - k * 3.3 - 1.4, y1 - 1.6 - k * 3.3, SUR)
    o.tapa(g, y1 - .9, 'baldosa')
    den = g.buffer(-.28, join_style=2)
    for a, b, n, L, _ in o.lados(den):
        o.pano(a, b, y1 - .9, y1, -n, 'crema')
    o.tapa(g.difference(den), y1, 'crema')
    # mirador que sale de la fachada, dos pisos
    e0, e1 = 119.4, 124.4
    m = G((e0, 276.4), (e1, 276.4), (e1, 275), (e0, 275))
    o.caja(m, y1 - 10.6, y1 - 4, 'crema', 'crema', True)
    o.ventana(P(121.3, 274.95), P(122.8, 274.95), y1 - 7.4, y1 - 5.8, SUR)
    # cubierta: tambor, marquesinas, muro curvo y torre
    techo = y1 - .9
    c = P(128.9, 281.6)
    circulo = lambda r: Polygon([c + r * np.array([np.cos(t), np.sin(t)]) for t in np.linspace(0, 2 * np.pi, 21)[:-1]])
    o.caja(circulo(4.2), techo, y1 + 1.1, 'crema', 'agua')
    o.murete(circulo(4.2), y1 + 1.1, y1 + 1.6, 'crema', .22)
    o.caja(G((96.7, 277.8), (113.4, 277.5), (113.4, 281.2), (96.7, 281.5)), techo + 2.5, techo + 2.7, 'blanco', 'blanco', True)
    for e in np.linspace(97, 113, 5):
        for nn in (278, 281.1):
            o.poste(P(e, nn), .3, techo, techo + 2.5, 'crema')
    o.caja(G((96.7, 281), (113.4, 280.7), (113.4, 281.2), (96.7, 281.5)), techo, techo + 1., 'crema', 'crema')
    for k in range(5):
        e = 92.6 + k * 4.15
        o.caja(G((e, 283.7), (e + 3.75, 283.7), (e + 3.75, 287.6), (e, 287.6)), techo, techo + .75, 'crema', 'blanco')
    curvo = G((112.1, 291), (112.1, 292.2), (115, 293), (117.5, 294.5), (119.7, 296.2), (121.5, 297.2), (124, 297.3), (124, 291))
    o.bloque(curvo, y0, 2646., 'j_crema', 'baldosa', .5)
    torre = G((124, 291), (129.2, 291), (129.2, 297.3), (124, 297.3))
    o.bloque(torre, y0, 2646.6, 'j_crema', 'concreto', 1.5)
    o.piramide(torre.buffer(-1.1), 2646.7, 1.5, 'entablado')
    # anexo bajo del costado sur: muro alto sobre la calle y cubierta en dientes
    anexo = G((102, 273.7), (127.4, 272.8), (127.4, 275.9), (133, 275.9), (132.7, 272.5), (137.7, 272.4), (137.4, 264.3), (102, 271.9))
    o.bloque(anexo, 2614., 2624.6, 'j_crema', 'baldosa', .7)
    for e in (111.5, 116.5, 121.5, 126.5):
        nn = 271.9 - (e - 102) * .215 + .9
        o.caja(G((e, nn), (e + 1.6, nn - .3), (e + 1.6, 272), (e, 272)), 2624.6, 2625.9, 'blanco', 'crema')
    o.bloque(G((138.4, 294.9), (138, 286.1), (134.6, 286.3), (134.6, 287.3), (129.2, 287.3), (129.2, 295.3)), 2618., 2625., 'j_crema', 'baldosa', .8)


def briceno(o):
    y0, y1 = 2619., 2653.
    losa = G((159.2, 268.8), (159.2, 262), (161.3, 262), (161.3, 258.4), (168.5, 258.4), (168.5, 256.9), (206, 256.9), (206, 263.4), (187.6, 263.4), (187.6, 268.8))
    for a, b, n, L, _ in o.lados(losa):
        if L > 30:   # frente sur: un cuerpo de cuatro rendijas y siete de dos ventanas
            H = [(.55 + i * .95, .55 + i * .95 + .62, y1 - 1.25 - k * 3.3 - 2.3, y1 - 1.25 - k * 3.3, .5, 'ventanas:1') for k in range(9) for i in range(4)]
            w = (L - 4.5) / 7
            H += [(4.5 + i * w + .4, 4.5 + (i + 1) * w - .4, y1 - 1.25 - k * 3.3 - 2.3, y1 - 1.25 - k * 3.3, .55, 'ventanas:2') for k in range(9) for i in range(7)]
            o.vanos(a, b, y0, y1, n, 'j_crema', H)
        elif n @ SUR > .95 and 7 < L < 8:   # muro ciego con una ventana por piso junto a la esquina
            o.vanos(a, b, y0, y1, n, 'j_crema', [(L - 1.7, L - .5, y1 - 1.6 - k * 3.3 - 2., y1 - 1.6 - k * 3.3, .3, 'ventanas:1') for k in range(9)])
        elif n @ NORTE > .95 and L > 20:
            tramos(o, a, b, y0, y1, n, 5, 8)
        elif n @ ESTE > .95 and L > 5:
            o.vanos(a, b, y0, y1, n, 'j_crema', [(2.4, 4.1, y1 - 1.6 - k * 3.3 - 1.9, y1 - 1.6 - k * 3.3, .3, 'ventanas:1') for k in range(9)])
        else:
            o.pared(a, b, y0, y1, n, 'j_crema')
    techo = y1 - .9
    o.tapa(losa, techo, 'prado')
    den = losa.buffer(-.28, join_style=2)
    for a, b, n, L, _ in o.lados(den):
        o.pano(a, b, techo, y1, -n, 'crema')
    o.tapa(losa.difference(den), y1, 'crema')
    # techo verde: entablados azules y claraboyas en grupos de tres
    for e0, e1, n0, n1 in ((164, 168.7, 265.7, 268), (172, 175, 265.7, 268.1), (178.3, 182.3, 265.7, 268.1), (171.8, 176.9, 257.4, 259.7), (183, 187.2, 257.4, 259.7), (192.1, 196.6, 257.4, 261.2)):
        o.tapa(G((e0, n0), (e1, n0), (e1, n1), (e0, n1)), techo + .06, 'entablado')
    c = P(203.2, 260)
    o.tapa(Polygon([c + 2 * np.array([np.cos(t), np.sin(t)]) for t in np.linspace(0, 2 * np.pi, 17)[:-1]]), techo + .06, 'entablado')
    for k in range(12):
        e = 165 + k * 1.52 + k // 3 * .55
        o.caja(G((e, 261.7), (e + 1.35, 261.7), (e + 1.35, 263.7), (e, 263.7)), techo, techo + 1.25, 'crema', 'blanco')
        o.pano(P(e + .15, 261.66), P(e + 1.2, 261.66), techo + .3, techo + 1.05, SUR, 'agua')
    # nucleo, puente y torre de la escalera
    o.bloque(G((187.6, 263.2), (192.9, 263.2), (192.9, 270.3), (187.6, 270.3)), 2645., 2655.2, 'j_crema', 'agua', .5)
    o.bloque(G((192.9, 263.4), (198.1, 263.4), (198.1, 270.3), (192.9, 270.3)), 2620., 2653.2, 'j_crema', 'baldosa', .4)
    torre = G((198.1, 263.9), (203.4, 263.9), (203.4, 269.8), (198.1, 269.8))
    o.bloque(torre, 2620., 2655.6, 'j_crema', 'concreto', 1.5)
    o.piramide(torre.buffer(-1.1), 2655.7, 1.5, 'entablado')
    # ala norte
    ala = G((185.9, 268.8), (192.9, 268.8), (192.9, 270.3), (196.9, 270.3), (196.9, 298.2), (192.9, 298.2), (192.9, 294), (185.9, 294))
    y2 = 2652.
    for a, b, n, L, _ in o.lados(ala):
        if L > 20:
            tramos(o, a, b, 2621., y2, n, max(1, round(L / 4.9)), 8)
        else:
            o.pared(a, b, 2621., y2, n, 'j_crema')
    o.tapa(ala, y2 - .9, 'baldosa')
    den = ala.buffer(-.28, join_style=2)
    for a, b, n, L, _ in o.lados(den):
        o.pano(a, b, y2 - .9, y2, -n, 'crema')
    o.tapa(ala.difference(den), y2, 'crema')
    for k in range(4):
        nn = 273.3 + k * 5.1
        o.caja(G((187.6, nn), (192.3, nn), (192.3, nn + 4.8), (187.6, nn + 4.8)), y2 - .9, y2 - .1, 'crema', 'entablado')
    # auditorio bajo, hacia Teologia
    sala = G((163.1, 295), (138.6, 295.4), (138.2, 285), (163, 284.4), (162.9, 274.6), (164.8, 274.4), (168.9, 295))
    for a, b, n, L, _ in o.lados(sala):
        tramos(o, a, b, 2618., 2634., n, max(1, round(L / 5.5)), 3) if L > 18 else o.pared(a, b, 2618., 2634., n, 'j_crema')
    o.murete(sala, 2634., 2634.8, 'crema')
    o.tapa(sala, 2634., 'baldosa')
    for k in range(5):
        e = 139.2 + k * 4.8
        o.caja(G((e, 288.2), (e + 4.5, 288.1), (e + 4.5, 294.6), (e, 294.7)), 2634., 2634.7, 'crema', 'concreto')


# --- Baron: bandejas de concreto, ventana corrida y techo en boveda ----------
def bandejas(o, a, b, n, yb, filas, alto, bahias, columna=1.0, vuelo=.65, color='blanco'):
    """Antepechos corridos que salen del vidrio, partidos por columnas oscuras. bahias: fracciones del largo."""
    a, b, n = o.vista(a, b, n)
    L = np.hypot(*(b - a))
    t = (b - a) / L
    c = np.r_[0, np.cumsum(bahias) / np.sum(bahias)] * L
    for s0, s1 in zip(c[:-1], c[1:]):
        s0, s1 = s0 + (columna / 2 if s0 else 0), s1 - (columna / 2 if s1 < L - .01 else 0)
        p, q = a + t * s0, a + t * s1
        for k in range(filas):
            y = yb + k * alto
            z = -n * vuelo
            o.pano(p, q, y - .35, y + 1., n, color)
            for d, m in ((y - .35, -1), (y + 1., 1)):
                o.liso([[v[0], d, v[1]] for v in (p, q, q + z, p + z)], [0, m, 0], 'concreto')
            for v, m in ((p, -t), (q, t)):
                o.pano(v, v + z, y - .35, y + 1., m, 'concreto')
            u = k * .37 + s0 / 12
            o.muro(p + z, q + z, y + 1., y + alto - .35, n, 'j_cinta', 12., alto - 1.35, u, y + (alto - 1.35) * (1 + k * 3 % 8) + 1.)
    o.liso([[v[0], yb + filas * alto - .35, v[1]] for v in (a, b, b - n * vuelo, a - n * vuelo)], [0, -1, 0], 'concreto_osc')
    for s in c[1:-1]:
        p, q, z = a + t * (s - columna / 2), a + t * (s + columna / 2), -n * vuelo
        o.pano(p, q, yb - 8, yb + filas * alto - .35, n, 'concreto_osc', -.25)
        for v, m in ((p, -t), (q, t)):
            o.pano(v - n * .25, v + z, yb - 8, yb + filas * alto - .35, m, 'concreto_osc')


def baron(o):
    F, yb, base = 3.3, 2614.2, 2603.
    SE, NE, NO, SO = P(47.6, 295), P(54, 325), P(38.1, 328.1), P(30.2, 299.1)
    cuerpo = Polygon([SE, NE, NO, SO])
    ye = yb + 6 * F - .35   # terraza del ultimo piso
    for a, b, n, L, _ in o.lados(cuerpo):
        if L > 25:
            este = n @ ESTE > .8
            bandejas(o, a, b, n, yb, 6, F, (.27, .27, .27, .17) if not este else (.17, .27, .27, .27))
            o.pano(a - n * 2.2, b - n * 2.2, base, yb - .35, n, 'oscuro')       # primer piso hundido
            o.liso([[v[0], yb - .35, v[1]] for v in (a, b, b - n * 2.3, a - n * 2.3)], [0, -1, 0], 'concreto_osc')
            o.pano(a, b, ye, ye + .75, n, 'concreto')
            o.pano(a, b, ye, ye + .75, -n, 'concreto', .25)
            o.liso([[v[0], ye + .75, v[1]] for v in (a, b, b - n * .25, a - n * .25)], [0, 1, 0], 'concreto')
        else:
            o.pared(a, b, base, ye, n, 'j_concreto')
            o.pared(a, b, base, ye, -n, 'j_concreto')   # se ve por dentro desde las ventanas corridas
    o.tapa(cuerpo, ye, 'baldosa')
    # ultimo piso, retirado al oriente bajo una pergola de concreto
    t, w = cruz(NE - SE), cruz(SO - SE)
    A, B = SE + w * 3.2, NE + w * 3.2
    o.muro(A, B, ye + 1., 2637.4, -w, 'j_cinta', 12., 2.3, .1, 2637.4)
    o.pano(A, B, ye, ye + 1., -w, 'concreto')
    C, D = SO - w * .3, NO - w * .3
    o.muro(C, D, ye + .9, 2637.2, w, 'j_cinta', 12., 2.3, .6, 2637.2)
    o.pano(C, D, ye, ye + .9, w, 'concreto')
    for s in (.3, 2.9):
        o.viga(SE + w * s, NE + w * s, .35, 2635.6, 2636., 'concreto')
    for s in np.linspace(.4, np.hypot(*(NE - SE)) - .4, 19):
        o.viga(SE + t * s + w * .3, SE + t * s + w * 3.1, .3, 2635.65, 2635.95, 'concreto')
    for s in np.linspace(.4, np.hypot(*(NE - SE)) - .4, 5):
        o.poste(SE + t * s + w * .35, .4, ye, 2635.6, 'concreto', t)
    # boveda: del alero oriental sube, pasa el eje y baja al occidente
    largo = np.hypot(*(NE - SE))
    ancho = np.hypot(*(SO - SE))
    x = np.linspace(2.5, ancho + 1.6, 11)
    k = (x - x[0]) / (x[-1] - x[0])
    y = 2637.5 + 2.6 * np.sin(np.pi * np.clip(k, 0, 1) ** .85) - .4 * k
    for x0, x1, y0, y1 in zip(x[:-1], x[1:], y[:-1], y[1:]):
        q = [SE + w * x0 - t * .8, SE + w * x0 + t * (largo + .4), SE + w * x1 + t * (largo + .4), SE + w * x1 - t * .8]
        h = [y0, y0, y1, y1]
        nn = np.array([-(y1 - y0) * w[0], x1 - x0, -(y1 - y0) * w[1]])
        o.cuadro([[c[0], z, c[1]] for c, z in zip(q, h)], [[0, x0 / 6], [largo / 6, x0 / 6], [largo / 6, x1 / 6], [0, x1 / 6]], nn, 'j_lamina')
        o.liso([[c[0], z - .3, c[1]] for c, z in zip(q, h)], -nn, 'concreto')
        for i, j, m in ((0, 3, -t), (1, 2, t)):   # timpano
            o.liso([[q[i][0], h[i], q[i][1]], [q[j][0], h[j], q[j][1]], [q[j][0], h[j] - .3, q[j][1]], [q[i][0], h[i] - .3, q[i][1]]], [m[0], 0, m[1]], 'blanco')
            if 3.2 <= x0 or x1 > 3.2:
                r0, r1 = q[i] - m * (.8 if i == 0 else .4), q[j] - m * (.8 if i == 0 else .4)
                for m in (m, -m):
                    o.liso([[r0[0], h[i] - .3, r0[1]], [r1[0], h[j] - .3, r1[1]], [r1[0], ye, r1[1]], [r0[0], ye, r0[1]]], [m[0], 0, m[1]], 'concreto')
    for s, y_, m in ((x[0], y[0], -w), (x[-1], y[-1], w)):
        o.pano(SE + w * s - t * .8, SE + w * s + t * (largo + .4), y_ - .3, y_, m, 'blanco')
    # ala norte, en cuna
    norte = Polygon([P(54, 324.2), P(50, 343.3), P(43.9, 345), P(41, 327.5)])
    y1 = 2635.
    for a, b, n, L, _ in o.lados(norte):
        if n @ ESTE > .8 or n @ OESTE > .8:
            bandejas(o, a, b, n, y1 - 7 * F + .35, 7, F, (1,), color='concreto')
            o.pared(a, b, base, y1 - 7 * F, n, 'j_concreto')
        else:
            o.pared(a, b, base, y1, n, 'j_concreto')
            o.pared(a, b, base, y1, -n, 'j_concreto')
    o.tapa(norte, y1, 'concreto')
    o.murete(norte, y1, y1 + .6, 'concreto')
    o.bloque(Polygon([P(50, 343.3), P(43.9, 345), P(47.3, 357.3)]), base, 2613.6, 'j_concreto', 'baldosa', .9, 'concreto')
    # torres de escalera
    to, ta = cruz(P(54, 325) - P(47.6, 295)), cruz(P(54, 325) - P(38.1, 328.1))   # al norte y al oriente

    def torre(c, l, an, alto_, ventanas=None, abierta=1.4):
        c = P(*c)
        g = Polygon([c + ta * an / 2 + to * l / 2, c + ta * an / 2 - to * l / 2, c - ta * an / 2 - to * l / 2, c - ta * an / 2 + to * l / 2])
        for a, b, n, L, _ in o.lados(g):
            if ventanas is not None and n @ ventanas > .8:
                o.vanos(a, b, base, alto_, n, 'j_concreto', [(L * .38, L * .38 + 1.1, z, z + 1.3, .4, 'oscuro') for z in np.arange(2611.5, alto_ - 5, F)], 'concreto')
            else:
                o.pared(a, b, base, alto_, n, 'j_concreto')
        o.murete(g, alto_ - .01, alto_ + abierta, 'concreto', .3, 'j_concreto')
        o.tapa(g, alto_, 'concreto_osc')
    torre((51.9, 330.8), 5.2, 5.6, 2637.1, NORTE)
    torre((38.9, 334), 4.6, 6.4, 2637.6, None)
    torre((54.1, 290.9), 4., 7., 2636.8, SUR)
    torre((52.1, 286.9), 3.6, 4.7, 2630.4, NORTE, .8)
    torre((54, 283.7), 1.9, 2.9, 2624.5, None, .8)
    # enlace y bloque sur, con su techo inclinado
    o.bloque(Polygon([P(30.8, 299), P(50.6, 293.9), P(49.8, 290.9), P(30, 296)]), base, 2634., 'j_concreto', 'baldosa', .5, 'concreto')
    q = [P(28.2, 284.2), P(43, 280.3), P(46.4, 292.6), P(31.6, 296.5)]
    sur = Polygon(q)
    for a, b, n, L, _ in o.lados(sur):
        H = [(L * f, L * f + 1.5, z, z + 1.5, .5, 'oscuro') for f in (.14, .34) for z in np.arange(2612.5, 2630, F)] if n @ SUR > .8 else []
        o.vanos(a, b, base, 2632.4, n, 'j_concreto', H, 'concreto')
        o.pano(a, b, 2632.4, 2633., n, 'blanco', .12)
        o.muro(a, b, 2633., 2635.2, n, 'j_cinta', 12., 2.2, .3, 2635.2, sale=-.35)
        o.liso([[v[0], 2633., v[1]] for v in (a + n * .12, b + n * .12, b - n * .35, a - n * .35)], [0, 1, 0], 'blanco')
    ancho_ = cruz(q[1] - q[0])
    alero = Polygon([q[0] - ancho_ * .7 - to * .9, q[1] + ancho_ * .7 - to * .9, q[2] + ancho_ * .7 + to * .2, q[3] - ancho_ * .7 + to * .2])
    c = np.array(alero.exterior.coords)[:4]
    h = [2636.7, 2635.4, 2635.4, 2636.7]
    d = np.hypot(*(c[1] - c[0])), np.hypot(*(c[2] - c[1]))
    if abs(np.linalg.norm(c[0] - (q[0] - ancho_ * .7 - to * .9))) > .1:
        h = [h[int(np.argmin([np.linalg.norm(v - r) for r in (q[0], q[1], q[2], q[3])]))] for v in c]
    o.cuadro([[v[0], z, v[1]] for v, z in zip(c, h)], [[0, 0], [0, d[0] / 6], [d[1] / 6, d[0] / 6], [d[1] / 6, 0]], [0, 1, 0], 'j_lamina')
    o.liso([[v[0], z - .5, v[1]] for v, z in zip(c, h)], [0, -1, 0], 'blanco')
    centro = c.mean(0)
    for i in range(4):
        j = (i + 1) % 4
        m = (c[i] + c[j]) / 2 - centro
        o.liso([[c[i][0], h[i], c[i][1]], [c[j][0], h[j], c[j][1]], [c[j][0], h[j] - .5, c[j][1]], [c[i][0], h[i] - .5, c[i][1]]], [m[0], 0, m[1]], 'blanco')


# --- Torre de laboratorios de Ingenieria: aletas y vigas de acero bronce -----
def ingenieria(o):
    g = G((-5.35, 392.4), (-1.85, 407.8), (36.45, 399.1), (40.05, 381.8))
    y0, y1, F = 2596., 2672., 4.5
    alto = y1 - 6.2             # piso de la terraza
    niveles = [alto - k * F for k in range(13)] + [2606.2, 2601.]
    ciego = 7                   # el piso tecnico, sin ventanas
    fondo = .75
    vid = g.buffer(-fondo, join_style=2)
    for a, b, n, L, _ in o.lados(vid):
        for k in range(12):
            y = niveles[k]
            if k == ciego:
                o.pared(a, b, y - F, y, n, 'j_persiana', 6., luz=False)
            else:
                M = max(1, round(L / 1.45))
                o.muro(a, b, y - F, y, n, 'j_ingenieria', L / M * 10, F, (k * 3 % 10) / 10, y + F * (k * 5 % 8))
        o.muro(a, b, 2601., niveles[12], n, 'j_ingenieria', 14.5, 5.4, .3, niveles[12])
        o.pano(a, b, y0, 2601., n, 'oscuro')
    for a, b, n, L, _ in o.lados(g):
        t = (b - a) / L
        z = -n * fondo
        for y in niveles:       # viga de cada piso: frente, y las caras que se ven de abajo y de arriba
            o.pano(a, b, y - .5, y + .35, n, 'bronce', -.12)
            for d, m in ((y - .5, -1), (y + .35, 1)):
                o.liso([[v[0], d, v[1]] for v in (a - n * .12, b - n * .12, b + z, a + z)], [0, m, 0], 'bronce_osc')
        o.pano(a, b, y1 - .9, y1, n, 'bronce')
        o.pano(a, b, y1 - .9, y1, -n, 'bronce', .5)
        for d, m in ((y1 - .9, -1), (y1, 1)):
            o.liso([[v[0], d, v[1]] for v in (a, b, b - n * .5, a - n * .5)], [0, m, 0], 'bronce')
        o.pano(a, b, niveles[ciego] - F + .35, niveles[ciego] - .5, n, 'bronce_osc', -.3)
        o.pared(a - n * .12, b - n * .12, niveles[ciego] - F + .35, niveles[ciego] - .5, n, 'j_persiana', 6.)
        # aletas de arriba a abajo
        M = max(1, round((L - 1.4) / 1.45))
        for i in range(M + 1):
            c = a + t * (.7 + (L - 1.4) * i / M)
            w = .12
            o.pano(c - t * w, c + t * w, 2601., y1 - .9, n, 'bronce')
            for s, m in ((-w, -t), (w, t)):
                o.pano(c + t * s, c + t * s + z, 2601., y1 - .9, m, 'bronce_osc')
            o.pano(c - t * w, c + t * w, alto + .35, y1 - .9, -n, 'bronce', fondo)
        # columna maciza de cada esquina
        for p, s in ((a, 1), (b, -1)):
            o.pano(p, p + t * .6 * s, y0, y1 - .9, n, 'bronce')
            o.pano(p + t * .6 * s, p + t * .6 * s + z, y0, y1 - .9, t * s, 'bronce_osc')
    techo = y1 - 3.2
    o.tapa(vid, alto + .36, 'baldosa')
    # cuartos y paneles solares sobre la mitad oriental; la terraza queda al occidente
    mitad = G((12, 386), (14.8, 407), (45, 400), (45, 378)).intersection(vid.buffer(-.4))
    o.caja(mitad, alto + .36, techo, 'baldosa', 'concreto')
    o.tapa(G((13.6, 389.3), (15.8, 402.6), (25, 400.5), (22.8, 387.2)).intersection(mitad), techo + .12, 'solar')
    o.caja(G((29, 387.5), (30.4, 396.5), (34, 395.6), (35, 386.2)).intersection(mitad), techo, techo + 1.6, 'concreto', 'baldosa')
    # atrio de vidrio entre la torre y el edificio de ladrillo
    at = G((11, 388.3), (39.8, 381.6), (41.8, 369.8), (28.7, 366.5), (12, 371.2)).difference(g)
    at = max(getattr(at, 'geoms', [at]), key=lambda q: q.area)
    o.caja(at, y0, 2616., 'bronce_osc', 'entablado')
    for f in np.arange(13, 41, 2.):
        q = G((f, 366), (f + .16, 366), (f + 2.6, 389.5), (f + 2.44, 389.5)).intersection(at.buffer(-.1))
        if q.area > .5:
            o.tapa(max(getattr(q, 'geoms', [q]), key=lambda v: v.area), 2616.06, 'agua')


# --- Ciencias: caja de vidrio dentro de una piel de laminas de cobre ---------
def ciencias(o):
    g = G((-16.9, 716), (-9.2, 737.1), (41.2, 718.2), (33.7, 697.2))
    piel = g.buffer(.9, join_style=2)
    F, y0 = 4.57, 2606.6
    y1 = y0 + 11.5 * F
    for a, b, n, L, _ in o.lados(g.buffer(-.5, join_style=2)):
        a, b, n = o.vista(a, b, n)
        largo = L > 40
        zonas = [(0, .035, 0), (.035, .2, 1), (.2, .37, 0), (.37, .85, 1), (.85, 1, 0)] if largo else [(0, .2, 0), (.2, .8, 1), (.8, 1, 0)]
        if n @ NORTE > .3 and largo:
            zonas = [(1 - q, 1 - p, v) for p, q, v in zonas]
        for p, q, v in zonas:
            c, d = a + (b - a) * p, a + (b - a) * q
            if v:
                o.muro(c, d, y0 + F * .5, y1 - F, n, 'j_ciencias', 12., F, p * 3.1, y1 - F)
                o.pano(c, d, y1 - F, y1 - 1.6, n, 'oscuro')
                o.pano(c, d, y0, y0 + F * .5, n, 'oscuro')
            else:
                o.pano(c, d, y0, y1 - 1.6, n, 'oscuro')
    for arriba in (False, True):
        o.tapa(g, y0, 'cobre_osc', arriba)
        o.tapa(g, y1 - 1.6, 'baldosa' if arriba else 'cobre_osc', arriba)
    paso = F / 4
    filas = int((y1 + .5 - y0) / paso)
    for a, b, n, L, _ in o.lados(piel):
        t = (b - a) / L
        M = round(L / 2.05)
        visto = n @ np.array([-.6, -.8]) > -.1      # los costados que se ven desde la avenida
        for k in range(filas):
            y = y0 - .3 + k * paso
            if not visto:
                o.pano(a, b, y, y + .62, n, 'cobre' if k % 2 else 'cobre_claro')
                continue
            for i in range(M):
                sale = (i + k) % 2
                p, q = a + t * L * i / M - n * (.0 if sale else .5), a + t * L * (i + 1) / M - n * (.0 if sale else .5)
                o.pano(p, q, y, y + .62, n, 'cobre_claro' if sale else 'cobre')
                if sale:
                    for v, m in ((p, -t), (q, t)):
                        o.pano(v, v - n * .5, y, y + .62, m, 'cobre_osc')
                    for d, m in ((y, -1), (y + .62, 1)):
                        o.liso([[v[0], d, v[1]] for v in (p, q, q - n * .5, p - n * .5)], [0, m, 0], 'cobre')
        for k in range(filas):      # la piel se ve por dentro en las esquinas, y arriba, donde no hay edificio detras
            y = y0 - .3 + k * paso
            for p, q in ((a, b),) if k > filas - 6 else ((a, a + t * 4.1), (b - t * 4.1, b)):
                o.pano(p, q, y, y + .62, -n, 'cobre_osc', .5)
                if not visto:
                    for d, m in ((y, -1), (y + .62, 1)):
                        o.liso([[v[0], d, v[1]] for v in (p, q, q - n * .5, p - n * .5)], [0, m, 0], 'cobre')
        for i in range(0, M + 1, 2):                # montantes que cargan la piel
            c = a + t * L * i / M - n * .56
            o.pano(c - t * .06, c + t * .06, y0, y1 + .2, n, 'oscuro')
            o.pano(c - t * .06, c + t * .06, y1 - 4 if 1 < i < M - 1 else y0, y1 + .2, -n, 'oscuro')
    # cubierta tecnica: ductos, cuartos y paneles solares
    e, m = cruz(P(41.2, 718.2) - P(-9.2, 737.1)), cruz(P(-9.2, 737.1) - P(-16.9, 716))
    O = P(-16.9, 716)
    R = lambda s0, s1, d0, d1: Polygon([O + e * s0 + m * d0, O + e * s1 + m * d0, O + e * s1 + m * d1, O + e * s0 + m * d1])
    z = y1 - 1.6
    o.caja(R(24, 38, 6, 13), z, z + 1.9, 'concreto', 'blanco')
    o.caja(R(43, 48, 9, 20), z, z + 2.4, 'concreto', 'baldosa')
    o.tapa(R(11, 17, 5, 20), z + .5, 'solar')
    o.tapa(R(41, 48, 2, 7), z + .5, 'solar')
    for s, d, h in ((4, 6, 3.6), (6, 14, 3), (9, 5, 4.2), (22, 4, 3.6), (27, 4.5, 4.4), (31, 16, 3.4), (39, 5, 3.8)):
        o.poste(O + e * s + m * d, .55, z, z + h, 'blanco', e)
    # nucleos de concreto que lo levantan del suelo y la plataforma
    for s0, s1 in ((11.5, 20), (43.5, 51)):
        o.bloque(R(s0, s1, 1.5, 20), 2590., y0, 'j_concreto', 'concreto')
    o.caja(g.buffer(1.5, join_style=2), 2588., 2602.4, 'cobre_claro', 'baldosa')


CERCA, LEJOS = (arrupe, briceno, baron), (ingenieria, ciencias)


def quita(m, zonas, vale):
    """Marca los triangulos de la malla que caen dentro de las plantas viejas."""
    k = np.zeros(len(m['f']), bool)
    for g in zonas:
        k |= dentro(m, g)
    return k & vale


def principal():
    R = hitos.dibujos()
    if sys.argv[1:] == ['dibujos']:
        return
    luz = tex.ventanas()[1].astype(float).sum(2)
    c = luz.shape[0] // 8
    prendidas = luz.reshape(8, c, 8, c).mean((1, 3)) > 60
    M = {n: lee(PISTA / f'{n}.bin') for n in ('z-1', 'lejos', 'luces')}
    campus = [shapely.union_all(VIEJO[n]).buffer(2.5) for n in ('baron', 'arrupe', 'briceno')]
    torre = [g.buffer(1.) for g in VIEJO['ingenieria']]
    n = dict.fromkeys(M, 0)
    for f, zonas in (('z-1', campus), ('lejos', torre)):
        for m in M[f]:
            if m['k'] in 'ab' and m['t'] in ('medio', 'lejos'):
                capa = np.array(R[m['k']])[m['l'][m['f'][:, 0]]]
                k = quita(m, zonas, ~np.isin(capa, ['concreto_muro', 'piedra']))
                n[f] += int(k.sum())
                m['f'][k] = m['f'][k][:, :1]
    for m in M['luces']:
        capa = np.array(R['l'])[m['l'][m['f'][:, 0]]].astype(str)
        k = quita(m, [g.buffer(.6) for g in campus + torre], np.char.startswith(capa, 'luz_f') | np.char.startswith(capa, 'luz_ciu') | np.char.startswith(capa, 'luz_med'))
        n['luces'] += int(k.sum())
        compacta(m, ~k)
    M['luces'] = [m for m in M['luces'] if len(m['f'])]
    print('quitados', n)
    cerca, lejos = J(R, prendidas, tipo='medio', afuera=.06), J(R, prendidas, afuera=.12)
    for o, L in ((cerca, CERCA), (lejos, LEJOS)):
        for f in L:
            antes = sum(map(len, o.w.caras.values()))
            f(o)
            print(f.__name__, 'triangulos', 2 * (sum(map(len, o.w.caras.values())) - antes))
    for f, malla in cerca.w.mallas().items():
        M[f] = une(M[f] if f in M else lee(PISTA / f'{f}.bin'), malla)
    M['lejos'] = une(M['lejos'], [m for x in lejos.w.mallas().values() for m in x])
    M['luces'] = une(M['luces'], [dict(m, k='l', t=M['luces'][0]['t']) for o in (cerca, lejos) for x in o.l.mallas().values() for m in x])
    for f, L in M.items():
        for m in L:
            if m['l'].dtype != np.uint8 and m['l'].max() < 256:
                m['l'] = m['l'].astype(np.int64)
        guarda(PISTA / f'{f}.bin', L)


if __name__ == '__main__':
    principal()
