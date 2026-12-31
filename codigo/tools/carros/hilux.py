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


def skin(P, heart):
    """Which faces to keep of a piece that comes back to back with itself: for
    each pair of coincident sheets, the one that looks away from the heart."""
    t = np.unique(P.reshape(-1, 3).round(3), axis=0, return_inverse=True)[1].reshape(-1, 3)
    pair = np.unique(np.sort(t, 1), axis=0, return_inverse=True)[1].ravel()
    many = t.max() + 1
    faces = np.repeat(np.arange(len(t)), 3)
    a, b = t.ravel(), t[:, [1, 2, 0]].ravel()
    # A neighbour runs along the shared edge the other way; so does the twin, which is not one.
    way, back = a * many + b, b * many + a
    order = np.argsort(way, kind='stable')
    lo, hi = np.searchsorted(way[order], back), np.searchsorted(way[order], back, 'right')
    links = []
    for i in range(int((hi - lo).max())):
        has = lo + i < hi
        one, two = faces[has], faces[order[lo[has] + i]]
        near = pair[one] != pair[two]
        links.append(np.c_[one[near], two[near]])
    links = np.concatenate(links)
    sheet_ = connected_components(coo_matrix((np.ones(len(links)), links.T), (len(t), len(t))), False)[1]
    n = np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0])
    out_ = np.bincount(sheet_, ((P.mean(1) - heart) * n).sum(1))
    # The best sheet of each pair of faces stays; ties go to the first.
    best = np.lexsort((np.arange(len(t)), -out_[sheet_], pair))
    keep = np.zeros(len(t), bool)
    keep[best[np.r_[True, np.diff(pair[best]) > 0]]] = True
    return keep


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
            s = np.flatnonzero(s)
            s = s[skin(P[s], q.mean(0) if kind != 'lente' else [MIDDLE, 30, -60])]
        if kind:
            off = proud(q.min(0), q.max(0)) if proud else 0
            add(kind, place(P[s] + [0, 0, off]), turn(N[s]))


def lone(name, kind):
    """Glass comes as two panes, each with its own faces back to back. Laid over
    one another they darken some triangles more than others, so one skin stays:
    the outside of the outer pane, with normals shared by its faces."""
    P, N = raw[name]
    label = islands(P)
    kept = []
    # The skin farther from the middle of the cabin wins.
    heart = np.array([MIDDLE, 45, -90])
    size = lambda i: np.linalg.norm(P[label == i].reshape(-1, 3).mean(0) - heart)
    for i in sorted(range(label.max() + 1), key=size, reverse=True):
        q = P[label == i]
        c = q.reshape(-1, 3).mean(0)
        if any(np.linalg.norm(c - o) < 6 for o in kept):
            continue
        kept.append(c)
        n = np.cross(q[:, 1] - q[:, 0], q[:, 2] - q[:, 0])
        # A pane is nearly flat: its largest faces say which way is out.
        way = np.linalg.svd(q.reshape(-1, 3) - c, full_matrices=False)[2][2]
        way *= np.sign(way @ (c - heart))
        out_ = n @ way > 0
        q, n = q[out_], n[out_]
        point = np.unique(q.reshape(-1, 3).round(3), axis=0, return_inverse=True)[1].ravel()
        smooth = np.zeros((point.max() + 1, 3))
        np.add.at(smooth, point, np.repeat(n, 3, 0))
        print(name, len(out_), 'faces, kept', len(q))
        add(kind, place(q), turn(smooth[point].reshape(-1, 3, 3)))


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
# On the bumper's ledges that test keeps the wrong skin or both, and thinning then tears them.
bumper = np.unique(label[twin & (at[:, 2] > -8) & (at[:, 1] < 24)])
for i in bumper:
    s = np.flatnonzero((label == i) & (at[:, 2] > -45))
    gone[s] = ~skin(P[s], np.array([MIDDLE, 26, -40]))
    print('bumper', len(s))
plate = np.zeros(len(P), bool)
for i in np.unique(label[skid]):
    if (label == i).sum() < 3200:
        plate |= label == i
