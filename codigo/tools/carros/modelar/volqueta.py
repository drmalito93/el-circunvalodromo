"""Chevrolet C70 dump truck of 1981, drawn after Juan's pictures.

usage: python3 volqueta.py salida.glb

The side and front views that he sent give the proportions, with a tyre of
1,010 mm as their scale: 3.53 m between axles, 5.4 long and 2.2 to the top of
the cab. Those views and the renders were only measured, and no mesh of
another maker is used. The chrome, the stack, the steps and the lamps follow
the last picture, of a truck dressed by its owner. The cabin, the lettering
and the beacon are drawn by the game (src/cars/bogota/volqueta.js).
"""
import sys

import numpy as np
from scipy.interpolate import CubicSpline
from shapely import segmentize
from shapely.geometry import LineString, Point, Polygon

from malla import Car, along, curve, line, rounded, unit

WB, R, TRACK = 3.53, .505, .965
c = Car()
step = lambda t: np.clip(t, 0, 1) ** 2 * (3 - 2 * np.clip(t, 0, 1))
box = lambda a, b, z0, z1, r=.03: Polygon(rounded([(a, z0), (b, z0), (b, z1), (a, z1)], r))

# ---- the flank: one skin from the nose to the back of the cab
# The cab is that of the C/K pickups of the time (their doors fit it), so its
# door, glass, pillars, screen and roof have the measures of theirs.
# The character line of those pickups runs the whole length, from the door to
# the nose: the side is widest there, turns in over a sharp edge, and a shallow
# cove carries it up to the glass and the bonnet.
LINE, COVE = 1.448, .074
flank = curve((.80, .950), (.95, .985), (1.15, 1.006), (1.35, 1.014), (1.50, 1.013), (1.60, 1.002), (1.68, .982), (1.80, .942), (2.0, .876), (2.15, .826), (2.22, .802))
CREASE = LINE + COVE * np.array([-.25, -.08, 0, .06, .12, .20, .32, .48, .68, .90, 1.05])


def section(z):
    t = np.clip((np.asarray(z, float) - LINE) / COVE, 0, 1)
    return flank(z) - .050 * (1 - (1 - t) ** 2.3) * np.clip(t / .14, 0, 1) ** .7


plan = curve((-.68, .915), (-.30, .945), (.10, .972), (.50, .995), (1.0, 1), (1.6, .996))
XN, XB, ZB = -.600, 1.625, .84


def side(x, z):
    x, z = np.broadcast_arrays(np.asarray(x, float), np.asarray(z, float))
    return np.stack([x, section(z) * plan(x), z], -1)


def on(x, z, off=0.):
    p, n = c.frame(side, np.c_[np.atleast_1d(x), np.broadcast_to(z, np.shape(np.atleast_1d(x)))], (0, 1, 0))
    return p + n * np.asarray(off, float).reshape(-1, 1)


# ---- bonnet, fascia, screen, back
crest = curve((-.66, 1.560), (-.2, 1.585), (.2, 1.612), (.46, 1.632), (.58, 1.640))
bonnet = curve((-.66, 1.606), (-.60, 1.624), (-.3, 1.652), (.1, 1.688), (.46, 1.716), (.58, 1.723))
XF = -.655


def hood(x, y):
    q = np.abs(y) / (side(x, crest(x))[..., 1])
    ridge = .012 * step((.50 + .10 * x - np.abs(y)) / .06)
    return np.stack([x, y, bonnet(x) - .030 * q ** 2.4 + ridge], -1)


def nose(y, z):
    y, z = np.broadcast_arrays(np.asarray(y, float), np.asarray(z, float))
    return np.stack([XF - .012 * (1 - (y / .9) ** 2) + .030 * step((1.07 - z) / .16), y, z], -1)


# windscreen: rows go up, columns from the middle to the pillar
SW0, SW1 = .880, .722


def glass(s, t):
    s, t = np.broadcast_arrays(np.asarray(s, float), np.asarray(t, float))
    q = np.abs(s) ** 2.4
    b = np.stack([.440 + .085 * q, s * SW0, 1.700 - .022 * q], -1)
    a = np.stack([.847 + .045 * q, s * SW1, 2.245 - .030 * q], -1)
    return b + (a - b) * t[..., None] + np.array([-.012, 0, .012]) * (4 * t * (1 - t))[..., None]


# the same sheet in metres, so that its rounded corners stay round
gm = lambda y, h: glass(y / .82, h / .68)
GW, GH = .82, .68
XW = 1.680


def back(y, z):
    y, z = np.broadcast_arrays(np.asarray(y, float), np.asarray(z, float))
    return np.stack([XW - .035 * step((z - 1.62) / .5), y, z], -1)


ZT = 2.190  # where the sides turn into the roof
pillar = lambda z: .565 + (np.asarray(z, float) - 1.655) * (.932 - .565) / (ZT - 1.655)

# ---- wheel arch: the lip and the line where the flare leaves the body
n = 49
t = np.linspace(0, 1, n)


def arch_path(front, back_, top, low0, low1, sq):
    """From the foot in front, over the wheel, to the foot behind."""
    mid = (front + back_) / 2
    a = (back_ - front) / 2
    base = .72
    th = np.linspace(np.pi, 0, 37)
    q = np.c_[mid + a * np.sign(np.cos(th)) * np.abs(np.cos(th)) ** (2 / sq), base + (top - base) * np.sin(th) ** (2 / sq)]
    return np.r_[[(front, low0 + k * (base - low0) / 5) for k in range(5)] if low0 < base else np.zeros((0, 2)), q, [(back_, base + (k + 1) * (low1 - base) / 7) for k in range(7)]]


LIP = arch_path(-.545, .590, 1.165, .80, .555, 2.7)
OUT = arch_path(-.655, .752, 1.358, .80, .555, 2.95)
if len(LIP) != len(OUT):
    raise SystemExit('arches differ')
