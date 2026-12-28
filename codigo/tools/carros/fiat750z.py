"""Turn the Fiat 600 E of FreshCanidae1571 (Sketchfab) into the Fiat 750Z.

usage: python3 fiat750z.py <fiat600e.glb> <fiat750z.glb>

The source is one closed skin made for printing, with every lamp, bumper and
moulding melted into it. The panels are told apart by their creases. What the
750Z did not have goes, and the holes are closed. One side is rounded, cut
open at the windows and mirrored. Wheels, lamps, bumpers, rubbers, glass and
badges are drawn again after the 1977 advertisements for the car assembled in
Bogotá. The cabin is in src/cars/bogota/fiat750z.js.

Metres. x runs back from the front axle, y to the driver's left, z up.
Overall: 3302 long, 1392 wide, 1398 high, 2000 between axles.
"""
import os
import sys

import numpy as np
import shapely
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from shapely.geometry import Polygon

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path[:0] = [HERE, os.path.join(HERE, 'modelar')]
from glb import load
from malla import Car, along, rounded, soften, spline, unit
from redondo import rounded as curve_mesh

BASE, HIGH, LONG, R = 2.0, 1.085, 2.0 / 1.975, .268
TRACK = .580
UNIT = 3.285 / 330.0  # the file is in hundredths of a metre, near enough
c = Car()

# ---- the source, welded, in our axes. Its right side becomes our left
p = load(sys.argv[1])[0][0]
u, i = np.unique(p['v'].round(3), axis=0, return_inverse=True)
f = i.ravel()[p['f']]
f = f[(f[:, 0] != f[:, 1]) & (f[:, 1] != f[:, 2]) & (f[:, 0] != f[:, 2])]
raw = (u - [(u[:, 0].min() + u[:, 0].max()) / 2, 0, (u[:, 2].min() + u[:, 2].max()) / 2]) * UNIT
X = lambda z: (np.asarray(z, float) + 1.107) * LONG
Z = lambda y: np.asarray(y, float) * HIGH
v = np.c_[X(raw[:, 2]), raw[:, 0] - .018, Z(raw[:, 1])]
# The front arch opens a little behind the wheel.
v[:, 0] += .030 * np.exp(-((v[:, 0] - .25) / .055) ** 2) * np.clip((.60 - v[:, 2]) / .1, 0, 1)


def edges(f):
    e = np.sort(np.r_[f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]], 1)
    t = np.tile(np.arange(len(f)), 3)
    o = np.lexsort((e[:, 1], e[:, 0]))
    e, t = e[o], t[o]
    s = (e[1:] == e[:-1]).all(1)
    return t[:-1][s], t[1:][s]


def group(a, b, n):
    return connected_components(coo_matrix((np.ones(len(a)), (a, b)), (n, n)), False)[1]


# Panels: faces that meet at less than 25 degrees, measured on the source.
q = raw[f]
g = np.cross(q[:, 1] - q[:, 0], q[:, 2] - q[:, 0])
area = np.linalg.norm(g, axis=1)
g /= np.maximum(area, 1e-15)[:, None]
A, B = edges(f)
fold = (g[A] * g[B]).sum(1)
panel = group(A[fold > np.cos(np.radians(25))], B[fold > np.cos(np.radians(25))], len(f))
size = np.bincount(panel, area / 2)[panel]
low, high = raw[f].min(1), raw[f].max(1)
box = lambda lo, hi: ((low > np.array(lo)) & (high < np.array(hi))).all(1)
bounds = np.full((panel.max() + 1, 6), 9e9)
for k in range(3):
    np.minimum.at(bounds[:, k], panel, low[:, k])
    np.minimum.at(bounds[:, k + 3], panel, -high[:, k])


def of(*box_, slack=.012):
    """The panel with these limits: x, y, z from and to, in the source."""
    d = np.abs(bounds - np.array(box_) * [1, 1, 1, -1, -1, -1]).max(1)
    if d.min() > slack:
        raise SystemExit(f'no panel at {box_}')
    return panel == d.argmin()


paint = np.zeros(len(f), bool)
for b in ((-.678, .195, -1.568, .714, 1.171, 1.569), (-.524, .784, -.83, .56, 1.287, 1.23), (-.676, .195, -1.548, .712, .52, 1.551),
          (.537, .364, -.777, .707, 1.166, .199), (-.671, .364, -.777, -.501, 1.166, .199), (-.462, .429, 1.167, .498, .88, 1.569),
          (-.572, .639, -1.564, .012, .836, -.875), (.024, .639, -1.564, .608, .836, -.875), (-.584, .709, -.864, .62, .839, -.737),
          (-.669, .258, -.776, -.658, .365, .199), (.694, .258, -.776, .705, .365, .199)):
    paint |= of(*b)
