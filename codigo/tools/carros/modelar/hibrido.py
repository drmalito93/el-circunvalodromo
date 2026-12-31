"""Short hybrid bus of TransMilenio: a Volvo B215RH with doors on both sides.

usage: python3 hibrido.py salida.glb

Drawn from scratch over street photographs of the ones on the Carrera Septima
(Mapillary, CC BY-SA), used only to look at and to measure. The chassis figures
are Volvo's: 6.0 m between axles, 295/80 R22.5 tyres, 2.40 and 3.14 m of
chassis ahead of and behind them. The body is 12.1 m long, 2.55 wide and 3.27
high, read from the photographs, so it is approximate.

The whole wall is one surface, as in buseta.py: u runs round the plan from the
middle of the nose to the middle of the tail and z is the height. The game
paints it with the same two coordinates (src/cars/bogota/hibrido.js), so the
plan here and the one there must agree. The cabin is drawn by the game.
"""
import sys

import numpy as np
from shapely import segmentize
from shapely.geometry import Point, Polygon

from malla import Car, arch, curve, line, rounded

WB, R, TRACK = 6.0, .505, 1.075
XF, XR, W = -2.65, 9.45, 1.275
AF, NF, AR, NR = .62, 2.9, .30, 4.4
c = Car()
step = lambda t: np.clip(t, 0, 1) ** 2 * (3 - 2 * np.clip(t, 0, 1))

# ---- plan: half a superellipse at each end, joined by straight sides
q = np.linspace(0, np.pi / 2, 6001)
nose = np.c_[XF + AF - AF * np.cos(q) ** (2 / NF), W * np.sin(q) ** (2 / NF)]
tail = np.c_[XR - AR + AR * np.sin(q) ** (2 / NR), W * np.cos(q) ** (2 / NR)]
plan = np.r_[nose, tail]
run = np.r_[0, np.cumsum(np.linalg.norm(np.diff(plan, axis=0), axis=1))]
keep = np.r_[True, np.diff(run) > 1e-9]
plan, run = plan[keep], run[keep]
END = run[-1]
U0 = float(np.interp(XF + AF + .01, plan[:, 0], run)) - .01
us = lambda x: np.asarray(x) - (XF + AF) + U0
uf = lambda y: float(np.interp(y, plan[plan[:, 0] < 0][:, 1], run[plan[:, 0] < 0]))
ur = lambda y: float(np.interp(-np.asarray(y), -plan[plan[:, 0] > 9][:, 1], run[plan[:, 0] > 9]))
x_at = lambda u: np.interp(u, run, plan[:, 0])

rake = curve((.36, .060), (.60, .010), (.90, 0), (1.25, .030), (1.60, .100), (2.0, .205), (2.5, .345), (3.02, .50))
lean = curve((.36, -.05), (.75, 0), (1.55, -.010), (2.1, -.045), (2.6, -.090), (3.02, -.14))
narrow = curve((.36, .985), (.75, 1), (1.8, 1), (2.2, .992), (2.6, .975), (3.02, .950))
# the bumper stands out from the mask
LIP, OUT = .860, .022
bulge = lambda z: OUT * step((LIP - z) / .035)


def wall(u, z):
    u, z = np.broadcast_arrays(np.asarray(u, float), np.asarray(z, float))
    x, y = np.interp(np.abs(u), run, plan[:, 0]), np.interp(np.abs(u), run, plan[:, 1])
    out, back = bulge(z), np.clip(XF + AF - x, 0, None)
    x, y = x - out * back / AF, y * (1 + out / W * step(back / .12))
    x = x + rake(z) * step((-.55 - x) / 1.5) ** .8 + lean(z) * step((x - (XR - 1.04)) / .9)
    return np.stack([x, y * narrow(z) * np.sign(np.where(u == 0, 1, u)), z], -1)


def on(u, z, off=0., s=1):
    """Points at a distance from the wall, on either side."""
    u, z = np.broadcast_arrays(np.atleast_1d(np.asarray(u, float)), np.asarray(z, float))
    p, n = c.frame(wall, np.c_[u, z], (0, 1, 0))
    return (p + n * off) * [1, s, 1]


