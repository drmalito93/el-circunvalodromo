"""Build the tow truck: the cab and chassis of a 1998 Isuzu NPR with a separate flat bed.

usage: python3 npr.py <isuzu.glb> <bed.glb> <out.glb>

Both come from Sketchfab, CC BY 4.0: "1998 Isuzu Elf Npr" by win850850th and
"Realistic Tow Truck Flatbed" by sahin.auto.garage.43. The chassis is
stretched ahead of the rear axle to carry a bed for one car. The cab is right-hand drive in
the source: its steering wheel goes and the game draws the whole cabin. Each
material is named by its kind, for pack.py. Metres, nose at -Z, tyres on y=0,
middle of the axles on z=0.
"""
import json
import os
import struct
import sys

import fast_simplification
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from glb import load

SCALE, STRETCH, CUT = 1.08, 1.15, 1.08  # metres, once scaled
FRONT, REAR, HUB = -1.305, 1.775, .40    # axles in the source
WIDTH, DECK, GAP = 2.25, .55, .13        # bed: width, lowest point, distance to the cab
MID = (FRONT * SCALE + REAR * SCALE + STRETCH) / 2
AXIS = -.0175  # the cab stands a little off centre
KIND = {'Object_2': 'negro', 'Object_3': 'gris', 'Object_4': 'vidrio', 'Object_5': 'gris', 'Object_6': 'gris', 'Object_7': 'gris', 'Object_8': 'negro',
        'Object_9': 'pintura', 'Object_10': 'faro', 'Object_11': 'pintura', 'Object_12': 'chasis', 'Object_13': 'piso', 'Object_17': 'negro',
        'Object_18': 'negro', 'Object_19': 'pintura', 'Object_20': 'direccional', 'Object_22': 'espejo'}
cab, bed, _ = load(sys.argv[1])[0], load(sys.argv[2])[0], None
parts = {}


def add(kind, v, n, f):
    parts.setdefault(kind, []).append((v, n, f))


def place(v):
    v = v * SCALE
    v[:, 2] += np.where(v[:, 2] > CUT, STRETCH, 0) - MID
    return v


def crease(v, f, limit=.82):
    """Loose corners, each with the mean normal of the faces that nearly agree."""
    c = v[f]
    g = np.cross(c[:, 1] - c[:, 0], c[:, 2] - c[:, 0])
    size = np.linalg.norm(g, axis=1)
    f, c, g = f[size > 1e-10], c[size > 1e-10], g[size > 1e-10]
    h = g / np.linalg.norm(g, axis=1)[:, None]
    faces = [[] for _ in v]
    for i, t in enumerate(f):
        for j in t:
            faces[j].append(i)
    n = np.empty((len(f), 3, 3))
    for i, t in enumerate(f):
        for j in range(3):
            near = np.array(faces[t[j]])
            m = g[near[h[near] @ h[i] > limit]].sum(0)
            n[i, j] = m / np.linalg.norm(m)
    return c.reshape(-1, 3), n.reshape(-1, 3), np.arange(3 * len(f)).reshape(-1, 3)


for p in cab:
    v, n, f = p['v'], p['n'], p['f']
    if p['obj'] in ('Object_15', 'Object_16'):
        # Tyres and discs share one black material. The radius tells them apart.
        # Of the twin tyres behind only the outer one stays: the game adds the other.
        at = v[f]
        z = np.where(at[..., 2].mean(1) < 0, FRONT, REAR)[:, None]
        disc = np.hypot(at[..., 1] - HUB, at[..., 2] - z).max(1) < .285
        inner = (z[:, 0] == REAR) & (abs(at[..., 0]).mean(1) < .775)
        for kind, some in (('rin', disc & ~inner), ('llanta', ~disc & ~inner)):
            add(kind, place(v.copy()), n, f[some])
    elif p['obj'] in KIND:
        add(KIND[p['obj']], place(v.copy()), n, f)

# The lamps of the driver's side lie torn into their frame. Mirror the good pair over them.
for kind in ('faro', 'direccional', 'negro', 'gris'):
    good = []
    for i, (v, n, f) in enumerate(parts[kind]):
        side = v[f] - [AXIS, 0, 0]
        box = (side[..., 1].min(1) > .74) & (side[..., 1].max(1) < 1.115) & (side[..., 2].max(1) < -3.22) & (abs(side[..., 0]).min(1) > .5)
        left = side[..., 0].mean(1) < 0
        good.append((v * [-1, 1, 1] + [2 * AXIS, 0, 0], n * [-1, 1, 1], f[box & ~left][:, ::-1]))
        parts[kind][i] = v, n, f[~(box & left)]
    parts[kind] += good
