"""Cuatro casas junto a la via de El Verjon, segun fotos de Mapillary de 2024.

Uso, desde codigo/, una sola vez, despues de los dos tramos de verjon_orillas.py y antes de dorso.py:
  python3 tools/circunvalar/norte/verjon_casas.py vias.json
Los metros son aproximados a unos 20 m y las medidas salen de las fotos a ojo. I y D son los costados de quien va a Las Monas.
"""
import collections
import json
import pathlib
import sys
import tempfile

import numpy as np

import choachi_casas as base
from bordes import Piezas, guarda, lee
from mundo import CERROS, une

negocios, patios, ronda = base.negocios, base.patios, base.ronda
# de, a, costado, metros planos desde el asfalto, piso
LOTES = [(86, 112, 'D', 17, None), (2474, 2500, 'I', 11, None), (3470, 3498, 'D', 12, None), (3710, 3738, 'D', 13, None)]


def zona(s, q):
    si = np.zeros(len(s), bool)
    for a, b, lado, d, _ in LOTES:
        e = q if lado == 'D' else -q
        si |= (s > a - 2) & (s < b + 2) & (e > 3.9) & (e < d + 8.5)
    return si


def limpia(V, cuenta):
    """Salen casas genericas, cercas y matas de cada lote; quedan el terreno, los postes de luz, los cables y las senales."""
    for f in V.archivos:
        mallas, toca = lee(f), False
        for m in mallas:
            if m['t'] == 'suelo' or not len(m['f']):
                continue
            c = m['p'][m['f']].mean(1)
            s, q = negocios.lugar(V, c[:, 0], c[:, 2])
            n = np.array([V.R[m['k']][k] if m['k'] in V.R else m['k'] for k in m['l'][m['f'][:, 0]]])
            alto = c[:, 1] - np.interp(s, V.s, V.y)
            queda = (n == 'rotulos') | np.isin(n, ['strada_metal', 'strada_galv']) & (np.abs(q) < 7.4) | (alto > 4) & np.isin(n, ['strada_metal', 'concreto', 'paleta', 'negro'])
            fuera = zona(s, q) & ~queda
            if fuera.any():
                m['f'], toca = m['f'][~fuera], True
                cuenta['triangulos quitados'] += int(fuera.sum())
        if toca:
            guarda(f, mallas)


