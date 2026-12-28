"""Cabin of the Mazda 323, after Juan's photographs of Colombian cars: black
dash with the clocks in a deep hood, a column of switches at each side of
them, a digital clock over the vents, grey two-spoke wheel and tweed seats."""
from math import cos, sin

import numpy as np
from scipy.interpolate import PchipInterpolator
from shapely.geometry import Polygon

from detalles import UP, belt, dome, grab, key, mat, nozzles, pin, well  # noqa: F401
from malla import arch, along, line, rounded, unit
from r18_cabina import scuttle, tilt
from sprint_cabina import cushion, smooth

WHEEL, LEAN = np.array([.865, .350, .822]), .42
FLOOR = .262


def seat(c, x, y, wide):
    """Tweed over the whole face, smooth vinyl round the edge, posts and a pad."""
    inner = wide - .115
    ribs = lambda v, at, half: sum(np.exp(-((v - a) / .007) ** 2) for a in at) * .005
    T, at = tilt(-.13), np.array([x, y, .425])
    c.box('silla', 'vinilo', at, (.51, wide, .145), .05, T, (4, 8, 1), shape=cushion(wide, 0, -.004, 2, .07))
    for s in (-1, 1):
        c.box('silla', 'tela', at + T @ [.0, s * (wide / 2 - .050), .050], (.465, .075, .075), .034, T, (4, 1, 1))

    def base(v):
        v = cushion(inner, .005, .012, 2, .03, (-.115, .115))(v)
        v[:, 2] -= ribs(v[:, 0], (-.10, .09), 0) * (v[:, 2] > 0) * (np.abs(v[:, 1]) < .115)
        return v
    c.box('silla', 'tela', at + T @ [.005, 0, .056], (.475, inner, .062), .026, T, (26, 14, 1), shape=base)
    a = .36
    T, up, foot = tilt(a), np.array([sin(a), 0, cos(a)]), np.array([x + .220, y, .435])
    # shoulders round in from half height
    narrow = lambda v: np.c_[v[:, 0], v[:, 1] * (1 - .16 * smooth((v[:, 2] - .10) / .22)), v[:, 2]]
    c.box('silla', 'vinilo', foot + up * .285, (.120, wide - .01, .60), .055, T, (1, 8, 6), shape=narrow)
    for s in (-1, 1):
        c.box('silla', 'tela', foot + up * .245 + T @ [-.052, s * (wide / 2 - .055), 0], (.070, .080, .45), .034, T, (1, 1, 5), shape=lambda v: np.c_[v[:, 0], v[:, 1] - s * .030 * smooth((v[:, 2] - .02) / .2), v[:, 2]])

    def face(v):
        v = cushion(inner, .005, .010, 0, -.02, (-.115, .115))(v)
        v[:, 0] += ribs(v[:, 2], (-.12, .02, .15), 0) * (v[:, 0] < 0) * (np.abs(v[:, 1]) < .115)
        return narrow(v)
    c.box('silla', 'tela', foot + up * .290 + T @ [-.050, 0, 0], (.050, inner, .545), .022, T, (1, 14, 28), shape=face)
    # headrest: cloth in front, vinyl round the ends and behind
    for s in (-1, 1):
        c.rod('silla', 'cromo', [foot + up * .56 + T @ [0, s * .055, 0], foot + up * .66 + T @ [0, s * .055, 0]], .006, 8)
    c.box('silla', 'vinilo', foot + up * .715 + T @ [.004, 0, 0], (.098, .275, .135), .046, T, (1, 4, 2))
    c.box('silla', 'tela', foot + up * .715 + T @ [-.012, 0, 0], (.082, .225, .128), .040, T, (1, 4, 2))
    c.box('silla', 'chasis', (x, y, .315), (.40, wide - .08, .10), .01, cells=1)
    # hinge cover and lever outside, red buckle inside
    out = 1 if y > 0 else -1
    c.box('silla', 'negro', (x + .20, y + out * (wide / 2 + .006), .415), (.150, .026, .085), .012, tilt(-.10), 2)
    c.rod('silla', 'negro', [(x + .19, y + out * (wide / 2 + .02), .43), (x + .10, y + out * (wide / 2 + .024), .445)], .008, 8)
    c.box('silla', 'negro', (x + .185, y - out * (wide / 2 + .012), .475), (.032, .018, .120), .006, tilt(-.2), 1)
    c.box('silla', 'stop', (x + .174, y - out * (wide / 2 + .012), .538), (.024, .014, .014), .003, tilt(-.2), 1)


