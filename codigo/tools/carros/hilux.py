"""Turn the Toyota Hilux SRX 2019 from Sketchfab into the car of the game.

usage: python3 hilux.py <hilux.glb> <out.glb>

The original has no cabin, no floor and wheels an inch too large, on tread of
forty thousand faces each. This sorts its pieces, drops the double ones, brings
the body to the maker's figures, lines the bed in black and draws the tyres,
the wheel arches and the chassis. The game draws the cabin: hilux.js.

The result is in metres, nose at -Z, and names its materials by kind of piece,
as reglas.py expects.
"""
import json
import os
import struct
import sys

import fast_simplification
import numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from glb import load

# The maker's sheet for Colombia: 5,335 x 1,855 x 1,815 mm, 3,085 mm between axles, 265/65 R17.
LENGTH, WIDTH, HEIGHT, BASE, TRACK, RADIUS = 5.335, 1.855, 1.815, 3.085, 1.5425, .388
MIDDLE = 45.53
prims = load(sys.argv[1])[0]
raw = {}
for p in prims:
    raw.setdefault(p['mat'], []).append((p['v'][p['f']], p['n'][p['f']]))
raw = {k: tuple(np.concatenate(a) for a in zip(*v)) for k, v in raw.items()}


def islands(P):
    t = np.unique(P.reshape(-1, 3).round(3), axis=0, return_inverse=True)[1].reshape(-1, 3)
    n = t.max() + 1
    return connected_components(coo_matrix((np.ones(2 * len(t)), (np.r_[t[:, 0], t[:, 1]], np.r_[t[:, 1], t[:, 2]])), (n, n)), False)[1][t[:, 0]]


# Where the maker's wheels stand, and how big they are.
tread = raw['PNEU_1'][0].reshape(-1, 3)
split = (tread[:, 2].min() + tread[:, 2].max()) / 2
ends = [tread[tread[:, 2] > split], tread[tread[:, 2] < split]]
axle = [(q[:, 2].min() + q[:, 2].max()) / 2 for q in ends]
hub = (tread[:, 1].min() + tread[:, 1].max()) / 2
body = raw['auto_7'][0].reshape(-1, 3)
bumper = raw['material'][0].reshape(-1, 3)
nose, tail = body[:, 2].max(), bumper[:, 2].min()
k = LENGTH / (nose - tail)
wide = WIDTH / np.ptp(body[:, 0])
tall = (HEIGHT - RADIUS) / (body[:, 1].max() - hub)
# Along the car the arches keep their shape; the rest gives or takes a little.
reach = .56
front, rear = -BASE / 2, BASE / 2
overhang = .97
knots = [nose, axle[0] + reach / k, axle[0] - reach / k, axle[1] + reach / k, axle[1] - reach / k, tail]
where = [front - overhang, front - reach, front + reach, rear - reach, rear + reach, front - overhang + LENGTH]
print('scales', round(k, 5), round(wide, 5), round(tall, 5), 'along', (np.diff(where) / -np.diff(knots) / k).round(3))


def place(P):
    z = P[..., 2]
    along = np.interp(-z, [-q for q in knots], where)
    along = np.where(z > nose, where[0] - (z - nose) * k, np.where(z < tail, where[-1] + (tail - z) * k, along))
    return np.stack([(MIDDLE - P[..., 0]) * wide, RADIUS + (P[..., 1] - hub) * tall, along], -1)


def turn(N):
    N = N * [-1 / wide, 1 / tall, -1 / k]
    return N / np.maximum(np.linalg.norm(N, axis=-1, keepdims=True), 1e-9)


out = {}


def add(kind, P, N):
    if len(P):
        out.setdefault(kind, []).append((P, N))


def pieces(name, choose, proud=None):
    """Each island goes where choose(low, high, faces, area rank) says, in the maker's units."""
    P, N = raw[name]
    label = islands(P)
    for i in range(label.max() + 1):
        s = label == i
        q = P[s].reshape(-1, 3)
        kind = choose(q.min(0), q.max(0), int(s.sum()))
        if kind:
            off = proud(q.min(0), q.max(0)) if proud else 0
            add(kind, place(P[s] + [0, 0, off]), turn(N[s]))


