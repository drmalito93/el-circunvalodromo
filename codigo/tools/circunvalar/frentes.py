"""Los frentes de la avenida a la altura de la calle: muros, rejas, setos, jardineras y andenes de ladrillo.

Uso, desde codigo/, una sola vez y despues de cai.py:
  VITE_STAGE=circunvalar node tools/circunvalar/corte.mjs corte todo
  python3 tools/circunvalar/frentes.py vias.json corte
  python3 tools/circunvalar/dorso.py vias.json arregla repaso
La tabla se lleno a ojo, con una foto cada 50 m del costado derecho de cada calzada. S es la calzada norte-sur y N la
sur-norte. Los metros a lo largo salen de la foto; la distancia al sardinel y el alto son aproximados. Nada se pone
sobre una calle ni pegado a un edificio: donde no cabe, se corre hacia la via o se salta.
Lo que se quita queda aplastado y lo nuevo va al final. Los arboles no se borran, porque su forma depende de su numero.
"""
import collections
import json
import sys

import numpy as np
from scipy.spatial import cKDTree

import ronda
from bordes import Piezas, alza, guarda, jersey, lee, muro, suave, tramos
from mundo import Escena, archivos, carga, hojas, une

# via, de, a, que, distancia al borde, alto, y lo propio de cada uno
L, O, C, P = 'ladrillo', 'lad_osc', 'concreto_muro', 'i_mampos'
TABLA = [
    # Calzada norte-sur, costado occidental
    ('S', 195, 235, 'muro', 2.6, .7, dict(piel=O, encima=('reja', 1.9))),
    ('S', 240, 290, 'muro', 2.6, 1.3, dict(piel=O)),
    ('S', 645, 690, 'jardinera', 3, .6, dict(piel=C)),
    ('S', 690, 740, 'piso', 0, 5, {}),
    ('S', 742, 852, 'muro', 2.3, 2.9, dict(piel=O, machon=1, cambia=1)),
    ('S', 940, 992, 'piso', 0, 2.6, {}),
    ('S', 950, 990, 'jardinera', 2.9, .4, dict(piel=O, cambia=1)),
    ('S', 1245, 1398, 'muro', 2, 2.1, dict(piel=O, machon=1, encima=('reja_negra', 1), cambia=1)),
    ('S', 1592, 1690, 'encima', 0, 1, {}),
    ('S', 1740, 1845, 'piso', 0, 5, {}),
    ('S', 1890, 1942, 'seto', .5, .45, dict(fondo=1.5)),
    ('S', 1942, 1992, 'piso', 0, 4, {}),
    ('S', 2190, 2290, 'piso', 0, 3.4, {}),
    ('S', 2242, 2290, 'muro', 3.6, 2.4, dict(piel=O, machon=1)),
    ('S', 2292, 2340, 'muro', 3, 1.9, dict(piel=P)),
    ('S', 2392, 2438, 'muro', 2.8, 2.6, dict(piel=O, cambia=1)),
    ('S', 2442, 2540, 'muro', 3, 2.1, dict(piel=P, cambia=1)),
    ('S', 2442, 2490, 'piso', 0, 2.6, {}),
    ('S', 2590, 2640, 'piso', 0, 5, {}),
    ('S', 2600, 2636, 'jardinera', 4, .6, dict(piel=L)),
    ('S', 2790, 2835, 'muro', 3, 1.3, dict(piel=O)),
    ('S', 2890, 2935, 'piso', 0, 5, {}),
    ('S', 2942, 2982, 'muro', 2.4, .5, dict(piel=O, encima=('reja_negra', 1.3), detras=1.4)),
    ('S', 3190, 3238, 'muro', 2.4, 2.4, dict(piel=O, cambia=1)),
    ('S', 3790, 3900, 'piso', 0, 1.6, {}),
    ('S', 3790, 3900, 'seto', 1.8, 1, dict(fondo=1)),
    ('S', 4400, 4440, 'jardinera', 2.6, .5, dict(piel=O)),
    ('S', 4440, 4492, 'piso', 0, 5, {}),
    ('S', 4495, 4542, 'muro', 2.6, .8, dict(piel='panete', encima=('reja_negra', 1.3))),
    ('S', 4940, 5032, 'muro', 2.4, .9, dict(piel=O, encima=('malla', 1.2), detras=1.6, cambia=1)),
    # Calzada sur-norte, costado oriental
    ('N', 5842, 5938, 'muro', 1.7, .7, dict(piel=O, cambia=1)),
    ('N', 6590, 6640, 'piso', 0, 2.6, {}),
    ('N', 7740, 7790, 'muro', 1.7, 1.3, dict(piel='piedra', cambia=1)),
    ('N', 7741, 7789, 'pilares', 3.4, 1.7, dict(sube=.6, desde=(1.5, .15))),
    ('N', 7822, 7838, 'pilares', 2.6, 1.7, {}),
    ('N', 7840, 7890, 'muro', 2.8, 2.7, dict(piel=O)),
    ('N', 7895, 7936, 'jersey', .5, 0, {}),
    ('N', 8140, 8300, 'cerca', 2.6, 2.1, dict(piel='malla', cambia=1, hasta=7)),
    ('N', 8440, 8492, 'cerca', 2.2, 2.2, dict(piel='malla', negra=1)),
    ('N', 8495, 8542, 'muro', 2.6, 2.7, dict(piel=L, machon=1)),
    ('N', 8590, 8642, 'muro', 2.6, 2.5, dict(piel=L, machon=1)),
    ('N', 8840, 8892, 'piso', 0, 5, {}),
    ('N', 8942, 8992, 'muro', 1.8, .4, dict(piel=L, detras=1.8, cambia=1)),
    ('N', 9045, 9085, 'seto', 2, 2.4, dict(fondo=.5)),
    ('N', 9040, 9090, 'piso', 0, 1.9, {}),
    ('N', 9440, 9590, 'muro', 1.9, 1.5, dict(piel='piedra', detras=2.6, cambia=1)),
    ('N', 9598, 9642, 'muro', 1.7, .7, dict(piel='piedra')),
    ('N', 9740, 9792, 'piso', 0, 3.4, {}),
    ('N', 9940, 10010, 'piso', 0, 5, {}),
    ('N', 9990, 10040, 'muro', 3, 1.3, dict(piel=L)),
    ('N', 10090, 10192, 'muro', 1.5, 2, dict(piel=C, cambia=1)),
    ('N', 10195, 10292, 'muro', 2, .7, dict(piel=L, detras=2.7, cambia=1)),
    ('N', 10640, 10690, 'muro', 2, .5, dict(piel='i_mampos', encima=('reja_negra', 1.4))),
    ('N', 10692, 10742, 'jardinera', 2, .5, dict(piel=L)),
    ('N', 11640, 11690, 'muro', 2.4, 2.3, dict(piel='panete', encima=('reja_negra', .9))),
    ('N', 11740, 11842, 'piso', 0, 3, {}),
    ('N', 11795, 11842, 'muro', 3, 2, dict(piel=L, detras=2.5)),
    ('N', 11846, 11892, 'muro', 2.4, .35, dict(piel='panete', detras=1.6)),
]
ANCHO_SETO = .7
CASAS = 9


