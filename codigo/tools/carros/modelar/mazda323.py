"""Mazda 323 three-door hatchback (BF series), as built in Bogotá by the
Compañía Colombiana Automotriz in the nineties, with bumpers in body colour.

usage: python3 mazda323.py salida.glb

Overall sizes: 3955 long, 1645 wide, 1385 high, 2400 between axles. The shapes
follow a side drawing for the lengths and Juan's photographs of Colombian cars
for everything else. The cabin is in mazda323_cabina.py.
"""
import sys

import numpy as np
from shapely.geometry import Polygon

from malla import Car, along, arch, curve, line, rounded, spline, unit

BASE, S = 2.400, .03
c = Car()
F = c.frame
fl = lambda f, u, v: f(np.array([float(u)]), np.array([float(v)]))[0]
step = lambda t: np.clip(t, 0, 1) ** 2 * (3 - 2 * np.clip(t, 0, 1))

# ---- flanks: upright doors and a thin, sharp line under the windows. It stands
# out by five millimetres only. The line climbs from the lamps to the tail.
section = curve((.18, .742), (.22, .756), (.27, .768), (.318, .775), (.324, .781), (.42, .792), (.55, .800), (.65, .7970), (.72, .7905), (.7975, .7885), (.8010, .7830), (.86, .7660), (.905, .7485), (.95, .7285), (1.1, .667), (1.25, .604), (1.32, .573), (1.39, .540))
crease = curve((-.66, .722), (-.45, .746), (-.2, .765), (0, .775), (.45, .785), (1.7, .802), (3.0, .822))
plan = curve((-.70, -.080), (-.64, -.056), (-.55, -.036), (-.40, -.018), (-.2, -.007), (0, -.002), (.4, 0), (2.0, 0), (2.4, -.007), (2.65, -.019), (2.85, -.036), (2.97, -.054), (3.06, -.080))
RA, RB, ZA = .335, .362, .285


def side(x, z):
    k = step((z - .50) / .24) * (1 - step((z - .85) / .09))
    y = section(z + (.80 - crease(x)) * k) + plan(x)
    for x0 in (0, BASE):
        # the flare that is pressed out round each wheel
        r = (np.abs((x - x0) / RA) ** 2.1 + np.abs((z - ZA) / RB) ** 2.1) ** (1 / 2.1)
        y = y + .0165 * step((1.225 - r) / .16) * step((z - .20) / .10)
    return np.stack([x, y, z], -1)


# ---- nose: a flat grille between lamps that turn the corner
bow = curve((0, 0), (.2, .005), (.36, .020), (.5, .036), (.62, .055), (.70, .075), (.735, .092), (.765, .125))
lean = curve((.50, -.734), (.565, -.732), (.605, -.727), (.66, -.716), (.72, -.702), (.745, -.693), (.77, -.677))


def nose(y, z):
    return np.stack([lean(z) + bow(np.abs(y)), y, z], -1)


crest = curve((-.62, .734), (-.585, .747), (-.50, .770), (-.40, .791), (-.25, .820), (-.12, .843), (.1, .875), (.30, .898), (.52, .913))
hood_mid = curve((-.72, .729), (-.69, .749), (-.66, .764), (-.60, .787), (-.50, .815), (-.41, .838), (-.25, .871), (-.12, .893), (.10, .923), (.30, .946), (.50, .964))


def hood(x, y):
    ye = side(x, crest(x))[..., 1] - .016
    lo, hi = np.minimum(crest(x) + .014, hood_mid(x) - .002), hood_mid(x)
    # a raised middle whose folds open towards the screen
    w = .385 + .11 * step((x + .6) / 1.0)
    power = .0065 * step((w - np.abs(y)) / .045) * step((x + .60) / .25) * step((.42 - x) / .2)
    return np.stack([x, y, hi - (hi - lo) * np.abs(y / ye) ** 3 + power], -1)


roof_mid = curve((.95, 1.331), (1.05, 1.350), (1.2, 1.365), (1.42, 1.378), (1.86, 1.386), (2.19, 1.377), (2.35, 1.360), (2.43, 1.347))
rail = curve((.98, 1.287), (1.06, 1.303), (1.2, 1.314), (1.42, 1.320), (2.0, 1.322), (2.2, 1.316), (2.34, 1.304), (2.43, 1.288))


def roof(x, y):
    ye = side(x, rail(x))[..., 1] - .018
    lo, hi = rail(x) + .013, roof_mid(x)
    return np.stack([x, y, hi - (hi - lo) * np.abs(y / ye) ** 2.9], -1)


tail_bow = curve((0, 0), (.3, -.004), (.55, -.013), (.66, -.026), (.70, -.040), (.73, -.062), (.75, -.090))
# two flat faces that meet in a crease over the lock
CREASE = .846
tail_line = lambda z: np.interp(z, [.50, CREASE - .004, CREASE + .004, .945], [3.080, 3.0695, 3.0675, 3.040])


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


screen = glass((.400, .512, .966, .934, .690), (.966, 1.012, 1.334, 1.306, .548), (-.007, 0, .010), 2.3)
back = glass((2.962, 2.934, .986, .980, .664), (2.400, 2.374, 1.336, 1.309, .546), (.007, 0, .009), 3)

