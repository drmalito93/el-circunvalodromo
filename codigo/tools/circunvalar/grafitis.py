"""Pone los grafitis y murales donde las fotos los muestran.

Uso, desde codigo/, con el corte de corte.mjs (`todo` para la avenida, `cerros` para La Calera):
  python3 tools/circunvalar/grafitis.py vias.json corte
  python3 tools/circunvalar/grafitis.py vias.json corte cerros
En cada trecho, el muro que ya existe cambia de pintura. Donde falta el muro, se levanta. Correr una sola vez.
"""
import collections
import json
import pathlib
import re
import sys

import numpy as np
from PIL import Image

import grafitis_tex as gt
from bordes import JS, PISTA, Piezas, alza, guarda, lee, suave, tramos
from mundo import CERROS, archivos, hojas, une
from ronda import MUROS, Avenida, deja, lee_tabla

LARGO = 16
ESTILOS = dict(color=('graf_muro', 0), negro=('graf_muro', 1), plata=('graf_muro', 2), monte=('graf_arte', 0), afiches=('graf_arte', 1), tabique=('graf_arte', 2),
               verde=('graf_otro', 0), rosa=('graf_otro', 1), pintado=('graf_otro', 2))
ESPALDA = dict(tabique='ladrillo', afiches='ladrillo', pintado='ladrillo')
# via, lado, de, a, distancia al borde, alto y estilo. Medido en las fotos y escogido a ojo.
TRECHOS = [
    ('N', 'D', 604, 692, 2.4, 2.4, 'color'), ('N', 'D', 1664, 1712, 3.1, 1.9, 'plata'),
    ('N', 'D', 2068, 2112, 2.2, 2.6, 'verde'), ('N', 'D', 2112, 2200, 1.9, 1.2, 'plata'), ('N', 'D', 2226, 2284, 1.4, 2.3, 'monte'),
    ('N', 'D', 2438, 2524, 3.9, 2.3, 'color'), ('N', 'I', 3630, 3712, 1.7, 2.4, 'negro'), ('N', 'I', 3712, 3770, 2.0, 3.6, 'rosa'),
    ('N', 'D', 3706, 3752, 1.7, 2.5, 'negro'), ('N', 'D', 3760, 3842, 1.9, 2.4, 'verde'), ('N', 'D', 3850, 3922, 2.1, 2.2, 'plata'),
    ('N', 'I', 3862, 3902, 1.5, 2.9, 'negro'), ('N', 'D', 7108, 7180, 2.0, 2.6, 'plata'), ('N', 'D', 7180, 7252, 2.0, 2.6, 'pintado'),
    ('S', 'D', 3500, 3534, 5.8, 2.6, 'tabique'), ('S', 'D', 3408, 3472, 5.8, 2.6, 'tabique'), ('S', 'D', 3620, 3668, 6.6, 2.4, 'tabique'), ('S', 'I', 4506, 4556, 1.6, 2.8, 'plata'),
    ('S', 'I', 4556, 4600, 1.6, 2.8, 'rosa'), ('S', 'D', 5068, 5100, 2.7, 3.0, 'verde'), ('S', 'D', 5100, 5132, 2.7, 3.0, 'negro'),
    ('S', 'D', 5140, 5194, 2.6, 2.8, 'tabique'), ('S', 'D', 5194, 5214, 2.5, 3.0, 'afiches'), ('S', 'D', 5228, 5252, 3.9, 2.4, 'color'),
    ('S', 'I', 6938, 6972, .9, 1.5, 'afiches'), ('S', 'I', 11866, 12060, 6, 3.4, 'negro', 8), ('S', 'D', 11866, 11930, 1, 2.8, 'negro'),
    ('CAL', 'D', 54, 100, 1.5, 4.2, 'tabique'), ('CAL', 'I', 262, 333, 1.8, 2.4, 'color'), ('CAL', 'D', 812, 868, .9, 4.2, 'plata'),
    ('CAL', 'I', 335, 420, .7, 2.4, 'pintado'), ('CAL', 'I', 420, 505, .7, 2.4, 'verde'),
]
SIRVE = MUROS | {'i_egmuro', *(e[0] for e in ESTILOS.values())}