class Side:
    """Which side a piece goes on: 1 driver, -1 doors."""
    def __init__(self, s):
        self.s = s
        self.fn = lambda u, v: wall(u, v) * [1, s, 1]

    def panel(self, obj, mat, outline, cuts=(), step=.05, offset=0, folds=()):
        c.panel(obj, mat, self.fn, outline, cuts, step, (0, self.s, 0), False, offset, folds)

    def plate(self, obj, mat, outline, off, deep=None, step=.05):
        """A raised piece with its edge."""
        g = Polygon(outline) if not hasattr(outline, 'geom_type') else outline
        self.panel(obj, mat, g, [dict(at=g.buffer(-.0004), mat=mat, depth=0, wall=mat, deep=deep or off)], step, off)

    def strip(self, obj, mat, u, z, r=.010, off=.004, sides=8):
        c.rod(obj, mat, on(u, z, off, self.s), r, sides, False)

    def disc(self, obj, mat, profile, u, z, sides=36, off=0.):
        """A turned piece that sits on the wall and faces the way it faces."""
        p, n = c.frame(wall, np.array([[u, z]]), (0, 1, 0))
        n = n[0]
        across = np.cross([0, 0, 1.], n)
        across /= np.linalg.norm(across)
        turn = np.array([n, across, np.cross(n, across)]).T
        before = len(c.pieces.get((obj, mat), []))
        c.lathe(obj, mat, profile, (0, 0, 0), sides, axis=0)
        v, m, f, w = c.pieces[obj, mat][before]
        v, m = v @ turn.T + p[0] + n * off, m @ turn.T
        s = self.s
        c.pieces[obj, mat][before] = (v * [1, s, 1], m * [1, s, 1], f if s > 0 else f[:, ::-1], w)


box = lambda a, b, z0, z1, r=.05: Polygon(rounded([(a, z0), (b, z0), (b, z1), (a, z1)], r))
UX = lambda a, b, *k: box(float(us(a)), float(us(b)), *k)
RAIL = 2.96
crown = curve((-2.7, 3.12), (-1.6, 3.20), (.5, 3.25), (7, 3.25), (8.8, 3.20), (9.5, 3.13))
LOW, HIGH = 1.93, 2.80
ZA, RA, RB = .50, .655, .625
FA, BA = (arch(float(us(x)), ZA, RA, RB, 41, 2.1) for x in (0, WB))
# Driver's window: its foot drops towards the nose.
CAB = Polygon(rounded([(float(us(-2.02)), 1.22), (float(us(-1.45)), 1.30), (float(us(-1.02)), 1.72), (float(us(-1.02)), 2.52), (float(us(-2.02)), 2.52)], [.05, .16, .16, .06, .05]))
# (from, to, foot, top) on the station side and on the kerb side
LEFT = [(-.86, 1.10, LOW, HIGH), (4.26, 5.40, LOW, HIGH), (5.50, 6.64, LOW, HIGH), (6.74, 7.88, LOW, HIGH), (8.27, 8.86, 2.16, 2.72)]
RIGHT = [(-.70, .86, LOW, HIGH), (.96, 2.36, LOW, HIGH), (4.02, 5.22, LOW, HIGH), (5.32, 6.60, LOW, HIGH)]
# On the left the sill is level with the floor of the stations, 95 cm up.
STATION = [(1.30, 2.42), (2.86, 3.98)]
KERB = [(-1.98, -.90), (2.60, 3.76), (6.88, 8.04)]
SILL, STEP, DTOP = 1.02, .47, 2.80
LIMIT = uf(1.09)
foot = lambda u: 1.36 + .10 * (np.abs(u) / LIMIT) ** 3
arc = np.linspace(-.3, LIMIT, 40)
SCREEN = Polygon(np.r_[np.c_[arc, foot(arc)], np.c_[arc[::-1], 0 * arc + 2.90 - .05 * np.clip(arc[::-1] / LIMIT, 0, 1) ** 3]]).buffer(-.09, 12).buffer(.09, 12).intersection(box(0, 9, 0, 9, 0))
# the narrow pane that turns the corner, behind the post of the screen
CORNER = Polygon(rounded([(uf(1.185), 1.12), (float(us(-2.13)), 1.12), (float(us(-2.13)), 2.72), (uf(1.165), 2.76)], .035))
BACK = Polygon(rounded([(ur(1.10), 1.90), (END + .3, 1.90), (END + .3, 2.88), (ur(1.09), 2.88)], .08)).intersection(box(0, END, 0, 9, 0))
# hollow of the lamps, that cuts the mask up to the bumper
EYE = Polygon(rounded([(uf(.67), .895), (uf(1.06), .905), (uf(1.10), 1.17), (uf(1.00), 1.20), (uf(.74), 1.04)], [.04, .04, .05, .06, .06]))
LAMPS = [(uf(.795), .965, .062), (uf(.955), 1.035, .078)]
BLINK = (uf(1.055), 1.125, .034)
FLOORLINE = .37
top_edge = [(u, RAIL) for u in np.linspace(0, END, 170)]
foot_of = lambda A: np.r_[[(A[0, 0], FLOORLINE)], A[A[:, 1] >= ZA - 1e-6], [(A[-1, 0], FLOORLINE)]]
low = np.r_[[(0, FLOORLINE)], foot_of(FA), foot_of(BA), [(END - 1.6, FLOORLINE + .06), (END, FLOORLINE + .12)]]
shell = Polygon(np.r_[low, top_edge[::-1]]).buffer(0)
REAR = [(1.375, .050, 'direccional'), (1.225, .066, 'direccional'), (1.055, .074, 'stop')]
YL = ur(1.125)

