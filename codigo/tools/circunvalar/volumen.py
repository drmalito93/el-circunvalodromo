"""Volumen de los edificios y casas que se ven desde las vias.

Uso, desde codigo/, una sola vez y despues de fachadas.py:
  python3 tools/circunvalar/volumen.py vias.json            la avenida: placas, columnas, remates, viseras, cuartos de maquinas y tanques
  python3 tools/circunvalar/volumen.py vias.json cerros     los cerros: material de cada casa segun datos/fachadas_cerros.json, pisos, tejados de
                                                            dos aguas con alero, terrazas y marquesinas
Los vanos no van aqui: los hunde el relieve de las fachadas (ver fachadas_tex.py). En los cerros, las casas que no estan en la
tabla se reparten con las proporciones de las que si se ven en las fotos.
"""
import collections
import json
import pathlib
import sys

import numpy as np
from scipy.spatial import ConvexHull, cKDTree

import fachadas as fa
from bordes import PISTA, Piezas, guarda, lee
from fachadas_fotos import edificios
from mundo import Escena, archivos, hojas, normales, une

ARRIBA = np.array([0, 1., 0])
CERCA, TABLA = 80, pathlib.Path(__file__).with_name('datos') / 'fachadas_cerros.json'
CLASE = {**{n: q for d in (fa.MISMO, *fa.NUEVO.values()) for n, q in d.items()}}


def caja(Z, c, r, q, ancho, fondo, y0, y1, piel, abajo=True):
    """Caja pegada a una pared: c es el centro de su espalda, r a lo largo y q hacia afuera."""
    a, b = c - r * ancho / 2, c + r * ancho / 2
    p = lambda e, y, d: e * (1, 0, 1) + ARRIBA * y + q * d
    h = y1 - y0
    def cara(e, n, w, k):
        Z.cara(e, [[0, k / 4], [w / 4, k / 4], [w / 4, 0], [0, 0]], n, piel, 'medio')
    cara([p(a, y0, fondo), p(b, y0, fondo), p(b, y1, fondo), p(a, y1, fondo)], q, ancho, h)
    cara([p(a, y1, fondo), p(b, y1, fondo), p(b, y1, 0), p(a, y1, 0)], ARRIBA, ancho, fondo)
    if abajo:
        cara([p(a, y0, 0), p(b, y0, 0), p(b, y0, fondo), p(a, y0, fondo)], -ARRIBA, ancho, fondo)
    for e, n in ((a, -r), (b, r)):
        cara([p(e, y0, 0), p(e, y0, fondo), p(e, y1, fondo), p(e, y1, 0)], n, fondo, h)


def cuarto(Z, c, r, largo, ancho, y0, y1, piel):
    """Caja suelta sobre un techo."""
    q = np.array([r[2], 0, -r[0]])
    caja(Z, c - q * ancho / 2, r, q, largo, ancho, y0, y1, piel, False)
    a, b = c - q * ancho / 2 - r * largo / 2, c - q * ancho / 2 + r * largo / 2
    p = lambda e, y: e * (1, 0, 1) + ARRIBA * y
    Z.cara([p(a, y0), p(b, y0), p(b, y1), p(a, y1)], [[0, (y1 - y0) / 4], [largo / 4, (y1 - y0) / 4], [largo / 4, 0], [0, 0]], -q, piel, 'medio')


def tanque(Z, c, y, radio=.62, alto=1.25, piel='concreto'):
    """Tanque de agua de ocho lados, con tapa."""
    t = np.arange(9) * np.pi / 4
    P = np.c_[c[0] + radio * np.cos(t), np.zeros(9), c[2] + radio * np.sin(t)]
    alza = lambda q, h: q * (1, 0, 1) + ARRIBA * h
    for i in range(8):
        n = (P[i] + P[i + 1]) / 2 - c * (1, 0, 1)
        w = np.linalg.norm(P[i + 1] - P[i])
        Z.cara([alza(P[i], y), alza(P[i + 1], y), alza(P[i + 1], y + alto), alza(P[i], y + alto)],
               [[i * w / 4, alto / 4], [(i + 1) * w / 4, alto / 4], [(i + 1) * w / 4, 0], [i * w / 4, 0]], n, piel, 'medio')
        m = alza(c, y + alto + .16)
        Z.cara([alza(P[i], y + alto), alza(P[i + 1], y + alto), m, m], [[0, .2], [.12, .2], [.06, 0], [.06, 0]], ARRIBA, piel, 'medio')


