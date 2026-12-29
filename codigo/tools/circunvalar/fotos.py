"""Lee las fotos de Mapillary y dice en que se diferencia el juego, metro a metro.

Uso: python3 tools/circunvalar/fotos.py vias.json carpeta [S,N]      -> carpeta/tabla.json
     Para las vias de los cerros, en otra carpeta: CAL,VER,CHO.
Mapillary ya trae cada foto separada en clases (calzada, anden, pasto, monte, baranda, reja, muro, separador...). Para
cada via se toma la foto 360 mas reciente cada 10 m, se mira derecho a los lados y se anota que clase hay a cada altura.
Lo mismo se hace en el juego, con rayos desde el mismo sitio. Solo cuentan las diferencias que se repiten a lo largo de
30 m o mas. No se guarda ninguna foto. Las lecturas (CC BY-SA 4.0) quedan en `carpeta` y no se vuelven a bajar.
La clave va en MAPILLARY_TOKEN; en un entorno que ya la ponga en la red no hace falta.
"""
import base64
import collections
import concurrent.futures as cf
import io
import json
import multiprocessing as mp
import os
import pathlib
import sys
import time
import urllib.parse
import urllib.request

import numpy as np
from PIL import Image, ImageDraw
from pyproj import Transformer
from scipy.spatial import cKDTree
from scipy.spatial.transform import Rotation

from mundo import Escena, carga

ORIGEN = 4882287.25, 2069369.98   # x = ORIGEN[0] - este, z = norte - ORIGEN[1], en EPSG:9377
DESDE, ALTO = '2023-01-01T00:00:00Z', 2.35
OBJETOS = ['object--support--utility-pole', 'object--trash-can', 'object--junction-box', 'object--manhole', 'object--fire-hydrant', 'object--street-light']
# Clases como en mundo.py. 0: no cuenta (carros, gente, postes).
CLASE = {'construction--flat--road': 1, 'construction--flat--service-lane': 1, 'construction--flat--parking': 1, 'construction--flat--road-shoulder': 1,
         'construction--flat--bike-lane': 2, 'construction--flat--driveway': 2, 'construction--flat--sidewalk': 2, 'construction--flat--pedestrian-area': 2,
         'construction--flat--curb-cut': 2, 'construction--barrier--curb': 3, 'nature--terrain': 4, 'nature--sand': 4, 'nature--vegetation': 5,
         'construction--barrier--guard-rail': 6, 'construction--barrier--fence': 7, 'construction--barrier--wall': 8, 'construction--structure--building': 9,
         'nature--sky': 10, 'construction--barrier--concrete-block': 14, 'construction--barrier--road-median': 14, 'construction--barrier--road-side': 14,
         'construction--barrier--other-barrier': 14, 'construction--barrier--separator': 14}
TAPA = ('object--vehicle', 'human', 'object--support', 'object--street-light')   # se pintan como 0, encima de lo demas
EL, AZ = np.arange(-60, 45, .5), np.radians(np.arange(-9, 9.1, 3))
VERTICAL = (6, 7, 8, 9, 14)


# --- Mapillary --------------------------------------------------------------
def pide(ruta, **q):
    r = urllib.request.Request('https://graph.mapillary.com/' + ruta + '?' + urllib.parse.urlencode(q))
    if os.environ.get('MAPILLARY_TOKEN'):
        r.add_header('Authorization', 'OAuth ' + os.environ['MAPILLARY_TOKEN'])
    for k in range(4):
        try:
            return urllib.request.urlopen(r, timeout=60).read()
        except Exception as e:
            falla = e
            time.sleep(1 + 2 * k)
    print('no respondio', ruta, falla)


