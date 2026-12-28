"""Renault 18 sedan, second series, as assembled in Envigado by Sofasa.

usage: python3 r18.py salida.glb

Overall sizes are the workshop manual's: 4394 long, 2438 between axles, 1689
wide, 1405 high, tracks 1420 and 1356. Points taken from the four-view drawing
are in its enlarged pixels: X() and Z() turn them into metres. The grey bumpers,
wide side strips, wheel covers and boot spoiler follow Juan's photographs.
"""
import sys

import numpy as np

from malla import Car, along, arch, curve, line, rounded, spline, unit
import detalles as D
from r18_cabina import cabin

BASE = 2.438
WIDE = .8445


def X(p):
    x = (np.asarray(p, float) - 397) * BASE / 993
    return np.where(x < 0, x * 1.008, np.where(x > BASE, BASE + (x - BASE) * 1.015, x))


def Z(p):
    return (596 - np.asarray(p, float)) * 1.403 / 548


def pts(*p):
    p = np.array(p, float)
    return np.c_[X(p[:, 0]), Z(p[:, 1])]


# ---- the surfaces
section = curve((.18, .775), (.24, .787), (.32, .81), (.42, .834), (.52, WIDE), (.62, .8425), (.72, .834), (.79, .817), (.84, .793), (.88, .768), (.905, .752), (1.1, .668), (1.25, .604), (1.335, .564), (1.40, .53))
plan = curve(*[(X(a), 2.467e-3 * (370 - b)) for a, b in ((60, 100), (150, 74), (200, 61), (300, 50), (400, 41), (500, 34), (600, 29.5), (720, 27.6), (980, 27.6), (1200, 27.6), (1350, 31), (1500, 41), (1650, 55), (1730, 66), (1790, 80))])


step = lambda t: np.clip(t, 0, 1) ** 2 * (3 - 2 * np.clip(t, 0, 1))
SWELL = ((0, .318, .345, .010, .065), (BASE, .282, .322, .010, .060))


def side(x, z):
    """The flank, with a rounded lip that stands out round each arch."""
    out = 0
    for x0, a, b, high, wide in SWELL:
        r = (np.abs((x - x0) / a) ** 2.2 + np.abs(np.maximum(z - .292, 0) / b) ** 2.2) ** (1 / 2.2)
        out = np.maximum(out, high * (1 - step(((r - 1) * b - .016) / (wide - .016))))
    return np.stack([x, section(z) - (WIDE - plan(x)) + out * step((z - .20) / .14), z], -1)


bow = curve((0, 0), (.2, 3), (.395, 14), (.55, 30), (.63, 42), (.70, 65), (.74, 92), (.80, 150))
lean = curve((.2, 125), (.258, 100), (.33, 68), (.404, 46), (.45, 41), (.555, 41), (.66, 52), (.75, 62), (.80, 68))
k = BASE / 993


def nose(y, z):
    return np.stack([X(lean(z)) + bow(abs(y)) * k, y, z], -1)


hood_mid = curve(*[(X(a), Z(b)) for a, b in ((55, 293), (66, 289), (140, 274), (300, 253), (420, 241), (525, 229), (610, 218))])
hood_gap = curve(*[(X(a), Z(b)) for a, b in ((100, 311), (130, 303), (300, 285), (420, 275), (540, 264), (605, 256), (640, 252))])


def hood(x, y):
    ye = side(x, hood_gap(x))[..., 1] - .012
    lo, hi = hood_gap(x) + .022, hood_mid(x)
    w = .36 + .15 * step((x + .7) / 1.1)
    power = .008 * (step((w - np.abs(y)) / .05) - .6) * step((x + .66) / .2) * step((X(500) - x) / .1)
    return np.stack([x, y, hi - (hi - lo) * np.abs(y / ye) ** 2.3 + power], -1)


roof_mid = curve(*[(X(a), z) for a, z in ((740, 1.352), (765, 1.371), (830, 1.392), (930, 1.401), (1040, 1.405), (1150, 1.403), (1260, 1.394), (1320, 1.379), (1350, 1.366))])
rail = curve(*[(X(a), Z(b)) for a, b in ((770, 73), (800, 66), (900, 63), (1050, 62), (1200, 64), (1280, 69), (1330, 78))])


def roof(x, y):
    ye = side(x, rail(x))[..., 1] - .02
    lo, hi = rail(x) + .012, roof_mid(x)
    return np.stack([x, y, hi - (hi - lo) * np.abs(y / ye) ** 2.4], -1)


deck_mid = curve(*[(X(a), Z(b)) for a, b in ((1530, 206), (1545, 208), (1620, 219), (1700, 235), (1745, 252), (1764, 268), (1775, 290))])
deck_gap = curve(*[(X(a), Z(b)) for a, b in ((1480, 219), (1497, 222), (1600, 239), (1700, 256), (1735, 268), (1757, 285), (1770, 300))])


def deck(x, y):
    ye = side(x, deck_gap(x))[..., 1] - .012
    lo, hi = np.minimum(deck_gap(x) + .018, deck_mid(x) - .001), deck_mid(x)
    return np.stack([x, y, hi - (hi - lo) * np.abs(y / ye) ** 3], -1)


