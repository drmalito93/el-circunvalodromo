"""Cabin of the second-generation Leone, left-hand drive. The dash, wheel,
doors and seats follow photographs of a 1983 Subaru GL in original blue trim."""
from math import cos, sin

import numpy as np
from shapely.geometry import Polygon

import detalles as D
from malla import along, line, rounded, unit
from r18_cabina import pleats, scuttle, tilt


def cabin(c, side, rail, roof, screen, back, tail, WF, WR, WQ, frames):
    # ---- lining
    x = np.linspace(.96, 2.66, 30)
    s = np.linspace(-1, 1, 25)
    ye = side(x, rail(x))[:, 1] - .030
    flat = lambda a, b: roof(a, b) * [1, 1, 0] + np.c_[0 * b, 0 * b, np.minimum(roof(a, b)[:, 2], 1.40)]
    p = np.stack([flat(np.full(25, a), s * b) - np.c_[0 * s, 0 * s, .030 + .010 * s ** 8] for a, b in zip(x, ye)])
    c.sheet('cielo', 'techo_int', p, (0, 0, -1), False)
    for f, row, sgn in ((screen, 0, 1), (back, -1, -1)):
        e = f(np.abs(s), np.full(25, .945))
        e[:, 1] *= np.sign(s)
        c.sheet('cielo', 'techo_int', np.stack([e + [.012 * sgn, 0, -.012], (e + p[row]) / 2 + [0, 0, -.010], p[row]]), (0, 0, -1), False)
    top = np.c_[x, rail(x) + .004]
    upper = Polygon(np.r_[[[.52, .925], [.60, .97], [.93, 1.290]], top[1:-1], [[2.70, 1.24], [3.06, .985], [3.17, .90], [2.4, .915]]]).buffer(0)
    c.panel('forro paral', 'plastico_claro', side, upper, [dict(at=w.buffer(-.004), mat=None, wall='negro', deep=-.03) for w in frames], .06, offset=-.040)
    for f, x0, lim in ((screen, .012, .10), (back, -.012, -.12)):
        t = np.linspace(-.01, 1, 14)
        a = f(np.full(14, .955), t)
        inside = side(np.clip(a[:, 0] + lim, .52, 3.12), a[:, 2])
        c.sheet('forro paral', 'plastico_claro', [a + [x0, 0, -.012], (a + inside) / 2 + [x0, -.02, -.012], inside - [0, .04, 0]], None)
    # ---- doors: ribbed vinyl, a long pull and a red tell-tale in the handle
    card = [(.47, .32), (2.02, .32), (2.10, .52), (2.24, .68), (2.24, .935), (.47, .935)]
    ribs = lambda u, v: side(u, v) - np.stack([0 * u, .062 - .004 * np.abs(np.sin((v - .72) * np.pi / .016)), 0 * u], -1)
    band = lambda a, b: np.array([(a, .705), (b, .705), (b, .770), (a, .770)])
    c.panel('puerta', 'plastico', side, card, [dict(at=line([(1.44, .30), (1.455, .95)], .055), mat='negro', depth=.012, wall='negro'),
            dict(at=band(.52, 1.40), mat=None), dict(at=band(1.50, 2.20), mat=None), dict(at=line([(.47, .335), (2.02, .335)], .03), mat='alfombra')], .06, offset=-.062)
    b = np.linspace(.47, 2.24, 30)
    lip = side(b, np.full(30, .935))
    c.sheet('puerta', 'negro', [lip - [0, .008, -.004], lip - [0, .062, 0]], (0, 0, 1))
    c.panel('puerta', 'plastico', side, [(.350, .62), (.37, .45), (.37, .29), (.50, .29), (.50, .93), (.350, .88)], step=.08, offset=-.064)
    for a, e in ((.52, 1.40), (1.50, 2.20)):
        c.panel('puerta', 'plastico', ribs, band(a, e), step=.0042 * 2)
        c.sweep('puerta', 'cromo', side(np.linspace(a, e, 10), np.full(10, .700)) - [0, .063, 0], [(-.002, -.002), (.002, -.002), (.002, .002), (-.002, .002)], caps=False)
    for a, wide in ((.96, .36), (1.60, .30)):
        q = along([(a, .625), (a + .04, .640), (a + wide - .04, .640), (a + wide, .625)], count=14)
        c.sweep('puerta', 'plastico_claro', side(q[:, 0], q[:, 1]) - [0, .090, 0], rounded([(-.028, -.020), (.030, -.026), (.030, .022), (-.028, .018)], .012), limit=60)
        y = side(a - .08, .80)[1]
        c.box('puerta', 'cromo', (a - .08, y - .064, .82), (.115, .014, .052), .005, cells=1)
        c.box('puerta', 'pantalla', (a - .08, y - .071, .82), (.095, .006, .036), .002, cells=1)
        c.box('puerta', 'cromo', (a - .065, y - .075, .82), (.050, .008, .018), .003, cells=1)
        c.box('puerta', 'stop', (a - .115, y - .075, .82), (.018, .004, .026), .001, cells=1)
        m = side(a - .02, .52) - [0, .072, 0]
        c.lathe('puerta', 'negro', [(0, -.022), (.020, -.020), (.024, .012)], m, 16, mirror=True)
        c.rod('puerta', 'negro', [m - [0, .015, 0], m + [.05, -.020, -.05], m + [.085, -.020, -.078]], .008, 8)
        c.rod('puerta', 'negro', [m + [.085, -.012, -.078], m + [.085, -.052, -.078]], .011, 10)
    # ---- floor, tunnel, bulkhead, load bay
    xs = np.array([.28, .34, .42, .52, .70, .95, 1.2, 1.5, 1.68, 1.80, 1.86, 2.08])
    lift = np.array([.50, .35, .13, .035, 0, 0, 0, 0, 0, 0, .05, .06])
    ys = np.array([0, .06, .095, .115, .135, .16, .30, .50, .64, .69, .72])
    hz = np.array([.425, .42, .405, .355, .31, .285, .278, .278, .282, .305, .37])
    c.sheet('piso int', 'alfombra', np.stack([np.stack([np.full(len(ys), a), ys, np.maximum(hz, .278 + b)], 1) for a, b in zip(xs, lift)]), (0, 0, 1))
    D.mat(c, .80, .40, .288, .40, .34, 'negro')
    D.mat(c, 1.60, .40, .288, .24, .34, 'negro')
    D.well(c, side, 2.445, .296, .330, .330, 'plastico')
    D.belt(c, side, 1.452, 1.17, .36, .935, (1.24, .10, .49))
    D.grab(c, side, 1.04, 1.26, 1.270, 'plastico_claro', False)
    D.grab(c, side, 1.64, 1.86, 1.270, 'plastico_claro')
    D.pin(c, side, 1.37, .935)
    D.pin(c, side, 2.10, .935)
    D.dome(c, (1.50, 0, 1.360))
    D.speaker(c, side(.60, .45) - [0, .066, 0], .070, 1)
    D.recliner(c, 1.315, .355 + .257, .465, 1)
    # cargo cover on its roller, and the straps of the load floor
    c.rod('detalle carga', 'plastico', [(2.33, .62, .905), (2.33, -.62, .905)], .022, 12, mirror=False)
    for y in (-.36, -.12, .12, .36):
        c.box('detalle carga', 'cromo', (2.78, y, .548), (.78, .012, .006), .002, cells=1, mirror=False)
    c.solid('piso int', 'alfombra', [[2.24, 0, .545], [2.24, .52, .545], [2.80, .52, .545], [2.80, .70, .545], [3.26, .70, .545], [3.29, 0, .545]], [[0, 1, 2], [0, 2, 5], [2, 4, 5], [2, 3, 4]])
    c.box('piso int', 'plastico', (2.46, .622, .692), (.70, .204, .066), .025)
    c.box('piso int', 'plastico', (2.46, .533, .60), (.70, .026, .22), .010, cells=1)
    c.panel('forro atras', 'plastico', side, [(2.24, .70), (2.80, .72), (2.86, .54), (3.22, .54), (3.22, .86), (3.12, .925), (2.24, .935)], step=.07, offset=-.062)
    y = np.linspace(-.66, .66, 21)
    e = [tail(y, np.full(21, z)) - [.045, 0, 0] for z in (.54, .66, .80, .90, .95)]
    c.sheet('forro atras', 'plastico', e, (-1, 0, 0), False)
    # ---- seats: dark vinyl round a pale woven centre
    def chair(x, y, wide, name, a=.34, rest=True, mirror=True, length=.50):
        n = max(3, round(wide / .16))
        inner = wide - .15
        c.box(name, 'tela', (x, y, .435), (length, wide, .15), .05, tilt(-.13), (3, 6, 1), mirror)
        T = tilt(-.13)
        c.box(name, 'tela_clara', np.array([x + .01, y, .435]) + T @ [0, 0, .069], (length - .07, inner, .035), .016, T, (3, n * 6, 1), mirror, pleats(1, n, inner - .01, .008, 2, .017))
        up = np.array([sin(a), 0, cos(a)])
        foot = np.array([x + length / 2 - .035, y, .445])
        T = tilt(a)
        c.box(name, 'tela', foot + up * .285, (.12, wide - .01, .60), .05, T, (1, 6, 4), mirror)
        c.box(name, 'tela_clara', foot + up * .285 + T @ [-.054, 0, 0], (.035, inner, .50), .016, T, (1, n * 6, 5), mirror, pleats(1, n, inner - .01, .008, 0, -.017))
        if rest:
            head = foot + up * .665
            c.box(name, 'tela', head, (.095, .27, .15), .042, tilt(a - .06), (1, 3, 2), mirror)
            for k in (-.05, .05):
                c.rod(name, 'cromo', [head + [0, k, 0] - up * .13, head + [0, k, 0]], .006, 8, mirror)
            c.box(name, 'chasis', (x, y, .325), (.40, wide - .08, .10), .01, cells=1, mirror=mirror)
    chair(1.10, .355, .51, 'silla')
    chair(1.93, 0, 1.10, 'banca', .30, False, False, .46)
    # ---- dash: one long shelf with the clocks tucked under its brow
    yy = np.r_[np.linspace(-.690, -.665, 3), np.linspace(-.65, .65, 53), np.linspace(.665, .690, 3)]
    rows = []
    for y in yy:
        g = screen(np.array(min(abs(y) / .68, 1.)), np.array(.02))
        f = g[0] + .012
        e = np.clip((.690 - abs(y)) / .03, 0, 1) ** .5
        w = np.clip((y - .075) / .015, 0, 1) * np.clip((.632 - y) / .015, 0, 1)
        d = np.array([(f, g[2] - .035), (f + .06, .955), (.63, .960), (.735, .952), (.758, .940), (.756, .924), (.742 - .042 * w, .914), (.742 - .052 * w, .860), (.742 - .040 * w, .800), (.752, .786), (.752, .735), (.700, .705), (.56, .700)])
        d[:, 0] = f + (d[:, 0] - f) * (.92 + .08 * e)
        rows.append(np.c_[d[:, 0], np.full(len(d), y), d[:, 1]])
    p = np.stack(rows)
    from scipy.interpolate import PchipInterpolator
    p = PchipInterpolator(np.arange(p.shape[1]), p, axis=1)(np.linspace(0, p.shape[1] - 1, 49))
    c.sheet('tablero', 'plastico', p, (1, 0, 1), False)
    for i in (0, -1):
        c.solid('tablero', 'plastico', np.r_[p[i], [p[i].mean(0)]], [[j, j + 1, p.shape[1]] for j in range(p.shape[1] - 1)], mirror=False)
    scuttle(c, screen, .68, .35, .42)
    c.box('tablero', 'plastico', (.655, .39, .675), (.13, .50, .10), .018, tilt(-.30), 1, False)

    def vent(y, z, w, h, x=.744, slats=5, across=3):
        c.box('tablero', 'negro', (x, y, z), (.018, w, h), .004, cells=1, mirror=False)
        c.box('tablero', 'hueco', (x + .008, y, z), (.004, w - .012, h - .012), .001, cells=1, mirror=False)
        for i in range(slats):
            c.box('tablero', 'negro', (x + .010, y, z + (i / (slats - 1) - .5) * (h - .020)), (.007, w - .012, .0022), 0, None, 1, False)
        for i in range(across):
            c.box('tablero', 'negro', (x + .010, y + (i / max(1, across - 1) - .5) * (w - .03), z), (.006, .0026, h - .012), 0, None, 1, False)
    vent(-.365, .888, .235, .042, across=9)
    vent(-.575, .888, .165, .042, across=5)
    vent(-.135, .888, .195, .042, across=7)
    vent(.655, .855, .040, .075, .735, across=2)
    c.box('tablero', 'cromo', (.7535, -.345, .8625), (.004, .63, .004), 0, None, 1, False)
    # glove box
    c.box('tablero', 'plastico', (.742, -.44, .775), (.030, .43, .120), .010, cells=2, mirror=False)
    c.box('tablero', 'cromo', (.759, -.44, .829), (.004, .40, .008), .001, cells=1, mirror=False)
    c.lathe('tablero', 'cromo', [(0, .006), (.010, .005), (.011, 0)], (.757, -.44, .795), 14, axis=0)
    # ---- clocks
    T = tilt(-.12)
    at = lambda y, z, o=0.: np.array([.700, y, .862]) + T @ [o, 0, z]
    c.box('relojes', 'pantalla', at(.355, 0), (.010, .545, .106), .003, T, 1, False)
    for y, u in ((.450, 2.25), (.270, 1.95)):
        for t in np.linspace(-.72, .72, 19):
            a = t * np.pi
            c.box('relojes', 'reversa', at(y - sin(a) * .041, cos(a) * .041, .0056), (.001, .003, .006), 0, T @ np.array([[1, 0, 0], [0, cos(a), -sin(a)], [0, sin(a), cos(a)]]), 1, False)
        c.rod('relojes', 'reversa', [at(y, 0, .008), at(y + sin(u) * .034, cos(u) * .034, .008)], .0011, 5, mirror=False)
        c.lathe('relojes', 'plastico_claro', [(0, .010), (.006, .009), (.007, .005)], at(y, 0), 14, axis=0)
    c.box('relojes', 'reversa', at(.360, -.012, .0056), (.001, .040, .008), 0, T, 1, False)
    for y in (.555, .160):
        for z in (.024, -.024):
            c.box('relojes', 'negro', at(y, z, .003), (.006, .060, .040), .001, T, 1, False)
            c.box('relojes', 'reversa', at(y + .018, z, .0066), (.001, .006, .028), 0, T, 1, False)
            c.rod('relojes', 'direccional', [at(y - .014, z - .004, .008), at(y + .008, z + .008, .008)], .0009, 5, mirror=False)
    # ---- heater panel with its two round knobs, radio below
    c.box('consola', 'plastico', (.745, -.115, .795), (.10, .285, .135), .010, cells=2, mirror=False)
    X = .7955
    for y in (-.020, -.210):
        o = (X, y, .822)
        c.lathe('consola', 'negro', [(0, .003), (.034, .003), (.036, 0)], o, 28, axis=0)
        c.lathe('consola', 'pantalla', [(0, .016), (.018, .016), (.020, .003)], o, 24, axis=0)
        c.box('consola', 'negro', (X + .020, y, .822), (.014, .010, .040), .003, None, 1, False)
        c.box('consola', 'reversa', (X + .0275, y, .832), (.001, .002, .016), 0, None, 1, False)
        for t in np.linspace(-1.9, 1.9, 24):
            tone = 'reversa' if y > -.1 else ('stop' if t < 0 else 'lente')
            c.box('consola', 'direccional' if tone == 'lente' else tone, (X + .0035, y - sin(t) * .031, .822 + cos(t) * .031), (.001, .0085, .003), 0, np.array([[1, 0, 0], [0, cos(t), -sin(t)], [0, sin(t), cos(t)]]), 1, False)
    c.box('consola', 'pantalla', (X, -.115, .822), (.003, .068, .044), .001, None, 1, False)
    c.letters('consola', 'reversa', 'SUBARU', (X + .002, -.115, .808), .009, (0, -1, 0), (0, 0, 1), .001)
    for y, z, r in ((-.103, .828, .005), (-.112, .832, .003), (-.122, .830, .003), (-.128, .824, .003), (-.114, .821, .003), (-.105, .819, .003)):
        c.lathe('consola', 'reversa', [(0, .0022), (r, .0018)], (X, y, z), 6, axis=0)
    c.box('consola', 'pantalla', (X, -.085, .757), (.004, .165, .026), .001, None, 1, False)
    c.box('consola', 'negro', (X + .006, -.115, .757), (.014, .010, .022), .002, None, 1, False)
    c.box('consola', 'negro', (X + .004, -.187, .757), (.010, .018, .024), .003, None, 1, False)
    c.lathe('consola', 'cromo', [(0, .018), (.010, .018), (.012, .004), (.017, .003), (.017, 0)], (X, -.225, .757), 18, axis=0)
    c.box('consola', 'plastico', (.745, -.115, .690), (.09, .225, .080), .008, None, 1, False)
    c.box('consola', 'pantalla', (.788, -.115, .690), (.010, .185, .052), .003, None, 1, False)
    c.box('consola', 'cromo', (.7935, -.115, .700), (.002, .100, .018), 0, None, 1, False)
    for y in (-.042, -.188):
        c.lathe('consola', 'cromo', [(0, .016), (.009, .015), (.010, 0)], (.792, y, .692), 14, axis=0)
    for y in np.linspace(-.155, -.075, 5):
        c.box('consola', 'reversa', (.795, y, .675), (.006, .013, .007), .001, None, 1, False)
    # ---- between the seats: gear lever, four-wheel-drive lever, handbrake
    c.box('consola', 'plastico', (1.12, 0, .425), (.62, .17, .055), .014, cells=2, mirror=False)
    boot = [(.066, .445)]
    for j in range(5):
        r = .062 - .009 * j
        boot += [(r, .452 + .016 * j), (r - .010, .460 + .016 * j)]
    boot += [(.012, .545), (0, .546)]
    c.lathe('palanca', 'negro', boot, (.94, 0, 0), 20, 40, axis=2)
    c.rod('palanca', 'negro', [(.94, 0, .53), (.945, 0, .62)], .008, 8, mirror=False)
    c.lathe('palanca', 'negro', [(.010, .605), (.018, .62), (.023, .645), (.020, .668), (.010, .678), (0, .680)], (.946, 0, 0), 18, 60, axis=2)
    for t, dx in (('1 3', -.0055), ('2 4 R', .0055)):
        c.letters('detalle pomo', 'reversa', t, (.946 + dx, 0, .6795), .0062, (0, -1, 0), (-1, 0, 0), .001)
    c.rod('palanca', 'cromo', [(1.09, -.045, .445), (1.075, -.045, .545)], .006, 8, mirror=False)
    c.box('palanca', 'negro', (1.073, -.045, .565), (.034, .026, .046), .010, tilt(-.15), 1, False)
    c.letters('palanca', 'stop', '4WD', (1.091, -.045, .568), .010, (0, -1, 0), (0, 0, 1), .001)
    c.rod('palanca', 'negro', [(1.36, .02, .44), (1.24, .02, .495), (1.16, .02, .530)], .013, 10, mirror=False)
    for y, w in ((.45, .055), (.35, .055), (.255, .045)):
        c.box('pedales', 'negro', (.565, y, .44), (.012, w, .062), .004, tilt(.55), 1, False)
        c.rod('pedales', 'negro', [(.56, y, .45), (.53, y, .54), (.51, y, .69)], .007, 6, mirror=False)
    # ---- column and wheel
    c.box('columna', 'plastico', (.80, .355, .762), (.24, .10, .075), .02, tilt(-.42), 1, False)
    for k in (-1, 1):
        c.rod('columna', 'negro', [(.85, .355 + k * .03, .820), (.845, .355 + k * .13, .830), (.845, .355 + k * .16, .833)], .008, 8, mirror=False)
    steering(c, np.array([.940, .355, .835]), .42)
    D.key(c, (.915, .285, .758))
    # ---- mirror, visors
    g = screen(np.array(0.), np.array(.90))
    c.rod('retrovisor', 'negro', [g + [.02, 0, 0], g + [.05, 0, -.030]], .007, 8, mirror=False)
    c.box('retrovisor', 'negro', g + [.062, 0, -.050], (.022, .235, .058), .010, tilt(.12), 1, False)
    c.box('retrovisor', 'espejo', g + [.0735, 0, -.050], (.002, .215, .044), 0, tilt(.12), 1, False)
    c.box('retrovisor', 'techo_int', (1.02, .29, 1.295), (.15, .36, .016), .007, tilt(.10), 1)


