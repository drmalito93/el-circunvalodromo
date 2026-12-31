"""Renault 9 Máximo 1993, as built in Envigado by Sofasa: "El Nalgas de Pipe".

usage: python3 renault9.py renault_broadway.glb salida.glb [--sin-cabina]

The body shell comes from "Renault Broadway" by ardmation (CC BY 4.0,
sketchfab.com/3d-models/6cb18fbc481742328e71a59ed5303e62), stretched to the
real sizes: 4063 long, 2483 between axles. The Máximo's own parts are drawn
here after Juan's photographs of Pipe's car: nose, lamps, bumpers, skirts,
spoiler, tail lamps, hub caps and badges. The cabin is in renault9_cabina.py.
"""
import os
import sys

import numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from shapely.geometry import Polygon

sys.path[:0] = [os.path.dirname(os.path.abspath(__file__)), os.path.dirname(os.path.dirname(os.path.abspath(__file__)))]
from glb import load
from malla import Car, along, arch, curve, line, rounded, spline, unit

BASE = 2.483
c = Car()
step = lambda t: np.clip(t, 0, 1) ** 2 * (3 - 2 * np.clip(t, 0, 1))

# ---- the shell. The file holds two cars; the second one is a third series.
SCALE = 4.063 / 7.88


def place(v):
    """From the file to our axes, with the sizes of the real car."""
    x, y, z = (v[:, 2] + 2.2215) * SCALE, -(v[:, 0] + 5.2585) * SCALE, (v[:, 1] + 1.147) * SCALE
    x = np.where(x < 0, x * .98, np.where(x < 2.414, x * BASE / 2.414, BASE + (x - 2.414) * .935))
    return np.c_[x, y * 1.04, z * 1.018]


def islands(p):
    u, w = np.unique(p['v'].round(3), axis=0, return_inverse=True)
    t, n = w.ravel()[p['f']], len(u)
    return connected_components(coo_matrix((np.ones(2 * len(t)), (np.r_[t[:, 0], t[:, 1]], np.r_[t[:, 1], t[:, 2]])), (n, n)), False)[1][t[:, 0]]


def lean(x, z):
    """The face with the lamps leans back twenty degrees, and the front of the
    bonnet and of the wings goes with it."""
    return x + .298 * np.clip(z - .56, 0, .160) * np.clip((.10 - x) / .60, 0, 1)


def weld(v, f):
    """The file has a pillar between the doors, with a slit at each side. Close
    both slits: the doors of the real car meet in one line."""
    u, w = np.unique(v.round(4), axis=0, return_inverse=True)
    w = w.ravel()
    t = w[f]
    e = np.sort(np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]), 1)
    e, n = np.unique(e, axis=0, return_counts=True)
    rim = np.unique(e[(n == 1) & (e[:, 0] != e[:, 1])])
    rim = rim[(np.abs(u[rim, 1]) > .5) & (u[rim, 0] > 1.3) & (u[rim, 0] < 1.5) & (u[rim, 2] < .95)]
    new = u.copy()
    for a in rim:
        d = u[rim] - u[a]
        for b in rim[(np.abs(d[:, 0] - .0033) < .0006) & (np.abs(d[:, 1:]) < .0006).all(1)]:
            new[[a, b]] = (u[a] + u[b]) / 2
    return np.where((new != u)[w], new[w], v)


def wing(x, z):
    """The front wing without the flare of the file: the real one is plain, with
    just a fine rolled edge round the wheel."""
    x, z = np.asarray(x, float), np.asarray(z, float)
    top = np.polyval(np.polyfit([-.40, -.35, -.30, -.25, -.20, -.15, .15, .20, .25, .30, .35, .40], [.750, .756, .763, .770, .777, .783, .808, .812, .815, .816, .817, .818], 3), x)
    fore = np.interp(z, [.57, .60, .63, .66, .69], [-.012, -.009, -.007, -.004, 0])
    aft = np.interp(z, [.42, .45, .48, .51, .54, .57, .60, .63, .66, .69], [-.049, -.041, -.033, -.026, -.020, -.016, -.012, -.008, -.004, 0])
    k = np.clip((x + .40) / .80, 0, 1)
    return top + fore * (1 - k) + aft * k


source = {int(p['obj'].split('_')[1]): p for p in load(sys.argv[1])[0]}
PLASTIC = [('manija', lambda lo, hi: lo[2] > .78 and hi[2] < .90 and hi[0] - lo[0] < .2 and hi[1] > .82),
           ('escobilla', lambda lo, hi: lo[0] > .33 and hi[0] < .46 and lo[2] > .91 and hi[1] - lo[1] > .2),
           ('espejo ext', lambda lo, hi: lo[0] > .51 and hi[0] < .62 and lo[2] > .86),
           ('canal', lambda lo, hi: lo[2] > .88 and hi[2] > 1.2),
           ('bulto', lambda lo, hi: lo[0] > 2.1 and hi[0] < 2.35 and lo[2] > .5),
           ('cerradura', lambda lo, hi: lo[0] > 3.15 and hi[1] - lo[1] < .1 and lo[2] > .9)]