def cabin(c, side, rail, roof, screen, back, tail, WF, WQ, outline):
    # ---- lining of the roof and pillars
    x = np.linspace(1.035, 2.34, 26)
    s = np.linspace(-1, 1, 25)
    ye = side(x, rail(x))[:, 1] - .030
    p = np.stack([roof(np.full(25, a), s * b) - np.c_[0 * s, 0 * s, .024 + .010 * s ** 8] for a, b in zip(x, ye)])
    c.sheet('cielo', 'techo_int', p, (0, 0, -1), False)
    for f, row, sgn in ((screen, 0, 1), (back, -1, -1)):
        e = f(np.abs(s), np.full(25, .955))
        e[:, 1] *= np.sign(s)
        c.sheet('cielo', 'techo_int', np.stack([e + [.012 * sgn, 0, -.012], (e + p[row]) / 2 + [0, 0, -.010], p[row]]), (0, 0, -1), False)
    upper = Polygon(outline).buffer(0).intersection(Polygon([(.545, .895), (2.83, .895), (2.83, 1.4), (.545, 1.4)])).buffer(-.004)
    c.panel('forro paral', 'techo_int', side, upper, [dict(at=w.buffer(-.004), mat=None, wall='negro', deep=-.022) for w in (WF, WQ)], .05, offset=-.032)
    for f, x0, reach in ((screen, .012, .09), (back, -.012, -.10)):
        t = np.linspace(-.01, 1, 14)
        a = f(np.full(14, .960), t)
        inside = side(np.clip(a[:, 0] + reach, .54, 2.80), a[:, 2])
        c.sheet('forro paral', 'techo_int', [a + [x0, 0, -.012], (a + inside) / 2 + [x0, -.018, -.012], inside - [0, .032, 0]], None)
    # ---- doors: one slate panel with three pressed lines and a long pull
    card = [(.47, .30), (1.70, .30), (1.735, .55), (1.735, .895), (.47, .895)]
    grooves = [line([(.62, z), (1.64, z)], .007) for z in (.752, .738, .724)]
    pocket = rounded([(.66, .345), (1.20, .345), (1.20, .470), (.70, .470)], .02)
    c.panel('puerta', 'panel', side, card, [dict(at=pocket, mat='negro', depth=-.020, wall='negro')] + [dict(at=g, mat='negro', depth=.003, wall='panel') for g in grooves] +
            [dict(at=line([(.47, .312), (1.70, .312)], .03), mat='alfombra')], .05, offset=-.058)
    rows = lambda a, b, top, name, tone: _ledge(c, side, a, b, top, name, tone)
    rows(.47, 1.735, .895, 'puerta', 'negro')
    c.panel('puerta', 'negro', side, [(.385, .70), (.355, .60), (.355, .24), (.53, .24), (.53, .895), (.47, .87)], step=.05, offset=-.059)
    a, wide, z = 1.02, .36, .655
    q = along([(a, z), (a + .05, z + .004), (a + wide - .05, z + .004), (a + wide, z)], count=16)
    c.sweep('puerta', 'negro', side(q[:, 0], q[:, 1]) - [0, .092, 0], rounded([(-.026, -.016), (.030, -.022), (.030, .020), (-.026, .016)], .011), limit=60)
    y = side(.86, .79)[1]
    c.box('puerta', 'negro', (.86, y - .062, .800), (.125, .012, .056), .005, cells=1)
    c.box('puerta', 'cromo', (.868, y - .070, .800), (.075, .009, .020), .004, cells=1)
    m = side(.93, .560) - [0, .066, 0]
    c.lathe('puerta', 'negro', [(0, -.024), (.018, -.022), (.022, .010)], m, 18, mirror=True)
    c.sweep('puerta', 'negro', [m - [0, .016, 0], m + [.030, -.024, .045], m + [.055, -.026, .080]], rounded([(-.006, -.010), (.006, -.010), (.006, .010), (-.006, .010)], .004), up=(0, 1, 0))
    c.lathe('puerta', 'negro', [(0, -.050), (.012, -.047), (.0145, -.024), (.010, .002)], m + [.055, -.022, .082], 14, mirror=True)
    # ---- side panel beside the bench, and the trim of the boot
    c.panel('forro atras', 'panel', side, [(1.735, .30), (2.02, .30), (2.02, .50), (2.12, .63), (2.30, .70), (2.42, .70), (2.42, .895), (1.735, .895)],
            [dict(at=line([(1.76, z), (2.10, z)], .007), mat='negro', depth=.003, wall='panel') for z in (.752, .738, .724)], .06, offset=-.058)
    c.box('forro atras', 'negro', side(1.90, .655) - [0, .080, 0], (.26, .050, .050), .014, cells=2)
    rows(1.735, 2.42, .895, 'forro atras', 'negro')
    c.panel('forro atras', 'negro', side, [(2.38, .69), (2.84, .69), (2.84, .90), (2.38, .90)], step=.07, offset=-.056)
    well(c, side, 2.400, .285, .335, .362, 'alfombra')
    belt(c, lambda a, b: side(np.asarray(a), np.asarray(b)), 1.71, 1.17, .33, .90, (1.36, .085, .49))
    # ---- floor, tunnel, bulkhead, sills
    xs = np.array([.24, .31, .40, .52, .70, .98, 1.25, 1.55, 1.68, 1.80, 1.86, 2.10])
    lift = np.array([.50, .35, .13, .035, 0, 0, 0, 0, 0, 0, .05, .06])
    ys = np.array([0, .055, .085, .105, .125, .15, .30, .50, .655, .705, .735])
    hz = np.array([.385, .38, .365, .33, .295, FLOOR + .007, FLOOR, FLOOR, FLOOR + .004, .285, .34])
    c.sheet('piso int', 'alfombra', np.stack([np.stack([np.full(len(ys), a), ys, np.maximum(hz, FLOOR + b)], 1) for a, b in zip(xs, lift)]), (0, 0, 1))
    mat(c, .84, .385, FLOOR + .008, .44, .36, 'negro', 11)
    # ---- parcel shelf and the trim round it
    q = np.linspace(-1, 1, 21)
    b0 = back(np.abs(q), np.zeros(21))
    b0[:, 1] = q * .655
    c.sheet('repisa', 'gris', np.stack([np.c_[np.full(21, 2.315), q * .665, np.full(21, .872)], np.c_[np.full(21, 2.335), q * .665, np.full(21, .888)], b0 * [1, 1, 0] + [-.03, 0, .902], b0 + [.03, 0, -.040]]), (0, 0, 1), False)
    c.sheet('repisa', 'gris', np.stack([np.c_[np.full(21, 2.315), q * .665, np.full(21, .872)], np.c_[np.full(21, 2.325), q * .665, np.full(21, .60)]]), (-1, 0, 0), False)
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
    dash(c, screen)
    console(c)
    steering(c, WHEEL, LEAN)
    # ---- mirror, visors, grab handle, lamp
    g = screen(np.array(0.), np.array(.90))
    c.rod('retrovisor', 'negro', [g + [.02, 0, 0], g + [.05, 0, -.035]], .007, 8, mirror=False)
    c.box('retrovisor', 'negro', g + [.062, 0, -.055], (.022, .235, .062), .010, tilt(.12), 1, False)
    c.box('retrovisor', 'espejo', g + [.0735, 0, -.055], (.002, .215, .048), 0, tilt(.12), 1, False)
    c.box('cielo', 'techo_int', (1.085, .300, 1.302), (.15, .34, .016), .007, tilt(.16))
    grab(c, side, 1.22, 1.42, 1.275, 'negro', False)
    dome(c, (1.45, 0, 1.345))


