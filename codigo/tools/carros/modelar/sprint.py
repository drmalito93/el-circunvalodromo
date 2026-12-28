"""Chevrolet Sprint, five doors, as built in Colombia.

usage: python3 sprint.py salida.glb

Overall sizes: 3725 long, 1545 wide, 1350 high, 2345 between axles. The shapes
follow Juan's photographs: some sixty points marked on four of them were solved
together with the four cameras, which gives the curves below to about a
centimetre. The cabin is in sprint_cabina.py.
"""
import sys

import numpy as np
from shapely.geometry import LineString, Polygon
from shapely.ops import unary_union

from malla import Car, along, arch, curve, line, rounded, spline, unit
from sprint_cabina import cabin

BASE, S = 2.345, .03
c = Car()
F = c.frame
fl = lambda f, u, v: f(np.array([float(u)]), np.array([float(v)]))[0]
step = lambda t: np.clip(t, 0, 1) ** 2 * (3 - 2 * np.clip(t, 0, 1))

# ---- flanks: full below the belt, a soft shoulder, upright glass
section = curve((.20, .706), (.26, .722), (.33, .737), (.42, .754), (.50, .7645), (.56, .7665), (.62, .764), (.70, .757), (.78, .744), (.83, .732), (.865, .716), (.890, .694), (.915, .678), (.96, .660), (1.1, .606), (1.25, .546), (1.30, .524), (1.36, .496))
plan = curve((-.70, -.140), (-.60, -.105), (-.50, -.074), (-.40, -.046), (-.316, -.026), (-.2, -.011), (0, -.004), (.4, 0), (1.9, 0), (2.33, -.007), (2.55, -.021), (2.70, -.038), (2.80, -.056), (2.90, -.080))
RA, RB, ZA = .362, .358, .270


def side(x, z):
    y = section(z) + plan(x)
    for x0 in (0, BASE):
        # the pressed lip that stands out round each wheel
        r = (np.abs((x - x0) / RA) ** 2.05 + np.abs((z - ZA) / RB) ** 2.05) ** (1 / 2.05)
        y = y + .011 * step((1.115 - r) / .06) * step((z - .22) / .08)
    return np.stack([x, y, z], -1)


# ---- nose: lamps and grille lean back, the corners turn sharply
bow = curve((0, 0), (.2, .005), (.355, .020), (.43, .031), (.55, .057), (.62, .079), (.66, .096), (.69, .116), (.72, .150))
lean = curve((.50, -.690), (.545, -.688), (.59, -.670), (.669, -.632), (.729, -.600), (.76, -.584))


def nose(y, z):
    return np.stack([lean(z) + bow(np.abs(y)), y, z], -1)


crest = curve((-.60, .700), (-.50, .728), (-.40, .755), (-.3, .777), (-.15, .803), (0, .825), (.2, .853), (.40, .883), (.50, .902))
hood_mid = curve((-.66, .700), (-.62, .722), (-.585, .737), (-.50, .757), (-.35, .788), (-.15, .823), (.1, .862), (.30, .893), (.45, .914))


def hood(x, y):
    ye = side(x, crest(x))[..., 1] - .016
    lo, hi = np.minimum(crest(x) + .014, hood_mid(x) - .002), hood_mid(x)
    # a raised middle with a soft fold on each side
    w = .43 - .13 * step((x + .6) / .9)
    power = .007 * step((w - np.abs(y)) / .05) * step((x + .60) / .2) * step((.36 - x) / .2)
    return np.stack([x, y, hi - (hi - lo) * np.abs(y / ye) ** 3 + power], -1)


roof_mid = curve((.94, 1.300), (1.03, 1.321), (1.15, 1.336), (1.35, 1.347), (1.6, 1.350), (1.9, 1.346), (2.2, 1.334), (2.40, 1.318), (2.50, 1.303))
rail = curve((.98, 1.268), (1.05, 1.281), (1.15, 1.291), (1.4, 1.299), (1.8, 1.298), (2.1, 1.290), (2.3, 1.279), (2.44, 1.264))


def roof(x, y):
    ye = side(x, rail(x))[..., 1] - .018
    lo, hi = rail(x) + .013, roof_mid(x)
    return np.stack([x, y, hi - (hi - lo) * np.abs(y / ye) ** 2.8], -1)


tail_bow = curve((0, 0), (.25, -.007), (.45, -.025), (.58, -.050), (.66, -.074), (.70, -.093), (.73, -.125))
tail_line = curve((.50, 2.880), (.56, 2.877), (.60, 2.872), (.75, 2.857), (.83, 2.848), (.89, 2.832), (.93, 2.815))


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


screen = glass((.400, .492, .915, .914, .660), (.965, 1.012, 1.303, 1.282, .500), (-.006, 0, .009), 2.3)
back = glass((2.808, 2.752, .926, .920, .612), (2.478, 2.446, 1.302, 1.278, .486), (.018, 0, .016), 3)

