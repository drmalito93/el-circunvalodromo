"""Tapa los huecos entre las piezas del suelo que se ven desde la via.

Uso: python3 tools/circunvalar/huecos.py vias.json [arregla] [cerros]
Desde el eje de cada calzada se lanza un abanico de rayos hacia abajo. Hay hueco donde un rayo no pega en nada y otro
mas alto, en el mismo rumbo, si encuentra piso o muro a menos de 45 m. Los bordes sueltos del suelo que estan ahi
reciben una falda que baja hasta el nivel vecino. Lo nuevo va al final de cada banda.
"""
import collections
import json
import sys

import numpy as np
from scipy.sparse.csgraph import connected_components
from scipy.spatial import cKDTree

from bordes import PISTA, Piezas, guarda, lee
from mundo import Escena, carga, hojas, une

BLANDO = {'pasto', 'prado', 'bosque', 'tierra'}


def busca(E, vias, cada=2):
    """Puntos por donde pasa cada rayo que se cuela, y (via, metro, sitio) de cada uno."""
    az, el = np.radians(np.arange(0, 360, 2.)), np.radians(-np.r_[np.arange(3, 20, 1.), np.arange(20, 52, 2)])
    A, L = np.meshgrid(az, el, indexing='ij')
    D = np.stack([np.cos(L) * np.cos(A), np.sin(L), np.cos(L) * np.sin(A)], -1)
    puntos, sitio = [], []
    for v in vias:
        for q in vias[v][::cada]:
            o = np.array([q[1], q[2] + 1.6, q[3]])
            i, d = E.rayo(np.tile(o, (A.size, 1)), D.reshape(-1, 3))
            i, d = i.reshape(A.shape), np.where(i < 0, np.inf, d).reshape(A.shape)
            techo = np.minimum.accumulate(np.where(d < 45, d, np.inf), 1)
            for a, b in zip(*np.nonzero((i < 0) & np.isfinite(techo))):
                abajo = np.flatnonzero(i[a, b:] >= 0)
                d0 = d[a, b + abajo[0]] if len(abajo) else 1.6 / -D[a, b, 1]
                d1 = max(min(techo[a, b], d0 + 8), d0 + .5)
                t = np.arange(d0 - .3, d1 + .5, .5)
                puntos.append(o + D[a, b] * t[:, None])
                sitio.append((v, float(q[0]), *(o + D[a, b] * d0)))
    return puntos, sitio


def junta(sitio, minimo=3):
    """Agrupa los rayos en huecos: [cuantos, via, metro, x, y, z]."""
    if not sitio:
        return []
    p = np.array([s[2:] for s in sitio])
    T = cKDTree(p)
    _, g = connected_components(T.sparse_distance_matrix(T, 2., output_type='coo_matrix'), False)
    _, pr, n = np.unique(g, return_index=True, return_counts=True)
    return sorted(([int(c), *sitio[k][:2], *np.round(sitio[k][2:], 1).tolist()] for k, c in zip(pr, n) if c >= minimo), key=lambda x: -x[0])


