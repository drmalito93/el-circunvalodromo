"""Casas y negocios de la via a Patios entre los metros 3346 y 3566, segun fotos cada 16 m: quiosco de palma, chalets, tienda rosada, casa de
madera amarilla, asadero y, al frente, el edificio blanco de vidrio, la tienda blanca y el muro de piedra con toldo.

Uso, desde codigo/, una sola vez, despues de piedras.py y antes de dorso.py:  python3 tools/circunvalar/negocios.py vias.json
                    python3 tools/circunvalar/negocios.py pinturas       (dibuja antes las pinturas gastadas; se puede repetir)
Quita las casas genericas de la primera fila, empareja la franja del costado derecho de quien baja y pone las nuevas sobre ella. Las medidas salen
de las fotos a ojo. Los avisos van sin nombre: solo dicen que se vende, o nada.
"""
import collections
import gzip
import json
import re
import struct
import sys

import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components

import patios
import ronda
from bordes import JS, Piezas, guarda, lee
from mundo import CERROS, hojas, une
from piedras import Puesto

UP = np.array([0, 1., 0])
PAL = dict(blanco=0, azul=1, amarillo=2, rojo=3, oscuro=4, gris=5, crema=6, cafe=7, verde=8, celeste=9, naranja=11, cemento=12, madera=13, negro=14)
patios.MOJON.update(PAL)
VIEJOS = {'vidrio': (52, 66, 78), 'turquesa': (120, 176, 178), 'zinc_azul': (74, 128, 176), 'lona_azul': (52, 142, 178), 'rosado': (206, 128, 134), 'zinc_rojo': (168, 62, 58),
          'ladrillo_claro': (196, 122, 84), 'ocre': (206, 150, 52), 'menta': (86, 156, 132), 'cortina': (168, 168, 164), 'lona': (206, 200, 186), 'cafe_viejo': (84, 58, 42),
          'cal_sucia': (216, 212, 202), 'zinc': (138, 142, 142), 'guadua': (150, 98, 50), 'palma': (150, 122, 80)}   # columnas de la capa pintura_vieja
MOSAICO = dict(teja=3., eternit=3., ladrillo=4., i_qpiedra=4., hojarasca=2.2, panete=4., i_cal=4., i_qmadera=3., piedra=4., tabla_roja=1.6)
DE, A = 3346.5, 3538.   # costado derecho
PISOS = [(3345, 3492, 6., 'concreto'), (3486, 3509, 2.6, 'concreto'), (3503, 3574, 5., 'concreto')]   # de, a, ancho, textura
IZQ = [(3345, 3378, 5, 15), (3322, 3378, 17, 60), (3384, 3412, 4, 13)]   # de, a, distancias al eje: lo que sale del costado izquierdo


