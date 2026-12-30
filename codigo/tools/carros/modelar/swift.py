"""Chevrolet Swift GTi 1.3 twin cam, three doors, as sold in Colombia.

usage: python3 swift.py salida.glb

Overall sizes: 3650 long, 1590 wide, 1330 high, 2265 between axles. Proportions
were measured on the side, front and rear views that Juan sent, and the shapes
follow his photographs. The nose and the tail are single skins that wrap
from the centre line round to the wheels, so the lamps turn the corner.
The cabin comes from src/cars/bogota/cabins.js.
"""
import sys

import numpy as np
from scipy.interpolate import PchipInterpolator
from shapely.geometry import Polygon

from malla import Car, along, arch, curve, line, rounded, spline, unit

BASE, S = 2.265, .03
c = Car()
F = c.frame
FOLD = .734
fl = lambda f, u, v: f(np.array([float(u)]), np.array([float(v)]))[0]
step = lambda t: np.clip(t, 0, 1) ** 2 * (3 - 2 * np.clip(t, 0, 1))

# ---- the flanks, with the soft flare round each wheel
RA, ZA = .318, .285
section = curve((.18, .742), (.25, .752), (.35, .762), (.45, .768), (.55, .769), (.65, .763), (.75, .750), (.82, .737), (.88, .717), (.93, .698), (1.0, .668), (1.1, .622), (1.2, .574), (1.26, .541), (1.32, .506))
plan = curve((-.75, -.050), (-.50, -.020), (-.34, -.009), (-.1, -.003), (.3, 0), (1.2, .002), (2.0, 0), (2.4, -.004), (2.70, -.014), (3.0, -.040))


def flank(x, z):
    y = section(z) + plan(x)
    for x0 in (0, BASE):
        r = np.hypot(x - x0, (z - ZA) * 1.02)
        # the front one swells less and fades into the wing without an edge
        high, wide = (.017, .105) if x0 == 0 else (.026, .078)
        y = y + high * np.exp(-(np.maximum(r - RA, 0) / wide) ** 2) * step((.80 - z) / .16)
    return y


def side(x, z):
    x, z = np.broadcast_arrays(np.asarray(x, float), np.asarray(z, float))
    y = flank(x, z)
    # Above the front wheel the wing leans in to meet the fold by the bonnet.
    # The fold is dead straight from the lamp to the door: the top edge follows
    # a line in plan and the lean there changes evenly along it.
    a, b = JF, .41
    q = np.clip(x, a, b)
    top = shut_z(q) - roll_down(q)
    k, high = (q - a) / (b - a), top - .56
    here, over = flank(q, top), (flank(q, top) - flank(q, top - .002)) / .002
    ends = lambda x0: (flank(x0, float(shut_z(x0) - roll_down(x0))), float(shut_z(x0) - roll_down(x0)))
    door, zd = ends(b)
    miss = FOLD + (door - FOLD) * k - here
    turn = (-.40 + ((door - flank(b, zd - .002)) / .002 + .40) * k - over) * high
    w = np.clip((z - .56) / high, 0, 1.15)
    y = y + ((3 * miss - turn) * w ** 2 + (turn - 2 * miss) * w ** 3) * (x < b)
    # the crease that runs between the arches
    y = y - .005 * step((.493 - z) / .008) * step((x - .36) / .22) * step((1.92 - x) / .05)
    return np.stack([x, y, z], -1)


def wrap(joint, sense, power, rows, crown, lean=None):
    """Skin round one end. u is the way round from the centre line, in metres,
    and v runs up a list of (v, x at the centre line, z). It meets the flank
    at x = joint. crown(u) lifts the top edge and lean(u, v) lays the skin back."""
    v, x, z = np.array(rows, float).T
    px, pz = PchipInterpolator(v, x), PchipInterpolator(v, z)
    a = np.linspace(0, np.pi / 2, 6001)
    n = 2 / power
    length = abs(px(v[len(v) // 2]) - joint)
    q = np.c_[length * np.cos(a) ** n, .765 * np.sin(a) ** n]
    s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))]
    keep = np.r_[True, np.diff(s) > 1e-9]
    angle = PchipInterpolator(s[keep], a[keep])
    end = s[-1]

    def f(u, w):
        u, w = np.broadcast_arrays(np.asarray(u, float), np.asarray(w, float))
        w_ = np.clip(w, v[0], v[-1])

        t = angle(np.clip(np.abs(u), 0, end))
        deep = np.maximum(np.cos(t), 0) ** n
        beyond = np.maximum(np.abs(u) - end, 0)
        xx = joint + (px(w_) - joint) * deep - sense * beyond
        if lean:
            xx = xx + lean(np.abs(u) / end, w_)
        zz = pz(w_) + (w - w_) + crown(np.abs(u) / end) * step((w_ - .57) / (v[-1] - .57))
        yy = side(xx, zz)[..., 1] * np.maximum(np.sin(t), 0) ** n * np.sign(np.where(u == 0, 1, u))
        return np.stack([xx, yy, zz], -1)
    f.end, f.top, f.bottom = end, v[-1], v[0]
    return f


JF, JR = -.36, 2.655
# The bonnet: its shut line runs almost straight from the split in the lamps to
# the corner of the windscreen. shut is how far out it lies, shut_z how high.
shut = curve((-.56, .630), (-.47, .634), (-.36, .638), (0, .636), (.385, .633))
shut_z = curve((-.56, .692), (-.50, .710), (-.36, .746), (-.20, .784), (0, .822), (.2, .853), (.385, .889))
nose = wrap(JF, -1, 3.0, [(.185, -.600, .196), (.205, -.628, .200), (.232, -.650, .224), (.27, -.660, .270), (.315, -.667, .315), (.345, -.700, .345), (.375, -.722, .372), (.42, -.727, .42), (.468, -.727, .468), (.496, -.725, .494),
                             (.507, -.716, .506), (.530, -.707, .530), (.555, -.702, .555), (.575, -.698, .575), (.62, -.686, .62), (.66, -.656, .655), (.685, -.612, .675)], lambda q: .035 * step((q - .25) / .4) - .029 * step((q - .70) / .13) + .008 * step((q - .82) / .18),
            lambda q, w: .055 * step((q - .28) / .32) * (1 - step((q - .74) / .26)) * np.clip((w - .575) / .1, 0, 1.1)
            - .044 * np.clip((w - .655) / .030, 0, 1) ** 1.5 * step((q - .64) / .22) * np.clip(1 - q ** 4, 0, 1) ** .4)
