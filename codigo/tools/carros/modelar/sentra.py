"""Nissan Sentra B13 of 1994 with the 1.6 engine: the four-door saloon, and the
two-door coupé with body-coloured bumpers, a low wing and black wheels.

usage: python3 sentra.py salida.glb [--coupe]

Overall sizes: 4325 long, 1666 wide, 1375 high, 2430 between axles. The lengths
follow a side photograph, corrected for its perspective. The coupé follows
photographs of the car that it portrays. The cabin is in sentra_cabina.py.
"""
import sys

import numpy as np
from shapely.geometry import Polygon
from shapely.geometry import LineString
from shapely.ops import unary_union

from malla import Car, along, arch, curve, line, rounded, spline, unit

COUPE = '--coupe' in sys.argv
BASE, S = 2.430, .03
BUMPER = 'pintura' if COUPE else 'plastico'
c = Car()
F = c.frame
fl = lambda f, u, v: f(np.array([float(u)]), np.array([float(v)]))[0]
step = lambda t: np.clip(t, 0, 1) ** 2 * (3 - 2 * np.clip(t, 0, 1))
box = lambda y0, y1, z0, z1, r=0.: rounded([(y0, z0), (y1, z0), (y1, z1), (y0, z1)], r)

# ---- flanks: one pressed line from the lamps to the tail. The doors swell below
# it and lean in above it. The line, the sills of the windows and the bumpers
# rise towards the tail. Heights come from four photographs solved together.
LINE = .757
# the shoulder: a narrow ledge under the windows, in line with the edges of bonnet and boot
SHOULDER = .885
section = curve((.18, .706), (.25, .741), (.31, .766), (.40, .7955), (.50, .8160), (.58, .8245), (.65, .8262), (.70, .8238), (LINE - .006, .8175), (LINE, .8110), (.80, .8000), (.85, .7862), (.872, .7788), (SHOULDER, .7745), (.891, .7690), (.897, .7615), (.902, .7565), (.95, .7340), (1.1, .660), (1.25, .586), (1.34, .543), (1.40, .512))
# the pressed line dies out ahead of the front wheel
smooth = curve((.60, .8250), (.70, .8238), (.757, .8145), (.80, .8000), (.85, .7862), (.86, .7830))
plan = curve((-.80, -.125), (-.72, -.088), (-.64, -.060), (-.5, -.034), (-.3, -.015), (0, -.004), (.5, 0), (2.2, 0), (2.5, -.006), (2.8, -.019), (3.0, -.034), (3.2, -.057), (3.3, -.076), (3.4, -.110))
RA, RB, ZA, SQ = .352, .345, .288, 2.4
climb = curve((-.70, -.066), (-.5, -.059), (0, -.043), (.42, -.028), (1.0, -.015), (1.6, .001), (2.25, .024), (2.8, .036), (3.25, .042))
part = curve((.20, 0), (.34, .12), (.52, .80), (.60, 1), (.92, 1), (1.08, .55), (1.30, 0), (1.40, 0))
lift = lambda x, z: z + climb(x) * part(z)


def rise(points):
    """Carry an outline drawn on a level car to the slope of the flank."""
    p = np.array(points, float)
    return np.c_[p[:, 0], lift(p[:, 0], p[:, 1])]


def side(x, z):
    x, z = np.broadcast_arrays(np.asarray(x, float), np.asarray(z, float))
    flat = z - climb(x) * part(z - climb(x) * part(z))
    y = section(flat)
    y = y + (np.where((flat > .60) & (flat < .86), smooth(flat), y) - y) * np.maximum(step((-.44 - x) / .12), step((x - 3.14) / .08)) + plan(x)
    for x0 in (0, BASE):
        r = (np.abs((x - x0) / RA) ** SQ + np.abs((z - ZA) / RB) ** SQ) ** (1 / SQ)
        y = y + .0125 * step((1.215 - r) / .165) * step((z - .20) / .10)
    return np.stack([x, y, z], -1)


# ---- nose, bonnet, roof, boot and tail
bow = curve((0, 0), (.2, .003), (.36, .011), (.5, .027), (.60, .046), (.68, .072), (.72, .091), (.75, .113), (.78, .145))
lean = curve((.46, -.816), (.55, -.814), (.61, -.808), (.655, -.798), (.680, -.788), (.696, -.776), (.725, -.742))


def nose(y, z):
    return np.stack([lean(z) + bow(np.abs(y)), y, z], -1)


crest = curve((-.70, .682), (-.66, .699), (-.56, .735), (-.45, .764), (-.25, .800), (0, .828), (.25, float(lift(.25, SHOULDER))), (.48, float(lift(.48, SHOULDER))))
hood_mid = curve((-.805, .684), (-.775, .710), (-.70, .748), (-.58, .789), (-.45, .824), (-.30, .851), (-.13, .879), (.1, .911), (.35, .943), (.50, .959))


def hood(x, y):
    ye = side(x, crest(x))[..., 1] - .016
    lo, hi = np.minimum(crest(x) + .014, hood_mid(x) - .002), hood_mid(x)
    return np.stack([x, y, hi - (hi - lo) * np.abs(y / ye) ** 2.8], -1)


roof_mid = curve((.98, 1.335), (1.08, 1.354), (1.25, 1.368), (1.55, 1.376), (1.85, 1.373), (2.10, 1.361), (2.24, 1.347), (2.32, 1.335))
rail = curve((1.0, 1.306), (1.1, 1.324), (1.3, 1.332), (1.6, 1.335), (1.95, 1.331), (2.12, 1.321), (2.20, 1.308), (2.28, 1.284))


def roof(x, y):
    ye = side(x, rail(x))[..., 1] - .018
    lo, hi = rail(x) + .012, roof_mid(x)
    return np.stack([x, y, hi - (hi - lo) * np.abs(y / ye) ** 2.7], -1)


crest_r = curve((2.64, float(lift(2.64, SHOULDER))), (2.70, float(lift(2.70, SHOULDER))), (3.0, .919), (3.2, .915), (3.30, .905), (3.36, .888))
deck_mid = curve((2.76, .980), (2.86, .978), (3.05, .972), (3.20, .963), (3.30, .950), (3.36, .934), (3.42, .905))


def deck(x, y):
    ye = side(x, crest_r(x))[..., 1] - .016
    lo, hi = np.minimum(crest_r(x) + .012, deck_mid(x) - .002), deck_mid(x)
    return np.stack([x, y, hi - (hi - lo) * np.abs(y / ye) ** 3.2], -1)


tail_bow = curve((0, 0), (.2, -.003), (.4, -.013), (.55, -.030), (.64, -.050), (.70, -.074), (.74, -.102), (.80, -.162))
tail_line = curve((.50, 3.372), (.60, 3.380), (.70, 3.383), (.80, 3.380), (.86, 3.372), (.890, 3.361), (.93, 3.330))


def tail(y, z):
    return np.stack([tail_line(z) + tail_bow(np.abs(y)), y, z], -1)


def glass(bottom, top, swell, bend):
    (b0, b1, bz0, bz1, bw), (t0, t1, tz0, tz1, tw) = bottom, top

    def f(s, t):
        q = np.abs(s) ** bend
        b = np.stack([b0 + (b1 - b0) * q, s * bw, bz0 + (bz1 - bz0) * q], -1)
        a = np.stack([t0 + (t1 - t0) * q, s * tw, tz0 + (tz1 - tz0) * q], -1)
        t = np.asarray(t, float)[..., None]
        return b + (a - b) * t + np.array(swell) * (4 * t * (1 - t))
    return f