def seto(Z, P, n, s, alto, fondo, azar, pie=-.2, choca=True):
    """Seto recortado: tres caras de hoja, con el borde de arriba disparejo y ramas sueltas que lo tapan."""
    e = lambda f: np.interp(s, np.arange(s[0], s[-1] + 3, 1.5), azar.uniform(-f, f, len(np.arange(s[0], s[-1] + 3, 1.5))))
    h, F, B = alto * (1 + e(.07)), P + n * e(.07)[:, None], P - n * (fondo + e(.08))[:, None]
    B = np.c_[B[:, 0], P[:, 1], B[:, 2]]
    Z.cinta(alza(F, pie), alza(F, h), s / 2.2, 0, alto / 2.2, n, 'seto', 'medio')
    Z.cinta(alza(B, pie), alza(B, h), -s / 2.2, 0, alto / 2.2, -n, 'seto', 'medio')
    Z.cinta(alza(F, h), alza(B, h), s / 2.2, 0, fondo / 2.2, [0, 1, 0], 'seto', 'medio')
    for j, o in ((0, -1), (-1, 1)):
        t = P[1] - P[0] if j == 0 else P[-1] - P[-2]
        a, b, u = F[j], B[j], np.array([0, 1., 0])
        Z.cara([a + u * pie, b + u * pie, b + u * h[j], a + u * h[j]], [[0, 0], [fondo / 2.2, 0], [fondo / 2.2, alto / 2.2], [0, alto / 2.2]], t * o, 'seto', 'medio')
    for x, largo, corre in ((.04, 1.5, 0), (-fondo * .5, 1.9, .4), (-fondo + .03, 1.6, .2)):   # ramas sueltas en el filo
        Q = F + n * x
        Z.cinta(alza(Q, h - .3), alza(Q, h + .2 + e(.05)), s / largo + corre, .05, .72, n, 'i_hiedra', 'cerca')
    if choca:
        Z.choque(P, alto, 1)