# ---- outlines of the flank
nz = np.linspace(.535, .726, 20)
ny = curve((.535, .708), (.582, .704), (.65, .694), (.70, .684), (.726, .676))(nz)
nose_edge = nose(ny, nz)
front_side = np.c_[nose_edge[:, 0] + .020, nz]
tz = np.linspace(.54, .905, 26)
ty = curve((.54, .711), (.60, .712), (.75, .702), (.83, .686), (.88, .668), (.905, .656))(tz)
tail_edge = tail(ty, tz)
rear_side = np.c_[tail_edge[:, 0] - .020, tz]
hx = np.linspace(front_side[-1, 0], .475, 45)
hood_side = np.c_[hx, crest(hx)]
hood_side[0] = front_side[-1]
pillar_a = spline(np.r_[[hood_side[-1]], [(.515, .922), (.66, 1.035), (.86, 1.178), (.95, 1.236), (1.02, 1.272)]], S)
gx = np.linspace(1.02, 2.40, 56)
gutter = np.c_[gx, rail(gx)]
gutter[0] = pillar_a[-1]
pillar_d = spline(np.r_[[gutter[-1]], [(2.452, 1.250), (2.505, 1.196), (2.60, 1.084), (2.70, .963)], [rear_side[-1]]], S)
FA, BA = arch(0, ZA, RA, RB, 33, 2.05), arch(BASE, ZA, RA, RB, 33, 2.05)
bottom = np.r_[[front_side[0]], [[-.245, .535]], FA[(FA[:, 0] > -.24)], [[.366, .245]], [[1.2, .250]], [[1.978, .262]], BA[(BA[:, 0] < BASE + .24)], [[BASE + .245, .54]], [rear_side[0]]]
outline = np.r_[bottom[:-1], rear_side, pillar_d[::-1][1:], gutter[::-1][1:], pillar_a[::-1][1:], hood_side[::-1][1:], front_side[::-1][1:-1]]

# ---- flanks: four windows in painted frames
WF = Polygon(rounded([(.598, .898), (.785, 1.040), (.96, 1.163), (1.070, 1.236), (1.105, 1.249), (1.483, 1.258), (1.412, .888)], [.012, .1, .1, .05, .03, .012, .012]))
WR = Polygon(rounded([(1.522, .887), (1.580, 1.259), (2.135, 1.250), (2.275, .893)], [.010, .010, .012, .012]))
WQ = Polygon(rounded([(2.352, .905), (2.205, 1.247), (2.330, 1.243), (2.385, 1.222), (2.592, .952), (2.562, .910)], [.018, .03, .02, .04, .05, .03]))
off = Polygon(arch(BASE, ZA, RA + .020, RB + .020, 40, 2.05))
lip = np.array(off.exterior.coords)
lip = lip[(lip[:, 0] < 2.27) & (lip[:, 1] > .335)]
lip = lip[np.argsort(-lip[:, 0])]
door_rear = np.r_[spline([(2.148, 1.277), (2.165, 1.262), (2.235, 1.075), (2.302, .915), (2.330, .845), (2.322, .75), (2.303, .672), (2.272, .640)], S), lip[1:], [(1.965, .322)]]
door_mid = spline([(1.560, 1.279), (1.532, 1.08), (1.514, .90), (1.503, .78), (1.490, .60), (1.475, .45), (1.442, .322)], S)
door_front = spline([(.545, .902), (.516, .872), (.500, .79), (.492, .65), (.492, .50), (.482, .38), (.468, .318)], S)
sill = np.array([(.468, .318), (1.442, .322), (1.965, .322)])
over = np.r_[spline([(.545, .902), (.76, 1.062), (.93, 1.184), (1.045, 1.255), (1.10, 1.272)], S), [(1.560, 1.279), (2.148, 1.277)]]
gaps = [door_front, door_mid, door_rear, sill, over]
handle = lambda a: rounded([(a, .768), (a + .150, .768), (a + .150, .826), (a, .826)], .008)
# rings that follow the pressed lip, so its light runs clean round the wheel
rings = [Polygon(arch(x0, ZA, RA * k, RB * k, 41, 2.05)).buffer(0) for x0 in (0, BASE) for k in (1.14, 1.115, 1.10, 1.085, 1.07, 1.055, 1.03)]
flank = [dict(at=g, mat='pintura') for g in rings]
flank += [dict(at=line(g, .0045), mat='hueco', depth=.012, wall='hueco') for g in gaps]
flank += [dict(at=w.buffer(b), mat='negro', depth=d, wall='negro') for w, b, d in ((WF, .012, .005), (WR, .012, .005), (WQ, .014, .001))]
flank += [dict(at=w, mat=None, wall='negro', deep=.012) for w in (WF, WR, WQ)]
flank += [dict(at=handle(a), mat='negro', depth=.018, wall='negro') for a in (1.262, 2.098)]
c.panel('flanco', 'pintura', side, outline, flank, S)
for w in (WF, WR, WQ):
    c.panel('vidrio puerta', 'vidrio', side, w.buffer(.004), step=.06, offset=-.009)
c.panel('bocel', 'negro', side, line([(1.985, .885), (2.022, 1.258)], .020), step=.05, offset=.001)
for a in (1.262, 2.098):
    y = fl(side, a + .07, .80)[1]
    c.box('manija', 'negro', (a + .070, y + .002, .809), (.132, .016, .032), .006, cells=1)
    c.box('manija', 'negro_claro', (a + .070, y + .0102, .814), (.118, .002, .012), .001, cells=1)
