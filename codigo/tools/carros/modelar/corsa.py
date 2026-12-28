"""Chevrolet Corsa Active 1.4, three doors, as sold in Colombia (2002).

usage: python3 corsa.py salida.glb

Overall sizes: 3730 long, 1608 wide, 1420 high, 2443 between axles. The shapes
follow Juan's photographs; the red factory one settles nose, trim and wheels.
The side view follows a catalogue picture, with its perspective undone.
Proportions were compared with JiggleSticks' Corsa B. Built like swift.py: nose
and tail are single skins that wrap round to the wheels.
"""
import sys

import numpy as np
from scipy.interpolate import PchipInterpolator
from shapely.geometry import LineString, Polygon

from malla import Car, along, arch, curve, line, rounded, spline, unit

BASE, S = 2.443, .03
c = Car()
F = c.frame
fl = lambda f, u, v: f(np.array([float(u)]), np.array([float(v)]))[0]
step = lambda t: np.clip(t, 0, 1) ** 2 * (3 - 2 * np.clip(t, 0, 1))

# ---- the flanks. A flat band stands out round each wheel
RA, ZA, BAND = .336, .296, .050
# the band of the rear arch levels out and ends on the side edge of the lamp
UP, RB, HB, LINE, LOW = .024, .326, .384, .667, .623
SIDE = 2.682  # how far the lamp reaches round into the flank
UNDER = False  # True: the skin the lamp swells from, without the step of the band
section = curve((.18, .738), (.25, .750), (.35, .762), (.45, .772), (.55, .778), (.65, .779), (.75, .772), (.82, .758), (.88, .737), (.93, .714), (1.0, .688), (1.1, .648), (1.2, .606), (1.29, .564), (1.37, .520))
plan = curve((-.75, -.060), (-.50, -.026), (-.34, -.012), (-.1, -.003), (.3, 0), (1.2, .003), (2.0, 0), (2.4, -.005), (2.79, -.018), (3.1, -.036))


def shoulder(x):
    """Top of the band behind the rear wheel: from the crown of the arch it
    runs on almost level to the lamp. Behind the lamp it drops to the bumper."""
    level = LINE + (ZA + HB - LINE) * (1 - step((x - BASE) / .22))
    return level + (LOW - LINE) * step((x - SIDE + .002) / .016)


def side(x, z):
    y = section(z) + plan(x)
    # it fades where the flank meets the skins of nose and tail
    ends = step((x + .36) / .05) * step((2.79 - x) / .05)
    for x0 in (0, BASE):
        r = np.hypot(x - x0, (z - ZA) * ((RA + BAND) / HB if x0 else 1.02))
        gap = r - RA - BAND
        if x0:
            gap, ends = np.where(x > BASE, (z - shoulder(x)) * (1 + ((RA + BAND) / HB - 1) * (1 - step((x - BASE) / .2))), gap), 1
        if x0 and UNDER:
            y = y + .017 * np.exp(-(np.maximum(z - .628, 0) / .06) ** 2)
            continue
        y = y + (.012 * step((.012 - gap) / .016) + .007 * np.exp(-(np.maximum(gap, 0) / .05) ** 2)) * step((.80 - z) / .12) * ends
    # above the front wheel the wing leans in, one long curve up to the bonnet
    y = y - .034 * np.clip((z - .60) / .24, 0, 1.4) ** 2 * step((.66 - x) / .45)
    # behind the rear wheel the body closes in, more so above the bumper
    y = y - (.022 + .046 * step((z - .52) / .10)) * np.clip((x - 2.40) / .39, 0, 1.3) ** 2
    # and stands upright beside the lamps
    y = y + UP * step((x - 2.42) / .36) * np.exp(-((z - .93) / .13) ** 2)
    return np.stack([x, y, z], -1)


def wrap(joint, sense, power, rows, crown, lift=0):
    """Skin round one end. u is the way round from the centre line, in metres,
    and v runs up a list of (v, x at the centre line, z). It meets the flank
    at x = joint. crown(u) lifts the top edge."""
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
        zz = pz(w_) + (w - w_) + crown(np.abs(u) / end) * step((w_ - .585) / (v[-1] - .585)) + lift * (np.abs(u) / end) ** 5 * step((.48 - w_) / .2)
        yy = side(xx, zz)[..., 1] * np.maximum(np.sin(t), 0) ** n * np.sign(np.where(u == 0, 1, u))
        return np.stack([xx, yy, zz], -1)
    f.end, f.top, f.bottom = end, v[-1], v[0]
    return f


JF, JR = -.36, 2.79
crest = curve((-.60, .680), (-.45, .722), (-.36, .754), (-.20, .802), (0, .846), (.2, .884), (.33, .905), (.42, .920))
nose = wrap(JF, -1, 2.6, [(.222, -.650, .230), (.242, -.700, .236), (.268, -.738, .258), (.31, -.757, .308), (.36, -.765, .36), (.42, -.764, .42), (.49, -.753, .49), (.525, -.741, .525), (.548, -.723, .545),
                          (.568, -.698, .555), (.585, -.684, .568), (.64, -.670, .618), (.70, -.642, .672), (.735, -.612, .704)], lambda q: .040 * step((q - .2) / .5) * (1 - .55 * step((q - .72) / .28)))
belt = curve((.40, .868), (.9, .872), (1.5, .888), (2.2, .915), (2.80, .930))
tail = wrap(JR, 1, 2.0, [(.275, 2.750, .322), (.290, 2.805, .316), (.315, 2.862, .326), (.35, 2.904, .352), (.40, 2.936, .40), (.47, 2.957, .47), (.515, 2.960, .515), (.532, 2.970, .530), (.560, 2.976, .560), (.590, 2.971, .589), (.609, 2.954, .606),
                          (.628, 2.932, .616), (.645, 2.920, .630), (.70, 2.924, .690), (.78, 2.920, .78), (.86, 2.906, .86), (.915, 2.885, .915)], lambda q: .012 * q, lift=.030)

