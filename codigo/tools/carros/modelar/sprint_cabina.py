"""Cabin of the Sprint, after photographs of Colombian cars: grey dash with the
clocks under a square hood, two columns of switches beside them, black centre
stack, separate console and seats with open headrests."""
from math import cos, sin

import numpy as np
from scipy.interpolate import PchipInterpolator
from shapely.geometry import Polygon

from malla import along, line, rounded, unit
from r18_cabina import scuttle, tilt

WHEEL, LEAN = np.array([.8125, .330, .800]), .42
FLOOR = .262
smooth = lambda t: np.clip(t, 0, 1) ** 2 * (3 - 2 * np.clip(t, 0, 1))


def cushion(width, depth, crown, face, half, seams=()):
    """Rounds the padded face and presses stitch lines along it."""
    def shape(v):
        v = v.copy()
        k = np.clip(v[:, face] / half, 0, 1)
        w = np.clip(np.abs(v[:, 1]) / (width / 2), 0, 1)
        lift = crown * (1 - w ** 3)
        for y in seams:
            lift = lift - depth * np.exp(-((v[:, 1] - y) / .008) ** 2)
        v[:, face] += np.sign(half) * k * lift
        return v
    return shape


def seat(c, x, y, wide):
    """Cloth in the middle, vinyl at the sides, a headrest like a window."""
    inner = wide - .17
    T, at = tilt(-.13), np.array([x, y, .425])
    c.box('silla', 'vinilo', at, (.50, wide, .145), .05, T, (4, 8, 1), shape=cushion(wide, 0, -.006, 2, .07))
    for s in (-1, 1):
        c.box('silla', 'vinilo', at + T @ [.0, s * (wide / 2 - .045), .050], (.46, .085, .075), .035, T, (4, 1, 1))
    c.box('silla', 'tela', at + T @ [.005, 0, .058], (.455, inner, .060), .024, T, (5, 14, 1), shape=cushion(inner, .006, .012, 2, .03, (-inner / 6, inner / 6)))
    a = .36
    T, up, foot = tilt(a), np.array([sin(a), 0, cos(a)]), np.array([x + .215, y, .435])
    narrow = lambda v: np.c_[v[:, 0], v[:, 1] * (1 - .20 * smooth((v[:, 2] - .06) / .26)), v[:, 2]]
    c.box('silla', 'vinilo', foot + up * .285, (.120, wide - .01, .60), .05, T, (1, 8, 6), shape=narrow)
    for s in (-1, 1):
        c.box('silla', 'vinilo', foot + up * .250 + T @ [-.052, s * (wide / 2 - .050), 0], (.070, .080, .46), .034, T, (1, 1, 5), shape=lambda v: np.c_[v[:, 0], v[:, 1] - s * .035 * smooth((v[:, 2] - .02) / .2), v[:, 2]])
    face = cushion(inner, .006, .010, 0, -.02, (-inner / 6, inner / 6))
    c.box('silla', 'tela', foot + up * .285 + T @ [-.052, 0, 0], (.045, inner, .53), .020, T, (1, 14, 6), shape=lambda v: narrow(face(v)))
    # headrest: two posts and a bar, one moulding with the back
    for s in (-1, 1):
        c.box('silla', 'vinilo', foot + up * .650 + T @ [0, s * .098, 0], (.055, .058, .175), .024, T, (1, 1, 3))
    c.box('silla', 'vinilo', foot + up * .742 + T @ [-.004, 0, 0], (.065, .255, .068), .030, T, (1, 4, 1))
    c.box('silla', 'chasis', (x, y, .315), (.40, wide - .08, .10), .01, cells=1)
    # recliner and belt buckle
    c.box('silla', 'negro', (x + .20, y + wide / 2 + .004, .40), (.075, .014, .045), .006, cells=1)
    c.box('silla', 'negro', (x + .17, y - wide / 2 - .020, .455), (.030, .018, .110), .006, tilt(-.2), 1)
    c.box('silla', 'stop', (x + .162, y - wide / 2 - .020, .512), (.018, .014, .006), .002, tilt(-.2), 1)