c.lathe('cerradura', 'cromo', [(0, .003), (.008, .003), (.010, -.003)], fl(side, 1.392, .730), 14, mirror=True)
# drip rail over the doors
top_line = np.r_[pillar_a[-1:], gutter[1:]]
q = side(*along(np.r_[pillar_a, gutter[1:]], count=70).T)
c.sweep('canal', 'pintura', q + [0, .0015, .001], [(-.004, -.004), (.005, -.004), (.005, .003), (-.004, .003)], caps=False)
# rubbing strip in three pieces, with two grooves pressed along it
for a, b in ((.315, .478), (.496, 1.468), (1.494, 2.030)):
    cut = lambda x, z: x if b < 2 else x + (z - .49) * .55
    q = rounded([(a, .486), (cut(b, .486), .486), (cut(b, .552), .552), (a, .552)], .005)
    c.panel('moldura', 'negro', side, q, [dict(at=Polygon(q).buffer(-.0006), mat='negro', depth=0, wall='negro', deep=.014)] +
            [dict(at=[(a, z), (b + .05, z), (b + .05, z + .004), (a, z + .004)], mat='hueco', depth=.002, wall='negro') for z in (.502, .532)], .05, offset=.011)
# side repeater
m = rounded([(-.402, .600), (-.316, .600), (-.316, .638), (-.402, .638)], .005)
c.panel('repetidor', 'negro', side, m, [dict(at=Polygon(m).buffer(-.0004), mat='negro', depth=0, wall='negro', deep=.01)], .03, offset=.004)
c.panel('repetidor', 'direccional', side, Polygon(m).buffer(-.004), [dict(at=Polygon(m).buffer(-.0045), mat='direccional', depth=0, wall='direccional', deep=.006)], .015, offset=.009)
# fuel flap, on the left only
flap = rounded([(2.49, .690), (2.625, .690), (2.625, .815), (2.49, .815)], .02)
c.panel('tapa gasolina', 'hueco', side, Polygon(flap).buffer(.0018).difference(Polygon(flap).buffer(-.0018)), step=.02, mirror=False, offset=.0007)

# ---- arches
for A, x0 in ((FA, 0), (BA, BASE)):
    e = side(A[:, 0], A[:, 1])
    inner = e - [0, .022, 0]
    inner[:, 0] = x0 + (inner[:, 0] - x0) * .985
    c.sheet('labio', 'pintura', [e, inner], None)
    deep = inner.copy()
    deep[:, 1] = .50
    c.sheet('guardabarro', 'chasis', [inner, deep], None)
    c.sheet('guardabarro', 'chasis', [deep, np.repeat([[x0, .50, .24]], len(deep), 0)], None)

# ---- the name, drawn as on the car: slanted strokes with a long S and T
STROKES = [[(1.05, 1.0), (.05, 1.0), (-.02, .56), (.72, .50), (.66, .02), (-.35, .02)],
           [(1.02, .66), (.94, -.42)], [(1.02, .64), (1.55, .64), (1.50, .04), (.98, .04)],
           [(1.86, .66), (1.80, .02)], [(1.85, .60), (2.22, .64)],
           [(2.50, .66), (2.44, .02)], [(2.53, .92), (2.535, .98)],
           [(2.82, .66), (2.76, .02)], [(2.81, .64), (3.30, .64), (3.24, .02)],
           [(3.66, 1.0), (3.58, .04), (3.86, .04)], [(3.38, .68), (3.98, .68)]]


def name(place, right, up, tall, mat, fat=.16, deep=.0025, skin=None):
    """Lettering on any surface. place is its middle, right and up its axes."""
    right, up = unit(np.array(right, float)), unit(np.array(up, float))
    out = -np.cross(right, up)
    p = [np.array(s, float) for s in STROKES]
    p = [np.c_[s[:, 0] - 1.82 + s[:, 1] * .22, s[:, 1] - .42] * tall for s in p]
    shape = unary_union([LineString(s).buffer(fat * tall / 2, cap_style='flat', join_style='mitre') for s in p])

    def at(u, v):
        p = np.array(place, float) + np.asarray(u)[..., None] * right + np.asarray(v)[..., None] * up + out * deep
        # on the tail the letters bend with the panel
        return p if skin is None else np.stack([skin(p[..., 1], p[..., 2])[..., 0] + deep, p[..., 1], p[..., 2]], -1)
    for g in getattr(shape, 'geoms', [shape]):
        c.panel('letrero', mat, at, g, [dict(at=g.buffer(-.00005), mat=mat, depth=0, wall=mat, deep=deep + .001)], tall, out=out, mirror=False)


for s in (1, -1):
    name(fl(side, .360, .676) * [1, s, 1], (s, 0, 0), (0, -s * .08, 1), .036, 'negro')

# ---- nose
nose_top = np.c_[np.linspace(0, ny[-1], 30), np.full(30, nz[-1])]
nose_poly = np.r_[[[0, nz[0]]], np.c_[ny, nz], nose_top[::-1][1:]]
lamp = np.array([(.352, .588), (.700, .580), (.676, .717), (.424, .722)])
LAMP = Polygon(rounded(lamp, [.010, .012, .014, .012]))
split = [(.640, .56), (.634, .74)]
panel_gap = [(0, .5645), (.327, .5645), (.350, .588), (.432, .735)]
slot = lambda z0, z1: rounded([(-.1, z0), (.332 + (z0 - .588) * .46, z0), (.332 + (z1 - .588) * .46, z1), (-.1, z1)], [0, .004, .004, 0])
c.panel('frente', 'pintura', nose, nose_poly, [
    dict(at=line(panel_gap, .004), mat='hueco', depth=.010, wall='hueco'),
    dict(at=slot(.606, .638), mat='hueco', depth=.045, wall='negro'), dict(at=slot(.568, .598), mat='hueco', depth=.045, wall='negro'),
    dict(at=LAMP.buffer(.005), mat='negro', depth=.006, wall='negro'), dict(at=LAMP, mat=None, wall='negro', deep=.035)], .024, out=(-1, 0, 0))