tail_bow = curve((0, 0), (.45, -6), (.60, -14), (.68, -26), (.72, -42), (.76, -70))
tail_line = curve((.30, 1722), (.35, 1737), (.42, 1764), (.52, 1772), (.70, 1773), (.80, 1767), (.86, 1758))


def tail(y, z):
    return np.stack([X(tail_line(z) + tail_bow(abs(y))), y, z], -1)


def glass(bottom, top, swell):
    """Curved pane between two arcs. s runs from the middle to the edge."""
    (b0, b1, bz0, bz1, bw), (t0, t1, tz0, tz1, tw) = bottom, top

    def f(s, t):
        q = np.abs(s) ** 2.1
        b = np.stack([X(b0 + (b1 - b0) * q), s * bw, bz0 + (bz1 - bz0) * q], -1)
        a = np.stack([X(t0 + (t1 - t0) * q), s * tw, tz0 + (tz1 - tz0) * q], -1)
        t = np.asarray(t, float)[..., None]
        return b + (a - b) * t + np.array(swell) * (4 * t * (1 - t))
    return f


screen = glass((527, 603, .957, .935, .700), (756, 777, 1.363, 1.341, .512), (-.006, 0, .008))
back = glass((1545, 1490, .990, .968, .668), (1338, 1331, 1.368, 1.346, .535), (.006, 0, .008))

# ---- outlines
c = Car()
fl = lambda f, u, v: f(np.array([float(u)]), np.array([float(v)]))[0]
S = .03
xf = X(np.array([397]))[0]


def corner(yb, front):
    """Edge between the flank and the nose or the tail."""
    z = np.linspace(yb[0][0], yb[-1][0], 26)
    y = curve(*yb)(z)
    return y, z


ny, nz = corner(((.258, .725), (.40, .772), (.52, .768), (.558, .752), (.65, .727), (.749, .695)), True)
nose_edge = nose(ny, nz)
fx = nose_edge[:, 0] + .014
front_side = np.c_[fx, nz]
ty, tz = corner(((.335, .705), (.42, .722), (.52, .722), (.612, .712), (.70, .70), (.795, .672)), False)
tail_edge = tail(ty, tz)
rear_side = np.c_[tail_edge[:, 0] - .014, tz]

hx = np.linspace(front_side[-1, 0], X(612), 45)
hood_side = np.c_[hx, hood_gap(hx)]
pillar_a = spline(np.r_[[hood_side[-1]], pts((640, 238), (700, 175), (770, 101), (790, 80), (806, 70.5))], S)
gx = np.linspace(pillar_a[-1, 0], X(1300), 40)
gutter = np.c_[gx, rail(gx)]
gutter[0] = pillar_a[-1]
pillar_c = spline(np.r_[[gutter[-1]], pts((1335, 82), (1352, 95), (1400, 143), (1455, 194), (1480, 213), (1500, 222.5))], S)
dx = np.linspace(pillar_c[-1, 0], rear_side[-1, 0], 24)
deck_side = np.c_[dx, deck_gap(dx)]
deck_side[0], deck_side[-1] = pillar_c[-1], rear_side[-1]

FA, RA = arch(0, .292, .318, .345), arch(BASE, .292, .282, .322)
bottom = np.r_[[[front_side[0, 0], front_side[0, 1]]], pts((262, 497)), [[FA[0, 0], .245]], FA, [[FA[-1, 0], .212]], pts((900, 511)), [[RA[0, 0], .232]], RA, [[RA[-1, 0], .28]], pts((1535, 490)), [rear_side[0]]]
outline = np.r_[bottom[:-1], rear_side, deck_side[::-1][1:], pillar_c[::-1][1:], gutter[::-1][1:], pillar_a[::-1][1:], hood_side[::-1][1:], front_side[::-1][1:-1]]

# ---- flanks
win_f = rounded(pts((652, 246), (806, 92), (999, 89), (974, 244)), [.02, .05, .012, .012])
win_r = rounded(pts((1021, 243), (1038, 90), (1243, 91), (1352, 207), (1337, 241)), [.012, .012, .06, .05, .03])
trim_f = rounded(pts((634, 254), (799, 84), (1008, 81), (983, 252)), [.02, .06, .015, .012])
trim_r = rounded(pts((1010, 252), (1029, 81.5), (1249, 83), (1364, 204), (1346, 249)), [.012, .015, .07, .06, .035])
quarter = line(pts((1241, 70), (1232, 260)), .022)
from shapely.geometry import Polygon
WF, WR = Polygon(win_f), Polygon(win_r)
G = .0045
door_f = np.r_[pts((640, 249), (612, 257), (602, 290), (592, 350), (591, 400), (597, 455), (612, 471), (700, 471), (980, 469))]
door_mid = pts((1011, 78), (992, 250), (985, 330), (984, 400), (986, 469))
door_r = np.r_[pts((986, 469), (1236, 466)), spline([[X(1236), Z(466)], [RA[1, 0] - .052, .37], [RA[3, 0] - .040, .52], [RA[6, 0] - .030, .625], [X(1326), .70], [X(1342), .80]], .03)[1:], pts((1346, 262), (1348, 246), (1378, 236), (1389, 218), (1386, 204), (1290, 92), (1272, 81), (1246, 76), (1011, 74))]
top_f = pts((1011, 74), (800, 77), (790, 82), (628, 250), (612, 257))
strip_z = lambda a: Z(404 - (a - 520) * .0105)


