"""Le pone a cada edificio la fachada que se ve en su foto.

Uso, desde codigo/: python3 tools/circunvalar/fachadas.py [dibujos] [balcones vias.json]
Lee datos/fachadas.json: por edificio, su sitio (x, z), su alto y su clase. En los edificios la clase es material y tipo
(ver fachadas_tex.py): `Lc` es ladrillo naranja con ventanas en cinta, `V` es fachada de vidrio. En las casas: cl ladrillo,
cb blanca, co ocre, ca azul, cr rosada, cv verde. Con `dibujos` rehace tambien las texturas.
Con `balcones` agrega terrazas
con relieve a los edificios de tipo b que estan cerca de la avenida. Se corre una sola vez, sobre el mapa anterior a la ronda
de fachadas (ver REALISMO.md). Los edificios que cortan las etapas de los cerros no se tocan.
"""
import collections
import concurrent.futures as cf
import gzip
import json
import pathlib
import re
import sys

import numpy as np
from PIL import Image
from scipy.spatial import cKDTree

import fachadas_tex as tex
from bordes import CORTES, JS, PISTA, Piezas, guarda, lee
from mundo import archivos, hojas, une

TABLA = pathlib.Path(__file__).with_name('datos') / 'fachadas.json'
TIPO = dict(v='luz_f_ventana', c='luz_f_cinta', b='luz_f_balcon', p='luz_f_pilares')
# Dibujos que cambian en su puesto y dibujos nuevos: nombre -> (tipo, material), (pb, material) o (liso, material).
MISMO = dict(f_ventana='vL', f_cinta='cL', f_balcon='bL', f_pilares='pL', f_beige='vA', f_blanco='bB', f_gris='vG', f_pb_torre='1L', ladrillo='0L')
NUEVO = dict(a=dict(f_osc_v='vO', f_osc_c='cO', f_osc_b='bO', f_osc_p='pO'),
             b=dict(f_ocr_c='cA', f_ocr_b='bA', f_ocr_p='pA', f_bla_v='vB', f_bla_c='cB', f_con_c='cG', f_con_b='bG', f_con_p='pG', f_ros_c='cR',
                    f_pb_osc='1O', f_pb_ocr='1A', f_pb_bla='1B', f_pb_con='1G', lad_osc='0O', lad_ocr='0A'))
DE = {v: k for d in (MISMO, NUEVO['a'], NUEVO['b']) for k, v in d.items()}
DE.update({'0B': 'panete', '0G': 'concreto', '0R': 'panete', '1R': 'f_pb_bla', 'V': 'f_vidrio', '1V': 'f_pb_vidrio', '0V': 'concreto'})
# Las casas y los locales: nombre -> (tipo, acabado).
VIEJAS = ['azul', 'blanca', 'ladr', 'ocre', 'rosa', 'verde']
CASAS = {f'f_casa_{c}{k}': (f'casa{k}', c) for c in tex.CASAS if c != 'colonial' for k in (0, 1)}
CASAS |= {f'f_colonial{k}': (f'casa{k}', 'colonial') for k in (0, 1)} | dict(f_pb_comercio=('local0', 'blanca'), f_pb_local=('local1', 'blanca'))
NUEVO['b'] |= {n: q for n, q in CASAS.items() if q[1] not in (*VIEJAS, 'colonial') or n == 'f_pb_local'}
MISMO |= {n: q for n, q in CASAS.items() if n not in NUEVO['b']} | dict(f_vidrio=('vidrio', 'G'), f_pb_vidrio=('pbv', 'G'))
MEDIDOS = {f'f_med_{q}': q for q in 'gL gA dL dA dO dB fW xA xL kW mL mO mA qC hO hA fL fG dW'.split()}   # los que usa medidos.py
NUEVO['b'] |= MEDIDOS | dict(lad_par='0C')
NOCHE = {f'luz_med_{t}': t + 'L' for t in tex.MEDIDOS}
RELIEVES = ['v', 'c', 'b', 'p', '1', 'casa0', 'casa1', 'local0', 'local1', 'vidrio', 'pbv', *tex.MEDIDOS]
CASA = dict(cl='ladr', cb='blanca', co='ocre', ca='azul', cr='rosa', cv='verde')
LUZ = {'f_beige': 'v', 'f_blanco': 'b', 'f_gris': 'v'}
TORRE = [n for n in DE.values() if n.startswith('f_') and '_pb_' not in n]
PB = ['f_pb_torre', 'f_pb_vidrio', 'f_pb_comercio'] + [n for n in NUEVO['b'] if '_pb_' in n]
CIEGA = ['ladrillo', 'ladrillo_hueco', 'panete', 'lad_osc', 'lad_ocr']