shell = None
for i, name, mat in ((39, 'casco', 'pintura'), (40, None, 'negro'), (41, 'mofle', 'escape'), (44, 'espejo luna', 'espejo'), (47, 'vidrio puerta', 'vidrio')):
    p = source[i]
    v, n = place(p['v']), np.c_[p['n'][:, 2], -p['n'][:, 0], p['n'][:, 1]]
    label = islands(p)
    for a in np.unique(label):
        f = p['f'][label == a]
        q = v[f].reshape(-1, 3)
        lo, hi = q.min(0), q.max(0)
        own = name
        if i == 39 and len(f) < 100 or i == 41 and lo[0] < 0 or i == 44 and lo[2] > 1:
            continue
        if i == 39:
            # behind the rear bumper, which is narrower than this shell
            low = (v[:, 0] > 2.71) & (v[:, 2] < .58)
            v[low, 1] = np.clip(v[low, 1], -.735, .735)
            corner = low & (v[:, 0] > 2.95)
            v[corner, 1] = np.clip(v[corner, 1], -.70, .70)
            v[corner, 0] = np.minimum(v[corner, 0], 3.10)
            v[:, 0] = lean(v[:, 0], v[:, 2])
            near = (np.abs(v[:, 0]) < .40) & (v[:, 2] < .69) & (np.abs(v[:, 1]) > .70)
            most = wing(v[near, 0], v[near, 2])
            # and a little deeper where the edge drawn below covers it
            ring_ = ((np.abs(v[near, 0]) / .324) ** 2.2 + (np.clip(v[near, 2] - .287, 0, 1) / .342) ** 2.2) ** (1 / 2.2)
            most -= .009 * np.clip((1.32 - ring_) / .1, 0, 1)
            v[near, 1] = np.clip(v[near, 1], -most, most)
            v = weld(v, f)
            shell = v[f]
        if i == 40:
            own = next((k for k, test in PLASTIC if test(np.r_[lo[0], np.abs(q[:, 1]).min(), lo[2]] if k in ('manija', 'espejo ext') else lo, np.r_[hi[0], np.abs(q[:, 1]).max(), hi[2]] if k in ('manija', 'espejo ext') else hi)), None)
            if own is None:
                continue
        if i == 47 and hi[1] - lo[1] > 1:
            # both screens are drawn below, to fit their openings
            continue
        # the winding of the file is the opposite of ours once y changes sign
        g = np.cross(v[f][:, 1] - v[f][:, 0], v[f][:, 2] - v[f][:, 0])
        flip = (g * n[f].sum(1)).sum(1) < 0
        f = f.copy()
        f[flip] = f[flip][:, ::-1]
        c.add(own, mat, v, unit(n), f, False)


def cast(points, axis):
    """Where a line along the axis meets the shell from outside, on the left."""
    a, b = [k for k in range(3) if k != axis]
    A, B, C = shell[:, 0], shell[:, 1], shell[:, 2]
    det = (B[:, a] - A[:, a]) * (C[:, b] - A[:, b]) - (C[:, a] - A[:, a]) * (B[:, b] - A[:, b])
    ok = np.abs(det) > 1e-9
    A, B, C, det = A[ok], B[ok], C[ok], det[ok]
    out = np.full(len(points), np.nan)
    for i, (s, t) in enumerate(points):
        u = ((s - A[:, a]) * (C[:, b] - A[:, b]) - (C[:, a] - A[:, a]) * (t - A[:, b])) / det
        w = ((B[:, a] - A[:, a]) * (t - A[:, b]) - (s - A[:, a]) * (B[:, b] - A[:, b])) / det
        hit = (u > -1e-6) & (w > -1e-6) & (u + w < 1 + 1e-6)
        if hit.any():
            out[i] = (A[hit] + (B[hit] - A[hit]) * u[hit, None] + (C[hit] - A[hit]) * w[hit, None])[:, axis].max()
    return out


def side(x, z):
    """The flank of the shell. Gaps between doors are bridged."""
    x, z = np.broadcast_arrays(np.asarray(x, float), np.asarray(z, float))
    y = cast(np.c_[x.ravel(), z.ravel()], 1)
    bad = np.isnan(y) | (y < .5)
    for d in (.012, .024, .05, .09):
        if bad.any():
            q = np.c_[x.ravel(), z.ravel()][bad]
            y[bad] = np.fmax(*(cast(q + [s * d, 0], 1) for s in (-1, 1)))
            bad = np.isnan(y) | (y < .5)
    return np.stack([x, y.reshape(x.shape), z], -1)


def run(points, profile, calm=None):
    """A moulding round one end of the car. u runs along the plan from the
    centre line, v up the profile, whose rows are (v, height, how far out).
    Between the two v of calm the hollow fades away towards the wheel."""
    p = spline(points, .004)
    s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))]
    t = unit(np.gradient(p, axis=0))
    n = np.c_[t[:, 1], -t[:, 0]] if points[0][0] < 1 else np.c_[t[:, 1], -t[:, 0]]
    n = n * (-1 if points[0][0] < 1 else 1)
    v, z, d = np.array(profile, float).T
    high, deep = curve(*zip(v, z)), curve(*zip(v, d))

    def f(a, b):
        a, b = np.broadcast_arrays(np.asarray(a, float), np.asarray(b, float))
        k = np.abs(a)
        d = deep(b)
        if calm:
            w = step((k - .86) / .20) * ((b > calm[0]) & (b < calm[1]))
            d = d * (1 - w) + np.interp(b, calm, deep(np.array(calm))) * w
        q = np.stack([np.interp(k, s, p[:, i]) for i in range(2)], -1) + np.stack([np.interp(k, s, n[:, i]) for i in range(2)], -1) * d[..., None]
        return np.stack([q[..., 0], q[..., 1] * np.where(a < 0, -1, 1), high(b)], -1)
    f.end, f.low, f.high = s[-1], v[0], v[-1]
    # the u of a given half width, along the front
    f.at = lambda y: float(np.interp(y, p[:, 1], s))
    f.to = lambda x: float(s[-1] - np.interp(x, p[::-1, 0], s[-1] - s[::-1])) if points[0][0] > 1 else float(np.interp(x, p[:, 0], s))
    return f


box = lambda u0, u1, v0, v1, r=0.: Polygon(rounded([(u0, v0), (u1, v0), (u1, v1), (u0, v1)], r))
flat = lambda rows: [(z, z, d) for z, d in rows]
at = lambda f, u, v: f(np.array([float(u)]), np.array([float(v)]))[0]

# ---- nose: a white panel with the rhombus over a slot, between wide lamps
NOSE = [(-.700, 0), (-.699, .20), (-.694, .39), (-.684, .50), (-.668, .595), (-.646, .652), (-.618, .692), (-.592, .713), (-.570, .720), (-.540, .725)]
upright = run(NOSE, flat([(.520, .010), (.565, .007), (.64, .003), (.716, -.003)]))


def nose(a, b):
    q = upright(a, b)
    # the corner lamp stays just proud of the wing up to its top
    q[..., 1] += np.sign(q[..., 1]) * .012 * np.clip((q[..., 2] - .62) / .09, 0, 1) * np.clip((q[..., 0] + .655) / .050, 0, 1)
    q[..., 0] = lean(q[..., 0], q[..., 2])
    return q


