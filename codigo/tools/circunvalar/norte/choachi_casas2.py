"""Lo que faltaba junto a la via a Choachi, segun panoramicas de Mapillary de 2024: el contenedor con su cerramiento de obra y el paradero de
enfrente (metro 17000), la casa rosada de la curva (22980) y las tres construcciones del 33170 al 33270.

Uso, desde codigo/, una sola vez, despues de choachi_casas.py y antes de dorso.py:
  python3 tools/circunvalar/norte/choachi_casas2.py vias.json
Los metros son aproximados a unos 15 m y las medidas salen de las fotos a ojo. De la casa rosada casi no se ve mas que el techo y una pared. Nada lleva
nombre. Los tramos sin matas de estos lotes se anotaron a mano en src/circunvalar/orillas.js. I y D son los costados de quien va a Choachi. El reductor amarillo del 17006 se corre al 17023, donde esta en las fotos de 2024.
"""
import collections
import json
import pathlib
import sys
import tempfile

import numpy as np

from scipy.spatial import cKDTree

import choachi_casas as base
from bordes import Piezas, alza, guarda, lee

negocios, patios, ronda = base.negocios, base.patios, base.ronda
UP = base.UP
# de, a, costado, hasta que distancia del eje sale lo viejo, metros planos desde el asfalto, piso y su ancho
LOTES = [(16974, 17012, 'I', 13, 8, 'asfalto_gris', 7), (16988, 17022, 'D', 13, 6.5, 'destapado', 6), (17022, 17078, 'D', 8.4, 3, None, 0), (22964, 22998, 'I', 14, None, None, 0),
         (33152, 33183, 'I', 21, 13, 'destapado', 4), (33202, 33241, 'I', 16, None, None, 0), (33241, 33274, 'I', 24, 15, 'cemento_piedra', 8)]
SIN_BARANDA = (33150, 33278)
REDUCTOR = (17003, 17013, 17023)   # de, a: lo que sale; y donde queda


def zona(s, q, cerca=3.6):
    si = np.zeros(len(s), bool)
    for a, b, lado, lejos, *_ in LOTES:
        e = q if lado == 'D' else -q
        si |= (s > a - 1) & (s < b + 1) & (e > cerca) & (e < lejos)
    return si


def limpia(V, cuenta):
    """Salen casas genericas, matas, cercas y baranda metalica de los lotes. Se quedan los postes de luz, los cables y las senales."""
    for f in V.archivos:
        mallas, toca, postes = lee(f), False, []
        datos = []
        for m in mallas:
            if m['t'] == 'suelo' or not len(m['f']):
                datos.append(None)
                continue
            c = m['p'][m['f']].mean(1)
            s, q = negocios.lugar(V, c[:, 0], c[:, 2])
            n = np.array([V.R[m['k']][k] if m['k'] in V.R else m['k'] for k in m['l'][m['f'][:, 0]]])
            alto = c[:, 1] - np.interp(s, V.s, V.y)
            datos.append((c, s, q, n, alto))
            casa = np.char.startswith(n.astype(str), 'f_casa') | np.isin(n, ['eternit', 'teja']) | (n == 'pal_ext') & (np.abs(q) > 8)
            postes.append(c[((alto > 4) & ~casa & (m['t'] == 'cerca')) | (alto > 7) & (n == 'concreto') | (n == 'rotulos') & (m['t'] == 'cerca')][:, [0, 2]])
        postes = np.vstack(postes) if postes else np.zeros((0, 2))
        arbol = cKDTree(postes) if len(postes) else None
        for m, d in zip(mallas, datos):
            if d is None:
                continue
            c, s, q, n, alto = d
            fuera = zona(s, q, 5. if m['t'] == 'marca' else 3.6)
            if m['t'] != 'marca' and arbol is not None:
                fuera &= arbol.query(c[:, [0, 2]])[0] > .45
            vieja = (m['t'] == 'medio') & (n != 'rotulos') | (n == 'pal_ext') & (q < -8)   # una casa vieja sale entera, con su techo de atras
            if arbol is not None:
                vieja &= arbol.query(c[:, [0, 2]])[0] > .45
            fuera |= vieja & (q < -3.6) & (q > -32) & (s > 33200) & (s < 33276)
            fuera |= (n == 'strada_galv') & (s > SIN_BARANDA[0]) & (s < SIN_BARANDA[1]) & (q < 0) & (q > -6)
            fuera |= (m['t'] == 'marca') & (n == 'pintura_vieja') & (s > REDUCTOR[0]) & (s < REDUCTOR[1]) & (np.abs(q) < 3.6)
            if fuera.any():
                m['f'], toca = m['f'][~fuera], True
                cuenta['triangulos quitados'] += int(fuera.sum())
        if toca:
            guarda(f, mallas)