screen = glass((.325, .500, .950, .906, .728), (1.000, 1.070, 1.341, 1.312, .543), (-.010, 0, .011), 2.7)
back = glass((2.835, 2.735, .974, .946, .686), (2.268, 2.192, 1.343, 1.303, .531), (.012, 0, .012), 3.0)

patches = []


def cap(obj, ab, cb, ac, out):
    """Round off the place where three joints meet. The rows run from a to the
    joint b-c and take over its curve, and the shading follows the neighbours."""
    n, m = 14, 11
    grow = lambda q, k: np.stack([np.interp(np.linspace(0, 1, k), np.linspace(0, 1, len(q)), q[:, i]) for i in range(3)], 1)
    if np.linalg.norm(ab[0] - ac[0]) > 1e-4:
        ac = np.r_[ab[:1], ac]
    P, Q = grow(ab, n), grow(ac, n)
    s = np.linspace(0, 1, m)[:, None]
    end = grow(cb[::-1], m)
    P[-1], Q[-1] = end[0], end[-1]
    bulge = end - (end[0] + (end[-1] - end[0]) * s)
    wide = np.linalg.norm(Q - P, axis=1) / np.linalg.norm(end[-1] - end[0])
    g = np.stack([p + (q - p) * s + bulge * w for p, q, w in zip(P, Q, wide)])
    f = np.array([t for i in range(n - 1) for j in range(m - 1) for a in [i * m + j] for t in ((a, a + 1, a + m + 1), (a, a + m + 1, a + m))])
    v = g.reshape(-1, 3)
    w = np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]])
    if w.sum(0) @ np.array(out, float) < 0:
        f, w = f[:, ::-1], -w
    keep = np.linalg.norm(w, axis=1) > 1e-11
    f, w = f[keep], w[keep]
    normal = np.zeros_like(v)
    for i in range(3):
        np.add.at(normal, f[:, i], w)
    normal[:m] = normal[:m].sum(0)
    c.add(obj, 'pintura', v, unit(normal), f)
    patches.extend(c.pieces[obj, 'pintura'][-2:])


def weld():
    """Give each patch the normals of the joints that it touches."""
    from scipy.spatial import cKDTree
    own = {id(q[0]) for q in patches}
    near = [(v, n) for (_, mat), parts in c.pieces.items() if mat == 'pintura' for v, n, *_ in parts if id(v) not in own]
    V, N = np.concatenate([v for v, _ in near]), np.concatenate([n for _, n in near])
    tree = cKDTree(V)
    for v, n, *_ in patches:
        d, i = tree.query(v, k=8)
        for a in range(len(v)):
            k = [q for q, e in zip(i[a], d[a]) if e < 2e-3 and N[q] @ n[a] > .6]
            if k:
                n[a] = unit(N[k].sum(0))


# ---- outlines of the flank
nz = np.linspace(.490, .698, 22)
ny = curve((.490, .730), (.60, .730), (.665, .726), (.698, .717))(nz)
nose_edge = nose(ny, nz)
front_side = np.c_[nose_edge[:, 0] + .018, nz]
tz = np.linspace(.54, .902, 26)
ty = curve((.54, .698), (.66, .700), (.78, .696), (.86, .684), (.902, .668))(tz)
tail_edge = tail(ty, tz)
rear_side = np.c_[tail_edge[:, 0] - .034, tz]
hx = np.linspace(front_side[-1, 0], .500, 45)
hood_side = np.c_[hx, crest(hx)]
hood_side[0] = front_side[-1]
dx = np.linspace(2.690, rear_side[-1, 0], 26)
deck_side = np.c_[dx, crest_r(dx)]
deck_side[-1] = rear_side[-1]
# the front pillar keeps one width: glass, door gap and door frame run in parallel
glass_edge = screen(np.ones(24), np.linspace(.05, 1, 24))[:, [0, 2]]
pillar_a = np.r_[[hood_side[-1]], glass_edge + [.009, -.006]]
gx = np.linspace(1.085, 2.190, 50)
gutter = np.c_[gx, rail(gx)]
gutter[0] = pillar_a[-1]
pillar_d = spline(np.r_[[gutter[-1]], [(2.225, 1.282), (2.322, 1.205), (2.566, 1.004), (2.636, .944)], [deck_side[0]]], S)
FA, BA = arch(0, ZA, RA, RB, 33, SQ), arch(BASE, ZA, RA, RB, 33, SQ)
bottom = np.r_[[front_side[0]], [[-.306, .500]], FA[(FA[:, 0] > -.302)], [[.354, .300]], [[1.2, .300]], [[BASE - .354, .300]], BA[(BA[:, 0] < BASE + .278)], [[BASE + .283, .54]], [rear_side[0]]]
outline = np.r_[bottom[:-1], rear_side, deck_side[::-1][1:], pillar_d[::-1][1:], gutter[::-1][1:], pillar_a[::-1][1:], hood_side[::-1][1:], front_side[::-1][1:-1]]

# ---- doors and windows
SILL = .325
front_top = spline(np.r_[[(.520, .892)], (glass_edge + [.017, -.0115])[2:-3:3], [(1.115, 1.309), (1.20, 1.316)]], S)
door_front = np.r_[[front_top[0]], spline([(.482, .866), (.456, .82), (.446, .60), (.450, .42), (.466, .355), (.505, SILL)], S)]
if COUPE:
    WF = Polygon(rise(rounded([(.600, .908), (.80, 1.060), (.98, 1.190), (1.075, 1.268), (1.16, 1.296), (1.30, 1.300), (1.634, 1.301), (1.652, .908)], [.022, .1, .1, .06, .06, .1, .016, .024])))
    WQ = Polygon(rise(rounded([(1.762, .908), (1.738, 1.301), (2.030, 1.298), (2.150, 1.262), (2.428, .980), (2.405, .908)], [.018, .016, .09, .09, .060, .045])))
    windows = [WF, WQ]
    door_rear = spline([(1.684, 1.317), (1.700, 1.09), (1.700, .90), (1.704, .74), (1.704, .45), (1.690, .36), (1.655, SILL)], S)
    gaps = [door_front, door_rear, np.array([(.500, SILL), (1.655, SILL)]), np.r_[front_top, [(1.684, 1.317)]]]
    handles = [1.478]
    dark = []
else:
    WF = Polygon(rise(rounded([(.600, .908), (.80, 1.060), (.98, 1.190), (1.075, 1.268), (1.16, 1.296), (1.30, 1.300), (1.560, 1.301), (1.520, .908)], [.022, .1, .1, .06, .06, .1, .016, .024])))
    WR = Polygon(rise(rounded([(1.606, .908), (1.652, 1.301), (2.060, 1.298), (2.072, .908)], [.022, .016, .010, .010])))
    WQ = Polygon(rise(rounded([(2.094, .908), (2.082, 1.290), (2.135, 1.262), (2.405, .975), (2.395, .908)], [.010, .010, .05, .045, .03])))
    windows = [WF, WR, WQ]
    door_mid = np.array([(1.604, 1.318), (1.562, .93), (1.500, .78), (1.494, .70), (1.494, SILL)])
    door_mid = np.r_[[(1.606, 1.318)], spline([(1.560, .925), (1.520, .82), (1.496, .74), (1.494, .65), (1.494, SILL)], S)]
    door_rear = spline([(2.120, 1.317), (2.175, 1.282), (2.30, 1.158), (2.445, .990), (2.484, .900), (2.480, .800), (2.440, .715), (2.310, .650), (2.170, .545), (2.095, .440), (2.050, SILL)], S)
    gaps = [door_front, door_mid, door_rear, np.array([(.500, SILL), (2.050, SILL)]), np.r_[front_top, [(1.606, 1.318), (2.120, 1.317)]]]
    handles = [1.256, 2.170]
    dark = [Polygon(rise([(1.500, .900), (1.560, 1.312), (1.665, 1.312), (1.620, .900)])), WR.union(WQ).convex_hull.buffer(.004)]
