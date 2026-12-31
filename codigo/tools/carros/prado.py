"""Ready the Toyota Prado of Andrew.Sardone for pack.py.

usage: python3 prado.py <land-cruiser.glb> <prado.glb>

The source is a J150 with five doors, in millimetres. Next to the real one it
is 5% too wide and 2% too low for its length, which this sets right, wheels
apart so that they stay round. Its dash belongs to another Toyota, and its
seats are rough: src/cars/bogota/prado.js draws the whole cabin instead. Each
piece that is left takes the name of its kind, for reglas.py.
"""
import json
import os
import re
import struct
import sys

import meshoptimizer
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from glb import load

LENGTH = 4.76
# Pattern of object, kind. The first match wins; None drops the piece.
KINDS = [
    # Cabin of the source, and its plates.
    ('^(door|stwheel|dash|int|plate)', None),
    ('^(chrome7|gum2_)', 'retrovisor'),
    # Wheels: tread, carcass, alloy, nuts, brake disc and cap.
    ('^(gum(3|11|15|19|01|08|16)_|gum12_)', 'llanta'),
    ('^gum(02|09|13|17|03|10|14|18)_', 'rueda oscuro'), ('^silver(0|02|05|08)_', 'rueda freno'),
    ('^(silver|chrome0[1456]_)', 'rueda rin'),
    ('^body', 'pintura'),
    # Lamps. The clear lens at the back never lights with the headlamps.
    ('^d glass01', 'lampara negro'), ('^d glass', 'vidrio'), ('^chrome2_', 'espejo'),
    ('^glass03_', 'lente trasero'), ('^glass02_', 'lente'), ('^(glass_|glass01_)', 'lente trasero'),
    ('^(chrome02|stripes)_', 'lampara cromo'), ('^chrome0_', 'cromo aro'), ('^chrome03_', 'lampara reversa'),
    ('^r glass', 'stop'), ('^(o glass|orange)', 'direccional'),
    ('^chrome5_', None), ('^(chrome(3|4)_)', 'emblema cromo'), ('^chrome', 'cromo'),
    ('^gum0_', 'escape'), ('^gum(04|05)_', 'grafito'), ('^gum1_', 'plastico'),
    ('^black m0_', 'escobilla'), ('', 'negro')]



def thin(v, f, error, crease=.8):
    """Fewer faces, none of them further than `error` metres from the source, and fresh normals."""
    u, weld = np.unique(v.round(4), axis=0, return_inverse=True)
    f = weld.ravel()[f]
    f = f[(f[:, 0] != f[:, 1]) & (f[:, 1] != f[:, 2]) & (f[:, 0] != f[:, 2])]
    rest = np.zeros(f.size, 'u4')
    if error:
        n = meshoptimizer.simplify(rest, f.astype('u4').ravel(), u.astype('f4'), target_index_count=30, target_error=error / np.ptp(u, 0).max())
        f = rest[:n].reshape(-1, 3).astype(int)
    q = u[f]
    face = np.cross(q[:, 1] - q[:, 0], q[:, 2] - q[:, 0])
    flat = face / np.maximum(np.linalg.norm(face, axis=1, keepdims=True), 1e-12)
    # Each corner averages the faces about it that lie nearly the same way.
    around = [[] for _ in u]
    for i, t in enumerate(f):
        for k in t:
            around[k].append(i)
    normal = np.array([[(face[near] * (flat[near] @ flat[i] > crease)[:, None]).sum(0) for near in (around[k] for k in t)] for i, t in enumerate(f)])
    return q.reshape(-1, 3), normal.reshape(-1, 3), np.arange(3 * len(f)).reshape(-1, 3)


prims, _, _ = load(sys.argv[1])
low = min(p['v'][:, 2].min() for p in prims if p['obj'].startswith('body'))
high = max(p['v'][:, 2].max() for p in prims if p['obj'].startswith('body'))
scale = LENGTH / (high - low)
stretch = np.array([.96, 1.017, 1]) * scale
# The middle of each tyre on the source, by side and end.
tyres = [p['v'] for p in prims if re.match('^gum(3|11|15|19)_', p['obj'])]
hubs = np.array([(v.min(0) + v.max(0)) / 2 for v in tyres])

out = []
for p in prims:
    kind = next(k for pattern, k in KINDS if re.search(pattern, p['obj']))
    if kind is None:
        continue
    v, n, f = p['v'], p['n'] / stretch, p['f']
    if kind == 'llanta' or kind.startswith('rueda'):
        hub = hubs[np.argmin(np.linalg.norm(hubs - (v.min(0) + v.max(0)) / 2, axis=1))]
        v, n, f = thin((v - hub) * scale, f, .0022 if kind == 'llanta' else .0009)
        v = v + hub * stretch
    elif kind == 'pintura':
        # The source bends the normals of a panel at its edges, over the lip of the
        # gap. With fewer faces that would smear across half a door.
        v, n, f = thin(v * stretch, f, 0)
    else:
        v = v * stretch
    n = n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9)
    out.append((kind, v, n, f))
ground = min(v[:, 1].min() for kind, v, _, _ in out if kind == 'llanta')

blob, views, accessors, meshes, nodes = bytearray(), [], [], [], []


def accessor(a, kind, code):
    views.append(dict(buffer=0, byteOffset=len(blob), byteLength=a.nbytes))
    blob.extend(a.tobytes())
    accessors.append(dict(bufferView=len(views) - 1, componentType=code, count=len(a), type=kind,
                          min=np.atleast_1d(a.min(0)).tolist(), max=np.atleast_1d(a.max(0)).tolist()))
    return len(accessors) - 1


for kind, v, n, f in out:
    v = v - [0, ground, 0]
    meshes.append(dict(primitives=[dict(attributes=dict(POSITION=accessor(v.astype('<f4'), 'VEC3', 5126), NORMAL=accessor(n.astype('<f4'), 'VEC3', 5126)),
                                        indices=accessor(f.astype('<u4').ravel(), 'SCALAR', 5125), material=0)]))
    nodes.append(dict(name=kind, mesh=len(meshes) - 1))
head = json.dumps(dict(asset=dict(version='2.0'), scene=0, scenes=[dict(nodes=list(range(len(nodes))))], nodes=nodes, meshes=meshes,
                       materials=[dict(name='prado')], accessors=accessors, bufferViews=views, buffers=[dict(byteLength=len(blob))])).encode()
head += b' ' * (-len(head) % 4)
with open(sys.argv[2], 'wb') as f:
    f.write(struct.pack('<4sII', b'glTF', 2, 28 + len(head) + len(blob)) + struct.pack('<I4s', len(head), b'JSON') + head + struct.pack('<I4s', len(blob), b'BIN\0') + blob)
for kind in sorted({k for k, *_ in out}):
    q = np.concatenate([v for k, v, _, _ in out if k == kind]) - [0, ground, 0]
    print(kind, sum(len(f) for k, _, _, f in out if k == kind), q.min(0).round(3), q.max(0).round(3))