def strip(a, b, h=.052):
    x = np.array([a, b], float)
    lo, hi = strip_z(x) - h / 2, strip_z(x) + h / 2
    return np.array([[X(a), lo[0]], [X(b), lo[1]], [X(b), hi[1]], [X(a), hi[0]]])


handle = lambda a, z: rounded(np.array([[X(a), z - .038], [X(a) + .15, z - .038], [X(a) + .15, z + .038], [X(a), z + .038]]), .02)
gaps = [door_f, door_mid, door_r, top_f]
flank = [dict(at=line(g, G), mat='hueco', depth=.012, wall='hueco') for g in gaps]
flank += [dict(at=line(hood_side[2:] - [0, .003], .006), mat='hueco', depth=.01, wall='hueco')]
flank += [dict(at=t, mat='negro', depth=.004, wall='negro') for t in (trim_f, trim_r)]
flank += [dict(at=WF, mat=None, wall='negro', deep=.012), dict(at=WR.difference(quarter), mat=None, wall='negro', deep=.012)]
flank += [dict(at=handle(917, .787), mat='pintura', depth=.018, wall='pintura'), dict(at=handle(1252, .797), mat='pintura', depth=.018, wall='pintura')]
VAL = .415
flank += [dict(at=[(-1, .1), (-.30, .1), (-.30, VAL), (-1, VAL)], mat='grafito')]
folds = []
for x0, a, b, _, wide in SWELL:
    for t in (0, .33, .66, 1):
        d = 1 + (.016 + (wide - .016) * t) / b
        q = arch(x0, .292, a * d, b * d, 37)
        folds.append(np.r_[[[q[0, 0], .2]], q, [[q[-1, 0], .2]]])
c.panel('flanco', 'pintura', side, outline, flank, S, folds=folds)
c.panel('vidrio puerta', 'vidrio', side, WF.buffer(.004), step=.06, offset=-.010)
c.panel('vidrio puerta', 'vidrio', side, WR.buffer(.004), step=.06, offset=-.010)

# wide grey side strips with a groove along the middle
TALL = .076
ridge = curve((-TALL / 2, .002), (-TALL / 2 + .006, .010), (-TALL / 2 + .014, .012), (-.006, .0125), (-.003, .008), (.003, .008), (.006, .0125), (TALL / 2 - .014, .012), (TALL / 2 - .006, .010), (TALL / 2, .002))
px = lambda x: 397 + np.asarray(x) * 993 / BASE
band = lambda x, z: side(x, z) + np.stack([0 * x, ridge(z - strip_z(px(x))), 0 * x], -1)
for a, b in ((524, 588), (595, 981), (989, 1262), (1512, 1690)):
    q = strip(a, b, TALL)
    ends = np.array([X(a) - .01, X(b) + .01])
    rows = [np.c_[ends, strip_z(px(ends)) + h] for h in (-TALL / 2 + .006, -TALL / 2 + .014, -.006, -.003, .003, .006, TALL / 2 - .014, TALL / 2 - .006)]
    c.panel('moldura', 'grafito', band, q, [dict(at=q, mat='grafito', depth=0, wall='grafito', deep=.016)], .06, folds=rows)
# bright strip along the sill
sill = np.c_[np.linspace(FA[-1, 0] + .02, RA[0, 0] - .02, 40), np.linspace(.222, .240, 40)]
sp = side(*sill.T)
c.sweep('zocalo', 'cromo', sp + [0, .003, .004], [(-.005, -.007), (.005, -.007), (.005, .007), (-.005, .007)])
# door handles: black paddles over body-coloured cups
for a, z in ((917, .787), (1252, .797)):
    x = X(a) + .075
    y = side(x, z)[1]
    c.box('manija', 'negro', (x, y + .002, z + .016), (.138, .024, .040), .007)
lock = side(X(956), .727)
c.lathe('cerradura', 'cromo', [(0, .004), (.009, .004), (.011, 0), (.011, -.004)], lock, 14, mirror=True)

# ---- arch lips and wheel wells
for A, x0 in ((FA, 0), (RA, BASE)):
    e = side(A[:, 0], A[:, 1])
    inner = e.copy()
    inner[:, 1] -= .026
    c.sheet('labio', 'pintura', [e, inner], None)
    deep = e.copy()
    deep[:, 1] = .575 if x0 else .56
    w = inner.copy()
    c.sheet('guardabarro', 'chasis', [w, deep], None)
    d = np.array([[x0, deep[0, 1], .25]]) + 0 * deep
    d[:, 0], d[:, 2] = deep[:, 0] * .0 + x0, .2
    c.sheet('guardabarro', 'chasis', [deep, d], None)