class Casa:
    """Marco de una casa: x a lo largo de la via, z hacia adentro del lote, y hacia arriba. El cero es la mitad del frente, al nivel del anden."""

    def __init__(self, V, Z, s, d, signo=-1, gira=0., sube=.1):
        h = np.interp(s, V.s, V.h)
        self.Z, b = Z, V.b(np.array([float(s)]), signo)[0]
        u = np.subtract(V.en(s + 1, 0), V.en(s, 0)) * [1, 0, 1]
        u /= np.linalg.norm(u)
        w = signo * np.array([np.cos(h), 0, np.sin(h)])
        self.o = np.array(V.en(s, signo * (b + d))) + UP * sube
        c, n = np.cos(gira), np.sin(gira)
        self.u, self.w = u * c + w * n, w * c - u * n
        if signo > 0:   # visto desde la via, x siempre crece hacia la derecha
            self.u = -self.u

    def p(self, x, y, z):
        return self.o + self.u * x + UP * y + self.w * z

    def cara(self, q, n, piel, tipo='medio', dos=False):
        q = [self.p(*a) for a in q]
        n = self.u * n[0] + UP * n[1] + self.w * n[2]
        for g in ((1, -1) if dos else (1,)):
            if piel in VIEJOS:
                i = list(VIEJOS).index(piel)
                a, b = (i + .12) / 16, (i + .88) / 16
                k = 1 if piel == 'vidrio' else max(1, round(np.linalg.norm(q[2] - q[1]) / 3))
                self.Z.cara(q, [[a, k * .98], [b, k * .98], [b, .02], [a, .02]], n * g, 'pintura_vieja', tipo)
            elif piel in PAL:
                patios.tapa(self.Z, q, n * g, piel, tipo)
            else:
                m = MOSAICO.get(piel, 4.)
                a, b = np.linalg.norm(q[1] - q[0]) / m, np.linalg.norm(q[2] - q[1]) / m
                self.Z.cara(q, [[0, b], [a, b], [a, 0], [0, 0]], n * g, piel, tipo)

    def caja(self, x0, x1, y0, y1, z0, z1, piel, tapa=None, tipo='medio'):
        self.cara([(x0, y0, z0), (x1, y0, z0), (x1, y1, z0), (x0, y1, z0)], (0, 0, -1), piel, tipo)
        self.cara([(x0, y0, z1), (x1, y0, z1), (x1, y1, z1), (x0, y1, z1)], (0, 0, 1), piel, tipo)
        for x, n in ((x0, -1), (x1, 1)):
            self.cara([(x, y0, z0), (x, y0, z1), (x, y1, z1), (x, y1, z0)], (n, 0, 0), piel, tipo)
        self.cara([(x0, y1, z0), (x1, y1, z0), (x1, y1, z1), (x0, y1, z1)], (0, 1, 0), tapa or piel, tipo)
        if y0 > .5:
            self.cara([(x0, y0, z0), (x1, y0, z0), (x1, y0, z1), (x0, y0, z1)], (0, -1, 0), piel, tipo)

    def muros(self, x0, x1, y1, z0, z1, piel, tapa='cemento', hondo=5.):
        """Cuerpo de la casa, con cimiento hasta el terreno de atras, y su choque."""
        self.caja(x0, x1, -hondo, y1, z0, z1, piel, tapa)
        self.Z.choque(np.array([self.p(x0, 0, z1), self.p(x0, 0, z0), self.p(x1, 0, z0), self.p(x1, 0, z1)]), y1, 0)

    def pano(self, x0, x1, y0, y1, color, z=0., sale=.03, tipo='cerca'):
        self.cara([(x0, y0, z - sale), (x1, y0, z - sale), (x1, y1, z - sale), (x0, y1, z - sale)], (0, 0, -1), color, tipo)

    def viga(self, a, b, g, color):
        a, b = self.p(*a), self.p(*b)
        if color not in VIEJOS:
            return patios.barra(self.Z, a, b, g, color)
        t, u = (b - a) / np.linalg.norm(b - a), (list(VIEJOS).index(color) + .5) / 16
        e = np.cross(t, [0, 1., 0] if abs(t[1]) < .9 else [1., 0, 0])
        e *= g / 2 / np.linalg.norm(e)
        f = np.cross(t, e)
        for o, w in ((e, f), (-e, f), (f, e), (-f, e)):
            self.Z.cara([a + o - w, b + o - w, b + o + w, a + o + w], [[u, .2], [u, .8], [u, .8], [u, .2]], o, 'pintura_vieja', 'cerca')

    def ventana(self, x0, x1, y0, y1, z=0., marco='blanco', partes=2, reja=None):
        self.pano(x0, x1, y0, y1, 'vidrio', z)
        for a, b in (((x0, y0), (x1, y0)), ((x0, y1), (x1, y1)), ((x0, y0), (x0, y1)), ((x1, y0), (x1, y1))):
            self.viga((*a, z - .05), (*b, z - .05), .09, marco)
        for x in np.linspace(x0, x1, partes + 1)[1:-1]:
            self.viga((x, y0, z - .05), (x, y1, z - .05), .06, marco)
        if reja:
            self.reja(x0, x1, y0, y1, z - .12, reja, .22)

    def reja(self, x0, x1, y0, y1, z, color, cada=.16, trav=2):
        for x in np.arange(x0, x1 + .01, cada):
            self.viga((x, y0, z), (x, y1, z), .035, color)
        for y in np.linspace(y0, y1, trav):
            self.viga((x0, y, z), (x1, y, z), .05, color)

    def costado(self, x, z0, z1, y0, y1, color, partes=2, marco='blanco'):
        """Ventana en la pared lateral."""
        n = np.sign(x) or 1
        self.cara([(x + n * .03, y0, z0), (x + n * .03, y0, z1), (x + n * .03, y1, z1), (x + n * .03, y1, z0)], (n, 0, 0), color, 'cerca')
        for z in np.linspace(z0, z1, partes + 1):
            self.viga((x + n * .05, y0, z), (x + n * .05, y1, z), .07, marco)
        for y in (y0, y1):
            self.viga((x + n * .05, y, z0), (x + n * .05, y, z1), .07, marco)

    def dosaguas(self, x0, x1, z0, z1, y, alto, piel, tapia, alero=.5, fondo=True, borde='cafe'):
        """Cumbrera hacia adentro del lote: el triangulo mira a la via."""
        m, k = (x0 + x1) / 2, alto / ((x1 - x0) / 2)
        for a, n in ((x0 - alero, -1), (x1 + alero, 1)):
            q = [(a, y - alero * k + .1, z0 - alero), (a, y - alero * k + .1, z1 + alero), (m, y + alto + .1, z1 + alero), (m, y + alto + .1, z0 - alero)]
            self.cara(q, (n * k, 1, 0), piel)
            self.cara([(a_, b - .07, c) for a_, b, c in q], (-n * k, -1, 0), 'madera')
            self.viga(q[0], q[3], .2, borde)
        for z, n in ((z0, -1), (z1, 1)):
            self.cara([(x0, y, z), (x1, y, z), (m, y + alto, z), (m, y + alto, z)][:3] + [(m - .01, y + alto, z)], (0, 0, n), tapia)

    def cumbrera(self, x0, x1, z0, z1, y, alto, piel, tapia, alero=.5):
        """Cumbrera a lo largo de la via."""
        m, k = (z0 + z1) / 2, alto / ((z1 - z0) / 2)
        for a, n in ((z0 - alero, -1), (z1 + alero, 1)):
            q = [(x0 - alero, y - alero * k + .1, a), (x1 + alero, y - alero * k + .1, a), (x1 + alero, y + alto + .1, m), (x0 - alero, y + alto + .1, m)]
            self.cara(q, (0, 1, n * k), piel)
            self.cara([(a_, b - .07, c) for a_, b, c in q], (0, -1, -n * k), 'madera')
        for x, n in ((x0, -1), (x1, 1)):
            self.cara([(x, y, z0), (x, y, z1), (x, y + alto, m), (x, y + alto, m - .01)], (n, 0, 0), tapia)

    def alero(self, x0, x1, z0, z1, y0, y1, piel, abajo='madera', filo=None):
        """Techo de una agua: y0 en z0 (afuera), y1 en z1."""
        q = [(x0, y0, z0), (x1, y0, z0), (x1, y1, z1), (x0, y1, z1)]
        self.cara(q, (0, 1, -(y1 - y0) / (z1 - z0)), piel)
        self.cara([(a, b - .06, c) for a, b, c in q], (0, -1, 0), abajo)
        if filo:
            self.cara([(x0, y0 - .3, z0), (x1, y0 - .3, z0), (x1, y0 + .02, z0), (x0, y0 + .02, z0)], (0, 0, -1), filo, dos=True)

    def silla(self, x, z, color, mira=1):
        self.caja(x - .21, x + .21, .4, .45, z - .21, z + .21, color, tipo='cerca')
        self.cara([(x - .21, .45, z + .21 * mira), (x + .21, .45, z + .21 * mira), (x + .21, .85, z + .24 * mira), (x - .21, .85, z + .24 * mira)], (0, 0, -mira), color, 'cerca', True)
        for a in (-.18, .18):
            for b in (-.18, .18):
                self.viga((x + a, 0, z + b), (x + a, .42, z + b), .04, color)

    def mesa(self, x, z, color):
        self.caja(x - .4, x + .4, .7, .74, z - .4, z + .4, color, tipo='cerca')
        self.viga((x, 0, z), (x, .7, z), .08, color)
        self.silla(x - .0, z + .65, color)
        self.silla(x + .0, z - .65, color, -1)


