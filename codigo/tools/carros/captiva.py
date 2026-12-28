"""Turn the Opel Antara from Sketchfab into the Chevrolet Captiva Sport.

usage: python3 captiva.py <antara.glb> <captiva.glb>

Both left GM as the same car. The Captiva Sport made in Ramos Arizpe wears its
own grille, a two-tone tail lamp and unpainted bumpers in the 2.4. This keeps
the body, sorts its pieces, takes off the Opel marks and the cabin, and draws
the grille and the tyres. The game draws the cabin: captiva.js.

The result is in metres, nose at -Z, and names its materials by kind of piece,
as reglas.py expects.
"""
import json
import os
import struct
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from glb import load

LENGTH = 4.575
# The source keeps no names, only numbers. Any piece missing here is dropped:
# Opel marks, bulbs, calipers, the photographed cabin.
KINDS = {
    'pintura': (2, 9, 10, 20, 83, 96, 114, 119, 126, 138), 'vidrio': (7, 103, 107), 'espejo': (118,),
    'lente': (78,), 'faro': (3, 4, 93), 'cromo': (11, 72, 76, 115, 124, 18, 40, 85, 73, 98, 122), 'TAIL': (90,), 'reversa': (53,), 'cuenco': (52, 58),
    'stop': (36, 69, 136), 'negro': (5, 12, 13, 15, 19, 21, 24, 35, 41, 49, 54, 56, 60, 61, 80, 88, 89, 91, 92, 100, 108, 121, 123, 127, 137),
    'hueco': (86, 117, 130), 'PIPE': (64, 133), 'plata': (25, 94, 129), 'escobilla': (50,), 'retrovisor': (44, 67),
    'rin': (1, 47, 105, 132, 31, 77, 81, 120, 8, 33, 57, 112, 37, 84, 101, 113, 48, 65, 87, 99), 'freno': (27, 29, 104, 139, 30, 39, 95, 110)}
KIND = {i: k for k, group in KINDS.items() for i in group}


def shade(P, crease=.78):
    """Normals from the faces around each point that turn less than the crease.

    The ones in the file are spoilt: most of them point along one axis."""
    g = np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0])
    size = np.linalg.norm(g, axis=1)
    unit = g / np.maximum(size, 1e-14)[:, None]
    point = np.unique(P.reshape(-1, 3).round(5), axis=0, return_inverse=True)[1].ravel()
    order = np.argsort(point, kind='stable')
    count = np.bincount(point)
    first = np.r_[0, np.cumsum(count)[:-1]]
    N = np.zeros((len(point), 3))
    face = np.arange(len(point)) // 3
    for k in range(count.max()):
        has = np.where(count[point] > k)[0]
        other = order[first[point[has]] + k] // 3
        near = (unit[face[has]] * unit[other]).sum(1) > crease
        N[has[near]] += g[other[near]]
    length = np.linalg.norm(N, axis=1)
    return np.where(length[:, None] > 1e-14, N / np.maximum(length, 1e-14)[:, None], unit[face]).reshape(-1, 3, 3)


def divide(P, N, way, base):
    """Split along a plane. Both sides, cutting the faces that cross it."""
    d = P @ np.array(way, float) + base
    sides = []
    for sign in (1, -1):
        h_ = d * sign
        keep = (h_ >= 0).all(1)
        points, normals = [P[keep]], [N[keep]]
        for p, n, h in zip(*(a[(h_ > 0).any(1) & ~keep] for a in (P, N, h_))):
            loop = []
            for i in range(3):
                j = (i + 1) % 3
                if h[i] >= 0:
                    loop.append((p[i], n[i]))
                if (h[i] >= 0) != (h[j] >= 0):
                    t = h[i] / (h[i] - h[j])
                    loop.append((p[i] + (p[j] - p[i]) * t, n[i] + (n[j] - n[i]) * t))
            for i in range(1, len(loop) - 1):
                points.append(np.stack([loop[k][0] for k in (0, i, i + 1)])[None])
                normals.append(np.stack([loop[k][1] for k in (0, i, i + 1)])[None])
        sides.append((np.concatenate(points), np.concatenate(normals)))
    return sides