def cabin(c, side, rail, roof, screen, back, tail, WF, WR, WQ, outline):
    # ---- lining of the roof and pillars
    x = np.linspace(1.035, 2.40, 26)
    s = np.linspace(-1, 1, 25)
    ye = side(x, rail(x))[:, 1] - .030
    p = np.stack([roof(np.full(25, a), s * b) - np.c_[0 * s, 0 * s, .024 + .010 * s ** 8] for a, b in zip(x, ye)])
    c.sheet('cielo', 'techo_int', p, (0, 0, -1), False)
    for f, row, sgn in ((screen, 0, 1), (back, -1, -1)):
        e = f(np.abs(s), np.full(25, .955))
        e[:, 1] *= np.sign(s)
        c.sheet('cielo', 'techo_int', np.stack([e + [.012 * sgn, 0, -.012], (e + p[row]) / 2 + [0, 0, -.010], p[row]]), (0, 0, -1), False)
    upper = Polygon(outline).buffer(0).intersection(Polygon([(.505, .890), (2.71, .895), (2.71, 1.4), (.505, 1.4)])).buffer(-.004)
    c.panel('forro paral', 'gris_claro', side, upper, [dict(at=w.buffer(-.004), mat=None, wall='negro', deep=-.022) for w in (WF, WR, WQ)], .05, offset=-.032)
    for f, x0, reach in ((screen, .012, .09), (back, -.012, -.10)):
        t = np.linspace(-.01, 1, 14)
        a = f(np.full(14, .960), t)
        inside = side(np.clip(a[:, 0] + reach, .50, 2.68), a[:, 2])
        c.sheet('forro paral', 'gris_claro', [a + [x0, 0, -.012], (a + inside) / 2 + [x0, -.018, -.012], inside - [0, .032, 0]], None)
    # ---- doors: cloth above, dark vinyl below, a pull, a winder and a pocket
    card = [(.44, .30), (1.955, .30), (2.02, .47), (2.10, .60), (2.215, .67), (2.30, .69), (2.30, .888), (.44, .888)]
    joint = line([(1.44, .28), (1.505, .91)], .055)
    insert = lambda a, b: np.array([(a, .575), (b, .575), (b + .01, .835), (a + .01, .835)])
    pocket = rounded([(.62, .345), (1.02, .345), (1.02, .470), (.62, .470)], .02)
    c.panel('puerta', 'vinilo', side, card, [dict(at=joint, mat='negro', depth=.012, wall='negro'),
            dict(at=rounded(insert(.60, 1.40), .018), mat='tela', depth=.004, wall='negro'), dict(at=rounded(insert(1.545, 2.09), .018), mat='tela', depth=.004, wall='negro'),
            dict(at=pocket, mat='negro', depth=-.018, wall='negro'), dict(at=line([(.44, .312), (1.955, .312)], .03), mat='alfombra')], .05, offset=-.058)
    b = np.linspace(.44, 2.30, 34)
    edge = side(b, np.full(34, .888))
    p, n = c.frame(side, np.c_[b, np.full(34, .888)], (0, 1, 0))
    c.sheet('puerta', 'negro', [edge - [0, .006, -.006], edge - [0, .030, -.004], (edge + p - n * .058) / 2 - [0, .018, -.006], p - n * .060, p - n * .060 - [0, 0, .014]], (0, 0, 1))
    c.panel('puerta', 'vinilo', side, [(.40, .62), (.40, .30), (.50, .30), (.50, .888), (.44, .87)], step=.08, offset=-.059)
    for a, wide in ((.90, .34), (1.62, .28)):
        z = .640
        q = along([(a, z - .012), (a + .04, z), (a + wide - .05, z), (a + wide, z + .030)], count=16)
        c.sweep('puerta', 'gris', side(q[:, 0], q[:, 1]) - [0, .086, 0], rounded([(-.026, -.018), (.028, -.024), (.028, .020), (-.026, .016)], .011), limit=60)
        y = side(a - .07, .775)[1]
        c.box('puerta', 'negro', (a - .07, y - .062, .775), (.115, .012, .056), .005, cells=1)
        c.box('puerta', 'cromo', (a - .062, y - .070, .775), (.070, .009, .020), .004, cells=1)
        m = side(a + wide + .045, .600) - [0, .066, 0]
        c.lathe('puerta', 'gris_claro', [(0, -.024), (.018, -.022), (.022, .010)], m, 18, mirror=True)
        c.sweep('puerta', 'gris_claro', [m - [0, .016, 0], m + [.010, -.024, .05], m + [.018, -.026, .092]], rounded([(-.006, -.010), (.006, -.010), (.006, .010), (-.006, .010)], .004), up=(0, 1, 0))
        c.lathe('puerta', 'gris_claro', [(0, -.040), (.011, -.038), (.013, -.020), (.010, .002)], m + [.018, -.024, .094], 14, mirror=True)
    # ---- floor, tunnel, bulkhead, sills
    xs = np.array([.20, .27, .36, .48, .66, .95, 1.2, 1.5, 1.62, 1.74, 1.80, 2.05])
    lift = np.array([.50, .35, .13, .035, 0, 0, 0, 0, 0, 0, .05, .06])
    ys = np.array([0, .055, .085, .105, .125, .15, .30, .50, .62, .67, .70])
    hz = np.array([.385, .38, .365, .33, .295, FLOOR + .007, FLOOR, FLOOR, FLOOR + .004, .285, .34])
    c.sheet('piso int', 'alfombra', np.stack([np.stack([np.full(len(ys), a), ys, np.maximum(hz, FLOOR + b)], 1) for a, b in zip(xs, lift)]), (0, 0, 1))
    c.box('piso int', 'negro', (.80, .365, FLOOR + .008), (.40, .32, .010), .004, cells=1)
    for i in range(9):
        c.box('piso int', 'negro_claro', (.80, .275 + .0225 * i, FLOOR + .0135), (.34, .006, .004), .001, cells=1)
    # ---- parcel shelf and the trim round it
    q = np.linspace(-1, 1, 21)
    b0 = back(np.abs(q), np.zeros(21))
    b0[:, 1] = q * .625
    c.sheet('repisa', 'gris', np.stack([np.c_[np.full(21, 2.215), q * .640, np.full(21, .868)], np.c_[np.full(21, 2.235), q * .640, np.full(21, .884)], b0 * [1, 1, 0] + [-.03, 0, .888], b0 + [.03, 0, -.040]]), (0, 0, 1), False)
    c.sheet('repisa', 'gris', np.stack([np.c_[np.full(21, 2.215), q * .640, np.full(21, .868)], np.c_[np.full(21, 2.225), q * .640, np.full(21, .60)]]), (-1, 0, 0), False)
    c.panel('forro atras', 'gris_oscuro', side, [(2.27, .69), (2.68, .69), (2.68, .895), (2.27, .895)], step=.07, offset=-.056)
    # ---- seats
    seat(c, 1.085, .325, .49)
    T, at = tilt(-.11), np.array([1.83, 0, .425])
    c.box('banca', 'vinilo', at, (.44, 1.18, .155), .05, T, (4, 12, 1), False)
    up, foot = np.array([sin(.38), 0, cos(.38)]), np.array([2.055, 0, .43])
    U = tilt(.38)
    c.box('banca', 'vinilo', foot + up * .235, (.12, 1.19, .47), .05, U, (1, 12, 4), False)
    for s in (-1, 1):
        c.box('banca', 'tela', at + T @ [.005, s * .285, .066], (.40, .50, .060), .024, T, (4, 16, 1), False, cushion(.50, .006, .012, 2, .03, (-.085, .085)))
        c.box('banca', 'tela', foot + up * .240 + U @ [-.050, s * .285, 0], (.045, .50, .41), .020, U, (1, 16, 4), False, cushion(.50, .006, .010, 0, -.02, (-.085, .085)))
    dash(c, screen)
    console(c)
    steering(c, WHEEL, LEAN)
    # ---- mirror, visors, grab handles, lamp
    g = screen(np.array(0.), np.array(.90))
    c.rod('retrovisor', 'negro', [g + [.02, 0, 0], g + [.05, 0, -.035]], .007, 8, mirror=False)
    c.box('retrovisor', 'negro', g + [.062, 0, -.055], (.022, .225, .060), .010, tilt(.12), 1, False)
    c.box('retrovisor', 'espejo', g + [.0735, 0, -.055], (.002, .205, .046), 0, tilt(.12), 1, False)
    c.box('cielo', 'gris', (1.065, .285, 1.272), (.15, .33, .016), .007, tilt(.16))
    for a in (1.27, 1.92):
        y = side(a, 1.245)[1] - .048
        c.sweep('cielo', 'gris_oscuro', [(a - .085, y + .010, 1.268), (a - .065, y - .016, 1.256), (a, y - .020, 1.252), (a + .065, y - .016, 1.256), (a + .085, y + .010, 1.268)], rounded([(-.007, -.008), (.007, -.008), (.007, .008), (-.007, .008)], .004))
    c.box('cielo', 'reversa', (1.55, 0, 1.312), (.085, .060, .018), .005, cells=1, mirror=False)