nose.at, nose.to = upright.at, upright.to
U = nose.at
# The outer edge rises almost upright up to the corner of the wing, and leans
# back less than the face. The inner edge drops straight beside the slot.
end = nose.to(-.572)
LAMP = Polygon(rounded([(U(.290), .566), (end, .566), (nose.to(-.600), .7105), (U(.325), .7085), (U(.290), .614)], [.004, .004, .004, .008, .004]))
SLOT = Polygon([(-.1, .5695), (U(.281), .5695), (U(.281), .612), (-.1, .612)])
part = lambda a, b: LAMP.buffer(-.0055).intersection(box(a, b, .5, .8))
MAIN, INNER, CORNER = part(U(.424), U(.632)), part(0, U(.418)), part(U(.641), 3)
cap = box(-.1, end + .03, .520, .7125, 0)
c.panel('frente', 'pintura', nose, cap, [
    dict(at=line([(0, .5625), (end + .03, .5625)], .0035), mat='hueco', depth=.006, wall='hueco'),
    dict(at=line([(U(.2855), .5625), (U(.2855), .614), (U(.322), .715)], .004), mat='hueco', depth=.006, wall='hueco'),
    dict(at=SLOT, mat='hueco', depth=.050, wall='negro'),
    dict(at=LAMP, mat='negro', depth=.003, wall='negro'),
    *(dict(at=g, mat=None, wall='negro', deep=.009 if g is CORNER else .03) for g in (MAIN, INNER, CORNER))], .022, out=(-1, 0, 0), seam=True)
for z in (.583, .598):
    q = np.linspace(0, U(.283), 14)
    c.sweep('persiana', 'negro', nose(q, np.full(14, z)) + [.020, 0, 0], [(-.014, -.004), (.014, -.002), (.014, .002), (-.014, .004)], caps=False)


def bowl(g, deep, flute, back=.010):
    """Reflector behind a lens: a dish with fluting."""
    a0, b0, a1, b1 = g.bounds

    def f(u, v):
        k = np.clip(1 - ((u - (a0 + a1) / 2) / ((a1 - a0) / 2)) ** 4, 0, 1) * np.clip(1 - ((v - (b0 + b1) / 2) / ((b1 - b0) / 2)) ** 4, 0, 1)
        p, n = c.frame(nose, np.stack([u, v], -1), (-1, .2, 0))
        return p - n * (back + deep * k + flute * np.abs(np.sin(u * 230)))[..., None]
    return f


for g, deep, flute in ((MAIN, .040, .0012), (INNER, .036, .0006), (CORNER, .003, .0016)):
    c.panel('frente', 'faro', bowl(g, deep, flute, .004 if g is CORNER else .010), g, step=.010, out=(-1, 0, 0))
    c.panel('farola', 'lente', nose, g, step=.03, out=(-1, 0, 0), offset=-.001)
for y, r in ((.528, .016), (.363, .013)):
    c.lathe('frente', 'cromo', [(0, .012), (r * .8, .013), (r, .020), (r, .045)], at(nose, U(y), .637), 18, axis=0, mirror=True)
# the fluted band down the middle of the main lens
c.panel('farola', 'lente', nose, box(U(.505), U(.549), .578, .697), step=.02, out=(-1, 0, 0), offset=.0008)


def rhombus(obj, centre, right, up, half, tall, thick, deep=.004, inner=True):
    """The maker's rhombus as a folded band: each side has a ridge."""
    centre, right, up = (np.array(k, float) for k in (centre, right, up))
    right, up = unit(right), unit(up)
    out = -np.cross(right, up)
    corner = np.array([(0, tall), (half, 0), (0, -tall), (-half, 0)])
    rows = []
    for k, d in ((1, 0), (1 - thick * .5, deep), (1 - thick, 0)):
        q = np.concatenate([along([a, b], count=5)[:-1] for a, b in zip(corner * k, np.roll(corner, -1, 0) * k)])
        rows.append(centre + q[:, :1] * right + q[:, 1:] * up + d * out)
    n = len(rows[0])
    i = np.arange(n)
    j = np.roll(i, -1)
    v = np.concatenate(rows)
    f = np.concatenate([np.r_[np.c_[i + a * n, j + a * n, j + (a + 1) * n], np.c_[i + a * n, j + (a + 1) * n, i + (a + 1) * n]] for a in range(2)])
    g = np.cross(v[f][:, 1] - v[f][:, 0], v[f][:, 2] - v[f][:, 0])
    f[(g @ out) < 0] = f[(g @ out) < 0][:, ::-1]
    c.solid(obj, 'cromo', v, f, 20, False)


p = at(nose, 0, .664)
for k in (1., .55):
    rhombus('rombo', p + [-.002, 0, 0], (0, 1, 0), (.08, 0, 1), .0235 * k, .037 * k, .34)

# ---- bumpers in body colour, with a bright line over a black strip. Below the
# strip the face slopes in some twenty degrees, down to a lip that juts out of it
# but stays inside the strip, seen from any side.
# The strip stands some 40 mm clear of the lamps, at both ends of the car.
# Along the flanks it lies on the body, level with the strip of the doors.
FRONT = [(-.758, 0), (-.754, .25), (-.742, .43), (-.720, .57), (-.692, .655), (-.655, .701), (-.60, .724), (-.51, .743), (-.40, .763), (-.30, .778), (-.20, .790)]
front = run(FRONT, [(0, .222, -.145), (.02, .204, -.085), (.04, .202, -.034), (.052, .210, -.027), (.093, .250, -.036), (.112, .260, -.068), (.122, .272, -.071), (.20, .362, -.043), (.27, .441, -.017), (.297, .474, -.006), (.300, .477, .003), (.355, .530, .003), (.358, .5325, -.001), (.372, .541, -.003), (.385, .547, -.010), (.40, .550, -.028), (.47, .554, -.105)], (.04, .297))
REAR = [(3.277, 0), (3.274, .30), (3.266, .52), (3.248, .655), (3.216, .732), (3.160, .776), (3.06, .794), (2.95, .797), (2.80, .798), (2.70, .799)]
rear = run(REAR, [(0, .372, -.155), (.02, .352, -.090), (.04, .348, -.038), (.052, .356, -.030), (.110, .412, -.040), (.130, .423, -.070), (.142, .435, -.073), (.24, .535, -.032), (.285, .578, -.011), (.300, .5925, -.006), (.303, .595, .004), (.352, .644, .004), (.355, .647, 0), (.368, .660, -.003), (.382, .672, -.012), (.40, .679, -.032), (.46, .685, -.090)], (.04, .300))


