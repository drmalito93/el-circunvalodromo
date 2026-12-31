"""Turn the Fusca of joaomoyses (Sketchfab) into the Mexican Beetle of 1997.

usage: python3 escarabajo.py <fusca.glb> <escarabajo.glb>

The source is an old Beetle with the long bonnet, in clean separate panels.
It is the one among the models of Curva Ciega. The sheet metal, the glass and
its rubbers stay; the nose and the tail get the short bonnet and the short
engine lid of the later cars. Lamps, bumpers, louvres, wheels, handles and
mirror are drawn again after the brochure "Sedan '97" of Volkswagen de México,
in Clásico trim. The cabin is in src/cars/bogota/escarabajo.js.

Metres. x runs back from the front axle, y to the driver's left, z up.
Overall, as in the brochure: 4060 long, 1550 wide, 1500 high, 2400 between axles.
"""
import os
import sys

import numpy as np
import shapely
from scipy.interpolate import LinearNDInterpolator, NearestNDInterpolator, RBFInterpolator, RegularGridInterpolator
from scipy.ndimage import gaussian_filter, gaussian_filter1d
from scipy.spatial import cKDTree
from shapely.geometry import Polygon, box

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path[:0] = [HERE, os.path.join(HERE, 'modelar')]
from glb import load
from malla import Car, rounded, spline, unit

BASE, R, TRACK, WIDE = 2.4, .3135, .665, .0775
SX, SY, SZ = 2.4 / 2.23, 1.085, 1.049
c = Car()
parts = {}
for p in load(sys.argv[1])[0]:
    v = p['v']
    parts.setdefault(p['obj'].split('_blinn')[0], []).append((np.c_[(1.15 - v[:, 2]) * SX, v[:, 0] * SY, v[:, 1] * SZ], p['f']))


def weld(v, f):
    u, i = np.unique(v.round(5), axis=0, return_inverse=True)
    f = i.ravel()[f]
    return u, f[(f[:, 0] != f[:, 1]) & (f[:, 1] != f[:, 2]) & (f[:, 0] != f[:, 2])]


def split(v, f):
    """Every face into four, on its own plane."""
    e = np.sort(np.r_[f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]], 1)
    u, i = np.unique(e, axis=0, return_inverse=True)
    a, b, d = (i.ravel() + len(v)).reshape(3, -1)
    return np.r_[v, v[u].mean(1)], np.r_[np.c_[f[:, 0], a, d], np.c_[f[:, 1], b, a], np.c_[f[:, 2], d, b], np.c_[a, b, d]]


def skin(name):
    """One panel, with its faces turned outwards."""
    v, f = weld(*parts[name][0])
    q = v[f]
    g = np.cross(q[:, 1] - q[:, 0], q[:, 2] - q[:, 0])
    out = (g * (q.mean(1) - [v[:, 0].mean(), v[:, 1].mean() * .6, .45])).sum()
    return v, f if out > 0 else f[:, ::-1]


body, bonnet, lid = skin('polySurface29'), skin('CAPO'), skin('pPlane1')
body, bonnet, lid = split(*body), split(*bonnet), split(*lid)


def edge(shell):
    v, f = shell
    e = np.r_[f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]]
    u, first, n = np.unique(np.sort(e, 1), axis=0, return_index=True, return_counts=True)
    e = e[first[n == 1]]
    nxt, loops = dict(zip(e[:, 0], e[:, 1])), []
    while nxt:
        at = next(iter(nxt))
        loop = [at]
        while at in nxt:
            at = nxt.pop(at)
            loop.append(at)
        loops.append(v[loop])
    return max(loops, key=lambda q: np.linalg.norm(np.diff(q, axis=0), axis=1).sum())


def relief(shells, end):
    """How far the outermost sheet reaches at each (y, z), seen from one end."""
    cloud = np.concatenate([np.einsum('kj,ijd->ikd', [[1, 0, 0], [.5, .5, 0], [0, .5, .5], [.5, 0, .5], [.33, .33, .34]], v[f]).reshape(-1, 3) for v, f in shells])
    cloud = cloud[cloud[:, 0] > 2.3 if end > 0 else cloud[:, 0] < .35]
    cell = .008
    k = np.round(cloud[:, 1:] / cell).astype(int)
    o = np.lexsort((cloud[:, 0] * end, k[:, 1], k[:, 0]))
    last = np.r_[(np.diff(k[o], axis=0) != 0).any(1), True]
    k, d = k[o][last], cloud[o][last][:, 0]
    y, z = np.mgrid[-75:76, 20:135]
    g = LinearNDInterpolator(k, d)(y, z)
    near = np.isnan(g)
    g[near] = NearestNDInterpolator(k, d)(y[near], z[near])
    g = gaussian_filter(g, 1.6)
    f = RegularGridInterpolator((np.arange(-75, 76) * cell, np.arange(20, 135) * cell), g, bounds_error=False, fill_value=None)
    return lambda y, z: f(np.c_[y, z])


def slide(shell, reach, was, now, end):
    """Move the sheet up or down along itself, so that a shut line rises."""
    v, f = shell
    s = (v[:, 0] < .3) if end < 0 else (v[:, 0] > 2.45)
    s &= (v[:, 2] > was[0]) & (v[:, 2] < was[-1])
    z = np.interp(v[s, 2], was, now)
    fade = np.interp(abs(v[s, 1]), [.50, .60], [1, 0])
    z = v[s, 2] + (z - v[s, 2]) * fade
    out = v.copy()
    out[s, 0] += reach(v[s, 1], z) - reach(v[s, 1], v[s, 2])
    out[s, 2] = z
    return out, f


nose, tail = relief([body, bonnet], -1), relief([body, lid], 1)
low = bonnet[0][:, 2].min()
was, now = [.262, low, .60, .80], [.262, .490, .655, .80]
body, bonnet = slide(body, nose, was, now, -1), slide(bonnet, nose, was, now, -1)
low = lid[0][:, 2].min()
was, now = [.262, low, .70, .97], [.262, .505, .745, .97]
body, lid = slide(body, tail, was, now, 1), slide(lid, tail, was, now, 1)

