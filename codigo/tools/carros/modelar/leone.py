"""Subaru Leone 1800 4WD station wagon, second generation with four lamps.

usage: python3 leone.py salida.glb

Overall sizes: 4275 long, 1620 wide, 1445 high, 2445 between axles (ADAC). The
curves were measured on a phone scan of a real 1983 wagon by alexdelker (CC BY,
Sketchfab 96baa2683f3b4d0591b92633defb4e82). None of the scan's mesh is used.
The nose, bumpers, bright trim and raised roof follow Juan's photograph.
"""
import sys

import numpy as np
from shapely.geometry import Polygon

import detalles as D
from leone_cabina import cabin
from malla import Car, along, arch, curve, line, rounded, spline, unit

BASE, WIDE, S = 2.445, .797, .03
c = Car()
F = c.frame
fl = lambda f, u, v: f(np.array([float(u)]), np.array([float(v)]))[0]
step = lambda t: np.clip(t, 0, 1) ** 2 * (3 - 2 * np.clip(t, 0, 1))
k22 = lambda *p: np.array(p, float)

# ---- the surfaces
# The flank has a pressed line above the doors' middle, a hollow below it, and a
# convex shoulder that carries the rubbing strip. The arches swell out.
lower = curve((.20, .690), (.25, .710), (.30, .741), (.35, .760), (.40, .772), (.45, .779), (.50, .782), (.56, .782), (.64, .781), (.70, .7805), (.80, .779))
upper = curve((.60, .7975), (.70, .7955), (.75, .7905), (.80, .776), (.85, .762), (.90, .742), (.935, .720), (1.0, .690), (1.1, .650), (1.2, .603), (1.287, .558), (1.34, .528), (1.40, .492))
plan = curve((-.90, .695), (-.75, .733), (-.55, .752), (-.35, .766), (-.15, .782), (.05, .790), (.45, .795), (1.5, .796), (2.05, .798), (2.45, .802), (2.65, .800), (2.85, .790), (3.05, .776), (3.25, .756), (3.45, .73))


press = curve((-.75, .652), (-.55, .676), (-.36, .700), (.10, .728), (.42, .738), (1.32, .750), (2.10, .765), (2.75, .762), (3.30, .756))
FOLD = .007
SWELL = ((0, .025, .092), (BASE, .021, .078))


def swell(x, z):
    """How far the arches stand out of the flank."""
    out = 0
    for x0, high, wide in SWELL:
        r = (np.abs((x - x0) / .330) ** 2.2 + np.abs(np.maximum(z - .296, 0) / .325) ** 2.2) ** (1 / 2.2)
        out = np.maximum(out, high * (1 - step(((r - 1) * .328 - .022) / (wide - .022))))
    return out


def side(x, z):
    ends = step((x + .735) / .05) * step((3.29 - x) / .05)
    over = step((z - press(x) + FOLD) / FOLD)
    y = lower(z) + (upper(z) - lower(z)) * (1 - ends * (1 - over))
    y = np.where(z < .60, lower(z) + (y - lower(z)) * step((z - .45) / .15), y)
    shoulder = .0145 * step((.603 - z) / .066) * step((z - .385) / .085) * step((x + .30) / .1) * ends
    s, a = shoulder, swell(x, z)
    y = y + (s ** 6 + a ** 6 + 1e-24) ** (1 / 6)
    return np.stack([x, y - (WIDE - plan(x)), z], -1)


bow = curve((0, 0), (.3, .008), (.5, .024), (.6, .040), (.68, .068), (.735, .115), (.80, .20))
lean = curve((.26, -.60), (.31, -.665), (.36, -.700), (.45, -.742), (.57, -.768), (.66, -.752), (.765, -.722), (.82, -.700))


def nose(y, z):
    return np.stack([lean(z) + bow(abs(y)), y, z], -1)


crest = curve((-.72, .748), (-.65, .770), (-.55, .791), (-.35, .819), (-.15, .841), (.05, .860), (.25, .880), (.45, .903), (.56, .922))
hood_mid = curve((-.74, .772), (-.70, .797), (-.65, .820), (-.55, .846), (-.45, .863), (-.25, .891), (-.05, .914), (.15, .937), (.30, .956), (.42, .968), (.55, .980))


ridge = curve((-.70, .392), (-.60, .412), (-.35, .456), (-.10, .503), (.25, .560))
SLOPE = .024


def hood(x, y):
    ye = side(x, crest(x))[..., 1] - .016
    lo, hi = np.minimum(crest(x) + .018, hood_mid(x) - .004), hood_mid(x)
    # a raised middle between two pressed ridges, that ends short of the nose
    power = .020 * step((ridge(x) + SLOPE - np.abs(y)) / SLOPE) * step((x + .665) / .055) * step((.25 - x) / .16)
    return np.stack([x, y, hi - (hi - lo) * np.abs(y / ye) ** 3.6 + power - .013 * step((x + .7) / .12) * step((.22 - x) / .1)], -1)


