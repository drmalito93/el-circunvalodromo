"""Cabin of the Sentra B13: a long soft dash with an arched hood over the clocks,
the vents and the radio in a stack that leans towards the driver, and a
two-spoke wheel with a wide pad. The coupé follows photographs of Peñix's car:
a four-spoke wheel, a large rev counter with a shift light by the left pillar
and a turbo pressure gauge in front of the clocks. The smaller parts of the
saloon are an approximation."""
from math import cos, sin

import numpy as np
from scipy.interpolate import PchipInterpolator
from shapely.geometry import Polygon
from shapely.ops import unary_union

from detalles import UP, belt, dome, grab, key, mat, well  # noqa: F401
from malla import along, line, rounded, unit
from mazda323_cabina import _ledge, console, seat
from r18_cabina import scuttle, tilt
from sprint_cabina import cushion, smooth

BASE = 2.430
WHEEL, LEAN = np.array([.865, .350, .828]), .42
FLOOR = .262
# centre, radius: rev counter and turbo pressure, and where the driver's eyes are
TACH, BOOST = ((.715, .585, .992), .062), ((.775, .335, .902), .026)
EYE = np.array([1.230, .350, 1.130])


def cabin(c, side, rail, roof, screen, back, deck, windows, outline, coupe):
    # ---- lining of the roof and pillars
    x = np.linspace(1.065, 2.205, 26)
    s = np.linspace(-1, 1, 25)
    ye = side(x, rail(x))[:, 1] - .030
    p = np.stack([roof(np.full(25, a), s * b) - np.c_[0 * s, 0 * s, .024 + .010 * s ** 8] for a, b in zip(x, ye)])
    c.sheet('cielo', 'techo_int', p, (0, 0, -1), False)
    for f, row, sgn in ((screen, 0, 1), (back, -1, -1)):
        e = f(np.abs(s), np.full(25, .955))
        e[:, 1] *= np.sign(s)
        c.sheet('cielo', 'techo_int', np.stack([e + [.012 * sgn, 0, -.012], (e + p[row]) / 2 + [0, 0, -.010], p[row]]), (0, 0, -1), False)
    upper = Polygon(outline).buffer(0).intersection(Polygon([(.520, .895), (2.64, .895), (2.64, 1.4), (.520, 1.4)])).buffer(-.004)
    c.panel('forro paral', 'techo_int', side, upper, [dict(at=w.buffer(-.004), mat=None, wall='negro', deep=-.022) for w in windows], .05, offset=-.032)
    for f, x0, reach in ((screen, .012, .09), (back, -.012, -.10)):
        t = np.linspace(-.01, 1, 14)
        a = f(np.full(14, .960), t)
        inside = side(np.clip(a[:, 0] + reach, .52, 2.64), a[:, 2])
        c.sheet('forro paral', 'techo_int', [a + [x0, 0, -.012], (a + inside) / 2 + [x0, -.018, -.012], inside - [0, .032, 0]], None)
    # ---- doors: a smooth card with a pull that runs into the armrest
    rows = lambda a, b, top, name, tone: _ledge(c, side, a, b, top, name, tone)
    end = 1.690 if coupe else 1.500
    card = [(.47, .306), (end, .306), (end, .895), (.47, .895)]
    pocket = rounded([(.66, .355), (1.18, .355), (1.18, .470), (.70, .470)], .02)
    c.panel('puerta', 'panel', side, card, [dict(at=pocket, mat='negro', depth=-.020, wall='negro'), dict(at=rounded([(.60, .600), (end - .05, .600), (end - .05, .770), (.66, .770)], .02), mat='tela', depth=-.003, wall='panel'),
            dict(at=line([(.47, .318), (end, .318)], .03), mat='alfombra')], .05, offset=-.058)
    rows(.47, end, .895, 'puerta', 'dash')
    c.panel('puerta', 'negro', side, [(.385, .70), (.355, .60), (.355, .306), (.53, .306), (.53, .895), (.47, .87)], step=.05, offset=-.059)

    def pull(a, wide, z, latch, winder):
        q = along([(a, z - .004), (a + .05, z), (a + wide - .06, z + .012), (a + wide, z + .040)], count=16)
        c.sweep('puerta', 'dash', side(q[:, 0], q[:, 1]) - [0, .090, 0], rounded([(-.030, -.018), (.030, -.026), (.030, .022), (-.030, .016)], .012), limit=60)
        y = side(latch, .80)[1]
        c.box('puerta', 'negro', (latch, y - .062, .815), (.120, .012, .056), .005, cells=1)
        c.box('puerta', 'cromo', (latch + .008, y - .070, .815), (.072, .009, .020), .004, cells=1)
        m = side(winder, .545) - [0, .066, 0]
        c.lathe('puerta', 'negro', [(0, -.024), (.018, -.022), (.022, .010)], m, 18, mirror=True)
        c.sweep('puerta', 'negro', [m - [0, .016, 0], m + [.030, -.024, .040], m + [.058, -.026, .072]], rounded([(-.006, -.010), (.006, -.010), (.006, .010), (-.006, .010)], .004), up=(0, 1, 0))
        c.lathe('puerta', 'negro', [(0, -.050), (.012, -.047), (.0145, -.024), (.010, .002)], m + [.058, -.022, .074], 14, mirror=True)
    pull(.98, .40, .640, .820, .90)
    # ---- behind the front doors: the rear ones, or a fixed panel in the coupé
    c.panel('forro atras', 'panel', side, [(end, .306), (2.04, .306), (2.04, .47), (2.13, .58), (2.32, .655), (2.45, .66), (2.45, .895), (end, .895)],
            [dict(at=rounded([(end + .06, .645), (2.10, .645), (2.26, .725), (2.26, .775), (end + .06, .775)], .02), mat='tela', depth=-.003, wall='panel')], .06, offset=-.058)
    rows(end, 2.45, .895, 'forro atras', 'dash')
    if coupe:
        c.box('forro atras', 'dash', side(1.92, .640) - [0, .080, 0], (.30, .050, .050), .014, cells=2)
    else:
        pull(1.66, .33, .650, 1.60, 1.70)
        c.panel('forro paral', 'techo_int', side, [(1.500, .895), (1.562, 1.312), (1.655, 1.312), (1.618, .895)], step=.05, offset=-.034)
    c.panel('forro atras', 'negro', side, [(2.41, .65), (2.80, .65), (2.80, .885), (2.41, .90)], step=.07, offset=-.056)
    well(c, side, BASE, .288, .335, .345, 'alfombra')
    belt(c, lambda a, b: side(np.asarray(a), np.asarray(b)), 1.70 if coupe else 1.56, 1.17, .34, .90, (1.36, .085, .49))
    # ---- floor, tunnel, bulkhead, sills
    xs = np.array([.24, .31, .40, .52, .70, .98, 1.25, 1.55, 1.68, 1.80, 1.86, 2.10])
    lift = np.array([.50, .35, .13, .035, 0, 0, 0, 0, 0, 0, .05, .06])
    ys = np.array([0, .055, .085, .105, .125, .15, .30, .50, .655, .705, .735])
    hz = np.array([.385, .38, .365, .33, .295, FLOOR + .007, FLOOR, FLOOR, FLOOR + .004, .285, .34])
    c.sheet('piso int', 'alfombra', np.stack([np.stack([np.full(len(ys), a), ys, np.maximum(hz, FLOOR + b)], 1) for a, b in zip(xs, lift)]), (0, 0, 1))
    mat(c, .84, .385, FLOOR + .008, .44, .36, 'negro', 11)
    # ---- parcel shelf, up to the glass
    q = np.linspace(-1, 1, 21)
    b0 = back(np.abs(q), np.zeros(21))
    b0[:, 1] = q * .672
    c.sheet('repisa', 'gris', np.stack([np.c_[np.full(21, 2.325), q * .680, np.full(21, .872)], np.c_[np.full(21, 2.345), q * .680, np.full(21, .892)], b0 * [1, 1, 0] + [-.03, 0, .908], b0 + [.01, 0, -.028]]), (0, 0, 1), False)
    c.sheet('repisa', 'gris', np.stack([np.c_[np.full(21, 2.325), q * .680, np.full(21, .872)], np.c_[np.full(21, 2.335), q * .680, np.full(21, .60)]]), (-1, 0, 0), False)
    if coupe:
        # the brake light behind the glass
        c.box('repisa', 'negro', (2.690, 0, .932), (.070, .230, .044), .010, None, 1, False)
        c.box('repisa', 'stop', (2.7265, 0, .934), (.004, .205, .030), .001, None, 1, False)
    # ---- seats
    seat(c, 1.150, .350, .50)
    T, at = tilt(-.11), np.array([1.90, 0, .430])
    c.box('banca', 'vinilo', at, (.45, 1.12, .155), .05, T, (4, 12, 1), False)
    up, foot = np.array([sin(.38), 0, cos(.38)]), np.array([2.120, 0, .44])
    U = tilt(.38)
    c.box('banca', 'vinilo', foot + up * .240, (.12, 1.13, .48), .05, U, (1, 12, 4), False)

    def low(v):
        v = cushion(.53, .006, .012, 2, .03, (-.13, .13))(v)
        v[:, 2] -= .005 * np.exp(-((v[:, 0] - .02) / .008) ** 2) * (v[:, 2] > 0)
        return v

    def high(v):
        v = cushion(.53, .006, .010, 0, -.02, (-.13, .13))(v)
        v[:, 0] += .005 * (np.exp(-((v[:, 2] + .06) / .008) ** 2) + np.exp(-((v[:, 2] - .08) / .008) ** 2)) * (v[:, 0] < 0)
        return v
    for s in (-1, 1):
        c.box('banca', 'tela', at + T @ [.005, s * .272, .066], (.41, .535, .060), .024, T, (20, 16, 1), False, low)
        c.box('banca', 'tela', foot + up * .245 + U @ [-.050, s * .272, 0], (.045, .535, .42), .020, U, (1, 16, 20), False, high)
    dash(c, screen, coupe)
    console(c)
    (four_spokes if coupe else steering)(c, WHEEL, LEAN)
    # ---- mirror, visors, grab handle, lamp
    g = screen(np.array(0.), np.array(.90))
    c.rod('retrovisor', 'negro', [g + [.02, 0, 0], g + [.05, 0, -.035]], .007, 8, mirror=False)
    c.box('retrovisor', 'negro', g + [.062, 0, -.055], (.022, .235, .062), .010, tilt(.12), 1, False)
    c.box('retrovisor', 'espejo', g + [.0735, 0, -.055], (.002, .215, .048), 0, tilt(.12), 1, False)
    c.box('cielo', 'techo_int', (1.115, .300, 1.308), (.15, .34, .016), .007, tilt(.16))
    grab(c, side, 1.22, 1.42, 1.290, 'negro', False)
    dome(c, (1.45, 0, 1.334))
    if coupe:
        gauges(c)
        # white top of the gear knob with the pattern in red, and red piping on the mats
        c.lathe('palanca', 'blanco', [(0, .6405), (.0165, .6385), (.0185, .634)], (.998, 0, 0), 24, 60, axis=2)
        for y in (-.007, 0, .007):
            c.box('detalle', 'stop', (.998, y, .6405), (.014, .0014, .0010), 0, cells=1, mirror=False)
        c.box('detalle', 'stop', (.998, 0, .6405), (.0014, .0150, .0010), 0, cells=1, mirror=False)
        q = np.array(rounded([(.635, .215), (1.045, .215), (1.045, .555), (.635, .555)], .03))
        q = np.r_[q, q[:1]]
        c.rod('detalle', 'stop', np.c_[q, np.full(len(q), FLOOR + .016)], .0042, 6)