def reja(Z, P, n, s, desde, alto, piel, postes=True):
    Z.cinta(alza(P, desde), alza(P, desde + alto), s / 2, 0, 1, n, piel, 'cerca')
    if postes:
        for i in range(0, len(P) - 1, 2):
            t = (P[i + 1] - P[i])[[0, 2]]
            Z.caja(P[i][[0, 2]], t / np.hypot(*t), .07, .07, P[i][1] + desde - .1, P[i][1] + desde + alto + .04, 'panete' if piel == 'reja' else 'baranda_vieja')


def machones(Z, P, n, alto):
    """Columnas de concreto cada 4 m y viga de remate."""
    for i in range(0, len(P), 2):
        t = (P[min(i + 1, len(P) - 1)] - P[max(i - 1, 0)])[[0, 2]]
        Z.caja(P[i][[0, 2]], t / np.hypot(*t), .26, .3, P[i][1] - .4, P[i][1] + alto + .03, 'concreto')


def pilares(Z, P, n, s, alto):
    """Machones de ladrillo cada 4 m, zocalo y reja."""
    muro(Z, P, n, s, .35, 'ladrillo')
    for i in range(0, len(P), 2):
        t = (P[min(i + 1, len(P) - 1)] - P[max(i - 1, 0)])[[0, 2]]
        Z.caja(P[i][[0, 2]], t / np.hypot(*t), .45, .45, P[i][1] - .4, P[i][1] + alto + .15, 'lad_osc')
    reja(Z, P, n, s, .35, alto - .45, 'reja_negra', False)


def cerca(Z, P, n, s, alto, piel, negra):
    """Malla con postes de concreto y tres hilos inclinados hacia la via."""
    poste = 'baranda_vieja' if negra else 'panete'
    muro(Z, P, n, s, .25, 'concreto_muro', .16)
    Z.cinta(alza(P, .25), alza(P, alto), s / 2, 0, 1, n, piel, 'cerca')
    for i in range(0, len(P), 2):
        t = (P[min(i + 1, len(P) - 1)] - P[max(i - 1, 0)])[[0, 2]]
        t = t / np.hypot(*t)
        Z.caja(P[i][[0, 2]], t, .1, .1, P[i][1] - .3, P[i][1] + alto + .05, poste)
        a, b, w = P[i] + [0, alto, 0], P[i] + n[i] * .32 + [0, alto + .36, 0], np.array([t[0], 0, t[1]]) * .05
        for v in (np.array([0, 1., 0]) - n[i], n[i] - np.array([0, 1., 0])):
            Z.cara([a - w, a + w, b + w, b - w], [[0, 0], [.03, 0], [.03, .1], [0, .1]], v, poste, 'cerca')
    for x in (.1, .2, .3):
        for lado in (n, -n):
            Q = P + n * x
            Z.cinta(alza(Q, alto + x * 1.12 - .01), alza(Q, alto + x * 1.12 + .01), s / 2, 0, .01, lado, 'baranda_vieja', 'cerca')
    Z.choque(P, alto, 1)


