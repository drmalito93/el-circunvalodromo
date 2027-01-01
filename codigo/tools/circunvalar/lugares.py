"""Lugares con nombre de la via a Patios que pidio Juan: Tramonti sobre su muro de piedra, La Paloma, Sabotagge, Kaoma, Casa Brava, Casa Emiliano y la entrada a Arboretto.

Uso, desde codigo/, una sola vez, despues de vereda.py vias.json y letreros.py:  python3 tools/circunvalar/lugares.py vias.json
Usa la maquinaria de portones.py. Las formas salen de fotos de la calle; lo que no se ve desde la via es aproximado.
"""
import sys

import numpy as np

import patios
import portones as P
import vereda
from bordes import guarda, lee
from letreros import CUAL, casilla
from negocios import UP, cuatroaguas, lugar

P.CASAS = [(738, 880, 4.2, 40), (704, 736, 18, 38), (1310, 1335, -14, -4.6), (1404, 1452, -34, -4.6)]
P.CERCADO, P.MUROS = True, []
P.PUENTE = []
P.PELADO = [(786, 822, 4.6, 32), (734, 746, 4.6, 14), (756, 874, 4.6, 8.4), (1274, 1335, -15, -4.6), (1408, 1452, -34, -4.6), (3290, 3331, -20, -4.6), (4981, 4993, -9, -4.6)]
P.PLANOS = [(1276, 1334, 'D', 7., 12.), (1400, 1452, 'D', 25., 33.), (3296, 3328, 'D', 9., 14.), (736, 745, 'I', 5., 10., 9)]
P.PISOS = [(3297, 3328, 'D', 9., 'destapado'), (736, 744, 'I', 3.4, 'cemento_piedra'), (5429, 5441, 'D', 2.6, 'lad_osc')]
MURO = 1.3   # del sardinel a la cara del muro de Tramonti


def corona(s):
    """Alto del muro de piedra sobre la calzada."""
    return np.interp(s, [756, 761, 766, 855, 872], [2.4, 5.6, 6.6, 6.6, 4.4])


def terraza(V, de=750, a=874):
    """El terreno detras del muro sube a la altura de la corona; bajo el restaurante queda plano."""
    for f in V.archivos:
        mallas, toca = lee(f), False
        for m in mallas:
            if m['t'] != 'suelo' and m['k'] != 'bordes':
                continue
            s, q = lugar(V, m['p'][:, 0], m['p'][:, 2])
            s_ = s
            d, y0 = q - np.interp(s, V.s, V.borde[1]), np.interp(s, V.s, V.y)
            k = np.flatnonzero((s > de) & (s < a) & (d > .15) & (d < 45))
            if not len(k):
                continue
            s, d, y0, y = s[k], d[k], y0[k], m['p'][k, 1] - y0[k]
            H, casa = corona(s), np.clip(np.minimum(s - 782, 824 - s) / 6, 0, 1)
            sube = np.where(casa > 0, 1.2 * np.maximum(d - 21, 0) + (1 - casa) * .6 * (d - MURO), .6 * (d - MURO))
            nuevo = np.where(d < 3.1, .06, np.clip(y, H - .15, H + sube))
            w = np.clip(np.minimum(s - de, a - s) / 6, 0, 1)
            m['p'][k, 1] = y0 + y * (1 - w) + nuevo * w
            toca = True
            # los triangulos largos que van de la via a la corona asomarian delante del muro
            d3, s3 = (q - np.interp(s_, V.s, V.borde[1]))[m['f']], s_[m['f']]
            m['f'] = m['f'][~((s3 > de) & (s3 < a) & (np.abs(d3) < 30)).all(1) | (d3.min(1) > MURO) | (d3.max(1) < 3.1)]
        if toca:
            guarda(f, mallas)


def losa(V, Z, de, a, signo, d0, d1, piel, alza=.17):
    """Piso plano a la altura de la calzada, para plazoletas ya aplanadas."""
    S = np.arange(de, a + .1, 2.)
    B = V.b(S, signo)
    X, Y = (np.array([V.en(s, signo * (b + d)) for s, b in zip(S, B)]) + UP * h for d, h in ((d0, .08), (d1, alza)))
    M = np.array([V.en(s, signo * (b + d0 + .6)) for s, b in zip(S, B)]) + UP * alza
    for A, C, e, f in ((X, M, d0, d0 + .6), (M, Y, d0 + .6, d1)):
        for i in range(len(S) - 1):
            Z.cara([A[i], A[i + 1], C[i + 1], C[i]], [[S[i] / 5, e / 5], [S[i + 1] / 5, e / 5], [S[i + 1] / 5, f / 5], [S[i] / 5, f / 5]], UP, piel, 'suelo')