# ---- nose
lamp_z = (.562, .738)
yy = np.linspace(0, 1, 30)
hood_front_y = np.linspace(0, ny[-1], 30)
nose_top = np.c_[hood_front_y, np.full(30, nz[-1])]
nose_poly = np.r_[[[0, nz[0]]], np.c_[ny, nz], nose_top[::-1][1:]]
grille = np.array([[0, .555], [.405, .555], [.405, .742], [0, .742]])
lamp = rounded(np.array([[.412, .560], [.640, .560], [.617, .739], [.412, .739]]), [.008, .01, .01, .008])
blink = rounded(np.array([[.646, .560], [.752, .560], [.701, .739], [.623, .739]]), [.008, .012, .012, .008])
c.panel('frente', 'pintura', nose, nose_poly, [
    dict(at=grille, mat='negro', depth=.045, wall='negro'),
    dict(at=lamp, mat=None, wall='negro', deep=.012),
    dict(at=blink, mat='reversa', depth=.001, wall='negro'),
    dict(at=rounded([(.650, .565), (.737, .565), (.695, .734), (.628, .734)], .008), mat='direccional', depth=.0004, wall='direccional'),
    dict(at=[(0, .2), (.9, .2), (.9, VAL), (0, VAL)], mat='grafito')], S, out=(-1, 0, 0))
c.panel('farola', 'lente', nose, Polygon(lamp).buffer(-.001), step=.04, out=(-1, 0, 0), offset=-.001)
# round reflector and bulb behind a lightly fluted glass
c.panel('frente', 'faro', lambda y, z: nose(y, z) + [.052, 0, 0], Polygon(lamp).buffer(.001), step=.05, out=(-1, 0, 0))
e = np.array(Polygon(lamp).exterior.coords)
c.sheet('frente', 'reversa', [nose(*e.T) + [.010, 0, 0], nose(*e.T) + [.053, 0, 0]], None)
o = nose(np.array([.518]), np.array([.649]))[0]
c.lathe('frente', 'faro', [(0, .050), (.022, .049), (.045, .043), (.064, .032), (.078, .014)], o, 36, 60, mirror=True, axis=0)
c.lathe('frente', 'cromo', [(.078, .014), (.081, .010), (.084, .014), (.084, .050)], o, 36, 60, mirror=True, axis=0)
c.lathe('frente', 'cromo', [(0, .010), (.010, .012), (.014, .018), (.014, .050)], o, 14, 40, mirror=True, axis=0)
for y in np.linspace(.432, .612, 13):
    z = np.array([.572, .65, .728])
    c.sheet('frente', 'lente', [nose(np.full(3, y - .0022), z) + [.0035, 0, 0], nose(np.full(3, y), z) + [.0008, 0, 0], nose(np.full(3, y + .0022), z) + [.0035, 0, 0]], (-1, 0, 0))
for z in np.linspace(.568, .730, 9):
    y = np.linspace(0, .402, 14)
    p = nose(y, np.full(14, z))
    c.sweep('persiana', 'negro', p + [.014, 0, 0], [(-.012, -.0045), (.012, -.0045), (.012, .0045), (-.012, .0045)], caps=False)
for y0 in (.2, .395):
    z = np.linspace(.557, .740, 8)
    c.sweep('persiana', 'negro', nose(np.full(8, y0), z) + [.012, 0, 0], [(-.004, -.01), (.004, -.01), (.004, .01), (-.004, .01)], up=(1, 0, 0), caps=False)


def diamond(x, z, h, out):
    """The maker's mark: a folded ribbon around a rhombus."""
    w = h * .77
    for s in (-1, 1):
        a, b, t = np.array([0, h / 2]), np.array([w / 2, 0]), .22 * h
        ring = np.array([[0, h / 2], [w / 2, 0], [0, -h / 2], [0, -h / 2 + t * 1.25], [w / 2 - t * .95, 0], [0, h / 2 - t * 1.25]])
        n = len(ring)
        front = np.c_[np.full(n, x + out * .006), ring[:, 0] * s, z + ring[:, 1]]
        rear = front.copy()
        rear[:, 0] = x
        f = [[0, 1, 5], [1, 4, 5], [1, 2, 4], [2, 3, 4]]
        i = np.arange(n)
        j = (i + 1) % n
        walls = np.r_[np.c_[i, j, j + n], np.c_[i, j + n, i + n]]
        c.solid('rombo', 'cromo', np.r_[front, rear], np.r_[f, walls], 30, False)


diamond(nose(0., .650)[0] + .002, .650, .092, -1)

# ---- hood and cowl
zs = np.linspace(0, 1, 24)
base = screen(zs, np.zeros(24))
hy = side(hx, hood_gap(hx))[:, 1] - .012
hood_edge = np.c_[hx, hy]
fy = np.linspace(0, hood_edge[0, 1], 30)
front_x = nose(fy, np.full(30, .775))[:, 0] + .004
hood_front = np.c_[front_x, fy]
hood_edge[0] = hood_front[-1]
cowl = np.c_[base[:, 0] - .016 - .012 * zs, base[:, 1] * 1.0]
cowl[-1] = [hood_edge[-1, 0] - .001, cowl[-1, 1]]
hood_poly = np.r_[hood_front, hood_edge[1:], cowl[::-1]]
hy2 = np.linspace(0, .775, 20)
rear_gap = np.c_[X(500 + 40 * (hy2 / .757) ** 2), hy2]
vents = [np.array([[X(507 + 30 * (a / .757) ** 2), a], [X(507 + 30 * (b / .757) ** 2), b], [X(523 + 30 * (b / .757) ** 2), b], [X(523 + 30 * (a / .757) ** 2), a]]) for a, b in ((.10, .30), (.32, .52))]
c.panel('capo', 'pintura', hood, hood_poly, [dict(at=line(rear_gap, .006), mat='hueco', depth=.012, wall='hueco')] + [dict(at=v, mat='negro', depth=.006, wall='negro') for v in vents], S, out=(0, 0, 1))
F = c.frame
a, na = F(hood, hood_edge, (0, 0, 1))
b, nb = F(side, hood_side, (0, 1, 0))
HS = c.blend('capo', 'pintura', a, na, b, nb, 4, .9)
a, na = F(hood, hood_front, (0, 0, 1))
b, nb = F(nose, nose_top, (-1, 0, 0))
HN = c.blend('capo', 'pintura', a, na, b, nb, 5, 1.)
n = np.argmin(np.abs(nz - VAL))
for i, mat in ((slice(0, n + 1), 'grafito'), (slice(n, None), 'pintura')):
    NS = c.blend('frente', mat, *F(nose, np.c_[ny, nz][i], (-1, 0, 0)), *F(side, front_side[i], (0, 1, 0)), 4, 1.)