class Calle:
    def __init__(self, vias, corte):
        self.A = ronda.Avenida(vias, corte, ronda.pathlib.Path(__file__).parent / 'datos/avenida.json')
        self.R = hojas()
        p, f, c, self.I, self.nombres = carga()
        self.cen, self.clase = p[f].mean(1), c
        casa = (c == CASAS) & np.array([x[2] == 'medio' for x in self.nombres])[self.I[:, 0]]
        self.casas = Escena(p, f[casa])
        self.pisos = Escena(p, f[np.array([x[2] == 'suelo' for x in self.nombres])[self.I[:, 0]]])
        self.p, self.f, self.sitios = p, f, {}

    def piel(self, q):
        j, _, l = self.I[q]
        k = self.nombres[j][3]
        return self.R[k][l] if k in self.R else k

    def fachada(self, v, ii):
        """Metros libres entre el borde y el primer edificio."""
        x, z = v.pone(ii, v.borde['D'][ii] + .1, 'D')
        d = np.c_[np.cos(v.h[ii]), np.zeros(len(ii)), np.sin(v.h[ii])]
        libre = np.full(len(ii), 30.)
        for h in (.8, 1.6, 2.6):
            for giro in (-.25, 0, .25):
                g = np.c_[d[:, 0] * np.cos(giro) - d[:, 2] * np.sin(giro), d[:, 1], d[:, 0] * np.sin(giro) + d[:, 2] * np.cos(giro)]
                i, t = self.casas.rayo(np.c_[x, v.suelo(ii, v.borde['D'][ii] + 1, 'D') + h, z], g)
                libre = np.where(i >= 0, np.minimum(libre, t * np.cos(giro)), libre)
        return libre

    def alto(self, x, z, y):
        """Suelo exacto bajo cada punto."""
        i, t = self.pisos.rayo(np.c_[x + .003, y + 1.6, z + .004], np.tile([0, -1., 0], (len(x), 1)))
        return np.where((i >= 0) & (t < 3.6), y + 1.6 - t, y)

    def escalon(self, v, ii, hasta):
        """Donde el terreno sube de golpe, que es donde tiene que ir el muro. nan si no hay escalon."""
        q = np.arange(.4, hasta, .1)
        X, Zz = v.pone(ii[:, None], v.borde['D'][ii][:, None] + q, 'D')
        y = self.alto(X.ravel(), Zz.ravel(), np.repeat(v.y[ii] + .6, len(q))).reshape(X.shape)
        sube = np.diff(y, axis=1) > .3
        return np.where(sube.any(1), q[sube.argmax(1)], np.nan)

    def linea(self, via, de, a, d, fondo=0, al_corte=True):
        """La linea del muro, en tramos sin calles ni edificios."""
        v = self.A.V[via]
        for ii in tramos(v.s, np.isfinite(v.borde['D']) & self.A.libre[via], de, a, 4):
            libre = self.fachada(v, ii) - fondo - .35
            pie = self.escalon(v, ii, d + 1.6) if al_corte else np.full(len(ii), np.nan)
            q = np.minimum(np.where(np.isfinite(pie), pie - .14, np.nanmedian(pie) - .14 if np.isfinite(pie).mean() > .5 else float(d)), libre)
            q = suave(np.minimum(q, np.r_[q[1:], q[-1]]))
            q = np.minimum(q, libre)
            col = lambda w: np.clip(np.round((v.borde['D'][ii] + w + v.ancho) / v.paso).astype(int), 0, v.tipo.shape[1] - 1)
            bien = (q > .45) & np.all([v.tipo[ii, col(q + w)] != 2 for w in (-.4, 0, .5)], 0)
            for jj in tramos(v.s[ii], bien, -1e9, 1e9, 4):
                e = suave(v.borde['D'][ii[jj]]) + q[jj]
                x, z = v.pone(ii[jj], e, 'D')
                y = np.min([self.alto(*v.pone(ii[jj], e + w, 'D'), v.suelo(ii[jj], e + w, 'D')) for w in (-.15, 0)], 0)
                P = np.c_[x, suave(y, 3), z]
                x, z = v.pone(ii[jj], e - 1, 'D')
                n = np.c_[x, P[:, 1], z] - P
                yield ii[jj], e, P, n / np.linalg.norm(n, axis=1)[:, None], v.s[ii[jj]]

    def lugar(self, via, de, a, x, z):
        """Que puntos caen en el tramo, y su distancia al borde derecho."""
        v = self.A.V[via]
        clave = via, id(x)
        if clave not in self.sitios:
            self.sitios[clave] = (*v.lugar(x, z), x)   # se guarda x para que su id no se repita
        s, q, i, _ = self.sitios[clave]
        with np.errstate(invalid='ignore'):
            d = q - v.borde['D'][i]
            en = (s > de) & (s < a) & self.A.libre[via][i] & np.isfinite(d)
        return en, np.where(en, d, 99), v.y[i]


