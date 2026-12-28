"""Turn the two-door Monza from Sketchfab into the four-door saloon.

usage: python3 monza_sedan.py <monza.glb> <monza_sedan.glb>

The two bodies share roof, screens, bonnet, boot and the outline of the side
windows. What changes is between them: the pillar moves forward, the rear door
gets a fixed quarter light and its own shut lines, and the roof pillar gets a
vent. Positions come from a side drawing of the saloon (Opel Ascona C, 1981),
scaled to the wheelbase of the model. The original has no glass on its left
side, so the right side is built here and mirrored. The grille, the ribbed
cladding of the doors, the lamps and the vent follow photographs of a 1987
Monza from Bogotá.

The result keeps the names of the original, so reglas.py applies unchanged.
Lengths are metres in the model's own axes: x to its side, y up, z to the tail.
Needs numpy, scipy, shapely and embreex.
"""
import json
import os
import struct
import sys

import numpy as np
import shapely
from embreex import rtcore_scene
from embreex.mesh_construction import TriangleMesh
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from glb import load

SCALE = 1.743429  # model units to metres, for a length of 4.366 m
GAP = .0055
# Outlines on the side of the car, as (z, y).
PILLAR = ((-.074, .866), (-.002, 1.285), (.103, 1.285), (.070, .866))
OLD_PILLAR = ((.10, .8705), (.19, 1.284), (.30, 1.284), (.22, .8705))
QUARTER = ((.578, .866), (.600, 1.30), (.618, 1.30), (.596, .866))
FRONT_SHUT = ((-1.022, .848), (-1.055, .75), (-1.082, .62), (-1.09, .52), (-1.085, .44), (-1.05, .345), (-1.022, .287))
MIDDLE_SHUT = ((.0465, 1.2835), (-.0015, .866), (-.018, .72), (-.034, .59), (-.038, .47), (-.025, .38), (-.0015, .287))
REAR_SHUT = ((.955, .848), (.955, .60))
SILL_SHUT = ((-1.022, .287), (.80, .287))
VENT = (.945, 1.047)  # its lower and upper edge
FRAME = .036  # of the doors, around the windows
HANDLES = ((-.170, .762), (.784, .762))
LOCK = (-.180, .694)
# The ribbed cladding low on the doors, as (y, height over the paint).
CLADDING = [(.5425, -.004), (.5425, .009), (.5405, .0115), (.505, .0115)]
for rib in range(7):
    CLADDING += [(.5035 - .0285 * rib, .0065), (.4975 - .0285 * rib, .0065), (.496 - .0285 * rib, .0115), (.4765 - .0285 * rib, .0115)]
CLADDING += [(.302, .009), (.302, -.004)]

source, out = sys.argv[1:3]
prims = [p for p in load(source)[0] if not p['obj'].startswith(('Cubo.001', 'Cubo.002'))]
materials = {p['mat']: p['col'] for p in prims} | {'azul': [.01, .03, .2, 1], 'reversa': [.75, .75, .72, 1], 'union': [.08, .005, .008, 1], 'rejilla': [.018, .019, .022, 1], 'cierre': [.01, .01, .011, 1]}


def pieces(p):
    """Number the loose pieces of a primitive, one number for each triangle."""
    _, weld = np.unique(p['v'].round(4), axis=0, return_inverse=True)
    t = weld.ravel()[p['f']]
    n = t.max() + 1
    links = (np.r_[t[:, 0], t[:, 1]], np.r_[t[:, 1], t[:, 2]])
    return connected_components(coo_matrix((np.ones(2 * len(t)), links), (n, n)), False)[1][t[:, 0]]


def cut(P, N, hole):
    """Take a (z, y) outline out of the right side of a sheet of triangles."""
    flat = shapely.polygons(P[:, :, [2, 1]])
    shapely.prepare(hole)
    side = P[..., 0].min(1) > .45
    inside = side & shapely.contains(hole, flat)
    crossed = np.where(side & ~inside & shapely.intersects(hole, flat))[0]
    keep = ~inside
    keep[crossed] = False
    newP, newN = [P[keep]], [N[keep]]
    for i in crossed:
        a, b, c = P[i][:, [2, 1]]
        base = np.array([b - a, c - a]).T
        if abs(np.linalg.det(base)) < 1e-12:
            continue
        rest = shapely.difference(flat[i], hole)
        for t in shapely.get_parts(shapely.constrained_delaunay_triangles(rest)):
            q = np.asarray(t.exterior.coords)[:3]
            uv = np.linalg.solve(base, (q - a).T).T
            w = np.c_[1 - uv.sum(1), uv]
            p = w @ P[i]
            if np.cross(p[1] - p[0], p[2] - p[0]) @ np.cross(P[i][1] - P[i][0], P[i][2] - P[i][0]) < 0:
                p, w = p[::-1], w[::-1]
            n = w @ N[i]
            newP.append(p[None])
            newN.append((n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9))[None])
    return np.concatenate(newP), np.concatenate(newN)