for s in (1, -1):
    S = Side(s)
    door = s < 0
    gates = [UX(a, b, STEP if door else SILL, DTOP, .02) for a, b in (KERB if door else STATION)]
    # Two leaves to each door. Those on the kerb have a sheet of steel at the foot, but for the first.
    leaves = [UX(a + k, a + k + (b - a) / 2 - .075, (1.76 if door and i else STEP + .30 if door else SILL + .09), DTOP - .07, .05) for i, (a, b) in enumerate(KERB if door else STATION) for k in (.045, (b - a) / 2 + .030)]
    glass = ([] if door else [CAB]) + [CORNER] + [UX(a, b, z0, z1, .075) for a, b, z0, z1 in (RIGHT if door else LEFT)]
    groove = lambda g, w=.005, d=.009: dict(at=g.boundary.buffer(w / 2) if hasattr(g, 'boundary') and g.geom_type == 'Polygon' else g, mat='hueco', depth=d, wall='hueco')
    cuts = []
    # lockers along the skirt
    for a, b in ((1.00, 1.76), (1.80, 2.52), (3.86, 4.55), (4.60, 5.25)) if door else ((.80, 1.60), (1.64, 2.70), (2.74, 3.80), (3.84, 5.25)):
        cuts.append(groove(UX(a, b, .43, .885, .015)))
    # the lid of the nose, and the panels of the tail
    cuts.append(groove(line([(uf(.640), LIP), (uf(.655), 1.02), (uf(.90), 1.27), (uf(1.02), 1.335)], .006)))
    cuts.append(groove(line([(END, 1.80), (ur(.93), 1.80), (ur(.93), .90), (END, .90)], .006)))
    cuts.append(groove(line([(float(us(7.99 if not door else 8.12)), 1.84), (float(us(9.12)), 1.84)], .005)))
    # the engine breathes through upright slots behind the wheel
    vents = [UX(8.36 + .088 * k, 8.405 + .088 * k, .60, 1.66, .015) for k in range(8)]
    cuts += [dict(at=g, mat='hueco', depth=.040, wall='pintura') for g in vents]
    # and through slats under the rear glass
    cuts += [dict(at=Polygon([(ur(.98), z), (END, z), (END, z + .034), (ur(.98), z + .034)]), mat='hueco', depth=.030, wall='pintura', open=END) for z in (1.545, 1.605, 1.665, 1.725)]
    for g in gates:
        a, z0, b, z1 = g.bounds
        cuts += [dict(at=g.buffer(.016), mat='negro', depth=.004, wall='negro'), dict(at=g, mat='pintura', depth=.022, wall='negro'),
                 dict(at=box((a + b) / 2 - .008, (a + b) / 2 + .008, z0, z1, .001), mat='hueco', depth=.034, wall='hueco')]
    cuts += [dict(at=g.buffer(.016), mat='negro', depth=.014, wall='negro') for g in leaves] + [dict(at=g, mat=None, wall='negro', deep=.036) for g in leaves]
    for g in glass:
        cuts += [dict(at=g.buffer(.030), mat='negro', depth=-.006, wall='negro'), dict(at=g, mat=None, wall='negro', deep=.022)]
    cuts += [dict(at=SCREEN.buffer(.020), mat='negro', depth=-.005, wall='negro', open=0), dict(at=SCREEN, mat=None, wall='negro', deep=.020, open=0)]
    # The rear glass is a black sheet with a clear field in it.
    cuts += [dict(at=BACK, mat='negro', depth=-.004, wall='negro', open=END), dict(at=(field := Polygon(rounded([(ur(1.01), 1.99), (END + .3, 1.99), (END + .3, 2.82), (ur(1.00), 2.82)], .06)).intersection(box(0, END, 0, 9, 0))), mat=None, wall='negro', deep=.016, open=END)]
    cuts += [dict(at=EYE, mat='grafito', depth=.040, wall='pintura')]
    # hollow of the tail lamps
    pod = Polygon(rounded([(YL - .095, .955), (YL + .095, .955), (YL + .080, 1.45), (YL - .080, 1.45)], .06))
    cuts += [dict(at=pod, mat='pintura', depth=.014, wall='pintura')]
    cuts += [dict(at=Polygon([(END - .28, .925), (END, .925), (END, 1.115), (END - .28, 1.115)]).buffer(0), mat='pintura', depth=.022, wall='pintura', open=END)]
    folds = [[(0, LIP - k * .009), (float(us(-2.06)), LIP - k * .009)] for k in range(5)]
    S.panel('lata', 'pintura', shell, cuts, .06, folds=folds)
    for g in glass:
        S.panel('ventana', 'vidrio', g.buffer(.004), step=.10, offset=-.012)
    for g in leaves:
        S.panel('ventana', 'vidrio', g.buffer(.004), step=.12, offset=-.030)
    S.panel('ventana', 'vidrio', SCREEN, step=.08, offset=-.010)
    S.panel('ventana', 'vidrio', field, step=.10, offset=-.009)

    # ---- window frames: fixed glass below, two sliding leaves above
    for g in glass:
        a, z0, b, z1 = g.bounds
        ring = np.array(segmentize(g.buffer(-.010), .12).exterior.coords)
        S.strip('marco', 'negro', ring[:, 0], ring[:, 1], .0085, -.006, 6)
        if g is CAB:
            S.strip('marco', 'negro', np.linspace(a + .02, b - .008, 6), 1.74, .012, -.006, 6)
            S.strip('marco', 'negro', np.full(2, float(us(-1.50))), np.array([1.74, z1 - .01]), .010, -.006, 6)
            continue
        if g is CORNER or z0 > 2:
            continue
        m = z0 + .53 * (z1 - z0)
        S.strip('marco', 'negro', np.linspace(a + .008, b - .008, 6), m, .013, -.006, 6)
        if b - a > .9:
            S.strip('marco', 'negro', np.full(2, (a + b) / 2), np.array([m, z1 - .008]), .010, -.006, 6)
            for k in (-1, 1):
                p = on((a + b) / 2 + k * .33 * (b - a), m + .20, -.004, s)[0]
                c.box('marco', 'negro', p, (.040, .014, .055), .005, cells=1, mirror=False)
    # ---- gutter, in the colour of the body
    g = np.linspace(float(us(-1.60)), END, 110)
    S.strip('canal', 'pintura', g, RAIL + .004, .013, .006, 8)

    # ---- lamps: two round ones and the blinker, on a dark plate
    for u, z, r in LAMPS:
        S.disc('farola', 'cromo', [(r * .90, -.035), (r * .96, -.005), (r * 1.04, .006), (r * 1.10, .002), (r * 1.12, -.035)], u, z)
        S.disc('farola', 'faro', [(0, -.048), (r * .40, -.044), (r * .72, -.032), (r * .92, -.008)], u, z)
        S.disc('farola', 'cromo', [(0, -.016), (r * .15, -.018), (r * .17, -.045)], u, z, 16)
        S.disc('farola', 'lente', [(0, .012), (r * .45, .010), (r * .78, .003), (r * .95, -.006)], u, z)
    u, z, r = BLINK
    S.disc('farola', 'cromo', [(r * .95, -.030), (r * 1.10, -.014), (r * 1.14, -.034)], u, z, 28)
    S.disc('farola', 'direccional', [(0, -.004), (r * .55, -.007), (r, -.020)], u, z, 28)

    # ---- bumpers: a slot in the front one, and the lip over it
    mouth = Polygon(rounded([(-1, .50), (uf(.62), .50), (uf(.70), .60), (-1, .60)], [0, .03, .03, 0])).intersection(box(0, 9, 0, 9, 0))
    S.plate('defensa', 'negro', mouth, .003)
    S.strip('defensa', 'grafito', np.linspace(0, uf(.64), 12), .55, .009, .008, 6)
    S.strip('defensa', 'pintura', np.linspace(0, float(us(-2.06)), 40), LIP - .006, .010, .002, 8)
    e = float(us(XR - .36))
    g = Polygon(rounded([(END, .49), (e, .455), (e, .885), (END, .885)], [0, .03, .03, 0]))
    S.panel('defensa trasera', 'pintura', g, [dict(at=g.buffer(-.0005), mat='pintura', depth=0, wall='pintura', deep=.05)], .05, .026)

    # ---- tail lamps, round and stacked
    for z, r, mat in REAR:
        S.disc('cola', 'negro', [(r * .98, -.012), (r * 1.10, .012), (r * 1.14, -.012)], YL, z, 32)
        S.disc('cola', mat, [(0, .026), (r * .55, .023), (r * .88, .015), (r, .004)], YL, z, 32)
        # the ring of diodes behind each lens
        for i in range(8 if r > .06 else 5):
            a = i * 2 * np.pi / (8 if r > .06 else 5)
            S.disc('cola', 'cromo', [(0, .003), (.007, .001), (.008, -.004)], YL + r * .55 * np.cos(a), z + r * .55 * np.sin(a), 8, .021)
    S.disc('ojo de gato', 'negro', [(.040, 0), (.042, .010), (.036, .012)], ur(.86), .655, 28)
    S.disc('ojo de gato', 'reversa', [(0, .014), (.020, .013), (.036, .009)], ur(.86), .655, 28)

    # ---- wheel arches: a lip and the well behind it
    for A, x0 in ((FA, 0), (BA, WB)):
        e = A[A[:, 1] > .38]
        S.strip('arco', 'pintura', e[:, 0], e[:, 1], .011, .003, 8)
        edge = on(e[:, 0], e[:, 1], .004, s)
        inner = edge - [0, s * .04, 0]
        deep = edge.copy()
        deep[:, 1] = s * .56
        c.sheet('arco', 'pintura', [edge, inner], None, False)
        c.sheet('guardabarro', 'chasis', [inner, deep], None, False)
        c.sheet('guardabarro', 'chasis', [deep, np.repeat([[x0, s * .56, .50]], len(deep), 0)], None, False)
    # ---- amber markers along the skirt, and hinges of the driver's door
    for x, z in ((-1.25 if not door else .82, .690), (2.0, .690), (4.05, .690), (5.02, .690), (7.2, .690)):
        S.plate('luz lateral', 'negro', UX(x - .052, x + .052, z - .026, z + .026, .012), .008)
        S.plate('luz lateral', 'direccional', UX(x - .042, x + .042, z - .018, z + .018, .008), .018, .010, .03)
    if door:
        for a, b in KERB:
            for k in (-.036, .036):
                m = float(us((a + b) / 2)) + k
                z = np.linspace(1.10, 1.70, 5)
                c.rod('manija', 'cromo', on(np.full(5, m), z, np.array([-.018, .010, .014, .010, -.018])[:, None], s), .0095, 8, False)
            # the edge of the first step, in yellow
            S.plate('umbral', 'amarillo', UX(a + .01, b - .01, STEP - .052, STEP - .008, .006), .016)
    else:
        for a, b in STATION:
            S.plate('umbral', 'amarillo', UX(a - .02, b + .02, SILL - .075, SILL - .012, .006), .020)
    for x in (.74, WB + .74):
        c.box('faldilla', 'negro', (x, s * 1.03, .36), (.012, .38, .40), .003, cells=1, mirror=False)

    # ---- mirrors: black, hung from the top corner on a bent arm
    top = on(uf(1.20), 2.74, .0, s)[0]
    head = np.array([-2.62, s * 1.46, 2.10])
    c.rod('brazo', 'negro', [top, top + [-.16, s * .10, .055], [head[0] - .02, head[1] - s * .02, 2.60], head + [0, 0, .20]], .016, 10, False)
    c.rod('brazo', 'negro', [on(float(us(-2.09)), 1.86, 0, s)[0], [head[0] + .03, head[1] - s * .05, 1.86], head - [0, 0, .24]], .010, 8, False)
    a = -.25 * s
    face = np.array([[np.cos(a), -np.sin(a), 0], [np.sin(a), np.cos(a), 0], [0, 0, 1]])
    c.box('espejo ext', 'negro', head, (.085, .215, .50), .035, face, 2, False)
    c.box('espejo luna', 'espejo', head + face @ [.043, 0, .055], (.003, .180, .33), .001, face, 1, False)
    c.box('espejo luna', 'espejo', head + face @ [.043, 0, -.175], (.003, .180, .10), .001, face, 1, False)

    # ---- wipers parked over the foot of the glass, both leaning the same way
    f, t = (.66, .10) if s > 0 else (.05, .66)
    a, b = on(uf(f), float(foot(uf(f))) - .035, .030, s)[0], on(uf(t), float(foot(uf(t))) + (.12 if s > 0 else .055), .020, s)[0]
    d = (b - a) / np.linalg.norm(b - a)
    c.rod('escobilla', 'negro', [a, (a + b) / 2 + [-.030, 0, .012], b - [.008, 0, 0]], .0075, 8, False)
    c.lathe('escobilla', 'negro', [(0, .018), (.020, .014), (.024, -.030)], a, 16, axis=0)
    k = np.linspace(-.34, .34, 9)
    # The blade follows the glass, so it is drawn on the wall.
    side = lambda w: np.where(w >= 0, 1, -1)
    y0, y1 = s * uf(t), s * uf(f)
    us_ = y0 + (y1 - y0) / abs(y1 - y0) * (k + .10)
    blade = np.array([on(abs(w), float(foot(abs(w))) + .055 + (.075 if s > 0 else .0) * (1 - (i / 8)), .008, 1 if w >= 0 else -1)[0] for i, w in enumerate(us_)])
    c.rod('escobilla', 'negro', blade, .0065, 6, False)

