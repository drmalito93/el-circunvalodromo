"""Aplica a la avenida lo que fotos.py encontro distinto. Va en dos pasos, porque el suelo cambia entre uno y otro.

Uso, desde codigo/ (ver ronda.sh, que hace todo en orden):
  python3 tools/circunvalar/ronda.py quita vias.json corte tabla.json
  VITE_STAGE=circunvalar node tools/circunvalar/corte.mjs corte todo
  python3 tools/circunvalar/ronda.py pone vias.json corte tabla.json [indice.json]
`corte` es lo que escribe corte.mjs con `todo`, o con `cerros` si la tabla es de CAL, VER y CHO. S es la calzada
norte-sur y N la sur-norte.
Los triangulos que se quitan quedan aplastados en su puesto y lo nuevo va al final, para no mover la numeracion de
cerros/cortes.bin. Los choques y los arboles que se quitan si se renumeran alli.
"""
import collections
import gzip
import json
import pathlib
import sys

import numpy as np
from scipy.ndimage import minimum_filter1d
from scipy.spatial import cKDTree

from bordes import CORTES, PISTA, Piezas, Via, alza, baranda, guarda, jersey, lee, muro, suave, tramos
from calle import PASO, cable, fuste
from calle import POSTES as PUESTOS
from mundo import CERROS, archivos, hojas, une

FOTOS = 3   # con menos fotos no se cambia nada
MUROS = {'concreto_muro', 'muro_graf', 'muro_tag', 'ladrillo_tag', 'ladrillo', 'piedra', 'i_mampos', 'mural1', 'mural2', 'cierre'}
GALVANIZADA = {'strada_galv', 'strada_metal'}   # las de los cerros, laminas y postes
QUITA = dict(quita_baranda=({'baranda', 'baranda_vieja'} | GALVANIZADA, 3.2, (1,)), quita_separador=({'amarillo_negro'}, 4.5, (0,)), quita_muro=(MUROS, 4.8, (0, 2)))
ETAPA = {'S': 'norte-sur', 'N': 'sur-norte'}
# Trechos donde la foto y el juego no estan en el mismo nivel (puentes) o el dato se vio malo al revisarlo a ojo.
SALTA = [('S', 9960, 10200), ('N', 9130, 9430)]


def secciones(corte):
    c, V, o = json.loads(pathlib.Path(corte + '.json').read_text()), {}, 0
    b = pathlib.Path(corte + '.bin').read_bytes()
    corta = {v: k for k, v in ETAPA.items()}
    for nombre, filas in c['vias'].items():
        m = (len(filas), c['n'])
        alto = np.frombuffer(b, '<f4', m[0] * m[1], o).reshape(m).astype(float)
        tipo = np.frombuffer(b, 'u1', m[0] * m[1], o + 4 * m[0] * m[1]).reshape(m)
        o += 5 * m[0] * m[1]
        V[corta.get(nombre, nombre)] = Via(filas, alto, tipo, c['ancho'], c['paso'], 2.4 if nombre in corta else 1.9)
    return V