def suelto(Z):
    """Un marco sin casa, para barras en coordenadas del mapa."""
    c = negocios.Casa.__new__(negocios.Casa)
    c.Z, c.o, c.u, c.w = Z, np.zeros(3), np.array([1., 0, 0]), np.array([0, 0, 1.])
    return c


def polisombra(V, Z, de, a, lado, d, alto=2., cada=4.):
    """Cerramiento de obra: tela clara templada entre postes azules."""
    s, P, n, G = base.linea(V, de, a, lado, d, cada)
    P[:, 1] = np.where(np.isfinite(G), G, P[:, 1])
    c = suelto(Z)
    for i in range(len(P)):
        c.viga(P[i] - UP * .3, P[i] + UP * (alto + .25), .1, 'zinc_azul')
    for i in range(len(P) - 1):
        A, B = P[i], P[i + 1]
        M = (A + B) / 2 - UP * .07 - n[i] * .12   # se cuelga y se abomba
        for p, q in ((A, M), (M, B)):
            c.cara([p + UP * .08, q + UP * .08, q + UP * alto, p + UP * alto], n[i], 'blanco', dos=True)
    Z.choque(P, alto, 1)


def bolardos(V, Z, de, a, lado):
    s, P, _, _ = base.linea(V, de, a, lado, .3, 2.4)
    c = suelto(Z)
    for p in P:
        c.viga(p - UP * .2, p + UP * .75, .11, 'amarillo')
        c.viga(p + UP * .48, p + UP * .6, .125, 'blanco')


def monton(V, Z, de, a, d0, d1, alto, g):
    """Arrume de material tapado con plastico oscuro."""
    s, t = np.linspace(de, a, 13), np.linspace(0, 1, 7)
    P = []
    for i, x in enumerate(s):
        q = V.b(np.array([x]), 1)[0] + d0 + (d1 - d0) * t
        p = np.stack(V.en(np.full(7, x), q), -1)
        h = np.sin(np.pi * t) ** .7 * np.sin(np.pi * (i + .15) / 12.3) ** .6 * alto
        p[:, 1] += h * g.uniform(.72, 1.12, 7) - .12
        P.append(p)
    P, c = np.array(P), suelto(Z)
    for i in range(12):
        for j in range(6):
            q = [P[i, j], P[i + 1, j], P[i + 1, j + 1], P[i, j + 1]]
            n = np.cross(q[2] - q[0], q[3] - q[1])
            n *= np.sign(n[1]) or 1
            c.cara(q, n / np.linalg.norm(n), 'gris')
    Z.choque(P[:, 1], 1.1, 0)