def lone(name, kind):
    """Glass comes as two skins. The outer one is enough."""
    P, N = raw[name]
    label = islands(P)
    kept = []
    # The skin farther from the middle of the cabin wins.
    size = lambda i: np.linalg.norm(P[label == i].reshape(-1, 3).mean(0) - [MIDDLE, 45, -90])
    for i in sorted(range(label.max() + 1), key=size, reverse=True):
        q = P[label == i].reshape(-1, 3)
        c = q.mean(0)
        if any(np.linalg.norm(c - o) < 6 for o in kept):
            continue
        kept.append(c)
        add(kind, place(P[label == i]), turn(N[label == i]))


# Paint. The inside of the bed gets a black liner; the skid plate is silver.
P, N = raw['auto_7']
at, facing = P.mean(1), np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0])
facing /= np.maximum(np.linalg.norm(facing, axis=1, keepdims=True), 1e-12)
side = np.sign(at[:, 0] - MIDDLE)
facing *= np.sign((facing * N.mean(1)).sum(1))[:, None]
# Every panel comes twice, back to back. Inside the cabin the second skin goes;
# in the bed it becomes the liner, a little off the metal.
twin = np.unique(np.sort(np.unique(P.reshape(-1, 3).round(3), axis=0, return_inverse=True)[1].reshape(-1, 3), 1), axis=0, return_inverse=True, return_counts=True)
twin = twin[2][twin[1].ravel()] > 1
heart = np.c_[np.full(len(at), MIDDLE), np.full(len(at), 36.), np.clip(at[:, 2], -120, -20)]
heart[at[:, 2] < -134.2, 2] = -165
inward = twin & (((at - heart) * facing).sum(1) < 0)
box_ = (at[:, 2] < -134.2) & (at[:, 2] > -190.8) & (at[:, 1] < 46.3)
bed = box_ & ((inward & (at[:, 1] > 24)) | ((abs(at[:, 0] - MIDDLE) < 34) & (facing[:, 0] * side < .3) & (facing[:, 1] > -.5) & ~twin))
bed &= ~((at[:, 2] < -190.3) & (facing[:, 2] < -.3))
gone = inward & ~bed
P = P + np.where((bed & inward)[:, None, None], .45 * facing[:, None], 0)
print('twins', int(twin.sum()), 'dropped', int(gone.sum()), 'bed', int(bed.sum()))
skid = (at[:, 1] < 17.3) & (at[:, 2] > -6.6) & (at[:, 0] > 27.3) & (at[:, 0] < 63.6) & (at[:, 1] > 13.2)
label = islands(P)
plate = np.zeros(len(P), bool)
for i in np.unique(label[skid]):
    if (label == i).sum() < 3200:
        plate |= label == i
for kind, s in (('forro', bed & ~plate), ('plata', plate), ('pintura', ~bed & ~plate & ~gone)):
    add(kind, place(P[s]), turn(N[s]))

pieces('auto_11', lambda lo, hi, n: 'escobilla' if 46 < hi[1] < 50 and lo[1] > 43 and hi[2] < -40 and lo[2] > -76 and hi[0] - lo[0] > 15 and n < 3000 else 'caucho')
at_wheel = lambda lo, hi: hi[1] < 24 and any(abs((lo[2] + hi[2]) / 2 - z) < 12 for z in axle) and hi[2] - lo[2] < 12
pieces('auto_6', lambda lo, hi, n: None if at_wheel(lo, hi) else 'hueco' if n == 116 else 'letras' if n > 11000 else 'cromo')
pieces('material', lambda lo, hi, n: None if n in (1132, 1980, 2) else 'caucho' if n in (229, 1850) else 'cuenco' if hi[1] > 30 and lo[2] > -30 else 'letras' if n == 1415 else 'cromo' if n == 446 else None)
pieces('material_4', lambda lo, hi, n: 'laca')
pieces('auto_10', lambda lo, hi, n: 'grafito')
pieces('auto_8', lambda lo, hi, n: 'lente' if n == 220 else 'repetidor')
pieces('auto_12', lambda lo, hi, n: None if n == 446 else 'faro' if n in (26, 205) else 'cuenco' if n > 60 else None)
pieces('auto_14', lambda lo, hi, n: 'faro' if n == 322 else None)
pieces('auto_21', lambda lo, hi, n: 'grafito')
# The tailgate's handle and high lamp lie flush with the metal: lift them off it.
pieces('auto_20', lambda lo, hi, n: 'letras', lambda lo, hi: -.7 if hi[2] < -190 and 30 < lo[0] and hi[0] < 60 else 0)
pieces('auto_13', lambda lo, hi, n: 'laca')
pieces('auto_16', lambda lo, hi, n: 'direccional')
pieces('auto_19', lambda lo, hi, n: 'lente')
pieces('auto_28', lambda lo, hi, n: 'stop')
pieces('auto_29', lambda lo, hi, n: 'reversa')
pieces('auto_31', lambda lo, hi, n: None if n in (28, 54) else 'hueco')
pieces('auto_33', lambda lo, hi, n: 'stop' if lo[1] > 43 else None, lambda lo, hi: -.7)
lone('auto_22', 'vidrio')
lone('material_5', 'vidrio')