def tramos(L):
    """Une los intervalos que se tocan."""
    o = []
    for a, b in sorted(L):
        if o and a < o[-1][1] + .05:
            o[-1][1] = max(o[-1][1], b)
        else:
            o.append([a, b])
    return o


def avenida(vias):
    P, F, I, N, nom, num = edificios()
    UV = np.vstack([m['uv'] for f in archivos() for m in lee(f) if m['t'] in ('suelo', 'medio', 'cerca')])
    n, area = normales(P, F)
    eje = np.vstack([np.array(vias[k])[:, 1:4] for k in 'SN'])
    K, Z, azar, cuenta = cKDTree(eje[:, [0, 2]]), Piezas(hojas()), np.random.default_rng(55), collections.Counter()
    c = P[F].mean(1)
    muro = np.flatnonzero((num >= 0) & (np.abs(n[:, 1]) < .1) & (area > .5) & np.char.startswith(nom, 'f_'))
    d, j = K.query(c[muro][:, [0, 2]])
    ve = ((eje[j] - c[muro]) * n[muro]).sum(1) > .12 * d
    muro = muro[(d < CERCA) & ve]
    suelo, planos = Escena(P, F), collections.defaultdict(list)
    for t in muro:
        q = n[t] * (1, 0, 1)
        q /= np.linalg.norm(q)
        planos[(num[t], *np.round(q, 2), round(float(P[F[t, 0]] @ q), 1))].append(t)
    for (e, *_), T in planos.items():
        q = n[T[0]] * (1, 0, 1)
        q /= np.linalg.norm(q)
        r, fondo = np.array([-q[2], 0, q[0]]), float(P[F[T[0], 0]] @ q)
        X, Y = P[F[T]] @ r, P[F[T]][:, :, 1]
        en = lambda x: r * x + q * fondo
        por = collections.defaultdict(list)
        for i, t in enumerate(T):
            if nom[t] in CLASE:
                por[nom[t]].append(i)
        torre = [k for k in por if CLASE[k][0] in ('v', 'c', 'b', 'p', 'vidrio')]
        for k, ii in por.items():
            tipo, m = CLASE[k]
            y0, y1 = Y[ii].min(), Y[ii].max()
            piel = fa.DE['0' + m] if len(m) == 1 else None
            L = [s for s in tramos([(X[i].min(), X[i].max()) for i in ii]) if s[1] - s[0] > 2.2]
            A = np.linalg.solve(np.c_[X[ii[0]], Y[ii[0]], np.ones(3)], UV[F[T[ii[0]]]]) if len(L) else None
            for a, b in L:
                w, m0 = b - a, en((a + b) / 2)
                if k in torre:
                    caja(Z, m0, r, q, w + .36, .18, y1 - .28, y1 + .02, 'concreto')   # remate
                    cuenta['remates'] += 1
                    pisos = np.arange(y0, y1 - 1, 3)
                    if tipo in 'cp':
                        for y in pisos[0 if y0 > P[F[num == e]][:, :, 1].min() + 1 else 1:]:
                            caja(Z, m0, r, q, w + .2, .1, y - .02, y + .16, 'concreto')
                            cuenta['placas'] += 1
                    if tipo == 'p' and abs(A[0, 0]) > .03:
                        ux = sorted((a * A[0, 0] + A[2, 0], b * A[0, 0] + A[2, 0]))
                        for i in range(int(ux[0] * 4) - 1, int(ux[1] * 4) + 2):
                            x = np.sort(((np.array([i + .85, i + 1.15]) / 4) - A[2, 0]) / A[0, 0])
                            x = np.clip(x, a, b)
                            if x[1] - x[0] > .35:
                                caja(Z, en(x.mean()), r, q, x[1] - x[0], .3, y0, y1 - .28, piel, False)
                                cuenta['columnas'] += 1
                elif tipo == '1' and abs(A[0, 0]) > .03:   # visera de la porteria
                    ux = sorted((a * A[0, 0] + A[2, 0], b * A[0, 0] + A[2, 0]))
                    for i in range(int(np.floor(ux[0])), int(np.ceil(ux[1]))):
                        x = np.sort((np.array([i + 5.8 / 12, i + 8.8 / 12]) - A[2, 0]) / A[0, 0])
                        o = en(x.mean()) + q * .7 + ARRIBA * (y0 + 2.5)
                        libre = suelo.rayo(o[None], -ARRIBA[None])
                        if x[0] > a and x[1] < b and libre[0][0] >= 0 and libre[1][0] > 1.9:   # que quepa alguien debajo
                            caja(Z, en(x.mean()), r, q, x[1] - x[0], 1.1, y0 + 2.6, y0 + 2.78, 'concreto')
                            cuenta['viseras'] += 1
                elif tipo in ('casa0', 'casa1') and y1 > P[F[num == e]][:, :, 1].max() - 1.3:
                    caja(Z, m0, r, q, w + .7, .4, y1 - .06, y1 + .08, 'concreto')   # alero
                    cuenta['aleros'] += 1
    # Cuartos de maquinas y tanques, donde el techo tiene campo.
    techo = np.flatnonzero((num >= 0) & (n[:, 1] > .9) & (nom == 'terraza'))
    por = collections.defaultdict(list)
    for t in techo[K.query(c[techo][:, [0, 2]])[0] < 170]:
        por[num[t]].append(t)
    for e, T in por.items():
        T = np.array(T)
        y = P[F[T]][:, :, 1].mean(1)
        T = T[y > y.max() - .3]
        todos = np.flatnonzero(num == e)
        lados = todos[np.abs(n[todos, 1]) < .1]
        q = P[F[lados]].reshape(-1, 3)
        if y.max() - q[:, 1].min() < 9 or area[T].sum() < 90:
            continue
        s = np.sqrt(azar.random((60, len(T), 1)))
        v = azar.random((60, len(T), 1))
        cand = ((1 - s) * P[F[T, 0]] + s * (1 - v) * P[F[T, 1]] + s * v * P[F[T, 2]]).reshape(-1, 3)
        orilla = np.vstack([P[F[lados, i]] * (1 - w) + P[F[lados, k]] * w for i, k in ((0, 1), (1, 2), (2, 0)) for w in np.linspace(0, 1, 9)])
        lejos = cKDTree(orilla[:, [0, 2]]).query(cand[:, [0, 2]])[0]
        i = lejos.argmax()
        if lejos[i] < 3.4:
            continue
        g = n[lados[area[lados].argmax()]] * (1, 0, 1)
        g /= np.linalg.norm(g)
        r, y = np.array([-g[2], 0, g[0]]), float(y.max())
        pieles = collections.Counter()
        for t in lados:
            if nom[t] in CLASE and len(CLASE[nom[t]][1]) == 1:
                pieles[fa.DE['0' + CLASE[nom[t]][1]]] += area[t]
        piel = pieles.most_common(1)[0][0] if pieles else 'panete'
        cuarto(Z, cand[i], r, 4.2, 3., y, y + 2.7, piel)
        cuarto(Z, cand[i], r, 4.5, 3.3, y + 2.7, y + 2.85, 'concreto')
        tanque(Z, cand[i] + r * .9, y + 2.85)
        tanque(Z, cand[i] - r * .9, y + 2.85)
        cuenta['cuartos'] += 1
    for banda, mallas in Z.mallas().items():
        guarda(PISTA / f'{banda}.bin', une(lee(PISTA / f'{banda}.bin'), mallas))
    print(dict(cuenta), 'triangulos', 2 * sum(map(len, Z.caras.values())))