class Avenida:
    def __init__(self, vias, corte, tabla):
        self.V = secciones(corte)
        self.cerros = 'S' not in self.V
        ejes = {k: np.array(v)[:, [1, 3]] for k, v in json.loads(pathlib.Path(vias).read_text()).items()}
        self.T = [t for t in json.loads(pathlib.Path(tabla).read_text())
                  if t['fotos'] >= FOTOS and not any(t['via'] == v and t['a'] > a and t['de'] < b for v, a, b in SALTA)]
        for t in self.T:   # el borde puesto a mano, donde el anden esta al ras y corte.mjs no lo distingue
            if t['regla'] == 'borde':
                v = self.V[t['via']]
                en = (v.s >= t['de']) & (v.s <= t['a'])
                v.borde[t['lado']][en] = np.interp(v.s[en], *zip(*t['d']))
        self.T = [t for t in self.T if t['regla'] != 'borde']
        # Donde pasa otra via no se toca nada: las etapas de los cerros abren alli la avenida.
        ajenas = lambda k: np.vstack([e for j, e in ejes.items() if j != k and (self.cerros or j not in 'SN')])
        self.libre = {k: cKDTree(ajenas(k)).query(np.c_[v.x, v.z])[0] > 16 for k, v in self.V.items()}

    def de(self, *reglas):
        return [t for t in self.T if t['regla'] in reglas]

    def filas(self, t, minimo=6):
        v = self.V[t['via']]
        return tramos(v.s, np.isfinite(v.borde[t['lado']]) & self.libre[t['via']], t['de'], t['a'], minimo)

    def lugar(self, t, x, z):
        """Los puntos que estan en el trecho, y su distancia al borde de la calzada."""
        v = self.V[t['via']]
        s, q, i = v.lugar(x, z)
        e = v.borde[t['lado']]
        with np.errstate(invalid='ignore'):
            d = q * (1 if t['lado'] == 'D' else -1) - e[i]
            en = (s > t['de']) & (s < t['a']) & self.libre[t['via']][i] & np.isfinite(d)
        return en, np.where(en, d, 99), v.y[i]


def lee_tabla(A, nombre, columnas):
    return np.frombuffer(gzip.decompress(((CERROS if A.cerros else PISTA) / nombre).read_bytes()), '<i4').reshape(columnas, -1).T.copy()


def deja(A, nombre, T, pasa):
    """Guarda las filas que pasan y, si son de la avenida, corrige sus numeros en cortes.bin."""
    datos = gzip.compress(T[pasa].astype('<i4').T.tobytes(), 9, mtime=0)
    if A.cerros:
        (CERROS / nombre).write_bytes(datos)
        return
    cortes = json.loads(gzip.decompress(CORTES.read_bytes()))
    k = nombre[:-4]
    cortes[k] = np.flatnonzero(np.isin(np.flatnonzero(pasa), cortes[k])).tolist()
    CORTES.write_bytes(gzip.compress(json.dumps(cortes, separators=(',', ':')).encode(), 9, mtime=0))
    (PISTA / nombre).write_bytes(datos)


def talud(d, alto, pie):
    """Altura maxima del suelo a d metros del borde cuando ya no hay muro que lo sostenga. pie: donde estaba el muro."""
    return np.minimum(alto, .08 + np.maximum(d - pie, 0) * .75)


def pies(A):
    """Distancia al borde del muro que se va a quitar en cada trecho."""
    out, R = {}, hojas(A.cerros)['a']
    for ruta in archivos(A.cerros):
        for m in lee(ruta):
            if m['k'] != 'a' or m['t'] != 'medio' or m['r']:
                continue
            cen, es = m['p'][m['f']].mean(1), np.isin(np.array(R)[m['l'][m['f'][:, 0]]], list(MUROS))
            for j, t in enumerate(A.de('quita_muro')):
                en, d, y = A.lugar(t, cen[:, 0], cen[:, 2])
                q = en & es & (d > -.6) & (d < 4.8) & (np.abs(cen[:, 1] - y) < 6)
                out.setdefault(j, []).extend(d[q].tolist())
    for j, t in enumerate(A.de('quita_muro')):
        t['pie'] = float(np.median(out[j])) + .15 if out.get(j) else .3


