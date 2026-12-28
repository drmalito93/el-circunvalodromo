"""La camabaja con la Captiva encima, estacionada junto a la via. Sorpresa escondida en el mapa.

Uso: camabaja.py toma.json carpeta_del_juego [carpeta_de_una_pista ...]
toma.json es lo que devuelve take() en camabaja.html: el camion tal como sale en el garaje.
Escribe public/circunvalar/camabaja.bin y camabaja.webp para la version de navegador y, en cada
pista de Assetto Corsa, camabaja.kn5, que se agrega a todos sus models_*.ini.
El sitio (SITIO) va en coordenadas del mod; el juego lo lee del encabezado del .bin.
Necesita numpy, pillow, embreex y meshoptimizer.
"""
import sys, os, io, re, json, gzip, glob, base64, struct
import numpy as np
import meshoptimizer
from PIL import Image
from embreex import rtcore_scene
from embreex.mesh_construction import TriangleMesh

TOMA, JUEGO, *PISTAS = sys.argv[1:]
# Centro del camion, frente (x, z) y plano del suelo: altura en el centro, pendiente hacia atras y hacia su costado +b.
SITIO = dict(x=-127.42, z=12.86, frente=(-.39, -.92), y=12.86, atras=.02, lado=.02)
TX, TZ, Y0 = -12.6, -1369.6, 2690

# Por material: tipo, y cuanto puede moverse la superficie al simplificar (m).
VIDRIO, METAL, PINTURA, MATE, LETRERO, LUZ = 'vidrio', 'metal', 'pintura', 'mate', 'letrero', 'luz'


def tipo(p):
    m = p['material']
    if p['image'] >= 0 and re.search('plate|sign|lettering|Windscreen', m):
        return LETRERO
    if re.search('vidrio|lente', m):
        return VIDRIO
    if re.search('dome|marker$|direccional|beacon lamp', m):
        return LUZ
    if re.search('pintura|techo', m):
        return PINTURA
    if re.search('cromo|rin|espejo|chrome|mirror glass|Beacon mirror|faro|bow tie', m):
        return METAL
    return MATE


D = json.load(open(TOMA))
IM = []
for m in D['images']:
    im = Image.open(io.BytesIO(base64.b64decode(m['data'].split(',')[1]))).convert('RGBA')
    if m['mask']:
        a = im.getchannel('G')
        im = Image.new('RGBA', im.size, (247, 247, 243, 0))
        im.putalpha(a)
    IM.append(im)

# --- Lamina: letreros arriba, y abajo un cuadro liso por cada color -------------
LADO, CUADRO = 1024, 16
hoja = Image.new('RGBA', (LADO, LADO), (128, 128, 128, 255))
sitios, x, y, alto = {}, 0, 0, 0
usadas = sorted({p['image'] for p in D['parts'] if tipo(p) == LETRERO}, key=lambda i: -IM[i].height / IM[i].width)
for i in usadas:
    im = IM[i]
    w = 1000 if D['images'][i]['mask'] else 500
    h = round(im.height * w / im.width)
    if x + w > LADO:
        x, y, alto = 0, y + alto + 8, 0
    im = im.resize((w, h), Image.LANCZOS)
    lleno = im.copy()
    if im.getchannel('A').getextrema()[0] == 0:    # el borde transparente lleva el color de la letra
        q = np.asarray(im).astype(float)
        c = (q[..., :3] * q[..., 3:]).sum((0, 1)) / q[..., 3].sum()
        q[..., :3] = np.where(q[..., 3:] < 8, c, q[..., :3])
        lleno = Image.fromarray(q.astype('u1'))
    hoja.paste(lleno, (x + 4, y + 4))
    sitios[i] = (x + 4, y + 4, w, h)
    x, alto = x + w + 12, max(alto, h + 8)
fila0 = y + alto + 8
colores = {}


