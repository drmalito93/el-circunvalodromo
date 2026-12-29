"""Fit the steering wheel, gear lever, instruments and switches of the Curva Ciega cabin.

usage: python3 cabina.py car.bin renault-4-cabin.glb public/renault4

car.bin is what pack.py writes. renault-4-cabin.glb is "Cabina para el Renault
4" by the authors of Curva Ciega, CC BY 4.0, from ours/cabins in
https://github.com/anabelle/curva-ciega-piezas. The dash, doors and seats of
our own car stay. Its old wheel, needle, lever, dial sheet and switch blocks go.
Writes car.bin, tablero.webp (160 km/h, for the Master), tablero_180.webp (for
the Líder), their night versions and the grain of the grip and of the plastic.
Needs numpy, scipy and Pillow.
"""
import io
import json
import math
import struct
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components

target, source, out = sys.argv[1:4]
raw = open(target, 'rb').read()
size = struct.unpack('<I', raw[:4])[0]
header, blob = json.loads(raw[4:4 + size]), raw[4 + size:]
if 'needleTilt' in header:
    sys.exit('This car.bin already has the new cabin parts. Start from the one pack.py writes.')

raw = open(source, 'rb').read()
size = struct.unpack('<I', raw[12:16])[0]
gltf, chunk = json.loads(raw[20:20 + size]), raw[28 + size:]
TYPES = {5121: 'u1', 5123: '<u2', 5125: '<u4', 5126: '<f4'}
WIDTH = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}


def view(i):
    v = gltf['bufferViews'][i]
    return chunk[v.get('byteOffset', 0):v.get('byteOffset', 0) + v['byteLength']]


def accessor(i):
    a = gltf['accessors'][i]
    kind, width = np.dtype(TYPES[a['componentType']]), WIDTH[a['type']]
    data = np.frombuffer(view(a['bufferView']), kind, a['count'] * width, a.get('byteOffset', 0)).reshape(-1, width)
    return data / np.iinfo(kind).max if a.get('normalized') else data


def islands(points, faces):
    _, weld = np.unique(np.round(points, 4), axis=0, return_inverse=True)
    t = weld.ravel()[faces]
    n = t.max() + 1
    graph = coo_matrix((np.ones(2 * len(t)), (np.r_[t[:, 0], t[:, 1]], np.r_[t[:, 1], t[:, 2]])), (n, n))
    return connected_components(graph, False)[1][t[:, 0]]


def pitch(a):
    c, s = math.cos(a), math.sin(a)
    return np.array([[1, 0, 0], [0, c, -s], [0, s, c]])


HALF_TURN = np.diag([-1., 1, -1])
FACE = .19                                  # their instruments and switches lean by this
COLUMN = .43                                # their steering column
# Centres in their file, after the half turn: instruments, wheel.
GAUGE, WHEEL = np.array([-.289, .887, -.348]), np.array([-.275, .899, -.088])
wheel, wheel_tilt = np.array(header['pivots']['volante']), header['wheelTilt']

# Where each group lands in our dash.
SCALE = .68
CLUSTER = np.array([-.2815, .9868, -.3885])
POCKET = np.array([-.150, .9865, -.3835])
LEVER = np.array([-.0225, -.012, -.151])

parts, chunks, at = [], [], 0


def store(data):
    global at
    b = data.tobytes()
    b += bytes(-len(b) % 4)
    chunks.append(b)
    at += len(b)
    return at - len(b)


def add(part, material, xyz, normal, faces, uv=None, shade=None):
    """Weld equal corners, then quantise as pack.py does."""
    table = np.c_[np.round(xyz, 6), np.round(normal, 3)]
    if uv is not None:
        table = np.c_[table, np.round(uv, 5)]
    if shade is not None:
        table = np.c_[table, np.round(shade, 2)]
    _, first, index = np.unique(table[faces.ravel()], axis=0, return_index=True, return_inverse=True)
    used, index = faces.ravel()[first], index.ravel()
    xyz, normal = xyz[used], normal[used]
    normal = normal / np.maximum(np.linalg.norm(normal, axis=1, keepdims=True), 1e-9)
    low, span = xyz.min(0), float(np.ptp(xyz, axis=0).max()) or 1
    e = {'part': part, 'material': material, 'vertices': len(used), 'indices': len(index),
         'low': [round(float(v), 6) for v in low], 'span': round(span, 6)}
    e['position'] = store(np.c_[np.round((xyz - low) / span * 65535), np.zeros(len(used))].clip(0, 65535).astype('<u2'))
    e['normal'] = store(np.c_[np.round(normal * 127), np.zeros(len(used))].astype('i1'))
    if uv is not None:
        corner = uv[used].min(0)
        reach = float((uv[used] - corner).max()) or 1
        e['uvLow'], e['uvSpan'] = [round(float(v), 6) for v in corner], round(reach, 6)
        e['uv'] = store(np.round((uv[used] - corner) / reach * 65535).clip(0, 65535).astype('<u2'))
    if shade is not None:
        e['shade'] = store(np.round(shade[used] * 255).clip(0, 255).astype('u1'))
    e['index'] = store(index.astype('<u2' if len(used) < 65536 else '<u4'))
    parts.append(e)