def dash(c, screen):
    # ---- one long moulding; it drops into a tray before the passenger
    yy = np.r_[np.linspace(-.668, -.640, 4), np.linspace(-.625, .625, 61), np.linspace(.640, .668, 4)]
    rows = []
    for y in yy:
        g = screen(np.array(min(abs(y) / .66, 1.)), np.array(.02))
        f = g[0] + .012
        e = np.clip((.668 - abs(y)) / .030, 0, 1) ** .5
        w = smooth((-.145 - y) / .030) * smooth((y + .615) / .030)
        d = np.array([(f, g[2] - .034), (.510, .902), (.560, .905 - .006 * w), (.578, .905 - .034 * w), (.592, .905 - .046 * w), (.640, .900 - .046 * w), (.672, .886 - .036 * w), (.688, .862 - .022 * w), (.694, .820), (.692, .775), (.684, .745), (.668, .728), (.60, .715), (.48, .715)])
        # the face steps back behind the clocks
        g_ = smooth((y - WHEEL[1] + .235) / .022) * smooth((WHEEL[1] + .235 - y) / .022)
        d[:, 0] -= g_ * np.where(d[:, 1] > .76, np.maximum(d[:, 0] - .625, 0), 0)
        d[:, 0] = f + (d[:, 0] - f) * (.90 + .10 * e)
        rows.append(np.c_[d[:, 0], np.full(len(d), y), d[:, 1]])
    p = np.stack(rows)
    p = PchipInterpolator(np.arange(p.shape[1]), p, axis=1)(np.linspace(0, p.shape[1] - 1, 53))
    c.sheet('tablero', 'gris', p, (1, 0, 1), False)
    for i in (0, -1):
        c.solid('tablero', 'gris', np.r_[p[i], [p[i].mean(0)]], [[j, j + 1, p.shape[1]] for j in range(p.shape[1] - 1)], mirror=False)
    scuttle(c, screen, .655, .30, .40)
    # defroster slots along the glass
    for y0, y1 in ((-.52, -.30), (-.20, .10), (.20, .48)):
        for y in np.arange(y0, y1, .0125):
            c.box('tablero', 'hueco', (.535, y, .9045), (.020, .0065, .003), 0, cells=1, mirror=False)

    def vent(y, z, w, h, x, lean=0., slats=5, across=2, mat='negro'):
        T, at = tilt(lean), np.array([x, y, z])
        c.box('tablero', mat, at, (.022, w, h), .005, T, 1, False)
        c.box('tablero', 'hueco', at + T @ [.0105, 0, 0], (.004, w - .012, h - .012), .001, T, 1, False)
        for i in range(slats):
            c.box('tablero', mat, at + T @ [.0125, 0, (i / (slats - 1) - .5) * (h - .020)], (.009, w - .012, .0026), 0, T @ tilt(-.5), 1, False)
        for i in range(across):
            c.box('tablero', mat, at + T @ [.0105, ((i + 1) / (across + 1) - .5) * (w - .012), 0], (.005, .0026, h - .012), 0, T, 1, False)
    # upright vents at both ends
    for y in (-.605, .605):
        vent(y, .822, .072, .082, .688, slats=7, across=1, mat='gris_oscuro')
    # lower panels: knee roll at the left, glove box with the maker's plate
    c.box('tablero', 'gris', (.640, .385, .690), (.095, .50, .085), .018, tilt(-.25), 2, False)
    c.box('tablero', 'gris', (.655, -.395, .705), (.085, .445, .135), .014, tilt(-.10), 2, False)
    c.box('tablero', 'hueco', (.6965, -.395, .7735), (.004, .435, .0035), 0, None, 1, False)
    c.box('tablero', 'gris_oscuro', (.698, -.300, .745), (.010, .062, .020), .004, tilt(-.10), 1, False)
    c.box('tablero', 'negro', (.6955, -.375, .800), (.005, .098, .019), .001, cells=1, mirror=False)
    c.letters('tablero', 'cromo', 'CHEVROLET', (.698, -.375, .800), .0095, (0, -1, 0), (0, 0, 1), .001, 1.15)
    # small switches under the clocks
    for i, y in enumerate((.205, .176, .147)):
        c.box('tablero', 'negro', (.690, y, .757), (.012, .024, .030), .003, cells=1, mirror=False)
        c.box('tablero', 'gris_oscuro', (.696, y, .757), (.005, .016, .020), .002, cells=1, mirror=False)
    # ---- hood of the clocks: a square mouth, black inside
    cy = WHEEL[1]
    hood = lambda w, z0, z1, r: rounded([(-w, z0), (w, z0), (w, z1), (-w, z1)], [.012, .012, r, r])
    o, i_ = hood(.235, .772, .972, .034), hood(.222, .790, .957, .024)
    n = len(o)
    ring = lambda x, q, k=.20: np.c_[np.full(n, x) - (q[:, 1] - .87) * k, cy + q[:, 0], q[:, 1]]
    slope = lambda q: q * [.97, 1] - np.c_[0 * q[:, 0], .070 * smooth((q[:, 1] - .88) / .07)]
    rings = [ring(.56, slope(o)), ring(.630, (slope(o) + 2 * o) / 3), ring(.690, o), ring(.732, o), ring(.741, (o + i_) / 2 + (o - i_) * .22), ring(.741, (o + i_) / 2 - (o - i_) * .30), ring(.732, i_)]
    k = np.arange(n)
    loft = lambda m: np.concatenate([np.r_[np.c_[k + a * n, np.roll(k, -1) + a * n, np.roll(k, -1) + (a + 1) * n], np.c_[k + a * n, np.roll(k, -1) + (a + 1) * n, k + (a + 1) * n]] for a in range(m)])
    c.solid('visera', 'gris_oscuro', np.concatenate(rings), loft(6), 50, False)
    deep = [ring(.732, i_), ring(.655, i_ * [.985, 1])]
    c.solid('visera', 'negro', np.concatenate(deep), loft(1), 50, False)
    c.solid('visera', 'negro', deep[1], [[0, j, j + 1] for j in range(1, n - 1)], 50, False)
    # the two columns of rocker switches
    T = tilt(.20)
    for s in (-1, 1):
        at = np.array([.715, cy + s * .186, .868])
        c.box('visera', 'negro', at, (.050, .066, .150), .008, T, 1, False)
        for j, z in enumerate((.046, .008, -.030)):
            c.box('visera', 'gris_oscuro', at + T @ [.026, 0, z], (.010, .046, .030), .004, T, 1, False)
            c.box('visera', 'reversa' if j else 'direccional', at + T @ [.0312, -.012, z + .006], (.001, .008, .004), 0, T, 1, False)
        c.box('visera', 'hueco', at + T @ [.0255, 0, -.061], (.002, .044, .012), 0, T, 1, False)
    clocks(c)
    # ---- centre stack
    T, mid = tilt(-.10), np.array([.690, 0, .782])
    on = lambda y, z, out=0.: mid + T @ [.018 + out, y, z]
    c.box('consola', 'negro', mid, (.036, .268, .232), .014, T, 1, False)
    for y in (-.0585, .0585):
        vent(y, on(0, .068)[2], .112, .070, on(0, .068, -.006)[0], -.10, 6, 3)
    for z, knobs in ((.013, (-.075, .02)), (-.012, (.045, -.055))):
        c.box('consola', 'pantalla', on(0, z), (.006, .225, .017), .002, T, 1, False)
        c.box('consola', 'reversa', on(0, z + .0045, .0032), (.0008, .150, .0012), 0, T, 1, False)
        for y in knobs:
            c.box('consola', 'gris_oscuro', on(y, z, .009), (.016, .020, .010), .003, T, 1, False)
    c.box('consola', 'stop', on(.050, .013, .0034), (.0008, .050, .003), 0, T, 1, False)
    c.box('consola', 'hueco', on(0, -.062), (.008, .200, .062), .003, T, 1, False)
    c.box('consola', 'pantalla', on(0, -.062, .004), (.010, .184, .050), .003, T, 1, False)
    for y in (-.076, .076):
        c.lathe('consola', 'cromo', [(0, .020), (.009, .019), (.0105, .002), (.0105, 0)], on(y, -.062, .006), 18, axis=0)
    c.box('consola', 'lamina', on(0, -.054, .0095), (.001, .088, .014), 0, T, 1, False)
    for y in np.linspace(-.044, .044, 6):
        c.box('consola', 'gris_claro', on(y, -.076, .010), (.006, .012, .007), .002, T, 1, False)


