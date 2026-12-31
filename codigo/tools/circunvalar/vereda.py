"""Tercera parte de las casas de la via a Patios, entre los metros 4290 y 5756, segun fotos cada 24 m: potreros con cerca, tiendas junto al puente
peatonal, porton de los potreros, torreon rojo, ventas de piedra, de materas y de casas para perro, casas de la vereda y la llegada al Alto de Patios.

Uso, desde codigo/, una sola vez, despues de portones.py vias.json:  python3 tools/circunvalar/vereda.py vias.json
Usa la maquinaria de portones.py con otras listas. En los taludes que las fotos muestran tapados de matas siembra dos hileras de arbustos.
"""
import sys

import numpy as np

import patios
import portones as P
from negocios import UP, cuatroaguas, entramado, palma, yuca

P.CASAS = [(4290, 4346, -44, -4.6), (4385, 4582, -36, -4.6), (4644, 4728, -34, -4.6), (4822, 4908, -34, -4.6), (4988, 5012, -36, -4.6), (5090, 5112, -30, -4.6), (5120, 5180, -8, -4.6),
           (5160, 5232, -34, -4.6), (5252, 5764, -36, -4.6), (4318, 4366, 4.6, 34), (4440, 4534, 4.6, 34), (4730, 4772, 4.6, 32), (4941, 4966, 4.6, 16), (5108, 5284, 4.6, 34), (5434, 5566, 4.6, 32), (5636, 5710, 4.6, 26),
           (5730, 5750, 4.6, 22)]
P.CERCADO = True
P.MUROS = []
P.PUENTE = [(4440, 4472, -16, 16)]
P.PELADO = [(4290, 4342, 4.6, 48), (4800, 4850, -26, -4.6), (5056, 5092, -44, -4.6), (5160, 5250, -42, -4.6), (4940, 4984, 4.6, 24), (4776, 4822, 4.6, 32), (5110, 5124, -16, -4.6)]
P.PLANOS = [(4294, 4345, 'D', 14., 22.), (4440, 4580, 'D', 12., 18.), (4650, 4728, 'D', 9., 15.), (4782, 4796, 'D', 5., 9.), (4852, 4868, 'D', 5., 9.), (4988, 5014, 'D', 12., 18.),
            (5094, 5134, 'D', 7., 13.), (5162, 5250, 'D', 14., 22.), (5255, 5422, 'D', 12., 20.), (5466, 5590, 'D', 10., 16.), (5614, 5758, 'D', 12., 20.),
            (4342, 4364, 'I', 3., 9., 9), (4446, 4464, 'I', 6., 12., 9), (4484, 4538, 'I', 12., 20., 9), (4738, 4772, 'I', 13., 22., 12), (4776, 4822, 'I', 2.2, 3.6, 9), (4942, 4964, 'I', 6., 15., 9), (5106, 5134, 'I', 4., 9., 9),
            (5134, 5282, 'I', 12., 20., 12), (5438, 5494, 'I', 12., 20., 12), (5497, 5519, 'I', 5.6, 6.6, 9), (5520, 5562, 'I', 5., 12., 9), (5666, 5694, 'I', 6., 12., 9), (5728, 5750, 'I', 11., 18., 9)]
P.PISOS = [(4316, 4336, 'D', 14., 'destapado'), (4444, 4470, 'D', 8., 'destapado'), (4470, 4512, 'D', 5., 'concreto'), (4536, 4556, 'D', 10., 'destapado'), (4558, 4580, 'D', 8., 'destapado'),
           (4654, 4702, 'D', 4., 'concreto'), (4782, 4796, 'D', 4.5, 'destapado'), (4852, 4868, 'D', 4.5, 'destapado'), (4990, 5012, 'D', 12., 'lad_osc'), (5112, 5122, 'D', 7., 'cemento_piedra'),
           (5188, 5248, 'D', 12., 'grava'), (5256, 5424, 'D', 4.5, 'concreto'), (5514, 5590, 'D', 4.5, 'concreto'), (5614, 5758, 'D', 5., 'concreto'),
           (4448, 4508, 'I', 5., 'concreto'), (4742, 4770, 'I', 5., 'concreto'), (4944, 4963, 'I', 6., 'lad_osc'), (5162, 5172, 'I', 4., 'cemento_piedra'), (5180, 5262, 'I', 6., 'concreto'),
           (5440, 5494, 'I', 3.5, 'concreto'), (5535, 5546, 'I', 4., 'cemento_piedra'), (5668, 5682, 'I', 4., 'concreto'), (5730, 5748, 'I', 5., 'concreto')]
# de, a, distancias al sardinel, alto: taludes y bordes que las fotos muestran tapados de matas
TALUD_I = [(4364, 4414, 2.2, 7, 4.4), (4468, 4482, 5, 10, 3.), (4538, 4640, 2.4, 8, 3.8), (4640, 4694, 2.8, 8, 3.), (4710, 4736, 2.6, 7, 3.), (4824, 4942, 2.4, 8, 3.6),
           (4984, 5028, 2.6, 7, 2.8), (5082, 5104, 3., 8, 3.2), (5284, 5296, 2.6, 7, 3.), (5304, 5432, 3.2, 9, 3.2), (5498, 5518, 2.6, 4.4, 1.6), (5548, 5566, 5., 9, 3.), (5590, 5612, 3., 7, 2.6)]
TALUD_D = [(4348, 4412, 2.6, 7, 3.6), (4752, 4780, 3., 7, 3.4), (4872, 4966, 3.2, 8, 3.2), (4970, 4988, 3.4, 7, 3.4), (5014, 5022, 3.5, 7, 2.6), (5136, 5160, 3.6, 7, 2.6), (5590, 5613, 2.6, 8, 5.)]


def monte(V, lista, signo, g):
    for a, b, d0, d1, alto in lista:
        for s in np.arange(a, b, 2.3):
            for d in (g.uniform(d0, d0 + .9), g.uniform((d0 + d1) / 2, d1)):
                q = s + g.uniform(-.8, .8)
                h = alto * g.uniform(.7, 1.25) * (1 if d < (d0 + d1) / 2 else 1.25)
                x, y, z = V.en(q, signo * (V.b(np.array([q]), signo)[0] + d))
                P.matas.append((x, y, z, h, h * g.uniform(1., 1.4), 33))
        if signo > 0:   # rastrojo bajo al pie del talud
            for s in np.arange(a, b, 1.5):
                d, h = g.uniform(1.5, 2.3), g.uniform(.6, 1.5)
                x, y, z = V.en(s, V.b(np.array([s]), signo)[0] + d)
                P.matas.append((x, y, z, h, h * g.uniform(1.2, 1.7), 33))


def alambre(V, Z, signo, s0, s1, d, piel='madera', paso=2.8):
    S = np.arange(s0, s1, paso)
    Q = [Lote(V, Z, s, d, signo).o for s in S]
    for i, a in enumerate(Q):
        patios.barra(Z, a - UP * .5, a + UP * (1.25 + .12 * np.sin(i * 7)), .1, piel)
    for a, b in zip(Q, Q[1:]):
        for y in (.45, .8, 1.1):
            patios.barra(Z, a + UP * y, b + UP * y, .02, 'gris')
    Z.choque(np.array(Q), 1.1, 1)


def piedras(c, x0, x1, z, g, r=(.25, .55), piel='i_qpiedra'):
    for x in np.arange(x0, x1, 1.05):
        a, h, d = g.uniform(*r), g.uniform(*r), z + g.uniform(-.25, .25)
        c.cara([(x - a, -.2, d - a * .8), (x + a, -.2, d - a * .8), (x + a * .7, h, d - a * .4), (x - a * .7, h, d - a * .4)], (0, .3, -1), piel, 'cerca')
        c.cara([(x - a * .7, h, d - a * .4), (x + a * .7, h, d - a * .4), (x + a * .6, h * .9, d + a * .7), (x - a * .7, h * .85, d + a * .7)], (0, 1, 0), piel, 'cerca')
        for l in (-1, 1):
            c.cara([(x + l * a, -.2, d - a * .8), (x + l * a * .9, -.2, d + a), (x + l * a * .65, h * .88, d + a * .7), (x + l * a * .7, h, d - a * .4)], (l, .3, 0), piel, 'cerca')


def perrera(c, x, z, k, piel, techo):
    """Casa para perro de las que se venden en la orilla."""
    w, h = .42 * k, .62 * k
    c.caja(x - w, x + w, .08, h, z, z + 1.1 * k, piel, tipo='cerca')
    c.cara([(x - w, h, z), (x + w, h, z), (x + .01, h + .4 * k, z), (x - .01, h + .4 * k, z)], (0, 0, -1), piel, 'cerca')
    c.pano(x - .18 * k, x + .18 * k, .1, .48 * k, 'negro', z)
    for l in (-1, 1):
        q = [(x + l * (w + .12), h - .1, z - .12), (x + l * (w + .12), h - .1, z + 1.2 * k), (x, h + .45 * k, z + 1.2 * k), (x, h + .45 * k, z - .12)]
        c.cara(q, (l, 1, 0), techo, 'cerca', True)


def canasta(c, x, z, r, h, piel):
    c.caja(x - r, x + r, 0, h, z - r, z + r, piel, 'cafe', 'cerca')


class Lote(P.Lote):
    def seto(self, x0, x1, alto, z, g):
        n = len(P.matas)
        super().seto(x0, x1, alto, z, g)
        P.matas[n:] = [(*m[:5], 33) for m in P.matas[n:]]   # 33: mata cerrada desde el piso

    def posa(self, V, s, d, signo, tope=9):
        """Baja o sube la pieza hasta el terreno del fondo del lote."""
        y = V.suelo(np.array([float(s)]), np.array([signo * (V.b(np.array([float(s)]), signo)[0] + d)]))[0][0, 1] - self.o[1]
        if np.isfinite(y):
            self.o = self.o + UP * np.clip(y, -tope, tope)
        return self