def principal(vias, corte):
    K, azar, cuenta = Calle(vias, corte), np.random.default_rng(14), collections.Counter()
    A = K.A
    # 1. Lo que se cambia: el muro o la reja que hay ahora en ese frente.
    fuera = np.zeros(len(K.f), bool)
    tipos = np.array([x[2] for x in K.nombres])[K.I[:, 0]]
    quita = np.isin(K.clase, [6, 7, 8]) | (tipos == 'cerca') & np.isin(K.clase, [12, 14])   # 14: los hitos reflectivos de la baranda
    hoja = np.array([x[3] for x in K.nombres])[K.I[:, 0]]
    senal = cKDTree(K.cen[(hoja == 'c') & (K.I[:, 2] == K.R['c'].index('senal_dorso'))][:, [0, 2]])
    quita[quita] = ~((tipos[quita] == 'cerca') & (senal.query(K.cen[quita][:, [0, 2]])[0] < .6))   # el tubo de cada senal se queda
    T = ronda.lee_tabla(A, 'choques.bin', 8)
    cx, cz, tx, tz = K.cen[:, 0], K.cen[:, 2], (T[:, 0] + T[:, 2]) / 200, (T[:, 1] + T[:, 3]) / 200
    for via, de, a, que, d, alto, x in TABLA:
        if 'cambia' not in x:
            continue
        en, q, y = K.lugar(via, de, a, cx, cz)
        fuera |= en & quita & (tipos != 'suelo') & (q > -.7) & (q < x.get('hasta', d + 1.6)) & (K.cen[:, 1] - y < 5) & (K.cen[:, 1] - y > -1.5) & ~((K.clase == 12) & (K.cen[:, 1] - y > 2.6))
        en, q, y = K.lugar(via, de, a, tx, tz)
        m = en & (T[:, 6] < 3) & (q > -.7) & (q < x.get('hasta', d + 1.6)) & (np.abs(T[:, 4] / 100 + 2000 - y) < 4)
        T[m, 2:4], T[m, 4:6] = T[m, :2], 0   # un punto bajo tierra: los demas conservan su numero
        cuenta['choques viejos'] += int(m.sum())
    # Los postes de luz no se tocan aunque sean de concreto.
    cuenta['triangulos quitados'] = int(fuera.sum())
    # 2. Lo nuevo.
    Z, lineas, franjas = Piezas(K.R), [], []
    for via, de, a, que, d, alto, x in TABLA:
        v, hecho = A.V[via], 0
        if que == 'piso':
            for ii in tramos(v.s, np.isfinite(v.borde['D']) & A.libre[via], de, a, 4):
                hecho += piso(Z, K, v, ii, alto)
            franjas.append((via, de, a, alto))
        elif que == 'encima':
            hecho = encima(Z, K, via, de, a, alto)
        else:
            fondo = {'jardinera': ANCHO_SETO + .3, 'seto': x.get('fondo', 0), 'muro': ANCHO_SETO + .1 if 'detras' in x else 0}.get(que, 0)
            for ii, e, P, n, s in K.linea(via, de, a, d, fondo, que != 'pilares'):
                if que == 'muro':
                    muro(Z, P, n, s, alto, x['piel'])
                    if 'machon' in x:
                        machones(Z, P, n, alto)
                    if 'encima' in x:
                        reja(Z, P, n, s, alto, x['encima'][1], x['encima'][0])
                    if 'detras' in x:
                        seto(Z, P - n * .2, n, s, x['detras'], ANCHO_SETO, azar, choca=False)
                elif que == 'jardinera':
                    muro(Z, P, n, s, alto, x['piel'], .16)
                    seto(Z, P - n * .12, n, s, alto + .35, ANCHO_SETO, azar, choca=False)
                elif que == 'seto':
                    seto(Z, P, n, s, alto, x['fondo'], azar)
                elif que == 'pilares':
                    if 'sube' in x:   # sobre un talud de pasto que arranca en el filo del muro de adelante
                        Q = P + n * (d - x['desde'][0])
                        Z.cinta(alza(Q, x['desde'][1]), alza(P - n * .5, x['sube'] + .06), s / 7, 0, .3, [0, 1, 0], 'prado', 'medio')
                        Z.cinta(alza(P - n * .5, -.4), alza(P - n * .5, x['sube'] + .06), s / 7, 0, .3, -n, 'prado', 'medio')
                        P = alza(P, x['sube'])
                    pilares(Z, P, n, s, alto)
                elif que == 'jersey':
                    jersey(Z, P, n, s)
                elif que == 'cerca':
                    cerca(Z, P, n, s, alto, x['piel'], 'negra' in x)
                lineas.append((via, s[0], s[-1], np.c_[s, e - v.borde['D'][ii]], fondo))
                hecho += np.ptp(s)
        cuenta[que] += round(float(hecho))
        if hecho < .4 * (a - de):
            print('poco', via, de, a, que, round(float(hecho)))
    for via, de, a, que, d, alto, x in TABLA:
        if 'cambia' in x:
            cuenta['huecos tapados'] += tapa(Z, K, A.V[via], via, de, a, d + 1.8)
    # 3. Las matas y troncos que quedaron dentro de un muro o sobre el anden se corren; ninguno se borra.
    G = ronda.lee_tabla(A, 'arboles.bin', 6)
    ajusta(K, G, lineas, franjas, cuenta)
    for ruta in archivos():
        mallas, nuevas = lee(ruta), Z.mallas().get(ruta.stem, [])
        for j, (r, k, *_) in enumerate(K.nombres):
            f = K.I[fuera & (K.I[:, 0] == j), 1] if r == ruta else ()
            if len(f):
                mallas[k]['f'] = mallas[k]['f'].copy()
                mallas[k]['f'][f] = mallas[k]['f'][f][:, :1]
        guarda(ruta, une(mallas, nuevas))
    q = np.array(Z.choques, float).reshape(-1, 8)
    q[:, 4:6] -= 2000
    q[:, :6] = np.round(q[:, :6] * 100)
    T = np.vstack([T, q.astype(int)])
    ronda.deja(A, 'choques.bin', T, np.ones(len(T), bool))
    ronda.deja(A, 'arboles.bin', G, np.ones(len(G), bool))
    print(dict(cuenta))


