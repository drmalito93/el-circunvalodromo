"""Segunda parte de las casas de la via a Patios, entre los metros 3578 y 4222, segun fotos cada 24 m: cerca con palmas, locales de toldo, quiosco
redondo de palma, porton de piedra, tiendas, ferreteria, muros con grafiti, talleres, casa de balcones y casetas.

Uso, desde codigo/, una sola vez, despues de negocios.py vias.json:  python3 tools/circunvalar/portones.py vias.json
                    python3 tools/circunvalar/portones.py firmas       (dibuja antes los grafitis y la piedra rosada; se puede repetir)
Quita ademas las torres y manzanas lisas de la ciudad de fondo a menos de 250 m de esta via, que salian como cajas de cuadros junto a la calzada.
"""
import collections
import gzip
import json
import re
import struct
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy.ndimage import binary_dilation, binary_erosion, gaussian_filter
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from scipy.spatial import cKDTree

import patios
import ronda
from bordes import JS, Piezas, guarda, lee
from mundo import CERROS, hojas, une
from negocios import UP, Casa, cuatroaguas, entramado, junta, lugar, palma, yuca
from piedras import Puesto

# de, a, distancias al eje (negativas al lado D): casas que salen enteras
CASAS = [(3578, 3790, -22, -4.6), (3856, 3902, -52, -4.6), (4128, 4226, -22, -4.6), (3594, 3624, 4.6, 24), (3664, 3768, 4.6, 27), (3856, 3902, 4.6, 26), (3954, 4112, 4.6, 24), (4112, 4226, 4.6, 24)]
MUROS = [(3786, 3990, -9.5, -4.6), (3954, 4112, -9.5, -4.6)]   # los muros y rejas viejos de este costado, por textura
PUENTE = []
ANCHO = 60   # hasta que distancia del eje se buscan casas
CERCADO = False   # con True tambien salen las cercas de postes de CASAS
PELADO = [(3626, 3668, 4.6, 42), (3990, 4060, 4.6, 12)]   # potrero sin arboles
PLANOS = [(3578, 3790, 'D', 9., 15.), (4180, 4226, 'D', 9., 14.), (3868, 3884, 'D', 10., 15.), (3960, 3980, 'D', 9., 14.), (3594, 3622, 'I', 10., 16.), (3666, 3764, 'I', 12., 20.), (3956, 4112, 'I', 12., 20.), (3862, 3900, 'I', 9., 18., 9), (4112, 4150, 'I', 6., 15., 9), (4150, 4180, 'I', 12., 22., 12), (4180, 4194, 'I', 3.6, 12., 12), (4194, 4224, 'I', 13., 22., 12)]
PISOS = [(3622, 3772, 'D', 6., 'concreto'), (3866, 3886, 'D', 10., 'destapado'), (3961, 3979, 'D', 8., 'lad_osc'), (4180, 4226, 'D', 5., 'concreto'), (3594, 3622, 'I', 4., 'concreto'), (3700, 3764, 'I', 6., 'concreto'),
         (3956, 4112, 'I', 4., 'concreto'), (4154, 4180, 'I', 4., 'concreto'), (4196, 4224, 'I', 4., 'concreto')]


matas = []   # x, y, z, alto, ancho, clase


class Lote(Casa):
    def lamina(self, capa, x0, x1, y0, y1, z=0., mide=None, uv=None, dos=True):
        """Hoja calada (reja, malla, grafiti): mide = metros que cubre una repeticion a lo ancho y a lo alto; uv = recorte fijo."""
        q = np.array([self.p(x0, y0, z), self.p(x1, y0, z), self.p(x1, y1, z), self.p(x0, y1, z)])
        a, b, c, d = uv or (0, (x1 - x0) / mide[0], (y1 - y0) / mide[1], 0)
        for g in ((1, -1) if dos else (1,)):
            self.Z.cara(q, [[a, c], [b, c], [b, d], [a, d]], -self.w * g, capa, 'cerca')

    def cerca(self, x0, x1, alto, z=0., capa='malla', postes='blanco', base=0., mide=(2., 2.), clase=1):
        self.lamina(capa, x0, x1, base, base + alto, z, mide)
        for x in np.linspace(x0, x1, max(2, int(round((x1 - x0) / 2.4)) + 1)):
            self.viga((x, -.3, z), (x, base + alto + .05, z), .08, postes)
        self.Z.choque(np.array([self.p(x0, 0, z), self.p(x1, 0, z)]), base + alto, clase)

    def listones(self, x0, x1, alto, z, piel):
        for y in np.arange(.15, alto, .17):
            self.caja(x0, x1, y, y + .11, z - .02, z + .02, piel, piel, 'cerca')
        for x in np.linspace(x0, x1, 3):
            self.viga((x, -.4, z + .06), (x, alto + .1, z + .06), .09, 'gris')
        self.Z.choque(np.array([self.p(x0, 0, z), self.p(x1, 0, z)]), alto, 1)

    def grafiti(self, x0, x1, y0, y1, n, z=0.):
        """Una de las ocho firmas propias de la capa `firmas`: dos por fila."""
        u, v = n % 2 / 2, n % 8 // 2 / 4
        self.lamina('firmas', x0, x1, y0, y1, z - .05, uv=(u + .005, u + .495, v + .245, v + .005), dos=False)

    def rayado(self, x0, x1, z0, z1, y0, y1, a, b, ancho=.35, fleco=.28):
        """Toldo de rayas."""
        X = np.linspace(x0, x1, max(2, int((x1 - x0) / ancho)))
        for i, (p, q) in enumerate(zip(X, X[1:])):
            k = a if i % 2 else b
            self.cara([(p, y0, z0), (q, y0, z0), (q, y1, z1), (p, y1, z1)], (0, 1, -.2), k)
            self.cara([(p, y0 - .04, z0), (q, y0 - .04, z0), (q, y1 - .04, z1), (p, y1 - .04, z1)], (0, -1, .2), k)
            self.cara([(p, y0 - fleco, z0), (q, y0 - fleco, z0), (q, y0, z0), (p, y0, z0)], (0, 0, -1), k, dos=True)

    def aviso(self, x0, x1, y0, y1, fondo, z=0., franja=None):
        """Aviso sin nombre: fondo liso y una franja."""
        self.caja(x0, x1, y0, y1, z - .16, z - .04, fondo, tipo='cerca')
        if franja:
            m, h = (x1 - x0) * .14, (y1 - y0)
            self.pano(x0 + m, x1 - m, y0 + h * .38, y1 - h * .3, franja, z - .16, .02)
            self.pano(x0 + m * 1.8, x1 - m * 1.8, y0 + h * .14, y0 + h * .24, franja, z - .16, .02)

    def poste(self, x, z, alto, piel='i_qpiedra', g=.3):
        self.caja(x - g, x + g, -.6, alto, z - g, z + g, piel)

    def cono(self, x, z, r, y0, y1, g):
        """Techo redondo de palma con flecos."""
        n = 14
        t = np.linspace(0, 2 * np.pi, n + 1)
        P = [(x + r * np.cos(a), z + r * np.sin(a)) for a in t]
        for i, ((a, b), (c, d)) in enumerate(zip(P, P[1:])):
            m = (np.cos((t[i] + t[i + 1]) / 2), 0, np.sin((t[i] + t[i + 1]) / 2))
            self.cara([(a, y0, b), (c, y0, d), (x + .01, y1, z), (x, y1, z)], (m[0], 1, m[2]), 'palma')
            self.cara([(a, y0 - .1, b), (c, y0 - .1, d), (x + .01, y1 - .1, z), (x, y1 - .1, z)], (-m[0], -1, -m[2]), 'madera')
            for k in range(6):
                u, v, h = k / 6, (k + 1) / 6, g.uniform(.2, .5)
                self.cara([(a + (c - a) * u, y0 - h, b + (d - b) * u), (a + (c - a) * v, y0 - h, b + (d - b) * v), (a + (c - a) * v, y0 + .05, b + (d - b) * v), (a + (c - a) * u, y0 + .05, b + (d - b) * u)],
                          m, 'palma' if k % 3 else 'guadua', 'cerca', True)

    def cilindro(self, x, z, r, y0, y1, piel):
        t = np.linspace(0, 2 * np.pi, 13)
        for a, b in zip(t, t[1:]):
            m = (np.cos((a + b) / 2), 0, np.sin((a + b) / 2))
            self.cara([(x + r * np.cos(a), y0, z + r * np.sin(a)), (x + r * np.cos(b), y0, z + r * np.sin(b)), (x + r * np.cos(b), y1, z + r * np.sin(b)), (x + r * np.cos(a), y1, z + r * np.sin(a))], m, piel)

    def seto(self, x0, x1, alto, z, g, flores=False):
        """Matas tupidas de los arbustos de arboles.bin; `matas` las guarda hasta el final."""
        for x in np.arange(x0 + .5, x1, max(.9, alto * .5)):
            q = self.p(x + g.uniform(-.25, .25), 0, z + g.uniform(.2, .7))
            h = max(1.5, alto * g.uniform(1., 1.35))
            matas.append((*q, h, h * g.uniform(.95, 1.25), int(g.integers(12, 16))))

    def zinc(self, x0, x1, alto, z, g, piel='zinc'):
        """Cerca de laminas de zinc paradas, disparejas."""
        X = np.arange(x0, x1, .85)
        for x in X:
            h, d = alto * g.uniform(.86, 1.1), z + g.uniform(-.06, .06)
            self.cara([(x, -.3, d), (x + .87, -.3, d), (x + .87, h, d), (x, h, d)], (0, 0, -1), piel, dos=True)
        self.Z.choque(np.array([self.p(x0, 0, z), self.p(x1, 0, z)]), alto, 1)

    def muro(self, x0, x1, alto, z, piel, grueso=.25, tapa='cemento'):
        self.caja(x0, x1, -1.2, alto, z, z + grueso, piel, tapa)
        self.Z.choque(np.array([self.p(x0, 0, z), self.p(x1, 0, z)]), alto, 2)