def quita(A):
    pies(A)
    R, ido, cuenta = hojas(A.cerros), [], collections.Counter()
    nombres = {k: np.array(R[k]) for k in 'ab'}
    for ruta in archivos(A.cerros):
        mallas, toco = lee(ruta), False
        for m in mallas:
            if m['r'] or m['k'] not in nombres or m['t'] not in ('suelo', 'medio', 'cerca'):
                continue
            cen, piel = m['p'][m['f']].mean(1), nombres[m['k']][m['l'][m['f'][:, 0]]]
            fuera = np.zeros(len(cen), bool)
            if m['t'] != 'suelo':
                for t in A.de('quita_obra'):   # todo lo construido entre dos distancias al borde
                    en, d, y = A.lugar(t, cen[:, 0], cen[:, 2])
                    fuera |= en & (d > t['d']) & (d < t['d'] + t['ancho']) & (np.abs(cen[:, 1] - y) < 6) & ~np.isin(piel, ['corteza', 'corteza_clara'])
            for t in A.de(*QUITA):
                cosas, ancho, _ = QUITA[t['regla']]
                if m['t'] == 'suelo' and m['k'] == 'b':
                    if t['regla'] == 'quita_muro':   # el remate acostado del muro
                        en, d, y = A.lugar(t, cen[:, 0], cen[:, 2])
                        fuera |= en & (piel == 'concreto') & (d > -.3) & (d < 4.8) & (cen[:, 1] - y > .3) & (cen[:, 1] - y < 6)
                    continue
                if m['t'] == 'suelo':
                    if t['regla'] != 'quita_muro' or 'd' in t:
                        continue
                    en, d, y = A.lugar(t, m['p'][:, 0], m['p'][:, 2])
                    verde = np.isin(nombres[m['k']][m['l']], ['bosque', 'pasto', 'prado', 'tierra'])
                    alto = m['p'][:, 1] - y
                    q = en & verde & (d > 0) & (d < 12) & (alto > talud(d, 99, t['pie'])) & (alto < 9)
                    m['p'][q, 1] = y[q] + talud(d[q], alto[q], t['pie'])
                    cuenta['puntas de terreno bajadas'] += int(q.sum())
                    toco |= bool(q.any())
                    continue
                en, d, y = A.lugar(t, cen[:, 0], cen[:, 2])
                es = np.isin(piel, list(cosas if m['t'] == 'medio' else cosas & GALVANIZADA))
                q = en & es & (d > -.6) & (d < ancho) & (np.abs(cen[:, 1] - y) < 6)
                if t['regla'] == 'quita_muro' and m['t'] == 'medio' and m['k'] == 'b':   # el remate de concreto
                    q |= en & (piel == 'concreto') & (d > -.3) & (d < ancho) & (cen[:, 1] - y > .3) & (cen[:, 1] - y < 6)
                fuera |= q
                cuenta[t['regla']] += int(q.sum())
            if fuera.any():
                ido.append(cen[fuera])
                m['f'][fuera] = m['f'][fuera][:, :1]
                toco = True
        if toco:
            guarda(ruta, mallas)
    # Los postes de las barandas que se fueron.
    ido = np.vstack(ido + [np.zeros((1, 3))])
    K = cKDTree(ido[:, [0, 2]])
    for ruta in archivos(A.cerros):
        mallas, toco = lee(ruta), False
        for m in mallas:
            if m['t'] != 'cerca' or m['k'] not in nombres or m['r']:
                continue
            cen, piel = m['p'][m['f']].mean(1), nombres[m['k']][m['l'][m['f'][:, 0]]]
            q = np.isin(piel, ['concreto', 'baranda_vieja', 'amarillo_negro'])
            zona = np.zeros(len(cen), bool)
            for t in A.de('quita_baranda'):
                en, d, y = A.lugar(t, cen[:, 0], cen[:, 2])
                zona |= en & (d < 3.4) & (np.abs(cen[:, 1] - y) < 1.6)
            pilares = np.zeros(len(cen), bool)
            for t in A.de('quita_muro'):
                en, d, y = A.lugar(t, cen[:, 0], cen[:, 2])
                pilares |= en & (d > -.6) & (d < 4.8) & (np.abs(cen[:, 1] - y) < 4)
            zona |= pilares & (K.query(cen[:, [0, 2]])[0] < .8)
            q &= zona & (K.query(cen[:, [0, 2]])[0] < 2.3)
            if q.any():
                m['f'][q] = m['f'][q][:, :1]
                cuenta['postes'] += int(q.sum())
                toco = True
        if toco:
            guarda(ruta, mallas)
    T = lee_tabla(A, 'choques.bin', 8)
    pasa = np.ones(len(T), bool)
    x, z = (T[:, 0] + T[:, 2]) / 200, (T[:, 1] + T[:, 3]) / 200
    for t in A.de(*QUITA):
        _, ancho, clases = QUITA[t['regla']]
        en, d, y = A.lugar(t, x, z)
        pasa &= ~(en & np.isin(T[:, 6], clases) & (d > -.6) & (d < ancho) & (np.abs(T[:, 4] / 100 + 2000 - y) < 6))
    for t in A.de('quita_obra'):
        en, d, y = A.lugar(t, x, z)
        pasa &= ~(en & (T[:, 6] != 3) & (d > t['d']) & (d < t['d'] + t['ancho']) & (np.abs(T[:, 4] / 100 + 2000 - y) < 6))
    cuenta['choques'] = int((~pasa).sum())
    deja(A, 'choques.bin', T, pasa)
    G = lee_tabla(A, 'arboles.bin', 6)
    for t in A.de('quita_muro'):
        if 'd' not in t:
            en, d, y = A.lugar(t, G[:, 0] / 10, G[:, 1] / 10)
            alto = G[:, 2] / 20 + 2000 - y
            q = en & (d > 0) & (d < 12) & (alto > talud(d, 99, t['pie'])) & (alto < 9)
            G[q, 2] = np.round((y[q] + talud(d[q], alto[q], t['pie']) - 2000) * 20)
    deja(A, 'arboles.bin', G, np.ones(len(G), bool))
    print(dict(cuenta))