def _ledge(c, side, a, b, top, name, tone):
    """The rounded top of a door panel, from the glass inwards."""
    x = np.linspace(a, b, 34)
    v = np.full(34, top)
    edge = side(x, v)
    p, n = c.frame(side, np.c_[x, v], (0, 1, 0))
    c.sheet(name, tone, [edge - [0, .006, -.006], edge - [0, .030, -.004], (edge + p - n * .058) / 2 - [0, .018, -.006], p - n * .060, p - n * .060 - [0, 0, .016]], (0, 0, 1))


def dash(c, screen):
    cy = WHEEL[1]
    # ---- one long moulding. Before the passenger a shallow tray lies behind
    # a full round roll; at the left the roll gives way to the clocks.
    yy = np.r_[np.linspace(-.700, -.672, 4), np.linspace(-.655, .655, 65), np.linspace(.672, .700, 4)]
    rows = []
    for y in yy:
        g = screen(np.array(min(abs(y) / .69, 1.)), np.array(.02))
        f = g[0] + .012
        e = np.clip((.700 - abs(y)) / .030, 0, 1) ** .5
        w = smooth((.085 - y) / .040) * smooth((y + .600) / .050)
        d = np.array([(f, g[2] - .034), (.545, .936), (.590, .936 - .010 * w), (.612, .935 - .030 * w), (.630, .934 - .040 * w), (.665, .932 - .040 * w), (.705, .925 - .034 * w), (.735, .908 - .020 * w), (.752, .880), (.757, .845), (.752, .812), (.738, .796), (.66, .775), (.52, .765)])
        # the face steps back behind the clocks
        g_ = smooth((y - cy + .225) / .022) * smooth((cy + .225 - y) / .022)
        d[:, 0] -= g_ * np.where(d[:, 1] > .79, np.maximum(d[:, 0] - .660, 0), 0)
        d[:, 0] = f + (d[:, 0] - f) * (.90 + .10 * e)
        rows.append(np.c_[d[:, 0], np.full(len(d), y), d[:, 1]])
    p = np.stack(rows)
    p = PchipInterpolator(np.arange(p.shape[1]), p, axis=1)(np.linspace(0, p.shape[1] - 1, 53))
    c.sheet('tablero', 'dash', p, (1, 0, 1), False)
    for i in (0, -1):
        c.solid('tablero', 'dash', np.r_[p[i], [p[i].mean(0)]], [[j, j + 1, p.shape[1]] for j in range(p.shape[1] - 1)], mirror=False)
    scuttle(c, screen, .685, .34, .40)
    for y0, y1 in ((-.54, -.30), (-.22, .12), (.22, .50)):
        for y in np.arange(y0, y1, .0125):
            c.box('tablero', 'hueco', (.563, y, .9358), (.020, .0065, .003), 0, cells=1, mirror=False)

    def vent(y, z, w, h, x, lean=0., slats=5, across=2, tone='negro'):
        T, at = tilt(lean), np.array([x, y, z])
        c.box('tablero', tone, at, (.022, w, h), .005, T, 1, False)
        c.box('tablero', 'hueco', at + T @ [.0105, 0, 0], (.004, w - .012, h - .012), .001, T, 1, False)
        for i in range(slats):
            c.box('tablero', 'negro_claro', at + T @ [.0125, 0, (i / (slats - 1) - .5) * (h - .020)], (.012, w - .012, .0030), 0, T @ tilt(-.5), 1, False)
        for i in range(across):
            c.box('tablero', tone, at + T @ [.0105, ((i + 1) / (across + 1) - .5) * (w - .012), 0], (.006, .0026, h - .012), 0, T, 1, False)
    # vents at both ends, each with its upright thumb wheel, and the small
    # slanted grilles for the door glass
    for s in (-1, 1):
        vent(s * .628, .848, .100, .082, .752, slats=6, across=0)
        c.box('tablero', 'negro', (.753, s * .690, .848), (.018, .020, .082), .004, cells=1, mirror=False)
        c.box('tablero', 'hueco', (.7625, s * .690, .848), (.002, .009, .060), 0, cells=1, mirror=False)
        for i in range(6):
            c.box('tablero', 'hueco', (.640 + .012 * i, s * .645, .9325 - .0012 * i), (.006, .050, .003), 0, cells=1, mirror=False)
    # the digital clock stands in the tray, over the vents
    c.box('tablero', 'negro', (.640, 0, .932), (.090, .112, .046), .008, tilt(-.12), 2, False)
    c.box('tablero', 'pantalla', (.686, 0, .934), (.004, .070, .022), .001, tilt(-.12), 1, False)
    for y in (.018, .008, -.006, -.016):
        c.box('tablero', 'direccional', (.6885, y, .934), (.001, .006, .011), 0, tilt(-.12), 1, False)
    # lower half: panel at the driver's knees, glove box with lock and latch
    c.box('tablero', 'dash', (.690, cy, .745), (.095, .60, .075), .016, tilt(-.20), 2, False)
    c.box('tablero', 'negro', (.655, .555, .690), (.080, .200, .070), .010, tilt(-.45), 1, False)
    for i in range(7):
        c.box('tablero', 'negro_claro', (.692 - .0045 * i, .555, .716 - .0085 * i), (.006, .170, .0025), 0, cells=1, mirror=False)
    c.box('tablero', 'dash', (.690, -.405, .722), (.090, .540, .130), .014, tilt(-.12), 2, False)
    c.box('tablero', 'hueco', (.7345, -.350, .782), (.004, .400, .0035), 0, None, 1, False)
    c.box('tablero', 'negro', (.7345, -.290, .756), (.012, .070, .020), .004, tilt(-.12), 1, False)
    c.box('tablero', 'hueco', (.7325, -.290, .738), (.006, .060, .016), .002, tilt(-.12), 1, False)
    c.lathe('tablero', 'cromo', [(0, .007), (.007, .006), (.008, 0)], (.7345, -.232, .756), 14, axis=0)
    # ---- hood of the clocks: straight sides, corners cut off at the top
    def shape(w, z0, z1, k):
        q = [(-w, z0), (w, z0), (w, z1 - .062 * k), (w - .042 * k, z1), (-w + .042 * k, z1), (-w, z1 - .062 * k)]
        return np.concatenate([along([a, b], count=9)[:-1] for a, b in zip(q, q[1:] + q[:1])])
    o, i_ = shape(.232, .800, 1.012, 1.), shape(.219, .816, .998, .95)
    n = len(o)
    ring = lambda x, q, k=.22: np.c_[np.full(n, x) - (q[:, 1] - .90) * k, cy + q[:, 0], q[:, 1]]
    slope = lambda q: q * [.98, 1] - np.c_[0 * q[:, 0], .078 * smooth((q[:, 1] - .90) / .08)]
    rings = [ring(.60, slope(o)), ring(.675, (slope(o) + 2 * o) / 3), ring(.735, o), ring(.782, o), ring(.791, (o + i_) / 2 + (o - i_) * .22), ring(.791, (o + i_) / 2 - (o - i_) * .30), ring(.782, i_)]
    k = np.arange(n)
    loft = lambda m: np.concatenate([np.r_[np.c_[k + a * n, np.roll(k, -1) + a * n, np.roll(k, -1) + (a + 1) * n], np.c_[k + a * n, np.roll(k, -1) + (a + 1) * n, k + (a + 1) * n]] for a in range(m)])
    c.solid('visera', 'dash', np.concatenate(rings), loft(6), 40, False)
    deep = [ring(.782, i_), ring(.695, i_ * [.985, 1])]
    c.solid('visera', 'negro', np.concatenate(deep), loft(1), 40, False)
    c.solid('visera', 'negro', deep[1], [[0, j, j + 1] for j in range(1, n - 1)], 50, False)
    # a column at each side: a round knob, a small one and two keys
    T = tilt(.22)
    for s in (-1, 1):
        at = np.array([.760, cy + s * .190, .884])
        c.box('visera', 'negro', at, (.050, .052, .126), .006, T, 1, False)
        for z, r in ((.040, .0155), (.008, .0105)):
            c.lathe('visera', 'negro_claro', [(0, .016), (r * .8, .016), (r, .012), (r * 1.05, 0)], at + T @ [.024, 0, z], 18, axis=0)
        for z in (-.018, -.043):
            c.box('visera', 'negro_claro', at + T @ [.026, 0, z], (.008, .036, .019), .003, T, 1, False)
        c.box('visera', 'direccional', at + T @ [.0255, s * .018, .040], (.001, .005, .014), 0, T, 1, False)
    clocks(c)
    # ---- centre: two vents, then the heater with its sliders
    T, mid = tilt(-.06), np.array([.752, 0, .806])
    on = lambda y, z, out=0.: mid + T @ [.016 + out, y, z]
    c.box('consola', 'negro', mid, (.034, .262, .152), .010, T, 1, False)
    for y in (-.0585, .0585):
        vent(y, on(0, .036)[2], .110, .062, on(0, .036, -.004)[0], -.06, 6, 0)
    c.box('consola', 'pantalla', on(0, -.040), (.006, .200, .046), .002, T, 1, False)
    for z in (-.027, -.053):
        c.box('consola', 'hueco', on(0, z, .0034), (.0008, .180, .003), 0, T, 1, False)
    for a, b, tone in ((.075, .010, 'azul'), (.010, -.030, 'stop'), (-.045, -.085, 'direccional')):
        c.box('consola', tone, on((a + b) / 2, -.0405, .0034), (.0008, a - b, .0022), 0, T, 1, False)
    for i in range(5):
        c.box('consola', 'direccional', on(.066 - .022 * i, -.0355, .0034), (.0008, .007, .0045), 0, T, 1, False)
    for y, z in ((.080, -.027), (-.045, -.027), (.055, -.053), (-.060, -.053)):
        c.box('consola', 'negro_claro', on(y, z, .008), (.014, .011, .016), .003, T, 1, False)
    c.box('consola', 'negro', on(.112, -.040, .002), (.006, .018, .040), .002, T, 1, False)


