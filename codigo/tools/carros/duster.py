"""Turn razor24's 2011 Dacia Duster into the Renault Duster of Envigado, for pack.py.

usage: python3 duster.py <2011_dacia_renault_duster.glb> <duster.glb>

The source is a clean body with real lamps, pillars and roof lining, under the
badge of Dacia. This turns it to the frame of the game (metres, nose at -Z,
origin on the road between the axles), rounds its coarse panels, takes out the
Dacia grille and badges, the dash and the seats, and draws the grille of three
bright bars and the diamonds of the cars that Renault built in Colombia in 2012. Every
piece is named by its kind, so that reglas.py can sort it. The game draws the
cabin: src/cars/bogota/duster.js. Needs numpy and scipy.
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
from redondo import rounded

KINDS = {'varnish': 'pintura', 'black_plastic': 'negro', 'glass': 'vidrio', 'metal': 'plata', 'metal_dark': 'freno', 'brakes': 'freno',
         'wheel_rubber': 'llanta', 'chrome': 'cromo', 'blinker_lamps': 'direccional', 'back_blinkers': 'direccional',
         'brakelights_red': 'stop', 'rearlights_white': 'reversa', 'front_lamps': 'faro', 'mirror_left': 'espejo', 'mirror_right': 'espejo', 'interior': 'forro'}
BELT = 1.09  # Where the pale lining of the pillars ends.
out = []


def add(obj, mat, v, n, f):
    out.append((obj, mat, np.asarray(v, float), np.asarray(n, float), np.asarray(f, int)))


def loose(obj, mat, t):
    """Triangles with flat faces."""
    t = np.asarray(t, float)
    n = np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0])
    size = np.linalg.norm(n, axis=1)
    t, n = t[size > 1e-10], n[size > 1e-10] / size[size > 1e-10, None]
    add(obj, mat, t.reshape(-1, 3), np.repeat(n, 3, 0), np.arange(3 * len(t)).reshape(-1, 3))


def islands(v, f):
    _, weld = np.unique(v.round(5), axis=0, return_inverse=True)
    t = weld.ravel()[f]
    n = t.max() + 1
    return connected_components(coo_matrix((np.ones(2 * len(t)), (np.r_[t[:, 0], t[:, 1]], np.r_[t[:, 1], t[:, 2]])), (n, n)), False)[1][t[:, 0]]


def calm(q, n, rounds=14):
    """Even out the shading of a panel, so that its reflections run clean. Creases stay."""
    key = np.c_[q.reshape(-1, 3).round(4), n.reshape(-1, 3).round(1)] + 0.
    _, first, i = np.unique(key, axis=0, return_index=True, return_inverse=True)
    i = i.ravel()
    m, t = n.reshape(-1, 3)[first], i.reshape(-1, 3)
    a, b = np.unique(np.sort(np.r_[t[:, :2], t[:, 1:], t[:, ::2]], 1), axis=0).T
    a, b = np.r_[a, b], np.r_[b, a]
    for _ in range(rounds):
        w = np.clip(((m[a] * m[b]).sum(1) - .8) / .15, 0, 1)
        total = m + coo_matrix((w, (a, b)), (len(m), len(m))) @ m
        m = total / np.maximum(np.linalg.norm(total, axis=1, keepdims=True), 1e-12)
    return m[i]


def above(q, n, y, side):
    """The part of the triangles above the height y, or below it with side = -1."""
    points, shades = [], []
    for t, m in zip(q, n):
        d = side * (t[:, 1] - y)
        ring = []
        for i in range(3):
            j = (i + 1) % 3
            if d[i] >= 0:
                ring.append((t[i], m[i]))
            if d[i] * d[j] < 0:
                k = d[i] / (d[i] - d[j])
                ring.append((t[i] + k * (t[j] - t[i]), m[i] + k * (m[j] - m[i])))
        for i in range(1, len(ring) - 1):
            for p, s in (ring[0], ring[i], ring[i + 1]):
                points.append(p)
                shades.append(s)
    return np.array(points), np.array(shades)


def inside(q, low, high):
    return (q > low).all() and (q < high).all()


def sort(obj, mat, q):
    """Name and kind of one island, or None to leave it out."""
    kind = KINDS[mat]
    if obj.startswith('exterior'):
        if inside(q, (-.47, .71, -2.2), (.47, .93, -1.98)):
            return None  # The grille with the shield of Dacia.
        if kind in ('cromo', 'negro') and inside(q, (-.07, 1.05, 2.05), (.07, 1.16, 2.1)):
            return None  # The same shield on the gate.
        if kind == 'negro' and (inside(q, (-.55, 1.07, -1.17), (.7, 1.13, -.94))):
            return 'escobilla', 'negro'
        if kind == 'plata' and q[:, 1].max() < .39 and q[:, 2].max() < -1.7:
            return 'faldon', 'grafito'
        if kind == 'plata' and abs(q[:, 0]).min() > .8 and np.ptp(q[:, 2]) < .22:
            return 'manija', 'pintura'
    if obj.startswith('interior'):
        if kind == 'forro' or (kind == 'negro' and abs(q[:, 0]).min() > .7):
            return 'forro', 'forro'
        if inside(q, (-.1, 1.36, -.5), (.1, 1.45, -.39)):
            return 'retrovisor', 'espejo' if kind == 'cromo' else 'negro'
        return None
    if obj.startswith('driving'):
        return None
    if '_wheel' in obj:
        return 'rueda', {'plata': 'rin'}.get(kind, kind)
    if obj.startswith(('frontlights', 'backlights')) and kind == 'vidrio':
        kind = 'lente'
    return obj.split('_')[0], kind


prims, _, _ = load(sys.argv[1])
for p in prims:
    v, n, name = p['v'] * [-.01, .01, -.01] + [0, 0, .0920], p['n'] * [-1, 1, -1], p['obj'].replace('duster-11_', '')
    if p['mat'] not in KINDS:
        continue
    label = islands(v, p['f'])
    for k in range(label.max() + 1):
        f = p['f'][label == k]
        kind = sort(name, p['mat'], v[f].reshape(-1, 3))
        if not kind:
            continue
        if kind[0] == 'forro':
            # Pale above the belt, dark below it, cut level.
            for part, mat in ((1, 'cielo'), (-1, 'forro')):
                q, m = above(v[f], n[f], BELT, part)
                if len(q):
                    add('forro', mat, q, m, np.arange(len(q)).reshape(-1, 3))
        elif kind[1] in ('pintura', 'negro', 'plata', 'grafito', 'vidrio', 'lente') and kind[0] != 'rueda' and len(f) > 40:
            q, m, _ = rounded(v[f], np.zeros((len(f), 3, 2)), .8, 3, n[f])
            m = calm(q, m) if kind[1] == 'pintura' else m.reshape(-1, 3)
            add(*kind, q.reshape(-1, 3), m, np.arange(3 * len(q)).reshape(-1, 3))
        else:
            add(*kind, v, n, f)


# The nose of the car, from above: how far forward the grille stands at each x.
def nose(x, y=.82):
    return -2.094 + .215 * np.abs(x) ** 2 + .32 * max(0, y - .80)


def bar(obj, mat, line, tall, deep, back=0, crown=.35):
    """A bar with a rounded face along a line of (x, y) points on the grille."""
    ring = [(-.5, 0), (-.5, .65), (-.5 + crown * .4, .9), (0, 1), (.5 - crown * .4, .9), (.5, .65), (.5, 0)]
    line = np.array(line, float)
    d = np.gradient(line, axis=0)
    up = np.c_[-d[:, 1], d[:, 0]] / np.linalg.norm(d, axis=1, keepdims=True)
    tall = np.broadcast_to(tall, len(line))
    rows = np.array([[[x + a * h * ux, y + a * h * uy, nose(x, y) + back - b * deep] for a, b in ring] for (x, y), (ux, uy), h in zip(line, up, tall)])
    t = []
    for i in range(len(rows) - 1):
        for j in range(len(ring) - 1):
            a, b, c, e = rows[i, j], rows[i + 1, j], rows[i + 1, j + 1], rows[i, j + 1]
            t += [[a, e, c], [a, c, b]]
    for row, turn in ((rows[0], 1), (rows[-1], -1)):
        t += [[row[0], row[j], row[j + 1]][::turn] for j in range(1, len(ring) - 1)]
    t = np.array(t)
    g = np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0])
    if (g[:, 2] * np.linalg.norm(g, axis=1)).sum() > 0:
        t = t[:, ::-1]
    q, m, _ = rounded(t, np.zeros((len(t), 3, 2)), .7, 1)
    add(obj, mat, q.reshape(-1, 3), m.reshape(-1, 3), np.arange(3 * len(q)).reshape(-1, 3))


def sheet(obj, mat, outline, back):
    """A flat fan that follows the nose, behind the bars."""
    xs = np.linspace(-1, 1, 25)
    t = []
    for a, b in zip(xs[:-1], xs[1:]):
        (l0, h0, w0), (l1, h1, w1) = outline
        c = [[s * w, y, nose(s * w, y) + back] for s, w, y in ((a, w0, l0), (b, w0, l0), (b, w1, l1), (a, w1, l1))]
        t += [[c[0], c[2], c[1]], [c[0], c[3], c[2]]]
    loose(obj, mat, t)


# Opening, frame, slats and the three bars of each side.
FOOT, TOP = .727, .917
half = lambda y: .432 + (y - FOOT) / (TOP - FOOT) * .022  # noqa: E731
sheet('persiana', 'hueco', ((FOOT - .012, 0, half(FOOT) + .008), (TOP + .012, 0, half(TOP) + .008)), .045)
for y, tall in ((FOOT, .013), (TOP, .011)):
    bar('persiana', 'cromo' if y == FOOT else 'negro', [(x, y) for x in np.linspace(-half(y), half(y), 33)], tall, .024, .012)
for s in (-1, 1):
    bar('persiana', 'cromo', [(s * half(y), y) for y in np.linspace(FOOT - .006, TOP + .006, 9)], [.024 - .008 * k for k in np.linspace(0, 1, 9)], .026, .014)
    for i, y in enumerate((.885, .835, .784)):
        # Each bar drops a little beside the diamond, as in the photographs.
        x = np.linspace(.045, half(y) - .006, 26)
        bar('persiana', 'cromo', [(s * a, y - .0075 + .0075 * np.clip((a - .24) / .10, 0, 1) ** 2 * (3 - 2 * np.clip((a - .24) / .10, 0, 1))) for a in x], .0205, .028, .014)
    for x in (.10, .20, .30, .385):
        bar('persiana', 'negro', [(s * x + 1e-9 * k, y) for k, y in enumerate(np.linspace(FOOT, TOP, 7))], .006, .014, .028)
# Silver lip of the front skirt.
x = np.linspace(-.452, .452, 33)
lip = out[-1]
skirt = np.concatenate([v[f].reshape(-1, 3) for o, m, v, _, f in out if o == 'faldon'])


def bumper(a):
    """Foremost point of the skirt near x = a, at the height of the lip."""
    q = skirt[(abs(skirt[:, 0] - a) < .06) & (skirt[:, 1] > .36)]
    return q[:, 2].min()


edge = np.array([bumper(a) for a in x])
edge = np.convolve(np.r_[[edge[0]] * 3, edge, [edge[-1]] * 3], np.ones(7) / 7, 'valid')
t = []
for i in range(len(x) - 1):
    ring = [(.366, .004), (.369, -.010), (.379, -.013), (.388, -.010), (.391, .004)]
    for (y0, z0), (y1, z1) in zip(ring[:-1], ring[1:]):
        a, b, c, e = ((x[i], y0, edge[i] + z0), (x[i + 1], y0, edge[i + 1] + z0), (x[i + 1], y1, edge[i + 1] + z1), (x[i], y1, edge[i] + z1))
        t += [[a, c, b], [a, e, c]]
loose('faldon delantero', 'plata', t)


def diamond(at, wide, tall, lean, mat='cromo', side=-1):
    """The diamond of Renault: a bevelled band round an open middle."""
    outer, ridge, inner = 1, .77, .46

    def ring(k, z):
        r = np.array([(0, .5), (.5, 0), (0, -.5), (-.5, 0)]) * [wide, tall] * k
        # The points at the sides are cut short.
        r = np.array([(-.10, .43), (.10, .43), (.5, .06), (.5, -.06), (.10, -.43), (-.10, -.43), (-.5, -.06), (-.5, .06)]) * [wide, tall * 1.16] * k
        return np.c_[r, np.full(len(r), z)]
    rings = [ring(outer, 0), ring(outer, .006), ring(ridge, .014), ring(inner, .008), ring(inner, 0)]
    t = []
    for a, b in zip(rings[:-1], rings[1:]):
        for i in range(8):
            j = (i + 1) % 8
            t += [[a[i], a[j], b[j]], [a[i], b[j], b[i]]]
    t = np.array(t)
    c, s = np.cos(lean), np.sin(lean)
    back = [[ring(1.12, -.002)[0], ring(1.12, -.002)[i], ring(1.12, -.002)[i + 1]] for i in range(1, 7)]
    for piece, name in ((t, mat), (np.array(back), 'negro')):
        q = piece * [1, 1, 1]
        q = np.stack([q[..., 0], q[..., 1] * c - q[..., 2] * s, q[..., 1] * s + q[..., 2] * c], -1)
        if side < 0:
            q = q * [-1, 1, -1]
        # Every face looks away from the car.
        g = np.cross(q[:, 1] - q[:, 0], q[:, 2] - q[:, 0])
        q[g[:, 2] * side < 0] = q[g[:, 2] * side < 0][:, ::-1]
        loose('rombo', name, q + at)


diamond((0, .838, nose(0) - .030), .112, .142, -.10)
diamond((0, 1.100, 2.0745), .074, .094, -.33, side=1)

blob, views, accessors, materials, meshes, nodes = bytearray(), [], [], [], [], []


def accessor(a, kind, code):
    data = a.tobytes()
    views.append(dict(buffer=0, byteOffset=len(blob), byteLength=len(data)))
    blob.extend(data + bytes(-len(data) % 4))
    accessors.append(dict(bufferView=len(views) - 1, componentType=code, count=len(a), type=kind, **(dict(min=a.min(0).tolist(), max=a.max(0).tolist()) if a.ndim > 1 else {})))
    return len(accessors) - 1


for obj, mat, v, n, f in out:
    if mat not in materials:
        materials.append(mat)
    used, i = np.unique(f, return_inverse=True)
    at = dict(POSITION=accessor(v[used].astype('<f4'), 'VEC3', 5126), NORMAL=accessor(n[used].astype('<f4'), 'VEC3', 5126))
    meshes.append(dict(primitives=[dict(attributes=at, indices=accessor(i.ravel().astype('<u4'), 'SCALAR', 5125), material=materials.index(mat))]))
    nodes.append(dict(name=obj, mesh=len(meshes) - 1))
head = json.dumps(dict(asset=dict(version='2.0'), scene=0, scenes=[dict(nodes=list(range(len(nodes))))], nodes=nodes, meshes=meshes,
                       materials=[dict(name=m) for m in materials], accessors=accessors, bufferViews=views, buffers=[dict(byteLength=len(blob))])).encode()
head += b' ' * (-len(head) % 4)
with open(sys.argv[2], 'wb') as f:
    f.write(struct.pack('<4sII', b'glTF', 2, 28 + len(head) + len(blob)) + struct.pack('<I4s', len(head), b'JSON') + head + struct.pack('<I4s', len(blob), b'BIN\0') + blob)
print(sum(len(o[4]) for o in out), 'triangles', sorted({(o[0], o[1]) for o in out}))
