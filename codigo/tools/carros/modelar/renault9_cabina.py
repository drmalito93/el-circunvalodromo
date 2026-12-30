"""Cabin of the Renault 9 Máximo, after Juan's photographs of Pipe's car: a
plain, narrow box over the clocks, a long open tray before the passenger, a
bright double line across the dash and a centre stack framed with another.
The mirror hangs well to the right: Pipe's grandfather was a big man."""
from math import cos, sin

import numpy as np
from scipy.interpolate import PchipInterpolator
from shapely.geometry import Polygon

from detalles import belt, dome, grab, key, mat, pin, speaker
from malla import along, line, rounded, unit
from mazda323_cabina import seat
from r18_cabina import tilt
from sprint_cabina import cushion, smooth

WHEEL, LEAN = np.array([.880, .350, .826]), .42
FLOOR = .262
MIRROR = -.125
Z = [.30, .35, .41, .56, .76, .90, .935, 1.32, 1.36]


def skin(x, z):
    """The flank of the body as the cabin sees it, a simple curve."""
    x, z = np.broadcast_arrays(np.asarray(x, float), np.asarray(z, float))
    y = np.interp(z, Z, [.72, .75, .762, .796, .812, .792, .772, .586, .56])
    return np.stack([x, y - .012 * smooth((.75 - x) / .3) - .03 * smooth((x - 2.2) / .5), z], -1)


foot = lambda y: np.interp(np.abs(y), [0, .40, .54, .65, .70, .74], [.372, .375, .400, .445, .490, .535])


def cabin(c, rhombus):
    # ---- lining of the roof, the pillars and the round of the rear window
    x = np.linspace(.985, 2.25, 24)
    s = np.linspace(-1, 1, 25)
    top = np.interp(x, [.98, 1.1, 1.4, 1.8, 2.1, 2.26], [1.322, 1.342, 1.366, 1.372, 1.362, 1.345]) - .026
    wide = np.interp(x, [.98, 1.05, 2.1, 2.26], [.559, .589, .584, .549])
    c.sheet('cielo', 'techo_int', np.stack([np.c_[np.full(25, a), s * w, t - .030 * np.abs(s) ** 5] for a, t, w in zip(x, top, wide)]), (0, 0, -1), False)
    for q in ([(.545, .905), (.76, 1.095), (.985, 1.285), (1.06, 1.322)], [(2.30, .965), (2.36, 1.02), (2.26, 1.20), (2.13, 1.322)]):
        p = skin(*along(q, count=14).T) - [0, .030, 0]
        front = q[0][0] < 1
        inner = p + ([-.055, -.045, .012] if front else [.16, -.045, .0])
        c.sheet('forro paral', 'techo_int' if not front else 'dash', [p + ([.030, .012, -.018] if front else [-.030, .012, -.01]), p, inner], (0, -1, 0))
    # the middle pillar, and the frame over the doors
    q = [(1.352, .93), (1.47, .93), (1.548, 1.33), (1.468, 1.33)]
    c.panel('forro paral', 'techo_int', skin, q, step=.06, offset=-.040)
    e = skin(np.linspace(1.03, 2.13, 20), np.full(20, 1.318)) - [0, .012, 0]
    c.sheet('forro paral', 'techo_int', [e + [0, 0, -.030], e + [0, -.020, -.027], e + [0, -.060, -.004]], (0, -1, -.4))
    belt(c, lambda a, b: skin(a, b), 1.42, 1.18, .33, .90, (1.38, .085, .49))
    pin(c, lambda a, b: skin(a, b), 1.30, .925)
    pin(c, lambda a, b: skin(a, b), 2.10, .945)
    doors(c)
    floor(c)
    # ---- seats, all in grey cloth
    seat(c, 1.165, .350, .50)
    bench(c)
    # ---- parcel shelf with its two speakers
    q = np.linspace(-1, 1, 21)
    deck = [np.c_[np.full(21, a), q * w, np.full(21, z)] for a, w, z in ((2.315, .70, .60), (2.318, .70, .925), (2.335, .70, .940), (2.55, .69, .958), (2.765, .66, .968), (2.775, .66, .93))]
    c.sheet('repisa', 'panel', np.stack(deck), (-.2, 0, 1), False)
    speaker(c, (2.50, .43, .955), .078, 2, 1)
    dash(c)
    console(c)
    steering(c, WHEEL, LEAN, rhombus)
    # ---- the mirror: its foot sits right of the middle, as in the photographs
    g = np.array([.905, MIRROR, 1.292])
    c.box('retrovisor', 'negro', g + [.012, 0, .002], (.030, .034, .046), .006, tilt(-.6), 1, False)
    c.rod('retrovisor', 'negro', [g + [.018, 0, -.010], g + [.052, 0, -.052]], .007, 8, mirror=False)
    yaw = np.array([[cos(.10), sin(.10), 0], [-sin(.10), cos(.10), 0], [0, 0, 1]])
    T = yaw @ tilt(.12)
    c.box('retrovisor', 'negro', g + [.062, 0, -.062], (.026, .250, .066), .010, T, 1, False)
    c.box('retrovisor', 'espejo', g + [.062, 0, -.062] + T @ [.0135, 0, 0], (.002, .232, .052), 0, T, 1, False)
    # ---- black visors that meet in the middle, and the lamp console behind
    for s_ in (-1, 1):
        c.box('visera sol', 'vinilo', (1.045, s_ * .275, 1.306), (.160, .500, .020), .009, tilt(.20), (2, 4, 1), False)
        c.rod('visera sol', 'negro', [(.975, s_ * .535, 1.306), (.970, s_ * .02, 1.314)], .006, 8, mirror=False)
    c.box('cielo', 'gris', (1.200, 0, 1.325), (.130, .190, .034), .010, None, 1, False)
    dome(c, (1.190, 0, 1.306))
    grab(c, lambda a, b: skin(a, b), 1.18, 1.40, 1.285, 'negro', False)