def clocks(c):
    """Printed face for the traffic version. The game draws its own."""
    T, mid = tilt(LEAN / 2), np.array([.668, WHEEL[1], .868])
    at = lambda y, z, out=0.: mid + T @ [out, y, z]
    c.box('relojes', 'pantalla', at(0, 0), (.006, .30, .128), .002, T, 1, False)
    for y, r, u in ((0, .052, 2.2), (.10, .030, .5), (-.10, .030, .3)):
        for t in np.linspace(-.62, .62, 17):
            a = t * np.pi
            c.box('relojes', 'reversa', at(y - sin(a) * r, cos(a) * r - .012, .0036), (.001, .0018, .006), 0, T @ np.array([[1, 0, 0], [0, cos(a), -sin(a)], [0, sin(a), cos(a)]]), 1, False)
        c.rod('relojes', 'direccional', [at(y, -.012, .005), at(y + sin(u) * r * .85, cos(u) * r * .85 - .012, .005)], .0011, 5, mirror=False)


def console(c):
    a, b = np.array([.690, 0, .655]), np.array([.875, 0, .405])
    d = unit(b - a)
    lean, L = -np.arctan2(d[0], -d[2]), np.linalg.norm(b - a)
    T, mid = tilt(lean), (a + b) / 2
    on = lambda s, y=0., out=0.: a + d * s + T @ [out, y, 0]
    # a tall box open to the back: cheeks, drawer, two pockets
    for y in (-.088, .088):
        c.box('consola', 'gris', mid + T @ [-.060, y, 0], (.150, .016, L + .02), .006, T, 1, False)
    c.box('consola', 'gris', mid + T @ [-.110, 0, 0], (.050, .176, L), .006, T, 1, False)
    c.box('consola', 'gris', on(.010, 0, -.050), (.130, .176, .020), .006, T, 1, False)
    c.box('consola', 'gris_oscuro', on(.052, 0, -.040), (.090, .158, .058), .005, T, 1, False)
    c.box('consola', 'negro', on(.050, 0, .008), (.012, .052, .012), .004, T, 1, False)
    for s in (.088, .182, .262):
        c.box('consola', 'gris', on(s, 0, -.050), (.110, .164, .012), .004, T, 1, False)
    c.box('consola', 'hueco', on(.175, 0, -.083), (.004, .162, .180), 0, T, 1, False)
    # room for four cassettes
    for y in (-.052, -.026, 0, .026, .052):
        c.box('consola', 'gris_claro', on(.135, y, -.060), (.050, .005, .080), .001, T, 1, False)
    # low part with the lever, round the tunnel
    c.box('consola', 'gris', (1.000, 0, .392), (.270, .186, .062), .014, None, 2, False)
    c.box('consola', 'gris_oscuro', (.985, 0, .4235), (.150, .130, .008), .003, None, 1, False)
    c.box('consola', 'negro', (1.098, 0, .4245), (.040, .100, .008), .003, None, 1, False)
    for y in (-.024, .024):
        c.box('consola', 'negro_claro', (1.098, y, .429), (.022, .030, .006), .002, None, 1, False)
    fold = [(.066, .424)]
    for j in range(5):
        r = .062 - .0095 * j
        fold += [(r, .430 + .015 * j), (r - .009, .438 + .015 * j)]
    fold += [(.012, .512), (0, .513)]
    c.lathe('palanca', 'negro', fold, (.982, 0, 0), 24, 40, axis=2)
    c.rod('palanca', 'negro', [(.982, 0, .50), (.976, 0, .555)], .007, 10, mirror=False)
    c.lathe('palanca', 'gris_claro', [(.009, .545), (.014, .556), (.022, .578), (.0245, .597), (.021, .612), (.012, .619), (0, .620)], (.975, 0, 0), 22, 60, axis=2)
    # handbrake between the seats
    c.box('palanca', 'negro', (1.245, 0, .395), (.16, .070, .045), .012, None, 1, False)
    c.rod('palanca', 'negro', [(1.30, 0, .405), (1.18, 0, .452)], .011, 12, mirror=False)
    c.rod('palanca', 'negro', [(1.18, 0, .452), (1.075, 0, .490)], .0155, 14, mirror=False)
    c.lathe('palanca', 'cromo', [(0, -.008), (.007, -.006), (.007, .010)], (1.070, 0, .492), 12, axis=0)
    # pedals
    for y, w in ((.430, .055), (.330, .055), (.235, .045)):
        c.box('pedales', 'negro', (.500, y, .415), (.012, w, .062), .004, tilt(.55), 1, False)
        c.rod('pedales', 'negro', [(.495, y, .43), (.465, y, .52), (.445, y, .68)], .007, 6, mirror=False)