def derecho(V, Z, K, g):
    L = lambda s, d, **k: Lote(V, Z, s, d, -1, **k)
    monte(V, TALUD_D, -1, g)
    # Prado con reja blanca, bodega oscura, y tiendas al fondo del lote de grava
    for s in (4297.5, 4303.5, 4309.5):
        L(s, 3.8).cerca(-3, 3, 1.4, 0, 'reja', 'blanco', mide=(2.4, 1.4))
    c = L(4307.5, 16.)
    c.muros(-9, 8, 3.8, 0, 12, 'oscuro', 'zinc')
    c.dosaguas(-9, 8, 0, 12, 3.8, 2., 'zinc', 'oscuro', .4)
    c.ventana(-7, 6.4, .6, 2.6, marco='turquesa', partes=9)
    c.aviso(-2, 4, 3.6, 4.6, 'negro', -.05, 'blanco')
    c.caja(-9, 8, 0, .5, -.12, 0, 'turquesa')
    c = L(4326, 16.)
    c.muros(-9, 8, 3.2, 0, 9, 'oscuro', 'zinc')
    for x0, k in ((-8.6, 'gris'), (-2.8, 'zinc_rojo'), (3., 'zinc_rojo')):
        c.pano(x0, x0 + 5, .1, 2.3, 'negro')
        c.aviso(x0, x0 + 5, 2.4, 3.2, k, 0, 'blanco')
        c.alero(x0, x0 + 5.2, -1.3, 0, 2.1, 2.4, k)
    c = L(4339.5, 5.6)
    c.muros(-4.4, 4.4, 3., 0, 8, 'ocre', 'zinc')
    c.aviso(-4.4, 4.4, 2.6, 3.5, 'rojo', 0, 'amarillo')
    c.pano(-3.6, -.4, .1, 2.3, 'negro')
    c.ventana(.6, 3.6, .9, 2.2, marco='blanco')
    c.alero(-4.8, 4.8, -1.3, 8.2, 2.4, 3.4, 'zinc')
    L(4337.5, 3.4).cerca(-3, 6, 1.2, 0, 'reja', 'blanco', mide=(2.4, 1.2))

    # Esquina de piedra: casa de teja alta, pilar con sombrero y casita de chimenea
    c = L(4415.5, 3.6)
    c.muro(-5, 4, 1.1, 0, 'i_qpiedra', .4)
    c.lamina('reja', -5, 4, 1.1, 2.2, .2, (2.4, 1.1))
    c = L(4413, 9.)
    c.muros(-5, 4.4, 3., 0, 9, 'panete', 'teja')
    c.dosaguas(-5, 4.4, 0, 9, 3., 3.8, 'teja', 'cafe_viejo', .7)
    c.ventana(-3, 1.6, .9, 2.3, marco='cafe')
    c = L(4420.6, 3.8)
    c.poste(0, .3, 1.9, 'i_qpiedra', .55)
    c.dosaguas(-.9, .9, -.7, 1.3, 1.9, .5, 'teja', 'i_qpiedra', .1)
    c = L(4430, 9.5)
    c.muros(-3.4, 3., 3., 0, 8, 'i_qpiedra', 'eternit')
    c.dosaguas(-3.4, 3., 0, 8, 3., 1.4, 'eternit', 'i_qpiedra', .3)
    c.pano(-.8, .8, 0, 2.2, 'negro')
    c.caja(3., 3.9, -1, 5.4, .4, 1.4, 'i_qpiedra')

    # Fila de casetas al fondo del puente
    c = L(4455, 10.)
    for x0, k, h in ((-9, 'cafe_viejo', 2.4), (-5.2, 'zinc_rojo', 2.5), (-1.2, 'zinc_rojo', 2.4), (3., 'oscuro', 2.6), (6.6, 'cal_sucia', 2.4)):
        c.muros(x0, x0 + 3.7, h, 0, 5, k, 'zinc')
        c.pano(x0 + .4, x0 + 3.2, .9 if k == 'cal_sucia' else .1, 2., 'negro' if k != 'cafe_viejo' else 'ladrillo_claro')
        c.alero(x0 - .1, x0 + 3.9, -1.5, 5.2, h - .3, h + .6, 'zinc' if x0 != -1.2 else 'lona')
        c.viga((x0, 0, -1.4), (x0, h - .3, -1.4), .09, 'madera')

    # Casa azul baja y edificio de ladrillo sobre blanco
    c = L(4467.5, 4.4)
    c.muros(-4, 3.2, 2.8, 0, 8, 'zinc_azul', 'eternit')
    c.ventana(-3.2, -.2, .9, 2.1, marco='zinc_rojo', reja='rojo')
    c.pano(1., 2.2, 0, 2.1, 'zinc_rojo')
    c.alero(-4.3, 3.4, -.9, 8.2, 2.7, 3.6, 'eternit')
    c = L(4478, 4.4)
    c.muros(-7, 7, 2.9, 0, 10, 'cal_sucia')
    c.caja(-7, 7, 2.9, 5.9, -.1, 10, 'ladrillo', 'cemento')
    for x in (-5.8, -1.8, 2.6):
        c.pano(x, x + 1.6, 3.4, 5.4, 'negro', -.1)
        c.reja(x, x + 1.6, 3.2, 4.2, -.3, 'negro', .2)
    c.pano(-6.2, -5., 0, 2.2, 'zinc_rojo')
    c.ventana(-3.6, -1., .8, 2.2, reja='blanco', partes=3)
    c.pano(.4, 1.6, 0, 2.2, 'blanco')
    c.ventana(3.4, 6., .8, 2.2, reja='blanco', partes=3)
    c.aviso(-3.4, 1.6, 2.5, 3.5, 'cal_sucia', -.1, 'rojo')
    c.alero(-7.4, 7.4, -.8, 10.2, 5.8, 6.6, 'zinc')

    # Tienda azul de dos pisos y cobertizo negro
    c = L(4494, 4.4)
    c.muros(-7, 7, 5.6, 0, 9, 'zinc_azul', 'zinc')
    for x in (-4.4, .2):
        c.pano(x, x + 3.4, 3.6, 4.9, 'negro')
    c.aviso(-5.4, .4, 2.5, 3.5, 'lona_azul', 0, 'blanco')
    c.caja(-7.1, .8, 2.3, 2.45, -.5, 0, 'lona_azul', tipo='cerca')
    c.ventana(-6.6, -4.4, .8, 2.1, partes=2)
    c.pano(-3.2, -.8, 0, 2.2, 'cal_sucia')
    c.ventana(1., 3.2, .9, 2.2, reja='blanco', partes=2)
    c.pano(4.6, 6.2, 0, 2.2, 'cal_sucia')
    c.alero(-7.3, 7.3, -.6, 9.2, 5.6, 6.3, 'zinc')
    c = L(4507, 4.6)
    c.muros(-5.6, 4, 3.1, 0, 7, 'oscuro', 'zinc')
    c.aviso(-1, 2., 1.9, 2.8, 'lona', 0, 'rojo')
    c.alero(-5.8, 4.2, -.7, 7.2, 3., 3.8, 'zinc')
    # Casitas de ladrillo hueco
    c = L(4518, 6.)
    c.muros(-6, 5, 2.5, 0, 6, 'ladrillo', 'eternit')
    c.alero(-6.4, 5.4, -1.4, 6.2, 2.2, 3.4, 'eternit')
    c.pano(-4, -2.8, 0, 2., 'cafe_viejo')
    c.ventana(-.6, 2.2, .9, 2., marco='blanco')
    c.muros(-7, 0, 5., 7, 13, 'ladrillo_claro', 'cemento')
    c.ventana(-5, -2, 3.2, 4.4, 7)
    c.muro(-6, 5.6, .7, -2.4, 'i_qpiedra')
    # Patio de reciclaje con porton de malla
    c = L(4531.5, 4.4)
    c.muros(-4.5, 4.5, 3., 0, 8, 'ocre', 'zinc')
    c.pano(-3, .4, 0, 2.4, 'negro')
    c.alero(-4.8, 4.8, -.8, 8.2, 2.9, 3.7, 'zinc')
    c = L(4546, 5.)
    c.cerca(-9, -3.4, 2.1, 0, 'malla', 'negro')
    c.muro(-9, 9, 2., 12, 'cal_sucia')
    c.muros(-7, 6, 2.8, 14, 20, 'panete', 'zinc')
    for i in range(16):   # chatarra y tablas
        x, z, a = g.uniform(1, 8), g.uniform(.6, 5), g.uniform(0, 3.1)
        h, l = g.uniform(.5, 1.4), g.uniform(.8, 1.7)
        c.viga((x - l * np.cos(a), .1, z - l * np.sin(a)), (x + l * np.cos(a), h, z + l * np.sin(a)), g.uniform(.08, .2), ('madera', 'rojo', 'gris', 'cafe')[i % 4])
    c.viga((4., 0, 6), (4., 4.6, 6), .1, 'gris')
    c.viga((7.6, 0, 6), (7.6, 4.6, 6), .1, 'gris')
    c.aviso(3.6, 8., 2.4, 4.8, 'zinc', 6, None)
    # Casa baja de zinc con cipreses redondos, y la amarilla al fondo de la trocha
    c = L(4563, 7.)
    c.muros(-6, 6, 2.5, 0, 8, 'cafe_viejo', 'eternit')
    c.cumbrera(-6, 6, 0, 8, 2.5, 1.4, 'eternit', 'cafe_viejo', .5)
    c.ventana(-5, -.6, .9, 2., marco='blanco', partes=4)
    c.ventana(2.6, 5., .9, 2., marco='blanco', partes=2)
    for x in (-4.8, .6):
        c.cilindro(x, -1.6, .8, -.1, 3., 'seto')
        c.cara([(x - .57, 3., -2.17), (x + .57, 3., -2.17), (x + .57, 3., -1.03), (x - .57, 3., -1.03)], (0, 1, 0), 'seto')
    c = L(4574, 20.)
    c.muros(-3.4, 4, 5., 0, 7, 'ocre', 'zinc')
    c.dosaguas(-3.4, 4, 0, 7, 5., 1.6, 'zinc', 'ocre', .4)
    for y in (1., 3.4):
        c.ventana(-2.4, 0, y, y + 1.2, marco='blanco')
        c.ventana(1., 3.2, y, y + 1.2, marco='blanco')
    c = L(4579.5, 4.)
    for i in range(6):
        c.muro(0, .4, 1.9, i * 2.4, 'i_qpiedra', 2.5)

    # Fonda de piedra con corredor, tienda verde de alero de palma y muro blanco
    c = L(4663, 4.6)
    c.muros(-8, 7, 2.7, 0, 8, 'i_qpiedra', 'zinc')
    c.pano(-5.6, -4., 0, 2.1, 'negro')
    c.pano(-.8, .8, 0, 2.2, 'negro')
    c.reja(-.8, .8, 0, 2.2, -.1, 'amarillo', .28, 4)
    c.pano(3.4, 5., .1, 2.1, 'negro')
    for x in (-7.8, -3.2, 1.8, 6.8):
        c.viga((x, -.2, -1.8), (x, 2.5, -1.8), .2, 'madera')
    c.alero(-8.4, 7.4, -2.1, 8.2, 2.5, 3.7, 'zinc')
    c.aviso(-1.8, 3., 3.2, 4.6, 'cal_sucia', -.6, 'ocre')
    c = L(4685, 4.4)
    c.muros(-7.4, 7, 5., 0, 9, 'cafe_viejo', 'zinc')
    c.pano(-7.4, 7, 0, 2.7, 'verde', 0, .06, 'medio')
    c.pano(-4.8, 5.6, 1.15, 2.4, 'ocre', -.07)
    c.pano(-3.6, -.4, 1.2, 2.3, 'negro', -.1)
    c.pano(.4, 2., 0, 2.3, 'cal_sucia', -.1)
    c.pano(2.6, 5., 1.2, 2.3, 'zinc_rojo', -.1)
    palma(c, -7.8, 7.4, -1.7, .2, 2.5, .8, g)
    c.pano(-6.6, 6.2, 3.5, 4.7, 'negro')
    for x in np.arange(-6.6, 6.3, 1.4):
        c.viga((x, 3.4, -.05), (x, 4.8, -.05), .1, 'madera')
    c.alero(-7.8, 7.4, -.8, 9.2, 4.9, 5.7, 'zinc')
    c = L(4695.5, 4.4)
    c.muro(-3.4, 3.6, 2., 0, 'cal_sucia')
    c.muros(-3, 5, 2.8, 4, 10, 'cal_sucia', 'zinc')
    # Puesto de fruta de tablas de colores, y casa de tejado de listones
    c = L(4706.5, 3.4)
    c.muros(-3, 1.8, 2.3, .6, 4, 'cafe_viejo', 'zinc')
    for i, k in enumerate(('verde', 'zinc_rojo', 'lona', 'ocre', 'guadua')):
        c.caja(-3, 1.8, .15 + i * .24, .34 + i * .24, -.1, 0, k, tipo='cerca')
    c.pano(-2.6, 1.4, 1.4, 2.2, 'negro', .6)
    c.alero(-3.4, 2.2, -1.2, 4.2, 2.1, 2.7, 'zinc_rojo')
    c.aviso(-2.4, .8, 2.6, 3.5, 'blanco', 0, 'rojo')
    c = L(4719.5, 6.5)
    c.muros(-3.4, 6, 2.5, 0, 6, 'oscuro', 'zinc')
    c.pano(-3.4, 6, 0, 2.5, 'oscuro', 0, .03)
    c.lamina('reja', -5, -3.4, 0, 2.6, 0, (2.4, 2.6))
    for x in np.arange(-3.6, 6.3, .8):
        c.viga((x, 2.5, -.4), (x, 3.7, 3), .08, 'blanco')
    c.viga((-3.6, 3.7, 3), (6.2, 3.7, 3), .1, 'blanco')

    # Portones de los potreros y cercas de postes
    for s, k, techo in ((4789, 'cafe', 'zinc_rojo'), (4860, 'oscuro', 'teja')):
        c = L(s, 4.4)
        for x in (-4.6, 4.8):
            c.viga((x, -.6, 0), (x, 3.4, 0), .24, k if k != 'oscuro' else 'negro')
        for x in np.arange(-4.4, 4.7, .3):
            c.viga((x, .1, 0), (x, 1.9, 0), .1, k if k != 'oscuro' else 'negro')
        for y in (.4, 1.6):
            c.viga((-4.6, y, .06), (4.8, y, .06), .1, k if k != 'oscuro' else 'negro')
        c.dosaguas(-5, 5.2, -.5, .6, 3.3, .35, techo, 'madera', .2)
        Z.choque(np.array([c.p(-4.6, 0, 0), c.p(4.8, 0, 0)]), 1.9, 1)
    c = L(4851, 4.2)
    c.cerca(-4, 3.6, 1.9, 0, 'malla', 'madera')
    c.cara([(-3.6, .1, .1), (3.2, .2, .1), (3.2, 1.8, .1), (-3.6, 1.9, .1)], (0, 0, -1), 'oscuro', dos=True)
    alambre(V, Z, -1, 4799, 4846, 4.6)
    c = L(4834, 18.).posa(V, 4834, 18, -1)
    c.muros(-3, 3, 3.4, 0, 5, 'panete', 'zinc')
    c.cilindro(0, 2.4, .9, 3.4, 5., 'oscuro')
    c = L(4822, 19.).posa(V, 4822, 19, -1)
    c.muros(-3, 3, 2.6, 0, 4, 'guadua', 'zinc')

    # Entrada de ladrillo del conjunto, con porteria
    c = L(5001, 12.5)
    c.muros(-3.6, 3.6, 2.9, 0, 3.4, 'cafe_viejo', 'cemento')
    c.caja(-4., 4., 2.9, 3.15, -.5, 3.9, 'oscuro', 'cemento')
    c.ventana(-3., 3., 1., 2.3, marco='negro', partes=5)
    for x in (-9.4, 4.4):
        c.lamina('reja_negra', x, x + 5, .1, 1.9, .6, (2., 1.9))
    Z.choque(np.array([c.p(-9.4, 0, .6), c.p(9.4, 0, .6)]), 1.9, 1)
    c = L(5010, 4.)
    c.muro(-2.6, 2.6, 1.3, 0, 'cal_sucia', .3)
    c.pano(-1.8, 1.8, .4, .95, 'oscuro')
    for x in np.arange(-2.6, 3, .9):
        yuca(K, 5010 + x, 9.6, g.uniform(1., 1.5), g)

    # Porton de pilares, potrero con malla azul y casa de techo verde
    c = L(5054, 4.6)
    for x in (-3., 3.):
        c.poste(x, 0, 2.7, 'i_qpiedra', .5)
    c.lamina('reja_negra', -2.5, 2.5, .1, 2.1, 0, (2., 2.1))
    Z.choque(np.array([c.p(-3, 0, 0), c.p(3, 0, 0)]), 2.1, 1)
    for s in np.arange(5061, 5092, 5.):
        L(s, 3.8).cerca(-2.6, 2.6, 2.1, 0, 'malla', 'azul')
    c = L(5102.5, 4.4)
    c.muros(-4, 5, 2.5, 0, 7, 'cal_sucia', 'zinc')
    c.pano(-4, -1.6, 0, 2.5, 'zinc_rojo', 0, .03)
    c.ventana(1., 3., .7, 2.1, marco='negro')
    c.cumbrera(-4, 5, 0, 7, 2.5, 1.9, 'verde', 'zinc_rojo', .6)

    # Vivero: camino de piedra, cerca de tabla con tablero verde y materas
    c = L(5127.5, 3.8)
    for x in np.arange(-5, 6.8, .3):
        c.caja(x, x + .27, -.3, 1.9 + .1 * np.sin(x * 5), 0, .05, 'guadua', tipo='cerca')
    Z.choque(np.array([c.p(-5, 0, 0), c.p(6.8, 0, 0)]), 1.9, 1)
    c.aviso(-3.4, 3.4, 1., 2.7, 'verde', -.05, 'blanco')
    c.seto(-5, 6, 1.2, -1.2, g)
    c = L(5110, 3.8)
    c.seto(-5, 2, 1.6, 0, g)
    for x in (-4, -2.6, -1, .8):
        canasta(c, x, -.9, .28, .5, 'cal_sucia')
    c = L(5148, 5.)
    c.cerca(-11, 10, 2., 0, 'malla', 'gris')
    c.cara([(-8, .1, .1), (4, .1, .1), (4, 1.9, .1), (-8, 1.9, .1)], (0, 0, -1), 'oscuro', dos=True)

    # Lote abierto con hilera de rocas
    for s in np.arange(5192, 5247, 6.):
        piedras(L(s, 2.6), -3, 3, 0, g)
    for s in np.arange(5164, 5250, 3.4):   # rastrojo del fondo
        x, y, z = V.en(s, -g.uniform(21, 27))
        P.matas.append((x, y, z, g.uniform(2.4, 4.6), g.uniform(3, 4.6), 33))

    # Casa roja y azul sobre muro blanco
    c = L(5260, 8.)
    c.muros(-4, 3.4, 2.3, 0, 6, 'cal_sucia', 'zinc')
    c.pano(-3.4, 2.8, .1, 2.1, 'cortina')
    for x in np.arange(-5, 4.5, 1.2):
        canasta(c, x, -3.4 + .4 * np.sin(x * 3), .3, .55, 'concreto')
    c.seto(-9, -5, 2.4, -2, g)
    c = L(5269, 5.)
    c.muros(-5.2, 5, 2.6, 0, 9, 'cal_sucia')
    c.caja(-5.2, 5, 2.6, 5.2, -.5, 9, 'zinc_rojo', 'cemento')
    c.caja(-5.3, 5.1, 2.5, 2.9, -.6, -.45, 'zinc_azul', tipo='cerca')
    c.ventana(-4.2, -1., 3.4, 4.6, -.5, marco='cafe', partes=3)
    c.ventana(1., 4., 3.4, 4.6, -.5, marco='zinc_azul', partes=3)
    c.pano(-.6, 1.8, 0, 2.2, 'blanco')
    c.reja(-.6, 1.8, .1, 2.2, -.1, 'gris', .2)
    c.dosaguas(-5.2, 5, -.5, 9, 5.2, 1.7, 'zinc', 'zinc_rojo', .8)

    # Chalets de madera con las casas para perro en venta
    c = L(5282, 6.2)
    c.muros(-5, 4, 2.7, 1.5, 9, 'cafe_viejo')
    c.pano(-4, 2.6, .1, 2.4, 'negro', 1.5)
    c.caja(-5.2, 4.2, 2.65, 2.9, -1., 9, 'madera')
    c.caja(-5, 4, 2.9, 5.2, 1., 9, 'cal_sucia')
    c.ventana(-4, 3, 3.5, 4.8, 1., marco='negro', partes=4)
    for x in np.arange(-5.1, 4.2, .24):
        c.viga((x, 2.9, -.9), (x, 3.9, -.9), .1, 'negro')
    for x in (-5, -.6, 4):
        c.viga((x, -.2, -.9), (x, 5.2, -.9), .18, 'negro')
    c.dosaguas(-5.4, 4.4, -1.2, 9, 5.2, 2., 'zinc', 'cal_sucia', .4, borde='negro')
    entramado(c, -5, 4, 2.9, 5.2, 1., 4)
    c = L(5293, 6.2)
    c.muros(-5, 5, 2.6, .5, 9, 'panete')
    c.caja(-5, 5, 2.6, 5., .5, 9, 'cal_sucia')
    c.ventana(-3.6, 3.6, 3.4, 4.6, .5, marco='cafe', partes=5)
    c.dosaguas(-5.2, 5.2, -.6, 9, 5., 2., 'cafe_viejo', 'cal_sucia', .4, borde='madera')
    c.alero(-5.4, 5.4, -1.7, .5, 2.3, 2.9, 'zinc_rojo')
    c.pano(-1, 1.2, 0, 2.2, 'negro', .5)
    c.seto(-5, -1.4, 1.9, -.6, g)
    c.seto(1.6, 5, 1.9, -.6, g)
    c = L(5287, 3.2)
    for x, z, k, a, b in ((-8.6, .4, 1.3, 'ocre', 'cafe'), (-6.8, 1.2, 1.1, 'guadua', 'zinc_rojo'), (-5.2, 0, 1.9, 'ladrillo_claro', 'cafe_viejo'), (-3., .7, 1.2, 'ocre', 'cafe'), (.8, 1.2, 1.1, 'ocre', 'zinc_rojo'),
                          (2.6, .5, 1.4, 'guadua', 'cafe'), (4.6, 1.3, 1.2, 'ladrillo_claro', 'zinc_rojo')):
        perrera(c, x, z, k, a, b)

    # Casita rosada con jardinera, edificio de ladrillo hueco y techo rojo
    c = L(5307, 4.6)
    c.muros(-6, 5, 2.4, 0, 7, 'rosado', 'zinc')
    c.ventana(-4.8, -3.2, 1.1, 2., marco='gris')
    c.pano(-1.6, 3.8, .05, 2.1, 'negro')
    for i in range(6):
        c.viga((-1.4 + i * .5, .1, -.6), (-.6 + i * .6, 1.3, .1), .16, ('cafe', 'madera', 'gris')[i % 3])
    c.alero(-6.2, 5.2, -1., 7.2, 2.3, 3., 'zinc')
    c.muros(-6, 3, 3.2, 8, 14, 'cal_sucia', 'zinc')
    c.dosaguas(-4, 3, 7, 14, 3.2, 2.2, 'zinc_rojo', 'cal_sucia', .5)
    c = L(5317.5, 3.8)
    c.muro(-5, 4.8, 1.1, 0, 'rosado', .2, 'rosado')
    c.muro(2.6, 4.8, 1.7, 1.6, 'rosado', .2, 'rosado')
    c.seto(-4.4, 4, 1.2, .6, g)
    c.muros(-5, 5, 2.6, 3.4, 9, 'rosado', 'zinc')
    c.pano(-4, 4, .9, 2.2, 'negro', 3.4)
    c.alero(-5.4, 5.4, 2.4, 9.2, 2.6, 3.2, 'zinc')
    c.muros(-6, 6, 8.4, 11, 19, 'ladrillo_claro', 'cemento')
    for x in (-4.6, -1., 2.6):
        c.ventana(x, x + 1.8, 5.8, 7.4, 11, marco='zinc_azul')

    # Casa anaranjada, porton blanco y vivero de la sabana
    c = L(5328.5, 5.)
    c.muros(-3.6, 3.6, 2.8, 0, 9, 'ocre')
    c.caja(-3.6, 3.6, 2.8, 5.6, -.5, 9, 'ocre', 'zinc')
    c.ventana(-2.8, -1., 3.5, 4.9, -.5, marco='blanco')
    c.pano(.2, 3., 3., 5., 'cafe_viejo', -.5)
    c.lamina('reja_negra', 0, 3.4, 2.9, 3.8, -1., (2., .9))
    c.alero(-3.8, 3.8, -2., 0, 2.4, 2.8, 'cal_sucia')
    c.alero(-4., 4., -1.1, 9.2, 5.6, 6.4, 'cafe_viejo')
    c = L(5336.6, 4.2)
    c.cerca(-4.2, 4.2, 2.4, 0, 'reja', 'blanco', mide=(3., 2.4))
    c.muros(-3, 4, 2.6, 10, 15, 'cal_sucia', 'zinc')
    c = L(5345.5, 4.6)
    for i in range(4):   # graderia de matas
        c.caja(-4.2, 4.2, -.3, .3 + i * .35, i * .9, i * .9 + .9, 'i_qpiedra', 'monte')
        for x in np.arange(-4, 4.2, .42):
            canasta(c, x, i * .9 + .45, .12, .3 + i * .35 + .2, 'oscuro')
        c.seto(-4.2, 4.2, 1., i * .9 + .2, g)
    c.aviso(-3.4, 4., 2.8, 5.4, 'cortina', 4.4, 'blanco')
    for x in (-3, 3.6):
        c.viga((x, 0, 4.4), (x, 3, 4.4), .12, 'gris')

    # Venta de materas bajo la polisombra, y muro con seto
    c = L(5355.5, 3.6)
    for x in (-4, 4.2):
        for z in (0, 3.4):
            c.viga((x, -.2, z), (x, 2.2 + z * .15, z), .12, 'madera')
    c.cara([(-4.4, 2.1, -.4), (4.6, 2., -.4), (4.6, 2.7, 3.8), (-4.4, 2.8, 3.8)], (0, 1, -.1), 'tela_verde', dos=True)
    for x in np.arange(-3.6, 3.9, .75):
        for z in (.2, 1.1, 2.1):
            r, h = g.uniform(.2, .36), g.uniform(.3, .85)
            canasta(c, x + g.uniform(-.1, .1), z, r, h, ('cal_sucia', 'concreto', 'ladrillo_claro', 'lona')[int(g.integers(4))])
    c.muros(-5, 3.4, 5., 5, 10, 'cafe_viejo', 'zinc')
    for y in (2.9, 3.6, 4.3):
        c.caja(-3.4, 2.6, y, y + .06, 4.6, 5, 'madera', tipo='cerca')
        for x in np.arange(-3.2, 2.5, .5):
            canasta(c, x, 4.8, .14, y + .38, 'ladrillo_claro') if y < 3 else c.caja(x - .14, x + .14, y + .06, y + .36, 4.66, 4.94, 'ladrillo_claro', tipo='cerca')
    c = L(5367, 4.6)
    c.muro(-6, 6, .8, 0, 'oscuro')
    c.seto(-6, 6, 1.9, .5, g)
    c = L(5369, 18)
    c.muros(-4, 4, 4.4, 0, 7, 'cal_sucia', 'zinc')
    c.dosaguas(-4, 4, 0, 7, 4.4, 1.5, 'zinc', 'cal_sucia', .5)
    c.ventana(-2.4, 2.4, 2.8, 3.9, marco='negro', partes=3)

    # Muro blanco con puerta negra y panel de grafiti, garaje blanco
    c = L(5384.5, 4.4)
    c.muro(-3.4, 5., 2.2, 0, 'cal_sucia')
    c.pano(-2.2, -1., 0, 2.1, 'negro')
    c.pano(.8, 4., .3, 2.1, 'zinc_rojo')
    c.grafiti(1.2, 3.6, .7, 1.8, 0, -.05)
    c.muros(-3, 5, 2.8, 3, 9, 'cafe_viejo', 'zinc')
    c.viga((1.6, 2.8, 5), (1.6, 5., 5), .24, 'negro')
    c = L(5393, 4.4)
    c.muros(-3.4, 4, 2.9, 0, 8, 'cal_sucia', 'eternit')
    c.pano(-2.6, 2.4, 0, 2.5, 'blanco')
    for x in (-2.4, -1.1, .2, 1.4):
        c.pano(x, x + .9, 1.4, 2.3, 'vidrio', 0, .05)
    c.muros(-3, 6, 5.4, 9, 16, 'ocre', 'zinc')
    c.ventana(-2, 5, 4., 5., 9, marco='gris', partes=6)

    # Tienda amarilla con pie de piedra bajo la casa anaranjada, y casa baja de ladrillo
    c = L(5403.5, 6.2)
    c.muros(-7, 6.6, 2.6, 0, 8, 'ocre')
    c.pano(-2., 6.6, 0, 2.6, 'amarillo', 0, .03, 'medio')
    c.pano(-7, -2.2, 0, 2.6, 'cafe_viejo', 0, .03, 'medio')
    for x in (-1.6, 3.6):
        c.pano(x, x + 1.9, 0, 2.2, 'negro', -.04)
    c.caja(.5, 3.4, -.3, .8, -.1, 0, 'i_qpiedra', tipo='cerca')
    c.pano(-6, -4.8, 1.2, 2.1, 'amarillo', -.05)
    c.alero(-7.3, 7, -1.1, .2, 2.5, 3.1, 'teja')
    c.caja(-7, 6.6, 2.6, 5.2, 3, 12, 'ocre', 'cemento')
    c.caja(-7, 0, 5.2, 8., 4, 12, 'ocre', 'zinc')
    c.ventana(-6, -1, 5.9, 7.4, 4, marco='cafe', partes=4)
    c.ventana(1, 6, 3.4, 4.6, 3, marco='cafe', partes=4)
    c.ventana(-5, -1, 3.4, 4.4, 3, marco='cafe', partes=3)
    c.cilindro(3, 7, .7, 5.2, 6.8, 'oscuro')
    c.cilindro(4.7, 7, .7, 5.2, 6.8, 'oscuro')
    c = L(5415.5, 4.8)
    c.muros(-4.8, 5, 2.5, 0, 7, 'ladrillo', 'eternit')
    c.alero(-5., 5.4, -1.2, 7.2, 2.4, 3.2, 'eternit')
    c.ventana(-3.6, -1.2, .8, 2., marco='negro')
    c.lamina('reja_negra', -3.8, 5, 0, 1.2, -1.2, (2., 1.2))
    Z.choque(np.array([c.p(-3.8, 0, -1.2), c.p(5, 0, -1.2)]), 1.2, 1)

    # Muro largo de ladrillo claro con calado, y muro de bloque blanco con columnas rojas
    for i, s in enumerate(np.arange(5424, 5467, 5.)):
        c, h = L(s, 3.), (2.9 if i in (1, 2) else 2.3)
        c.muro(-2.75, 2.75, h, 0, 'lad_claro')
        c.caja(-2.75, 2.75, 1.25, 1.4, -.05, 0, 'cafe_viejo', tipo='cerca')
        for x in np.arange(-2.6, 2.7, .44):
            c.caja(x, x + .22, 1.25, 1.4, -.1, -.04, 'lad_claro', tipo='cerca')
        if i in (0, 5, 7):
            c.grafiti(-1.8, 1.6, 1.45, 2.2, (6, 4, 0)[i % 3], -.02)
    c = L(5427, 14)
    c.muros(-5, 5, 3.6, 0, 8, 'cal_sucia', 'teja')
    c.cumbrera(-5, 5, 0, 8, 3.6, 1.6, 'teja', 'cafe_viejo', .6)
    c.lamina('reja_negra', -5, 5, 2., 3., -.6, (2., 1.))
    for i, s in enumerate(np.arange(5471, 5487, 5.)):
        c = L(s, 3.4)
        c.muro(-2.7, 2.7, 2., 0, 'cal_sucia')
        for y in np.arange(.2, 2., .2):
            c.caja(-2.7, 2.7, y, y + .015, -.01, 0, 'gris', tipo='cerca')
        c.caja(-2.7, -2.35, -.4, 2.25, -.08, .3, 'zinc_rojo')
        c.caja(-2.7, 2.7, 2., 2.15, -.05, .3, 'zinc_rojo')
        if i == 1:
            c.aviso(-1.6, 1.4, .5, 1.95, 'amarillo', 0, 'rojo')
        if i == 2:
            c.grafiti(-1.4, 2., 1., 1.8, 5)
    L(5490.5, 3.6).zinc(-2.2, 2.6, 2.5, 0, g)

    # Restaurante de techo rojo y blanco, y taller
    c = L(5501, 4.6)
    c.muros(-7.6, 7, 2.5, 0, 8, 'cafe_viejo', 'zinc')
    for x in (-6.8, -2.8, 2.6):
        c.pano(x, x + 3.2, .8, 2.2, 'negro')
        c.reja(x, x + 3.2, .8, 2.2, -.06, 'gris', .8)
    for x in (-7.4, -3.4, 1.4, 6.6):
        c.caja(x - .3, x + .3, -.3, 2.4, -.25, 0, 'i_qpiedra')
    X = np.linspace(-8, 7.4, 23)
    for i, (a, b) in enumerate(zip(X, X[1:])):
        k = 'zinc_rojo' if i % 5 not in (1, 3) else 'cal_sucia'
        for s in (1, -1):
            c.cara([(a, 2.35 - .02 * (s < 0), -1.), (b, 2.35 - .02 * (s < 0), -1.), (b, 3.8, 8.2), (a, 3.8, 8.2)], (0, s, 0), k)
    c = L(5512.5, 5.)
    c.muros(-3.6, 4, 3.6, 0, 8, 'cal_sucia', 'zinc')
    c.ventana(-2.8, -1., .9, 1.9, marco='negro')
    c.aviso(-1.2, 3.6, 2.2, 3.4, 'cal_sucia', 0, 'negro')
    c.pano(.6, 3., 0, 2., 'cafe_viejo')

    # Casona de madera y ladrillo de dos pisos, casas bajas y porton de malla
    c = L(5525, 5.)
    c.muros(-8, 6.6, 5.2, 0, 10, 'ladrillo', 'zinc')
    c.pano(-8, 6.6, 2.8, 5.2, 'cafe_viejo', 0, .04, 'medio')
    for x in (-7, -2.8, 1.6):
        c.ventana(x, x + 3.2, 3.5, 4.7, -.04, marco='cafe', partes=3)
    c.pano(-7, -3.4, 0, 2.2, 'negro')
    c.pano(-2.2, .4, 0, 2.2, 'cafe_viejo')
    c.pano(1.4, 5., 0, 2.3, 'guadua')
    c.alero(-3, 6.8, -1.3, 0, 2.4, 2.8, 'zinc')
    c.alero(-8.4, 7, -1., 10.2, 5.1, 6.3, 'zinc')
    c = L(5536.5, 9.)
    c.muros(-4, 5, 4.4, 0, 8, 'cafe_viejo', 'zinc')
    c.alero(-4.2, 5.2, -.8, 8.2, 4.4, 5.4, 'verde')
    c.muros(5, 10, 2.6, -2, 5, 'panete', 'eternit')
    c = L(5557, 4.4)
    c.cerca(-4.4, 6.4, 2., 0, 'malla', 'gris')
    for x in (-3, 2.4):
        c.aviso(x, x + 2.4, 1., 1.9, 'oscuro', 0, 'cortina')
    c.seto(-9, -4.6, 4., .6, g)

    # Bodega de ladrillo con ventanal de cuadros y porton de malla roja
    c = L(5569.5, 4.8)
    c.muros(-6, 6, 4., 0, 9, 'ladrillo_claro', 'cemento')
    c.caja(-6.1, 6.1, 2.9, 4.1, -.15, 0, 'cafe_viejo', tipo='cerca')
    c.pano(-1., 5., .9, 2.6, 'negro')
    c.reja(-1., 5., .9, 2.6, -.06, 'cortina', .75, 4)
    c = L(5580.5, 4.8)
    c.cerca(-4.8, 5, 2.4, 0, 'malla', 'rojo')
    c.alero(-5, 5.2, -.4, 5, 2.7, 3.1, 'lona')
    c.muros(-4.6, 5, 2.8, 5, 10, 'ocre', 'zinc')
    c.muros(-3, 6, 5.6, 12, 18, 'cal_sucia', 'cemento')

    # Locales negros con puertas de vidrio, bodega blanca, muro del aviso y portal rojo
    c = L(5626, 9.)
    c.muros(-8, 7, 4.2, 0, 9, 'oscuro', 'cemento')
    for x in (-6.4, .4):
        c.pano(x, x + 5, .1, 2.8, 'vidrio')
        c.reja(x, x + 5, .1, 2.8, -.06, 'gris', 1., 4)
    for x in (-6, -2, 2, 6):
        c.caja(x, x + .12, .0, .13, -6, -.4, 'amarillo', tipo='cerca')
    c = L(5637.5, 7.)
    c.muros(-4, 4, 5.4, 0, 9, 'cal_sucia', 'zinc')
    c.pano(-3, 3, .1, 2.3, 'turquesa')
    c.aviso(-2.6, 2.6, 2.6, 3.6, 'blanco', 0, 'oscuro')
    c = L(5650, 4.4)
    c.muro(-7.6, 8, .7, 0, 'i_qpiedra')
    c.aviso(-6.8, 7.6, 2.2, 4.4, 'lona', 1.4, 'oscuro')
    for x in (-7, 0, 7.8):
        c.viga((x, -.2, 1.5), (x, 4.6, 1.5), .16, 'cafe')
    for x in np.arange(-7, 8, 1.3):
        yuca(K, 5650 + x, 9.4, g.uniform(1.2, 1.9), g)
    c.muros(-8, 8, 3., 6, 13, 'oscuro', 'zinc')
    c = L(5667.5, 4.4)
    for x in (-4.4, 4.4):
        for z in (0, 4):
            c.viga((x, -.4, z), (x, 3.2, z), .3, 'cafe')
    c.alero(-5, 5, -.7, 4.7, 3.2, 3.5, 'zinc_rojo')
    c.caja(-5, 5, 3.1, 3.4, -.75, -.6, 'rojo', tipo='cerca')
    c.muros(-14, -5.4, 1., 3, 10, 'zinc_rojo')
    c.alero(-14.4, -5, 2.4, 11, 2.5, 3.6, 'zinc_rojo')
    for x in (-14, -9.6, -5.4):
        c.viga((x, 0, 3), (x, 2.6, 3), .16, 'cafe')
    c = L(5677, 4.6)
    c.muros(-4, 5, 2.6, 0, 7, 'panete', 'zinc')
    c.ventana(-.6, 4.4, .7, 2.2, marco='blanco', partes=5, reja='blanco')
    c.pano(-3.4, -1.4, .2, 1.8, 'cortina')
    c.alero(-4.2, 5.2, -.9, 7.2, 2.5, 3.3, 'zinc')

    # Casetas con baranda blanca y casa roja al fondo
    c = L(5692, 4.6)
    c.muros(-7, -2.6, 2.4, 0, 6, 'cal_sucia', 'zinc')
    c.muros(-2.6, 4.4, 2.5, 3, 8, 'zinc_rojo', 'zinc')
    c.cerca(-2.6, 3.4, 1.1, 0, 'reja', 'blanco', mide=(2.4, 1.1))
    for x in (-2.6, .6, 4.4):
        c.viga((x, 0, 0), (x, 2.5, 0), .13, 'madera')
    c.alero(-7.2, 4.8, -.9, 8.2, 2.4, 3.2, 'zinc')
    c.muros(-7, 5, 5.4, 13, 20, 'zinc_rojo', 'zinc')
    c.dosaguas(-7, 5, 13, 20, 5.4, 1.8, 'zinc_rojo', 'zinc_rojo', .5)
    c.ventana(-4, 3, 3.6, 4.8, 13, marco='blanco', partes=5)
    c = L(5704, 7.)
    c.muros(-3.4, 3.6, 2.6, 0, 5, 'lad_claro', 'zinc')
    c.dosaguas(-3.4, 3.6, 0, 5, 2.6, 1., 'zinc_rojo', 'lad_claro', .4)
    c.ventana(-2., 2., .9, 2.1, reja='negro', partes=3)

    # Terraza abierta de mesas altas y tiendas del Alto de Patios
    c = L(5721, 8.)
    c.caja(-9, 9, -.8, .35, 0, 8, 'ocre', 'cemento')
    for x in np.linspace(-9, 9, 6):
        for z in (0, 7.6):
            c.viga((x, 0, z), (x, 3., z), .14, 'gris')
    c.alero(-9.6, 9.6, -.8, 8.4, 3., 3.4, 'zinc')
    c.muros(-1.4, 2.6, 2.6, 3, 6, 'guadua', 'madera')
    for x in (-7, -4, 5, 7.6):
        c.mesa(x, 2.4, 'madera')
        c.silla(x + .9, 2.4, 'madera')
    Z.choque(np.array([c.p(-9, 0, 0), c.p(9, 0, 0)]), .5, 0)
    c = L(5739, 5.)
    c.muros(-5.6, 5, 3.2, 0, 8, 'zinc_rojo', 'zinc')
    c.pano(-4.8, 4.2, .1, 2.4, 'negro')
    c.aviso(-5.6, 5, 2.7, 3.9, 'rojo', 0, 'blanco')
    c.alero(-4, 1, -2.2, 0, 2.2, 2.6, 'lona_azul')
    for x in (-4, 1):
        c.viga((x, 0, -2.1), (x, 2.2, -2.1), .07, 'gris')
    c.caja(-4.6, 4, 0, .4, -1.9, -1.3, 'madera', tipo='cerca')
    c = L(5750.5, 4.8)
    c.muros(-6, 6, 2.5, 0, 7, 'cal_sucia', 'eternit')
    c.alero(-6.4, 6.4, -1.5, 7.2, 2.2, 3.3, 'eternit')
    c.pano(4., 5.4, 0, 2., 'verde')
    c.grafiti(-4.6, -1.8, .5, 1.9, 1)
    for x in (-6, 0, 6):
        c.viga((x, -.2, -1.4), (x, 2.2, -1.4), .12, 'azul')


