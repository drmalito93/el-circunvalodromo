"""Pasa los Cerros Orientales (vias a Choachi, El Verjon, Colombia 86, Camino Viejo a
Monserrate, Guadalupe y La Calera) del mod a los archivos de la version de navegador.

Uso: filo.py carpeta_de_la_pista vias2.pkl carpeta_del_juego [--sin-texturas] [--solo=geometria,plantas,choques,cortes,vias]
La carpeta es bogota_mapa_extendido, con extendido.kn5 y circunvalar.kn5. vias2.pkl trae los
ejes. kn5.py (scripts del mod) debe estar en PYTHONPATH.
Escribe public/circunvalar/cerros/ y src/circunvalar/{cerros,roads}.js. Correrlo despues de
mod.py: cortes.bin senala triangulos de las franjas de la avenida por su lugar en el archivo.
Despues, VITE_STAGE=circunvalar node tools/circunvalar/filo.mjs mide la via y los empalmes.

Coordenadas: x = -xk - 12.6, z = -zk - 1369.6, altura = yk + 2690, como en mod.py.
"""
import sys, os, io, re, json, gzip, base64, pickle, subprocess, collections, glob
import numpy as np
from PIL import Image, ImageFilter
from scipy.spatial import cKDTree
from scipy.ndimage import minimum_filter, distance_transform_edt
from kn5 import load

PISTA, VIAS, JUEGO = sys.argv[1:4]
PUB = JUEGO + '/public/circunvalar/cerros/'
os.makedirs(PUB, exist_ok=True)
TX, TZ, Y0 = -12.6, -1369.6, 2690
CELDA, LOSA = 256, 1024
_, TEX, MAT, NODOS = load(PISTA + '/extendido.kn5')
NODOS = [n for n in NODOS if n['t'] == 2]
BASE = json.loads(re.search(r'sheets=(.*)', open(JUEGO + '/src/circunvalar/pista.js').read())[1])
VIA = pickle.load(open(VIAS, 'rb'))['S']
# La malla de Choachi pasa por las estaciones pares. Las impares traen un diente de sierra.
_z = VIA['CHO']['z']
_z[1:-1:2] = (_z[:-2:2] + _z[2::2]) / 2


def web(v):
    p = np.c_[-v[:, 0] + TX, v[:, 1] + Y0, -v[:, 2] + TZ].astype(np.float64)
    return p, np.c_[-v[:, 3], v[:, 4], -v[:, 5]], v[:, 6:8].astype(np.float64)


# --- Texturas -------------------------------------------------------------
# Las laminas a, b y c siguen las de la avenida en paginas propias (a3, b2, c1), asi que
# estas capas empiezan en la primera pagina libre.
NUEVAS = {
    'a': (48, '''monte paramo hojarasca roca roca_clara asfalto_choachi asfalto_liso asfalto_gris destapado
destapado_pasto grava roca_via cemento_huella cemento_piedra'''.split()),
    'b': (128, 'strada_galv strada_metal pal_ext reductor corteza_clara'.split()),
    'c': (32, 'hojarasca_via charco'.split())}
BORDES = 'pasto monte paramo bosque hojarasca tierra'.split()
ROTULOS = {'senales_co': (0, 0, 2048, 2048), 'letreros_ext': (2048, 0, 1024, 2048), 'avisos_ext': (3072, 0, 1024, 1024), 'pr': (3072, 1024, 1024, 154)}
CAPAS = {k: BASE[k] + [None] * (ini - len(BASE[k])) + l for k, (ini, l) in NUEVAS.items()}
PINTA = {}


def imagen(n):
    return Image.open(io.BytesIO(TEX[n + '.dds'])).convert('RGBA')


def extendida(im):
    a = im.getchannel('A')
    out = Image.new('RGB', im.size)
    for r in (32, 12, 5, 2, 1):
        pre = np.asarray(Image.merge('RGBA', [Image.fromarray((np.asarray(im)[..., i] * (np.asarray(a) / 255)).astype('u1')) for i in range(3)] + [a]).filter(ImageFilter.GaussianBlur(r))).astype(float)
        col = Image.fromarray(np.clip(pre[..., :3] / np.maximum(pre[..., 3:], 1) * 255, 0, 255).astype('u1'))
        out.paste(col, mask=Image.fromarray((pre[..., 3] > 6).astype('u1') * 255))
    out.paste(im.convert('RGB'), mask=a.point(lambda v: 255 if v > 128 else 0))
    return out


def con_alfa(im):
    c = extendida(im)
    c.putalpha(im.getchannel('A'))
    return c