def reja(Z, P, n, s, alto):
    """Reja de tubos, con postes cada 4 m."""
    Z.cinta(alza(P, .05), alza(P, alto), s / 2, 0, 1, n, 'reja_negra', 'cerca')
    for i in range(0, len(P) - 1, 2):
        t = P[i + 1] - P[i]
        Z.caja(P[i][[0, 2]], t[[0, 2]] / np.hypot(t[0], t[2]), .07, .07, P[i][1] - .2, P[i][1] + alto + .04, 'paleta')
    Z.choque(P, alto, 1)


def cerca(Z, P, n, s, alto):
    """Cerca de potrero, la de las vias del campo: estacones de madera y cuatro cuerdas de alambre."""
    for i in range(len(P) - 1):
        t = P[i + 1] - P[i]
        Z.caja(P[i][[0, 2]], t[[0, 2]] / np.hypot(t[0], t[2]), .1, .1, P[i][1] - .3, P[i][1] + alto, 'corteza_clara')
    for y in np.linspace(.3, alto - .08, 4):
        for lado in (n, -n):   # cara y dorso
            Z.cinta(alza(P, y - .008), alza(P, y + .008), s / 2, 0, .01, lado, 'paleta', 'cerca')
    Z.choque(P, alto, 1)


def franja(Z, v, ii, lado, d, ancho, piel, azar):
    """Suelo nuevo pegado al terreno. Se corta donde hay un muro, un escalon alto o calzada."""
    e = suave(v.borde[lado][ii]) + d
    pasos = np.arange(0, ancho + .01, .5)
    k = np.array([[int(round(((x + q) * (1 if lado == 'D' else -1) + v.ancho) / v.paso)) for q in pasos] for x in e])
    k = np.clip(k, 2, v.alto.shape[1] - 3)
    y = np.max([v.alto[ii[:, None], k + j] for j in (-2, 0, 2)], 0)
    malo = (v.tipo[ii[:, None], k] == 2) | (np.abs(np.diff(y, axis=1, prepend=y[:, :1])) > .75)
    llega = np.where(malo.any(1), np.maximum(malo.argmax(1) - 1, 0), len(pasos) - 1) * .5
    llega = suave(minimum_filter1d(llega, 3), 3)
    if piel == 'prado':   # orilla irregular
        llega = llega * (1 - .3 * np.abs(np.interp(np.arange(len(ii)), np.arange(0, len(ii) + 3, 3), azar.random(len(np.arange(0, len(ii) + 3, 3))))))
    total = 0
    for jj in tramos(v.s[ii], llega > .6, -1e9, 1e9, 4):
        nc = max(2, int(np.ceil(llega[jj].max() / .8)) + 1)
        lineas = []
        for c in np.linspace(0, 1, nc):
            q = e[jj] + llega[jj] * c
            x, z = v.pone(ii[jj], q, lado)
            h = np.max([v.suelo(ii[jj], q + u, lado) for u in (-.25, 0, .25)], 0)
            lineas.append((np.c_[x, h + (.045 if 0 < c < 1 else .03), z], llega[jj] * c))
        esc = 7 if piel == 'prado' else 3
        for (P, a), (Q, b) in zip(lineas, lineas[1:]):
            Z.cinta(P, Q, v.s[ii[jj]] / esc, a / esc, b / esc, [0, 1, 0], piel, 'suelo')
        for (P, _), (Q, _) in ((lineas[0], lineas[1]), (lineas[-1], lineas[-2])):   # canto, para que no flote
            Z.cinta(alza(P, -.16), P, v.s[ii[jj]] / 4, 0, .04, P - Q, 'prado' if piel == 'prado' else 'concreto', 'suelo')
        total += v.s[ii[jj[-1]]] - v.s[ii[jj[0]]]
    return total