def sheet(kind, across, along, at, flip=False):
    """A grid of points, with normals shared between its faces."""
    q = np.array([[at(i / across, j / along) for i in range(across + 1)] for j in range(along + 1)], float)
    n = np.cross(np.gradient(q, axis=1), np.gradient(q, axis=0))
    n /= np.maximum(np.linalg.norm(n, axis=2, keepdims=True), 1e-9)
    if flip:
        n = -n
    a, b, c, d = ((slice(None, -1), slice(None, -1)), (slice(None, -1), slice(1, None)), (slice(1, None), slice(1, None)), (slice(1, None), slice(None, -1)))
    spread = lambda v: np.concatenate([np.stack([v[i] for i in t], 2).reshape(-1, 3, 3) for t in ((a, b, c), (a, c, d))])
    P, N = spread(q), spread(n)
    if flip:
        P, N = P[:, ::-1], N[:, ::-1]
    add(kind, P, N)


def flat(kind, P):
    P = np.asarray(P, float).reshape(-1, 3, 3)
    n = np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0])
    n /= np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-12)
    add(kind, P, np.repeat(n[:, None], 3, 1))


def box(kind, lo, hi):
    c = np.array([[(lo, hi)[i >> j & 1][j] for j in range(3)] for i in range(8)], float)
    faces = [(0, 4, 6, 2), (1, 3, 7, 5), (0, 1, 5, 4), (2, 6, 7, 3), (0, 2, 3, 1), (4, 5, 7, 6)]
    flat(kind, [c[[f[i] for i in t]] for f in faces for t in ((0, 1, 2), (0, 2, 3))])


def tube(kind, a, b, r, steps=16):
    a, b = np.array(a, float), np.array(b, float)
    way = (b - a) / np.linalg.norm(b - a)
    u = np.cross(way, [0, 1, 0] if abs(way[1]) < .9 else [1, 0, 0])
    u /= np.linalg.norm(u)
    v = np.cross(way, u)
    sheet(kind, steps, 1, lambda s, t: a + (b - a) * t + r * (u * np.cos(s * 2 * np.pi) + v * np.sin(s * 2 * np.pi)))


# One rim for the four corners, brought down to seventeen inches.
# The maker cut its curves into sixty thousand faces: a quarter will do.
def shade(P, crease=.8):
    """Normals from the faces around each point that turn less than the crease."""
    n = np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0])
    unit = n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-14)
    point = np.unique(P.reshape(-1, 3).round(4), axis=0, return_inverse=True)[1].ravel()
    order, count = np.argsort(point, kind='stable'), np.bincount(point)
    first, face, N = np.r_[0, np.cumsum(count)[:-1]], np.arange(len(point)) // 3, np.zeros((len(point), 3))
    for i in range(count.max()):
        has = np.where(count[point] > i)[0]
        other = order[first[point[has]] + i] // 3
        near = (unit[face[has]] * unit[other]).sum(1) > crease
        N[has[near]] += n[other[near]]
    return (N / np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-14)).reshape(-1, 3, 3)


