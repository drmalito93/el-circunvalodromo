"""Setos con el verde de las fotos, y la malla y el pasto que van donde habia un seto de mas.

Uso, desde codigo/ y una sola vez:
  python3 tools/circunvalar/setos.py vias.json corte
Entre S 7980 y 8036 las fotos muestran una malla verde oscura con follaje detras: el seto se queda y la malla va delante.
De ahi a S 8290 hay baranda y un prado abierto con la ciudad al fondo: se quitan el seto y los arboles, que quedan aplastados
en su sitio para no cambiar el numero de nadie.
"""
import collections
import pathlib
import sys

import numpy as np
from scipy.ndimage import gaussian_filter

import orillas
import ronda
from bordes import PISTA, Piezas, alza, baranda, guarda, lee, muro
from mundo import archivos, hojas, une
from separador import recorte

MALLA, SIN_SETO, BARANDA, PRADO = (7980, 8036), (8036, 8096), (8070, 8103), (8038, 8285, 15)


def follaje(a, azar):
    """El mismo dibujo de hojas con el verde medido en las fotos: .86 de rojo y .5 de azul por cada verde, con brotes y ramas secas."""
    luz = a @ [.25, .62, .13]
    luz = np.clip((luz - luz.mean()) / luz.std(), -2.2, 3)
    nube = lambda n: (lambda x: x / x.std())(gaussian_filter(azar.normal(size=luz.shape), n, mode='wrap'))
    brillo = 66 * np.exp(.27 * luz + .14 * nube(60) + .1 * nube(14))
    brote, seco = np.clip(nube(26) * .5, 0, 1)[..., None], np.clip(nube(18) - 1.3, 0, 1)[..., None]
    tono = np.array([.8, 1, .54]) * (1 - brote) + np.array([.92, 1.02, .5]) * brote
    tono = tono * (1 - .7 * seco) + np.array([1.08, .84, .55]) * .7 * seco
    return brillo[..., None] * tono