# The old lid has a hinge bulge and dents. Lay one smooth sheet inside its edge,
# which ends in a round foot, as on the later cars.
def meet(points, way, solid):
    """Where rays from the points first meet some triangles, and the normal there."""
    e1, e2 = solid[:, 1] - solid[:, 0], solid[:, 2] - solid[:, 0]
    out, facing = [], []
    points = np.atleast_2d(np.asarray(points, float))
    for o, w in zip(points, np.broadcast_to(np.asarray(way, float), points.shape)):
        h = np.cross(w, e2)
        d = (e1 * h).sum(1)
        ok = abs(d) > 1e-12
        d = np.where(ok, d, 1)
        s = o - solid[:, 0]
        a = np.where(ok, (s * h).sum(1) / d, -1)
        k = np.cross(s, e1)
        b = np.where(ok, (k @ w) / d, -1)
        r = np.where(ok, (e2 * k).sum(1) / d, -1)
        good = (a > -1e-6) & (b > -1e-6) & (a + b < 1 + 1e-6) & (r > 0)
        if not good.any():
            raise SystemExit(f'ray misses {o} {w}')
        j = np.where(good)[0][r[good].argmin()]
        n = unit(np.cross(e1[j], e2[j]))
        out.append(o + r[j] * w)
        facing.append(n if n @ w < 0 else -n)
    return np.array(out), np.array(facing)


# The strip between the glass and the lid has dents: lay it even.
glass_ = lambda y: 1.112 - .16 * abs(y) - .32 * y ** 2
v = body[0]
s = (v[:, 0] > 2.5) & (v[:, 2] > .90) & (v[:, 2] < glass_(v[:, 1]) + .04) & (abs(v[:, 1]) < .47)
even = lambda y, z: np.stack([(y / .5) ** (2 * i) * ((z - 1) / .1) ** j for i in range(4) for j in range(4)], -1)
smooth = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
x = even(v[s, 1], v[s, 2]) @ np.linalg.lstsq(even(v[s, 1], v[s, 2]), v[s, 0], rcond=None)[0] - v[s, 0]
print('strip', abs(x).max().round(4))
v[s, 0] += x * (1 - smooth(.33, .42, abs(v[s, 1]))) * (1 - smooth(.012, .036, v[s, 2] - glass_(v[s, 1]))) * smooth(.90, .93, v[s, 2])

faces = lambda *shells: np.concatenate([v[f] for v, f in shells])
rim = edge(lid)
fit = lid[0][lid[0][:, 2] < .955]
terms = lambda y, z: np.stack([(y / .5) ** (2 * i) * ((z - .75) / .25) ** j for i in range(5) for j in range(7 - i)], -1)
weight = np.where(cKDTree(rim).query(fit)[0] < .012, 6, 1)
way = np.linalg.lstsq(terms(fit[:, 1], fit[:, 2]) * weight[:, None], fit[:, 0] * weight, rcond=None)[0]
foot = spline([(.489, .865), (.474, .80), (.450, .735), (.418, .67), (.375, .605), (.318, .546), (.240, .495), (.130, .463), (0, .455)], .012)
foot = np.r_[foot, foot[::-1][1:] * [-1, 1]]
lip = np.array(Polygon(rim[:, 1:]).union(Polygon(foot)).buffer(.03).buffer(-.045).buffer(.015).segmentize(.012).exterior.coords)
rim = meet(np.c_[np.full(len(lip), 5.), lip], (-1, 0, 0), faces(body, lid))[0]
data = np.r_[fit, rim]
weight = np.r_[weight, np.full(len(rim), 8)]
way = np.linalg.lstsq(terms(data[:, 1], data[:, 2]) * weight[:, None], data[:, 0] * weight, rcond=None)[0]
off = terms(rim[:, 1], rim[:, 2]) @ way - rim[:, 0] - .0008
moved = -rim[:, 0]
off = gaussian_filter1d(off[:-1], 8, mode='wrap')[np.r_[:len(rim) - 1, 0]]
rim[:, 0] = terms(rim[:, 1], rim[:, 2]) @ way - off
moved += rim[:, 0]
border = cKDTree(rim[:, 1:])


# The character line of the tail, like the one in the bonnet: from the corners of
# the glass down along the edge of the lid, and across under the plate.
LINE = np.array([(0, .572), (.10, .572), (.175, .576), (.232, .600), (.280, .648), (.325, .715), (.363, .785), (.394, .855), (.416, .92), (.431, .98), (.438, 1.04), (.440, 1.12), (.440, 1.30)])
LINE = spline([tuple(k) for k in LINE], .006)
LINE = Polygon(np.r_[LINE, LINE[::-1] * [-1, 1]]).buffer(0)


def sunk(y, z):
    """How deep the sheet lies inside the character line. It ends at the glass."""
    k = shapely.points(np.stack([y, z], -1))
    deep = np.where(shapely.contains(LINE, k), shapely.distance(LINE.exterior, k), 0)
    return .0100 * (1 - (1 - np.clip(deep / .040, 0, 1)) ** 2) * (1 - smooth(glass_(y) - .01, glass_(y) + .035, z))


def on_lid(y, z):
    d, i = border.query(np.stack([y, z], -1), k=60)
    w = np.exp(-(d / (.004 + .6 * d[..., :1])) ** 2) + 1e-12
    return np.stack([terms(y, z) @ way - (off[i] * w).sum(-1) / w.sum(-1) * np.exp(-(d[..., 0] / .035) ** 2) - sunk(y, z), y, z], -1)


folds = [np.array(g.exterior.coords) for t in (-.004, 0, .004, .014, .028) for g in [LINE.buffer(-t)]]
c.panel('tapa motor', 'pintura', on_lid, rim[:-1, 1:], step=.016, out=(1, 0, .3), mirror=False, folds=folds)
lid = tuple(c.pieces['tapa motor', 'pintura'][0][k] for k in (0, 2))

# ---- bonnet, drawn on a cylinder across the car: u to the side, s along the arc.
X0, Z0, ARC = .62, .28, .85


def roll(q):
    return np.stack([q[..., 1], np.arctan2(q[..., 2] - Z0, X0 - q[..., 0]) * ARC, np.hypot(q[..., 2] - Z0, X0 - q[..., 0])], -1)


def unroll(u, s, r):
    return np.stack([X0 - r * np.cos(s / ARC), u, Z0 + r * np.sin(s / ARC)], -1)