def dash(c, screen, coupe):
    cy = WHEEL[1]
    # ---- one long soft moulding that swells over the glove box
    yy = np.r_[np.linspace(-.705, -.677, 4), np.linspace(-.660, .660, 65), np.linspace(.677, .705, 4)]
    rows = []
    for y in yy:
        g = screen(np.array(min(abs(y) / .70, 1.)), np.array(.02))
        f = g[0] + .012
        e = np.clip((.705 - abs(y)) / .030, 0, 1) ** .5
        d = np.array([(f, g[2] - .034), (.500, .950), (.560, .950), (.610, .947), (.655, .940), (.695, .927), (.725, .906), (.745, .878), (.752, .845), (.748, .812), (.732, .792), (.66, .775), (.50, .765)])
        # the face steps back behind the clocks
        g_ = smooth((y - cy + .215) / .022) * smooth((cy + .215 - y) / .022)
        d[:, 0] -= g_ * np.where(d[:, 1] > .79, np.maximum(d[:, 0] - .650, 0), 0)
        d[:, 0] = f + (d[:, 0] - f) * (.90 + .10 * e)
        rows.append(np.c_[d[:, 0], np.full(len(d), y), d[:, 1]])
    p = np.stack(rows)
    p = PchipInterpolator(np.arange(p.shape[1]), p, axis=1)(np.linspace(0, p.shape[1] - 1, 49))
    c.sheet('tablero', 'dash', p, (1, 0, 1), False)
    for i in (0, -1):
        c.solid('tablero', 'dash', np.r_[p[i], [p[i].mean(0)]], [[j, j + 1, p.shape[1]] for j in range(p.shape[1] - 1)], mirror=False)
    scuttle(c, screen, .690, .34, .40)
    for y0, y1 in ((-.54, -.16), (.16, .54)):
        for y in np.arange(y0, y1, .0125):
            c.box('tablero', 'hueco', (.520, y, .9508), (.024, .0065, .003), 0, cells=1, mirror=False)

    def vent(y, z, w, h, x, lean=0., slats=5):
        T, at = tilt(lean), np.array([x, y, z])
        c.box('tablero', 'negro', at, (.022, w, h), .006, T, 1, False)
        c.box('tablero', 'hueco', at + T @ [.0105, 0, 0], (.004, w - .012, h - .012), .001, T, 1, False)
        for i in range(slats):
            c.box('tablero', 'negro_claro', at + T @ [.0125, 0, (i / (slats - 1) - .5) * (h - .020)], (.012, w - .012, .0030), 0, T @ tilt(-.5), 1, False)
        c.box('tablero', 'negro_claro', at + T @ [.0190, 0, 0], (.006, .010, .012), .001, T, 1, False)
    for s in (-1, 1):
        vent(s * .628, .862, .112, .062, .748)
    # lower half: panel at the driver's knees, glove box with its latch
    c.box('tablero', 'dash', (.690, cy, .745), (.095, .60, .075), .020, tilt(-.20), 2, False)
    c.box('tablero', 'dash', (.690, -.405, .722), (.090, .540, .130), .020, tilt(-.12), 2, False)
    c.box('tablero', 'hueco', (.7345, -.405, .783), (.004, .480, .0035), 0, None, 1, False)
    c.box('tablero', 'negro', (.7345, -.405, .762), (.012, .085, .022), .005, tilt(-.12), 1, False)
    # the name on the passenger's side
    c.letters('tablero', 'gris', 'SENTRA', (.7505, -.545, .820), .0085, (0, -1, 0), (.12, 0, 1), .0008, 1.5, .04)
    # ---- hood of the clocks: a low arch that melts into the dash
    def shape(w, z0, z1):
        a = np.linspace(0, np.pi, 33)
        top = np.c_[w * np.sign(np.cos(a)) * np.abs(np.cos(a)) ** .62, z0 + .045 + (z1 - z0 - .045) * np.sin(a) ** .62]
        return np.r_[along([(-w, z0), (w, z0)], count=13)[:-1], along([(w, z0), top[0]], count=4)[:-1], top[:-1], along([top[-1], (-w, z0)], count=4)[:-1]]
    o, i_ = shape(.226, .800, 1.004), shape(.210, .814, .988)
    n = len(o)
    ring = lambda x, q, k=.22: np.c_[np.full(n, x) - (q[:, 1] - .90) * k, cy + q[:, 0], q[:, 1]]
    slope = lambda q, t: q * [1 + .10 * t, 1] - np.c_[0 * q[:, 0], .078 * t * smooth((q[:, 1] - .88) / .10)]
    rings = [ring(.565, slope(o, 1.)), ring(.630, slope(o, .62)), ring(.690, slope(o, .22)), ring(.745, o), ring(.786, o), ring(.796, (o + i_) / 2 + (o - i_) * .22), ring(.796, (o + i_) / 2 - (o - i_) * .30), ring(.784, i_)]
    k = np.arange(n)
    loft = lambda m: np.concatenate([np.r_[np.c_[k + a * n, np.roll(k, -1) + a * n, np.roll(k, -1) + (a + 1) * n], np.c_[k + a * n, np.roll(k, -1) + (a + 1) * n, k + (a + 1) * n]] for a in range(m)])
    c.solid('visera', 'dash', np.concatenate(rings), loft(7), 50, False)
    deep = [ring(.784, i_), ring(.695, i_ * [.985, 1])]
    c.solid('visera', 'negro', np.concatenate(deep), loft(1), 40, False)
    c.solid('visera', 'negro', np.r_[deep[1], [deep[1].mean(0)]], np.c_[k, np.roll(k, -1), np.full(n, n)], 50, False)
    # rocker switches beside the column
    for s, count in ((1, 2), (-1, 2)):
        for i in range(count):
            at = np.array([.752, cy + s * (.250 + .034 * i), .820])
            if abs(at[1]) < .13:
                continue
            c.box('tablero', 'negro', at, (.014, .030, .036), .003, None, 1, False)
            c.box('tablero', 'negro_claro', at + [.007, 0, 0], (.006, .024, .028), .003, tilt(.12), 1, False)
    # ---- centre stack: two vents, then the heater with its sliders
    T, mid = tilt(-.06), np.array([.752, 0, .820])
    on = lambda y, z, out=0.: mid + T @ [.016 + out, y, z]
    c.box('consola', 'negro', mid, (.034, .256, .168), .016, T, 1, False)
    for y in (-.0585, .0585):
        vent(y, on(0, .040)[2], .108, .062, on(0, .040, -.004)[0], -.06, 5)
    c.box('consola', 'pantalla', on(0, -.040), (.006, .206, .052), .002, T, 1, False)
    for z in (-.027, -.053):
        c.box('consola', 'hueco', on(.010, z, .0034), (.0008, .160, .003), 0, T, 1, False)
    for a, b, tone in ((.075, .010, 'azul'), (-.010, -.070, 'stop')):
        c.box('consola', tone, on((a + b) / 2, -.0405, .0034), (.0008, a - b, .0022), 0, T, 1, False)
    for y, z in ((.060, -.027), (-.040, -.053)):
        c.box('consola', 'negro_claro', on(y, z, .008), (.014, .012, .016), .003, T, 1, False)
    c.lathe('consola', 'negro_claro', [(0, .018), (.010, .017), (.0125, .002), (.0125, 0)], on(-.090, -.040, .003), 18, axis=0)
    clocks(c)