def loose(p):
    return p['v'][p['f']] * SCALE, p['n'][p['f']]


def half(P, N):
    """The right half of a sheet, cut on the centre line."""
    keep = P[..., 0].mean(1) > 0
    return P[keep], N[keep]


# ---- What stays and what goes.
new = {'base': [], 'vidros': [], 'borrachas': [], 'black_claro': [], 'metal': [], 'farol': [], 'azul': [], 'reversa': [], 'union': [], 'rejilla': [], 'cierre': []}
nose = {k: [] for k in new}  # pieces that need no mirror

kept = []
for p in prims:
    if p['obj'] in ('Plano.004_1', 'Plano.004_2'):
        continue
    if p['obj'] == 'Plano.000_0':
        # The rubber of the old pillar and of the wing window in the front door.
        label = pieces(p)
        z = np.zeros(len(p['f']), bool)
        for i in range(label.max() + 1):
            q = p['v'][p['f'][label == i]].reshape(-1, 3) * SCALE
            z |= (label == i) & (np.ptp(q[:, 2]) < .2) & (abs(q[:, 0]).min() > .5) & (q[:, 1].min() > .8)
            if q[:, 2].max() < -2:
                grille = q
                z |= label == i
        p = {**p, 'f': p['f'][~z]}
    kept.append(p)
body = next(p for p in kept if p['obj'] == 'Plano.004_0')
stripe = next(p for p in kept if p['obj'] == 'Plano.003_0')
P, N = loose(body)
right = P[..., 0].min(1) > -1e-4
left = P[..., 0].max(1) < 1e-4
middle = (P[~right & ~left], N[~right & ~left])
P, N = P[right], N[right]

# The old pillar, up to the rounding where it meets the roof.
P, N = cut(P, N, shapely.Polygon(OLD_PILLAR))


def opening(P):
    """The edge of the window opening, as a closed loop of points."""
    _, first, weld = np.unique(P.reshape(-1, 3).round(4), axis=0, return_index=True, return_inverse=True)
    t = weld.ravel().reshape(-1, 3)
    t = t[(t[:, 0] != t[:, 1]) & (t[:, 1] != t[:, 2]) & (t[:, 0] != t[:, 2])]
    e = np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]])
    pair, count = np.unique(np.sort(e, 1), axis=0, return_counts=True)
    pair = pair[count == 1]
    at = P.reshape(-1, 3)[first]
    lines = shapely.linestrings(at[pair][:, :, [2, 1]])
    faces = shapely.get_parts(shapely.polygonize(lines.tolist()))
    hole = max((f for f in faces if f.contains(shapely.Point(.4, 1.05))), key=lambda f: f.area)
    corner = np.asarray(hole.exterior.coords)[:-1]
    near = at[np.unique(pair)]
    x = np.array([near[np.argmin(((near[:, [2, 1]] - c) ** 2).sum(1)), 0] for c in corner])
    return corner, x


edge, edgeX = opening(P)
print('opening', edge.min(0).round(3), edge.max(0).round(3), len(edge))


def terms(q):
    z, y = q[..., 0], q[..., 1] - 1.07
    return np.stack([np.ones_like(z), z, y, z * z, z * y, y * y, z ** 3, z * z * y], -1)


fit = np.linalg.lstsq(terms(edge), edgeX, rcond=None)[0]
print('side surface, largest error', abs(terms(edge) @ fit - edgeX).max().round(4))


def skin(q, off=0.):
    """Points on the plane of the side windows, `off` metres outwards."""
    q = np.asarray(q, float)
    return np.stack([terms(q) @ fit + off, q[..., 1], q[..., 0]], -1)


def skinNormal(q):
    """The outward normal of that plane."""
    q, h = np.asarray(q, float), 1e-4
    along, up = ((skin(q + d) - skin(q - d)) / (2 * h) for d in ([h, 0], [0, h]))
    n = np.cross(up, along)
    n *= np.sign(n[..., :1])
    return n / np.linalg.norm(n, axis=-1, keepdims=True)