keep = (LIP[:, 1] >= .80) | (LIP[:, 0] > 0)
LIP, OUT = np.r_[[(-.545, .80)], LIP[keep]], np.r_[[(-.655, .80)], OUT[keep]]
rows = []
# Across the flare: a flat face that slopes out from the body, a tight edge, and
# an upright side down to the lip. k runs over it and g is how far out it is.
PROFILE = curve((0, 0), (.05, .06), (.14, .30), (.34, .87), (.385, .945), (.44, .98), (.60, .993), (.80, 1), (1, .995))
for k in [0, .025, .05, .08, .14, .20, .27, .34, .362, .385, .41, .44, .48, .54, .60, .70, .85, 1]:
    g = float(PROFILE(k))
    p = OUT + (LIP - OUT) * k
    body = side(p[:, 0], np.maximum(p[:, 1], .80))[:, 1] - .010 * (1 - k)
    front = np.clip((-.42 - p[:, 0]) / .24, 0, 1)
    rows.append(np.c_[p[:, 0] + .030 * front * g * (1 - k), body + (1.110 - body) * g, p[:, 1]])
flare = np.array(rows)
c.sheet('aleta', 'pintura', flare, (0, 1, 0))
lip = flare[-1]
c.sheet('aleta', 'pintura', [lip, lip - [0, .035, 0]], None)
c.rod('aleta', 'pintura', lip - [0, .012, 0], .010, 8)
inner = lip.copy()
inner[:, 1] = .52
c.sheet('guardabarro', 'chasis', [lip - [0, .035, 0], inner], None)
c.sheet('guardabarro', 'chasis', [inner, np.repeat([[0, .52, .80]], len(inner), 0)], None)
# the flat foot behind the wheel, closed on its inner side
foot = flare[:, -1]
c.sheet('aleta', 'pintura', [foot, np.c_[np.full(len(foot), foot[:, 0].max()), np.full(len(foot), .86), foot[:, 2]]], (0, 0, -1))
rear_edge = flare[0][-9:]
c.sheet('aleta', 'pintura', [rear_edge, rear_edge * [1, 0, 1] + [0, .80, 0]], (1, 0, 0))

# ---- skin of the flank with the door, its glass and the seams
zs = np.linspace(1.655, ZT, 12)
xs = np.linspace(XN, .555, 32)
gap = OUT + (LIP - OUT) * .30
well = gap[gap[:, 1] > ZB + .001]
outline = np.r_[[(XN, 1.10)], np.c_[xs, crest(xs)], np.c_[pillar(zs), zs], [(XB, ZT), (XB, ZB), (.80, ZB)], well[::-1][well[::-1][:, 0] > XN]]
DOOR = Polygon(rounded([(.600, .875), (1.545, .875), (1.540, 2.172), (.945, 2.172), (.600, 1.680)], [.05, .06, .07, .05, .03]))
WIN = Polygon(rounded([(.672, 1.690), (1.490, 1.690), (1.475, 2.140), (.975, 2.140)], [.03, .05, .06, .05]))
POST = line([(.845, 1.67), (.955, 2.16)], .022)
cuts = [dict(at=DOOR.boundary.buffer(.0035), mat='hueco', depth=.012, wall='hueco'),
        dict(at=line([(.535, 1.05), (.535, 1.645)], .006), mat='hueco', depth=.010, wall='hueco'),
        dict(at=WIN.buffer(.018), mat='negro', depth=.004, wall='negro'),
        dict(at=WIN, mat=None, wall='negro', deep=.028)]
folds = [[(-.6, h + d), (XB - .005, h + d)] for h in CREASE for d in (0,)]
c.panel('lata', 'pintura', side, outline, cuts, .050, folds=folds)
c.panel('ventana', 'vidrio', side, WIN.buffer(.004), step=.08, offset=-.016)
c.panel('marco', 'negro', side, POST.intersection(WIN.buffer(.006)), step=.05, offset=-.006)
q = np.array(WIN.buffer(.008).exterior.coords)
c.rod('marco', 'cromo', on(q[:, 0], q[:, 1], .001), .0055, 6)
# door handle and hinges
h = on([1.385, 1.485], 1.565, .030)
c.box('manija', 'cromo', h.mean(0), (.135, .020, .026), .009, cells=1)
c.box('manija', 'cromo', on(1.447, 1.565, .012)[0], (.030, .034, .034), .010, cells=1)
c.lathe('manija', 'cromo', [(0, .018), (.013, .016), (.014, 0)], on(1.450, 1.500)[0], 16, mirror=True)
for z in (1.02, 1.36):
    c.box('manija', 'pintura', on(.597, z, .006)[0], (.026, .020, .085), .006, cells=1)

# ---- bonnet
xx = np.linspace(XF + .055, .545, 36)
v = np.linspace(0, 1, 26)
grid = np.array([hood(np.full(26, x), v * (float(side(x, crest(x))[..., 1]) - .046)) for x in xx])
c.sheet('capo', 'pintura', grid, (0, 0, 1))
e, ne = c.frame(hood, np.c_[xx, side(xx, crest(xx))[:, 1] - .046], (0, 0, 1))
q, nq = c.frame(side, np.c_[np.maximum(xx, XN), crest(np.maximum(xx, XN))], (0, 1, 0))
roll = c.blend('capo', 'pintura', e, ne, q, nq, 7)
# front edge of the bonnet over the fascia
yf = v * (float(side(xx[0], crest(xx[0]))[..., 1]) - .046)
e2, n2 = c.frame(hood, np.c_[np.full(26, xx[0]), yf], (0, 0, 1))
f2, m2 = c.frame(nose, np.c_[yf, np.full(26, 1.565)], (-1, 0, 0))
lipf = c.blend('capo', 'pintura', e2, n2, f2, m2, 7)
# corner of the nose, from the crest down behind the flare
zc = np.unique(np.r_[np.linspace(.86, LINE - .04, 14), CREASE, 1.565])[::-1]
NC = len(zc)
YE = float(yf[-1])
f3, m3 = c.frame(nose, np.c_[np.full(NC, YE), zc], (-1, 0, 0))
g3, k3 = c.frame(side, np.c_[np.full(NC, XN), np.minimum(zc, crest(XN))], (0, 1, 0))
cor = c.blend('lata', 'pintura', f3, m3, g3, k3, 7)
c.corner('capo', 'pintura', lipf[:, -1], cor[:, 0][::-1], roll[:, 0], (-1, 1, 1))
# the shut line in the middle and the one across
c.rod('capo', 'hueco', hood(np.linspace(-.58, .51, 20), np.full(20, 0.)) + [0, 0, .0002], .0028, 6, False)