def tapa(Z, K, v, via, de, a, ancho):
    """El suelo que faltaba debajo de lo que se quito."""
    ii = np.flatnonzero(np.isfinite(v.borde['D']) & K.A.libre[via] & (v.s >= de - 4) & (v.s <= a + 4))
    if len(ii) < 2:
        return 0
    q = np.arange(-.4, ancho, .1)
    X, Zz = v.pone(ii[:, None], v.borde['D'][ii][:, None] + q, 'D')
    O = np.c_[X.ravel() + .003, np.repeat(v.y[ii] + 5, len(q)), Zz.ravel() + .004]
    f, t = K.pisos.rayo(O, np.tile([0, -1., 0], (len(O), 1)))
    y = np.where((f >= 0) & (t < 9), O[:, 1] - t, np.nan).reshape(X.shape)
    n, salto = 0, np.nan_to_num(np.diff(y, axis=1)) > .25
    for r in range(len(ii) - 1):
        if ii[r + 1] != ii[r] + 1:
            continue
        if salto[r].any() and salto[r + 1].any():   # el corte del terreno que tapaba el muro viejo
            j = [salto[w].argmax() for w in (r, r + 1)]
            if abs(j[0] - j[1]) < 9:
                (A0, B0), (A1, B1) = [([X[w, k] + 0, y[w, k] - .1, Zz[w, k]], [X[w, k + 1], y[w, k + 1] + .01, Zz[w, k + 1]]) for w, k in zip((r, r + 1), j)]
                s0, s1 = v.s[ii[r]] / 4, v.s[ii[r + 1]] / 4
                Z.cara([A0, A1, B1, B0], [[s0, 0], [s1, 0], [s1, .3], [s0, .3]], [-np.cos(v.h[ii[r]]), 0, -np.sin(v.h[ii[r]])], 'concreto_muro', 'medio')
                n += 1
        falta = np.isnan(y[r]) | np.isnan(y[r + 1])
        for c in tramos(q, falta, -1e9, 1e9, 1):
            j0, j1 = max(c[0] - 2, 0), min(c[-1] + 2, len(q) - 1)
            e = []
            for w in (r, r + 1):
                bien = np.flatnonzero(np.isfinite(y[w]))
                if not len(bien):
                    break
                e.append(np.interp([j0, j1], bien, y[w][bien]) + .015)
            if len(e) < 2:
                continue
            P = [[X[r, j0], e[0][0], Zz[r, j0]], [X[r + 1, j0], e[1][0], Zz[r + 1, j0]], [X[r + 1, j1], e[1][1], Zz[r + 1, j1]], [X[r, j1], e[0][1], Zz[r, j1]]]
            s0, s1 = v.s[ii[r]] / 2.4, v.s[ii[r + 1]] / 2.4
            Z.cara(P, [[s0, q[j0] / 2.4], [s1, q[j0] / 2.4], [s1, q[j1] / 2.4], [s0, q[j1] / 2.4]], [0, 1, 0], 'anden', 'medio')
            n += 1
    return n