def casas(V, Z, g):
    casa = lambda s, d, signo, sube=.1, gira=0.: base.Casa(V, Z, s, d, signo, gira, sube)
    # 17017 D: contenedor rojo con ventana, entre el arrume y la polisombra
    c = casa(17017, 2.3, 1, .18)
    c.muros(-3.05, 3.05, 2.6, 0, 2.44, 'rojo_casa', 'zinc_rojo', .5)
    for x in np.arange(-2.9, 3., .3):
        c.pano(x, x + .09, .14, 2.46, 'cafe_viejo', 0, .012, 'medio')
    for y in (0, 2.46):
        c.pano(-3.05, 3.05, y, y + .14, 'zinc_rojo', 0, .03, 'medio')
    c.costado(3.05, .7, 1.7, 1.1, 2., 'negro', 1, 'cafe_viejo')
    c.pano(-1.4, -.95, 1.55, 1.95, 'menta', 0, .035)
    # 16982 I: paradero de palos con techo de zinc, y bloque amarillo
    c = casa(16983, 6.2, -1)
    for x in (-1.9, 1.9):
        c.viga((x, -.3, 0), (x, 2.3, 0), .12, 'cafe_viejo')
        c.viga((x, -.3, 1.7), (x, 2., 1.7), .12, 'cafe_viejo')
    c.alero(-2.3, 2.3, -.4, 2.1, 2.35, 2., 'zinc', 'madera', 'cafe_viejo')
    c.caja(-1.7, 1.7, .4, .48, 1.2, 1.6, 'madera')
    for y in (.7, 1.3):
        c.viga((-1.9, y, 1.7), (1.9, y, 1.7), .1, 'cafe')
    c = casa(16976.5, 3.4, -1)
    c.caja(-1.4, 1.4, -.1, .75, 0, .5, 'ocre')
    Z.choque(np.array([c.p(-1.4, 0, 0), c.p(1.4, 0, 0)]), .8, 0)
    # 17058 D: luminaria solar
    c = casa(17058, 3.1, 1)
    c.viga((0, -1, 0), (0, 6.2, 0), .16, 'gris')
    c.viga((0, 5.3, 0), (0, 5.5, -1.5), .09, 'gris')
    c.caja(-.15, .15, 5.44, 5.54, -2., -1.4, 'blanco', tipo='cerca')
    c.alero(-.95, .95, -.6, .7, 6.1, 6.5, 'negro', 'gris')
    # 22980 I: casa rosada de techo gris de cuatro aguas y cuarto ocre con tanque, tras una malla
    c = casa(22975, 5.2, -1, -.5)
    c.muros(-5, 4, 2.5, 0, 6, 'rosado', hondo=4)
    negocios.cuatroaguas(c, -5.8, 4.8, -.8, 6.8, 2.5, 1.5, 'eternit')
    for x in (-3.8, 1.2):
        c.ventana(x, x + 1.7, .9, 2.)
    base.puerta(c, -1, 1., 2.05, 'cafe_viejo')
    c.muros(5.6, 8.4, 3.1, 1, 4, 'ocre', hondo=4)
    c.ventana(6.4, 7.5, 1.3, 2.2)
    base.tanque(c, 7, 2.6, 3.1)
    s, P, n, G = base.linea(V, 22964, 22996, 'I', 2.3, 3.2)
    P[:, 1] = np.where(np.isfinite(G), G, P[:, 1])
    k = suelto(Z)
    for p in P:
        k.viga(p - UP * .3, p + UP * 2.4, .09, 'oscuro')
    for v in (1, -1):
        Z.cinta(P, alza(P, 2.3), s / 2.3, 0, 1., n * v, 'malla', 'cerca')
    Z.choque(P, 2.3, 1)
    # 33169 I: casa amarilla larga de techo rojo, con murete claro
    c = casa(33169, 6.8, -1)
    c.muros(-9, 8, 2.55, 0, 7, 'crema')
    c.cumbrera(-9, 8, 0, 7, 2.55, 1., 'tabla_roja', 'crema', .7)
    c.pano(-9, 8, 0, .55, 'cafe_viejo')
    base.puerta(c, .2, 1.1, 2.1, 'negro')
    c.ventana(3., 4.5, 1., 2.05, marco='cafe')
    c.ventana(6., 7.1, 1., 2.05, marco='menta')
    c.ventana(-6.8, -5.2, 1., 2.05, marco='cafe')
    c.caja(.6, 9, -.2, .6, -2.4, -2.2, 'crema')
    Z.choque(np.array([c.p(.6, 0, -2.3), c.p(9, 0, -2.3)]), .6, 0)
    base.tanque(c, -7.6, 5.6, 2.9)
    base.materas(c, (-8, -6.9, -5.8, -4.6, -3.4), -2., g)
    # 33222 I: casa baja junto a la via, hundida, con techo rojo largo y polisombra azul
    c = casa(33222, 2.1, -1, -1.15)
    c.muros(-15, 14, 2.5, 0, 8, 'cal_sucia', hondo=3)
    c.cumbrera(-15, 14, 0, 8, 2.5, 1.45, 'tabla_roja', 'cal_sucia', .6)
    for x in (-13.4, -9.6, -5.4):
        c.ventana(x, x + 1.8, 1.25, 2.1, marco='cafe')
    for a, b in ((-2.4, 3.2), (3.4, 9.2), (9.4, 13.8)):
        c.pano(a, b, .5, 2.35, 'zinc_azul' if a > 3 and a < 9 else 'vidrio', 0, .12, 'medio')
    for x in np.arange(-15, 14.1, 4.14):
        c.viga((x, .6, -.35), (x, 2.75, -.35), .08, 'oscuro')
    c.viga((-15, 2.7, -.35), (14, 2.7, -.35), .07, 'oscuro')
    # 33258 I: parador de dos pisos con terraza de techo ocre
    c = casa(33258, 7.5, -1)
    c.muros(-9, 9, 2.8, 0, 8, 'cal_sucia')
    for x in (-8.2, -2.6, 3.):
        base.local(c, x, x + 4.6, .1, 2.4, 0, g)
    c.caja(-9.3, 9.3, 2.8, 3.05, -1.1, 8.1, 'cemento')
    c.caja(-9.3, 9.3, 3.05, 3.95, -1.1, -.95, 'ladrillo')
    for x in (-9.3, 9.15):
        c.caja(x, x + .15, 3.05, 3.95, -.95, 8.1, 'ladrillo')
    for x in np.linspace(-9.1, 9.1, 5):
        c.viga((x, 0, -1.), (x, 5.5, -1.), .15, 'cafe_viejo')
        c.viga((x, 3, 8), (x, 5.5, 8), .15, 'cafe_viejo')
    c.caja(-9, 9, 3.05, 5.5, 6.4, 6.6, 'crema')
    c.caja(3.2, 9, 3.05, 5.5, 2.4, 6.4, 'cortina')
    c.cumbrera(-9.2, 9.2, -1.1, 8.1, 5.5, 1.1, 'ocre', 'madera', .6)
    c.alero(-9.2, 9.2, -2.6, -1.1, 2.3, 2.75, 'zinc_rojo', 'madera', 'zinc_rojo')
    for x in (-6, -.4, 5.2):
        c.mesa(x, -2., 'rojo')