belt = curve((.40, .862), (.9, .862), (1.5, .872), (2.2, .888), (2.70, .902))
tail = wrap(JR, 1, 4.2, [(.215, 2.800, .240), (.24, 2.850, .250), (.27, 2.872, .276), (.33, 2.888, .33), (.40, 2.905, .40), (.47, 2.920, .47), (.525, 2.925, .525), (.552, 2.922, .550), (.572, 2.905, .567),
                             (.590, 2.872, .580), (.605, 2.856, .592), (.66, 2.853, .645), (.74, 2.852, .735), (.80, 2.850, .80), (.85, 2.846, .85), (.890, 2.838, .888)], lambda q: .012 * q)

hood_mid = curve((-.68, .664), (-.60, .698), (-.50, .729), (-.42, .751), (-.30, .780), (-.15, .815), (0, .847), (.15, .879), (.26, .901), (.40, .925))
# Past the shut line the wing goes on level for a hand's breadth at most and
# rolls over: this edge is as straight as the line, and parallel to it.
EDGE = .012
roll_down = curve((-.36, .054), (.41, .036))


def hood(x, y):
    return np.stack([x, y, hood_mid(x) - (hood_mid(x) - shut_z(x)) * np.abs(y / shut(x)) ** 3], -1)


roof_mid = curve((.96, 1.284), (1.10, 1.307), (1.25, 1.319), (1.45, 1.326), (1.65, 1.329), (1.95, 1.322), (2.2, 1.305), (2.45, 1.281), (2.6, 1.266))
rail = curve((1.0, 1.236), (1.08, 1.250), (1.2, 1.260), (1.45, 1.267), (1.7, 1.270), (2.0, 1.262), (2.2, 1.249), (2.36, 1.234))


def roof(x, y):
    ye = side(x, rail(x))[..., 1] - .018
    lo, hi = rail(x) + .013, roof_mid(x)
    return np.stack([x, y, hi - (hi - lo) * np.abs(y / ye) ** 2.5], -1)


def glass(bottom, top, swell, bend):
    (b0, b1, bz0, bz1, bw), (t0, t1, tz0, tz1, tw) = bottom, top

    def f(s, t):
        q = np.abs(s) ** bend
        b = np.stack([b0 + (b1 - b0) * q, s * bw, bz0 + (bz1 - bz0) * q], -1)
        a = np.stack([t0 + (t1 - t0) * q, s * tw, tz0 + (tz1 - tz0) * q], -1)
        t = np.asarray(t, float)[..., None]
        return b + (a - b) * t + np.array(swell) * (4 * t * (1 - t))
    return f


screen = glass((.262, .398, .910, .900, .662), (.955, 1.015, 1.287, 1.254, .514), (-.012, 0, .018), 2.3)
back = glass((2.842, 2.775, .900, .904, .612), (2.430, 2.385, 1.258, 1.226, .480), (.046, 0, .038), 3)

# ---- outlines of the flank
hx = np.linspace(JF, .41, 34)
hood_side = np.c_[hx, shut_z(hx) - roll_down(hx)]
# the front pillar keeps one width: the glass, the edge of the door and its
# window run side by side
glass_edge = screen(np.ones(30), np.linspace(.02, 1, 30))[:, [0, 2]]
pillar_a = np.r_[[hood_side[-1]], glass_edge + [.012, -.012]]
gx = np.linspace(pillar_a[-1, 0], 2.34, 48)
gutter = np.c_[gx, rail(gx)]
gutter[0] = pillar_a[-1]
low_rear = (JR, float(fl(tail, tail.end, tail.top)[2]))
pillar_d = spline(np.r_[[gutter[-1]], [(2.42, 1.196), (2.52, 1.095), (2.60, .985)], [low_rear]], S)
FA, BA = arch(0, ZA, RA, RA, squash=2.05), arch(BASE, ZA, RA, RA, squash=2.05)
fv = np.linspace(nose.bottom, nose.top, 34)
rv = np.linspace(tail.bottom, tail.top, 40)
fz, rz = nose(np.full(34, nose.end), fv)[:, 2], tail(np.full(40, tail.end), rv)[:, 2]
hood_side[0, 1] = fz[-1]
front_side, rear_side = np.c_[np.full(34, JF), fz], np.c_[np.full(40, JR), rz]
bottom = np.r_[[front_side[0]], [[-.335, .19]], FA, [[.34, .185]], [[1.93, .185]], BA, [[2.60, .215]], [rear_side[0]]]
outline = np.r_[bottom[:-1], rear_side, pillar_d[::-1][1:], gutter[::-1][1:], pillar_a[::-1][1:], hood_side[::-1][1:], front_side[::-1][1:-1]]