class Lote(vereda.Lote):
    def letrero(self, x0, x1, y0, y1, nombre, z=0.):
        self.lamina('letreros', x0, x1, y0, y1, z - .06, uv=casilla(CUAL[nombre]), dos=False)

    def cruzado(self, x, z0, z1, y0, y1, nombre, marco='oscuro'):
        """Tablero de traves, con el nombre por las dos caras: es el que ve quien maneja."""
        self.caja(x - .06, x + .06, y0 - .06, y1 + .06, z0 - .06, z1 + .06, marco, tipo='cerca')
        a, b, c, d = casilla(CUAL[nombre])
        for n, (l, r) in ((-1, (z1, z0)), (1, (z0, z1))):
            q = [self.p(x + n * .08, y0, l), self.p(x + n * .08, y0, r), self.p(x + n * .08, y1, r), self.p(x + n * .08, y1, l)]
            self.Z.cara(q, [[a, c], [b, c], [b, d], [a, d]], self.u * n, 'letreros', 'cerca')

    def paja(self, x0, x1, z0, z1, y, alto, g, piel='corteza', fleco='cafe_viejo'):
        """Techo de paja oscura de cuatro aguas, con flecos."""
        cuatroaguas(self, x0, x1, z0, z1, y, alto, piel)
        self.flecos([(x0, y, z0), (x1, y, z0)], (0, 0, -1), g, fleco)
        self.flecos([(x0, y, z1), (x0, y, z0)], (-1, 0, 0), g, fleco)
        self.flecos([(x1, y, z0), (x1, y, z1)], (1, 0, 0), g, fleco)

    def flecos(self, linea, n, g, piel='cafe_viejo', de=.3, a=.62):
        for p, q in zip(linea, linea[1:]):
            p, q = np.array(p, float), np.array(q, float)
            k = max(1, int(np.linalg.norm(q - p) / .3))
            for i in range(k):
                u, v, h = p + (q - p) * i / k, p + (q - p) * (i + 1) / k, g.uniform(de, a)
                self.cara([u - UP * h, v - UP * h * .85, v + UP * .08, u + UP * .08], n, piel, 'cerca', True)


def frente(V, s, signo, alto=1.2):
    """Distancia al eje de la primera pared que se ve desde la via."""
    a, b = np.array(V.en(s, signo * 4.5)), np.array(V.en(s, signo * 14))
    w = (b - a) / np.linalg.norm(b - a)
    f, t = V.E['medio'].rayo((a + UP * alto)[None], w[None])
    return 4.5 + t[0] if f[0] >= 0 else None


def pared(V, Z, S, alto, d, piel, mide=4.):
    """Muro corrido que sigue la via, con el dibujo de la piedra seguido."""
    b = V.b(S, 1)
    A, B = (np.array([V.en(s, e + d + g) for s, e in zip(S, b)]) for g in (0, .7))
    u = np.r_[0, np.cumsum(np.linalg.norm(np.diff(A, axis=0), axis=1))] / mide
    for i in range(len(S) - 1):
        w = np.cross(A[i + 1] - A[i], UP)
        w *= np.sign(w @ (A[i] - B[i]))
        h, k = alto[i], alto[i + 1]
        Z.cara([A[i] - UP, A[i + 1] - UP, A[i + 1] + UP * k, A[i] + UP * h], [[u[i], (h + 1) / mide], [u[i + 1], (k + 1) / mide], [u[i + 1], 0], [u[i], 0]], w, piel, 'medio')
        Z.cara([A[i] + UP * h, A[i + 1] + UP * k, B[i + 1] + UP * k, B[i] + UP * h], [[u[i], 0], [u[i + 1], 0], [u[i + 1], .2], [u[i], .2]], UP, piel, 'medio')
        C, D = (np.array(V.en(S[j], b[j] + 8.)) + UP * (alto[j] + 1.1) for j in (i, i + 1))   # tierra hasta el borde
        Z.cara([B[i] + UP * h, B[i + 1] + UP * k, D, C], [[u[i], 0], [u[i + 1], 0], [u[i + 1], 1], [u[i], 1]], UP, 'pasto', 'medio')
    for i in (0, len(S) - 1):   # tapas de las puntas
        n = (A[i] - A[1]) if i == 0 else (A[i] - A[-2])
        Z.cara([A[i] - UP, B[i] - UP, B[i] + UP * alto[i], A[i] + UP * alto[i]], [[0, 1], [.2, 1], [.2, 0], [0, 0]], n, piel, 'medio')
    Z.choque(A, float(alto.min()), 2)