def add(kind, points, normals=None):
    """Store triangles, facing outwards when no normals are given."""
    p = np.asarray(points, float).reshape(-1, 3, 3)
    g = np.cross(p[:, 1] - p[:, 0], p[:, 2] - p[:, 0])
    size = np.linalg.norm(g, axis=1)
    p, g = p[size > 1e-10], g[size > 1e-10] / size[size > 1e-10, None]
    n = np.repeat(g[:, None], 3, 1) if normals is None else np.asarray(normals, float).reshape(-1, 3, 3)[size > 1e-10]
    if normals is not None:
        back = (n.mean(1) * g).sum(1) < 0
        p[back], n[back] = p[back][:, ::-1], n[back][:, ::-1]
    new[kind].append((p, n))


def sheet(kind, grid, closed=False, facing=None):
    """A smooth surface through a grid of points, facing outwards."""
    g = np.asarray(grid, float)
    if closed:
        g = np.concatenate([g, g[:, :1]], 1)
    a, b, c, d = g[:-1, :-1], g[:-1, 1:], g[1:, 1:], g[1:, :-1]
    faces = np.cross(c - a, d - b)
    normal = np.zeros_like(g)
    for part in ((slice(None, -1), slice(None, -1)), (slice(None, -1), slice(1, None)), (slice(1, None), slice(1, None)), (slice(1, None), slice(None, -1))):
        normal[part] += faces
    if closed:
        normal[:, 0] = normal[:, -1] = normal[:, 0] + normal[:, -1]
    normal /= np.maximum(np.linalg.norm(normal, axis=2, keepdims=True), 1e-12)
    if normal[..., 0].sum() < 0:
        normal = -normal
    if facing is not None:
        normal = facing
    pick = lambda q: np.stack([q[:-1, :-1], q[:-1, 1:], q[1:, 1:], q[:-1, :-1], q[1:, 1:], q[1:, :-1]], 2).reshape(-1, 3, 3)
    add(kind, pick(g), pick(normal))


def ring(outline, step=.02):
    """Even points along a closed (z, y) outline, keeping its sharp corners."""
    q = np.asarray(shapely.Polygon(outline).simplify(.0008).exterior.coords)
    parts = [a + (b - a) * np.linspace(0, 1, max(1, int(np.ceil(np.linalg.norm(b - a) / step))), endpoint=False)[:, None] for a, b in zip(q[:-1], q[1:])]
    q = np.concatenate(parts)
    turn = ((q[:, 0] * np.roll(q[:, 1], -1)) - np.roll(q[:, 0], -1) * q[:, 1]).sum()
    return q if turn > 0 else q[::-1]


def inset(q, w):
    """Move a loop inwards by w, with mitred corners."""
    d = np.roll(q, -1, 0) - q
    n = np.c_[-d[:, 1], d[:, 0]] / np.linalg.norm(d, axis=1, keepdims=True)
    before = np.roll(n, 1, 0)
    m = n + before
    return q + w * m / np.maximum((m * n).sum(1), .5)[:, None]


# ---- Windows: rubber around each opening, and the glass within it.
# The lower edge has small steps in it. Rubber covers them from one height.
whole = shapely.Polygon(edge).buffer(0).intersection(shapely.box(-2, .8705, 2, 2))
line = lambda a, b, s: shapely.Polygon([a, b, (s, b[1]), (s, a[1])])
stretch = lambda a, b: tuple(tuple(np.add(a, np.subtract(b, a) * k)) for k in (-.3, 1.3))
frontHole = whole.intersection(line(*stretch(PILLAR[0], PILLAR[1]), -2))
rearHole = whole.intersection(line(*stretch(PILLAR[3], PILLAR[2]), 2))
doorHole = rearHole.intersection(line(*stretch(QUARTER[0], QUARTER[1]), -2))
quarterHole = rearHole.intersection(line(*stretch(QUARTER[3], QUARTER[2]), 2))
biggest = lambda s: max(shapely.get_parts(s), key=lambda q: q.area)
RUBBER = .013
for hole in (frontHole, doorHole, quarterHole):
    q = ring(biggest(hole.buffer(-.004, join_style='mitre').buffer(.004, join_style='mitre')))
    loops = [skin(inset(q, w), off) for w, off in ((-.006, -.005), (.0, .003), (.006, .0045), (.011, .002), (RUBBER, -.006))]
    sheet('borrachas', loops, True)
    glass = shapely.Polygon(inset(q, RUBBER - .005)).buffer(0).simplify(.0008)
    lo, _, hi, _ = glass.bounds
    corners = np.clip(np.asarray(glass.exterior.coords)[:, 0], lo + 1e-5, hi - 1e-5)
    even = np.linspace(lo, hi, max(3, int((hi - lo) / .07)))
    columns = np.unique(np.r_[corners, even[abs(even[:, None] - corners).min(1) > .01]].round(6))
    rows = []
    for z in columns:
        b = glass.intersection(shapely.LineString([(z, 0), (z, 2)])).bounds
        rows.append(np.c_[np.full(6, z), np.linspace(b[1], b[3], 6)])
    sheet('vidros', skin(rows, -.006), facing=skinNormal(rows))