def rectangulo(q):
    """Centro, ejes y medidas del rectangulo mas chico que encierra los puntos, y que parte de el llenan."""
    H = ConvexHull(q)
    h, mejor = q[H.vertices], None
    for a, b in zip(h, np.roll(h, -1, 0)):
        t = (b - a) / max(np.linalg.norm(b - a), 1e-9)
        s = np.array([-t[1], t[0]])
        u, v = h @ t, h @ s
        m = np.ptp(u) * np.ptp(v)
        if mejor is None or m < mejor[0]:
            mejor = m, t * (u.min() + u.max()) / 2 + s * (v.min() + v.max()) / 2, t, s, np.ptp(u), np.ptp(v)
    m, c, t, s, a, b = mejor
    if a < b:
        t, s, a, b = s, t, b, a
    return c, t, s, a, b, H.volume / m


def dos_aguas(Z, c, t, s, a, b, y, sube, tela, pared, vuelo=.5):
    """Tejado con caballete a lo largo de t, aleros por los cuatro lados y grueso de lamina."""
    T, S = np.array([t[0], 0, t[1]]), np.array([s[0], 0, s[1]])
    C, cae = np.array([c[0], 0, c[1]]), sube / (b / 2)
    p = lambda u, v, h: C + T * u + S * v + ARRIBA * (y + sube - abs(v) * cae + h)
    A, B = a / 2 + vuelo, b / 2 + vuelo
    largo = np.hypot(B, B * cae)
    for z in (-1, 1):
        n = S * z * sube + ARRIBA * b / 2
        uv = [[0, largo / 2], [A, largo / 2], [A, 0], [0, 0]]
        Z.cara([p(-A, z * B, .1), p(A, z * B, .1), p(A, 0, .1), p(-A, 0, .1)], uv, n, tela, 'medio')
        Z.cara([p(-A, z * B, 0), p(A, z * B, 0), p(A, 0, 0), p(-A, 0, 0)], uv, -n, 'concreto', 'medio')
        Z.cara([p(-A, z * B, 0), p(A, z * B, 0), p(A, z * B, .1), p(-A, z * B, .1)], [[0, .05], [A / 2, .05], [A / 2, 0], [0, 0]], S * z, 'concreto', 'medio')
        for k in (-1, 1):
            Z.cara([p(k * A, z * B, 0), p(k * A, 0, 0), p(k * A, 0, .1), p(k * A, z * B, .1)], [[0, .05], [B / 4, .05], [B / 4, 0], [0, 0]], T * k, 'concreto', 'medio')
    for k in (-1, 1):   # culatas
        e = [C + T * k * a / 2 + S * v + ARRIBA * h for v, h in ((-b / 2, y), (b / 2, y), (0, y + sube))]
        if pared.startswith('f_'):   # la pared lisa que hay entre dos ventanas del dibujo
            uv = [[.418, .95], [.482, .95], [.45, .95 - min(sube / 3, .85)]]
        else:
            uv = [[0, sube / 4], [b / 4, sube / 4], [b / 8, 0]]
        Z.cara([*e, e[2]], [*uv, uv[2]], T * k, pared, 'medio')