roof_mid = curve((.88, 1.345), (.95, 1.361), (1.05, 1.371), (1.25, 1.384), (1.45, 1.395), (1.7, 1.401), (2.1, 1.403), (2.5, 1.400), (2.65, 1.388), (2.72, 1.374))
rail = curve((.90, 1.298), (.98, 1.312), (1.1, 1.322), (1.4, 1.330), (2.0, 1.332), (2.4, 1.328), (2.58, 1.318), (2.68, 1.302))


def roof(x, y):
    ye = side(x, rail(x))[..., 1] - .02
    lo, hi = rail(x) + .014, roof_mid(x)
    lift = .032 * step((x - 1.20) / .46) * step((2.70 - x) / .14) * step((.484 - np.abs(y)) / .042)
    return np.stack([x, y, hi - (hi - lo) * np.abs(y / ye) ** 2.6 + lift], -1)


tail_bow = curve((0, 0), (.45, -.005), (.60, -.014), (.68, -.032), (.72, -.052), (.752, -.085), (.80, -.16))
tail_line = curve((.28, 3.262), (.35, 3.295), (.45, 3.317), (.55, 3.324), (.70, 3.321), (.80, 3.310), (.88, 3.278), (.955, 3.236), (1.0, 3.205))


def tail(y, z):
    return np.stack([tail_line(z) + tail_bow(abs(y)), y, z], -1)


def glass(bottom, top, swell, bend=2.3):
    (b0, b1, bz0, bz1, bw), (t0, t1, tz0, tz1, tw) = bottom, top

    def f(s, t):
        q = np.abs(s) ** bend
        b = np.stack([b0 + (b1 - b0) * q, s * bw, bz0 + (bz1 - bz0) * q], -1)
        a = np.stack([t0 + (t1 - t0) * q, s * tw, tz0 + (tz1 - tz0) * q], -1)
        t = np.asarray(t, float)[..., None]
        return b + (a - b) * t + np.array(swell) * (4 * t * (1 - t))
    return f


screen = glass((.368, .492, .975, .944, .680), (.905, .940, 1.338, 1.306, .522), (-.006, 0, .009))
back = glass((3.212, 3.165, .986, .982, .615), (2.735, 2.722, 1.352, 1.322, .478), (.012, 0, .012), 3)

# ---- outlines
nz = np.linspace(.31, .765, 24)
ny = curve((.31, .690), (.40, .722), (.57, .737), (.70, .726), (.765, .708))(nz)
nose_edge = nose(ny, nz)
front_side = np.c_[nose_edge[:, 0] + .013, nz]
tz = np.linspace(.35, .955, 30)
ty = curve((.35, .728), (.50, .748), (.70, .748), (.82, .733), (.90, .706), (.955, .678))(tz)
tail_edge = tail(ty, tz)
rear_side = np.c_[tail_edge[:, 0] - .013, tz]
hx = np.linspace(front_side[-1, 0], .53, 45)
hood_side = np.c_[hx, crest(hx)]
hood_side[0] = front_side[-1]
pillar_a = spline(np.r_[[hood_side[-1]], [(.575, .955), (.70, 1.075), (.86, 1.235), (.905, 1.280), (.945, 1.306)]], S)
gx = np.linspace(.945, 2.60, 60)
gutter = np.c_[gx, rail(gx)]
gutter[0] = pillar_a[-1]
pillar_d = spline(np.r_[[gutter[-1]], [(2.655, 1.292), (2.72, 1.243), (2.95, 1.080), (3.08, .990)], [rear_side[-1]]], S)
FA, RA = arch(0, .296, .330, .320), arch(BASE, .296, .330, .318)
bottom = np.r_[[front_side[0]], [[-.36, .300]], [[FA[0, 0], .285]], FA, [[FA[-1, 0], .262]], [[1.2, .270]], [[RA[0, 0], .272]], RA, [[RA[-1, 0], .31]], [[3.0, .335]], [rear_side[0]]]
outline = np.r_[bottom[:-1], rear_side, pillar_d[::-1][1:], gutter[::-1][1:], pillar_a[::-1][1:], hood_side[::-1][1:], front_side[::-1][1:-1]]