rings = [Polygon(arch(x0, ZA, RA * k, RB * k, 41, SQ)).buffer(0) for x0 in (0, BASE) for k in (1.215, 1.195, 1.175, 1.15, 1.125, 1.10, 1.07, 1.035)]
# the lamps in front and behind turn the corner
H0, H1 = .571, .679
CORNER = np.array(rounded([(-.9, H0), (-.630, H0), (-.638, H1), (-.9, H1)], [0, .032, .042, 0]))
L0, L1, TRIM = .692, .812, .836
STOP = Polygon(rounded([(3.240, L0), (3.5, L0), (3.5, L1), (3.246, L1)], [.030, 0, 0, .036]))
BLACK = Polygon(rounded([(3.222, L0 - .016), (3.5, L0 - .016), (3.5, TRIM), (3.230, TRIM)], [.040, 0, 0, .056]))
cups = [rise(rounded([(a, .772), (a + .176, .776), (a + .176, .834), (a, .830)], .029)) for a in handles]
flank = [dict(at=g, mat='pintura') for g in rings]
flank += [dict(at=d, mat='negro', depth=.001, wall='negro') for d in dark]
flank += [dict(at=line(g, .0045), mat='hueco', depth=.012, wall='hueco') for g in gaps]
flank += [dict(at=w.buffer(.012), mat='negro', depth=.004, wall='negro') for w in windows]
flank += [dict(at=w, mat=None, wall='negro', deep=.014) for w in windows]
flank += [dict(at=q, mat=BUMPER, depth=.018, wall=BUMPER) for q in cups]
flank += [dict(at=Polygon(CORNER).buffer(.005), mat='negro', depth=.002, wall='negro'), dict(at=CORNER, mat='faro', depth=-.001, wall='negro')]
flank += [dict(at=BLACK, mat='negro', depth=.001, wall='negro'), dict(at=STOP, mat='stop', depth=-.001, wall='negro')]
xs = np.linspace(-.60, 3.22, 90)
c.panel('flanco', 'pintura', side, outline, flank, S, folds=[rise(np.c_[np.linspace(-.61, 3.205, 128), np.full(128, z)]) for z in (LINE - .022, LINE - .007, LINE - .0005, LINE + .014, LINE + .040, .862, SHOULDER, .891, .897)])
for w in windows:
    c.panel('vidrio puerta', 'polarizado' if COUPE else 'vidrio', side, w.buffer(.004), step=.06, offset=-.010)
for a in handles:
    z = float(lift(a + .09, .811))
    y = fl(side, a + .088, z)[1]
    c.box('manija', BUMPER, (a + .090, y - .002, z), (.156, .020, .032), .010, cells=(3, 1, 1))
c.lathe('cerradura', 'cromo', [(0, .003), (.009, .003), (.011, -.003)], fl(side, 1.405 if not COUPE else 1.605, .735), 14, mirror=True)
# drip rail over the doors
q = side(*along(gutter, count=50).T)
c.sweep('canal', 'negro', q + [0, .0010, .001], [(-.003, -.0035), (.0035, -.0035), (.0035, .003), (-.003, .003)], caps=False)
top_line = np.r_[pillar_a[-1:], gutter[1:]]
# rubbing strip with two grooves, broken at each door gap
ends = ((.368, .437), (.455, 1.694), (1.714, 2.062)) if COUPE else ((.368, .437), (.455, 1.486), (1.502, 2.062))
for a, b in ends:
    q = rounded([(a, .459), (b, .459), (b, .518), (a, .518)], .006)
    c.panel('moldura', 'pintura' if COUPE else 'negro', side, q, [dict(at=Polygon(q).buffer(-.0006), mat='pintura' if COUPE else 'negro', depth=0, wall='pintura' if COUPE else 'negro', deep=.0085 if COUPE else .015)] +
            [dict(at=[(a, z), (b, z), (b, z + .0055), (a, z + .0055)], mat='pintura' if COUPE else 'hueco', depth=.002, wall='pintura' if COUPE else 'negro') for z in ((.472, .487, .502) if COUPE else (.476, .496))], .03, offset=.0055 if COUPE else .012)
# dark foot of the sill, and the fuel flap on the left
low = curve((.20, .690), (.24, .728), (.302, .7625))
c.panel('faldon', 'pintura' if COUPE else 'plastico', lambda x, z: np.stack([x, low(z) + plan(x), z], -1), [(.385, .215), (BASE - .385, .215), (BASE - .356, .301), (.356, .301)], step=.08)
flap = rounded([(2.680, .632), (2.862, .634), (2.862, .772), (2.680, .770)], .022)
c.panel('tapa gasolina', 'hueco', side, Polygon(flap).buffer(.0018).difference(Polygon(flap).buffer(-.0018)), step=.02, mirror=False, offset=.0007)

# ---- arches
for A, x0 in ((FA, 0), (BA, BASE)):
    e = side(A[:, 0], A[:, 1])
    inner = e - [0, .024, 0]
    inner[:, 0] = x0 + (inner[:, 0] - x0) * .985
    # the bumpers hide the lower end of each arch
    seen = np.abs(e[:, 0] - BASE / 2) < BASE / 2 + .315
    c.sheet('labio', 'pintura', [e[seen], inner[seen]], None)
    deep = inner.copy()
    deep[:, 1] = .52
    c.sheet('guardabarro', 'chasis', [inner, deep], None)
    c.sheet('guardabarro', 'chasis', [deep, np.repeat([[x0, .52, .24]], len(deep), 0)], None)


def word(text, place, tall, mat, fn, axis, deep=.003, stretch=1.2, bold=.05):
    """Raised letters that follow the panel. axis is 0 on nose and tail."""
    p = fl(fn, *place)
    right = (0, 1, 0) if fn is nose else (0, -1, 0)
    c.letters('letrero', mat, text, p, tall, right, (0, 0, 1), deep, stretch, bold)
    v, n, f, uv = c.pieces['letrero', mat][-1]
    out = 1 if fn is tail else -1
    v = np.c_[fn(v[:, 1], v[:, 2])[:, 0] + (v[:, 0] - p[0]) + out * .001, v[:, 1:]]
    c.pieces['letrero', mat][-1] = v, n, f, uv


def badge(obj, at, right, up, r):
    """The maker's ring with the bar across it."""
    at, right, up = (np.array(v, float) for v in (at, right, up))
    up = unit(up)
    out = -np.cross(right, up)
    put = lambda a, b, d: at + np.asarray(a)[..., None] * right + np.asarray(b)[..., None] * up + d * out
    t = np.linspace(0, 2 * np.pi, 41)
    q = np.linspace(0, 2 * np.pi, 9)[:-1]
    c.sheet(obj, 'cromo', np.stack([[put(np.cos(a) * r * (1 + .12 * np.cos(b)), np.sin(a) * r * (1 + .12 * np.cos(b)), .004 + .10 * r * np.sin(b)) for b in q] for a in t]), None, False, closed=True)
    bar = Polygon(rounded(np.array([(-1.34, -.27), (1.34, -.27), (1.34, .27), (-1.34, .27)]) * r, .002))
    c.panel(obj, 'cromo', lambda a, b: put(a, b, .0085), bar, [dict(at=bar.buffer(-.0002), mat='cromo', depth=0, wall='cromo', deep=.008)], r, out=tuple(out), mirror=False)
    c.letters(obj, 'negro', 'NISSAN', at + .0082 * out, r * .40, tuple(right), tuple(up), .001, 1.35, .05)