c.corner('frente', 'pintura', HS[:, 0], NS[:, -1], HN[:, -1], (-1, 1, 1))

# ---- screens, their rubbers and the pillars round them


ps = c.pane('parabrisas', screen, (-1, 0, 1))
pb = c.pane('panoramico', back, (1, 0, 1))
# cowl to screen
HP = c.blend('capo', 'pintura', *F(hood, along(cowl, count=26), (0, 0, 1)), *F(screen, ps['low'], (-1, 0, 1)), 3, .6)
# windscreen pillars
PS = c.blend('paral', 'pintura', *F(screen, ps['edge'], (-1, 0, 1)), *F(side, along(pillar_a, count=30), (0, 1, 0)), 5, 1.)
# roof
rs = np.linspace(0, 1, 26)
hx1 = screen(rs, np.ones(26))
roof_front = np.c_[hx1[:, 0] + .022, hx1[:, 1] * 1.015]
bx1 = back(rs, np.ones(26))
roof_rear = np.c_[bx1[:, 0] - .022, bx1[:, 1] * 1.0]
rx = np.linspace(roof_front[-1, 0], roof_rear[-1, 0], 40)
rail_y = side(rx, rail(rx))[:, 1] - .02
roof_side = np.c_[rx, rail_y]
roof_side[0], roof_side[-1] = roof_front[-1], roof_rear[-1]
drip = np.c_[rx, rail_y - .014]
c.panel('techo', 'pintura', roof, np.r_[roof_front, roof_side[1:], roof_rear[::-1][1:]], [dict(at=line(drip[2:-2], .016), mat='negro', depth=-.004, wall='negro')], .06, out=(0, 0, 1))
side_top = along(np.r_[pillar_a[-1:], gutter[1:]], count=40)
RS = c.blend('techo', 'pintura', *F(roof, along(roof_side, count=40), (0, 0, 1)), *F(side, side_top, (0, 1, 0)), 4, 1.)
PR = c.blend('techo', 'pintura', *F(screen, ps['high'], (-1, 0, 1)), *F(roof, roof_front, (0, 0, 1)), 4, 1.)
BR = c.blend('techo', 'pintura', *F(back, pb['high'], (1, 0, 1)), *F(roof, roof_rear, (0, 0, 1)), 4, 1.)
BS = c.blend('paral', 'pintura', *F(back, pb['edge'][::-1], (1, 0, 1)), *F(side, along(pillar_c, count=30), (0, 1, 0)), 5, 1.)