# ---- centre pieces of the tail: third stop lamp and lamp of the plate
S = Side(1)
S.disc('cola', 'negro', [(.056, -.004), (.062, .010), (.066, -.004)], END, 1.845, 32)
S.disc('cola', 'stop', [(0, .022), (.030, .020), (.050, .012), (.057, .003)], END, 1.845, 32)
p = on(END, 1.135, 0)[0]
c.box('luz placa', 'negro', p + [.012, 0, 0], (.045, .20, .022), .008, cells=1, mirror=False)

# ---- roof: from the gutter up to a spine along the middle
CUTS = [float(us(x)) for x in (-1.05, -.62, 1.75, 6.95, 8.05, 8.50)]
half = np.unique(np.r_[np.linspace(0, END, 130), CUTS])
u = np.r_[-half[::-1], half[1:]]
e = wall(u, np.full(len(u), RAIL))
spine = np.c_[np.clip(e[:, 0], XF + 1.70, XR - 1.30), 0 * u]
k = 1 - np.cos(np.linspace(0, np.pi / 2, 16))


def dome(drop=0., inset=0.):
    rows = []
    for t in k:
        t = inset + (1 - inset) * t
        xy = e[:, :2] + (spine - e[:, :2]) * t
        f = (1 - (1 - t) ** 2.9) ** (1 / 2.9)
        rows.append(np.c_[xy, RAIL + (crown(xy[:, 0]) - RAIL) * f - drop])
    return np.array(rows)


