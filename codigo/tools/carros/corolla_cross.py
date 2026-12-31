"""Ready the Toyota Corolla Cross of niev for pack.py.

usage: python3 corolla_cross.py <toyota-corolla-cross.glb> <corollacross.glb>

The source is a closed shell with no cabin, and names its materials well. This
names each piece by its kind, as reglas.py expects, and sets apart the few that
share a material with others: the wipers, the reflectors of the headlamps, the
frame of the grille and the lower lips of the bumpers. The cars that Brazil
sends to Colombia wear those lips in the colour of the body, not in silver.
The game draws the cabin: src/cars/bogota/corollacross.js.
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

KINDS = {
    'Mirrors': 'espejo', 'Reflector': 'reflector', 'SignalLights': 'ambar', 'BlackTrims': 'plastico', 'BrakeLights1': 'oscura', 'BrakeLights2': 'stop',
    'BrakeLightsBase': 'marco', 'BrakeLightsGlass': 'lente', 'BrakeRotors': 'disco', 'BrakeRotors2': None, 'Calipers': None, 'Chrome1': 'cromo',
    'Default_Material': 'gris', 'Exhausts': 'escape', 'Grille1': 'parrilla', 'Grille2': 'radiador', 'HeadLightsBase': 'marco', 'HeadLightsGlass': 'lente',
    'HybridBadge': 'azul', 'Platinum_White_Pearl_Mica': 'pintura', 'Rims1': 'rin', 'Rims2': 'hueco', 'Tires': 'llanta', 'UnderCarrier': 'chasis',
    'Windows': 'vidrio', 'WindowsTrims': 'marco'}
# Whole pieces, by the box that holds them on the source: new kind, old kind, low, high.
BOXES = [
    ('escobilla', 'plastico', (.40, 1.05, -1.22), (1.60, 1.14, -1.04)),
    ('labio', 'cromo', (.46, .26, -.20), (1.72, .36, -.03)),
    ('labio', 'cromo', (.50, .44, -4.56), (1.68, .58, -4.46)),
    ('aro', 'cromo', (.50, .60, -.12), (1.68, .93, -.01)),
    # The badge lies inside the frame of the grille.
    ('cromo', 'cromo', (1.00, .76, -.08), (1.18, .89, -.05)),
    # Projectors, daytime strips and fog lamps.
    ('faro', 'cromo', (.24, .84, -.48), (.35, .92, -.43)), ('faro', 'cromo', (1.83, .84, -.48), (1.94, .92, -.43)),
    ('faro', 'cromo', (.41, .86, -.37), (.64, .91, -.09)), ('faro', 'cromo', (1.54, .86, -.37), (1.77, .91, -.09)),
    ('faro', 'cromo', (.51, .38, -.12), (.59, .45, -.09)), ('faro', 'cromo', (1.60, .38, -.12), (1.67, .45, -.09)),
    # Signals in the mirrors: they do not light with the headlamps.
    ('opaca', 'lente', (-.01, 1.13, -1.85), (.10, 1.18, -1.68)), ('opaca', 'lente', (2.08, 1.13, -1.85), (2.19, 1.18, -1.68))]

CABIN = np.array([1.09, 1.12, -2.35])


def islands(P):
    _, weld = np.unique(P.reshape(-1, 3).round(4), axis=0, return_inverse=True)
    t = weld.reshape(-1, 3)
    n = t.max() + 1
    return connected_components(coo_matrix((np.ones(2 * len(t)), (np.r_[t[:, 0], t[:, 1]], np.r_[t[:, 1], t[:, 2]])), (n, n)), False)[1][t[:, 0]]


found = {}
for p in load(sys.argv[1])[0]:
    kind = KINDS[p['mat'].split('Corolla_Cross_')[1]]
    if kind:
        found.setdefault(kind, []).append((p['v'][p['f']], p['n'][p['f']]))
out = {}
for kind, parts in found.items():
    P, N = (np.concatenate(a) for a in zip(*parts))
    label = islands(P)
    names = np.full(len(P), kind, dtype=object)
    for k in range(label.max() + 1):
        s = label == k
        r = P[s].reshape(-1, 3)
        for name, of, low, high in BOXES:
            if of == kind and (r > low).all() and (r < high).all():
                names[s] = name
    if kind == 'pintura':
        # Folded edges of the doors and pillars that face the cabin: dark, as its lining.
        middle = P.mean(1)
        away = CABIN - middle
        facing = (N.mean(1) * away).sum(1) / np.linalg.norm(away, axis=1)
        names[(facing > .15) & (middle[:, 1] > 1.09) & (abs(away[:, 0]) < .86) & (abs(away[:, 2]) < 1.75)] = 'marco'
    for name in set(names):
        s = names == name
        out.setdefault(name, []).append((P[s], N[s]))

g = {'asset': {'version': '2.0', 'generator': 'corolla_cross.py'}, 'scene': 0, 'scenes': [{'nodes': list(range(len(out)))}],
     'nodes': [], 'meshes': [], 'accessors': [], 'bufferViews': [], 'materials': [{'name': k, 'doubleSided': True} for k in sorted(out)]}
blob = b''


def store(data, kind, component, **more):
    global blob
    g['bufferViews'].append({'buffer': 0, 'byteOffset': len(blob), 'byteLength': data.nbytes})
    g['accessors'].append({'bufferView': len(g['bufferViews']) - 1, 'componentType': component, 'count': len(data), 'type': kind, **more})
    blob += data.tobytes()
    return len(g['accessors']) - 1


for i, k in enumerate(sorted(out)):
    P, N = (np.concatenate(q) for q in zip(*out[k]))
    # Nose at -Z.
    P, N = P * [-1, 1, -1], N * [-1, 1, -1]
    print(k, len(P), P.min((0, 1)).round(3), P.max((0, 1)).round(3))
    used, index = np.unique(np.c_[P.reshape(-1, 3), N.reshape(-1, 3)].astype('<f4'), axis=0, return_inverse=True)
    v = np.ascontiguousarray(used[:, :3])
    g['meshes'].append({'primitives': [{'attributes': {
        'POSITION': store(v, 'VEC3', 5126, min=v.min(0).tolist(), max=v.max(0).tolist()),
        'NORMAL': store(np.ascontiguousarray(used[:, 3:]), 'VEC3', 5126)},
        'indices': store(index.ravel().astype('<u4'), 'SCALAR', 5125), 'material': i}]})
    g['nodes'].append({'name': 'corollacross', 'mesh': i})
g['buffers'] = [{'byteLength': len(blob)}]
text = json.dumps(g, separators=(',', ':')).encode()
text += b' ' * (-len(text) % 4)
with open(sys.argv[2], 'wb') as f:
    f.write(struct.pack('<4sII', b'glTF', 2, 28 + len(text) + len(blob)) + struct.pack('<I4s', len(text), b'JSON') + text
            + struct.pack('<I4s', len(blob), b'BIN\0') + blob)
