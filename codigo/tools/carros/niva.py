"""Ready the Lada Niva of mckechniegreg6 for pack.py.

usage: python3 niva.py <lada-niva.glb> <niva.glb>

The source is a tired 2121 with its whole cabin: rust, one blue door, dirty
glass and no scale. This gives it the size of the real one, takes the rust and
the stains out, and names each piece by its kind for reglas.py. Each face of
the body and its trim goes by the colour that it had on its sheet. The cabin
keeps its two sheets, washed: the houndstooth of the seats is on them.
"""
import io
import json
import os
import re
import struct
import sys

import numpy as np
from PIL import Image
from scipy.ndimage import binary_closing, gaussian_filter

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from glb import load

LENGTH, TYRE = 3.72, .343      # 175/80 R16
# The source sits a little low, and its wheels are 5% too big.
TALLER, LIFT = 1.022, .016
# Pattern of object, kind. The first match wins; None drops the piece.
KINDS = [
    ('^(airfreshener|number_plate|guages_glass|guages_needle|fueltank)', None),
    ('^wheel', 'RUEDA'), ('^(bodyshell_low|door_skin|tailgate_low)', 'CARROCERIA'),
    ('^(steeringwheel)', 'volante'), ('^gearlever', 'palanca'), ('^rearview_mirror_mirror', 'retrovisor espejo'), ('^rearview', 'retrovisor'),
    ('^mirror_glass', 'espejo'), ('^headlight_lens', 'lente'), ('^(windows|door_glass|tailgate_glass)', 'vidrio'),
    ('^wiper', 'escobilla'), ('^(headlight_gasket|mirror|indicator_housing)', 'plastico'), ('^grille', 'persiana'),
    ('^headlight_low', 'FARO'), ('^(front_bumper|rear_bumper)', 'DEFENSA'), ('^(indicator|side_repeater|taillight)', 'LUZ'),
    ('^(badge|tailgate_handle|door_handle)', 'MANIJA'), ('^tailgate_hinge', 'pintura'),
    ('^exhaust', 'escape')]


def smooth(a, mask, r):
    """A blur that only looks at what is inside the mask."""
    w = gaussian_filter(mask.astype(float), r)
    return np.stack([gaussian_filter(a[..., i] * mask, r) for i in range(3)], -1) / np.maximum(w, 1e-6)[..., None]


def even(a, mask, r):
    """Take the stains out of a region: each patch goes to the mean of the whole."""
    return np.where(mask[..., None], a * a[mask].mean(0) / np.maximum(smooth(a, mask, r), 1), a)


def cut(points, normals, uv, axis, at):
    """Split loose triangles along a plane, so that each side can be another lens."""
    out = []
    for p, n, t in zip(points, normals, uv):
        d = abs(p[:, 0]) - at if axis == 0 else p[:, 1] - at
        up = d > 0
        if up.all() or not up.any():
            out.append((p, n, t))
            continue
        k = int(np.argmax(up) if up.sum() == 1 else np.argmin(up))
        i, j = (k + 1) % 3, (k + 2) % 3
        u, w = d[k] / (d[k] - d[i]), d[k] / (d[k] - d[j])
        out += zip(*[(np.array([a[k], a[k] + u * (a[i] - a[k]), a[k] + w * (a[j] - a[k])]), np.array([a[k] + u * (a[i] - a[k]), a[i], a[j]]),
                      np.array([a[k] + u * (a[i] - a[k]), a[j], a[k] + w * (a[j] - a[k])])) for a in (p, n, t)])
    return [np.array(a) for a in zip(*out)]


def wash(a, sheet):
    r, g, b = (gaussian_filter(a[..., i], 5) for i in range(3))
    # The frames of the doors and of the tailgate were blue paint over rust.
    frame = np.zeros(a.shape[:2], bool)
    x0, y0, x1, y1 = (597, 0, 850, 392) if sheet == 3 else (362, 688, 690, 985)
    frame[y0:y1, x0:x1] = True
    frame &= ~((r > 120) & (r > 1.1 * b) & (r < 1.5 * b))
    # Bright metal, which the game lifts further.
    metal = np.clip((a.min(2) - 95) / 60, 0, 1) * np.clip((40 - np.ptp(a, axis=2)) / 20, 0, 1)
    a = a * (1 - .36 * metal[..., None])
    if sheet == 3:
        box = np.zeros(a.shape[:2], bool)
        for x0, y0, x1, y1 in ((205, 9, 385, 444), (68, 503, 255, 704), (454, 392, 620, 726), (628, 392, 717, 776), (471, 765, 649, 935)):
            box[y0:y1, x0:x1] = True
        cloth = box & (r > 1.16 * b) & (r > 62)
        a = even(a, cloth, 11)
        # Dust on the vinyl.
        vinyl = ~cloth & (r < 92) & (r < 1.25 * b) & (b < 1.1 * r)
        dust = a - a[vinyl].mean(0)
        a = np.where(vinyl[..., None] & (abs(dust).max(2, keepdims=True) < 45), a - .7 * dust, a)
    else:
        blue = (binary_closing(b > 1.15 * r, iterations=12) & (r < 120)) | (b > 1.1 * r)
        a = np.where(blue[..., None], (22 + .2 * a.mean(2, keepdims=True)) * [1, .98, .95], a)
        busy = gaussian_filter(abs(a[..., 1] - gaussian_filter(a[..., 1], 3)), 5) > 9
        cream = (r > 105) & (b < r) & (r < 1.6 * b) & ~busy
        a = np.where(cream[..., None], a[cream].mean(0) + .15 * (a - a[cream].mean(0)), a)
    a = np.where(frame[..., None], [41, 40, 39], a)
    return np.clip(a, 0, 255)