def casas(V, Z):
    casa = lambda s, d, signo, gira=0.: base.Casa(V, Z, s, d, signo, gira)
    # 99 D: casa gris azul de dos techos de zinc, al fondo de un prado con cerca de madera oscura
    c = casa(99, 9, 1)
    c.muros(-1, 7, 2.8, 1.5, 8, 'vidrio')
    c.cumbrera(-1, 7, 1.5, 8, 2.8, 1.9, 'zinc', 'vidrio', .7)
    c.muros(-7, -1, 2.5, 0, 6, 'vidrio')
    c.cumbrera(-7, -1, 0, 6, 2.5, 1.5, 'zinc', 'vidrio', .7)
    c.ventana(-5.8, -4, .9, 2.)
    c.ventana(3.2, 5.4, .9, 2.1)
    base.puerta(c, -2.9, 1.1, 2.1, 'blanco')
    for x in np.arange(-11, 11.1, 2.2):
        c.viga((x, -.5, -6.4), (x, 1.15, -6.4), .13, 'negro')
    for y in (.45, 1.):
        c.viga((-11, y, -6.45), (11, y, -6.45), .1, 'negro')
    Z.choque(np.array([c.p(-11, 0, -6.4), c.p(11, 0, -6.4)]), 1.1, 1)
    # 2486 I: casa larga naranja de techo rojo, con anden de piedra
    c = base.Casa(V, Z, 2487, 2.4, -1, 0., .35)
    c.muros(-10, 10, 2.7, 0, 7.5, 'naranja')
    c.pano(-10, 10, 0, .5, 'cafe_viejo')
    c.caja(-10.4, 10.4, -1.2, 0, -1.9, 0, 'cemento', 'cemento_piedra')
    c.alero(-10.6, 10.6, -1.1, 4, 2.6, 3.7, 'zinc_rojo', 'madera', 'zinc_rojo')
    c.alero(-10.6, 10.6, 4, 8, 3.7, 2.7, 'zinc_rojo', 'madera')
    for x in (-10, 10):   # los dos triangulos bajo el techo
        for g in (1, -1):
            c.cara([(x, 2.68, .05), (x, 2.68, 7.45), (x, 3.62, 4.02), (x, 3.62, 3.98)], (g, 0, 0), 'naranja')
    for x in (-8.6, -5.2, 1.6, 6.8):
        c.ventana(x, x + 2., 1., 2.1, marco='cafe')
    for x in (-2, 4.6):
        base.puerta(c, x, 1.1, 2.15, 'cafe_viejo')
    # 3488 D: casa roja de tablas, de dos pisos, con alero de zinc rojo y porton gris
    c = casa(3486, 4.2, 1)
    c.muros(-4, 3.4, 5.2, 0, 6.5, 'tabla_roja')
    c.cumbrera(-4, 3.4, 0, 6.5, 5.2, 1.2, 'zinc_rojo', 'tabla_roja', .6)
    c.alero(-4.3, 3.7, -1.7, 0, 2.4, 3., 'zinc_rojo', 'madera', 'zinc_rojo')
    for x in (-4.1, 3.5):
        c.viga((x, 0, -1.6), (x, 2.45, -1.6), .12, 'cafe_viejo')
    for x in (-3, .6):
        c.ventana(x, x + 1.9, 3.5, 4.6, marco='cafe')
    base.puerta(c, -1, 1., 2.1, 'cafe_viejo')
    c.ventana(1.2, 2.8, 1., 2.)
    c.caja(4.6, 9.2, -.4, 1.9, -2.3, -2.2, 'zinc')
    for x in (4.6, 6.9, 9.2):
        c.viga((x, -.4, -2.35), (x, 2.3, -2.35), .12, 'cafe')
    Z.choque(np.array([c.p(4.6, 0, -2.25), c.p(9.2, 0, -2.25)]), 1.9, 1)
    # 3727 D: casa de ladrillo de dos pisos y techo rojo, con frente claro
    c = casa(3727, 4.5, 1)
    c.muros(-5, 3, 5.3, 0, 7, 'ladrillo')
    c.cumbrera(-5, 3, 0, 7, 5.3, 1.5, 'zinc_rojo', 'ladrillo', .7)
    c.pano(-5, 3, 2.7, 5.25, 'crema', 0, .04)
    for x in (-4, -.2):
        c.ventana(x, x + 2., 3.4, 4.7, z=-.03, marco='cafe', partes=3)
        c.ventana(x, x + 1.8, .9, 2.1, marco='blanco')
    base.puerta(c, -1.6, 1., 2.1, 'cafe_viejo')
    c.muros(3, 6.4, 2.6, 1.5, 6, 'ladrillo')
    c.alero(2.9, 6.8, .9, 6.4, 2.6, 3.1, 'zinc', 'madera')


def principal(vias):
    g, cuenta = np.random.default_rng(2024), collections.Counter()
    F = json.load(open(vias))['VER']
    corto = pathlib.Path(tempfile.mkdtemp()) / 'vias.json'
    corto.write_text(json.dumps(dict(VER=[f for f in F if any(a - 24 < f[0] < b + 24 for a, b, *_ in LOTES)])))
    V = patios.Via(corto, 'VER')
    limpia(V, cuenta)
    otro = dict(D='I', I='D')   # patios.py llama D al costado negativo
    for a, b, lado, d, _ in LOTES:
        patios.aplana(V, a, b, otro[lado], d, d + 7., 9)
    V = patios.Via(corto, 'VER')
    Z = Piezas(V.R)
    casas(V, Z)
    for a, b, lado, _, k in LOTES:
        if k:
            cuenta['metros de piso'] += patios.piso(Z, V, a - 1, b + 1, otro[lado], 3.2, k, g)[0]
    base.guarda_todo(V, Z, zona, cuenta)
    print(dict(cuenta))


if __name__ == '__main__':
    principal(sys.argv[1])