# upright ribs far behind the slots
for y in (.085, .19):
    c.sweep('persiana', 'negro_claro', nose(np.full(2, y), np.array([.566, .640])) + [.026, 0, 0], [(-.003, -.006), (.003, -.006), (.003, .006), (-.003, .006)], up=(-1, 0, 0), caps=False)
# lamps: fluted bowl, clear corner behind the split, and the lens
half = lambda a, b: LAMP.intersection(Polygon([(a, .5), (b, .5), (b - .006, .8), (a - .006 if a else 0, .8)]))
def bowl(deep, pitch, tall):
    # a dish that is deepest behind the bulb, with fine flutes
    return lambda y, z: nose(y, z) + np.stack([.010 + deep * np.clip(1 - ((y - .50) / .16) ** 2, 0, 1) * np.clip(1 - ((z - .652) / .075) ** 2, 0, 1) ** .6 + tall * np.abs(np.sin(y * pitch)) + 0 * z, 0 * y, 0 * y], -1)


c.panel('frente', 'faro', bowl(.030, 230, .0009), half(0, .636), step=.007, out=(-1, 0, 0))
c.panel('frente', 'faro', bowl(0, 420, .0014), half(.645, .8), step=.006, out=(-1, 0, 0))
bulb = fl(nose, .50, .652)
c.lathe('frente', 'cromo', [(0, .012), (.010, .013), (.013, .020), (.013, .036)], bulb, 18, axis=0)
c.panel('frente', 'cromo', lambda y, z: nose(y, z) + np.stack([.004 + 0 * z, 0 * y, 0 * y], -1), line(split, .009).intersection(LAMP), step=.03, out=(-1, 0, 0))
c.panel('farola', 'lente', nose, LAMP, step=.04, out=(-1, 0, 0), offset=-.001)
# the bow tie
w, h, k = .047, .0165, .015
tie = np.array([(-w, -h * .62), (-k, -h * .62), (-k, -h), (k * 1.15, -h), (k * 1.15, -h * .62), (w * .86, -h * .62), (w, h * .62), (k, h * .62), (k, h), (-k * 1.15, h), (-k * 1.15, h * .62), (-w * .86, h * .62)])
for mat, grow, off_ in (('negro', .0025, .002), ('cromo', 0, .005)):
    g = Polygon(tie + [0, .672]).buffer(grow, join_style='mitre')
    c.panel('emblema', mat, nose, g, [dict(at=g.buffer(-.0001), mat=mat, depth=0, wall=mat, deep=.004)], .02, out=(-1, 0, 0), mirror=False, offset=off_)

# ---- bonnet
zs = np.linspace(0, 1, 26)
base = screen(zs, np.zeros(26))
hood_edge = np.c_[hx, side(hx, crest(hx))[:, 1] - .016]
fy = np.linspace(0, ny[-1] - .012, 30)
hood_front = np.c_[nose(fy, np.full(30, .737))[:, 0] + .004, fy]
hood_edge[0] = hood_front[-1]
cowl = np.c_[base[:, 0] - .014, base[:, 1]]
yy = np.linspace(0, .600, 20)
rear_gap = np.c_[.255 + .085 * (yy / .60) ** 2.2, yy]
side_gap = spline([(.340, .600), (.2, .608), (0, .614), (-.25, .619), (-.42, .621), (-.52, .622)], S)
vent = np.array([[.283, .06], [.300, .30], [.340, .30], [.322, .06]])
grid = lambda a, b: [(.272 + .085 * (a / .6) ** 2.2, a), (.272 + .085 * (b / .6) ** 2.2, b), (.345 + .085 * (b / .6) ** 2.2, b), (.345 + .085 * (a / .6) ** 2.2, a)]
# the mesh follows the two folds, which keeps their light straight
fx = np.linspace(-.62, .38, 26)
fold = [dict(at=np.r_[[(-.62, -.1)], np.c_[fx, .43 - .13 * step((fx + .6) / .9) - d], [(.38, -.1)]], mat='pintura') for d in (-.004, .008, .019, .030, .042, .054)]
c.panel('capo', 'pintura', hood, np.r_[hood_front, hood_edge[1:], cowl[::-1]], fold + [
    dict(at=line(np.r_[rear_gap, side_gap[1:]], .005), mat='hueco', depth=.012, wall='hueco'),
    dict(at=grid(.30, .555), mat='negro', depth=.006, wall='negro'), dict(at=grid(.03, .27), mat='negro', depth=.006, wall='negro')], S, out=(0, 0, 1))