# ---- nose
nose_top = np.c_[np.linspace(0, ny[-1], 30), np.full(30, nz[-1])]
nose_poly = np.r_[[[0, nz[0]]], np.c_[ny, nz], nose_top[::-1][1:]]
LAMP = Polygon(rounded([(.366, H0), (.9, H0), (.9, H1), (.384, H1)], [.012, 0, 0, .018])).intersection(Polygon(nose_poly))
split = spline([(.648, .53), (.652, H0), (.664, .620), (.676, H1), (.682, .73)], .01)
MAIN = LAMP.intersection(Polygon(np.r_[[(.3, .53)], split, [(.3, .73)]]))
SIDE_ = LAMP.intersection(Polygon(np.r_[split + [.006, 0], [(.9, .73), (.9, .53)]]))
G0, G1 = .552, .659
GRILL = Polygon(rounded([(-.1, G0), (.318, G0), (.336, G1), (-.1, G1)], [0, .012, .014, 0]))
c.panel('frente', 'pintura', nose, nose_poly, [
    dict(at=line([(-.1, H1 + .009), (.70, H1 + .009)], .006), mat='hueco', depth=.010, wall='hueco'),
    dict(at=GRILL.buffer(.006), mat='negro', depth=-.003, wall='negro'), dict(at=GRILL, mat='hueco', depth=.034, wall='negro'),
    dict(at=LAMP.buffer(.005), mat='negro', depth=.004, wall='negro'), dict(at=SIDE_, mat=None, wall='negro', deep=.03),
    dict(at=MAIN, mat=None, wall='negro', deep=.040)], .024, out=(-1, 0, 0))
# grille: five slim bars and the badge
for z in np.linspace(G0 + .016, G1 - .016, 5):
    q = np.linspace(0, .317 + (z - G0) * .16, 16)
    c.sweep('persiana', 'negro', nose(q, np.full(16, z)) + [.010, 0, 0], [(-.013, -.0050), (-.009, -.0062), (.013, .0030), (.013, .0062), (-.013, .0045)], caps=False)
badge('emblema', fl(nose, 0, .605) + [-.004, 0, 0], (0, 1, 0), (.12, 0, .99), .031)


def bowl(y, z):
    dish = .040 * np.clip(1 - ((y - .520) / .150) ** 2, 0, 1) * np.clip(1 - ((z - .625) / .062) ** 2, 0, 1) ** .6
    return nose(y, z) + np.stack([.010 + dish + .0011 * np.abs(np.sin(y * 210)), 0 * y, 0 * y], -1)


c.panel('frente', 'faro', bowl, MAIN, step=.0075, out=(-1, 0, 0))
c.panel('frente', 'faro', lambda y, z: nose(y, z) + np.stack([.007 + .0012 * np.abs(np.sin(y * 260)), 0 * y, 0 * y], -1), SIDE_, step=.0075, out=(-1, 0, 0))
# amber bulb behind the clear corner
c.panel('frente', 'direccional', lambda y, z: nose(y, z) + np.stack([.004 + .0010 * np.abs(np.sin(y * 260)), 0 * y, 0 * y], -1), Polygon(box(.690, .730, .596, .648, .014)), step=.0075, out=(-1, 0, 0))
c.panel('farola', 'lente', nose, SIDE_, step=.04, out=(-1, 0, 0), offset=-.001)
c.panel('farola', 'lente', nose, MAIN, step=.04, out=(-1, 0, 0), offset=-.001)

# ---- bonnet
zs = np.linspace(0, 1, 26)
base = screen(zs, np.zeros(26))
hood_edge = np.c_[hx, side(hx, crest(hx))[:, 1] - .016]
fy = np.linspace(0, ny[-1] - .012, 30)
hood_front = np.c_[nose(fy, np.full(30, .710))[:, 0] + .006, fy]
hood_edge[0] = hood_front[-1]
cowl = np.c_[base[:, 0] - .014, base[:, 1]]
yy = np.linspace(0, .690, 24)
back_of = lambda y: .245 + .120 * (np.abs(y) / .690) ** 2.4
rear_gap = np.c_[back_of(yy), yy]
side_gap = spline([(.365, .690), (.2, .704), (0, .708), (-.25, .702), (-.42, .694), (-.58, .682), (-.67, .664), (-.74, .640)], S)
well = Polygon(np.r_[np.c_[back_of(yy) + .006, yy], np.c_[np.interp(yy, base[:, 1], base[:, 0]) - .022, yy][::-1]]).buffer(0)
c.panel('capo', 'pintura', hood, np.r_[hood_front, hood_edge[1:], cowl[::-1]], [
    dict(at=line(np.r_[rear_gap, side_gap[1:]], .005), mat='hueco', depth=.012, wall='hueco'),
    dict(at=well, mat='negro', depth=.012, wall='negro')], S, out=(0, 0, 1))
for y0, y1 in ((.04, .30), (.34, .62)):
    for y in np.arange(y0, y1, .0125):
        a, b = back_of(y) + .016, np.interp(y, base[:, 1], base[:, 0]) - .034
        c.sweep('rejilla', 'negro_claro', hood(np.linspace(a, b, 3), np.full(3, y)) - [0, 0, .011], [(-.0018, -.002), (.0018, -.002), (.0018, .003), (-.0018, .003)], caps=False)
HS = c.blend('capo', 'pintura', *F(hood, hood_edge, (0, 0, 1)), *F(side, hood_side, (0, 1, 0)), 5, 1.)
HN = c.blend('capo', 'pintura', *F(hood, hood_front, (0, 0, 1)), *F(nose, nose_top, (-1, 0, 0)), 5, 1.)
NS = c.blend('frente', 'pintura', *F(nose, np.c_[ny, nz], (-1, 0, 0)), *F(side, front_side, (0, 1, 0)), 7, 1.)
cap('frente', HS[:, 0], NS[:, -1], HN[:, -1], (-1, 1, 1))


def wrap(name, mat, strip, z0, z1, out, fat=.0012):
    """Carry a lamp round the corner of the body, over the painted joint."""
    z = np.linspace(z0, z1, max(2, int((z1 - z0) / .010)))
    p = np.stack([np.stack([np.interp(z, row[:, 2], row[:, k]) for k in range(3)], -1) for row in strip])
    c.sheet(name, mat, p + unit(np.array([*out, 0.])) * fat, (*out, 0))


wrap('frente esquina', 'negro', NS, H0 - .005, H1 + .005, (-1, 1), .0004)
wrap('frente esquina', 'faro', NS, H0, H1, (-1, 1))

