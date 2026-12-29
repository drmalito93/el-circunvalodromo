"""Mide en las fotos de Mapillary el color de cada edificio que se ve desde las vias.

Uso: python3 tools/circunvalar/fachadas_fotos.py vias.json carpeta [S,N]     -> carpeta/fachadas.npz
`carpeta` es la misma de fotos.py: de ahi salen el indice y las clases de cada foto. Desde el sitio de cada foto se
lanzan rayos en el juego para saber que edificio hay en cada pixel. Solo cuentan los pixeles que Mapillary tambien
marca como edificio. Las fotos no se guardan: se leen, se miden y se sueltan.
"""
import concurrent.futures as cf
import io
import json
import pathlib
import sys
import urllib.request

import numpy as np
from PIL import Image
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from scipy.spatial.transform import Rotation

from fotos import ALTO, baja, indice, mascara, pide, plan
from mundo import Escena, carga, hojas

EL, AZ = np.radians(np.arange(-8, 48, .6)), np.radians(np.arange(0, 360, .6))


def edificios(cerros=False):
    """Triangulos de 'medio' y numero de edificio de cada uno: los que comparten esquinas son el mismo."""
    P, F, _, I, N = carga(cerros)
    R = hojas(cerros)
    nom = np.array([R[N[m][3]][l] if N[m][3] in R else '' for m, _, l in I])
    medio = np.array([n[2] == 'medio' for n in N])[I[:, 0]]
    casa = medio & (np.char.startswith(nom, 'f_') | np.isin(nom, ['ladrillo_hueco', 'panete', 'terraza', 'eternit', 'teja', 'ladrillo', 'concreto']))
    _, w = np.unique(np.round(P * 20).astype(int), axis=0, return_inverse=True)
    g = w.ravel()[F[casa]]
    n = g.max() + 1
    _, e = connected_components(coo_matrix((np.ones(2 * len(g)), (g[:, [0, 0]].T.ravel(), g[:, [1, 2]].T.ravel())), (n, n)), False)
    e = e[g[:, 0]]
    num = np.full(len(F), -1)
    num[casa] = np.unique(e, return_inverse=True)[1]
    con = np.unique(num[casa & np.char.startswith(nom, 'f_')])   # solo los que tienen fachada
    num[~np.isin(num, con)] = -1
    return P, F, I, N, nom, num


def mide(q):
    p, dir_ = q
    try:
        d = json.loads((pathlib.Path(dir_) / 'clases' / (p['id'] + '.json')).read_text())
        u = json.loads(pide(p['id'], fields='thumb_2048_url'))['thumb_2048_url']
        im = np.asarray(Image.open(io.BytesIO(urllib.request.urlopen(u, timeout=60).read())).convert('RGB'))
        M = mascara(d)
    except Exception:
        return None
    a, e = np.meshgrid(AZ, EL)
    D = np.stack([-np.cos(e) * np.sin(a), -np.cos(e) * np.cos(a), np.sin(e)], -1).reshape(-1, 3) @ Rotation.from_rotvec(d['computed_rotation']).as_matrix().T
    x, y = np.arctan2(D[:, 0], D[:, 2]) / (2 * np.pi) + .5, np.arctan2(D[:, 1], np.hypot(D[:, 0], D[:, 2])) / np.pi + .5
    toma = lambda A: A[np.clip(y * A.shape[0], 0, A.shape[0] - 1).astype(int), (x * A.shape[1]).astype(int) % A.shape[1]]
    calle = np.array(Image.fromarray(im).resize((1024, 512)))[M == 1]   # la calzada es gris: sirve para quitar el tono de la luz
    return toma(M).astype('u1'), toma(im), np.median(calle, 0) if len(calle) > 500 else np.array([110., 110, 110])


def main():
    vias = {k: np.array(v) for k, v in json.loads(pathlib.Path(sys.argv[1]).read_text()).items()}
    dir_, cuales = pathlib.Path(sys.argv[2]), (sys.argv[3] if len(sys.argv) > 3 else 'S,N').split(',')
    cerros = not set(cuales) & {'S', 'N'}
    L, vistas = plan(vias, indice(vias, dir_)['fotos'], cuales), {}
    for p in L:
        vistas.setdefault(p['id'], p)
    L = list(vistas.values())
    baja(L, dir_)
    P, F, _, _, _, num = edificios(cerros)
    E = Escena(P, F)
    a, e = np.meshgrid(AZ, EL)
    D = np.stack([np.cos(e) * np.sin(a), np.sin(e), -np.cos(e) * np.cos(a)], -1).reshape(-1, 3)
    out = []
    with cf.ThreadPoolExecutor(16) as red:
        for i, (p, r) in enumerate(zip(L, red.map(mide, [(p, str(dir_)) for p in L]))):
            if r is None:
                continue
            M, C, calle = r
            v = vias[p['via']]
            y = v[np.argmin(np.hypot(v[:, 1] - p['x'], v[:, 3] - p['z'])), 2] + ALTO
            ojo = np.array([p['x'], y, p['z']])
            j, t = E.rayo(np.tile(ojo, (len(D), 1)), D)
            n = np.where(j < 0, -1, num[j])
            q = np.flatnonzero((n >= 0) & (M == 9) & (t < 130))
            if len(q):
                h = ojo[1] + D[q, 1] * t[q]
                out.append(np.c_[n[q], np.full(len(q), i), t[q], h, C[q], np.tile(calle, (len(q), 1))].astype('f4'))
            if i % 200 == 0:
                print(i, len(L), flush=True)
    np.savez_compressed(dir_ / 'fachadas.npz', m=np.vstack(out))
    print('pixeles', sum(map(len, out)))


if __name__ == '__main__':
    main()