def moulded(f, strip, cuts, edge, name='bumper'):
    lo, hi = strip
    grid = np.linspace(f.low, f.high, 40)
    outline = np.r_[[[0, f.low]], np.c_[[edge(b) for b in grid], grid], [[0, f.high]]]
    out = (-1, 0, 0) if f is front else (1, 0, 0)
    c.panel(name, 'pintura', f, outline, [dict(at=box(-.1, 3, lo, hi), mat='negro'), dict(at=box(-.1, 3, hi, hi + .0065), mat='cromo'), *cuts], .026, out=out, seam=True,
            folds=[np.array([(0, v), (3, v)]) for v in FOLDS[f is front]])


FOLDS = {True: (.04, .052, .093, .112, .297, .300, .355, .358, .372, .385, .40), False: (.04, .052, .110, .130, .300, .303, .352, .355, .368, .382, .40)}
ZA = .287
ARCH = {0: (.324, .342), BASE: (.306, .280)}


def wheel_edge(f, x0, sense):
    """The u where the bumper meets the wheel arch."""
    u = np.linspace(.6, f.end, 700)

    def g(b):
        p = f(u, np.full(700, b))
        RA, RB = ARCH[x0]
        z = np.clip((p[:, 2] - ZA) / RB, 0, .97)
        lim = x0 + sense * RA * (1 - z ** 2.2) ** (1 / 2.2)
        i = np.argmax((p[:, 0] - lim) * sense < 0)
        return u[i] if ((p[:, 0] - lim) * sense < 0).any() else u[-1]
    return g


V = front.at
mouth = Polygon(rounded([(-.1, .128), (V(.555), .128), (V(.605), .190), (-.1, .190)], [0, .008, .008, 0]))
step_ = Polygon(rounded([(-.1, .188), (V(.165), .188), (V(.165), .292), (-.1, .292)], 0))
moulded(front, (.300, .355), [dict(at=mouth, mat='hueco', depth=.050, wall='pintura')], wheel_edge(front, 0, -1))
# the wing goes on down behind the shelf of the bumper
x = np.linspace(-.585, -.262, 14)
e = side(x, np.interp(x, [-.585, -.43, -.262], [.575, .585, .600]))
c.sheet('casco', 'pintura', [e, e * [1, 1, 0] + [0, -.004, .50]], (0, 1, 0))
# four slats and a few posts across the mouth, in white like the bumper
for b, mat in ((.149, 'pintura'), (.170, 'pintura')):
    q = np.linspace(0, V(.575), 30)
    c.sweep('persiana', mat, front(q, np.full(30, b)) + [.018, 0, 0], [(-.012, -.0035), (.012, -.0025), (.012, .0025), (-.012, .0035)], caps=False)
for y in (.10, .20, .30, .40, .49):
    p = at(front, V(y), .159)
    c.box('persiana', 'pintura', p + [.026, 0, 0], (.030, .008, .056), .001, cells=1)
# the plinth for the plate
c.box('bumper', 'pintura', at(front, 0, .245) + [.010, 0, 0], (.030, .34, .070), .004, cells=(1, 2, 1), mirror=False)

W = rear.at
moulded(rear, (.303, .352), [], wheel_edge(rear, BASE, 1))
# the notch of the exhaust and the tow eye beside it, on the left
notch = Polygon(rounded([(W(.475), .010), (W(.592), .010), (W(.585), .150), (W(.487), .150)], [0, 0, .035, .035]))
c.panel('gancho', 'hueco', rear, notch, step=.02, out=(1, 0, 0), mirror=False, offset=.0035)
# tow eye beside the exhaust, on the left
p = at(rear, W(.375), .085)
c.lathe('gancho', 'hueco', [(0, .003), (.026, .003), (.028, -.006)], p, 18, axis=0)
a = np.linspace(-.3, np.pi + .3, 15)
c.rod('gancho', 'cromo', p + np.c_[.012 + .016 * np.sin(a), 0 * a, .020 * np.cos(a) - .008], .0045, 8, mirror=False)

# ---- white panel between the lamps' foot and the shelf of the bumper
TAIL = [(3.236, 0), (3.235, .30), (3.230, .52), (3.221, .655), (3.213, .722), (3.196, .766), (3.163, .788), (3.12, .796), (3.07, .802)]
tail = run(TAIL, flat([(.66, .011), (.71, .008), (.80, 0), (.90, -.008)]))
Y = tail.at
wrap_ = tail.to(3.118)
RED, SMOKE = (.722, .793), (.799, .872)
LIGHT = Polygon(rounded([(Y(.196), .713), (wrap_, .713), (wrap_, .881), (Y(.196), .881)], .006))
cuts = [dict(at=LIGHT, mat='negro', depth=0)]
u = [Y(.203), Y(.425), Y(.436), wrap_ - .006]
for (a, b), (z0, z1), mat in (((u[0], u[1]), RED, 'stop'), ((u[2], u[3]), RED, 'stop'), ((u[0], u[1]), SMOKE, 'ahumado'), ((u[2], u[3]), SMOKE, 'ahumado')):
    cuts.append(dict(at=box(a, b, z0, z1, .003), mat=mat, depth=-.0025, wall='negro'))
# each block has a plain square that shines more than its neighbours
cuts += [dict(at=box(Y(.302), Y(.36), RED[0], RED[1]), mat='adorno_rojo', depth=-.0025), dict(at=box(Y(.545), Y(.625), RED[0], RED[1]), mat='adorno_rojo', depth=-.0025),
         dict(at=box(Y(.210), Y(.418), .806, .866, .004), mat='ambar', depth=-.0025), dict(at=box(Y(.445), Y(.60), .806, .866, .004), mat='ambar', depth=-.0025)]