# Red in the middle and silver at both ends, with a slash of green in each.
D = dome()
c.sheet('cielo', 'techo_int', dome(.030, .03), (0, 0, -1), False)
zc = lambda x, y=0.: float(RAIL + (crown(x) - RAIL) * (1 - (abs(y) / 1.20) ** 2.9) ** (1 / 2.9))
ends = [-1.] + CUTS + [END]
for i, mat in enumerate(('plata', 'verde', 'plata', 'techo', 'plata', 'verde', 'plata')):
    a, b = ends[i], ends[i + 1]
    for s in ((1,) if i == 0 else (1, -1)):
        k_ = (np.abs(u) <= b + 1e-9) if i == 0 else (u * s >= a - 1e-9) & (u * s <= b + 1e-9)
        c.sheet('techo', mat, D[:, k_], (0, 0, 1), False)
for x in (-.6, .8, 2.2, 3.6, 5.0, 6.4, 7.8):
    y = np.linspace(-1.10, 1.10, 25)
    c.sweep('costura', 'techo' if 1.75 < x < 6.95 else 'plata', np.stack([np.full(25, x), y, [zc(x, a) for a in y]], 1), [(-.009, -.002), (.009, -.002), (.004, .003), (-.004, .003)], caps=False, mirror=False)
# two escape hatches that also let the air in
for x in (.10, 4.30, 7.10):
    z = zc(x)
    c.box('claraboya', 'techo' if 1.75 < x < 6.95 else 'plata', (x, 0, z + .014), (.86, .74, .050), .018, cells=1, mirror=False)
    c.box('claraboya', 'techo' if 1.75 < x < 6.95 else 'plata', (x, 0, z + .050), (.76, .64, .040), .018, cells=1, mirror=False)