out = {}


def add(kind, P, N):
    if len(P):
        out.setdefault(kind, []).append((P, N))


def sheet(kind, across, along, at, flip=False):
    """A grid of points, with normals shared between its faces."""
    q = np.array([[at(i / across, j / along) for i in range(across + 1)] for j in range(along + 1)], float)
    n = np.cross(np.gradient(q, axis=1), np.gradient(q, axis=0))
    n /= np.maximum(np.linalg.norm(n, axis=2, keepdims=True), 1e-9)
    if flip:
        n = -n
    a, b, c, d = ((slice(None, -1), slice(None, -1)), (slice(None, -1), slice(1, None)), (slice(1, None), slice(1, None)), (slice(1, None), slice(None, -1)))
    turn = lambda v: np.concatenate([np.stack([v[k] for k in t], 2).reshape(-1, 3, 3) for t in ((a, b, c), (a, c, d))])
    P, N = turn(q), turn(n)
    if flip:
        P, N = P[:, ::-1], N[:, ::-1]
    add(kind, P, N)


prims = load(sys.argv[1])[0]
whole = np.concatenate([p['v'] for p in prims])
low, high = whole.min(0), whole.max(0)
scale = LENGTH / (high[2] - low[2])
ground = (low[1] - (low[1] + high[1]) / 2) * scale
for i, p in enumerate(prims):
    kind = KIND.get(i)
    if kind is None:
        continue
    v = (p['v'] - (low + high) / 2) * scale
    P = v[p['f']]
    N = shade(P)
    if kind == 'TAIL':
        # Red above and clear below, over a thin red edge.
        red, rest = divide(P, N, (0, 1, 0), -.135)
        clear, foot = divide(*rest, (0, 1, 0), -.036)
        add('stop', *red)
        add('stop', *foot)
        add('reversa', *clear)
    elif kind == 'PIPE':
        # The four-cylinder has one tail pipe, on the right.
        s = P.mean(1)[:, 0] < 0
        add('escape', P[s], N[s])
    else:
        add(kind, P, N)

# The grille: a painted bar across the opening, a slit over it and a taller
# mouth under it. Skin of the nose and half width of the opening by height.
skin = lambda x, y: 2.164 - .54 * (y - .07) - .38 * x * x
heights, halves = [-.112, -.105, -.095, -.08, -.05, -.02, .01, .04, .09], [.25, .302, .332, .352, .366, .378, .388, .399, .401]
half = lambda y: np.interp(y, heights, halves)


def slat(kind, y0, y1, face, trim=.004, steps=40):
    """A bar from side to side. face lists [share of the height, depth out]."""
    def at(u, v):
        rise, proud = face[round(v * (len(face) - 1))]
        y = y0 + (y1 - y0) * rise
        x = (u * 2 - 1) * (half(y) - trim)
        return x, y, skin(x, y) + proud
    sheet(kind, steps, len(face) - 1, at)


sheet('hueco', 32, 6, lambda u, v: (lambda y: ((u * 2 - 1) * half(y), y, skin((u * 2 - 1) * half(y), y) - .035))(-.112 + .2 * v))
slat('pintura', -.012, .046, [[0, -.03], [0, -.002], [.05, .003], [.25, .0075], [.5, .009], [.75, .0075], [.95, .003], [1, -.002], [1, -.03]])
lip = [[0, -.02], [0, .001], [.3, .004], [.7, .004], [1, .001], [1, -.02]]
slat('cromo', -.0195, -.0125, lip)
slat('cromo', .0465, .0515, lip)
slot = [[0, -.03], [0, -.008], [.5, -.004], [1, -.008], [1, -.03]]
for y in (-.094, -.0775, -.061, -.0445, -.028, .061):
    slat('grafito', y - .0032, y + .0032, slot)