def indice(vias, dir_):
    """Fotos y objetos (postes, canecas, tapas) alrededor de las vias."""
    if (dir_ / 'indice.json').exists():
        return json.loads((dir_ / 'indice.json').read_text())
    ida, vuelta, L = Transformer.from_crs(9377, 4326, always_xy=True), Transformer.from_crs(4326, 9377, always_xy=True), .002
    celdas = set()
    for p in vias.values():
        lon, lat = ida.transform(ORIGEN[0] - p[::10, 1], ORIGEN[1] + p[::10, 3])
        celdas |= set(zip(np.floor(lon / L).astype(int).tolist(), np.floor(lat / L).astype(int).tolist()))

    def celda(q):
        tipo, (a, b) = q
        x = dict(fields='id,captured_at,computed_geometry,camera_type,sequence', start_captured_at=DESDE) if tipo == 'images' else \
            dict(fields='id,object_value,geometry', object_values=','.join(OBJETOS))
        d = pide(tipo, limit=2000, bbox=f'{a * L:.4f},{b * L:.4f},{(a + 1) * L:.4f},{(b + 1) * L:.4f}', **x)
        return tipo, json.loads(d)['data'] if d else []
    R = {'images': {}, 'map_features': {}}
    with cf.ThreadPoolExecutor(12) as ex:
        for tipo, datos in ex.map(celda, [(t, c) for t in R for c in celdas]):
            R[tipo].update((d['id'], d) for d in datos)

    def sitio(d):
        e, n = vuelta.transform(*d['coordinates'])
        return round(ORIGEN[0] - e, 2), round(n - ORIGEN[1], 2)
    out = dict(fotos=[[i['id'], *sitio(i['computed_geometry']), time.gmtime(i['captured_at'] / 1000).tm_year, i.get('sequence')]
                      for i in R['images'].values() if 'computed_geometry' in i and i['camera_type'] in ('spherical', 'equirectangular')],
               objetos=[[o['object_value'], *sitio(o['geometry'])] for o in R['map_features'].values()])
    (dir_ / 'indice.json').write_text(json.dumps(out))
    return out


def plan(vias, fotos, cuales):
    """La foto mas reciente a menos de 9 m del eje, cada 10 m."""
    K, P = cKDTree([f[1:3] for f in fotos]), []
    for v in cuales:
        for q in vias[v][::5]:
            c = K.query_ball_point(q[[1, 3]], 9)
            if c:
                lejos = lambda j: float(np.hypot(fotos[j][1] - q[1], fotos[j][2] - q[3]))
                j = min(c, key=lambda j: lejos(j) - 3 * max(fotos[j][3], 2024))
                P.append(dict(via=v, s=float(q[0]), id=fotos[j][0], x=fotos[j][1], z=fotos[j][2], q=fotos[j][4], d=round(lejos(j), 1)))
    return P


def baja(P, dir_):
    (dir_ / 'clases').mkdir(exist_ok=True)
    faltan = [i for i in sorted({p['id'] for p in P}) if not (dir_ / 'clases' / (i + '.json')).exists()]

    def una(i):
        d = pide(i, fields='computed_rotation,detections{value,geometry}')
        if d:
            (dir_ / 'clases' / (i + '.json')).write_bytes(d)
    with cf.ThreadPoolExecutor(24) as ex:
        list(ex.map(una, faltan))
    print('fotos leidas', len(P), 'nuevas', len(faltan))


# --- Mascara de clases de una foto: poligonos en formato MVT -----------------
def entero(b, i):
    r = s = 0
    while True:
        c = b[i]
        i += 1
        r |= (c & 127) << s
        s += 7
        if c < 128:
            return r, i


def campos(b):
    i = 0
    while i < len(b):
        k, i = entero(b, i)
        if k & 7 == 0:
            v, i = entero(b, i)
        else:
            n, i = entero(b, i) if k & 7 == 2 else ({5: 4, 1: 8}[k & 7], i)
            v, i = b[i:i + n], i + n
        yield k >> 3, v


def anillos(g):
    for campo, capa in campos(base64.b64decode(g)):
        L = list(campos(capa)) if campo == 3 else []
        lado = next((v for k, v in L if k == 5), 4096)
        for c in (c for k, v in L if k == 2 for k2, c in campos(v) if k2 == 4):
            n, i, x, y, r = [], 0, 0, 0, []
            while i < len(c):
                v, i = entero(c, i)
                n.append(v)
            i = 0
            while i < len(n):
                orden, veces = n[i] & 7, n[i] >> 3
                i += 1
                if orden == 7:
                    if len(r) > 2:
                        yield np.array(r) / lado
                    r = []
                    continue
                for _ in range(veces):
                    x, y, i = x + ((n[i] >> 1) ^ -(n[i] & 1)), y + ((n[i + 1] >> 1) ^ -(n[i + 1] & 1)), i + 2
                    r.append((x, y))