def principal(vias, corte):
    A = ronda.Avenida(vias, corte, pathlib.Path(__file__).parent / 'datos/avenida.json')
    v, R, cuenta, azar = A.V['S'], hojas(), collections.Counter(), np.random.default_rng(77)
    seto, paginas = R['a'].index('seto'), {}
    recorte(paginas, seto, follaje(recorte(paginas, seto), azar))
    for hoja, im in paginas.items():
        im.save(PISTA / f'a{hoja}.webp', quality=88, method=5)

    def sitio(x, z):
        s, q, i = v.lugar(x, z)
        return np.nan_to_num(s, nan=-1), q, i

    # El frente del seto, para poner la malla delante
    frente, quitar = [], {}
    for ruta in archivos():
        for j, m in enumerate(lee(ruta)):
            if m['t'] != 'medio' or m['k'] not in 'ab':
                continue
            if m['k'] == 'b':   # el remate de concreto que coronaba el seto
                f = np.flatnonzero(m['l'][m['f'][:, 0]] == R['b'].index('concreto'))
                p = m['p'][m['f'][f]]
                s, q, i = sitio(p[..., 0].ravel(), p[..., 2].ravel())
                alto = p[..., 1].ravel() - v.y[i]
                t = ((s > MALLA[0] - 2) & (s < SIN_SETO[1] + 12) & (q > 4.5) & (q < 7.4) & (alto > 1.4) & (alto < 2.7)).reshape(-1, 3).all(1)
                if t.any():
                    quitar[ruta.stem, j] = f[t]
                continue
            f = np.flatnonzero(m['l'][m['f'][:, 0]] == seto)
            c = m['p'][m['f'][f]].mean(1)
            s, q, _ = sitio(c[:, 0], c[:, 2])
            cerca = (q > 3) & (q < 8)
            t = cerca & (s > MALLA[0]) & (s < MALLA[1])
            frente += list(zip(s[t], q[t]))
            t = cerca & (s > SIN_SETO[0]) & (s < SIN_SETO[1])
            if t.any():
                quitar[ruta.stem, j] = f[t]
    frente = np.array(frente)
    Z = Piezas(R)

    def linea(a, b, q):
        i = np.flatnonzero((v.s >= a) & (v.s <= b))
        d = np.array([q(s) for s in v.s[i]])
        x, z = v.pone(i, d, 'D')
        xn, zn = v.pone(i, d - 1, 'D')
        P = np.c_[x, v.suelo(i, d, 'D'), z]
        return P, np.c_[xn - x, 0 * x, zn - z], v.s[i]

    P, n, s = linea(*MALLA, lambda s: frente[np.argsort(np.abs(frente[:, 0] - s))[:16], 1].min() - .22)
    muro(Z, P, n, s, .16, 'concreto_muro', .14)
    Z.cinta(alza(P, .16), alza(P, 2.21), s, 0, 2, n, 'malla', 'cerca')   # rombos de 8 cm
    for i in range(0, len(P)):   # tubos oscuros cada 2 m y uno acostado arriba
        t = (P[min(i + 1, len(P) - 1)] - P[max(i - 1, 0)])[[0, 2]]
        Z.caja(P[i][[0, 2]], t / np.hypot(*t), .07, .07, P[i][1] - .2, P[i][1] + 2.28, 'baranda_vieja')
    for w in (n, -n):
        Z.cinta(alza(P + w * .03, 2.2), alza(P + w * .03, 2.27), s / 4, 0, .05, w, 'baranda_vieja', 'medio')
    for y, w in ((2.2, [0, -1, 0]), (2.27, [0, 1, 0])):
        Z.cinta(alza(P - n * .03, y), alza(P + n * .03, y), s / 4, 0, .05, w, 'baranda_vieja', 'medio')
    P, n, s = linea(*BARANDA, lambda s: 4.8)
    baranda(Z, P, n, s, 'baranda')

    T = ronda.lee_tabla(A, 'choques.bin', 8)
    s, q, i = sitio((T[:, 0] + T[:, 2]) / 200, (T[:, 1] + T[:, 3]) / 200)
    m = (s > SIN_SETO[0]) & (s < SIN_SETO[1]) & (q > 4) & (q < 7) & (T[:, 6] == 0) & (np.abs(T[:, 4] / 100 + 2000 - v.y[i]) < 4) & (T[:, 5] - T[:, 4] > 150)
    T[m, 2:4], T[m, 4:6] = T[m, :2], 0
    cuenta['choques quitados'] = int(m.sum())
    c = np.array(Z.choques, float).reshape(-1, 8)
    c[:, 4:6] -= 2000
    c[:, :6] = np.round(c[:, :6] * 100)
    T = np.vstack([T, c.astype(int)])
    ronda.deja(A, 'choques.bin', T, np.ones(len(T), bool))
    G = ronda.lee_tabla(A, 'arboles.bin', 6)
    s, q, _ = sitio(G[:, 0] / 10, G[:, 1] / 10)
    m = (s > PRADO[0]) & (s < PRADO[1]) & (q > 3) & (q < PRADO[2]) & (G[:, 3] > 1)
    G[m, 3:5] = 1
    cuenta['arboles y matas encogidos'] = int(m.sum())
    ronda.deja(A, 'arboles.bin', G, np.ones(len(G), bool))
    orillas.TABLA = [('S', 8030, 8085, 'D', 9)]
    orillas.principal(vias, corte)
    for ruta in archivos():
        mallas, nuevas = lee(ruta), Z.mallas().get(ruta.stem, [])
        suyas = [(j, f) for (r, j), f in quitar.items() if r == ruta.stem]
        for j, f in suyas:
            mallas[j]['f'] = mallas[j]['f'].copy()
            mallas[j]['f'][f] = mallas[j]['f'][f][:, :1]
            cuenta['caras quitadas'] += len(f)
        if suyas or nuevas:
            guarda(ruta, une(mallas, nuevas))
    print(dict(cuenta))


if __name__ == '__main__':
    principal(*sys.argv[1:3])