def doors(c):
    """Dark vinyl on top, grey cloth in the middle, vinyl again at the foot."""
    CLOTH = lambda a, b, d: Polygon(rounded([(a, .465), (b, .465), (b + d, .800), (a, .800)], .02))
    grip = Polygon(rounded([(.700, .715), (.840, .715), (.840, .785), (.700, .785)], .014))
    pocket = Polygon(rounded([(.62, .325), (1.22, .325), (1.22, .435), (.66, .435)], .02))
    card = [(.50, .30), (1.345, .30), (1.335, .55), (1.352, .928), (.55, .905)]
    c.panel('puerta', 'dash', skin, card, [dict(at=pocket, mat='negro', depth=-.022, wall='negro'), dict(at=CLOTH(.60, 1.290, .012), mat='tela', depth=.003, wall='dash'),
            dict(at=line([(.60, .4625), (1.29, .4625)], .004), mat='filete', depth=-.001), dict(at=grip.buffer(.012), mat='negro', depth=-.004, wall='negro'), dict(at=grip, mat='hueco', depth=.016, wall='negro')], .05, offset=-.056)
    c.box('puerta', 'cromo', skin(.780, .748) - [0, .056, 0], (.082, .008, .020), .004, cells=1)
    back = [(1.450, .30), (1.95, .30), (2.10, .43), (2.24, .56), (2.296, .60), (2.296, .950), (1.478, .930)]
    c.panel('puerta', 'dash', skin, back, [dict(at=Polygon(rounded([(1.50, .465), (2.02, .465), (2.235, .660), (2.235, .815), (1.51, .805)], .02)), mat='tela', depth=.003, wall='dash'),
            dict(at=Polygon(rounded([(1.60, .705), (1.76, .705), (1.76, .795), (1.60, .795)], .018)), mat='negro', depth=-.004, wall='negro')], .05, offset=-.056)
    c.box('puerta', 'cromo', skin(1.68, .75) - [0, .064, 0], (.082, .008, .020), .004, cells=1)
    for a, b, z0, z1 in ((.55, 1.352, .905, .928), (1.478, 2.296, .930, .950)):
        x = np.linspace(a, b, 26)
        z = np.linspace(z0, z1, 26)
        e = skin(x, z)
        c.sheet('puerta', 'vinilo', [e - [0, .004, -.012], e - [0, .030, -.010], e - [0, .052, 0], e - [0, .060, .020], e - [0, .058, .050]], (0, -1, 1))
    # armrest that is also the pull, and the small square of the mirror
    for a, wide in ((.98, .30), (1.86, .26)):
        q = along([(a, .640), (a + .05, .648), (a + wide - .05, .648), (a + wide, .640)], count=14)
        c.sweep('puerta', 'vinilo', skin(q[:, 0], q[:, 1]) - [0, .088, 0], rounded([(-.028, -.018), (.030, -.026), (.030, .020), (-.028, .016)], .011), limit=60)
    c.solid('puerta', 'negro', [skin(.545, .905) - [0, .030, 0], skin(.665, .905) - [0, .030, 0], skin(.655, .995) - [0, .030, 0]], [[0, 1, 2]])
    # kick panel, post between the doors and the trim beside the bench
    c.panel('forro pie', 'negro', skin, [(.33, .26), (.50, .26), (.55, .905), (.42, .87), (.36, .60)], step=.06, offset=-.052)
    c.panel('forro pie', 'dash', skin, [(1.335, .28), (1.46, .28), (1.485, .935), (1.345, .930)], step=.06, offset=-.042)
    c.panel('forro pie', 'vinilo', skin, [(1.94, .28), (2.36, .28), (2.36, .955), (2.285, .955), (2.285, .60), (2.10, .43)], step=.06, offset=-.050)