for kind, s in (('forro', bed & ~plate), ('plata', plate), ('pintura', ~bed & ~plate & ~gone)):
    add(kind, place(P[s]), turn(N[s]))

pieces('auto_11', lambda lo, hi, n: 'escobilla' if 46 < hi[1] < 50 and lo[1] > 43 and hi[2] < -40 and lo[2] > -76 and hi[0] - lo[0] > 15 and n < 3000 else 'caucho')
at_wheel = lambda lo, hi: hi[1] < 24 and any(abs((lo[2] + hi[2]) / 2 - z) < 12 for z in axle) and hi[2] - lo[2] < 12
pieces('auto_6', lambda lo, hi, n: None if at_wheel(lo, hi) else 'hueco' if n == 116 else 'letras' if n > 11000 else None if n == 4564 else 'cromo')
pieces('material', lambda lo, hi, n: None if n in (1132, 1980, 2) else 'caucho' if n in (229, 1850) else 'cuenco' if hi[1] > 30 and lo[2] > -30 else 'letras' if n == 1415 else 'cromo' if n == 446 else None)
pieces('material_4', lambda lo, hi, n: None if n == 1246 else 'laca')
pieces('auto_10', lambda lo, hi, n: 'grafito')
pieces('auto_8', lambda lo, hi, n: 'lente' if n == 220 else 'repetidor')
pieces('auto_12', lambda lo, hi, n: None if n == 446 else 'faro' if n in (26, 205) else 'cuenco' if n > 60 else None, lambda lo, hi: .12 if hi[2] - lo[2] < 7 or lo[1] > 35 else 0)
pieces('auto_14', lambda lo, hi, n: 'faro' if n == 322 else None, lambda lo, hi: .12 if hi[2] - lo[2] < 7 or lo[1] > 35 else 0)
pieces('auto_21', lambda lo, hi, n: 'grafito')
# The tailgate's handle and high lamp lie flush with the metal: lift them off it.
pieces('auto_20', lambda lo, hi, n: 'letras', lambda lo, hi: -.7 if hi[2] < -190 and 30 < lo[0] and hi[0] < 60 else 0)
pieces('auto_13', lambda lo, hi, n: 'laca')
# The strip of daytime lights along the top of the headlamp.
pieces('auto_18', lambda lo, hi, n: 'faro', lambda lo, hi: .16)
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


# The nose, after photographs of the 2019 front. The maker's grille surround is
# dented and stops short of the headlamps, and the black band under the bonnet
# sinks behind both. These are drawn again between the edges they have to meet.
def curve(x, table):
    a = np.array(table, float)
    return np.stack([np.interp(x, a[:, 0], a[:, i]) for i in range(1, a.shape[1])], -1)


# Lower edge of the bonnet: x, y, z. Then how far below it the headlamp stops.
bonnet = [(0, 1.094, -2.417), (.1, 1.094, -2.414), (.2, 1.093, -2.404), (.3, 1.090, -2.387), (.35, 1.089, -2.375), (.4, 1.085, -2.360), (.425, 1.075, -2.350), (.435, 1.066, -2.346)]
short = [(.43, .014), (.45, .013), (.47, .012), (.5, .010), (.55, .007), (.6, .005), (.65, .002), (.7, 0)]
lamp_top = [(.435, 1.050), (.45, 1.053), (.47, 1.056), (.5, 1.062), (.55, 1.071), (.6, 1.081), (.65, 1.092), (.7, 1.104), (.75, 1.122), (.79, 1.131)]
for kind in ('lente', 'faro', 'cuenco', 'caucho', 'grafito', 'direccional'):
    for i, (P, N) in enumerate(out.get(kind, [])):
        c = P.mean(1)
        lamp = (abs(c[:, 0]) > .42) & (abs(c[:, 0]) < .83) & (c[:, 1] > .86) & (c[:, 1] < 1.17) & (c[:, 2] < -1.74)
        x = abs(P[..., 0])
        # Its housing stuck out over the bonnet.
        over = lamp & (kind == 'caucho') & (P[..., 1].max(1) > np.interp(abs(c[:, 0]), *zip(*lamp_top)) + .001)
        lift = np.interp(x, *zip(*short)) * np.clip((P[..., 1] - .92) / .12, 0, 1)
        P = P + np.stack([0 * x, lift * lamp[:, None], 0 * x], -1)
        out[kind][i] = P[~over], N[~over]