for a, b in ((.30, .555), (.03, .27)):
    for i in range(6):
        y = np.linspace(a + .006, b - .006, 8)
        x = .280 + .0118 * i + .085 * (y / .6) ** 2.2
        c.sweep('rejilla', 'negro_claro', hood(x, y) - [0, 0, .003], [(-.0025, -.003), (.0025, -.003), (.0025, .003), (-.0025, .003)], caps=False)
HS = c.blend('capo', 'pintura', *F(hood, hood_edge, (0, 0, 1)), *F(side, hood_side, (0, 1, 0)), 5, 1.)
HN = c.blend('capo', 'pintura', *F(hood, hood_front, (0, 0, 1)), *F(nose, nose_top, (-1, 0, 0)), 4, 1.)
NS = c.blend('frente', 'pintura', *F(nose, np.c_[ny, nz], (-1, 0, 0)), *F(side, front_side, (0, 1, 0)), 5, 1.)
c.corner('frente', 'pintura', HS[:, 0], NS[:, -1], HN[:, -1], (-1, 1, 1))
# the gap between the bonnet and the grille panel
c.sweep('capo', 'hueco', HN[3][:21] + [-.0006, 0, .0004], [(-.0022, -.0008), (.0022, -.0008), (.0022, .0008), (-.0022, .0008)], up=(-1, 0, .6), caps=False)
# washer jet
c.box('chorro', 'negro', fl(hood, -.415, .10) + [0, 0, .004], (.050, .016, .010), .004, np.array([[.98, -.2, 0], [.2, .98, 0], [0, 0, 1]]), 1, False)

# ---- screen, roof, tail glass
ps = c.pane('parabrisas', screen, (-1, 0, 1), (.035, .045))
pb = c.pane('vidrio porton', back, (1, 0, 1), (.050, .055))
HP = c.blend('capo', 'pintura', *F(hood, along(cowl, count=26), (0, 0, 1)), *F(screen, ps['low'], (-1, 0, 1)), 3, .6)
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
TS = c.blend('porton', 'pintura', *F(tail, np.c_[ty, tz], (1, 0, 0)), *F(side, rear_side, (0, 1, 0)), 5, 1.)
c.corner('porton', 'pintura', BS[:, -1], TS[:, -1], BT[:, -1], (1, 1, 1))
in_ = lambda z: .420 + (z - .60) * .21
out_ = lambda z: np.interp(z, tz, ty) - .001
cell = lambda y0, y1, z0, z1: [(y0 if y0 else in_(z0) + .005, z0), (y1 if y1 else out_(z0) - .004, z0), (y1 if y1 else out_(z1) - .004, z1), (y0 if y0 else in_(z1) + .005, z1)]
housing = rounded([(in_(.600), .600), (out_(.600), .600), (out_(.778), .778), (in_(.778), .778)], [.004, .003, .003, .012])
gate = np.array([(.398, .53), (in_(.60) - .008, .60), (in_(.77) - .008, .77), (in_(.775) + .012, .7855), (.70, .7855)])
nic = rounded([(-.1, .574), (.306, .574), (.272, .772), (-.1, .772)], [0, .012, .03, 0])
latch = rounded([(-.056, .797), (.056, .797), (.056, .864), (-.056, .864)], .006)
rows = np.linspace(.664, .772, 7)
c.panel('porton', 'pintura', tail, np.r_[[[0, tz[0]]], np.c_[ty, tz], tail_top[::-1][1:]], [
    dict(at=line(gate, .0045), mat='hueco', depth=.012, wall='hueco'), dict(at=nic, mat='pintura', depth=.011, wall='pintura'),
    dict(at=Polygon(latch).intersection(Polygon([(0, .7), (.1, .7), (.1, .9), (0, .9)])), mat='negro', depth=.016, wall='negro'),
    dict(at=housing, mat='negro', depth=.003, wall='negro')] +
    [dict(at=cell(0, 0, a + .0012, b - .0012), mat='stop', depth=-.002, wall='stop') for a, b in zip(rows[:-1], rows[1:])] +
    [dict(at=cell(0, .560, .606, .655), mat='reversa', depth=-.002, wall='reversa'), dict(at=cell(.566, 0, .606, .655), mat='direccional', depth=-.002, wall='direccional')], .024, out=(1, 0, 0))
# the lamps turn the corner on to the flank
wrap_z = (TS[0][:, 2] > .600) & (TS[0][:, 2] < .778)
band = TS[:, wrap_z]
for z0, z1, mat in ((.604, .657, 'direccional'), (.662, .774, 'stop')):
    m = (TS[0][:, 2] > z0 - .006) & (TS[0][:, 2] < z1 + .006)
    p = TS[:4, m].copy()
    c.sheet('stop esquina', mat, p + unit(np.array([1., .8, 0])) * .0025, (1, 1, 0))