# The wing rolls over into the bonnet: how far the round reaches in from the
# flank and how far down it.
roll_in = curve((-.66, .062), (-.50, .068), (-.36, .078), (-.24, .100), (-.08, .132), (.08, .134), (.22, .098), (.34, .040), (.43, .012))
roll_down = curve((-.66, .022), (-.50, .028), (-.36, .036), (-.24, .056), (-.08, .084), (.08, .086), (.22, .056), (.34, .013), (.41, 0), (.43, 0))
hood_mid = curve((-.62, .702), (-.57, .736), (-.48, .780), (-.36, .818), (-.20, .854), (0, .885), (.15, .915), (.28, .942))


def hood(x, y):
    ye = side(x, crest(x))[..., 1] - .012
    lo = np.minimum(crest(x) + .012, hood_mid(x))
    q = np.abs(y / ye)
    # two soft folds that open towards the screen
    rise = .007 * step((.40 + .16 * x - np.abs(y)) / .07) * step((x + .58) / .2) * step((.3 - x) / .2)
    return np.stack([x, y, hood_mid(x) - (hood_mid(x) - lo) * q ** 2.6 + rise], -1)


roof_mid = curve((.95, 1.348), (1.05, 1.371), (1.2, 1.395), (1.4, 1.413), (1.6, 1.420), (1.9, 1.417), (2.1, 1.410), (2.3, 1.396), (2.47, 1.377))
rail = curve((1.0, 1.310), (1.06, 1.328), (1.2, 1.354), (1.45, 1.374), (1.8, 1.377), (2.1, 1.364), (2.3, 1.338), (2.42, 1.314))


def roof(x, y):
    ye = side(x, rail(x))[..., 1] - .018
    lo, hi = rail(x) + .013, roof_mid(x)
    return np.stack([x, y, hi - (hi - lo) * np.abs(y / ye) ** 2.6], -1)


def glass(bottom, top, swell, bend):
    (b0, b1, bz0, bz1, bw), (t0, t1, tz0, tz1, tw) = bottom, top

    def f(s, t):
        q = np.abs(s) ** bend
        b = np.stack([b0 + (b1 - b0) * q, s * bw, bz0 + (bz1 - bz0) * q], -1)
        a = np.stack([t0 + (t1 - t0) * q, s * tw, tz0 + (tz1 - tz0) * q], -1)
        t = np.asarray(t, float)[..., None]
        return b + (a - b) * t + np.array(swell) * (4 * t * (1 - t))
    return f


screen = glass((.215, .390, .938, .938, .655), (.945, 1.015, 1.352, 1.314, .515), (-.010, 0, .014), 2.3)
back = glass((2.870, 2.796, .950, .952, .590), (2.440, 2.396, 1.360, 1.322, .480), (.056, 0, .046), 2.2)

# ---- outlines of the flank
hx = np.linspace(JF, .42, 34)
hood_side = np.c_[hx, crest(hx) - roll_down(hx)]
pillar_a = spline(np.r_[[hood_side[-1]], [(.49, .974), (.63, 1.080), (.80, 1.198), (.94, 1.278), (1.06, 1.328)]], S)
gx = np.linspace(1.06, 2.365, 48)
gutter = np.c_[gx, rail(gx)]
gutter[0] = pillar_a[-1]
low_rear = (JR, float(fl(tail, tail.end, tail.top)[2]))
pillar_d = spline(np.r_[[gutter[-1]], [(2.445, 1.286), (2.560, 1.192), (2.668, 1.084), (2.748, .998)], [low_rear]], S)
FA, BA = arch(0, ZA, RA, RA, squash=2.05), arch(BASE, ZA, RA, RB, squash=2.05)
fv = np.linspace(nose.bottom, nose.top, 34)
rv = np.linspace(tail.bottom, tail.top, 40)
fz, rz = nose(np.full(34, nose.end), fv)[:, 2], tail(np.full(40, tail.end), rv)[:, 2]
hood_side[0, 1] = fz[-1]
front_side, rear_side = np.c_[np.full(34, JF), fz], np.c_[np.full(40, JR), rz]
bottom = np.r_[[front_side[0]], [[-.350, .212]], FA, [[.36, .222]], [[2.085, .222]], BA, [[2.775, .285]], [rear_side[0]]]
outline = np.r_[bottom[:-1], rear_side, pillar_d[::-1][1:], gutter[::-1][1:], pillar_a[::-1][1:], hood_side[::-1][1:], front_side[::-1][1:-1]]