def floor(c):
    xs = np.array([.27, .33, .42, .54, .72, 1.00, 1.26, 1.52, 1.66, 1.80, 1.88, 2.12, 2.36])
    lift = np.array([.60, .40, .15, .035, 0, 0, 0, 0, 0, 0, .05, .06, .06])
    ys = np.array([0, .055, .085, .105, .125, .15, .30, .50, .655, .705, .740])
    hz = np.array([.385, .38, .365, .33, .295, FLOOR + .007, FLOOR, FLOOR, FLOOR + .004, .30, .36])
    c.sheet('piso int', 'alfombra', np.stack([np.stack([np.full(len(ys), a), ys, np.maximum(hz, FLOOR + b)], 1) for a, b in zip(xs, lift)]), (0, 0, 1))
    mat(c, .86, .385, FLOOR + .008, .44, .36, 'negro', 11)
    for y, w in ((.450, .055), (.350, .055), (.250, .045)):
        c.box('pedales', 'negro', (.555, y, .415), (.012, w, .062), .004, tilt(.55), 1, False)
        c.rod('pedales', 'negro', [(.550, y, .43), (.520, y, .52), (.500, y, .70)], .007, 6, mirror=False)


def bench(c):
    T, at = tilt(-.11), np.array([1.93, 0, .425])
    c.box('banca', 'tela', at, (.45, 1.24, .165), .05, T, (4, 12, 1), False)
    U, up, base = tilt(.36), np.array([sin(.36), 0, cos(.36)]), np.array([2.140, 0, .43])
    c.box('banca', 'tela', base + up * .270, (.12, 1.28, .53), .05, U, (1, 12, 4), False)
    for s in (-1, 1):
        c.box('banca', 'tela', at + T @ [.005, s * .300, .070], (.42, .575, .060), .026, T, (14, 14, 1), False, cushion(.56, .006, .012, 2, .03, (-.14, .14)))
        c.box('banca', 'tela', base + up * .275 + U @ [-.050, s * .300, 0], (.050, .575, .46), .022, U, (1, 14, 14), False, cushion(.56, .006, .010, 0, -.02, (-.14, .14)))
        c.box('banca', 'dash', base + up * .30 + U @ [-.0745, s * .004, 0], (.004, .006, .40), 0, U, 1, False)