# ---- fascia: bezel, grille and lamps
# The mouth in the body is black. A bright frame stands in it: a rim, a wide
# bronze channel, and a plate with a square recess for each lamp and a low
# opening between them for the bars.
HOLE = box(-.800, .800, 1.092, 1.528, .034)
FRAME = box(-.772, .772, 1.122, 1.498, .036)
SQUARE = box(.477, .691, 1.203, 1.417, .026)
BARS = box(-.437, .437, 1.206, 1.414, .008)
half = box(-1, YE, .86, 1.565, 0).intersection(box(0, 2, 0, 3, 0))
VENTS = [box(a, b, .955, 1.045, .010) for a, b in ((.030, .185), (.215, .370), (.400, .555), (.585, .740))]
LAMP = (.584, 1.310)
c.panel('frente', 'pintura', nose, half, [dict(at=HOLE, mat=None, wall='hueco', deep=.10)] + [dict(at=g, mat='hueco', depth=.030, wall='pintura') for g in VENTS], .05, (-1, 0, 0), seam=True)
for g in VENTS:
    a, z0, b, z1 = g.bounds
    for z in (z0 + .030, z0 + .060):
        c.box('frente', 'pintura', (XF + .012, (a + b) / 2, z), (.022, b - a - .006, .010), .003, cells=1)
c.sheet('rejilla', 'hueco', [[(XF + .085, 0, 1.08), (XF + .085, .81, 1.08)], [(XF + .085, 0, 1.54), (XF + .085, .81, 1.54)]], (-1, 0, 0))
plus = box(0, 2, 0, 3, 0)
bronze = box(-.754, .754, 1.140, 1.480, .026).difference(box(-.713, .713, 1.181, 1.439, .030)).intersection(plus)
c.panel('rejilla', 'cromo', nose, FRAME.intersection(plus), [dict(at=FRAME.exterior.buffer(.0006).intersection(FRAME).intersection(plus), mat='cromo', depth=0, wall='cromo', deep=.060),
        dict(at=bronze, mat='dorado', depth=.013, wall='cromo'), dict(at=SQUARE, mat=None, wall='cromo', deep=.036), dict(at=BARS, mat=None, wall='cromo', deep=.045)], .05, (-1, 0, 0), offset=.012, seam=True)
for z in (1.1605, 1.4595):
    for y in (.16, .46, .725):
        c.lathe('rejilla', 'grafito', [(0, -.003), (.0045, -.002), (.006, .001)], nose(y, z) + [.001, 0, 0], 12, axis=0, mirror=True)
for z in np.linspace(1.206, 1.414, 5)[1:-1]:
    c.box('rejilla', 'cromo', (XF + .008, 0, z), (.040, .878, .014), .004, cells=1, mirror=False)
# dark floor of the square recess, around the lamp
hole = Point(*LAMP).buffer(.090, 24)
c.panel('rejilla', 'hueco', nose, SQUARE.buffer(.004).difference(hole), step=.03, out=(-1, 0, 0), offset=-.020)
at = (XF + .012, *LAMP)
c.lathe('farola', 'faro', [(0, .040), (.04, .035), (.066, .022), (.086, -.002)], at, 40, mirror=True, axis=0)
c.lathe('farola', 'cromo', [(.083, -.004), (.086, -.013), (.093, -.013), (.096, .004)], at, 40, mirror=True, axis=0)
c.lathe('farola', 'cromo', [(0, .002), (.014, .004), (.016, .034)], at, 16, mirror=True, axis=0)
c.lathe('farola', 'lente', [(0, -.026), (.04, -.023), (.066, -.015), (.085, -.004)], at, 40, mirror=True, axis=0)

# ---- turn signals on the corner of the flare, and the badges
for x, y, z, tall in ((-.600, 1.030, 1.225, .10),):
    turn = np.array([[np.cos(.62), np.sin(.62), 0], [-np.sin(.62), np.cos(.62), 0], [0, 0, 1]])
    c.box('luz esquina', 'cromo', (x, y, z), (.060, .135, tall), .010, turn, 1)
    c.box('luz esquina', 'direccional', np.array([x, y, z]) - turn @ [.030, 0, 0], (.020, .108, tall - .026), .007, turn, 1)
for s in (1, -1):
    right = (1, 0, 0) if s > 0 else (-1, 0, 0)
    for text, x, z, tall, wide in (('C70', .06, 1.562, .052, 1.12), ('CUSTOM DELUXE', .06, 1.408, .020, 1.1)):
        p = on(x, z, .003)[0]
        up = unit(on(x, z + .02)[0] - on(x, z - .02)[0]) * [1, s, 1]
        c.letters('emblema', 'cromo', text, p * [1, s, 1], tall, right, up, .007, wide, .05)