wheels = np.zeros(len(f), bool)
for z in (-1.107, .868):
    wheels |= (np.hypot(q[..., 1] - .247, q[..., 2] - z).max(1) < .262) & (abs(q[..., 0] - .018).min(1) > .4)
flat = (size > .036) & ~paint & ~wheels
chassis = flat & (high[:, 1] < .56) & ~box((-.3, .25, 1.5), (.35, .4, 1.7)) & ~box((-.3, .25, -1.7), (.35, .4, -1.5))
chassis &= ~box((-.5, .1, -1.2), (.55, .2401, -1.0)) & ~box((-.5, .1, .7), (.55, .2505, 1.0))
# The rest hangs together in clusters: seams stay, trim goes.
rest = ~paint & ~flat & ~wheels
A, B = edges(f)
s = rest[A] & rest[B]
cluster = group(A[s], B[s], len(f))
seam = np.zeros(len(f), bool)
for k in np.unique(cluster[rest]):
    m = rest & (cluster == k)
    lo, hi = low[m].min(0), high[m].max(0)
    long = hi - lo
    if lo[0] > -.40 and hi[0] < .42 and lo[1] > .54 and lo[2] > 1.2 and .1 < long[0] < .4 and long[1] < .045 and lo[0] * hi[0] > 0:
        seam |= m  # slots of the engine lid
    elif long[2] > 1.5 or (long[0] > .9 and hi[1] > .8 and lo[1] < .7):
        seam |= m  # doors and gutter, bonnet, engine lid
    elif hi[1] < .56 and lo[1] < .43 and long[2] > .09 and m.sum() < 60 and abs(lo[2] + 1.39) > .06:
        paint |= m  # pressed lines and the lips of the arches
# the bright strip along the middle of the bonnet
seam &= ~box((-.02, .62, -1.6), (.056, .862, -.6))
# The shut line of the bonnet opens into a wedge at its front corners.
wedge = seam & (high[:, 2] < -1.25) & (high[:, 1] < .80) & (abs(raw[f][..., 0] - .018).max(1) > .245)
print('wedge', wedge.sum(), np.unique(raw[f][seam & (high[:, 2] < -1.25)].reshape(-1, 3).round(3), axis=0)[:40].tolist())
seam &= ~wedge
paint |= wedge
kind = np.where(paint, 1, np.where(seam, 2, np.where(chassis, 3, 0)))


def cheapest(w):
    """Cover a loop with the triangles of least area. It may be bent."""
    n = len(w)
    cost, pick = np.zeros((n, n)), np.zeros((n, n), int)
    for gap in range(2, n):
        for a in range(n - gap):
            b = a + gap
            m = np.arange(a + 1, b)
            tri = np.linalg.norm(np.cross(w[m] - w[a], w[b] - w[a]), axis=1)
            total = cost[a, m] + cost[m, b] + tri + 1e-4 * np.linalg.norm(w[a] - w[b])
            pick[a, b] = m[total.argmin()]
            cost[a, b] = total.min()
    out, todo = [], [(0, n - 1)]
    while todo:
        a, b = todo.pop()
        if b - a > 1:
            m = pick[a, b]
            out.append((a, m, b))
            todo += [(a, m), (m, b)]
    return out


def close(v, f, kind):
    """Fill the holes that the trim left, as paint."""
    gone = {}
    for t, k in zip(f, kind):
        if not k:
            for a, b in ((0, 1), (1, 2), (2, 0)):
                gone[t[a], t[b]] = 1
    nxt = {}
    kept = f[(kind == 1) | (kind == 2)]
    mine = {(t[a], t[b]) for t in kept for a, b in ((0, 1), (1, 2), (2, 0))}
    for a, b in mine:
        if (b, a) not in mine and (b, a) in gone:
            nxt.setdefault(b, []).append(a)
    new, loops = [], 0
    while nxt:
        at = next(iter(nxt))
        loop = [at]
        while at in nxt:
            to = nxt[at].pop()
            if not nxt[at]:
                del nxt[at]
            at = to
            if at in loop:
                # Two holes can touch at a point: take off the one that closed.
                k = loop.index(at)
                if len(loop) - k > 2:
                    new += [[loop[k:][j] for j in t] for t in cheapest(v[loop[k:]])]
                    loops += 1
                loop = loop[:k]
            loop.append(at)
    print('holes closed', loops, 'faces', len(new))
    return np.array(new)