# Half the surround, from the middle of the top to the middle of the bottom:
# outer x, y, z and inner x, y, z. The top leans less than the sun does, or shadows streak it.
ring = np.array([
    (0, 1.049, -2.465, 0, 1.009, -2.477), (.1, 1.049, -2.461, .09, 1.009, -2.473), (.2, 1.049, -2.451, .18, 1.009, -2.463),
    (.3, 1.049, -2.434, .27, 1.009, -2.446), (.37, 1.049, -2.413, .325, 1.009, -2.434), (.418, 1.047, -2.390, .349, 1.007, -2.429),
    (.431, 1.000, -2.379, .357, .990, -2.427), (.439, .960, -2.380, .370, .960, -2.426), (.446, .920, -2.381, .383, .920, -2.427),
    (.454, .880, -2.383, .396, .880, -2.430), (.463, .848, -2.389, .406, .842, -2.435), (.446, .800, -2.408, .392, .800, -2.452),
    (.428, .760, -2.428, .370, .762, -2.468), (.408, .726, -2.449, .347, .743, -2.482), (.34, .720, -2.462, .30, .741, -2.491),
    (.2, .717, -2.472, .18, .740, -2.500), (0, .716, -2.476, 0, .740, -2.504)])
along_ = np.r_[0, np.cumsum(np.linalg.norm(np.diff(ring[:, :3], axis=0), axis=1))]
steps = np.linspace(0, along_[-1], 260)
fine = np.stack([np.interp(steps, along_, ring[:, i]) for i in range(6)], 1)
# Both halves, then the corners rounded a little.
fine = np.r_[fine, (fine * [-1, 1, 1, -1, 1, 1])[-2:0:-1]]
w = np.exp(-np.arange(-24, 25) ** 2 / (2 * 5 ** 2))
fine = np.stack([np.convolve(np.r_[c[-24:], c, c[:24]], w / w.sum(), 'valid') for c in fine.T], 1)
fine = np.r_[fine, fine[:1]]
turnings = len(fine) - 1


def surround(t, a, back=0):
    o, i = fine[round(t * turnings), :3], fine[round(t * turnings), 3:]
    # A soft crown, with the edges turned in.
    crown = -.005 * (1 - (2 * a - 1) ** 2) + .006 * (2 * a - 1) ** 10
    return i + (o - i) * a + [0, 0, crown + back]


sheet('cromo', turnings, 18, lambda u, v: surround(u, v))
sheet('cromo', turnings, 1, lambda u, v: surround(u, 1, .035 * v))
sheet('laca', turnings, 1, lambda u, v: surround(u, 0, .035 * v))


def band(u, v):
    """Gloss black, from the bonnet down to the surround."""
    x = (2 * u - 1) * .432
    top = curve(abs(x), bonnet) + [.001, .003]
    low = np.array([1.048, np.interp(abs(x), ring[:6, 0], ring[:6, 2]) + .008])
    y, z = top + (low - top) * v
    return x, y + .002 * np.sin(np.pi * v), z - .004 * np.sin(np.pi * v)


sheet('laca', 80, 10, band)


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
    s = skin(P, P.reshape(-1, 3).mean(0) - [-9, 0, 0])
    P, N = P[s], N[s]
    if faces:
        points, index = np.unique(P.reshape(-1, 3).round(4), axis=0, return_inverse=True)
        f = index.reshape(-1, 3)
        f = f[(f[:, 0] != f[:, 1]) & (f[:, 1] != f[:, 2]) & (f[:, 0] != f[:, 2])]
        if len(f) > faces:
            points, f = fast_simplification.simplify(points.astype('f4'), f.astype('i4'), target_count=faces, agg=3)
        P = points[f].astype(float)
        N = shade(P)
    if kind == 'rin_claro':
        # The machined face lies flush with the dark one: a millimetre and a half off it.
        P = P - [.15, 0, 0]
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