# ---- cowl under the screen, screen and its frame
yc = np.linspace(0, 1, 26)
low = glass(yc, 0 * yc)
base = np.stack([hood(.365 + .085 * yc ** 2.4, yc * .915) + [0, 0, .004], low + [-.012, 0, -.004], low], 0)
c.sheet('torpedo', 'negro', base, (0, 0, 1))
SCREEN = Polygon(rounded([(-.752, .040), (.752, .040), (.765, .632), (-.765, .632)], .085))
sheet = box(0, GW, 0, GH, 0)
c.panel('parabrisas', 'pintura', gm, sheet, [dict(at=SCREEN.buffer(.022), mat='negro', depth=-.004, wall='negro'), dict(at=SCREEN, mat=None, wall='negro', deep=.022)], .05, (-1, 0, .6), seam=True)
c.panel('panoramico', 'vidrio', gm, SCREEN.buffer(.004).intersection(box(0, 2, -1, 3, 0)), step=.08, out=(-1, 0, .6), offset=-.008)
ring = np.array(segmentize(SCREEN.buffer(.012).exterior, .03).coords)
ring = ring[ring[:, 0] >= 0]
ring = ring[np.argsort(np.arctan2(ring[:, 1] - .33, ring[:, 0]))]
p, m = c.frame(gm, ring, (-1, 0, .6))
c.rod('parabrisas', 'cromo', p + m * .006, .006, 6)
# pillar: from the edge of the screen to the front edge of the door frame
tt = np.linspace(0, 1, 20)
pe, pn = c.frame(gm, np.c_[np.full(20, GW), tt * GH], (-1, 0, .6))
zq = 1.655 + tt * (ZT - 1.655)
qe, qn = c.frame(side, np.c_[pillar(zq), zq], (0, 1, 0))
pil = c.blend('lata', 'pintura', pe, pn, qe, qn, 7)

# ---- back wall and its rounded corners
REAR = box(-.56, .56, 1.730, 2.095, .060)
yb = .865
c.panel('trasera cabina', 'pintura', back, box(0, yb, ZB, ZT, 0), [dict(at=REAR.buffer(.018), mat='negro', depth=-.004, wall='negro'), dict(at=REAR, mat=None, wall='negro', deep=.024)]
        + [dict(at=line([(0, z), (.78, z)], .010), mat='pintura', depth=.008, wall='pintura') for z in (1.05, 1.25, 1.45)], .06, (1, 0, 0), seam=True)
c.panel('ventana', 'vidrio', back, REAR.intersection(plus).buffer(.004).intersection(plus), step=.1, out=(1, 0, 0), offset=-.012)
zz = np.unique(np.r_[np.linspace(ZB, LINE - .04, 14), CREASE, np.linspace(LINE + .11, ZT, 13)])
wide = np.minimum(yb, side(XB, zz)[:, 1] - .055)
a, na = c.frame(back, np.c_[wide, zz], (1, 0, 0))
b, nb = c.frame(side, np.c_[np.full(len(zz), XB), zz], (0, 1, 0))
cb = c.blend('trasera cabina', 'pintura', a, na, b, nb, 7)

# ---- roof: one skin that rises from the frames to a spine
xt = np.linspace(pillar(ZT), XB, 24)
loop = np.concatenate([gm(np.linspace(0, GW, 24), np.full(24, GH)), pil[1:, -1], side(xt, ZT)[1:], cb[::-1][1:, -1], back(np.linspace(float(wide[-1]), 0, 20)[1:], np.full(19, ZT))])
spine = np.c_[np.clip(loop[:, 0], 1.10, 1.44), 0 * loop[:, 0]]
crown = curve((.82, 2.268), (1.1, 2.290), (1.4, 2.292), (1.70, 2.270))


def dome(drop=0., inset=0.):
    out = []
    for q in inset + (1 - inset) * (1 - np.cos(np.linspace(0, np.pi / 2, 17))):
        xy = loop[:, :2] + (spine - loop[:, :2]) * q
        f = (1 - (1 - q) ** 2.8) ** (1 / 2.8)
        out.append(np.c_[xy, loop[:, 2] + (crown(xy[:, 0]) - loop[:, 2]) * f - drop])
    return np.array(out)


c.sheet('techo', 'pintura', dome(), (0, 0, 1))
c.sheet('cielo', 'techo_int', dome(.024, .03), (0, 0, -1))
# rain gutter over the door, bright
g = np.r_[np.c_[pillar(zq), zq][4:], np.c_[xt, np.full(24, ZT)][1:]]
c.rod('canal', 'cromo', on(g[:, 0], g[:, 1], .006), .0085, 8)


def roof(x, y):
    """Height of the roof at a point, near enough to stand lamps on it."""
    best = dome().reshape(-1, 3)
    return float(best[np.argmin(((best[:, :2] - [x, abs(y)]) ** 2).sum(1)), 2])


# five bullet lamps over the screen, and the horns on the left
for x, y in ((.915, 0), (.925, .200), (.925, -.200), (.985, .600), (.985, -.600)):
    z = roof(x, y)
    c.box('luz techo', 'cromo', (x + .02, y, z + .012), (.10, .055, .026), .010, cells=1, mirror=False)
    c.lathe('luz techo', 'cromo', [(.032, -.028), (.034, .0), (.031, .035), (.018, .070), (0, .082)], (x, y, z + .044), 20, axis=0)
    c.lathe('luz techo', 'direccional', [(0, -.046), (.018, -.042), (.030, -.026)], (x, y, z + .044), 20, axis=0)
for y in (.345, .430):
    long = .34 if y < .4 else .28
    z = roof(1.00, y) + .075
    c.lathe('corneta', 'cromo', [(0, long), (.017, long - .01), (.018, .12), (.027, .04), (.052, 0), (.047, .004), (.013, .07)], (.925, y, z), 28, axis=0)
    c.box('corneta', 'cromo', (1.04, y, z - .040), (.030, .020, .07), .005, cells=1, mirror=False)
    c.box('corneta', 'cromo', (.925 + long, y, z - .01), (.05, .045, .075), .012, cells=1, mirror=False)