def imagen(q):
    return tex.liso(q[1]) if q[0] == '0' else tex.fachada(*q)


def pinta(nombre_tipo):
    """Un dibujo, en otro proceso."""
    n, q, lado = nombre_tipo
    im = (tex.luces(q[0]) if n.startswith('luz_') else imagen(q)).resize((lado, lado), Image.LANCZOS)
    tex.lienzo.cache_clear()   # cada uno pesa unos 200 MB
    return n, im


def dibujos(solo=()):
    """Agrega los nombres nuevos a las hojas, pinta lo nuevo y lo que cambia, y escribe el relieve."""
    js = JS.read_text('utf8')
    R = hojas()
    for k, d in NUEVO.items():
        R[k] += [n for n in d if n not in R[k]]
    R['l'] += [n for n in NOCHE if n not in R['l']]
    js = re.sub(r'(export const sheets=)\{.*\}\n', lambda m: m[1] + json.dumps(R, separators=(',', ':'), ensure_ascii=False) + '\n', js, count=1)
    todo = {**MISMO, **NUEVO['a'], **NUEVO['b']}
    rel = {n: RELIEVES.index(q[0]) for n, q in todo.items() if q[0] in RELIEVES}
    js = re.sub(r'export const relief=.*\n', '', js) + 'export const relief=' + json.dumps(rel, separators=(',', ':')) + '\n'
    JS.write_text(js, 'utf8')
    pide = [(n, q, lado) for k, lado in (('a', 1024), ('b', 512)) for n, q in todo.items() if n in R[k]]
    pide += [('luz_' + n, q, 512) for n, q in todo.items() if 'luz_' + n in R['l'] and q[0] != 'vidrio']
    pide += [(n, q, 512) for n, q in NOCHE.items()]
    pide = [x for x in pide if not solo or x[0] in solo]   # con `solo`, los demas quedan como estan
    with cf.ProcessPoolExecutor(4) as ex:
        hechos = dict(ex.map(pinta, pide))
    for k, lado, por in (('a', 1024, 4), ('b', 512, 8), ('l', 512, 8)):
        paginas = {}
        for n, im in hechos.items():
            if n not in R[k]:
                continue
            h, j = divmod(R[k].index(n), por * por)
            ruta = PISTA / (f'{k}{h}.webp' if k != 'l' else 'luces.webp')
            if ruta not in paginas:
                filas = -(-(len(R[k]) - h * por * por) // por)
                vieja = Image.open(ruta).convert('RGB')
                paginas[ruta] = Image.new('RGB', (4096, max(vieja.height, min(filas, por) * lado)))
                paginas[ruta].paste(vieja)
            paginas[ruta].paste(im, (j % por * lado, j // por * lado))
        for ruta, im in paginas.items():
            im.save(ruta, quality=86, method=5)
            print(ruta.name, im.size, ruta.stat().st_size)
    o = Image.new('RGB', (2048, 512 * -(-len(RELIEVES) // 4)))
    for i, t in enumerate(RELIEVES):
        m = 'G' if t in ('vidrio', 'pbv') else 'blanca' if len(t) > 1 else 'L'
        o.paste(tex.lienzo(t, m).relieve(), (i % 4 * 512, i // 4 * 512))
    o.save(PISTA / 'relieve.webp', lossless=True, method=6)
    print('relieve', o.size, (PISTA / 'relieve.webp').stat().st_size)


def destino(nombre, clase):
    """Capa nueva y cuanto se estira la altura: las casas repiten cada piso y los edificios cada tres."""
    casa, torre, pb = nombre.startswith(('f_casa_', 'f_colonial')), nombre in TORRE, nombre in PB
    if clase in CASA:
        if casa or torre or pb:
            abajo = nombre.endswith('0') or pb
            return f'f_casa_{CASA[clase]}{0 if abajo else 1}', 3 if torre else 1
    elif torre or casa or pb:
        if pb or casa and nombre.endswith('0'):
            return DE['1' + clase[0]], 1
        return DE['V' if clase == 'V' else clase[1] + clase[0]], 1 / 3 if casa else 1
    elif nombre in CIEGA and clase != 'V':
        return DE['0' + clase[0]], 1
    return nombre, 1


def balcones(vias, clase, cual):
    """Terrazas de 1 m de fondo, justo donde el dibujo las tiene. Solo las que dan a la avenida a menos de 75 m."""
    P, F, I, N, nom, num = cual
    UV = np.vstack([m['uv'] for f in archivos() for m in lee(f) if m['t'] in ('suelo', 'medio', 'cerca')])
    eje = np.vstack([np.array(vias[k])[:, 1:4] for k in 'SN'])
    K, Z, n = cKDTree(eje[:, [0, 2]]), Piezas(hojas()), 0
    nombres = {DE['b' + m]: m for m in 'LOABG'}
    base, caras = {}, collections.defaultdict(list)
    for t in np.flatnonzero(np.isin(num, list(clase))):
        base[num[t]] = min(base.get(num[t], 1e9), P[F[t], 1].min())
        nombre, estira = destino(nom[t], clase[num[t]])
        if nombre not in nombres:
            continue
        p, u = P[F[t]], UV[F[t]] * (1, estira)
        q = np.cross(p[1] - p[0], p[2] - p[0])
        if np.linalg.norm(q) < 1 or abs(q[1]) > .1 * np.linalg.norm(q):
            continue
        q /= np.linalg.norm(q)
        d, j = K.query(p.mean(0)[[0, 2]])
        if d > 75 or (eje[j] - p.mean(0)) @ q < .25 * d:
            continue
        r = np.array([-q[2], 0, q[0]])   # a lo largo de la fachada
        x, y = p @ r, p[:, 1]
        A = np.linalg.solve(np.c_[x, y, np.ones(3)], u)   # u y v segun el sitio
        caras[(num[t], nombre, *np.round(q, 2), round(float(p[0] @ q), 1), *np.round(A[0], 3))].append((x, y, q, r, float(p[0] @ q), A))
    for (e, nombre, *_), L in caras.items():
        x0, x1 = min(a[0].min() for a in L), max(a[0].max() for a in L)
        y0, y1 = min(a[1].min() for a in L), max(a[1].max() for a in L)
        _, _, q, r, fondo, A = L[0]
        su, sv = A[0, 0], A[1, 1]
        if abs(su) < .03 or abs(sv + 1 / 9) > .01:
            continue
        piel = DE['0' + nombres[nombre]]
        ux = lambda x: x * su + A[2, 0]
        a, b = sorted((ux(x0), ux(x1)))
        for k in range(int(np.floor(a)), int(np.ceil(b))):
            xa, xb = sorted(((k + .7 / 12 - A[2, 0]) / su, (k + 4.5 / 12 - A[2, 0]) / su))
            if xa < x0 + .1 or xb > x1 - .1:
                continue
            for y in range(60):
                piso = y0 + 3 * y + .2   # las fachadas arrancan en un piso
                if piso + 2.6 > y1:
                    break
                if piso < base[e] + 2.4:
                    continue
                c = lambda x, y, d: r * x + q * (fondo + d) + np.array([0, y, 0])
                def cara(p, n, w, h, que):
                    Z.cara(p, [[0, h / 4], [w / 4, h / 4], [w / 4, 0], [0, 0]], n, que, 'medio')
                w, s = xb - xa, np.array([0, 1., 0])
                lo, al, f = piso - .2, piso + 1, 1.
                cara([c(xa, piso, f), c(xb, piso, f), c(xb, al, f), c(xa, al, f)], q, w, 1, piel)
                cara([c(xa, piso, f - .12), c(xb, piso, f - .12), c(xb, al, f - .12), c(xa, al, f - .12)], -q, w, 1, piel)
                cara([c(xa, al, f), c(xb, al, f), c(xb, al, f - .12), c(xa, al, f - .12)], s, w, .12, 'concreto')
                cara([c(xa, lo, f + .04), c(xb, lo, f + .04), c(xb, piso, f + .04), c(xa, piso, f + .04)], q, w, .2, 'concreto')
                cara([c(xa, lo, 0), c(xb, lo, 0), c(xb, lo, f + .04), c(xa, lo, f + .04)], -s, w, f, 'concreto')
                cara([c(xa, piso, 0), c(xb, piso, 0), c(xb, piso, f), c(xa, piso, f)], s, w, f, 'concreto')
                for x, m in ((xa, -r), (xb, r)):
                    cara([c(x, lo, 0), c(x, lo, f), c(x, al, f), c(x, al, 0)], m, f, 1.2, piel)
                    cara([c(x, piso, 0), c(x, piso, f), c(x, al, f), c(x, al, 0)], -m, f, 1, piel)
                n += 1
    for banda, mallas in Z.mallas().items():
        ruta = PISTA / f'{banda}.bin'
        guarda(ruta, une(lee(ruta), mallas))
    print('balcones', n)


def main():
    from fachadas_fotos import edificios
    if 'dibujos' in sys.argv:
        dibujos()
    P, F, I, N, nom, num = edificios()
    R = hojas()
    # Edificios por sitio.
    cual = np.flatnonzero(num >= 0)
    n = num.max() + 1
    cen = P[F[cual]].mean(1)
    lo, hi = np.full((n, 3), 1e9), np.full((n, 3), -1e9)
    np.minimum.at(lo, num[cual], P[F[cual]].min(1))
    np.maximum.at(hi, num[cual], P[F[cual]].max(1))
    K = cKDTree(((lo + hi) / 2)[:, [0, 2]])
    cortes, prohibido = json.loads(gzip.decompress(CORTES.read_bytes())), set()
    ini = {}
    for t, m in enumerate(I[:, 0]):
        ini.setdefault(m, t)
    malla = {(f.stem[1:], j): i for i, (f, j, *_) in enumerate(N)}
    for banda, L in cortes.items():
        if banda.lstrip('-').isdigit():
            for j, d in L:
                if (banda, j) in malla:
                    prohibido |= set(num[ini[malla[banda, j]] + np.cumsum(d)].tolist())
    clase, sin = {}, 0
    for e in json.loads(TABLA.read_text()):
        d, j = K.query([e['x'], e['z']])
        if d > 1.5 or abs(hi[j, 1] - lo[j, 1] - e['alto']) > 3 or j in prohibido:
            sin += 1
            continue
        clase[j] = e['clase']
    print('edificios', len(clase), 'sin tocar', sin)
    if 'balcones' in sys.argv:
        balcones(json.loads(pathlib.Path(sys.argv[sys.argv.index('balcones') + 1]).read_text()), clase, (P, F, I, N, nom, num))
    donde = {n: k for k in 'ba' for n in R[k]}
    cuenta, tri = collections.Counter(), collections.defaultdict(list)
    for t in cual[np.isin(num[cual], list(clase))]:
        m, i, l = I[t]
        nuevo, estira = destino(nom[t], clase[num[t]])
        if nuevo != nom[t]:
            tri[m].append((i, nuevo, estira))
            cuenta[nuevo] += 1
    estirado = {}   # edificio -> cuanto cambio la altura de sus ventanas, para las luces
    for f in archivos():
        mallas, nuevas, toco = lee(f), [], False
        for j, m in enumerate(mallas):
            L = tri.get(malla[f.stem[1:], j]) if (f.stem[1:], j) in malla else None
            if not L:
                continue
            toco, por = True, collections.defaultdict(list)
            for i, nuevo, estira in L:
                por[nuevo, estira].append(i)
            for (nuevo, estira), ii in por.items():
                f3 = m['f'][ii]
                u, k = np.unique(f3, return_inverse=True)
                uv = m['uv'][u].astype(float).copy()
                uv[:, 1] *= estira
                nuevas.append(dict(m, k=donde[nuevo], p=m['p'][u], n=m['n'][u], uv=uv, l=np.full(len(u), R[donde[nuevo]].index(nuevo)), f=k.reshape(-1, 3)))
                m['f'][ii] = f3[:, :1]   # aplastado en su puesto, para no mover la numeracion
        if toco:
            guarda(f, une(mallas, nuevas))
    # Luces: cada una va con la fachada que tiene detras.
    fach = cual[np.char.startswith(nom[cual], 'f_')]
    Kf, luces, n = cKDTree(P[F[fach]].mean(1)), lee(PISTA / 'luces.bin'), 0
    for m in luces:
        d, j = Kf.query(m['p'][m['f']].mean(1), distance_upper_bound=.3)
        hecho = np.zeros(len(m['p']), bool)
        for i in np.flatnonzero(np.isfinite(d)):
            t = fach[j[i]]
            if num[t] not in clase:
                continue
            nuevo, estira = destino(nom[t], clase[num[t]])
            q = next((a + b for x in (MISMO, NUEVO['a'], NUEVO['b']) for k, (a, b) in x.items() if k == nuevo), '')
            luz = 'luz_' + nuevo if 'luz_' + nuevo in R['l'] and nuevo not in LUZ else TIPO.get(q[:1])
            v = m['f'][i][~hecho[m['f'][i]]]
            hecho[v] = True
            if luz:
                m['l'][v] = R['l'].index(luz)
                m['uv'][v, 1] = m['uv'][v, 1] * estira
                n += 1
            else:
                m['f'][i] = m['f'][i][0]
    guarda(PISTA / 'luces.bin', luces)
    print('caras', sum(cuenta.values()), dict(cuenta), 'luces', n)


if __name__ == '__main__':
    main()
