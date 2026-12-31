"""Recorta los techos de los cerros que se salen de la casa.

El alero de cada casa se hizo corriendo sus paredes hacia afuera, y en las esquinas agudas la punta quedaba a varios metros, a veces sobre la
via. Aqui cada vertice de techo que quede a mas de LARGO de su casa vuelve a ALERO de la pared, sobre el mismo plano. Despues, el techo de una
casa de planta quebrada, que se hizo como un solo rectangulo, se corta por la planta: antes quedaba en el aire donde la casa se entra.
Uso, desde codigo/: python3 tools/circunvalar/aleros.py     (se puede repetir: lo ya recortado no cambia)
"""
import collections

import numpy as np
import shapely
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from scipy.spatial import cKDTree

from bordes import guarda, lee
from mundo import CERROS, hojas

LARGO, ALERO = 1.5, .8
TECHO = ['teja', 'eternit', 'terraza']


def casas(caras):
    """Planta de cada casa, a partir de sus paredes."""
    a = caras[..., [0, 2]]
    d = np.stack([np.hypot(*(a[:, i] - a[:, j]).T) for i, j in ((0, 1), (1, 2), (0, 2))], 1)
    par = np.array([(0, 1), (1, 2), (0, 2)])[d.argmax(1)]
    k = np.arange(len(a))
    q = np.round(np.stack([a[k, par[:, 0]], a[k, par[:, 1]]], 1), 2)
    L = shapely.linestrings(q[np.hypot(*(q[:, 0] - q[:, 1]).T) > .05])
    red = shapely.unary_union(shapely.set_precision(L, .05))
    return shapely.get_parts(shapely.polygonize([red])), shapely.get_parts(red)


def duenas(m, v, techo, plantas, T):
    """La casa de cada vertice: la que queda debajo de la mayor parte de su techo, aunque la punta caiga sobre la vecina."""
    f = m['f'][techo[m['l'][m['f'][:, 0]]]]
    _, junto = np.unique(np.round(m['p'], 2), axis=0, return_inverse=True)
    g = junto.ravel()[f]
    grupo = connected_components(coo_matrix((np.ones(2 * len(g)), (np.r_[g[:, 0], g[:, 1]], np.r_[g[:, 1], g[:, 2]])), shape=(junto.max() + 1,) * 2), directed=False)[1]
    casa, pt = T.geometries[T.nearest(shapely.points(m['p'][v][:, [0, 2]]))], grupo[junto.ravel()[v]]
    A, D = shapely.STRtree(plantas), shapely.polygons(m['p'][f][..., [0, 2]])
    for k in np.unique(pt):
        t = shapely.unary_union(shapely.make_valid(D[grupo[g[:, 0]] == k]).tolist())
        c = A.query(t, 'intersects')
        if not len(c):
            continue
        area = shapely.area(shapely.intersection(plantas[c], t))
        propias = c[(area > .5 * shapely.area(plantas[c])) & (area > .25 * area.max())]
        if len(propias) and area.max() > .25 * shapely.area(t):
            casa[pt == k] = shapely.unary_union(plantas[propias])
    return casa


def pega(m, P, N, UV, L):
    """Triangulos nuevos al final de la malla."""
    k = len(m['p'])
    m['p'], m['n'], m['uv'], m['l'] = np.vstack([m['p'], P]), np.vstack([m['n'], N]), np.vstack([m['uv'], UV]), np.r_[m['l'], L]
    m['f'] = np.vstack([m['f'], np.arange(k, k + len(P)).reshape(-1, 3)])