# ---- deep bright bumper, with a row of amber lamps along its foot


def bumper(u, z):
    """u runs round the plan from the middle, in metres."""
    u, z = np.broadcast_arrays(np.asarray(u, float), np.asarray(z, float))
    x, y = BX(u), BYY(u)
    return np.stack([x + .018 * (np.abs(z - .715) / .165) ** 4, y, z], -1)


ROUND = np.array(rounded([(-.788, -.2), (-.780, .800), (-.650, 1.085), (-.330, 1.112), (-.330, .2)], [0, .16, .16, 0, 0]))
ROUND = along(ROUND[:-1], .005)
for _ in range(120):  # ease the bends, so that the chrome reflects without steps
    ROUND[1:-1] = (ROUND[:-2] + 2 * ROUND[1:-1] + ROUND[2:]) / 4
RUN = np.r_[0, np.cumsum(np.linalg.norm(np.diff(ROUND, axis=0), axis=1))]
RUN = RUN - np.interp(0, ROUND[:, 1][:60], RUN[:60])
BX, BYY = CubicSpline(RUN[::6], ROUND[::6, 0]), CubicSpline(RUN[::6], ROUND[::6, 1])
UE = float(RUN[-1])
FACE = Polygon(rounded([(0, .550), (UE, .600), (UE, .855), (0, .880)], [0, .04, .04, 0]))
PLATE = box(-.215, .215, .640, .815, .012)
FOG = box(.44, .60, .690, .785, .012)
c.panel('defensa', 'cromo', bumper, FACE, [dict(at=FACE.buffer(-.0004), mat='cromo', depth=0, wall='cromo', deep=.055), dict(at=PLATE, mat='negro', depth=.012, wall='cromo'),
        dict(at=FOG, mat='grafito', depth=.030, wall='cromo')], .045, (-1, 0, 0), seam=True)
p = bumper(.52, .7375)
c.box('defensa', 'faro', p + [.012, 0, 0], (.030, .132, .072), .012, cells=1)
c.box('defensa', 'lente', p + [-.003, 0, 0], (.012, .138, .078), .006, cells=1)
for u in (.30, .70):
    for z in (.665, .805):
        c.lathe('defensa', 'cromo', [(0, -.012), (.010, -.010), (.015, 0)], bumper(u, z), 14, axis=0, mirror=True)
# painted valance with the ambers
c.panel('defensa', 'pintura', lambda u, z: bumper(u, z) + np.array([.035, 0, 0]), box(0, UE - .30, .470, .580, .0), step=.05, out=(-1, 0, 0))
c.panel('defensa', 'negro', lambda u, y: np.stack([np.asarray(u, float), np.asarray(y, float), .60 + 0 * np.asarray(u, float)], -1), box(-.70, -.36, 0, 1.03, 0), step=.2, out=(0, 0, -1))
for y in (.40, .52, .64, .76):
    p = bumper(y, .522) + [.035, 0, 0]
    c.lathe('luz defensa', 'cromo', [(.036, .004), (.035, -.014), (.029, -.017), (.027, -.008)], p, 24, axis=0, mirror=True)
    c.lathe('luz defensa', 'direccional', [(0, -.026), (.015, -.024), (.028, -.012)], p, 24, axis=0, mirror=True)
for y in (.33,):
    c.box('gancho', 'cromo', (-.80, y, .585), (.075, .030, .050), .010, cells=1)
# guide poles with a ball on their tips
p = bumper(.965, .80)
c.rod('guia', 'cromo', [p + [-.01, .01, -.10], p + [-.012, .012, .50], p + [-.012, .012, 1.05]], .0075, 10)
c.lathe('guia', 'cromo', [(0, .030), (.017, .024), (.028, 0), (.017, -.024), (0, -.030)], p + [-.012, .012, 1.07], 20, axis=2, mirror=True)

# ---- steps along the sill: a polished tank with two treads and their lamps
for z, x0, x1, y0 in ((.830, .80, 1.56, 1.090), (.535, .80, 1.56, 1.120)):
    c.box('estribo', 'cromo', ((x0 + x1) / 2, y0 - .115, z), (x1 - x0, .270, .055), .010, cells=1)
    for k in range(6):
        c.box('estribo', 'grafito', ((x0 + x1) / 2, y0 - .045 - k * .030, z + .0285), (x1 - x0 - .06, .012, .003), 0, cells=1)
    for x in np.linspace(x0 + .12, x1 - .12, 4):
        c.box('luz estribo', 'cromo', (x, y0 + .021, z), (.085, .008, .036), .003, cells=1)
        c.box('luz estribo', 'direccional', (x, y0 + .026, z), (.068, .012, .022), .005, cells=1)
q = [(.205 * np.sign(np.cos(a)) * abs(np.cos(a)) ** .6, .118 * np.sign(np.sin(a)) * abs(np.sin(a)) ** .6) for a in np.linspace(0, 2 * np.pi, 40, endpoint=False)]
c.sweep('tanque', 'cromo', [(.83, .885, .685), (1.53, .885, .685)], q, limit=50)
for x in (1.00, 1.36):
    c.sweep('tanque', 'cromo', [(x - .02, .885, .685), (x + .02, .885, .685)], [(a * 1.03, b * 1.05) for a, b in q], limit=50)
c.box('bajos', 'chasis', (1.18, .92, .845), (.74, .20, .05), .004, cells=1)