def faldas(Z, P, F, C, I, nombres, E, puntos, vias):
    ejes = np.vstack([q[:, 1:4] for q in vias.values()])
    calzada = cKDTree(ejes[:, [0, 2]])
    R, suelo = hojas(), np.array([t == 'suelo' for _, _, t, _ in nombres])[I[:, 0]]
    ESC = np.array([1, .28, 1])   # el borde suelto puede estar hasta 4 m por encima del hueco
    cerca = cKDTree(np.vstack(puntos) * ESC)
    f, ind = F[suelo], np.flatnonzero(suelo)
    cen = P[f].mean(1)
    ok = cerca.query(cen * ESC, distance_upper_bound=14)[0] < 14
    f, ind = f[ok], ind[ok]
    _, w = np.unique(np.round(P[f.ravel()] / .03).astype(int), axis=0, return_inverse=True)
    w = w.ravel().reshape(-1, 3)
    # Un triangulo con su reverso (dorso.py) cuenta una sola vez.
    _, uno = np.unique(np.sort(w, 1), axis=0, return_index=True)
    f, ind, w = f[uno], ind[uno], w[uno]
    lados = np.concatenate([np.c_[w[:, k], w[:, (k + 1) % 3], np.arange(len(f)), np.full(len(f), k)] for k in range(3)])
    clave = np.sort(lados[:, :2], 1)
    _, inv, veces = np.unique(clave, axis=0, return_inverse=True, return_counts=True)
    suelto = lados[(veces[inv.ravel()] == 1) & (lados[:, 0] != lados[:, 1])]
    a, b = P[f[suelto[:, 2], suelto[:, 3]]], P[f[suelto[:, 2], (suelto[:, 3] + 1) % 3]]
    largo = np.linalg.norm(b - a, axis=1)
    en = np.zeros(len(a), bool)
    for t in np.linspace(0, 1, 9):
        en |= cerca.query((a + (b - a) * t) * ESC, distance_upper_bound=1.7)[0] < 1.7
    pieles = np.array([R[nombres[m][3]][c] if nombres[m][3] in 'ab' else '' for m, _, c in I[ind]])
    verde = np.isin(pieles, list(BLANDO))
    verdes, piel_verde = cKDTree(P[f[verde]].mean(1)), pieles[verde]
    abajo, puestas = np.array([[0, -1., 0]]), 0
    for k in np.flatnonzero(en & (largo > .02)):
        p, q, t = a[k], b[k], ind[suelto[k, 2]]
        dentro = P[F[t]].mean(0) - (p + q) / 2
        lado = np.cross(q - p, [0, 1, 0])
        if np.linalg.norm(lado) < 1e-6:
            continue
        lado /= np.linalg.norm(lado)
        lado *= -np.sign(lado @ dentro) or 1.
        baja, fondo = 0, np.clip(p[1] - ejes[calzada.query(p[[0, 2]])[1], 1] + .3, .9, 6)
        for u in (.1, .5, .9):
            o = p + (q - p) * u + lado * .06 + [0, .02, 0]
            i, d = E.rayo(o[None], abajo)
            baja = max(baja, d[0] - .02 if i[0] >= 0 and d[0] < 6 else fondo)
        if baja < .03:
            continue
        baja += .12
        # Si detras de la falda hay un muro, ya esta tapado.
        M = np.array([p + (q - p) * u - [0, baja * w, 0] + lado * .02 for u in (.1, .5, .9) for w in (.2, .5, .75)])
        i, d = E.rayo(M, np.tile(-lado, (len(M), 1)))
        if ((i >= 0) & (d < .8) & ~suelo[i]).all():
            continue
        m, _, capa = I[t]
        nombre = R[nombres[m][3]][capa] if nombres[m][3] in 'ab' else 'concreto_muro'
        if nombre not in BLANDO and baja > .5:   # un corte alto al lado del monte es tierra, no concreto
            j = verdes.query((p + q) / 2, distance_upper_bound=7)
            if np.isfinite(j[0]):
                nombre = piel_verde[j[1]]
        if nombre not in BLANDO:
            nombre = 'concreto_muro' if baja > .5 else 'concreto'
        esc = 7 if nombre in BLANDO else 4
        up = np.array([0, baja, 0])
        # Textura por posicion, para que siga de un tramo al otro.
        r = (q - p) * [1, 0, 1]
        u0 = (p @ r) / max(np.linalg.norm(r), 1e-6) / esc
        u1 = u0 + np.linalg.norm(r) / esc
        uv = [[u0, (p[1] - baja) / esc], [u1, (q[1] - baja) / esc], [u1, q[1] / esc], [u0, p[1] / esc]]
        for s in (1, -1):
            Z.cara([p - up, q - up, q, p], uv, lado * s, nombre, 'suelo' if nombre in BLANDO else 'medio')
        puestas += 1
    return puestas