c.panel('cola', 'negro', tail, LIGHT, cuts, .016, out=(1, 0, 0))
# back of the lamps, and the dark field where the plate goes
c.panel('cola', 'negro', tail, box(-.1, Y(.200), .700, .884), step=.05, out=(1, 0, 0), offset=-.0005, seam=True)
c.panel('cola', 'pintura', tail, box(-.1, wrap_, .655, .7125), step=.03, out=(1, 0, 0), seam=True)
c.box('cola', 'negro', (3.238, 0, .884), (.026, .36, .012), .003, cells=1, mirror=False)
for y in (-.05, .05):
    c.box('cola', 'reversa', (3.238, y, .8775), (.014, .050, .004), .001, cells=1, mirror=False)

# ---- spoiler: a lip across the boot lid with a thick, rounded edge
ys = np.r_[np.linspace(0, .66, 14), .70, .727, .742]
lip = np.stack([np.interp(ys, [0, .5, .70, .742], [3.262, 3.256, 3.236, 3.205]), ys, np.interp(ys, [0, .7, .742], [.992, .988, .976])], 1)
prof = np.array([(0, .000), (.004, -.012), (.000, -.040), (-.010, -.050), (-.030, -.052), (-.060, -.036), (-.215, -.022), (-.215, -.016), (-.10, .006), (-.030, .013), (-.010, .010)])
q = along(prof[np.r_[0:len(prof), 0]], count=34)[:-1]
c.sheet('spoiler', 'pintura', np.stack([np.c_[a[0] + q[:, 0], np.full(len(q), a[1]), a[2] + q[:, 1] * (1 if k < len(lip) - 1 else .72)] for k, a in enumerate(lip)]), None, True, None, True)
c.solid('spoiler', 'pintura', np.r_[np.c_[lip[-1][0] + q[:, 0], np.full(len(q), .742), lip[-1][2] + q[:, 1] * .72], [[lip[-1][0] - .09, .742, lip[-1][2] - .012]]], [[i, (i + 1) % len(q), len(q)] for i in range(len(q))])

# ---- badges
x = lambda z: 3.226 - .06 * (z - .90)
c.letters('letrero', 'negro', 'RENAULT 9', (3.2300, .520, .911), .031, (0, -1, 0), (-.06, 0, 1), .004, 1.22, .12)
c.letters('letrero', 'cromo', 'RENAULT 9', (3.2325, .520, .911), .029, (0, -1, 0), (-.06, 0, 1), .004, 1.28, .025)
c.letters('letrero', 'negro', 'MAXIMO', (3.2275, -.600, .908), .026, (0, -1, .05), (.02, -.28, 1), .004, .95, .14)
c.letters('letrero', 'cromo', 'MAXIMO', (3.2300, -.600, .908), .024, (0, -1, .05), (.02, -.28, 1), .003, 1.0, .02)

# ---- side strip, black with a bright line, in the pieces of the doors
level = lambda x: .5060 + (np.asarray(x) + .30) * .0383
for a, b in ((.292, .478), (.492, 1.381), (1.396, 2.296), (2.312, 2.735)):
    x = np.linspace(a, b, max(3, int((b - a) / .08)))
    e = side(x, level(x)) + [0, .001, 0]
    e[:, 1] = np.where(x < .47, np.fmax(e[:, 1], wing(np.minimum(x, .40), level(x)) + .001), e[:, 1])
    e[:, 1] = np.convolve(np.pad(e[:, 1], 1, 'edge'), [.25, .5, .25], 'valid')
    c.sweep('moldura', 'negro', e, [(.010, -.026), (-.008, -.026), (-.0125, -.021), (-.0125, .021), (-.008, .026), (.010, .026)][::1], caps=True)
    c.sweep('moldura', 'cromo', e + [0, .0125, -.002], [(.002, -.0025), (-.0012, -.0025), (-.0012, .0025), (.002, .0025)], caps=True)

# fine paint behind the strip: packing drops the large faces that it nearly hides
x = np.linspace(.345, 2.14, 91)
c.sheet('casco', 'pintura', [side(x, level(x) + d) + [0, .0007, 0] for d in np.linspace(-.075, .035, 8)], (0, 1, 0))
x = np.linspace(2.14, 2.24, 6)
c.sheet('casco', 'pintura', [side(x, level(x) + d) + [0, .0007, 0] for d in np.linspace(-.047, .035, 6)], (0, 1, 0))

# the one line where the doors meet, up the middle of the pillar
slit = spline([(1.394, .416), (1.388, .557), (1.3855, .620), (1.3815, .760), (1.3835, .790), (1.392, .824), (1.407, .864), (1.425, .935), (1.472, 1.143), (1.506, 1.295)], .02)
c.panel('junta', 'hueco', side, Polygon(np.r_[slit - [.0019, 0], (slit + [.0019, 0])[::-1]]), step=.02, out=(0, 1, 0), offset=.0020)

# fuel flap with its lock, on the right only
right = lambda a, b: side(a, b) * [1, -1, 1]
flap = Polygon(rounded([(2.835, .690), (2.965, .690), (2.965, .818), (2.835, .818)], .010))
c.panel('tapa gasolina', 'hueco', right, flap.buffer(.0018).difference(flap.buffer(-.0018)), step=.03, out=(0, -1, 0), mirror=False, offset=.0008)
c.lathe('tapa gasolina', 'negro', [(0, .003), (.010, .003), (.012, -.002)], side(2.90, .762) * [1, -1, 1], 14)

# ---- skirts from arch to arch. The doors come down to them, with a dark slit in
# between, and the lower edge drops a little at both ends
hem = lambda x: np.interp(x, [.30, .560, 1.344, 1.447, 2.17], [.3725, .381, .4115, .4155, .4400]) + .014
sill = lambda x: .322 + (np.asarray(x) - .33) * .0275
drop = lambda x: .020 * (np.clip(1 - (x - .324) / .30, 0, 1) ** 2 + np.clip(1 - (2.177 - x) / .30, 0, 1) ** 2)
foot = lambda x: sill(x) - .104 - drop(x)
edge_ = lambda x0, z: ARCH[x0][0] * (1 - np.clip((z - ZA) / ARCH[x0][1], 0, .97) ** 2.2) ** (1 / 2.2) + .002
xs = np.linspace(.324, 2.177, 60)
grid = np.linspace(.42, 2.08, 40)
low = side(grid, hem(grid))[:, 1]
low = np.convolve(np.pad(low, 3, 'edge'), np.ones(7) / 7, 'valid')
ref = low - .12 * (hem(grid) - sill(grid))