old = edge(bonnet)
flat, line_ = roll(bonnet[0]), roll(old)
S0, S1 = flat[:, 1].min(), flat[:, 1].max()
shape_ = lambda u, s: np.stack([(u / .6) ** (2 * i) * ((2 * s - S0 - S1) / (S1 - S0)) ** j for i in range(5) for j in range(8 - i)], -1)
weight = np.where(cKDTree(line_[:, :2]).query(flat[:, :2])[0] < .012, 6, 1)
press = np.linalg.lstsq(shape_(flat[:, 0], flat[:, 1]) * weight[:, None], flat[:, 2] * weight, rcond=None)[0]
OUTLINE = Polygon(line_[:, :2]).buffer(0)
lip = np.array(OUTLINE.segmentize(.012).exterior.coords)
# The smooth shell under it, which the skirts and the shut line follow.
t = np.linspace(0, 1, 9)[:-1, None]
dense = np.concatenate([a + (b - a) * t for a, b in zip(line_[:-1], line_[1:])])
gap, i = cKDTree(dense[:, :2]).query(lip)
slack = shape_(lip[:, 0], lip[:, 1]) @ press - dense[i, 2]
kept = gap < .003
slack = np.interp(np.arange(len(lip)), np.where(kept)[0], slack[kept], period=len(lip) - 1)
hem, slack = cKDTree(lip), gaussian_filter1d(slack[:-1], 2.5, mode='wrap')[np.r_[:len(lip) - 1, 0]] - .0008

def on_bonnet(u, s):
    q = np.stack([u, s], -1)
    d, i = hem.query(q, k=60)
    w = np.exp(-(d / (.004 + .6 * d[..., :1])) ** 2) + 1e-12
    r = shape_(u, s) @ press - (slack[i] * w).sum(-1) / w.sum(-1) * np.exp(-(d[..., 0] / .05) ** 2)
    return unroll(u, s, r)


# The pressings of the old bonnet ended high, with a second shoulder below them
# that read as a double line. Their foot goes down to the handle, and the band
# from there to the edge is one even curve. The rest of the bonnet stays.
trace = np.array([(.025, .60), (.025, .20), (.027, .155), (.036, .130), (.060, .115), (.10, .110), (.14, .114), (.18, .126), (.21, .141), (.235, .164), (.26, .205), (.29, .255), (.32, .310), (.345, .370), (.37, .440), (.40, .60)])
trace = shapely.union_all([Polygon(trace * [k, 1] + [0, S0]) for k in (1, -1)])
DROP = .053
u, s = flat[:, 0], flat[:, 1]
at = shapely.points(flat[:, :2])
rise = flat[:, 2] - shape_(u, s) @ press
out_, in_ = shapely.distance(trace, at), shapely.distance(OUTLINE.exterior, at)
k = np.maximum(in_ - .02, 0)
s = s - DROP * (1 - .38 * smooth(.10, .24, abs(u))) * (1 - smooth(S0 + .15, S0 + .42, s)) * k / np.maximum(k + out_, 1e-6)
free = (out_ > .004) & (in_ > .02) & (flat[:, 1] < S0 + .34) & ((flat[:, 1] < S0 + .15) | (abs(u) > .1))
given = ~free & (flat[:, 1] < S0 + .5)
e = np.unique(np.sort(np.r_[bonnet[1][:, [0, 1]], bonnet[1][:, [1, 2]], bonnet[1][:, [2, 0]]], 1), axis=0)
e = np.r_[e, e[:, ::-1]]
beside = lambda q: np.stack([np.bincount(e[:, 0], q[e[:, 1], j], len(q)) for j in range(q.shape[1])], -1) / np.bincount(e[:, 0], minlength=len(q))[:, None]
q = np.c_[u, s]
for _ in range(12):
    q[free] = beside(q)[free]
u, s = q.T
rise[free] = RBFInterpolator(q[given], rise[given], neighbors=120, smoothing=1e-5)(q[free])
q = rise[:, None]
for _ in range(25):
    q[free] = beside(q)[free]
bonnet = unroll(u, s, shape_(u, s) @ press + rise), bonnet[1]

# The sheet metal round the foot of each lid: it leaves the edge along the lid
# itself, turns down behind the bumper and runs in under the wings.
def skirt(q, n, reach, bend, tuck):
    t = unit(np.gradient(q, axis=0))
    o = unit(np.cross(t, n))
    if (o * (q - q.mean(0))).sum() < 0:
        o = -o
    d = np.linspace(0, 1, 15)
    rows, p, turn = [], q - n * .0006, 0 * q[:, 0]
    for a, b in zip(np.r_[0, d[:-1]], d):
        k = (b - a) * reach
        turn = turn + k * np.where(b < .45, bend, tuck)
        p = p + k[:, None] * (np.cos(turn)[:, None] * o - np.sin(turn)[:, None] * n)
        rows.append(p)
    return np.stack(rows)


def around(fn, border, height, out):
    """The lower half of an edge, left to right, with the normals of its sheet."""
    q = fn(border[:, 0], border[:, 1])
    k = np.where(q[:-1, 2] < height)[0]
    k = k[np.argsort(np.unwrap(np.arctan2(q[k, 1], height + .2 - q[k, 2])))]
    # Evenly spaced, so that the skirt has no thin folds.
    d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(q[k], axis=0), axis=1))]
    keep = np.r_[True, np.diff(d) > 1e-6]
    t = np.linspace(0, d[-1], int(d[-1] / .012))
    u, w = (gaussian_filter1d(np.interp(t, d[keep], border[k, j][keep]), 1.5, mode='nearest') for j in (0, 1))
    e = 1e-3
    n = unit(np.cross(fn(u + e, w) - fn(u - e, w), fn(u, w + e) - fn(u, w - e)))
    n *= np.sign(n @ np.asarray(out, float))[:, None]
    n = unit(gaussian_filter1d(n, 2, axis=0, mode='nearest'))
    return fn(u, w), n


q, n = around(on_bonnet, lip, .86, (-1, 0, .8))
k = smooth(.86, .76, q[:, 2])
front = skirt(q, n, .025 + .185 * k, 3.5 + 5.5 * smooth(.68, .52, q[:, 2]), 3.)
c.sheet('frente', 'pintura', front, (-1, 0, 0), False)
q, n = around(on_lid, rim[:, 1:], .85, (1, 0, .5))
k = smooth(.74, .62, q[:, 2])
back = skirt(q, n, .02 + k * (.17 + .25 * smooth(.08, .24, abs(q[:, 1]))), 2. + 5. * smooth(.56, .48, q[:, 2]), 2.)
back[..., 2] = np.where(back[..., 2] < .40, .40 - (.40 - back[..., 2]) * .12, back[..., 2])
c.sheet('cola', 'pintura', back, (1, 0, 0), False)