# ---- outlines of the flank
nz = np.linspace(.535, .745, 22)
ny = curve((.535, .750), (.65, .750), (.72, .744), (.745, .736))(nz)
nose_edge = nose(ny, nz)
front_side = np.c_[nose_edge[:, 0] + .020, nz]
tz = np.linspace(.54, .945, 28)
ty = curve((.54, .729), (.65, .729), (.76, .722), (.82, .710), (.89, .694), (.945, .678))(tz)
tail_edge = tail(ty, tz)
rear_side = np.c_[tail_edge[:, 0] - .020, tz]
hx = np.linspace(front_side[-1, 0], .500, 45)
hood_side = np.c_[hx, crest(hx)]
hood_side[0] = front_side[-1]
pillar_a = spline(np.r_[[hood_side[-1]], [(.545, .938), (.70, 1.066), (.86, 1.196), (.95, 1.262), (1.01, 1.294)]], S)
gx = np.linspace(1.01, 2.40, 56)
gutter = np.c_[gx, rail(gx)]
gutter[0] = pillar_a[-1]
pillar_d = along(np.r_[[gutter[-1]], [(2.445, 1.262), (2.955, .968)], [rear_side[-1]]], S)
FA, BA = arch(0, ZA, RA, RB, 33, 2.1), arch(BASE, ZA, RA, RB, 33, 2.1)
bottom = np.r_[[front_side[0]], [[-.246, .535]], FA[(FA[:, 0] > -.24)], [[.338, .222]], [[1.2, .216]], [[BASE - .338, .222]], BA[(BA[:, 0] < BASE + .24)], [[BASE + .246, .54]], [rear_side[0]]]
outline = np.r_[bottom[:-1], rear_side, pillar_d[::-1][1:], gutter[::-1][1:], pillar_a[::-1][1:], hood_side[::-1][1:], front_side[::-1][1:-1]]

# ---- flanks: one long door and a quarter window, each in its own rubber
WF = Polygon(rounded([(.592, .912), (.75, 1.048), (.92, 1.183), (1.010, 1.250), (1.065, 1.272), (1.20, 1.283), (1.655, 1.287), (1.662, .912)], [.012, .1, .1, .05, .05, .1, .014, .014]))
WQ = Polygon(rounded([(1.782, .912), (1.756, 1.288), (2.110, 1.286), (2.185, 1.262), (2.655, .938), (2.640, .912)], [.014, .014, .05, .05, .018, .012]))
door_rear = spline([(1.703, 1.303), (1.722, 1.09), (1.737, .90), (1.743, .74), (1.742, .55), (1.732, .42), (1.700, .3225)], S)
door_front = spline([(.545, .905), (.500, .866), (.474, .800), (.466, .72), (.463, .60), (.462, .45), (.462, .3225)], S)
sill = np.array([(.462, .3225), (1.700, .3225)])
over = np.r_[spline([(.545, .905), (.72, 1.054), (.90, 1.198), (.995, 1.266), (1.060, 1.293), (1.20, 1.301)], S), [(1.703, 1.303)]]
gaps = [door_front, door_rear, sill, over]
# rings that follow the flare, so its light runs clean round the wheel
rings = [Polygon(arch(x0, ZA, RA * k, RB * k, 41, 2.1)).buffer(0) for x0 in (0, BASE) for k in (1.25, 1.225, 1.20, 1.175, 1.15, 1.12, 1.09, 1.06, 1.03)]
CORNER = np.array([(-.9, .592), (-.505, .592), (-.516, .727), (-.9, .727)])
AMBER = rounded([(-.9, .628), (-.553, .628), (-.557, .692), (-.9, .692)], .004)
# Bands of the tail lamps, the same on the gate, the corner and the flank: a dark
# red foot, amber and smoked glass, and the red that lights up.
L0, L1, L2, L3, BAR = .632, .651, .705, .812, .766
band = lambda y0, y1, z0, z1: Polygon([(y0, z0), (y1, z0), (y1, z1), (y0, z1)])
STOP = Polygon(rounded([(2.962, L0), (3.3, L0), (3.3, L3), (2.970, L3)], [.010, 0, 0, .008]))
SEAM = np.r_[along([(2.352, 1.290), (2.915, .966)], S), spline([(2.915, .966), (2.948, .938), (2.963, .900), (2.968, L3 + .006)], .02)[1:]]
cup = rounded([(1.476, .716), (1.622, .716), (1.622, .782), (1.476, .782)], .010)
flank = [dict(at=g, mat='pintura') for g in rings]
flank += [dict(at=line(g, .0045), mat='hueco', depth=.012, wall='hueco') for g in (*gaps, SEAM)]
flank += [dict(at=w.buffer(b), mat='negro', depth=d, wall='negro') for w, b, d in ((WF, .011, .005), (WQ, .020, .001))]
flank += [dict(at=w, mat=None, wall='negro', deep=.014) for w in (WF, WQ)]
flank += [dict(at=cup, mat='pintura', depth=.018, wall='pintura')]
flank += [dict(at=Polygon(CORNER).buffer(.006, join_style='mitre'), mat='negro', depth=.002, wall='negro'), dict(at=CORNER, mat='faro', depth=-.001, wall='negro'), dict(at=AMBER, mat='direccional', depth=-.002, wall='direccional')]
flank += [dict(at=STOP.buffer(.006), mat='negro', depth=.002, wall='negro'), dict(at=STOP, mat='adorno_oscuro', depth=-.001, wall='negro'),
          dict(at=STOP.intersection(band(2, 4, L1, L2)), mat='ambar', depth=-.001, wall='negro'), dict(at=STOP.intersection(band(2, 4, L2 + .003, L3)), mat='stop', depth=-.001, wall='negro')]