def tira(estilo, h):
    """v dentro de la tira: h entre 0 (piso) y 1 (remate)."""
    return 1 - (ESTILOS[estilo][1] + .008 + .984 * np.clip(h, 0, 1)) * (gt.L // 3) / gt.L   # v crece hacia abajo


def pinta(viejas):
    """Agrega las dos capas al final de la hoja a."""
    texto, R = JS.read_text('utf8'), hojas()
    R['a'] += [n for n in dict.fromkeys(e[0] for e in ESTILOS.values()) if n not in R['a']]
    assert len(R['a']) <= 48   # desde ahi siguen las capas de los cerros
    pagina = PISTA / ('a%d.webp' % (viejas // 16))
    base, hoja = viejas // 16 * 16, Image.open(pagina).convert('RGB')
    grande = Image.new('RGB', (4096, -(-(len(R['a']) - base) // 4) * 1024))
    grande.paste(hoja, (0, 0))
    for n, im in gt.capas().items():
        i = R['a'].index(n) - base
        grande.paste(im, (i % 4 * 1024, i // 4 * 1024))
    grande.save(pagina, quality=86, method=5)
    JS.write_text(re.sub(r'export const sheets=\{.*\}\n', lambda _: 'export const sheets=' + json.dumps(R, separators=(',', ':')) + '\n', texto), 'utf8')


def sitio(v, P):
    """Como Via.lugar, pero sigue contando metros donde se acaba la via."""
    d, i = v.arbol.query(P[:, [0, 2]])
    dx, dz, c, s = P[:, 0] - v.x[i], P[:, 2] - v.z[i], np.cos(v.h[i]), np.sin(v.h[i])
    return np.where(d < 45, v.s[i] + dx * s - dz * c, np.nan), dx * c + dz * s, i


def derecha(m, nombres):
    """Los grafitis que quedaron de cabeza (mostraban la parte lisa) o al espejo. Vertices nuevos, misma numeracion."""
    k = np.flatnonzero(np.isin(np.array(nombres)[m['l'][m['f'][:, 0]]], ['muro_tag', 'ladrillo_tag']))
    q, w = m['p'][m['f'][k]], m['uv'][m['f'][k]]
    n = np.cross(q[:, 1] - q[:, 0], q[:, 2] - q[:, 0])
    largo = np.linalg.norm(n, axis=1)
    bien = (largo > 1e-3) & (np.abs(n[:, 1]) < .3 * largo)
    k, q, w, n = k[bien], q[bien], w[bien], n[bien] / largo[bien][:, None]
    if not len(k):
        return 0
    der = np.c_[n[:, 2], np.zeros(len(n)), -n[:, 0]]   # la derecha de quien mira el muro
    der /= np.linalg.norm(der, axis=1)[:, None]
    X = np.stack([((q - q[:, :1]) * der[:, None]).sum(2), q[:, :, 1] - q[:, :1, 1], np.ones(q.shape[:2])], 2)
    G = np.linalg.solve(X, w)   # filas: por metro a la derecha, por metro hacia arriba
    espejo, cabeza = G[:, 0, 0] < -1e-3, G[:, 1, 1] > 1e-3
    tope = np.ceil(m['uv'].max(0))
    w = np.stack([np.where(espejo[:, None], tope[0] - w[:, :, 0], w[:, :, 0]), np.where(cabeza[:, None], tope[1] - w[:, :, 1], w[:, :, 1])], 2)
    z = espejo | cabeza
    n0, f = len(m['p']), m['f'][k[z]].ravel()
    for c in ('p', 'n', 'l'):
        m[c] = np.concatenate([m[c], m[c][f]])
    m['uv'] = np.vstack([m['uv'], w[z].reshape(-1, 2)])
    m['f'][k[z]] = np.arange(n0, n0 + len(f)).reshape(-1, 3)
    return int(z.sum())


def principal(vias, corte, cerros):
    if not cerros:
        R = hojas()['a']
        pinta(min(R.index(n) if n in R else len(R) for n in ('graf_muro',)))
    vacia = pathlib.Path(corte + '.vacia.json')
    vacia.write_text('[]')
    A, R = Avenida(vias, corte, vacia), hojas(cerros)
    T = [dict(via=v, lado=l, de=a, a=b, d=d, alto=h, estilo=e, cerca=(c or [2.6])[0], hay=set()) for v, l, a, b, d, h, e, *c in TRECHOS if v in A.V]
    cuenta = collections.Counter()

    def u(t, s):
        return (t['a'] + 2 - s if t['lado'] == 'D' else s - t['de'] + 2) / LARGO

    for ruta in archivos(cerros):
        M = lee(ruta)
        toco = 0 if cerros else sum(derecha(m, R['a']) for m in M if m['k'] == 'a' and m['t'] == 'medio')
        cuenta['triangulos enderezados'] += toco
        for m in M:
            if m['t'] != 'medio' or m['k'] not in 'ab' or m['r']:
                continue
            nombre = np.array(R[m['k']])[m['l'][m['f'][:, 0]]]
            q, cen = m['p'][m['f']], m['p'][m['f']].mean(1)
            nn = np.cross(q[:, 1] - q[:, 0], q[:, 2] - q[:, 0])
            largo = np.linalg.norm(nn, axis=1)
            para = np.isin(nombre, list(SIRVE)) & (np.abs(nn[:, 1]) < .3 * np.maximum(largo, 1e-9)) & (largo > 1e-4)
            for t in T:
                v = A.V[t['via']]
                s, e, i = sitio(v, cen)
                lado, borde = 1 if t['lado'] == 'D' else -1, np.nan_to_num(v.borde[t['lado']], nan=3.4)
                with np.errstate(invalid='ignore'):
                    en, d, y = (s > t['de']) & (s < t['a']), e * lado - borde[i], v.y[i]
                fuera = np.c_[np.cos(v.h[i]), np.sin(v.h[i])] * lado
                mira = -(nn[:, [0, 2]] * fuera).sum(1) / np.maximum(largo, 1e-9)
                # Las dos caras: si una queda con la textura vieja, dorso.py la toma por una pieza suelta y la voltea.
                k = np.flatnonzero(para & en & (np.abs(d - t['d']) < t['cerca']) & (np.abs(mira) > .3) & (np.abs(cen[:, 1] - y) < 7))
                if not len(k):
                    continue
                P = q[k].reshape(-1, 3)
                s, e, i = sitio(v, P)
                bien = np.isfinite(s).reshape(-1, 3).all(1)
                k, (P, s, e, i) = k[bien], (x[np.repeat(bien, 3)] for x in (P, s, e, i))
                if not len(k):
                    continue
                piso = v.suelo(i, e * lado - .7, t['lado'])   # el suelo justo delante del muro
                h = P[:, 1] - piso
                tope = float(np.clip(np.percentile(h, 95), .6 * t['alto'], 4.2))
                # Vertices nuevos: la numeracion de los triangulos no cambia.
                n0 = len(m['p'])
                capa = A_capa[ESTILOS[t['estilo']][0]]
                if m['k'] != 'a':
                    continue
                m['f'][k] = np.arange(n0, n0 + 3 * len(k)).reshape(-1, 3)
                m['p'] = np.vstack([m['p'], P])
                m['n'] = np.vstack([m['n'], np.repeat(np.round(nn[k] / largo[k][:, None] * 127), 3, 0).astype(m['n'].dtype)])
                m['uv'] = np.vstack([m['uv'], np.c_[np.where(np.repeat(mira[k] < 0, 3), 64 - np.maximum(u(t, s), 0), np.maximum(u(t, s), 0)), tira(t['estilo'], h / tope)]])
                m['l'] = np.r_[m['l'], np.full(3 * len(k), capa, m['l'].dtype)]
                para[k] = False
                for a, b in zip(s.reshape(-1, 3).min(1), s.reshape(-1, 3).max(1)):
                    t['hay'].update(range(int(a // 2), int(b // 2) + 1))
                cuenta['triangulos pintados'] += len(k)
                toco = True
        if toco:
            guarda(ruta, M)

    Z = Piezas(R)
    for t in () if cerros else [t for t in T if t['de'] != 11866]:   # en los cerros y en Egipto solo se pinta lo que hay
        v, lado = A.V[t['via']], t['lado']
        libre = np.array([int(x // 2) not in t['hay'] for x in v.s]) & np.isfinite(v.borde[lado])
        for ii in tramos(v.s, libre, t['de'], t['a'], 5):
            q = suave(v.borde[lado][ii]) + t['d']
            bien = np.array([v.tipo[i, int(round((x * (1 if lado == 'D' else -1) + v.ancho) / v.paso))] != 2 for i, x in zip(ii, q)])
            for jj in tramos(v.s[ii], bien, -1e9, 1e9, 5):
                i, e = ii[jj], q[jj]
                x, z = v.pone(i, e, lado)
                P = np.c_[x, np.maximum(suave(v.suelo(i, e - .3, lado), 3), suave(v.y[i], 3) - .2), z]
                x, z = v.pone(i, e - 1, lado)
                n = np.c_[x, P[:, 1], z] - P
                n /= np.linalg.norm(n, axis=1)[:, None]
                levanta(Z, P, n, v.s[i], u(t, v.s[i]), t)
                t.setdefault('puesto', []).append((v.s[i[0]], v.s[i[-1]]))
                cuenta['metros de muro nuevo'] += round(float(np.ptp(v.s[i])))
        print(t['via'], t['lado'], t['de'], t['a'], t['estilo'], 'pintado', len(t['hay']) * 2, 'm; nuevo', [tuple(int(x) for x in p) for p in t.get('puesto', [])])
    M = Z.mallas()
    for ruta in archivos(cerros):
        k = ruta.stem.split('.')[0]
        if not cerros and k in M:
            guarda(ruta, une(lee(ruta), M.pop(k)))
    assert not M, list(M)
    C = lee_tabla(A, 'choques.bin', 8)
    nuevos = np.array(Z.choques, float).reshape(-1, 8)
    nuevos[:, 4:6] -= 2000
    nuevos[:, :6] = np.round(nuevos[:, :6] * 100)
    if len(nuevos):
        C = np.vstack([C, nuevos.astype(int)])
        deja(A, 'choques.bin', C, np.ones(len(C), bool))
        G = lee_tabla(A, 'arboles.bin', 6)
        pasa = np.ones(len(G), bool)
        for t in T:
            for a, b in t.get('puesto', []):
                en, d, _ = A.lugar(dict(t, de=a, a=b), G[:, 0] / 10, G[:, 1] / 10)
                mata = G[:, 5] > 31
                pasa &= ~(en & (mata & (d > -1) & (d < t['d'] + .8) | (np.abs(d - t['d']) < .7)))
        cuenta['matas quitadas'] = int((~pasa).sum())
        deja(A, 'arboles.bin', G, pasa)
    print(dict(cuenta))


def levanta(Z, P, n, s, u, t, grueso=.22):
    """Muro nuevo: pintado hacia la via, liso atras y con remate de concreto."""
    e, alto, atras = t['estilo'], t['alto'], ESPALDA.get(t['estilo'], 'concreto_muro')
    A, B = P + n * grueso / 2, P - n * grueso / 2
    v0 = tira(e, 0)
    Z.cinta(alza(A, -2), A, u, v0, v0 - .002, n, ESTILOS[e][0], 'medio')
    Z.cinta(A, alza(A, alto), u, v0, tira(e, 1), n, ESTILOS[e][0], 'medio')
    Z.cinta(alza(B, -2), alza(B, alto), -s / 4, 0, alto / 4 + .5, -n, atras, 'medio')
    C, D = P + n * (grueso / 2 + .05), P - n * (grueso / 2 + .05)
    up = np.array([0, 1., 0])
    Z.cinta(alza(D, alto + .08), alza(C, alto + .08), s / 4, 0, .08, up, 'concreto', 'medio')
    Z.cinta(alza(C, alto - .02), alza(C, alto + .08), s / 4, 0, .03, n, 'concreto', 'medio')
    Z.cinta(alza(D, alto - .02), alza(D, alto + .08), s / 4, 0, .03, -n, 'concreto', 'medio')
    Z.cinta(alza(A, alto - .02), alza(C, alto - .02), s / 4, 0, .02, -up, 'concreto', 'medio')
    for j, o in ((0, P[0] - P[1]), (-1, P[-1] - P[-2])):
        a, b = D[j], C[j]
        Z.cara([a - up * 2, b - up * 2, b + up * (alto + .08), a + up * (alto + .08)], [[0, 0], [.08, 0], [.08, alto / 4], [0, alto / 4]], o, 'concreto', 'medio')
    Z.choque(P, alto, 0)


if __name__ == '__main__':
    cerros = 'cerros' in sys.argv[3:]
    n = hojas()['a']
    capas = list(dict.fromkeys(e[0] for e in ESTILOS.values()))
    A_capa = {k: (n + [x for x in capas if x not in n]).index(k) for k in capas}
    principal(sys.argv[1], sys.argv[2], cerros)
