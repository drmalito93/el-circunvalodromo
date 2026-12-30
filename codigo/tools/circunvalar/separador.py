"""Muros, piedra y arboles del separador, medidos en las fotos del costado izquierdo (una cada 20 m).

Uso, desde codigo/ y una sola vez sobre el mapa que dejo frentes.py:
  python3 tools/circunvalar/separador.py vias.json corte fotos
`corte` es lo que escribe corte.mjs con `todo`. `fotos` es una carpeta con <nombre>_diff_1k.jpg de Poly Haven (CC0), los de PIELES.
Hace cuatro cosas:
1. Repinta en a0.webp y a1.webp las capas de piedra y concreto, que eran dibujos, con superficies fotografiadas.
   El concreto conserva las manchas y juntas que tenia, y el que lleva grafitis solo gana el grano.
2. Cambia la capa de los muros de TABLA. No mueve ni agrega triangulos.
3. Agrega al final de arboles.bin los arboles que faltan en el separador (ARBOLES).
4. Levanta los muros de FRENTES. Despues va dorso.py `arregla repaso`, como siempre que se agregan piezas.
"""
import collections
import pathlib
import sys

import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
from scipy.spatial import cKDTree

import frentes
import ronda
from bordes import PISTA, guarda, lee
from mundo import archivos

# capa: foto, color medio de la capa nueva y cuanto contraste de la foto queda
PIELES = dict(i_mampos=('rock_wall_13', (104, 97, 88), .5), i_qpiedra=('rustic_stone_wall', (128, 118, 100), .85), piedra=('rock_wall', (122, 112, 96), .85))
GRANO = dict(concreto_muro=.95, muro_graf=.7, muro_tag=.7, graf_muro=.7)   # cuanto del concreto de verdad
C, P = 'concreto_muro', 'i_mampos'
# calzada, desde, hasta, capa que tiene, capa que muestran las fotos. Siempre al lado izquierdo.
TABLA = [('S', 55, 167, C, P), ('S', 167, 335, 'i_qpiedra', C), ('S', 2125, 2320, P, C), ('S', 2455, 2556, P, C), ('S', 5460, 5520, P, C)]
# calzada, desde, hasta, metros entre arbol y arbol
ARBOLES = [('S', 130, 330, 9), ('S', 1030, 1160, 11), ('S', 1700, 2120, 12), ('S', 2130, 2330, 10), ('S', 2460, 2560, 9), ('S', 3190, 3700, 19),
           ('S', 5200, 5520, 13), ('N', 6000, 6700, 15), ('N', 8000, 8330, 12), ('N', 8440, 8860, 13), ('N', 9600, 9900, 13), ('N', 10560, 10780, 11)]


# Dos muros del costado derecho que faltaban, con las reglas de frentes.py. El borde de la calzada no se ve alli y se interpola.
FRENTES = [('S', 3018, 3098, 'muro', 8.6, 2.6, dict(piel='ladrillo')), ('N', 7203, 7228, 'muro', 4.6, 2.3, dict(piel=C))]


def frentes_nuevos(vias, corte):
    K = frentes.Calle(vias, corte)
    for via, de, a, *_ in FRENTES:
        v = K.A.V[via]
        en, hay = (v.s > de - 15) & (v.s < a + 15), np.isfinite(v.borde['D'])
        v.borde['D'][en & ~hay] = np.interp(v.s[en & ~hay], v.s[hay], v.borde['D'][hay])
    frentes.TABLA = FRENTES
    frentes.principal(vias, corte, K)


def recorte(paginas, i, nuevo=None):
    hoja, j = divmod(i, 16)
    if hoja not in paginas:
        paginas[hoja] = Image.open(PISTA / f'a{hoja}.webp').convert('RGB')
    x, y = j % 4 * 1024, j // 4 * 1024
    if nuevo is None:
        return np.asarray(paginas[hoja].crop((x, y, x + 1024, y + 1024))).astype(float)
    paginas[hoja].paste(Image.fromarray(np.clip(nuevo, 0, 255).astype('u1')), (x, y))


def repinta(R, fotos):
    foto = lambda n: np.asarray(Image.open(pathlib.Path(fotos) / f'{n}_diff_1k.jpg').convert('RGB').resize((1024, 1024))).astype(float)
    paginas = {}
    for capa, (n, color, fuerza) in PIELES.items():
        a = foto(n)
        a *= np.array(color) / a.mean((0, 1))
        # Sin las manchas grandes de la foto, que se repetirian cada tres metros.
        luz = a.mean(2)
        a *= (luz.mean() / gaussian_filter(luz, 150, mode='wrap'))[..., None] ** .7
        a = color + (a - color) * fuerza
        recorte(paginas, R.index(capa), a)
    grano = foto('concrete_layers_02')
    grano /= grano.mean((0, 1))
    for capa, k in GRANO.items():
        a = recorte(paginas, R.index(capa))
        if capa == 'concreto_muro':   # los chorreones, a la mitad
            a = a.mean((0, 1)) + (a - a.mean((0, 1))) * .5
        recorte(paginas, R.index(capa), a * (1 + (grano - 1) * k * 1.5))
    for hoja, im in paginas.items():
        im.save(PISTA / f'a{hoja}.webp', quality=88, method=5)


