"""Turn the Kia Picanto GT-Line from Sketchfab into the Grand Eko Taxi.

usage: python3 picanto_taxi.py <picanto.glb> <picanto_taxi.glb> [--gtline]

With --gtline it stays the private car: red trim, bright surrounds and badge
as they come, and its own alloys brought down from 16 to the 15 inches of the
one sold in Colombia, on 185/55 tyres. The rest is for the taxi.

The taxi is the plain version of the car. It loses the alloy wheels, the red
trim, the bright surrounds of fog lamps and exhaust and the GT-Line badge, and
gains steel 14-inch wheels with 175/65 tyres. Dash, seats and steering wheel go
too: the game draws the cabin, the roof sign and the lettering (picanto.js).

The result is in metres, nose at -Z, and names its materials by kind of piece,
as reglas.py expects. Needs numpy, scipy and shapely 2.1.
"""
import json
import os
import struct
import sys

import numpy as np
import shapely
import shapely.affinity
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from shapely.geometry import Point

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from glb import load

GT = '--gtline' in sys.argv
LENGTH = 3.595
CENTRE = np.array([1.0866, 0, -2.149])  # between the axles, in the source
SCALE = LENGTH / 4.1011
RADIUS, HALF = (.2923, .0925) if GT else (.2916, .0885)  # of the tyre
HUBS = [(s * .704, RADIUS, z) for s in (-1, 1) for z in (-1.2, 1.2)]

# Kind of piece for each material of the source.
KINDS = {
    'Titanium_Grey': 'pintura', 'Windows': 'vidrio', 'HeadLightsGlass': 'lente', 'Mirrors': 'espejo', 'Badges': 'cromo',
    'DRLs': 'faro', 'Chrome1': 'cromo', 'BrakeLights1': 'stop', 'BrakeLightsMain': 'stop', 'DarkRed1': 'stop',
    'HeadLightsBase': 'negro', 'Black1': 'negro', 'Grille1': 'negro', 'Grille2': 'negro', 'WindowsTrims': 'negro',
    'UnderCarrier': 'negro', 'Default_Material': 'negro', 'Interior': 'interior', 'Color_M02': 'cromo', 'FogLights': 'negro',
}
if GT:
    KINDS |= {'RedTrims': 'vivo', 'FogLights': 'cromo', 'Rims1': 'rin', 'Rims2': 'rueda', 'BrakeRotors': 'disco', 'BrakeRotors2': 'tambor'}
WHEEL = .2935  # height of the axles in the source
ALLOY = .926  # from the 16-inch wheels of the source to 15


def loose(points):
    """Number the pieces that do not touch, one number for each triangle."""
    _, weld = np.unique(points.reshape(-1, 3).round(4), axis=0, return_inverse=True)
    t = weld.reshape(-1, 3)
    n = t.max() + 1
    pairs = np.r_[t[:, 0], t[:, 1]], np.r_[t[:, 1], t[:, 2]]
    return connected_components(coo_matrix((np.ones(2 * len(t)), pairs), (n, n)), False)[1][t[:, 0]]


def limits(points, label):
    n = label.max() + 1
    low, high = np.full((n, 3), 9e9), np.full((n, 3), -9e9)
    for i in range(3):
        np.minimum.at(low[:, i], label, points[..., i].min(1))
        np.maximum.at(high[:, i], label, points[..., i].max(1))
    return low, high


def divide(P, N, way, base):
    """Keep the side of a plane where way . p + base > 0, cutting faces on it."""
    d = P @ np.array(way, float) + base
    keep = (d > 0).all(1)
    points, normals = [P[keep]], [N[keep]]
    for p, n, h in zip(*(a[(d > 0).any(1) & ~keep] for a in (P, N, d))):
        loop = []
        for i in range(3):
            j = (i + 1) % 3
            if h[i] > 0:
                loop.append((p[i], n[i]))
            if (h[i] > 0) != (h[j] > 0):
                t = h[i] / (h[i] - h[j])
                loop.append((p[i] + (p[j] - p[i]) * t, n[i] + (n[j] - n[i]) * t))
        for i in range(1, len(loop) - 1):
            points.append(np.stack([loop[k][0] for k in (0, i, i + 1)])[None])
            normals.append(np.stack([loop[k][1] for k in (0, i, i + 1)])[None])
    return np.concatenate(points), np.concatenate(normals)