def vent(c, y, z, w, h, x, lean=0., slats=5, across=0, obj='tablero'):
    T, at = tilt(lean), np.array([x, y, z])
    c.box(obj, 'negro', at, (.024, w, h), .004, T, 1, False)
    c.box(obj, 'hueco', at + T @ [.0115, 0, 0], (.004, w - .012, h - .012), .001, T, 1, False)
    for i in range(slats):
        c.box(obj, 'negro_claro', at + T @ [.0125, 0, (i / (slats - 1) - .5) * (h - .020)], (.012, w - .012, .0030), 0, T @ tilt(-.4), 1, False)
    for i in range(across):
        c.box(obj, 'negro', at + T @ [.0145, ((i + 1) / (across + 1) - .5) * (w - .012), 0], (.007, .0030, h - .012), 0, T, 1, False)


def dash(c):
    cy = WHEEL[1]
    L, R_ = cy + .238, cy - .222
    # ---- one moulding from door to door. Its rows are sections at each y
    yy = np.unique(np.r_[np.linspace(-.742, .742, 88), -.585, -.600, .070, .085, R_ - .03, R_ - .01, R_, L, L + .01].round(4))
    rows = []
    for y in yy:
        f = foot(y) + .006
        e = np.clip((.748 - abs(y)) / .030, 0, 1) ** .5
        w = smooth((.090 - y) / .030) * smooth((y + .640) / .050)
        d = np.array([(f, .940), (.525, .953), (.548, .950 - .012 * w), (.562, .948 - .046 * w), (.590, .946 - .052 * w), (.660, .944 - .050 * w), (.686, .941 - .036 * w), (.704, .936 - .002 * w), (.730, .925), (.746, .898), (.750, .862), (.747, .838),
                      (.732, .830), (.728, .806), (.720, .740), (.712, .690), (.690, .676), (.56, .680)])
        k = smooth((y - R_ + .012) / .016) * smooth((L + .008 - y) / .016)
        d[:, 0] -= k * np.where(d[:, 1] > .79, np.maximum(d[:, 0] - .652, 0), 0)
        # behind the stack and at the knees the lower half steps back
        d[:, 0] -= np.where(d[:, 1] < .81, .055, 0) * smooth((y - .10) / .03)
        d[:, 0] = f + (d[:, 0] - f) * (.90 + .10 * e)
        rows.append(np.c_[d[:, 0], np.full(len(d), y), d[:, 1]])
    p = np.stack(rows)
    p = PchipInterpolator(np.arange(p.shape[1]), p, axis=1)(np.linspace(0, p.shape[1] - 1, 69))
    c.sheet('tablero', 'dash', p, (1, 0, 1), False)
    for i in (0, -1):
        c.solid('tablero', 'dash', np.r_[p[i], [p[i].mean(0)]], [[j, j + 1, p.shape[1]] for j in range(p.shape[1] - 1)], mirror=False)
    # divider of the tray, and the slots for the screen
    c.box('tablero', 'dash', (.622, -.330, .905), (.100, .007, .034), .003, None, 1, False)
    for y0, y1 in ((-.52, -.10), (.08, .50)):
        c.box('tablero', 'hueco', (.452, (y0 + y1) / 2, .9475), (.014, y1 - y0, .004), .001, tilt(-.10), 1, False)
        c.box('tablero', 'negro_claro', (.452, (y0 + y1) / 2, .949), (.004, y1 - y0 - .01, .003), 0, tilt(-.10), 1, False)
    # vents: a pair beside the clocks, one at each end
    for y in (.006, -.108):
        vent(c, y, .880, .106, .064, .745, .05, 6)
    c.box('tablero', 'negro', (.757, -.051, .880), (.010, .007, .030), .002, None, 1, False)
    for s in (-1, 1):
        vent(c, s * .672, .880, .092, .062, .743, .05, 6)
        c.box('tablero', 'negro_claro', (.757, s * .618, .880), (.008, .008, .030), .002, None, 1, False)
    # the bright double line, from the clocks to the passenger's door
    yl = np.linspace(-.735, .115, 30)
    for z, r in ((.8415, .0024), (.8335, .0014)):
        bow = np.interp(yl, [-.742, -.715, .2], [.730, .7495, .7495])
        c.sweep('tablero', 'filete', np.c_[bow + (.001 if z > .84 else -.006), yl, np.full(30, z)], [(-.002, -r), (.002, -r), (.002, r), (-.002, r)], mirror=False)
    c.sweep('tablero', 'filete', [(.7495, .598, .8415), (.7495, .66, .8415), (.735, .735, .8415)], [(-.002, -.0024), (.002, -.0024), (.002, .0024), (-.002, .0024)], mirror=False)
    # glove box with its hollow handle, and the slats of the speaker
    T = tilt(-.12)
    c.box('tablero', 'dash', (.722, -.362, .756), (.022, .370, .118), .006, T, 1, False)
    c.box('tablero', 'hueco', (.721, -.362, .756), (.016, .378, .126), .004, T, 1, False)
    c.box('tablero', 'negro', (.7345, -.340, .776), (.006, .082, .034), .003, T, 1, False)
    c.box('tablero', 'hueco', (.7375, -.340, .772), (.003, .070, .020), .001, T, 1, False)
    c.box('tablero', 'negro', (.7385, -.340, .784), (.006, .070, .007), .002, T, 1, False)
    for i in range(10):
        c.box('tablero', 'hueco', (.7255, -.575 - .0125 * i, .758), (.006, .0045, .082), 0, T @ np.array([[1, 0, 0], [0, .985, .17], [0, -.17, .985]]), 1, False)
    # panel at the knees, with its own slats at the left and the cold start knob
    c.box('tablero', 'dash', (.680, cy + .04, .735), (.060, .56, .130), .014, tilt(-.24), 2, False)
    for i in range(8):
        c.box('tablero', 'hueco', (.7115 - .0030 * i, .580, .775 - .0115 * i), (.005, .120, .0045), 0, tilt(-.24), 1, False)
    c.lathe('tablero', 'negro_claro', [(0, .034), (.010, .033), (.012, .024), (.007, .020), (.007, 0)], (.705, .478, .742), 16, axis=0)
    # ---- box of the clocks: flat top, plain edges, right side cut on the slant
    def shape(l, r, z0, z1, k):
        q = rounded([(l, z0), (l, z1), (r, z1), (r, z0)], [.004, k, k, .004])
        return along(np.r_[q, q[:1]], count=57)[:-1]
    o, i_ = shape(L, R_, .806, 1.006, .016), shape(L - .012, R_ + .012, .822, .992, .010)
    n = len(o)
    lean = lambda x, q: np.c_[np.full(n, x) - (q[:, 1] - .90) * .20, q]
    low = shape(L + .004, R_ - .050, .806, .966, .020)
    mid = shape(L + .002, R_ - .026, .806, .997, .018)
    rings = [lean(.535, low), lean(.640, mid), lean(.752, o), lean(.768, o), lean(.773, (o * 2 + i_) / 3), lean(.773, (o + i_ * 2) / 3), lean(.768, i_)]
    k = np.arange(n)
    loft = lambda m: np.concatenate([np.r_[np.c_[k + a * n, np.roll(k, -1) + a * n, np.roll(k, -1) + (a + 1) * n], np.c_[k + a * n, np.roll(k, -1) + (a + 1) * n, k + (a + 1) * n]] for a in range(m)])
    c.solid('visera', 'dash', np.concatenate(rings), loft(6)[:, ::-1], 40, False)
    c.solid('visera', 'dash', np.r_[rings[0], [rings[0].mean(0)]], [[(j + 1) % n, j, n] for j in range(n)], 40, False)
    deep = [lean(.768, i_), lean(.672, i_ * [1, 1])]
    c.solid('visera', 'negro', np.concatenate(deep), loft(1)[:, ::-1], 40, False)
    c.solid('visera', 'negro', np.r_[deep[1], [deep[1].mean(0)]], [[(j + 1) % n, j, n] for j in range(n)], 50, False)
    # clocks for the traffic version and the previews. The game draws its own
    T, m = tilt(.20), np.array([.690, cy + .008, .908])
    on = lambda y, z, out=0.: m + T @ [out, y, z]
    c.box('relojes', 'pantalla', on(0, 0), (.006, .40, .135), .002, T, 1, False)
    for y, r, u in ((.095, .052, 2.2), (-.095, .052, 1.9)):
        for t in np.linspace(-.72, .72, 17):
            a = t * np.pi
            c.box('relojes', 'direccional', on(y - sin(a) * r, cos(a) * r - .004, .0036), (.001, .0018, .007), 0, T @ np.array([[1, 0, 0], [0, cos(a), -sin(a)], [0, sin(a), cos(a)]]), 1, False)
        c.rod('relojes', 'stop', [on(y, -.004, .005), on(y + sin(u) * r * .85, cos(u) * r * .85 - .004, .005)], .0011, 5, mirror=False)