xs = np.linspace(-.60, 2.96, 90)
# the character line itself, a groove no wider than a pencil stroke
flank.insert(len(rings), dict(at=line(np.c_[xs, crease(xs)][2:-1] + [0, .0015], .0065), mat='pintura', depth=.005, wall='pintura'))
c.panel('flanco', 'pintura', side, outline, flank, S, folds=[np.c_[xs, crease(xs) + d] for d in (-.0025, .0015)] + [np.array([(.35, z), (2.05, z)]) for z in (.318, .324)])
for w in (WF, WQ):
    c.panel('vidrio puerta', 'vidrio', side, w.buffer(.004), step=.06, offset=-.010)
y = fl(side, 1.55, .77)[1]
c.box('manija', 'negro', (1.549, y - .001, .767), (.142, .018, .030), .006, cells=1)
c.box('manija', 'negro_claro', (1.549, y + .0084, .771), (.126, .002, .010), .001, cells=1)
c.lathe('cerradura', 'cromo', [(0, .003), (.009, .003), (.011, -.003)], fl(side, 1.665, .760), 14, mirror=True)
# black drip rail over the doors and down the pillar
q = side(*along(np.r_[pillar_a[2:], gutter[1:]], count=70).T)
c.sweep('canal', 'negro', q + [0, .0015, .001], [(-.0035, -.004), (.004, -.004), (.004, .003), (-.0035, .003)], caps=False)
top_line = np.r_[pillar_a[-1:], gutter[1:]]
# rubbing strip in three pieces, black, with a groove along it
for a, b in ((.385, .454), (.472, 1.728), (1.750, 2.048)):
    q = rounded([(a, .447), (b, .447), (b, .493), (a, .493)], .006)
    c.panel('moldura', 'negro', side, q, [dict(at=Polygon(q).buffer(-.0006), mat='negro', depth=0, wall='negro', deep=.016)] +
            [dict(at=[(a, z), (b, z), (b, z + .004), (a, z + .004)], mat='hueco', depth=.002, wall='negro') for z in (.459, .478)], .05, offset=.013)
# fuel flap, on the left only
flap = rounded([(2.560, .672), (2.695, .672), (2.695, .790), (2.560, .790)], .02)
c.panel('tapa gasolina', 'hueco', side, Polygon(flap).buffer(.0018).difference(Polygon(flap).buffer(-.0018)), step=.02, mirror=False, offset=.0007)

# ---- arches
for A, x0 in ((FA, 0), (BA, BASE)):
    e = side(A[:, 0], A[:, 1])
    inner = e - [0, .024, 0]
    inner[:, 0] = x0 + (inner[:, 0] - x0) * .985
    c.sheet('labio', 'pintura', [e, inner], None)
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


# ---- nose
nose_top = np.c_[np.linspace(0, ny[-1], 30), np.full(30, nz[-1])]
nose_poly = np.r_[[[0, nz[0]]], np.c_[ny, nz], nose_top[::-1][1:]]
LAMP = Polygon(rounded([(.352, .592), (.9, .592), (.9, .727), (.405, .727), (.362, .700)], [.006, 0, 0, .030, .025])).intersection(Polygon(nose_poly))
MAIN = LAMP.intersection(Polygon([(.3, .5), (.618, .5), (.618, .8), (.3, .8)]))
SIDE_ = LAMP.intersection(Polygon([(.624, .5), (.9, .5), (.9, .8), (.624, .8)]))
GRILL = Polygon([(-.1, .590), (.338, .590), (.346, .700), (-.1, .700)])
c.panel('frente', 'pintura', nose, nose_poly, [
    dict(at=[(-.1, .5), (.9, .5), (.9, .590), (-.1, .590)], mat='negro', depth=.004, wall='negro'),
    dict(at=GRILL.buffer(.007, join_style='mitre'), mat='negro', depth=-.002, wall='negro'), dict(at=GRILL, mat='hueco', depth=.034, wall='negro'),
    dict(at=LAMP.buffer(.006), mat='negro', depth=.004, wall='negro'), dict(at=SIDE_, mat=None, wall='negro', deep=.03),
    dict(at=MAIN, mat=None, wall='negro', deep=.040)], .024, out=(-1, 0, 0))
# grille: four black bars that lean forward, and the round badge
for z in (.604, .631, .658, .685):
    q = np.linspace(0, .337 + (z - .59) * .07, 16)
    c.sweep('persiana', 'negro', nose(q, np.full(16, z)) + [.012, 0, 0], [(-.013, -.0085), (-.009, -.0085), (.013, .0045), (.013, .0075), (-.013, .0060)], caps=False)


