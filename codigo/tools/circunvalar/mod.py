"""Pasa la pista del mod de Assetto Corsa a los archivos de la version de navegador.

Uso: mod.py carpeta_de_la_pista carpeta_del_juego
Lee bogota_circunvalar.kn5 y marcas_*.kn5 con kn5.py (scripts del mod) y escribe en
public/circunvalar/pista/: la geometria por franjas, las laminas de texturas, los muros
que chocan y los arboles. Tambien src/circunvalar/pista.js, con las texturas y las franjas.
Despues hay que correr perfil.mjs, que mide sobre esa superficie el perfil de cada etapa.

Coordenadas: x = -xk + TX, z = -zk + TZ, altura = yk + 2690. Es una rotacion de media
vuelta, sin espejo, sobre el mismo eje que ya usan las etapas (route.js).
"""
import sys, os, io, re, json, gzip, base64, subprocess, collections
import numpy as np
from PIL import Image, ImageFilter
from scipy.spatial import cKDTree
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from kn5 import load

PISTA, JUEGO = sys.argv[1:3]
PUB = JUEGO + '/public/circunvalar/pista/'
os.makedirs(PUB, exist_ok=True)
TX, TZ, Y0 = -12.6, -1369.6, 2690
CELDA, FRANJA = 256, 1024
BRUTO = '--sin-texturas' not in sys.argv

ESCENAS = {'circunvalar': 'javeriana_monserrate'}
_, TEX, MAT, NODOS = load(PISTA + '/bogota_circunvalar.kn5')


def rutas():
    js = ("import {routes} from '%s/src/circunvalar/route.js';"
          "console.log(JSON.stringify(routes.map(({id,origin,path,altitude})=>({id,origin,path,altitude}))))") % JUEGO
    out = []
    for r in json.loads(subprocess.check_output(['node', '--input-type=module', '-e', js])):
        d = np.frombuffer(base64.b64decode(r['path']), '<i2').reshape(-1, 4).astype(float)
        q = np.vstack([r['origin'], np.array(r['origin']) + np.cumsum(d, 0)])
        out.append((r['id'], np.c_[q[:, 0] / 100, q[:, 2] / 1000 + r['altitude'], q[:, 1] / 100, q[:, 3] / 1e5]))
    return out


RUTAS = rutas()
EJE = cKDTree(np.vstack([p[:, [0, 2]] for _, p in RUTAS]))


def web(v):
    p = np.c_[-v[:, 0] + TX, v[:, 1] + Y0, -v[:, 2] + TZ].astype(np.float64)
    return p, np.c_[-v[:, 3], v[:, 4], -v[:, 5]], v[:, 6:8].astype(np.float64)


# --- Texturas -------------------------------------------------------------
# Laminas: a = 1024 px opacas, b = 512 px opacas, c = 512 px con recorte. Las demas van sueltas.
CERCA = '''pasto bosque tierra anden patio asfalto_lat asfalto_uni asfalto_dual asfalto_doble concreto_muro
piedra ladrillo ladrillo_hueco mural1 mural2 muro_graf i_egmuro i_mampos i_colegio i_taqfrente i_egfrente
i_qanden i_qlanz i_qmuro i_qpiedra i_plaza i_extpiedra i_sierras seto cierre baranda amarillo_negro f_balcon f_ventana f_pilares f_cinta'''.split()
SUELTAS = ['pintura', 'senales', 'i_rmural', 'i_rtoreto', 'i_rvolqueta'] + ['fondo%d' % i for i in range(7)]


def recorte(m):
    return m['sh'].endswith('AT')


capas = {'a': [], 'b': [], 'c': [], 'l': []}


def lugar(m):
    n = m['n']
    if n in SUELTAS:
        return n, 0
    if n.startswith('luz_'):
        if n not in capas['l']:
            capas['l'].append(n)
        return 'l', capas['l'].index(n)
    k = 'c' if recorte(m) else 'a' if n in CERCA else 'b'
    if n not in capas[k]:
        capas[k].append(n)
    return k, capas[k].index(n)


def imagen(n):
    return Image.open(io.BytesIO(TEX[n + '.dds'])).convert('RGBA')


def extendida(im):
    """Lleva el color del borde a la parte transparente, para que no salga un halo."""
    a = im.getchannel('A')
    out = Image.new('RGB', im.size)
    for r in (32, 12, 5, 2, 1):
        pre = np.asarray(Image.merge('RGBA', [Image.fromarray((np.asarray(im)[..., i] * (np.asarray(a) / 255)).astype('u1')) for i in range(3)] + [a]).filter(ImageFilter.GaussianBlur(r))).astype(float)
        col = Image.fromarray(np.clip(pre[..., :3] / np.maximum(pre[..., 3:], 1) * 255, 0, 255).astype('u1'))
        out.paste(col, mask=Image.fromarray((pre[..., 3] > 6).astype('u1') * 255))
    out.paste(im.convert('RGB'), mask=a.point(lambda v: 255 if v > 128 else 0))
    return out