patch = close(v, f, kind)
skin = np.r_[f[kind == 1], patch]
tone = np.r_[np.ones(len(skin), int), np.full((kind == 2).sum(), 2)]
skin = v[np.r_[skin, f[kind == 2]]]
# ---- windows. Side ones as (z, y) of the source, screens as (x, y)
side_ = lambda pts: np.c_[X(np.array(pts)[:, 0]), Z(np.array(pts)[:, 1])]
DOOR = Polygon(rounded(side_([(-.612, .888), (-.594, .925), (-.475, 1.103), (-.43, 1.120), (-.39, 1.124), (.165, 1.127), (.161, .799), (-.53, .797), (-.600, .838)]), [.03, .03, .04, .03, .03, .045, .045, .03, .05])).buffer(0)
QUARTER = Polygon(rounded(side_([(.2385, .800), (.243, 1.127), (.45, 1.123), (.55, 1.114), (.65, 1.102), (.70, 1.090), (.79, 1.055), (.885, 1.003), (.958, .945), (1.0, .895), (.945, .783)]), [.03, .035, .05, .05, .05, .05, .05, .05, .05, .06, .05])).buffer(0)
half = lambda pts: Polygon(np.array([(x, Z(y)) for x, y in pts] + [(-x, Z(y)) for x, y in pts[::-1]])).buffer(0)
FRONT = half([(.0, .864), (.13, .861), (.25, .853), (.36, .842), (.458, .8265), (.482, .830), (.499, .845), (.502, .870), (.470, 1.096), (.455, 1.127), (.427, 1.149), (.385, 1.166), (.30, 1.180), (.18, 1.190), (0, 1.195)])
BACK = half([(0, .927), (.30, .9235), (.372, .924), (.402, .934), (.421, .952), (.429, .976), (.429, 1.030), (.421, 1.052), (.402, 1.076), (.375, 1.094), (.335, 1.106), (.25, 1.116), (.12, 1.1225), (0, 1.1235)])


def poly(at, depth, order, even):
    """Low polynomial through points of the plane. Returns it as a function."""
    mid = at.mean(0) * [0 if even else 1, 1]
    powers = [(a, b) for a in range(order + 1) for b in range(order + 1) if a + b <= order and not (even and a % 2)]
    terms = lambda p, r: np.stack([(np.asarray(p, float) - mid[0]) ** a * (np.asarray(r, float) - mid[1]) ** b for a, b in powers], -1)
    k = np.linalg.lstsq(terms(*at.T), depth, rcond=None)[0]
    return lambda p, r: terms(p, r) @ k


# The source has pressed frames round the windows. Smooth them away.
g = np.cross(skin[:, 1] - skin[:, 0], skin[:, 2] - skin[:, 0])
outward = unit(g)
for shape, axes, axis, even, where in ((DOOR, [0, 2], 1, False, 1), (DOOR, [0, 2], 1, False, -1), (QUARTER, [0, 2], 1, False, 1), (QUARTER, [0, 2], 1, False, -1),
                                       (FRONT, [1, 2], 0, True, -1), (BACK, [1, 2], 0, True, 1)):
    s = tone == 1
    s &= (skin[..., 1] * where > .3).all(1) if axis == 1 else (outward[:, 0] * where > .25) & ((skin[..., 0] < 1.1).all(1) if where < 0 else (skin[..., 0] > 1.5).all(1))
    q = skin[s].reshape(-1, 3)
    at = shapely.points(q[:, axes])
    edge = shapely.distance(shape.exterior, at)
    into = shapely.contains(shape, at)
    ok = np.where(into, edge > .035, (edge > .018) & (edge < .06))
    fit = poly(q[ok][:, axes], q[ok][:, axis], 4 if even else 3, even)
    for limit in (.03, .012, .006):
        # The bonnet and the gutter are close by. Leave them out.
        ok &= abs(fit(*q[:, axes].T) - q[:, axis]) < limit
        fit = poly(q[ok][:, axes], q[ok][:, axis], 4 if even else 3, even)
    move = into | (edge < .0165)
    q[move, axis] = fit(*q[move][:, axes].T)
    print('frame smoothed', move.sum(), abs(fit(*q[ok][:, axes].T) - q[ok][:, axis]).max().round(4))
    skin[s] = q.reshape(-1, 3, 3)
P, N, _ = curve_mesh(skin, np.zeros((len(skin), 3, 2)), np.cos(np.radians(32)), 3)
tone = np.tile(tone, 9)
# The rounding turns each patch its own way. Face everything out again.
turned = (N.mean(1) * np.tile(outward, (9, 1))).sum(1) < 0
N[turned] *= -1
turned = (np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0]) * N.mean(1)).sum(1) < 0
P[turned], N[turned] = P[turned][:, ::-1], N[turned][:, ::-1]