# ---- flanks: two windows in black rubber with a painted pillar between them
# measured on a side view, with the lens of that picture undone
FRAME = Polygon(rounded([(.452, .880), (.500, .966), (.625, 1.050), (.752, 1.128), (.881, 1.200), (1.011, 1.260), (1.142, 1.303), (1.275, 1.327), (1.441, 1.341), (1.602, 1.341), (1.578, 1.100), (1.561, .912), (1.142, .897), (.696, .884)], [.012, .02, .1, .1, .1, .1, .1, .1, .08, .040, .1, .022, .1, .1]))
# the mirror stands on a black corner, ahead of the glass
WF = FRAME.buffer(-.015).intersection(Polygon([(.706, .8), (.748, 1.5), (1.7, 1.5), (1.7, .8)]))
QUARTER = Polygon(rounded([(1.681, .915), (1.698, 1.150), (1.714, 1.352), (1.873, 1.356), (2.005, 1.343), (2.134, 1.306), (2.259, 1.237), (2.382, 1.146), (2.448, 1.080), (2.502, .990), (2.484, .960), (2.040, .931)], [.035, .1, .042, .1, .1, .1, .1, .1, .08, .030, .03, .1]))
WQ = QUARTER.buffer(-.020)
door_rear = np.r_[[(1.664, 1.380)], spline([(1.664, 1.380), (1.650, 1.15), (1.647, .93), (1.652, .78), (1.649, .62), (1.644, .50), (1.622, .41), (1.590, .365), (1.520, .332)], S)]
door_front = spline([(.446, .882), (.424, .79), (.420, .68), (.428, .52), (.455, .365)], S)
over = np.c_[gx, rail(gx) - .010]
over = np.r_[pillar_a[4:-1] + [.010, -.014], over[(gx > 1.07) & (gx < 1.66)]]
gaps = [door_rear, door_front, np.array([(.455, .365), (.475, .340), (.520, .332), (1.520, .332)]), over]
handle = rounded([(1.434, .724), (1.592, .724), (1.592, .804), (1.434, .804)], .014)
# ---- tail lamps. They wrap round the corner: the inner edge stands on the
# gate, the outer one on the flank, both upright, under a round top
E2, T2 = tail.end, tail.top
tail_v = np.linspace(.62, T2, 40)
near_ = np.linspace(.35, E2 - .003, 300)
tail_rim = curve(*[(v, np.interp(.492, tail(near_, np.full(300, v))[:, 1], near_)) for v in tail_v])
TU = E2 + JR - SIDE


def lamp_at(p):
    """From (share of the width, height) to the skin of the tail."""
    p = np.asarray(p, float)
    return np.c_[tail_rim(p[:, 1]) + p[:, 0] * (TU - tail_rim(p[:, 1])), p[:, 1]]


TW, TV = .29, .772
tail_dome = [(.5 + .5 * np.sign(np.cos(a)) * abs(np.cos(a)) ** .9, TV + (.911 - TV) * np.sin(a) ** .9) for a in np.linspace(0, np.pi, 41)]
foot_ = np.array(rounded([(0, TV), (.0, .638), (TW, .638), (TW, TV)], [0, .016, .046, 0])) / [TW, 1]
tail_lamp = Polygon(lamp_at(np.r_[foot_, tail_dome[1:-1]])).buffer(0)
on_flank = lambda g: Polygon(tail(*np.array(g.exterior.coords).T)[:, [0, 2]]).buffer(0)
TC = .775


def tail_bulb(u, v):
    # the lens swells out of the corner of the body
    global UNDER
    UNDER = True
    e = 1e-3
    n = unit(np.cross(tail(u + e, v) - tail(u - e, v), tail(u, v + e) - tail(u, v - e)))
    w = np.clip(v, tail_v[0], tail_v[-1])
    s = (u - tail_rim(w)) / (TU - tail_rim(w))
    q = np.abs((s - .5) / .53) ** 2.6 + np.abs((v - TC) / .142) ** 2.6
    p = tail(u, v)
    UNDER = False
    return p + n * (.020 * np.sqrt(np.clip(1 - q, 0, 1)) + .006)[..., None]


ring = lambda x0: Polygon(arch(x0, ZA, RA + BAND, HB if x0 else (RA + BAND) / 1.02, 61, 2)).buffer(0)
bx = np.linspace(BASE, JR + .06, 40)
bumper = Polygon(np.r_[[(BASE, .2)], np.c_[bx, shoulder(bx)], [(JR + .06, .2)]])
flares = [ring(0), ring(BASE).union(bumper)]
seam_r, seam_f = fl(tail, tail.end, .636)[2], fl(nose, nose.end, .612)[2]
seam_f = np.array([(JF - .02, seam_f), (-.24, seam_f + .012)])
# the bumper ends under the lamp: its joint slants down to the wheel opening
seam_r = np.array([(SIDE - .046, .560), (SIDE + .026, .620), (SIDE + .05, .622), (JR + .02, seam_r)])
cuts = [dict(at=g.buffer(d), mat='pintura') for g in flares for d in (.030, .012, .008, .004, 0, -.004, -.020)]
cuts += [dict(at=line(g, .0045), mat='hueco', depth=.010, wall='hueco') for g in (seam_r, seam_f, *gaps[1:3])]
cuts += [dict(at=line(gaps[3], .004), mat='hueco', depth=.008, wall='hueco'), dict(at=line(gaps[0], .0045), mat='hueco', depth=.012, wall='hueco')]
cuts += [dict(at=on_flank(tail_lamp.buffer(d)), mat='negro', depth=e, wall='negro') for d, e in ((.004, .006), (0, .010))]
cuts += [dict(at=line([(.37, .285), (2.07, .285)], .004), mat='pintura', depth=.004, wall='pintura')]
for w, edge_ in ((WF, FRAME), (WQ, QUARTER)):
    cuts += [dict(at=edge_, mat='negro', depth=.003, wall='negro'), dict(at=w, mat=None, wall='negro', deep=.012)]
cuts += [dict(at=handle, mat='negro', depth=.020, wall='negro')]
c.panel('flanco', 'pintura', side, outline, cuts, S)
for w in (WF, WQ):
    c.panel('vidrio puerta', 'vidrio', side, w.buffer(.006), step=.06, offset=-.006)