def ventanas():
    """Lo que brilla de noche. Se suma sobre la fachada, asi que el recorte ya va multiplicado."""
    hoja = Image.new('RGB', (4096, -(-len(capas['l']) // 8) * 512))
    for i, n in enumerate(capas['l']):
        im = np.asarray(imagen(n)).astype(float)
        im = Image.fromarray((im[..., :3] * im[..., 3:] / 255).astype('u1')).resize((512, 512), Image.LANCZOS)
        hoja.paste(im, (i % 8 * 512, i // 8 * 512))
    hoja.save(PUB + 'luces.webp', quality=85, method=5)


def laminas():
    ventanas()
    for k, lado in (('a', 1024), ('b', 512), ('c', 512)):
        por = 4096 // lado
        tope = por * por if k != 'c' else por * por // 2
        for n0 in range(0, len(capas[k]), tope):
            grupo = capas[k][n0:n0 + tope]
            ancho = por if k != 'c' else por // 2
            alto = -(-len(grupo) // ancho)
            hoja = Image.new('RGB', (4096, alto * lado))
            for i, n in enumerate(grupo):
                im = imagen(n).resize((lado, lado), Image.LANCZOS)
                x, y = i % ancho * lado * (2 if k == 'c' else 1), i // ancho * lado
                if k == 'c':
                    hoja.paste(extendida(im), (x, y))
                    hoja.paste(im.getchannel('A').convert('RGB'), (x + lado, y))
                else:
                    hoja.paste(im.convert('RGB'), (x, y))
            hoja.save(PUB + '%s%d.webp' % (k, n0 // tope), quality=82 if k != 'c' else 88, method=5)
    for n in SUELTAS:
        im = imagen(n)
        if n.startswith('fondo'):
            im.convert('RGB').save(PUB + n + '.webp', quality=80, method=5)
        else:
            c = extendida(im)
            c.putalpha(im.getchannel('A'))
            c.save(PUB + n + '.webp', quality=88, method=5, exact=True)


# --- Geometria ------------------------------------------------------------
# suelo: por donde se rueda. cerca: detalle menudo. medio: edificios y muros. lejos: ciudad y cerros.
MENUDO = re.compile(r'soportes|sardinel|carros_|1WALL_postecitos|1WALL_bolardo|1WALL_matera|cables|luminarias|lampara|chevrones'
                    r'|1WALL_puente_baranda|peatonal_reja|cerca_|baranda_amarilla|marcas_|1WALL_cerca_(malla|reja)|senales\d*_')
grupos = collections.OrderedDict()


def juntar(nodo, mats, ruta=''):
    n = nodo['n']
    luz = n.startswith('luz_')
    if re.match(r'arboles_arbol|arbustos_|matas_', n):
        return
    m = mats[nodo['mt']]
    k, capa = lugar(m)
    capa_tipo = ('luz' if luz else 'suelo' if re.match(r'1ROAD|1GRASS', n) else 'lejos' if re.match(r'ciudad|fondo', n)
                 else 'cerca' if MENUDO.match(n) else 'medio')
    p, nn, uv = web(nodo['v'])
    f = nodo['f'].reshape(-1, 3).astype(int)
    # Sentido de las caras: el de las normales del mod.
    g = np.cross(p[f[:, 1]] - p[f[:, 0]], p[f[:, 2]] - p[f[:, 0]])
    area = np.linalg.norm(g, axis=1)
    f, g = f[area > 1e-7], g[area > 1e-7]
    if not len(f):
        return
    g /= np.linalg.norm(g, axis=1)[:, None]
    # Muchos muros traen la normal hacia arriba: ahi no dice nada del sentido y se deja el del mod.
    de_lado = (g * nn[f].sum(1)).sum(1)
    al = de_lado < -.1
    f[al], g[al] = f[al][:, ::-1], -g[al]
    # Las chapas de dos caras traen cada triangulo dos veces. Si las dos copias quedaron mirando
    # al mismo lado, la segunda se voltea. Sin esto, el techo de los tuneles no se ve desde abajo.
    clave = np.sort(np.unique(np.round(p, 3), axis=0, return_inverse=True)[1].reshape(-1)[f], axis=1)
    _, primera, grupo = np.unique(clave, axis=0, return_index=True, return_inverse=True)
    primera = primera[grupo.reshape(-1)]
    copia = (primera != np.arange(len(f))) & ((g * g[primera]).sum(1) > 0)
    if copia.any():
        f[copia] = f[copia][:, ::-1] + len(p)
        p, nn, uv = np.vstack([p, p]), np.vstack([nn, -nn if abs(de_lado[copia]).mean() > .1 else nn]), np.vstack([uv, uv])
    uv = uv - np.floor(uv.min(0))
    c = p[f].mean(1)
    celda = CELDA * (8 if capa_tipo == 'lejos' or luz and re.match(r'luz_(ciudad|fondo)', n) else 1)
    cx, cz = np.floor(c[:, 0] / celda).astype(int), np.floor(c[:, 2] / celda).astype(int)
    q = np.c_[p, nn, uv, np.full(len(p), capa)]
    for a, b in np.unique(np.c_[cx, cz], axis=0):
        s = (cx == a) & (cz == b)
        franja = 'luces' if luz else 'lejos' if capa_tipo == 'lejos' else 'marcas' if ruta else 'z%d' % np.floor((b + .5) * celda / FRANJA)
        grupos.setdefault((franja, capa_tipo, k, a, b, ruta), []).append((q, f[s]))


for n in NODOS:
    if n['t'] == 2:
        juntar(n, MAT)
MARCAS = []
for rid, _ in RUTAS:
    _, tx, mm, nn = load(PISTA + '/marcas_%s.kn5' % ESCENAS.get(rid, rid.replace('-', '_')))
    TEX.update({k: v for k, v in tx.items() if k not in TEX})
    for n in nn:
        if n['t'] == 2 and not n['n'].startswith('luz'):
            juntar(n, mm, rid)
            MARCAS.append((rid, n))


def columna(x, bits):
    """Diferencias sucesivas en zigzag, byte bajo y byte alto por separado: gzip las reduce mucho."""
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


def empaca():
    franjas = collections.defaultdict(lambda: ([], []))
    tv = tt = 0
    for (franja, tipo, k, a, b, ruta), partes in grupos.items():
        Q, F, base = [], [], 0
        for q, f in partes:
            u, inv = np.unique(f, return_inverse=True)
            Q.append(q[u])
            F.append(inv.reshape(-1, 3) + base)
            base += len(u)
        Q, F = np.vstack(Q), np.vstack(F)
        lo, hi = Q[:, :3].min(0), Q[:, :3].max(0)
        paso = np.maximum((hi - lo) / 65535, 1e-6)
        pos = np.round((Q[:, :3] - lo) / paso).astype(int)
        nor = np.round(Q[:, 3:6] / np.maximum(np.linalg.norm(Q[:, 3:6], axis=1, keepdims=True), 1e-6) * 127).astype(int)
        uvm = Q[:, 6:8].max(0)
        uvp = np.maximum(uvm / 65535, 1 / 8192)
        uv = np.round(Q[:, 6:8] / uvp).astype(int)
        todo = np.c_[pos, nor, uv, Q[:, 8].astype(int)]
        _, prim, inv = np.unique(todo, axis=0, return_index=True, return_inverse=True)
        inv = inv.ravel()
        # Orden de aparicion en los triangulos, que es el que mejor comprime.
        ap = np.full(len(prim), -1)
        idx = inv[F.ravel()]
        _, pr = np.unique(idx, return_index=True)
        orden = idx[np.sort(pr)]
        ap[orden] = np.arange(len(orden))
        V = todo[prim[orden]]
        I = ap[idx]
        cab, datos = franjas[franja]
        trozo = b''.join([columna(V[:, i], 16) for i in range(3)] + [columna(V[:, i], 8) for i in range(3, 6)]
                         + [columna(V[:, i], 16) for i in (6, 7)] + [columna(V[:, 8], 8), columna(I, 24)])
        cab.append(dict(t=tipo, k=k, n=len(V), i=len(I), o=sum(map(len, datos)), a=[round(float(x), 3) for x in lo],
                        s=[float('%.8g' % x) for x in paso], u=[float('%.8g' % x) for x in uvp], **({'r': ruta} if ruta else {})))
        datos.append(trozo)
        tv += len(V)
        tt += len(I) // 3
    print('vertices', tv, 'triangulos', tt)
    for n, (cab, datos) in franjas.items():
        h = json.dumps(cab, separators=(',', ':')).encode()
        h += b' ' * (-len(h) % 4)
        z = gzip.compress(len(h).to_bytes(4, 'little') + h + b''.join(datos), 9, mtime=0)
        open(PUB + n + '.bin', 'wb').write(z)
        print(n, len(cab), round(len(z) / 1e6, 2), 'MB')
    return sorted(franjas)


# --- Choques --------------------------------------------------------------
MATERIAL = [(r'1WALL_(baranda|separador_baranda|puente_baranda)', 'steel'), (r'1WALL_(muro|piedra)', 'stone')]


def soldar(p, f):
    _, inv = np.unique(np.round(p * 100).astype(int), axis=0, return_inverse=True)
    inv = inv.ravel()
    g = inv[f]
    m = coo_matrix((np.ones(len(g) * 2), (np.r_[g[:, 0], g[:, 1]], np.r_[g[:, 1], g[:, 2]])), shape=(inv.max() + 1,) * 2)
    return connected_components(m, directed=False)[1][g[:, 0]]


def segmentos(p, f):
    """Caras verticales como tramos rectos en planta, sin las que se repiten a otra altura."""
    t = p[f]
    g = np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0])
    L = np.linalg.norm(g, axis=1)
    ok = (L > 1e-5) & (np.abs(g[:, 1]) < .55 * L)
    t, g = t[ok], g[ok]
    if not len(t):
        return []
    dr = np.c_[-g[:, 2], g[:, 0]]
    dr /= np.linalg.norm(dr, axis=1, keepdims=True)
    dr[(dr[:, 0] < 0) | (dr[:, 0] == 0) & (dr[:, 1] < 0)] *= -1
    h = t[:, :, [0, 2]]
    s = (h * dr[:, None]).sum(2)
    ro = (h * np.c_[-dr[:, 1], dr[:, 0]][:, None]).sum(2).mean(1)
    a, b, y0, y1 = s.min(1), s.max(1), t[:, :, 1].min(1), t[:, :, 1].max(1)
    ang = np.arctan2(dr[:, 1], dr[:, 0])
    out = {}
    for i in np.argsort(-(b - a)):
        k0 = (int(round(ang[i] / .03)), int(round(ro[i] / .3)), int((a[i] + b[i]) / 2 // 4))
        hecho = False
        for da in (0, -1, 1):
            for dq in (0, -1, 1):
                for dm in (0, -1, 1):
                    for e in out.get((k0[0] + da, k0[1] + dq, k0[2] + dm), ()):
                        if a[i] > e[0] - .12 and b[i] < e[1] + .12 and y0[i] < e[3] + 1.2 and y1[i] > e[2] - 1.2:
                            e[2], e[3] = min(e[2], y0[i]), max(e[3], y1[i])
                            hecho = True
                            break
                    if hecho:
                        break
                if hecho:
                    break
            if hecho:
                break
        if not hecho:
            out.setdefault(k0, []).append([a[i], b[i], y0[i], y1[i], dr[i], ro[i]])
    r = []
    for g in out.values():
        for a, b, c, d, u, q in g:
            m = np.array([-u[1], u[0]]) * q
            if b - a > .12 and d - c > .22:
                r.append([*(m + u * a), *(m + u * b), c, d])
    return r


def choques():
    out = []
    for ruta, n in [('', n) for n in NODOS if n['t'] == 2] + MARCAS:
        if not n['n'].startswith('1WALL_'):
            continue
        p = web(n['v'])[0]
        f = n['f'].reshape(-1, 3).astype(int)
        edif = n['n'].startswith('1WALL_edif')
        f = f[EJE.query(p[f].mean(1)[:, [0, 2]])[0] < (26 if edif else 34)]
        if not len(f):
            continue
        mat = next((m for r, m in MATERIAL if re.match(r, n['n'])), 'concrete')
        idr = [''] + [r for r, _ in RUTAS]
        if not edif:
            c = soldar(p, f)
            largo = np.ones(len(f), bool)
            for k in np.unique(c):
                s = c == k
                q = p[np.unique(f[s])]
                e = q.max(0) - q.min(0)
                if max(e[0], e[2]) < .8:
                    largo[s] = False
                    m = (q.max(0) + q.min(0)) / 2
                    if e[1] > .25:
                        out.append([m[0], m[2], max(e[0], e[2]) / 2, 0, q[:, 1].min(), q[:, 1].max(), 3, idr.index(ruta)])
            f = f[largo]
        for s in segmentos(p, f) if len(f) else []:
            out.append(s + [['concrete', 'steel', 'stone'].index(mat), idr.index(ruta)])
    A = np.array(out)
    # Solo lo que un carro puede tocar: entre 1 m bajo la via y 2,5 m por encima de alguna ruta cercana.
    EJ = np.vstack([p for _, p in RUTAS])
    y = EJ[EJE.query((A[:, :2] + np.where(A[:, 6:7] == 3, A[:, :2], A[:, 2:4])) / 2)[1], 1]
    A = A[(A[:, 4] < y + 2.5) & (A[:, 5] > y - 1)]
    print('choques', len(A), np.bincount(A[:, 6].astype(int)))
    B = np.round(A[:, :6] * 100)
    B[:, 4:6] -= 200000
    open(PUB + 'choques.bin', 'wb').write(gzip.compress(np.c_[B, A[:, 6:]].astype('<i4').T.tobytes(), 9, mtime=0))


def arboles():
    out = []
    for n in NODOS:
        m = re.match(r'arboles_arbol(2?)_|(arbustos)_', n['n'])
        if n['t'] != 2 or not m:
            continue
        p, _, uv = web(n['v'])
        # Solo tarjetas completas: algunas matas traen una recortada, con un triangulo menos.
        q = n['f'].reshape(-1, 6).astype(int)
        q = q[(q[:, 0] == q[:, 3]) & (q[:, 2] == q[:, 4]) & (q[:, 5] == q[:, 0] + 3)][:, [0, 1, 2, 5]]
        p, uv = p[q], uv[q]
        c = p.mean(1)
        # Los cercanos son dos planos cruzados sobre el mismo punto; los lejanos, uno solo.
        uno = np.r_[True, np.abs(np.diff(c, axis=0)).max(1) > .05]
        p, uv, c = p[uno], uv[uno], c[uno]
        y = p[:, :, 1].min(1)
        ancho = np.linalg.norm(p[:, 0, [0, 2]] - p[:, 1, [0, 2]], axis=1)
        if m[2]:
            tipo = 32 + np.searchsorted([.2, .5], uv[:, :, 0].mean(1))
        else:
            tipo = np.floor(uv[:, :, 0].min(1) * 4 + .02) + 4 * np.floor(uv[:, :, 1].min(1) * 4 + .02) + (16 if m[1] else 0)
        out.append(np.c_[c[:, 0] * 10, c[:, 2] * 10, (y - 2000) * 20, (p[:, :, 1].max(1) - y) * 20, ancho * 20, tipo])
    A = np.round(np.vstack(out)).astype(int)
    A = A[np.lexsort((A[:, 0], A[:, 1] // 500))]
    print('arboles', len(A), np.bincount(A[:, 5]), 'alto', np.percentile(A[:, 3] / 20, [1, 50, 99]))
    open(PUB + 'arboles.bin', 'wb').write(gzip.compress(A.astype('<i4').T.tobytes(), 9, mtime=0))


def farolas():
    """Los bombillos del alumbrado publico: x, z y altura, en decimetros."""
    c = np.vstack([web(n['v'])[0].reshape(-1, 8, 3).mean(1) for n in NODOS if n['t'] == 2 and n['n'].startswith('lampara_luz')])
    c = np.round(c * 10).astype(int)
    print('farolas', len(c))
    return c[np.lexsort((c[:, 0], c[:, 2]))][:, [0, 2, 1]].tolist()


def alturas():
    """Diferencia de altura, por etapa, entre el eje de route.js y la via del mod."""
    W = np.vstack([web(n['v'])[0] for n in NODOS if n['t'] == 2 and n['n'].startswith('1ROAD_via_')])
    out = {}
    for rid, P in RUTAS:
        d, i = cKDTree(P[:, [0, 2]]).query(W[:, [0, 2]])
        dy = W[:, 1] - P[i, 1]
        out[rid] = round(float(np.median(dy[(d < .4) & (np.abs(dy) < .5)])), 3)
    return out


F = empaca()
choques()
arboles()
if '--luces' in sys.argv:
    ventanas()
if BRUTO:
    laminas()
open(JUEGO + '/src/circunvalar/pista.js', 'w').write(
    '// Generado con tools/circunvalar/mod.py a partir de la pista 5.7.3 del mod.\n'
    'export const sheets=' + json.dumps(capas, separators=(',', ':')) + '\n'
    'export const bands=' + json.dumps(sorted(int(f[1:]) for f in F if f[0] == 'z')) + '\n'
    'export const lamps=' + json.dumps(farolas(), separators=(',', ':')) + '\n'
    'export const levels=' + json.dumps(alturas(), separators=(',', ':')) + '\n')
print({k: len(v) for k, v in capas.items()})
print(subprocess.check_output(['du', '-sh', PUB]).decode())