def recorta(m, es, paredes, cuenta):
    """Corta por la planta los techos con mucho vuelo."""
    capa = m['l'][m['f'][:, 0]]
    ft = np.flatnonzero(es['techo'][capa])
    _, junto = np.unique(np.round(m['p'], 2), axis=0, return_inverse=True)
    g = junto.ravel()[m['f'][ft]]
    grupo = connected_components(coo_matrix((np.ones(2 * len(g)), (np.r_[g[:, 0], g[:, 1]], np.r_[g[:, 1], g[:, 2]])), shape=(junto.max() + 1,) * 2), directed=False)[1][g[:, 0]]
    m['f'], hecho = m['f'].copy(), False
    for k in np.unique(grupo):
        t = m['p'][m['f'][ft[grupo == k]]]
        techo = shapely.unary_union([shapely.Polygon(a) for a in t[..., [0, 2]] if shapely.Polygon(a).area > .01])
        if techo.is_empty or techo.area < 12 or np.ptp(t[..., 1]) > 9:
            continue
        x0, z0, x1, z1 = techo.bounds
        w = (paredes[..., 1].max(1) > t[..., 1].min() - .9) & (paredes[..., 1].min(1) < t[..., 1].min())
        c = paredes.mean(1)
        w &= (c[:, 0] > x0 - 1) & (c[:, 0] < x1 + 1) & (c[:, 2] > z0 - 1) & (c[:, 2] < z1 + 1)
        if w.sum() < 4:
            continue
        plantas, _ = casas(paredes[w])
        plantas = [q for q in plantas if q.intersection(techo).area > .5 * q.area]
        if not plantas:
            continue
        zona = shapely.unary_union(plantas).buffer(ALERO, join_style='mitre', mitre_limit=1.6)
        sobra = techo.difference(zona).area
        if sobra < 6 or sobra > .65 * techo.area:
            continue
        # Techo, cielo raso y cantos: lo que cae en este rectangulo a la altura del techo.
        a = m['p'][m['f']]
        ca = a.mean(1)
        b = ~es['pared'][capa] & (es['techo'][capa] | es['canto'][capa]) & (a[..., 1].min(1) > t[..., 1].min() - .5) & (a[..., 1].max(1) < t[..., 1].max() + .15)
        b &= shapely.contains_xy(techo.buffer(.15), ca[:, 0], ca[:, 2])
        nuevos = []
        for j in np.flatnonzero(b):
            tri = a[j]
            n = np.cross(tri[1] - tri[0], tri[2] - tri[0])
            largo = np.linalg.norm(n)
            if largo < 1e-6:
                continue
            if abs(n[1]) < .3 * largo:   # canto: se queda si esta sobre la planta
                if not zona.buffer(.1).contains(shapely.Point(ca[j][[0, 2]])):
                    m['f'][j] = m['f'][j][:1]
                continue
            corte = shapely.Polygon(tri[:, [0, 2]]).intersection(zona)
            if corte.area > shapely.Polygon(tri[:, [0, 2]]).area - .02:
                continue
            M = np.linalg.inv(np.c_[tri[:, [0, 2]], np.ones(3)])   # baricentricas en planta
            for q in shapely.get_parts(shapely.constrained_delaunay_triangles(corte)) if corte.area > .02 else ():
                x = np.array(q.exterior.coords)[:3]
                B = np.c_[x, np.ones(3)] @ M
                P = B @ tri
                if np.cross(P[1] - P[0], P[2] - P[0]) @ n < 0:
                    P, B = P[::-1], B[::-1]
                i = m['f'][j]
                nuevos.append((P, m['n'][i][[0, 0, 0]], B @ m['uv'][i], m['l'][i]))
            m['f'][j] = m['f'][j][:1]
        # Los hastiales del rectangulo que ya no tienen techo encima se van, y el borde del corte se cierra con pared hasta el techo.
        eave = t[..., 1].min()
        aire = es['pared'][capa] & (a[..., 1].min(1) > eave - .3) & (a[..., 1].max(1) < t[..., 1].max() + .2) & shapely.contains_xy(techo.buffer(.3), ca[:, 0], ca[:, 2])
        aire &= ~shapely.contains_xy(zona.buffer(-ALERO + .35), ca[:, 0], ca[:, 2])
        piel = capa[aire][0] if aire.any() else es['panete']
        m['f'][aire] = m['f'][aire][:, :1]
        arriba = [(shapely.Polygon(q[:, [0, 2]]), np.linalg.inv(np.c_[q[:, [0, 2]], np.ones(3)]) @ q[:, 1]) for q in t if shapely.Polygon(q[:, [0, 2]]).area > .05] if nuevos else []
        for planta in shapely.get_parts(shapely.unary_union(plantas)) if nuevos else ():
            orilla = shapely.segmentize(planta.exterior, 1.)
            x = np.array(orilla.coords)
            y = np.array([min([p @ [*q, 1] for g2, p in arriba if g2.distance(shapely.Point(q)) < .05], default=eave) for q in x])
            derecho = 1 if planta.exterior.is_ccw else -1
            for q0, q1, y0, y1 in zip(x, x[1:], y, y[1:]):
                largo = np.hypot(*(q1 - q0))
                if max(y0, y1) < eave + .12 or largo < .02:
                    continue
                n = np.array([(q1 - q0)[1], 0, -(q1 - q0)[0]]) / largo * derecho
                Q = np.array([[q0[0], eave - .1, q0[1]], [q1[0], eave - .1, q1[1]], [q1[0], y1, q1[1]], [q0[0], y0, q0[1]]])
                U = np.array([[0, 0], [largo / 3, 0], [largo / 3, (y1 - eave) / 3], [0, (y0 - eave) / 3]])
                o = [0, 1, 2, 0, 2, 3]
                for o in (o, o[::-1]):
                    P = Q[o].reshape(-1, 3, 3)
                    z = np.cross(P[0][1] - P[0][0], P[0][2] - P[0][0])
                    nn = np.round(n * 127 * (1 if z @ n > 0 else -1)).astype(int)
                    nuevos.append((Q[o], np.tile(nn, (6, 1)), U[o], np.full(6, piel)))
        if nuevos:
            pega(m, *(np.concatenate(x) for x in zip(*nuevos)))
            capa = m['l'][m['f'][:, 0]]
            cuenta['techos cortados'] += 1
            hecho = True
    return hecho