corner = []
for name, kind, faces in (('material_2', 'rin_oscuro', 13000), ('material_3', 'rin_claro', None), ('auto_6', 'rin_cromo', 1500)):
    P, N = raw[name]
    if name == 'auto_6':
        label = islands(P)
        s = np.zeros(len(P), bool)
        for i in range(label.max() + 1):
            q = P[label == i].reshape(-1, 3)
            if at_wheel(q.min(0), q.max(0)):
                s |= label == i
        P, N = P[s], N[s]
    s = (P.mean(1)[:, 0] < MIDDLE) & (P.mean(1)[:, 2] > split)
    P, N = P[s], N[s]
    if faces:
        points, index = np.unique(P.reshape(-1, 3).round(4), axis=0, return_inverse=True)
        f = index.reshape(-1, 3)
        f = f[(f[:, 0] != f[:, 1]) & (f[:, 1] != f[:, 2]) & (f[:, 0] != f[:, 2])]
        points, f = fast_simplification.simplify(points.astype('f4'), f.astype('i4'), target_count=faces, agg=3)
        P = points[f].astype(float)
        N = shade(P)
    print(kind, len(P))
    corner.append((kind, P, N))
q = np.concatenate([P.reshape(-1, 3) for _, P, _ in corner[:2]])
centre = (q.min(0) + q.max(0)) / 2
size = .238 / ((q[:, 1].max() - q[:, 1].min()) / 2)
outer = (centre[0] - q[:, 0].min()) * size
for side in (-1, 1):
    for z in (front, rear):
        for kind, P, N in corner:
            d = (P - centre) * size
            # The maker's left is at small x: seen from the front of the game's car, at +x.
            v = np.stack([-d[..., 0] * side, d[..., 1], -d[..., 2] * side], -1)
            n = np.stack([-N[..., 0] * side, N[..., 1], -N[..., 2] * side], -1)
            v[..., 0] += side * (TRACK / 2 + .118 - outer)
            add(kind, v + [0, RADIUS, z], n)

# Discs behind the spokes.
for side in (-1, 1):
    for z in (front, rear):
        x = side * (TRACK / 2 - .005)
        sheet('freno', 32, 1, lambda u, v: (x, RADIUS + (.05 + .105 * v) * np.cos(u * 2 * np.pi), z + (.05 + .105 * v) * np.sin(u * 2 * np.pi)))
        sheet('freno', 32, 1, lambda u, v: (x - side * .06 * v, RADIUS + .155 * np.cos(u * 2 * np.pi), z + .155 * np.sin(u * 2 * np.pi)))

# Tyres of 265/65 R17: three ribs and two shoulders cut into blocks.
bare = [(.094, .2215), (.108, .2235), (.120, .236), (.131, .262), (.1335, .295), (.129, .328), (.123, .350)]
lugs = [(.1285, .362, 1), (.121, .3795, 1), (.092, .3865, 1), (.088, .3765, 0), (.080, .3765, 0), (.076, .3872, 2), (.044, .388, 2),
        (.040, .377, 0), (.032, .377, 0), (.028, .388, 3)]
tyre = [(x, r, 0) for x, r in bare] + lugs
tyre += [(-x, r, 1 if b == 1 else 2 if b == 2 else b) for x, r, b in reversed(tyre)]
BLOCKS = 46
turns = np.concatenate([(i + np.array([0, .05, .30, .35, .70, .75])) / BLOCKS for i in range(BLOCKS)] + [[1.]])


def tread_at(u, x, r, band):
    f = (u * BLOCKS) % 1
    cut = {1: (.70 <= f) or f < .02, 2: .30 <= f <= .52, 3: .02 <= f <= .20}.get(band, False)
    return r - (.0085 if cut else 0)


for side in (-1, 1):
    for z in (front, rear):
        def at(u, v):
            x, r, band = tyre[round(v * (len(tyre) - 1))]
            t = turns[round(u * (len(turns) - 1))]
            a = t * 2 * np.pi + (0 if x * side >= 0 else np.pi / BLOCKS)
            r = tread_at(t % 1, x, r, band)
            return TRACK / 2 * side + x, RADIUS + r * np.cos(a), z + r * np.sin(a)
        sheet('llanta', len(turns) - 1, len(tyre) - 1, at)