def mascara(d, W=1024, H=512):
    P = []
    for t in d['detections']['data']:
        c = CLASE.get(t['value'])
        if c is None and not t['value'].startswith(TAPA):
            continue
        for a in anillos(t['geometry']):
            x, y = a.T
            P.append((abs(x @ np.roll(y, 1) - y @ np.roll(x, 1)), c or 0, a))
    im = Image.new('L', (W, H))
    dibuja = ImageDraw.Draw(im)
    for _, c, a in sorted(P, key=lambda p: -p[0]):
        dibuja.polygon([(x * W, y * H) for x, y in a], fill=c)
    return np.array(im)


def mirada(rot, h, forma, lado):
    """Pixel de la foto para cada altura y azimut, mirando a un lado de la via (rumbo h)."""
    fw, r = np.array([-np.sin(h), -np.cos(h), 0]), np.array([-np.cos(h), np.sin(h), 0])
    e, a = np.radians(EL)[:, None, None], AZ[None, :, None]
    c = (np.cos(e) * (np.cos(a) * r * lado + np.sin(a) * fw) + np.sin(e) * np.array([0, 0, 1.])).reshape(-1, 3) @ Rotation.from_rotvec(rot).as_matrix().T
    u = (np.arctan2(c[:, 0], c[:, 2]) / (2 * np.pi) + .5) * forma[1]
    w = (np.arctan2(c[:, 1], np.hypot(c[:, 0], c[:, 2])) / np.pi + .5) * forma[0]
    return np.clip(w, 0, forma[0] - 1).astype(int), u.astype(int) % forma[1]


def columna(p):
    try:
        d = json.loads(pathlib.Path(p['clases']).read_text())
        M = mascara(d)
    except Exception:
        return None
    out = []
    for lado in (-1, 1):
        k = M[mirada(d['computed_rotation'], p['h'], M.shape, lado)].reshape(len(EL), -1)
        out.append([np.bincount(f, minlength=16)[1:].argmax() + 1 if f.any() else 0 for f in k])
    return out


# --- El juego desde el mismo sitio -------------------------------------------
def en_juego(P, cerros):
    V, F, C, _, _ = carga(cerros)
    E, C = Escena(V, F), np.where(np.isin(C, (0, 11, 12, 15)), 0, C)
    out, e = [], np.radians(EL)
    for p in P:
        fila = []
        for lado in (-1, 1):
            K = []
            for a in np.radians((-6, 0, 6)):
                h = p['h'] + lado * (np.pi / 2 + a)
                D = np.c_[np.cos(e) * np.sin(h), np.sin(e), -np.cos(e) * np.cos(h)]
                j, _ = E.rayo(np.tile([p['x'], p['y'] + ALTO, p['z']], (len(e), 1)), D)
                K.append(np.where(j < 0, 10, C[j]))
            fila.append([np.bincount(f, minlength=16)[1:].argmax() + 1 if any(f) else 0 for f in np.array(K).T])
        out.append(fila)
    return out


# --- De columnas a tabla -----------------------------------------------------
def corridas(k):
    """Donde acaba la calzada y las clases que siguen hacia arriba: [clase, de, a] en grados."""
    k = np.asarray(k)
    v = np.flatnonzero((k == 1) & (EL < -4))
    if len(v) < 3:
        return None
    i = v[0]
    while i < len(k) and (k[i] in (0, 1) or (k[i:i + 3] == 1).any()):
        i += 1
    if i >= len(k):
        return None
    borde, o = EL[i] - .25, []
    while i < len(k):
        j = i
        while j + 1 < len(k) and k[j + 1] == k[i]:
            j += 1
        if k[i]:
            o.append((int(k[i]), EL[i] - .25, EL[j] + .25))
        i = j + 1
    return borde, o


def cot(e):
    return 1 / np.tan(np.radians(-min(e, -.5)))


