"""Arboles de la orilla que se ven en las fotos y faltan en el juego.

Uso, desde codigo/ y una vez por vuelta:
  python3 tools/circunvalar/arbolado.py vias.json corte carpeta [carpeta...]
Cada carpeta trae poses.json y, por cada vista, N_foto.jpg y N_juego.jpg (cotejo.html) con la misma camara. La imagen sobre el
horizonte se parte en seis columnas y en cada una se mide cuanto tapan las copas. Donde la foto tiene muchas mas copas que el
juego, se siembra un arbol en esa direccion, en el primer sitio libre de la orilla. Se puede repetir con vistas nuevas del
juego hasta que la diferencia deje de bajar: el arbol que ya esta se ve y no se siembra dos veces.
Los arboles van al final de la tabla, porque la forma de cada uno depende de su numero.
"""
import collections
import json
import os
import sys

import numpy as np
from PIL import Image
from scipy.ndimage import uniform_filter
from scipy.spatial import cKDTree

import izquierda
import ronda
from mundo import Escena

COLUMNAS, HAY, FALTA = 6, .5, .3
VERDE, DURO = {'prado', 'pasto', 'bosque', 'tierra', 'jardin'}, {'anden', 'i_qanden'}
# La boca de La Calera y de Choachi, que lleva otro script: x0, x1, z0, z1
AJENA = (276, 553, -3459, -3142)
ESPECIES = [0, 1, 3, 5, 7, 12, 13]


def copas(ruta):
    """Que parte de cada columna, sobre el horizonte, son hojas; y hasta que fila suben."""
    a = np.asarray(Image.open(ruta).convert('RGB').resize((180, 120))).astype(float)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    luz = a @ [.21, .72, .07]
    hoja = (g >= r * .97) & (g > b * 1.05) & (luz < 190) | (luz < 48) & (g >= r * .93) & (g >= b * .8)
    hoja = (uniform_filter(hoja.astype(float), 7) > .5)[:58]
    trozos = np.array_split(hoja, COLUMNAS, 1)
    return np.array([t.mean() for t in trozos]), np.array([(t.mean(1) > .4).argmax() if (t.mean(1) > .4).any() else 58 for t in trozos])