# Behind the wheels: arches, frame, floor, axles and the diesel's sump.
for side in (-1, 1):
    for z in (front, rear):
        r = .455
        sheet('chasis', 20, 1, lambda u, v: (side * (.59 + .26 * v), .40 + r * np.sin(np.pi * u) * 1.02, z - r * np.cos(np.pi * u)))
        sheet('chasis', 20, 1, lambda u, v: (side * .59, .40 + v * r * np.sin(np.pi * u) * 1.02, z - r * np.cos(np.pi * u)))
    box('chasis', (side * .47 - .04, .42, -2.25), (side * .47 + .04, .56, 2.45))
    box('chasis', (side * .70 - .05, .36, -.92), (side * .70 + .05, .40, .92))
# Front wall of the bed, ahead of the cab's back.
box('forro', (-.812, .72, 1.088), (.812, 1.262, 1.112))
box('chasis', (-.72, .50, -1.02), (.72, .53, 1.02))
box('chasis', (-.72, .60, 1.02), (.72, .63, 2.50))
box('chasis', (-.28, .33, -2.0), (.28, .60, -1.1))
box('chasis', (-.14, .36, -1.1), (.14, .52, -.2))
box('chasis', (-.5, .37, -2.2), (.5, .40, -1.75))
tube('chasis', (0, .45, -.2), (0, .42, rear), .045)
tube('chasis', (-.68, RADIUS, rear), (.68, RADIUS, rear), .055)
tube('chasis', (0, RADIUS, rear - .14), (0, RADIUS, rear + .14), .13)
tube('chasis', (-.66, RADIUS, front), (.66, RADIUS, front), .035)
for side in (-1, 1):
    box('chasis', (side * .56 - .035, .36, rear - .62), (side * .56 + .035, .385, rear + .62))
tube('escape', (.55, .43, 1.0), (.55, .43, 2.0), .032)
tube('escape', (.55, .43, 2.0), (.74, .42, 2.28), .032)

names = sorted(out)
g = {'asset': {'version': '2.0', 'generator': 'hilux.py'}, 'scene': 0, 'scenes': [{'nodes': list(range(len(names)))}],
     'nodes': [], 'meshes': [], 'accessors': [], 'bufferViews': [], 'materials': [{'name': n, 'doubleSided': True} for n in names]}
blob = []
length = 0


def store(data, kind, component, **more):
    global length
    g['bufferViews'].append({'buffer': 0, 'byteOffset': length, 'byteLength': data.nbytes})
    g['accessors'].append({'bufferView': len(g['bufferViews']) - 1, 'componentType': component, 'count': len(data), 'type': kind, **more})
    blob.append(data.tobytes())
    length += data.nbytes
    return len(g['accessors']) - 1


for i, name in enumerate(names):
    P, N = (np.concatenate(q) for q in zip(*out[name]))
    print(name, len(P), P.min((0, 1)).round(3), P.max((0, 1)).round(3))
    used, index = np.unique(np.c_[P.reshape(-1, 3), N.reshape(-1, 3)].astype('<f4'), axis=0, return_inverse=True)
    v = np.ascontiguousarray(used[:, :3])
    g['meshes'].append({'primitives': [{'attributes': {
        'POSITION': store(v, 'VEC3', 5126, min=v.min(0).tolist(), max=v.max(0).tolist()),
        'NORMAL': store(np.ascontiguousarray(used[:, 3:]), 'VEC3', 5126)},
        'indices': store(index.ravel().astype('<u4'), 'SCALAR', 5125), 'material': i}]})
    g['nodes'].append({'name': 'hilux', 'mesh': i})
g['buffers'] = [{'byteLength': length}]
text = json.dumps(g, separators=(',', ':')).encode()
text += b' ' * (-len(text) % 4)
with open(sys.argv[2], 'wb') as f:
    f.write(struct.pack('<4sII', b'glTF', 2, 28 + len(text) + length) + struct.pack('<I4s', len(text), b'JSON') + text
            + struct.pack('<I4s', length, b'BIN\0') + b''.join(blob))