def tramonti(V, Z, g):
    L = lambda s, d, **k: Lote(V, Z, s, d, 1, **k)
    S = np.arange(756, 873.1, 2.)
    H = corona(S)
    m = 21   # al sur la piedra va cortada en bloques, como en las fotos
    pared(V, Z, S[:m + 1], H[:m + 1], MURO, 'i_qpiedra')
    pared(V, Z, S[m:], H[m:], MURO, 'piedra')
    losa(V, Z, 756, 872, 1, -.1, MURO + .1, 'concreto', .12)
    # hiedra que cuelga de la corona y chorreones de musgo
    for s in np.arange(761, 871, 2.):
        c, h = L(s, MURO - .03), float(corona(s))
        c.lamina('i_hiedra', -1.02, 1.02, h - .75 - .35 * np.sin(s * .9), h + .15, -.02, uv=(-s / 3, -s / 3 + .68, .92, .5), dos=False)
    for s0, ancho, cae in ((781, 6.4, 4.4), (768, 2.2, 1.9), (793, 1.8, 2.4), (806, 1.5, 1.6), (822, 2.6, 2.6), (836, 1.6, 3.2), (853, 2.4, 2.), (863, 3.4, 2.8)):   # cortinas de hiedra, por capas
        h = float(corona(s0))
        for y in np.arange(cae, .3, -.42):
            c, w = L(s0 + g.uniform(-.25, .25), MURO - .05 - .02 * (cae - y)), ancho / 2 * (1 - .55 * (y / cae) ** 1.6) * g.uniform(.85, 1.1)
            u = g.random()
            c.lamina('i_hiedra', -w, w, h - y, h - y + .95, -.03, uv=(u, u + 2 * w / 2.6, .9, .47), dos=False)
    for s in np.arange(757, 872, 1.7):   # matas de la corona
        if not 789 < s < 819 or g.random() < .25:
            h = g.uniform(1., 2.6)
            x, y, z = V.en(s, V.b(np.array([s]), 1)[0] + g.uniform(3.6, 5.4))
            P.matas.append((x, y, z, h, h * g.uniform(1.1, 1.6), 33))
    for s in np.arange(750, 874, 4.):   # pinos y eucaliptos de la ladera
        for d in (g.uniform(23, 27), g.uniform(29, 36)):
            x, y, z = V.en(s + g.uniform(-1.6, 1.6), V.b(np.array([s]), 1)[0] + d)
            h = g.uniform(11, 17)
            P.matas.append((x, y, z, h, h * g.uniform(.4, .55), int(g.choice([8, 9, 10, 25]))))
    # puertas viejas en el pie del muro
    for s, w, h, n in ((762, .65, 2.2, 5), (806, .6, 2.3, None), (802.4, 1.9, 2.3, 0)):
        c = L(s, MURO)
        c.pano(-w, w, .05, h, 'oscuro' if n is None else 'negro')
        for x in (-w, w):
            c.viga((x, 0, -.05), (x, h, -.05), .12, 'cafe_viejo')
        c.viga((-w, h, -.05), (w, h, -.05), .16, 'cafe_viejo')
        if n is not None:
            c.grafiti(-w + .1, w - .1, .3, h * .8, n, -.02)
    for s, w, y, h, n in ((815.5, 6.6, .4, 2.1, 6), (811, 2.3, .5, 1.3, 5), (808.6, 2.6, .4, 1.6, 0), (849.5, 3.4, 3.6, 1.7, 0), (848.5, 2.2, 1.6, 1.4, 5), (845.5, 2.6, 1.4, 1.6, 7),
                          (841.6, 3.2, .5, 1.6, 4), (837.4, 4.6, .4, 2.4, 1), (832, 3., .5, 1.6, 5), (866, 3.6, .5, 1.6, 2)):
        L(s, MURO).grafiti(-w / 2, w / 2, y, y + h, n, .0)

    # El restaurante: dos cuerpos de madera y vidrio con techos de paja, unidos por un paso de vidrio
    c = L(803, 5.6)
    c.o = c.o + UP * 6.9
    # cuerpo norte, de tres pisos y techo bajo
    x0, x1 = -14.2, -5.
    c.muros(x0, x1, 4.6, 0, 10, 'cafe_viejo', 'madera', 1.5)
    c.pano(x0 + .3, x1 - .3, -.3, 1., 'turquesa')
    c.pano(x0 + .3, x1 - .3, 2.3, 3.7, 'vidrio')
    for x in np.linspace(x0 + .15, x1 - .15, 6):
        c.viga((x, -.4, -.1), (x, 4.7, -.1), .16, 'cafe_viejo')
    for y in (1., 3.7):
        c.caja(x0 - .3, x1 + .3, y, y + 1.2, -.75, 0, 'guadua', 'madera')
        for x in np.arange(x0 - .28, x1 + .3, .3):
            c.viga((x, y, -.78), (x, y + 1.18, -.78), .035, 'cafe')
    for x in np.linspace(x0, x1, 4):
        for z in (-.5, 9.6):
            c.viga((x, 4.5, z), (x, 6.6, z), .22, 'cafe_viejo')
    c.caja(x0 + 1.4, x1 - 1.2, 4.6, 6.5, 2.4, 9, 'cafe_viejo')
    c.paja(x0 - 1.2, x1 + 1.1, -1.5, 11, 6.5, 1.7, g)
    # paso de vidrio
    c.caja(-5., -1.8, -1.5, 5., 1.6, 7, 'vidrio')
    for x in np.linspace(-5., -1.8, 4):
        c.viga((x, -.4, 1.55), (x, 5., 1.55), .1, 'cafe_viejo')
    for y in np.arange(.4, 5.1, 1.15):
        c.viga((-5., y, 1.55), (-1.8, y, 1.55), .1, 'cafe_viejo')
    c.alero(-5.2, -1.6, 1.2, 7, 5., 5.8, 'vidrio')
    # cuerpo sur, con el gran frente de vidrio bajo el techo curvo
    x0, x1 = -1.8, 12.6
    PX, PY = [-3.2, -.6, 2., 4.6, 7.4, 10., 12.2, 14.], [4.7, 6.1, 8., 10.2, 8.5, 7.5, 7.4, 5.8]
    techo = lambda x: float(np.interp(x, PX, PY))
    c.muros(x0, x1, 4.1, 0, 12, 'cafe_viejo', 'madera', 1.5)
    c.pano(x0 + .3, x1 - .3, .5, 1.7, 'cortina')
    c.pano(x0 + 4., x0 + 7.4, .5, 1.7, 'vidrio', -.01)
    c.pano(x0 + .3, x1 - .3, 2.9, 4.1, 'vidrio')
    X = np.linspace(x0, x1, 11)
    for a, b in zip(X, X[1:]):
        c.cara([(a, 4.1, -.03), (b, 4.1, -.03), (b, techo(b), -.03), (a, techo(a), -.03)], (0, 0, -1), 'vidrio', 'medio')
        for y in np.arange(5.3, 10, 1.2):   # travesanos que paran en el techo
            if min(techo(a), techo(b)) > y:
                c.viga((a, y, -.1), (b, y, -.1), .1, 'cafe_viejo')
    for x in X:
        c.viga((x, -.4, -.1), (x, techo(x), -.1), .15, 'cafe_viejo')
    for y, h in ((-.6, 1.1), (1.7, 1.2), (4., .16)):
        c.caja(x0 - .2, x1 + .5, y, y + h, -.85, 0, 'guadua', 'madera')
        if h > 1:
            for x in np.arange(x0 - .18, x1 + .5, .3):
                c.viga((x, y, -.88), (x, y + h - .02, -.88), .035, 'cafe')
    for x, n in ((x0, -1), (x1, 1)):
        c.cara([(x, 4.1, 0), (x, 4.1, 12), (x, techo(x), 12), (x, techo(x), 0)], (n, 0, 0), 'cafe_viejo')
        c.cara([(x + n * .04, 2.6, .8), (x + n * .04, 2.6, 7), (x + n * .04, 4., 7), (x + n * .04, 4., .8)], (n, 0, 0), 'vidrio', 'cerca')
    for a, b, h, k in zip(PX, PX[1:], PY, PY[1:]):
        n = np.array([h - k, b - a, 0.]) / np.hypot(b - a, h - k)
        z0, z1 = -1.7, 12.8
        c.cara([(a, h + .4, z0), (b, k + .4, z0), (b, k + .4, z1), (a, h + .4, z1)], n, 'corteza')
        c.cara([(a, h, z0), (b, k, z0), (b, k, z1), (a, h, z1)], -n, 'madera')
        for z, m in ((z0, -1), (z1, 1)):
            c.cara([(a, h, z), (b, k, z), (b, k + .4, z), (a, h + .4, z)], (0, 0, m), 'cafe_viejo')
    c.flecos([(x, y + .15, -1.72) for x, y in zip(PX, PY)], (0, 0, -1), g)
    c.flecos([(PX[0], PY[0] + .3, -1.7), (PX[0], PY[0] + .3, 12.8)], (-1, 0, 0), g)
    c.flecos([(PX[-1], PY[-1] + .3, -1.7), (PX[-1], PY[-1] + .3, 12.8)], (1, 0, 0), g)
    c.letrero(1.6, 9., 1.85, 2.75, 'TRAMONTI', -.9)
    c.caja(-15.8, -14.8, -1.5, 8.6, 5, 6, 'i_qpiedra')   # chimenea

    # Porton de madera bajo techo de paja, y caseta de paja en la ladera
    c = L(740, 3.2)
    for x in (-4.4, 2.9):
        c.muro(x, x + 1.5, 2.6, 0, 'i_qpiedra', .5)
    c.pano(-2.9, 2.9, 0, 2.6, 'guadua', .1, .03, 'medio')
    for x in np.arange(-2.9, 2.95, .29):
        c.viga((x, 0, .04), (x, 2.6, .04), .04, 'cafe_viejo')
    c.viga((0, 0, .03), (0, 2.6, .03), .09, 'cafe_viejo')
    c.paja(-5., 5., -1., 3.4, 2.7, 1.1, g)
    c.caja(-4.4, 4.4, -1, 2.7, 1., 3., 'cafe_viejo')
    Z.choque(np.array([c.p(-4.4, 0, 0), c.p(4.4, 0, 0)]), 2.6, 2)
    c.cruzado(-4.9, -1.3, .9, 3.6, 4.3, 'TRAMONTI')
    c.viga((-4.9, 0, .7), (-4.9, 3.6, .7), .12, 'cafe_viejo')
    c = L(722, 17.).posa(V, 722, 18, 1, 14)
    c.muros(-5, 5, 2.6, 0, 6, 'cafe_viejo')
    c.ventana(-4.4, 4.4, .9, 2.3, marco='cafe_viejo', partes=6)
    c.paja(-6.2, 6.2, -1.4, 7.4, 2.6, 2.4, g)
    vereda.monte(V, [(706, 735, 2.4, 8, 3.6), (745, 757, 2.2, 6.5, 3.8)], 1, g)