y = fl(side, 1.513, .77)[1]
c.box('manija', 'negro', (1.522, y - .002, .768), (.126, .016, .034), .006, cells=1)
c.lathe('manija', 'cromo', [(0, .003), (.008, .003), (.010, -.004)], (1.455, y - .012, .746), 14, mirror=True)
# fuel flap, on the right only
flap = Polygon(rounded([(2.555, .755), (2.705, .755), (2.705, .895), (2.555, .895)], .045))
right = lambda x, z: side(x, z) * [1, -1, 1]
c.panel('tapa gasolina', 'hueco', right, flap.buffer(.0022).difference(flap.buffer(-.0022)), step=.02, offset=.0006, mirror=False, out=(0, -1, 0))
# rubbing strips: the front one ends in a point
for q, nose_ in ((np.array([(.460, .620), (1.640, .620), (1.640, .678), (.520, .678)]), True), (np.array([(1.664, .620), (2.030, .620), (2.030, .678), (1.664, .678)]), False)):
    p = Polygon(rounded(q, [.03, .004, .004, .03] if nose_ else [.004, .012, .012, .004]))
    bulge = lambda x, z: side(x, z) + np.stack([0 * x, .012 - .010 * np.abs((z - .649) / .029) ** 3, 0 * x], -1)
    c.panel('bocel', 'negro', bulge, p, [dict(at=line([(.4, z), (2.1, z)], .002), mat='negro') for z in (.628, .638, .660, .670)] + [dict(at=p.buffer(-.0006), mat='negro', wall='negro', deep=.014)], .03)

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
frame = np.array([[0, nose.bottom], [E_, nose.bottom], [E_, T_], [0, T_]])
lamp = Polygon(rounded([(.402, .632), (.440, .610), (.560, .606), (.700, .606), (.758, .618), (.774, .670), (.742, .714), (.665, .728), (.575, .724), (.494, .704), (.430, .670)], [.022, .03, .05, .05, .04, .04, .05, .06, .06, .06, .04]))
grille = Polygon(rounded([(-.02, .602), (.215, .604), (.296, .626), (.314, .664), (.272, .692), (.150, .702), (-.02, .705)], [0, .08, .04, .02, .04, .08, 0]))
bonnet = np.array([(.505, .700), (.522, T_ + .002)])
scoop = rounded([(-.02, .286), (.500, .294), (.725, .325), (.757, .390), (.705, .444), (.500, .448), (-.02, .448)], [0, .1, .05, .04, .05, .1, 0])
mouth = rounded([(-.02, .324), (.385, .324), (.470, .434), (-.02, .434)], [0, .03, .02, 0])
fog = Polygon(rounded([(.590, .345), (.695, .350), (.728, .394), (.690, .434), (.600, .434)], [.03, .04, .03, .04, .03]))
folds = lambda end, *rows: [dict(at=[(0, a), (end, a), (end, b), (0, b)], mat='pintura') for a, b in zip(rows[:-1], rows[1:])]
bars = [[(-.02, .374), (.49, .374), (.49, .384), (-.02, .384)]] + [[(a - .005, .30), (a + .005, .30), (a + .009, .44), (a - .001, .44)] for a in (.125, .245, .355)]
c.panel('frente', 'pintura', nose, frame, folds(E_, .50, .515, .53, .545, .56, .575) + [
    dict(at=line([(0, .578), (.36, .578), (.60, .581), (.80, .592), (E_, .612)], .0045), mat='hueco', depth=.012, wall='hueco'),
    dict(at=line(bonnet, .0045), mat='hueco', depth=.012, wall='hueco'),
    dict(at=grille.buffer(.007), mat='pintura', depth=.004, wall='pintura'), dict(at=grille, mat='hueco', depth=.034, wall='negro'),
    dict(at=lamp.buffer(.003), mat='negro', depth=.005, wall='negro'), dict(at=lamp, mat=None, wall='negro', deep=.035),
    dict(at=scoop, mat='pintura', depth=.009, wall='pintura'), dict(at=mouth, mat='hueco', depth=.055, wall='pintura')]
    + [dict(at=Polygon(b).intersection(Polygon(mouth)), mat='pintura', depth=.026, wall='pintura') for b in bars] + [
    dict(at=fog.buffer(.003).difference(fog.buffer(-.003)), mat='pintura', depth=.005, wall='pintura'),
    dict(at=rounded([(-.02, .455), (.268, .455), (.268, .538), (-.02, .538)], [0, .03, .03, 0]), mat='pintura', depth=.004, wall='pintura'),
    dict(at=rounded([(.760, .508), (.945, .516), (.945, .540), (.780, .534)], .008), mat='pintura', depth=.011, wall='pintura')], .024, out=(-1, 0, 0))
# diamond mesh of the grille, one diagonal over the other
for k, sign in enumerate((1, -1)):
    for a in np.arange(-.34, .34, .0215):
        cut_ = LineString([(a - sign * .10, .60 - .055), (a + sign * .10, .60 + .055 + .09)]).intersection(grille)
        for g in getattr(cut_, 'geoms', [cut_]):
            if g.length > .008:
                q = along(np.array(g.coords), .02)
                c.sweep('persiana', 'negro_claro', nose(q[:, 0], q[:, 1]) + [.012 + .002 * k, 0, 0], [(-.0016, -.0016), (.0016, -.0016), (.0016, .0016), (-.0016, .0016)], caps=False)