def rasgos(c, h):
    """b: distancia al borde; por clase vertical, distancia, altura y grados; piso: (clase, de, a) en metros."""
    e, o = c
    r, piso, abierto = dict(b=h * cot(e)), [], True
    for k, a, b in o:
        d = h * cot(a) if a < -1 else 99
        if k in VERTICAL and b - a >= 1 and d < r['b'] + 7 and k not in r:
            r[k] = d, h + d * np.tan(np.radians(b)), b - a
        if k == 8 and b - a >= 1 and d < r['b'] + 14 and 'lejos' not in r:
            r['lejos'] = d, h + d * np.tan(np.radians(b))
        if k in (2, 4, 5) and abierto and b - a >= 1:
            piso.append((k, d, h * cot(b) if b < -1 else 99))
        abierto &= k not in (8, 9, 10, 14)
    r['piso'] = [x for x in piso if x[2] - x[1] > .5]
    return r


def compara(P, foto, juego):
    """Alto de la camara de cada recorrido, sabiendo cuanto mide la calzada en el juego, y rasgos de ambos lados."""
    A, B, alto = [[corridas(k) for k in f] for f in foto], [[corridas(k) for k in f] for f in juego], collections.defaultdict(list)
    for p, a, b in zip(P, A, B):
        if all(a) and all(b) and p['d'] < 4 and 6 < (w := ALTO * (cot(b[0][0]) + cot(b[1][0]))) < 13:
            alto[p['q']].append(w / (cot(a[0][0]) + cot(a[1][0])))
    todos = float(np.median([x for v in alto.values() for x in v]))
    L = collections.defaultdict(list)
    for p, a, b in zip(P, A, B):
        h = np.median(alto[p['q']]) if len(alto[p['q']]) > 3 else todos
        for i, lado in enumerate('ID'):
            if a[i] and b[i]:
                L[p['via'], lado].append((p['s'], rasgos(a[i], h), rasgos(b[i], ALTO), p['id']))
    return L


def hay(r, k, t):
    return k in r and r[k][0] < r['b'] + t


def primero(r):
    return r['piso'][0][0] if r['piso'] else 0


REGLAS = dict(
    quita_baranda=lambda a, b: hay(b, 6, 2.8) and not any(hay(a, k, 5) for k in (6, 7, 14)),
    pone_baranda=lambda a, b: hay(a, 6, 2.8) and not any(hay(b, k, 4) for k in (6, 7, 14)),
    quita_separador=lambda a, b: hay(b, 14, 4) and not hay(a, 14, 4) and not hay(a, 6, 3),
    pone_separador=lambda a, b: hay(a, 14, 2.8) and a[14][2] > 3 and not hay(b, 14, 4),
    quita_muro=lambda a, b: hay(b, 8, 4) and b[8][2] > 5 and not any(hay(a, k, 7) for k in (7, 8, 9, 14)),
    pone_muro=lambda a, b: hay(a, 8, 6) and a[8][2] > 5 and not (hay(b, 8, 7) or hay(b, 9, 7)),
    pone_reja=lambda a, b: hay(a, 7, 6) and a[7][2] > 3 and not any(hay(b, k, 7) for k in (6, 7, 8)),
    pasto=lambda a, b: primero(a) == 4 and primero(b) in (2, 5),
    anden=lambda a, b: primero(a) == 2 and primero(b) in (4, 5),
)
OBSTACULO = dict(pone_baranda=6, pone_separador=14, pone_muro=8, pone_reja=7)


def tramos(s, ok, minimo=30, parte=.62):
    """Trechos donde la regla gana en ventanas de 50 m."""
    c = np.round((np.asarray(s) + 300) / 10).astype(int)
    n, u = np.zeros(c.max() + 6), np.zeros(c.max() + 6)
    n[c], u[c] = 1, np.asarray(ok, float)
    caja = np.ones(5)
    N, U = np.convolve(n, caja, 'same'), np.convolve(u, caja, 'same')
    f = np.flatnonzero(np.diff(np.r_[0, ((N >= 2) & (U >= parte * N)).astype(int), 0]))
    return [(int(a) * 10 - 305, int(b) * 10 - 305) for a, b in zip(f[::2], f[1::2]) if (b - a) * 10 >= minimo]