def wheel(shade, relief):
    """Paint the slots, the nuts and the tread, which the source only has as relief."""
    x, y = (gaussian_filter(relief[..., i] / 127.5 - 1, .7) for i in (0, 1))
    curve = np.gradient(x, axis=1) - np.gradient(y, axis=0)
    occluded = shade[..., 0] / 255
    u, v = np.meshgrid(np.arange(1024), np.arange(1024))
    rims = (np.hypot(u - 672, v - 255) < 69) | (np.hypot(u - 489, v - 397) < 62)
    tone = np.where(rims, 196 * occluded ** .55 * np.clip(1 + 1.7 * curve, .35, 1.2), 34 * occluded ** 1.1)
    return np.repeat(np.clip(tone, 0, 232)[..., None], 3, 2)


prims, images, _ = load(sys.argv[1])
sheets = {}
for p in prims:
    if p['tex'] not in sheets:
        sheets[p['tex']] = np.asarray(Image.open(io.BytesIO(images[p['tex']])).convert('RGB')).astype(float)
ends = np.concatenate([p['v'][:, 2] for p in prims if 'bumper' in p['obj']])
scale = LENGTH / np.ptp(ends)
hub = {(s, e): None for s in (-1, 1) for e in (-1, 1)}
for p in prims:
    if p['obj'].startswith('wheel'):
        c = (p['v'].min(0) + p['v'].max(0)) / 2 * scale
        hub[np.sign(c[0]), np.sign(c[2])] = c
axle = np.mean([c[1] for c in hub.values()])
radius = axle + .0004 * scale

out = []
for p in prims:
    kind = next((k for pattern, k in KINDS if re.search(pattern, p['obj'])), None if p['obj'].startswith('guages_g') else 'cabina' if p['tex'] in (3, 18) else 'chasis')
    if kind is None:
        continue
    v, n, f = p['v'] * scale, p['n'], p['f']
    if kind == 'RUEDA':
        c = hub[tuple(np.sign((v.min(0) + v.max(0))[[0, 2]]))]
        v = (v - c) * [1, TYRE / radius, TYRE / radius] + [c[0], TYRE, c[2]]
    else:
        if kind == 'volante':
            # The hands of the game hold a rim of 19 cm.
            c = (v.min(0) + v.max(0)) / 2
            v = (v - c) * (.19 / (np.ptp(v[:, 0]) / 2 - .012)) + c
        v = v * [1, TALLER, 1] + [0, TYRE - axle * TALLER + LIFT, 0]
    sheet, uv = sheets[p['tex']], p['uv']
    if kind == 'LUZ' and p['obj'].startswith(('taillight', 'indicator')):
        # The lenses of a lamp share one sheet of glass. Cut it where they meet.
        back = p['obj'].startswith('taillight')
        q, m, t = v[f], n[f], uv[f]
        for axis, at in ((0, .345), (0, .576), (0, .428), (1, .697), (1, .742)) if back else ((0, .5486),):
            q, m, t = cut(q, m, t, axis, at)
        v, n, uv, f = q.reshape(-1, 3), m.reshape(-1, 3), t.reshape(-1, 2), np.arange(3 * len(q)).reshape(-1, 3)
    spots = np.einsum('kj,ijd->ikd', [[.34, .33, .33], [.7, .15, .15], [.15, .7, .15], [.15, .15, .7], [.45, .45, .1], [.1, .45, .45], [.45, .1, .45]], uv[f]) % 1
    dot = np.median(sheet[(spots[..., 1] * 1023).astype(int), (spots[..., 0] * 1023).astype(int)], 1)
    red, green, blue = dot.T
    bright, grey = dot.mean(1), np.ptp(dot, axis=1) / np.maximum(dot.max(1), 1)
    white = (bright > 150) & (grey < .14)
    if kind == 'RUEDA':
        kinds = np.where(bright > 120, 'rin', 'llanta')
    elif kind == 'CARROCERIA':
        kinds = np.where(white, 'cromo marco', np.where((bright < 72) & (grey < .25) & p['obj'].startswith('bodyshell'), 'hueco', 'pintura'))
    elif kind == 'FARO':
        kinds = np.where(white, 'faro', 'plastico')
    elif kind == 'DEFENSA':
        kinds = np.where(white, 'aluminio', 'plastico')
    elif kind == 'MANIJA':
        kinds = np.where(bright > 100, 'cromo', 'plastico')
    elif kind == 'LUZ':
        kinds = np.where((red > 1.9 * green) & (red > 90) & ('taillight' in p['obj']), 'stop', np.where((red > 1.7 * blue) & (red > 90), 'direccional', np.where(bright > 110, 'reversa', 'plastico')))
    else:
        kinds = np.full(len(f), kind)
    if kind == 'LUZ' and p['obj'].startswith(('taillight', 'indicator')):
        x, y = abs(v[f].mean(1)[:, 0]), v[f].mean(1)[:, 1]
        lens = (x > .576, (x > .428) & (y > .697) & (y < .742)) if back else (x > .5486, x > 0)
        kinds = np.where(back & (x < .345), 'plastico', np.where(lens[0], 'direccional', np.where(lens[1], 'reversa', 'stop')))
    for k in np.unique(kinds):
        out.append((str(k), p['obj'], v, n, uv, f[kinds == k], p['tex'] if p['tex'] in (3, 18) or kind == 'RUEDA' else None))