def paloma(V, Z, g):
    L = lambda s, d, **k: Lote(V, Z, s, d, -1, **k)
    # Mirador: bases de los puestos, blancas y bajas, frente a la ciudad
    losa(V, Z, 1278, 1310, -1, .2, 6., 'concreto')
    losa(V, Z, 1310, 1334, -1, .2, 5., 'concreto')
    losa(V, Z, 1400, 1452, -1, .2, 13.8, 'concreto')
    for s in (1283, 1291.5, 1300):
        c = L(s, 3.4)
        c.muros(-2.6, 2.6, .8, 0, 2.3, 'cal_sucia', 'zinc', 1.5)
        c.pano(-2.3, 2.3, .1, .6, 'panete')
    # Quioscos cerrados con grafitis y su reja
    c = L(1320.5, 5.2)
    c.muros(-6.4, -.3, 2.4, 0, 5, 'oscuro', 'eternit')
    c.muros(.1, 5.6, 2.5, -.5, 5, 'oscuro', 'eternit')
    c.grafiti(-6.2, -.7, .25, 2.2, 0)
    c.grafiti(.7, 5.2, .2, 2.3, 3, -.5)
    c.grafiti(1.2, 4.8, .4, 2.1, 5, -.56)
    c.alero(-6.8, 0, -1.1, 5.2, 2.35, 3., 'eternit')
    c.alero(-.1, 6., -1.6, 5.2, 2.5, 3.1, 'eternit')
    for x in (-6.4, -.1, 5.8):
        c.viga((x, -.2, -.9), (x, 2.5, -.9), .1, 'gris')
    c.cilindro(3., 1.6, .5, 2.9, 3.7, 'negro')
    c.viga((.4, 2.6, 0), (.4, 5.2, 0), .1, 'zinc_rojo')
    c.viga((.4, 5.2, 0), (-1.4, 6., -.3), .1, 'zinc_rojo')
    c = L(1330.4, 5.4)
    c.cerca(-4.2, 4.8, 1.9, 0, 'reja_negra', 'oscuro', mide=(2., 1.9))
    # Restaurante: parqueadero con cadena y farolas, casa baja de lajas y pabellon de vidrio
    F = [1403, 1409.5, 1416, 1421.5, 1437, 1443.5, 1450]
    for s in F:
        c = L(s, 1.)
        c.caja(-.28, .28, -.3, .85, -.28, .28, 'oscuro', 'cemento')
        c.cilindro(0, 0, .17, .95, 1.3, 'blanco')
        c.viga((0, .8, 0), (0, 1., 0), .08, 'negro')
        Z.choque(np.array([c.p(-.3, 0, 0), c.p(.3, 0, 0)]), 1, 2)
    for a, b in zip(F, F[1:]):
        if b - a < 8:
            A, B = L(a, 1.).o, L(b, 1.).o
            X = [A + (B - A) * t + UP * (.72 - .8 * t * (1 - t)) for t in np.linspace(0, 1, 6)]
            for p, q in zip(X, X[1:]):
                patios.barra(Z, p, q, .05, 'negro')
    c = L(1417.5, 13.)
    c.muros(-6.6, 6.6, 2.5, 0, 9, 'cafe_viejo')
    for x in np.arange(-6.5, 6.4, .46):   # lajas salteadas
        for y in np.arange(.15, 2.3, .42):
            if g.random() < .42:
                c.pano(x, x + g.choice([.4, .4, .84]), y, y + g.choice([.37, .37, .78]) if y < 1.8 else y + .37, ('arenisca', 'laja_gris', 'madera', 'piedra_rosa', 'cortina')[int(g.choice(5, p=[.4, .2, .15, .15, .1]))], 0, .03)
    c.ventana(-.9, .7, .9, 2., marco='negro')
    cuatroaguas(c, -7.8, 7.8, -1.2, 10.2, 2.5, 1.7, 'oscuro')
    c.cilindro(1.2, 2.6, .42, 2.8, 4.1, 'cortina')
    c.cilindro(1.2, 2.6, .75, 4.1, 5., 'cal_sucia')
    c = L(1437.5, 13.6)
    c.muro(-12.6, -1., .55, 0, 'ladrillo', .3)
    c.muro(1., 12.6, .55, 0, 'ladrillo', .3)
    c.muro(-12.6, 12.6, .6, 9, 'ladrillo', .2)
    for x in np.linspace(-12.6, 12.6, 9):
        for z in (0, 4.5, 9):
            c.viga((x, -.4, z), (x, 3.1, z), .14, 'negro')
    for x in np.linspace(-12.6, 12.6, 25):
        c.viga((x, .5, 9.1), (x, 3., 9.1), .05, 'negro')
    for a, b, t in ((-12.6, -4.4, 3.05), (-4.6, 5.4, 3.2), (5.2, 12.9, 2.95)):
        c.caja(a, b, t, t + .22, -.9, 9.6, 'oscuro')
    X = np.linspace(-4., 5., 10)
    for a, b in zip(X, X[1:]):   # cubierta curva del centro
        h = lambda x: 3.4 + 1.1 * (1 - ((x - .5) / 4.5) ** 2)
        c.cara([(a, h(a), 0), (b, h(b), 0), (b, h(b), 9), (a, h(a), 9)], (-(h(b) - h(a)), b - a, 0), 'oscuro', dos=True)
        c.cara([(a, 3.4, 0), (b, 3.4, 0), (b, h(b), 0), (a, h(a), 0)], (0, 0, -1), 'oscuro', dos=True)
    c.pano(-9.6, -5.4, .9, 2.7, 'cal_sucia', .3)
    c.pano(6.4, 9.6, .9, 2.6, 'cortina', .3)
    c.pano(9.8, 12.4, .5, 2.9, 'oscuro', .2)
    c.pano(-1., .7, 0, 2.3, 'verde', -.02)
    c.pano(-.8, .5, 1.5, 2.2, 'cal_sucia', -.05)
    c.pano(3.4, 3.9, .3, 2.5, 'rojo', -.06)
    for x, z in ((-10.6, 2.4), (-7.2, 3.), (-3.4, 2.2), (3., 3.2), (6.2, 2.4), (9.4, 4.)):
        c.mesa(x, z, 'rojo')
    c.choca = Z.choque(np.array([c.p(-12.6, 0, 0), c.p(12.6, 0, 0)]), .6, 2)
    c = L(1407.6, 2.6)   # tablero con el nombre, de traves a la via
    for z in (0, 2.6):
        c.viga((0, -.3, z), (0, 3.9, z), .13, 'cafe_viejo')
    c.cruzado(0, -.2, 2.8, 3.1, 3.7, 'LA PALOMA', 'cafe_viejo')