# ---- deck and tail
dy = side(dx, deck_gap(dx))[:, 1] - .012
low = back(rs, np.zeros(26))
deck_front = np.c_[low[:, 0] + .016 + .004 * rs, low[:, 1] * 1.0]
tail_top_y = np.linspace(0, ty[-1], 26)
deck_rear = np.c_[tail(tail_top_y, np.full(26, .815))[:, 0] - .006, tail_top_y]
deck_edge = np.c_[dx, dy]
keep = deck_edge[:, 0] < deck_rear[-1, 0] - .01
deck_edge = np.r_[deck_front[-1:], deck_edge[1:][keep[1:]], deck_rear[-1:]]
lid = np.r_[[[deck_front[0, 0] + .03, 0]], np.c_[low[:21, 0] + .030, low[:21, 1]], [[X(1535), .632], [X(1720), .588], [X(1790), .575]]]
c.panel('baul', 'pintura', deck, np.r_[deck_front, deck_edge[1:], deck_rear[::-1][1:]], [dict(at=line(lid, .005), mat='hueco', depth=.012, wall='hueco')], S, out=(0, 0, 1))
DS = c.blend('baul', 'pintura', *F(deck, along(deck_edge, count=30), (0, 0, 1)), *F(side, along(deck_side, count=30), (0, 1, 0)), 4, 1.)
BD = c.blend('baul', 'pintura', *F(back, pb['low'], (1, 0, 1)), *F(deck, deck_front, (0, 0, 1)), 3, .6)
tail_top = np.c_[tail_top_y, np.full(26, tz[-1])]
DT = c.blend('cola', 'pintura', *F(deck, deck_rear, (0, 0, 1)), *F(tail, tail_top, (1, 0, 0)), 5, 1.)
TS = c.blend('cola', 'pintura', *F(tail, np.c_[ty, tz], (1, 0, 0)), *F(side, rear_side, (0, 1, 0)), 4, 1.)
c.corner('cola', 'pintura', DS[:, -1], TS[:, -1], DT[:, -1], (1, 1, 1))
c.corner('techo', 'pintura', PS[:, -1], RS[:, 0], PR[:, -1], (-1, 1, 1))
c.corner('techo', 'pintura', BS[:, 0], RS[:, -1], BR[:, -1], (1, 1, 1))
c.corner('capo', 'pintura', HS[:, -1], PS[:, 0], HP[:, -1], (-1, 1, 1))
c.corner('baul', 'pintura', BS[:, -1], DS[:, 0], BD[:, -1], (1, 1, 1))
o_lamp = np.array([[.366, .618], [.714, .618], [.693, .788], [.366, .788]])
cell = lambda y0, y1, z0, z1: np.array([[y0, z0], [y1 + (.0 if y1 < .69 else (.70 - z0) * .10), z0], [y1 + (.0 if y1 < .69 else (.70 - z1) * .10), z1], [y0, z1]])
rear_cuts = [dict(at=line([[-.1, .600], [.366, .600], [.366, .62]], .005), mat='hueco', depth=.012, wall='hueco'),
             dict(at=[(0, .618), (.366, .618), (.366, .788), (0, .788)], mat='negro', depth=.010, wall='negro'),
             dict(at=o_lamp, mat='negro', depth=.006, wall='negro'),
             dict(at=cell(.372, .70, .624, .698), mat='stop', depth=.001, wall='negro'),
             dict(at=cell(.372, .468, .704, .782), mat='stop', depth=.001, wall='negro'),
             dict(at=cell(.473, .592, .704, .782), mat='reversa', depth=.001, wall='negro'),
             dict(at=cell(.597, .695, .704, .782), mat='direccional', depth=.001, wall='negro')]
c.panel('cola', 'pintura', tail, np.r_[[[0, tz[0]]], np.c_[ty, tz], tail_top[::-1][1:]], rear_cuts, S, out=(1, 0, 0))

for a, b, z0, z1, m, count in ((.378, .690, .628, .694, 'stop', 4), (.378, .462, .708, .778, 'stop', 4), (.479, .586, .708, .778, 'reversa', 4), (.603, .688, .708, .778, 'direccional', 4)):
    D.ribs(c, 'cola', m, tail, a, b, z0, z1, count)
D.heater(c, back)
D.nozzles(c, hood, X(470), .23)

# ---- boot spoiler: a grey lip across the lid that turns down behind the lamps


def lid_section(y):
    t = tail(np.array([y]), np.array([.80]))[0, 0]
    a = t - .085
    z = deck(np.array([a]), np.array([y]))[0, 2]
    return [(a, y, z - .002), (a + .012, y, z + .007), (t + .004, y, z + .024), (t + .020, y, z + .023), (t + .021, y, z + .013), (t + .012, y, z - .040), (t - .012, y, z - .042)]


def leg_section(z):
    yt = float(np.interp(z, tz, ty))
    t, wide = tail(np.array([yt]), np.array([z]))[0, 0], .050 + .035 * step((z - .60) / .18)
    x0 = float(np.interp(z, tz, rear_side[:, 0]))
    s = side(np.array([x0 - wide]), np.array([z]))[0, 1]
    e = side(np.array([x0]), np.array([z]))[0, 1]
    return [(x0 - wide, s - .003, z), (x0 - wide + .006, s + .008, z), (x0 - .006, e + .012, z), (x0 + .012, e + .004, z), (t + .004, yt + .016, z), (t + .014, yt + .002, z), (t - .006, yt - .001, z)]


keys = [lid_section(y) for y in (0, .15, .30, .42, .52, .60, .645)] + [leg_section(z) for z in (.760, .70, .64, .58, .53)]
at = np.array([0, .15, .30, .42, .52, .60, .645, .775, .84, .90, .96, 1.01])
q = np.unique(np.r_[np.linspace(0, .645, 20), np.linspace(.645, .775, 9), np.linspace(.775, 1.01, 10)])
from scipy.interpolate import PchipInterpolator
g = PchipInterpolator(at, np.array(keys, float))(q)
m, n = g.shape[:2]
i = np.arange(m * n).reshape(m, n)
A, B, C_, D = i[:-1, :-1].ravel(), i[1:, :-1].ravel(), i[1:, 1:].ravel(), i[:-1, 1:].ravel()
f = np.r_[np.c_[A, B, C_], np.c_[A, C_, D], [[i[-1, 0], i[-1, j + 1], i[-1, j]] for j in range(1, n - 1)]]
c.solid('spoiler', 'grafito', g.reshape(-1, 3), f, 38)
# name plate, lock
c.panel('letrero', 'negro', tail, rounded([(.455, .795), (.645, .795), (.645, .817), (.455, .817)], .003), step=.03, out=(1, 0, 0), mirror=False, offset=.003)
c.letters('letrero', 'cromo', 'RENAULT 18', fl(tail, .55, .806) + [.0035, 0, 0], .016, fl(tail, .47, .806) - fl(tail, .63, .806), (0, 0, 1))
c.lathe('cerradura', 'cromo', [(0, .006), (.012, .006), (.014, 0), (.014, -.004)], fl(tail, 0, .815), 16, axis=0)