# Lift the lenses off the frame that shares their surface.
for kind in ('faro', 'direccional'):
    parts[kind] = [(v + .005 * n, n, f) for v, n, f in parts[kind]]

# The rail of the bed stands behind the cab.
v, f, count = [], [], 0
for p in bed:
    v.append(p['v'])
    f.append(p['f'] + count)
    count += len(p['v'])
v, f = np.vstack(v), np.vstack(f)
v = np.c_[-v[:, 2], v[:, 1], v[:, 0]]
v *= WIDTH / np.ptp(v[:, 0])
v -= [(v[:, 0].min() + v[:, 0].max()) / 2, v[:, 1].min() - DECK, v[:, 2].min() - (-.84 * SCALE - MID + GAP)]
# The bed came with a guard rail low on each side, which would cut across the rear wheels.
low, high = v[f].min(1), v[f].max(1)
post = (low[:, 2] > 2.05) & (high[:, 2] < 2.2) & (high[:, 1] < .95) & (low[:, 1] < .86)
f = f[~((abs(v[f][..., 0]).min(1) > 1) & (high[:, 2] < 3.87) & ((low[:, 1] < .66) | post))]
# Its fixings leave long threads behind.
e = v[f][:, [1, 2, 0]] - v[f]
long = np.linalg.norm(e, axis=2).max(1)
area = np.linalg.norm(np.cross(e[:, 0], e[:, 1]), axis=1)
f = f[~((abs(v[f][..., 0]).min(1) > 1) & (long > 1) & (area < .02 * long) & (v[f][..., 1].max(1) < .86))]
v, i = np.unique(v.round(4), axis=0, return_inverse=True)
f = i.ravel()[f]
f = f[(f[:, 0] != f[:, 1]) & (f[:, 1] != f[:, 2]) & (f[:, 0] != f[:, 2])]
v, f = fast_simplification.simplify(v.astype('f4'), f.astype('i4'), target_count=15000)
v, n, f = crease(v.astype(float), f)
deck = (n.reshape(-1, 3, 3).mean(1)[:, 1] > .8) & (abs(v.reshape(-1, 3, 3).mean(1)[:, 0]) < WIDTH / 2 - .1) & (v.reshape(-1, 3, 3).mean(1)[:, 1] < 1.3)
add('lamina', v, n, f[deck])
add('planchon', v, n, f[~deck])

blob, doc = b'', dict(asset=dict(version='2.0', generator='npr.py'), scene=0, scenes=[dict(nodes=[])], nodes=[], meshes=[], materials=[], accessors=[], bufferViews=[])


def store(data, kind, component, **more):
    global blob
    doc['bufferViews'].append(dict(buffer=0, byteOffset=len(blob), byteLength=data.nbytes))
    blob += data.tobytes()
    doc['accessors'].append(dict(bufferView=len(doc['bufferViews']) - 1, componentType=component, count=len(data), type=kind, **more))
    return len(doc['accessors']) - 1


reach = []
for kind, list_ in parts.items():
    v = np.concatenate([a[f].reshape(-1, 3) for a, _, f in list_]).astype('f4')
    n = np.concatenate([b[f].reshape(-1, 3) for _, b, f in list_]).astype('f4')
    reach += [v.min(0), v.max(0)]
    doc['materials'].append(dict(name=kind, pbrMetallicRoughness=dict(baseColorFactor=[1, 1, 1, 1])))
    doc['meshes'].append(dict(primitives=[dict(attributes=dict(POSITION=store(v, 'VEC3', 5126, min=v.min(0).tolist(), max=v.max(0).tolist()), NORMAL=store(n, 'VEC3', 5126)), material=len(doc['materials']) - 1)]))
    doc['nodes'].append(dict(name=kind, mesh=len(doc['meshes']) - 1))
    doc['scenes'][0]['nodes'].append(len(doc['nodes']) - 1)
    print(kind, len(v) // 3)
doc['buffers'] = [dict(byteLength=len(blob))]
text = json.dumps(doc).encode()
text += b' ' * (-len(text) % 4)
with open(sys.argv[3], 'wb') as out:
    out.write(struct.pack('<4sII', b'glTF', 2, 28 + len(text) + len(blob)) + struct.pack('<I4s', len(text), b'JSON') + text + struct.pack('<I4s', len(blob), b'BIN\0') + blob)
low, high = np.min(reach, 0), np.max(reach, 0)
print('length for reglas.py', round(float(high[2] - low[2]), 4), low.round(3), high.round(3))