out = {}


def add(kind, P, N):
    out.setdefault(kind, []).append((P, N))


for p in load(sys.argv[1])[0]:
    name = p['mat'].replace('2021_Kia_Picanto_GT-Line_', '')
    if name not in KINDS:
        # Wheels, brakes, red trim and the second skin of the tail lamps.
        if name == 'RedTrims':
            P = (p['v'][p['f']] - CENTRE) * SCALE * [-1, 1, -1]
            sill = abs(P[..., 0]).min(1) > .78
            add('pintura', P[sill], (p['n'][p['f']] * [-1, 1, -1])[sill])
            tail = P[..., 2].min(1) > 1.5
            add('negro', P[tail], (p['n'][p['f']] * [-1, 1, -1])[tail])
        continue
    P, N = (p['v'][p['f']] - CENTRE) * SCALE * [-1, 1, -1], p['n'][p['f']] * [-1, 1, -1]
    label = loose(P)
    low, high = limits(P, label)
    middle = (low + high) / 2
    kind = np.full(len(low), KINDS[name], dtype='<U14')
    # The marks on the caps of the old wheels.
    if name == 'Color_M02' and not GT:
        kind[abs(middle[:, 0]) > .5] = ''
    # GT-Line badge, on the right of the tailgate.
    if not GT:
        kind[(low > [.38, .92, 1.6]).all(1) & (high < [.53, .98, 1.7]).all(1)] = ''
    if GT and (name in ('Rims1', 'Rims2', 'BrakeRotors', 'BrakeRotors2') or name == 'Color_M02'):
        at = (abs(middle[:, 0]) > .5)[label]
        hub = np.stack([np.sign(middle[:, 0]) * .704, np.full(len(low), RADIUS), np.sign(middle[:, 2]) * 1.2], 1)[label][at][:, None]
        source = hub * [1, 0, 1] + [0, WHEEL, 0]
        P[at] = (P[at] - source) * [.97, ALLOY, ALLOY] + hub
    if name == 'Chrome1' and not GT:
        # Fog lamps, and the false exhausts.
        kind[(high[:, 1] < .40) & (abs(middle[:, 2]) > 1.5)] = 'negro'
    if name == 'Black1':
        # Front wipers: the game sweeps its own in the cabin view.
        kind[(low[:, 1] > .92) & (high[:, 2] < -.98) & (high[:, 0] - low[:, 0] < 1)] = 'limpia'
    if name == 'Interior':
        # Only the shell of the cabin and its floor stay.
        kind[:] = ''
        kind[high[:, 1] - low[:, 1] > 1.1] = 'interior'
        kind[(high[:, 2] - low[:, 2] > 2) & (high[:, 1] < 1.05)] = 'alfombra'
        # Sun strip on the windscreen: a dark film that lets light through.
        # The private car goes without it.
        kind[(low[:, 1] > 1.25) & (high[:, 0] - low[:, 0] > .9)] = '' if GT else 'polarizado'
    faces = kind[label]
    if name == 'Interior':
        # The pale lining begins over the line of the windows, which climbs
        # to the rear. The rim under the windscreen is dark.
        body = faces == 'interior'
        low_, N_ = divide(P[body], N[body], (0, -1, .118), 1.055 - .118 * .24)
        high_, M_ = divide(P[body], N[body], (0, 1, -.118), -1.055 + .118 * .24)
        z, y = high_[..., 2].mean(1), high_[..., 1].mean(1)
        rim = (z < -.88) & (y < 1.05)
        add('interior', np.concatenate([low_, high_[rim]]), np.concatenate([N_, M_[rim]]))
        add('forro', high_[~rim], M_[~rim])
        faces[body] = ''
    for k in set(faces) - {''}:
        add(k, P[faces == k], N[faces == k])