def laminas():
    for k, lado in (('a', 1024), ('b', 512), ('c', 512)):
        ancho = 4096 // lado // (2 if k == 'c' else 1)
        l = NUEVAS[k][1]
        hoja = Image.new('RGB', (4096, -(-len(l) // ancho) * lado))
        for i, n in enumerate(l):
            im = imagen(n)
            im = im.resize((lado, lado), Image.NEAREST if im.width <= 256 and k == 'b' else Image.LANCZOS)
            x, y = i % ancho * lado * (2 if k == 'c' else 1), i // ancho * lado
            if k == 'c':
                hoja.paste(extendida(im), (x, y))
                hoja.paste(im.getchannel('A').convert('RGB'), (x + lado, y))
            else:
                hoja.paste(im.convert('RGB'), (x, y))
        hoja.save(PUB + '%s%d.webp' % (k, NUEVAS[k][0] // (4096 // lado * ancho)), quality=82 if k != 'c' else 88, method=5)
    h = Image.new('RGBA', (2048, 256 * len(BORDES)))
    for i, n in enumerate(BORDES):
        h.paste(con_alfa(imagen('borde_' + n)).resize((2048, 256), Image.LANCZOS), (0, 256 * i))
    h.save(PUB + 'bordes.webp', quality=86, method=5, exact=True)
    h = Image.new('RGBA', (4096, 2048))
    for n, (x, y, a, b) in ROTULOS.items():
        im = imagen(n).resize((a, b), Image.LANCZOS)
        h.paste(con_alfa(im) if n == 'senales_co' else im.convert('RGB').convert('RGBA'), (x, y))
    h.save(PUB + 'rotulos.webp', quality=88, method=5, exact=True)


# La ortofoto viene en losas que se pisan: cada 250 m con 282 de ancho (cerca) y cada 1300 con
# 1640 (lejos). Se juntan de a 4 x 4 y de a 3 x 3. La web esta girada media vuelta: u crece
# hacia -x y v hacia -z.
def ortofotos():
    puntos = collections.defaultdict(list)
    for n in NODOS:
        m = MAT[n['mt']]['n']
        if 'orto_' in m:
            p, _, uv = web(n['v'])
            puntos[m].append(np.c_[p[:, [0, 2]], uv])
    marco, resumen = {}, []
    for t, cada, lado, por, px in (('c', 250, 282, 4, 1024), ('l', 1300, 1640, 3, 1024)):
        losas, dx, dz = {}, [], []
        for m, l in puntos.items():
            r = re.match(r'orto_%s_(\d+)_(\d+)' % t, m)
            if r:
                i, j = int(r[1]), int(r[2])
                q = np.vstack(l)
                losas[(i, j)] = m
                dx.append(q[:, 0] + q[:, 2] * lado + i * cada)
                dz.append(q[:, 1] + q[:, 3] * lado - j * cada)
        dx, dz = np.concatenate(dx), np.concatenate(dz)
        X0, Z0 = np.median(dx), np.median(dz)
        print('orto', t, len(losas), round(X0, 2), round(Z0, 2), 'error', np.abs(dx - X0).max().round(2), np.abs(dz - Z0).max().round(2))
        grupos = collections.defaultdict(list)
        for (i, j), m in losas.items():
            grupos[(i // por, j // por)].append((i, j, m))
        total = cada * (por - 1) + lado
        esc = px / total
        for (a, b), l in grupos.items():
            nombre = '%s-%d_%d' % ('o' if t == 'c' else 'l', a, b)
            xm, zm = X0 - a * por * cada, Z0 + (b * por + por - 1) * cada
            for *_, m in l:
                PINTA[m] = nombre
            marco[nombre] = [round(xm, 2), round(zm, 2), -total, -total]
            if '--sin-texturas' in sys.argv:
                continue
            im, hecho = np.zeros((px, px, 3), 'u1'), np.zeros((px, px), bool)
            w = int(round(lado * esc))
            for i, j, m in l:
                s = np.asarray(imagen(m).convert('RGB').resize((w, w), Image.LANCZOS))
                x, y = int(round((X0 - i * cada - xm) * -esc)), int(round((zm - Z0 - j * cada) * esc))
                s = s[:px - y, :px - x]
                im[y:y + w, x:x + w] = s
                hecho[y:y + w, x:x + w] = True
            im = im[tuple(distance_transform_edt(~hecho, return_distances=False, return_indices=True))]
            Image.fromarray(im).save(PUB + nombre + '.webp', quality=74, method=5)
            if t == 'l':
                resumen.append((nombre, im))
    if resumen:
        l = [marco[n] for n, _ in resumen]
        x1, z1 = max(m[0] for m in l), max(m[1] for m in l)
        W, D = x1 - min(m[0] + m[2] for m in l), z1 - min(m[1] + m[3] for m in l)
        h = Image.new('RGB', (1024, 1024), (70, 82, 52))
        for n, im in resumen:
            m = marco[n]
            s = Image.fromarray(im).resize((int(-m[2] / W * 1024) + 1, int(-m[3] / D * 1024) + 1), Image.LANCZOS)
            h.paste(s, (int((x1 - m[0]) / W * 1024), int((z1 - m[1]) / D * 1024)))
        h.save(PUB + 'lejos.webp', quality=80, method=5)
        json.dump([round(x1, 2), round(z1, 2), round(-W, 2), round(-D, 2)], open(os.path.dirname(os.path.abspath(__file__)) + '/lejos.json', 'w'))
    return marco


# --- Geometria ------------------------------------------------------------
FUERA = re.compile(r'cerro_|fondo_ext_funicular|1WALL_inv|arbol|hierbas_|matorral|pajonal|frailejon|.*_zoc_')
grupos = collections.OrderedDict()


def tipo(n):
    if re.match(r'marcas_|borde_|1ROAD_ext_reductor', n):
        return 'marca'
    if re.match(r'1(ROAD|DEST|CEME|GRASS)', n):
        return 'suelo'
    if n.startswith('fondo'):
        return 'lejos'
    if re.match(r'1WALL_ext_edif|edif_|postes_ext|sitios_|letreros_|avisos_|baranda_ext_antepecho|carros_', n):
        return 'medio'
    return 'cerca'


def lugar(m, uv):
    n = m['n']
    if n in PINTA:
        return PINTA[n], 0, uv * 0
    if n.startswith('borde_'):
        i = BORDES.index(n[6:])
        return 'bordes', 0, np.c_[uv[:, 0] - np.floor(uv[:, 0].min()), (i + np.clip(uv[:, 1], .004, .996)) / len(BORDES)]
    if n in ROTULOS:
        x, y, a, b = ROTULOS[n]
        return 'rotulos', 0, np.c_[(x + uv[:, 0] * a) / 4096, (y + uv[:, 1] * b) / 2048]
    for k in 'abc':
        if n in CAPAS[k]:
            return k, CAPAS[k].index(n), uv
    raise KeyError(n)


def caras(nodo, plana):
    p, nn, uv = web(nodo['v'])
    f = nodo['f'].reshape(-1, 3).astype(int)
    g = np.cross(p[f[:, 1]] - p[f[:, 0]], p[f[:, 2]] - p[f[:, 0]])
    area = np.linalg.norm(g, axis=1)
    f, g = f[area > 1e-7], g[area > 1e-7]
    if not len(f):
        return p, nn, uv, f
    g /= np.linalg.norm(g, axis=1)[:, None]
    de_lado = (g * nn[f].sum(1)).sum(1)
    al = de_lado < -.1
    f[al], g[al] = f[al][:, ::-1], -g[al]
    clave = np.sort(np.unique(np.round(p, 3), axis=0, return_inverse=True)[1].reshape(-1)[f], axis=1)
    _, primera, grupo = np.unique(clave, axis=0, return_index=True, return_inverse=True)
    primera = primera[grupo.reshape(-1)]
    if plana:  # material de dos caras: basta una copia
        return p, nn, uv, f[primera == np.arange(len(f))]
    copia = (primera != np.arange(len(f))) & ((g * g[primera]).sum(1) > 0)
    if copia.any():
        f[copia] = f[copia][:, ::-1] + len(p)
        p, nn, uv = np.vstack([p, p]), np.vstack([nn, -nn if abs(de_lado[copia]).mean() > .1 else nn]), np.vstack([uv, uv])
    return p, nn, uv, f


def agrega(p, nn, uv, f, t, k, capa, archivo=None, celda=CELDA):
    c = p[f].mean(1)
    cx, cz = np.floor(c[:, 0] / celda).astype(int), np.floor(c[:, 2] / celda).astype(int)
    q = np.c_[p, nn, uv, np.full(len(p), capa)]
    for a, b in np.unique(np.c_[cx, cz], axis=0):
        s = (cx == a) & (cz == b)
        losa = archivo or '%d_%d' % (np.floor((a + .5) * celda / LOSA), np.floor((b + .5) * celda / LOSA))
        grupos.setdefault((losa, t, k, a, b), []).append((q, f[s]))


def columna(x, bits):
    x = x.astype(np.int64)
    d = np.diff(x, prepend=0)
    if bits == 16:
        d = ((d + 32768) & 65535) - 32768
        u = ((d << 1) ^ (d >> 63)) & 65535
        return (u & 255).astype('u1').tobytes() + (u >> 8).astype('u1').tobytes()
    if bits == 8:
        return (d & 255).astype('u1').tobytes()
    u = ((d << 1) ^ (d >> 63)).astype(np.int64)
    return b''.join(((u >> s) & 255).astype('u1').tobytes() for s in (0, 8, 16))


def guarda(nombre, datos):
    open(PUB + nombre, 'wb').write(gzip.compress(datos, 9, mtime=0))
    return round(os.path.getsize(PUB + nombre) / 1e6, 2)


def empaca():
    losas = collections.defaultdict(lambda: ([], []))
    tt = collections.Counter()
    for (losa, t, k, a, b), partes in grupos.items():
        Q, F, base = [], [], 0
        for q, f in partes:
            u, inv = np.unique(f, return_inverse=True)
            Q.append(q[u])
            F.append(inv.reshape(-1, 3) + base)
            base += len(u)
        Q, F = np.vstack(Q), np.vstack(F)
        lo, hi = Q[:, :3].min(0), Q[:, :3].max(0)
        paso = np.maximum((hi - lo) / 65535, .001)
        pos = np.round((Q[:, :3] - lo) / paso).astype(int)
        nor = np.round(Q[:, 3:6] / np.maximum(np.linalg.norm(Q[:, 3:6], axis=1, keepdims=True), 1e-6) * 127).astype(int)
        uvp = np.maximum(Q[:, 6:8].max(0) / 65535, 1 / 8192)
        uv = np.round(Q[:, 6:8] / uvp).astype(int)
        todo = np.c_[pos, nor, uv, Q[:, 8].astype(int)]
        _, prim, inv = np.unique(todo, axis=0, return_index=True, return_inverse=True)
        idx = inv.ravel()[F.ravel()]
        _, pr = np.unique(idx, return_index=True)
        orden = idx[np.sort(pr)]
        ap = np.full(len(prim), -1)
        ap[orden] = np.arange(len(orden))
        V, I = todo[prim[orden]], ap[idx]
        cab, datos = losas[losa]
        trozo = b''.join([columna(V[:, i], 16) for i in range(3)] + [columna(V[:, i], 8) for i in range(3, 6)]
                         + [columna(V[:, i], 16) for i in (6, 7)] + [columna(V[:, 8], 8), columna(I, 24)])
        cab.append(dict(t=t, k=k, n=len(V), i=len(I), o=sum(map(len, datos)), a=[round(float(x), 3) for x in lo],
                        s=[float('%.8g' % x) for x in paso], u=[float('%.8g' % x) for x in uvp]))
        datos.append(trozo)
        tt[t + ' ' + k[0]] += len(I) // 3
    print('triangulos', dict(tt))
    total = 0
    for n, (cab, datos) in losas.items():
        h = json.dumps(cab, separators=(',', ':')).encode()
        h += b' ' * (-len(h) % 4)
        total += guarda(('z-' if n != 'lejos' else '') + n + '.bin', len(h).to_bytes(4, 'little') + h + b''.join(datos))
    print('losas', len(losas), round(total, 1), 'MB')
    return sorted(n for n in losas if n != 'lejos')


# --- Alturas en planta ----------------------------------------------------
class Malla:
    """Triangulos en planta, para saber si cubren un punto y a que altura."""
    def __init__(s, tri, paso=16):
        s.t, s.paso = tri, paso
        a, b, c = tri[:, 0], tri[:, 1], tri[:, 2]
        s.d = (b[:, 0] - a[:, 0]) * (c[:, 2] - a[:, 2]) - (b[:, 2] - a[:, 2]) * (c[:, 0] - a[:, 0])
        lo, hi = np.floor(tri[:, :, [0, 2]].min(1) / paso).astype(int), np.floor(tri[:, :, [0, 2]].max(1) / paso).astype(int)
        s.c = collections.defaultdict(list)
        for i in np.where(np.abs(s.d) > 1e-6)[0]:
            for x in range(lo[i, 0], hi[i, 0] + 1):
                for z in range(lo[i, 1], hi[i, 1] + 1):
                    s.c[(x, z)].append(i)

    def alturas(s, x, z):
        l = s.c.get((int(np.floor(x / s.paso)), int(np.floor(z / s.paso))))
        if not l:
            return []
        t, d = s.t[l], s.d[l]
        a, b, c = t[:, 0], t[:, 1], t[:, 2]
        u = ((x - a[:, 0]) * (c[:, 2] - a[:, 2]) - (z - a[:, 2]) * (c[:, 0] - a[:, 0])) / d
        v = ((b[:, 0] - a[:, 0]) * (z - a[:, 2]) - (b[:, 2] - a[:, 2]) * (x - a[:, 0])) / d
        k = (u > -.001) & (v > -.001) & (u + v < 1.001)
        return (a[:, 1] + u * (b[:, 1] - a[:, 1]) + v * (c[:, 1] - a[:, 1]))[k]


def cuadricula(T, red):
    """Altura de los triangulos en cada nodo de una cuadricula, la mas alta si hay varias."""
    x0, z0, paso, nx, nz = red
    H = np.full((nz, nx), np.nan)
    for t in T:
        a, b, c = t
        d = (b[0] - a[0]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[0] - a[0])
        if abs(d) < 1e-6:
            continue
        i0, i1 = int(np.ceil((t[:, 0].min() - x0) / paso)), int(np.floor((t[:, 0].max() - x0) / paso))
        j0, j1 = int(np.ceil((t[:, 2].min() - z0) / paso)), int(np.floor((t[:, 2].max() - z0) / paso))
        if i1 < i0 or j1 < j0 or i0 < 0 or j0 < 0 or i1 >= nx or j1 >= nz:
            continue
        X, Z = np.meshgrid(x0 + np.arange(i0, i1 + 1) * paso, z0 + np.arange(j0, j1 + 1) * paso)
        u = ((X - a[0]) * (c[2] - a[2]) - (Z - a[2]) * (c[0] - a[0])) / d
        v = ((b[0] - a[0]) * (Z - a[2]) - (b[2] - a[2]) * (X - a[0])) / d
        k = (u > -.001) & (v > -.001) & (u + v < 1.001)
        y = a[1] + u * (b[1] - a[1]) + v * (c[1] - a[1])
        s = H[j0:j1 + 1, i0:i1 + 1]
        s[k] = np.fmax(s[k], y[k])
    return H


def tarjetas(nodo):
    """Plantas hechas con dos tarjetas cruzadas: centro, pie, alto, ancho y casilla de la lamina."""
    p, _, uv = web(nodo['v'])
    k = 12 if 'exta_pino' in nodo['n'] else 8
    p, uv = p.reshape(-1, k, 3), uv.reshape(-1, k, 2)
    y = p[:, :, 1].min(1)
    ancho = np.linalg.norm(p[:, 0, [0, 2]] - p[:, 1, [0, 2]], axis=1)
    c = p.mean(1)
    # Las dos tarjetas comparten centro. Si no, el archivo trae otra cosa.
    mal = np.abs(p[:, :4].mean(1) - p[:, 4:].mean(1)).max(1) > .35
    if mal.mean() > .02:
        print('tarjetas raras', nodo['n'], mal.mean())
    casilla = np.floor(uv[:, :, 0].min(1) * 4 + .02) + 4 * np.floor(uv[:, :, 1].min(1) * 4 + .02)
    return np.c_[c[:, 0], c[:, 2], y, p[:, :, 1].max(1) - y, ancho, casilla]


def plantas():
    A, B = [], []
    for n in NODOS:
        m = re.match(r'arboles_ext[ac]_(arb|ol|pino)|(frailejon_ext)', n['n'])
        if not m or not len(n['f']):
            continue
        q = tarjetas(n)
        if m[2]:
            B.append(q)
        else:
            # Pinos en una lamina de cuatro columnas: van como la fila de pinos de arbol.
            q[:, 5] = 8 + q[:, 5] % 4 % 3 if m[1] == 'pino' else q[:, 5] + (16 if m[1] == 'ol' else 0)
            A.append(q)
    for nombre, l in (('arboles', A), ('frailejones', B)):
        q = np.vstack(l)
        esc = [10, 10, 20, 20, 20, 1] if nombre == 'arboles' else [100, 100, 100, 100, 100, 1]
        q[:, 2] -= 2000
        q = np.round(q * esc).astype(int)
        q = np.unique(q, axis=0)
        q = q[np.lexsort((q[:, 0], q[:, 1] // (50 * esc[1])))]
        print(nombre, len(q), np.bincount(q[:, 5]), 'alto', np.percentile(q[:, 3] / esc[3], [1, 50, 99]), guarda(nombre + '.bin', q.astype('<i4').T.tobytes()), 'MB')


# --- Choques --------------------------------------------------------------
EJES = {k: np.c_[-v['a'][:, 0] + TX, v['z'] + Y0, v['a'][:, 1] + TZ] for k, v in VIA.items()}
EJ = np.vstack(list(EJES.values()))
EJE = cKDTree(EJ[:, [0, 2]])


def choques():
    from scipy.sparse import coo_matrix
    from scipy.sparse.csgraph import connected_components
    out = []
    for n in NODOS:
        if not n['n'].startswith('1WALL_'):
            continue
        p = web(n['v'])[0]
        f = n['f'].reshape(-1, 3).astype(int)
        edif = 'edif' in n['n'] or 'sitios' in n['n'] or '_det_' in n['n']
        f = f[EJE.query(p[f].mean(1)[:, [0, 2]])[0] < (26 if edif else 30)]
        if not len(f):
            continue
        mat = 1 if re.match(r'1WALL_inv_ext_(CAL|CHO|GUA|VER)', n['n']) else 0
        _, inv = np.unique(np.round(p * 100).astype(int), axis=0, return_inverse=True)
        g = inv.ravel()[f]
        lab = connected_components(coo_matrix((np.ones(len(g) * 2), (np.r_[g[:, 0], g[:, 1]], np.r_[g[:, 1], g[:, 2]])), shape=(inv.max() + 1,) * 2), directed=False)[1][g[:, 0]]
        for k in np.unique(lab):
            s = lab == k
            q = p[np.unique(f[s])]
            e = np.ptp(q, 0)
            if max(e[0], e[2]) < .9:
                if e[1] > .25:
                    m = (q.max(0) + q.min(0)) / 2
                    out.append([m[0], m[2], max(e[0], e[2]) / 2, 0, q[:, 1].min(), q[:, 1].max(), 3])
                continue
            t = p[f[s]]
            c = np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0])
            L = np.linalg.norm(c, axis=1)
            t = t[(L > 1e-5) & (np.abs(c[:, 1]) < .55 * L)]
            vistos = set()
            for r in t:
                # El borde mas largo en planta del triangulo vertical.
                par = max(((0, 1), (1, 2), (0, 2)), key=lambda q: np.hypot(*(r[q[0]] - r[q[1]])[[0, 2]]))
                a, b = r[par[0]], r[par[1]]
                if np.hypot(*(a - b)[[0, 2]]) < .15:
                    continue
                cl = tuple(sorted([tuple(np.round(a[[0, 2]] * 5).astype(int)), tuple(np.round(b[[0, 2]] * 5).astype(int))]))
                if cl in vistos:
                    continue
                vistos.add(cl)
                out.append([a[0], a[2], b[0], b[2], r[:, 1].min(), r[:, 1].max(), mat])
    A = np.array(out)
    y = EJ[EJE.query((A[:, :2] + np.where(A[:, 6:7] == 3, A[:, :2], A[:, 2:4])) / 2)[1], 1]
    A = A[(A[:, 4] < y + 2.5) & (A[:, 5] > y - 1) & (A[:, 5] - A[:, 4] > .2)]
    A = A[np.argsort(A[:, 1] // 256 * 1e6 + A[:, 0])]
    B = np.round(A[:, :6] * 100)
    B[:, 4:6] -= 200000
    print('choques', len(A), np.bincount(A[:, 6].astype(int)), guarda('choques.bin', np.c_[B, A[:, 6:], A[:, 6:] * 0].astype('<i4').T.tobytes()), 'MB')


# --- Cortes en la avenida -------------------------------------------------
def desempaca(archivo, capa=False):
    b = gzip.open(archivo).read()
    n = int.from_bytes(b[:4], 'little')
    for i, h in enumerate(json.loads(b[4:4 + n])):
        o, N, P = 4 + n + h['o'], h['n'], []
        for k in range(3):
            u = np.frombuffer(b, 'u1', N, o).astype(int) | np.frombuffer(b, 'u1', N, o + N).astype(int) << 8
            P.append(h['a'][k] + (np.cumsum(u >> 1 ^ -(u & 1)) & 65535) * h['s'][k])
            o += 2 * N
        o += 7 * N
        if capa:
            P.append(np.cumsum(np.frombuffer(b, 'u1', N, o).astype(int)) & 255)
        o += N
        u = sum(np.frombuffer(b, 'u1', h['i'], o + s * h['i']).astype(int) << 8 * s for s in range(3))
        yield i, h, np.stack(P, 1), np.cumsum(u >> 1 ^ -(u & 1)).reshape(-1, 3)


# La rampa de La Calera se cerraba con una valla, y la baranda del separador seguia hasta el
# final. Otra valla cierra la via del Parque Nacional en la Circunvalar. Unos bolardos cierran la calle que baja a la Septima. En las etapas de los cerros se quitan para poder pasar a la calzada norte-sur.
PASO = [[(-1938.3, 4523.5), (-1931, 4523.5), (-1931, 4532), (-1936.9, 4532), (-1936.9, 4529), (-1938.3, 4529)],
        [(-1937.6, 4434.4), (-1923.5, 4411.2), (-1921, 4412.8), (-1935.1, 4436)],
        [(-1880, 4361), (-1875, 4353), (-1873.5, 4354), (-1878, 4361)],
        [(-347, -248.5), (-344.8, -260), (-342, -260), (-343.8, -248.5)]]


def en_paso(x, z):
    from matplotlib.path import Path
    q = np.c_[x, z]
    return np.any([Path(p).contains_points(q) for p in PASO], 0)


def cortes():
    """Lo que las vias nuevas reemplazan en la avenida, solo para las etapas de los cerros."""
    _, _, _, N = load(PISTA + '/circunvalar.kn5')
    queda = []
    for n in N:
        if n['t'] == 2 and re.match(r'1ROAD|1GRASS|fondo', n['n']):
            p = web(n['v'])[0]
            queda.append(p[n['f'].reshape(-1, 3).astype(int)])
    Q = np.vstack(queda)
    suelo = np.vstack([web(n['v'])[0][n['f'].reshape(-1, 3).astype(int)] for n in NODOS
                       if re.match(r'1(ROAD|DEST|CEME|GRASS)|fondo_ext_orto', n['n']) and '_zoc_' not in n['n'] and len(n['f'])])
    lim = [suelo[:, :, 0].max(), suelo[:, :, 2].min(), suelo[:, :, 2].max()]
    nueva, vieja = Malla(suelo), Malla(Q)
    ancho = np.concatenate([VIA[k]['h'] for k in EJES])
    out, cuenta = {}, collections.Counter()
    for a in sorted(glob.glob(JUEGO + '/public/circunvalar/pista/z*.bin')) + [JUEGO + '/public/circunvalar/pista/lejos.bin']:
        nombre = os.path.basename(a)[:-4].replace('z', '').replace('lejos', 'far')
        for i, h, p, f in desempaca(a):
            c = p[f].mean(1)
            cand = np.where(c[:, 0] < lim[0])[0]
            if h['t'] == 'suelo' or h['k'].startswith('fondo'):
                mal = []
                for j in cand:
                    x, y, z = c[j]
                    e = nueva.alturas(x, z)
                    if not len(e):
                        continue
                    b = vieja.alturas(x, z)
                    if not len(b) or np.abs(b - y).min() > (1.5 if h['t'] == 'suelo' else 25):
                        mal.append(j)
            elif h['t'] in ('cerca', 'medio'):
                d, q = EJE.query(c[cand][:, [0, 2]])
                y = EJ[q, 1]
                fuera = (d < ancho[q] + 1.2) & (c[cand, 1] > y - 1.5) & (c[cand, 1] < y + 6)
                fuera |= en_paso(c[cand, 0], c[cand, 2]) & (c[cand, 1] < 2646)
                mal = cand[fuera].tolist()
            else:
                continue
            if mal:
                out.setdefault(nombre, []).append([i, np.diff(np.array(mal), prepend=0).tolist()])
                cuenta[h['t'] + ' ' + h['k']] += len(mal)
    print('cortes', dict(cuenta))
    return out


def corta_tablas():
    out = {}
    for n, col in (('choques', 8), ('arboles', 6)):
        t = np.frombuffer(gzip.open(JUEGO + '/public/circunvalar/pista/%s.bin' % n).read(), '<i4').reshape(col, -1)
        x, z = (t[0] / 100, t[1] / 100) if col == 8 else (t[0] / 10, t[1] / 10)
        if col == 8:
            muro = t[6] != 3
            x, z = np.where(muro, (t[0] + t[2]) / 200, x), np.where(muro, (t[1] + t[3]) / 200, z)
        y = 2000 + (t[4] / 100 if col == 8 else t[2] / 20)
        d, q = EJE.query(np.c_[x, z])
        ancho = np.concatenate([VIA[k]['h'] for k in EJES])[q]
        out[n] = np.where((d < ancho + (1 if col == 8 else 2.5)) & (np.abs(y - EJ[q, 1]) < 5) | en_paso(x, z) & (col == 8))[0].tolist()
        print('cortes', n, len(out[n]))
    return out


# --- Vias de la avenida que ya estaban dibujadas ---------------------------
# Trazo a mano, en metros locales (este, norte). Se centra solo sobre el asfalto de la pista.
# RAM baja de La Calera por el puente y se une a la calzada norte-sur. LAT es la calle que sale
# de ahi a la Carrera Septima, y SEP la Septima hacia el norte hasta la calzada sur-norte.
TRAZOS = json.load(open(os.path.dirname(os.path.abspath(__file__)) + '/trazos.json'))


def asfalto_avenida():
    T = []
    for a in sorted(glob.glob(JUEGO + '/public/circunvalar/pista/z*.bin')):
        for _, h, p, f in desempaca(a, True):
            if h['t'] == 'suelo' and h['k'] == 'a':
                ok = np.isin(p[f[:, 0], 3].astype(int), [i for i, n in enumerate(BASE['a']) if n.startswith('asfalto')])
                T.append(p[f[ok]][:, :, :3])
    return Malla(np.vstack(T), 4)


def suave(x, s):
    from scipy.ndimage import gaussian_filter1d
    return gaussian_filter1d(x, s, axis=0, mode='nearest') if s else x


def cada_metro(q):
    d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))]
    n = int(d[-1])
    return np.c_[np.interp(np.arange(n + 1), d, q[:, 0]), np.interp(np.arange(n + 1), d, q[:, 1])]


def traza(M, t):
    q = np.array(t['puntos'], float)
    q = np.c_[-q[:, 0] + TX, q[:, 1] + TZ]
    from scipy.interpolate import PchipInterpolator
    d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))]
    q = cada_metro(PchipInterpolator(d, q)(np.linspace(0, d[-1], 4 * int(d[-1]))))
    q = cada_metro(suave(q, t.get('suave', 6)))
    ymax = t.get('ancho', 5) + 4
    if 'busca' in t:  # el trazo viene de OpenStreetMap y pasa a unos metros del asfalto
        u = np.gradient(q, axis=0)
        n = np.c_[-u[:, 1], u[:, 0]] / np.linalg.norm(u, axis=1)[:, None]
        D, alt, antes, corre = np.arange(-t['busca'], t['busca'] + .1, .5), t['altura'], 0, []
        for i in range(len(q)):
            hs = [M.alturas(*(q[i] + n[i] * d)) for d in D]
            hs = [h[np.abs(h - alt).argmin()] if len(h) and np.abs(h - alt).min() < 1.2 else np.nan for h in hs]
            si, grupos = np.isfinite(hs), []
            for k in range(len(D)):
                if si[k] and k and si[k - 1]:
                    grupos[-1].append(k)
                elif si[k]:
                    grupos.append([k])
            grupos = [g for g in grupos if len(g) > 4]
            if grupos:
                g = min(grupos, key=lambda g: abs(D[g].mean() - antes))
                # En una zona ancha, como un cruce, solo se corre lo necesario.
                antes = D[g].mean() if len(g) < 18 else np.clip(antes, D[g[0]] + 2, D[g[-1]] - 2)
                alt = np.nanmean(np.array(hs)[g])
            corre.append(antes)
        corre = np.array(corre) * np.clip((len(q) - t.get('final', 0) - np.arange(len(q))) / 15, 0, 1)
        q = cada_metro(suave(q + n * suave(corre, 3)[:, None], 3))
    for vuelta in range(4 if t.get('centra', True) else 1):
        u = np.gradient(q, axis=0)
        u /= np.linalg.norm(u, axis=1)[:, None]
        n = np.c_[-u[:, 1], u[:, 0]]  # hacia la derecha de quien avanza
        y, L, R = [], [], []
        alt = t['altura']
        falta = 0
        for i in range(len(q)):
            h = M.alturas(*q[i])
            if len(h):
                cerca = np.abs(h - alt).min() < 1.5 + .15 * falta
                alt = h[np.abs(h - alt).argmin()] if cerca else alt
                falta = 0 if cerca else falta + 1
            else:
                falta += 1
            y.append(alt)
            for lado, l in ((-1, L), (1, R)):
                a, b, r = 0, alt, 0
                while r < ymax and r - a < .8:
                    r += .25
                    h = M.alturas(*(q[i] + n[i] * lado * r))
                    if len(h) and np.abs(h - b).min() < .15 + .08 * (r - a):
                        a, b = r, h[np.abs(h - b).argmin()]
                l.append(a)
        y, L, R = np.array(y), np.array(L), np.array(R)
        if vuelta < 3 and t.get('centra', True):
            libre = (L < ymax) & (R < ymax) & (L + R > 3)
            c = np.where(libre, (R - L) / 2, 0)
            peso = np.ones(len(c))
            peso[:12] = peso[-max(12, t.get('final', 0)):] = 0
            peso[q[:, 1] < t.get('fijo', -1e5) + TZ] = 0  # al sur de aqui manda el trazo
            q = cada_metro(suave(q + n * suave(c * peso, 5)[:, None], 4))
    h = np.minimum(suave(np.minimum(L, R), 2), t.get('ancho', 5))
    pe = []
    for i in range(len(q)):
        lados = [M.alturas(*(q[i] + n[i] * d)) for d in (-1.5, 1.5)]
        lados = [a[np.abs(a - y[i]).argmin()] - y[i] if len(a) else np.nan for a in lados]
        pe.append((lados[1] - lados[0]) / 3 if np.abs(lados).max() < .5 else 0)
    return dict(p=np.c_[q[:, 0], suave(y, 2), q[:, 1]], h=np.maximum(h, 1.5), pe=suave(np.array(pe), 3), su=[(0, 'lat')])


# --- Vias -----------------------------------------------------------------
PISO = dict(doble='asphalt', lat='asphalt', cem='cement', cemp='cement', dest='gravel', roca='rock')


def via(k, r):
    """Eje cada metro en pasos de 2 mm, con diferencias segundas de un byte; anchos en 5 cm."""
    P = r['p'] if 'p' in r else EJES[k]

    def segunda(x):
        q, out = np.round(x * 500).astype(int), []
        ini, v0 = int(q[0]), int(q[1] - q[0])
        a, v = ini, v0
        for y in q[1:]:
            d = int(np.clip(y - a - v, -127, 127))
            v += d
            a += v
            out.append(d)
        return ini, np.array([0] + out, 'i1'), np.abs(np.cumsum(np.cumsum(out) + v0) + ini - q[1:]).max(), v0
    X, Y, Z = segunda(P[:, 0]), segunda(P[:, 1]), segunda(P[:, 2])
    h = np.round(np.clip(r['h'], 0, 12) * 20).astype(int)
    # pe: subida hacia la derecha. En la web, banco positivo sube hacia la derecha tambien.
    b = np.round(r['pe'] * 500).astype(int)
    datos = np.r_[X[1], Y[1], Z[1], np.diff(h, prepend=h[0]).astype('i1'), np.diff(b, prepend=b[0]).astype('i1')]
    print(k, len(P), 'error mm', [int(q[2] * 2) for q in (X, Y, Z)])
    return dict(origin=[X[0], Y[0], Z[0], int(h[0]), int(b[0])], step=[X[3], Y[3], Z[3]], count=len(P),
                surfaces=[[s, PISO[t]] for s, t in r['su']], data=base64.b64encode(datos.astype('i1').tobytes()).decode())


def js(o):
    return json.dumps(o, separators=(',', ':'))


SOLO = next((a[7:].split(',') for a in sys.argv if a.startswith('--solo=')), ['geometria', 'plantas', 'choques', 'cortes', 'vias'])


def geometria():
    marco = ortofotos()
    T, L = [], []
    for n in NODOS:
        if FUERA.match(n['n']) or not len(n['f']):
            continue
        m = MAT[n['mt']]
        if n['n'].startswith('faldon') and m['n'] not in sum(CAPAS.values(), []):
            continue
        t = tipo(n['n'])
        plana = t == 'marca' or m['n'] in ROTULOS
        p, nn, uv, f = caras(n, plana)
        if not len(f):
            continue
        k, capa, uv = lugar(m, uv)
        if k in 'abc':
            uv = uv - np.floor(uv.min(0))
        lejos = k.startswith('l-')
        agrega(p, nn, uv, f, t, k, capa, 'lejos' if lejos else None, 2048 if lejos else CELDA)
        if t == 'suelo' or t == 'lejos':
            T.append(p[f])
            if lejos:
                L.append(p[f])
    T, L = np.vstack(T), np.vstack(L)
    # Alturas cada 32 m, y un relleno bajo el corredor para verlo desde lejos sin sus losas.
    paso = 32
    x0, z0 = np.floor(T[:, :, 0].min() / paso) * paso, np.floor(T[:, :, 2].min() / paso) * paso
    red = (x0, z0, paso, int((T[:, :, 0].max() - x0) // paso) + 2, int((T[:, :, 2].max() - z0) // paso) + 2)
    H = cuadricula(T, red)
    af = json.loads(re.search(r'"far":(\{.*?\})', open(JUEGO + '/src/circunvalar/route.js').read())[1])
    F = np.fromfile(JUEGO + '/public/circunvalar/far.bin', '<u2').reshape(af['nz'], af['nx']) / 8
    X, Z = np.meshgrid(x0 + np.arange(red[3]) * paso, z0 + np.arange(red[4]) * paso)
    i, j = np.round((X - af['x']) / af['step']).astype(int), np.round((Z - af['z']) / af['step']).astype(int)
    ok = np.isnan(H) & (i >= 0) & (j >= 0) & (i < af['nx']) & (j < af['nz'])
    H[ok] = F[j[ok], i[ok]]
    falta = np.isnan(H)
    print('relieve', H.shape, 'sin dato', falta.mean().round(4))
    H = H[tuple(distance_transform_edt(falta, return_distances=False, return_indices=True))]
    guarda('relieve.bin', np.round(H * 8).astype('<u2').tobytes())
    C = cuadricula(L, red)
    hueco = np.isnan(C) & ~np.isnan(cuadricula(T, red))
    baja = minimum_filter(H, 3) - 2.5
    # Dos celdas de solape bajo el terreno lejano.
    from scipy.ndimage import binary_dilation
    cel = binary_dilation(hueco, iterations=2)
    cel = cel[:-1, :-1] & cel[1:, :-1] & cel[:-1, 1:] & cel[1:, 1:]
    J, I = np.where(cel)
    por = collections.defaultdict(list)
    for a, b in zip(I, J):
        cx, cz = x0 + (a + .5) * paso, z0 + (b + .5) * paso
        for n, (mx, mz, w, d) in marco.items():
            if n[0] == 'l' and 0 <= (cx - mx) / w < 1 and 0 <= (cz - mz) / d < 1:
                por[n].append((a, b))
                break
    for n, l in por.items():
        a, b = np.array(l).T
        q = np.r_[np.c_[a, b], np.c_[a, b + 1], np.c_[a + 1, b + 1], np.c_[a + 1, b]]
        p = np.c_[x0 + q[:, 0] * paso, baja[q[:, 1], q[:, 0]], z0 + q[:, 1] * paso]
        m = len(a)
        e = np.arange(m)
        gx, gz = np.gradient(baja, paso, axis=1), np.gradient(baja, paso, axis=0)
        nn = np.c_[-gx[q[:, 1], q[:, 0]], np.ones(len(q)), -gz[q[:, 1], q[:, 0]]]
        agrega(p, nn, np.zeros((len(q), 2)), np.r_[np.c_[e, e + m, e + 2 * m], np.c_[e, e + 2 * m, e + 3 * m]], 'lejos', n, 0, 'lejos', 2048)
    print('relleno', cel.sum(), 'celdas')
    losas = empaca()
    if '--sin-texturas' not in sys.argv:
        laminas()
    ruta = '/circunvalar/cerros/'
    paginas = {k: ruta + '%s%d.webp' % (k, NUEVAS[k][0] // {'a': 16, 'b': 64, 'c': 32}[k]) for k in 'abc'}
    open(JUEGO + '/src/circunvalar/cerros.js', 'w').write(
        '// Generado con tools/circunvalar/filo.py a partir de Circunvalodromo + Cerros Orientales 0.4.1.\n'
        '// Capas que siguen a las de pista.js, cada grupo en una pagina propia.\n'
        'export const layers=' + js({k: {'from': NUEVAS[k][0], 'names': NUEVAS[k][1], 'page': paginas[k]} for k in 'abc'}) + '\n'
        '// Losas de 1024 m con la via y su corredor.\n'
        'export const tiles=' + js({n: ruta + 'z-%s.bin' % n for n in losas}) + '\n'
        '// Ortofoto: archivo, x y z donde empieza y cuanto cubre.\n'
        'export const photographs=' + js({n: [ruta + n + '.webp', *m] for n, m in [*sorted(marco.items()), ('lejos', json.load(open(os.path.dirname(os.path.abspath(__file__)) + '/lejos.json')))]}) + '\n'
        'export const relief=' + js(dict(x=x0, z=z0, step=paso, nx=red[3], nz=red[4])) + '\n')


def vias():
    M = asfalto_avenida()
    todas = {**VIA, **{k: traza(M, t) for k, t in TRAZOS.items()}}
    open(JUEGO + '/src/circunvalar/roads.js', 'w').write(
        '// Generado con tools/circunvalar/filo.py. Ejes de Curva Ciega (Anabelle Handdoek) y OpenStreetMap\n'
        '// (ODbL) e IDECA (CC BY 4.0). data: x, y, z en 2 mm como diferencias segundas; ancho a cada lado\n'
        '// en 5 cm e inclinacion en 1/500 como diferencias, un byte por metro cada columna.\n'
        'export const roads=' + js({k: via(k, r) for k, r in todas.items()}).replace('},"', '},\n"') + '\n')


for parte in SOLO:
    if parte == 'cortes':
        print('cortes.bin', guarda('cortes.bin', js({**cortes(), **corta_tablas()}).encode()), 'MB')
    else:
        globals()[parte]()
print(subprocess.check_output(['du', '-sh', PUB]).decode())