# ---- flanks: a black band of glass from the mirror to the tail, no pillars in paint
B = lambda x: float(belt(x))
band = Polygon(np.r_[[(.505, B(.505) + .006), (1.0, B(1) + .004), (1.5, B(1.5) + .004), (2.1, B(2.1) + .004), (2.80, B(2.70) + .003)], [(2.80, 1.228), (2.30, 1.226), (2.1, 1.240), (1.8, 1.252), (1.4, 1.250), (1.20, 1.243), (1.07, 1.224), (.94, 1.172), (.78, 1.083), (.615, .982), (.545, .925)]])
WF = Polygon(rounded([(.655, .892), (.668, .993), (.82, 1.086), (.965, 1.168), (1.09, 1.212), (1.22, 1.229), (1.628, 1.236), (1.575, .892)], [.02, .06, .1, .1, .1, .06, .02, .02]))
WQ = Polygon(rounded([(1.738, .898), (1.712, 1.238), (1.95, 1.234), (2.20, 1.214), (2.345, 1.172), (2.500, 1.062), (2.585, .962), (2.570, .926), (2.40, .914)], [.02, .02, .1, .08, .08, .08, .03, .03, .1]))
door_rear = np.r_[[(1.676, 1.262), (1.668, .885)], spline([(1.668, .885), (1.668, .78), (1.668, .60), (1.666, .40), (1.650, .32), (1.590, .287)], S)[1:]]
door_front = spline([(.410, .872), (.413, .78), (.412, .62), (.415, .42), (.428, .312)], S)
gaps = [door_rear, door_front, np.array([(.428, .312), (.60, .290), (1.590, .287)]), np.array([(1.71, .186), (1.725, .30)])]
handle = rounded([(1.412, .712), (1.542, .712), (1.542, .772), (1.412, .772)], .010)
flap = rounded([(2.375, .650), (2.535, .650), (2.535, .812), (2.375, .812)], .035)
ring = Polygon(flap).buffer(.0022).difference(Polygon(flap).buffer(-.0022))
SEAM = .507
seam_r, seam_f = fl(tail, tail.end, .605)[2], fl(nose, nose.end, SEAM)[2]
seam_r, seam_f = np.array([(BASE + .25, seam_r - .012), (JR + .02, seam_r)]), np.array([(JF - .02, seam_f), (-.24, seam_f - .010)])
cuts = [dict(at=line(g, .0045), mat='hueco', depth=.012, wall='hueco') for g in gaps[1:]]
cuts += [dict(at=line(g, .0045), mat='hueco', depth=.010, wall='hueco') for g in (seam_r, seam_f)]
cuts += [dict(at=band, mat='brillante', depth=.002, wall='brillante'),
         dict(at=line(gaps[0], .0045), mat='hueco', depth=.012, wall='hueco'),
         dict(at=WF, mat=None, wall='negro', deep=.012), dict(at=WQ, mat=None, wall='negro', deep=.012),
         dict(at=handle, mat='negro', depth=.018, wall='negro')]
c.panel('flanco', 'pintura', side, outline, cuts, S)
for w in (WF, WQ):
    c.panel('vidrio puerta', 'vidrio', side, w.buffer(.006), step=.06, offset=-.006)
y = fl(side, 1.477, .745)[1]
c.box('manija', 'negro', (1.484, y - .004, .749), (.104, .014, .030), .005, cells=1)
c.box('manija', 'cromo', (1.424, y - .008, .735), (.014, .006, .020), .002, cells=1)
c.panel('tapa gasolina', 'hueco', side, ring, step=.02, offset=.0006, mirror=False)
# the strip under the band
bx = np.linspace(.505, JR, 50)
c.sweep('bocel', 'negro', side(bx, belt(bx) + .004) + [0, .002, 0], [(-.004, -.006), (.004, -.006), (.004, .006), (-.004, .006)], caps=False)

# ---- skirts that stand out from the body, wider towards each wheel
low = np.array([(.335, .176), (1.935, .176)])
skirt = np.r_[low, BA[(BA[:, 0] < 1.99) & (BA[:, 1] > .20)][:6], [(1.900, .420), (1.862, .418), (1.800, .338), (1.700, .309), (.560, .306), (.455, .330), (.400, .412), (.352, .418)], FA[(FA[:, 0] > .27) & (FA[:, 1] > .20)][-6:]]
swell = lambda x, z: side(x, z) + np.stack([0 * x, .017 * step((.43 - z) / .11) + .012 * step((.30 - z) / .05) - .02 * step((.21 - z) / .05), 0 * x], -1)
p = Polygon(skirt).buffer(0)
c.panel('faldon', 'pintura', swell, p, [dict(at=p.buffer(-.0006), mat='pintura', wall='pintura', deep=.034), dict(at=line([(1.71, .17), (1.725, .32)], .004), mat='hueco', depth=.008, wall='hueco')], .025, offset=.004)

# ---- arches
for A, x0 in ((FA, 0), (BA, BASE)):
    e = side(A[:, 0], A[:, 1])
    lip = e - [0, .024, 0]
    lip[:, 0] = x0 + (lip[:, 0] - x0) * .985
    c.sheet('labio', 'pintura', [e, lip], None)
    deep = lip.copy()
    deep[:, 1] = .50
    c.sheet('guardabarro', 'chasis', [lip, deep], None)
    c.sheet('guardabarro', 'chasis', [deep, np.repeat([[x0, .50, .24]], len(deep), 0)], None)