def izquierdo(V, Z, K, g):
    L = lambda s, d, **k: Lote(V, Z, s, d, 1, **k)
    monte(V, TALUD_I, 1, g)
    # Potrero con cerca y latas viejas; portones de tabla
    alambre(V, Z, 1, 4291, 4321, 5.)
    c = L(4329, 4.6)
    c.zinc(-6, 7, 1.7, 0, g, 'zinc_rojo')
    c = L(4350, 4.)
    for x in np.arange(-1.2, 3.4, .3):
        c.caja(x, x + .27, -.3, 2., 0, .06, 'guadua', tipo='cerca')
    c.poste(-1.5, 0, 2.2, 'madera', .14)
    c.poste(3.6, 0, 2.2, 'madera', .14)
    Z.choque(np.array([c.p(-1.5, 0, 0), c.p(3.6, 0, 0)]), 2., 1)
    c.zinc(-4.4, -2., 1.7, 0, g, 'zinc_rojo')
    c.muros(-10, -5, 2.4, 9, 14, 'crema', 'zinc', 4)
    c.dosaguas(-10, -5, 9, 14, 2.4, 1., 'eternit', 'crema', .4)
    alambre(V, Z, 1, 4416, 4440, 6.5, 'blanco')
    # Porton del cipres y muro de piedra
    c = L(4452, 4.)
    c.muro(-8, -2.6, 1.6, 0, 'i_qpiedra', .3)
    c.cerca(-2.4, 4, 2.2, 0, 'reja', 'gris', mide=(3., 2.2))
    x, y, z = V.en(4446, 15)
    P.matas.append((x, y, z, 9., 8., 12))

    # Arco blanco, muros pintados y edificio blanco y rojo de vidrio
    c = L(4495, 5.)
    for x in (-2.8, 2.8):
        c.caja(x - .5, x + .5, -.6, 3., 0, 1.2, 'cal_sucia')
    c.caja(-3.4, 3.4, 3., 3.7, -.1, 1.3, 'cal_sucia', 'cemento')
    c.aviso(-2.6, 2.6, 3.8, 5., 'zinc_rojo', .4, 'ocre')
    c.muro(-10, -3.4, 1.9, 0, 'cal_sucia')
    c.grafiti(-9.4, -6.6, .2, 1.8, 2)
    c.grafiti(-6.4, -3.8, .2, 1.8, 6)
    c.muro(3.4, 9, 1.8, 0, 'oscuro')
    c.grafiti(3.8, 8.4, .1, 1.75, 0)
    c.muros(-9, -4, 2.8, 8, 13, 'panete', 'zinc')
    for s in (4508.8, 4514.6, 4520.4, 4526.2, 4531.6):   # muro del mural
        c = L(s, 3.)
        c.muro(-3, 3, 2.3, 0, 'oscuro', .3)
        c.grafiti(-2.7, 2.7, .1, 2.2, int(s) % 8)
    for s in np.arange(4507, 4534, 1.2):
        x, y, z = L(s, 3.9).o
        P.matas.append((x, y, z, 3.6, 2.2, 33))
    c = L(4519, 5.6)
    c.muros(-13, 11, 9.4, 0, 14, 'cal_sucia', 'cemento')
    for y in (2.8, 6.2):
        c.pano(-12, 10, y, y + 1.9, 'vidrio')
        for x in np.arange(-12, 10.1, 1.6):
            c.viga((x, y, -.05), (x, y + 1.9, -.05), .08, 'blanco')
    c.caja(-13.2, 11.2, 4.9, 5.6, -.2, 0, 'zinc_rojo', tipo='medio')
    c.caja(-13.2, 11.2, 8.4, 9.6, -.2, 0, 'zinc_rojo', tipo='medio')
    c.caja(10.2, 11.2, 2.4, 9.6, -.2, 0, 'zinc_rojo', tipo='medio')
    c.caja(-4, 3, 2.3, 4.9, -1.3, 0, 'cal_sucia', 'cemento')
    c.pano(-3.6, 2.6, 3., 4.6, 'vidrio', -1.3)

    # Portones de ladrillo de las casas de arriba
    for s in (4699, 4706):
        c = L(s, 4.4)
        for x in (-2.7, 2.7):
            c.poste(x, 0, 2.4, 'ladrillo_claro', .6)
            c.caja(x - .75, x + .75, 2.4, 2.6, -.75, .75, 'cemento')
        c.lamina('reja_negra', -2.1, 2.1, .1, 1.9, 0, (2., 1.9))
        Z.choque(np.array([c.p(-3.2, 0, 0), c.p(3.2, 0, 0)]), 2, 1)

    # Edificio de cuatro pisos y salon de piedra con porton anaranjado
    c = L(4747, 11.)
    c.muros(-7, 7, 11., 0, 16, 'crema', 'cemento', 5)
    c.caja(-3.6, 1.4, 0, 11., -.25, 0, 'ladrillo', tipo='medio')
    c.dosaguas(-7, 7, 0, 16, 11., 2., 'zinc_rojo', 'ladrillo', .4)
    for y in (1.2, 4., 6.8, 9.2):
        for x in (-6.2, -2.2, 3.):
            c.ventana(x, x + 2., y, y + 1.2, -.25 if x == -2.2 else 0, marco='blanco')
    c = L(4762, 7.)
    c.muros(-6, 6, 3.4, 0, 10, 'i_qpiedra', 'eternit')
    c.dosaguas(-6, 6, 0, 10, 3.4, 1.5, 'eternit', 'i_qpiedra', .3)
    c.pano(1., 4., 0, 2.6, 'ocre')
    c.cara([(-1.8, 2., -.05), (1.4 - .8, 2., -.05), (.6, 3.4, -.05), (-.6, 4.2, -.05)], (0, 0, -1), 'cafe_viejo', 'cerca')
    c.pano(-5., -4., 1., 2., 'negro')
    for s, k in ((4766.6, 1), (4759.6, 1), (4752.4, 1), (4745.4, 1)):
        c = L(s, 3.6)
        c.cerca(-3.6, 3.6, 1.8, 0, 'reja_negra', 'negro', mide=(2., 1.8))
    # Casas blancas arriba del muro de piedra
    for s, d, w in ((4780, 25, 5), (4792, 30, 6), (4803, 24, 5), (4813, 29, 6)):
        c = L(s, d)
        c.posa(V, s, d, 1)
        c.muros(-w, w, 5., 0, 8, 'cal_sucia', 'zinc', 5)
        c.alero(-w - .4, w + .4, -.6, 8.2, 5., 5.9, 'oscuro')
        for x in (-w + .8, .6):
            c.ventana(x, x + 2.4, 3.2, 4.5, marco='negro')
            c.pano(x, x + 1.6, .1, 2.2, 'negro')

    # Torreon rojo de la entrada, y caseta pintada
    c = L(4945, 7.5)
    c.cilindro(0, 0, 2., -1, 6.4, 'lad_osc')
    c.cara([(-1.4, 5.7, -1.4), (1.4, 5.7, -1.4), (1.4, 5.7, 1.4), (-1.4, 5.7, 1.4)], (0, 1, 0), 'cemento')
    for a in np.arange(0, 6.28, .785):
        x, z = 1.9 * np.cos(a), 1.9 * np.sin(a)
        c.caja(x - .35, x + .35, 6.3, 7.1, z - .35, z + .35, 'lad_osc')
    c.pano(-.35, .35, 2.4, 4., 'negro', -2.05)
    Z.choque(np.array([c.p(-1.8, 0, .6), c.p(-1.2, 0, -1.6), c.p(1.2, 0, -1.6), c.p(1.8, 0, .6)]), 4, 0)
    c.muro(2., 6., 2.2, 1.4, 'lad_osc')
    c.lamina('reja_negra', 6, 13, .1, 2., 1.4, (2., 1.9))
    c = L(4975, 6.)
    c.caja(-1.2, 1.2, -.8, 2.2, 0, 1.4, 'cal_sucia', 'cemento')
    c.pano(-1.1, 1.1, .3, 2.1, 'oscuro')
    c.pano(-1., -.1, .4, 1.6, 'zinc_rojo', 0, .05)
    alambre(V, Z, 1, 5030, 5080, 9.)

    # Venta de piedra en arrumes y muro de matas con porton de teja
    c = L(5120, 3.4)
    for i, x in enumerate(np.arange(-11.5, 11.5, 1.35)):
        k, h = ('ladrillo_claro', 'arenisca', 'laja_gris', 'rosado', 'cal_sucia', 'i_qpiedra')[int(g.integers(6))], g.uniform(.5, 1.5)
        c.caja(x, x + 1.1, -.2, h, 0, 1., k, 'arenisca' if k == 'arenisca' else 'concreto', 'cerca')
        for y in np.arange(.2, h, .2):
            c.caja(x - .02, x + 1.12, y, y + .03, -.03, 0, 'oscuro', tipo='cerca')
    Z.choque(np.array([c.p(-11.5, 0, 0), c.p(11.5, 0, 0)]), 1, 0)
    c.muros(-4, 11, 2.5, 7, 12, 'cafe_viejo', 'zinc')
    c.alero(-4.4, 11.4, 5.6, 12.2, 2.4, 3.2, 'zinc')
    c = L(5131, 6.)
    c.muros(-3, 5, 3.4, 0, 6, 'cal_sucia', 'zinc')
    c.aviso(-2.4, 4., 2.6, 3.6, 'blanco', 0, 'rojo')
    x, y, z = V.en(5116, 17)
    P.matas.append((x, y, z, 11., 11., 12))
    for s in (5150.5, 5156):
        L(s, 3.2).muro(-3, 3, 1.7, 0, 'seto', .5, 'seto')
    c = L(5142.5, 3.6)
    for x in (-3., 3.):
        c.poste(x, 0, 2.3, 'i_qpiedra', .5)
    c.lamina('reja', -2.5, 2.5, .1, 2., 0, (3., 2.))
    c.pano(-2.5, 2.5, .1, 1.2, 'cafe_viejo', .1)
    c.dosaguas(-3.8, 3.8, -.7, .9, 2.5, .6, 'teja', 'madera', .2)
    c.muro(-6, -3.5, 1.5, 0, 'i_qpiedra')
    c.muro(3.5, 5.2, 1.7, 0, 'i_qpiedra')
    Z.choque(np.array([c.p(-3, 0, 0), c.p(3, 0, 0)]), 2, 1)
    # Muro de piedra con baranda y garaje de teja
    c = L(5174.5, 3.4)
    c.muro(-3.4, 4.6, 2., 0, 'i_qpiedra', .35)
    c.lamina('reja', -3.4, 4.6, 2., 3., .2, (2.4, 1.))
    c.seto(-3.4, 4.6, 3.2, 1., g)
    c = L(5165.5, 3.8)
    c.muros(-3, 3, 2.4, 0, 5, 'i_qpiedra', 'teja')
    c.pano(-2.3, 2.3, 0, 2.1, 'zinc_rojo')
    c.dosaguas(-3.2, 3.2, -.6, 5, 2.4, .7, 'teja', 'i_qpiedra', .3)
    c.seto(-6.6, -3.2, 2.6, .4, g)

    # Edificio verde menta de dos pisos, tienda azul y escalera
    c = L(5187.5, 4.8)
    c.muros(-4.6, 4.6, 6., 0, 10, 'menta', 'cemento')
    c.caja(-4.7, 4.7, 5.9, 6.4, -.12, 0, 'menta', tipo='cerca')
    c.caja(-4.7, 4.7, 2.7, 2.85, -.1, 0, 'cal_sucia', tipo='cerca')
    for x in (-3.2, .8):
        c.ventana(x, x + 2.2, 3.6, 5., marco='blanco')
    c.pano(-1.2, 0, 0, 2.2, 'verde')
    c.pano(.8, 4., 0, 2.3, 'verde')
    c.cerca(-4.4, 4.4, 1., -1.4, 'reja', 'blanco', mide=(2.4, 1.))
    c = L(5201, 4.8)
    c.muros(-4, 4.6, 2.8, 0, 9, 'cal_sucia')
    c.caja(-4, 4.6, 2.8, 5.8, -.2, 9, 'ladrillo_claro', 'zinc')
    c.ventana(-3, 0, 3.6, 5., -.2, marco='zinc_azul', partes=3)
    c.ventana(1, 3.8, 3.6, 5., -.2, marco='zinc_azul', partes=3)
    c.pano(-3.4, 2., .1, 2.4, 'negro')
    c.alero(-4.2, 4.8, -1.8, 0, 2.4, 2.8, 'lona_azul')
    for x in (-2.8, -.8, 1.2):
        c.mesa(x, -1.2, 'azul')
        c.silla(x + .7, -1.2, 'azul')
    # Restaurante negro de mural y casita amarilla al fondo de la trocha
    c = L(5224, 5.)
    c.muros(-1, 7, 5.2, 0, 9, 'oscuro', 'cemento')
    c.grafiti(-.6, 6.6, 2.7, 4.9, 4, -.02)
    c.cerca(-1, 6.6, 2., -1.2, 'reja', 'azul', mide=(2.4, 2.))
    c = L(5216, 13.)
    c.muros(-3, 5, 3., 0, 7, 'ocre', 'cemento')
    c.pano(-3, 5, 0, 3., 'amarillo', 0, .03, 'medio')
    c.pano(2., 3.4, 0, 2.2, 'negro', -.04)
    c.ventana(-1.8, .6, 1., 2.2, -.04, marco='blanco')
    c.seto(-8, -3.4, 2.2, -5, g)

    # Cabana de tablas y local rojo; restaurante de franjas azules
    c = L(5239.5, 7.)
    c.muros(-4, 5, 2.6, 0, 7, 'arenisca', 'zinc')
    c.ventana(-3.2, .4, .8, 2.2, marco='guadua', partes=4)
    c.pano(1.4, 2.8, 0, 2.2, 'guadua')
    for x in (-4, 0, 5):
        c.viga((x, -.2, -1.8), (x, 2.4, -1.8), .16, 'guadua')
    c.alero(-4.6, 5.6, -2.2, 7.2, 2.3, 3.8, 'zinc')
    c.aviso(3., 5., 1., 2., 'turquesa', 0, 'blanco')
    c = L(5231, 5.)
    c.muros(-3.2, 4, 2.7, 0, 9, 'zinc_rojo')
    c.caja(-3.2, 4, 2.7, 5.6, -.3, 9, 'cal_sucia', 'zinc')
    c.pano(-1., 4, 2.7, 5.6, 'rojo', -.3, .03, 'medio')
    c.ventana(-.4, 3.4, 3.6, 4.9, -.33, marco='blanco', partes=4)
    c.reja(-2.8, 3.6, .1, 2.5, -.08, 'blanco', .3, 5)
    c = L(5257.5, 10.)
    c.muros(-7, 7, 2.8, 0, 7, 'cal_sucia', 'zinc')
    c.pano(-6.4, 6., 1.1, 2.3, 'negro')
    for i in range(5):
        c.caja(-7, 7, .05 + i * .2, .25 + i * .2, -1.6, -1.5, 'blanco' if i % 2 == 0 else 'azul', tipo='cerca')
    c.aviso(-6.6, 0, 2.6, 3.4, 'cal_sucia', 0, 'azul')
    c.pano(5.6, 7, 0, 2.8, 'amarillo', 0, .04)
    c.alero(-7.3, 7.3, -1.7, 7.2, 2.6, 3.2, 'zinc')
    Z.choque(np.array([c.p(-7, 0, -1.6), c.p(7, 0, -1.6)]), 1, 1)
    c = L(5272, 3.6)
    c.seto(-6, 6, 3.6, 1.4, g)
    c.caja(-1.6, 2.4, 0, .5, -.6, -.5, 'blanco', tipo='cerca')
    c.pano(-1.2, 2., .15, .35, 'oscuro', -.6)
    c = L(5284, 6.5)
    cuatroaguas(c, -2, 2, 0, 4, 2.3, .8, 'lona_azul')
    for x in (-1.9, 1.9):
        for z in (.1, 3.9):
            c.viga((x, -.2, z), (x, 2.4, z), .07, 'blanco')

    # Casa blanca de balcon, casa gris y edificio verde con azotea
    c = L(5466.5, 4.4)
    c.muros(-4.4, 4.4, 2.8, 0, 9, 'cal_sucia')
    c.caja(-4.4, 4.4, 2.8, 5.2, .9, 9, 'cal_sucia', 'zinc')
    c.caja(-4.4, 4.4, 2.7, 2.85, -.2, .9, 'madera')
    c.pano(1.6, 2.8, 0, 2.2, 'cal_sucia')
    c.ventana(-2.2, .2, 1.2, 2.2, marco='negro')
    for x in (-3.6, 1.):
        c.ventana(x, x + 2., 3.5, 4.6, .9, marco='cafe')
    for y in (3.3, 3.8):
        c.viga((-4.4, y, -.15), (4.4, y, -.15), .08, 'negro')
    for x in (-4.4, -1.5, 1.5, 4.4):
        c.viga((x, 2.8, -.15), (x, 5.2, -.15), .12, 'negro')
    c.dosaguas(-4.6, 4.6, -.4, 9, 5.2, 1.4, 'zinc', 'ladrillo_claro', .3)
    c = L(5457, 4.6)
    c.muros(-5, 5, 2.7, 0, 9, 'lona', 'zinc')
    c.pano(-5, 5, 0, 2.7, 'cemento', 0, .03, 'medio')
    c.pano(-1.4, -.2, 0, 2.1, 'cal_sucia', -.04)
    c.ventana(-4.4, -2., .8, 2., -.04, reja='blanco', partes=3)
    c.ventana(.4, 3., .8, 2., -.04, reja='blanco', partes=3)
    c.caja(-5, 0, 2.7, 5.4, .3, 9, 'gris', 'zinc')
    c.ventana(-4, -1, 3.5, 4.6, .3, partes=3)
    c = L(5447, 4.6)
    c.muros(-4.6, 4.6, 7.4, 0, 9, 'ladrillo_claro', 'cemento')
    c.pano(-4.6, 4.6, 0, 7.4, 'verde', 0, .04, 'medio')
    c.ventana(-3.4, .4, 4.8, 6.1, -.04, marco='negro', partes=3)
    c.pano(-3.6, -1.2, 1.4, 2.5, 'negro', -.05)
    c.pano(1., 2.2, 0, 2.2, 'negro', -.05)
    c.pano(3., 4., 1.2, 2.1, 'negro', -.05)
    c.caja(-4.6, 4.6, 7.4, 8.2, 0, .2, 'lona')
    for x in np.linspace(-4.5, 4.5, 6):
        c.viga((x, 8.2, .1), (x, 9.6, .1), .1, 'cemento')
    c.alero(-5, 5, -.5, 9.2, 9.6, 10.2, 'cafe_viejo')

    # Casa larga blanca de piso negro y tienda de toldo rojo
    c = L(5486, 4.6)
    c.muros(-6, 5.4, 5., 0, 9, 'cal_sucia', 'zinc')
    c.pano(-6, 5.4, 0, 2.5, 'oscuro', 0, .04, 'medio')
    for x in (-5.2, -1.4, 2.2):
        c.ventana(x, x + 2.6, 3.4, 4.4, marco='negro', partes=3)
    c.pano(-3, 2, .1, 2.2, 'negro', -.05)
    c.alero(-6.3, 5.7, -.6, 9.2, 5., 5.7, 'zinc')
    c = L(5475, 4.6)
    c.muros(-4, 5, 4.6, 0, 9, 'cal_sucia', 'zinc')
    c.alero(-4.3, 5.3, -.8, 9.2, 4.6, 5.3, 'verde')
    c.ventana(-2.8, -.4, 3.2, 4.2, marco='blanco')
    c.ventana(1.4, 4., 3.2, 4.2, marco='blanco')
    c.pano(-3.6, 4.6, .1, 2.2, 'negro')
    c.alero(-4.2, 5.2, -2., 0, 2.2, 2.7, 'zinc_rojo')
    c.muros(-5, 3, 7., 10, 17, 'ladrillo_claro', 'cemento')
    c.ventana(-3.6, 1.4, 5., 6.2, 10, marco='zinc_azul', partes=4)

    # Muro alto de matas; portones de piedra y teja, casa de techo rojo
    c = L(5508, 6.)
    c.muro(-9, 10, 4., 0, 'i_qpiedra', .4)
    c.seto(-9, 10, 5.4, .8, g)
    for s, gira in ((5531, 0), (5543, 0)):
        c = L(s, 5.)
        for x in (-2.6, 2.8):
            c.poste(x, 0, 2.5, 'i_qpiedra', .5)
        c.pano(-2.1, 2.3, 0, 2.2, 'cafe_viejo')
        c.dosaguas(-3.4, 3.6, -.7, .9, 2.5, .6, 'teja' if s == 5543 else 'cafe_viejo', 'madera', .2)
        c.muro(-6.2, -3., 2.1, .1, 'i_qpiedra')
        c.muro(3.2, 6.2, 2.1, .1, 'i_qpiedra')
        Z.choque(np.array([c.p(-2.6, 0, 0), c.p(2.8, 0, 0)]), 2.2, 2)
    c = L(5532, 17., sube=1.6)
    c.muros(-6, 6, 3., -1, 8, 'cal_sucia', 'zinc', 4)
    cuatroaguas(c, -6.8, 6.8, -2, 9, 3., 2.6, 'zinc_rojo')
    for x in (-3, 2.4):
        c.caja(x, x + 1.4, 3.6, 5., -.8, 1, 'cal_sucia')
        c.dosaguas(x - .1, x + 1.5, -.9, 1.4, 5., .7, 'zinc_rojo', 'cal_sucia', .15)
        c.pano(x + .3, x + 1.1, 3.8, 4.7, 'negro', -.8)
    for s in np.arange(5570, 5592, 5.):   # cerca oscura en lo alto
        c = L(s, 8.5).posa(V, s, 8.5, 1)
        c.zinc(-2.6, 2.6, 1.9, 0, g, 'cafe_viejo')
    c = L(5601, 5.4)
    c.pano(-2., 2., 0, 2.3, 'negro')
    for x in (-2.2, 2.2):
        c.poste(x, .1, 2.6, 'cal_sucia', .25)

    # Quioscos amarillo y azul, rejas blancas y cabana del filo
    c = L(5673, 4.)
    c.caja(-1.6, 1.8, -.3, 2.5, 0, 2.4, 'ocre', 'zinc')
    c.pano(-1.6, 1.8, -.3, 2.5, 'amarillo', 0, .03, 'medio')
    c.pano(-.8, .8, 1.1, 2., 'negro', -.04)
    c.alero(-1.9, 2.1, -.5, 2.7, 2.5, 2.7, 'zinc')
    c.cerca(2.4, 9, 1.8, 1.4, 'reja', 'blanco', mide=(2.4, 1.8))
    c.cerca(-9, -2, 1.7, 1.6, 'reja', 'blanco', mide=(2.4, 1.7))
    c = L(5689.5, 3.8)
    c.caja(-3, 3, -.3, 2.3, 0, 2.4, 'zinc_azul', 'zinc')
    c.pano(-2.4, 1.4, 1., 2., 'cortina')
    c.aviso(-1.6, 1., .3, .9, 'lona_azul', 0, 'blanco')
    c.alero(-3.3, 3.3, -.6, 2.6, 2.3, 2.7, 'zinc')
    c = L(5697, 20.)
    c.muros(-4, 4, 5.4, 0, 7, 'menta', 'zinc', 5)
    c.dosaguas(-4, 4, 0, 7, 5.4, 1.6, 'zinc', 'verde', .5)
    c.ventana(-3, 3, 3.4, 4.6, marco='blanco', partes=5)
    c.lamina('reja', -4, 4, 2.5, 3.4, -1., (2.4, .9))
    alambre(V, Z, 1, 5698, 5712, 5.)

    # Bar azul de dos pisos junto a la estacion
    c = L(5740.5, 7.)
    c.muros(-3.8, 4, 3.6, 0, 8, 'lona_azul', 'cemento')
    c.pano(-2.8, 3., .05, 2.4, 'negro')
    c.aviso(-3.8, 4, 2.6, 3.6, 'azul', 0, 'blanco')
    c.caja(-3., 3., 3.6, 6.2, 1.6, 8, 'arenisca', 'cemento')
    c.ventana(-2.4, .4, 4.2, 5.4, 1.6, marco='blanco', partes=3)
    c.lamina('reja_negra', -3.6, 3.8, 3.6, 4.5, .1, (2., .9))
    c.alero(-3.6, 3.6, .6, 8.2, 6.2, 6.6, 'zinc')


if __name__ == '__main__':
    P.derecho, P.izquierdo = derecho, izquierdo
    P.principal(sys.argv[1], 5900)