def steering(c, at, lean):
    """Thin rim and a tall trapezoid pad that flares into two low spokes."""
    n, u, y = np.array([cos(lean), 0, sin(lean)]), np.array([-sin(lean), 0, cos(lean)]), np.array([0, 1, 0])
    P = lambda a, b, o=0.: at + y * a + u * b + n * o
    t, q = np.linspace(0, 2 * np.pi, 57), np.linspace(0, 2 * np.pi, 11)[:-1]
    rows = np.stack([[P(np.cos(a) * (.189 + .0125 * np.cos(b)), np.sin(a) * (.189 + .0125 * np.cos(b)), .0145 * np.sin(b)) for b in q] for a in t])
    c.sheet('volante', 'plastico', rows, None, False, closed=True)
    pad = rounded([(-.060, .045), (.060, .045), (.082, -.045), (-.082, -.045)], .012)
    c.sweep('volante', 'plastico_claro', [P(0, 0, -.025), P(0, 0, .018), P(0, 0, .026)], pad, up=tuple(u), mirror=False, scale=[1, 1, .94])
    c.box('volante', 'pantalla', P(0, -.030, .0265), (.003, .038, .015), .001, np.stack([n, y, u], 1), 1, False)
    for s in (-1, 1):
        a = np.array([P(s * .050, -.030, -.006), P(s * .095, -.052, -.006), P(s * .140, -.088, -.003), P(s * .158, -.105, 0)])
        c.sweep('volante', 'plastico', along(a, count=9), rounded([(-.034, -.009), (.034, -.009), (.034, .009), (-.034, .009)], .007), up=tuple(n), mirror=False, scale=np.linspace(1.35, .65, 9))