def color(p):
    c = np.array([p['color'] >> 16, p['color'] >> 8 & 255, p['color'] & 255], float)
    if p['image'] >= 0:
        c *= np.asarray(IM[p['image']].convert('RGB')).reshape(-1, 3).mean(0) / 255
    c = tuple((np.round(c / 6) * 6).clip(0, 255).astype(int).tolist())
    k = colores.setdefault(c, len(colores))
    u, v = k % (LADO // CUADRO) * CUADRO, fila0 + k // (LADO // CUADRO) * CUADRO
    assert v + CUADRO <= LADO
    hoja.paste((*c, 255), (u, v, u + CUADRO, v + CUADRO))
    return (u + CUADRO / 2) / LADO, (v + CUADRO / 2) / LADO


# --- Lo que se ve desde afuera ---------------------------------------------------
grupos = []
for p in D['parts']:
    if p['material'] == 'Car lining':    # el reves de la pintura, que aqui se dibuja por los dos lados
        continue
    P, N = (np.array(p[k], 'f8').reshape(-1, 3) for k in ('position', 'normal'))
    F = np.array(p['index']).reshape(-1, 3)
    k = tipo(p)
    if k == LETRERO:
        im, (u0, v0, w, h) = D['images'][p['image']], sitios[p['image']]
        uv = np.array(p['uv']).reshape(-1, 2)
        v = 1 - uv[:, 1] if im['flip'] else uv[:, 1]
        UV = np.c_[(u0 + uv[:, 0].clip(0, 1) * w) / LADO, (v0 + v.clip(0, 1) * h) / LADO]
        P = P + N * .003
    else:
        UV = np.tile(color(p), (len(P), 1))
    grupos.append(dict(k=k, P=P, N=N, UV=UV, F=F, dentro=bool(re.match('interior|retrovisor', p['name'])) or 'wheel' in p['material'] and 'llanta' not in p['name']))
E_ = rtcore_scene.EmbreeScene()
T = np.vstack([g['P'][g['F']] for g in grupos if g['k'] not in (VIDRIO, LETRERO, LUZ)]).reshape(-1, 3).astype('f4')
TriangleMesh(E_, T, np.arange(len(T)).reshape(-1, 3).astype('i4'))
n = 72
sube = -.12 + 1.1 * (np.arange(n) + .5) / n
RAYOS = np.c_[np.sqrt(1 - sube ** 2) * np.cos(np.arange(n) * 2.39996), sube, np.sqrt(1 - sube ** 2) * np.sin(np.arange(n) * 2.39996)]
total = 0
for g in grupos:
    t = g['P'][g['F']]
    c = np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0])
    c /= np.maximum(np.linalg.norm(c, axis=1), 1e-12)[:, None]
    ve = np.zeros(len(t), int)
    # Los triangulos grandes pueden asomarse solo por una punta.
    for w in ((1 / 3, 1 / 3, 1 / 3), (.94, .03, .03), (.03, .94, .03), (.03, .03, .94), (.5, .5, 0), (0, .5, .5), (.5, 0, .5)):
        s = np.where((ve == 0) & ((w[0] == 1 / 3) | (np.ptp(t, axis=1).max(1) > .05)))[0]
        for d in RAYOS if len(s) else ():
            o = (np.einsum('ijk,j->ik', t[s], w) + d * .002 + np.sign(c[s] @ d)[:, None] * c[s] * .001).astype('f4')
            ve[s] += E_.run(o, np.repeat(d[None].astype('f4'), len(o), 0), output=1)['primID'] < 0
    total += len(t)
    if g['k'] not in (VIDRIO, LETRERO, LUZ):
        g['F'] = g['F'][ve > 0]


# --- Menos triangulos --------------------------------------------------------------
def aligerar(P, N, UV, F, error):
    q = np.c_[np.round(P, 4), np.round(N, 1), np.round(UV, 5)]
    _, a, b = np.unique(q, axis=0, return_index=True, return_inverse=True)
    P, N, UV, F = P[a], N[a], UV[a], b.reshape(-1)[F]
    F = F[(F[:, 0] != F[:, 1]) & (F[:, 1] != F[:, 2]) & (F[:, 0] != F[:, 2])]
    if error and len(F) > 12:
        v = P.astype('f4').copy(order='C')
        i = F.astype('u4').ravel()
        out = np.zeros_like(i)
        k = meshoptimizer.simplify(out, i, v, target_index_count=0, target_error=error / np.ptp(P, axis=0).max())
        F = out[:k].reshape(-1, 3).astype(int)
    u, b = np.unique(F, return_inverse=True)
    return P[u], N[u], UV[u], b.reshape(-1, 3)


MALLAS = {}
for g in grupos:
    if not len(g['F']):
        continue
    m = aligerar(g['P'], g['N'], g['UV'], g['F'], 0 if g['k'] == LETRERO else .035 if g['dentro'] else .0025 if g['k'] == PINTURA else .008)
    if len(m[3]):
        MALLAS.setdefault(g['k'], []).append(m)
for k, ms in MALLAS.items():
    base = np.cumsum([0] + [len(m[0]) for m in ms])
    MALLAS[k] = [np.vstack([m[i] for m in ms]) for i in range(3)] + [np.vstack([m[3] + b for m, b in zip(ms, base)])]
print('triangulos', total, '->', {k: len(m[3]) for k, m in MALLAS.items()}, sum(len(m[3]) for m in MALLAS.values()), 'colores', len(colores))