def parches(Z, P, F, C, I, nombres, E, puntos):
    """Donde de verdad falta el piso: cuadros de medio metro a la altura del que lo rodea, metidos por debajo de el."""
    R, q, M = hojas(), np.vstack(puntos), .5
    celdas = {}
    for x, y, z in q:
        celdas.setdefault((int(np.floor(x / M)), int(np.floor(z / M))), []).append(y)
    ventana = {}
    for (a, b), y in celdas.items():
        for i in range(-3, 4):
            for j in range(-3, 4):
                ventana.setdefault((a + i, b + j), []).extend(y[:3])
    K = np.array(sorted(ventana))
    y = np.array([np.median(ventana[tuple(k)]) for k in K])
    suelo = np.array([t == 'suelo' for _, _, t, _ in nombres])[I[:, 0]]
    piso = Escena(P[F[suelo]].reshape(-1, 3), np.arange(3 * suelo.sum()).reshape(-1, 3))
    i, d = piso.rayo(np.c_[(K[:, 0] + .5) * M, y + 3, (K[:, 1] + .5) * M], np.tile([[0, -1., 0]], (len(K), 1)))
    esta = (i >= 0) & (d < 7)
    alto = {tuple(k): v for k, v, e in zip(K, y + 3 - d, esta) if e}
    num = np.flatnonzero(suelo)
    piel = {tuple(k): I[num[j], [0, 2]] for k, j, e in zip(K, i, esta) if e}
    falta = {tuple(k) for k, e in zip(K, esta) if not e}
    vecinos = ((1, 0), (-1, 0), (0, 1), (0, -1), (1, 1), (1, -1), (-1, 1), (-1, -1))
    # Se llena desde la orilla hacia adentro.
    orilla, nuevo = falta, dict(alto)
    for _ in range(12):
        lote = {}
        for k in orilla:
            v = [nuevo[k[0] + a, k[1] + b] for a, b in vecinos if (k[0] + a, k[1] + b) in nuevo]
            if len(v) > 1 and max(v) - min(v) < 1.2:
                lote[k] = float(np.mean(v))
        nuevo.update(lote)
        orilla = orilla - set(lote)
    lleno = {k for k in falta if k in nuevo}
    pinta = lleno | {(k[0] + a, k[1] + b) for k in lleno for a, b in vecinos if (k[0] + a, k[1] + b) in nuevo}

    def esquina(a, b):
        v = [nuevo[k] for k in ((a, b), (a - 1, b), (a, b - 1), (a - 1, b - 1)) if k in nuevo]
        return min(v) - .05
    blandos = collections.Counter()
    for a, b in pinta:
        for i in range(-2, 3):
            for j in range(-2, 3):
                if (a + i, b + j) in piel:
                    m, c = piel[a + i, b + j]
                    n = R[nombres[m][3]][c]
                    blandos[a // 8, b // 8, n if n in BLANDO else 'pasto'] += 1
    for a, b in pinta:
        nombre = max(BLANDO, key=lambda n: blandos[a // 8, b // 8, n])
        e = [(a, b), (a + 1, b), (a + 1, b + 1), (a, b + 1)]
        Z.cara([[i * M, esquina(i, j), j * M] for i, j in e], [[i * M / 7, j * M / 7] for i, j in e], [0, 1, 0], nombre, 'suelo')
    return len(lleno)


def principal(ruta, arregla, cerros):
    vias = {k: np.array(v) for k, v in json.load(open(ruta)).items()}
    otras = np.vstack([v[:, [1, 3]] for k, v in vias.items() if k not in 'SN'])
    avenida = cKDTree(np.vstack([vias[k][:, [1, 3]] for k in 'SN']))
    # Las del Parque y los empalmes de la 92 van sobre la pista de la avenida, no sobre las losas de los cerros.
    vias = {k: v for k, v in vias.items() if k in (('CAL', 'CHO', 'VER', 'MON', 'HAT', 'GUA') if cerros else 'SN')}
    P, F, C, I, nombres = carga(cerros)
    E = Escena(P, F)
    puntos, sitio = busca(E, vias)
    # Las etapas de los cerros abren alli la avenida, por numero de triangulo: no se toca.
    cruces = cKDTree(otras[avenida.query(otras)[0] < 40])
    bien = [(avenida if cerros else cruces).query(q[0][[0, 2]])[0] > (60 if cerros else 9) for q in puntos]
    print('rayos en cruces con las vias de los cerros', len(bien) - sum(bien))
    puntos, sitio = [q for q, b in zip(puntos, bien) if b], [q for q, b in zip(sitio, bien) if b]
    G = junta(sitio)
    print('rayos colados', len(sitio), 'huecos', len(G), *G[:25], sep='\n')
    if cerros or not arregla or not puntos:   # debajo de las losas de los cerros siempre hay terreno: solo se informa
        return
    Z = Piezas(hojas())
    print('faldas', faldas(Z, P, F, C, I, nombres, E, puntos, vias), 'cuadros de piso', parches(Z, P, F, C, I, nombres, E, puntos))
    for banda, mallas in Z.mallas().items():
        guarda(PISTA / (banda + '.bin'), une(lee(PISTA / (banda + '.bin')), mallas))


if __name__ == '__main__':
    principal(sys.argv[1], 'arregla' in sys.argv[2:], 'cerros' in sys.argv[2:])