def principal(vias):
    g, cuenta = np.random.default_rng(33), collections.Counter()
    F = json.load(open(vias))['CHO']
    corto = pathlib.Path(tempfile.mkdtemp()) / 'vias.json'
    corto.write_text(json.dumps(dict(CHO=[f for f in F if any(a - 30 < f[0] < b + 30 for a, b, *_ in LOTES)])))
    V = patios.Via(corto, 'CHO')
    limpia(V, cuenta)
    otro = dict(D='I', I='D')   # patios.py llama D al costado negativo
    for a, b, lado, _, d, *_ in LOTES:
        if d:
            patios.aplana(V, a, b, otro[lado], d, d + 7., 9)
    V = patios.Via(corto, 'CHO')
    Z = Piezas(V.R)
    casas(V, Z, g)
    polisombra(V, Z, 16988, 17012, 'D', 5.9)
    polisombra(V, Z, 17022, 17078, 'D', 1.9)
    monton(V, Z, 16995, 17012, .9, 5.2, 1.5, g)
    bolardos(V, Z, 16994, 17018, 'D')
    bolardos(V, Z, 17030, 17076, 'D')
    for a, b, lado, _, _, k, ancho in LOTES:
        if k:
            cuenta['metros de piso'] += patios.piso(Z, V, a - 1, b + 1, otro[lado], ancho, k, g)[0]
    base.DESPACIO, base.ESCOLAR, base.ESTOPEROL, base.RESALTO = [], [], [], [REDUCTOR[2]]
    base.pintura(V, Z, cuenta)
    base.guarda_todo(V, Z, zona, cuenta)
    print(dict(cuenta))


if __name__ == '__main__':
    principal(sys.argv[1])