# Our own car, without the pieces that are replaced.
for p in header['parts']:
    if p['part'] in ('volante', 'aguja', 'palanca') and not (p['part'] == 'volante' and p['material'] == 'rotulos'):
        continue
    if p['part'] == 'interior' and p['material'] == 'rotulos':
        # The old dial sheet. The badge of the fascia shares its mesh.
        sheet = True
    else:
        sheet = False
    n = p['vertices']
    q = np.frombuffer(blob, '<u2', n * 4, p['position']).reshape(-1, 4)[:, :3] / 65535 * p['span'] + p['low']
    normal = np.frombuffer(blob, 'i1', n * 4, p['normal']).reshape(-1, 4)[:, :3] / 127
    uv = None
    if 'uv' in p:
        uv = np.frombuffer(blob, '<u2', n * 2, p['uv']).reshape(-1, 2) / 65535 * p['uvSpan'] + p['uvLow']
    f = np.frombuffer(blob, '<u2' if n < 65536 else '<u4', p['indices'], p['index']).reshape(-1, 3).astype(int)
    lo, hi = q[f].min(1), q[f].max(1)
    if sheet:
        f = f[~((lo[:, 0] > -.37) & (hi[:, 0] < -.19) & (lo[:, 1] > .94))]
    if p['part'] == 'interior' and p['material'] == 'plastico_2_2_2':
        # Clear the four moulded blocks out of the switch pocket.
        f = f[~((lo[:, 0] > -.1735) & (hi[:, 0] < -.1255) & (lo[:, 1] > .9425) & (hi[:, 1] < 1.0305) & (lo[:, 2] > -.40))]
    if p['part'] == 'volante':
        # The maker's lozenge moves to the face of the new horn pad.
        middle = (q.min(0) + q.max(0)) / 2
        q = (q - middle) * [.92, .92, .5] + [0, -.0055, .0325]
    if len(f):
        add(p['part'], p['material'], q, normal, f, uv)

names = {'shadow': 'plastico_4_4_4', 'rubber': 'plastico_4_4_4', 'steel': 'cromo', 'chrome': 'cromo',
         'plastic': 'mandos', 'grip': 'aro', 'bezel': 'marco', 'needle': 'aguja', 'dial glass': 'cristal',
         'dials': 'tablero'}


def lamp(uv):
    """The telltale a dome shows, from its place on the sheet."""
    x, y = (uv.min(0) + uv.max(0)) / 2 * 1024
    for name, px, py in (('luces', 597, 210), ('aceite', 691, 408), ('freno', 785, 408), ('bateria', 879, 408)):
        if abs(x - px) < 20 and abs(y - py) < 20:
            return 'testigo_' + name
    return 'tablero'


