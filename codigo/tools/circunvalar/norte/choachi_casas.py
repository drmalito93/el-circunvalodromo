"""Casas, negocios, barandas amarillas y pintura del piso de la via a Choachi, segun fotos de Mapillary de 2024.

Uso, desde codigo/, una sola vez, despues de choachi_orillas.py y antes de dorso.py:
  python3 tools/circunvalar/norte/choachi_casas.py pinturas      (cuatro colores en la ultima columna libre de pintura_vieja; se puede repetir)
  python3 tools/circunvalar/norte/choachi_casas.py vias.json
Los metros son aproximados a unos 30 m y las medidas salen de las fotos a ojo. Los negocios van sin nombre. Todo queda al costado izquierdo de
quien va a Choachi (el del valle), menos la baranda derecha del puente. Antes del metro 9300 no se toca nada.
"""
import collections
import json
import pathlib
import sys
import tempfile

import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter

import guatavita_orillas as orillas
from bordes import Piezas, alza, guarda, lee
from mundo import CERROS, une
from septima_pintura import TRAZOS

patios, ronda = orillas.patios, orillas.ronda
patios.CERROS = ronda.CERROS = CERROS
import negocios  # noqa: E402  (despues de fijar la carpeta)

UP = np.array([0, 1., 0])
# de, a, metros desde el asfalto que quedan planos, y piso
LOTES = [(12440, 12460, 13, 'destapado'), (12482, 12504, 14, 'destapado'), (14978, 15004, 14, 'cemento_piedra'), (26196, 26226, 13, 'destapado'), (26304, 26326, 13, 'destapado'),
         (28542, 28592, 13, 'destapado'), (29015, 29033, 14, None), (31102, 31126, 14, 'destapado'), (34996, 35020, 15, 'cemento_piedra')]
MURAL = (20104, 20136, 8.)
PUENTE = [(19040, 19130, 'I'), (19092, 19128, 'D')]
PARAPETO = (18860, 19240)
DESPACIO = [12444, 26180, 31086]
ESCOLAR = [14862, 20304]
RESALTO = [17006, 19034, 30004, 36918]      # franja naranja de lado a lado
ESTOPEROL = [9806, 36406]                   # seis rayas blancas de lado a lado

CAMPO = {'lila': (186, 170, 204), 'rojo_casa': (142, 58, 46), 'azul_verde': (58, 112, 118), 'azul_claro': (112, 160, 180)}   # de arriba a abajo en la columna 15