# ---- screen, roof, rear glass
ps = c.pane('parabrisas', screen, (-1, 0, 1), (.026, .045))
pb = c.pane('vidrio porton', back, (1, 0, 1), (.045, .055))
HP = c.blend('capo', 'negro', *F(hood, along(cowl, count=26), (0, 0, 1)), *F(screen, ps['low'], (-1, 0, 1)), 3, .6)
PS = c.blend('paral', 'pintura', *F(screen, along(ps['edge'], count=80), (-1, 0, 1)), *F(side, along(pillar_a, count=80), (0, 1, 0)), 5, 1.)
cap('capo', HS[:, -1], PS[:, 0], HP[:, -1], (-1, 1, 1))
a = screen(zs, np.ones(26))
roof_front = np.c_[a[:, 0] + .022, a[:, 1] * 1.012]
d = back(zs, np.ones(26))
roof_rear = np.c_[d[:, 0] - .018, d[:, 1] * 1.01]
rx = np.linspace(roof_front[-1, 0], roof_rear[-1, 0], 44)
roof_side = np.c_[rx, side(rx, rail(rx))[:, 1] - .018]
roof_side[0], roof_side[-1] = roof_front[-1], roof_rear[-1]
c.panel('techo', 'pintura', roof, np.r_[roof_front, roof_side[1:], roof_rear[::-1][1:]], step=.035, out=(0, 0, 1))
RS = c.blend('techo', 'pintura', *F(roof, along(roof_side, count=44), (0, 0, 1)), *F(side, along(top_line, count=44), (0, 1, 0)), 4, 1.)
PR = c.blend('techo', 'pintura', *F(screen, ps['high'], (-1, 0, 1)), *F(roof, roof_front, (0, 0, 1)), 4, 1.)
BR = c.blend('techo', 'pintura', *F(back, pb['high'], (1, 0, 1)), *F(roof, roof_rear, (0, 0, 1)), 4, 1.)
BS = c.blend('paral', 'pintura', *F(back, along(pb['edge'][::-1], count=80), (1, 0, 1)), *F(side, along(pillar_d, count=80), (0, 1, 0)), 7, 1.)
cap('techo', PS[:, -1], RS[:, 0], PR[:, -1], (-1, 1, 1))
cap('techo', BS[:, 0], RS[:, -1], BR[:, -1], (1, 1, 1))

# ---- boot lid
sill_b = back(zs, np.zeros(26))
deck_front = np.c_[sill_b[:, 0] + .014, sill_b[:, 1]]
deck_edge = np.c_[dx, side(dx, crest_r(dx))[:, 1] - .016]
ey = np.linspace(0, ty[-1] - .014, 26)
deck_rear = np.c_[tail(ey, np.full(26, .902))[:, 0] - .024, ey]
deck_edge[-1] = deck_rear[-1]
deck_edge[0] = (2.735, side(np.array(2.735), crest_r(2.735))[1] - .018)
# the lid opens between the lamps: wide on top, narrow beside the plate
gate = [(.418, .54), (.432, TRIM), (.655, TRIM), (.662, .91)]
lid = np.r_[spline([(2.905, 0), (2.900, .40), (2.880, .610), (2.905, .660), (2.96, .672), (3.20, .668), (3.36, .660)], S)]
c.panel('baul', 'pintura', deck, np.r_[deck_front, deck_edge, deck_rear[::-1]], [dict(at=line(lid, .005), mat='hueco', depth=.012, wall='hueco')], S, out=(0, 0, 1))
DS = c.blend('baul', 'pintura', *F(deck, deck_edge, (0, 0, 1)), *F(side, deck_side, (0, 1, 0)), 5, 1.)
tail_top = np.c_[np.linspace(0, ty[-1], 26), np.full(26, tz[-1])]
DT = c.blend('baul', 'pintura', *F(deck, deck_rear, (0, 0, 1)), *F(tail, tail_top, (1, 0, 0)), 5, 1.)
TS = c.blend('porton', 'pintura', *F(tail, np.c_[ty, tz], (1, 0, 0)), *F(side, rear_side, (0, 1, 0)), 7, 1.)
BP = c.blend('baul', 'negro', *F(deck, deck_front, (0, 0, 1)), *F(back, pb['low'], (1, 0, 1)), 3, .6)
cap('baul', DS[:, 0], BS[:, -1], BP[:, -1], (1, 1, 1))
cap('baul', DS[:, -1], TS[:, -1], DT[:, -1], (1, 1, 1))
# tail: red, amber and clear on the wings, a dark panel on the lid
inside = lambda y0, y1, r=.003: Polygon(box(y0, y1, L0, L1, r))
PLATE = Polygon(box(-.1, .182, .628, TRIM - .010, .010))
c.panel('porton', 'pintura', tail, np.r_[[[0, tz[0]]], np.c_[ty, tz], tail_top[::-1][1:]], [
    dict(at=Polygon(box(-.1, .9, L0 - .016, TRIM)), mat='negro', depth=.002, wall='negro'),
    dict(at=PLATE, mat='negro' if not COUPE else 'pintura', depth=.012, wall='negro' if not COUPE else 'pintura'),
    dict(at=Polygon(box(-.1, .180, L0 - .016, TRIM - .012)), mat='negro', depth=.012),
    dict(at=inside(.232, .418), mat='adorno_oscuro', depth=-.001, wall='negro'),
    dict(at=inside(.440, .490), mat='reversa', depth=-.001, wall='negro'),
    dict(at=inside(.493, .588), mat='direccional', depth=-.001, wall='negro'),
    dict(at=Polygon(box(.591, .9, L0, L1)), mat='stop', depth=-.001, wall='negro'),
    dict(at=line(gate, .005), mat='hueco', depth=.010, wall='hueco')], .024, out=(1, 0, 0))
wrap('luz esquina', 'negro', TS, L0 - .016, TRIM, (1, 1), .0004)
wrap('luz esquina', 'stop', TS, L0, L1, (1, 1))
badge('chapa', fl(tail, 0, .868) + [.003, 0, 0], (0, -1, 0), (-.20, 0, .98), .021)
c.lathe('chapa', 'cromo', [(0, .006), (.010, .006), (.012, .003), (.013, -.004)], fl(tail, .330, .655), 16, axis=0)
if COUPE:
    word('SENTRA', (.548, .866), .024, 'negro', tail, 0, .002, 1.60, .032)
else:
    word('NISSAN', (.555, .872), .017, 'cromo', tail, 0, .002, 1.45, .05)
    word('SENTRA', (-.555, .872), .017, 'cromo', tail, 0, .002, 1.45, .05)
    word('1.6 16V', (.540, .628), .014, 'cromo', tail, 0, .002, 1.3, .05)


# ---- bumpers: each one moulding from arch to arch, with fine ribs along the top
def moulding(joint, sense, power, rows):
    """u runs round the car from the centre line, v up the rows. Each row is
    (v, x at the centre line, z, half width)."""
    v, x, z, w = np.array(rows, float).T
    px, pz, pw = (curve(*zip(v, k)) for k in (x, z, w))
    # close steps at both ends, where the curve turns fastest
    a = np.pi / 2 * step(np.linspace(0, 1, 20001)) ** 1.5
    n = 2 / power
    q = np.c_[abs(np.median(x) - joint) * np.cos(a) ** n, .82 * np.sin(a) ** n]
    s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))]
    keep = np.r_[True, np.diff(s) > 1e-9]
    end = s[-1]
    s, a = s[keep], a[keep]

    def f(u, w_):
        u, w_ = np.broadcast_arrays(np.asarray(u, float), np.asarray(w_, float))
        t = np.interp(np.abs(u), s, a)
        deep = np.maximum(np.cos(t), 0) ** n
        xx = joint + (px(w_) - joint) * deep - sense * np.maximum(np.abs(u) - end, 0)
        yy = pw(w_) * np.maximum(np.sin(t), 0) ** n * np.sign(np.where(u == 0, 1, u))
        return np.stack([xx, yy, pz(w_)], -1)
    f.end, f.low, f.high = end, v[0], v[-1]
    return f


def reach(f, x0, sense, count=60):
    """The outline of a bumper, cut where it meets the wheel arch."""
    v = np.linspace(f.low, f.high, count)
    u = np.linspace(.55, f.end + .40, 900)
    out = []
    for a in v:
        p = f(u, np.full(900, a))
        z = np.clip((p[:, 2] - ZA) / RB, 0, 1)
        edge = x0 + sense * (RA - .004) * (1 - z ** SQ) ** (1 / SQ)
        i = np.argmax((p[:, 0] - edge) * sense < 0)
        out.append((u[i], a))
    return np.r_[[[0, f.low]], out, [[0, f.high]]]