# The lip of the front arch has few, uneven faces. Shade it along the arch.
at = [8, 25, 40, 56, 72, 85, 100, 114, 126, 136, 142, 153, 161, 168, 174]
lip = [.305, .310, .315, .305, .299, .294, .300, .309, .322, .322, .320, .316, .310, .306, .313]
face = np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0])
a, d = np.degrees(np.arctan2(P[..., 2] - R, P[..., 0])), np.hypot(P[..., 0], P[..., 2] - R)
d -= np.interp(a, at, lip)
flank = (tone == 1) & (abs(unit(face)[:, 1]) > .5) & (abs(P[..., 1]).min(1) > .5) & (d.max(1) < .11) & (a.min(1) > at[0]) & (a.max(1) < at[-1])
b, e = a[flank].mean(1), d[flank].mean(1)
for side in (-1, 1):
    s = np.where(flank & (d.min(1) < .055) & (P[:, 0, 1] * side > 0))[0]
    near = P[flank][:, 0, 1] * side > 0
    q, k = a[s].reshape(-1), d[s].reshape(-1)
    w = np.exp(-((q[:, None] - b[near]) / 9) ** 2 - ((k[:, None] - e[near]) / .008) ** 2)
    mix = np.clip((.055 - k) / .015, 0, 1)[:, None]
    N[s] = unit(N[s].reshape(-1, 3) * (1 - mix) + unit(w @ face[flank][near]) * mix).reshape(-1, 3, 3)


def clip(P, N, tone, shape, axes, inside, near=None):
    """Keep what lies in (or out of) an outline, seen along the third axis."""
    flat = P[:, :, axes]
    lo, hi = flat.min(1), flat.max(1)
    b = shape.bounds
    touch = (lo[:, 0] < b[2]) & (hi[:, 0] > b[0]) & (lo[:, 1] < b[3]) & (hi[:, 1] > b[1])
    if near is not None:
        touch &= near
    shapely.prepare(shape)
    tri = np.full(len(P), None, object)
    tri[touch] = shapely.polygons(flat[touch])
    whole = np.zeros(len(P), bool)
    whole[touch] = shapely.contains(shape, tri[touch])
    cross = np.zeros(len(P), bool)
    cross[touch] = shapely.intersects(shape, tri[touch]) & ~whole[touch]
    keep = whole if inside else ~whole & ~cross
    out = [(P[keep], N[keep], tone[keep])]
    for k in np.where(cross)[0]:
        part = tri[k].intersection(shape) if inside else tri[k].difference(shape)
        m = np.c_[flat[k], np.ones(3)].T
        if abs(np.linalg.det(m)) < 1e-12:
            continue
        back = np.linalg.inv(m)
        for g in getattr(part, 'geoms', [part]):
            if g.geom_type != 'Polygon' or g.area < 1e-10:
                continue
            for t in shapely.constrained_delaunay_triangles(g).geoms:
                w = (back @ np.c_[np.array(t.exterior.coords)[:3], np.ones(3)].T).T
                a, n = w @ P[k], unit(w @ N[k])
                if np.cross(a[1] - a[0], a[2] - a[0]) @ np.cross(P[k][1] - P[k][0], P[k][2] - P[k][0]) < 0:
                    a, n = a[::-1], n[::-1]
                out.append((a[None], n[None], tone[k:k + 1]))
    return [np.concatenate(x) for x in zip(*out)]


P, N, tone = clip(P, N, tone, shapely.box(0, -1, 4, 3), [1, 2], True)
RIM = .009  # half of the rubber hides the edge
body = P, N, tone
# The bowl of the lamp sits behind the skin of the wing.
P, N, tone = clip(P, N, tone, shapely.Point(.486, Z(.588)).buffer(.0915, 24), [1, 2], False, P[..., 0].max(1) < 0)
P, N, tone = clip(P, N, tone, DOOR.buffer(-RIM), [0, 2], False, P[..., 1].min(1) > .3)
P, N, tone = clip(P, N, tone, QUARTER.buffer(-RIM), [0, 2], False, P[..., 1].min(1) > .3)
P, N, tone = clip(P, N, tone, FRONT.buffer(-RIM), [1, 2], False, (P[..., 0].max(1) < 1.1) & (N[..., 0].mean(1) < -.2))
P, N, tone = clip(P, N, tone, BACK.buffer(-RIM), [1, 2], False, (P[..., 0].min(1) > 1.5) & (N[..., 0].mean(1) > .2))
N[np.abs(P[..., 1]) < 1e-6] *= [1, 0, 1]
N = unit(N)
for t, mat in ((1, 'pintura'), (2, 'hueco')):
    s = tone == t
    c.add('carroceria', mat, P[s].reshape(-1, 3), N[s].reshape(-1, 3), np.arange(3 * s.sum()).reshape(-1, 3))
