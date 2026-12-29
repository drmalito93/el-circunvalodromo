"""Pack the cabin that the authors of Curva Ciega made for the Isuzu NPR.

usage: python3 npr_cabina.py <npr-cabin.glb> <out.bin>

The source is ours/cabins/npr-cabin.glb of github.com/anabelle/curva-ciega-piezas,
CC BY 4.0; its surfaces are scans by Poly Haven, CC0. It is turned to our axes
(nose at -Z) and moved into the cab of npr.py. The game has its own glass, mirrors,
wipers and moving needle, so those stay behind. The gear lever becomes a part of
its own. One file: header, geometry and pictures.
"""
import io
import json
import struct
import sys

import numpy as np
from PIL import Image
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components

UP, BACK = 1.04, -2.54           # from the source's floor and origin to ours
LEVER = np.array([0, .385, .236])  # foot of the gear lever, in the source
SKIP = {'mirror', 'wiper', 'wiper rubber', 'windscreen', 'side glass', 'dial glass'}
SIZE = 512

raw = open(sys.argv[1], 'rb').read()
n = struct.unpack('<I', raw[12:16])[0]
doc, blob = json.loads(raw[20:20 + n]), raw[28 + n:]


def fit(v):
    """Lean the screen frame back to our glass, and keep the lining inside the body."""
    t = np.clip((v[:, 1] - 1.62) / .75, 0, 1)
    t = t * t * (3 - 2 * t)
    v[:, 1] -= .038 * t
    v[:, 2] += .05 * t * np.clip((-2.6 - v[:, 2]) / .3, 0, 1)
    half = np.interp(v[:, 1], [1.6, 1.8, 2, 2.2, 2.3, 2.35, 2.4, 2.45], [1, .975, .955, .915, .895, .88, .865, .83]) - .012
    v[:, 0] = np.clip(v[:, 0], -half, half)
    return v


def view(i):
    v = doc['bufferViews'][i]
    return blob[v.get('byteOffset', 0):][:v['byteLength']]


def read(i):
    a = doc['accessors'][i]
    kind, wide = {5126: '<f4', 5123: '<u2', 5125: '<u4'}[a['componentType']], {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}[a['type']]
    return np.frombuffer(view(a['bufferView']), kind, a['count'] * wide, a.get('byteOffset', 0)).reshape(-1, wide)


def pieces(v, f):
    """Number every face by the connected piece it belongs to."""
    points, i = np.unique(v.round(4), axis=0, return_inverse=True)
    g = i.ravel()[f]
    links = coo_matrix((np.ones(2 * len(g)), (np.r_[g[:, 0], g[:, 1]], np.r_[g[:, 1], g[:, 2]])), (len(points),) * 2)
    return connected_components(links, False)[1][g[:, 0]]


body = b''


def store(data):
    """Append bytes on a multiple of four and say where they start."""
    global body
    body += b' ' * (-len(body) % 4)
    at = len(body)
    body += data if isinstance(data, bytes) else data.tobytes()
    return at


def picture(texture, size=SIZE, quality=82):
    image = Image.open(io.BytesIO(view(doc['images'][doc['textures'][texture['index']]['source']]['bufferView']))).convert('RGB')
    image.thumbnail((size, size), Image.LANCZOS)
    out = io.BytesIO()
    image.save(out, 'WEBP', quality=quality, method=6)
    return image, dict(at=store(out.getvalue()), bytes=out.tell())


header = dict(materials={}, parts=[])


def material(m):
    name = m['name']
    if name in header['materials']:
        return name
    p = m['pbrMetallicRoughness']
    rough = p['roughnessFactor']
    if 'metallicRoughnessTexture' in p:
        # The scan of the gloss is nearly even. Its mean stands in for it.
        scan = doc['images'][doc['textures'][p['metallicRoughnessTexture']['index']]['source']]['bufferView']
        rough *= np.asarray(Image.open(io.BytesIO(view(scan))).convert('RGB'))[..., 1].mean() / 255
    o = header['materials'][name] = dict(color=[round(c, 4) for c in p['baseColorFactor'][:3]], roughness=round(float(rough), 3), metalness=p['metallicFactor'])
    if 'baseColorTexture' in p:
        o['map'] = picture(p['baseColorTexture'], 1024 if name == 'dials' else SIZE)[1]
    if 'normalTexture' in m:
        o['normal'] = picture(m['normalTexture'], SIZE, 88)[1]
        o['relief'] = m['normalTexture']['scale']
    return name