# ---- flanks
WF = Polygon(rounded([(.655, .952), (.905, 1.288), (1.425, 1.291), (1.392, .943)], [.02, .06, .012, .012]))
WR = Polygon(rounded([(1.492, .941), (1.520, 1.291), (2.050, 1.291), (2.190, .943)], [.012, .012, .015, .015]))
WQ = Polygon(rounded([(2.285, .950), (2.150, 1.287), (2.545, 1.280), (2.820, 1.005), (2.800, .950)], [.015, .015, .05, .05, .03]))
frames = [w.buffer(.017, join_style='mitre') for w in (WF, WR, WQ)]
door_front = spline([(.590, .930), (.500, .905), (.432, .840), (.415, .74), (.413, .50), (.420, .292)], S)
door_mid = np.array([(1.475, 1.318), (1.446, .930), (1.434, .70), (1.434, .285)])
door_rear = spline([(2.098, 1.318), (2.16, 1.18), (2.238, .945), (2.262, .85), (2.250, .70), (2.215, .625), (2.135, .53), (2.085, .40), (2.075, .288)], S)
gaps = [door_front, door_mid, door_rear, np.array([(.420, .292), (1.434, .285), (2.075, .288)]), np.array([(.60, .94), (.885, 1.306), (.93, 1.312), (1.475, 1.318), (2.098, 1.318)])]
handle = lambda a: rounded([(a, .848), (a + .125, .848), (a + .125, .892), (a, .892)], .010)
flank = [dict(at=line(g, .0045), mat='hueco', depth=.012, wall='hueco') for g in gaps]
flank += [dict(at=w, mat='cromo', depth=-.003, wall='cromo') for w in frames]
flank += [dict(at=w.buffer(.006), mat='negro', depth=.003, wall='negro') for w in (WF, WR, WQ)]
flank += [dict(at=w, mat=None, wall='negro', deep=.012) for w in (WF, WR, WQ)]
flank += [dict(at=handle(a), mat='negro', depth=.016, wall='cromo') for a in (1.265, 2.035)]
px = np.linspace(-.80, 3.35, 120)
folds = [np.c_[px, press(px) - FOLD * t] for t in (-.15, .25, .5, .75, 1.15)] + [np.c_[px, 0 * px + z] for z in (.606, .588, .570, .552, .535)]
for (x0, _, wide), t0 in zip(SWELL, (0, 0)):
    for t in (0, .25, .5, .75, 1):
        d = 1 + (.022 + (wide - .022) * t) / .328
        q = arch(x0, .296, .330 * d, .325 * d, 41)
        folds.append(np.r_[[[q[0, 0], .27]], q, [[q[-1, 0], .27]]])
c.panel('flanco', 'pintura', side, outline, flank, S, folds=folds)
for w in (WF, WR, WQ):
    c.panel('vidrio puerta', 'vidrio', side, w.buffer(.004), step=.06, offset=-.010)
for a in (1.265, 2.035):
    y = fl(side, a + .06, .87)[1]
    c.box('manija', 'cromo', (a + .0625, y - .001, .879), (.118, .012, .022), .004, cells=1)
c.lathe('cerradura', 'cromo', [(0, .003), (.008, .003), (.010, -.003)], fl(side, 1.375, .815), 14, mirror=True)
# rubbing strip with a bright edge, and the black lips of the arches

LOW, TOP = .440, .518
bulge = curve((LOW, .004), (LOW + .006, .013), (LOW + .012, .016), (.474, .0175), (.477, .0135), (.482, .0135), (.485, .0175), (TOP - .018, .017), (TOP - .012, .016), (TOP - .005, .013), (TOP, .004))
strip = lambda x, z: side(x, z) + np.stack([0 * x, bulge(z), 0 * x], -1)
for a, b in ((.350, .4085), (.4195, 1.429), (1.440, 2.097), (2.795, 3.262)):
    q = rounded([(a, LOW), (b, LOW), (b, TOP), (a, TOP)], .005)
    rows = [np.array([(a - .01, z), (b + .01, z)]) for z in (LOW + .006, LOW + .012, .474, .477, .482, .485, TOP - .012)]
    bright = [(a - .01, TOP - .017), (b + .01, TOP - .017), (b + .01, TOP - .004), (a - .01, TOP - .004)]
    c.panel('moldura', 'negro', strip, q, [dict(at=q, mat='negro', depth=0, wall='negro', deep=.02), dict(at=bright, mat='cromo', depth=-.001, wall='cromo')], .06, folds=rows)
for A, x0 in ((FA, 0), (RA, BASE)):
    e = side(A[:, 0], A[:, 1])
    mid = np.array([x0, .296])
    wide = mid + (A - mid) * 1.062
    o = side(wide[:, 0], wide[:, 1])
    up = np.array([0, .008, 0])
    c.sheet('labio', 'negro', [o - [0, .004, 0], o + up, e + up, e - [0, .022, 0]], None)
    deep = e.copy()
    deep[:, 1] = .56
    c.sheet('guardabarro', 'chasis', [e - [0, .022, 0], deep], None)
    c.sheet('guardabarro', 'chasis', [deep, np.repeat([[x0, .56, .24]], len(deep), 0)], None)
# side repeater and names
m = rounded([(-.505, .612), (-.420, .612), (-.420, .650), (-.505, .650)], .006)
c.panel('repetidor', 'negro', side, m, step=.05, offset=.004)
c.panel('repetidor', 'direccional', side, Polygon(m).buffer(-.006), step=.05, offset=.009)
for s in (1, -1):
    p = fl(side, .325, .766) * [1, s, 1] + [0, s * .0015, 0]
    c.box('letrero', 'negro', p, (.124, .005, .026), .002, cells=1, mirror=False)
    c.letters('letrero', 'cromo', 'SUBARU', p + [0, s * .0025, 0], .020, (s, 0, 0), (0, -s * .06, 1), stretch=1.2)