# ---- bumpers


def bumper(f, y1, back_x, z0, h, front):
    """Black rubber band with a bright top, wrapped round the corners."""
    y = np.r_[np.linspace(-y1, y1, 61)]
    p = f(y, np.full(61, z0))
    s = -1 if front else 1
    p[:, 0] += s * (.043 if front else .031)
    tip = p[-1].copy()
    x1 = back_x
    arc = []
    y_out = .802 if front else .772
    for t in np.linspace(0, 1, 8)[1:]:
        q = (1 - t) ** 2 * tip + 2 * t * (1 - t) * np.array([tip[0] - s * .055, y_out, z0]) + t * t * np.array([tip[0] - s * .16, y_out + .012, z0])
        arc.append(q)
    end = np.array([[x1, side(x1, z0)[1] + .012, z0]])
    left = np.r_[np.array(arc), end]
    path = np.r_[(left * [1, -1, 1])[::-1], p, left]
    return path


for f, y1, bx, front in ((nose, .70, X(202), True), (tail, .665, X(1650), False)):
    path = bumper(f, y1, bx, .468 if front else .466, .1, front)
    # sideways is towards the outside at the front, so mirror the outline there
    out = -1 if front else 1
    turn = np.array([out, 1])
    body = np.array([(-.028, -.082), (.026, -.078), (.034, -.056), (.0375, .004), (.0345, .006), (.0345, .030), (.0370, .032), (.034, .046), (.012, .078), (-.028, .080)])
    c.sweep('defensa', 'grafito', path, body * turn, limit=25, mirror=False)
    for z in (.0115, .0245):
        c.sweep('defensa', 'cromo', path, np.array([(.030, z - .0028), (.0368, z - .0028), (.0368, z + .0028), (.030, z + .0028)]) * turn, caps=False, mirror=False)

# ---- underneath
c.solid('piso', 'chasis', [[-.60, .58, .25], [-.33, .66, .235], [-.33, .49, .235], [.33, .49, .22], [.33, .74, .215], [2.14, .74, .235], [2.14, .49, .24], [2.74, .49, .27], [2.74, .66, .29], [3.26, .66, .345],
                            [-.68, 0, .25], [-.33, 0, .235], [.33, 0, .22], [2.14, 0, .24], [2.74, 0, .27], [3.26, 0, .345]],
        [[0, 1, 11], [0, 11, 10], [1, 2, 11], [2, 3, 12], [2, 12, 11], [3, 4, 12], [4, 5, 13], [4, 13, 12], [5, 6, 13], [6, 7, 14], [6, 14, 13], [7, 8, 14], [8, 9, 15], [8, 15, 14]])
c.box('mofle', 'escape', (3.02, .50, .265), (.42, .20, .12), .05, mirror=False)
c.rod('mofle', 'escape', [(2.6, .42, .27), (3.15, .46, .26), (3.37, .47, .262)], .021, 12, mirror=False)

# ---- small parts outside
def wiper(y0, y1):
    z = lambda x, y: hood(np.array([x]), np.array([y]))[0, 2]
    s0, s1 = y0 / .70, y1 / .70
    q = [screen(np.array(s), np.array(t)) + [-.014, 0, .012] for s, t in zip(np.linspace(s0, s1, 7), np.linspace(.085, .13, 7))]
    c.sweep('escobilla', 'negro', q, [(-.004, -.010), (.004, -.010), (.005, .008), (-.005, .008)], mirror=False)
    m = q[3] + np.array([-.012, 0, .012])
    foot = np.array([X(515), (y0 + .02), .955])
    c.rod('escobilla', 'negro', [foot, foot + [.0, 0, .018], (foot + m) / 2 + [-.012, 0, .012], m], .0055, 8, mirror=False)


wiper(.52, .02)
wiper(-.08, -.58)
ant = roof(np.array([X(800)]), np.array([0.]))[0]
c.lathe('antena', 'negro', [(0, .022), (.012, .02), (.02, 0)], ant, 14, axis=2)
c.rod('antena', 'negro', [ant + [0, 0, .015], ant + [.17, 0, .15], ant + [.60, 0, .50]], .0022, 6, mirror=False)
# door mirrors
my = side(X(690), .93)[1]
c.box('espejo ext', 'negro', (X(702), my + .118, .962), (.075, .172, .108), .022)
c.rod('espejo ext', 'negro', [(X(690), my - .01, .905), (X(692), my + .03, .915), (X(700), my + .06, .945)], .014, 10)
c.box('espejo luna', 'espejo', (X(702) + .037, my + .118, .962), (.004, .150, .088), .0015, cells=1)
# fuel flap, right side only, behind the rear door
fuel = Polygon(rounded(pts((1408, 262), (1408, 226), (1465, 232), (1465, 268)), .02))
flap = lambda x, z: side(x, z) * [1, -1, 1]
q = along(np.array(fuel.exterior.coords), step=.012)
c.sweep('moldura gasolina', 'hueco', flap(*q.T), [(-.0018, -.001), (.0018, -.001), (.0018, .0012), (-.0018, .0012)], up=(0, -1, .1), caps=False, mirror=False)

