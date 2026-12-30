"""Ready the Nissan March of BHP3D for pack.py.

usage: python3 march.py <nissan_micra.glb> <march.glb>

The source is whole, with its cabin. This drops what nobody sees (it carries
the engine twice), sets apart the pieces that move in the game (the steering
wheel, the gear lever and the inner mirror), takes out the needles, which the
game draws, and the screens that the cars sold in Colombia did not have.
Objects keep the names of the source, so that reglas.py can sort them.
"""
import json
import os
import struct
import sys

import numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from glb import load

# The rim of the wheel, measured on the source: its middle, axis and radius.
HUB, AXIS, RIM = np.array([-.3326, .9618, -.2783]), np.array([0, .5044, .8635]), .2016
# Whole pieces, by the box that holds them: name, patterns of object, low, high.
BOXES = [
    ('x', 'Interior_right front light', (-.41, .92, -.60), (-.33, .97, -.57)),
    ('x', 'K13_Int_Lights_chassis', (-.08, .88, -.50), (.08, .97, -.44)),
    ('x', 'K13_Int_Lights_chassis', (-.04, .73, -.44), (.04, .81, -.40)),
    ('palanca', 'Interior', (-.07, .46, -.35), (.07, .72, -.12)),
    ('retrovisor', 'Interior', (-.12, 1.28, -.33), (.11, 1.41, -.18)),
]


def islands(p):
    _, weld = np.unique(p['v'].round(4), axis=0, return_inverse=True)
    t = weld.ravel()[p['f']]
    n = t.max() + 1
    return connected_components(coo_matrix((np.ones(2 * len(t)), (np.r_[t[:, 0], t[:, 1]], np.r_[t[:, 1], t[:, 2]])), (n, n)), False)[1][t[:, 0]]


prims, images, source = load(sys.argv[1])
scales = {m['name']: m['pbrMetallicRoughness']['baseColorTexture'].get('extensions', {}).get('KHR_texture_transform', {}).get('scale')
          for m in source['materials'] if 'baseColorTexture' in m.get('pbrMetallicRoughness', {})}
out = []
for p in prims:
    if p['obj'].startswith('Motor') or p['obj'] == 'Interior_primary_0':
        continue
    if p['uv'] is not None and scales.get(p['mat']):
        p['uv'] = p['uv'] * scales[p['mat']]
    names = np.full(len(p['f']), p['obj'], dtype=object)
    if p['obj'].startswith(('Interior', 'K13')):
        label, q = islands(p), p['v'][p['f']]
        for k in range(label.max() + 1):
            r = q[label == k].reshape(-1, 3)
            d = r - HUB
            along = d @ AXIS
            if np.linalg.norm(d - along[:, None] * AXIS, axis=1).max() < RIM + .003 and abs(along).max() < .075:
                names[label == k] = 'volante'
            for name, of, low, high in BOXES:
                if p['obj'].startswith(of) and (r > low).all() and (r < high).all():
                    names[label == k] = name
    for name in sorted(set(names) - {'x'}):
        f = p['f'][names == name]
        used, i = np.unique(f, return_inverse=True)
        out.append(dict(obj=name, mat=p['mat'], v=p['v'][used], n=p['n'][used], uv=p['uv'][used] if p['uv'] is not None else None, f=i.reshape(-1, 3), tex=p['tex'], col=p['col']))

blob, views, accessors, materials, meshes, nodes = bytearray(), [], [], [], [], []


def view(data):
    views.append(dict(buffer=0, byteOffset=len(blob), byteLength=len(data)))
    blob.extend(data + bytes(-len(data) % 4))
    return len(views) - 1


def accessor(a, kind, code):
    accessors.append(dict(bufferView=view(a.tobytes()), componentType=code, count=len(a), type=kind, min=a.min(0).tolist() if a.ndim > 1 else [int(a.min())], max=a.max(0).tolist() if a.ndim > 1 else [int(a.max())]))
    return len(accessors) - 1


pictures = [dict(bufferView=view(b), mimeType='image/png') for b in images]
seen = {}
for p in out:
    if p['mat'] not in seen:
        seen[p['mat']] = len(materials)
        look = dict(baseColorFactor=list(p['col']))
        if p['tex'] is not None:
            look['baseColorTexture'] = dict(index=p['tex'])
        materials.append(dict(name=p['mat'], pbrMetallicRoughness=look))
    at = dict(POSITION=accessor(p['v'].astype('<f4'), 'VEC3', 5126), NORMAL=accessor(p['n'].astype('<f4'), 'VEC3', 5126))
    if p['uv'] is not None:
        at['TEXCOORD_0'] = accessor(p['uv'].astype('<f4'), 'VEC2', 5126)
    meshes.append(dict(primitives=[dict(attributes=at, indices=accessor(p['f'].astype('<u4').ravel(), 'SCALAR', 5125), material=seen[p['mat']])]))
    nodes.append(dict(name=p['obj'], mesh=len(meshes) - 1))
head = json.dumps(dict(asset=dict(version='2.0'), scene=0, scenes=[dict(nodes=list(range(len(nodes))))], nodes=nodes, meshes=meshes, materials=materials,
                       textures=[dict(source=i) for i in range(len(pictures))], images=pictures, accessors=accessors, bufferViews=views, buffers=[dict(byteLength=len(blob))])).encode()
head += b' ' * (-len(head) % 4)
with open(sys.argv[2], 'wb') as f:
    f.write(struct.pack('<4sII', b'glTF', 2, 28 + len(head) + len(blob)) + struct.pack('<I4s', len(head), b'JSON') + head + struct.pack('<I4s', len(blob), b'BIN\0') + blob)
print({n: sum(len(p['f']) for p in out if p['obj'] == n) for n in ('volante', 'palanca', 'retrovisor')}, sum(len(p['f']) for p in out), 'triangles')