def clocks(c):
    """Printed face for the traffic version. The game draws its own."""
    T, mid = tilt(LEAN / 2), np.array([.708, WHEEL[1], .902])
    at = lambda y, z, out=0.: mid + T @ [out, y, z]
    c.box('relojes', 'pantalla', at(0, 0), (.006, .31, .128), .002, T, 1, False)
    for y, r, u in ((.085, .050, 2.2), (-.085, .050, 1.9)):
        for t in np.linspace(-.72, .72, 17):
            a = t * np.pi
            c.box('relojes', 'gris_claro', at(y - sin(a) * r, cos(a) * r - .004, .0036), (.001, .0018, .007), 0, T @ np.array([[1, 0, 0], [0, cos(a), -sin(a)], [0, sin(a), cos(a)]]), 1, False)
        c.rod('relojes', 'direccional', [at(y, -.004, .005), at(y + sin(u) * r * .85, cos(u) * r * .85 - .004, .005)], .0011, 5, mirror=False)


def cup(c, at, r, deep, rim):
    """A round housing turned to the driver. The game draws the face and moves
    the needle. Returns its axes: towards the driver, to the right, up."""
    at = np.array(at)
    n = unit(EYE - at)
    a = unit(np.cross(n, UP))
    b = np.cross(a, n)
    t = np.linspace(0, 2 * np.pi, 49)[:-1]
    k = np.arange(48)

    def turned(mat, profile):
        v = np.concatenate([at + n * d + q * (np.cos(t)[:, None] * -a + np.sin(t)[:, None] * b) for q, d in profile])
        m = len(k)
        loft = np.concatenate([np.r_[np.c_[k + i * m, np.roll(k, -1) + i * m, np.roll(k, -1) + (i + 1) * m], np.c_[k + i * m, np.roll(k, -1) + (i + 1) * m, k + (i + 1) * m]] for i in range(len(profile) - 1)])
        c.solid('manometro', mat, v, loft, 40, False)
    turned('negro', [(.001, -deep), (r * .86, -deep), (r * .98, -deep * .82), (r * 1.06, -.012)])
    turned('aro', [(r * 1.06, -.012), (r * (1 + rim), -.006), (r * (1 + rim), .003), (r * (1 + rim * .7), .008), (r * 1.03, .008), (r * .99, .001), (r * .985, -.006)])
    c.solid('manometro', 'negro', np.r_[at - n * .006 + r * (np.cos(t)[:, None] * -a + np.sin(t)[:, None] * b), [at - n * .006]], np.c_[k, np.roll(k, -1), np.full(48, 48)], 40, False)
    return at, n, a, b