# The valance under the tail, from wing to wing.
y, a = np.meshgrid(np.linspace(-.43, .43, 41), np.linspace(0, 1, 9))
z = .505 - .145 * a - .035 * smooth(.6, 1, a)
c.sheet('faldon', 'pintura', np.stack([3.150 - .62 * y ** 2 - .9 * abs(y) ** 3 - .10 * (1 - a) ** 2 - .06 * smooth(.55, 1, a) ** 2, y, z], -1), (1, 0, 0), False)

# What the lids and these skirts cover goes from the body, and near their edge
# the body dips under them.
v = body[0]
k = shapely.points(v[:, 1:])
lid_ = Polygon(rim[:, 1:])
s = (v[:, 0] > 2.55) & ~shapely.contains(lid_, k)
d, i = border.query(v[s, 1:])
v[s, 0] += moved[i] * (1 - smooth(0, .05, d))
s = (v[:, 0] > 2.55) & shapely.contains(lid_, k)
v[s] -= np.array([.8, 0, .6]) * (.016 * smooth(0, .012, shapely.distance(lid_.exterior, k[s])))[:, None]
q = body[0][body[1]].mean(1)
k = roll(q)
under = shapely.contains_xy(OUTLINE.buffer(-.012), k[:, 0], k[:, 1]) & (q[:, 0] < .7) & (k[:, 2] > .5)
under |= shapely.contains_xy(Polygon(rim[:, 1:]).buffer(-.012), q[:, 1], q[:, 2]) & (q[:, 0] > 2.6)
under |= (q[:, 0] < -.30) & (abs(q[:, 1]) < .47) & (q[:, 2] < .70)
under |= (q[:, 0] > 3.0) & (abs(q[:, 1]) < .47) & (q[:, 2] < .50)
for w in (front, back):
    d, i = cKDTree(w.reshape(-1, 3)).query(q)
    i, j = np.divmod(i, w.shape[1])
    under |= (d < .022) & ((w is front) | (q[:, 2] < .72)) & (i < 11) & (j > 1) & (j < w.shape[1] - 2)
body = body[0], body[1][~under]
d, i = cKDTree(back[:12].reshape(-1, 3)).query(body[0])
s = (d < .07) & (abs(body[0][:, 1]) < .45) & ~shapely.contains(lid_.buffer(.01), shapely.points(body[0][:, 1:]))
body[0][s, 0] -= .03 * smooth(0, .03, border.query(body[0][s, 1:])[0]) * (1 - smooth(.04, .07, d[s]))

# Under the glass the body loses its 24 wide slots, and takes the character line.
def loops(shell):
    v, f = shell
    e = np.r_[f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]]
    _, first, n = np.unique(np.sort(e, 1), axis=0, return_index=True, return_counts=True)
    nxt = dict(e[first[n == 1]])
    while nxt:
        at = next(iter(nxt))
        loop = [at]
        while at in nxt:
            at = nxt.pop(at)
            loop.append(at)
        yield np.array(loop[:-1])


v, f = body
slots = [k for k in loops(body) if v[k, 0].min() > 2.5 and np.ptp(v[k, 1]) < .02 and v[k, 2].min() > .95 and np.ptp(v[k, 2]) > .05]
SLOTS = np.array([(v[k, 1].mean(), v[k, 2].min(), v[k, 2].max()) for k in slots])
for k in slots:
    f = np.r_[f, np.c_[np.roll(k, -1), k, 0 * k + len(v)]]
    v = np.r_[v, v[k].mean(0)[None]]
for _ in range(1):
    q = v[f].mean(1)
    near = (q[:, 0] > 2.5) & (q[:, 2] > .86) & (q[:, 2] < 1.17) & (abs(q[:, 1]) < .50)
    w, g = split(v, f[near])
    v, f = weld(w, np.r_[f[~near], g])
s = (v[:, 0] > 2.5) & (v[:, 2] > .80) & (v[:, 2] < 1.25)
v[s] -= unit(np.array([.74, 0, .67])) * sunk(v[s, 1], v[s, 2])[:, None]
body = v, f

# Front and rear aprons end level behind the bumpers.
v = body[0]
s = (v[:, 0] < -.30) & (v[:, 2] < .345)
v[s, 2] = .345 - (.345 - v[s, 2]) * .15
s = (v[:, 0] > 2.75) & (v[:, 2] < .40)
v[s, 2] = .40 - (.40 - v[s, 2]) * .1

aprons = [tuple(c.pieces[k, 'pintura'][0][j] for j in (0, 2)) for k in ('frente', 'cola', 'faldon')]
sheet = {'carroceria': body, 'capo': bonnet, 'tapa motor': lid, 'frente': aprons}
for name, obj in dict(polySurface61='aleta', polySurface62='aleta', polySurface76='aleta', polySurface77='aleta', polySurface100='puerta', polySurface104='puerta',
                      polySurface63='bisagra', polySurface64='bisagra', polySurface65='bisagra', polySurface66='bisagra').items():
    v, f = skin(name)
    sheet.setdefault(obj, [])
    sheet[obj].append((v, f)) if isinstance(sheet[obj], list) else None
LAMP = np.array([.533, .612])
# Open the front wings behind the headlamps.
for k, (v, f) in enumerate(sheet['aleta']):
    d = np.where(v[:, 0] < .1, np.hypot(abs(v[:, 1]) - LAMP[0], v[:, 2] - LAMP[1]), 9)[f]
    sheet['aleta'][k] = v, f[~((d < .110).all(1) | (d < .098).any(1))]
for obj, shells in sheet.items():
    for v, f in [] if obj in ('tapa motor', 'frente') else shells if isinstance(shells, list) else [shells]:
        c.solid(obj, 'pintura', v, f, 70 if obj == 'capo' else 38, False)
for name in ('polySurface30', 'polySurface18', 'polySurface50', 'polySurface54', 'polySurface101', 'polySurface105'):
    c.solid('caucho', 'negro', *skin(name), 40, False)
for name in ('polySurface68', 'polySurface69'):
    c.solid('estribo', 'negro', *skin(name), 30, False)