def pinturas():
    """Pintura de pared con chorreones, y salpicada de barro abajo. Entra en la columna 15 de pintura_vieja, que estaba vacia."""
    g, L = np.random.default_rng(15), 512
    c = np.repeat(np.repeat(np.array(list(CAMPO.values()), float)[:, None], L // 4, 0).reshape(L, 1, 3), 32, 1)
    f = gaussian_filter(g.standard_normal((L, 32)), (26, 1.2), mode='wrap')
    c *= (1 + .05 * f / f.std())[..., None]
    y = (np.arange(L) % 128 / 127)[:, None]
    barro = np.clip((y - .86 + .03 * f / f.std()) / .14, 0, 1)[..., None] * .55
    c = c * (1 - barro) + np.array([104, 88, 70]) * barro
    hoja = Image.open(CERROS / 'b2.webp').convert('RGB')
    k = negocios.hojas(True)['b'].index('pintura_vieja') - 128
    hoja.paste(Image.fromarray(np.clip(c, 0, 255).astype('u1')), (k % 8 * L + 15 * 32, k // 8 * L))
    hoja.save(CERROS / 'b2.webp', quality=92, method=6)


class Casa(negocios.Casa):
    def cara(self, q, n, piel, tipo='medio', dos=False):
        if piel not in CAMPO:
            return super().cara(q, n, piel, tipo, dos)
        i, q = list(CAMPO).index(piel), [self.p(*a) for a in q]
        n = self.u * n[0] + UP * n[1] + self.w * n[2]
        a, b, v0, v1 = 15.2 / 16, 15.8 / 16, (i + .96) / 4, (i + .05) / 4
        for g in ((1, -1) if dos else (1,)):
            self.Z.cara(q, [[a, v0], [b, v0], [b, v1], [a, v1]], n * g, 'pintura_vieja', tipo)

    def muros(self, x0, x1, y1, z0, z1, piel, tapa='cemento', hondo=5.):
        if piel not in CAMPO:
            return super().muros(x0, x1, y1, z0, z1, piel, tapa, hondo)
        super().muros(x0, x1, y1, z0, z1, piel, tapa, 0)
        self.caja(x0 + .02, x1 - .02, -hondo, 0, z0 + .02, z1 - .02, 'cemento')


def zona(s, q):
    si = np.zeros(len(s), bool)
    for a, b, d, _ in LOTES:
        si |= (s > a - 2) & (s < b + 2) & (q < -5) & (q > -d - 8.5)
    return si | (s > MURAL[0] - 1) & (s < MURAL[1] + 1) & (q < -MURAL[2] - 2.5) & (q > -MURAL[2] - 7)


def limpia(V, cuenta):
    """Salen las casas genericas, alambrados y matas de cada lote; quedan postes de luz, cables y senales."""
    for f in V.archivos:
        mallas, toca = lee(f), False
        for m in mallas:
            if m['t'] == 'suelo' or not len(m['f']):
                continue
            p = m['p'][m['f']]
            c = p.mean(1)
            s, q = negocios.lugar(V, c[:, 0], c[:, 2])
            n = np.array([V.R[m['k']][k] if m['k'] in V.R else m['k'] for k in m['l'][m['f'][:, 0]]])
            alto = c[:, 1] - np.interp(s, V.s, V.y)
            fuera = zona(s, q) & ~(np.isin(n, ['strada_metal', 'strada_galv', 'concreto', 'rotulos']) & (q > -7.4) & (alto > -1.5)) & ~((n == 'strada_metal') & (alto > 4))
            if m['t'] == 'medio':
                fuera |= (s > PARAPETO[0]) & (s < PARAPETO[1]) & (n == 'concreto') & (np.abs(q) > 3.4) & (np.abs(q) < 4.5)
            if fuera.any():
                m['f'], toca = m['f'][~fuera], True
                cuenta['triangulos quitados'] += int(fuera.sum())
        if toca:
            guarda(f, mallas)


def puerta(c, x, ancho, alto, color, z=0.):
    c.pano(x, x + ancho, 0, alto, color, z)
    for a in (x, x + ancho):
        c.viga((a, 0, z - .05), (a, alto, z - .05), .09, 'cafe')
    c.viga((x, alto, z - .05), (x + ancho, alto, z - .05), .09, 'cafe')


def tanque(c, x, z, y):
    for g in np.linspace(0, np.pi, 5)[:-1]:
        w = .62 * abs(np.cos(g)) + .28
        c.caja(x - w, x + w, y, y + 1.35, z - (1.18 - w), z + (1.18 - w), 'oscuro')


def local(c, x0, x1, y0, y1, z, g):
    """Hueco oscuro de la tienda, con estantes y mercancia al fondo."""
    c.pano(x0, x1, y0, y1, 'negro', z)
    for x in np.arange(x0 + .3, x1 - 1.2, 2.3):
        for y in np.arange(y0 + .5, y1 - .5, .55):
            c.pano(x, x + 1.5, y, y + .05, 'cafe_viejo', z, .05)
            for k in range(4):
                if g.random() < .8:
                    a = x + .08 + k * .36
                    c.pano(a, a + g.uniform(.16, .3), y + .05, y + g.uniform(.2, .4), g.choice(['crema', 'ocre', 'menta', 'cafe', 'rojo_casa', 'gris']), z, .05)


def materas(c, xs, z, g):
    for x in xs:
        c.caja(x - .2, x + .2, 0, .34, z - .2, z + .2, 'zinc_rojo' if g.random() < .5 else 'blanco', tipo='cerca')
        for a in np.arange(3) * np.pi / 3:
            u, w = np.cos(a) * .42, np.sin(a) * .42
            q = [c.p(x - u, .3, z - w), c.p(x + u, .3, z + w), c.p(x + u, 1.1, z + w), c.p(x - u, 1.1, z - w)]
            for s in (1, -1):
                c.Z.cara(q, [[0, 1], [1, 1], [1, 0], [0, 0]], (c.u * -np.sin(a) + c.w * np.cos(a)) * s, 'i_qenred', 'cerca')


def casas(V, Z, g):
    casa = lambda s, d, gira=0.: Casa(V, Z, s, d, -1, gira)
    # 12450: enramada de ladrillo y zinc, abierta hacia la via
    c = casa(12450, 5.5)
    c.muros(-7.6, -6.2, 2.7, .3, 5, 'ladrillo')
    c.muros(-6.2, 6.4, 2.6, 4.8, 5.1, 'tabla_roja')
    for x in (-2, 2.2, 6.3):
        c.viga((x, 0, .4), (x, 2.75, .4), .14, 'cafe_viejo')
    c.alero(-8, 6.9, -.3, 5.6, 2.75, 3.3, 'eternit', 'zinc', 'zinc')
    c.mesa(-3.6, 2.6, 'cafe')
    c.mesa(.4, 2.8, 'cafe')
    # 12493: asadero rojo de dos aguas, con tableros de colores hacia quien llega
    c = casa(12493, 5.5)
    c.muros(-6, 7, 2.9, 0, 8, 'rojo_casa')
    c.cumbrera(-6, 7, 0, 8, 2.9, 2., 'zinc_rojo', 'rojo_casa', .8)
    for z0, z1, k in ((.8, 2.6, 'amarillo'), (2.8, 5.2, 'azul'), (5.4, 7.2, 'amarillo')):
        c.cara([(-6.05, 1.9, z0), (-6.05, 1.9, z1), (-6.05, 2.9, z1), (-6.05, 2.9, z0)], (-1, 0, 0), k, 'cerca')
    for x in (-4.6, 1.2):
        local(c, x, x + 3.6, .9, 2.3, 0, g)
    puerta(c, -.6, 1.3, 2.2, 'cafe_viejo')
    c.mesa(-3, -1.6, 'rojo')
    c.mesa(3, -1.6, 'rojo')
    # 14990: cafe parador de dos pisos, rojo, con toldo y aviso alto sin nombre
    c = casa(14989, 6)
    c.muros(-9, 7, 6., 0, 8, 'rojo_casa')
    c.caja(-9.1, 7.1, 6, 6.25, -.15, 8.1, 'cafe_viejo')
    for x in (-7, -2.4, 2.6):
        c.ventana(x, x + 1.5, 3.9, 5.1)
    local(c, -8.6, 6.6, .1, 2.6, 0, g)
    for x in np.arange(-8.6, 6.7, 3.04):
        c.viga((x, 0, -2.5), (x, 2.75, -2.5), .1, 'blanco')
        c.viga((x, 0, -.05), (x, 2.7, -.05), .22, 'cal_sucia')
    c.alero(-9.2, 7.2, -2.9, 0, 2.7, 3.35, 'zinc_rojo', 'zinc', 'zinc_rojo')
    for x in (-6, -2.4, 1.4):
        c.mesa(x, -1.3, 'blanco')
    for x, k in ((-8.2, 'blanco'), (-7.5, 'azul')):
        c.caja(x - .28, x + .28, 0, .9, -3.6, -3.05, k, tipo='cerca')
    c.caja(7.9, 9.9, .3, 6.2, -.9, -.6, 'cafe_viejo')
    for y in (1.6, 3.2):
        c.pano(8.1, 9.7, y, y + 1.2, 'ocre', -.9)
    c.pano(8.3, 9.5, 4.9, 5.7, 'crema', -.9)
    materas(c, (5.4, 6.2, 7.), -3.2, g)
    # 26210: casa larga turquesa de techo viejo, con enramada de tablas
    c = casa(26211, 5.5)
    c.muros(-12, 12, 2.75, 0, 7, 'azul_verde')
    c.alero(-12.5, 12.5, -.7, 7.4, 2.75, 3.7, 'eternit', 'madera', 'cafe_viejo')
    for x, w in ((-4.4, 1.), (.4, 1.), (6, 1.)):
        puerta(c, x, w, 2.1, 'oscuro')
    for x in (-2.5, 2.4, 8.2):
        c.ventana(x, x + 1.6, 1., 2.1, reja='oscuro')
    c.pano(9.9, 11.5, 1.5, 2.3, 'rojo')
    c.caja(-11.4, -6.4, 0, 1.3, -2.6, -2.5, 'tabla_roja')
    c.alero(-11.8, -6, -2.9, 0, 2.1, 2.6, 'zinc', 'madera')
    for x in (-11.4, -6.4):
        c.viga((x, 0, -2.6), (x, 2.15, -2.6), .12, 'cafe')
    # 26315: casa azul de techo de zinc azul, con tanque negro
    c = casa(26315, 5)
    c.muros(-8.5, 8.5, 2.7, 0, 7.5, 'azul_verde')
    c.cumbrera(-8.5, 8.5, 0, 7.5, 2.7, .9, 'zinc_azul', 'azul_verde', .8)
    for x in (-6.4, 1.6):
        c.ventana(x, x + 2., .95, 2.15)
    puerta(c, -2, 1., 2.15, 'negro')
    puerta(c, 5.4, 1.2, 2.15, 'cafe_viejo')
    c.viga((-8.2, 0, -.7), (-8.2, 2.6, -.7), .1, 'blanco')
    c.caja(-4.4, -2.2, 2.9, 3.4, 2, 4.2, 'cemento')
    tanque(c, -3.3, 3.1, 3.4)
    # 28555: casa lila de dos pisos con tablero pintado, y su vecina turquesa
    c = casa(28554, 4.5)
    c.muros(-9.5, 7.5, 6., 0, 9, 'lila')
    c.caja(-9.9, 7.5, 6, 6.35, -.5, 9.1, 'gris')
    c.caja(-9.55, 7.5, 2.85, 3.15, -.28, 0, 'oscuro')
    c.caja(-9.55, 7.5, 0, .35, -.05, 0, 'oscuro')
    c.ventana(-5.4, -3.6, 4., 5.3, marco='oscuro')
    c.ventana(5, 6.2, 4.3, 5.2, marco='oscuro')
    c.ventana(-.6, 3.6, 3.2, 5.8, marco='oscuro', partes=4)
    c.viga((-.6, 4.5, -.06), (3.6, 4.5, -.06), .08, 'oscuro')
    c.pano(-6.4, .6, 1., 2.55, 'crema', 0, .05)
    for x, w, y, h, k in ((-6.2, 6.6, 1.05, .4, 'ocre'), (-5.6, 1.6, 1.45, .55, 'menta'), (-3.2, 2.2, 1.45, .35, 'celeste'), (-.9, 1.2, 1.45, .7, 'menta')):
        c.pano(x, x + w, y, y + h, k, 0, .07)
    c.pano(1.9, 6.6, 0, 2.7, 'oscuro')
    for x in np.linspace(1.9, 6.6, 5):
        c.viga((x, 0, -.06), (x, 2.7, -.06), .07, 'negro')
    c = casa(28554 + 7.5 + 4.6, 4.9)
    c.muros(-4.6, 4.6, 5.5, 0, 8, 'turquesa')
    c.caja(-4.7, 4.9, 5.5, 5.8, -.5, 8.1, 'gris')
    c.caja(-4.6, 4.6, 2.7, 2.95, -.2, 0, 'cal_sucia')
    c.ventana(-1.9, 1.7, 3.2, 5.1, marco='cafe', partes=6, reja='blanco')
    c.ventana(2.8, 4.1, 3.7, 4.8)
    for x in (-3.9, 2.2):
        c.ventana(x, x + 1.7, 1., 2.1, marco='cafe', reja='blanco')
    puerta(c, -.9, 1.1, 2.15, 'cafe_viejo')
    materas(c, (-3.6, -2.4, 2.4, 3.6), -.6, g)
    c = casa(28584, 6.5)
    c.muros(-6, 4, 2.3, 4.6, 5, 'turquesa')
    c.alero(-6.3, 4.3, -.4, 5.2, 2.35, 2.8, 'eternit', 'madera', 'cafe_viejo')
    for x in (-6, -1, 4):
        c.viga((x, 0, 0), (x, 2.4, 0), .12, 'cafe')
    # 29024: casa azul clara de cuatro aguas, tras la baranda
    c = casa(29024, 4.5)
    c.muros(-6.5, 6.5, 2.6, 0, 8, 'azul_claro')
    negocios.cuatroaguas(c, -7.3, 7.3, -.8, 8.8, 2.6, 1.7, 'eternit')
    for x in (-5, 3):
        c.ventana(x, x + 1.8, 1., 2.1)
    puerta(c, -.6, 1.1, 2.1, 'blanco')
    c.caja(-1, 1, 3.9, 4.5, 3, 5, 'cemento')
    tanque(c, 0, 4, 4.5)
    # 31113: tienda de techo rojo, abierta a la via
    c = casa(31113, 6.5)
    c.muros(-9.5, 9.5, 2.9, 2.6, 7.5, 'cal_sucia')
    c.alero(-10, 10, -.8, 7.9, 2.75, 3.9, 'zinc_rojo', 'madera', 'zinc_rojo')
    for x in np.linspace(-9.5, 5.5, 5):
        c.viga((x, 0, 0), (x, 2.8, 0), .14, 'cafe_viejo')
    local(c, -9, 4.6, .6, 2.4, 2.6, g)
    c.caja(-8.4, 1, 0, 1., 1.5, 2., 'tabla_roja')
    c.muros(5.5, 9.5, 2.9, 0, 2.6, 'ocre')
    puerta(c, 6.6, 1.2, 2.1, 'cafe_viejo')
    c.mesa(-6.5, .6, 'rojo')
    c.mesa(-2, .6, 'rojo')
    # 35008: restaurante de techo bajo con aviso amarillo en un poste verde
    c = casa(35007, 7)
    c.muros(-8, 6, 2.8, 4, 9, 'madera')
    c.alero(-8.8, 6.8, -.8, 5, 2.7, 3.6, 'zinc', 'madera', 'cafe_viejo')
    c.alero(-8.8, 6.8, 5, 9.6, 3.6, 3., 'zinc', 'madera')
    for x in np.linspace(-8.4, 6.4, 5):
        c.viga((x, 0, -.5), (x, 2.75, -.5), .14, 'verde')
    c.reja(-8.4, -1, 0, 1., -.5, 'cafe', .25)
    for x in (-6, -2.6, 1.4, 4.4):
        c.mesa(x, 1.8, 'madera')
    c.alero(-.6, 5.6, -3.4, -.8, 1.9, 2.5, 'zinc_rojo', 'madera', 'zinc_rojo')
    for x in (-.4, 5.4):
        c.viga((x, 0, -3.3), (x, 1.95, -3.3), .1, 'cafe')
    for i, k in enumerate(('verde', 'amarillo', 'naranja', 'rojo', 'verde')):   # frutas en cajones
        c.caja(.1 + i, .95 + i, .5, .78, -3., -2.2, 'madera', k, 'cerca')
    c.viga((-3.4, 0, -3.6), (-3.4, 6.6, -3.6), .16, 'verde')
    c.caja(-3.3, -3.18, 4.7, 6.5, -3.6, -1.4, 'ocre')
    for n in (-1, 1):   # un sol, como el de la foto, sin el nombre
        x = -3.24 + n * .08
        for a in np.linspace(0, np.pi, 7)[:-1]:
            b = a + np.pi / 6
            c.cara([(x, 5.45, -2.5), (x, 5.45 + .55 * np.sin(a), -2.5 + .6 * np.cos(a)), (x, 5.45 + .55 * np.sin(b), -2.5 + .6 * np.cos(b)), (x, 5.45, -2.501)], (n, 0, 0), 'crema', 'cerca')
        c.cara([(x, 5.05, -3.2), (x, 5.05, -1.8), (x, 5.3, -1.8), (x, 5.3, -3.2)], (n, 0, 0), 'verde', 'cerca')


def linea(V, de, a, lado, d, paso=2.):
    signo, s = 1 if lado == 'D' else -1, np.arange(de, a + .1, paso)
    b = V.b(s, signo)
    P = np.stack(V.en(s, (b + d) * signo), -1)
    G = V.suelo(s, (b + d) * signo)[0][:, 1]
    n = np.stack(V.en(s, (b + d - 1) * signo), -1) - P
    return s, P, n / np.linalg.norm(n, axis=1)[:, None], G


def barandas(V, Z, cuenta):
    for de, a, lado in PUENTE:
        s, P, n, _ = linea(V, de, a, lado, .22, 2.25)
        c = negocios.Casa.__new__(negocios.Casa)
        c.Z, c.o, c.u, c.w = Z, np.zeros(3), np.array([1., 0, 0]), np.array([0, 0, 1.])
        for i in range(len(P)):
            c.viga(P[i] - UP * .2, P[i] + UP * 1.12, .16, 'ocre')
        for y, k in ((.12, .24), (.42, .11), (.68, .11), (.94, .11), (1.14, .13)):
            for p, q in zip(P, P[1:]):
                c.viga(p + UP * y, q + UP * y, k, 'ocre')
        cuenta['metros de baranda'] += int(a - de)
    for de, a in ((19010, 19040), (19130, 19239)):   # parapeto de concreto pintado; su choque ya estaba
        s, P, n, _ = linea(V, de, a, 'I', .25)
        for g in (1, -1):
            Z.cinta(alza(P + n * .14 * g, -.3), alza(P + n * .14 * g, .9), s / 4, 0, .3, n * g, 'i_qamar', 'medio')
        Z.cinta(alza(P - n * .14, .9), alza(P + n * .14, .9), s / 4, 0, .07, UP, 'i_qamar', 'medio')
        for e, o in ((0, -1), (-1, 1)):
            t = P[1] - P[0] if e == 0 else P[-1] - P[-2]
            A, B = P[e] - n[e] * .14, P[e] + n[e] * .14
            Z.cara([A - UP * .3, B - UP * .3, B + UP * .9, A + UP * .9], [[0, 0], [.07, 0], [.07, .3], [0, .3]], t * o, 'i_qamar', 'medio')
    # 20120: muro de colores arriba del barranco
    s, P, n, G = linea(V, MURAL[0], MURAL[1], 'I', MURAL[2], 4.)
    P[:, 1] = np.where(np.isfinite(G), G, P[:, 1])
    for i, k in enumerate(('verde', 'lona_azul', 'rosado', 'menta', 'amarillo', 'naranja', 'celeste', 'rosado')):
        A, B = P[i], P[i + 1]
        y0, y1 = min(A[1], B[1]) - .8, max(A[1], B[1]) + 1.9
        c = negocios.Casa.__new__(negocios.Casa)
        t = (B - A) * [1, 0, 1]
        largo = np.linalg.norm(t)
        c.Z, c.o, c.u, c.w = Z, A * [1, 0, 1], t / largo, -n[i]
        c.caja(0, largo, y0, y1, 0, .18, k, 'cemento')
        Z.choque(np.array([A, B]), 1.9, 0)


def pintura(V, Z, cuenta):
    def cuadro(q, color):
        q = np.array(q, float)
        P, n = V.suelo(q[:, 0], q[:, 1])
        if np.isfinite(P).all() and all(str(k).startswith(orillas.VIAL) for k in n):
            if color == 'ocre':   # pintura gastada por las llantas
                u = (list(negocios.VIEJOS).index('ocre') + .5) / 16
                v = P[:, 2] / 9 % 1
                v = np.where(np.ptp(v) > .5, v % .5, v)
                Z.cara(alza(P, .014), np.c_[u + np.array([-.02, -.02, .02, .02]), v], UP, 'pintura_vieja', 'marca')
            else:
                patios.tapa(Z, alza(P, .014), UP, color, 'marca')
            cuenta['pintura'] += 1

    def trazo(p, grueso, color):
        for a, b in zip(np.array(p, float)[:-1], np.array(p, float)[1:]):
            u = (b - a) / np.linalg.norm(b - a)
            w, e, k = np.array([-u[1], u[0]]) * grueso / 2, u * grueso * .35, max(1, int(np.ceil(np.linalg.norm(b - a) / 1.5)))
            q = np.linspace(a - e, b + e, k + 1)
            for i in range(k):
                cuadro([q[i] - w, q[i + 1] - w, q[i + 1] + w, q[i] + w], color)

    for s in DESPACIO:
        for i, l in enumerate('DESPACIO'):
            for t in TRAZOS[l]:
                trazo([(s + y * 2., -2.4 + .6 * (i + .14) + x * .43) for x, y in t], .12, 'blanco')
    for s in ESCOLAR:
        for i in range(4):   # rombo naranja en el carril de bajada, con dos figuras
            a, b = i / 4, (i + 1) / 4
            f = lambda t: 1.1 * (1 - abs(2 * t - 1))
            cuadro([(s + 4.4 * a, 1.8 - f(a)), (s + 4.4 * b, 1.8 - f(b)), (s + 4.4 * b, 1.8 + f(b)), (s + 4.4 * a, 1.8 + f(a))], 'ocre')
        for x in (1.5, 2.1):
            trazo([(s + 1.4, x - .14), (s + 2., x), (s + 2.7, x)], .1, 'negro')
            trazo([(s + 1.4, x + .14), (s + 2., x)], .1, 'negro')
            trazo([(s + 2.85, x - .01), (s + 3.05, x)], .2, 'negro')
    for s in RESALTO:
        for k in range(3):
            for q in np.arange(-3.3, 3.2, 1.1):
                cuadro([(s + k * 1.4, q), (s + k * 1.4 + 1.4, q), (s + k * 1.4 + 1.4, q + 1.1), (s + k * 1.4, q + 1.1)], 'ocre')
    for s in ESTOPEROL:
        for k in range(6):
            for q in np.arange(-3.3, 3.2, 1.1):
                cuadro([(s + k * 3, q), (s + k * 3 + .32, q), (s + k * 3 + .32, q + 1.1), (s + k * 3, q + 1.1)], 'blanco')


def guarda_todo(V, Z, zona, cuenta):
    """Reparte lo nuevo en las losas del mapa y pone sus choques en lugar de los que habia en `zona`; los arboles de ahi se van."""
    nuevas = collections.defaultdict(list)
    for m in [m for M in Z.mallas().values() for m in M]:
        clave = np.floor(m['p'][m['f']].mean(1)[:, [0, 2]] / 1024).astype(int)
        for u in np.unique(clave, axis=0):
            nuevas['z-%d_%d' % tuple(u)].append(dict(m, f=m['f'][(clave == u).all(1)]))
        cuenta['triangulos'] += len(m['f'])
    for n, mallas in nuevas.items():
        guarda(CERROS / (n + '.bin'), une(lee(CERROS / (n + '.bin')), mallas))
    K = type('A', (), {'cerros': True})
    q = np.array(Z.choques, float).reshape(-1, 8)
    q[:, 4:6] -= 2000
    q[:, :6] = np.round(q[:, :6] * 100)
    C = ronda.lee_tabla(K, 'choques.bin', 8)
    viejo = zona(*negocios.lugar(V, (C[:, 0] + C[:, 2]) / 200, (C[:, 1] + C[:, 3]) / 200))
    cuenta['choques'], cuenta['choques quitados'] = len(q), int(viejo.sum())
    C = np.vstack([C[~viejo], q.astype(int)])
    ronda.deja(K, 'choques.bin', C, np.ones(len(C), bool))
    G = ronda.lee_tabla(K, 'arboles.bin', 6)
    fuera = zona(*negocios.lugar(V, G[:, 0] / 10, G[:, 1] / 10)) & (G[:, 3] > 0)
    G[fuera, 3] *= -1
    ronda.deja(K, 'arboles.bin', G, np.ones(len(G), bool))
    cuenta['arboles quitados'] = int(fuera.sum())


def principal(vias):
    g, cuenta = np.random.default_rng(2027), collections.Counter()
    F = json.load(open(vias))['CHO']
    S = [(a, b) for a, b, *_ in LOTES] + [MURAL[:2], PARAPETO] + [(s, s + 20) for s in DESPACIO + ESCOLAR + RESALTO + ESTOPEROL]
    corto = pathlib.Path(tempfile.mkdtemp()) / 'vias.json'
    corto.write_text(json.dumps(dict(CHO=[f for f in F if f[0] > 9300 and any(a - 24 < f[0] < b + 24 for a, b in S)])))
    V = patios.Via(corto, 'CHO')
    limpia(V, cuenta)
    for a, b, d, _ in LOTES:
        patios.aplana(V, a, b, 'D', d, d + 7., 9)
    V = patios.Via(corto, 'CHO')
    Z = Piezas(V.R)
    casas(V, Z, g)
    for a, b, d, k in LOTES:
        if k:
            cuenta['metros de piso'] += patios.piso(Z, V, a - 1, b + 1, 'D', 7., k, g)[0]
    barandas(V, Z, cuenta)
    pintura(V, Z, cuenta)
    guarda_todo(V, Z, zona, cuenta)
    print(dict(cuenta))


if __name__ == '__main__':
    pinturas() if sys.argv[1] == 'pinturas' else principal(sys.argv[1])