# ---- mirrors on their arms
top, low_ = on(.965, 2.172, .004)[0], on(.660, 1.555, .004)[0]
m0, m1 = np.array([.620, 1.285, 2.130]), np.array([.620, 1.285, 1.500])
c.rod('brazo', 'cromo', [top, top * .5 + m0 * .5 + [0, 0, .015], m0, m0 - [0, 0, .05], m1 + [0, 0, .05], m1, m1 * .5 + low_ * .5 - [0, 0, .01], low_], .0105, 10)
c.rod('brazo', 'cromo', [m1 + [0, 0, .12], on(.94, 1.60, .004)[0]], .008, 8)
turn = np.array([[np.cos(.16), -np.sin(.16), 0], [np.sin(.16), np.cos(.16), 0], [0, 0, 1]])
for z, tall in ((1.900, .40), (1.600, .13)):
    c.box('espejo ext', 'cromo', (.615, 1.285, z), (.070, .185, tall), .030, turn, 2)
    c.box('espejo luna', 'espejo', np.array([.615, 1.285, z]) + turn @ [.0355, 0, 0], (.003, .150, tall - .035), .001, turn, 1)
# wipers, parked to the same side
for y0, y1 in ((.62, .16), (-.10, -.56)):
    foot = glass(abs(y0) / .88, .0) * [1, np.sign(y0), 1] + [-.030, 0, .004]
    a = gm(abs(y1), .15) * [1, np.sign(y1), 1] + [-.022, 0, .014]
    b = gm(abs(y1 - .20 if y1 < 0 else y1 - .15), .145) * [1, np.sign(y1), 1] + [-.022, 0, .014]
    c.rod('escobilla', 'cromo', [foot, (foot + a) / 2 + [-.012, 0, .010], a], .0055, 8, False)
    d = unit(a - foot)
    c.rod('escobilla', 'negro', [a - d * .20 + [.004, 0, -.004], a, a + d * .20 + [.004, 0, -.004]], .0065, 6, False)

# ---- the stack, on the right: guard up to the roof, then a turned-out tip
SX, SY = 1.765, -1.075
c.rod('exosto', 'cromo', [(SX, SY, .90), (SX, SY, 1.30), (SX, SY, 1.95), (SX, SY, 2.62), (SX, SY, 2.72), (SX + .03, SY - .012, 2.80), (SX + .085, SY - .035, 2.875), (SX + .15, SY - .062, 2.935)], .064, 28, False)
c.lathe('exosto', 'cromo', [(.066, .92), (.098, .94), (.098, 1.96), (.066, 1.99)], (SX, SY, 0), 40, axis=2)
for z in (1.02, 1.88):
    c.lathe('exosto', 'cromo', [(.098, z - .018), (.105, z - .015), (.105, z + .015), (.098, z + .018)], (SX, SY, 0), 40, axis=2)
    c.box('exosto', 'chasis', (SX - .02, SY + .15, z), (.035, .18, .035), .005, cells=1, mirror=False)
# rows of slots in the guard
for z in np.linspace(1.10, 1.80, 15):
    for a in np.linspace(-2.7, -.44, 9):
        p = np.array([SX + np.cos(a) * .0985, SY + np.sin(a) * .0985, z])
        turn = np.array([[np.cos(a), -np.sin(a), 0], [np.sin(a), np.cos(a), 0], [0, 0, 1]])
        c.box('exosto', 'hueco', p, (.002, .011, .030), 0, turn, 1, False)
end = np.array([SX + .15, SY - .062, 2.935])
d = unit(np.array([.065, -.027, .060]))
s1 = unit(np.cross(d, [0, 0, 1]))
s2 = np.cross(s1, d)
a = np.linspace(0, 2 * np.pi, 25)
disc = end + d * .002 + .056 * (np.cos(a)[:, None] * s1 + np.sin(a)[:, None] * s2)
c.sheet('exosto', 'hueco', [disc, np.repeat([end + d * .002], 25, 0)], d, False)
c.rod('exosto', 'escape', [(.6, -.30, .62), (1.2, -.36, .60), (1.66, -.70, .62), (1.76, -1.00, .72), (SX, SY, .92)], .060, 16, False)
# intake with its cap, up along the right pillar
p = np.array([[.34, -.955, 1.43], [.385, -1.030, 1.47], [.475, -1.050, 1.62], [.645, -.990, 1.86], [.835, -.908, 2.13], [.862, -.893, 2.22], [.865, -.890, 2.35]])
c.rod('toma', 'cromo', p, .040, 22, False)
c.lathe('toma', 'cromo', [(.040, 2.33), (.078, 2.335), (.082, 2.36), (.072, 2.395), (.035, 2.415), (0, 2.418)], (.865, -.890, 0), 32, axis=2)
c.box('toma', 'cromo', (.35, -.960, 1.44), (.17, .05, .11), .016, cells=1, mirror=False)