def pack(part, name, v, normal, uv, shade, f):
    used, f = np.unique(f, return_inverse=True)
    v, normal, shade = v[used], normal[used], shade[used]
    low, span = v.min(0), float(np.ptp(v, 0).max())
    rows = [np.round((v - low) / span * 65535).astype('<u2'), np.round(normal * 127).astype('i1').view('u1').astype('<u2'), shade[:, None].astype('<u2')]
    if uv is not None:
        uv = uv[used]
        flat, wide = uv.min(0), float(np.ptp(uv, 0).max())
        rows.append(np.round((uv - flat) / wide * 65535).astype('<u2'))
    # Corners that agree in everything are one vertex.
    rows, i = np.unique(np.hstack(rows), axis=0, return_inverse=True)
    f = i.ravel()[f].reshape(-1, 3)
    f = f[(f[:, 0] != f[:, 1]) & (f[:, 1] != f[:, 2]) & (f[:, 0] != f[:, 2])]
    pad = np.zeros((len(rows), 1))
    p = dict(part=part, material=material(named[name]), vertices=len(rows), indices=f.size, low=[round(float(c), 6) for c in low], span=span,
             position=store(np.hstack([rows[:, :3], pad]).astype('<u2')), normal=store(np.hstack([rows[:, 3:6], rows[:, 6:7]]).astype('u1')))
    if uv is not None:
        p.update(uv=store(rows[:, 7:9].astype('<u2')), uvLow=[round(float(c), 6) for c in flat], uvSpan=wide)
    p['index'] = store(f.astype('<u2' if len(rows) < 65536 else '<u4'))
    header['parts'].append(p)
    print(part, name, len(rows), f.size // 3)


named = {m['name']: m for m in doc['materials']}
groups = {}
for node in doc['nodes']:
    if node['name'] not in ('cabin', 'steering wheel'):
        continue
    for p in doc['meshes'][node['mesh']]['primitives']:
        m = doc['materials'][p['material']]
        if m['name'] in SKIP:
            continue
        at = p['attributes']
        v, normal, f = read(at['POSITION']).astype(float), read(at['NORMAL']).astype(float), read(p['indices']).reshape(-1, 3).astype(int)
        uv = read(at['TEXCOORD_0']).astype(float) if 'TEXCOORD_0' in at else None
        shade = read(at['COLOR_0'])[:, 0] / 65535 * 255 if 'COLOR_0' in at else np.full(len(v), 255)
        part = np.full(len(f), 'volante' if node['name'] == 'steering wheel' else 'interior', object)
        if node['name'] == 'cabin':
            piece = pieces(v, f)
            for i in np.unique(piece):
                q = v[f[piece == i]].reshape(-1, 3)
                low, high = q.min(0), q.max(0)
                door, centre = abs(q[:, 0]).max() > 1, low[1] > 1.2 and np.ptp(q[:, 0]) < .3
                needle = m['name'] == 'needle' and low[0] > .5  # road speed: the game's own turns
                if m['name'] == 'vinyl' and abs(high[1] - .808) < .002 and abs(np.ptp(q[:, 0]) - .132) < .002:
                    # The housing of each vent breaks through the hood above it.
                    own = np.unique(f[piece == i])
                    v[own, 1] = np.minimum(v[own, 1], .770)
                if door or centre or needle:
                    part[piece == i] = None
                elif abs(low[0] + high[0]) < .01 and high[0] < .03 and low[2] > .2 and high[2] < .27 and high[1] > .59:
                    part[piece == i] = 'palanca'
        for k in ('interior', 'volante', 'palanca'):
            if not (part == k).any():
                continue
            w = (v - LEVER if k == 'palanca' else v) * [-1, 1, -1]
            if k == 'interior':
                w = fit(w + [0, UP, BACK])
            groups.setdefault((k, m['name']), []).append((w, normal * [-1, 1, -1], uv, shade, f[part == k]))
for (part, name), all_ in groups.items():
    count = np.cumsum([0] + [len(a[0]) for a in all_])
    v, normal, shade = (np.concatenate([a[i] for a in all_]) for i in (0, 1, 3))
    uv = None if all_[0][2] is None else np.concatenate([a[2] for a in all_])
    pack(part, name, v, normal, uv, shade, np.concatenate([a[4] + c for a, c in zip(all_, count)]))
text = json.dumps(header, separators=(',', ':')).encode()
text += b' ' * (-len(text) % 4)
with open(sys.argv[2], 'wb') as out:
    out.write(struct.pack('<I', len(text)) + text + body)
print(len(body) + len(text) + 4, 'bytes; lever at', (LEVER * [-1, 1, -1] + [0, UP, BACK]).round(3))