def piso(Z, K, v, ii, ancho):
    """Anden de ladrillo pegado al suelo, del sardinel hasta el ancho dado, la fachada, un escalon o una calle."""
    e = suave(v.borde['D'][ii]) + .25
    libre = K.fachada(v, ii) - .25
    pasos = np.arange(0, ancho + .01, .5)
    k = np.clip(np.round((e[:, None] + pasos + v.ancho) / v.paso).astype(int), 2, v.alto.shape[1] - 3)
    y = np.max([v.alto[ii[:, None], k + j] for j in (-1, 0, 1)], 0)
    malo = (v.tipo[ii[:, None], k] == 2) | (np.abs(np.diff(y, axis=1, prepend=y[:, :1])) > .3) | (pasos > libre[:, None])
    malo[:, 0] = False   # el sardinel
    llega = np.where(malo.any(1), np.maximum(malo.argmax(1) - 1, 0), len(pasos) - 1) * .5
    llega = suave(np.minimum(llega, np.minimum(np.r_[llega[1:], llega[-1]], np.r_[llega[0], llega[:-1]])), 3)
    total = 0
    for jj in tramos(v.s[ii], llega > .7, -1e9, 1e9, 3):
        nc, filas = max(2, int(np.ceil(llega[jj].max() / .6)) + 1), []
        for c in np.linspace(0, 1, nc):
            q = e[jj] + llega[jj] * c
            x, z = v.pone(ii[jj], q, 'D')
            h = np.max([K.alto(*v.pone(ii[jj], q + u, 'D'), v.suelo(ii[jj], q + u, 'D')) for u in (-.2, 0, .2)], 0)
            filas.append((np.c_[x, h + .035, z], llega[jj] * c))
        s = v.s[ii[jj]]
        for (P, a), (Q, b) in zip(filas, filas[1:]):
            Z.cinta(P, Q, s / 3, a / 3, b / 3, [0, 1, 0], 'ladrillo', 'medio')
        for P, Q in ((filas[0][0], filas[1][0]), (filas[-1][0], filas[-2][0])):
            Z.cinta(alza(P, -.2), P, s / 4, 0, .05, P - Q, 'concreto', 'medio')
        for j, m in ((0, 1), (-1, -2)):
            for (P, a), (Q, b) in zip(filas, filas[1:]):
                Z.cara([P[j] - [0, .2, 0], Q[j] - [0, .2, 0], Q[j], P[j]], [[a[j] / 4, 0], [b[j] / 4, 0], [b[j] / 4, .05], [a[j] / 4, .05]], P[j] - P[m], 'concreto', 'medio')
        total += np.ptp(s)
    return total