found = {}
for node, mesh in (('cabin', 0), ('wheel', 1), ('glass', 2)):
    for prim in gltf['meshes'][mesh]['primitives']:
        a = prim['attributes']
        name = gltf['materials'][prim['material']]['name']
        if name not in names or node == 'glass' and name != 'dial glass':
            continue
        xyz = accessor(a['POSITION']).astype(float) @ HALF_TURN
        normal = accessor(a['NORMAL']).astype(float) @ HALF_TURN
        uv = accessor(a['TEXCOORD_0']).astype(float) if 'TEXCOORD_0' in a else None
        shade = accessor(a['COLOR_0'])[:, :3].astype(float) if 'COLOR_0' in a else None
        if shade is not None:
            shade = np.c_[shade, np.ones(len(shade))]
        faces = accessor(prim['indices']).reshape(-1, 3).astype(int)
        material = names[name]
        keep = uv if material in ('aro', 'mandos', 'tablero') else None
        if node == 'wheel':
            add('volante', material, xyz, normal, faces, keep, shade)
            continue
        label = islands(xyz, faces)
        for k in np.unique(label):
            f = faces[label == k]
            used = np.unique(f)
            p, d = xyz[used], normal[used]
            lo, hi = p.min(0), p.max(0)
            c, wide = (lo + hi) / 2, hi - lo
            remap = np.zeros(len(xyz), int)
            remap[used] = np.arange(len(used))
            f = remap[f]
            local = (p - GAUGE) @ pitch(FACE).T
            turned = d @ pitch(FACE).T
            lc = (local.min(0) + local.max(0)) / 2
            lw = np.ptp(local, axis=0)
            part, own = None, material
            if abs(c[0] - .039) < .002 and c[2] < -.1 and wide[0] < .07 and .74 < lo[1] and hi[1] < .96:
                # Lever and gaiter.
                part = 'interior' if hi[2] < -.34 and wide[2] < .2 else 'palanca'
                p = p + LEVER
                if name == 'dials':
                    own = 'pomo'
            elif node == 'glass' or abs(lc[0]) < .13 and abs(lc[1]) < .08 and -.03 < lc[2] < .04 and lw[0] < .26 \
                    and not (name == 'plastic' and lw[2] > .1):
                # The instruments, whole, a little smaller than theirs.
                part = 'interior'
                p, d = local * SCALE, turned
                if name == 'needle':
                    # At rest it lies along +X, about its spindle.
                    part, p = 'aguja', p - [-270 * 218 / 1024 / 1000 * SCALE, 0, 0]
                else:
                    p, d = p @ pitch(-FACE).T + CLUSTER, d @ pitch(-FACE).T
                if name == 'dials' and uv is not None and lw[0] < .03:
                    own = lamp(uv[used])
            elif abs(lc[0] - .162) < .01 and abs(lc[1]) < .08 and -.03 < lc[2] < .06 and lw[0] < .06:
                # Four rockers and their well, filling the pocket of our dash.
                part = 'interior'
                deep = .62
                if name == 'dials':
                    p = np.c_[(local[:, 0] - .162) * .74, (local[:, 1] - lc[1]) * .74 + lc[1] * .627, local[:, 2] * deep + .0006]
                    own = 'boton'
                elif name == 'shadow':
                    p = np.c_[(local[:, 0] - .162) * .96, local[:, 1] * .6, local[:, 2] * deep]
                else:
                    p = np.c_[(local[:, 0] - .162) * 1.02, local[:, 1] * .627, local[:, 2] * deep]
                d = turned
                p = p + POCKET
            elif abs(c[0] + .275) < .2 and .77 < lo[1] and hi[1] < .87 and -.27 < c[2] < -.16:
                # Column shroud and stalks follow our own wheel.
                part = 'interior'
                turn = pitch(wheel_tilt) @ pitch(COLUMN)
                p, d = (p - WHEEL) @ turn.T + wheel, d @ turn.T
            if not part:
                continue
            slot = found.setdefault((part, own), [])
            slot.append((p, d, f, keep[used] if keep is not None else None, shade[used] if shade is not None else None))

for (part, material), list_ in found.items():
    base, faces = 0, []
    for p, d, f, _, _ in list_:
        faces.append(f + base)
        base += len(p)
    join = lambda i: np.concatenate([x[i] for x in list_]) if list_[0][i] is not None else None
    add(part, material, join(0), join(1), np.concatenate(faces), join(3), join(4))
    print(part, material, len(np.concatenate(faces)), join(0).min(0).round(3), join(0).max(0).round(3))

# The sheet of the instruments, theirs up to 160 km/h and one of our own to 180.
image = lambda i: Image.open(io.BytesIO(view(gltf['images'][gltf['textures'][i]['source']]['bufferView']))).convert('RGB')
sheet = image(next(m for m in gltf['materials'] if m['name'] == 'dials')['pbrMetallicRoughness']['baseColorTexture']['index'])
K, CX, CY = 4, 242, 256
CREAM, ORANGE = (247, 241, 222), (255, 138, 30)
font = lambda s: ImageFont.truetype('/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf', s * K)


def faster():
    """The same dial, lettered to 180 km/h."""
    disc = Image.new('RGB', (1024 * K, 512 * K), (17, 17, 19))
    draw = ImageDraw.Draw(disc)
    place = lambda a, r: ((CX + r * math.sin(a)) * K, (CY - r * math.cos(a)) * K)
    turn = lambda v: math.radians(-156 + 312 * v / 180)

    def write(text, x, y, s, colour=CREAM, squeeze=.78):
        f = font(s)
        l, t, r, b = f.getbbox(text)
        tile = Image.new('L', (r - l, b - t), 0)
        ImageDraw.Draw(tile).text((-l, -t), text, 255, f)
        tile = tile.resize((max(1, round((r - l) * squeeze)), b - t), Image.LANCZOS)
        disc.paste(colour, (round(x * K - tile.width / 2), round(y * K - tile.height / 2)), tile)
    for v in range(0, 181, 10):
        a = turn(v)
        if v % 20:
            draw.line([place(a, 155), place(a, 206)], CREAM, 3 * K)
        else:
            draw.line([place(a, 119), place(a, 141)], ORANGE, 8 * K)
            x, y = place(a, 172 if v < 100 else 174)
            write(str(v), x / K, y / K, 35)
    # Top speed of the first three gears, as on their dial.
    for gear, v in ((1, 50), (2, 90), (3, 135)):
        x, y = place(turn(v), 128)
        draw.ellipse([x - 10 * K, y - 10 * K, x + 10 * K, y + 10 * K], ORANGE)
        write(str(gear), x / K, y / K, 13, (20, 20, 22), .9)
    write('km/h', CX, 428, 25)
    disc = disc.resize((1024, 512), Image.LANCZOS)
    result = sheet.copy()
    mask = Image.new('L', (1024 * K, 1024 * K), 0)
    ImageDraw.Draw(mask).ellipse([(CX - 209) * K, (CY - 209) * K, (CX + 209) * K, (CY + 209) * K], 255)
    mask = mask.resize((1024, 1024), Image.LANCZOS)
    page = Image.new('RGB', (1024, 1024))
    page.paste(disc, (0, 0))
    result.paste(page, (0, 0), mask)
    box = (160, 174, 324, 213)
    result.paste(sheet.crop(box), box[:2])
    return result