# ---- nose: one bright-edged frame with four lamps
nose_top = np.c_[np.linspace(0, ny[-1], 30), np.full(30, nz[-1])]
nose_poly = np.r_[[[0, nz[0]]], np.c_[ny, nz], nose_top[::-1][1:]]
face = np.array([[0, .566], [.733, .566], [.713, .752], [0, .752]])
inner = np.array([[0, .578], [.724, .578], [.706, .741], [0, .741]])
corner_lens = rounded([(.652, .584), (.721, .584), (.704, .735), (.652, .735)], [.006, .012, .012, .006])
lamps = [rounded([(a, .598), (a + .152, .598), (a + .152, .722), (a, .722)], .012) for a in (.318, .487)]
bezels = [Polygon(q).buffer(.006) for q in lamps]
c.panel('frente', 'pintura', nose, nose_poly, [
    dict(at=face, mat='cromo', depth=-.006, wall='cromo'), dict(at=inner, mat='negro', depth=.012, wall='negro'),
    dict(at=[(0, .584), (.268, .584), (.292, .736), (0, .736)], mat='hueco', depth=.045, wall='negro'),
    dict(at=corner_lens, mat='reversa', depth=.001, wall='negro')]
    + [dict(at=b, mat='cromo', depth=.004, wall='cromo') for b in bezels] + [dict(at=q, mat=None, wall='negro', deep=.02) for q in lamps], S, out=(-1, 0, 0))
flute = lambda y, z: nose(y, z) + np.stack([.012 + .0015 * np.abs(np.sin(y * 240)) + 0 * z, 0 * y, 0 * y], -1)
for q in lamps:
    c.panel('frente', 'faro', flute, Polygon(q).buffer(.003), step=.0066, out=(-1, 0, 0))
    # the sealed beam's boss and its bright rim, seen through the glass
    m = Polygon(q).centroid
    o = nose(np.array([m.x]), np.array([m.y]))[0]
    c.lathe('frente', 'cromo', [(0, .001), (.012, .002), (.016, .008)], o, 18, 40, mirror=True, axis=0)
    ring = np.array(Polygon(q).buffer(-.004).exterior.coords)
    c.sweep('frente', 'cromo', nose(*ring.T) + [.003, 0, 0], np.array([(-.0025, -.0025), (.0025, -.0025), (.0025, .0025), (-.0025, .0025)]), caps=False)
    c.panel('farola', 'lente', nose, q, step=.05, out=(-1, 0, 0), offset=-.004)
for z in np.linspace(.596, .724, 8):
    y = np.linspace(0, .266 + (z - .584) * .155, 10)
    c.sweep('persiana', 'negro', nose(y, np.full(10, z)) + [.018, 0, 0], [(-.014, -.004), (.014, -.004), (.014, .004), (-.014, .004)], caps=False)
    c.sweep('persiana', 'cromo', nose(y, np.full(10, z)) + [.0035, 0, 0], [(-.001, -.0012), (.001, -.0012), (.001, .0012), (-.001, .0012)], caps=False)
# the badge: a shield with six stars
b = fl(nose, 0, .662) - [.004, 0, 0]
T = np.array([[1, 0, -.12], [0, 1, 0], [.12, 0, 1]])
c.sweep('emblema', 'cromo', [b, b - [.010, 0, 0]], rounded([(-.030, -.034), (.030, -.034), (.040, .034), (-.040, .034)], .008), mirror=False)
c.sweep('emblema', 'negro', [b - [.009, 0, 0], b - [.0108, 0, 0]], rounded([(-.024, -.027), (.024, -.027), (.032, .027), (-.032, .027)], .006), mirror=False)
for y, z, r in ((-.012, .010, .0075), (.006, .014, .004), (.017, .008, .004), (.0, -.002, .004), (.013, -.008, .004), (-.010, -.012, .004)):
    c.lathe('emblema', 'cromo', [(0, -.0125), (r, -.0115), (r, -.009)], b + [0, y, z], 8, axis=0)

# ---- bonnet
zs = np.linspace(0, 1, 26)
base = screen(zs, np.zeros(26))
hood_edge = np.c_[hx, side(hx, crest(hx))[:, 1] - .016]
fy = np.linspace(0, hood_edge[0, 1], 30)
hood_front = np.c_[nose(fy, np.full(30, .79))[:, 0] + .004, fy]
hood_edge[0] = hood_front[-1]
cowl = np.c_[base[:, 0] - .016 - .012 * zs, base[:, 1]]
yy = np.linspace(0, .645, 20)
rear_gap = np.c_[.212 + .075 * (yy / .645) ** 2, yy]
side_gap = np.c_[np.linspace(.287, -.70, 20), np.linspace(.645, .662, 20)]
vent = lambda a, b: np.array([[.235 + .075 * (a / .645) ** 2, a], [.235 + .075 * (b / .645) ** 2, b], [.300 + .09 * (b / .645) ** 2, b], [.300 + .09 * (a / .645) ** 2, a]])
ridges = []
for t in (0, .25, .5, .75, 1):
    q = np.linspace(-.665 + .055 * (1 - t), .25, 40)
    e = np.c_[q, ridge(q) + SLOPE * t]
    ridges.append(np.r_[[[q[0], 0]], e])