def steering(c, at, lean):
    """The factory wheel: grey rim, two broad spokes that fall from a padded
    trapezium and the bow tie on a black plate."""
    n, u, y = np.array([cos(lean), 0, sin(lean)]), np.array([-sin(lean), 0, cos(lean)]), np.array([0, 1., 0])
    P = lambda a, b, o=0.: at + y * a + u * b + n * o
    R, M = .188, np.stack([n, y, u], 1)
    # column, its shroud, the key and the stalks
    c.box('columna', 'gris_oscuro', at - n * .130 - u * .010, (.190, .096, .098), .022, M, 1, False)
    lock = at - n * .10 + y * -.052 - u * .012
    c.lathe('columna', 'negro', [(.016, .010), (.016, -.014), (.012, -.016), (0, -.016)], lock, 18, axis=1)
    for s in (-1, 1):
        c.rod('columna', 'negro', [P(s * .040, .012, -.062), P(s * .130, .022, -.058), P(s * .172, .028, -.052)], .0055, 8, mirror=False)
        c.rod('columna', 'negro', [P(s * .120, .021, -.058), P(s * .176, .029, -.052)], .0085, 10, mirror=False)
    t = np.linspace(0, 2 * np.pi, 65)
    q = np.linspace(0, 2 * np.pi, 13)[:-1]
    rows = np.stack([[P(cos(a) * (R + .0135 * cos(b)), sin(a) * (R + .0135 * cos(b)), .0150 * sin(b)) for b in q] for a in t])
    c.sheet('volante', 'gris_oscuro', rows, None, False, closed=True)
    flat = lambda deep: (lambda a, b: at + np.asarray(a)[..., None] * y + np.asarray(b)[..., None] * u + np.asarray(deep(a, b))[..., None] * n)
    # the pad: narrow on top, wide below, softly domed
    pad = Polygon(rounded([(-.046, .058), (.046, .058), (.122, -.048), (-.122, -.048)], [.020, .020, .012, .012]))
    dome = lambda a, b: .012 - 1.1 * (np.asarray(a) ** 2) + .010 * (1 - (np.asarray(b) / .08) ** 2)
    c.panel('volante', 'gris', flat(dome), pad, [dict(at=pad.buffer(-.0004), mat='gris', depth=0, wall='gris', deep=.034)], .014, out=tuple(n), mirror=False)
    # spokes
    for s in (-1, 1):
        w = Polygon(rounded([(s * .050, -.040), (s * .118, -.028), (s * .182, -.028), (s * .150, -.118), (s * .128, -.100), (s * .070, -.047)], [.002, .012, .002, .002, .030, .012]))
        dish = lambda a, b: -.012 + .012 * smooth((np.hypot(a, b) - .10) / .08)
        c.panel('volante', 'gris_oscuro', flat(dish), w, [dict(at=w.buffer(-.0004), mat='gris_oscuro', depth=0, wall='gris_oscuro', deep=.012)], .016, out=tuple(n), mirror=False)
    c.box('volante', 'gris_oscuro', P(0, 0, -.022), (.030, .110, .080), .010, M, 1, False)
    # badge
    c.box('volante', 'negro', P(0, .010, .0235), (.004, .050, .020), .0015, M, 1, False)
    w, h, k = .0185, .0062, .0062
    tie = np.array([(-w, -h * .62), (-k, -h * .62), (-k, -h), (k * 1.15, -h), (k * 1.15, -h * .62), (w * .86, -h * .62), (w, h * .62), (k, h * .62), (k, h), (-k * 1.15, h), (-k * 1.15, h * .62), (-w * .86, h * .62)])
    c.panel('volante', 'cromo', flat(lambda a, b: .0262 + 0 * np.asarray(a)), tie + [0, .010], step=.01, out=tuple(n), mirror=False)
    c.box('volante', 'gris_oscuro', P(0, -.022, .0222), (.002, .012, .012), .0008, M, 1, False)