# The bar between the door glass and the quarter light.
k = np.linspace(0, 1, 9)[:, None]
a, b = (np.array(QUARTER[i]) + k * (np.array(QUARTER[j]) - QUARTER[i]) for i, j in ((0, 1), (3, 2)))
bar = np.stack([skin(a - [.003, 0], -.004), skin(a - [.001, 0], .006), skin(a * .7 + b * .3, .008), skin(a * .3 + b * .7, .008), skin(b + [.001, 0], .006), skin(b + [.003, 0], -.004)])
top = [whole.exterior.intersection(shapely.LineString([(z, 1.1), (z, 1.5)])).bounds[1] for z in (.59, .61)]
bar[..., 1] = np.clip(bar[..., 1], .869, min(top) + .004)
sheet('borrachas', bar)

# The new pillar: the frames of both doors, with the shut line between them.
k = np.linspace(-.012, 1.012, 12)[:, None]
left_, right_ = (np.array(PILLAR[i]) + k * (np.array(PILLAR[j]) - PILLAR[i]) for i, j in ((0, 1), (3, 2)))
centre = np.array(MIDDLE_SHUT[1]) + k * (np.array(MIDDLE_SHUT[0]) - MIDDLE_SHUT[1])
for near, far in ((left_, left_ * .69 + right_ * .31), (left_ * .31 + right_ * .69, right_)):
    section = ((0, -.028), (0, .002), (.05, .006), (.14, .008), (.5, .009), (.86, .008), (.95, .006), (1, .002), (1, -.012))
    sheet('base', [skin(near + (far - near) * t, off) for t, off in section])
# Rubber behind the head of the pillar: the frames meet the roof rail there.
sheet('borrachas', [[skin(np.array([z, y]), -.007) for z in np.linspace(-.004, .108, 5)] for y in (1.262, 1.275, 1.30)])
for near, far in ((left_ * .7 + right_ * .3, centre - [.002, 0]), (centre + [.002, 0], left_ * .3 + right_ * .7)):
    sheet('borrachas', [skin(near + (far - near) * t, off) for t, off in ((0, .001), (.1, .004), (.9, .004), (1, -.006))])

# ---- Shut lines and the vent, cut through the paint, with black behind them.
shell = rtcore_scene.EmbreeScene()
TriangleMesh(shell, P.reshape(-1, 3).astype('f4'), np.arange(P.size // 3).reshape(-1, 3).astype('i4'))


def surface(q):
    """Points of the painted side that a (z, y) outline falls on."""
    q = np.asarray(q, float)
    o = np.stack([np.full(q[..., 0].size, 2.), q[..., 1].ravel(), q[..., 0].ravel()], 1).astype('f4')
    hit = shell.run(o, np.tile(np.float32([-1, 0, 0]), (len(o), 1)), output=1)
    x = np.where((hit['primID'] >= 0) & (hit['tfar'] < 1.5), 2 - hit['tfar'], np.nan)
    return np.stack([x.reshape(q.shape[:-1]), q[..., 1], q[..., 0]], -1)


def smoothLine(q, step=.02):
    """Pass a curve through the points of a shut line."""
    from scipy.interpolate import PchipInterpolator
    q = np.asarray(q, float)
    s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))]
    return PchipInterpolator(s, q)(np.linspace(0, s[-1], max(2, int(s[-1] / step) + 1)))


# Over the windows the shut line follows the frames of the doors.
turned = shapely.Polygon(edge).buffer(0).buffer(FRAME, quad_segs=6).exterior.coords
turned = np.array([q for q in turned if q[1] > .86])
start = np.argmin(turned[:, 1] + (turned[:, 0] < 0) * 9)
turned = np.roll(turned, -start, 0)
if turned[1, 1] < turned[-1, 1]:
    turned = np.roll(turned[::-1], 1, 0)