# ---- the body: floor, walls with pressed ribs, boards, head wall and shield
B0, B1, BY, F0 = 1.865, 4.600, 1.165, 1.215
inside = 1.075
slab = lambda obj, mat, x0, x1, y0, y1, z0, z1, r=.006, m=True: c.box(obj, mat, ((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), (x1 - x0, y1 - y0, z1 - z0), r, cells=1, mirror=m)
slab('platon', 'pintura', B0, B1, -inside - .01, inside + .01, F0 + .02, F0 + .055, 0, False)
slab('platon', 'pintura', B0, B1, inside, inside + .014, F0, 2.00, 0)
slab('platon', 'pintura', B0, B1, inside, BY, F0, F0 + .125, .010)
slab('platon', 'pintura', B0, B1, inside, BY, 1.915, 2.005, .012)
slab('platon', 'pintura', B0 + .08, B1 - .08, inside, BY - .020, 1.600, 1.665, .010)
posts = np.linspace(B0 + .10, B1 - .10, 6)
for x in posts:
    c.sweep('platon', 'pintura', [(x, inside + .005, F0 + .10), (x, inside + .005, 1.94)], [(-.060, 0), (.060, 0), (.034, .072), (-.034, .072)], up=(0, 1, 0))
for a0, a1 in ((B0, B0 + .085), (B1 - .085, B1)):
    slab('platon', 'pintura', a0, a1, inside - .02, BY + .012, F0, 2.375, .008)
# wooden boards over the steel
for z in (2.012, 2.165):
    slab('tabla', 'madera', B0 + .085, B1 - .085, inside - .012, inside + .022, z, z + .146, .006)
for x in posts[1:-1]:
    slab('tabla', 'pintura', x - .025, x + .025, inside + .022, inside + .036, 1.99, 2.31, .004)
# hooks for the canvas
for x in (posts[:-1] + posts[1:]) / 2:
    c.rod('platon', 'cromo', [(x - .03, BY - .004, F0 + .062), (x - .03, BY + .028, F0 + .055), (x + .03, BY + .028, F0 + .055), (x + .03, BY - .004, F0 + .062)], .007, 6)
# head wall with its ribs, and the shield over the cab
slab('platon', 'pintura', B0, B0 + .030, -BY + .05, BY - .05, F0, 2.50, .004, False)
for y in (.0, .42, .84):
    c.sweep('platon', 'pintura', [(B0 + .004, y, F0 + .04), (B0 + .004, y, 2.42)], [(-.045, 0), (.045, 0), (.028, .040), (-.028, .040)], up=(-1, 0, 0), mirror=bool(y))
HX = 1.150
slab('visera', 'pintura', HX, B0 + .03, -BY, BY, 2.485, 2.507, .004, False)
slab('visera', 'pintura', HX, B0 + .03, BY - .022, BY, 2.405, 2.507, .006)
slab('visera', 'pintura', HX, HX + .022, -BY, BY, 2.415, 2.507, .006, False)
for y in (.35, .80):
    c.sweep('visera', 'pintura', [(HX + .02, y, 2.486), (B0, y, 2.486)], [(-.03, 0), (.03, 0), (.018, -.034), (-.018, -.034)])
for y in (.30, .60, .90):
    c.box('luz visera', 'cromo', (HX - .003, y, 2.460), (.010, .105, .042), .004, cells=1)
    c.box('luz visera', 'direccional', (HX - .009, y, 2.460), (.014, .086, .026), .005, cells=1)

# ---- tailgate: hung from the top, with the beam at its foot for the lettering
TX = 4.625
slab('compuerta', 'pintura', TX - .012, TX + .006, -BY + .10, BY - .10, F0 + .03, 2.300, 0, False)
FOOT0, FOOT1 = F0 + .02, F0 + .235
slab('compuerta', 'pintura', TX, TX + .055, -BY + .085, BY - .085, FOOT0, FOOT1, .010, False)
slab('compuerta', 'pintura', TX, TX + .048, -BY + .085, BY - .085, 2.225, 2.315, .010, False)
slab('compuerta', 'pintura', TX, TX + .040, -BY + .085, BY - .085, 1.790, 1.860, .010, False)
for y in (.36, 1.035):
    slab('compuerta', 'pintura', TX, TX + .045, y - .045, y + .045, FOOT1 - .01, 2.24, .010)
slab('compuerta', 'pintura', B1 - .02, TX + .02, BY - .075, BY + .012, F0, 2.375, .008)
for z in (2.285,):
    c.box('bisagra', 'chasis', (TX + .02, BY - .020, z), (.12, .035, .075), .010, cells=1)
    c.rod('bisagra', 'cromo', [(TX + .055, BY - .075, z), (TX + .055, BY + .018, z)], .017, 14)
for z in (F0 + .075,):
    c.box('bisagra', 'chasis', (TX + .055, BY - .035, z), (.05, .05, .10), .010, cells=1)
    c.rod('bisagra', 'cromo', [(TX + .075, BY - .085, z), (TX + .075, BY + .018, z)], .014, 14)
# chains from the posts to the foot of the gate
for k in range(15):
    z = 2.16 - k * .052
    turn = np.eye(3) if k % 2 else np.array([[0, -1, 0], [1, 0, 0], [0, 0, 1.]])
    ang = np.linspace(0, 2 * np.pi, 13)
    c.rod('cadena', 'cromo', np.array([TX + .062, BY - .032, z]) + np.c_[.013 * np.cos(ang), 0 * ang, .032 * np.sin(ang)] @ turn.T, .0045, 5)

# ---- chassis, hoist, axles and springs
slab('bajos', 'chasis', -.60, 4.42, .385, .455, .78, 1.00, .004)
slab('bajos', 'chasis', B0 - .02, 4.55, .40, .48, 1.02, F0 + .01, .004)
for x in (2.1, 2.7, 3.3, 3.9, 4.45):
    slab('bajos', 'chasis', x - .035, x + .035, -BY + .06, BY - .06, F0 - .075, F0 + .01, .004, False)
for x in (-.55, 1.0, 2.0, 2.9, 4.40):
    slab('bajos', 'chasis', x - .04, x + .04, -.40, .40, .80, .98, .004, False)
c.box('bajos', 'chasis', (.10, 0, .80), (1.25, .62, .34), .08, cells=1, mirror=False)
c.box('bajos', 'chasis', (.95, 0, .82), (1.35, 1.75, .05), 0, cells=1, mirror=False)
c.lathe('gato', 'cromo', [(0, .02), (.050, .03), (.050, .80), (0, .81)], (2.25, 0, .93), 24, axis=0)
c.lathe('gato', 'chasis', [(0, -.10), (.095, -.08), (.095, .30), (.055, .33)], (2.05, 0, .93), 24, axis=0)
for x in (0, WB):
    c.rod('eje', 'chasis', [(x, -.86, R), (x, .86, R)], .062, 14, False)
    leaf = np.c_[np.linspace(x - .62, x + .62, 15), np.full(15, .50), .66 + .13 * np.linspace(-1, 1, 15) ** 2]
    for k in range(4):
        q = leaf[k:15 - k] - [0, 0, .018 * k]
        c.sweep('ballesta', 'chasis', q, [(-.038, -.008), (.038, -.008), (.038, .008), (-.038, .008)])
c.lathe('eje', 'chasis', [(0, -.23), (.14, -.19), (.21, -.05), (.21, .05), (.14, .17), (0, .21)], (WB, 0, R), 28, axis=0)
c.rod('eje', 'chasis', [(.75, 0, .80), (WB - .2, 0, .56)], .050, 12, False)
# air tanks and the battery box under the frame
c.lathe('tanque aire', 'cromo', [(0, 0), (.10, .02), (.115, .05), (.115, .55), (.10, .58), (0, .60)], (1.92, .62, .84), 28, axis=0)
c.lathe('tanque aire', 'cromo', [(0, 0), (.10, .02), (.115, .05), (.115, .55), (.10, .58), (0, .60)], (1.92, -.62, .84), 28, axis=0)

# ---- bright quarter guards before the rear wheels, flaps behind them
a = np.linspace(np.pi * .98, np.pi * .60, 14)
g = np.stack([np.c_[WB + .600 * np.cos(a), np.full(14, y), R + .600 * np.sin(a)] for y in np.linspace(.62, 1.135, 5)])
c.sheet('guardabarro tras', 'cromo', g, (-1, 0, 1))
c.sheet('guardabarro tras', 'negro', g - [0, 0, .004], (1, 0, -1))
c.rod('guardabarro tras', 'cromo', g[-1], .008, 8)
slab('faldilla', 'negro', 4.215, 4.228, .58, 1.130, .27, 1.15, .003)
slab('faldilla', 'cromo', 4.227, 4.234, .60, 1.110, .29, .36, .003)
slab('faldilla', 'chasis', 4.18, 4.24, .45, 1.130, 1.10, 1.15, .004)

# ---- tail: a bar with round lamps and the plate
slab('barra', 'cromo', 4.46, 4.52, -.92, .92, .800, .955, .012, False)
slab('barra', 'chasis', 4.40, 4.47, -.46, .46, .74, 1.02, .006, False)
for y, mat in ((.86, 'stop'), (.725, 'stop'), (.590, 'direccional'), (.455, 'reversa')):
    c.lathe('cola', 'cromo', [(.058, 0), (.058, .012), (.050, .017), (.047, .008)], (4.52, y, .878), 28, axis=0, mirror=True)
    c.lathe('cola', mat, [(0, .024), (.026, .021), (.048, .010)], (4.52, y, .878), 28, axis=0, mirror=True)
for y in (.10, .22):
    c.box('cola', 'cromo', (4.63, y, 1.215), (.02, .10, .035), .004, cells=1)
    c.box('cola', 'stop', (4.641, y, 1.215), (.014, .082, .022), .005, cells=1)
c.lathe('enganche', 'chasis', [(.0, -.02), (.05, -.02), (.05, .10), (.03, .13), (0, .13)], (4.46, 0, .72), 20, axis=0)

# ---- wheels: 10.00-20 tyres on polished discs with ten hand holes
for x0 in (0, WB):
    at = (x0, TRACK, R)
    tyre = [(.262, -.100), (.285, -.118), (.340, -.131), (.400, -.128), (.450, -.116), (.485, -.103), (.499, -.090)]
    for g in (-.060, -.020, .020, .060):
        tyre += [(R, g - .014), (.489, g - .007), (.489, g + .007), (R, g + .014)]
    tyre += [(.499, .090), (.485, .103), (.450, .116), (.400, .128), (.340, .131), (.285, .118), (.262, .100)]
    c.lathe('rueda', 'llanta', tyre, at, 72, 32, mirror=True)
    # blocks along the shoulder
    for i in range(48):
        a = i * np.pi / 24
        turn = np.array([[np.cos(a), 0, -np.sin(a)], [0, 1, 0], [np.sin(a), 0, np.cos(a)]])
        for y in (-.106, .106):
            c.box('rueda', 'llanta', np.array(at) + [np.cos(a) * .484, y, np.sin(a) * .484], (.034, .030, .036), 0, turn, 1)
    c.lathe('rueda', 'rin', [(.262, -.100), (.250, -.06), (.246, .03), (.250, .080), (.262, .104), (.279, .112), (.284, .104)], at, 72, 40, mirror=True)
    c.lathe('rueda', 'rin', [(.248, .030), (.232, .052), (.210, .070), (.170, .080), (.140, .074)], at, 72, 40, mirror=True)
    c.lathe('rueda', 'cromo', [(.140, .070), (.132, .098), (.100, .108), (.094, .140), (.074, .154), (0, .158)], at, 40, 32, mirror=True)
    for i in range(10):
        a = i * np.pi / 5
        c.lathe('rueda', 'hueco', [(0, .0025), (.023, .002), (.024, -.004)], np.array(at) + [np.cos(a) * .199, .0745, np.sin(a) * .199], 18, mirror=True)
        a += np.pi / 10
        c.lathe('rueda', 'cromo', [(0, .040), (.010, .038), (.014, .022), (.016, 0)], np.array(at) + [np.cos(a) * .152, .076, np.sin(a) * .152], 8, mirror=True)
    c.lathe('rueda', 'freno', [(0, -.12), (.215, -.12), (.220, .0)], at, 36, mirror=True)

colours = {m: dict(rgb=(128, 128, 128)) for _, m in c.pieces}
for m, rgb in dict(pintura=(236, 235, 230), cromo=(200, 202, 206), llanta=(30, 30, 32), madera=(150, 104, 62), negro=(20, 20, 22)).items():
    colours[m] = dict(rgb=rgb)
c.save(sys.argv[1], colours)
print(sum(c.count().values()), 'triangles')
print({k: v for k, v in c.count().items() if v > 4000})