def badge(obj, at, right, up, r, flat=.92):
    """The maker's ring with the two wings that meet in the middle."""
    at, right, up = (np.array(v, float) for v in (at, right, up))
    out = -np.cross(right, up)
    put = lambda a, b, d: at + np.asarray(a)[..., None] * right + np.asarray(b)[..., None] * up + d * out
    t = np.linspace(0, 2 * np.pi, 41)
    q = np.linspace(0, 2 * np.pi, 9)[:-1]
    c.sheet(obj, 'cromo', np.stack([[put(np.cos(a) * (r + .09 * r * np.cos(b)), np.sin(a) * (r + .09 * r * np.cos(b)) * flat, .004 + .06 * r * np.sin(b)) for b in q] for a in t]), None, False, closed=True)
    wing = np.array([(0, -.42), (.30, -.10), (.62, .22), (.90, .34), (.93, .12), (.66, .02), (.42, -.30), (.30, -.70), (.12, -.72), (0, -.60)])
    wing = Polygon(np.r_[wing, (wing * [-1, 1])[::-1]] * r * [1, flat]).buffer(0)
    c.panel(obj, 'cromo', lambda a, b: put(a, b, .005), wing, [dict(at=wing.buffer(-.0002), mat='cromo', depth=0, wall='cromo', deep=.004)], r / 2, out=tuple(out), mirror=False)


badge('emblema', fl(nose, 0, .645) + [-.004, 0, 0], (0, 1, 0), (.25, 0, .97), .036)


# lamps: fluted bowl, amber corner beside the split, and the lens
def bowl(y, z):
    dish = .040 * np.clip(1 - ((y - .493) / .165) ** 2, 0, 1) * np.clip(1 - ((z - .660) / .078) ** 2, 0, 1) ** .6
    return nose(y, z) + np.stack([.010 + dish + .0011 * np.abs(np.sin(y * 210)), 0 * y, 0 * y], -1)


c.panel('frente', 'faro', bowl, MAIN, step=.007, out=(-1, 0, 0))
c.lathe('frente', 'cromo', [(0, .012), (.010, .013), (.013, .020), (.013, .040)], fl(nose, .493, .660), 18, axis=0, mirror=True)
c.panel('frente', 'faro', lambda y, z: nose(y, z) + np.stack([.007 + .0012 * np.abs(np.sin(y * 260)), 0 * y, 0 * y], -1), SIDE_, step=.007, out=(-1, 0, 0))
c.panel('farola', 'lente', nose, SIDE_, step=.04, out=(-1, 0, 0), offset=-.001)
c.panel('farola', 'lente', nose, MAIN, step=.04, out=(-1, 0, 0), offset=-.001)

# ---- bonnet
zs = np.linspace(0, 1, 26)
base = screen(zs, np.zeros(26))
hood_edge = np.c_[hx, side(hx, crest(hx))[:, 1] - .016]
fy = np.linspace(0, ny[-1] - .012, 30)
hood_front = np.c_[nose(fy, np.full(30, .757))[:, 0] + .004, fy]
hood_edge[0] = hood_front[-1]
cowl = np.c_[base[:, 0] - .014, base[:, 1]]
yy = np.linspace(0, .672, 24)
back_of = lambda y: .292 + .120 * (np.abs(y) / .672) ** 2.4
rear_gap = np.c_[back_of(yy), yy]
side_gap = spline([(.412, .672), (.3, .680), (0, .687), (-.25, .689), (-.45, .686), (-.575, .680)], S)
well = Polygon(np.r_[np.c_[back_of(yy) + .006, yy], np.c_[np.interp(yy, base[:, 1], base[:, 0]) - .022, yy][::-1]]).buffer(0)
fx = np.linspace(-.60, .42, 28)
fold = [dict(at=np.r_[[(-.60, -.1)], np.c_[fx, .385 + .11 * step((fx + .6) / 1.0) - d], [(.42, -.1)]], mat='pintura') for d in (-.004, .008, .018, .028, .037, .049)]
c.panel('capo', 'pintura', hood, np.r_[hood_front, hood_edge[1:], cowl[::-1]], fold + [
    dict(at=line(np.r_[rear_gap, side_gap[1:]], .005), mat='hueco', depth=.012, wall='hueco'),
    dict(at=well, mat='negro', depth=.012, wall='negro')], S, out=(0, 0, 1))
# air intake: fine slats across the well in front of the screen
for y0, y1 in ((.04, .30), (.34, .60)):
    for y in np.arange(y0, y1, .0125):
        a, b = back_of(y) + .016, np.interp(y, base[:, 1], base[:, 0]) - .034
        c.sweep('rejilla', 'negro_claro', hood(np.linspace(a, b, 3), np.full(3, y)) - [0, 0, .011], [(-.0018, -.002), (.0018, -.002), (.0018, .003), (-.0018, .003)], caps=False)
HS = c.blend('capo', 'pintura', *F(hood, hood_edge, (0, 0, 1)), *F(side, hood_side, (0, 1, 0)), 5, 1.)
HN = c.blend('capo', 'pintura', *F(hood, hood_front, (0, 0, 1)), *F(nose, nose_top, (-1, 0, 0)), 4, 1.)
NS = c.blend('frente', 'pintura', *F(nose, np.c_[ny, nz], (-1, 0, 0)), *F(side, front_side, (0, 1, 0)), 7, 1.)
c.corner('frente', 'pintura', HS[:, 0], NS[:, -1], HN[:, -1], (-1, 1, 1))