# ---- nose
E_, T_ = nose.end, nose.top
u = np.linspace(0, E_, 44)
frame = np.r_[[[0, nose.bottom]], [[E_, nose.bottom]], [[E_, T_]], [[0, T_]]]
# Clear lamps over a straight base. Both ends rise in the same wide curve: one
# from the grille, the other from the wing. The split carries on the shut line
# of the bonnet. Points are (y, x where the skin turns too much for y, height).
rows = np.linspace(nose.bottom, nose.top, 400)
round_ = np.linspace(0, E_, 3000)
skin = nose(round_, np.full(3000, .60))
at_y = lambda y: np.interp(y, skin[:, 1], round_)
La, Lb, LS = at_y(.304), float(np.interp(-.458, skin[:, 0], round_)), at_y(.644)
Z_, H_ = .575, .122
rise = np.array([(0, 0), (.006, .13), (.013, .27), (.022, .41), (.034, .55), (.050, .69), (.070, .80), (.095, .885), (.13, .935), (.19, .97), (.27, .992), (.34, 1.)])
fall = np.array([(1, 0), (.95, .13), (.89, .27), (.81, .41), (.71, .55), (.59, .69), (.45, .80), (.31, .89), (.16, .955), (0, 1.)])[::-1]
top_ = np.r_[np.c_[La + rise[:, 0] / .34 * (LS - La), rise[:, 1]], np.c_[LS + fall[:, 0] * (Lb - LS), fall[:, 1]][1:]]
top_ = spline(top_ * [1, H_] + [0, Z_], .008)
lamp = np.r_[top_, np.c_[np.linspace(Lb, La, 40)[1:-1], np.full(38, Z_)]]
# drawn at true height; the skin climbs towards the corner, so find its own rows
true = lambda q: np.array([(a, np.interp(b, nose(np.full(400, a), rows)[:, 2], rows)) for a, b in np.array(q, float)])
lamp = Polygon(true(lamp)).buffer(0)
GL, GH = float(at_y(.287)), float(at_y(.307))
grille = Polygon(rounded([(-.02, .553), (GL, .553), (GH, .624), (-.02, .624)], [0, .010, .010, 0]))
signal = rounded([(.492, .398), (.662, .398), (.662, .462), (.492, .462)], .012)
fog = rounded([(.462, .250), (.640, .250), (.640, .328), (.462, .328)], .012)
duct = rounded([(.668, .250), (.775, .250), (.775, .328), (.668, .328)], .012)
upper = rounded([(-.02, .352), (.418, .352), (.388, .386), (-.02, .386)], [0, .014, .014, 0])
lower = rounded([(-.02, .250), (.452, .250), (.440, .334), (-.02, .334)], [0, .012, .012, 0])
bulge = Polygon(rounded([(.446, .236), (.800, .236), (.800, .340), (.446, .340)], .02))
fins = [[(-.02, z), (.80, z), (.80, z + .009), (-.02, z + .009)] for z in (.268, .291, .314)]
# rows that follow the fold on top of the bumper, so its light runs clean
folds = lambda end, *rows: [dict(at=[(0, a), (end, a), (end, b), (0, b)], mat='pintura') for a, b in zip(rows[:-1], rows[1:])]
c.panel('frente', 'pintura', nose, frame, folds(E_, .455, .47, .485, .496, .507, .518, .53, .545) + [
    dict(at=line([(0, SEAM), (E_, SEAM)], .004), mat='hueco', depth=.008, wall='hueco'),
    dict(at=line(true([(0, .634), (La + .04, .634)]), .004), mat='hueco', depth=.008, wall='hueco'),
    dict(at=line([(Lb - .004, Z_), (Lb + .035, SEAM)], .003), mat='hueco', depth=.006, wall='hueco'),
    dict(at=grille, mat='negro', depth=.030, wall='negro'),
    dict(at=lamp.buffer(.003), mat='negro', depth=.005, wall='negro'), dict(at=lamp, mat=None, wall='negro', deep=.035),
    dict(at=bulge, mat='pintura', depth=.010, wall='pintura'),
    dict(at=signal, mat='negro', depth=.024, wall='pintura'), dict(at=upper, mat='hueco', depth=.050, wall='pintura'), dict(at=lower, mat='hueco', depth=.055, wall='pintura'),
    dict(at=fog, mat='negro', depth=.030, wall='pintura'), dict(at=duct, mat='hueco', depth=.045, wall='pintura')]
    + [dict(at=Polygon(q).intersection(Polygon(a)), mat='pintura', depth=.008, wall='pintura') for q in fins for a in (lower, duct)], .024, out=(-1, 0, 0))
# mesh of the little grille
for k in range(3):
    z = .571 + .018 * k
    q = np.linspace(0, GL + (GH - GL) * (z - .553) / .071 - .004, 34)
    w = .0040 * np.where(np.arange(34) % 2, 1, -1)
    for sign in (1, -1):
        c.sweep('persiana', 'negro_claro', nose(q, z + sign * w) + [.012, 0, 0], [(-.002, -.0018), (.002, -.0018), (.002, .0018), (-.002, .0018)], caps=False)
# lamps: a fluted bowl, a clear corner and the lens in front
# the split leans in towards the grille as it goes down
ST, SB = true([(LS, Z_ + H_ + .01)])[0], true([(at_y(.641) - .012, Z_ - .01)])[0]
split = np.array([ST, SB])
main, end_ = lamp.intersection(Polygon([(0, .5), SB - [.006, 0], ST - [.006, 0], (0, .8)])), lamp.intersection(Polygon([SB + [.006, 0], (1.2, .5), (1.2, .8), ST + [.006, 0]]))
bowl = lambda u, v: nose(u, v) + np.stack([.022 + .0022 * np.abs(np.sin(u * 150)), 0 * u, 0 * u], -1)
c.panel('frente', 'faro', bowl, main, step=.010, out=(-1, 0, 0))
c.panel('frente', 'faro', lambda u, v: nose(u, v) + np.stack([.012 + .0015 * np.abs(np.sin(u * 230)), -.010 + 0 * u, 0 * u], -1), end_, step=.010, out=(-1, 0, 0))
c.panel('frente', 'cromo', lambda u, v: nose(u, v) + np.stack([.006 + 0 * u, -.004 + 0 * u, 0 * u], -1), line(split, .010).intersection(lamp), step=.02, out=(-1, 0, 0))
c.panel('farola', 'lente', nose, lamp, step=.04, out=(-1, 0, 0), offset=-.002)
# turn signals and fog lamps set into the bumper
inset = lambda shape, d: Polygon(shape).buffer(-d)
ribs = lambda deep, pitch: (lambda u, v: nose(u, v) + np.stack([deep + .0012 * np.abs(np.sin(u * pitch)), 0 * u, 0 * u], -1))
c.panel('direccional', 'direccional', ribs(.010, 260), rounded([(.502, .407), (.652, .407), (.652, .453), (.502, .453)], .008), step=.012, out=(-1, 0, 0))
c.panel('antiniebla', 'faro', ribs(.012, 200), inset(fog, .010), step=.014, out=(-1, 0, 0))