frame = np.r_[smoothLine(REAR_SHUT[::-1]), turned, [FRONT_SHUT[0]]]
over = np.array(MIDDLE_SHUT[0]), (MIDDLE_SHUT[0][0] + .006, turned[:, 1].max() - .002)
shuts = [smoothLine(q) for q in (FRONT_SHUT, MIDDLE_SHUT[1:], SILL_SHUT, over)]
shuts.append(np.asarray(shapely.LineString(frame).simplify(.0008).segmentize(.02).coords))
gaps = shapely.union_all([shapely.LineString(q).buffer(GAP / 2, cap_style='square', join_style='mitre') for q in shuts])
# The vent fills the pillar from that line to the trim of the rear screen.
trim = np.concatenate([p['v'][p['f']].reshape(-1, 3) * SCALE for p in kept if p['obj'] in ('Plano.000_0', 'Plano.005_0')])
trim = trim[(trim[:, 0] > .5) & (trim[:, 1] > .93) & (trim[:, 2] > .8)]
levels = np.linspace(*VENT, 9)
tail = np.array([trim[abs(trim[:, 1] - y) < .008][:, 2].min() for y in levels])
tail = np.polyval(np.polyfit(levels, tail, 1), levels) + .012
line = shapely.LineString(frame)
fore = np.array([line.intersection(shapely.LineString([(.8, y), (1.2, y)])).bounds[2] for y in levels]) + .009
print('vent', fore.round(3), tail.round(3))
vent = np.r_[np.c_[fore, levels], np.c_[tail, levels][::-1]]
holes = shapely.union_all([gaps, shapely.Polygon(vent)])
for q in shuts:
    d = np.gradient(q, axis=0)
    side = np.c_[-d[:, 1], d[:, 0]] / np.linalg.norm(d, axis=1, keepdims=True)
    strip = np.stack([surface(q + side * w) for w in (-.011, 0, .011)])
    good = np.isfinite(strip[..., 0]).all(0)
    # Do not follow the paint around an edge, such as the lip of the arch.
    good &= np.ptp(strip[..., 0], axis=0) < .034
    runs = np.split(np.where(good)[0], np.where(np.diff(np.where(good)[0]) > 1)[0] + 1)
    for run in runs:
        if len(run) > 1:
            sheet('cierre', strip[:, run] - [.0045, 0, 0])

# The vent: a black well, a thin rim and slats that lean out at the foot.
def across(y, off, n=5, more=0.):
    z = np.linspace(np.interp(y, levels, fore) - more, np.interp(y, levels, tail) + more, n)
    q = surface(np.c_[z, np.full(n, y)])
    # The paint ends at the rear screen, where a ray may miss.
    bad = ~np.isfinite(q[:, 0]) | (abs(q[:, 0] - np.nanmedian(q[:, 0])) > .05)
    line = np.polyfit(z[~bad], q[~bad, 0], 1)
    q[:, 0] = np.where(bad, np.polyval(line, z), q[:, 0])
    return q + [off, 0, 0]


sheet('borrachas', [across(y, -.013, more=.004) for y in np.linspace(VENT[0] - .004, VENT[1] + .004, 4)])
SLATS = 6
pitch = (VENT[1] - VENT[0]) / SLATS
for i in range(SLATS):
    y = VENT[0] + pitch * i
    foot, crown = across(y + .001, .005), across(y + pitch * .6, -.004)
    sheet('rejilla', [foot, crown])
    sheet('rejilla', [across(y + .001, -.012), foot])

P, N = cut(P, N, holes)

# ---- The cladding, one length for the wing and one for each door, between
# the two wheel arches.
rows, off = np.array(CLADDING).T
scan = np.arange(-1.32, 1.05, .004)
found = surface(np.stack(np.meshgrid(scan, rows), -1))
solid = found[..., 0] > .79
centre_ = len(scan) // 2
first = np.array([scan[centre_ - np.argmin(np.r_[r[centre_::-1], False])] for r in solid]) + .014
last = np.array([scan[centre_ + np.argmin(np.r_[r[centre_:], False])] for r in solid]) - .016
print('cladding', first[[0, -1]].round(3), last[[0, -1]].round(3))
at = lambda q: np.interp(rows, *np.array(sorted((b, a) for a, b in q)).T)
ends = [first, at(FRONT_SHUT), at(MIDDLE_SHUT), last]


def paintAt(z):
    return np.stack([np.interp(z[i], scan[solid[i]], found[i, solid[i], 0]) for i in range(len(rows))])