def pinturas():
    """Dieciseis pinturas gastadas en columnas, en el ultimo cupo de cerros/b2.webp. Dibujo propio, se puede repetir."""
    ruta = JS.with_name('cerros.js')
    texto = ruta.read_text('utf8')
    capas = json.loads(re.search(r'export const layers=(\{.*\})\n', texto)[1])
    if 'pintura_vieja' not in capas['b']['names']:
        capas['b']['names'].append('pintura_vieja')
    k, L = capas['b']['names'].index('pintura_vieja'), 512
    assert k < 16
    g = np.random.default_rng(7)

    def r(sy, sx):
        a = gaussian_filter(g.standard_normal((L, L)), (sy, sx), mode='wrap')
        return a / a.std()
    c = np.repeat(np.repeat(np.array(list(VIEJOS.values()), float)[None], L // 16, 1), L, 0)
    c *= (1 + .05 * r(70, 1.5) + .05 * r(60, 9))[..., None]
    gasto = np.clip(r(60, 3) - 1.3, 0, 1)[..., None] * .5
    c = c * (1 - gasto) + np.array([128, 116, 102]) * gasto
    y = np.arange(L)[:, None]
    for n, (cada, fuerza) in dict(cortina=(12, .32), guadua=(64, .2)).items():
        i = list(VIEJOS).index(n) * 32
        c[:, i:i + 32] *= (1 - fuerza * (y % cada < cada / 3))[..., None]
    for n in ('zinc', 'zinc_azul', 'zinc_rojo'):   # ondas de la lamina
        i = list(VIEJOS).index(n) * 32
        c[:, i:i + 32] *= (1 + .16 * np.sin(np.arange(32) * np.pi / 2.7))[None, :, None]
    i = list(VIEJOS).index('vidrio') * 32   # el vidrio refleja el cielo arriba y la calle abajo
    t = np.linspace(0, 1, L)[:, None, None]
    c[:, i:i + 32] = np.array([112, 136, 156]) * (1 - t) ** 1.6 + np.array([34, 38, 42]) * (1 - (1 - t) ** 1.6) + 5 * r(12, 12)[:, i:i + 32, None]
    hoja = Image.open(CERROS / 'b2.webp').convert('RGB')
    hoja.paste(Image.fromarray(np.clip(c, 0, 255).astype('u1')), (k % 8 * L, k // 8 * L))
    hoja.save(CERROS / 'b2.webp', quality=92, method=6)
    ruta.write_text(re.sub(r'(export const layers=)\{.*\}\n', lambda m: m[1] + json.dumps(capas, separators=(',', ':')) + '\n', texto), 'utf8')


def junta(V, Z, de, a, signo=-1):
    """Tapa la rendija de tierra entre el sardinel y el piso nuevo."""
    S, D = np.arange(de, a + .1), np.array([-.15, .25, .65, 1.05])
    P = np.array([V.encima(np.full(4, s), V.b(np.array([float(s)]), signo)[0], D, signo, .3) for s in S]) + UP * .025
    for i in range(len(S) - 1):
        for j in range(3):
            Z.cara([P[i, j], P[i + 1, j], P[i + 1, j + 1], P[i, j + 1]], [[S[i] / 5, D[j] / 5], [S[i + 1] / 5, D[j] / 5], [S[i + 1] / 5, D[j + 1] / 5], [S[i] / 5, D[j + 1] / 5]], UP, 'concreto', 'suelo')


def costado_derecho(V, Z, K, g):
    # Garaje oscuro con techo de zinc, y muro con reja blanca de piso a techo
    c = Casa(V, Z, 3350.5, 3.2)
    c.muros(-3.6, 2.6, 2.7, 0, 9, 'panete', 'eternit')
    c.pano(-1.2, 2.3, .05, 2.45, 'negro')
    c.caja(-3.6, -1.4, 0, 1.05, -.5, -.3, 'blanco', tipo='cerca')
    c.alero(-3.9, 2.9, -1.2, .1, 2.55, 2.85, 'zinc')
    c = Casa(V, Z, 3357, 3.2)
    c.muros(-3.7, 3.4, 2.8, .5, 9, 'panete', 'eternit')
    c.pano(-3.6, 3.3, 1.2, 2.6, 'cortina', .5)
    c.pano(-3.2, 1.2, .9, 1.9, 'amarillo', .5, .06)
    c.reja(-3.7, 3.4, 0, 2.8, 0, 'blanco', .17, 3)
    # Casa de tres pisos con ventanales, atras
    c = Casa(V, Z, 3350, 12.5)
    c.muros(-3.4, 4.4, 7.4, 0, 9, 'i_qpiedra', 'eternit')
    for y in (3.2, 5.4):
        c.ventana(-3., 4., y, y + 1.5, partes=5, marco='cafe')
    c.alero(-3.8, 4.8, -.6, 9.3, 7.4, 7.9, 'eternit')

    # Quiosco de palma con mostrador de ladrillo, y la casa de ladrillo de cumbrera alta y techo azul
    c = Casa(V, Z, 3365.6, 2.2)
    for x in (-4.6, -1.6, 1.4, 4.4):
        for z in (0, 3.6):
            c.viga((x, -.3, z), (x, 2.4, z), .17, 'madera')
    c.caja(-4.4, -1.2, -.2, 1.0, .25, .6, 'ladrillo', 'blanco')
    c.caja(1.6, 4.2, -.2, 1.1, .25, .5, 'ladrillo', 'cemento')
    c.cara([(-4.6, 0, 3.7), (4.4, 0, 3.7), (4.4, 2.5, 3.7), (-4.6, 2.5, 3.7)], (0, 0, -1), 'madera', dos=True)
    palma(c, -5.4, 5.2, -.9, 4.6, 2.35, 1.35, g)
    Z.choque(np.array([c.p(-4.6, 0, 4), c.p(-4.6, 0, 0), c.p(4.4, 0, 0), c.p(4.4, 0, 4)]), 1.2, 0)
    c = Casa(V, Z, 3373.5, 5.2)
    c.muros(-3.4, 3.4, 4.6, 0, 11, 'ladrillo')
    c.dosaguas(-3.4, 3.4, 0, 11, 4.6, 3.6, 'zinc_azul', 'ladrillo', .5)
    c.ventana(-1.5, 1.5, 4.9, 6.1, partes=3, marco='cafe')
    for x in (-2.2, 1.0):
        c.ventana(x - .7, x + 1.1, 2.9, 4.1, reja='cafe', marco='cafe')
        c.ventana(x - .7, x + 1.1, .9, 2.1, reja='blanco')
    c.viga((-3.4, 2.5, -.05), (3.4, 2.5, -.05), .2, 'rojo')
    c.reja(-3.4, 3.4, 0, 1.2, -2.2, 'blanco', .3)

    # Locales bajos con reja, el garaje abierto y la torre de ladrillo de cuatro pisos
    c = Casa(V, Z, 3383, 3.6)
    c.muros(-5.6, 1.4, 2.8, 0, 8, 'panete', 'eternit')
    c.pano(-5.3, -2.3, 0, 2.5, 'oscuro')
    c.reja(-5.4, -2.2, 0, 2.5, -.15, 'blanco', .2, 3)
    c.pano(-1.9, 1.2, .8, 2.4, 'negro')
    c.pano(-1.8, 1.0, 1.7, 2.3, 'amarillo', 0, .07)
    c.alero(-5.9, 1.6, -1.1, .1, 2.6, 2.9, 'zinc_rojo')
    c.muros(1.5, 5.4, 3.0, 0, 8, 'cemento', 'eternit')
    c.pano(1.9, 5.0, 0, 2.7, 'crema')
    c.caja(3.0, 3.8, 0, 2.0, -.09, -.04, 'blanco', tipo='cerca')
    c = Casa(V, Z, 3392.3, 4.6)
    c.muros(-3.6, 3.6, 10.6, 0, 11, 'ladrillo', 'eternit')
    for y in (.8, 3.4, 6., 8.4):
        for x in (-2.9, .5):
            c.ventana(x, x + 2.3, y, y + 1.35, partes=3, reja='blanco' if y < 6 else None)
        c.viga((-3.6, y + 2, -.04), (3.6, y + 2, -.04), .28, 'cemento')
    c.costado(3.6, 1, 4, 3.6, 4.9, 'oscuro', 3)
    c.costado(3.6, 6, 9, 6.2, 7.5, 'oscuro', 3)

    # Patio empedrado: arrumes de arenisca rojiza y caseta en obra negra
    K.arrume(3399.2, 6.4, 2.1, 1.7, 1.7, 'arenisca', .75)
    K.arrume(3402.6, 8.6, 1.4, 1.1, 1.1, 'arenisca', .5)
    c = Casa(V, Z, 3407.4, 2.2)
    c.muros(-2.1, 2.1, 2.5, 0, 2.6, 'concreto', 'cemento')
    c.pano(-1.3, .5, 1.05, 2.2, 'negro')
    c.pano(-1.6, -.5, 1.2, 2.3, 'crema', 0, .09)
    for y in (1.35, 1.6, 1.85, 2.1):
        c.pano(-1.5, -.6, y - .07, y + .07, 'rojo', 0, .12)
    for s in np.arange(3404.6, 3409.6, .55):
        K.tabla(s, 1.7, .9)

    # Chalet de balcon rojo y blanco
    c = Casa(V, Z, 3414.6, 4.6)
    c.muros(-3.7, 3.7, 2.7, 1.2, 10, 'ladrillo', 'madera')
    c.pano(-2.6, -1.2, 0, 2.3, 'negro', 1.2)
    c.ventana(-.7, .9, .7, 2.2, 1.2, 'madera', 2)
    c.pano(1.3, 2.3, 0, 2.2, 'naranja', 1.2)
    c.caja(-3.7, 3.7, 2.7, 5.4, 1.2, 10, 'i_cal')
    c.caja(-3.9, 3.9, 2.6, 2.8, -.2, 1.2, 'cafe')
    c.reja(-3.9, 3.9, 2.8, 3.8, -.15, 'blanco', .3)
    c.pano(-3.85, 3.85, 2.95, 3.65, 'zinc_rojo', -.1, 0)
    c.ventana(-1.8, .2, 3.6, 4.9, 1.2, 'cafe')
    c.pano(1.6, 2.6, 2.8, 4.9, 'rojo', 1.2)
    c.dosaguas(-3.7, 3.7, -.2, 10, 5.4, 2.1, 'eternit', 'i_cal', .7)
    # Casa turquesa de ventanas altas
    c = Casa(V, Z, 3422, 4.4)
    c.muros(-3.3, 2.9, 4.4, 0, 9, 'turquesa', 'eternit')
    c.caja(-3.35, 2.95, -1, 1.5, -.12, 0, 'blanco')
    c.ventana(-2.9, -.5, 2.2, 3.9, marco='turquesa', partes=6)
    c.ventana(.1, 2.5, 2.2, 3.9, marco='turquesa', partes=6)
    c.alero(-3.6, 3.2, -.7, .1, 4.3, 4.6, 'menta')
    # Casa baja de ventanal con las lajas al frente
    c = Casa(V, Z, 3429.4, 5.4)
    c.muros(-4.2, 3., 3.5, 0, 8, 'panete', 'cemento')
    c.ventana(-3.2, 2.7, 1.7, 2.9, partes=11)
    c.reja(-4.2, -3.3, 0, 2.6, -.12, 'blanco', .18, 3)
    c.alero(-4.5, 3.3, -.8, .1, 3.3, 3.55, 'eternit')
    K.lajas(3430.6, 3.2, 1.5, 1.6, 'arenisca')
    for s in np.arange(3426.4, 3428.4, .5):
        K.tabla(s, 2.8, 1.5)
    # Chalet blanco de entramado
    c = Casa(V, Z, 3439.8, 6.2)
    c.muros(-3.4, 3.2, 2.8, 0, 11, 'i_cal')
    c.caja(-3.4, 3.2, 2.8, 5.2, 0, 11, 'i_cal')
    c.dosaguas(-3.4, 3.2, -.9, 11, 5.2, 2.9, 'eternit', 'i_cal', .5)
    c.ventana(-2.2, 1.8, .9, 2.2, marco='verde', partes=4)
    c.ventana(-1.2, 1.0, 3.5, 4.7, marco='cafe')
    entramado(c, -3.4, 3.2, 2.8, 5.2, 0)
    c.viga((-3.4, 3.7, -.85), (3.2, 3.7, -.85), .1, 'cafe')
    for x in np.arange(-3.3, 3.21, .5):
        c.viga((x, 2.8, -.85), (x, 3.7, -.85), .07, 'cafe')
    c.caja(-3.4, 3.2, 2.65, 2.82, -.95, 0, 'cafe')
    c.costado(-3.4, 1, 9, 3.4, 4.6, 'oscuro', 5, 'cafe')
    K.lajas(3436.4, 5.6, 1.1, .8, 'laja_gris')

    # Casa blanca alta y corredor de teja de barro con reja blanca
    c = Casa(V, Z, 3445.6, 4.6)
    c.muros(-1.9, 2.2, 7.6, 0, 10, 'i_cal', 'eternit')
    c.ventana(-1.4, 1.2, 4.6, 6.6, marco='cafe', partes=2)
    c.costado(2.2, 2, 3.4, 4.6, 5.8, 'oscuro', 1)
    c.costado(2.2, 5, 9, 5.6, 7., 'oscuro', 4, 'cafe')
    c = Casa(V, Z, 3452, 2.4)
    c.muros(-4.2, 4.2, 2.6, 2.4, 7, 'panete', 'eternit')
    c.pano(-3.9, 3.9, .1, 2.4, 'oscuro', 2.4)
    c.pano(1.6, 3.4, .1, 2.2, 'cafe', 2.4, .06)
    c.reja(-4.2, 4.2, 0, 2.4, 0, 'blanco', .24, 9)
    c.caja(-4.2, -.4, .85, .95, -.1, .06, 'blanco', tipo='cerca')
    for x in (-4.2, 0, 4.2):
        c.viga((x, -.3, 0), (x, 2.5, 0), .16, 'blanco')
    cuatroaguas(c, -4.9, 4.9, -.8, 7.4, 2.45, 1.7, 'teja')
    Z.choque(np.array([c.p(-4.2, 0, 0), c.p(4.2, 0, 0)]), 2.4, 1)

    # Casa blanca baja con listones oscuros, rosas y costales
    c = Casa(V, Z, 3464.6, 3.8, gira=.1)
    c.muros(-5., 5., 2.4, 0, 9, 'i_cal')
    c.dosaguas(-5., 5., 0, 9, 2.4, 1.5, 'eternit', 'i_cal', .6, borde='oscuro')
    c.pano(-4.6, -.7, .95, 2.2, 'gris')
    for x in (-4.9, -.4, 4.9):
        c.viga((x, -.3, -.06), (x, 2.5, -.06), .2, 'oscuro')
    c.viga((-.4, 2.4, -.08), (4.9, 2.4, -.08), .2, 'oscuro')
    c.viga((-.4, 1.6, -.08), (-1.2, 2.5, -.08), .14, 'oscuro')
    c.pano(-.1, 4.6, .4, 2.15, 'blanco')
    c2 = Casa(V, Z, 3462.4, 14.5)
    c2.muros(-3, 3, 4., 0, 7, 'i_cal')
    c2.dosaguas(-3, 3, 0, 7, 4., 3.2, 'eternit', 'madera', .7)
    for s, d, r in ((3464.8, 2.4, .9), (3467.8, 2.2, 1.1), (3469.8, 2.6, .9)):
        rosal(K, s, d, r, g)
    for i in range(12):
        r, t = np.sqrt((i + .5) / 12), i * 2.4
        K.bloque(K.en(3460.8 + 1.1 * r * np.cos(t), 2.2 + .6 * r * np.sin(t)) + UP * (.6 * (1 - r * .8) + .1), np.array([.7, .3, .45]), g.uniform(0, 7), g.uniform(-.3, .3), 'concreto', .16)

    # Casa blanca de techo rojo y blanco a rayas, porton negro y casa de balcon blanco
    c = Casa(V, Z, 3474.6, 7.4)
    c.muros(-2.6, 2.4, 2.3, 0, 10, 'i_cal')
    for i, z in enumerate(np.arange(-.6, 10.4, 1.1)):   # franjas del techo, de la cumbrera al alero
        for a, n in ((-3.1, -1), (2.9, 1)):
            c.cara([(a, 2.15, z), (a, 2.15, z + 1.1), (-.1, 3.7, z + 1.1), (-.1, 3.7, z)], (n * .5, 1, 0), 'cal_sucia' if i % 3 == 1 else 'zinc_rojo')
            c.cara([(a, 2.1, z), (a, 2.1, z + 1.1), (-.1, 3.65, z + 1.1), (-.1, 3.65, z)], (-n * .5, -1, 0), 'madera')
    c.cara([(-2.6, 2.3, 0), (2.4, 2.3, 0), (0, 3.6, 0), (-.2, 3.6, 0)], (0, 0, -1), 'i_cal')
    c.ventana(.4, 1.5, 1.1, 1.8, marco='azul', partes=1)
    c = Casa(V, Z, 3480, 2.6)
    c.reja(-3., 2.8, .05, 1.45, 0, 'negro', .16, 3)
    Z.choque(np.array([c.p(-3, 0, 0), c.p(2.8, 0, 0)]), 1.4, 1)
    c = Casa(V, Z, 3486.6, 7.6)
    c.muros(-3.6, 3.6, 2.6, 0, 9, 'ladrillo')
    c.caja(-3.6, 3.6, 2.6, 5.1, 0, 9, 'i_cal')
    c.caja(-3.8, 3.8, 2.5, 2.7, -1.1, 0, 'cafe')
    c.reja(-3.8, 3.8, 2.7, 3.6, -1.05, 'blanco', .2)
    c.ventana(-1., .6, 3.5, 4.6, marco='cafe')
    c.ventana(-2.4, -1., .8, 1.9, marco='cafe')
    entramado(c, -3.6, 3.6, 2.6, 5.1, 0, 2)
    c.cumbrera(-3.6, 3.6, -1.1, 9, 5.1, 1.7, 'eternit', 'i_cal', .5)

    for s, d, h in ((3493.4, 3.4, 2.6), (3496.2, 5.2, 3.4), (3500.4, 3.8, 2.8), (3472.6, 3., 1.6), (3503.4, 5., 2.4)):
        yuca(K, s, d, h, g)
    # Entre los metros 3491 y 3503 las fotos muestran solo matas altas

    # Tienda rosada de toldo turquesa con sillas de colores
    c = Casa(V, Z, 3512, 4.6)
    c.muros(-4.6, 4.8, 3., 0, 9, 'panete', 'eternit')
    c.pano(-4.6, 4.8, 0, 3., 'rosado', 0, .02, 'medio')
    c.pano(-2.2, -.6, 0, 2.3, 'negro')
    c.pano(1.8, 3.2, 0, 2.3, 'negro')
    c.reja(1.8, 3.2, 0, 2.3, -.1, 'negro', .2)
    c.alero(-5.2, 5.4, -2.6, 0, 2.55, 3.2, 'lona_azul', 'lona_azul', 'zinc_azul')
    for x in (-5.1, 0, 5.3):
        c.viga((x, 0, -2.5), (x, 2.55, -2.5), .07, 'gris')
    for x, k in ((-3.4, 'naranja'), (-1.6, 'naranja'), (.9, 'amarillo'), (3.9, 'amarillo')):
        c.mesa(x, -1.3, k)
    c.caja(-1.0, -.4, 0, .55, -3.3, -2.8, 'rojo', tipo='cerca')
    c.muros(-7.6, -4.7, 2.4, .4, 7, 'zinc_rojo', 'eternit')
    c.alero(-8, -4.6, -1.4, .5, 2.2, 2.6, 'eternit')
    c.reja(-7.6, -4.7, 0, 2.1, .2, 'negro', .2, 3)

    # Caseta de tablas con franja amarilla y negra, y la casa de madera amarilla de puertas verdes
    c = Casa(V, Z, 3521.6, 4.4)
    c.muros(-3., 3., 2.2, 0, 6, 'i_qmadera', 'eternit')
    c.pano(-1.6, .8, .5, 1.9, 'verde')
    for i, y in enumerate(np.arange(.1, 2.1, .25)):
        c.pano(1.9, 2.4, y, y + .25, 'amarillo' if i % 2 else 'negro')
    c.alero(-3.3, 3.3, -.7, 6.2, 2.15, 2.6, 'zinc_azul', filo='zinc_rojo')
    c = Casa(V, Z, 3530.6, 4.6)
    c.muros(-5.8, 5.8, 3., 0, 11, 'ladrillo_claro')
    puerta(c, -5.1, -1.5, 2.6, 4)
    puerta(c, -.9, .4, 2.6, 1)
    puerta(c, .9, 2.2, 2.6, 1)
    c.ventana(3., 5.4, .5, 2.6, marco='cafe', partes=2)
    c.caja(-5.8, 5.8, 3., 5.9, 0, 11, 'ocre')
    c.caja(-6., 6., 2.85, 3.05, -1.2, 0, 'cafe')
    for x in np.arange(-5.95, 6., .17):   # baranda y cortina de guadua
        c.viga((x, 3.05, -1.15), (x, 4.05, -1.15), .085, 'cafe' if int(x * 10) % 3 else 'naranja')
    c.viga((-6, 4.05, -1.15), (6, 4.05, -1.15), .1, 'cafe')
    c.viga((-6, 3.5, -1.2), (6, 3.5, -1.2), .06, 'cafe')
    for x in (-4.6, -.6, 3.):
        c.ventana(x, x + 1.8, 3.9, 5.3, marco='menta')
        for a in (x - .5, x + 1.85):
            c.pano(a, a + .42, 3.9, 5.3, 'menta')
    for x in (-5.9, -2., 2., 5.9):
        c.viga((x, 3, -1.1), (x, 5.9, -1.1), .13, 'cafe')
    c.cumbrera(-5.8, 5.8, -1.2, 11, 5.9, 2., 'teja', 'ocre', .5)

    # Placa de concreto hasta la calzada
    S, D = np.arange(3551., 3571.1, 1), np.array([-.3, .6, 2., 3.5, 5.2])
    P = np.array([[K.en(s, d) + UP * (.03 if d < 0 else .07) for d in D] for s in S])
    for i in range(len(S) - 1):
        for j in range(len(D) - 1):
            Z.cara([P[i, j], P[i + 1, j], P[i + 1, j + 1], P[i, j + 1]], [[S[i] / 5, D[j] / 5], [S[i + 1] / 5, D[j] / 5], [S[i + 1] / 5, D[j + 1] / 5], [S[i] / 5, D[j + 1] / 5]], UP, 'concreto', 'suelo')
    # Asadero: mostrador blanco, butacas rojas, techo de zinc con filo rojo y chimenea
    c = Casa(V, Z, 3560, 3.8)
    c.muros(-5.4, 6., 2.7, 1.2, 6.5, 'i_cal', 'eternit')
    for a, b in ((-5., -1.6), (-1.3, 2.8), (3.6, 5.8)):
        c.pano(a, b, 1.15, 2.1, 'cortina', 1.2)
        for y in np.arange(1.25, 2.1, .12):
            c.pano(a, b, y, y + .03, 'cemento', 1.2, .05)
    c.pano(-5., 2.8, 2.15, 2.65, 'cafe', 1.2)
    c.caja(-5.4, 3.2, -.3, .95, .5, 1.2, 'blanco')
    c.caja(-5.5, 3.3, .95, 1.03, .1, 1.2, 'gris', tipo='cerca')
    for x in np.linspace(-4.7, 2.5, 7):
        c.viga((x, 0, -.35), (x, .72, -.35), .06, 'negro')
        c.caja(x - .17, x + .17, .72, .82, -.52, -.18, 'rojo', tipo='cerca')
    c.alero(-6.2, 6.6, -1.1, .4, 2.75, 3.0, 'zinc_rojo', 'cal_sucia')
    c.alero(-6., 6.4, .4, 6.7, 3.0, 4.3, 'zinc')
    for x in (-5.3, 3.4):
        c.viga((x, -.3, -.6), (x, 2.8, -.6), .28, 'blanco')
    c.viga((-.6, 3.4, 2.4), (-.6, 5., 2.4), .32, 'gris')
    c.caja(-1.05, -.15, 5., 5.5, 1.95, 2.85, 'gris', tipo='cerca')


def costado_izquierdo(V, Z, K, g):
    # Tienda blanca de dos pisos y ventanal
    c = Casa(V, Z, 3354, 3.4, 1)
    c.muros(-4., 4.2, 2.6, 0, 6, 'i_cal', hondo=2)
    c.caja(-4.4, 4.2, 2.6, 4.9, 0, 6, 'blanco')
    c.ventana(-4.2, 4.0, 3.6, 4.7, marco='negro', partes=6)
    c.pano(-3.4, -2.4, 0, 2.1, 'negro')
    c.ventana(-1.9, -.9, .9, 2., marco='negro')
    c.alero(-1., 3.9, -1.5, 0, 2.2, 2.6, 'tabla_roja')
    c.reja(-.9, 3.8, .7, 2.2, -1.4, 'blanco', .3, 3)
    c.caja(-1., 3.9, -.5, .7, -1.5, -1.3, 'blanco')
    c.pano(1.2, 2.1, 0, 2.1, 'negro')
    c.alero(-4.8, 4.6, -.8, 6.4, 4.9, 5.7, 'eternit')
    # Edificio blanco de vidrio, sobre el terraplen
    c = Casa(V, Z, 3356, 19., 1, gira=-.25, sube=1.)
    c.muros(-10, 10, 15, 0, 16, 'i_cal', 'cemento', hondo=4)
    for y in (3.2, 6.6, 10., 12.8):
        c.pano(-9.6, -1.5, y, y + 2.5, 'vidrio', tipo='medio')
        for x in np.linspace(-9.6, -1.5, 7):
            c.viga((x, y, -.1), (x, y + 2.5, -.1), .1, 'turquesa')
        for x in (.6, 4.8):
            c.ventana(x, x + 3., y + .4, y + 2.2, marco='turquesa', partes=3)
        c.costado(-10, 1, 14, y, y + 2.5, 'vidrio', 8, 'turquesa')
        c.costado(10, 2, 13, y + .3, y + 2.2, 'vidrio', 6, 'turquesa')
    c.caja(-9, 9, 15, 17.4, 2, 14, 'vidrio', 'cemento')
    c.reja(-9, 9, 15, 17.4, 1.95, 'gris', 1.5, 2)
    c.alero(-10.4, 10.4, -.6, 15, 17.4, 18.6, 'eternit')
    # Muro de piedra con reja y toldo de tela clara
    c = Casa(V, Z, 3369.2, 2.6, 1)
    c.muros(-6.6, 6.6, 1.5, 0, .5, 'arenisca', 'cemento', hondo=1)
    c.reja(-6.6, -.6, 1.5, 2.6, .25, 'cafe', .5)
    c.reja(.8, 6.6, 1.5, 2.6, .25, 'cafe', .5)
    c.pano(-.5, .7, 0, 1.45, 'negro')
    x = np.linspace(-6.6, 6.6, 12)
    y = 2.7 + g.uniform(-.15, .2, 12)
    for i in range(11):
        for (z0, h0), (z1, h1) in (((.6, 0), (2.4, 1.)), ((2.4, 1.), (5., .7))):
            c.cara([(x[i], y[i] + h0, z0), (x[i + 1], y[i + 1] + h0, z0), (x[i + 1], y[i + 1] + h1, z1), (x[i], y[i] + h1, z1)], (0, 1, -.6), 'lona', dos=True)
        c.cara([(x[i], 1.6, .62), (x[i + 1], 1.6, .62), (x[i + 1], y[i + 1], .6), (x[i], y[i], .6)], (0, 0, -1), 'lona', dos=True)
    # Casa de ladrillo en columnas, con escombros debajo
    c = Casa(V, Z, 3387.4, 5., 1)
    for a in (-3.4, 0, 3.4):
        for z in (0, 5):
            c.caja(a - .18, a + .18, -1, 3., z - .18, z + .18, 'concreto', tipo='medio')
    c.caja(-4., 4., 3., 3.25, -.6, 6, 'cemento')
    c.caja(-3.8, 3.8, 3.25, 5.6, 0, 6, 'ladrillo')
    c.reja(-4., 4., 3.25, 4.2, -.5, 'cafe', .2)
    c.ventana(-2.8, -.6, 4., 5.2, marco='cafe')
    c.ventana(.8, 2.8, 4., 5.2, marco='cafe')
    c.alero(-4.4, 4.4, -.9, 6.4, 5.5, 6., 'eternit')
    c.cara([(-3.8, -1, 5.2), (3.8, -1, 5.2), (3.8, 3., 5.2), (-3.8, 3., 5.2)], (0, 0, -1), 'oscuro')
    Z.choque(np.array([c.p(-3.8, 0, 0), c.p(3.8, 0, 0)]), 3, 0)
    # Toldo de lona clara contra el barranco
    c = Casa(V, Z, 3399.4, 2.4, 1)
    x = np.linspace(-5, 5, 10)
    y = 2.7 + g.uniform(-.35, .35, 10)
    z = g.uniform(-.25, .25, 10)
    for i in range(9):
        c.cara([(x[i], -.1, z[i] - .2), (x[i + 1], -.1, z[i + 1] - .2), (x[i + 1], y[i + 1], .3 + z[i + 1]), (x[i], y[i], .3 + z[i])], (0, .1, -1), 'cal_sucia' if i % 4 else 'lona', dos=True)
        c.cara([(x[i], y[i], .3 + z[i]), (x[i + 1], y[i + 1], .3 + z[i + 1]), (x[i + 1], y[i + 1] + .3, 3), (x[i], y[i] + .3, 3)], (0, 1, -.1), 'cal_sucia', dos=True)
    Z.choque(np.array([c.p(-5, 0, 0), c.p(5, 0, 0)]), 2, 1)


    # Porton de teja y madera, y muro rojo de ondas con reja negra
    c = Casa(V, Z, 3447.6, 2.2, 1, sube=.5)
    for x in (-2.6, 2.6):
        c.caja(x - .3, x + .3, -1, 2.6, -.3, .3, 'arenisca')
    c.muros(-2.4, 2.4, 2.1, -.06, .06, 'cafe_viejo', 'cafe_viejo', 1)
    cuatroaguas(c, -3.6, 3.6, -1., 1., 2.6, .8, 'teja')
    c = Casa(V, Z, 3468.5, 2.4, 1, sube=.8)
    X = np.linspace(-8, 8, 33)
    H = .75 + .35 * np.abs(np.sin(np.linspace(0, 4 * np.pi, 33)))
    for a, b, h0, h1 in zip(X, X[1:], H, H[1:]):
        for z, n in ((0, -1), (.2, 1)):
            c.cara([(a, -.6, z), (b, -.6, z), (b, h1, z), (a, h0, z)], (0, 0, n), 'zinc_rojo')
        c.cara([(a, h0, 0), (b, h1, 0), (b, h1, .2), (a, h0, .2)], (0, 1, 0), 'zinc_rojo')
    c.reja(-8, 8, .7, 1.7, .1, 'negro', .25)
    Z.choque(np.array([c.p(-8, 0, 0), c.p(8, 0, 0)]), 1.6, 0)


def palma(c, x0, x1, z0, z1, y, alto, g):
    """Techo de palma de cuatro aguas con flecos."""
    cuatroaguas(c, x0, x1, z0, z1, y, alto, 'palma')
    for (a, b), (p, q) in (((x0, z0), (x1, z0)), ((x1, z0), (x1, z1)), ((x1, z1), (x0, z1)), ((x0, z1), (x0, z0))):
        n = int(np.hypot(p - a, q - b) / .22)
        t = np.linspace(0, 1, n + 1)
        f = (0, 0, -1) if b == q == z0 else (0, 0, 1) if b == q else (1, 0, 0) if a == x1 else (-1, 0, 0)
        for i in range(n):
            h = g.uniform(.18, .42)
            A_, B = (a + (p - a) * t[i], b + (q - b) * t[i]), (a + (p - a) * t[i + 1], b + (q - b) * t[i + 1])
            c.cara([(A_[0], y - h, A_[1]), (B[0], y - h * .8, B[1]), (B[0], y + .05, B[1]), (A_[0], y + .05, A_[1])], f, 'palma' if i % 4 else 'guadua', 'cerca', True)


def cuatroaguas(c, x0, x1, z0, z1, y, alto, piel):
    m, r = (z0 + z1) / 2, min((z1 - z0) / 2, (x1 - x0) / 2 - .3)
    a, b, t = x0 + r, x1 - r, y + alto
    for q, n in (([(x0, y, z0), (x1, y, z0), (b, t, m), (a, t, m)], (0, 1, -.4)), ([(x1, y, z1), (x0, y, z1), (a, t, m), (b, t, m)], (0, 1, .4)),
                 ([(x0, y, z1), (x0, y, z0), (a, t, m), (a, t, m + .01)], (-.4, 1, 0)), ([(x1, y, z0), (x1, y, z1), (b, t, m), (b, t, m - .01)], (.4, 1, 0))):
        c.cara(q, n, piel)
        c.cara([(u, v - .07, w) for u, v, w in q], [-i for i in n], 'madera')


def entramado(c, x0, x1, y0, y1, z, cruces=3):
    """Listones oscuros sobre la pared blanca."""
    X = np.linspace(x0, x1, cruces + 2)
    for x in X:
        c.viga((x, y0, z - .05), (x, y1, z - .05), .14, 'cafe')
    for y in (y0, y1):
        c.viga((x0, y, z - .05), (x1, y, z - .05), .14, 'cafe')
    c.viga((X[0], y0, z - .05), (X[1], y1, z - .05), .1, 'cafe')
    c.viga((X[-1], y0, z - .05), (X[-2], y1, z - .05), .1, 'cafe')


def puerta(c, x0, x1, alto, hojas_):
    """Puerta de madera con tableros verdes."""
    c.pano(x0, x1, 0, alto, 'cafe_viejo')
    X = np.linspace(x0, x1, hojas_ + 1)
    for a, b in zip(X, X[1:]):
        for y in np.linspace(.2, alto - .35, 7):
            c.pano(a + .1, b - .1, y, y + .22, 'menta', 0, .06)


def rosal(K, s, d, r, g, flores=True):
    """Mata redonda hecha de hojas sueltas, con flores rojas."""
    c, (u, w) = K.en(s, d), K.ejes(s)
    for i in range(int(46 * r)):
        t, f = g.uniform(0, 2 * np.pi), np.arcsin(g.uniform(.05, 1))
        n = u * np.cos(t) * np.cos(f) + w * np.sin(t) * np.cos(f) + UP * np.sin(f)
        p = c + n * r * g.uniform(.72, 1.) * [1, 1.05, 1]
        a = np.cross(n, UP)
        a /= np.linalg.norm(a) + 1e-6
        b = np.cross(a, n)
        k = g.uniform(.24, .42)
        q = [p - a * k - b * k, p + a * k - b * k, p + a * k + b * k, p - a * k + b * k]
        for m in (n + UP * .8, n + UP * .8 - n * 1.8):
            K.Z.cara(q, [[0, 1], [1, 1], [1, 0], [0, 0]], m, 'i_qenred', 'cerca')
        if flores and i % 3 == 0:
            q = [p + n * .1 - a * .09, p + n * .1 - b * .09, p + n * .1 + a * .09, p + n * .1 + b * .09]
            patios.tapa(K.Z, q, n, 'rojo', 'cerca')


def yuca(K, s, d, alto, g):
    """Yuca de tallo corto: rosetas de hojas cruzadas."""
    c = K.en(s, d)
    K.torno(c, [(.12, -.2), (.08, alto * .8)], 'corteza', 5)
    for y, r in ((.55, .7), (.8, .85), (1., .6)):
        for a in np.arange(5) * np.pi / 5 + g.uniform(0, 1):
            u, p = np.array([np.cos(a), 0, np.sin(a)]) * r, c + UP * alto * y
            q = [p - u - UP * r * .5, p + u - UP * r * .5, p + u + UP * r, p - u + UP * r]
            n = np.array([-u[2], 0, u[0]])
            for m in (n, -n):
                K.Z.cara(q, [[0, 1], [1, 1], [1, 0], [0, 0]], m + UP * r, 'yuca', 'cerca')


def quita(V, cuenta):
    """Las casas genericas de la primera fila salen enteras, con sus avisos y tanques. Quedan los postes, los cables y las señales."""
    R = hojas(True)
    for ruta in V.archivos:
        mallas, P, D, N = lee(ruta), [], [], []
        for j, m in enumerate(mallas):
            if m['t'] not in ('medio', 'cerca') or not len(m['f']):
                continue
            p = m['p'][m['f']]
            c = p.mean(1)
            s, q = lugar(V, c[:, 0], c[:, 2])
            k = np.flatnonzero((s > 3285) & (s < 3580) & (np.abs(q) < 60) & (np.abs(q) > 4))
            P.append(p[k])
            D += [(j, a) for a in k]
            N += [R[m['k']][x] if m['k'] in R else m['k'] for x in m['l'][m['f'][k, 0]]]
        if not D:
            continue
        P, D, N = np.vstack(P), np.array(D), np.array(N)
        _, w = np.unique(np.round(P.reshape(-1, 3) * 10).astype(int), axis=0, return_inverse=True)
        w = w.reshape(-1, 3)
        e = connected_components(coo_matrix((np.ones(2 * len(w)), (np.r_[w[:, 0], w[:, 0]], np.r_[w[:, 1], w[:, 2]])), (w.max() + 1,) * 2), directed=False)[1][w[:, 0]]
        fuera = np.zeros(len(D), bool)
        for g in np.unique(e):
            k = np.flatnonzero(e == g)
            if np.isin(N[k], ['strada_metal', 'strada_galv', 'senales', 'reductor', 'corteza', 'corteza_clara']).any():
                continue
            v = P[k].reshape(-1, 3)
            s, q = lugar(V, v[:, 0], v[:, 2])
            m, c = (s.min() + s.max()) / 2, (q.min() + q.max()) / 2
            if (N[k] == 'concreto').all() and np.ptp(v[:, 1]) > 6 and np.ptp(s) < 1.5:
                continue   # un poste
            if DE < m < A and q.max() > -17 and c < -5.5 and q.min() > -45:
                fuera[k] = True
            for a, b, q0, q1 in IZQ:
                if a < m < b and q0 < c < q1:
                    fuera[k] = True
        s, q = lugar(V, P.mean(1)[:, 0], P.mean(1)[:, 2])
        fuera |= (s > 3358) & (s < 3394) & (q > 4.5) & (q < 9) & np.isin(N, ['i_qpiedra', 'reja', 'reja_negra', 'i_baranda5'])   # el muro que la foto pone mas atras
        fuera |= (s > 3553) & (s < 3568) & (q < -4) & (q > -9) & np.isin(N, ['strada_metal', 'strada_galv'])   # frente al asadero no hay baranda
        for j in np.unique(D[fuera, 0]):
            m = mallas[j]
            ok = np.ones(len(m['f']), bool)
            ok[D[fuera & (D[:, 0] == j), 1]] = False
            m['f'] = m['f'][ok]
        if fuera.any():
            guarda(ruta, mallas)
            cuenta['triangulos quitados'] += int(fuera.sum())


def torre(V, s, q):
    """La ciudad de fondo (horizonte/arma.py) dejo una torre lisa justo donde va el edificio blanco: se quita esa sola fila."""
    ruta = CERROS.parent / 'horizonte' / 'bogota-torres.bin'
    b = gzip.decompress(ruta.read_bytes())
    k = struct.unpack('<I', b[:4])[0]
    n, lee_, ancho = json.loads(b[4:4 + k])['n'], 4 + k, lambda m: -(-m // 4) * 4
    cols = []
    for tipo in ['<i2', '<i2', '<u2'] + ['u1'] * 5:
        cols.append(np.frombuffer(b, tipo, n, lee_))
        lee_ += ancho(cols[-1].nbytes)
    p = V.en(s, q)
    fuera = np.hypot(cols[0] * 2 - p[0], cols[1] * 2 - p[2]) < 15
    if not fuera.any():
        return 0
    cab = json.dumps(dict(n=int(n - fuera.sum()))).encode()
    cab += b' ' * (-len(cab) % 4)
    sale = struct.pack('<I', len(cab)) + cab
    for c in cols:
        c = c[~fuera].tobytes()
        sale += c + bytes(-len(c) % 4)
    ruta.write_bytes(gzip.compress(sale, 9, mtime=0))
    return int(fuera.sum())


def lugar(V, x, z):
    if not hasattr(V, 'arbol'):
        from scipy.spatial import cKDTree
        V.arbol = cKDTree(np.c_[V.x, V.z])
    d, j = V.arbol.query(np.c_[x, z])
    return V.s[j], np.where(d < 80, (x - V.x[j]) * np.cos(V.h[j]) + (z - V.z[j]) * np.sin(V.h[j]), 999)


def en_zona(V, x, z):
    s, q = lugar(V, x, z)
    si = (s > DE) & (s < A) & (q < -4.6) & (q > -24) | (s > 3553) & (s < 3567) & (q < -4.6) & (q > -14)
    for a, b, q0, q1 in IZQ + [(3444, 3451, 4, 9), (3459, 3478, 4, 9)]:
        si |= (s > a) & (s < b) & (q > q0) & (q < q1)
    return si


def principal(vias):
    azar, cuenta = np.random.default_rng(41), collections.Counter()
    V = patios.Via(vias, hasta=3700)
    quita(V, cuenta)
    cuenta['torres de fondo quitadas'] = torre(V, 3356, 30)
    patios.aplana(V, 3346, 3578, 'D', 9., 15.)
    V = patios.Via(vias, hasta=3700)
    Z = Piezas(hojas(True))
    K = Puesto(V, Z, azar)
    cuenta['piso'] = sum(patios.piso(Z, V, a, b, 'D', w, k, azar)[0] for a, b, w, k in PISOS)
    junta(V, Z, 3347, 3572)
    costado_derecho(V, Z, K, azar)
    costado_izquierdo(V, Z, K, azar)
    nuevas = collections.defaultdict(list)
    for m in [m for M in Z.mallas().values() for m in M]:
        c = (m['p'].min(0) + m['p'].max(0)) / 2
        nuevas['z-%d_%d' % (np.floor(c[0] / 1024), np.floor(c[2] / 1024))].append(m)
        cuenta['triangulos'] += len(m['f'])
    for n, mallas in nuevas.items():
        guarda(CERROS / (n + '.bin'), une(lee(CERROS / (n + '.bin')), mallas))
    T = type('A', (), {'cerros': True})
    q = np.array(Z.choques, float).reshape(-1, 8)
    q[:, 4:6] -= 2000
    q[:, :6] = np.round(q[:, :6] * 100)
    C = ronda.lee_tabla(T, 'choques.bin', 8)
    viejo = en_zona(V, (C[:, 0] + C[:, 2]) / 200, (C[:, 1] + C[:, 3]) / 200)
    cuenta['choques'], cuenta['choques quitados'] = len(q), int(viejo.sum())
    C = np.vstack([C[~viejo], q.astype(int)])
    ronda.deja(T, 'choques.bin', C, np.ones(len(C), bool))
    G = ronda.lee_tabla(T, 'arboles.bin', 6)
    fuera = en_zona(V, G[:, 0] / 10, G[:, 1] / 10) & (G[:, 3] > 0)
    G[fuera, 3] *= -1
    matas = []   # arbustos altos donde la foto los tiene
    bajas = [(s, azar.uniform(2.8, 5.) if s > 3490 else azar.uniform(3.6, 5.), azar.uniform(1.7, 3.), azar.uniform(2., 3.), int(azar.integers(12, 16))) for s in np.arange(3483, 3503, 1.25)]
    for s, d, h, w, k in (*bajas, (3492, 7, 4.2, 4., 12), (3495, 9.5, 5.5, 5., 13), (3498.6, 7.2, 4.4, 4.4, 14), (3502, 8.6, 5., 4.6, 12), (3490, 4.6, 3.4, 3.4, 15), (3483.4, 12, 4.6, 4.2, 14)):
        x, y, z = K.en(s, d)
        matas.append([x * 10, z * 10, G[np.hypot(G[:, 0] / 10 - x, G[:, 1] / 10 - z).argmin(), 2], h * 20, w * 20, k])
    G = np.vstack([G, np.round(matas).astype(G.dtype)])
    ronda.deja(T, 'arboles.bin', G, np.ones(len(G), bool))
    cuenta['arboles quitados'] = int(fuera.sum())
    print(dict(cuenta))


if __name__ == '__main__':
    pinturas() if sys.argv[1] == 'pinturas' else principal(sys.argv[1])
