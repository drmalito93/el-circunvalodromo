"""Cabin of the Renault 18, after a Colombian car: tan dash, tall black
console and pleated tan seats. Seat and wheel positions follow the sectioned
drawing with the interior sizes."""
import numpy as np
from shapely.geometry import Polygon

import detalles as D
from malla import along, curve, line, rounded, spline, unit


def tilt(a):
    """Rotation about the car's width: positive leans the top backwards."""
    return np.array([[np.cos(a), 0, np.sin(a)], [0, 1, 0], [-np.sin(a), 0, np.cos(a)]])


def pleats(axis, count, width, depth, face, half):
    """Stitch lines pressed in the padded face of a cushion."""
    def shape(v):
        v = v.copy()
        w = np.clip((np.abs(v[:, axis]) / (width / 2)), 0, 1)
        crown = 1 - w ** 4
        top = v[:, face] * 1.0
        k = np.clip(top / half, 0, 1)
        groove = np.abs(np.sin(np.pi * (v[:, axis] / width + .5) * count)) ** .4
        v[:, face] += np.sign(half) * k * (.018 * crown - depth * (1 - groove))
        return v
    return shape


def seat(c, x, y, wide, name, rest=True, mirror=True):
    n = max(7, round(wide / .058))
    c.box(name, 'tela', (x, y, .425), (.50, wide, .15), .05, tilt(-.13), (4, n * 4, 1), mirror, pleats(1, n, wide - .03, .016, 2, .07))
    a = .36
    up = np.array([np.sin(a), 0, np.cos(a)])
    foot = np.array([x + .215, y, .435])
    c.box(name, 'tela', foot + up * .285, (.13, wide - .01, .60), .05, tilt(a), (1, n * 4, 5), mirror, lambda v: pleats(1, n, wide - .03, .016, 0, -.06)(v))
    if rest:
        head = foot + up * .665
        c.box(name, 'tela', head, (.095, .27, .165), .042, tilt(a - .06), (1, 3, 2), mirror)
        for s in (-.06, .06):
            c.rod(name, 'cromo', [head + [0, s, 0] - up * .13, head + [0, s, 0]], .006, 8, mirror)
        c.box(name, 'chasis', (x, y, .315), (.40, wide - .08, .10), .01, cells=1, mirror=mirror)