for name in ('polySurface28', 'polySurface19', 'polySurface49', 'polySurface53', 'polySurface102', 'polySurface106'):
    c.solid('ventana', 'vidrio', *skin(name), 60, False)


# ---- shut lines, as a fine dark cord
for q in (on_bonnet(lip[:, 0], lip[:, 1]), rim, edge(skin('polySurface100')), edge(skin('polySurface104'))):
    q = q[np.r_[True, np.linalg.norm(np.diff(q, axis=0), axis=1) > .004]]
    c.rod('junta', 'hueco', q, .0019, 5, False)

SOLID = [np.concatenate([v[f] for v, f in ([s] if isinstance(s, tuple) else s)]) for s in sheet.values()]
SOLID = np.concatenate(SOLID)


hit = lambda points, way: meet(points, way, SOLID)
on_tail = lambda q: hit([[5, y, z] for y, z in q], (-1, 0, 0))
on_nose = lambda q: hit([[-3, y, z] for y, z in q], (1, 0, 0))
on_left = lambda q: hit([[x, 2, z] for x, z in q], (0, -1, 0))
on_right = lambda q: hit([[x, -2, z] for x, z in q], (0, 1, 0))

# ---- louvres of the engine lid: two groups with the centre free, six and seven
for y0, y1, rows in ((.092, .240, 6), (.264, .385, 7)):
    for i in range(rows):
        for k in (1, -1):
            y = np.linspace(y0, y1 - .0035 * i * (rows > 6), 7) * k
            z = .932 - .0155 * i - .10 * y ** 2 - .10 * abs(y) - .14 * np.maximum(abs(y) - .25, 0)
            q, n = on_tail(np.c_[y, z])
            c.sweep('rejilla', 'hueco', q + n * .0008, [(-.0036, -.001), (.0036, -.001), (.0036, .001), (-.0036, .001)], up=(1, 0, .6), mirror=False)
            c.sweep('rejilla', 'pintura', q + n * .0015 + [0, 0, .0050], [(-.0030, -.003), (.0030, -.003), (.0022, .0025), (-.0022, .0025)], up=(1, 0, .6), mirror=False)

# The air slots below the rear glass: fifty, as counted on a photograph.
SLOTS = SLOTS[SLOTS[:, 0].argsort()]
for y in .0165 * (np.arange(50) - 24.5):
    lo, hi = (np.interp(y, SLOTS[:, 0], SLOTS[:, j]) for j in (1, 2))
    q, n = on_tail(np.c_[np.full(6, y), np.linspace(lo, hi, 6)])
    c.sweep('ranura', 'hueco', q + n * .0006, [(-.0040, -.001), (.0040, -.001), (.0036, .0008), (-.0036, .0008)], up=(1, 0, 1), mirror=False)

# ---- pod of the plate lamp, with the ribs of its grip
q, n = on_tail([[0, .800]])
n = unit(n[0] * [1, 0, 1])
up = np.array([-n[2], 0, n[0]])
turn = np.stack([n, [0, 1, 0], up], 1)


def pod(v):
    k = np.clip(1 - (v[:, 1] / .138) ** 2, .04, 1)
    return np.c_[np.where(v[:, 0] > 0, v[:, 0] * k ** .5, v[:, 0]), v[:, 1], v[:, 2] * k ** .35 - .10 * np.clip(v[:, 0], 0, 1)]


c.box('luz placa', 'negro', q[0] + n * .012, (.084, .262, .052), .018, turn, (3, 14, 2), False, pod)
for i in range(-9, 10):
    y = .010 * i
    k = (1 - (y / .138) ** 2) ** .5
    c.box('luz placa', 'negro', q[0] + n * (.012 + .024 * k) + [0, y, 0] + up * .025, (.030, .003, .006), .001, turn, 1, False)
# Latch with its lock, under the lid.
q, n = on_tail([[0, .512]])
c.lathe('manija tapa', 'negro', [(.0165, -.004), (.0165, .006), (.0135, .010), (.0085, .0105)], q[0], 24, 35, False, 0)
c.lathe('manija tapa', 'cromo', [(.0085, .0095), (.0085, .012), (0, .012)], q[0], 20, 30, False, 0)
q, n = on_tail([[-.255, .690]])
out = n[0]
up = unit(np.array([0, 0, 1]) - out * out[2])
c.letters('letrero', 'negro_claro', '1600i', q[0] + out * .003, .030, np.cross(out, up), up, .003, 1.2, .01)

# ---- bonnet: loop handle and washer jet
q, _ = on_nose([[.020, .505], [.020, .600]])
n = unit(np.cross([0, 1, 0], q[1] - q[0]))
n *= -np.sign(n[0])
c.sweep('manija capo', 'negro', (q[0] + np.linspace(0, 1, 7)[:, None] * (q[1] - q[0])) * [1, 0, 1] + n * np.array([-.004, .026, .034, .035, .034, .026, -.004])[:, None], [(-.007, -.004), (.007, -.004), (.006, .004), (-.006, .004)], up=(0, 0, 1), mirror=False)

# ---- headlamps: painted ring, bowl and an upright fluted glass
q, _ = on_nose([[LAMP[0], LAMP[1] + .092]])
face = min(q[0, 0] - .010, -.415)
a = np.linspace(0, 2 * np.pi, 57)
reach = np.array([.0 if s < 0 else s for s in np.sin(a)])
turned = lambda r: LAMP + r * np.c_[np.cos(a), np.sin(a)]
# A collar just inside the wing closes the cut round the ring.
seat = {r: gaussian_filter1d(np.minimum(on_nose(turned(r)[:-1])[0][:, 0], face + .17), 1.2, mode='wrap')[np.r_[:len(a) - 1, 0]] for r in (.132, .124, .116)}
rows = [np.c_[seat[r] + .005, turned(r)] for r in seat]
rows.append(np.c_[np.minimum(seat[.116] + .004, face + .150), turned(.1065)])
rows += [np.c_[face + d + 0 * a, turned(r)] for r, d in ((.1045, .010), (.1005, .001), (.0955, -.002), (.0920, .001), (.0905, .010))]
c.sheet('faro aro', 'pintura', rows, None, True)
for j, (w, n, b, t) in enumerate(c.pieces['faro aro', 'pintura']):
    r = w - [0, np.sign(w[:, 1].mean()) * LAMP[0], LAMP[1]]
    if (r * n)[:2 * len(a), 1:].sum() < 0:
        c.pieces['faro aro', 'pintura'][j] = w, -n, b[:, ::-1], t
