"""Pack the Renault 4 GLB for the web game.

usage: python3 pack.py renault4_web.glb public/renault4

Writes car.bin (a JSON header, then quantised positions, normals, texture
coordinates and indices) and the three textures. Needs numpy and scipy. The
model is turned so its nose points at -Z, as every car in the game. The
steering wheel and the speedometer needle are laid flat on their own axes.
cabina.py then replaces
the wheel, lever, dials and switches. The stage builder can then turn each about its local Z.
"""
import json
import math
import struct
import sys

import numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components

source, out = sys.argv[1:3]
raw = open(source, 'rb').read()
size = struct.unpack('<I', raw[12:16])[0]
gltf = json.loads(raw[20:20 + size])
blob = raw[20 + size + 8:]
TYPES = {5121: 'u1', 5123: '<u2', 5125: '<u4', 5126: '<f4'}
WIDTH = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3}


def accessor(i):
    a = gltf['accessors'][i]
    v = gltf['bufferViews'][a['bufferView']]
    kind, width = np.dtype(TYPES[a['componentType']]), WIDTH[a['type']]
    start = v.get('byteOffset', 0) + a.get('byteOffset', 0)
    stride = v.get('byteStride', 0) or kind.itemsize * width
    rows = [np.frombuffer(blob, kind, width, start + k * stride) for k in range(a['count'])] \
        if stride != kind.itemsize * width else \
        np.frombuffer(blob, kind, a['count'] * width, start).reshape(-1, width)
    return np.array(rows)


def islands(points, faces):
    """Label each face with its connected component."""
    _, weld = np.unique(np.round(points, 4), axis=0, return_inverse=True)
    t = weld.ravel()[faces]
    n = t.max() + 1
    graph = coo_matrix((np.ones(2 * len(t)), (np.r_[t[:, 0], t[:, 1]], np.r_[t[:, 1], t[:, 2]])), (n, n))
    return connected_components(graph, False)[1][t[:, 0]]


def part(node, material, lo, hi):
    """Moving or replaced pieces that the model holds in larger meshes."""
    c = (lo + hi) / 2
    if node == 'carroceria' and material == 'cromo' and 1.03 < lo[1] and hi[1] < 1.2 and .43 < lo[2] < .45:
        return 'limpiabrisas'
    if node == 'interior' and abs(c[0]) < .04 and lo[1] > .78 and hi[1] < .92 and .25 < lo[2] and hi[2] < .64:
        return 'palanca'
    return node


def pitch(a):
    c, s = math.cos(a), math.sin(a)
    return np.array([[1, 0, 0], [0, c, -s], [0, s, c]])


HALF_TURN = np.diag([-1., 1, -1])
WHEEL_TILT = -math.atan2(.4676, .8839)
turns = {'volante': pitch(-WHEEL_TILT) @ HALF_TURN, 'llanta': np.eye(3)}
parts, chunks, at = [], [], 0


def store(data):
    global at
    b = data.tobytes()
    b += bytes(-len(b) % 4)
    chunks.append(b)
    at += len(b)
    return at - len(b)


for node in gltf['nodes'][1:]:
    turn = turns.get(node['name'], HALF_TURN)
    for p in gltf['meshes'][node['mesh']]['primitives']:
        attributes = p['attributes']
        points, normals = accessor(attributes['POSITION']).astype(float), accessor(attributes['NORMAL']).astype(float)
        uv = accessor(attributes['TEXCOORD_0']).astype(float) if 'TEXCOORD_0' in attributes else None
        faces = accessor(p['indices']).reshape(-1, 3).astype(int)
        material = gltf['materials'][p['material']]['name']
        label = islands(points, faces)
        groups = {}
        for k in np.unique(label):
            f = faces[label == k]
            q = points[f.ravel()]
            groups.setdefault(part(node['name'], material, q.min(0), q.max(0)), []).append(f)
        for name, f in groups.items():
            used, index = np.unique(np.concatenate(f), return_inverse=True)
            index = index.ravel()
            xyz, n = points[used] @ turn.T, normals[used] @ turn.T
            low, span = xyz.min(0), float((xyz.max(0) - xyz.min(0)).max()) or 1
            entry = {'part': name, 'material': material, 'vertices': len(used), 'indices': len(index),
                     'low': [round(float(v), 6) for v in low], 'span': round(span, 6)}
            entry['position'] = store(np.c_[np.round((xyz - low) / span * 65535), np.zeros(len(used))].astype('<u2'))
            entry['normal'] = store(np.c_[np.round(n * 127), np.zeros(len(used))].astype('i1'))
            if uv is not None:
                corner = uv[used].min(0)
                reach = float((uv[used] - corner).max()) or 1
                entry['uvLow'], entry['uvSpan'] = [round(float(v), 6) for v in corner], round(reach, 6)
                entry['uv'] = store(np.round((uv[used] - corner) / reach * 65535).astype('<u2'))
            entry['index'] = store(index.astype('<u2' if len(used) < 65536 else '<u4'))
            parts.append(entry)

names = ['letreros', 'tela', 'tapete']
for name, image in zip(names, gltf['images']):
    v = gltf['bufferViews'][image['bufferView']]
    open(f'{out}/{name}.webp', 'wb').write(blob[v['byteOffset']:v['byteOffset'] + v['byteLength']])
materials = {}
for m in gltf['materials']:
    pbr = m['pbrMetallicRoughness']
    texture = pbr.get('baseColorTexture')
    materials[m['name']] = {
        'color': pbr['baseColorFactor'][:3], 'opacity': pbr['baseColorFactor'][3], 'metalness': pbr['metallicFactor'],
        'roughness': pbr['roughnessFactor'], 'map': names[gltf['textures'][texture['index']]['extensions']
                                                          ['EXT_texture_webp']['source']] if texture else None,
        'cutout': m.get('alphaMode') == 'MASK', 'double': m.get('doubleSided', False)}
pivots = {n['name']: [round(float(v), 5) for v in (np.array(n['translation']) if n['name'] == 'llanta'
                                                    else HALF_TURN @ n['translation'])]
          for n in gltf['nodes'][1:] if 'translation' in n}
header = json.dumps({'parts': parts, 'materials': materials, 'pivots': pivots, 'wheelTilt': round(WHEEL_TILT, 5)},
                    separators=(',', ':')).encode()
header += b' ' * (-len(header) % 4)
open(f'{out}/car.bin', 'wb').write(struct.pack('<I', len(header)) + header + b''.join(chunks))
print(len(parts), 'parts', 4 + len(header) + at, 'bytes', pivots)