def sabotagge(V, Z, g):
    L = lambda s, d, **k: Lote(V, Z, s, d, -1, **k)
    c = L(3317, 7.)
    c.muros(-2.4, 1.6, 2.3, 0, 3, 'cal_sucia', 'eternit', 3.)
    c.pano(-1.9, -1.5, 1.5, 1.95, 'negro')
    c.muro(1.6, 3.2, 1.9, -.2, 'cal_sucia')
    c.caja(.2, 3.1, 2.2, 5.2, -.5, -.35, 'zinc_rojo', tipo='cerca')   # tablero de la carta
    for y in (2.75, 3.4, 4.05):
        for x in np.arange(.4, 2.9, .52):
            c.pano(x, x + .44, y, y + .42, ('lona', 'cal_sucia', 'ocre')[int(g.integers(3))], -.5)
    c.letrero(.3, 3., 4.6, 5.1, 'SABOTAGGE', -.5)
    for x in (3.3, 10.2):   # portal azul
        c.viga((x, -.4, -.3), (x, 4.5, -.3), .26, 'oscuro')
        c.viga((x, -.4, 1.5), (x, 4.7, 1.5), .2, 'oscuro')
    c.viga((3.3, 4.4, -.3), (10.2, 4.4, -.3), .24, 'oscuro')
    c.alero(2.9, 10.7, -1., 2., 4.5, 5., 'lona_azul')
    c.cruzado(10.5, -1.6, 1.6, 3.2, 3.9, 'SABOTAGGE')
    for s in np.arange(3297, 3315, 3.):   # postes blancos, lazo y bancas frente a la ciudad
        c, e = L(s, 9.), L(min(s + 3, 3314), 9.)
        c.viga((0, -.6, 0), (0, 1.5, 0), .13, 'blanco')
        patios.barra(Z, c.o + UP * 1.2, e.o + UP * 1.2, .03, 'gris')
        patios.barra(Z, c.o + UP * .7, e.o + UP * .7, .03, 'gris')
    Z.choque(np.array([L(s, 9.).o for s in np.arange(3297, 3315, 3.)]), 1.2, 1)
    for s in (3301, 3306, 3311):
        c = L(s, 7.6)
        c.caja(-1.3, 1.3, .42, .5, -.18, .18, 'rojo', tipo='cerca')
        for x in (-1.1, 1.1):
            c.viga((x, 0, 0), (x, .42, 0), .12, 'rojo')