def wrap(name, mat, strip, z0, z1, out, fat=.0012):
    """Carry a lamp round the corner of the body, over the painted joint."""
    z = np.linspace(z0, z1, max(2, int((z1 - z0) / .010)))
    p = np.stack([np.stack([np.interp(z, row[:, 2], row[:, k]) for k in range(3)], -1) for row in strip])
    c.sheet(name, mat, p + unit(np.array([*out, 0.])) * fat, (*out, 0))


wrap('frente esquina', 'negro', NS, .535, .733, (-1, 1), .0004)
wrap('frente esquina', 'faro', NS, .592, .727, (-1, 1))
wrap('frente esquina', 'direccional', NS[2:], .628, .692, (-1, 1), .0024)

# ---- screen, roof, tail glass
ps = c.pane('parabrisas', screen, (-1, 0, 1), (.035, .045))
pb = c.pane('vidrio porton', back, (1, 0, 1), (.040, .050))
HP = c.blend('capo', 'negro', *F(hood, along(cowl, count=26), (0, 0, 1)), *F(screen, ps['low'], (-1, 0, 1)), 3, .6)
PS = c.blend('paral', 'pintura', *F(screen, ps['edge'], (-1, 0, 1)), *F(side, along(pillar_a, count=30), (0, 1, 0)), 5, 1.)
c.corner('capo', 'pintura', HS[:, -1], PS[:, 0], HP[:, -1], (-1, 1, 1))
a = screen(zs, np.ones(26))
roof_front = np.c_[a[:, 0] + .022, a[:, 1] * 1.012]
d = back(zs, np.ones(26))
roof_rear = np.c_[d[:, 0] - .016, d[:, 1] * 1.01]
rx = np.linspace(roof_front[-1, 0], roof_rear[-1, 0], 44)
roof_side = np.c_[rx, side(rx, rail(rx))[:, 1] - .018]
roof_side[0], roof_side[-1] = roof_front[-1], roof_rear[-1]
c.panel('techo', 'pintura', roof, np.r_[roof_front, roof_side[1:], roof_rear[::-1][1:]], step=.035, out=(0, 0, 1))
RS = c.blend('techo', 'pintura', *F(roof, along(roof_side, count=44), (0, 0, 1)), *F(side, along(top_line, count=44), (0, 1, 0)), 4, 1.)
PR = c.blend('techo', 'pintura', *F(screen, ps['high'], (-1, 0, 1)), *F(roof, roof_front, (0, 0, 1)), 4, 1.)
BR = c.blend('techo', 'pintura', *F(back, pb['high'], (1, 0, 1)), *F(roof, roof_rear, (0, 0, 1)), 4, 1.)
BS = c.blend('paral', 'pintura', *F(back, pb['edge'][::-1], (1, 0, 1)), *F(side, along(pillar_d, count=30), (0, 1, 0)), 7, 1.)
c.corner('techo', 'pintura', PS[:, -1], RS[:, 0], PR[:, -1], (-1, 1, 1))
c.corner('techo', 'pintura', BS[:, 0], RS[:, -1], BR[:, -1], (1, 1, 1))

# ---- tail gate and lamps
tail_top = np.c_[np.linspace(0, ty[-1], 26), np.full(26, tz[-1])]
BT = c.blend('porton', 'pintura', *F(back, pb['low'], (1, 0, 1)), *F(tail, tail_top, (1, 0, 0)), 3, .8)
TS = c.blend('porton', 'pintura', *F(tail, np.c_[ty, tz], (1, 0, 0)), *F(side, rear_side, (0, 1, 0)), 7, 1.)
c.corner('porton', 'pintura', BS[:, -1], TS[:, -1], BT[:, -1], (1, 1, 1))
box = lambda y0, y1, z0, z1, r=0.: rounded([(y0, z0), (y1, z0), (y1, z1), (y0, z1)], r)
LAMP_IN = .410
CLUSTER = Polygon(rounded([(LAMP_IN, L0), (.9, L0), (.9, L3), (.500, L3), (LAMP_IN, BAR)], [.003, 0, 0, .006, .003]))
STRIP = band(-.1, .401, L0, BAR)
GRIP = Polygon(rounded([(-.1, BAR - .017), (.052, BAR - .017), (.066, BAR), (-.1, BAR)], [0, .006, 0, 0]))
inside = lambda y0, y1, z0, z1: CLUSTER.intersection(band(y0, y1, z0, z1))
c.panel('porton', 'pintura', tail, np.r_[[[0, tz[0]]], np.c_[ty, tz], tail_top[::-1][1:]], [
    dict(at=CLUSTER.union(STRIP.buffer(.001)).buffer(.007, join_style='mitre'), mat='negro', depth=.002, wall='negro'),
    dict(at=CLUSTER, mat='adorno_oscuro', depth=-.001, wall='adorno_oscuro'),
    dict(at=inside(.3, .566, L1, L2), mat='ahumado', depth=-.001, wall='negro'), dict(at=inside(.569, .9, L1, L2), mat='ambar', depth=-.001, wall='negro'),
    dict(at=inside(.3, .9, L2 + .003, 1), mat='stop', depth=-.001, wall='negro'),
    # the bar between the lamps is trim: it has no bulbs
    dict(at=STRIP, mat='adorno_oscuro', depth=-.001, wall='adorno_oscuro'),
    dict(at=band(-.1, .392, L1, L2 - .002), mat='adorno_naranja', depth=.001, wall='negro'),
    dict(at=band(-.1, .392, L2 + .003, BAR - .006), mat='adorno_rojo', depth=.001, wall='negro'),
    dict(at=GRIP, mat='adorno_oscuro', depth=.006, wall='adorno_oscuro')], .024, out=(1, 0, 0),
    folds=[np.array([(0, CREASE + d), (.9, CREASE + d)]) for d in (-.004, .004)])