c.sweep('porton', 'hueco', BS[2] + unit(np.array([1., .6, .4])) * .0006, [(-.002, -.0008), (.002, -.0008), (.002, .0008), (-.002, .0008)], up=(1, .6, .4), caps=False)
at = fl(tail, 0, .838)
c.box('chapa', 'negro', at + [-.003, 0, .006], (.010, .100, .034), .004, cells=1, mirror=False)
c.box('chapa', 'negro_claro', at + [.0035, 0, .010], (.003, .088, .012), .001, cells=1, mirror=False)
c.lathe('chapa', 'cromo', [(0, .009), (.007, .009), (.008, 0)], at + [-.002, .038, -.020], 14, axis=0)
# lamps of the number plate, on either side of it
m = fl(tail, .322, .700)
c.box('luz placa', 'negro', m + [.016, 0, 0], (.050, .062, .098), .012)
c.box('luz placa', 'reversa', m + [.022, -.0305, -.004], (.024, .003, .060), .001, cells=1)
# names: bright letters in a black surround
for mat, fat, dx in (('negro', .17, .001), ('cromo', .03, .0035)):
    c.letters('letrero', mat, 'CHEVROLET', fl(tail, .485, .838), .030, (0, -1, 0), (0, 0, 1), stretch=1.32, bold=fat)
    v, n, f, uv = c.pieces['letrero', mat][-1]
    flat = fl(tail, .485, .838)[0]
    c.pieces['letrero', mat][-1] = np.c_[tail(v[:, 1], v[:, 2])[:, 0] + v[:, 0] - flat + dx, v[:, 1:]], n, f, uv
    name(fl(tail, -.525, .838), (0, -1, 0), (0, 0, 1), .038, mat, .30 if mat == 'negro' else .13, dx + .001, tail)


# ---- bumpers: one moulding each, from arch to arch, with the valance in it
def moulding(joint, sense, power, rows, dip=0):
    """u runs round the car from the centre line, v up the rows. Each row is
    (v, x at the centre line, z, half width)."""
    v, x, z, w = np.array(rows, float).T
    px, pz, pw = (curve(*zip(v, k)) for k in (x, z, w))
    # close steps at both ends, where the curve turns fastest
    a = np.pi / 2 * step(np.linspace(0, 1, 20001)) ** 1.5
    n = 2 / power
    q = np.c_[abs(np.median(x) - joint) * np.cos(a) ** n, .765 * np.sin(a) ** n]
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
        return np.stack([xx, yy, pz(w_) - dip * step(np.abs(u) / end) * step((v[0] + .11 - w_) / .11)], -1)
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
        edge = x0 + sense * (RA - .004) * (1 - z ** 2.05) ** (1 / 2.05)
        i = np.argmax((p[:, 0] - edge) * sense < 0)
        out.append((u[i], a))
    return np.r_[[[0, f.low]], out, [[0, f.high]]]


front = moulding(-.300, -1, 3.7, [(.250, -.690, .262, .722), (.262, -.712, .264, .733), (.280, -.717, .280, .737), (.300, -.713, .300, .735), (.322, -.706, .322, .730), (.350, -.712, .350, .734), (.385, -.738, .385, .749), (.412, -.760, .412, .762),
                                  (.430, -.767, .430, .767), (.48, -.769, .48, .770), (.525, -.768, .525, .770), (.538, -.763, .538, .767), (.5475, -.745, .5455, .757), (.575, -.672, .5490, .712)])
P = reach(front, 0, -1)
# edges laid along the tight bends, so that they stay straight all the way round
bends = lambda f, at: [dict(at=[(-.1, f.low - .01), (3, f.low - .01), (3, v), (-.1, v)], mat='negro') for v in sorted(at, reverse=True)]
mouth = np.array([(-.1, .302), (.385, .302), (.425, .345), (.400, .424), (-.1, .424)])
mouth = rounded(mouth, [0, .02, .02, .02, 0])
sg = rounded([(.462, .437), (.655, .437), (.655, .500), (.462, .500)], .006)
c.panel('bumper', 'negro', front, P, bends(front, (.268, .29, .5315, .538, .5475, .558)) + [dict(at=line([(0, .428), (.440, .428)], .004), mat='hueco', depth=.004, wall='negro'), dict(at=line([(.670, .441), (1.6, .441)], .004), mat='hueco', depth=.004, wall='negro'),
        dict(at=sg, mat='hueco', depth=.022, wall='negro'), dict(at=mouth, mat=None, wall='negro', deep=.050)], .024, out=(-1, 0, 0))
c.panel('bumper', 'direccional', lambda a, b: front(a, b) + np.stack([.004 + .0012 * np.abs(np.sin(a * 210)), 0 * a, 0 * a], -1), rounded([(.470, .444), (.646, .444), (.646, .493), (.470, .493)], .005), step=.011, out=(-1, 0, 0))
c.box('bumper', 'hueco', (-.655, 0, .365), (.004, .92, .16), 0, cells=1, mirror=False)
for z, y in ((.330, .400), (.362, .425), (.394, .415)):
    q = np.linspace(0, y + .02, 14)
    c.sweep('persiana', 'negro', front(q, np.full(14, z)) + [.022, 0, 0], [(-.014, -.0045), (.014, -.0045), (.014, .0045), (-.014, .0045)], caps=False)
for y in (.14, .29):
    c.sweep('persiana', 'negro', front(np.full(2, y), np.array([.300, .426])) + [.030, 0, 0], [(-.004, -.012), (.004, -.012), (.004, .012), (-.004, .012)], up=(-1, 0, 0), caps=False)

rear = moulding(2.500, 1, 4.2, [(.300, 2.890, .322, .705), (.312, 2.918, .324, .722), (.34, 2.932, .345, .733), (.40, 2.949, .40, .746), (.435, 2.959, .435, .756), (.448, 2.971, .446, .766), (.50, 2.976, .50, .770),
                                (.540, 2.975, .540, .770), (.552, 2.967, .552, .766), (.562, 2.950, .558, .756), (.59, 2.868, .5620, .712)], .050)