bends = lambda f, at, mat: [dict(at=[(-.1, f.low - .01), (3, f.low - .01), (3, v), (-.1, v)], mat=mat) for v in sorted(at, reverse=True)]
ribs = lambda at: [dict(at=[(-.1, v), (3, v), (3, v + .0035), (-.1, v + .0035)], mat=BUMPER, depth=.0025, wall=BUMPER) for v in at]
front = moulding(-.330, -1, 6.5, [(.215, -.706, .246, .690), (.230, -.760, .230, .722), (.250, -.784, .236, .744), (.33, -.812, .315, .784), (.395, -.838, .385, .804), (.410, -.850, .402, .813), (.45, -.864, .446, .826),
                                  (.50, -.871, .488, .833), (.535, -.870, .514, .833), (.552, -.859, .528, .826), (.566, -.838, .5370, .811), (.62, -.750, .5425, .745)])
mouth = rounded([(-.1, .300), (.420, .300), (.470, .378), (-.1, .378)], [0, .012, .016, 0])
# the opening ends on each side in a shallow painted pocket
t = np.linspace(0, 2 * np.pi, 41)[:-1]
pocket = np.c_[.545 + .105 * np.cos(t), .340 + .030 * np.sin(t)]
c.panel('bumper', BUMPER, front, reach(front, 0, -1), bends(front, (.230, .250, .395, .410, .45, .535, .552, .566, .582), BUMPER) + ribs((.470, .487, .504, .521)) + [
        dict(at=m, mat='hueco', depth=.045, wall=BUMPER) for m in (mouth, )] + [dict(at=pocket, mat=BUMPER, depth=.016, wall=BUMPER)], .026, out=(-1, 0, 0))
rear = moulding(2.900, 1, 6.0, [(.285, 3.217, .318, .690), (.300, 3.277, .306, .722), (.320, 3.307, .312, .744), (.40, 3.375, .386, .788), (.455, 3.409, .448, .814), (.47, 3.421, .464, .822),
                                (.51, 3.435, .506, .833), (.535, 3.442, .531, .833), (.552, 3.434, .548, .826), (.566, 3.411, .5600, .811), (.62, 3.337, .5655, .745)])
c.panel('bumper', BUMPER, rear, reach(rear, BASE, 1), bends(rear, (.300, .320, .455, .47, .535, .552, .566, .582), BUMPER) + ribs((.478, .492, .506, .520)), .026, out=(1, 0, 0))
if COUPE:
    # side reflectors behind
    for x, tone in ((3.150, 'adorno_rojo'),):
        f, s = (front, -1) if x < 0 else (rear, 1)
        u = f.end + (-.300 - x if x < 0 else x - 2.900) if (x < -.3 or x > 2.9) else f.end
        u = min(np.linspace(.3, 1.6, 600), key=lambda q: abs(f(np.array([q]), np.array([.50]))[0, 0] - x))
        o = (0, 1, 0)
        c.panel('reflector', 'negro', f, box(u - .056, u + .056, .480, .518, .007), step=.03, out=o, offset=.002)
        c.panel('reflector', tone, f, box(u - .051, u + .051, .485, .513, .005), step=.03, out=o, offset=.004)
    # black chin under the bumper, thinner towards the wheels
    u = np.linspace(0, front.end - .040, 60)
    p, q = front(u, .240), front(u + .002, .240)
    o = np.c_[-(q - p)[:, 1], (q - p)[:, 0], 0 * u]
    o /= np.linalg.norm(o, axis=1)[:, None]
    k = np.clip((u[-1] - u) / .55, 0, 1)[:, None] ** .8
    chin = [p + o * (d * k - .010 * (1 - k)) + [0, 0, 1] * ((z - .240) * (.35 + .65 * k) if z < .240 else np.full_like(k, z - .240)) for d, z in ((-.012, .262), (.005, .258), (.012, .248), (.024, .204), (.024, .197), (.016, .192), (-.030, .194))]
    c.sheet('faldon delantero', 'plastico', chin, (-1, .3, 0))
    # two Hella driving lamps with their white covers on, low in front of the mouth
    turn = np.array([[np.cos(.10), -np.sin(.10), 0], [np.sin(.10), np.cos(.10), 0], [0, 0, 1]])
    for sense in (-1, 1):
        t = turn if sense < 0 else turn.T
        at = np.array([-.858, .326 * sense, .306])
        put = lambda *q: at + t @ np.array(q, float)
        c.box('hella', 'cubierta', at, (.034, .168, .100), .010, t, 1, mirror=False)
        c.box('hella', 'negro', put(.034, 0, 0), (.040, .150, .086), .012, t, 1, mirror=False)
        c.box('hella', 'negro', put(.045, 0, -.052), (.030, .030, .030), .004, t, 1, mirror=False)
        for z, tall in ((.0345, .008), (-.0345, .008), (-.002, .036)):
            c.box('hella', 'negro', put(-.0168, 0, z), (.002, .146, tall), .0006, t, 1, mirror=False)
        right, up = -t @ [0, -1., 0], (0, 0, 1)
        c.letters('hella', 'cubierta', 'Halogen', put(-.0176, 0, -.002), .024, tuple(right), up, .0012, 1.22, .05)
        c.letters('hella', 'negro', 'HELLA', put(-.0168, .046, .0235), .0075, tuple(right), up, .0010, 1.3, .05)

    # the owner's name on the left door, with the flag and the blood group
    x0, z0, tall = .752, .8545, .0205
    for tone, a, b in (('bandera_amarilla', .5, 1), ('bandera_azul', .25, .5), ('bandera_roja', 0, .25)):
        c.panel('letrero', tone, side, box(x0, x0 + .033, z0 - tall / 2 + a * tall, z0 - tall / 2 + b * tall, 0), step=.02, mirror=False, offset=.0008)
    p = fl(side, x0 + .131, z0)
    c.letters('letrero', 'cubierta', 'S.PEÑUELA A+', p, .0165, (1, 0, 0), (0, 0, 1), .0008, 1.22, .060)
    v, n, f, uv = c.pieces['letrero', 'cubierta'][-1]
    print('name', v[:, 0].min(), v[:, 0].max())
    c.pieces['letrero', 'cubierta'][-1] = np.c_[v[:, 0], side(v[:, 0], v[:, 2])[:, 1] + (v[:, 1] - p[1]) + .0008, v[:, 2]], n, f, uv

# ---- mud flaps, underbody and exhaust
if not COUPE:
    for x, z, tall in ((.372, .245, .200), (2.800, .290, .240)):
        c.box('faldilla', 'negro', (x, .700, z), (.006, .170, tall), .002, np.array([[1, 0, -.10], [0, 1, 0], [.10, 0, 1]]), 1)
b1, b2, b3 = BASE - .33, BASE + .33, 3.28
c.solid('piso', 'chasis', [[-.68, .58, .28], [-.33, .66, .27], [-.33, .52, .26], [.33, .52, .22], [.33, .74, .215], [b1, .74, .215], [b1, .52, .25], [b2, .52, .27], [b2, .66, .29], [b3, .62, .32],
                            [-.72, 0, .27], [-.33, 0, .24], [.33, 0, .21], [b1, 0, .23], [b2, 0, .26], [b3 + .02, 0, .31]],
        [[0, 1, 11], [0, 11, 10], [1, 2, 11], [2, 3, 12], [2, 12, 11], [3, 4, 12], [4, 5, 13], [4, 13, 12], [5, 6, 13], [6, 7, 14], [6, 14, 13], [7, 8, 14], [8, 9, 15], [8, 15, 14]])