def door(x, z):
    """The flank, carried on below the shell, which ends too high."""
    x, z = np.broadcast_arrays(np.asarray(x, float), np.asarray(z, float))
    y = np.interp(x, grid, low) - .12 * (hem(x) - z)
    up = z > hem(x)
    if up.any():
        y = y.copy()
        y[up] = side(x[up], z[up])[:, 1]
    return np.stack([x, y, z], -1)


t = np.linspace(0, 1, 50)
rows = []
for k in np.linspace(0, 1, 9):
    a, b = (edge_(e, np.array([.50 - k * .18]))[0] + .030 for e in (0, BASE))
    x = a + t * (BASE - b - a)
    top = np.interp(x, [.36, .56, 2.0, 2.17], [.46, .47, .485, .50])
    rows.append(door(x, top + (sill(x) - .012 - top) * k) + [0, .0006, 0])
c.sheet('casco', 'pintura', rows, (0, 1, 0))
for line_ in ([(.5085, .530), (.5107, .5234), (.5568, .378), (.5690, .330)], [(1.3895, .530), (1.394, .416), (1.396, .352)]):
    q = spline(line_, .02)
    c.panel('junta', 'hueco', door, Polygon(np.r_[q - [.0019, 0], (q + [.0019, 0])[::-1]]), step=.02, out=(0, 1, 0), offset=.0022)
rows = []
for k, d in ((1, -.030), (1, .004), (.985, .0085), (.94, .011), (.60, .022), (.20, .040), (.08, .043), (0, .041), (0, -.035), (1, -.035)):
    z = foot(xs) + (sill(xs) - foot(xs)) * k
    x0, x1 = edge_(0, z[0]), BASE - edge_(BASE, z[-1])
    x = x0 + (xs - xs[0]) / (xs[-1] - xs[0]) * (x1 - x0)
    rows.append(np.c_[x, np.interp(x, grid, ref) + d, z])
rows = np.array(rows)
m = len(xs)
i = np.arange(m - 1)
c.sheet('faldon', 'pintura', rows[1:8], (0, 1, 0))
for a, b in ((rows[0], rows[1]), (rows[7], rows[8]), (rows[8], rows[9])):
    c.solid('faldon', 'pintura', np.r_[a, b], np.r_[np.c_[i, i + m, i + m + 1], np.c_[i, i + m + 1, i + 1]], 40)
for k in (0, -1):
    r = rows[:, k]
    c.solid('faldon', 'pintura', np.r_[r, [r.mean(0) - [0, .02, 0]]], [[i, (i + 1) % len(r), len(r)] for i in range(len(r))])
x = np.linspace(.40, 2.10, 40)
e = door(x, sill(x) + .006) + [0, .0020, 0]
c.sheet('junta', 'hueco', [e - [0, 0, .006], e, e + [0, 0, .0005]], (0, 1, 0))

# ---- bar and small pane of the rear doors, slots of the bonnet, antenna
for s0, s1 in (((2.026, 1.320), (2.040, .965)),):
    q = along([s0, s1], count=9)
    p = np.stack([q[:, 0], np.interp(q[:, 1], [.93, 1.33], [.783, .598]), q[:, 1]], 1)
    c.sweep('divisor', 'negro', p, [(-.009, -.006), (.009, -.006), (.009, .008), (-.009, .008)], up=(0, .9, .45))
hood_z = lambda x, y: cast(np.array([[x, y]]), 2)[0]
# the shell has its louvres against the windscreen: cover them, and draw the two
# slots where they belong, a hand's breadth ahead of the glass
flap = lambda a, b: np.stack([np.asarray(a, float) + 0 * b, b + 0 * np.asarray(a, float), np.interp(a, [.24, .27, .374], [.9255, .9280, .9431]) - .024 * np.clip(b - .28, 0, 1)], -1)
c.panel('casco', 'pintura', flap, box(.262, .3735, .112, .388), step=.03, out=(0, 0, 1), offset=.0008)
slot = Polygon(rounded([(.266, .105), (.302, .105), (.302, .372), (.266, .372)], .006))
c.panel('rejilla', 'hueco', flap, slot, step=.03, out=(0, 0, 1), offset=.0016)
for a in (.275, .284, .293):
    c.panel('rejilla', 'negro', flap, box(a - .0014, a + .0014, .112, .365), step=.05, out=(0, 0, 1), offset=.0026)
c.lathe('antena', 'negro', [(0, .022), (.010, .018), (.014, .004), (.016, -.010)], (.975, 0, 1.365), 14, axis=2)
c.rod('antena', 'negro', [(.975, 0, 1.375), (1.045, 0, 1.60)], .0028, 6, mirror=False)

# ---- windscreen and rear screen, drawn from the very edges of the body so that
# they end flush with the roof and the pillars, under a black rubber
def screen(obj, foot, rows, heights, sense, rubber):
    tri = shell.reshape(-1, 3)

    def cut(axis, value, good):
        d = shell[:, :, axis] - value
        out = []
        for i, j in ((0, 1), (1, 2), (2, 0)):
            k = d[:, i] * d[:, j] < 0
            t = (d[k, i] / (d[k, i] - d[k, j]))[:, None]
            out.append(shell[k, i] + (shell[k, j] - shell[k, i]) * t)
        q = np.concatenate(out)
        q = q[good(q)]
        return q[np.argmin(q @ sense)]
    top = np.array([cut(1, y, lambda q: (q[:, 2] > 1.25)) for y in rows])
    post = np.array([cut(2, z, lambda q: (q[:, 1] > .5) & ((q[:, 0] < 1.05) if sense[0] > 0 else (q[:, 0] > 2.2) & (q[:, 0] < 2.80))) for z in heights])
    foot = np.array(foot, float)
    corner = post[-1]
    top = np.r_[top[top[:, 1] < corner[1] - .02], [corner]]
    side_ = np.r_[[foot[-1]], post]
    chord = lambda p: (lambda k: (k - k[0]) / (k[-1] - k[0]))(np.r_[0, np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))])
    A = [curve(*zip(foot[:, 1] / foot[-1, 1], foot[:, i])) for i in range(3)]
    B = [curve(*zip(top[:, 1] / corner[1], top[:, i])) for i in range(3)]
    C = [curve(*zip(chord(side_), side_[:, i])) for i in range(3)]

    def f(a, b):
        a, b = np.broadcast_arrays(np.asarray(a, float), np.asarray(b, float))
        k, t = np.abs(a) / .7, b / .6
        out = [(1 - t) * A[i](k) + t * B[i](k) + k ** 2 * (C[i](t) - (1 - t) * foot[-1, i] - t * corner[i]) for i in range(3)]
        out[1] = out[1] * np.where(a < 0, -1, 1)
        return np.stack(out, -1)
    out = -np.array(sense, float)
    w = h = rubber
    whole, hole = box(0, .6975, 0, .5975), Polygon(rounded([(-.2, h), (.7 - w * 1.15, h), (.7 - w * 1.35, .6 - h), (-.2, .6 - h)], [0, .03, .03, 0]))
    c.panel(obj, 'vidrio', f, whole, step=.04, out=out, seam=True, offset=-.0015)
    c.panel('caucho', 'negro', f, whole.difference(hole), step=.025, out=out, seam=True, offset=.0008)
    # and the rubber goes in to the flange behind
    n = np.linspace(0, 1, 30)
    edge = np.r_[f(n * .69, 0 * n + .006), f(0 * n + .69, .006 + n * .585), f(n[::-1] * .69, 0 * n + .591)]
    c.sheet('caucho', 'negro', [edge + out * .0008, edge - unit(out) * .030], None)