def sobre(V, Z, s, signo, d=0.):
    """Marco pegado a la pared que ya existe en el metro s."""
    q = frente(V, s, signo)
    print('pared del metro', s, q)
    return Lote(V, Z, s, (q or 9.) + d - V.b(np.array([float(s)]), signo)[0], signo)


def derecho(V, Z, K, g):
    paloma(V, Z, g)
    sabotagge(V, Z, g)
    # Kaoma: tabla negra y el cartel verde de la carta
    c = sobre(V, Z, 3520.4, -1)
    c.o = c.o + (np.array(Lote(V, Z, 3521.6, 0, -1).o) - np.array(Lote(V, Z, 3520.4, 0, -1).o))
    for y in np.arange(.02, 2.15, .3):
        c.caja(-3.02, 1.84, y, y + .28, -.09, -.05, 'oscuro', tipo='cerca')
    c.caja(-1.7, .9, .55, 2.05, -.13, -.1, 'menta', tipo='cerca')
    c.letrero(-1.6, .8, 1.5, 2., 'KAOMA', -.1)
    for i, y in enumerate(np.arange(.7, 1.45, .16)):
        w = (.7, .5, .8, .55, .65)[i % 5]
        c.pano(-.4 - w, -.4 + w, y, y + .07, 'cal_sucia', -.13)
    c.pano(2.45, 3., .05, 2.1, 'negro', -.06)
    c.cruzado(-2.9, -1.3, -.15, 2.5, 2.9, 'KAOMA')
    # Casa Brava: seto cerrado y el nombre sobre el porton rojo
    vereda.monte(V, [(3640, 3650, -4.6, -2.6, 3.)], -1, g)
    c = sobre(V, Z, 3661, -1)
    c.letrero(-1.6, 3.4, 1.35, 2.1, 'CASA BRAVA', -.06)
    c.cruzado(7.2, -2.2, .2, 3., 3.55, 'CASA BRAVA')
    c.viga((7.2, 0, -.1), (7.2, 3., -.1), .14, 'cafe_viejo')
    # Entrada a Arboretto: tablero azul, pare y arbolito en su isla
    c = Lote(V, Z, 4986.6, 2.2, -1)
    for z in (0, 1.5):
        c.viga((0, -.3, z), (0, 2.9, z), .12, 'blanco')
    c.caja(-.05, .05, .5, 2.9, 0, 1.5, 'blanco', tipo='cerca')
    c.caja(-.07, .07, .65, 2.1, .12, 1.38, 'azul', tipo='cerca')
    c.cruzado(0, -.5, 2.6, 2.95, 3.55, 'ARBORETTO', 'blanco')
    c = Lote(V, Z, 5001, 12.3, -1)
    c.letrero(-2.4, 2.4, 2.4, 2.9, 'ARBORETTO', -.55)
    c = Lote(V, Z, 4996.5, 9., -1)
    c.caja(-2.6, 2., -.2, .22, -.8, .8, 'cemento', 'hojarasca', 'cerca')
    x, y, z = c.p(-.4, 0, 0)
    P.matas.append((x, y, z, 3., 3.4, 12))
    # Casa Emiliano: porton de madera vinotinto en espiga, muro de dos ladrillos y la bandera italiana
    c = sobre(V, Z, 5434.5, -1)
    c.caja(-5.6, 5.4, -.4, 2.75, -.2, -.06, 'cafe_viejo')
    c.pano(-5.6, 5.4, 0, 2.75, 'cafe_viejo', -.2)
    for i, a in enumerate((-5.6, -1.93, 1.73)):
        for k in np.arange(-3.6, 3.7, .34):
            n = 1 if i % 2 else -1
            t = [(x, y) for x, y in ((0, k), (3.67, k + 3.67))]
            (p, h), (q, j) = t
            u0, u1 = max(0, -k), min(3.67, 2.75 - k)
            if u1 - u0 > .2:
                f = (lambda u: a + u) if n > 0 else (lambda u: a + 3.67 - u)
                c.viga((f(u0), k + u0, -.24), (f(u1), k + u1, -.24), .035, 'zinc_rojo')
        c.viga((a, 0, -.26), (a, 2.75, -.26), .12, 'negro')
    c = sobre(V, Z, 5446, -1)
    c.pano(-5.4, 5.4, 1.9, 2.75, 'ladrillo', -.02, .03, 'medio')
    c.letrero(-4.4, -1., 1.1, 1.75, 'CASA EMILIANO', -.02)
    c.viga((-5.5, 0, -.3), (-5.5, 7., -.3), .08, 'gris')
    for i, k in enumerate(('verde', 'blanco', 'rojo')):
        c.caja(-5.45, -4.95, 6.6 - i * .95 - .95, 6.6 - i * .95, -.5 - .1 * i, -.42 - .1 * i, k, tipo='cerca')
    c.cruzado(-5.7, -1.5, -.4, 3.2, 3.7, 'CASA EMILIANO')


def izquierdo(V, Z, K, g):
    tramonti(V, Z, g)


if __name__ == '__main__':
    P.derecho, P.izquierdo = derecho, izquierdo
    terraza(patios.Via(sys.argv[1], hasta=5900))
    P.principal(sys.argv[1], 5900)