def console(c):
    """The stack leans back and runs into a low tunnel with the long lever."""
    T, mid = tilt(-.20), np.array([.752, -.012, .665])
    on = lambda y, z, out=0.: mid + T @ [.030 + out, y, z]
    W, H = .236, .300
    c.box('consola', 'dash', mid + T @ [-.022, 0, 0], (.104, W + .042, H + .036), .012, T, 1, False)
    c.box('consola', 'negro', on(0, 0, -.001), (.008, W, H), .002, T, 1, False)
    frame = rounded([(-W / 2 - .003, -H / 2), (-W / 2 - .003, H / 2), (W / 2 + .003, H / 2), (W / 2 + .003, -H / 2)], [.004, .016, .016, .004])
    c.sweep('consola', 'filete', [on(a, b, .003) for a, b in along(frame, count=48)], [(-.0025, -.002), (.0025, -.002), (.0025, .002), (-.0025, .002)], up=tuple(T @ [1, 0, 0]), mirror=False)
    # top row: lighter, two window switches with the lock between, a blank
    c.lathe('consola', 'negro_claro', [(0, .007), (.0125, .007), (.015, .005), (.017, 0)], on(.082, .116, .003), 22, axis=0)
    c.lathe('consola', 'negro', [(0, .012), (.009, .011), (.010, .005)], on(.082, .116, .003), 18, axis=0)
    for y, w in ((.038, .020), (.013, .017), (-.012, .020)):
        c.box('consola', 'negro_claro', on(y, .116, .005), (.010, w, .036), .003, T, 1, False)
        for z in (.009, -.009) if w == .020 else (.003,):
            c.box('consola', 'reversa' if w == .020 else 'stop', on(y, .116 + z, .0104), (.0006, .005, .006), 0, T, 1, False)
    c.box('consola', 'pantalla', on(-.068, .116, .003), (.004, .070, .036), .002, T, 1, False)
    c.box('consola', 'lamina', on(-.068, .118, .0054), (.0006, .034, .012), 0, T, 1, False)
    # heater: temperature slides beside a red bar, the fan has a wedge
    c.box('consola', 'hueco', on(.054, .018, .0025), (.004, .110, .128), .002, T, 1, False)
    c.box('consola', 'direccional', on(.094, .026, .0050), (.0008, .006, .078), 0, T, 1, False)
    c.box('consola', 'negro', on(.080, .018, .0050), (.002, .010, .108), 0, T, 1, False)
    c.box('consola', 'negro_claro', on(.080, -.026, .0110), (.016, .020, .012), .003, T, 1, False)
    for i, a in enumerate(np.linspace(-.9, 1.1, 6)):
        c.box('consola', 'reversa', on(.040 - sin(a) * .027, .026 + cos(a) * .027, .0050), (.0008, .002, .005 + .001 * i), 0, T, 1, False)
    c.box('consola', 'negro_claro', on(.040, .020, .0110), (.016, .032, .012), .004, T, 1, False)
    # three keys, the choke with its ring, a blank
    for i, y in enumerate((-.026, -.058, -.090)):
        c.box('consola', 'negro_claro', on(y, .068, .006), (.012, .029, .026), .003, T, 1, False)
        c.box('consola', 'reversa', on(y, .068, .0124), (.0008, .010, .007), 0, T, 1, False)
    c.lathe('consola', 'lamina', [(.013, .0040), (.0155, .0045), (.0165, 0)], on(-.058, .034, .003), 20, axis=0)
    c.lathe('consola', 'negro_claro', [(0, .016), (.008, .015), (.010, .004), (.010, 0)], on(-.058, .034, .003), 18, axis=0)
    c.box('consola', 'pantalla', on(-.058, -.024, .003), (.005, .098, .058), .002, T, 1, False)
    # radio
    c.box('consola', 'hueco', on(0, -.094, .002), (.004, .204, .066), .002, T, 1, False)
    c.box('consola', 'negro', on(0, -.094, .006), (.012, .188, .052), .003, T, 1, False)
    c.lathe('consola', 'cromo', [(0, .014), (.011, .013), (.013, .004), (.013, 0)], on(.074, -.090, .012), 20, axis=0)
    c.box('consola', 'pantalla', on(-.020, -.086, .0125), (.0012, .118, .022), 0, T, 1, False)
    c.box('consola', 'stop', on(-.008, -.086, .0134), (.0006, .046, .008), 0, T, 1, False)
    for y in np.linspace(-.066, .034, 6):
        c.box('consola', 'negro_claro', on(y, -.111, .0125), (.003, .013, .006), .001, T, 1, False)
    # ---- low part, gaiter in rings, long lever
    foot_ = lambda v: np.c_[v[:, 0], v[:, 1], v[:, 2] - .06 * smooth((v[:, 0] + .10) / .30) * (v[:, 2] > 0)]
    c.box('consola', 'dash', (.975, -.006, .425), (.42, .215, .130), .016, None, (6, 2, 1), False, foot_)
    c.box('consola', 'negro', (1.265, 0, .385), (.24, .150, .050), .014, None, 2, False)
    base = np.array([1.015, -.006, .462])
    for i in range(7):
        w = .066 - .0068 * i
        c.lathe('palanca', 'negro', [(w * .80, -.001), (w, .004), (w, .008), (w * .80, .015)], base + [-.0045 * i, 0, .0150 * i], 24, 30, axis=2)
    c.rod('palanca', 'negro', [(.990, -.006, .555), (.966, -.006, .640), (.960, -.006, .690)], .0065, 10, mirror=False)
    c.lathe('palanca', 'negro', [(.008, .668), (.013, .676), (.021, .694), (.0245, .712), (.0225, .728), (.0165, .735), (0, .7365)], (.958, -.006, 0), 24, 60, axis=2)
    g = lambda a, b: np.array([.958 - b, -.006 + a, .7372])
    for a in (-.008, 0, .008):
        c.box('palanca', 'reversa', g(a, 0), (.014, .0014, .0006), 0, None, 1, False)
    c.box('palanca', 'reversa', g(0, 0), (.0014, .0175, .0006), 0, None, 1, False)
    # hand brake between the seats
    c.box('palanca', 'negro', (1.360, 0, .405), (.15, .070, .045), .012, None, 1, False)
    c.rod('palanca', 'negro', [(1.415, 0, .412), (1.295, 0, .458)], .011, 12, mirror=False)
    c.rod('palanca', 'negro', [(1.295, 0, .458), (1.190, 0, .496)], .0155, 14, mirror=False)
    c.lathe('palanca', 'cromo', [(0, -.008), (.007, -.006), (.007, .010)], (1.185, 0, .498), 12, axis=0)