# ---- Steel wheels. Drawn with the axle along x and the outer face at +x.
def turn(profile, count):
    """Lathe an (x, radius) outline about the axle."""
    q = np.array(profile, float)
    a = np.linspace(0, 2 * np.pi, count + 1)
    d = np.diff(q, axis=0)
    face = np.c_[-d[:, 1], d[:, 0]] / np.linalg.norm(d, axis=1)[:, None]
    P, N = [], []
    for i, (u, v) in enumerate(zip(q[:-1], q[1:])):
        n0 = n1 = face[i]
        if i and face[i] @ face[i - 1] > .8:
            n0 = face[i] + face[i - 1]
        if i + 1 < len(face) and face[i] @ face[i + 1] > .8:
            n1 = face[i] + face[i + 1]
        at = lambda w, t: np.c_[np.full(count, w[0]), w[1] * np.cos(t), w[1] * np.sin(t)]
        A, B, C, D = at(u, a[:-1]), at(u, a[1:]), at(v, a[1:]), at(v, a[:-1])
        n0, n1 = n0 / np.linalg.norm(n0), n1 / np.linalg.norm(n1)
        a0, a1, a2, a3 = at(n0, a[:-1]), at(n0, a[1:]), at(n1, a[1:]), at(n1, a[:-1])
        P += [np.stack([A, B, C], 1), np.stack([A, C, D], 1)]
        N += [np.stack([a0, a1, a2], 1), np.stack([a0, a2, a3], 1)]
    P, N = np.concatenate(P), np.concatenate(N)
    size = np.linalg.norm(np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0]), axis=1)
    P, N = P[size > 1e-10], N[size > 1e-10]
    back = (np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0]) * N.sum(1)).sum(1) < 0
    P[back], N[back] = P[back][:, ::-1], N[back][:, ::-1]
    return P, N


# Pressed disc: a dish that rises to a ridge, with eight slots, four nuts.
RIDGE = np.array([(.030, .034), (.044, .034), (.058, .031), (.070, .030), (.083, .036), (.098, .045), (.112, .048), (.128, .043), (.143, .030), (.158, .020)])


r_ = np.linspace(.030, .158, 65)
smooth = np.convolve(np.pad(np.interp(r_, *RIDGE.T), 4, mode='edge'), np.ones(9) / 9, 'valid')
slope = np.gradient(smooth, r_)


def disc():
    ring = lambda r: Point(0, 0).buffer(r, 64)
    holes = []
    for i in range(8):
        a = i * np.pi / 4 + np.pi / 8
        slot = shapely.affinity.scale(Point(0, 0).buffer(1, 10), .0115, .0185)
        holes.append(shapely.affinity.rotate(shapely.affinity.translate(slot, .124, 0), a, origin=(0, 0), use_radians=True))
    cut = shapely.union_all(holes)
    P = []
    edges = np.linspace(.030, .158, 17)
    for a, b in zip(edges[:-1], edges[1:]):
        area = ring(b).difference(ring(a)).difference(cut)
        for t in shapely.constrained_delaunay_triangles(area).geoms:
            P.append(np.array(t.exterior.coords)[:3])
    P = np.array(P)
    r = np.linalg.norm(P, axis=2)
    x, m = np.interp(r, r_, smooth), np.interp(r, r_, slope)
    N = np.dstack([np.ones_like(r), -m * P[..., 0] / r, -m * P[..., 1] / r])
    N /= np.linalg.norm(N, axis=2, keepdims=True)
    P = np.dstack([x, P[..., 0], P[..., 1]])
    walls, normals = [], []
    for h in holes:
        q = np.array(h.exterior.coords)
        middle = q[:-1].mean(0)
        front = np.interp(np.linalg.norm(q, axis=1), r_, smooth)
        for i in range(len(q) - 1):
            a, b = np.r_[front[i], q[i]], np.r_[front[i + 1], q[i + 1]]
            deep = np.array([.006, 0, 0])
            n = np.r_[0, middle - (q[i] + q[i + 1]) / 2]
            walls += [[a, b, b - deep], [a, b - deep, a - deep]]
            normals += [[n / np.linalg.norm(n)] * 3] * 2
    return np.concatenate([P, walls]), np.concatenate([N, normals])