wrap('luz esquina', 'negro', TS, L0 - .006, L3 + .006, (1, 1), .0004)
for mat, z0, z1 in (('adorno_oscuro', L0, L1), ('ambar', L1, L2), ('stop', L2 + .003, L3)):
    wrap('luz esquina', mat, TS, z0, z1, (1, 1))
badge('chapa', fl(tail, 0, .894) + [.001, 0, 0], (0, -1, 0), (-.27, 0, .963), .036)
c.lathe('chapa', 'negro', [(0, .007), (.010, .007), (.012, .004), (.013, -.004)], fl(tail, 0, .816), 18, axis=0)
c.lathe('chapa', 'cromo', [(0, .0085), (.0065, .0085), (.0075, .006)], fl(tail, 0, .816), 14, axis=0)
# dark letters with a bright edge, and a dark plate under "coupé"
for text, at, tall, wide in (('323', (.590, .880), .034, 1.45), ('mazda', (-.590, .880), .024, 1.5)):
    word(text, at, tall, 'cromo', tail, 0, .002, wide, .17)
    word(text, at, tall, 'negro', tail, 0, .0035, wide, .06)
c.panel('letrero', 'negro', lambda y, z: tail(y, z) + [.0015, 0, 0], Polygon(rounded([(.368, .864), (.512, .864), (.512, .884), (.368, .884)], .003)), step=.03, out=(1, 0, 0), mirror=False)
word('COUPÉ', (.440, .873), .011, 'cromo', tail, 0, .003, 2.0, .06)


# ---- bumpers: each one moulding from arch to arch, painted like the body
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
        edge = x0 + sense * (RA - .004) * (1 - z ** 2.1) ** (1 / 2.1)
        i = np.argmax((p[:, 0] - edge) * sense < 0)
        out.append((u[i], a))
    return np.r_[[[0, f.low]], out, [[0, f.high]]]


# edges laid along the tight bends, so that they stay straight all the way round
bends = lambda f, at, mat='negro': [dict(at=[(-.1, f.low - .01), (3, f.low - .01), (3, v), (-.1, v)], mat=mat) for v in sorted(at, reverse=True)]
front = moulding(-.300, -1, 4.2, [(.222, -.640, .260, .690), (.236, -.688, .248, .716), (.255, -.706, .256, .732), (.33, -.734, .33, .765), (.392, -.750, .392, .786), (.400, -.755, .398, .790), (.415, -.773, .412, .808), (.44, -.781, .44, .8175),
                                  (.49, -.784, .49, .8215), (.525, -.780, .525, .820), (.545, -.768, .543, .812), (.560, -.744, .5535, .797), (.600, -.685, .5560, .745)])
mouth = rounded([(-.1, .322), (.300, .322), (.330, .372), (-.1, .372)], [0, .008, .008, 0])
duct = rounded([(.345, .322), (.520, .322), (.555, .372), (.375, .372)], .008)
c.panel('bumper', 'pintura', front, reach(front, 0, -1), bends(front, (.236, .255, .392, .400, .415, .44, .525, .545, .560, .575), 'pintura') + [
        dict(at=m, mat='hueco', depth=.045, wall='pintura') for m in (mouth, duct)] + [dict(at=box(.470, .650, .444, .492, .005), mat='negro', depth=.010, wall='negro')], .026, out=(-1, 0, 0))
c.panel('bumper', 'direccional', lambda a, b: front(a, b) + np.stack([.002 + .0012 * np.abs(np.sin(a * 210)), 0 * a, 0 * a], -1), box(.476, .644, .449, .487, .004), step=.011, out=(-1, 0, 0))
rear = moulding(2.600, 1, 4.4, [(0.275, 3, 0.32, 0.69), (0.29, 3.058, 0.307, 0.72), (0.31, 3.082, 0.3158, 0.738), (0.38, 3.112, 0.3947, 0.775), (0.418, 3.126, 0.4396, 0.792), (0.426, 3.136, 0.446, 0.798), (0.442, 3.154, 0.462, 0.8125),
                                (0.49, 3.166, 0.512, 0.8215), (0.525, 3.163, 0.547, 0.82), (0.547, 3.149, 0.567, 0.812), (0.562, 3.122, 0.5775, 0.795), (0.602, 3.06, 0.58, 0.74)])
c.panel('bumper', 'pintura', rear, reach(rear, BASE, 1), bends(rear, (.290, .310, .418, .426, .442, .525, .547, .562, .577), 'pintura') + [
        # the lower half steps in beside the plate
        dict(at=box(.250, 1.6, .312, .416, 0), mat='pintura', depth=.008, wall='pintura')], .026, out=(1, 0, 0))

# ---- mud flaps, underbody and exhaust
for x, z, tall in ((.372, .245, .200), (2.785, .290, .260)):
    c.box('faldilla', 'negro', (x, .690, z), (.006, .170, tall), .002, np.array([[1, 0, -.10], [0, 1, 0], [.10, 0, 1]]), 1)