c.panel('bumper', 'negro', rear, reach(rear, BASE, 1), bends(rear, (.308, .32, .453, .543, .552, .562, .574)) + [dict(at=line([(0, .4415), (1.6, .4415)], .005), mat='hueco', depth=.005, wall='negro')], .026, out=(1, 0, 0))

# ---- mud flaps, underbody and exhaust
for x, y, z, tall in ((.392, .655, .270, .245), (2.712, .640, .330, .235)):
    c.box('faldilla', 'negro', (x + .010, y, z), (.006, .175, tall), .002, np.array([[1, 0, -.10], [0, 1, 0], [.10, 0, 1]]), 1)
c.solid('piso', 'chasis', [[-.60, .58, .28], [-.33, .64, .27], [-.33, .50, .26], [.33, .50, .22], [.33, .70, .248], [2.01, .70, .258], [2.01, .50, .25], [2.67, .50, .29], [2.67, .64, .32], [2.86, .60, .34],
                            [-.64, 0, .27], [-.33, 0, .24], [.33, 0, .21], [2.01, 0, .24], [2.67, 0, .28], [2.88, 0, .34]],
        [[0, 1, 11], [0, 11, 10], [1, 2, 11], [2, 3, 12], [2, 12, 11], [3, 4, 12], [4, 5, 13], [4, 13, 12], [5, 6, 13], [6, 7, 14], [6, 14, 13], [7, 8, 14], [8, 9, 15], [8, 15, 14]])
c.box('mofle', 'escape', (2.70, -.36, .300), (.28, .18, .10), .045, mirror=False)
c.rod('mofle', 'escape', [(2.4, -.30, .28), (2.72, -.40, .295), (2.925, -.44, .298)], .019, 14, mirror=False)
c.lathe('mofle', 'hueco', [(0, .004), (.0165, .004), (.017, 0)], (2.924, -.44, .298), 14, axis=0)


# ---- small parts outside
def wiper(s0, s1, y0):
    q = [screen(np.array(s), np.array(t)) + [-.012, 0, .012] for s, t in zip(np.linspace(s0, s1, 7), np.linspace(.060, .110, 7))]
    c.sweep('escobilla', 'negro', q, [(-.004, -.009), (.004, -.009), (.005, .008), (-.005, .008)], mirror=False)
    m = q[3] + np.array([-.010, 0, .012])
    foot = np.array([.345, y0, .902])
    c.lathe('escobilla', 'negro', [(0, .014), (.012, .012), (.014, -.010)], foot, 12, axis=2)
    c.rod('escobilla', 'negro', [foot + [0, 0, .010], (foot + m) / 2 + [-.012, 0, .014], m], .0055, 8, mirror=False)


wiper(.80, .02, .50)
wiper(-.06, -.80, -.12)
# door mirrors: a squarish shell on a foot that fills the corner of the glass
y = fl(side, .62, .93)[1]
a = .42
turn = np.array([[np.cos(a), np.sin(a), 0], [-np.sin(a), np.cos(a), 0], [0, 0, 1]])
taper = lambda v: np.c_[v[:, 0] + .06 * np.maximum(v[:, 1], 0), v[:, 1], v[:, 2] * (1 - .30 * (v[:, 1] + .09))]
c.box('espejo ext', 'negro', (.668, y + .108, .938), (.085, .195, .116), .030, turn, 3, shape=taper)
c.solid('espejo ext', 'negro', [(.545, y + .024, .888), (.700, y + .010, .893), (.690, y - .012, .966), (.632, y - .006, .925), (.560, y + .050, .905), (.655, y + .045, .905), (.652, y + .045, .975), (.580, y + .050, .968)],
        [[0, 1, 5], [0, 5, 4], [1, 2, 6], [1, 6, 5], [2, 3, 7], [2, 7, 6], [3, 0, 4], [3, 4, 7]])
c.box('espejo luna', 'espejo', np.array([.668, y + .108, .938]) + turn @ [.0435, .002, 0], (.003, .162, .090), .0012, turn, 1, shape=taper)
# the aerial slides into the left pillar: only its tip shows
tip = fl(side, .985, 1.262)
c.rod('antena', 'negro', [tip - [.05, 0, .034], tip + [.012, .004, .022]], .006, 8, mirror=False)