for i, (lo, hi) in enumerate(zip(ends[:-1], ends[1:])):
    lo, hi = lo + (GAP / 2 if i else 0), hi - (GAP / 2 if i < 2 else 0)
    k = np.linspace(0, 1, max(2, int((hi - lo).max() / .24)))
    z = lo[:, None] + (hi - lo)[:, None] * k
    x = paintAt(z) + off[:, None]
    # Close both ends.
    z, x = np.c_[z[:, 0], z, z[:, -1]], np.c_[x[:, 0] - .015, x, x[:, -1] - .015]
    side = np.stack([x, np.repeat(rows[:, None], z.shape[1], 1), z], -1)
    # Ribs keep their edges: every flat of the section is a sheet of its own.
    for a, b in zip(side[:-1], side[1:]):
        sheet('black_claro', [a, b])
    bright = [side[3, 1:-1] * (1 - t) + side[2, 1:-1] * t + [o, 0, 0] for t, o in ((.70, 0), (.72, .002), (.88, .002), (.90, 0))]
    sheet('metal', bright)

# ---- Handles, and the lock of the front door.
turn = np.linspace(0, 2 * np.pi, 33)[:-1]


def pill(at, wide, tall, tilt=0):
    r = tall / 2
    q = np.c_[np.cos(turn) * r + np.sign(np.cos(turn)) * (wide / 2 - r), np.sin(turn) * r]
    return np.array(at) + q


for at in HANDLES:
    rim = [surface(pill(at, w, t)) + [off, 0, 0] for w, t, off in ((.146, .054, -.004), (.146, .054, .004), (.140, .048, .0065), (.132, .040, .0065), (.128, .036, .001))]
    rim.append(np.repeat(surface(np.array([at])) + [.001, 0, 0], len(turn), 0))
    sheet('borrachas', rim, True)
    flap = [surface(pill(np.array(at) + [0, .005], w, t)) + [off, 0, 0] for w, t, off in ((.120, .024, 0), (.120, .024, .010), (.114, .019, .013))]
    flap.append(np.repeat(flap[-1].mean(0)[None], len(turn), 0))
    sheet('black_claro', flap, True)
lock = [surface(pill(LOCK, w, w)) + [off, 0, 0] for w, off in ((.022, -.003), (.022, .003), (.017, .004))]
lock.append(np.repeat(lock[-1].mean(0)[None], len(turn), 0))
sheet('metal', lock, True)


# ---- Nose and tail, seen along the car.
def beam(points, sense):
    """A way to read the depth of a part from the front (1) or the back (-1)."""
    s = rtcore_scene.EmbreeScene()
    TriangleMesh(s, points.astype('f4'), np.arange(len(points)).reshape(-1, 3).astype('i4'))

    def read(x, y):
        x, y = np.broadcast_arrays(np.asarray(x, float), np.asarray(y, float))
        o = np.stack([x.ravel(), y.ravel(), np.full(x.size, -3. * sense)], 1).astype('f4')
        hit = s.run(o, np.tile(np.float32([0, 0, sense]), (len(o), 1)), output=1)
        return np.where(hit['primID'] >= 0, sense * (hit['tfar'] - 3), np.nan).reshape(x.shape)
    return read


def panel(kind, x, y, z, store=None):
    """A sheet over a grid of x and y that faces along the car."""
    x, y = np.broadcast_arrays(x, y)
    g = np.stack([x, y, np.broadcast_to(z, x.shape)], -1)
    a, b, c, d = g[:-1, :-1], g[:-1, 1:], g[1:, 1:], g[1:, :-1]
    t = np.stack([a, b, c, a, c, d], 2).reshape(-1, 3, 3)
    n = np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0])
    if n[:, 2].sum() * np.mean(g[..., 2]) < 0:
        t = t[:, ::-1]
    before = len(new[kind])
    add(kind, t)
    if store is not None:
        store[kind] += new[kind][before:]
        del new[kind][before:]


# The grille: a frame in body colour, five bright bars and the blue bow tie.
low, high = grille[:, 1].min(), grille[:, 1].max()
wide = lambda y: np.interp(y, [low, high], [grille[grille[:, 1] < low + .012][:, 0].max(), grille[grille[:, 1] > high - .012][:, 0].max()])
c = np.linspace(-1, 1, 25)
front = grille[grille[:, 2] < np.interp(abs(grille[:, 0]), *(lambda e: (e, [np.min(grille[abs(abs(grille[:, 0]) - q) < .03][:, 2], initial=0) + .02 for q in e]))(np.linspace(0, .41, 9)))]
shape = lambda x, y: np.stack([np.ones_like(x), x * x, x ** 4, y, y * y], -1)
face = np.linalg.lstsq(shape(front[:, 0], front[:, 1]), front[:, 2], rcond=None)[0]
depth = lambda x, y: shape(*np.broadcast_arrays(x, y)) @ face
print('grille', low.round(3), high.round(3), wide(low).round(3), wide(high).round(3))