def postes(Z, A, objetos, estorbo, puestos, troncos):
    """Postes de luz donde Mapillary los ubico, con cables entre los que siguen."""
    azar, nuevos, vanos = np.random.default_rng(29), [], 0
    p = np.array([o[1:] for o in objetos if o[0] == 'object--support--utility-pole'])
    for via, v in A.V.items():
        if via == 'CHO':   # ya trae los suyos, medidos
            continue
        s, q, i = v.lugar(p[:, 0], p[:, 1])
        for lado, signo in (('I', -1), ('D', 1)):
            e = v.borde[lado][i]
            with np.errstate(invalid='ignore'):
                en = np.isfinite(s) & (q * signo > e - .8) & (q * signo < e + 6) & A.libre[via][i]
            for v2, l2, a, b in PUESTOS:   # tablas de calle.py: alli N y S van al reves
                if {'N': 'S', 'S': 'N'}[v2] == via and l2 == lado:
                    en &= ~((s > a - 25) & (s < b + 25))
            previo, ultimo = None, -1e9
            for j in np.flatnonzero(en)[np.argsort(s[en])]:
                if s[j] - ultimo < 14:
                    continue
                k, hecho = i[j], None
                for d in (max(q[j] * signo, e[j] + .6), e[j] + .8, e[j] + 1.4, e[j] + 2.2):
                    x, z = v.pone(k, d, lado)
                    f = int(round((d * signo + v.ancho) / v.paso))
                    if v.tipo[k, f] == 2 or estorbo.query([x, z])[0] < .5 or troncos.query([x, z])[0] < 1.2 or puestos.query([x, z])[0] < 9:
                        continue
                    if not A.cerros and A.V['N' if via == 'S' else 'S'].arbol.query([x, z])[0] < 5.2:
                        continue
                    hecho = d, float(x), float(z)
                    break
                if not hecho:
                    continue
                d, x, z = hecho
                y, alto = float(v.suelo(np.array([k]), d, lado)[0]), 10.5 + azar.uniform(-.5, .6)
                fuste(Z, x, z, y - .3, y + alto, .19, .115)
                n = np.array([np.cos(v.h[k]), np.sin(v.h[k])])
                Z.caja((x, z), n, 1.9, .11, y + alto - .75, y + alto - .62)
                nuevos.append([round(x * 100), round(z * 100), 18, 0, round((y - 2000) * 100) - 20, round((y - 1992) * 100), 3, 0])
                C = np.array([x, y + alto, z])
                if previo is not None and np.linalg.norm(C - previo[0]) < 58:
                    C0, n0 = previo
                    for u in (-.85, 0, .85):
                        cable(Z, C0 + [n0[0] * u, -.56, n0[1] * u], C + [n[0] * u, -.56, n[1] * u], .55, .028)
                    cable(Z, C0 - [0, 3.4, 0], C - [0, 3.4, 0], .8, .04)
                    vanos += 1
                previo, ultimo = (C, n), s[j]
    print('postes', len(nuevos), 'vanos', vanos)
    return nuevos