def gauges(c):
    """The rev counter by the pillar, with its panel of buttons and the shift
    light in a copper tube, and the turbo gauge on a stand over the column."""
    at, n, a, b = cup(c, *TACH[:1], TACH[1], .075, .13)
    M = np.stack([n, a, b], 1)
    on = lambda u, v, o=0.: at + a * u + b * v + n * o
    # panel over the right of the face: red button, knob, name
    c.box('manometro', 'negro', on(.034, .004, .006), (.018, .040, .058), .005, M, 1, False)
    c.box('manometro', 'aro', on(.026, .024, .0155), (.003, .0085, .0085), .003, M, 1, False)
    c.box('detalle', 'stop', on(.026, .024, .0185), (.005, .0060, .0060), .0025, M, 1, False)
    c.letters('manometro', 'blanco', 'RPM', on(.036, .007, .0153), .0070, tuple(a), tuple(b), .0006, 1.2, .06)
    c.letters('manometro', 'blanco', 'SHIFT', on(.042, -.021, .0153), .0030, tuple(a), tuple(b), .0004, 1.2, .06)
    for d, w in ((.017, .0155), (.022, .0125)):
        c.box('manometro', 'negro_claro', on(.029, -.011, d), (.008, w, w), .0035, M, 1, False)
    # shift light: a tube at the right with a clip that holds it
    side_ = lambda o: on(.093, .010, o)
    c.rod('manometro', 'cobre', [side_(-.050), side_(-.010), side_(.014)], .0205, 28, mirror=False)
    c.rod('manometro', 'negro', [side_(.0141), side_(.0146)], .0175, 24, mirror=False)
    c.box('manometro', 'negro', on(.072, .006, -.022), (.018, .022, .014), .004, M, 1, False)
    # foot on the dash
    c.box('manometro', 'negro', on(0, -.066, -.030), (.030, .034, .030), .006, M, 1, False)
    c.box('manometro', 'negro', at - n * .035 - [0, 0, .078], (.060, .050, .018), .006, None, 1, False)
    # ---- turbo pressure
    at, n, a, b = cup(c, *BOOST[:1], BOOST[1], .040, .16)
    c.rod('manometro', 'negro', [at - n * .020 - b * .020, at - n * .022 - [0, 0, .052], at - n * .010 - [0, 0, .075]], .0060, 10, mirror=False)
    c.box('manometro', 'negro', at - n * .010 - [0, 0, .076], (.040, .046, .010), .004, None, 1, False)