# ---- bonnet
top = nose(u, np.full(44, T_))
front = top.copy()
inward = np.c_[np.interp(u / E_, [0, .40, .62, .72, 1], [.095, .084, .066, .050, 0]), np.zeros(44)]
fx = top[:, 0] + inward[:, 0]
hood_front = np.c_[fx, np.minimum(top[:, 1] * .984, shut(fx) + EDGE)]
hood_edge = np.c_[hx, shut(hx) + EDGE]
hood_edge[0] = hood_front[-1]
zs = np.linspace(0, 1, 26)
base = screen(zs, np.zeros(26))
cowl = np.c_[base[:, 0] - .014, base[:, 1]]
fender = np.c_[np.linspace(-.60, .39, 60), shut(np.linspace(-.60, .39, 60))]
hinge = cowl - [.016, 0]
hinge = hinge[hinge[:, 1] < .628]
c.panel('capo', 'pintura', hood, np.r_[hood_front, hood_edge[1:], cowl[::-1]], [
    dict(at=Polygon(np.r_[hinge, cowl[::-1]]), mat='negro', depth=.006, wall='negro'),
    dict(at=line(fender, .0045), mat='hueco', depth=.012, wall='hueco'), dict(at=line(hinge, .005), mat='hueco', depth=.012, wall='hueco')], S, out=(0, 0, 1))
# both joints end on the same line at the corner, over the lamp
(na, da), (nb, db) = F(nose, np.c_[u, np.full(44, T_)], (-1, 0, .5)), F(side, hood_side, (0, 1, 0))
da[-1], na[-1] = db[0], nb[0]
HN = c.blend('capo', 'pintura', *F(hood, hood_front, (0, 0, 1)), na, da, 10, .8)
# the shut line of the bonnet goes on over the round, down to the lamp
gy = np.interp(np.linspace(0, 1, 11), [0, 1], [.632, .629])
gap = np.array([[np.interp(y_, r[:40, 1], r[:40, k]) for k in range(3)] for r, y_ in zip(HN, gy)])
gap = np.r_[gap, nose(np.full(3, LS), np.linspace(nose.top, ST[1] - .010, 4)[1:])]
c.sweep('ranura', 'hueco', gap + [-.0002, 0, .0004], [(-.0024, -.0012), (.0024, -.0012), (.0024, .0012), (-.0024, .0012)], up=(-.5, 0, .8), caps=False)
HS = c.blend('capo', 'pintura', *F(hood, hood_edge, (0, 0, 1)), *F(side, hood_side, (0, 1, 0)), 10, .8)

# a narrow strip of paint just under each joint: no pinholes between two panels
for p, n in (F(hood, hood_front, (0, 0, 1)), (na, da), F(hood, hood_edge, (0, 0, 1)), F(side, hood_side, (0, 1, 0)), F(side, front_side[front_side[:, 1] < seam_f[0, 1] - .004], (0, 1, 0)), F(side, front_side[front_side[:, 1] > seam_f[0, 1] + .004], (0, 1, 0))):
    across = unit(np.cross(n, np.gradient(p, axis=0)))
    c.sheet('capo', 'pintura', [p - n * .0012 + across * w for w in (-.006, .006)], n.mean(0))

# ---- screen, roof, tail glass
ps = c.pane('parabrisas', screen, (-1, 0, 1), (.035, .05))
pb = c.pane('vidrio porton', back, (1, 0, 1), (.075, .075), 'brillante')
HP = c.blend('capo', 'negro', *F(hood, along(cowl, count=26), (0, 0, 1)), *F(screen, ps['low'], (-1, 0, 1)), 3, .6)
PS = c.blend('paral', 'pintura', *F(screen, ps['edge'], (-1, 0, 1)), *F(side, along(pillar_a, count=30), (0, 1, 0)), 5, 1.)
c.corner('capo', 'pintura', HS[:, -1], PS[:, 0], HP[:, -1], (-1, 1, 1))
a = screen(zs, np.ones(26))
roof_front = np.c_[a[:, 0] + .022, a[:, 1] * 1.012]
d = back(zs, np.ones(26))
roof_rear = np.c_[d[:, 0] - .012, d[:, 1] * 1.03]
rx = np.linspace(roof_front[-1, 0], roof_rear[-1, 0], 44)
roof_side = np.c_[rx, side(rx, rail(rx))[:, 1] - .018]
roof_side[0], roof_side[-1] = roof_front[-1], roof_rear[-1]
c.panel('techo', 'pintura', roof, np.r_[roof_front, roof_side[1:], roof_rear[::-1][1:]], step=.035, out=(0, 0, 1))
top_line = np.r_[pillar_a[-1:], gutter[1:]]
RS = c.blend('techo', 'pintura', *F(roof, along(roof_side, count=44), (0, 0, 1)), *F(side, along(top_line, count=44), (0, 1, 0)), 4, 1.)
PR = c.blend('techo', 'pintura', *F(screen, ps['high'], (-1, 0, 1)), *F(roof, roof_front, (0, 0, 1)), 4, 1.)
BR = c.blend('techo', 'brillante', *F(back, pb['high'], (1, 0, 1)), *F(roof, roof_rear, (0, 0, 1)), 4, 1.)
BS = c.blend('paral', 'brillante', *F(back, pb['edge'][::-1], (1, 0, 1)), *F(side, along(pillar_d, count=30), (0, 1, 0)), 7, 1.)
c.corner('techo', 'pintura', PS[:, -1], RS[:, 0], PR[:, -1], (-1, 1, 1))
c.corner('techo', 'brillante', BS[:, 0], RS[:, -1], BR[:, -1], (1, 1, 1))
# trim inside: no bare paint round the glass or down by the pedals
inner = Polygon([(.30, .20), (2.60, .20), (2.60, B(2.6) - .004), (1.5, B(1.5) - .004), (.44, B(.44) - .004), (.30, .82)])
for x0 in (0, BASE):
    inner = inner.difference(Polygon(arch(x0, ZA, RA + .02, RA + .02)))