def menudos(Z, A, objetos, estorbo):
    """Canecas y tapas de alcantarilla."""
    n = collections.Counter()
    for via, v in A.V.items():
        for nombre, x, z in objetos:
            if nombre not in ('object--trash-can', 'object--manhole'):
                continue
            s, q, i = (a[0] for a in v.lugar(np.array([x]), np.array([z])))
            if not np.isfinite(s) or not A.libre[via][i]:
                continue
            lado = 'D' if q > 0 else 'I'
            e, d = v.borde[lado][i], abs(q)
            if not np.isfinite(e):
                continue
            k = int(round((q + v.ancho) / v.paso))
            if nombre.endswith('can'):
                d = np.clip(d, e + .55, 14)
                if d > e + 4:
                    continue
                x, z = v.pone(i, d, lado)
                if v.tipo[i, int(round((d * (1 if lado == 'D' else -1) + v.ancho) / v.paso))] == 2 or estorbo.query([x, z])[0] < .6:
                    continue
                y = float(v.suelo(np.array([i]), d, lado)[0])
                fuste(Z, x, z, y - .05, y + .12, .05, .05, 'baranda', 6)
                fuste(Z, x, z, y + .12, y + .85, .2, .24, 'baranda', 8)
                Z.caja((x, z), (1, 0), .36, .36, y + .85, y + .89, 'baranda')
                n['canecas'] += 1
            elif d < e - .5 and v.tipo[i, k] == 2:
                y = float(v.suelo(np.array([i]), d, lado)[0]) + .018
                t = np.linspace(0, 2 * np.pi, 9)
                borde = np.c_[x + .33 * np.cos(t), np.full(9, y), z + .33 * np.sin(t)]
                for a in (0, 2, 4, 6):
                    Z.cara([[x, y, z], borde[a], borde[a + 1], borde[a + 2]], [[.5, .5], [.55, .5], [.55, .55], [.5, .55]], [0, 1, 0], 'concreto_muro', 'cerca')   # no es suelo: el carro pasa por el asfalto
                n['tapas'] += 1
    print(dict(n))