def night(day):
    """What glows when the lamps are on: lettering, pointers and a rim of light."""
    rgb = np.asarray(day).astype(float) / 255
    top, low = rgb.max(2), rgb.min(2)
    yy, xx = np.mgrid[:1024, :1024]
    r = np.hypot(xx - CX, yy - CY)
    ink = np.clip((top - .35) / .4, 0, 1)
    warm = np.clip((top - low - .3) / .3, 0, 1)[..., None]
    # Bulbs behind green gel; the orange marks keep their own colour.
    glow = ink[..., None] * ((1 - warm) * np.array([.62, 1, .70]) + warm * np.array([1, .42, .06]))
    dial = r < 212
    glow[dial] += (np.array([.020, .055, .038]) * (.35 + .65 * (r[dial] / 212)[:, None] ** 2))
    drums = (abs(xx - 242) < 78) & (abs(yy - 193) < 18)
    glow[drums] *= .45
    # Lamps in the panel stay dark until something lights them.
    panel = (yy < 512) & ~dial & ~((xx > 470) & (xx < 640) & (yy > 360) & (yy < 434))
    glow[panel] = 0
    for x, y, colour in ((597, 210, (.10, 1, .42)), (691, 408, (1, .10, .05)), (785, 408, (1, .10, .05)), (879, 408, (1, .10, .05))):
        # Within the dome, so nothing shows on the sheet behind it.
        near = np.hypot(xx - x, yy - y) < 31
        glow[near] = np.array(colour) * (.55 + .2 * (1 - np.hypot(xx - x, yy - y)[near] / 31))[:, None]
        mark = near & (low > .55)
        glow[mark] = np.array(colour) * .3 + .7
    return Image.fromarray(np.round(glow.clip(0, 1) * 255).astype('u1'))


for name, page in (('tablero', sheet), ('tablero_180', faster())):
    page.save(f'{out}/{name}.webp', quality=90, method=6)
    night(page).save(f'{out}/{name}_noche.webp', quality=88, method=6)
for name, material in (('grano_aro', 'grip'), ('grano_mandos', 'plastic')):
    m = next(m for m in gltf['materials'] if m['name'] == material)
    image(m['normalTexture']['index']).resize((512, 512), Image.LANCZOS).save(f'{out}/{name}.webp', quality=82, method=6)

plain = lambda c, rough, metal=0, **more: {'color': c, 'opacity': 1, 'metalness': metal, 'roughness': rough, 'map': None, 'cutout': False, **more}
header['materials'].update({
    'aro': plain([.075, .076, .078], .72, grain='grano_aro'),
    'mandos': plain([.062, .063, .065], .62, grain='grano_mandos'),
    'marco': plain([.024, .024, .025], .22),
    'aguja': plain([1, .47, .057], .5),
    'cristal': {**plain([.6, .66, .66], .06), 'opacity': .07},
    **{k: plain([1, 1, 1], .5, map='tablero')
       for k in ('tablero', 'boton', 'pomo', 'testigo_luces', 'testigo_aceite', 'testigo_freno', 'testigo_bateria')}})
header['parts'] = parts
spindle = np.array([-270 * 218 / 1024 / 1000 * SCALE, 0, 0]) @ pitch(-FACE).T + CLUSTER
header['pivots']['aguja'] = [round(float(v), 5) for v in spindle]
header['needleTilt'] = -FACE
head = json.dumps(header, separators=(',', ':')).encode()
head += b' ' * (-len(head) % 4)
open(f'{out}/car.bin', 'wb').write(struct.pack('<I', len(head)) + head + b''.join(chunks))
print(len(parts), 'parts', 4 + len(head) + at, 'bytes')