def four_spokes(c, at, lean):
    """The later factory wheel: thick rim, a soft centre that runs into four
    spokes, two nearly level and two down, and the round badge."""
    n, u, y = np.array([cos(lean), 0, sin(lean)]), np.array([-sin(lean), 0, cos(lean)]), np.array([0, 1., 0])
    P = lambda a, b, o=0.: at + y * a + u * b + n * o
    R, M = .186, np.stack([n, y, u], 1)
    c.box('columna', 'negro', at - n * .130 - u * .010, (.190, .100, .100), .022, M, 1, False)
    key(c, at - n * .085 + y * -.062 - u * .020)
    for s in (-1, 1):
        c.rod('columna', 'negro', [P(s * .040, .012, -.062), P(s * .120, .022, -.058)], .0055, 8, mirror=False)
        c.box('columna', 'negro', P(s * .150, .026, -.055), (.012, .072, .018), .004, M, 1, False)
    t = np.linspace(0, 2 * np.pi, 73)
    q = np.linspace(0, 2 * np.pi, 15)[:-1]
    rows = np.stack([[P(cos(a) * (R + .0165 * cos(b)), sin(a) * (R + .0165 * cos(b)), .0165 * sin(b)) for b in q] for a in t])
    c.sheet('volante', 'timon', rows, None, False, closed=True)
    parts = [Polygon([(-.078, .052), (.078, .052), (.092, .018), (.086, -.030), (.052, -.070), (-.052, -.070), (-.086, -.030), (-.092, .018)])]
    for s in (-1, 1):
        parts.append(Polygon([(s * .06, .040), (s * .184, .020), (s * .184, -.018), (s * .06, -.028)]).buffer(0))
        d, e = np.array([s * .574, -.819]), np.array([.819, s * .574])
        parts.append(Polygon([d * .05 - e * .026, d * .05 + e * .026, d * .184 + e * .019, d * .184 - e * .019]).buffer(0))
    whole = unary_union(parts).buffer(.022).buffer(-.034).buffer(.012).intersection(Polygon(np.c_[np.cos(t), np.sin(t)][:-1] * .184))
    rise = lambda a, b: .020 * (1 - smooth((np.hypot(np.asarray(a) * .85, b) - .045) / .075)) - .006 + .008 * smooth((np.hypot(a, b) - .13) / .05)
    face = lambda a, b: at + np.asarray(a)[..., None] * y + np.asarray(b)[..., None] * u + rise(a, b)[..., None] * n
    c.panel('volante', 'timon', face, whole, [dict(at=whole.buffer(-.0004), mat='timon', depth=0, wall='timon', deep=.020)], .009, out=tuple(n), mirror=False)
    c.box('volante', 'negro', P(0, -.006, -.026), (.030, .110, .080), .010, M, 1, False)
    # ring, bar and name
    ring = np.stack([[P(cos(a) * (.0195 + .0020 * cos(b)), sin(a) * (.0195 + .0020 * cos(b)), .0150 + .0020 * sin(b)) for b in q[::2]] for a in t[::2]])
    c.sheet('volante', 'cromo', ring, None, False, closed=True)
    c.box('volante', 'cromo', P(0, 0, .0150), (.0030, .050, .0100), .001, M, 1, False)
    c.letters('volante', 'negro', 'NISSAN', P(0, 0, .0166), .0068, tuple(-y), tuple(u), .0006, 1.35, .06)