def derecho(V, Z, K, g):
    L = lambda s, d, **k: Lote(V, Z, s, d, -1, **k)
    # Cerca de listones, malla y palmas del local de postres
    c = L(3584, 4.2)
    c.listones(-4.5, .5, 2., 0, 'blanco')
    c = L(3602, 4.2)
    c.cerca(-17, 14, 1.8, 0, 'malla', 'gris')
    for x in (-13., 1., 12.):   # palmas
        for a in (0, .8, 1.6, 2.4):
            u = np.array([np.cos(a), np.sin(a)]) * 1.7
            q = [c.p(x - u[0], 2.7, 1.6 - u[1]), c.p(x + u[0], 2.7, 1.6 + u[1]), c.p(x + u[0], 5.6, 1.6 + u[1]), c.p(x - u[0], 5.6, 1.6 - u[1])]
            for s in (1, -1):
                Z.cara(q, [[.5, .32], [.99, .32], [.99, .0], [.5, .0]], (c.u * u[1] - c.w * u[0]) * s + UP, 'yuca', 'cerca')
        c.viga((x, -.5, 1.6), (x, 4.2, 1.6), .26, 'cemento')
    for s in np.arange(3588, 3617, 1.7):
        yuca(K, s + g.uniform(-.4, .4), 5. + g.uniform(-.3, .3), g.uniform(1., 1.5), g)
    c = L(3608, 4.4)
    for x in (-2.6, 2.6):
        c.viga((x, 0, .1), (x, 3.4, .1), .1, 'negro')
    c.aviso(-3, 3, 2., 3.4, 'verde', 0, 'blanco')
    c = L(3617, 9.)
    c.muros(-4, 4, 2.8, 0, 6, 'zinc', 'zinc')
    c.dosaguas(-4, 4, 0, 6, 2.8, 1.1, 'zinc', 'zinc', .4)

    # Local rojo de toldo a rayas y su reja de tubos
    c = L(3627.5, 5.4)
    c.muros(-5.2, 5., 2.9, 0, 6, 'zinc_rojo', 'zinc')
    c.pano(-4.6, 4.4, 1.1, 2.4, 'negro')
    c.caja(-4.8, 4.6, 0, 1.05, -.7, -.1, 'rojo', 'blanco', 'cerca')
    c.rayado(-5.4, 5.2, -1.7, 0, 2.35, 2.85, 'cal_sucia', 'zinc_rojo')
    for y, k in ((.35, 'blanco'), (.75, 'rojo'), (1.15, 'blanco'), (1.55, 'verde')):
        c.viga((-5.3, y, -2.5), (5.1, y, -2.5), .05, k)
    for x in np.linspace(-5.3, 5.1, 6):
        c.viga((x, 0, -2.5), (x, 2.4, -2.5), .09, 'blanco')
    Z.choque(np.array([c.p(-5.3, 0, -2.5), c.p(5.1, 0, -2.5)]), 1.6, 1)
    c = L(3638.5, 4.4)   # quiosco abierto de columnas de piedra
    for x in (-3.6, 0, 3.8):
        c.poste(x, .3, 2.4, 'concreto', .22)
    c.cara([(-3.8, 0, 4), (4, 0, 4), (4, 2.6, 4), (-3.8, 2.6, 4)], (0, 0, -1), 'oscuro')
    cuatroaguas(c, -4.5, 4.7, -.6, 4.6, 2.5, 1.2, 'zinc')
    c.lamina('i_cerca', -3.8, 4, 0, 1.1, 0, (2., 1.1))
    Z.choque(np.array([c.p(-3.8, 0, 0), c.p(4, 0, 0)]), 1.2, 1)

    # Casa oscura de madera y teja, puerta roja y porton rojo bajo la pergola
    c = L(3650, 4.6)
    c.muros(-6, 5, 2.8, 0, 8, 'cafe_viejo', 'eternit')
    for x in (-5, -1.6, 1.8):
        c.ventana(x, x + 2., .8, 2.2, marco='negro')
    for x in (-6, -2.4, 1.2, 4.8):
        c.poste(x, -1.2, 2.5, 'i_qpiedra', .18)
    c.alero(-6.5, 5.4, -1.8, .2, 2.4, 3., 'eternit')
    c.cumbrera(-6, 5, 0, 8, 2.8, 1.5, 'eternit', 'cafe_viejo', .3)
    c = L(3661, 4.6)
    c.muro(-5.4, -3., 2.7, 0, 'cal_sucia')
    c.pano(-4.7, -3.7, 0, 2., 'zinc_rojo')
    c.muro(-3., 6.6, 2.2, 0, 'zinc_rojo', .1, 'zinc_rojo')
    for x in (-3, 1.8, 6.6):
        for z in (-.6, 2.):
            c.viga((x, 0, z), (x, 3., z), .16, 'madera')
    palma(c, -5.6, 7.2, -1.1, 2.5, 3., .5, g)
    c.seto(-3, 7, 1.1, 2.6, g)

    # Quiosco redondo de palma y porton de piedra y madera
    c = L(3672.5, 8.4)
    c.cilindro(0, 0, 3.6, -1, 2.3, 'cal_sucia')
    c.cilindro(0, 0, 3.4, 2.3, 4., 'cafe_viejo')
    for a in np.arange(0, 6.28, .52):
        c.viga((3.5 * np.cos(a), 2.3, 3.5 * np.sin(a)), (3.5 * np.cos(a), 4., 3.5 * np.sin(a)), .12, 'negro')
    c.pano(-.6, .6, 0, 2., 'zinc_rojo', -3.62)
    c.cono(0, 0, 4.7, 3.9, 7.6, g)
    Z.choque(np.array([c.p(-3, 0, 1), c.p(-2, 0, -3), c.p(2, 0, -3), c.p(3, 0, 1)]), 2.3, 0)
    c = L(3683.5, 5.)
    for x in (-3.4, 3.6):
        c.poste(x, 0, 2.9, 'i_qpiedra', .45)
    c.caja(-4.6, 4.8, 2.9, 3.2, -.5, .5, 'madera')
    palma(c, -4.8, 5., -.8, .8, 3.2, .35, g)
    c.lamina('reja_negra', -3, 3.2, .1, 1.7, 0, (2., 1.7))
    Z.choque(np.array([c.p(-4, 0, 0), c.p(4, 0, 0)]), 1.8, 1)
    c = L(3689, 17)
    c.muros(-5, 5, 5., 0, 8, 'cal_sucia', 'eternit')
    c.dosaguas(-5, 5, 0, 8, 5., 1.8, 'eternit', 'cal_sucia', .5)
    c.ventana(-3, 3, 3., 4.4, marco='gris', partes=4)

    # Casa blanca de dos pisos con locales
    c = L(3702, 5.2)
    c.muros(-6.8, 5., 5.2, 0, 9, 'cal_sucia', 'eternit')
    c.alero(-7.1, 5.3, -.6, 9.2, 5.1, 6.2, 'eternit')
    c.viga((-6.8, 2.75, -.04), (5., 2.75, -.04), .16, 'gris')
    for x in (-5.8, -2.2, 1.6):
        c.ventana(x, x + 2.6, 3.5, 4.7, marco='negro', partes=4)
    c.pano(-6.5, -5.3, 0, 2.3, 'verde')
    c.ventana(-5.1, -3.1, .9, 2.3, marco='negro', partes=3)
    c.ventana(-2.2, .8, .9, 2.4, marco='cafe', partes=1)
    c.aviso(-1.8, 3.4, 2.75, 3.25, 'cal_sucia', 0, 'verde')
    c.pano(1.4, 4.4, 0, 2.5, 'negro')
    c.caja(-3.6, .2, .4, .48, -.9, -.5, 'madera', tipo='cerca')
    c = L(3711.5, 8)
    c.muros(-2.4, 4., 5.4, 0, 9, 'guadua', 'zinc')
    c.ventana(-1.4, 2.8, 3.4, 4.6, marco='cafe', partes=4)
    c.pano(-1.6, 3.2, 0, 2.4, 'menta')

    # Edificio blanco abierto con vidrio azul arriba
    c = L(3722.5, 4.8)
    c.muros(-5.4, 4.6, 6.4, 1.8, 10, 'cal_sucia', 'cemento')
    c.caja(-5.4, 4.6, 2.9, 3.3, 0, 1.8, 'blanco')
    c.pano(-5.2, 4.4, 3.4, 6., 'zinc_azul', .3)
    c.pano(-5.2, 4.4, 3.4, 4.7, 'vidrio', .3, .05)
    for x in (-5.4, -.6, 4.4):
        c.caja(x, x + .3, -.6, 6.6, 0, .3, 'blanco')
    for x in np.linspace(-5.1, 4.2, 9):
        c.viga((x, 3.3, .2), (x, 6.2, .2), .07, 'blanco')
    for y in (4.7, 6.2):
        c.viga((-5.2, y, .2), (4.4, y, .2), .1, 'blanco')
    c.pano(.2, 3.8, 0, 2.7, 'vidrio', 1.8)
    c.reja(.2, 3.8, .1, 2.7, 1.65, 'blanco', .22, 3)
    c.reja(-5., -.8, .1, 1.2, .3, 'negro', .2)
    c.alero(-5.6, 4.9, 0, 10, 6.5, 7., 'zinc')
    # Casa rosada con ventanal de barrotes
    c = L(3732.5, 4.8)
    c.muros(-5., 5.4, 3., 0, 9, 'rosado', 'cemento')
    c.caja(-5., 5.4, 3., 5.8, .2, 9, 'panete', 'eternit')
    c.ventana(-4.6, -.4, .8, 2.4, marco='blanco', partes=4, reja='blanco')
    c.pano(.2, 1.4, .9, 2., 'blanco')
    c.pano(1.8, 4.8, 0, 2.4, 'blanco')
    c.pano(2., 3.2, 1.1, 2.2, 'vidrio', 0, .05)
    c.pano(3.4, 4.6, 1.1, 2.2, 'vidrio', 0, .05)
    c.aviso(-3., 3., 3.1, 4., 'cal_sucia', .2, 'amarillo')
    for x in (-3.8, -.6, 2.2):
        c.ventana(x, x + 1.8, 4.2, 5.4, .2, marco='cafe')
    # Tienda turquesa con butacos y el panel gris con grafiti
    c = L(3747, 4.6)
    c.muros(-8.4, 6.6, 3.3, 0, 8, 'turquesa', 'zinc')
    c.alero(-8.6, 6.8, -.3, 8.2, 3.3, 3.7, 'zinc')
    c.pano(-7.8, -5.4, 0, 2.3, 'negro')
    c.pano(-2.6, .4, .9, 2.4, 'negro')
    c.pano(-2.4, .2, 1.8, 2.4, 'cortina', 0, .05)
    c.pano(1.8, 3.2, 0, 1.6, 'blanco')
    c.lamina('malla', 1.8, 3.2, 1.6, 2.8, -.05, (2., 2.))
    c.rayado(-8.6, 1.2, -1.2, 0, 2.55, 2.9, 'negro', 'amarillo', .8, .3)
    for x in (-5.5, -3.9, -2.2, -.6):
        c.silla(x, -1.7, 'madera')
    c = L(3762, 3.2)
    c.muro(-9.4, 9.5, 3.1, 0, 'cal_sucia', .2)
    c.caja(9.1, 9.5, 0, 4., -.1, .3, 'concreto')
    c.grafiti(4.4, 8.8, .5, 2.3, 3)

    # Muro de piedra arena con concertina y firmas
    for i, s in enumerate(np.arange(3790.5, 3866, 3.)):
        c = L(s, 2.6)
        c.muro(-1.75, 1.75, 2.15, 0, 'piedra_rosa')
        c.lamina('concertina', -1.6, 1.6, 2.15, 2.65, .1, (2., .5))
        if i % 4 == 1:
            c.caja(-1.75, -1.4, 0, 2.25, -.1, .35, 'piedra_rosa')
    for s, n in ((3806, 5), (3818, 0), (3823.5, 6), (3841, 2), (3859, 4)):
        L(s, 2.55).grafiti(-2.4, 2.4, .25, 1.95, n)
    # Entrada en tierra: porteria de palma
    c = L(3872.5, 9.5)
    c.muro(-9, 9, 2.1, 0, 'piedra_rosa')
    c.pano(2., 3.2, 0, 1.9, 'turquesa')
    for s in (3888, 3893, 3898, 3903):
        c = L(s, 8.)
        c.muro(-2.8, 2.8, 1.8, 0, 'piedra_rosa')
        c = L(s, 4.4)
        c.cerca(-2.6, 2.6, 1.8, 0, 'malla', 'gris')
    c = L(3863.5, 2.6)
    for s in np.arange(3884, 3908, 2.6):   # pinos detras del muro y matas delante
        x, y, z = V.en(s, -g.uniform(16, 24))
        matas.append((x, y, z, g.uniform(8, 13), g.uniform(4.5, 6.5), int(g.integers(8, 12))))
    for s in np.arange(3886, 3906, 1.7):
        x, y, z = V.en(s, -g.uniform(10.2, 12.2))
        matas.append((x, y, z, g.uniform(1.4, 2.4), g.uniform(1.8, 2.8), int(g.integers(12, 16))))
    for i in range(5):
        c.muro(1.4, 1.75, 2.1, i * 1.5, 'piedra_rosa', 1.6)
    c = L(3879.5, 4.4)
    c.muros(-2.6, 3., 2.6, 2.2, 5.4, 'piedra_rosa')
    c.pano(-1.8, 1.8, .9, 2.2, 'negro', 2.2)
    for x in (-2.8, 3.):
        c.poste(x, -.2, 2.8, 'i_qpiedra', .35)
    palma(c, -3.9, 4.1, -1.2, 6., 2.8, 1.7, g)
    c.grafiti(2.65, 3.35, .4, 2., 7, -.55)

    # Muro de ladrillo claro en tramos escalonados, con remate y firmas
    g8 = [4, 0, 7, 2, 5, 1, 6, 3]
    for i, s in enumerate(np.arange(3987, 4079, 5.)):
        c, h = L(s, 3.), (2.2, 2.4, 2.45, 2.3)[i // 2 % 4]
        c.muro(-2.75, 2.75, h, 0, 'lad_claro')
        c.caja(-2.75, 2.75, h, h + .16, -.12, .36, 'lad_claro', 'cemento')
        for x in np.arange(-2.4, 2.3, .4):
            c.caja(x, x + .2, h - .16, h, -.08, 0, 'lad_claro', tipo='cerca')
        if i % 2:
            c.caja(-2.8, -2.45, -.5, h + .1, -.1, .35, 'lad_claro')
        if i % 7 not in (3, 6):
            x = g.uniform(-.5, .5)
            c.grafiti(x - g.uniform(1.4, 2.1), x + g.uniform(1.4, 2.1), .25, g.uniform(1.6, 1.95), g8[(i * 5) % 8])
    # Entrada de piso rojo, con muros bajos de ladrillo y porton oscuro
    c = L(3970, 8.5)
    c.muro(-9, 9, 1.5, 0, 'lad_claro')
    c.lamina('reja_negra', -2.6, 2.6, .1, 1.9, -.12, (2., 1.9))
    c.pano(3., 8.6, .1, 1.9, 'cafe_viejo', -.1)
    c.viga((2.6, 2.6, -.3), (9., 2.6, -.3), .22, 'madera')
    for x in (-9, -2.9, 2.9, 8.9):
        c.caja(x - .35, x + .35, -.6, 2.6, -.45, .3, 'lad_claro', 'cemento')
    c.seto(-8.4, -3.3, 1.3, -.7, g)
    for s in (3963, 3966, 3975.5):
        yuca(K, s, 11.5, g.uniform(1.2, 1.8), g)

    # Porton de teja y malla con lonas
    c = L(4134.5, 3.4)
    for x in (-1.6, 1.4):
        for z in (0, .9):
            c.viga((x, -.6, z), (x, 2.8, z), .22, 'negro')
    c.muro(-1.4, 1.2, 2.2, .3, 'cafe_viejo', .1, 'cafe_viejo')
    c.pano(-1.3, 1.1, .1, 2., 'zinc_rojo', .3)
    c.dosaguas(-2.5, 2.3, -.4, 1.4, 2.8, .8, 'teja', 'madera', .25)
    c = L(4142, 3.6)
    c.cerca(-5.6, 7, 1.9, 0, 'malla', 'madera')
    for x0, x1 in ((-5.2, -.8), (.4, 4.6)):
        c.cara([(x0, .1, .1), (x1, .2, .1), (x1, 1.3, .1), (x0, 1.45, .1)], (0, 0, -1), 'cortina', dos=True)

    # Bodega larga de techo negro, con zocalo rojo y malla
    c = L(4203, 4.)
    c.muros(-20, 20, 3., 6.5, 12, 'oscuro', 'eternit')
    for x in (-20, 20):
        c.cara([(x, -1, 0), (x, -1, 6.5), (x, 3.2, 6.5), (x, 3., 0)], (np.sign(x), 0, 0), 'cafe_viejo', dos=True)
    c.alero(-20.5, 20.5, -.9, 12.2, 3., 4., 'zinc', 'negro', 'cafe_viejo')
    for x in np.linspace(-20, 20, 10):
        c.viga((x, -.4, 0), (x, 3.1, 0), .14, 'madera')
    c.caja(-20, 20, -1, .3, -.15, .15, 'rosado')
    c.lamina('malla', -20, -2, .3, 1.7, 0, (2., 2.))
    for x in np.linspace(-20, -2, 7):
        c.viga((x, .3, -.02), (x, 1.75, -.02), .06, 'blanco')
    c.cara([(-2, .2, 0), (6, .2, 0), (6, 1.9, 0), (-2, 1.9, 0)], (0, 0, -1), 'cafe_viejo', dos=True)
    c.pano(-1.6, 2.2, .9, 1.8, 'cortina')
    c.pano(2.4, 5.6, .8, 1.9, 'lona')
    for x, h, k in ((9, 1.2, 'i_qpiedra'), (12.5, .8, 'madera'), (16, 1.4, 'lona')):   # carga guardada
        c.caja(x, x + 2.2, 0, h, 2.5, 4.2, k)
    Z.choque(np.array([c.p(-20, 0, 0), c.p(20, 0, 0)]), 1.7, 0)


def izquierdo(V, Z, K, g):
    L = lambda s, d, **k: Lote(V, Z, s, d, 1, **k)
    # Casa oscura con balcones de madera y restaurante
    c = L(3613.5, 3.6)
    c.muros(-4.5, 5.5, 2.7, 0, 9, 'ladrillo')
    c.ventana(-4.2, -1., .9, 2.1, reja='blanco', partes=3)
    c.pano(0, 1.2, 0, 2.2, 'blanco')
    c.pano(3.2, 4.4, 0, 2.2, 'crema')
    for y in (2.7, 5.3):
        c.caja(-4.5, 5.5, y, y + 2.6, .6, 9, 'cafe_viejo', 'cemento')
        c.caja(-4.7, 5.7, y - .1, y + .1, -.7, .7, 'madera')
        for x in np.arange(-4.6, 5.7, .22):
            c.viga((x, y + .1, -.65), (x, y + 1., -.65), .1, 'madera')
        for x in (-3.8, -.4, 2.8):
            c.ventana(x, x + 2.2, y + .9, y + 2.1, .6, marco='negro')
    c.alero(-5., 6., -1., 9.4, 7.9, 8.6, 'eternit')
    c = L(3603.5, 3.6)
    c.muros(-4.6, 4.4, 5., 0, 8, 'cafe_viejo', 'cemento')
    c.caja(-4.6, 4.4, -1, .9, -.1, 0, 'i_qpiedra')
    c.ventana(-4.2, 4., 1., 2.3, marco='negro', partes=6)
    c.ventana(-4.2, 4., 3.5, 4.6, marco='negro', partes=6)
    c.aviso(-2.4, 3.6, 2.5, 3.3, 'turquesa', 0, 'amarillo')

    # Potrero abierto con cerca de alambre
    P = [(s, 2.6) for s in np.arange(3628, 3668, 2.6)]
    for (s0, d), (s1, _) in zip(P, P[1:]):
        a, b = L(s0, d).o, L(s1, d).o
        patios.barra(Z, a - UP * .4, a + UP * (1.2 + .15 * np.sin(s0 * 9)), .11, 'madera')
        for y in (.45, .8, 1.1):
            patios.barra(Z, a + UP * y, b + UP * y, .02, 'gris')
    Z.choque(np.array([L(s, d).o for s, d in P]), 1.1, 1)

    # Casa en ruinas sobre muro de piedra, con firmas en los vidrios
    c = L(3681, 3.6)
    c.muro(-13, 11, 1., 0, 'i_qpiedra', .4)
    c.lamina('reja_negra', -13, 11, 1., 1.9, .2, (2., 1.2))
    c.muros(-12, 11, 4.2, 4., 12, 'panete', 'zinc')
    c.pano(-11.6, 10.6, 1.4, 3.7, 'vidrio', 4.)
    for x in np.linspace(-12, 11, 9):
        c.caja(x - .15, x + .15, 0, 4.2, 3.75, 4., 'cal_sucia')
    for i, (x0, x1) in enumerate(((-6, -1.6), (-1, 4.6), (5.4, 9.6))):
        c.grafiti(x0, x1, 1.5, 3.2, (0, 2, 6)[i], 3.95)
    for i in range(9):   # laminas sueltas del techo
        x, h = -12 + i * 2.6, g.uniform(4.2, 4.8)
        c.alero(x, x + 2.9, 3. + g.uniform(-.4, .4), 12, h, h + g.uniform(.2, .7), 'zinc' if i % 3 else 'eternit')
    c.muros(2, 9, 6.2, 6.5, 12, 'cafe_viejo', 'zinc')
    c.ventana(2.6, 8.4, 4.7, 5.8, 6.5, marco='blanco', partes=6)
    for x in (-1.5, 6.):   # maletines naranja en la orilla
        c.caja(x, x + 1.8, 0, .75, -1.8, -1.35, 'naranja', tipo='cerca')

    # Lote con muro pintado y porton de zinc
    c = L(3700, 4.2)
    c.muro(-1, 8, 1.3, 0, 'cal_sucia')
    c.pano(0, 7.4, .3, 1.15, 'turquesa')
    c.pano(.5, 6.9, .55, .8, 'amarillo', 0, .05)
    c.lamina('malla', -1, 8, 1.3, 2.4, .1, (2., 2.))
    c.zinc(-3.8, -1, 2., 0, g)
    c = L(3699, 13.)
    c.muros(-5, 8, 3., 0, 7, 'cal_sucia', 'eternit')
    c.alero(-5.6, 8.6, -1.2, 7.2, 2.8, 3.8, 'eternit')
    c.pano(-1, .2, 0, 2.2, 'naranja')
    c.ventana(1.6, 4.4, .9, 2.1, marco='cafe')

    # Ferreteria: ventanales, columnas claras y avisos de colores
    c = L(3727, 5.)
    c.muros(-14, 14.5, 5.6, 0, 10, 'panete', 'zinc')
    for x0, x1, k in ((-13.6, -8.8, 'vidrio'), (-8.2, -4.4, 'vidrio'), (-3.8, 3.4, 'negro'), (7.6, 14, 'negro')):
        c.pano(x0, x1, .1, 2.6, k)
    c.pano(-13.6, 13.9, 3., 5.2, 'vidrio')
    for x in np.linspace(-13.6, 13.9, 15):
        c.viga((x, 3., -.06), (x, 5.2, -.06), .09, 'blanco')
    for x in (-14, -8.5, -4.1, 3.7, 7.3, 14.2):
        c.caja(x - .3, x + .3, -.6, 5.6, -.3, 0, 'cal_sucia')
    c.pano(-12.6, -9.6, .4, 2.2, 'menta', 0, .05)
    c.pano(0, 1.5, .1, 2.3, 'verde', 0, .05)
    c.pano(-2.9, -1.6, .1, 2.3, 'vidrio', 0, .05)
    c.aviso(-7.8, 4.6, 5., 6.1, 'amarillo', -.1, 'verde')
    c.aviso(-3.2, 3., 2.7, 3.5, 'negro', -.05, 'amarillo')
    c.aviso(4., 7.2, 3.6, 4.8, 'zinc_azul', -.05, 'blanco')
    c.aviso(4., 7.2, 2.4, 3.5, 'rosado', -.05, 'blanco')
    c.aviso(-13.8, -11., 2.5, 3.1, 'rojo', -.05, 'blanco')
    c.aviso(7.8, 13.8, 2.6, 3.2, 'cal_sucia', -.05, 'zinc_azul')
    c.alero(-14.6, 15, -1.6, 10.2, 5.7, 7., 'zinc')
    c = L(3738, 19)   # edificio crema de atras
    c.muros(-6, 6, 10.5, 0, 12, 'crema', 'cemento', 3)
    for y in (1.2, 4., 6.8):
        for x in (-5, -1.4, 2.2):
            c.ventana(x, x + 2.6, y, y + 1.4, marco='cafe', partes=3)
    # Caseta rosada
    c = L(3752, 5.4)
    c.muros(-2.6, 1.4, 3.6, 0, 5, 'zinc_rojo', 'zinc')
    c.pano(-2.2, -.8, .1, 2.1, 'rojo')
    c.ventana(-2., .8, 2.5, 3.3, marco='negro')
    c.dosaguas(-2.6, 1.4, 0, 5, 3.6, 1., 'zinc_rojo', 'rosado', .3)
    c.muros(1.4, 6., 2.4, .6, 5, 'cal_sucia', 'zinc')
    c.pano(2., 3.2, .1, 2., 'negro', .6)
    c.pano(4., 5.4, .9, 1.9, 'rosado', .6)
    c.alero(1.2, 7., -1., 5, 2.5, 3., 'zinc')
    c.viga((6.8, 0, -.9), (6.8, 2.5, -.9), .09, 'blanco')
    c.seto(-10, -3, 2.2, .6, g)

    # Portones rusticos de teja con la casa crema entre las matas
    for s in (3881, 3893):
        c = L(s, 3.4)
        for x in (-2.9, 2.9):
            c.viga((x, -.8, 0), (x, 2.6, 0), .24, 'madera')
        c.muro(-2.7, 2.7, 1.5, -.04, 'guadua', .08, 'madera')
        c.lamina('i_cerca', -2.7, 2.7, 1.5, 2.1, 0, (2., 1.))
        c.dosaguas(-3.5, 3.5, -.5, .6, 2.6, .55, 'zinc_rojo', 'madera', .2)
    c = L(3870.5, 5.)
    c.muros(-6, 6, 2.6, 0, 7, 'crema', 'eternit', 3)
    c.pano(-4.6, 3.6, 1., 2.1, 'negro')
    c.alero(-6.5, 6.5, -.8, 7.4, 2.5, 3.4, 'eternit')
    c.muro(-6, 7, .8, -1.6, 'i_qpiedra')
    c = L(3887, 3.6)
    c.muro(-2.8, 2.8, 1., 0, 'i_qpiedra')
    c.seto(-3, 3, 1.9, .5, g)

    # Taller de lamina con mural, y casa de ladrillo y ocre
    c = L(3966, 3.4)
    c.muros(-1.6, 11, 4., 7, 12, 'zinc', 'zinc')
    c.caja(-1.6, 6., -1, 2.2, 0, .2, 'cal_sucia')
    c.pano(-1.3, 5.7, .3, 2.1, 'zinc_azul')
    c.grafiti(.2, 4.6, .35, 2.05, 1, -.02)
    c.caja(-1.6, 6., 2.2, 3.8, .1, .2, 'zinc')
    c.cara([(11, -1, 0), (11, -1, 7), (11, 4., 7), (11, 4., 0)], (-1, 0, 0), 'ocre', dos=True)
    c.dosaguas(-1.8, 11.2, -.5, 12, 3.9, 1.2, 'zinc', 'zinc', .2)
    Z.choque(np.array([c.p(-1.6, 0, 0), c.p(11, 0, 0)]), 2.2, 0)
    c = L(3974, 3.4)
    c.muros(-4.6, 4.6, 2.8, 0, 9, 'ocre')
    c.caja(-4.6, 4.6, 2.8, 5.6, -.2, 9, 'lad_claro', 'cemento')
    c.ventana(-1.4, 2.4, 3.6, 4.9, -.2, marco='negro', partes=3)
    c.pano(1., 2., 0, 2.1, 'blanco')
    c.ventana(-1.4, .6, .9, 2., reja='blanco')
    c.alero(-1.6, 2.4, -1., 0, 2.3, 2.5, 'zinc')

    # Casa en A con seto de flores, y edificio de ladrillo con escalera por fuera
    c = L(3999, 6.4)
    c.muros(-8, 6, 2.6, 0, 8, 'ocre', 'eternit')
    c.cumbrera(-8, 6, 0, 8, 2.6, 1.7, 'eternit', 'ocre', .4)
    c.dosaguas(-3, 1.6, -.5, 6, 2.6, 3., 'zinc', 'ocre', .4, borde='azul')
    c.ventana(-1.5, .1, 3., 4., -.5, marco='turquesa', partes=2)
    c.cara([(-1.3, 4.2, -.55), (-.1, 4.2, -.55), (-.69, 5., -.55), (-.71, 5., -.55)], (0, 0, -1), 'blanco', 'cerca')
    c.muro(-8, 6, .7, -3.4, 'concreto')
    c.seto(-8, 6, 2., -3., g, True)
    c = L(3985, 4.)
    c.muros(-6., 4., 2.8, 0, 10, 'ocre')
    c.caja(-6., 1.6, 2.8, 8.4, 0, 10, 'lad_claro', 'cemento')
    c.caja(1.6, 4., 2.8, 5.8, 0, 10, 'lad_claro', 'cemento')
    for y in (3.7, 6.4):
        c.ventana(-5., -1.4, y, y + 1.4, marco='negro', partes=3)
    c.pano(-.6, .7, 3., 5., 'negro')
    c.reja(-.6, .7, 3., 5., -.1, 'blanco', .16)
    c.ventana(-5., -2.4, .8, 2., reja='blanco', partes=2)
    c.pano(2.2, 3.4, 0, 2., 'cafe_viejo')
    n = 12
    for i in range(n):   # escalera
        x, y = -4.6 + i * .34, .25 * (i + 1)
        c.caja(x, x + .36, y - .5, y, -1.3, -.1, 'ladrillo_claro', 'concreto')
    c.viga((-4.6, 1.1, -1.3), (-.6, 4., -1.3), .06, 'negro')
    c.caja(-.6, .9, 2.75, 3., -1.3, 0, 'concreto')
    c.lamina('reja_negra', -.6, .9, 3., 4., -1.25, (2., 1.))
    c.muro(-5., 4., .8, -1.9, 'ocre', .15)

    # Porton negro del conjunto, con casa rosada y casa amarilla
    c = L(4016, 3.8)
    c.cerca(-1., 6.4, 2.3, 0, 'reja_negra', 'negro', mide=(2., 2.3))
    c.cerca(-13, -7, 2.1, 0, 'reja', 'blanco', mide=(2., 2.1))
    c.seto(-7, -1.2, 1.8, .4, g)
    c = L(4023, 9.)
    c.muros(-3.6, 3.6, 5.2, 0, 8, 'ladrillo_claro', 'cemento')
    c.caja(-3.8, 3.8, 5.2, 5.5, -.2, 8.2, 'zinc_rojo', 'cemento')
    c.ventana(-2.8, -.2, 3.2, 4.6, marco='zinc_azul')
    c.ventana(.8, 3., 3.2, 4.6, marco='zinc_azul')
    c.ventana(-2.6, 0, .9, 2.1)
    c = L(4014, 18)
    c.muros(-5, 5, 5.4, 0, 9, 'crema', 'cemento', 3)
    for x in (-4, -.6, 2.6):
        c.ventana(x, x + 1.8, 3.2, 4.6, marco='negro')
    c = L(4006.8, 9.)
    c.muros(-3, 3, 3.4, 0, 8, 'ocre')
    c.dosaguas(-3, 3, 0, 8, 3.4, 1.9, 'eternit', 'ocre', .5)
    c.ventana(-1.4, .4, 3., 4., marco='verde')

    # Casitas bajas con muro de lata, mural y porton cafe
    c = L(4040, 3.4)
    c.zinc(-13.4, -6.8, 1.6, 0, g, 'cafe_viejo')
    c.muro(-6.6, -1.6, 2.1, 0, 'rosado')
    c.grafiti(-6., -2.4, .3, 1.8, 5)
    c.cerca(1.2, 6.6, 2., 0, 'reja', 'madera', mide=(3., 2.))
    c.muro(6.8, 13, 1.5, 0, 'i_qpiedra')
    for x0, w, h, k, d in ((-13, 6, 2.6, 'rosado', 5), (-4.5, 5, 2.8, 'cal_sucia', 11), (2, 6, 2.7, 'crema', 13), (8.4, 5, 2.6, 'lona', 5), (-11, 6, 5.4, 'crema', 15), (9, 5, 5., 'cal_sucia', 16)):
        c.muros(x0, x0 + w, h, d, d + 7, k, 'zinc', 3)
        c.dosaguas(x0, x0 + w, d, d + 7, h, .9, 'zinc' if h < 3 else 'eternit', k, .4)
        c.ventana(x0 + .8, x0 + 2.6, h - 1.7, h - .5, d, marco='blanco')
        c.ventana(x0 + w - 2.2, x0 + w - .8, h - 1.7, h - .5, d, marco='blanco')

    # Casa de los balcones: porton de piedra abajo y miradores de madera arriba
    c = L(4063, 3.6)
    c.muro(-7.4, -5., 2.5, 0, 'i_qpiedra', .5)
    c.muro(.4, 4.2, 2.5, 0, 'i_qpiedra', .5)
    c.muro(-5., .4, 2.2, .15, 'cafe_viejo', .1, 'madera')
    c.caja(-7.4, 4.2, 2.5, 3., -.1, .6, 'crema')
    c = L(4071, 8.4)
    c.muros(-5, 5, 2.4, 0, 9, 'i_qpiedra')
    c.caja(-5, 5, 2.4, 4.8, 0, 9, 'crema')
    c.ventana(-4.6, 4.4, 3.1, 4.4, partes=7)
    c.caja(-6, 6, 4.7, 5., -1.6, 9.5, 'cafe')
    c.caja(-5, 5, 5., 7.4, .4, 9, 'crema')
    c.ventana(-4.6, 4.4, 5.8, 7., .4, marco='cafe', partes=6)
    for x in np.arange(-6, 6.1, .25):
        c.viga((x, 5., -1.5), (x, 6., -1.5), .09, 'guadua')
    c.viga((-6, 6., -1.5), (6, 6., -1.5), .12, 'cafe')
    c.dosaguas(-5.6, 5.6, -1.5, 9.5, 7.4, 2.4, 'eternit', 'cafe_viejo', .6)
    entramado(c, -5, 5, 5., 7.4, .4, 3)
    c = L(4050.5, 5.6)
    c.muros(-5, 5, 2.6, 0, 8, 'zinc_rojo', 'zinc')
    c.alero(-5.6, 5.4, -1.4, 8.2, 2.3, 3.6, 'zinc')
    c.pano(-1., .2, 0, 2., 'cafe_viejo')
    c.ventana(1.4, 3.6, .9, 2.)
    c.muro(-5.4, 5.6, .8, -2.2, 'i_qpiedra')

    # Cerca de zinc con firmas, casa verde y porton de teja
    c = L(4089, 3.4)
    c.zinc(-5.4, 2., 2.3, 0, g)
    c.grafiti(-4.8, -.4, .4, 2., 5, -.1)
    c.seto(2.2, 10, 1.6, .2, g)
    c = L(4097, 3.4)
    for x in (-2.4, 2.4):
        c.poste(x, 0, 2.3, 'i_qpiedra', .3)
    c.lamina('reja_negra', -2.1, 2.1, .1, 1.9, 0, (2., 1.9))
    c.dosaguas(-3, 3, -.6, .8, 2.3, .6, 'teja', 'madera', .2)
    Z.choque(np.array([c.p(-2.6, 0, 0), c.p(2.6, 0, 0)]), 2, 1)
    c = L(4093, 10)
    c.muros(-4, 4, 4.6, 0, 8, 'menta', 'cemento', 3)
    c.ventana(-3, -.6, 2.9, 4., marco='blanco')
    c.ventana(.8, 3., 2.9, 4., marco='blanco')
    c = L(4106, 4.)
    c.cerca(-3.6, 3.6, 2., 0, 'reja_negra', 'negro', mide=(2., 2.))

    # Lote con reja, porton cafe y muro bajo entre matas
    c = L(4116, 4.2)
    c.cerca(-3.4, 5., 2., 0, 'reja_negra', 'negro', mide=(2., 2.))
    c.zinc(-7.6, -3.6, 2.2, 0, g, 'cafe_viejo')
    c = L(4128, 3.8)
    c.muro(-7, 6, 1.1, 0, 'i_qpiedra')
    c.seto(-7, 6, 3., .5, g)
    c = L(4141, 3.8)
    c.muro(-6, 6, 1.3, 0, 'i_qpiedra')
    c.seto(-6, -2, 3.2, .5, g)
    c.muros(-1.6, 2.6, 2.6, 1., 5, 'panete', 'zinc')
    c.pano(-1.2, 1.2, .1, 2.1, 'negro', 1.)
    c.seto(2.8, 6, 2.6, .5, g)
    for s in (4124, 4129, 4134, 4138.5):
        x, y, z = V.en(s, 13.5)
        matas.append((x, y, z, g.uniform(6, 8), g.uniform(5, 6.5), 12))

    # Garaje de teja de zinc, terraza con baranda, casa azul, casa roja y la caseta amarilla
    c = L(4163, 3.6)
    c.muros(-4.4, 3., 2.5, 0, 6, 'cal_sucia', 'zinc')
    c.pano(-2.2, 2.6, .05, 2.2, 'negro')
    c.alero(-4.8, 3.4, -1.3, 6.2, 2.4, 3.2, 'zinc')
    c.muros(-3.8, .6, 5.6, 7, 12, 'panete', 'eternit')
    c.ventana(-3., -.4, 3.9, 5.1, 7, marco='cafe')
    c = L(4154.5, 3.8)
    c.muro(-4.6, 4., 1.7, 0, 'i_qpiedra', .4)
    c.lamina('reja', -4.6, 4., 1.7, 2.6, .2, (2., 1.2))
    c.seto(-4, 4, 1., 1., g, True)
    c = L(4175.5, 4.)
    c.muros(-3.2, 3.2, 5., 0, 8, 'zinc_azul', 'zinc')
    c.ventana(-2.4, -.4, 3.2, 4.3, marco='blanco')
    c.ventana(.6, 2.4, 3.2, 4.3, marco='blanco')
    c.pano(-2.6, .4, 0, 2.4, 'negro')
    c.pano(1., 2.8, 0, 2.3, 'cal_sucia')
    c.alero(-3.7, 3.7, -.8, 8.2, 5., 5.9, 'zinc')
    c = L(4187.5, 3.6)   # talud de matas con la casa roja encima
    c.muro(-6.5, 7, 1.2, 0, 'i_qpiedra')
    c.seto(-6.5, 7, 2.3, .3, g)
    c = L(4186.5, 6., sube=2.3)
    c.muros(-4.8, 5.4, 2.7, 0, 7, 'zinc_rojo', 'eternit', 5)
    c.ventana(-3.6, -1.6, 1., 2.1, marco='turquesa')
    c.ventana(1.6, 3.6, 1., 2.1, marco='blanco')
    c.alero(-5.2, 5.8, -.6, 7.2, 2.7, 3.4, 'eternit')
    c = L(4207, 5.)
    c.muros(-4., 4., 5.4, 1., 10, 'ocre')
    c.caja(-4., 4., 5.4, 7., 1.4, 10, 'vidrio', 'cemento')
    for x in np.linspace(-4, 4, 7):
        c.viga((x, 5.4, 1.35), (x, 7., 1.35), .1, 'zinc_azul')
    c.dosaguas(-4.2, 4.2, 1., 10, 7., .9, 'zinc', 'zinc_azul', .4)
    for x in (-3.2, .8):
        c.ventana(x, x + 2.2, 3.4, 4.6, 1., marco='cafe')
    c.caja(-1., 5.4, -.5, 2.7, -1.6, -1.4, 'cal_sucia', tipo='medio')
    c.pano(.6, 5., .3, 2.4, 'zinc_azul', -1.6)
    c.pano(1.2, 3.2, .7, 2., 'amarillo', -1.6, .05)
    c.aviso(-1.6, 5.6, 2.8, 4., 'zinc_azul', -1.4, 'blanco')
    c.lamina('reja', -6., -1.2, 0, 1.6, -1.5, (2., 1.6))
    c.zinc(-13, -6.2, 1.9, -1.5, g)
    c.alero(-6.4, -1., -1.4, 3, 2.7, 3.2, 'lona')
    Z.choque(np.array([c.p(-6, 0, -1.5), c.p(5.4, 0, -1.5)]), 1.8, 1)


def firmas():
    """Ocho grafitis propios en la capa calada `firmas` y la piedra rosada, a partir de nuestra piedra. Dibujo propio, con palabras inventadas."""
    ruta = JS.with_name('cerros.js')
    texto = ruta.read_text('utf8')
    capas = json.loads(re.search(r'export const layers=(\{.*\})\n', texto)[1])
    for t, n in (('c', 'firmas'), ('b', 'piedra_rosa')):
        if n not in capas[t]['names']:
            capas[t]['names'].append(n)
    g, L = np.random.default_rng(11), 512
    color, tapa = np.zeros((L, L, 3)), np.zeros((L, L), bool)
    TINTAS = [((214, 216, 218), (20, 20, 24)), ((236, 236, 232), (28, 70, 120)), ((214, 92, 140), (40, 20, 40)), ((190, 56, 44), (190, 56, 44)),
              ((226, 176, 48), (54, 30, 20)), ((36, 38, 44), (130, 134, 138)), ((86, 178, 176), (22, 48, 60)), ((150, 112, 190), (240, 236, 236))]
    for i, (letras, (dentro, borde)) in enumerate(zip('LUMO ZARK NIVO TEKA BRIZ ODEO FARO KIWA'.split(), TINTAS)):
        m = np.zeros((128, 256), int)
        for j, x in enumerate(letras):   # cada letra se dibuja aparte, se tuerce y se infla
            q = Image.new('L', (160, 160))
            ImageDraw.Draw(q).text((80, 80), x, 255, ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', int(g.uniform(74, 92))), 'mm')
            q = q.transform(q.size, Image.AFFINE, (1, g.uniform(-.25, .25), 0, 0, 1, 0)).rotate(g.uniform(-14, 14))
            q = gaussian_filter(np.asarray(q, float), 3.2) > (62 if i != 3 else 150)
            y0, x0 = int(64 - 80 + g.uniform(-6, 6)), int(50 + j * 52 - 80)
            y, z = np.nonzero(q)
            y, z = y + y0, z + x0
            ok = (y > 9) & (y < 119) & (z > 9) & (z < 247)
            uno = np.zeros((128, 256), bool)
            uno[y[ok], z[ok]] = True
            m[binary_dilation(uno, iterations=3)] = 1
            m[uno] = 2
        c = np.where((m == 2)[..., None], np.array(dentro, float), np.array(borde, float))
        alto = np.linspace(1.12, .82, 128)[:, None, None]
        brillo = (m == 2) & ~binary_erosion(m == 2, iterations=5) & binary_erosion(m == 2, iterations=2) & (np.roll(m, 7, 1) != 2)
        c = c * alto + brillo[..., None] * 46
        falta = gaussian_filter(g.standard_normal((128, 256)), 1.2)
        ok = (m > 0) & (falta / falta.std() > -2.1)
        y, x = i // 2 * 128, i % 2 * 256
        color[y:y + 128, x:x + 256], tapa[y:y + 128, x:x + 256] = c, ok
    hoja = Image.open(CERROS / 'c1.webp').convert('RGB')
    k = capas['c']['names'].index('firmas')
    assert k < 4
    hoja.paste(Image.fromarray(np.clip(color, 0, 255).astype('u1')), (k * 2 * L, 0))
    hoja.paste(Image.fromarray((tapa * 255).astype('u1')), (k * 2 * L + L, 0))
    hoja.save(CERROS / 'c1.webp', quality=92, method=6)
    k = hojas(True)['a'].index('i_qpiedra')
    c = np.asarray(Image.open(CERROS.parent / 'pista' / ('a%d.webp' % (k // 16))).convert('RGB').crop((k % 4 * 1024, k % 16 // 4 * 1024, k % 4 * 1024 + 1024, k % 16 // 4 * 1024 + 1024)).resize((L, L)), float)
    v = c.mean(2, keepdims=True)
    v = 1 + (v / v.mean() - 1) * 1.1
    c = np.array([198, 164, 142]) * v * .8 + c * 1.35 * .2
    hoja, k = Image.open(CERROS / 'b2.webp').convert('RGB'), capas['b']['names'].index('piedra_rosa')
    assert k < 16
    hoja.paste(Image.fromarray(np.clip(c, 0, 255).astype('u1')), (k % 8 * L, k // 8 * L))
    hoja.save(CERROS / 'b2.webp', quality=92, method=6)
    ruta.write_text(re.sub(r'(export const layers=)\{.*\}\n', lambda m: m[1] + json.dumps(capas, separators=(',', ':')) + '\n', texto), 'utf8')


def zona(s, q, lista):
    si = np.zeros(len(s), bool)
    for a, b, q0, q1 in lista:
        si |= (s > a) & (s < b) & (q > q0) & (q < q1)
    return si


def quita(V, cuenta):
    R = hojas(True)
    for ruta in V.archivos:
        mallas, P, D, N = lee(ruta), [], [], []
        for j, m in enumerate(mallas):
            if m['t'] not in ('medio', 'cerca') or not len(m['f']):
                continue
            p = m['p'][m['f']]
            c = p.mean(1)
            s, q = lugar(V, c[:, 0], c[:, 2])
            k = np.flatnonzero((s > CASAS[0][0] - 40) & (s < max(c[1] for c in CASAS) + 45) & (np.abs(q) < ANCHO) & (np.abs(q) > 4))
            P.append(p[k])
            D += [(j, a) for a in k]
            N += [R[m['k']][x] if m['k'] in R else m['k'] for x in m['l'][m['f'][k, 0]]]
        if not D:
            continue
        P, D, N = np.vstack(P), np.array(D), np.array(N)
        w = np.unique(np.round(P.reshape(-1, 3) * 10).astype(int), axis=0, return_inverse=True)[1].reshape(-1, 3)
        e = connected_components(coo_matrix((np.ones(2 * len(w)), (np.r_[w[:, 0], w[:, 0]], np.r_[w[:, 1], w[:, 2]])), (w.max() + 1,) * 2), directed=False)[1][w[:, 0]]
        s, q = lugar(V, P.mean(1)[:, 0], P.mean(1)[:, 2])
        fuera = zona(s, q, MUROS) & np.isin(N, ['piedra', 'i_qpiedra', 'concertina', 'ladrillo_tag', 'concreto', 'lad_claro']) & (np.ptp(P[:, :, 1], axis=1) < 3.2)
        orden = np.argsort(e, kind='stable')
        for k in np.split(orden, np.flatnonzero(np.diff(e[orden])) + 1):
            if np.isin(N[k], ['strada_metal', 'strada_galv', 'senales', 'reductor', 'pintura_vieja']).any() or not CERCADO and np.isin(N[k], ['corteza', 'corteza_clara']).all():
                continue
            v = P[k].reshape(-1, 3)
            s, q = lugar(V, v[:, 0], v[:, 2])
            m, c = (s.min() + s.max()) / 2, (q.min() + q.max()) / 2
            if (N[k] == 'concreto').all() and np.ptp(v[:, 1]) > 6 and np.ptp(s) < 1.5:
                continue   # un poste
            if zona(np.array([m]), np.array([c]), PUENTE)[0] and np.isin(N[k], ['pal_ext', 'concreto']).all():
                continue   # el puente peatonal
            if zona(np.array([m]), np.array([c]), CASAS)[0]:
                fuera[k] = True
        for j in np.unique(D[fuera, 0]):
            m = mallas[j]
            ok = np.ones(len(m['f']), bool)
            ok[D[fuera & (D[:, 0] == j), 1]] = False
            m['f'] = m['f'][ok]
        if fuera.any():
            guarda(ruta, mallas)
            cuenta['triangulos quitados'] += int(fuera.sum())


def hunde(V):
    """El terreno queda un poco por debajo de los pisos nuevos, para que no asome."""
    for ruta in V.archivos:
        mallas, toca = lee(ruta), False
        for m in mallas:
            if m['t'] not in ('suelo', 'marca') or m['k'] not in ('a', 'bordes'):
                continue
            s, q = lugar(V, m['p'][:, 0], m['p'][:, 2])
            k, franja = np.zeros(len(s), bool), np.zeros(len(s), bool)
            for de, a, lado, ancho, _ in PISOS:
                signo = -1 if lado == 'D' else 1
                d = q * signo - np.interp(s, V.s, V.borde[signo])
                k |= (s > de + 1) & (s < a - 1) & (d > .4) & (d < ancho - .8)
                franja |= (s > de) & (s < a) & (d > -.5) & (d < ancho + .3)
            if m['k'] == 'bordes':   # las lenguas de pasto sobre el cemento salen
                m['f'] = m['f'][~franja[m['f']].all(1)]
            else:
                m['p'][k, 1] -= .1
            toca |= franja.any()
        if toca:
            guarda(ruta, mallas)


def torres(vias, radio=250):
    """Cajas de la ciudad de fondo demasiado cerca de la via."""
    ruta = CERROS.parent / 'horizonte' / 'bogota-torres.bin'
    b = gzip.decompress(ruta.read_bytes())
    k = struct.unpack('<I', b[:4])[0]
    n, i, cols = json.loads(b[4:4 + k])['n'], 4 + k, []
    for tipo in ['<i2', '<i2', '<u2'] + ['u1'] * 5:
        cols.append(np.frombuffer(b, tipo, n, i))
        i += -(-cols[-1].nbytes // 4) * 4
    v = np.array(json.load(open(vias))['CAL'])
    fuera = cKDTree(v[:, [1, 3]]).query(np.c_[cols[0] * 2., cols[1] * 2.])[0] < radio
    if fuera.any():
        cab = json.dumps(dict(n=int(n - fuera.sum()))).encode()
        cab += b' ' * (-(len(cab) + 4) % 8)
        sale = struct.pack('<I', len(cab)) + cab
        for c in cols:
            c = c[~fuera].tobytes()
            sale += c + bytes(-len(c) % 4)
        ruta.write_bytes(gzip.compress(sale, 9, mtime=0))
    return int(fuera.sum())


def principal(vias, hasta=4400):
    azar, cuenta = np.random.default_rng(57), collections.Counter()
    V = patios.Via(vias, hasta=hasta)
    cuenta['torres de fondo quitadas'] = torres(vias)
    quita(V, cuenta)
    for p in PLANOS:
        patios.aplana(V, *p)
    V = patios.Via(vias, hasta=hasta)
    Z = Piezas(hojas(True))
    for de, a, lado, ancho, piel in PISOS:
        cuenta['piso'] += patios.piso(Z, V, de, a, lado, ancho, piel, azar)[0]
    for de, a, lado, _, piel in PISOS:
        if piel == 'concreto':
            junta(V, Z, de + 1, a - 1, -1 if lado == 'D' else 1)
    hunde(V)
    K = Puesto(V, Z, azar)
    derecho(V, Z, K, azar)
    izquierdo(V, Z, K, azar)
    nuevas = collections.defaultdict(list)
    for m in [m for M in Z.mallas().values() for m in M]:
        c = m['p'][m['f']].mean(1)
        clave = np.floor(c[:, [0, 2]] / 1024).astype(int)
        for u in np.unique(clave, axis=0):
            nuevas['z-%d_%d' % tuple(u)].append(dict(m, f=m['f'][(clave == u).all(1)]))
        cuenta['triangulos'] += len(m['f'])
    for n, mallas in nuevas.items():
        guarda(CERROS / (n + '.bin'), une(lee(CERROS / (n + '.bin')), mallas))
    T = type('A', (), {'cerros': True})
    q = np.array(Z.choques, float).reshape(-1, 8)
    q[:, 4:6] -= 2000
    q[:, :6] = np.round(q[:, :6] * 100)
    C = ronda.lee_tabla(T, 'choques.bin', 8)
    s, d = lugar(V, (C[:, 0] + C[:, 2]) / 200, (C[:, 1] + C[:, 3]) / 200)
    viejo = zona(s, d, CASAS) | zona(s, d, [(a, b, q0, -6.2) for a, b, q0, _ in MUROS])   # la baranda metalica va antes y se queda
    cuenta['choques'], cuenta['choques quitados'] = len(q), int(viejo.sum())
    C = np.vstack([C[~viejo], q.astype(int)])
    ronda.deja(T, 'choques.bin', C, np.ones(len(C), bool))
    G = ronda.lee_tabla(T, 'arboles.bin', 6)
    s, d = lugar(V, G[:, 0] / 10, G[:, 1] / 10)
    fuera = (zona(s, d, [(a, b, max(q0, -17), min(q1, 17)) for a, b, q0, q1 in CASAS] + PELADO)) & (G[:, 3] > 0)
    G[fuera, 3] *= -1
    G = np.vstack([G, np.round([[x * 10, z * 10, G[np.hypot(G[:, 0] / 10 - x, G[:, 1] / 10 - z).argmin(), 2], h * 20, w * 20, k] for x, y, z, h, w, k in matas]).astype(G.dtype)])
    cuenta['matas'] = len(matas)
    ronda.deja(T, 'arboles.bin', G, np.ones(len(G), bool))
    cuenta['arboles quitados'] = int(fuera.sum())
    print(dict(cuenta))


if __name__ == '__main__':
    firmas() if sys.argv[1] == 'firmas' else principal(sys.argv[1])