def capas(K, cuenta):
    cambio = np.full(len(K.f), -1)
    for via, de, a, vieja, nueva in TABLA:
        v = K.A.V[via]
        s, q, i = v.lugar(K.cen[:, 0], K.cen[:, 2])
        en = (s > de) & (s < a) & (q < 0) & (-q - v.borde['I'][i] < 3) & (np.abs(K.cen[:, 1] - v.y[i]) < 4)
        en &= np.array([k[3] == 'a' and k[2] != 'suelo' for k in K.nombres])[K.I[:, 0]] & (K.I[:, 2] == K.R['a'].index(vieja))
        cambio[en] = K.R['a'].index(nueva)
        cuenta[f'{via} {de} {nueva}'] = int(en.sum())
    for ruta in archivos():
        mallas, toca = lee(ruta), False
        for j, (r, k, *_) in enumerate(K.nombres):
            f = np.flatnonzero((K.I[:, 0] == j) & (cambio >= 0)) if r == ruta else ()
            if len(f):
                m = mallas[k]
                m['l'] = m['l'].copy()
                m['l'][m['f'][K.I[f, 1]]] = cambio[f][:, None]
                toca = True
        if toca:
            guarda(ruta, mallas)


def arboles(K, cuenta):
    azar, G, nuevos = np.random.default_rng(41), ronda.lee_tabla(K.A, 'arboles.bin', 6), []
    suelo = np.flatnonzero(np.array([x[2] == 'suelo' for x in K.nombres])[K.I[:, 0]])
    postes = K.cen[np.array([K.piel(q) in ('lampara', 'poste_azul', 'concreto') for q in range(len(K.cen))]) & (K.clase != 0)][:, [0, 2]]
    postes, grandes = cKDTree(postes), G[G[:, 5] < 32][:, :2] * .1
    for via, de, a, cada in ARBOLES:
        v, n, s = K.A.V[via], 0, de + 3.
        while s < a:
            i = int(np.abs(v.s - s).argmin())
            s += cada * azar.uniform(.6, 1.4)
            b = v.borde['I'][i]
            if not np.isfinite(b) or not K.A.libre[via][i]:
                continue
            q = np.arange(.2, 9, .2)
            x, z = v.pone(np.full(len(q), i), b + q, 'I')
            h, t = K.pisos.rayo(np.c_[x + .003, np.full(len(q), v.y[i] + 4), z + .004], np.tile([0, -1., 0], (len(q), 1)))
            verde = np.array([k >= 0 and w < 8 and K.piel(suelo[k]) in ('prado', 'pasto', 'bosque', 'tierra') for k, w in zip(h, t)])
            if verde[:8].sum() < 4:
                continue
            fin = np.flatnonzero(verde)[0]
            ini = fin
            while fin < len(q) and verde[fin]:
                fin += 1
            if fin - ini < 8:   # menos de 1,6 m de pasto
                continue
            c = (ini + fin) // 2 + azar.integers(-1, 2)
            p = np.array([x[c], z[c]])
            todos = np.vstack([grandes, [w[:2] for w in nuevos]]) if nuevos else grandes
            if np.hypot(*(todos - p).T).min() < .55 * cada or postes.query(p)[0] < 1.3:
                continue
            alto = azar.uniform(7.5, 12)
            nuevos.append((*p, v.y[i] + 4 - t[c], alto, alto * azar.uniform(.5, .75), azar.choice([0, 1, 3, 5, 7, 12, 13])))
            n += 1
        cuenta[f'arboles {via} {de}'] = n
    N = np.array(nuevos)
    # La tercera columna es la altura del pie, que el juego no usa: se copia del arbol mas cercano.
    N = np.c_[N[:, :2] * 10, G[cKDTree(G[:, :2] * .1).query(N[:, :2])[1], 2], N[:, 3:5] * 20, N[:, 5]]
    G = np.vstack([G, np.round(N).astype(G.dtype)])
    ronda.deja(K.A, 'arboles.bin', G, np.ones(len(G), bool))


if __name__ == '__main__':
    frentes_nuevos(*sys.argv[1:3])
    K, cuenta = frentes.Calle(*sys.argv[1:3]), collections.Counter()
    arboles(K, cuenta)
    capas(K, cuenta)
    repinta(K.R['a'], sys.argv[3])
    print(dict(cuenta))