# clearance lamps: white in front, red behind
for s in (1, -1):
    for x, y, mat, turn in ((-1.62, .80, 'blanco', .30), (9.0, .92, 'stop', 0)):
        z = zc(x, y)
        a = turn * s
        t = np.array([[np.cos(a), -np.sin(a), 0], [np.sin(a), np.cos(a), 0], [0, 0, 1]])
        c.box('luz techo', 'negro', (x, s * y, z - .012), (.075, .165, .030), .012, t, 1, False)
        c.box('luz techo', mat, (x + (-.008 if x < 0 else .010), s * y, z - .002), (.060, .135, .026), .010, t, 1, False)
a = np.array([-1.0, -.60, zc(-1.0, .60)])
c.rod('antena', 'negro', [a, a + [.10, 0, .42]], .004, 6, False)

# The pack that cools the batteries, a low box on the roof.
z = zc(2.2)
c.box('claraboya', 'techo', (2.2, 0, z + .030), (1.70, 1.30, .110), .035, cells=2, mirror=False)
for k in range(9):
    c.box('claraboya', 'negro', (1.62 + .145 * k, 0, z + .087), (.060, .92, .008), .002, cells=1, mirror=False)

# ---- under the body: rails, floor, axles, tank and exhaust
c.box('bajos', 'chasis', (3.30, 0, .72), (10.6, .95, .12), 0, cells=1, mirror=False)
for a, b in ((.70, WB - .70), (WB + .70, XR - .45)):
    c.box('bajos', 'chasis', ((a + b) / 2, 0, .62), (b - a, 2.38, .05), 0, cells=1, mirror=False)