c.box('mofle', 'escape', (3.10, -.42, .285), (.34, .20, .13), .045, mirror=False)
if COUPE:
    # two pipes side by side in one short sleeve
    c.rod('mofle', 'escape', [(2.6, -.36, .265), (3.10, -.44, .285), (3.33, -.46, .292)], .032, 18, mirror=False)
    c.box('mofle', 'escape', (3.355, -.46, .292), (.10, .128, .066), .032, cells=(1, 4, 4), mirror=False)
    for y in (-.489, -.431):
        c.lathe('mofle', 'cromo', [(.024, -.050), (.030, -.045), (.031, 0), (.029, .002), (.026, -.002), (.025, -.045)], (3.418, y, .292), 24, axis=0)
        c.lathe('mofle', 'hueco', [(0, -.030), (.026, -.030), (.026, -.040)], (3.418, y, .292), 18, axis=0)
else:
    c.rod('mofle', 'escape', [(2.6, -.36, .265), (3.10, -.46, .275), (3.425, -.50, .272)], .020, 18, mirror=False)
    c.lathe('mofle', 'hueco', [(0, .003), (.0176, .003), (.018, -.002)], (3.425, -.50, .272), 18, axis=0)


# ---- small parts outside
def wiper(glass_, s0, s1, foot, t0=.055, t1=.115, sense=-1):
    q = [glass_(np.array(s), np.array(t)) + [.012 * sense, 0, .012] for s, t in zip(np.linspace(s0, s1, 7), np.linspace(t0, t1, 7))]
    c.sweep('escobilla', 'negro', q, [(-.004, -.009), (.004, -.009), (.005, .008), (-.005, .008)], mirror=False)
    m = q[3] + np.array([.010 * sense, 0, .012])
    foot = np.array(foot)
    c.lathe('escobilla', 'negro', [(0, .014), (.012, .012), (.014, -.010)], foot, 12, axis=2)
    c.rod('escobilla', 'negro', [foot + [0, 0, .010], (foot + m) / 2 + [.012 * sense, 0, .014], m], .0055, 8, mirror=False)


wiper(screen, .80, .04, (.330, .53, .962))
wiper(screen, -.02, -.76, (.300, -.10, .975))
if COUPE:
    # long whip on the right wing, by the foot of the pillar
    foot = side(np.array([.340]), np.array([.868]))[0] * [1, -1, 1] + [0, .018, .004]
    c.lathe('antena', 'negro', [(0, .022), (.007, .020), (.011, 0), (.012, -.012)], foot, 12, axis=2)
    c.rod('antena', 'cromo', [foot, foot + [.030, 0, .30], foot + [.075, 0, .66]], .0016, 6, mirror=False)
else:
    tip = fl(side, .990, 1.290)
    c.rod('antena', 'negro', [tip - [.05, 0, .034], tip + [.012, .004, .022]], .006, 8, mirror=False)
y = fl(side, .66, .95)[1]
a = .30
turn = np.array([[np.cos(a), np.sin(a), 0], [-np.sin(a), np.cos(a), 0], [0, 0, 1]])
taper = lambda v: np.c_[v[:, 0] + .10 * np.maximum(v[:, 1], 0), v[:, 1], v[:, 2] * (1 - .30 * (v[:, 1] + .09)) + .10 * np.maximum(-v[:, 1], 0) * (v[:, 2] < 0)]
at = np.array([.712, y + .120, .968])
c.box('espejo ext', 'plastico', at, (.100, .212, .124), .046, turn, 3, shape=taper)
c.solid('espejo ext', 'plastico', [(.602, y + .012, .906), (.730, y + .010, .906), (.730, y - .034, 1.008), (.655, y - .010, .952), (.650, y + .062, .927), (.734, y + .060, .927), (.734, y + .050, .990), (.665, y + .055, .978)],
        [[0, 1, 5], [0, 5, 4], [1, 2, 6], [1, 6, 5], [2, 3, 7], [2, 7, 6], [3, 0, 4], [3, 4, 7]])
c.box('espejo luna', 'espejo', at + turn @ [.0490, .002, 0], (.003, .158, .092), .0012, turn, 1, shape=taper)


# ---- wheels: 175/70 R13
def wheel(x0, y0):
    R, at, half = .288, (x0, y0, .288), .0875
    k = half / .0800
    tyre = [(.166, -.058), (.172, -.066), (.196, -.0775), (.226, -.0800), (.252, -.0755), (.275, -.066), (.284, -.055)]
    if COUPE:
        # 195/50 R15
        tyre = [(.189, -.058), (.195, -.068), (.211, -.0785), (.234, -.0800), (.256, -.0765), (.276, -.067), (.284, -.056)]
        k = .0975 / .0800
        side_wall = [(r_, -v) for r_, v in tyre[::-1]]
    else:
        side_wall = [(.284, .055), (.275, .066), (.252, .0755), (.226, .0800), (.196, .0775), (.172, .066), (.166, .058)]
    for g in (-.034, -.0115, .0115, .034):
        tyre += [(R, g - .0055), (.2815, g - .003), (.2815, g + .003), (R, g + .0055)]
    tyre += side_wall
    c.lathe('rueda', 'llanta', [(r, v * k) for r, v in tyre], at, 56, 32, mirror=True)
    if COUPE:
        c.lathe('rueda', 'rpf_aro', [(.176, .034), (.1765, .052), (.180, .066), (.186, .072), (.1885, .080), (.1945, .0835), (.1985, .080), (.1985, .072), (.191, .064)], at, 72, 40, mirror=True)
        c.lathe('rueda', 'rpf', [(.190, -.066), (.182, -.060), (.178, -.03), (.177, .010), (.176, .034)], at, 56, 40, mirror=True)
    else:
        c.lathe('rueda', 'rin', [(.166, -.060), (.160, -.064), (.150, -.04), (.148, -.02), (.148, .016), (.153, .036), (.156, .054), (.160, .064), (.167, .073), (.175, .075), (.179, .071), (.177, .064)], at, 56, 40, mirror=True)
    t = np.linspace(0, 2 * np.pi, 81)[:-1]
    ringed = lambda r: np.c_[np.cos(t), np.sin(t)] * r
    if COUPE:
        # Enkei RPF1: twelve slim spokes in six pairs that spread towards the rim
        prof = curve((0, .030), (.046, .030), (.060, .036), (.080, .038), (.120, .040), (.150, .043), (.177, .036))
        disc = lambda a, b: np.stack([x0 + a, y0 + prof(np.hypot(a, b)), R + b], -1)
        q = np.linspace(.050, .185, 16)
        spokes = [Polygon(ringed(.066)), Polygon(ringed(.180)).difference(Polygon(ringed(.1625)))]
        for i in range(6):
            for sense in (-1, 1):
                off = sense * (.0105 + .0215 * np.clip((q - .066) / .096, 0, 1.2) ** .75)
                b = np.pi / 2 + i * np.pi / 3 + off / q
                mid = np.c_[q * np.cos(b), q * np.sin(b)]
                spokes.append(LineString(mid).buffer(.0064))
        solid = unary_union(spokes).buffer(.007).buffer(-.007)
        windows_ = [Polygon(h.coords) for g in getattr(solid, 'geoms', [solid]) for h in g.interiors]
        slots = [dict(at=h.simplify(.0004), mat=None, wall='rpf', deep=.026) for h in windows_ if h.area > 1e-4]
        c.panel('rueda', 'rpf', disc, ringed(.1765), slots + [dict(at=ringed(.0225), mat='hueco', depth=.004, wall='rpf')], .012)
        c.lathe('rueda', 'negro', [(0, .040), (.012, .039), (.016, .034), (.017, .024)], at, 20, 30, mirror=True)
        for i in range(4):
            a = np.pi / 4 + i * np.pi / 2
            c.lathe('rueda', 'tapacubos', [(0, .049), (.0062, .048), (.0085, .044), (.0090, .026)], (x0 + .042 * np.cos(a), y0, R + .042 * np.sin(a)), 12, 30, mirror=True)
        c.lathe('rueda', 'freno', [(.060, .004), (.128, .004), (.128, -.012)], at, 48, 30, mirror=True)
    else:
        # plastic cover: a plain dish with a ring of narrow slots
        prof = curve((0, .056), (.040, .056), (.050, .050), (.088, .056), (.100, .058), (.134, .062), (.160, .067), (.176, .070))
        disc = lambda a, b: np.stack([x0 + a, y0 + prof(np.hypot(a, b)), R + b], -1)
        slots = []
        for i in range(24):
            a = i * np.pi / 12
            u, v = np.array([np.cos(a), np.sin(a)]), np.array([-np.sin(a), np.cos(a)])
            slots.append(dict(at=np.array([u * .100 - v * .0062, u * .132 - v * .0082, u * .132 + v * .0082, u * .100 + v * .0062]), mat='hueco', depth=.007, wall='tapacubos'))
        c.panel('rueda', 'tapacubos', disc, ringed(.174), slots + [dict(at=ringed(.036), mat='tapacubos', depth=-.003, wall='tapacubos')], .022)
        badge_ring = np.linspace(0, 2 * np.pi, 25)
        c.sweep('rueda', 'negro_claro', np.c_[x0 + .017 * np.cos(badge_ring), np.full(25, y0 + .0595), R + .017 * np.sin(badge_ring)], [(-.0015, -.001), (.0015, -.001), (.0015, .001), (-.0015, .001)], up=(0, 1, 0), caps=False)
        c.box('rueda', 'negro_claro', (x0, y0 + .0595, R), (.044, .002, .008), 0, cells=1)
    c.lathe('rueda', 'chasis', [(0, -.012), (.176, -.012), (.176, -.030)] if COUPE else [(0, -.012), (.146, -.012), (.146, -.030)], at, 32, mirror=True)