at = fl(nose, 0, .647) + [-.004, 0, 0]
c.lathe('emblema', 'negro', [(0, -.004), (.034, -.003), (.040, .004), (.044, .045)], at, 40, axis=0)
c.lathe('emblema', 'cromo', [(.0345, -.0045), (.0375, -.0055), (.0400, -.0025), (.0405, .004)], at, 40, axis=0)
# lamps: fluted bowl, round reflector, clear signal at the corner, lens in front
split = .700
part = lambda a, b: lamp.intersection(Polygon([(a, .5), (b, .5), (b, .8), (a, .8)]))
bowl = lambda u, v: nose(u, v) + np.stack([.024 + .0022 * np.abs(np.sin(u * 150)) + .012 * np.exp(-((u - .575) ** 2 + (v - .655) ** 2) / .0022), 0 * u, 0 * u], -1)
c.panel('frente', 'faro', bowl, part(0, split - .006), step=.010, out=(-1, 0, 0))
c.panel('frente', 'faro', lambda u, v: nose(u, v) + np.stack([.012 + .0015 * np.abs(np.sin(u * 230)), -.010 + 0 * u, 0 * u], -1), part(split + .006, 1.2), step=.010, out=(-1, 0, 0))
c.panel('frente', 'cromo', lambda u, v: nose(u, v) + np.stack([.006 + 0 * u, -.004 + 0 * u, 0 * u], -1), line([(split, .58), (split, .74)], .008).intersection(lamp), step=.02, out=(-1, 0, 0))
# ring of the main reflector and its bulb shield
eye = fl(nose, .580, .662) + [.012, 0, 0]
c.lathe('frente', 'cromo', [(.043, .006), (.046, -.003), (.049, .006)], eye, 36, axis=0, mirror=True)
c.lathe('frente', 'cromo', [(0, -.004), (.011, -.002), (.013, .016)], eye, 20, axis=0, mirror=True)
c.panel('farola', 'lente', nose, lamp, step=.04, out=(-1, 0, 0), offset=-.002)

# ---- bonnet
top = nose(u, np.full(44, T_))
inward = np.interp(u / E_, [0, 1], [.046, 0])
hood_front = np.c_[top[:, 0] + inward, np.minimum(top[:, 1] * .984, side(top[:, 0] + inward, crest(top[:, 0] + inward))[:, 1] - roll_in(top[:, 0] + inward))]
hood_edge = np.c_[hx, side(hx, crest(hx))[:, 1] - roll_in(hx)]
hood_edge[0] = hood_front[-1]
zs = np.linspace(0, 1, 26)
base = screen(zs, np.zeros(26))
cowl = np.c_[base[:, 0] - .014, base[:, 1]]
start = fl(nose, .522, T_)
fender = spline([(start[0] - .01, start[1] - .008), (-.46, .524), (-.36, .538), (0, .566), (.18, .596), (.29, .628)], S)
hinge = np.c_[.105 + .165 * (np.linspace(0, .640, 16) / .645) ** 2.3, np.linspace(0, .640, 16)]
c.panel('capo', 'pintura', hood, np.r_[hood_front, hood_edge[1:], cowl[::-1]], [
    dict(at=Polygon(np.r_[hinge, cowl[::-1]]), mat='negro', depth=.006, wall='negro'),
    dict(at=line(fender, .0045), mat='hueco', depth=.012, wall='hueco'), dict(at=line(hinge, .005), mat='hueco', depth=.012, wall='hueco')], S, out=(0, 0, 1))
# both joints end on the same line at the corner, over the lamp
(na, da), (nb, db) = F(nose, np.c_[u, np.full(44, T_)], (-1, 0, .5)), F(side, hood_side, (0, 1, 0))
da[-1], na[-1] = db[0], nb[0]
HN = c.blend('capo', 'pintura', *F(hood, hood_front, (0, 0, 1)), na, da, 10, 1.1)
HS = c.blend('capo', 'pintura', *F(hood, hood_edge, (0, 0, 1)), *F(side, hood_side, (0, 1, 0)), 10, 1.1)
for g in np.arange(.02, .60, .012):
    x = .150 + .160 * (g / .645) ** 2.3
    c.sweep('persiana', 'negro_claro', hood(np.array([x, x + .055]), np.full(2, g)) + [0, 0, -.004], [(-.002, -.002), (.002, -.002), (.002, .002), (-.002, .002)], caps=False)