def bar(kind, y0, y1, x0, x1, out_, store=nose, deep=.012):
    """A band with a square section between two heights and two shares of the width."""
    k = np.linspace(x0, x1, max(2, int(abs(x1 - x0) * 12) + 1))
    line = [(y0, deep), (y0, -out_), (y1, -out_), (y1, deep)]
    for (ya, za), (yb, zb) in zip(line[:-1], line[1:]):
        x, y = np.stack([k * wide(ya), k * wide(yb)]), np.array([[ya], [yb]])
        panel(kind, x, y, depth(x, y) + np.array([[za], [zb]]), store)


bar('borrachas', low - .004, high + .004, -1, 1, -.022)
RIM = .021
bar('base', high - .034, high + .002, -1, 1, .006, deep=.03)
bar('base', low - .002, low + RIM, -1, 1, .006, deep=.03)
for s in (-1, 1):
    k = np.linspace(low + RIM, high - .034, 5)[:, None]
    for (a, za), (b, zb) in zip(*(lambda l: (l[:-1], l[1:]))([(1, -.006), (1 - RIM / .38, -.006), (1 - RIM / .38, .022)])):
        x = s * wide(k) * np.array([[a, b]])
        panel('base', x, k, depth(x, k) + np.array([[za, zb]]), nose)
inside = 1 - RIM / .38
gap = (high - .034 - low - RIM) / 5
for i in range(1, 5):
    y = low + RIM + gap * i
    bar('base', y - .0045, y + .0045, -inside, inside, .002)
for k in (-.45, 0, .45):
    x = k * .36 + np.array([[-.003, .003]])
    y = np.array([[low + RIM], [high - .034]])
    panel('metal', x, y, depth(x, y) + .004, nose)
tie = np.array([(-.050, .000), (-.043, .0105), (-.017, .0105), (-.0145, .0165), (.0195, .0165), (.017, .0105), (.050, .0105),
                (.043, -.0105), (.017, -.0105), (.0145, -.0165), (-.0195, -.0165), (-.017, -.0105), (-.0535, -.0105)])
middle_ = np.array([0, high - .017])
for kind, size, out_ in (('metal', 1.1, .0075), ('azul', .92, .009)):
    q = tie * size + middle_
    for t in shapely.get_parts(shapely.constrained_delaunay_triangles(shapely.Polygon(q))):
        v = np.asarray(t.exterior.coords)[:3]
        p = np.c_[v, depth(v[:, 0], v[:, 1]) - out_][None]
        n = np.cross(p[0, 1] - p[0, 0], p[0, 2] - p[0, 0])
        p = p[:, ::-1] if n[2] > 0 else p
        nose[kind].append((p, np.tile([0, 0, -1.], (1, 3, 1))))

# Headlamps: a fluted lens over the plain block of the original.
lamp = next(p for p in kept if p['obj'] == 'Plano.001_0')
q = lamp['v'][lamp['f']].reshape(-1, 3) * SCALE
read = beam(q, 1)
fine = np.arange(.36, .68, .002)
bands = np.linspace(.60, .738, 7)
hits = np.isfinite(read(fine[None], bands[:, None]))
x0, x1 = np.array([fine[h][[0, -1]] for h in hits]).T
k = np.linspace(0, 1, 73)
x = (x0 + .010)[:, None] + (x1 - x0 - .020)[:, None] * k
y = np.repeat(bands[:, None], 73, 1)
z = read(x, y)
z = np.where(np.isfinite(z), z, np.nanmean(z))
panel('farol', x, y, z - .003 - .0016 * abs(np.sin(k * np.pi * 18)))

# Tail lamps: black joints around the cells and a white one for reverse.
lamp = next(p for p in kept if p['obj'] == 'Plano.002_0')
read = beam(lamp['v'][lamp['f']].reshape(-1, 3) * SCALE, -1)


def tile(kind, xa, xb, ya, yb, off):
    # The lens has its own ribs: lie on the highest one.
    x, y = np.linspace(xa, xb, max(2, int((xb - xa) / .03) + 1))[None], np.array([[ya], [yb]])
    z = np.nanmax(read(x, np.linspace(.60, .745, 40)[:, None]), 0)[None]
    panel(kind, np.repeat(x, 2, 0), y, np.repeat(z, 2, 0) + off)


tile('reversa', .515, .592, .600, .668, .0015)
for x in (.512, .595, .668):
    tile('union', x - .002, x + .002, .597, .749, .0022)