def steering(c, at, lean):
    """The factory wheel: two broad spokes, nearly level, that run into a
    wide pad with the maker's name."""
    n, u, y = np.array([cos(lean), 0, sin(lean)]), np.array([-sin(lean), 0, cos(lean)]), np.array([0, 1., 0])
    P = lambda a, b, o=0.: at + y * a + u * b + n * o
    R, M = .188, np.stack([n, y, u], 1)
    # column, its shroud, the key and the stalks
    c.box('columna', 'negro', at - n * .130 - u * .010, (.190, .100, .100), .022, M, 1, False)
    key(c, at - n * .085 + y * -.062 - u * .020)
    for s in (-1, 1):
        c.rod('columna', 'negro', [P(s * .040, .012, -.062), P(s * .120, .022, -.058)], .0055, 8, mirror=False)
        c.box('columna', 'negro', P(s * .150, .026, -.055), (.012, .072, .018), .004, M, 1, False)
        for i in range(2):
            c.box('columna', 'direccional', P(s * (.140 + .020 * i), .028, -.0485), (.001, .008, .004), 0, M, 1, False)
    t = np.linspace(0, 2 * np.pi, 65)
    q = np.linspace(0, 2 * np.pi, 13)[:-1]
    rows = np.stack([[P(cos(a) * (R + .0140 * cos(b)), sin(a) * (R + .0140 * cos(b)), .0150 * sin(b)) for b in q] for a in t])
    c.sheet('volante', 'timon', rows, None, False, closed=True)
    flat = lambda deep: (lambda a, b: at + np.asarray(a)[..., None] * y + np.asarray(b)[..., None] * u + np.asarray(deep(a, b))[..., None] * n)
    # the pad: a wide soft block, a little deeper below
    pad = Polygon(rounded([(-.088, .046), (.088, .046), (.104, .006), (.092, -.062), (-.092, -.062), (-.104, .006)], [.020, .020, .020, .020, .020, .020]))
    dome_ = lambda a, b: .016 - .55 * np.asarray(a) ** 2 + .006 * (1 - ((np.asarray(b) + .008) / .06) ** 2)
    c.panel('volante', 'timon', flat(dome_), pad, [dict(at=pad.buffer(-.0004), mat='timon', depth=0, wall='timon', deep=.036),
            dict(at=pad.buffer(-.010).difference(pad.buffer(-.0125)), mat='timon', depth=.0018, wall='timon')], .010, out=tuple(n), mirror=False)
    # spokes: flat arms that widen towards the rim
    dish = lambda a, b: -.010 + .010 * smooth((np.hypot(a, b) - .10) / .08)
    for s in (-1, 1):
        w = Polygon(rounded(np.array([(.080, .018), (.130, .010), (.181, .018), (.183, -.026), (.170, -.064), (.130, -.052), (.080, -.056)]) * [s, 1], [.002, .02, .002, .002, .002, .02, .002])).buffer(0)
        c.panel('volante', 'timon', flat(dish), w, [dict(at=w.buffer(-.0004), mat='timon', depth=0, wall='timon', deep=.014)], .012, out=tuple(n), mirror=False)
    c.box('volante', 'negro', P(0, -.006, -.024), (.030, .150, .080), .010, M, 1, False)
    c.letters('volante', 'cromo', 'NISSAN', P(0, -.004, .0225), .0100, tuple(-y), tuple(u), .0008, 1.4, .08)