c.panel('capo', 'pintura', hood, np.r_[hood_front, hood_edge[1:], cowl[::-1]], [dict(at=line(np.r_[rear_gap, side_gap[1:]], .005), mat='hueco', depth=.012, wall='hueco')] + [dict(at=vent(a, b), mat='negro', depth=.005, wall='negro') for a, b in ((.05, .20), (.215, .365), (.38, .53))], S, out=(0, 0, 1), folds=ridges)
HS = c.blend('capo', 'pintura', *F(hood, hood_edge, (0, 0, 1)), *F(side, hood_side, (0, 1, 0)), 4, 1.)
HN = c.blend('capo', 'pintura', *F(hood, hood_front, (0, 0, 1)), *F(nose, nose_top, (-1, 0, 0)), 5, 1.)
NS = c.blend('frente', 'pintura', *F(nose, np.c_[ny, nz], (-1, 0, 0)), *F(side, front_side, (0, 1, 0)), 4, 1.)
c.corner('frente', 'pintura', HS[:, 0], NS[:, -1], HN[:, -1], (-1, 1, 1))
p = fl(hood, -.60, -.50)
c.letters('letrero', 'cromo', 'LEONE', p + [0, 0, .003], .022, (0, 1, 0), (1, 0, .20), stretch=1.3)

# ---- screen, roof, tailgate
ps = c.pane('parabrisas', screen, (-1, 0, 1))
pb = c.pane('vidrio porton', back, (1, 0, 1), (.05, .05))
HP = c.blend('capo', 'pintura', *F(hood, along(cowl, count=26), (0, 0, 1)), *F(screen, ps['low'], (-1, 0, 1)), 3, .6)
PS = c.blend('paral', 'pintura', *F(screen, ps['edge'], (-1, 0, 1)), *F(side, along(pillar_a, count=30), (0, 1, 0)), 5, 1.)
c.corner('capo', 'pintura', HS[:, -1], PS[:, 0], HP[:, -1], (-1, 1, 1))
c.sweep('bocel', 'cromo', along(screen(np.r_[zs, np.ones(30), zs[::-1]], np.r_[0 * zs, ps['edge'][:, 1], 0 * zs + 1]) + [-.004, 0, .004], count=70), [(-.004, -.003), (.004, -.003), (.004, .003), (-.004, .003)], up=(-1, 0, 1), caps=False)
rs = zs
a = screen(rs, np.ones(26))
roof_front = np.c_[a[:, 0] + .022, a[:, 1] * 1.012]
d = back(rs, np.ones(26))
roof_rear = np.c_[d[:, 0] - .020, d[:, 1]]
rx = np.linspace(roof_front[-1, 0], roof_rear[-1, 0], 44)
roof_side = np.c_[rx, side(rx, rail(rx))[:, 1] - .02]
roof_side[0], roof_side[-1] = roof_front[-1], roof_rear[-1]
c.panel('techo', 'pintura', roof, np.r_[roof_front, roof_side[1:], roof_rear[::-1][1:]], step=.035, out=(0, 0, 1))
top_line = np.r_[pillar_a[-1:], gutter[1:]]
RS = c.blend('techo', 'pintura', *F(roof, along(roof_side, count=44), (0, 0, 1)), *F(side, along(top_line, count=44), (0, 1, 0)), 4, 1.)
PR = c.blend('techo', 'pintura', *F(screen, ps['high'], (-1, 0, 1)), *F(roof, roof_front, (0, 0, 1)), 4, 1.)
BR = c.blend('techo', 'pintura', *F(back, pb['high'], (1, 0, 1)), *F(roof, roof_rear, (0, 0, 1)), 4, 1.)
BS = c.blend('paral', 'pintura', *F(back, pb['edge'][::-1], (1, 0, 1)), *F(side, along(pillar_d, count=30), (0, 1, 0)), 7, 1.)
c.corner('techo', 'pintura', PS[:, -1], RS[:, 0], PR[:, -1], (-1, 1, 1))
c.corner('techo', 'pintura', BS[:, 0], RS[:, -1], BR[:, -1], (1, 1, 1))
# gutter and the bright rail beside the raised roof
q = side(*along(top_line, count=44).T) + [0, .004, .004]
c.sweep('canal', 'cromo', q, [(-.005, -.005), (.005, -.005), (.005, .005), (-.005, .005)])
x = np.linspace(1.60, 2.64, 24)
q = roof(x, np.full(24, .496)) + [0, 0, .010]
c.sweep('riel', 'negro', q, rounded([(-.010, -.016), (.010, -.016), (.008, .014), (-.008, .014)], .004))
c.sweep('riel', 'cromo', q + [0, .002, .015], [(-.006, -.002), (.006, -.002), (.006, .002), (-.006, .002)])
# tail
tail_top = np.c_[np.linspace(0, ty[-1], 26), np.full(26, tz[-1])]
BT = c.blend('porton', 'pintura', *F(back, pb['low'], (1, 0, 1)), *F(tail, tail_top, (1, 0, 0)), 3, .8)
TS = c.blend('porton', 'pintura', *F(tail, np.c_[ty, tz], (1, 0, 0)), *F(side, rear_side, (0, 1, 0)), 4, 1.)
c.corner('porton', 'pintura', BS[:, -1], TS[:, -1], BT[:, -1], (1, 1, 1))
lamp = np.array([[.614, .530], [.748, .530], [.728, .842], [.623, .842]])
cell = lambda y0, y1, z0, z1: np.array([[y0 + (z0 - .54) * .03, z0], [y1 - (z0 - .54) * .064, z0], [y1 - (z1 - .54) * .064, z1], [y0 + (z1 - .54) * .03, z1]])
gate = np.array([[0, .512], [.600, .512], [.606, .80], [.606, .87], [.640, .97]])
plate = rounded([(-.1, .572), (.205, .572), (.205, .735), (-.1, .735)], [0, .015, .015, 0])
cuts = [dict(at=line(gate, .005), mat='hueco', depth=.012, wall='hueco'), dict(at=plate, mat='pintura', depth=.012, wall='pintura'),
        dict(at=lamp, mat='negro', depth=.004, wall='negro'), dict(at=cell(.619, .743, .740, .836), mat='direccional', depth=-.003, wall='direccional'),
        dict(at=cell(.619, .743, .638, .734), mat='stop', depth=-.003, wall='stop'), dict(at=cell(.672, .743, .536, .632), mat='stop', depth=-.003, wall='stop'),
        dict(at=cell(.619, .667, .536, .632), mat='reversa', depth=-.003, wall='stop')]