# --- Al sitio ------------------------------------------------------------------------
f = np.array([SITIO['frente'][0], 0, SITIO['frente'][1]])
f /= np.linalg.norm(f)
s = np.array([-f[2], 0, f[0]])
atras = -f + [0, SITIO['atras'], 0]
atras /= np.linalg.norm(atras)
lado = s + [0, SITIO['lado'], 0]
arriba = np.cross(atras, lado)
arriba /= np.linalg.norm(arriba) * np.sign(arriba[1])
R = np.array([np.cross(arriba, atras), arriba, atras])    # filas: ejes x, y, z del camion en el mod
C = np.array([SITIO['x'], SITIO['y'] - .01, SITIO['z']])
puesto = {k: (P @ R + C, N @ R, UV, F) for k, (P, N, UV, F) in MALLAS.items()}

# --- Version de navegador --------------------------------------------------------------
web = lambda P: np.c_[-P[:, 0] + TX, P[:, 1] + Y0, -P[:, 2] + TZ]
W = {k: (web(P), N * [-1, 1, -1], UV, F) for k, (P, N, UV, F) in puesto.items()}
todos = np.vstack([w[0] for w in W.values()])
lo, paso = todos.min(0), np.ptp(todos, axis=0).max() / 65535
# Choca como una caja: los cuatro costados del camion, en planta.
caja = np.array([[-1.14, 0, -3.6], [1.14, 0, -3.6], [1.14, 0, 4.0], [-1.14, 0, 4.0]]) @ R + C
cab, datos, o = [], [], 0
for k, (P, N, UV, F) in W.items():
    N = N / np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-9)
    b = [np.round((P - lo) / paso).astype('<u2').T.tobytes(), np.round(N * 127).astype('i1').T.tobytes(),
         np.round(UV * 65535).astype('<u2').T.tobytes(), F.astype('<u2').tobytes()]
    assert len(P) < 65536
    cab.append(dict(k=k, n=len(P), i=F.size, o=o))
    datos += b
    o += sum(map(len, b))
h = json.dumps(dict(base=lo.round(4).tolist(), paso=paso, caja=web(caja).round(2).tolist(), partes=cab), separators=(',', ':')).encode()
h += b' ' * (-len(h) % 4)
z = gzip.compress(len(h).to_bytes(4, 'little') + h + b''.join(datos), 9, mtime=0)
os.makedirs(JUEGO + '/public/circunvalar', exist_ok=True)
open(JUEGO + '/public/circunvalar/camabaja.bin', 'wb').write(z)
hoja.save(JUEGO + '/public/circunvalar/camabaja.webp', quality=88, method=6, exact=True)
print('web KB', len(z) >> 10, os.path.getsize(JUEGO + '/public/circunvalar/camabaja.webp') >> 10)

# --- Assetto Corsa -----------------------------------------------------------------------
I = lambda v: struct.pack('<i', v)
f4 = lambda *v: struct.pack('<%df' % len(v), *v)


def s_(t):
    b = t.encode()
    return I(len(b)) + b