# ---- wheel, 155/70 R13 on the silver steel rim with sixteen windows
def wheel(x0, y0):
    R, at = .270, (x0, y0, .270)
    tyre = [(.166, -.060), (.172, -.068), (.192, -.0765), (.216, -.0785), (.240, -.074), (.259, -.066), (.267, -.055)]
    for g in (-.034, -.0115, .0115, .034):
        tyre += [(R, g - .0055), (.2635, g - .003), (.2635, g + .003), (R, g + .0055)]
    tyre += [(.267, .055), (.259, .066), (.240, .074), (.216, .0785), (.192, .0765), (.172, .068), (.166, .060)]
    c.lathe('rueda', 'llanta', tyre, at, 56, 32, mirror=True)
    c.lathe('rueda', 'rin', [(.166, -.060), (.160, -.064), (.150, -.04), (.148, -.02), (.148, .016), (.152, .030), (.154, .050), (.159, .060), (.166, .068), (.174, .070), (.178, .066), (.176, .061)], at, 56, 40, mirror=True)
    prof = curve((0, .036), (.040, .036), (.049, .029), (.062, .026), (.078, .034), (.102, .047), (.118, .048), (.134, .038), (.150, .014))
    disc = lambda a, b: np.stack([x0 + a, y0 + prof(np.hypot(a, b)), R + b], -1)
    t = np.linspace(0, 2 * np.pi, 65)[:-1]
    slots = []
    for i in range(16):
        a = np.pi / 16 + i * np.pi / 8
        q = np.array([[.115, -.095], [.143, -.128], [.1465, 0], [.143, .128], [.115, .095], [.110, 0]])
        slots.append(dict(at=rounded(np.c_[q[:, 0] * np.cos(a + q[:, 1]), q[:, 0] * np.sin(a + q[:, 1])], .006), mat=None, wall='rin', deep=.018))
    c.panel('rueda', 'rin', disc, np.c_[np.cos(t), np.sin(t)] * .1495, slots, .017)
    c.lathe('rueda', 'negro', [(0, .055), (.026, .054), (.033, .049), (.036, .028)], at, 28, mirror=True)
    c.lathe('rueda', 'chasis', [(0, -.012), (.146, -.012), (.146, -.030)], at, 32, mirror=True)
    g = Polygon(tie * .42)
    c.panel('rueda', 'cromo', lambda a, b: np.stack([x0 + a, y0 + .0553 + 0 * a, R + b], -1), np.array(g.exterior.coords)[:-1], step=.01)
    for i in range(4):
        a = np.pi / 4 + i * np.pi / 2
        c.lathe('rueda', 'cromo', [(0, .046), (.0075, .045), (.0095, .024)], (x0 + .059 * np.cos(a), y0, R + .059 * np.sin(a)), 6, 30, mirror=True)


wheel(0, .668)
wheel(BASE, .655)

if '--sin-cabina' not in sys.argv:
    cabin(c, side, rail, roof, screen, back, tail, WF, WR, WQ, outline)
    # no bare paint on the inside of the pillars, the gutters and the gate
    c.sheet('forro', 'gris_claro', PS + [.010, -.014, -.010], (1, -1, 0))
    c.sheet('forro', 'gris_claro', BS + [-.012, -.012, -.010], (-1, -1, 0))
    c.sheet('forro', 'techo_int', RS + [0, -.010, -.014], (0, -1, -1))
    c.sheet('forro', 'negro', BT + [-.014, 0, -.006], (-1, 0, -1))
    c.corner('forro', 'negro', *(q + [.014, -.018, -.006] for q in (HS[:, -1], PS[:, 0], HP[:, -1])), (1, -1, -1))

COLOURS = dict(pintura=dict(rgb=(176, 22, 28), rough=.3), vidrio=dict(rgb=(28, 38, 40), rough=.05, alpha=.3), lente=dict(rgb=(235, 240, 242), rough=.05, alpha=.2),
               negro=dict(rgb=(26, 27, 29), rough=.5), negro_claro=dict(rgb=(66, 67, 70), rough=.5), hueco=dict(rgb=(8, 8, 9), rough=.9), cromo=dict(rgb=(208, 210, 213), rough=.15, metal=1),
               faro=dict(rgb=(222, 226, 229), rough=.2, metal=.6), stop=dict(rgb=(160, 14, 18), rough=.2), direccional=dict(rgb=(222, 106, 14), rough=.2), reversa=dict(rgb=(228, 230, 230), rough=.2),
               espejo=dict(rgb=(190, 200, 206), rough=.04, metal=1), llanta=dict(rgb=(27, 27, 28), rough=.9), rin=dict(rgb=(182, 185, 189), rough=.4, metal=.5), freno=dict(rgb=(52, 48, 46), rough=.8),
               chasis=dict(rgb=(22, 22, 23), rough=.95), escape=dict(rgb=(110, 106, 102), rough=.6, metal=.5), gris=dict(rgb=(104, 108, 112), rough=.75), gris_oscuro=dict(rgb=(64, 67, 71), rough=.8), gris_claro=dict(rgb=(134, 137, 139), rough=.75),
               tela=dict(rgb=(110, 112, 120), rough=.95), vinilo=dict(rgb=(70, 72, 76), rough=.6), alfombra=dict(rgb=(40, 40, 43), rough=1), pantalla=dict(rgb=(14, 14, 16), rough=.35), lamina=dict(rgb=(70, 92, 84), rough=.3), techo_int=dict(rgb=(176, 172, 162), rough=.95))
# recesses that cross the centre line need no wall there
for parts in c.pieces.values():
    for i, (v, n, f, uv) in enumerate(parts):
        parts[i] = v, n, f[~(np.abs(v[f][:, :, 1]) < 1e-6).all(1)], uv
c.save(sys.argv[1], COLOURS)
total = c.count()
print(sum(total.values()), 'triangles')
b = np.concatenate([p[0] for k, q in c.pieces.items() if k[0] not in ('antena', 'espejo ext', 'espejo luna') for p in q])
print('size', np.ptp(b, axis=0).round(3), 'min', b.min(0).round(3), 'max', b.max(0).round(3))