# ---- screen, roof, tail glass
ps = c.pane('parabrisas', screen, (-1, 0, 1), (.035, .05))
s_, t_ = np.linspace(0, 1, 26), np.linspace(0, 1, 30)
# the gate frames its glass in paint, with round lower corners
pane = rounded([(-.2, .062), (.40, .070), (.875, .125), (.895, .915), (-.2, .930)], [0, .3, .20, .09, 0])
rubber = Polygon(pane).buffer(.040)
square = [(0, 0), (1, 0), (1, 1), (0, 1)]
c.panel('vidrio porton', 'pintura', back, square, [dict(at=rubber, mat='negro', depth=.005, wall='negro'), dict(at=pane, mat=None)], .05, out=(1, 0, 1))
c.panel('vidrio porton', 'vidrio', back, Polygon(pane).buffer(.010).intersection(Polygon(square)), step=.09, out=(1, 0, 1), offset=-.005)
c.panel('forro', 'negro', back, Polygon(square).difference(Polygon(pane)), step=.06, out=(-1, 0, -1), offset=.008)
pb = dict(low=np.c_[s_, 0 * s_], high=np.c_[s_, 0 * s_ + 1], edge=np.c_[0 * t_ + 1, t_])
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
gate_top = np.c_[d[:, 0] - .055, d[:, 1] * 1.09]
c.panel('techo', 'pintura', roof, np.r_[roof_front, roof_side[1:], roof_rear[::-1][1:]], [dict(at=line(gate_top, .005), mat='hueco', depth=.010, wall='hueco')], step=.035, out=(0, 0, 1))
top_line = np.r_[pillar_a[-1:], gutter[1:]]
RS = c.blend('techo', 'pintura', *F(roof, along(roof_side, count=44), (0, 0, 1)), *F(side, along(top_line, count=44), (0, 1, 0)), 4, 1.)
PR = c.blend('techo', 'pintura', *F(screen, ps['high'], (-1, 0, 1)), *F(roof, roof_front, (0, 0, 1)), 4, 1.)
BR = c.blend('techo', 'pintura', *F(back, pb['high'], (1, 0, 1)), *F(roof, roof_rear, (0, 0, 1)), 4, 1.)
BS = c.blend('paral', 'pintura', *F(back, pb['edge'][::-1], (1, 0, 1)), *F(side, along(pillar_d, count=30), (0, 1, 0)), 9, 1.)
c.corner('techo', 'pintura', PS[:, -1], RS[:, 0], PR[:, -1], (-1, 1, 1))
c.corner('techo', 'pintura', BS[:, 0], RS[:, -1], BR[:, -1], (1, 1, 1))
# black mouldings along the roof, and the gap down each side of the gate
mx = np.linspace(1.035, 2.33, 44)
c.sweep('bocel', 'negro', roof(mx, np.interp(mx, rx, roof_side[:, 1]) - .040) + [0, 0, .001], [(-.007, -.004), (.007, -.004), (.006, .003), (-.006, .003)], caps=False)
c.sweep('ranura', 'hueco', BS[6] + unit(np.cross(np.gradient(BS[6], axis=0), BS[7] - BS[5])) * .0004, [(-.0026, -.0012), (.0026, -.0012), (.0026, .0012), (-.0026, .0012)], up=(.6, .6, .5), caps=False)
# trim inside: no bare paint round the glass or down by the pedals
B = lambda x: float(belt(x))
inner = Polygon([(.30, .23), (2.74, .31), (2.74, B(2.7) - .004), (1.5, B(1.5) - .004), (.46, B(.46) - .004), (.30, .74)])
for x0 in (0, BASE):
    inner = inner.difference(Polygon(arch(x0, ZA, RA + .02, (RB if x0 else RA) + .02)))
c.panel('forro', 'negro', side, inner, step=.08, offset=-.030)
upper_half = Polygon(outline).buffer(0).intersection(Polygon([(.43, .82), (2.66, .85), (2.60, 1.45), (.43, 1.45)]))
c.panel('forro', 'negro', side, upper_half.difference(WF.buffer(.004)).difference(WQ.buffer(.004)), step=.06, offset=-.009)
c.sheet('forro', 'negro', PS + [.010, -.016, -.010], (1, -1, 0))
c.sheet('forro', 'negro', BS[:, :-7] + [-.012, -.014, -.008], (-1, -1, 0))
c.panel('techo int', 'techo_int', roof, np.r_[roof_front, roof_side[1:], roof_rear[::-1][1:]], step=.08, out=(0, 0, -1), offset=.016)
c.sheet('techo int', 'techo_int', RS + [0, -.014, -.016], (0, -1, 0))
c.sheet('forro', 'negro', PR + [.012, 0, -.024], (1, 0, -1))
c.sheet('forro', 'negro', BR + [-.010, 0, -.014], (-1, 0, -1))
# lip of the gate, over the glass, with the third stop lamp under it
s = np.linspace(-1, 1, 41)
q = np.abs(s)
root = np.stack([d[0, 0] - .040 - .030 * q ** 3, s * .500, 0 * s], -1)
root[:, 2] = roof(root[:, 0], root[:, 1])[:, 2] + .001
tip = np.stack([2.505 - .040 * q ** 3, s * .505, 1.373 - .030 * q ** 2.4], -1)
c.sheet('pluma', 'pintura', [root, (root + tip) / 2 + [0, 0, .004], tip], (0, 0, 1), False)
under = tip + np.stack([-.004 + 0 * s, 0 * s, -.014 + 0 * s], -1)
c.sheet('pluma', 'pintura', [tip, under], (1, 0, 0), False)
c.sheet('pluma', 'negro', [under, np.stack([d[0, 0] + .004 - .020 * q ** 3, s * .478, 1.341 - .030 * q ** 2.4], -1)], (0, 0, -1), False)
for sign in (0, -1):
    e = [root[sign], tip[sign], under[sign], np.array([d[0, 0] - .040, (1 if sign else -1) * .478, 1.303])]
    c.solid('pluma', 'pintura', e, [[0, 1, 2], [0, 2, 3]] if sign else [[0, 2, 1], [0, 3, 2]], mirror=False)
c.box('stop', 'stop', (2.507, 0, 1.346), (.022, .230, .014), .004, turn=np.array([[.97, 0, .24], [0, 1, 0], [-.24, 0, .97]]), cells=1, mirror=False)
# the painted sill of the gate, under the glass
uc = np.linspace(0, tail.end, 60)
edge = tail(uc, np.full(60, tail.top))
corner = along(np.r_[back(zs, np.zeros(26)), BS[1:, -1]], count=60)
if '-v' in sys.argv:
    print(np.c_[corner, edge][::6].round(3))
lean_ = F(back, np.c_[np.linspace(0, 1, 60), np.zeros(60)], (1, 0, 1))[1]
c.blend('porton', 'pintura', corner, lean_, edge, F(tail, np.c_[uc, np.full(60, tail.top)], (1, 0, 0))[1], 8, 1.)

# ---- tail
frame = np.array([[0, tail.bottom], [E2, tail.bottom], [E2, T2], [0, T2]])
niche = rounded([(-.02, .648), (.272, .648), (.262, .802), (-.02, .802)], [0, .008, .03, 0])
c.panel('porton', 'pintura', tail, frame, folds(E2, .50, .515, .522, .532, .545, .56, .575, .59, .605, .62, .635) + [
    dict(at=line([(0, .640), (E2, .636)], .0045), mat='hueco', depth=.012, wall='hueco'),
    dict(at=line([(0, .528), (E2 - .07, .528)], .008), mat='pintura', depth=.010, wall='hueco'),
    dict(at=niche, mat='pintura', depth=.022, wall='pintura'),
    dict(at=tail_lamp.buffer(.004), mat='negro', depth=.006, wall='negro'), dict(at=tail_lamp, mat='negro', depth=.010, wall='negro')], .022, out=(1, 0, 0))