def dds(im, formato):
    b, cabeza, n = [], None, 0
    im = im if formato == 'DXT5' else im.convert('RGB')
    while True:
        o = io.BytesIO()
        im.save(o, 'DDS', pixel_format=formato)
        d = o.getvalue()
        cabeza = cabeza or bytearray(d[:128])
        b.append(d[128:])
        n += 1
        if min(im.size) <= 4:
            break
        im = Image.merge(im.mode, [c.resize((im.width // 2, im.height // 2), Image.BOX) for c in im.split()])
    marcas = struct.unpack('<I', cabeza[8:12])[0]
    cabeza[8:12] = struct.pack('<I', marcas | 0x20000 | 0x80000)
    cabeza[20:24] = struct.pack('<I', len(b[0]))
    cabeza[28:32] = struct.pack('<I', n)
    cabeza[108:112] = struct.pack('<I', 0x401008)
    return bytes(cabeza) + b''.join(b)


#            shader, mezcla, ambiente, difuso, especular, exponente, recorte
SOMBRA = {PINTURA: ('ksPerPixel', 0, .40, .40, .35, 45, 0), MATE: ('ksPerPixel', 0, .38, .36, .05, 12, 0), METAL: ('ksPerPixel', 0, .40, .38, .6, 60, 0),
          LUZ: ('ksPerPixel', 0, .45, .40, .4, 50, 0), LETRERO: ('ksPerPixelAT', 1, .40, .40, .15, 25, .25), VIDRIO: ('ksPerPixel', 1, .30, .25, .9, 90, 0)}


def kn5():
    vidrio = Image.new('RGBA', (16, 16), (22, 32, 29, 92))
    tex = {'camabaja.dds': dds(hoja, 'DXT5'), 'camabaja_vidrio.dds': dds(vidrio, 'DXT5')}
    b = [b'sc6969', I(5), I(len(tex))]
    for n, d in tex.items():
        b += [I(1), s_(n), I(len(d)), d]
    ks = list(puesto)
    b.append(I(len(ks)))
    for k in ks:
        sh, mezcla, a, d, e, x, r = SOMBRA[k]
        b += [s_('camabaja_' + k), s_(sh), bytes([1 if k == VIDRIO else 0, 1 if k == LETRERO else 0]), I(0), I(6)]
        for n, v in (('ksAmbient', a), ('ksDiffuse', d), ('ksSpecular', e), ('ksSpecularEXP', x), ('ksEmissive', 0.), ('ksAlphaRef', r)):
            b += [s_(n), f4(v), bytes(36)]
        b += [I(1), s_('txDiffuse'), I(0), s_('camabaja_vidrio.dds' if k == VIDRIO else 'camabaja.dds')]
    nodos = []
    for k, (P, N, UV, F) in puesto.items():
        if k != LETRERO:    # las chapas son de una sola cara: se repiten al reves
            n = len(P)
            P, N, UV, F = np.vstack([P, P]), np.vstack([N, -N]), np.vstack([UV, UV]), np.vstack([F, F[:, ::-1] + n])
        for i in range(0, len(F), 20000):    # los indices son de 16 bits
            u, j = np.unique(F[i:i + 20000], return_inverse=True)
            nodos.append(('camabaja_%s_%d' % (k, i // 20000), k, P[u], N[u], UV[u], j.reshape(-1, 3), True, k == VIDRIO))
    # Caja que choca, sin dibujar.
    q = np.array([[-1.14, .0, -3.6], [1.14, .0, -3.6], [1.14, .0, 4.0], [-1.14, .0, 4.0], [-1.14, 2.5, -3.6], [1.14, 2.5, -3.6], [1.14, 2.5, 4.0], [-1.14, 2.5, 4.0]]) @ R + C
    F = np.array([[0, 4, 1], [1, 4, 5], [1, 5, 2], [2, 5, 6], [2, 6, 3], [3, 6, 7], [3, 7, 0], [0, 7, 4], [4, 7, 5], [5, 7, 6]])
    nodos.append(('1WALL_camabaja', MATE, q, np.tile([0, 1., 0], (8, 1)), np.full((8, 2), .5), F, False, False))
    b += [I(1), s_('camabaja.fbx'), I(len(nodos)), b'\1', f4(*np.eye(4).ravel())]
    for nm, k, P, N, UV, F, ve, tr in nodos:
        N = N / np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-9)
        tg = np.cross([0, 0, 1.], N)
        l = np.linalg.norm(tg, axis=1)[:, None]
        tg = np.where(l > 1e-3, tg / np.maximum(l, 1e-3), [1., 0, 0])
        V = np.hstack([P, N, UV, tg]).astype('<f4')
        c = (P.min(0) + P.max(0)) / 2
        assert len(P) < 65536
        b += [I(2), s_(nm), I(0), b'\1', bytes([1, 1, tr]), I(len(V)), V.tobytes(), I(F.size), F.astype('<u2').tobytes(), I(ks.index(k)), I(0),
              f4(0, 600), f4(*c, np.linalg.norm(P - c, axis=1).max()), b'\1' if ve else b'\0']
    return b''.join(b)


CREDITO = '''
Camabaja estacionada con la Chevrolet Captiva Sport (camabaja.kn5), modelos adaptados de Sketchfab, licencia CC BY 4.0:
- Camion: win850850th, https://sketchfab.com/3d-models/65acd1b0600b45b4b63e0cbd110ccb71
- Planchon: sahin.auto.garage.43, https://sketchfab.com/3d-models/64d06a6acd8e4b07a2f415bef5fb3885
- Captiva, a partir de la Opel Antara: szymonpasterczyk, https://sketchfab.com/3d-models/8c8162c11a364f95bf3adb0ee96fe5f2
'''
for pista in PISTAS:
    d = kn5()
    open(pista + '/camabaja.kn5', 'wb').write(d)
    for ini in glob.glob(pista + '/models_*.ini'):
        t = open(ini).read()
        if 'camabaja.kn5' not in t:
            open(ini, 'w').write(t.rstrip() + '\n\n[MODEL_%d]\nFILE=camabaja.kn5\nPOSITION=0,0,0\nROTATION=0,0,0\n\n' % len(re.findall(r'\[MODEL_', t)))
    c = pista + '/CREDITOS.txt'
    t = open(c, encoding='utf-8').read() if os.path.exists(c) else ''
    if 'camabaja.kn5' not in t:
        open(c, 'w', encoding='utf-8').write(t.rstrip() + '\n' + CREDITO)
    print(pista, 'kn5 MB', round(len(d) / 1e6, 1))