c.solid('piso', 'chasis', [[-.62, .58, .28], [-.33, .66, .27], [-.33, .52, .26], [.33, .52, .22], [.33, .74, .228], [2.07, .74, .228], [2.07, .52, .25], [2.73, .52, .27], [2.73, .66, .29], [3.03, .62, .30],
                            [-.66, 0, .27], [-.33, 0, .24], [.33, 0, .21], [2.07, 0, .23], [2.73, 0, .26], [3.05, 0, .30]],
        [[0, 1, 11], [0, 11, 10], [1, 2, 11], [2, 3, 12], [2, 12, 11], [3, 4, 12], [4, 5, 13], [4, 13, 12], [5, 6, 13], [6, 7, 14], [6, 14, 13], [7, 8, 14], [8, 9, 15], [8, 15, 14]])
c.box('mofle', 'escape', (2.88, -.40, .285), (.30, .18, .11), .045, mirror=False)
c.rod('mofle', 'escape', [(2.5, -.34, .265), (2.86, -.44, .280), (3.120, -.47, .278)], .024, 14, mirror=False)
c.lathe('mofle', 'hueco', [(0, .004), (.0215, .004), (.022, 0)], (3.119, -.47, .278), 14, axis=0)


# ---- small parts outside
def wiper(glass_, s0, s1, foot, t0=.055, t1=.115, sense=-1):
    q = [glass_(np.array(s), np.array(t)) + [.012 * sense, 0, .012] for s, t in zip(np.linspace(s0, s1, 7), np.linspace(t0, t1, 7))]
    c.sweep('escobilla', 'negro', q, [(-.004, -.009), (.004, -.009), (.005, .008), (-.005, .008)], mirror=False)
    m = q[3] + np.array([.010 * sense, 0, .012])
    foot = np.array(foot)
    c.lathe('escobilla', 'negro', [(0, .014), (.012, .012), (.014, -.010)], foot, 12, axis=2)
    c.rod('escobilla', 'negro', [foot + [0, 0, .010], (foot + m) / 2 + [.012 * sense, 0, .014], m], .0055, 8, mirror=False)


wiper(screen, .80, .04, (.372, .52, .950))
wiper(screen, -.02, -.76, (.345, -.10, .960))
wiper(back, .10, -.78, (2.925, -.06, .952), .10, .125, 1)
# door mirrors: a shell on a short foot that leaves the black corner of the glass
y = fl(side, .64, .95)[1]
# the aerial slides into the left pillar: only its tip shows
tip = fl(side, .970, 1.275)
c.rod('antena', 'negro', [tip - [.05, 0, .034], tip + [.012, .004, .022]], .006, 8, mirror=False)
a = .30
turn = np.array([[np.cos(a), np.sin(a), 0], [-np.sin(a), np.cos(a), 0], [0, 0, 1]])
taper = lambda v: np.c_[v[:, 0] + .10 * np.maximum(v[:, 1], 0), v[:, 1], v[:, 2] * (1 - .22 * (v[:, 1] + .09)) + .10 * np.maximum(-v[:, 1], 0) * (v[:, 2] < 0)]
c.box('espejo ext', 'negro', (.700, y + .128, .965), (.092, .200, .118), .034, turn, 3, shape=taper)
c.solid('espejo ext', 'negro', [(.592, y + .012, .908), (.716, y + .010, .908), (.716, y - .030, 1.004), (.640, y - .010, .950), (.640, y + .062, .925), (.722, y + .060, .925), (.722, y + .055, .985), (.655, y + .060, .975)],
        [[0, 1, 5], [0, 5, 4], [1, 2, 6], [1, 6, 5], [2, 3, 7], [2, 7, 6], [3, 0, 4], [3, 4, 7]])
c.box('espejo luna', 'espejo', np.array([.700, y + .128, .965]) + turn @ [.0470, .002, 0], (.003, .166, .092), .0012, turn, 1, shape=taper)


# ---- wheel, 155 SR 13 on the alloy wheel with five windows
def wheel(x0, y0):
    R, at = .285, (x0, y0, .285)
    tyre = [(.166, -.058), (.172, -.066), (.196, -.0775), (.224, -.0800), (.250, -.0755), (.272, -.066), (.281, -.055)]
    for g in (-.034, -.0115, .0115, .034):
        tyre += [(R, g - .0055), (.2785, g - .003), (.2785, g + .003), (R, g + .0055)]
    tyre += [(.281, .055), (.272, .066), (.250, .0755), (.224, .0800), (.196, .0775), (.172, .066), (.166, .058)]
    c.lathe('rueda', 'llanta', tyre, at, 56, 32, mirror=True)
    c.lathe('rueda', 'rin', [(.166, -.058), (.160, -.062), (.150, -.04), (.148, -.02), (.148, .016), (.153, .034), (.156, .050), (.160, .060), (.167, .068), (.175, .070), (.179, .066), (.177, .060)], at, 56, 40, mirror=True)
    # a broad dished star: the hub stands level with the rim and the spokes dip
    prof = curve((0, .050), (.052, .050), (.064, .046), (.080, .040), (.100, .039), (.122, .043), (.138, .047), (.152, .046))
    disc = lambda a, b: np.stack([x0 + a, y0 + prof(np.hypot(a, b)), R + b], -1)
    t = np.linspace(0, 2 * np.pi, 81)[:-1]
    slots = []
    for i in range(5):
        a = np.pi / 2 + i * 2 * np.pi / 5
        # wide at the rim, narrow and round towards the hub
        q = np.array([[.074, 0], [.084, -.30], [.108, -.40], [.134, -.405], [.140, -.2], [.141, 0], [.140, .2], [.134, .405], [.108, .40], [.084, .30]])
        slots.append(dict(at=rounded(np.c_[q[:, 0] * np.cos(a + q[:, 1]), q[:, 0] * np.sin(a + q[:, 1])], .016), mat=None, wall='rin', deep=.026))
    c.panel('rueda', 'rin', disc, np.c_[np.cos(t), np.sin(t)] * .1535, slots + [dict(at=np.c_[np.cos(t), np.sin(t)] * .027, mat='rin', depth=-.003, wall='rin')], .015)
    c.lathe('rueda', 'chasis', [(0, -.012), (.146, -.012), (.146, -.030)], at, 32, mirror=True)
    for i in range(4):
        a = np.pi / 4 + i * np.pi / 2
        c.lathe('rueda', 'cromo', [(0, .058), (.0080, .057), (.0095, .046)], (x0 + .042 * np.cos(a), y0, R + .042 * np.sin(a)), 6, 30, mirror=True)