c.panel('forro', 'negro', side, inner, step=.08, offset=-.030)
upper_half = Polygon(outline).buffer(0).intersection(Polygon([(.41, .80), (2.70, .83), (2.70, 1.4), (.41, 1.4)]))
c.panel('forro', 'negro', side, upper_half.difference(WF.buffer(.004)).difference(WQ.buffer(.004)), step=.06, offset=-.008)
c.sheet('forro', 'negro', PS + [.010, -.016, -.010], (1, -1, 0))
# the two corners of the screen, where three linings meet
c.sheet('forro', 'negro', np.concatenate([HS[:, -9:], HS[:, -1:] + [.030, -.004, .020], HS[:, -1:] + [.070, -.010, .045]], 1) + [.006, -.019, -.015], (0, -1, -1))
c.corner('forro', 'negro', HS[:, -1] + [.010, -.016, -.010], PS[:, 0] + [.010, -.016, -.010], HP[:, -1] + [.010, -.016, -.010], (1, -1, -1))
c.corner('forro', 'negro', PS[:, -1] + [.014, -.020, -.030], RS[:, 0] + [.014, -.020, -.030], PR[:, -1] + [.014, -.020, -.030], (1, -1, -1))
c.panel('techo int', 'techo_int', roof, np.r_[roof_front, roof_side[1:], roof_rear[::-1][1:]], step=.08, out=(0, 0, -1), offset=.016)
c.sheet('techo int', 'techo_int', RS[:, 4:] + [0, -.014, -.016], (0, -1, 0))
c.sheet('forro', 'negro', RS[:, :6] + [0, -.016, -.018], (0, -1, 0))
c.sheet('forro', 'negro', PR + [.012, 0, -.024], (1, 0, -1))
c.sheet('forro', 'negro', BR + [-.010, 0, -.014], (-1, 0, -1))
# the lip of the tail gate: a thin wing that carries the roof on over the glass
s = np.linspace(-1, 1, 41)
q = np.abs(s)
root = np.stack([d[0, 0] - .030 - .030 * q ** 3, s * .515, 0 * s], -1)
root[:, 2] = roof(root[:, 0], root[:, 1])[:, 2] + .001
tip = np.stack([2.520 - .050 * q ** 3, s * .528, 1.272 - .030 * q ** 2.4], -1)
mid_ = (root + tip) / 2 + [0, 0, .0045]
c.sheet('pluma', 'pintura', [root, mid_, tip], (0, 0, 1), False)
under = tip + np.stack([-.004 + 0 * s, 0 * s, -.016 + 0 * s], -1)
c.sheet('pluma', 'pintura', [tip, under], (1, 0, 0), False)
c.sheet('pluma', 'negro', [under, np.stack([d[0, 0] - .02 - .025 * q ** 3, s * .495, 1.240 - .028 * q ** 2.4], -1)], (0, 0, -1), False)
for sign in (0, -1):
    e = [root[sign], tip[sign], under[sign], np.array([d[0, 0] - .045, (1 if sign else -1) * .495, 1.208])]
    c.solid('pluma', 'pintura', e, [[0, 1, 2], [0, 2, 3]] if sign else [[0, 2, 1], [0, 3, 2]], mirror=False)
# gap between the glass and the gate, closed in black
uc = np.linspace(0, tail.end, 60)
edge = tail(uc, np.full(60, tail.top))
corner = np.r_[back(zs, np.zeros(26)), BS[1:, -1]]
c.sheet('porton', 'brillante', [along(corner, count=60), edge], (1, 0, 1))
c.sweep('porton', 'negro', edge + [.001, 0, .003], [(-.004, -.005), (.004, -.005), (.004, .005), (-.004, .005)], caps=False)

# ---- tail
E2, T2 = tail.end, tail.top
frame = np.array([[0, tail.bottom], [E2, tail.bottom], [E2, T2], [0, T2]])
L0, L1, Z0, Z1 = .200, .868, .622, .738
housing = rounded([(L0, Z0), (L1, Z0), (L1 - .012, Z1), (L0, Z1)], .006)
niche = rounded([(-.02, .605), (L0 + .004, .605), (L0 + .004, Z1), (-.02, Z1)], [0, .004, .004, 0])
scoop = rounded([(-.02, .312), (.530, .312), (.585, .358), (.545, .406), (-.02, .406)], [0, .03, .03, .03, 0])
slots = [rounded([(-.02, .330), (.150, .330), (.150, .386), (-.02, .386)], [0, .008, .008, 0]), rounded([(.195, .330), (.430, .330), (.430, .386), (.195, .386)], .010)]
gate_gap = np.array([(.655, T2 + .01), (.660, .80), (.672, .605)])
cells = []
columns = [(L0 + .006, .285, 'reversa'), (.291, .408, 'stop'), (.414, .531, 'stop'), (.537, .654, 'stop'), (.660, L1 - .012, 'direccional')]
rows = np.linspace(Z0 + .006, Z1 - .006, 5)
for a0, a1, m in columns:
    for r in range(4):
        z0, z1 = rows[r] + .0022, rows[r + 1] - .0022
        cells.append(dict(at=[(a0, z0), (a1, z0), (a1, z1), (a0, z1)], mat=m, depth=.0015, wall='negro'))
c.panel('porton', 'pintura', tail, frame, folds(E2, .53, .545, .56, .575, .59) + [
    dict(at=line([(0, .605), (E2, .605)], .004), mat='hueco', depth=.010, wall='hueco'), dict(at=line(gate_gap, .0045), mat='hueco', depth=.010, wall='hueco'),
    dict(at=niche, mat='negro', depth=.012, wall='negro'), dict(at=housing, mat='negro', depth=.005, wall='negro')] + cells + [
    dict(at=scoop, mat='pintura', depth=.030, wall='pintura')] + [dict(at=q, mat='hueco', depth=.055, wall='pintura') for q in slots] + [
    dict(at=rounded([(-.02, .490), (.205, .490), (.178, .575), (-.02, .575)], [0, .012, .012, 0]), mat='pintura', depth=.012, wall='pintura')], .024, out=(1, 0, 0))