def clocks(c):
    """Printed face for the traffic version. The game draws its own."""
    T, mid = tilt(LEAN / 2), np.array([.708, WHEEL[1], .902])
    at = lambda y, z, out=0.: mid + T @ [out, y, z]
    c.box('relojes', 'pantalla', at(0, 0), (.006, .31, .128), .002, T, 1, False)
    for y, r, u in ((.095, .050, 2.2), (-.095, .050, 1.9)):
        for t in np.linspace(-.72, .72, 17):
            a = t * np.pi
            c.box('relojes', 'direccional', at(y - sin(a) * r, cos(a) * r - .004, .0036), (.001, .0018, .007), 0, T @ np.array([[1, 0, 0], [0, cos(a), -sin(a)], [0, sin(a), cos(a)]]), 1, False)
        c.rod('relojes', 'direccional', [at(y, -.004, .005), at(y + sin(u) * r * .85, cos(u) * r * .85 - .004, .005)], .0011, 5, mirror=False)


def console(c):
    # ---- stack under the heater: lighter, ashtray, radio and a pocket
    T, mid = tilt(-.16), np.array([.728, 0, .640])
    on = lambda y, z, out=0.: mid + T @ [.030 + out, y, z]
    c.box('consola', 'negro', mid, (.060, .232, .186), .014, T, 1, False)
    c.box('consola', 'dash', mid + T @ [-.10, 0, 0], (.150, .220, .180), .010, T, 1, False)
    c.lathe('consola', 'cromo', [(0, .004), (.0095, .004), (.012, .005), (.014, 0)], on(.078, .060), 20, axis=0)
    c.lathe('consola', 'negro', [(0, .012), (.008, .011), (.009, .002)], on(.078, .060), 16, axis=0)
    c.box('consola', 'negro_claro', on(-.025, .060, .001), (.006, .128, .034), .004, T, 1, False)
    c.box('consola', 'hueco', on(-.025, .044, .003), (.006, .100, .004), 0, T, 1, False)
    c.box('consola', 'hueco', on(0, .004), (.004, .186, .056), .002, T, 1, False)
    c.box('consola', 'pantalla', on(0, .004, .003), (.010, .176, .048), .003, T, 1, False)
    for y in (-.072, .072):
        c.lathe('consola', 'negro_claro', [(0, .018), (.009, .017), (.0105, .002), (.0105, 0)], on(y, .004, .007), 18, axis=0)
    c.box('consola', 'lamina', on(0, .012, .0085), (.001, .088, .014), 0, T, 1, False)
    for y in np.linspace(-.044, .044, 6):
        c.box('consola', 'gris', on(y, -.010, .009), (.006, .012, .007), .002, T, 1, False)
    c.box('consola', 'hueco', on(0, -.056), (.004, .186, .042), .002, T, 1, False)
    c.box('consola', 'negro_claro', on(0, -.079, .002), (.008, .190, .004), .001, T, 1, False)
    # ---- low console: an open tray, then the square gaiter of the lever
    for y in (-.088, .088):
        c.box('consola', 'negro', (.940, y, .405), (.440, .018, .095), .007, None, 2, False)
    c.box('consola', 'negro', (.930, 0, .385), (.420, .170, .040), .006, None, 2, False)
    c.box('consola', 'negro', (.905, 0, .425), (.020, .170, .050), .006, None, 1, False)
    c.box('consola', 'negro', (.745, 0, .455), (.030, .184, .130), .008, tilt(-.3), 1, False)
    c.box('consola', 'negro', (1.145, 0, .420), (.030, .184, .064), .008, None, 1, False)
    lever = np.array([1.020, 0])
    for i in range(6):
        w = .122 - .015 * i
        c.box('palanca', 'negro', (lever[0] - .002 * i, 0, .428 + .0165 * i), (w * 1.05, w, .013), .005, None, 1, False)
        c.box('palanca', 'negro', (lever[0] - .002 * i, 0, .436 + .0165 * i), (w * .88, w * .83, .010), .003, None, 1, False)
    c.rod('palanca', 'cromo', [(1.008, 0, .515), (1.000, 0, .570)], .0065, 10, mirror=False)
    c.lathe('palanca', 'negro', [(.010, .560), (.015, .572), (.022, .592), (.0245, .612), (.0215, .628), (.012, .636), (0, .637)], (.998, 0, 0), 22, 60, axis=2)
    c.lathe('palanca', 'gris', [(0, .6385), (.010, .638), (.012, .636)], (.998, 0, 0), 18, 60, axis=2)
    # handbrake between the seats
    c.box('palanca', 'negro', (1.320, 0, .395), (.17, .075, .045), .012, None, 1, False)
    c.rod('palanca', 'negro', [(1.375, 0, .405), (1.255, 0, .452)], .011, 12, mirror=False)
    c.rod('palanca', 'negro', [(1.255, 0, .452), (1.150, 0, .490)], .0155, 14, mirror=False)
    c.lathe('palanca', 'cromo', [(0, -.008), (.007, -.006), (.007, .010)], (1.145, 0, .492), 12, axis=0)
    for y, w in ((.450, .055), (.350, .055), (.250, .045)):
        c.box('pedales', 'negro', (.545, y, .415), (.012, w, .062), .004, tilt(.55), 1, False)
        c.rod('pedales', 'negro', [(.540, y, .43), (.510, y, .52), (.490, y, .70)], .007, 6, mirror=False)