def pone(A, indice):
    Z, azar, cuenta = Piezas(hojas(A.cerros)), np.random.default_rng(93), collections.Counter()

    def linea(t, d):
        v, lado = A.V[t['via']], t['lado']
        for ii in A.filas(t):
            q = suave(v.borde[lado][ii]) + d
            bien = np.array([v.tipo[i, int(round((x * (1 if lado == 'D' else -1) + v.ancho) / v.paso))] != 2 or 'firme' in t for i, x in zip(ii, q)])
            for jj in tramos(v.s[ii], bien, -1e9, 1e9, 6):
                x, z = v.pone(ii[jj], q[jj], lado)
                P = np.c_[x, suave(v.suelo(ii[jj], q[jj], lado), 3), z]
                x, z = v.pone(ii[jj], q[jj] - 1, lado)
                n = np.c_[x, P[:, 1], z] - P
                yield P, n / np.linalg.norm(n, axis=1)[:, None], v.s[ii[jj]]
    for t in A.T:
        r, m = t['regla'], 0
        if r in ('pasto', 'anden') and t['d'] < 3:
            for ii in A.filas(t):
                m += franja(Z, A.V[t['via']], ii, t['lado'], max(t['d'], .12), min(t['ancho'], 6 if r == 'pasto' else 1.4 if A.cerros else 2.6)   # en los cerros, lo gris de la orilla es la cuneta
               , 'prado' if r == 'pasto' else 'concreto_muro' if A.cerros else 'anden', azar)
        elif r == 'pone_baranda':
            for P, n, s in linea(t, np.clip(t['d'], .45, 2.6)):
                baranda(Z, P, n, s, 'baranda' if A.cerros else 'baranda_vieja')
                m += np.ptp(s)
        elif r == 'pone_separador':
            for P, n, s in linea(t, max(t['d'], .42)):
                jersey(Z, P, n, s)
                m += np.ptp(s)
        elif r == 'pone_muro' or r == 'quita_muro' and 'alto' in t:
            for P, n, s in linea(t, np.clip(t['d'], .5, 9)):
                muro(Z, P, n, s, float(np.clip(t['alto'], 1.8 if r == 'quita_muro' else .6, t.get('tope', 3))), t['piel'])
                m += np.ptp(s)
        elif r == 'pone_reja':
            for P, n, s in linea(t, np.clip(t['d'], .6, 6)):
                if t['via'] in ('VER', 'CHO'):
                    cerca(Z, P, n, s, float(np.clip(t['alto'], 1.1, 1.4)))
                else:
                    reja(Z, P, n, s, float(np.clip(t['alto'], 1.1, 2.5)))
                m += np.ptp(s)
        cuenta[r] += round(m)
    print('metros puestos', {k: n for k, n in cuenta.items() if n})
    T, G = lee_tabla(A, 'choques.bin', 8), lee_tabla(A, 'arboles.bin', 6)
    poste, Q = T[:, 6] == 3, T[:, :4] / 100
    nuevos = np.array(Z.choques).reshape(-1, 8)
    puntos = [Q[poste][:, :2]] + [(q[:, :2] + (q[:, 2:4] - q[:, :2]) * u) for q in (Q[~poste], nuevos[:, :4]) for u in (0, .25, .5, .75, 1)]
    if indice:
        objetos, estorbo = json.loads(pathlib.Path(indice).read_text())['objetos'], cKDTree(np.vstack(puntos))
        palos = postes(Z, A, objetos, estorbo, cKDTree(puntos[0]), cKDTree(G[G[:, 5] < 32][:, :2] / 10))
        menudos(Z, A, objetos, estorbo)
    nuevos[:, 4:6] -= 2000
    nuevos[:, :6] = np.round(nuevos[:, :6] * 100)
    T = np.vstack([T, nuevos.astype(int)] + ([np.array(palos)] if indice and palos else []))
    deja(A, 'choques.bin', T, np.ones(len(T), bool))
    # Nada de matas sobre el pasto cortado, el anden y lo nuevo.
    pasa, mata = np.ones(len(G), bool), G[:, 5] > 31
    for t in A.T:
        hasta = {'pasto': t.get('d', 0) + t.get('ancho', 0), 'anden': t.get('d', 0) + 2.6}.get(t['regla'], np.clip(t['d'], .45, 9) + .8 if 'd' in t else -9)
        en, d, _ = A.lugar(t, G[:, 0] / 10, G[:, 1] / 10)
        pasa &= ~(en & mata & (d > -1) & (d < min(hasta, 6.5)))
        if t['regla'] not in ('pasto', 'anden') and 'd' in t:   # ni troncos dentro de un muro o una baranda
            pasa &= ~(en & (np.abs(d - np.clip(t['d'], .45, 9)) < .6))
    print('matas y arboles fuera', int((~pasa & mata).sum()), int((~pasa & ~mata).sum()))
    deja(A, 'arboles.bin', G, pasa)
    if not A.cerros:
        for nombre, mallas in Z.mallas().items():
            guarda(PISTA / (nombre + '.bin'), une(lee(PISTA / (nombre + '.bin')), mallas))
        return
    losas = collections.defaultdict(dict)   # losas de 1024 m
    for k, caras in Z.caras.items():
        losas[f'z-{k[3] // 4}_{k[4] // 4}.bin'][k] = caras
    for nombre, caras in losas.items():
        if not (CERROS / nombre).exists():
            print('sin losa', nombre)
            continue
        Z.caras = caras
        guarda(CERROS / nombre, une(lee(CERROS / nombre), [m for l in Z.mallas().values() for m in l]))


if __name__ == '__main__':
    paso, vias, corte, tabla = sys.argv[1:5]
    A = Avenida(vias, corte, tabla)
    quita(A) if paso == 'quita' else pone(A, sys.argv[5] if len(sys.argv) > 5 else None)