screen('parabrisas', [(.369, 0, .926), (.374, .3, .926), (.386, .5, .927), (.43, .65, .928), (.471, .764, .930)], (.003, .15, .3, .42, .5, .55), (1.0, 1.05, 1.1, 1.15, 1.2, 1.25, 1.30), np.array([.62, 0, -.78]), .024)
screen('vidrio porton', [(2.754, 0, 1.043), (2.741, .3, 1.039), (2.725, .5, 1.032), (2.716, .6, 1.026), (2.700, .716, 1.022)], (.003, .15, .3, .42, .5, .54), (1.05, 1.1, 1.15, 1.2, 1.25, 1.30), np.array([-.62, 0, -.78]), .024)

# ---- round lips over the coarse openings of the shell
for x0, (a, b) in ARCH.items():
    t = np.radians(np.linspace(28 if x0 else 4, 172 if x0 else 150, 61))[::-1]
    ring = lambda k: np.c_[x0 + a * k * np.sign(np.cos(t)) * np.abs(np.cos(t)) ** (2 / 2.2), ZA + b * k * np.sin(t) ** (2 / 2.2)]
    o = ring(1.34)
    y = side(o[:, 0], np.maximum(o[:, 1], .425))[:, 1]
    good = y > .70
    y = np.interp(np.arange(61), np.arange(61)[good], y[good])
    y = np.convolve(np.pad(y, 3, 'edge'), np.ones(7) / 7, 'valid')

    def put(k, d):
        # never behind the edge of the shell, which flares here and there
        q = ring(k)
        own = cast(q, 1)
        w = np.fmax(y, np.where(own > .70, own, np.nan))
        n = 11 if x0 else 2
        for _ in range(2):
            w = np.convolve(np.pad(w, n, 'edge'), np.ones(2 * n + 1) / (2 * n + 1), 'valid')
        w += .003 if x0 else .002
        w = np.where((q[:, 0] > 2.71) & (q[:, 1] < .585), np.minimum(w, .735), w)
        return np.c_[q[:, 0], w + d, q[:, 1]]
    if not x0:
        plain = lambda k, d: np.c_[ring(k)[:, 0], wing(*ring(k).T) + d, ring(k)[:, 1]]
        c.sheet('labio', 'pintura', [plain(1.34, -.003), plain(1.26, .0006), plain(1.15, .0008), plain(1.075, .0012), plain(1.045, .0030), plain(1.02, .0045), plain(1.0, .0035)], (0, 1, 0))
        c.sheet('labio', 'pintura', [plain(1.0, .0035), plain(.995, -.004), plain(1.0, -.030)], None)
        continue
    near = put(1.08, .0065)
    slim = lambda k, d: np.c_[ring(k)[:, 0], near[:, 1] - .0065 + d, ring(k)[:, 1]]
    c.sheet('labio', 'pintura', [put(1.34, -.005), put(1.26, .0015), put(1.15, .005), near, slim(1.02, .0065), slim(1.0, .003)], (0, 1, 0))
    c.sheet('labio', 'pintura', [slim(1.0, .003), slim(.995, -.006), slim(1.0, -.030)], None)

# ---- wheel houses, underbody
for x0, a, b in ((0, .345, .372), (BASE, .335, .305)):
    q = arch(x0, ZA, a, b, 25, 2.1)
    q = np.r_[[[q[0, 0], .30 if x0 else .22]], q, [[q[-1, 0], .37 if x0 else .24]]]
    out = np.where(q[:, 1] > .30, .752, .735)
    e = np.c_[q[:, 0], out, q[:, 1]]
    d = e * [1, 0, 1] + [0, .50, 0]
    c.sheet('guardabarro', 'chasis', [e, d], None)
    c.sheet('guardabarro', 'chasis', [d, np.repeat([[x0, .50, .24]], len(d), 0)], None)
c.solid('piso', 'chasis', [[-.70, .56, .29], [-.34, .70, .27], [-.34, .50, .26], [.34, .50, .23], [.34, .74, .245], [2.15, .74, .29], [2.15, .50, .28], [2.82, .50, .36], [2.82, .72, .39], [3.16, .68, .41],
                            [-.72, 0, .27], [-.34, 0, .24], [.34, 0, .215], [2.15, 0, .26], [2.82, 0, .35], [3.17, 0, .40]],
        [[0, 1, 11], [0, 11, 10], [1, 2, 11], [2, 3, 12], [2, 12, 11], [3, 4, 12], [4, 5, 13], [4, 13, 12], [5, 6, 13], [6, 7, 14], [6, 14, 13], [7, 8, 14], [8, 9, 15], [8, 15, 14]])
c.box('radiador', 'hueco', (-.590, 0, .415), (.02, 1.12, .33), .004, cells=1, mirror=False)