blob, views, accessors, meshes, nodes = bytearray(), [], [], [], []


def view(data):
    blob.extend(b'\0' * (-len(blob) % 4))
    views.append(dict(buffer=0, byteOffset=len(blob), byteLength=len(data)))
    blob.extend(data)
    return len(views) - 1


def accessor(a, kind, code):
    accessors.append(dict(bufferView=view(a.tobytes()), componentType=code, count=len(a), type=kind,
                          min=np.atleast_1d(a.min(0)).tolist(), max=np.atleast_1d(a.max(0)).tolist()))
    return len(accessors) - 1


pictures = []
relief = [np.asarray(Image.open(io.BytesIO(images[i])).convert('RGB')).astype(float) for i in (16, 17)]
for picture in (wash(sheets[3], 3), wash(sheets[18], 18), wheel(*relief)):
    png = io.BytesIO()
    Image.fromarray(picture.astype('u1')).save(png, 'PNG')
    pictures.append(dict(mimeType='image/png', bufferView=view(png.getvalue())))
for kind, name, v, n, uv, f, sheet in out:
    used, f = np.unique(f, return_inverse=True)
    f = f.reshape(-1, 3)
    meshes.append(dict(primitives=[dict(attributes=dict(POSITION=accessor(v[used].astype('<f4'), 'VEC3', 5126), NORMAL=accessor(n[used].astype('<f4'), 'VEC3', 5126),
                                        TEXCOORD_0=accessor(uv[used].astype('<f4'), 'VEC2', 5126)), indices=accessor(f.astype('<u4').ravel(), 'SCALAR', 5125),
                                        material={None: 0, 3: 1, 18: 2, 15: 3}[sheet])]))
    nodes.append(dict(name=kind + ' ' + name.replace('_low', '').split('_niva')[0], mesh=len(meshes) - 1))
blob.extend(b'\0' * (-len(blob) % 4))
head = json.dumps(dict(asset=dict(version='2.0'), scene=0, scenes=[dict(nodes=list(range(len(nodes))))], nodes=nodes, meshes=meshes, images=pictures,
                       textures=[dict(source=i) for i in range(3)], accessors=accessors, bufferViews=views, buffers=[dict(byteLength=len(blob))],
                       materials=[dict(name='niva'), *(dict(name=name, pbrMetallicRoughness=dict(baseColorTexture=dict(index=i))) for i, name in enumerate(('hoja', 'hoja', 'rueda')))])).encode()
head += b' ' * (-len(head) % 4)
with open(sys.argv[2], 'wb') as file:
    file.write(struct.pack('<4sII', b'glTF', 2, 28 + len(head) + len(blob)) + struct.pack('<I4s', len(head), b'JSON') + head + struct.pack('<I4s', len(blob), b'BIN\0') + blob)
for kind in sorted({k for k, *_ in out}):
    q = np.concatenate([v[f].reshape(-1, 3) for k, _, v, _, _, f, _ in out if k == kind])
    print(kind, len(q) // 3, q.min(0).round(3), q.max(0).round(3))