def principal(vias, corte, carpetas):
    K, azar, cuenta = izquierda.calle(vias, corte), np.random.default_rng(144), collections.Counter()
    tipos = np.array([x[2] for x in K.nombres])[K.I[:, 0]]
    suelo = np.flatnonzero(tipos == 'suelo')
    medio = K.f[tipos == 'medio']
    solido = Escena(K.p, medio)
    palo = np.array([K.piel(q) in ('lampara', 'poste_azul', 'concreto', 'semaforo') for q in range(len(K.cen))]) & (K.clase != 0)
    postes = cKDTree(K.cen[palo][:, [0, 2]])
    T = ronda.lee_tabla(K.A, 'arboles.bin', 6)
    # Los que se enterraron para despejar un muro: el juego los apoya en el suelo sin mirar esa altura, asi que se encogen.
    for via in 'SN':
        v = K.A.V[via]
        s, q, i = v.lugar(T[:, 0] / 10, T[:, 1] / 10)[:3]
        w = np.flatnonzero(np.isfinite(s) & (np.abs(q) < 30))
        f, t = K.pisos.rayo(np.c_[T[w, 0] / 10 + .003, v.y[i[w]] + 40, T[w, 1] / 10 + .004], np.tile([0, -1., 0], (len(w), 1)))
        w = w[(f >= 0) & (T[w, 2] / 20 + 2000 - v.y[i[w]] - 40 + t < -8) & (T[w, 3] > 1)]
        T[w, 3:5] = 1
        cuenta['encogidos'] += len(w)
    grandes, nuevos = (T[(T[:, 5] < 32) & (T[:, 3] > 60)][:, :2] * .1).tolist(), []
    for d in carpetas:
        for p in json.load(open(d + '/poses.json')):
            foto, juego = (f"{d}/{p['n']}_{t}.jpg" for t in ('foto', 'juego'))
            if not os.path.exists(juego) or not os.path.exists(foto):
                continue
            (F, tope), (G, _) = copas(foto), copas(juego)
            cuenta['vistas'] += 1
            cuenta['copa foto'] += F.mean()
            cuenta['copa juego'] += G.mean()
            calzada, ojo, mira = 'S' if p['via'] == 'norte-sur' else 'N', np.array([p['x'], p['z']]), np.arctan2(p['fz'], p['fx'])
            if any(calzada == w and a < p['s'] < b for w, a, b in ronda.SALTA):
                continue
            w = K.A.V[calzada]
            k = np.hypot(w.x - ojo[0], w.z - ojo[1]).argmin()
            de_lado = np.cos(mira) * np.cos(w.h[k]) + np.sin(mira) * np.sin(w.h[k])   # 1 mira a la derecha, -1 a la izquierda, 0 al frente
            orillas = {}
            for c in np.flatnonzero((F > HAY) & (F - G > FALTA)):
                derecha = de_lado > .5 or de_lado > -.5 and c >= COLUMNAS / 2
                if abs(de_lado) < .5 and c in (COLUMNAS // 2 - 1, COLUMNAS // 2):   # al frente, el centro es demasiado lejos
                    continue
                via = calzada + ('' if derecha else 'i')
                v = K.A.V[via]
                if via not in orillas:
                    ii = np.flatnonzero((np.hypot(v.x - ojo[0], v.z - ojo[1]) < 34) & np.isfinite(v.borde['D']) & K.A.libre[via])
                    orillas[via] = ii, K.fachada(v, ii) if len(ii) else []
                ii, hueco = orillas[via]
                if len(ii) < 4:
                    cuenta['sin borde'] += 1
                    continue
                giro = mira + np.arctan(((c + .5) / COLUMNAS * 2 - 1) * np.tan(np.radians(p['fov'] / 2)) * 1.5)
                hecho = False
                for q in (3.2, 4.4, 2.3, 5.8, 1.7, 7.4, 9.2, 11.5):
                    x, z = v.pone(ii, v.borde['D'][ii] + q, 'D')
                    a = (np.arctan2(z - ojo[1], x - ojo[0]) - giro + np.pi) % (2 * np.pi) - np.pi
                    for k in np.argsort(np.abs(a))[:3]:
                        P = np.array([x[k], z[k]]) + azar.uniform(-.4, .4, 2)
                        lejos = np.hypot(*(P - ojo))
                        if abs(a[k]) > .16 or lejos < 4.5 or hueco[k] < q + 1.8 or AJENA[0] < P[0] < AJENA[1] and AJENA[2] < P[1] < AJENA[3]:
                            continue
                        y = v.y[ii[k]]
                        h, t = K.pisos.rayo(np.array([[P[0] + .003, y + 9, P[1] + .004]]), np.array([[0, -1., 0]]))
                        if h[0] < 0 or t[0] > 16:
                            continue
                        piel, pie = str(K.piel(suelo[h[0]])), y + 9 - t[0]
                        if piel not in VERDE and not (piel in DURO and 1.6 < q < 3.5):
                            continue
                        if np.hypot(*(np.array(grandes) - P).T).min() < 3.4 or postes.query(P)[0] < 1.2:
                            continue
                        # Nada construido encima ni a menos de 60 cm del tronco
                        g = np.linspace(0, 2 * np.pi, 9)[:-1]
                        lado = solido.rayo(np.tile([P[0], pie + 1, P[1]], (8, 1)), np.c_[np.cos(g), 0 * g, np.sin(g)])
                        arriba = solido.rayo(np.array([[P[0], pie + .5, P[1]]]), np.array([[0, 1., 0]]))
                        if ((lado[0] >= 0) & (lado[1] < .6)).any() or arriba[0][0] >= 0 and arriba[1][0] < 14:
                            continue
                        sube = np.tan(np.arctan((60 - tope[c]) / 60 * np.tan(np.radians(p['fov'] / 2))) + .07) * lejos + y + 2.1 - pie
                        alto = float(np.clip(sube * (1.15 if tope[c] < 3 else 1), 7.5, 15)) * azar.uniform(.92, 1.08)
                        ancho = min(alto * azar.uniform(.72, .98), 2 * (hueco[k] - q) + 1.5)   # la copa no entra en la fachada
                        nuevos.append((P[0] * 10, P[1] * 10, (pie - 2000) * 20, alto * 20, ancho * 20, azar.choice(ESPECIES)))
                        grandes.append(P.tolist())
                        cuenta['arboles ' + via] += 1
                        cuenta['en ' + piel] += 1
                        hecho = True
                        break
                    if hecho:
                        break
                cuenta['faltaba'] += 1
                cuenta['sin sitio'] += not hecho
    if nuevos:
        T = np.vstack([T, np.round(nuevos).astype(T.dtype)])
    ronda.deja(K.A, 'arboles.bin', T, np.ones(len(T), bool))
    for k in ('copa foto', 'copa juego'):
        cuenta[k] = round(cuenta[k] / max(cuenta['vistas'], 1), 3)
    print(dict(cuenta))


if __name__ == '__main__':
    principal(*sys.argv[1:3], sys.argv[3:])