def color_muro(ids_lado, dir_):
    """Color medio del muro en las fotos, para escoger ladrillo, concreto o piedra. La foto no se guarda."""
    R = []
    for id_, h, lado in ids_lado[:4]:
        try:
            d = json.loads((dir_ / 'clases' / (id_ + '.json')).read_text())
            url = json.loads(pide(id_, fields='thumb_1024_url'))['thumb_1024_url']
            im = np.asarray(Image.open(io.BytesIO(urllib.request.urlopen(url, timeout=60).read())).convert('RGB').resize((1024, 512)))
            q = mirada(d['computed_rotation'], h, (512, 1024), lado)
            m = mascara(d)[q] == 8
            R.append(im[q][m])
        except Exception as e:
            print('sin color', type(e).__name__)
    R = np.vstack(R) if R else np.zeros((0, 3))
    if len(R) < 20:
        return 'muro_tag'
    r, g, b = np.median(R, 0)
    return 'ladrillo_tag' if r > 1.22 * b and r - b > 12 else 'i_mampos' if (r + g + b) / 3 < 95 else 'muro_tag'


def tabla(L, dir_, rumbo):
    T = []
    for (via, lado), filas in sorted(L.items()):
        s = np.array([f[0] for f in filas])
        for regla, prueba in REGLAS.items():
            ok = np.array([prueba(a, b) for _, a, b, _ in filas])
            for x0, x1 in tramos(s, ok):
                en = [f for f, o in zip(filas, ok) if o and x0 <= f[0] <= x1]
                t = dict(via=via, lado=lado, de=x0, a=x1, regla=regla, fotos=len(en))
                if regla in OBSTACULO:
                    k = OBSTACULO[regla]
                    t.update(d=round(float(np.median([a[k][0] - a['b'] for _, a, _, _ in en])), 2), alto=round(float(np.median([a[k][1] for _, a, _, _ in en])), 2))
                if regla in ('pasto', 'anden'):
                    t.update(d=round(float(np.median([a['piso'][0][1] - a['b'] for _, a, _, _ in en])), 2),
                             ancho=round(float(np.median([min(a['piso'][0][2] - a['piso'][0][1], 12) for _, a, _, _ in en])), 2))
                atras = [a['lejos'] for _, a, _, _ in en if 'lejos' in a]
                if regla == 'quita_muro' and len(atras) > len(en) / 2:   # si hay muro, pero mas atras
                    t.update(d=round(float(np.median([x[0] for x in atras]) - np.median([a['b'] for _, a, _, _ in en])), 2),
                             alto=round(float(np.median([x[1] for x in atras])), 2))
                if regla == 'pone_muro' or 'alto' in t and regla == 'quita_muro':
                    t['piel'] = color_muro([(i, rumbo[i], 1 if lado == 'D' else -1) for *_, i in en], dir_)
                T.append(t)
    return T


def principal(ruta, dir_, cuales):
    dir_ = pathlib.Path(dir_)
    dir_.mkdir(exist_ok=True)
    vias = {k: np.array(v) for k, v in json.loads(pathlib.Path(ruta).read_text()).items()}
    I = indice(vias, dir_)
    P = plan(vias, I['fotos'], cuales)
    baja(P, dir_)
    for p in P:
        q = vias[p['via']]
        q = q[np.argmin((q[:, 1] - p['x']) ** 2 + (q[:, 3] - p['z']) ** 2)]
        p.update(h=float(q[4]), y=float(q[2]), clases=str(dir_ / 'clases' / (p['id'] + '.json')))
    with mp.Pool(4) as pool:
        foto = pool.map(columna, P, chunksize=20)
    P, foto = zip(*[(p, f) for p, f in zip(P, foto) if f is not None])
    juego = en_juego(P, not set(cuales) & {'S', 'N'})
    a, b = np.array(foto), np.array(juego)
    m = (a > 0) & (b > 0) & (EL < 0)
    print('parecido debajo del horizonte: %.1f %%' % (100 * (a == b)[m].mean()))
    T = tabla(compara(P, foto, juego), dir_, {p['id']: p['h'] for p in P})
    (dir_ / 'tabla.json').write_text('[\n' + ',\n'.join(json.dumps(t) for t in T) + '\n]\n')
    n = collections.Counter()
    for t in T:
        n[t['regla']] += t['a'] - t['de']
    print('metros con diferencias:', dict(n))


if __name__ == '__main__':
    principal(sys.argv[1], sys.argv[2], (sys.argv[3] if len(sys.argv) > 3 else 'S,N').split(','))