def cerros(vias):
    P, F, I, N, nom, num = edificios(True)
    R = hojas(True)
    n, area = normales(P, F)
    eje = np.vstack([np.array(vias[k])[:, 1:4] for k in vias if k not in 'SN'])
    K, Z, cuenta = cKDTree(eje[:, [0, 2]]), Piezas(R), collections.Counter()
    k = num >= 0
    m = num.max() + 1
    lo, hi = np.full((m, 3), 1e9), np.full((m, 3), -1e9)
    np.minimum.at(lo, num[k], P[F[k]].min(1))
    np.maximum.at(hi, num[k], P[F[k]].max(1))
    tabla = json.loads(TABLA.read_text())
    clase, sitio = {}, cKDTree(((lo + hi) / 2)[:, [0, 2]])
    for e in tabla:
        d, j = sitio.query([e['x'], e['z']])
        if d < 1.5 and abs(hi[j, 1] - lo[j, 1] - e['alto']) < 1:
            clase[int(j)] = e['clase']
    visto = collections.Counter(c[:2] for c in clase.values() if c[0] == 'c')
    letras, pesos = list(visto), np.array(list(visto.values()), float)
    CASA = {**fa.CASA, 'cj': 'rojo', 'cg': 'gris', 'cp': 'piedra', 'cm': 'madera'}
    # Tejados: piezas sueltas de teja o eternit.
    techo = np.flatnonzero(np.isin(nom, ['teja', 'eternit']) & ~k)
    ct = P[F[techo]].mean(1)
    arbol = cKDTree(ct[:, [0, 2]])
    avisos = np.vstack([x['p'][x['f']].mean(1) for f in archivos(True) for x in lee(f) if x['k'] == 'rotulos'] or [np.full((1, 3), 1e9)])
    avisos = cKDTree(avisos[:, [0, 2]])   # estos locales ya tienen su letrero
    cambia, quita = collections.defaultdict(list), collections.defaultdict(list)
    triangulos = collections.defaultdict(list)
    for t in np.flatnonzero(k):
        triangulos[num[t]].append(t)
    for e, T in triangulos.items():
        T = np.array(T)
        azar = np.random.default_rng(int(abs(lo[e, 0] * 10)) * 7919 + int(abs(lo[e, 2] * 10)))
        q = clase.get(int(e)) or str(azar.choice(letras, p=pesos / pesos.sum()))
        if q.endswith('t') and avisos.query(P[F[T]].mean(1)[:, [0, 2]])[0].min() < 2.5:
            q = q[:-1]
        base = P[F[T]][:, :, 1].min(1)
        pisos = np.unique(np.round(base, 1))
        pisos = pisos[np.r_[True, np.diff(pisos) > 1]]
        piso = np.searchsorted(pisos, base + .5) - 1
        cuenta[q] += 1
        for t, f in zip(T, piso):
            if q[0] != 'c':
                nuevo, tres = (fa.DE['1' + q[0]], None) if f == 0 else (fa.DE[q[1] + q[0]], f % 3)
            elif f == 0 and q.endswith('t'):
                nuevo, tres = ('f_pb_comercio', 'f_pb_local')[int(e) % 2], None
            else:
                casa = 'colonial' if nom[t].startswith('f_colonial') and int(e) not in clase and q == 'cb' else None
                nuevo, tres = f'f_colonial{min(f, 1)}' if casa else f'f_casa_{CASA[q[:2]]}{min(f, 1)}', None
            cambia[I[t, 0]].append((I[t, 1], nuevo, tres))
        pared = P[F[T]].reshape(-1, 3)
        try:
            c, t_, s, a, b, lleno = rectangulo(np.unique(np.round(pared[:, [0, 2]], 2), axis=0))
        except Exception:
            continue
        d = K.query(c)[0]
        y = hi[e, 1]
        cerca = [i for i in arbol.query_ball_point(c, a) if abs(P[F[techo[i]]][:, 1].min() - y) < .7
                 and abs((ct[i, [0, 2]] - c) @ t_) < a / 2 + .6 and abs((ct[i, [0, 2]] - c) @ s) < b / 2 + .6]
        if lleno < .8 or d > 140 or not cerca or b < 2.4:
            continue
        tela = collections.Counter(nom[techo[i]] for i in cerca).most_common(1)[0][0]
        for i in cerca:
            quita[I[techo[i], 0]].append(I[techo[i], 1])
        T3, S3, C3 = np.array([t_[0], 0, t_[1]]), np.array([s[0], 0, s[1]]), np.array([c[0], 0, c[1]])
        liso = {'cl': 'ladrillo', 'cb': 'panete', 'cg': 'concreto', 'cm': 'corteza'}.get(q[:2], f'f_casa_{CASA[q[:2]]}1' if q[0] == 'c' else fa.DE['0' + q[0]])
        if lleno > .95 and (q[0] != 'c' or len(pisos) > 1 and azar.random() < (.45 if q[:2] in ('cl', 'cg', 'cj') else .18)):   # terraza con antepecho y tanque
            U = [C3 + T3 * i * a / 2 + S3 * j * b / 2 for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
            Z.cara([u + ARRIBA * (y - .02) for u in U], [[0, 0], [a / 4, 0], [a / 4, b / 4], [0, b / 4]], ARRIBA, 'terraza', 'medio')
            for w, v, largo, fuera in ((S3, T3, a, b), (-S3, T3, a, b), (T3, S3, b, a), (-T3, S3, b, a)):
                caja(Z, C3 + w * (fuera / 2 - .14), v, w, largo + .1, .2, y - .02, y + .75, liso if not liso.startswith('f_') else 'panete')
                Z.cara([C3 + w * (fuera / 2 - .14) + v * u * largo / 2 + ARRIBA * h for u, h in ((-1, y - .02), (1, y - .02), (1, y + .75), (-1, y + .75))],
                       [[0, .2], [largo / 4, .2], [largo / 4, 0], [0, 0]], -w, 'panete', 'medio')
            if min(a, b) > 4:
                tanque(Z, C3 + T3 * (a / 2 - 1.3) + S3 * (b / 2 - 1.3), y)
            cuenta['terrazas'] += 1
        else:
            sube = b / 2 * (.42 if tela == 'teja' else .24)
            dos_aguas(Z, c, t_, s, a, b, y - .02, min(sube, 2.6), tela, liso)
            cuenta['tejados'] += 1
        if q.endswith('t') and d < 60:   # marquesina de zinc sobre el anden
            rumbo = eje[K.query(c)[1]][[0, 2]] - c
            w, v, largo, fuera = max(((g * z, h, l, f) for g, h, l, f in ((S3, T3, a, b), (T3, S3, b, a)) for z in (-1, 1)), key=lambda x: x[0][[0, 2]] @ rumbo)
            o, h = C3 + w * fuera / 2, pisos[1] - .05 if len(pisos) > 1 else y - .25
            E = [o - v * largo / 2, o + v * largo / 2]
            L = [E[0] + ARRIBA * h, E[1] + ARRIBA * h, E[1] + w * 1.25 + ARRIBA * (h - .3), E[0] + w * 1.25 + ARRIBA * (h - .3)]
            uv = [[0, 0], [largo / 2, 0], [largo / 2, .65], [0, .65]]
            Z.cara(L, uv, ARRIBA, 'eternit', 'medio')
            Z.cara([x - ARRIBA * .05 for x in L], uv, -ARRIBA, 'eternit', 'medio')
            Z.cara([L[3], L[2], L[2] - ARRIBA * .05, L[3] - ARRIBA * .05], [[0, 0], [largo / 4, 0], [largo / 4, .02], [0, .02]], w, 'concreto', 'medio')
            cuenta['marquesinas'] += 1
    malla, donde = {(f, j): i for i, (f, j, *_) in enumerate(N)}, {x: h for h in 'ba' for x in R[h]}
    piezas = collections.defaultdict(list)
    for (franja, tipo, h, cx, cz), caras in Z.caras.items():
        W = Piezas(R)
        W.caras[franja, tipo, h, cx, cz] = caras
        piezas[f'z-{cx // 4}_{cz // 4}.bin'] += [x for l in W.mallas().values() for x in l]
    sobra = set(piezas) - {f.name for f in archivos(True)}
    assert not sobra, sobra
    for f in archivos(True):
        mallas, nuevas = lee(f), piezas.pop(f.name, [])
        toco = bool(nuevas)
        for j, x in enumerate(mallas):
            i = malla.get((f, j))
            if i in cambia:
                toco, por = True, collections.defaultdict(list)
                for tri, nuevo, tres in cambia[i]:
                    por[nuevo, tres].append(tri)
                for (nuevo, tres), ii in por.items():
                    u, w = np.unique(x['f'][ii], return_inverse=True)
                    uv = x['uv'][u].astype(float).copy()
                    if tres is not None:
                        uv[:, 1] = (2 - tres + uv[:, 1]) / 3
                    nuevas.append(dict(x, k=donde[nuevo], p=x['p'][u], n=x['n'][u], uv=uv, l=np.full(len(u), R[donde[nuevo]].index(nuevo)), f=w.reshape(-1, 3)))
            fuera = [a for a, *_ in cambia.get(i, [])] + quita.get(i, [])
            if fuera:
                toco = True
                x['f'] = np.delete(x['f'], fuera, 0)
        if toco:
            mallas = une([x for x in mallas if len(x['f'])], nuevas)
            for x in mallas:   # sin las puntas que ya nadie usa
                u, w = np.unique(x['f'], return_inverse=True)
                if len(u) < len(x['p']):
                    x.update({c: x[c][u] for c in ('p', 'n', 'uv', 'l')}, f=w.reshape(-1, 3))
            guarda(f, mallas)
    print(dict(cuenta), 'triangulos', 2 * sum(map(len, Z.caras.values())))


if __name__ == '__main__':
    v = json.loads(pathlib.Path(sys.argv[1]).read_text())
    (cerros if 'cerros' in sys.argv[2:] else avenida)(v)