wheel(0, .695)
wheel(BASE, .7075)

if '--sin-cabina' not in sys.argv:
    from mazda323_cabina import cabin
    cabin(c, side, rail, roof, screen, back, tail, WF, WQ, outline)
    # no bare paint on the inside of the pillars, the gutters and the gate
    c.sheet('forro', 'techo_int', PS + [.010, -.014, -.010], (1, -1, 0))
    c.sheet('forro', 'techo_int', BS + [-.012, -.012, -.010], (-1, -1, 0))
    c.sheet('forro', 'techo_int', RS + [0, -.010, -.014], (0, -1, -1))
    c.sheet('forro', 'negro', BT + [-.014, 0, -.006], (-1, 0, -1))
    c.corner('forro', 'negro', *(q + [.014, -.018, -.006] for q in (HS[:, -1], PS[:, 0], HP[:, -1])), (1, -1, -1))

COLOURS = dict(pintura=dict(rgb=(176, 22, 28), rough=.3), vidrio=dict(rgb=(28, 38, 40), rough=.05, alpha=.3), lente=dict(rgb=(235, 240, 242), rough=.05, alpha=.2),
               negro=dict(rgb=(26, 27, 29), rough=.5), negro_claro=dict(rgb=(66, 67, 70), rough=.5), hueco=dict(rgb=(8, 8, 9), rough=.9), cromo=dict(rgb=(208, 210, 213), rough=.15, metal=1),
               faro=dict(rgb=(222, 226, 229), rough=.2, metal=.6), stop=dict(rgb=(160, 14, 18), rough=.2), direccional=dict(rgb=(222, 106, 14), rough=.2), reversa=dict(rgb=(228, 230, 230), rough=.2),
               espejo=dict(rgb=(190, 200, 206), rough=.04, metal=1), llanta=dict(rgb=(27, 27, 28), rough=.9), rin=dict(rgb=(182, 185, 189), rough=.4, metal=.5), freno=dict(rgb=(52, 48, 46), rough=.8),
               chasis=dict(rgb=(22, 22, 23), rough=.95), opaco=dict(rgb=(142, 84, 82), rough=.2), adorno_rojo=dict(rgb=(150, 16, 20), rough=.2), adorno_oscuro=dict(rgb=(86, 12, 18), rough=.2), adorno_naranja=dict(rgb=(186, 72, 26), rough=.2), ahumado=dict(rgb=(66, 52, 54), rough=.2), ambar=dict(rgb=(140, 62, 30), rough=.2), azul=dict(rgb=(40, 70, 150), rough=.4), timon=dict(rgb=(98, 100, 102), rough=.6), dash=dict(rgb=(45, 47, 50), rough=.75), panel=dict(rgb=(60, 64, 71), rough=.75), escape=dict(rgb=(110, 106, 102), rough=.6, metal=.5), gris=dict(rgb=(104, 108, 112), rough=.75), gris_oscuro=dict(rgb=(64, 67, 71), rough=.8), gris_claro=dict(rgb=(134, 137, 139), rough=.75),
               tela=dict(rgb=(110, 112, 120), rough=.95), vinilo=dict(rgb=(52, 49, 50), rough=.6), alfombra=dict(rgb=(40, 40, 43), rough=1), pantalla=dict(rgb=(14, 14, 16), rough=.35), lamina=dict(rgb=(70, 92, 84), rough=.3), techo_int=dict(rgb=(176, 172, 162), rough=.95))
# recesses that cross the centre line need no wall there
for parts in c.pieces.values():
    for i, (v, n, f, uv) in enumerate(parts):
        parts[i] = v, n, f[~(np.abs(v[f][:, :, 1]) < 1e-6).all(1)], uv
c.save(sys.argv[1], COLOURS)
total = c.count()
print(sum(total.values()), 'triangles')
b = np.concatenate([p[0] for k, q in c.pieces.items() if k[0] not in ('antena', 'espejo ext', 'espejo luna') for p in q])
print('size', np.ptp(b, axis=0).round(3), 'min', b.min(0).round(3), 'max', b.max(0).round(3))