at = (face, *LAMP)
# Its housing, seen from the wheel arch.
c.lathe('carcasa', 'negro', [(.1040, .020), (.1040, .085), (.070, .110), (0, .112)], (face, *LAMP), 24, 40, True, 0)
c.lathe('faro borde', 'cromo', [(.0910, .008), (.0900, .001), (.0870, .002), (.0860, .009)], at, 48, 40, True, 0)
c.lathe('faro cuenco', 'cromo', [(.0865, .012), (.074, .032), (.050, .050), (.022, .058), (0, .058)], at, 40, 40, True, 0)
c.lathe('faro bombillo', 'faro', [(0, .022), (.012, .024), (.016, .032), (.016, .052)], at, 20, 60, True, 0)
c.lathe('faro lente', 'lente', [(0, -.014), (.03, -.0125), (.06, -.007), (.08, .001), (.0870, .006)], at, 40, 50, True, 0)
for y in np.linspace(-.072, .072, 13):
    h = np.sqrt(.083 ** 2 - y * y)
    k = np.linspace(-h, h, 7)
    c.sweep('faro estria', 'faro', np.c_[face + .0125 + 0 * k, LAMP[0] + y + 0 * k, LAMP[1] + k], [(-.0014, -.001), (.0014, -.001), (0, .001)], up=(1, 0, 0), limit=20)


# ---- bumpers: square section in the colour of the car, with a dark stripe
# sunk in the middle
def bumper(name, x, bend, wide, z, sign, irons):
    # Plan: nearly flat, then round the corners and back beside the wings.
    plan = spline([(x, 0), (x - sign * .010, .22), (x - sign * .045, .42), (x - sign * .105, wide - .115), (x - sign * .165, wide - .045), (x - sign * .235, wide - .010), (x - sign * bend, wide)], .022)
    plan = np.r_[plan[::-1] * [1, -1], plan[1:]]
    path = np.c_[plan, np.full(len(plan), z)]
    t = unit(np.gradient(path, axis=0))
    out = np.c_[t[:, 1], -t[:, 0], 0 * t[:, 0]] * sign
    if out[len(out) // 2, 0] * sign < 0:
        out = -out
    outline = [(-.040, .050), (-.034, .058), (-.010, .060), (.000, .055), (.005, .044), (.006, .026), (.005, .0165), (-.002, .0150),
               (-.002, -.0150), (.005, -.0165), (.006, -.028), (.004, -.046), (-.002, -.056), (-.012, -.060), (-.034, -.058), (-.040, -.050)]
    s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(plan, axis=0), axis=1))]
    end = np.minimum(s, s[-1] - s)
    k = np.sqrt(np.clip(1 - np.clip(1 - end / .030, 0, 1) ** 2, .03, 1))
    rows = np.array([path + (d * k)[:, None] * out + (h * k)[:, None] * [0, 0, 1] for d, h in outline])
    def strip(mat, i, j):
        w = rows[i:j + 1]
        v = w.reshape(-1, 3)
        n = w.shape[1]
        g = np.arange(len(v)).reshape(-1, n)
        A, B, C, D = g[:-1, :-1].ravel(), g[:-1, 1:].ravel(), g[1:, 1:].ravel(), g[1:, :-1].ravel()
        f = np.r_[np.c_[A, B, C], np.c_[A, C, D]]
        q = v[f]
        g = np.cross(q[:, 1] - q[:, 0], q[:, 2] - q[:, 0])
        mid = (path[:, None] - .018 * out[:, None]).reshape(-1, 3)
        away = q.mean(1) - mid[f[:, 0] % n]
        if (g * away).sum() < 0:
            f = f[:, ::-1]
        c.solid(name, mat, v, f, 42, False)
    strip('pintura', 0, 7)
    strip('goma', 7, 8)
    strip('pintura', 8, 15)
    c.sheet(name, 'negro', np.stack([rows[15], rows[0]]), (-sign, 0, 0), False)
    for y, inner in irons:
        c.box(name, 'negro', (inner, y, z - .005), (.20, .010, .075), .003, cells=1)
    return path, out


FRONT, REAR = -.765, 3.295
path, out = bumper('bumper delantero', FRONT, .330, .772, .452, -1, [(.40, FRONT + .15)])
bumper('bumper trasero', REAR, .330, .772, .452, 1, [])
for y, x in ((.40, REAR - .185),):
    c.box('soporte', 'pintura', (x, y, .440), (.20, .012, .062), .004, cells=1)
# Turn signals let into the front one.
k = np.abs(path[:, 1] - .520).argmin()
o = out[k]
turn = np.stack([o, np.cross([0, 0, 1], o), [0, 0, 1]], 1)
c.box('direccional marco', 'negro', path[k] + o * .003, (.016, .134, .050), .004, turn, 1)
c.box('direccional luz', 'direccional', path[k] + o * .009 + turn[:, 1] * .010, (.014, .096, .037), .005, turn, 2)
c.box('direccional lado', 'cromo', path[k] + o * .008 - turn[:, 1] * .049, (.012, .018, .036), .004, turn, 1)

# ---- tail lamps, the big round ones: amber, red and clear
q, n = on_tail([[.615, z] for z in (.52, .62, .72)])
at = q[1]
up = unit(np.array([-.36, 0, .93]))
# The lamp looks straight back and its flank runs along the car, like the wheels.
out, along = np.cross([0, 1, 0], up), np.array([1., 0, 0])
side = np.cross(up, out)
WIDTH, TALL = .080, .105
centre = at + out * .030


def dome(u, v):
    r = np.clip((u / WIDTH) ** 2 + (v / TALL) ** 2, 0, 1)
    # The top slants forward, as the chamfer of the original.
    depth = .020 + .034 * np.sqrt(np.clip(1 - r ** 2, 0, 1)) - .55 * np.clip(v - .042, 0, 1)
    return centre + np.asarray(u)[..., None] * side + np.asarray(v)[..., None] * up + depth[..., None] * out