c.panel('porton', 'pintura', tail, np.r_[[[0, tz[0]]], np.c_[ty, tz], tail_top[::-1][1:]], cuts, S, out=(1, 0, 0))
c.sweep('porton', 'hueco', BS[2] + unit(np.array([1., .6, .4])) * .0006, [(-.002, -.0008), (.002, -.0008), (.002, .0008), (-.002, .0008)], up=(1, .6, .4), caps=False)
for a, b, z0, z1, m in ((.632, .724, .745, .831, 'direccional'), (.629, .730, .643, .729, 'stop'), (.678, .734, .541, .627, 'stop'), (.626, .662, .541, .627, 'reversa')):
    D.ribs(c, 'porton', m, tail, a, b, z0, z1, 5)
D.heater(c, back, half=.86)
z = np.linspace(.50, .88, 8)
e = tail(np.full(8, .590), z) - [.050, 0, 0]
c.sheet('forro atras', 'plastico', [e, side(e[:, 0] - .10, z) - [0, .030, 0]], (-1, -1, 0))
D.nozzles(c, hood, .19, .25)
y = np.linspace(-.30, .30, 21)
c.sweep('porton', 'cromo', tail(y, np.full(21, .772)) + [.010, 0, 0], rounded([(-.012, -.016), (.012, -.010), (.010, .014), (-.012, .016)], .005), mirror=False)
c.letters('letrero', 'cromo', 'SUBARU', fl(tail, -.45, .842) + [.003, 0, 0], .026, (0, -1, 0), (-.35, 0, 1), stretch=1.2)
c.letters('letrero', 'cromo', '4WD', fl(tail, .47, .842) + [.003, 0, 0], .030, (0, -1, 0), (-.35, 0, 1), stretch=1.2)
# oval badge with its six stars
oval = lambda a, b: np.c_[np.sin(np.linspace(0, np.pi, 15)) * a, .850 - np.cos(np.linspace(0, np.pi, 15)) * b]
c.panel('emblema', 'cromo', tail, oval(.036, .021), step=.01, offset=.004)
c.panel('emblema', 'azul', tail, oval(.032, .017), step=.01, offset=.0055)
for y, z, r in ((-.016, .006, .0042), (-.002, .009, .0026), (.010, .006, .0026), (.017, -.002, .0026), (.004, -.004, .0026), (-.007, -.008, .0026)):
    c.lathe('emblema', 'cromo', [(0, .009), (r, .008), (r, .004)], fl(tail, -y, .850 + z), 8, axis=0)
# rear wiper
w = [back(np.array(s), np.array(t)) + [.014, 0, .012] for s, t in zip(np.linspace(.62, -.02, 7), np.linspace(.10, .12, 7))]
c.sweep('escobilla', 'negro', w, [(-.004, -.009), (.004, -.009), (.004, .007), (-.004, .007)], mirror=False)
foot = fl(tail, 0, .935) + [.012, 0, 0]
c.lathe('escobilla', 'negro', [(0, .014), (.014, .012), (.016, -.012)], foot, 14, axis=0)
c.rod('escobilla', 'negro', [foot + [.008, 0, 0], foot + [0, .06, .045], w[3] + [.010, 0, .008]], .005, 8, mirror=False)

# ---- bumpers


def bumper(f, y1, x1, z0, grow, front):
    s = -1 if front else 1
    p = f(np.linspace(-y1, y1, 51), np.full(51, z0))
    p[:, 0] = p[:, 0] * .35 + p[25, 0] * .65 + s * grow
    t = np.linspace(0, 1, 9)[1:, None]
    tip = p[-1]
    end = side(x1, z0) - [0, .008, 0]
    turn = np.array([tip[0] - s * .16, .783 if front else .780, z0])
    arc = (1 - t) ** 2 * tip + 2 * t * (1 - t) * np.array([tip[0] - s * .035, .786 if front else .783, z0]) + t * t * turn
    left = np.r_[arc, [end]]
    return np.r_[(left * [1, -1, 1])[::-1], p, left]