wheel(0, .7225)
wheel(BASE, .715)

if '--sin-cabina' not in sys.argv:
    from sentra_cabina import cabin
    cabin(c, side, rail, roof, screen, back, deck, windows, outline, COUPE)
    # no bare paint on the inside of the pillars, the gutters and the shelf
    c.sheet('forro', 'techo_int', PS + [.010, -.014, -.010], (1, -1, 0))
    c.sheet('forro', 'techo_int', BS + [-.012, -.012, -.010], (-1, -1, 0))
    c.sheet('forro', 'techo_int', RS + [0, -.010, -.014], (0, -1, -1))
    c.sheet('forro', 'negro', BP + [-.004, 0, -.012], (0, 0, -1))
    c.corner('forro', 'negro', *(q + [.014, -.018, -.006] for q in (HS[:, -1], PS[:, 0], HP[:, -1])), (1, -1, -1))

weld()
COLOURS = dict(aro=dict(rgb=(188, 189, 192), rough=.3), cobre=dict(rgb=(178, 98, 50), rough=.3), bandera_amarilla=dict(rgb=(250, 208, 30), rough=.4), bandera_azul=dict(rgb=(28, 56, 142), rough=.4), bandera_roja=dict(rgb=(200, 24, 36), rough=.4), rpf=dict(rgb=(92, 84, 74), rough=.4, metal=.5), rpf_aro=dict(rgb=(158, 150, 134), rough=.25, metal=.8), cubierta=dict(rgb=(238, 238, 236), rough=.5), polarizado=dict(rgb=(16, 18, 20), rough=.1), plastico=dict(rgb=(44, 46, 49), rough=.7), tapacubos=dict(rgb=(176, 178, 180), rough=.45), stop_alto=dict(rgb=(214, 60, 58), rough=.2), blanco=dict(rgb=(238, 238, 234), rough=.4), rojo=dict(rgb=(196, 24, 22), rough=.4), pintura=dict(rgb=(176, 22, 28), rough=.3), vidrio=dict(rgb=(28, 38, 40), rough=.05, alpha=.3), lente=dict(rgb=(235, 240, 242), rough=.05, alpha=.2),
               negro=dict(rgb=(26, 27, 29), rough=.5), negro_claro=dict(rgb=(66, 67, 70), rough=.5), hueco=dict(rgb=(8, 8, 9), rough=.9), cromo=dict(rgb=(208, 210, 213), rough=.15, metal=1),
               faro=dict(rgb=(222, 226, 229), rough=.2, metal=.6), stop=dict(rgb=(160, 14, 18), rough=.2), direccional=dict(rgb=(222, 106, 14), rough=.2), reversa=dict(rgb=(228, 230, 230), rough=.2),
               espejo=dict(rgb=(190, 200, 206), rough=.04, metal=1), llanta=dict(rgb=(27, 27, 28), rough=.9), rin=dict(rgb=(24, 24, 26), rough=.45), freno=dict(rgb=(52, 48, 46), rough=.8),
               chasis=dict(rgb=(22, 22, 23), rough=.95), opaco=dict(rgb=(142, 84, 82), rough=.2), adorno_rojo=dict(rgb=(150, 16, 20), rough=.2), adorno_oscuro=dict(rgb=(98, 11, 16), rough=.2), adorno_naranja=dict(rgb=(186, 72, 26), rough=.2), ahumado=dict(rgb=(66, 52, 54), rough=.2), ambar=dict(rgb=(140, 62, 30), rough=.2), azul=dict(rgb=(40, 70, 150), rough=.4), timon=dict(rgb=(98, 100, 102), rough=.6), dash=dict(rgb=(45, 47, 50), rough=.75), panel=dict(rgb=(60, 64, 71), rough=.75), escape=dict(rgb=(110, 106, 102), rough=.6, metal=.5), gris=dict(rgb=(104, 108, 112), rough=.75), gris_oscuro=dict(rgb=(64, 67, 71), rough=.8), gris_claro=dict(rgb=(134, 137, 139), rough=.75),
               tela=dict(rgb=(110, 112, 120), rough=.95), vinilo=dict(rgb=(52, 49, 50), rough=.6), alfombra=dict(rgb=(40, 40, 43), rough=1), pantalla=dict(rgb=(14, 14, 16), rough=.35), lamina=dict(rgb=(70, 92, 84), rough=.3), techo_int=dict(rgb=(176, 172, 162), rough=.95))
if COUPE:
    # Manzo springs: the body sits four millimetres lower
    for (obj, _), parts in c.pieces.items():
        if obj != 'rueda':
            parts[:] = [(v - [0, 0, .004], n, f, uv) for v, n, f, uv in parts]
# recesses that cross the centre line need no wall there
for parts in c.pieces.values():
    for i, (v, n, f, uv) in enumerate(parts):
        parts[i] = v, n, f[~(np.abs(v[f][:, :, 1]) < 1e-6).all(1)], uv
c.save(sys.argv[1], COLOURS)
total = c.count()
print(sum(total.values()), 'triangles')
b = np.concatenate([p[0] for k, q in c.pieces.items() if k[0] not in ('antena', 'espejo ext', 'espejo luna') for p in q])
print('size', np.ptp(b, axis=0).round(3), 'min', b.min(0).round(3), 'max', b.max(0).round(3))

if '--sin-cabina' in sys.argv:
    print(c.count())