lens = tail_lamp.buffer(-.003)
clear = Polygon(lamp_at(np.array(rounded([(.020, .708), (TW - .030, .708), (TW - .030, .780), (.020, .780)], [.034, .030, .030, .034])) / [TW, 1]))
c.panel('porton', 'stop', tail_bulb, lens, [dict(at=line([(0, .788), (2, .788)], .004), mat='negro', depth=.002, wall='negro'),
    dict(at=clear.buffer(.003), mat='negro', depth=.002, wall='negro'), dict(at=clear, mat='reversa', depth=.001, wall='negro')], .012, out=(1, 0, 0))
# pod with the emblem and the foot of the wiper
c.box('emblema', 'negro', tuple(fl(tail, 0, .862) + [.004, 0, 0]), (.030, .084, .122), .018, turn=np.array([[1, 0, -.16], [0, 1, 0], [.16, 0, 1]]) / np.array([1.0127, 1, 1.0127]), cells=1, mirror=False)
ring_ = fl(tail, 0, .888) + [.020, 0, 0]
c.lathe('emblema', 'cromo', [(.0205, .001), (.0225, -.002), (.0250, .001)], ring_, 28, axis=0)
c.box('luz placa', 'negro', (2.915, 0, .634), (.030, .090, .016), .005, cells=1, mirror=False)
lean = (-.12, 0, 1)
for text, y0 in (('CHEVROLET', .400), ('CORSA 1.4', -.400)):
    # along the curve of the gate
    c.letters('letrero', 'cromo', text, fl(tail, y0, .868) + [.003, 0, 0], .023, fl(tail, y0 - .09, .868) - fl(tail, y0 + .09, .868), lean, stretch=1.4, bold=.05)
w = [back(np.array(s), np.array(t)) + [.016, 0, .016] for s, t in zip(np.linspace(.10, -.66, 7), np.linspace(.130, .185, 7))]
c.sweep('escobilla', 'negro', w, [(-.004, -.008), (.004, -.008), (.004, .008), (-.004, .008)], mirror=False)
foot = fl(tail, 0, .905) + [.018, 0, 0]
c.lathe('escobilla', 'negro', [(0, .016), (.015, .013), (.018, -.012)], foot, 16, axis=0)
c.rod('escobilla', 'negro', [foot + [.010, 0, .004], (foot + w[3]) / 2 + [.030, 0, .022], w[3] + [.006, 0, .006]], .0065, 8, mirror=False)

# ---- underneath
c.solid('piso', 'chasis', [[-.62, .56, .245], [-.32, .66, .21], [-.32, .50, .20], [.33, .50, .20], [.35, .735, .226], [2.09, .735, .226], [2.11, .50, .20], [2.77, .50, .27], [2.77, .68, .30], [2.86, .60, .31],
                            [-.65, 0, .245], [-.32, 0, .20], [.33, 0, .20], [2.11, 0, .20], [2.77, 0, .27], [2.86, 0, .30]],
        [[0, 1, 11], [0, 11, 10], [1, 2, 11], [2, 3, 12], [2, 12, 11], [3, 4, 12], [4, 5, 13], [4, 13, 12], [5, 6, 13], [6, 7, 14], [6, 14, 13], [7, 8, 14], [8, 9, 15], [8, 15, 14]])
c.lathe('mofle', 'cromo', [(.0175, .10), (.0205, .10), (.0205, -.10)], (2.83, .33, .262), 20, axis=0, mirror=False)
c.lathe('mofle', 'hueco', [(0, .05), (.0175, .05), (.0175, .10)], (2.83, .33, .262), 20, axis=0, mirror=False)
c.box('mofle', 'chasis', (2.71, .22, .255), (.16, .42, .13), .05, mirror=False)


# ---- small parts outside
def wiper(s0, s1, y0):
    q = [screen(np.array(s), np.array(t)) + [-.012, 0, .012] for s, t in zip(np.linspace(s0, s1, 7), np.linspace(.055, .085, 7))]
    c.sweep('escobilla', 'negro', q, [(-.004, -.009), (.004, -.009), (.005, .008), (-.005, .008)], mirror=False)
    m = q[3] + np.array([-.010, 0, .012])
    foot = np.array([.150, y0, .912])
    c.rod('escobilla', 'negro', [foot, foot + [0, 0, .018], (foot + m) / 2 + [-.012, 0, .012], m], .0055, 8, mirror=False)


wiper(.80, .05, .48)
wiper(-.02, -.78, -.12)
y = fl(side, .60, .96)[1]
oval = lambda v: np.c_[v[:, 0] + .13 * np.abs(v[:, 1]) ** 1.5, v[:, 1], v[:, 2] * (1 - 1.1 * np.maximum(v[:, 1], 0))]
c.box('espejo ext', 'negro', (.625, y + .112, .985), (.110, .195, .128), .052, cells=3, shape=oval)
c.solid('espejo ext', 'negro', [(.515, y + .020, .925), (.70, y + .010, .925), (.70, y - .028, 1.005), (.62, y - .010, 1.002), (.515, y + .034, .925), (.695, y + .034, .925), (.690, y + .020, 1.0), (.610, y + .022, .992)],
        [[4, 5, 6], [4, 6, 7], [7, 6, 2], [7, 2, 3], [4, 7, 3], [4, 3, 0], [5, 1, 2], [5, 2, 6], [0, 1, 5], [0, 5, 4]])