def steering(c, at, lean):
    """The factory wheel: grey rim, two wide spokes that fall from a padded
    block, narrow on top, with the name on a small black plate."""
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
    # the pad: straight edges, narrow on top, one line pressed across it
    pad = Polygon(rounded([(-.082, .062), (.082, .062), (.112, -.030), (.112, -.044), (-.112, -.044), (-.112, -.030)], [.014, .014, .006, .008, .008, .006]))
    dome_ = lambda a, b: .014 - .6 * np.asarray(a) ** 2 + .008 * (1 - ((np.asarray(b) - .01) / .06) ** 2) - .003 * np.exp(-((np.asarray(b) + .020) / .003) ** 2)
    c.panel('volante', 'timon', flat(dome_), pad, [dict(at=pad.buffer(-.0004), mat='timon', depth=0, wall='timon', deep=.034)], .008, out=tuple(n), mirror=False)
    # spokes: one plate that runs under the pad and drops to the rim
    w = Polygon(rounded([(-.112, -.036), (.112, -.036), (.140, -.060), (.177, -.062), (.150, -.112), (.114, -.149), (.070, -.086), (-.070, -.086), (-.114, -.149), (-.150, -.112), (-.177, -.062), (-.140, -.060)],
                        [.004, .004, .016, .002, .002, .012, .020, .020, .012, .002, .002, .016]))
    dish = lambda a, b: -.010 + .010 * smooth((np.hypot(a, b) - .10) / .08)
    c.panel('volante', 'timon', flat(dish), w, [dict(at=w.buffer(-.0004), mat='timon', depth=0, wall='timon', deep=.014)], .012, out=tuple(n), mirror=False)
    c.box('volante', 'negro', P(0, 0, -.022), (.030, .150, .080), .010, M, 1, False)
    c.box('volante', 'negro', P(0, -.034, .0155), (.005, .058, .013), .001, M, 1, False)
    c.letters('volante', 'cromo', 'mazda', P(0, -.034, .0185), .0085, tuple(-y), tuple(u), .0008, 1.4, .08)