# Upright bars between the slats of the mouth.
for k in range(-17, 18):
    x = k * .02
    for y0, y1 in ((-.105, -.02), (.052, .075)):
        if abs(x) < half(y0) - .008:
            sheet('grafito', 1, 2, lambda u, v, x=x, y0=y0, y1=y1: (x + (u - .5) * .004, y0 + (y1 - y0) * v, skin(x, y0 + (y1 - y0) * v) - .012))
# Slats of the opening in the bumper.
for y in (-.262, -.285, -.331, -.354):
    sheet('grafito', 24, 3, lambda u, v, y=y: ((u * 2 - 1) * .335, y + (v - .5) * .009, 2.225 - .30 * ((u * 2 - 1) * .335) ** 2 - .012 * abs(v * 2 - 1)))

# Tyres of 235/60 R17 with four grooves, in place of a tread of forty thousand faces.
tyre = [(.082, .222), (.096, .2235), (.108, .236), (.1165, .262), (.1185, .292), (.114, .322), (.106, .341), (.094, .3525), (.078, .3565)]
for g in (.056, .019):
    tyre += [(g + .005, .3585), (g + .004, .351), (g - .004, .351), (g - .005, .3585)]
tyre += [(-x, r) for x, r in reversed(tyre)]
rims = np.concatenate([p for p, _ in out['rin']]).reshape(-1, 3)
for side in (-1, 1):
    for end in (-1, 1):
        q = rims[(rims[:, 0] * side > 0) & (rims[:, 2] * end > 0)]
        c = (q.min(0) + q.max(0)) / 2
        def at(u, v, c=c):
            x, r = tyre[round(v * (len(tyre) - 1))]
            return .775 * side + x, c[1] + r * np.cos(u * 2 * np.pi), c[2] + r * np.sin(u * 2 * np.pi)
        sheet('llanta', 72, len(tyre) - 1, at)
        print('wheel', c.round(3), (np.ptp(q, 0) / 2).round(3))

names = sorted(out)
g = {'asset': {'version': '2.0', 'generator': 'captiva.py'}, 'scene': 0, 'scenes': [{'nodes': list(range(len(names)))}],
     'nodes': [], 'meshes': [], 'accessors': [], 'bufferViews': [], 'materials': [{'name': k, 'doubleSided': True} for k in names]}
blob = b''


def store(data, kind, component, **more):
    global blob
    g['bufferViews'].append({'buffer': 0, 'byteOffset': len(blob), 'byteLength': data.nbytes})
    g['accessors'].append({'bufferView': len(g['bufferViews']) - 1, 'componentType': component, 'count': len(data), 'type': kind, **more})
    blob += data.tobytes()
    return len(g['accessors']) - 1


for i, k in enumerate(names):
    P, N = (np.concatenate(q) for q in zip(*out[k]))
    P = (P - [0, ground, 0]) * [-1, 1, -1]
    N = N * [-1, 1, -1]
    print(k, len(P), P.min((0, 1)).round(3), P.max((0, 1)).round(3))
    used, index = np.unique(np.c_[P.reshape(-1, 3), N.reshape(-1, 3)].astype('<f4'), axis=0, return_inverse=True)
    v = np.ascontiguousarray(used[:, :3])
    g['meshes'].append({'primitives': [{'attributes': {
        'POSITION': store(v, 'VEC3', 5126, min=v.min(0).tolist(), max=v.max(0).tolist()),
        'NORMAL': store(np.ascontiguousarray(used[:, 3:]), 'VEC3', 5126)},
        'indices': store(index.ravel().astype('<u4'), 'SCALAR', 5125), 'material': i}]})
    g['nodes'].append({'name': 'captiva', 'mesh': i})
g['buffers'] = [{'byteLength': len(blob)}]
text = json.dumps(g, separators=(',', ':')).encode()
text += b' ' * (-len(text) % 4)
with open(sys.argv[2], 'wb') as f:
    f.write(struct.pack('<4sII', b'glTF', 2, 28 + len(text) + len(blob)) + struct.pack('<I4s', len(text), b'JSON') + text
            + struct.pack('<I4s', len(blob), b'BIN\0') + blob)