aleron = np.concatenate([v[f] for v, f in sheet['aleta'] if v[:, 0].mean() > 1 and v[:, 1].mean() > 0] + [np.array([[p - .2 * along for p in (centre - 9 * side - 9 * up, centre + 9 * side - 9 * up, centre + 18 * up)]])])
# The rim round the lens has the colour of each band, down to the wing.
AMBER, CLEAR = .0365, -.0530
for mat, lo, hi, turned in (('direccional', AMBER, None, 0), ('stop', CLEAR, AMBER, 0), ('stop', CLEAR, AMBER, 1), ('reversa', None, CLEAR, 0)):
    rows = []
    # It closes on the lens all the way round, also along the slanted top.
    for r, d in ((1.05, None), (1.05, -.010), (1.035, -.002), (1., .0005), (.95, -.001)):
        lo_, hi_ = (None if v is None else np.arcsin(v / TALL / r) for v in (lo, hi))
        if hi is None:
            lo_, hi_ = lo_, np.pi - lo_
        elif lo is None:
            lo_, hi_ = np.pi - hi_, 2 * np.pi + hi_
        t = np.linspace(lo_, hi_, 32 if lo is None or hi is None else 14)
        t = np.pi - t if turned else t
        q = centre + (WIDTH * r * np.cos(t))[:, None] * side + (TALL * r * np.sin(t))[:, None] * up
        edge_ = min(r, .985) / r
        lens = (dome(WIDTH * r * np.cos(t) * edge_, TALL * r * np.sin(t) * edge_) - centre) @ out
        if d is None:
            # Down to the wing and no further, or it would show inside the arch.
            q = q + (lens - .010)[:, None] * out
            d = np.array([-np.clip((o - meet([o + .1 * along], -along, aleron)[0][0]) @ along + .0008, 0, .160) for o in q])[:, None]
            rows.append(q + d * along)
            continue
        rows.append(q + (lens + d)[:, None] * out)
    c.sheet('calavera', mat, np.stack(rows), None, True)
    for j in (-1, -2):
        w, n_, f, tex = c.pieces['calavera', mat][j]
        m = centre * [1, np.sign(w[:, 1].mean()), 1]
        o = out * [1, np.sign(w[:, 1].mean()), 1]
        away = (w - m) - ((w - m) @ o)[:, None] * o
        if (away * n_).sum() < 0:
            c.pieces['calavera', mat][j] = w, -n_, f[:, ::-1], tex


oval = Polygon(np.c_[WIDTH * .985 * np.cos(a), TALL * .985 * np.sin(a)][:-1])
for mat, lo, hi in (('direccional', AMBER + .0004, .2), ('stop', CLEAR + .0004, AMBER - .0004), ('reversa', -.2, CLEAR - .0004)):
    c.panel('calavera', mat, dome, oval.intersection(box(-1, lo, 1, hi)), step=.012, out=out)
c.panel('calavera fondo', 'negro', dome, oval, step=.02, out=out, offset=-.003)

# ---- door handles, mirror on the driver's side, vent windows, flap, wipers
for side_, on in ((1, on_left), (-1, on_right)):
    x = np.linspace(1.265, 1.415, 7)
    q, n = on(np.c_[x, np.full(7, .888)])
    n = unit(n.mean(0))
    c.sweep('manija', 'negro', np.linspace(q[0], q[-1], 7) + n * np.array([.022, .029, .031, .031, .030, .026, .004])[:, None], [(-.009, -.006), (.009, -.006), (.008, .006), (-.008, .006)], up=n, mirror=False)
    c.lathe('manija', 'negro', [(.017, -.006), (.017, .024), (.012, .034), (0, .035)], q[4] * [1, 1, 1], 20, 35, False) if side_ > 0 else \
        c.lathe('manija', 'negro', [(0, -.035), (.012, -.034), (.017, -.024), (.017, .006)], q[4], 20, 35, False)
W = np.concatenate([v[f] for v, f in [skin('polySurface102')]])
near = cKDTree(W.reshape(-1, 3)[:, [0, 2]])


def glass(x, z):
    d, i = near.query(np.c_[x, z], k=6)
    w = 1 / (d + 1e-4)
    return np.c_[x, (W.reshape(-1, 3)[i, 1] * w).sum(1) / w.sum(1), z]


lo, hi = W.min((0, 1)), W.max((0, 1))
POST = lo[0] + .225
z = np.linspace(lo[2] + .004, hi[2] - .018, 10)
bar = glass(POST + .02 * (z - lo[2]), z)
bar[:, 1] = np.polyval(np.polyfit(z, bar[:, 1], 2), z)
c.sweep('aleta vidrio', 'negro', bar, [(-.010, -.006), (.010, -.006), (.010, .007), (-.010, .007)], up=(0, 1, 0), limit=30)
q, n = on_left([[lo[0] + .150, lo[2] - .030]])
at = q[0] + [-.010, .115, .100]
c.rod('espejo ext', 'negro', [q[0] - [0, .01, 0], q[0] + [-.004, .055, .012], at + [-.015, -.03, -.035]], .007, 10, False)
c.box('espejo ext', 'negro', at, (.050, .165, .110), .024, cells=(1, 3, 2), mirror=False, shape=lambda v: v * np.c_[np.ones(len(v)), 1 - 1.5 * np.clip(-v[:, 0], 0, 1), 1 - 1.5 * np.clip(-v[:, 0], 0, 1)])
c.box('espejo luna', 'espejo', at + [.0245, 0, 0], (.004, .143, .090), .001, cells=1, mirror=False)
# Filler flap, on the right.
k = np.array([(-.075, -.055), (.075, -.055), (.075, .055), (-.075, .055)])
k = rounded(k, .022)
q, n = on_right(np.r_[k, k[:1]] + [.575, .815])
c.rod('tapa gasolina', 'hueco', q, .0016, 5, False)
W2 = np.concatenate([v[f] for v, f in [skin('polySurface19')]]).reshape(-1, 3)
screen = cKDTree(W2[:, 1:])


def on_screen(y, z):
    d, i = screen.query(np.c_[y, z], k=6)
    w = 1 / (d + 1e-4)
    return np.c_[(W2[i, 0] * w).sum(1) / w.sum(1), y, z]


for foot, tip in ((.215, -.175), (-.205, -.470)):
    y = np.linspace(foot, tip, 9)
    z = W2[:, 2].min() + .030 + .03 * abs(y)
    at = on_screen(y, z) + [-.012, 0, .006]
    c.sweep('escobilla', 'negro', at, [(-.004, -.006), (.004, -.006), (.004, .006), (-.004, .006)], mirror=False)
    base = at[1] + [-.050, 0, -.045]
    c.lathe('escobilla', 'negro', [(.013, -.02), (.013, .010), (0, .013)], base, 16, 40, False, 2)
    c.rod('escobilla', 'negro', [base + [0, 0, .008], (base + at[4]) / 2 + [-.012, 0, .010], at[4] + [-.010, 0, .006]], .0045, 8, False)