def steering(c, at, lean, rhombus):
    """Thick black rim, a deep rectangular pad with the rhombus, and a pair of
    flat plates at each side: two arms with a bridge between them."""
    n, u, y = np.array([cos(lean), 0, sin(lean)]), np.array([-sin(lean), 0, cos(lean)]), np.array([0, 1., 0])
    P = lambda a, b, o=0.: at + y * a + u * b + n * o
    R, M = .189, np.stack([n, y, u], 1)
    c.box('columna', 'negro', at - n * .135 - u * .012, (.190, .105, .100), .022, M, 1, False)
    key(c, at - n * .080 + y * -.066 - u * .024)
    # Pipe's key ring carries the maker's rhombus
    c.pieces.pop(('detalle llave', 'stop'))
    rhombus('detalle llave', at - n * .080 + y * -.066 - u * .024 + [.046, .002, -.050], (0, -1, 0), (0, 0, 1), .015, .024, .36, .003)
    for s in (-1, 1):
        c.rod('columna', 'negro', [P(s * .040, .010, -.066), P(s * .125, .020, -.062)], .0060, 8, mirror=False)
        c.box('columna', 'negro_claro', P(s * .160, .024, -.059), (.013, .075, .022), .004, M, 1, False)
    t = np.linspace(0, 2 * np.pi, 73)
    q = np.linspace(0, 2 * np.pi, 13)[:-1]
    rows = np.stack([[P(cos(a) * (R + .0150 * cos(b)), sin(a) * (R + .0150 * cos(b)), .0155 * sin(b)) for b in q] for a in t])
    c.sheet('volante', 'vinilo', rows, None, False, closed=True)
    flat = lambda deep: (lambda a, b: at + np.asarray(a)[..., None] * y + np.asarray(b)[..., None] * u + np.asarray(deep(a, b))[..., None] * n)
    pad = Polygon(rounded([(-.070, -.050), (.070, -.050), (.066, .046), (-.066, .046)], .012))
    top = lambda a, b: .020 + .006 * (1 - (np.asarray(a) / .07) ** 2) + .006 * (1 - ((np.asarray(b) + .002) / .05) ** 2)
    c.panel('volante', 'vinilo', flat(top), pad, [dict(at=pad.buffer(-.0004), mat='vinilo', depth=0, wall='vinilo', deep=.044)], .010, out=tuple(n), mirror=False)
    # the plates, seen from the driver: +a is the driver's left
    for s in (-1, 1):
        arm = lambda r, d: (s * r * cos(np.radians(d)), r * sin(np.radians(d)))
        rim = [arm(.180, d) for d in np.linspace(24, -27, 9)]
        plate = Polygon(rounded([(s * .055, .034), (s * .095, .040), *rim, (s * .095, -.050), (s * .055, -.044)], .003)).buffer(0)
        slot = Polygon(rounded([(s * .0905, .022), (s * .108, .027), (s * .108, -.034), (s * .0905, -.030)], .005))
        gap = Polygon(rounded([(s * .121, .034), arm(.1625, 13.5), arm(.169, 6), arm(.171, -3), arm(.169, -11), arm(.1625, -18.5), (s * .121, -.040)], .007))
        dish = lambda a, b: -.008 + .010 * smooth((np.hypot(a, b) - .09) / .09)
        c.panel('volante', 'negro', flat(dish), plate, [dict(at=plate.buffer(-.0004), mat='negro', depth=0, wall='negro', deep=.012), *(dict(at=g, mat=None, wall='negro_claro', deep=.012) for g in (slot, gap))], .014, out=tuple(n), mirror=False)
        for d in (19.5, -22.5):
            a = arm(.176, d)
            c.box('volante', 'vinilo', P(a[0], a[1], .001), (.021, .030, .024), .006, M @ np.array([[1, 0, 0], [0, cos(np.radians(d)), -s * sin(np.radians(d))], [0, s * sin(np.radians(d)), cos(np.radians(d))]]), 1, False)
    c.box('volante', 'negro', P(0, 0, -.030), (.034, .110, .080), .010, M, 1, False)
    for k in (1., .52):
        rhombus('volante', P(0, 0, .0325), tuple(-y), tuple(u), .0112 * k, .0165 * k, .30, .0018)