def nuts():
    P, N = [], []
    for i in range(4):
        a = i * np.pi / 2 + np.pi / 4
        p, n = turn([(.024, .0092), (.044, .0092), (.047, .0070), (.047, 0)], 6)
        P.append(p + [0, .050 * np.cos(a), .050 * np.sin(a)])
        N.append(n)
    return np.concatenate(P), np.concatenate(N)


# Rim: outer flange, bead seat, the well behind the disc, inner flange.
flange = .1885
rim = turn([(.062, .164), (.066, flange - .003), (.0700, flange), (.0735, flange - .001), (.0735, flange - .006), (.067, flange - .010),
            (.063, .172), (.044, .1665), (.030, .161), (-.020, .157), (-.060, .168), (-.066, flange)][::-1], 72)
# 175/65 R14: tall soft walls, a rim guard line and three grooves.
wall = [(.0660, .1850), (.0740, .1900), (.0815, .2000), (.0868, .2150), (.0885, .2300), (.0880, .2440), (.0860, .2460), (.0855, .2490), (.0848, .2620), (.0800, .2760), (.0715, .2850), (.0600, .2895)]
tread = [(.0420, .2908), (.0420, .2838), (.0350, .2838), (.0350, .2914), (.0045, RADIUS), (.0045, .2840), (-.0045, .2840), (-.0045, RADIUS)]
half = wall + tread[:5]
if GT:
    # 185/55 R15: the same outline, wider and with shorter walls.
    half = [(x * HALF / .0885, .2005 + (q - .185) * (RADIUS - .2005) / (.2916 - .185)) for x, q in half]
tyre = turn((half + [(half[-1][0], half[-1][1] - .0076)] + [(-x, r) for x, r in reversed(half + [(half[-1][0], half[-1][1] - .0076)])])[::-1], 84)
drum = turn([(-.050, .10), (.004, .10), (.010, .094), (.012, .03), (.012, 0)], 40)
cap = turn([(.026, .031), (.040, .031), (.043, .028), (.044, 0)], 32)
for hub in HUBS:
    side = np.sign(hub[0])
    steel = (('rin', rim), ('rin', disc()), ('tuerca', nuts()), ('tambor', drum), ('tuerca', cap))
    for kind, (P, N) in (('llanta', tyre), *(() if GT else steel)):
        # Half a turn, not a mirror, takes the outer face to the left.
        flip = [side, 1, side]
        add(kind, P * flip + hub, N * flip)

names = sorted(out)
g = {'asset': {'version': '2.0', 'generator': 'picanto_taxi.py'}, 'scene': 0, 'scenes': [{'nodes': list(range(len(names)))}],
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
    print(k, len(P), P.min((0, 1)).round(3), P.max((0, 1)).round(3))
    used, index = np.unique(np.c_[P.reshape(-1, 3), N.reshape(-1, 3)].astype('<f4'), axis=0, return_inverse=True)
    v = np.ascontiguousarray(used[:, :3])
    g['meshes'].append({'primitives': [{'attributes': {
        'POSITION': store(v, 'VEC3', 5126, min=v.min(0).tolist(), max=v.max(0).tolist()),
        'NORMAL': store(np.ascontiguousarray(used[:, 3:]), 'VEC3', 5126)},
        'indices': store(index.ravel().astype('<u4'), 'SCALAR', 5125), 'material': i}]})
    g['nodes'].append({'name': 'picanto', 'mesh': i})
g['buffers'] = [{'byteLength': len(blob)}]
text = json.dumps(g, separators=(',', ':')).encode()
text += b' ' * (-len(text) % 4)
with open(sys.argv[2], 'wb') as f:
    f.write(struct.pack('<4sII', b'glTF', 2, 28 + len(text) + len(blob)) + struct.pack('<I4s', len(text), b'JSON') + text
            + struct.pack('<I4s', len(blob), b'BIN\0') + blob)