def principal():
    R, cuenta = hojas(True)['b'], collections.Counter()
    es = {n: np.array([x in g for x in R]) for n, g in (('techo', TECHO),)}
    es['pared'] = np.array([x.startswith(('f_casa', 'f_colonial', 'f_pb')) for x in R])
    es['canto'] = np.array([x in ('concreto', 'corteza', 'panete') for x in R])
    es['panete'] = R.index('panete')
    archivos = sorted(CERROS.glob('z-*_*.bin'))
    for ruta in archivos:
        mallas = lee(ruta)
        M = [m for m in mallas if m['t'] == 'medio' and m['k'] == 'b' and len(m['f'])]
        if not M:
            continue
        pared = [m['p'][m['f']][es['pared'][m['l'][m['f'][:, 0]]]] for m in M]
        if not sum(map(len, pared)):
            continue
        plantas, lineas = casas(np.vstack(pared))
        if not len(plantas):
            continue
        T = shapely.STRtree(np.r_[plantas, lineas])
        cambio = False
        for m in M:
            v = np.unique(m['f'][es['techo'][m['l'][m['f'][:, 0]]]])
            if not len(v):
                continue
            pt = shapely.points(m['p'][v][:, [0, 2]])
            casa = duenas(m, v, es['techo'], plantas, T)
            lejos = shapely.distance(pt, casa)
            s = (lejos > LARGO) & (lejos < 40)
            if not s.any():
                continue
            v, casa, pt = v[s], casa[s], pt[s]
            cerca = shapely.get_coordinates(shapely.shortest_line(casa, pt)).reshape(-1, 2, 2)
            o = cerca[:, 1] - cerca[:, 0]
            nuevo = cerca[:, 0] + o / np.linalg.norm(o, axis=1)[:, None] * ALERO
            viejo = m['p'][v].copy()
            n = m['n'][v].astype(float)
            d = nuevo - viejo[:, [0, 2]]
            sube = np.where(np.abs(n[:, 1]) > 30, -(n[:, 0] * d[:, 0] + n[:, 2] * d[:, 1]) / np.where(np.abs(n[:, 1]) > 30, n[:, 1], 1), 0)
            # El cielo raso y el canto van con la punta del techo que tienen encima.
            K = cKDTree(viejo[:, [0, 2]])
            m['p'] = m['p'].copy()
            r, i = K.query(m['p'][:, [0, 2]])
            junto = (r < .12) & (np.abs(m['p'][:, 1] - viejo[i, 1]) < .8) & ~es['pared'][m['l']]
            m['p'][junto] += np.c_[d[i, 0], sube[i], d[i, 1]][junto]
            cuenta['puntas'] += len(v)
            cuenta['vertices'] += int(junto.sum())
            cambio = True
        for m in M:
            if es['techo'][m['l'][m['f'][:, 0]]].any():
                cambio |= recorta(m, es, np.vstack(pared), cuenta)
        # Los triangulos de los hastiales que cerraban esas puntas quedaron solos en el aire.
        todas = np.vstack(pared)
        K = cKDTree(todas.mean(1)[:, [0, 2]])
        for m in M:
            a = m['p'][m['f']]
            n = np.cross(a[:, 1] - a[:, 0], a[:, 2] - a[:, 0])
            c = a.mean(1)[:, [0, 2]]
            v = shapely.points(a[..., [0, 2]])
            lejos = shapely.distance(v, T.geometries[T.nearest(v.ravel())].reshape(v.shape)).max(1)
            r, i = K.query(c)
            solo = es['canto'][m['l'][m['f'][:, 0]]] & (np.abs(n[:, 1]) < .2 * np.linalg.norm(n, axis=1)) & (np.linalg.norm(np.ptp(a, 1)[:, [0, 2]], axis=1) > 3)
            solo &= (r < 14) & (a[..., 1].min(1) > todas[i, :, 1].min(1) + 2.2) & (lejos > 2)
            if solo.any():
                m['f'] = m['f'].copy()
                m['f'][solo] = m['f'][solo][:, :1]
                cuenta['hastiales sueltos'] += int(solo.sum())
                cambio = True
        if cambio:
            guarda(ruta, mallas)
            cuenta['archivos'] += 1
    print(dict(cuenta))


if __name__ == '__main__':
    principal()