O = [(-.030, -.086), (.020, -.086), (.034, -.070), (.026, -.050), (.026, -.030), (.034, -.020), (.034, .010), (.028, .018), (.028, .034), (.040, .044), (.040, .066), (.028, .080), (-.030, .080)]
for f, y1, x1, z0, grow, front in ((nose, .66, -.335, .487, .034, True), (tail, .675, 2.845, .448, .034, False)):
    path = bumper(f, y1, x1, z0, grow, front)
    c.sweep('defensa', 'negro', path, rounded(np.array(O) * ([1, 1] if front else [-1, 1]), .004), limit=30, mirror=False)
    s = -1 if front else 1
    normal = unit(np.cross(np.gradient(path, axis=0), [0, 0, 1.])) * (1 if front else -1)
    if (normal[:, 0].mean()) * s < 0:
        normal = -normal
    for dz, out in ((.028, .030), (-.040, .028)):
        c.sweep('defensa', 'cromo', path + normal * out + [0, 0, dz], [(-.003, -.006), (.003, -.006), (.003, .006), (-.003, .006)], caps=False, mirror=False)
    m = path[len(path) // 2, 0]
    at = path[np.argmin(np.abs(path[:, 1] - .40))]
    c.box('defensa', 'negro', at + [s * .036, 0, -.012], (.075, .072, .150), .014)
    if front:
        c.box('defensa', 'negro', at + [.045, 0, .085], (.03, .032, .04), .005, cells=1)
        a = path[(path[:, 1] > .495) & (path[:, 1] < .66)]
        a = along(a, count=8)
        c.sweep('defensa', 'direccional', a + [-.030, 0, -.004], rounded([(-.007, -.030), (.007, -.030), (.007, .030), (-.007, .030)], .004))
c.box('defensa', 'negro', (-.795, 0, .39), (.05, .60, .02), .005, cells=1, mirror=False)

# ---- underneath
c.solid('piso', 'chasis', [[-.60, .58, .30], [-.33, .64, .28], [-.33, .55, .28], [.33, .55, .25], [.33, .69, .255], [2.11, .69, .265], [2.11, .55, .27], [2.77, .55, .30], [2.77, .64, .31], [3.22, .66, .345],
                            [-.62, 0, .29], [-.33, 0, .26], [.33, 0, .24], [2.11, 0, .26], [2.77, 0, .30], [3.25, 0, .345]],
        [[0, 1, 11], [0, 11, 10], [1, 2, 11], [2, 3, 12], [2, 12, 11], [3, 4, 12], [4, 5, 13], [4, 13, 12], [5, 6, 13], [6, 7, 14], [6, 14, 13], [7, 8, 14], [8, 9, 15], [8, 15, 14]])
c.box('mofle', 'escape', (2.98, -.42, .285), (.42, .20, .12), .05, mirror=False)
c.rod('mofle', 'escape', [(2.6, -.36, .29), (3.1, -.44, .285), (3.36, -.46, .285)], .021, 12, mirror=False)
for x, y in ((.395, .70), (2.845, .70)):
    c.box('guardabarros', 'negro', (x, y, .245), (.006, .16, .19), .002, np.array([[1, 0, -.12], [0, 1, 0], [.12, 0, 1]]), 1)

# ---- small parts outside


def wiper(s0, s1, y0):
    q = [screen(np.array(s), np.array(t)) + [-.014, 0, .012] for s, t in zip(np.linspace(s0, s1, 7), np.linspace(.085, .13, 7))]
    c.sweep('escobilla', 'negro', q, [(-.004, -.010), (.004, -.010), (.005, .008), (-.005, .008)], mirror=False)
    m = q[3] + np.array([-.012, 0, .012])
    foot = np.array([.335, y0, .966])
    c.rod('escobilla', 'negro', [foot, foot + [0, 0, .018], (foot + m) / 2 + [-.012, 0, .012], m], .0055, 8, mirror=False)


wiper(.78, .06, .50)
wiper(-.10, -.80, -.10)
y = fl(side, .70, .95)[1]
c.box('espejo ext', 'negro', (.715, y + .115, 1.030), (.070, .175, .112), .020)
c.rod('espejo ext', 'negro', [(.715, y - .010, .945), (.715, y + .028, .955), (.715, y + .065, .985)], .017, 10)
c.box('espejo luna', 'espejo', (.7515, y + .115, 1.030), (.003, .152, .090), .0012, cells=1)
ant = fl(side, .455, .93) * [1, -1, 1] + [0, .01, -.005]
c.rod('antena', 'cromo', [ant, ant + [.10, .03, .40], ant + [.20, .06, .80]], .0022, 6, mirror=False)
f = fl(side, 2.955, .800) * [1, -1, 1]
cap = lambda r: Polygon(np.c_[2.735 + r * np.cos(np.linspace(0, 6.283, 33)[:-1]), .815 + r * np.sin(np.linspace(0, 6.283, 33)[:-1])])
right = lambda x, z: side(x, z) * [1, -1, 1]
c.panel('tapa gasolina', 'cromo', right, cap(.066), [dict(at=cap(.056), mat='hueco', depth=.006, wall='cromo'), dict(at=cap(.050), mat='cromo', depth=-.004, wall='cromo')], .03, out=(0, -1, 0), mirror=False, offset=.004)

# ---- wheel, 175/70 R13 on the white eight-spoke steel rim


def wheel(x0, y0):
    R, at = .2875, (x0, y0, .2875)
    tyre = [(.166, -.066), (.172, -.076), (.200, -.087), (.235, -.089), (.262, -.084), (.279, -.074), (.286, -.060)]
    for g in (-.036, -.012, .012, .036):
        tyre += [(R, g - .005), (.281, g - .003), (.281, g + .003), (R, g + .005)]
    tyre += [(.286, .060), (.279, .074), (.262, .084), (.235, .089), (.200, .087), (.172, .076), (.166, .066)]
    c.lathe('rueda', 'llanta', tyre, at, 52, 32, mirror=True)
    rim = [(.166, -.068), (.160, -.072), (.150, -.05), (.138, -.03), (.138, .006), (.146, .026), (.150, .052), (.156, .066), (.166, .074), (.173, .071), (.172, .066)]
    c.lathe('rueda', 'rin', rim, at, 48, 40, mirror=True)
    prof = curve((0, .020), (.045, .020), (.056, .014), (.080, .024), (.110, .038), (.126, .030), (.142, .002))
    disc = lambda u, v: np.stack([x0 + u, y0 + prof(np.hypot(u, v)), R + v], -1)
    t = np.linspace(0, 2 * np.pi, 49)[:-1]
    slots = []
    for i in range(8):
        a = np.pi / 8 + i * np.pi / 4
        q = np.array([[.074, -.13], [.120, -.25], [.127, 0], [.120, .25], [.074, .13]])
        slots.append(dict(at=rounded(np.c_[q[:, 0] * np.cos(a + q[:, 1]), q[:, 0] * np.sin(a + q[:, 1])], .008), mat=None, wall='rin', deep=.014))
    c.panel('rueda', 'rin', disc, np.c_[np.cos(t), np.sin(t)] * .141, slots, .022)
    c.lathe('rueda', 'cromo', [(0, .062), (.020, .061), (.028, .054), (.032, .030), (.034, .016)], at, 24, mirror=True)
    c.lathe('rueda', 'freno', [(0, -.014), (.135, -.014), (.135, -.032)], at, 32, mirror=True)
    for i in range(4):
        a = np.pi / 4 + i * np.pi / 2
        c.lathe('rueda', 'cromo', [(0, .032), (.009, .031), (.011, .014)], (x0 + .050 * np.cos(a), y0, R + .050 * np.sin(a)), 8, mirror=True)


wheel(0, .668)
wheel(BASE, .676)

cabin(c, side, rail, roof, screen, back, tail, WF, WR, WQ, frames)

COLOURS = dict(azul=dict(rgb=(24, 44, 110), rough=.3), pintura=dict(rgb=(196, 201, 206), rough=.3, metal=.3), vidrio=dict(rgb=(28, 38, 40), rough=.05, alpha=.3), lente=dict(rgb=(235, 240, 242), rough=.05, alpha=.2),
               negro=dict(rgb=(26, 27, 30), rough=.5), hueco=dict(rgb=(8, 8, 9), rough=.9), cromo=dict(rgb=(208, 210, 213), rough=.15, metal=1), faro=dict(rgb=(214, 218, 222), rough=.2, metal=.8),
               stop=dict(rgb=(160, 14, 18), rough=.2), direccional=dict(rgb=(222, 106, 14), rough=.2), reversa=dict(rgb=(228, 230, 230), rough=.2), espejo=dict(rgb=(190, 200, 206), rough=.04, metal=1),
               llanta=dict(rgb=(27, 27, 28), rough=.9), rin=dict(rgb=(232, 231, 224), rough=.4), freno=dict(rgb=(52, 48, 46), rough=.8), chasis=dict(rgb=(22, 22, 23), rough=.95), escape=dict(rgb=(110, 106, 102), rough=.6, metal=.5),
               plastico=dict(rgb=(46, 54, 74), rough=.7), plastico_claro=dict(rgb=(58, 66, 84), rough=.8), tela=dict(rgb=(64, 76, 100), rough=.95), tela_clara=dict(rgb=(108, 120, 142), rough=.95), alfombra=dict(rgb=(30, 34, 46), rough=1),
               pantalla=dict(rgb=(10, 10, 12), rough=.3), techo_int=dict(rgb=(206, 208, 208), rough=.95))
c.save(sys.argv[1], {**COLOURS})
total = c.count()
print(sum(total.values()), 'triangles')
b = np.concatenate([p[0] for k, q in c.pieces.items() if k[0] not in ('antena', 'espejo ext', 'espejo luna') for p in q])
print('size', np.ptp(b, axis=0).round(3), 'min', b.min(0).round(3), 'max', b.max(0).round(3))