for a0, a1 in ((0, .150), (.195, .430)):
    for g in np.arange(a0 + .006, a1, .0125):
        c.sweep('rejilla', 'negro_claro', tail(np.full(2, g), np.array([.332, .384])) - [.040, 0, 0], [(-.002, -.002), (.002, -.002), (.002, .002), (-.002, .002)], up=(0, 1, 0), caps=False)
at = fl(tail, 0, .800)
c.lathe('cerradura', 'cromo', [(0, .003), (.009, .003), (.011, -.004)], at, 16, axis=0)
lean = (-.12, 0, 1)
for text, y0, stretch in (('CHEVROLET', .445, 1.35), ('SWIFT GTi', -.445, 1.35)):
    c.letters('letrero', 'cromo', text, fl(tail, y0, .790) + [.002, 0, 0], .024, (0, -1, 0), lean, stretch=stretch, bold=.05)
# marks on the flanks: they read from left to right on both sides
for s in (1, -1):
    for text, x0 in (('TWIN CAM', 1.262 if s > 0 else 1.672), ('16 VALVE', 1.672 if s > 0 else 1.262)):
        p0 = fl(side, x0, .520) * [1, s, 1]
        c.letters('letrero', 'negro', text, p0 + [0, s * .0006, 0], .031, (s, 0, 0), (0, 0, 1), .0012, 1.9, .05)
c.letters('calcomania', 'reversa', 'MATAGOMELOS', back(np.array(-.42), np.array(.80)) + [.003, 0, .003], .020, (0, -1, 0), np.array(back(np.array(-.42), np.array(.95)) - back(np.array(-.42), np.array(.75))), .0008, 1.3)
# wiper of the tail gate
w = [back(np.array(s), np.array(t)) + [.016, 0, .016] for s, t in zip(np.linspace(.05, -.66, 7), np.linspace(.20, .27, 7))]
c.sweep('escobilla', 'negro', w, [(-.004, -.008), (.004, -.008), (.004, .008), (-.004, .008)], mirror=False)
foot = back(np.array(0.), np.array(.055)) + [.004, 0, .004]
c.lathe('escobilla', 'negro', [(0, .016), (.018, .013), (.022, -.012)], foot, 16, axis=0)
c.rod('escobilla', 'negro', [foot + [.012, 0, .004], (foot + w[3]) / 2 + [.022, 0, .020], w[3] + [.006, 0, .006]], .0065, 8, mirror=False)

# ---- underneath
c.solid('piso', 'chasis', [[-.58, .60, .205], [-.32, .66, .20], [-.32, .50, .20], [.33, .50, .20], [.33, .73, .19], [1.94, .73, .19], [1.94, .50, .20], [2.59, .50, .23], [2.59, .68, .25], [2.80, .62, .25],
                            [-.60, 0, .205], [-.32, 0, .20], [.33, 0, .20], [1.94, 0, .20], [2.59, 0, .23], [2.82, 0, .25]],
        [[0, 1, 11], [0, 11, 10], [1, 2, 11], [2, 3, 12], [2, 12, 11], [3, 4, 12], [4, 5, 13], [4, 13, 12], [5, 6, 13], [6, 7, 14], [6, 14, 13], [7, 8, 14], [8, 9, 15], [8, 15, 14]])
for y0 in (-.335, -.405):
    c.lathe('mofle', 'cromo', [(.0235, .11), (.0275, .11), (.0275, -.10)], (2.815, y0, .225), 20, axis=0)
    c.lathe('mofle', 'hueco', [(0, .06), (.0235, .06), (.0235, .11)], (2.815, y0, .225), 20, axis=0)

# ---- small parts outside


def wiper(s0, s1, y0):
    q = [screen(np.array(s), np.array(t)) + [-.012, 0, .012] for s, t in zip(np.linspace(s0, s1, 7), np.linspace(.055, .085, 7))]
    c.sweep('escobilla', 'negro', q, [(-.004, -.009), (.004, -.009), (.005, .008), (-.005, .008)], mirror=False)
    m = q[3] + np.array([-.010, 0, .012])
    foot = screen(np.array(y0 / .662), np.array(.0)) + [-.006, 0, -.004]
    c.rod('escobilla', 'negro', [foot, foot + [0, 0, .018], (foot + m) / 2 + [-.012, 0, .012], m], .0055, 8, mirror=False)


wiper(.80, .05, .48)
wiper(-.02, -.78, -.12)
y = fl(side, .64, .89)[1]
oval = lambda v: np.c_[v[:, 0] + .10 * np.abs(v[:, 1]) ** 1.5, v[:, 1], v[:, 2] * (1 - .9 * np.maximum(v[:, 1], 0))]
c.box('espejo ext', 'negro', (0.670, y + .108, 0.935), (.105, .190, .125), .045, cells=3, shape=oval)
c.solid('espejo ext', 'negro', [(0.570, y + .008, 0.855), (0.745, y - .022, 0.865), (0.745, y - .058, 0.955), (0.660, y - .035, 0.950), (0.570, y + .022, 0.855), (0.740, y + .014, 0.865), (0.730, y + .012, 0.950), (0.650, y + .015, 0.942)],
        [[4, 5, 6], [4, 6, 7], [7, 6, 2], [7, 2, 3], [4, 7, 3], [4, 3, 0], [5, 1, 2], [5, 2, 6], [0, 1, 5], [0, 5, 4]])
c.box('espejo ext', 'negro', (0.685, y + .025, 0.900), (.075, .080, .055), .02)
c.box('espejo luna', 'espejo', (0.728, y + .108, 0.935), (.003, .150, .092), .0012, cells=1, shape=oval)
m = np.array([.335, .672])
oval = lambda a, b: np.c_[m[0] + a * np.cos(np.linspace(0, 6.283, 25)[:-1]), m[1] + b * np.sin(np.linspace(0, 6.283, 25)[:-1])]
c.panel('repetidor', 'direccional', side, oval(.026, .017), step=.02, offset=.006)
c.panel('repetidor', 'negro', side, oval(.030, .021), step=.02, offset=.003)