# ---- wheel: 175/70 R13 under the wide silver cap that Pipe calls "starfish"
def wheel(x0, y0):
    R, at_ = .2875, (x0, y0, .2875)
    tyre = [(.166, -.060), (.172, -.070), (.198, -.0840), (.226, -.0875), (.252, -.0835), (.274, -.072), (.283, -.060)]
    for g in (-.037, -.0125, .0125, .037):
        tyre += [(R, g - .006), (.2805, g - .003), (.2805, g + .003), (R, g + .006)]
    tyre += [(.283, .060), (.274, .072), (.252, .0835), (.226, .0875), (.198, .0840), (.172, .070), (.166, .060)]
    c.lathe('rueda', 'llanta', tyre, at_, 56, 32, mirror=True)
    c.lathe('rueda', 'chasis', [(0, -.02), (.150, -.02), (.160, -.062), (.168, -.060)], at_, 40, 40, mirror=True)
    # the cap: a deep silver dish with a five-armed plate standing over it. Each
    # arm is square at the end, steep on one flank and long on the other.
    c.lathe('rueda', 'rin', [(0, .044), (.105, .044), (.125, .048), (.150, .060), (.166, .0735), (.173, .0765), (.179, .074), (.1815, .066), (.179, .050)], at_, 60, 40, mirror=True)
    arm = [(-4, .134), (0, .158), (3, .1605), (11, .163), (19, .1605), (23, .156), (34, .143), (45, .133), (56, .131), (64, .132)]
    q = np.array([(r, np.radians(d + k * 72 + 101)) for k in range(5) for d, r in arm])
    star = Polygon(rounded(np.c_[q[:, 0] * np.cos(q[:, 1]), q[:, 0] * np.sin(q[:, 1])], .012))
    prof = curve((0, .0750), (.056, .0755), (.075, .0762), (.120, .0765), (.150, .0755), (.170, .074))
    disc = lambda a, b: np.stack([x0 + a, y0 + prof(np.hypot(a, b)), R + b], -1)
    t = np.linspace(0, 2 * np.pi, 41)[:-1]
    ring = np.c_[np.cos(t), np.sin(t)]
    spot = lambda r, d: np.array([np.cos(np.radians(d)), np.sin(np.radians(d))]) * r
    cuts = [dict(at=ring[::5] * .0018 + spot(.0735, 30 * k), mat='hueco', depth=.0004) for k in range(12)]
    cuts.append(dict(at=ring * .054, mat=None))
    # the boss: a round hollow with a low button in it
    c.lathe('rueda', 'rin', [(0, .0640), (.022, .0640), (.027, .0620), (.031, .0585), (.036, .0585), (.047, .0720), (.051, .0748), (.054, .0755)], at_, 40, 40, mirror=True)
    cuts.append(dict(at=ring * .0145 + spot(.136, 111 - 72 * 2), mat='hueco', depth=.016, wall='rin'))
    c.panel('rueda', 'rin', disc, star, [*cuts, dict(at=star.buffer(-.0002), mat='rin', depth=0, wall='rin', deep=.024)][::-1], .016)


wheel(0, .700)
wheel(BASE, .688)

if '--sin-cabina' not in sys.argv:
    from renault9_cabina import cabin
    cabin(c, rhombus)

G = lambda *rgb, **k: dict(rgb=rgb, **k)
COLOURS = dict(pintura=G(236, 235, 229, rough=.3), vidrio=G(28, 38, 40, rough=.05, alpha=.3), lente=G(235, 240, 242, rough=.05, alpha=.2), negro=G(26, 27, 29, rough=.5), negro_claro=G(66, 67, 70, rough=.5),
               hueco=G(8, 8, 9, rough=.9), cromo=G(208, 210, 213, rough=.15, metal=1), faro=G(222, 226, 229, rough=.2, metal=.6), stop=G(160, 14, 18, rough=.2), adorno_rojo=G(214, 22, 26, rough=.2), ambar=G(96, 62, 54, rough=.2),
               ahumado=G(44, 30, 32, rough=.2), reversa=G(228, 230, 230, rough=.2), espejo=G(190, 200, 206, rough=.04, metal=1), llanta=G(27, 27, 28, rough=.9), rin=G(184, 187, 190, rough=.4, metal=.4), chasis=G(22, 22, 23, rough=.95),
               escape=G(110, 106, 102, rough=.6, metal=.5), dash=G(47, 49, 49, rough=.75), panel=G(56, 58, 58, rough=.75), tela=G(98, 100, 102, rough=.95), vinilo=G(44, 45, 46, rough=.6), alfombra=G(38, 38, 40, rough=1),
               pantalla=G(12, 12, 13, rough=.35), lamina=G(84, 120, 104, rough=.3), direccional=G(222, 106, 14, rough=.2), techo_int=G(150, 147, 138, rough=.95), gris=G(120, 123, 124, rough=.7), filete=G(176, 178, 178, rough=.4), azul=G(60, 90, 150, rough=.4))


def slim_pillar(v):
    """The pillar between the doors is thin: from 104 to 60 mm, about the line
    where they meet. The openings on both sides grow by that much."""
    u = v[:, 0] - np.interp(v[:, 2], slit[:, 1], slit[:, 0])
    k = np.abs(u)
    new = np.sign(u) * np.interp(k, [0, .052, .40], [0, .030, .40])
    some = np.clip((v[:, 2] - .895) / .035, 0, 1) * (np.abs(v[:, 1]) > .5) * (k < .40)
    return v + ((new - u) * some)[:, None] * [1, 0, 0]


for (name, _), parts in c.pieces.items():
    if name.startswith(('silla', 'banca', 'timon', 'volante')):
        continue
    for i, (v, n, f, uv) in enumerate(parts):
        parts[i] = slim_pillar(v), n, f, uv
for parts in c.pieces.values():
    for i, (v, n, f, uv) in enumerate(parts):
        parts[i] = v, n, f[~(np.abs(v[f][:, :, 1]) < 1e-6).all(1)], uv
c.save(sys.argv[2], {**COLOURS})
total = c.count()
print(sum(total.values()), 'triangles')
b = np.concatenate([p[0][np.unique(p[2])] for k, q in c.pieces.items() if k[0] not in ('antena', 'espejo ext', 'espejo luna') for p in q if len(p[2])])
print('size', np.ptp(b, axis=0).round(3), 'min', b.min(0).round(3), 'max', b.max(0).round(3))