def encima(Z, K, via, de, a, alto):
    """Reja sobre un muro que ya existe: se busca su filo con rayos hacia abajo."""
    v = K.A.V[via]
    m = np.isin(K.clase, [8]) & np.array([x[2] == 'medio' for x in K.nombres])[K.I[:, 0]]
    E, total = Escena(K.p, K.f[m]), 0
    for ii in tramos(v.s, np.isfinite(v.borde['D']) & K.A.libre[via], de, a, 4):
        q = np.arange(.2, 6, .05)
        X, Zz = v.pone(ii[:, None], v.borde['D'][ii][:, None] + q, 'D')
        y0 = v.y[ii][:, None] + 6 + 0 * q
        i, t = E.rayo(np.c_[X.ravel(), y0.ravel(), Zz.ravel()], np.tile([0, -1., 0], (X.size, 1)))
        h = np.where(i >= 0, y0.ravel() - t, -1e9).reshape(X.shape)
        top = h.max(1)
        ok = (top - v.y[ii] > 1.2) & (top - v.y[ii] < 4)
        j = (h > top[:, None] - .05).argmax(1)
        w = (h > top[:, None] - .05).sum(1)
        c = q[np.minimum(j + w // 2, len(q) - 1)]
        for jj in tramos(v.s[ii], ok & (w < 14), -1e9, 1e9, 3):
            x, z = v.pone(ii[jj], v.borde['D'][ii[jj]] + c[jj], 'D')
            P = np.c_[x, top[jj], z]
            x, z = v.pone(ii[jj], v.borde['D'][ii[jj]] + c[jj] - 1, 'D')
            n = np.c_[x, P[:, 1], z] - P
            reja(Z, P, n, v.s[ii[jj]], 0, alto, 'reja_negra')
            total += np.ptp(v.s[ii[jj]])
    return total


def ajusta(K, G, lineas, franjas, cuenta):
    x, z, mata = G[:, 0] / 10, G[:, 1] / 10, G[:, 5] > 31
    nuevo = {}
    for via, s0, s1, e, fondo in lineas:
        v = K.A.V[via]
        en, d, y = K.lugar(via, s0 - .5, s1 + .5, x, z)
        s, _, i = v.lugar(x, z)
        w = np.interp(np.nan_to_num(s), *e.T)
        choca = en & (d > w - np.where(mata, .8, .35)) & (d < w + fondo + np.where(mata, .8, .35)) & (np.abs(G[:, 2] / 20 + 2000 - y) < 6)
        for j in np.flatnonzero(choca):
            nuevo[j] = v, i[j], w[j] + fondo + (1. if mata[j] else .6)
    for via, de, a, ancho in franjas:
        v = K.A.V[via]
        en, d, y = K.lugar(via, de, a, x, z)
        _, _, i = v.lugar(x, z)
        for j in np.flatnonzero(en & mata & (d > -.3) & (d < ancho + .3) & (np.abs(G[:, 2] / 20 + 2000 - y) < 6)):
            nuevo.setdefault(j, (v, i[j], ancho + .8))
    for j, (v, i, d) in nuevo.items():
        k = np.array([i])
        if d > K.fachada(v, k)[0] - .4:   # no cabe: queda bajo tierra
            G[j, 2] -= 20 * 12
            cuenta['matas enterradas' if mata[j] else 'arboles enterrados'] += 1
            continue
        q = v.borde['D'][k] + d
        a, b = v.pone(k, q, 'D')
        h = K.alto(a, b, v.suelo(k, q, 'D'))
        G[j, :3] = round(a[0] * 10), round(b[0] * 10), round((h[0] - 2000) * 20)
        cuenta['matas corridas' if mata[j] else 'arboles corridos'] += 1


if __name__ == '__main__':
    principal(*sys.argv[1:3])