c.box('espejo ext', 'negro', (.645, y + .030, .955), (.080, .080, .055), .02)
c.box('espejo luna', 'espejo', (.672, y + .112, .985), (.003, .136, .080), .0012, cells=1, shape=oval)

# ---- wheel, 165/70 R13 with the factory cover: a six-pointed star


def wheel(x0, y0):
    R, at = .2806, (x0, y0, .2806)
    tyre = [(.166, -.062), (.172, -.070), (.196, -.081), (.224, -.0835), (.252, -.080), (.270, -.072), (.2785, -.060)]
    for g in (-.034, -.0115, .0115, .034):
        tyre += [(R, g - .006), (.2745, g - .003), (.2745, g + .003), (R, g + .006)]
    tyre += [(.2785, .060), (.270, .072), (.252, .080), (.224, .0835), (.196, .081), (.172, .070), (.166, .062)]
    c.lathe('rueda', 'llanta', tyre, at, 52, 32, mirror=True)
    c.lathe('rueda', 'acero', [(.170, -.064), (.160, -.068), (.150, -.05), (.146, -.03), (.146, .020), (.158, .045), (.166, .060)], at, 48, 40, mirror=True)
    c.lathe('rueda', 'acero', [(.146, .020), (.06, .030), (0, .030)], at, 40, 40, mirror=True)
    prof = curve((0, .066), (.035, .066), (.055, .063), (.09, .071), (.125, .072), (.155, .067), (.170, .070), (.176, .064))
    fold = lambda u, v: .004 * (np.abs((np.arctan2(v, u) * 6 / (2 * np.pi)) % 1 - .5) * 4 - 1) * step((np.hypot(u, v) - .05) / .05) * step((.165 - np.hypot(u, v)) / .03)
    disc = lambda u, v: np.stack([x0 + u, y0 + prof(np.hypot(u, v)) + fold(u, v), R + v], -1)
    t = np.linspace(0, 2 * np.pi, 61)[:-1]
    k = np.arange(12) * np.pi / 6
    star = Polygon(rounded(np.c_[np.cos(k), np.sin(k)] * np.where(np.arange(12) % 2, .092, .163)[:, None], .005))
    slots = [dict(at=Polygon(np.c_[np.cos(t), np.sin(t)] * .166).difference(star), mat='rin', depth=.012, wall='rin'), dict(at=star.buffer(.0016).difference(star), mat='negro_claro', depth=.012, wall='rin')]
    for i in range(6):
        a = np.pi / 6 + i * np.pi / 3
        polar = lambda q: np.c_[q[:, 0] * np.cos(a + q[:, 1]), q[:, 0] * np.sin(a + q[:, 1])]
        # wide mouth at the rim, narrowing to the hub, and a slit between points
        slots.append(dict(at=rounded(polar(np.array([[.112, 0], [.134, -.13], [.153, -.23], [.157, 0], [.153, .23], [.134, .13]])), .005), mat=None, wall='rin', deep=.026))
    for i in range(4):
        b = np.pi / 4 + i * np.pi / 2
        slots.append(dict(at=np.c_[.050 * np.cos(b) + .0115 * np.cos(t[::4]), .050 * np.sin(b) + .0115 * np.sin(t[::4])], mat='negro', depth=.010, wall='rin'))
    c.panel('rueda', 'rin', disc, np.c_[np.cos(t), np.sin(t)] * .1735, slots, .010)
    c.lathe('rueda', 'rin', [(.1735, .0645), (.1765, .061), (.177, .052)], at, 48, mirror=True)
    c.lathe('rueda', 'negro', [(.0175, .0665), (.0190, .0672), (.0205, .0665)], at, 24, mirror=True)


wheel(0, .6935)
wheel(BASE, .694)

COLOURS = dict(pintura=dict(rgb=(190, 18, 30), rough=.3), vidrio=dict(rgb=(28, 38, 40), rough=.05, alpha=.3), lente=dict(rgb=(235, 240, 242), rough=.05, alpha=.2), acero=dict(rgb=(26, 26, 28), rough=.7),
               negro=dict(rgb=(24, 24, 26), rough=.5), negro_claro=dict(rgb=(60, 61, 64), rough=.5), hueco=dict(rgb=(8, 8, 9), rough=.9), cromo=dict(rgb=(208, 210, 213), rough=.15, metal=1), faro=dict(rgb=(188, 194, 199), rough=.22, metal=.85),
               stop=dict(rgb=(150, 10, 16), rough=.2), reversa=dict(rgb=(168, 162, 166), rough=.2), espejo=dict(rgb=(190, 200, 206), rough=.04, metal=1),
               llanta=dict(rgb=(27, 27, 28), rough=.9), rin=dict(rgb=(216, 218, 221), rough=.4, metal=.15), chasis=dict(rgb=(20, 20, 21), rough=.95), techo_int=dict(rgb=(180, 179, 172), rough=.95))
# recesses that cross the centre line need no wall there
for parts in c.pieces.values():
    for i, (v, n, f, uv) in enumerate(parts):
        parts[i] = v, n, f[~(np.abs(v[f][:, :, 1]) < 1e-6).all(1)], uv
c.save(sys.argv[1], COLOURS)
print(sum(c.count().values()), 'triangles')
b = np.concatenate([p[0] for k, q in c.pieces.items() if k[0] not in ('espejo ext', 'espejo luna') for p in q])
print('size', np.ptp(b, axis=0).round(3), 'min', b.min(0).round(3), 'max', b.max(0).round(3))