# ---- wheel, 155 SR 13 under a full cover with twenty slots
def wheel(x0, y0):
    R = .287
    w = .0775
    at = (x0, y0, R)
    tyre = [(.166, -.058), (.172, -.068), (.200, -.079), (.235, -.081), (.262, -.076), (.279, -.066), (.2855, -.052)]
    for g in (-.030, 0, .030):
        tyre += [(R, g - .006), (.281, g - .004), (.281, g + .004), (R, g + .006)]
    tyre += [(.2855, .052), (.279, .066), (.262, .076), (.235, .081), (.200, .079), (.172, .068), (.166, .058)]
    c.lathe('rueda', 'llanta', tyre, at, 52, 32, mirror=True)
    rim = [(.166, -.060), (.160, -.066), (.150, -.05), (.138, -.03), (.138, .012), (.147, .030), (.152, .050), (.158, .062), (.168, .068), (.173, .064)]
    c.lathe('rueda', 'rin', rim, at, 48, 40, mirror=True)
    c.lathe('rueda', 'cromo', [(.171, .066), (.168, .072), (.160, .069), (.153, .055)], at, 48, 60, mirror=True)
    # pressed disc with its slots
    prof = curve((0, .050), (.060, .050), (.068, .044), (.076, .044), (.086, .055), (.110, .056), (.132, .051), (.146, .045), (.153, .047), (.158, .056))

    def disc(u, v):
        r = np.hypot(u, v)
        return np.stack([x0 + u, y0 + prof(r), R + v], -1)
    t = np.linspace(0, 2 * np.pi, 61)[:-1]
    slots = []
    for i in range(20):
        a = (i + .5) * np.pi / 10
        q = np.array([[.099, -.082], [.134, -.100], [.134, .100], [.099, .082]])
        slots.append(dict(at=np.c_[q[:, 0] * np.cos(a + q[:, 1]), q[:, 0] * np.sin(a + q[:, 1])], mat='negro', depth=.012, wall='rin'))
    for i in range(4):
        a = np.pi / 4 + i * np.pi / 2
        b = np.linspace(0, 2 * np.pi, 11)[:-1]
        slots.append(dict(at=np.c_[.042 * np.cos(a) + .0095 * np.cos(b), .042 * np.sin(a) + .0095 * np.sin(b)], mat='negro', depth=.010, wall='rin'))
    c.panel('rueda', 'rin', disc, np.c_[np.cos(t), np.sin(t)] * .158, slots, .013)
    c.lathe('rueda', 'freno', [(0, -.012), (.135, -.012), (.135, -.03)], at, 32, mirror=True)


wheel(0, .710)
wheel(BASE, .678)

cabin(c, side, rail, roof, screen, back, X, Z, WF, WR, trim_f, trim_r, quarter)

COLOURS = dict(pintura=dict(rgb=(232, 231, 224), rough=.3), felpa=dict(rgb=(178, 24, 32), rough=1), puntos=dict(rgb=(244, 242, 236), rough=.9), vidrio=dict(rgb=(28, 38, 34), rough=.05, alpha=.3), lente=dict(rgb=(235, 240, 242), rough=.05, alpha=.25),
               negro=dict(rgb=(26, 26, 28), rough=.55), grafito=dict(rgb=(62, 64, 68), rough=.6), hueco=dict(rgb=(8, 8, 9), rough=.9), cromo=dict(rgb=(205, 207, 210), rough=.15, metal=1), faro=dict(rgb=(214, 218, 222), rough=.2, metal=.8),
               stop=dict(rgb=(160, 14, 18), rough=.2), direccional=dict(rgb=(222, 106, 14), rough=.2), reversa=dict(rgb=(226, 226, 222), rough=.2), espejo=dict(rgb=(190, 200, 206), rough=.04, metal=1),
               llanta=dict(rgb=(27, 27, 28), rough=.9), rin=dict(rgb=(178, 181, 185), rough=.32, metal=.7), freno=dict(rgb=(52, 48, 46), rough=.8), chasis=dict(rgb=(22, 22, 23), rough=.95), escape=dict(rgb=(110, 106, 102), rough=.6, metal=.5),
               habano=dict(rgb=(196, 164, 122), rough=.75), habano_claro=dict(rgb=(214, 188, 150), rough=.8), tela=dict(rgb=(188, 142, 92), rough=.95), costura=dict(rgb=(140, 98, 58), rough=.95), alfombra=dict(rgb=(84, 58, 38), rough=1),
               tablero=dict(rgb=(30, 30, 32), rough=.6), pantalla=dict(rgb=(10, 10, 12), rough=.3), techo_int=dict(rgb=(222, 212, 192), rough=.95))
c.save(sys.argv[1], COLOURS)
total = c.count()
print(sum(total.values()), 'triangles')
v = np.concatenate([p[0] for q in c.pieces.values() for p in q])
b = np.concatenate([p[0] for k, q in c.pieces.items() if k[0] not in ('antena', 'espejo ext', 'espejo luna') for p in q])
print('size', np.ptp(b, axis=0).round(3), 'min', b.min(0).round(3), 'max', b.max(0).round(3))