# The crease left by the old breather, behind the side glass.
Q = np.concatenate([v[f] for v, f in [skin('polySurface49')]]).reshape(-1, 3)
mid, far = Q[:, 2].mean(), Q[:, 0].max()
z = np.linspace(mid - .115, mid + .095, 13)
t = np.linspace(-1, 1, 13)
for on in (on_left, on_right):
    q, n = on(np.c_[far + .048 - .040 * t ** 2 - .02 * t, z])
    c.sweep('respiradero', 'pintura', q + n * .0006, [(-.016, -.003), (-.002, .0065), (.005, -.003)], up=(0, 1, 0), limit=60, mirror=False, scale=np.sqrt(np.clip(1 - t ** 2, .01, 1)))

# ---- underneath: floor pan, engine and the single tail pipe
c.box('bajos', 'chasis', (1.25, 0, .245), (2.0, 1.12, .05), .02, cells=1, mirror=False)
c.box('bajos', 'chasis', (-.12, 0, .33), (.62, .74, .10), .03, cells=1, mirror=False)
c.box('bajos', 'chasis', (2.72, 0, .33), (.80, .78, .16), .05, cells=1, mirror=False)
c.rod('escape', 'cromo', [(2.98, .30, .30), (3.12, .300, .295), (3.245, .305, .275)], .021, 18, False)
c.lathe('escape', 'hueco', [(0, 0), (.0185, 0)], (3.246, .305, .275), 18, 40, False, 0)


# ---- wheel, 155 SR 15 on a steel rim with the full cap of the Clásico
def wheel(x0, y0):
    at, H = (x0, y0, R), WIDE
    tyre = [(.196, -.058), (.204, -.066), (.228, -.0765), (.255, -.0785), (.282, -.073), (.302, -.063), (.3105, -.054)]
    for g in (-.036, -.012, .012, .036):
        tyre += [(R, g - .008), (R - .007, g - .004), (R - .007, g + .004), (R, g + .008)]
    tyre += [(.3105, .054), (.302, .063), (.282, .073), (.255, .0785), (.228, .0765), (.204, .066), (.196, .058)]
    c.lathe('rueda', 'llanta', tyre, at, 60, 32, True)
    c.lathe('rueda', 'negro', [(.196, -.060), (.180, -.055), (.172, -.02), (.172, .010), (0, .010)], at, 40, 40, True)
    c.lathe('rueda', 'rin', [(.180, .036), (.188, .050), (.196, .060), (.202, .066), (.206, .064), (.205, .056)], at, 60, 40, True)
    prof = lambda r: np.interp(r, [0, .030, .055, .073, .082, .092, .120, .150, .166, .183], [.0775, .0765, .072, .064, .054, .050, .054, .057, .055, .046])
    disc = lambda a, b: np.stack([x0 + a, y0 + prof(np.hypot(a, b)), R + b], -1)
    t = np.linspace(0, 2 * np.pi, 61)[:-1]
    slots = []
    for i in range(12):
        m = i * np.pi / 6
        k = np.r_[np.linspace(-np.pi / 2, np.pi / 2, 6), np.linspace(np.pi / 2, 1.5 * np.pi, 6)]
        u = np.where(np.arange(12) < 6, .016, -.016) + .009 * np.cos(k)
        w = .160 + .009 * np.sin(k)
        slots.append(dict(at=np.c_[w * np.cos(m) - u * np.sin(m), w * np.sin(m) + u * np.cos(m)], mat=None, wall='rin', deep=.012))
    c.panel('rueda', 'rin', disc, np.c_[np.cos(t), np.sin(t)] * .1825, slots, .016)
    # The emblem, raised in the middle of the cap.
    face = y0 + .0785
    o = np.linspace(0, 2 * np.pi, 41)
    c.rod('rueda', 'tapa', np.c_[x0 + .027 * np.cos(o), 0 * o + face - .001, R + .027 * np.sin(o)], .0020, 6, True)
    s = .026
    for line in ([(-.42, .83), (0, .10), (.42, .83)], [(-.88, .35), (-.47, -.80), (0, .02), (.47, -.80), (.88, .35)]):
        for p, q in zip(line[:-1], line[1:]):
            c.rod('rueda', 'tapa', [(x0 + p[0] * s, face, R + p[1] * s), (x0 + q[0] * s, face, R + q[1] * s)], .0019, 6, True)


wheel(0, TRACK)
wheel(BASE, TRACK)

COLOURS = dict(pintura=dict(rgb=(26, 62, 48), rough=.25), vidrio=dict(rgb=(28, 38, 40), rough=.05, alpha=.3), lente=dict(rgb=(235, 240, 242), rough=.05, alpha=.2),
               reversa=dict(rgb=(214, 214, 210), rough=.2), negro=dict(rgb=(24, 24, 26), rough=.55), negro_claro=dict(rgb=(150, 152, 156), rough=.4), goma=dict(rgb=(18, 18, 20), rough=.7),
               hueco=dict(rgb=(8, 8, 9), rough=.9), cromo=dict(rgb=(208, 210, 213), rough=.15, metal=1), faro=dict(rgb=(214, 218, 222), rough=.22, metal=.4), stop=dict(rgb=(150, 10, 16), rough=.2),
               direccional=dict(rgb=(214, 104, 14), rough=.2), espejo=dict(rgb=(190, 200, 206), rough=.04, metal=1), llanta=dict(rgb=(27, 27, 28), rough=.9), rin=dict(rgb=(170, 172, 175), rough=.4, metal=.4),
               tapa=dict(rgb=(205, 207, 210), rough=.4, metal=.4), chasis=dict(rgb=(20, 20, 21), rough=.95), escape=dict(rgb=(150, 150, 150), rough=.4, metal=.5))
c.save(sys.argv[2], COLOURS)
print(sum(c.count().values()), 'triangles')
b = np.concatenate([p[0] for k, q in c.pieces.items() if not k[0].startswith('espejo') for p in q])
print('size', np.ptp(b, axis=0).round(3), 'min', b.min(0).round(3), 'max', b.max(0).round(3))