t = v[f[kind == 3]]
c.solid('bajos', 'chasis', t.reshape(-1, 3), np.arange(t.size // 3).reshape(-1, 3), 30, False)


def hit(points, way):
    """Where rays from the points first meet the closed body."""
    T, points, way = body[0], np.atleast_2d(np.asarray(points, float)), np.array(way, float)
    e1, e2 = T[:, 1] - T[:, 0], T[:, 2] - T[:, 0]
    h = np.cross(way, e2)
    d = (e1 * h).sum(1)
    ok = abs(d) > 1e-12
    out, facing = [], []
    for o in points:
        flip = np.array([1, -1 if o[1] < 0 else 1, 1])
        w = way * flip
        s = o * flip - T[:, 0]
        a = np.where(ok, (s * h).sum(1) / np.where(ok, d, 1), -1)
        k = np.cross(s, e1)
        b = np.where(ok, (k @ way) / np.where(ok, d, 1), -1)
        r = np.where(ok, (e2 * k).sum(1) / np.where(ok, d, 1), -1)
        good = (a > -1e-6) & (b > -1e-6) & (a + b < 1 + 1e-6) & (r > 0)
        if not good.any():
            raise SystemExit(f'ray misses {o} {way}')
        j = np.where(good)[0][r[good].argmin()]
        out.append((o * flip + r[j] * way) * flip)
        facing.append(unit(np.array([1 - a[j] - b[j], a[j], b[j]]) @ body[1][j]) * flip)
    return np.array(out), np.array(facing)


SIDE, NOSE, TAIL, DOWN = (0, -1, 0), (1, 0, 0), (-1, 0, 0), (0, 0, -1)
on_side = lambda q: hit(np.c_[q[:, 0], np.full(len(q), 1.), q[:, 1]], SIDE)
on_nose = lambda q: hit(np.c_[np.full(len(q), -2.), q], NOSE)
on_tail = lambda q: hit(np.c_[np.full(len(q), 4.), q], TAIL)


def window(name, shape, place, axis, order, mirror, inset=.006):
    """A pane on a smooth surface through the edge of its opening, and its rubber."""
    ring = np.array(shapely.segmentize(shape.exterior, .03).coords)[:-1]
    at, facing = place(ring)
    # The pane: a low polynomial through the ring. Its middle keeps the bow of the body.
    inner = np.array([(x, y) for x in np.linspace(*np.array(shape.bounds)[[0, 2]], 12) for y in np.linspace(*np.array(shape.bounds)[[1, 3]], 8) if shape.buffer(-.03).contains(shapely.Point(x, y))])
    cloud = np.r_[ring, inner]
    depth = np.r_[at, place(inner)[0]][:, axis]
    fit = poly(cloud, depth, order, not mirror)
    print(name, 'pane fits to', abs(fit(*cloud.T) - depth).max().round(4))
    out = np.zeros(3)
    out[axis] = np.sign(facing[:, axis].mean())

    def surface(p, r):
        d = fit(p, r)
        return np.stack([p, d, r], -1) if axis == 1 else np.stack([d, p, r], -1)
    c.panel(name, 'vidrio', surface, shape.buffer(-.004), step=.05, out=out, mirror=mirror, offset=-inset)
    # The rubber: a flat bead that sits astride the edge.
    at, facing = c.frame(surface, ring, out)
    path = np.r_[at, at[:1]]
    way = np.r_[facing, facing[:1]]
    t = unit(np.roll(at, -1, 0) - np.roll(at, 1, 0))
    t = np.r_[t, t[:1]]
    across = unit(np.cross(way, t))
    if (across[0] @ (at.mean(0) - at[0])) < 0:
        across = -across
    bead = np.array([(-.010, -.004), (-.0095, .0025), (-.004, .0055), (.004, .0050), (.0095, .0015), (.0125, -.006), (.012, -.011), (0, -.011)])
    rows = path[:, None] + bead[None, :, :1] * across[:, None] + bead[None, :, 1:] * way[:, None]
    c.sheet(name.replace('vidrio', 'caucho'), 'negro', rows.transpose(1, 0, 2), None, mirror)
    part = c.pieces[name.replace('vidrio', 'caucho'), 'negro']
    for j, (a, n, b, w) in enumerate(part):
        centre = a.reshape(len(bead), -1, 3).mean(0)
        wrong = ((a.reshape(len(bead), -1, 3) - centre) * n.reshape(len(bead), -1, 3)).sum(2).mean() < 0
        if wrong:
            part[j] = a, -n, b[:, ::-1], w
    return surface


door = window('vidrio puerta', DOOR, on_side, 1, 3, True)
quarter = window('vidrio lateral', QUARTER, on_side, 1, 3, True)
screen = window('vidrio parabrisas', FRONT, on_nose, 0, 4, False)
rear = window('vidrio trasero', BACK, on_tail, 0, 4, False)
# Bright post of the quarter light in the door.
z = np.linspace(Z(.803), Z(1.120), 9)
c.sweep('poste', 'cromo', door(X(-.383) + 0 * z, z), [(-.007, -.006), (.007, -.006), (.007, .005), (-.007, .005)], up=(0, 1, 0), limit=30)

# ---- lamps in front: a deep bright hood round the glass, longest at the top
LAMP = np.array([.486, Z(.588)])
face = X(-1.500)
a = np.linspace(0, 2 * np.pi, 49)
top = .5 + .5 * np.sin(a)
rows = []
for r, d in ((.0985, .050), (.0985, .010), (.0975, -.006), (.0940, -.011), (.0905, -.008), (.0885, .004), (.0870, .020)):
    reach = np.interp(d, [-.011, .02], [1, .0]) if d < .02 else 0
    rows.append(np.c_[face + d - .034 * top ** 1.5 * reach, LAMP[0] + r * np.cos(a), LAMP[1] + r * np.sin(a)])
c.sheet('faro aro', 'cromo', rows, None, True)
for j, (w, n, b, t) in enumerate(c.pieces['faro aro', 'cromo']):
    r = w - [0, np.sign(w[:, 1].mean()) * LAMP[0], LAMP[1]]
    outer = np.arange(len(w)) < 2 * len(a)
    if ((r * n)[outer][:, 1:].sum(1)).mean() < 0:
        c.pieces['faro aro', 'cromo'][j] = w, -n, b[:, ::-1], t
at = (face, LAMP[0], LAMP[1])
c.lathe('faro cuenco', 'cromo', [(.0885, .016), (.075, .034), (.050, .050), (.022, .058), (0, .058)], at, 40, 40, True, 0)
c.lathe('faro bombillo', 'faro', [(.016, .030), (.020, .038), (.016, .052)], at, 20, 60, True, 0)
c.lathe('faro bombillo', 'faro', [(0, .026), (.010, .027), (.016, .030)], at, 20, 60, True, 0)
c.lathe('faro lente', 'lente', [(0, -.012), (.03, -.0105), (.06, -.005), (.08, .003), (.0885, .009)], at, 40, 50, True, 0)
# Fluting of the glass: upright ribs, so that the lamp does not read as a hole.
for y in np.linspace(-.066, .066, 9):
    h = np.sqrt(.082 ** 2 - y * y)
    k = np.linspace(-h, h, 7)
    c.sweep('faro estria', 'faro', np.c_[face + .0125 + 0 * k, LAMP[0] + y + 0 * k, LAMP[1] + k], [(-.0022, -.001), (.0022, -.001), (0, .0012)], up=(1, 0, 0), limit=20)
# Turn signals under them, and the round repeater on the wing.
q, n = on_nose(np.array([[.5355, Z(.430)]]))
at = (q[0, 0], .5355, Z(.430))
c.lathe('direccional base', 'cromo', [(.040, .030), (.040, -.006), (.037, -.012), (.0335, -.012)], at, 32, 35, True, 0)
c.lathe('direccional luz', 'direccional', [(.0335, -.010), (.031, -.022), (.022, -.032), (.010, -.037), (0, -.038)], at, 32, 40, True, 0)
q, n = on_side(np.array([[X(-1.352), Z(.590)]]))
c.lathe('repetidor base', 'negro', [(.0235, -.012), (.0235, .004), (.019, .006)], q[0], 24, 35, True)
c.lathe('repetidor luz', 'direccional', [(.019, .004), (.015, .010), (.007, .013), (0, .0135)], q[0], 24, 40, True)

# ---- round badge: a dark disc with three upright bars in a bright ring
q, n = on_nose(np.array([[0, Z(.520)]]))
mark, lean = q[0] + n[0] * .003, np.arctan2(n[0, 2], -n[0, 0])
tilt = lambda w: (w - mark) @ np.array([[np.cos(lean), 0, -np.sin(lean)], [0, 1, 0], [np.sin(lean), 0, np.cos(lean)]]) + mark
c.lathe('emblema', 'cromo', [(.047, .006), (.047, -.008), (.044, -.011), (.040, -.009), (.039, -.004)], mark, 40, 35, False, 0)
c.lathe('emblema', 'negro', [(.0395, -.005), (0, -.005)], mark, 40, 35, False, 0)
for y in (-.0165, 0, .0165):
    h = np.sqrt(.034 ** 2 - y * y)
    c.box('emblema', 'cromo', mark + [-.006, y, 0], (.007, .0095, 2 * h), .0015, cells=1, mirror=False)
for m in ('cromo', 'negro'):
    c.pieces['emblema', m] = [(tilt(w), tilt(n_ + mark) - mark, b, t) for w, n_, b, t in c.pieces['emblema', m]]


# ---- bumpers: one bright blade each, with two uprights faced in rubber
def bumper(name, x, bend, wide, z, sign, posts):
    y = np.linspace(-1, 1, 61)
    y = np.r_[-wide * np.cos(np.linspace(0, .45, 9))[:-1], y[abs(y) < .895] * wide, wide * np.cos(np.linspace(.45, 0, 9))[1:]]
    path = np.c_[x - sign * bend * np.abs(y / wide) ** 2.7, y, np.full(len(y), z)]
    out = np.gradient(path, axis=0)
    out = unit(np.c_[out[:, 1], -out[:, 0], 0 * y]) * sign
    s = np.linspace(-1, 1, 15)
    blade = np.r_[np.c_[.016 * np.sqrt(1 - .93 * s ** 2) + .004 * np.cos(s * np.pi / 2), .0385 * s], [(-.004, .036), (-.004, -.036)]]
    shrink = np.sqrt(np.clip(1 - (np.clip(np.abs(y / wide) - .955, 0, 1) / .045) ** 2, .02, 1))
    rows = path[None] + (blade[:, 0, None] * shrink)[..., None] * out[None] + blade[:, 1, None, None] * shrink[None, :, None] * [0, 0, 1]
    c.sheet(name, 'cromo', rows[:15], (sign, 0, 0), False)
    c.sheet(name, 'negro', np.stack([rows[14], rows[15], rows[16], rows[0]]), None, False)
    for w in posts:
        k = np.abs(y - w).argmin()
        px = path[k, 0]
        c.box(name, 'cromo', (px + sign * .010, w, z + .012), (.062, .052, .158), .020, cells=2)
        c.box(name, 'negro', (px + sign * .037, w, z + .012), (.022, .028, .126), .010, cells=1)
        c.box(name, 'negro', (px - sign * .06, w, z), (.10, .03, .03), .004, cells=1)


bumper('bumper delantero', X(-1.604), .165, .655, .330, -1, (.300,))
bumper('bumper trasero', X(1.606), .150, .585, .372, 1, (.300,))

# ---- tail lamps, upright on the corners: amber above, red below
q, n = on_tail(np.array([[.507, z] for z in (Z(.420), Z(.475), Z(.530))]))
at, up = q[1], unit(q[2] - q[0])
out = unit(np.array([.86, .51, 0]) - up * (np.array([.86, .51, 0]) @ up))
turn = np.stack([out, np.cross(up, out), up], 1)
c.box('stop base', 'cromo', at + out * .010, (.046, .070, .172), .016, turn, 2)
c.box('stop luz', 'stop', at + out * .026 - up * .026, (.034, .056, .102), .012, turn, 2)
c.box('direccional trasera', 'direccional', at + out * .026 + up * .052, (.034, .056, .050), .012, turn, 2)

# ---- engine lid: catch, plate lamp, badges
q, n = on_tail(np.array([[0, Z(.722)], [0, Z(.466)]]))
c.box('luz placa', 'cromo', q[0] + n[0] * .020, (.050, .150, .030), .012, mirror=False, cells=2)
c.box('manija capo', 'cromo', q[1] + n[1] * .010, (.024, .075, .020), .008, mirror=False)
for y in (.2405,):
    q, n = on_tail(np.array([[y, Z(.838)], [y, Z(.872)]]))
    c.sweep('bisagra', 'negro', np.r_[q + n * .006], [(-.007, -.006), (.007, -.006), (.005, .006), (-.005, .006)], up=(0, 0, 1))
for text, y, z, h in (('FIAT', .300, Z(.515), .030), ('750 Z', .300, Z(.476), .030)):
    q, n = on_tail(np.array([[-y, z]]))
    # Read from behind, so to the right is towards -y.
    up = unit(np.array([0, 0, 1]) - n[0] * n[0, 2])
    c.letters('letrero', 'cromo', text, q[0] + n[0] * .004, h, np.cross(n[0], up), up, .004, 1.15, .012)

# ---- handles, sill strip, mirror, wipers, flaps, exhaust
k = X(np.linspace(.050, .172, 7))
q, n = on_side(np.c_[k, np.full(7, Z(.747))])
lift = np.array([.020, .024, .026, .026, .024, .020, .012])[:, None]
c.sweep('manija', 'negro', np.linspace(q[0], q[-1], 7) + unit(n.mean(0)) * lift, [(-.007, -.009), (.007, -.009), (.007, .009), (-.007, .009)], up=(0, 0, 1))
c.lathe('manija', 'negro', [(.013, -.006), (.013, .022), (0, .024)], q[5], 18, 35, True)
k = np.linspace(.37, 1.62, 30)
q, n = on_side(np.c_[k, np.full(30, .243)])
c.sweep('bocel', 'cromo', q + n * .003, [(-.004, -.008), (.004, -.007), (.006, 0), (.004, .007), (-.004, .008)], up=(0, 0, 1))
q, n = on_side(np.array([[X(-.52), Z(.775)]]))
at = q[0] + [-.02, .078, .085]
c.rod('espejo ext', 'cromo', [q[0], q[0] + [-.004, .030, .030], at + [-.012, 0, -.02]], .0045, 10)
c.lathe('espejo ext', 'cromo', [(0, -.022), (.025, -.019), (.046, -.008), (.054, .004), (.0525, .006)], at, 32, 40, True, 0)
c.lathe('espejo luna', 'espejo', [(.0525, .005), (0, .005)], at, 32, 40, True, 0)


def wiper(foot, tip):
    y = np.linspace(foot, tip, 9)
    z = Z(np.interp(abs(y), [0, .25, .46], [.886, .880, .868]))
    at = screen(y, z)
    c.sweep('escobilla', 'negro', at + [-.012, 0, .004], [(-.004, -.006), (.004, -.006), (.004, .006), (-.004, .006)], mirror=False)
    base = screen(np.array([foot + (tip - foot) * -.16]), Z(np.array([.846])))[0] + [-.040, 0, -.004]
    c.lathe('escobilla', 'cromo', [(.012, -.012), (.012, .010), (0, .013)], base, 16, 40, False, 2)
    c.rod('escobilla', 'cromo', [base + [0, 0, .008], (base + at[4]) / 2 + [-.018, 0, .004], at[4] + [-.016, 0, .006]], .0042, 8, False)


# Both rest towards the driver's right.
wiper(.215, -.115)
wiper(-.125, -.430)
c.box('lodera', 'llanta', (BASE + .355, TRACK - .015, .190), (.010, .165, .190), .003, cells=1, turn=[[1, 0, .10], [0, 1, 0], [-.10, 0, 1]])
c.lathe('mofle', 'cromo', [(.0165, .03), (.0190, .03), (.0190, -.16)], (X(1.548), .245, .205), 18, 40, False, 0)
c.lathe('mofle', 'hueco', [(0, .0), (.0165, .0), (.0165, .03)], (X(1.548), .245, .205), 18, 40, False, 0)

# ---- wheel, 5.20-12: bright steel with slots and a plain cap


def wheel(x0, y0):
    at = (x0, y0, R)
    tyre = [(.158, -.050), (.166, -.060), (.190, -.069), (.216, -.071), (.240, -.067), (.257, -.058), (.2655, -.048)]
    for g in (-.031, -.0105, .0105, .031):
        tyre += [(R, g - .006), (.2625, g - .003), (.2625, g + .003), (R, g + .006)]
    tyre += [(.2655, .048), (.257, .058), (.240, .067), (.216, .071), (.190, .069), (.166, .060), (.158, .050)]
    c.lathe('rueda', 'llanta', tyre, at, 52, 32, True)
    c.lathe('rueda', 'negro', [(.160, -.052), (.150, -.050), (.140, -.02), (.140, .010), (0, .010)], at, 40, 40, True)
    c.lathe('rueda', 'rin', [(.138, .022), (.146, .040), (.157, .050), (.164, .056), (.168, .054), (.1675, .048)], at, 52, 40, True)
    prof = lambda r: np.interp(r, [0, .085, .096, .110, .128, .139], [.034, .034, .037, .037, .030, .022])
    disc = lambda a, b: np.stack([x0 + a, y0 + prof(np.hypot(a, b)), R + b], -1)
    t = np.linspace(0, 2 * np.pi, 53)[:-1]
    slots = []
    for i in range(8):
        k = i * np.pi / 4 + np.r_[np.linspace(-.17, .17, 7), np.linspace(.17, -.17, 7)]
        r = np.r_[np.full(7, .131), np.full(7, .115)]
        slots.append(dict(at=np.c_[r * np.cos(k), r * np.sin(k)], mat=None, wall='rin', deep=.012))
    c.panel('rueda', 'rin', disc, np.c_[np.cos(t), np.sin(t)] * .1385, slots, .016)
    c.lathe('rueda', 'cromo', [(.090, .032), (.0915, .044), (.088, .052), (.075, .058), (.055, .062), (.046, .062), (.042, .059), (.024, .064), (0, .066)], at, 48, 28, True)


wheel(0, TRACK)
wheel(BASE, TRACK)

COLOURS = dict(pintura=dict(rgb=(228, 226, 216), rough=.3), vidrio=dict(rgb=(28, 38, 40), rough=.05, alpha=.3), lente=dict(rgb=(235, 240, 242), rough=.05, alpha=.2),
               negro=dict(rgb=(24, 24, 26), rough=.5), hueco=dict(rgb=(8, 8, 9), rough=.9), cromo=dict(rgb=(208, 210, 213), rough=.15, metal=1), faro=dict(rgb=(214, 218, 222), rough=.22, metal=.4),
               stop=dict(rgb=(150, 10, 16), rough=.2), direccional=dict(rgb=(214, 104, 14), rough=.2), espejo=dict(rgb=(190, 200, 206), rough=.04, metal=1),
               llanta=dict(rgb=(27, 27, 28), rough=.9), rin=dict(rgb=(200, 202, 206), rough=.35, metal=.5), chasis=dict(rgb=(20, 20, 21), rough=.95))
c.save(sys.argv[2], COLOURS)
print({k[0] + '|' + k[1]: n for k, n in c.count().items()})
print(sum(c.count().values()), 'triangles')
b = np.concatenate([p[0] for k, q in c.pieces.items() if not k[0].startswith('espejo') for p in q])
print('size', np.ptp(b, axis=0).round(3), 'min', b.min(0).round(3), 'max', b.max(0).round(3))