tile('union', .426, .765, .670, .675, .0022)

# ---- Mirror the right side and write the model.
def both(P, N):
    flip = [-1, 1, 1]
    return np.concatenate([P, P[:, ::-1] * flip]), np.concatenate([N, N[:, ::-1] * flip])


def entry(obj, mat, P, N):
    P, N = P.reshape(-1, 3) / SCALE, N.reshape(-1, 3)
    return dict(obj=obj, mat=mat, v=P, n=N, f=np.arange(len(P)).reshape(-1, 3))


result = [p for p in kept if p is not body and p is not stripe]
P, N = both(P, N)
P, N = np.concatenate([P, middle[0]]), np.concatenate([N, middle[1]])

# The foot of the front spoiler is dark plastic: split the paint at its edge.
LIP = .29
low_ = (P[..., 2].max(1) < -1.7) & (P[..., 1].min(1) < LIP)
parts = {'base': [(P[~low_], N[~low_])], 'black_claro': []}
for p, n in zip(P[low_], N[low_]):
    for kind, sense in (('black_claro', 1), ('base', -1)):
        away = sense * (LIP - p[:, 1])
        poly = []
        for i in range(3):
            j = (i + 1) % 3
            if away[i] >= 0:
                poly.append((p[i], n[i]))
            if (away[i] >= 0) != (away[j] >= 0):
                t = away[i] / (away[i] - away[j])
                poly.append((p[i] + (p[j] - p[i]) * t, n[i] + (n[j] - n[i]) * t))
        for i in range(1, len(poly) - 1):
            parts[kind].append(tuple(np.stack(q)[None] for q in zip(poly[0], poly[i], poly[i + 1])))
result.append(entry('Plano.004_0', 'base', *(np.concatenate(q) for q in zip(*parts['base']))))
result.append(entry('Sedan.lip', 'black_claro', *(np.concatenate(q) for q in zip(*parts['black_claro']))))
print('lip', low_.sum(), len(parts['black_claro']))
for i, (kind, parts) in enumerate(new.items()):
    if nose[kind]:
        result.append(entry(f'Sedan.1{i}', kind, *(np.concatenate(x) for x in zip(*nose[kind]))))
    if parts:
        assert all(np.isfinite(p).all() for p, _ in parts), kind
        result.append(entry(f'Sedan.00{i}', kind, *both(*(np.concatenate(x) for x in zip(*parts)))))

names = list(materials)
g = {'asset': {'version': '2.0', 'generator': 'monza_sedan.py'}, 'scene': 0, 'scenes': [{'nodes': list(range(len(result)))}],
     'nodes': [], 'meshes': [], 'accessors': [], 'bufferViews': [],
     'materials': [{'name': m, 'doubleSided': True, 'pbrMetallicRoughness': {'baseColorFactor': list(map(float, materials[m]))}} for m in names]}
blob = b''


def store(data, kind, component, **more):
    global blob
    g['bufferViews'].append({'buffer': 0, 'byteOffset': len(blob), 'byteLength': data.nbytes})
    g['accessors'].append({'bufferView': len(g['bufferViews']) - 1, 'componentType': component, 'count': len(data), 'type': kind, **more})
    blob += data.tobytes()
    return len(g['accessors']) - 1


for i, p in enumerate(result):
    corner = np.c_[p['v'], p['n']][p['f'].ravel()].astype('<f4')
    used, index = np.unique(corner, axis=0, return_inverse=True)
    v = np.ascontiguousarray(used[:, :3])
    g['meshes'].append({'primitives': [{'attributes': {
        'POSITION': store(v, 'VEC3', 5126, min=v.min(0).tolist(), max=v.max(0).tolist()),
        'NORMAL': store(np.ascontiguousarray(used[:, 3:]), 'VEC3', 5126)},
        'indices': store(index.ravel().astype('<u4'), 'SCALAR', 5125), 'material': names.index(p['mat'])}]})
    g['nodes'].append({'name': p['obj'], 'mesh': i})
g['buffers'] = [{'byteLength': len(blob)}]
text = json.dumps(g, separators=(',', ':')).encode()
text += b' ' * (-len(text) % 4)
with open(out, 'wb') as f:
    f.write(struct.pack('<4sII', b'glTF', 2, 28 + len(text) + len(blob)) + struct.pack('<I4s', len(text), b'JSON') + text
            + struct.pack('<I4s', len(blob), b'BIN\0') + blob)
print('triangles', sum(len(p['f']) for p in result))