def cabin(c, side, rail, roof, screen, back, X, Z, WF, WR, trim_f, trim_r, quarter):
    F = c.frame
    # ---- lining of the roof, the pillars and the doors
    x = np.linspace(.90, 2.27, 26)
    s = np.linspace(-1, 1, 25)
    ye = side(x, rail(x))[:, 1] - .030
    p = np.stack([roof(np.full(25, a), s * b) - np.c_[0 * s, 0 * s, .026 + .012 * s ** 8] for a, b in zip(x, ye)])
    c.sheet('cielo', 'techo_int', p, (0, 0, -1), False)
    for f, row, sgn in ((screen, 0, 1), (back, -1, -1)):
        e = f(np.abs(s), np.full(25, .955)) * [1, 0, 1]
        e[:, 1] = f(np.abs(s), np.full(25, .955))[:, 1] * np.sign(s)
        c.sheet('cielo', 'techo_int', np.stack([e + [.012 * sgn, 0, -.012], (e + p[row]) / 2 + [0, 0, -.012], p[row]]), (0, 0, -1), False)
    top = np.c_[x, rail(x) + .004]
    upper = Polygon(np.r_[[[.545, .895], [.60, .925]], [[.88, 1.300]], top[1:-1], [[2.31, 1.30], [2.66, .985], [2.66, .895]]]).buffer(0)
    holes = [dict(at=Polygon(t).buffer(-.004), mat=None, wall='negro', deep=-.03) for t in (trim_f, trim_r)]
    c.panel('forro paral', 'habano_claro', side, upper, holes, .06, offset=-.040)
    for f, x0, x1 in ((screen, .012, 0), (back, -.012, 0)):
        t = np.linspace(-.01, 1, 14)
        a = f(np.full(14, .955), t)
        inside = side(np.clip(a[:, 0] + (.10 if f is screen else -.10), .55, 2.66), a[:, 2])
        c.sheet('forro paral', 'habano_claro', [a + [x0, 0, -.012], (a + inside) / 2 + [x0, -.02, -.012], inside - [0, .04, 0]], None)
    card = [(.47, .30), (2.06, .30), (2.14, .50), (2.26, .66), (2.36, .70), (2.36, .905), (.47, .905)]
    b = np.linspace(.47, 2.36, 30)
    lip = side(b, np.full(30, .905))
    c.sheet('puerta', 'negro', [lip - [0, .008, -.004], lip - [0, .062, 0]], (0, 0, 1))
    c.panel('puerta', 'habano', side, [(.335, .60), (.36, .45), (.36, .28), (.50, .28), (.50, .90), (.335, .86)], step=.08, offset=-.064)
    joint = line([(1.44, .29), (1.445, .92)], .055)
    pocket = rounded([(.60, .335), (.92, .335), (.92, .50), (.60, .50)], .02)
    insert = lambda a, b: rounded([(a, .56), (b, .56), (b, .80), (a, .80)], .015)
    pull = lambda a: rounded([(a, .745), (a + .105, .745), (a + .105, .795), (a, .795)], .012)
    fluted = lambda u, v: side(u, v) - np.stack([0 * u, .058 + .006 * np.abs(np.sin((u + .5 * v) * np.pi / .085)) ** .4 * 0 + .004 * (1 - np.abs(np.sin((u - .55 * v) * np.pi / .075)) ** .5), 0 * u], -1)
    c.panel('puerta', 'habano', side, card, [
        dict(at=joint, mat='negro', depth=.012, wall='negro'),
        dict(at=insert(.80, 1.38), mat=None), dict(at=insert(1.52, 2.02), mat=None),
        dict(at=pocket, mat='negro', depth=.004, wall='negro'),
        dict(at=line([(.47, .315), (2.06, .315)], .03), mat='alfombra')], .06, offset=-.062)
    for a, b in ((.80, 1.38), (1.52, 2.02)):
        c.panel('puerta', 'habano_claro', fluted, insert(a, b), step=.0125, offset=0)
    for a, wide in ((.92, .40), (1.56, .32)):
        z = .625
        q = along([(a, z - .02), (a + .05, z), (a + wide - .06, z), (a + wide, z + .035)], count=16)
        path = side(q[:, 0], q[:, 1]) - [0, .092, 0]
        c.sweep('puerta', 'habano', path, rounded([(-.03, -.022), (.03, -.03), (.03, .024), (-.03, .018)], .014), limit=60)
        y = side(a - .06, .77)[1]
        c.box('puerta', 'negro', (a - .055, y - .064, .77), (.115, .014, .058), .005, cells=1)
        c.box('puerta', 'cromo', (a - .055, y - .073, .77), (.075, .010, .022), .004, cells=1)
        m = side(a + .02, .50) - [0, .072, 0]
        c.lathe('puerta', 'negro', [(0, -.022), (.020, -.020), (.024, .012)], m, 16, mirror=True)
        c.rod('puerta', 'negro', [m - [0, .015, 0], m + [.05, -.020, -.05], m + [.085, -.020, -.078]], .008, 8)
        c.rod('puerta', 'negro', [m + [.085, -.012, -.078], m + [.085, -.052, -.078]], .011, 10)
    # ---- floor, tunnel, bulkhead and shelf
    xs = np.array([.27, .33, .42, .52, .70, .95, 1.2, 1.5, 1.68, 1.80, 1.86, 2.1, 2.3])
    lift = np.array([.50, .35, .13, .035, 0, 0, 0, 0, 0, .0, .05, .06, .06])
    ys = np.array([0, .06, .095, .115, .135, .16, .30, .50, .66, .72, .75])
    hz = np.array([.405, .40, .385, .34, .29, .265, .258, .258, .262, .285, .36])
    p = np.stack([np.stack([np.full(len(ys), a), ys, np.maximum(hz, .258 + b) + (0 if b < .1 else .0)], 1) for a, b in zip(xs, lift)])
    c.sheet('piso int', 'alfombra', p, (0, 0, 1))
    D.mat(c, .80, .40, .268, .40, .34, 'negro')
    D.mat(c, 1.62, .40, .268, .26, .34, 'negro', 9)
    # ---- rear quarters, closed behind the bench
    c.panel('forro atras', 'habano', side, [(2.10, .60), (2.20, .60), (2.26, .645), (2.62, .645), (2.70, .55), (2.70, .905), (2.10, .905)], step=.08, offset=-.050)
    D.well(c, side, 2.438, .292, .282, .322, 'habano')
    # ---- belts, handles, pins, lamp and loudspeakers
    D.belt(c, side, 1.443, 1.16, .34, .905, (1.24, .105, .47))
    D.grab(c, side, 1.02, 1.24, 1.285, 'habano_claro', False)
    D.grab(c, side, 1.62, 1.84, 1.285, 'habano_claro')
    D.pin(c, side, 1.37, .905)
    D.pin(c, side, 2.20, .905)
    D.dome(c, (1.45, 0, 1.363))
    m = side(.76, .418)
    D.speaker(c, m - [0, .066, 0], .070, 1)
    D.recliner(c, 1.31, .365 + .262, .455, 1)
    q = np.linspace(-1, 1, 21)
    b0 = back(np.abs(q), np.zeros(21)) * [1, 0, 1]
    b0[:, 1] = q * .66
    shelf = np.stack([np.c_[np.full(21, 2.42), q * .60, np.full(21, .925)], b0 + [-.02, 0, -.020], b0 + [.03, 0, -.06]])
    c.sheet('repisa', 'negro', shelf, (0, 0, 1), False)
    D.speaker(c, (2.515, .42, .930), .078, 2, 1)
    # ---- seats
    seat(c, 1.10, .365, .52, 'silla')
    n = 19
    c.box('banca', 'tela', (1.97, 0, .425), (.44, 1.12, .17), .05, tilt(-.11), (4, n * 4, 1), False, pleats(1, n, 1.09, .015, 2, .08))
    up = np.array([np.sin(.40), 0, np.cos(.40)])
    c.box('banca', 'tela', np.array([2.27, 0, .43]) + up * .29, (.13, 1.12, .60), .05, tilt(.40), (1, n * 4, 4), False, pleats(1, n, 1.09, .015, 0, -.06))
    c.box('banca', 'tela', np.array([2.29, .60, .43]) + up * .44, (.12, .13, .30), .04, tilt(.40), 2)
    # clear of the wheel well
    c.box('banca', 'habano', (2.27, .545, .50), (.34, .05, .32), .02)
    c.box('banca', 'habano', (2.27, .60, .685), (.34, .13, .10), .03)
    # ---- dash
    yy = np.r_[np.linspace(-.705, -.675, 3), np.linspace(-.66, .66, 45), np.linspace(.675, .705, 3)]
    rows = []
    for y in yy:
        e = np.clip((.705 - abs(y)) / .03, 0, 1) ** .5
        g = screen(np.array(min(abs(y) / .70, 1.)), np.array(.02))
        tray = np.clip((-.135 - y) / .02, 0, 1) * np.clip((y + .60) / .02, 0, 1)
        well = np.clip((y - .085) / .02, 0, 1) * np.clip((.650 - y) / .02, 0, 1)
        front = g[0] + .012
        d = np.array([(front, g[2] - .035), (front + .06, .945), (.60, .952 - .050 * tray - .06 * well), (.700, .945 - .052 * tray - .055 * well), (.728, .935 - .040 * well), (.752, .912 - .022 * well), (.768, .87), (.765, .815), (.748, .775), (.70, .752), (.56, .750)])
        d[:, 0] = front + (d[:, 0] - front) * (.90 + .10 * e)
        d = spline(d, None) if False else d
        rows.append(np.c_[d[:, 0], np.full(len(d), y), d[:, 1]])
    p = np.stack(rows)
    fine = []
    s = np.linspace(0, p.shape[1] - 1, 34)
    from scipy.interpolate import PchipInterpolator
    p = PchipInterpolator(np.arange(p.shape[1]), p, axis=1)(s)
    c.sheet('tablero', 'habano', p, (1, 0, 1), False)
    for i in (0, -1):
        c.solid('tablero', 'habano', np.r_[p[i], [p[i].mean(0)]], [[j, j + 1, p.shape[1]] for j in range(p.shape[1] - 1)], mirror=False)
    scuttle(c, screen, .70, .33, .40)
    # knee panel and glove box
    for y0, y1, deep in ((-.665, -.145, 0), (.145, .665, .02)):
        c.box('tablero', 'negro', (.655, (y0 + y1) / 2, .705), (.13, y1 - y0, .115), .018, tilt(-.35), 1, False)
    c.box('tablero', 'cromo', (.716, -.40, .725), (.008, .05, .014), .003, tilt(-.35), 1, False)
    # vents at both ends and over the console
    def vent(y, z, w, h, x=.768, lean=0., slats=6):
        T = tilt(lean)
        at = np.array([x, y, z])
        c.box('tablero', 'negro', at, (.022, w, h), .005, T, 1, False)
        c.box('tablero', 'hueco', at + T @ [.0105, 0, 0], (.004, w - .018, h - .018), .001, T, 1, False)
        for i in range(slats):
            c.box('tablero', 'negro', at + T @ [.013, 0, (i / (slats - 1) - .5) * (h - .026)], (.008, w - .018, .0025), 0, T, 1, False)
        for i in range(3):
            c.box('tablero', 'negro', at + T @ [.013, (i / 2 - .5) * (w - .04), 0], (.007, .003, h - .018), 0, T, 1, False)
    vent(-.615, .842, .125, .062)
    vent(.632, .842, .10, .062)
    # ---- instrument hood
    hood = lambda w, h, r: rounded([(-w, -.02), (w, -.02), (w, h), (-w, h)], [.01, .01, r, r])
    cy = .375
    o, i = hood(.268, .135, .05), hood(.243, .110, .032)
    n = len(o)
    ring = lambda x, q, dz=0: np.c_[np.full(n, x) - q[:, 1] * .18 + .024, cy + q[:, 0], .925 + q[:, 1] + dz]
    rings = [ring(.52, o * [1, .75], -.0), ring(.66, o), ring(.785, o), ring(.797, (o + i) / 2 + (o - i) * .22), ring(.797, (o + i) / 2 - (o - i) * .30), ring(.785, i)]
    v = np.concatenate(rings)
    k = np.arange(n)
    f = np.concatenate([np.r_[np.c_[k + a * n, np.roll(k, -1) + a * n, np.roll(k, -1) + (a + 1) * n], np.c_[k + a * n, np.roll(k, -1) + (a + 1) * n, k + (a + 1) * n]] for a in range(5)])
    c.solid('visera', 'habano', v, f, 50, False)
    deep = np.concatenate([ring(.785, i), ring(.655, i * .97)])
    f = np.r_[np.c_[k, np.roll(k, -1), np.roll(k, -1) + n], np.c_[k, np.roll(k, -1) + n, k + n]]
    c.solid('visera', 'negro', deep, f, 50, False)
    c.solid('visera', 'negro', ring(.655, i * .97), [[0, j, j + 1] for j in range(1, n - 1)], 50, False)
    c.box('visera', 'negro', (.744, .172, .972), (.05, .058, .115), .006, cells=1, mirror=False)
    for z in (.935, .972, 1.009):
        c.lathe('visera', 'cromo', [(0, .010), (.010, .009), (.012, 0)], (.768, .172, z), 14, axis=0)
    # dials
    from math import cos, sin
    T = tilt(-.18)
    def at(y, z, out=0.):
        return np.array([.722, 0, .982]) + T @ [out, 0, 0] + np.array([0, y, 0]) + T @ [0, 0, z]
    c.box('relojes', 'pantalla', at(.40, -.002), (.010, .355, .098), .003, T, 1, False)
    for y, r, u in ((.505, .038, 2.4), (.295, .038, 2.0)):
        for t in np.linspace(-.75, .75, 19):
            a = t * np.pi
            q = at(y - sin(a) * r, cos(a) * r - .010, .0056)
            c.box('relojes', 'reversa', q, (.001, .0018, .007), 0, T @ np.array([[1, 0, 0], [0, cos(a), -sin(a)], [0, sin(a), cos(a)]]), 1, False)
        q = np.array([at(y, -.010, .008), at(y + sin(u) * r * .85, cos(u) * r * .85 - .010, .008)])
        c.rod('relojes', 'direccional', q, .0011, 5, mirror=False)
    for y in (.385, .415):
        c.box('relojes', 'reversa', at(y, -.008, .0056), (.001, .018, .026), 0, T, 1, False)
    for j, y in enumerate(np.linspace(.27, .53, 14)):
        c.box('relojes', ('reversa', 'direccional', 'stop')[min(2, j // 5)], at(y, .038, .0056), (.001, .010, .007), 0, T, 1, False)
    # ---- console
    a, b = np.array([.762, 0, .885]), np.array([.905, 0, .435])
    d = unit(b - a)
    lean = -np.arctan2(d[0], -d[2])
    T = tilt(lean)
    L = np.linalg.norm(b - a)
    mid = (a + b) / 2
    c.box('consola', 'negro', mid - T @ [.05, 0, 0], (.12, .245, L), .008, T, 1, False)
    for y in (-.131, .131):
        c.box('consola', 'habano', mid + T @ [-.06, 0, 0] + [0, y, 0], (.165, .020, L + .03), .008, T, 1, False)
    c.box('consola', 'habano', a + T @ [-.03, 0, .012], (.10, .28, .030), .012, T, 1, False)
    on = lambda s, y=0, o=0.: a + d * s + T @ [.010 + o, 0, 0] + np.array([0, y, 0])
    vent(-.058, on(.05)[2], .108, .062, on(.05)[0], lean)
    vent(.058, on(.05)[2], .108, .062, on(.05)[0], lean)
    c.box('consola', 'pantalla', on(.122), (.014, .19, .052), .003, T, 1, False)
    for y in (-.082, .082):
        c.lathe('consola', 'cromo', [(0, .012), (.009, .011), (.010, 0)], on(.122, y, .008), 14, axis=0)
    c.box('consola', 'cromo', on(.112, 0, .0072), (.001, .10, .016), 0, T, 1, False)
    for y in np.linspace(-.05, .05, 5):
        c.box('consola', 'reversa', on(.137, y, .008), (.004, .016, .006), .001, T, 1, False)
    c.box('consola', 'pantalla', on(.188), (.014, .20, .055), .003, T, 1, False)
    c.box('consola', 'stop', on(.178, .02, .0072), (.001, .12, .004), 0, T, 1, False)
    for y in np.linspace(-.06, .06, 5):
        c.box('consola', 'negro', on(.200, y, .010), (.012, .020, .014), .003, T, 1, False)
    c.box('consola', 'hueco', on(.275, -.035, .0005), (.004, .135, .085), .004, T, 1, False)
    c.box('consola', 'pantalla', on(.26, .078), (.008, .06, .05), .004, T, 1, False)
    c.lathe('consola', 'cromo', [(0, .010), (.012, .010), (.014, 0)], on(.305, .078), 16, axis=0)
    c.box('consola', 'negro', on(.36, 0, .004), (.016, .20, .055), .006, T, 1, False)
    for k, y in enumerate(np.linspace(-.072, .072, 5)):
        c.box('detalle suiche', 'pantalla', on(.36, y, .014), (.012, .025, .034), .003, T, 1, False)
        c.box('detalle suiche', 'stop' if k == 4 else 'reversa', on(.352, y, .0204), (.001, .009, .006), 0, T, 1, False)
    # ---- gear lever, handbrake, pedals
    c.box('consola', 'negro', (1.04, 0, .405), (.30, .19, .05), .012, cells=1, mirror=False)
    boot = [(.068, .425)]
    for j in range(5):
        r = .064 - .009 * j
        boot += [(r, .432 + .018 * j), (r - .010, .441 + .018 * j)]
    boot += [(.012, .535), (0, .536)]
    c.lathe('palanca', 'negro', boot, (1.03, 0, 0), 20, 40, axis=2)
    c.rod('palanca', 'negro', [(1.03, 0, .52), (1.025, 0, .60)], .008, 8, mirror=False)
    c.lathe('palanca', 'negro', [(.010, .585), (.017, .60), (.021, .635), (.020, .655), (.012, .667), (0, .669)], (1.024, 0, 0), 18, 60, axis=2)
    for t, dx in (('1 3 5', -.0055), ('2 4 R', .0055)):
        c.letters('detalle pomo', 'reversa', t, (1.024 + dx, 0, .6680), .0062, (0, -1, 0), (-1, 0, 0), .001)
    c.rod('palanca', 'negro', [(1.32, 0, .40), (1.20, 0, .455), (1.13, 0, .485)], .012, 10, mirror=False)
    for y, w in ((.46, .055), (.36, .055), (.265, .045)):
        c.box('pedales', 'negro', (.555, y, .42), (.012, w, .062), .004, tilt(.55), 1, False)
        c.box('pedales', 'cromo', (.551, y, .42), (.012, w + .008, .070), .004, tilt(.55), 1, False)
        c.rod('pedales', 'negro', [(.55, y, .43), (.52, y, .52), (.50, y, .68)], .007, 6, mirror=False)
    # ---- steering column and wheel
    c.box('columna', 'negro', (.79, .37, .780), (.26, .085, .075), .02, tilt(-.44), 1, False)
    for s in (-1, 1):
        c.rod('columna', 'negro', [(.84, .37 + s * .03, .845), (.835, .37 + s * .13, .855), (.835, .37 + s * .16, .858)], .007, 8, mirror=False)
    steering(c, np.array([.925, .37, .855]), .44)
    D.key(c, (.905, .300, .775))
    # ---- mirror and visors
    g = screen(np.array(0.), np.array(.90))
    c.rod('retrovisor', 'negro', [g + [.02, 0, 0], g + [.05, 0, -.035]], .007, 8, mirror=False)
    c.box('retrovisor', 'negro', g + [.062, 0, -.055], (.022, .235, .058), .010, tilt(.12), 1, False)
    c.box('retrovisor', 'espejo', g + [.0735, 0, -.055], (.002, .215, .044), 0, tilt(.12), 1, False)
    dice(c, g + [.062, 0, -.080])
    c.box('retrovisor', 'techo_int', (.965, .30, 1.312), (.15, .36, .016), .007, tilt(.12), 1)


def scuttle(c, screen, wide, front, low):
    """Black shelf and bulkhead that close the dash against the windscreen."""
    s = np.linspace(-1, 1, 41)
    e = screen(np.abs(s), np.full(41, .012))
    e[:, 1] = s * wide
    a, b = e - [.012, 0, .012], e + [.016, 0, -.040]
    d = np.c_[np.full(41, front), s * (wide - .03), np.full(41, .72)]
    f = np.c_[np.full(41, front), s * (wide - .03), np.full(41, low)]
    c.sheet('tablero', 'negro', [e + [.004, 0, .004], a, b], (0, 0, 1), False)
    c.sheet('tablero', 'negro', [b, d, f], (1, 0, 0), False)


def dice(c, hook):
    """A pair of furry dice on strings of unequal length."""
    rng = np.random.default_rng(18)
    for y, drop, spin in ((-.020, .105, .5), (.026, .150, -.35)):
        at = hook + [.004, y, -drop]
        c.rod('dados', 'negro', [hook, hook + [.002, y * .6, -.02], at + [0, 0, .024]], .0011, 5, mirror=False)
        M = np.array([[np.cos(spin), -np.sin(spin), 0], [np.sin(spin), np.cos(spin), 0], [0, 0, 1]]) @ tilt(.12)

        def fur(v):
            return v * (1 + rng.uniform(-.045, .045, (len(np.unique(v.round(5), axis=0)), 1))[np.unique(v.round(5), axis=0, return_inverse=True)[1].ravel()])
        c.box('dados', 'felpa', at, (.050, .050, .050), .013, M, 4, False, fur)
        d = .012
        faces = {(0, 1): [(0, 0), (-d, -d), (d, d), (-d, d), (d, -d)], (0, -1): [(-d, -d), (d, d)], (1, 1): [(-d, -d), (0, 0), (d, d)], (1, -1): [(-d, -d), (-d, d), (d, -d), (d, d)],
                 (2, -1): [(-d, -d), (-d, 0), (-d, d), (d, -d), (d, 0), (d, d)], (2, 1): [(0, 0)]}
        for (ax, sign), spots in faces.items():
            for a, b in spots:
                q = np.zeros(3)
                q[ax], q[(ax + 1) % 3], q[(ax + 2) % 3] = sign * .0255, a, b
                size = np.full(3, .0085)
                size[ax] = .0035
                c.box('dados', 'puntos', at + M @ q, size, 0, M, 1, False)


def steering(c, at, lean):
    """Two-spoke wheel with a wide padded boss. lean is the column's rake."""
    n = np.array([np.cos(lean), 0, np.sin(lean)])
    u = np.array([-np.sin(lean), 0, np.cos(lean)])
    y = np.array([0, 1, 0])
    P = lambda a, b, o=0.: at + y * a + u * b + n * o
    R = .188
    t = np.linspace(0, 2 * np.pi, 57)
    ring = np.array([P(np.cos(a) * R, np.sin(a) * R) for a in t])
    q = np.linspace(0, 2 * np.pi, 11)[:-1]
    rows = np.stack([[P(np.cos(a) * (R + .0135 * np.cos(b)), np.sin(a) * (R + .0135 * np.cos(b)), .0155 * np.sin(b)) for b in q] for a in t])
    c.sheet('volante', 'negro', rows, None, False, closed=True)
    M = np.stack([n, y, u], 1)
    # the padded boss: wide, lower at the sides, with a raised middle
    boss = rounded([(-.066, .046), (.066, .046), (.094, -.020), (.086, -.056), (-.086, -.056), (-.094, -.020)], [.02, .02, .03, .016, .016, .03])
    c.sweep('volante', 'negro', [P(0, 0, -.028), P(0, 0, .012), P(0, 0, .020), P(0, 0, .023)], boss, up=tuple(u), mirror=False, scale=[1, 1, .965, .90], limit=30)
    lid = rounded([(-.046, .034), (.046, .034), (.060, -.042), (-.060, -.042)], .012)
    c.sweep('volante', 'negro', [P(0, 0, .018), P(0, 0, .0255), P(0, 0, .0275)], lid, up=tuple(u), mirror=False, scale=[1, 1, .95], limit=30)
    for s in (-1, 1):
        a = np.array([P(s * .045, -.012, -.008), P(s * .095, -.030, -.008), P(s * .14, -.072, -.004), P(s * .166, -.088, 0)])
        c.sweep('volante', 'negro', along(a, count=9), rounded([(-.036, -.011), (.036, -.011), (.036, .011), (-.036, .011)], .009), up=tuple(n), mirror=False, scale=np.linspace(1.3, .7, 9))
    e = P(0, -.002, .0285)
    ring = np.array([[0, .017], [.013, 0], [0, -.017], [0, -.011], [.0085, 0], [0, .011]])
    for s in (-1, 1):
        c.solid('volante', 'cromo', [e + y * a * s + u * b for a, b in ring], [[0, 1, 5], [1, 4, 5], [1, 2, 4], [2, 3, 4]], mirror=False)