c.box('bajos', 'chasis', (-1.45, 0, .58), (1.45, 2.20, .05), 0, cells=1, mirror=False)
for x in (0, WB):
    c.rod('eje', 'chasis', [(x, -.95, R), (x, .95, R)], .065, 10, False)
c.lathe('eje', 'chasis', [(0, -.20), (.17, -.14), (.23, 0), (.17, .14), (0, .20)], (WB, 0, R), 20, axis=0)
c.box('tanque', 'grafito', (4.55, .78, .60), (1.25, .60, .38), .05, cells=1, mirror=False)
c.box('motor', 'chasis', (8.0, -.1, .72), (1.70, .85, .55), .05, cells=1, mirror=False)
c.rod('mofle', 'escape', [(8.0, .55, .52), (8.9, .70, .47), (9.44, .70, .45)], .055, 14, False)

# ---- wheels: 295/80 R22.5 on red steel discs with ten studs and round holes
for x0 in (0, WB):
    at = (x0, TRACK, R)
    tyre = [(.286, -.112), (.305, -.130), (.36, -.147), (.42, -.145), (.462, -.134), (.490, -.115), (.500, -.095)]
    for g in (-.065, -.022, .022, .065):
        tyre += [(R, g - .014), (.494, g - .007), (.494, g + .007), (R, g + .014)]
    tyre += [(.500, .095), (.490, .115), (.462, .134), (.42, .145), (.36, .147), (.305, .130), (.286, .112)]
    c.lathe('rueda', 'llanta', tyre, at, 64, 32, mirror=True)
    c.lathe('rueda', 'rin', [(.286, -.118), (.272, -.07), (.266, .02), (.270, .085), (.284, .114), (.296, .121), (.302, .113)], at, 60, 40, mirror=True)
    c.lathe('rueda', 'rin', [(.268, .010), (.245, .034), (.215, .052), (.185, .058), (.150, .052), (.142, .046)], at, 60, 40, mirror=True)
    c.lathe('rueda', 'rin', [(.146, .048), (.112, .052), (.106, .092), (.090, .118), (.050, .128), (0, .129)], at, 40, 32, mirror=True)
    for i in range(10):
        a = i * np.pi / 5
        c.lathe('rueda', 'cromo', [(0, .034), (.0125, .032), (.0165, 0)], np.array(at) + [np.cos(a) * .1675, .053, np.sin(a) * .1675], 6, mirror=True)
        a += np.pi / 10
        t = np.array([[np.cos(a), 0, -np.sin(a)], [0, 1, 0], [np.sin(a), 0, np.cos(a)]])
        c.box('rueda', 'hueco', np.array(at) + [np.cos(a) * .222, .046, np.sin(a) * .222], (.040, .010, .040), .0190, t, 1, True)
    c.lathe('rueda', 'freno', [(0, -.12), (.235, -.12), (.24, .0)], at, 32, mirror=True)

colours = {m: dict(rgb=(128, 128, 128)) for _, m in c.pieces}
for m, rgb in dict(pintura=(190, 22, 28), techo=(190, 22, 28), amarillo=(242, 178, 10), plata=(168, 172, 176), verde=(112, 188, 34), cromo=(200, 202, 206), llanta=(30, 30, 32), negro=(24, 24, 26), vidrio=(60, 80, 80), stop=(170, 10, 16), direccional=(220, 110, 14), hueco=(8, 8, 9), rin=(150, 16, 24)).items():
    colours[m] = dict(rgb=rgb)
c.save(sys.argv[1], colours)
print(sum(c.count().values()), 'triangles', 'END', round(float(END), 4), 'U0', round(U0, 4))
print({k: v for k, v in c.count().items() if v > 3000})