# ---- wheel, 175/60 R14 on the seven-spoke rim with a polished lip


def wheel(x0, y0):
    R, at = .283, (x0, y0, .283)
    tyre = [(.176, -.066), (.182, -.074), (.205, -.085), (.232, -.0875), (.257, -.084), (.273, -.076), (.281, -.064)]
    for g in (-.036, -.012, .012, .036):
        tyre += [(R, g - .006), (.277, g - .003), (.277, g + .003), (R, g + .006)]
    tyre += [(.281, .064), (.273, .076), (.257, .084), (.232, .0875), (.205, .085), (.182, .074), (.176, .066)]
    c.lathe('rueda', 'llanta', tyre, at, 52, 32, mirror=True)
    c.lathe('rueda', 'cromo', [(.156, .040), (.160, .058), (.164, .070), (.172, .076), (.180, .075), (.181, .068)], at, 56, 40, mirror=True)
    c.lathe('rueda', 'rin', [(.176, -.068), (.166, -.072), (.156, -.05), (.150, -.03), (.150, .02), (.156, .040)], at, 48, 40, mirror=True)
    prof = curve((0, .046), (.045, .046), (.062, .050), (.085, .057), (.120, .058), (.145, .052), (.158, .046))
    disc = lambda u, v: np.stack([x0 + u, y0 + prof(np.hypot(u, v)), R + v], -1)
    t = np.linspace(0, 2 * np.pi, 57)[:-1]
    slots = []
    for i in range(7):
        a = np.pi / 2 + np.pi / 7 + i * 2 * np.pi / 7
        q = np.array([[.066, -.10], [.092, -.262], [.124, -.262], [.147, -.17], [.150, 0], [.147, .17], [.124, .262], [.092, .262], [.066, .10], [.061, 0]])
        slots.append(dict(at=rounded(np.c_[q[:, 0] * np.cos(a + q[:, 1]), q[:, 0] * np.sin(a + q[:, 1])], .006), mat=None, wall='rin', deep=.030))
    c.panel('rueda', 'rin', disc, np.c_[np.cos(t), np.sin(t)] * .1575, slots, .018)
    c.lathe('rueda', 'negro', [(0, .056), (.020, .0555), (.026, .052), (.028, .044)], at, 24, mirror=True)
    c.lathe('rueda', 'freno', [(0, -.005), (.122, -.005), (.122, -.018)], at, 36, mirror=True)
    c.box('rueda', 'freno', (x0 + .095, y0 - .004, R + .02), (.060, .040, .110), .008, cells=1)
    for i in range(4):
        a = np.pi / 4 + i * np.pi / 2
        c.lathe('rueda', 'cromo', [(0, .064), (.007, .063), (.0095, .046)], (x0 + .050 * np.cos(a), y0, R + .050 * np.sin(a)), 8, mirror=True)


wheel(0, .694)
wheel(BASE, .694)

COLOURS = dict(pintura=dict(rgb=(176, 22, 28), rough=.3), vidrio=dict(rgb=(28, 38, 40), rough=.05, alpha=.3), lente=dict(rgb=(235, 240, 242), rough=.05, alpha=.2), brillante=dict(rgb=(10, 10, 12), rough=.12),
               negro=dict(rgb=(24, 24, 26), rough=.5), negro_claro=dict(rgb=(74, 75, 78), rough=.5), hueco=dict(rgb=(8, 8, 9), rough=.9), cromo=dict(rgb=(208, 210, 213), rough=.15, metal=1), faro=dict(rgb=(176, 182, 188), rough=.22, metal=.85),
               stop=dict(rgb=(150, 10, 16), rough=.2), direccional=dict(rgb=(214, 104, 14), rough=.2), reversa=dict(rgb=(214, 216, 216), rough=.2), espejo=dict(rgb=(190, 200, 206), rough=.04, metal=1),
               llanta=dict(rgb=(27, 27, 28), rough=.9), rin=dict(rgb=(84, 86, 91), rough=.4, metal=.4), freno=dict(rgb=(70, 66, 62), rough=.7), chasis=dict(rgb=(20, 20, 21), rough=.95), techo_int=dict(rgb=(167, 162, 148), rough=.95))
# the joints of the wing, the bonnet and the front pillar share their normals,
# so that the light runs over them without a step
joints = [(k, i) for k in (('capo', 'pintura'), ('paral', 'pintura'), ('flanco', 'pintura'), ('frente', 'pintura')) for i in range(len(c.pieces[k]))]
V, N = (np.concatenate([c.pieces[k][i][j] for k, i in joints]) for j in (0, 1))
_, w = np.unique(V.round(4), axis=0, return_inverse=True)
total = np.zeros((w.max() + 1, 3))
np.add.at(total, w.ravel(), N)
mean, at = unit(total)[w.ravel()], 0
for k, i in joints:
    v, n, f, uv = c.pieces[k][i]
    m = mean[at:at + len(v)]
    near = ((n * m).sum(1) > .5) & (v[:, 2] > .60) & (v[:, 0] < 1.1)
    c.pieces[k][i], at = (v, np.where(near[:, None], m, n), f, uv), at + len(v)
# recesses that cross the centre line need no wall there
for parts in c.pieces.values():
    for i, (v, n, f, uv) in enumerate(parts):
        parts[i] = v, n, f[~(np.abs(v[f][:, :, 1]) < 1e-6).all(1)], uv
c.save(sys.argv[1], COLOURS)
print(sum(c.count().values()), 'triangles')
b = np.concatenate([p[0] for k, q in c.pieces.items() if k[0] not in ('espejo ext', 'espejo luna') for p in q])
print('size', np.ptp(b, axis=0).round(3), 'min', b.min(0).round(3), 'max', b.max(0).round(3))
