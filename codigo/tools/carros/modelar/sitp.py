"""Blue SITP bus of Bogotá: a "busetón" on the Chevrolet NQR chassis.

usage: python3 sitp.py salida.glb

Drawn from scratch over street photographs of the real ones (Mapillary,
CC BY-SA), used only to look at and to measure. The chassis figures come from
the sheet of the Chevrolet Busetón NQR 9.2t: 4.475 m between axles and
215/75 R17.5 tyres. The body is 8.16 m long, 2.28 wide and 3.05 high, read
from a side view with that tyre as the ruler, so it is approximate. No photograph
shows the door side of this body: the place of both doors is an estimate.

The whole wall is one surface, as in buseta.py: u runs round the plan from the
middle of the nose to the middle of the tail and z is the height. The game
paints it with the same two coordinates (src/cars/bogota/sitp.js), so the plan
here and the one there must agree. The cabin is drawn by the game.
"""
import sys

import numpy as np
from shapely import segmentize
from shapely.geometry import Point, Polygon

from malla import Car, arch, curve, line, rounded

WB, R, TRACK = 4.475, .384, .955
XF, XR, W = -1.36, 6.80, 1.14
AF, NF, AR, NR = .66, 2.7, .34, 4.0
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
ur = lambda y: float(np.interp(-np.asarray(y), -plan[plan[:, 0] > 6][:, 1], run[plan[:, 0] > 6]))
x_at = lambda u: np.interp(u, run, plan[:, 0])

rake = curve((.40, .045), (.62, .006), (.95, 0), (1.20, .022), (1.45, .085), (1.75, .175), (2.2, .325), (2.6, .470), (2.95, .60))
lean = curve((.40, -.03), (.80, 0), (1.45, -.012), (1.9, -.050), (2.4, -.105), (2.95, -.18))
narrow = curve((.40, .982), (.75, 1), (1.6, 1), (2.0, .990), (2.5, .966), (2.95, .936))
# the bumper stands out from the mask
LIP, OUT = .800, .030
bulge = lambda z: OUT * step((LIP - z) / .035)


def wall(u, z):
    u, z = np.broadcast_arrays(np.asarray(u, float), np.asarray(z, float))
    x, y = np.interp(np.abs(u), run, plan[:, 0]), np.interp(np.abs(u), run, plan[:, 1])
    out, back = bulge(z), np.clip(XF + AF - x, 0, None)
    x, y = x - out * back / AF, y * (1 + out / W * step(back / .12))
    x = x + rake(z) * step((.75 - x) / 1.5) ** .8 + lean(z) * step((x - (XR - 1.04)) / .9)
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
RAIL = 2.80
crown = curve((-1.4, 2.955), (-.4, 3.015), (1.5, 3.045), (5, 3.04), (6.3, 3.0), (7, 2.96))
LOW, HIGH = 1.64, 2.62
ZA, RA, RB = .39, .50, .475
FA, BA = (arch(float(us(x)), ZA, RA, RB, 41, 2.1) for x in (0, WB))
# Driver's window: its sill falls towards the nose.
CAB = Polygon(rounded([(float(us(-.86)), 1.42), (float(us(.30)), 1.60), (float(us(.30)), HIGH), (float(us(-.80)), HIGH)], [.10, .07, .07, .10]))
ROWS = [(.60, 1.24), (1.36, 2.64), (2.76, 4.04), (4.16, 5.44), (5.56, 6.40)]
GLASS = [UX(a, b, LOW, HIGH, .085) for a, b in ROWS]
DOORS = [(.56, 1.34), (5.56, 6.34)]
DTOP = 2.50
LIMIT = uf(1.045)
# The foot of the screen hangs in the middle and climbs to the corners.
foot = lambda u: 1.345 + .245 * (np.abs(u) / LIMIT) ** 2.6
arc = np.linspace(-.3, LIMIT, 40)
SCREEN = Polygon(np.r_[np.c_[arc, foot(arc)], np.c_[arc[::-1], 0 * arc + 2.695 - .055 * np.clip(arc[::-1] / LIMIT, 0, 1) ** 3]]).buffer(-.09, 12).buffer(.09, 12).intersection(box(0, 9, 0, 9, 0))
BACK = Polygon(rounded([(ur(1.075), 1.56), (END + .3, 1.56), (END + .3, 2.67), (ur(1.065), 2.67)], .10)).intersection(box(0, END, 0, 9, 0))
# mask: grille in three slats, and the hollow of the lamps
GRILLE = Polygon(rounded([(-1, .905), (uf(.60), .905), (uf(.66), 1.105), (-1, 1.075)], [.0, .03, .03, 0])).intersection(box(0, 9, 0, 9, 0))
EYE = Polygon(rounded([(uf(.735), .945), (uf(1.02), .985), (uf(1.105), 1.12), (uf(1.105), 1.32), (uf(1.03), 1.355), (uf(.80), 1.235)], .055))
LAMPS = [(uf(.86), 1.075, .078), (uf(1.005), 1.225, .068)]
BLINK = (uf(1.040), 1.075, .043)
FLOORLINE = .42
top_edge = [(u, RAIL) for u in np.linspace(0, END, 170)]
low = np.r_[[(0, FLOORLINE)], FA[FA[:, 1] > FLOORLINE], BA[BA[:, 1] > FLOORLINE], [(END - 1.0, FLOORLINE + .05), (END, FLOORLINE + .08)]]
shell = Polygon(np.r_[low, top_edge[::-1]]).buffer(0)
REAR = [(1.335, .050, 'stop'), (1.175, .070, 'stop'), (.990, .070, 'direccional')]
YL = ur(1.035)

for s in (1, -1):
    S = Side(s)
    door = s < 0
    gates = [UX(a, b, .47, DTOP, .02) for a, b in DOORS] if door else []
    leaves = [UX(a + k, a + k + .325, .56, DTOP - .07, .05) for a, _ in DOORS for k in (.045, .41)] if door else []
    glass = [CAB] + [g for i, g in enumerate(GLASS) if not (door and i in (0, 4))]
    groove = lambda g, w=.005, d=.009: dict(at=g.boundary.buffer(w / 2) if hasattr(g, 'boundary') and g.geom_type == 'Polygon' else g, mat='hueco', depth=d, wall='hueco')
    cuts = []
    # lockers along the skirt, one of them over the tank
    for a, b in ((1.62, 2.34), (2.40, 3.12)) if door else ((.62, 1.50), (1.56, 2.50), (2.56, 3.50)):
        cuts.append(groove(UX(a, b, .47, .845, .015)))
    # the bonnet of the engine: two lines that open towards the screen
    cuts.append(groove(line([(uf(.690), .82), (uf(.700), .95), (uf(.765), 1.28), (uf(.800), float(foot(uf(.80))) - .02)], .006)))
    # tailgate and the seam of the rear bumper
    cuts.append(groove(line([(END, 1.485), (ur(.80), 1.485), (ur(.79), .845), (END, .845)], .006)))
    if not door:
        # The driver climbs in by his own door.
        cuts.append(groove(line([(float(us(-.52)), .86), (float(us(-.965)), .90), (float(us(-.955)), 2.70), (float(us(.40)), 2.70), (float(us(.40)), 1.02), (float(us(.33)), .90)], .007)))
    for g in gates:
        a, z0, b, z1 = g.bounds
        cuts += [dict(at=g.buffer(.016), mat='negro', depth=.004, wall='negro'), dict(at=g, mat='pintura', depth=.022, wall='negro'),
                 dict(at=box((a + b) / 2 - .008, (a + b) / 2 + .008, z0, z1, .001), mat='hueco', depth=.034, wall='hueco')]
    cuts += [dict(at=g.buffer(.016), mat='negro', depth=.014, wall='negro') for g in leaves] + [dict(at=g, mat=None, wall='negro', deep=.036) for g in leaves]
    for g in glass:
        cuts += [dict(at=g.buffer(.030), mat='negro', depth=-.006, wall='negro'), dict(at=g, mat=None, wall='negro', deep=.022)]
    cuts += [dict(at=SCREEN.buffer(.020), mat='negro', depth=-.005, wall='negro', open=0), dict(at=SCREEN, mat=None, wall='negro', deep=.020, open=0)]
    # The rear glass is a black sheet with a clear field in it.
    cuts += [dict(at=BACK, mat='negro', depth=-.004, wall='negro', open=END), dict(at=(field := Polygon(rounded([(ur(.985), 1.76), (END + .3, 1.76), (END + .3, 2.60), (ur(.975), 2.60)], .06)).intersection(box(0, END, 0, 9, 0))), mat=None, wall='negro', deep=.016, open=END)]
    cuts += [dict(at=GRILLE, mat='hueco', depth=.055, wall='pintura', open=0)]
    cuts += [dict(at=EYE, mat='grafito', depth=.040, wall='pintura')]
    # hollow of the tail lamps
    pod = Polygon(rounded([(YL - .095, .895), (YL + .095, .895), (YL + .085, 1.42), (YL - .085, 1.42)], .06))
    cuts += [dict(at=pod, mat='pintura', depth=.014, wall='pintura')]
    cuts += [dict(at=Polygon([(END - .265, .90), (END, .90), (END, 1.085), (END - .265, 1.085)]).buffer(0), mat='pintura', depth=.022, wall='pintura', open=END)]
    folds = [[(0, LIP - k * .009), (float(us(-.50)), LIP - k * .009)] for k in range(5)]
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
            m = float(us(-.22))
            S.strip('marco', 'negro', np.full(2, m), np.array([1.52, z1 - .01]), .011, -.006, 6)
            continue
        m = z0 + .53 * (z1 - z0)
        S.strip('marco', 'negro', np.linspace(a + .008, b - .008, 6), m, .013, -.006, 6)
        if b - a > .9:
            S.strip('marco', 'negro', np.full(2, (a + b) / 2), np.array([m, z1 - .008]), .010, -.006, 6)
            for k in (-1, 1):
                p = on((a + b) / 2 + k * .33 * (b - a), m + .20, -.004, s)[0]
                c.box('marco', 'negro', p, (.040, .014, .055), .005, cells=1, mirror=False)
    # ---- gutter, in the colour of the body
    g = np.linspace(float(us(-.40)), END, 90)
    S.strip('canal', 'pintura', g, RAIL + .004, .013, .006, 8)

    # ---- slats of the grille, with a bright edge on each
    for k, z in enumerate((.938, .990, 1.042)):
        e = uf(.615 + .018 * k)
        u = np.linspace(0, e, 14)
        c.sweep('persiana', 'pintura', on(u, z + .010 * (u / e) ** 2, -.012, s)[::s], [(-.026, -.016), (.020, -.009), (.022, .004), (-.026, .010)], caps=False, mirror=False)
        S.strip('persiana', 'cromo', u, z + .007 + .010 * (u / e) ** 2, .0038, .009, 6)

    # ---- lamps: two round ones and the blinker, on a dark plate
    for u, z, r in LAMPS:
        S.disc('farola', 'cromo', [(r * .90, -.035), (r * .96, -.005), (r * 1.04, .006), (r * 1.10, .002), (r * 1.12, -.035)], u, z)
        S.disc('farola', 'faro', [(0, -.048), (r * .40, -.044), (r * .72, -.032), (r * .92, -.008)], u, z)
        S.disc('farola', 'cromo', [(0, -.016), (r * .15, -.018), (r * .17, -.045)], u, z, 16)
        S.disc('farola', 'lente', [(0, .012), (r * .45, .010), (r * .78, .003), (r * .95, -.006)], u, z)
    u, z, r = BLINK
    S.disc('farola', 'cromo', [(r * .95, -.030), (r * 1.10, -.014), (r * 1.14, -.034)], u, z, 28)
    S.disc('farola', 'direccional', [(0, -.004), (r * .55, -.007), (r, -.020)], u, z, 28)

    # ---- bumpers: the mouth of the front one, and the lip over it
    mouth = Polygon(rounded([(-1, .535), (uf(.50), .535), (uf(.58), .675), (-1, .675)], [0, .03, .03, 0])).intersection(box(0, 9, 0, 9, 0))
    S.plate('defensa', 'negro', mouth, .003)
    for z in (.572, .605, .638):
        S.strip('defensa', 'grafito', np.linspace(0, uf(.53), 12), z, .008, .008, 6)
    e = float(us(-.50))
    S.strip('defensa', 'pintura', np.linspace(0, e, 40), LIP - .006, .012, .002, 8)
    # fog lamps in the corners
    S.disc('explorador', 'cromo', [(.040, .001), (.046, .008), (.052, .002)], uf(.80), .585, 28)
    S.disc('explorador', 'faro', [(0, .000), (.024, .002), (.040, .005)], uf(.80), .585, 28)
    S.disc('explorador', 'lente', [(0, .012), (.024, .010), (.040, .006)], uf(.80), .585, 28)
    # rear one: a full moulding that wraps the corner
    e = float(us(XR - .42))
    g = Polygon(rounded([(END, .47), (e, .455), (e, .800), (END, .800)], [0, .03, .03, 0]))
    S.panel('defensa trasera', 'pintura', g, [dict(at=g.buffer(-.0005), mat='pintura', depth=0, wall='pintura', deep=.05)], .05, .030)

    # ---- tail lamps, round and stacked
    for z, r, mat in REAR:
        S.disc('cola', 'negro', [(r * .98, -.012), (r * 1.10, .012), (r * 1.14, -.012)], YL, z, 32)
        S.disc('cola', mat, [(0, .026), (r * .55, .023), (r * .88, .015), (r, .004)], YL, z, 32)
        # the ring of diodes behind each lens
        for i in range(8 if r > .06 else 5):
            a = i * 2 * np.pi / (8 if r > .06 else 5)
            S.disc('cola', 'cromo', [(0, .003), (.007, .001), (.008, -.004)], YL + r * .55 * np.cos(a), z + r * .55 * np.sin(a), 8, .021)
    S.disc('ojo de gato', 'negro', [(.040, 0), (.042, .010), (.036, .012)], ur(.52), .960, 28)
    S.disc('ojo de gato', 'reversa', [(0, .014), (.020, .013), (.036, .009)], ur(.52), .960, 28)

    # ---- wheel arches: a lip and the well behind it
    for A, x0 in ((FA, 0), (BA, WB)):
        e = A[A[:, 1] > .43]
        S.strip('arco', 'pintura', e[:, 0], e[:, 1], .011, .003, 8)
        edge = on(e[:, 0], e[:, 1], .004, s)
        inner = edge - [0, s * .04, 0]
        deep = edge.copy()
        deep[:, 1] = s * .50
        c.sheet('arco', 'pintura', [edge, inner], None, False)
        c.sheet('guardabarro', 'chasis', [inner, deep], None, False)
        c.sheet('guardabarro', 'chasis', [deep, np.repeat([[x0, s * .50, .44]], len(deep), 0)], None, False)
    # ---- amber markers along the skirt, and hinges of the driver's door
    for x, z in ((-.80, .690), (1.95 if not door else 2.0, .690), (3.60, .690), (6.05 if not door else 5.18, .640)):
        S.plate('luz lateral', 'negro', UX(x - .052, x + .052, z - .026, z + .026, .012), .008)
        S.plate('luz lateral', 'direccional', UX(x - .042, x + .042, z - .018, z + .018, .008), .018, .010, .03)
    if not door:
        for z in (1.06, 1.36):
            c.box('bisagra', 'pintura', on(float(us(-.965)), z, .010, s)[0], (.055, .022, .085), .006, cells=1, mirror=False)
        p = on(float(us(.29)), 1.40, .012, s)[0]
        c.box('manija', 'negro', p, (.12, .020, .034), .008, cells=1, mirror=False)
        c.box('manija', 'cromo', p + [.0, s * .014, .0], (.085, .010, .018), .004, cells=1, mirror=False)
        # filler cap
        S.disc('tapa', 'negro', [(0, .012), (.045, .011), (.052, 0)], float(us(2.98)), 1.12, 28)
    else:
        for a, b in DOORS:
            for k in (-.034, .034):
                m = float(us((a + b) / 2)) + k
                z = np.linspace(1.05, 1.62, 5)
                c.rod('manija', 'cromo', on(np.full(5, m), z, np.array([-.018, .010, .014, .010, -.018])[:, None], s), .0095, 8, False)
    for x in (.57, WB + .57):
        c.box('faldilla', 'negro', (x, s * .93, .33), (.012, .34, .34), .003, cells=1, mirror=False)

    # ---- mirrors: black, hung from the top corner on a bent arm
    top = on(float(us(-.78)), 2.50, .0, s)[0]
    head = np.array([-1.26, s * 1.34, 2.02])
    c.rod('brazo', 'negro', [top, top + [-.16, s * .10, .055], [head[0] - .02, head[1] - s * .02, 2.40], head + [0, 0, .20]], .016, 10, False)
    c.rod('brazo', 'negro', [on(float(us(-.80)), 1.72, 0, s)[0], [head[0] + .02, head[1] - s * .06, 1.76], head - [0, 0, .24]], .010, 8, False)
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
S.disc('cola', 'negro', [(.056, -.004), (.062, .010), (.066, -.004)], END, 1.455, 32)
S.disc('cola', 'stop', [(0, .022), (.030, .020), (.050, .012), (.057, .003)], END, 1.455, 32)
p = on(END, 1.100, 0)[0]
c.box('luz placa', 'negro', p + [.012, 0, 0], (.045, .20, .022), .008, cells=1, mirror=False)

# ---- roof: from the gutter up to a spine along the middle
half = np.linspace(0, END, 130)
u = np.r_[-half[::-1], half[1:]]
e = wall(u, np.full(len(u), RAIL))
spine = np.c_[np.clip(e[:, 0], XF + 1.55, XR - 1.15), 0 * u]
k = 1 - np.cos(np.linspace(0, np.pi / 2, 16))


def dome(drop=0., inset=0.):
    rows = []
    for t in k:
        t = inset + (1 - inset) * t
        xy = e[:, :2] + (spine - e[:, :2]) * t
        f = (1 - (1 - t) ** 2.9) ** (1 / 2.9)
        rows.append(np.c_[xy, RAIL + (crown(xy[:, 0]) - RAIL) * f - drop])
    return np.array(rows)


c.sheet('techo', 'techo', dome(), (0, 0, 1), False)
c.sheet('cielo', 'techo_int', dome(.030, .03), (0, 0, -1), False)
zc = lambda x, y=0.: float(RAIL + (crown(x) - RAIL) * (1 - (abs(y) / 1.07) ** 2.9) ** (1 / 2.9))
for x in (.3, 1.5, 2.7, 3.9, 5.1):
    y = np.linspace(-.98, .98, 25)
    c.sweep('costura', 'techo', np.stack([np.full(25, x), y, [zc(x, a) for a in y]], 1), [(-.009, -.002), (.009, -.002), (.004, .003), (-.004, .003)], caps=False, mirror=False)
# two escape hatches that also let the air in
for x in (1.20, 4.50):
    z = zc(x)
    c.box('claraboya', 'techo', (x, 0, z + .014), (.86, .74, .050), .018, cells=1, mirror=False)
    c.box('claraboya', 'techo', (x, 0, z + .050), (.76, .64, .040), .018, cells=1, mirror=False)
# clearance lamps: white in front, red behind
for s in (1, -1):
    for x, y, mat, turn in ((-.50, .74, 'blanco', .30), (6.40, .84, 'stop', 0)):
        z = zc(x, y)
        a = turn * s
        t = np.array([[np.cos(a), -np.sin(a), 0], [np.sin(a), np.cos(a), 0], [0, 0, 1]])
        c.box('luz techo', 'negro', (x, s * y, z - .012), (.075, .165, .030), .012, t, 1, False)
        c.box('luz techo', mat, (x + (-.008 if x < 0 else .010), s * y, z - .002), (.060, .135, .026), .010, t, 1, False)
a = np.array([-.02, -.60, zc(-.02, .60)])
c.rod('antena', 'negro', [a, a + [.10, 0, .42]], .004, 6, False)

# ---- under the body: rails, floor, axles, tank and exhaust
c.box('bajos', 'chasis', (2.70, 0, .66), (7.5, .95, .10), 0, cells=1, mirror=False)
for a, b in ((.53, WB - .54), (WB + .54, XR - .45)):
    c.box('bajos', 'chasis', ((a + b) / 2, 0, .60), (b - a, 2.14, .05), 0, cells=1, mirror=False)
c.box('bajos', 'chasis', (-.82, 0, .56), (.52, 1.55, .05), 0, cells=1, mirror=False)
for x in (0, WB):
    c.rod('eje', 'chasis', [(x, -.85, R), (x, .85, R)], .055, 10, False)
c.lathe('eje', 'chasis', [(0, -.18), (.14, -.12), (.19, 0), (.14, .12), (0, .18)], (WB, 0, R), 20, axis=0)
c.rod('eje', 'chasis', [(.7, 0, .50), (WB - .1, 0, .42)], .05, 10, False)
c.box('tanque', 'grafito', (2.75, .72, .55), (.95, .52, .32), .05, cells=1, mirror=False)
c.lathe('tanque', 'grafito', [(0, -.32), (.10, -.31), (.12, -.29), (.12, .29), (.10, .31), (0, .32)], (3.45, -.70, .52), 24, axis=0)
c.rod('mofle', 'escape', [(3.4, .30, .45), (5.2, .55, .45), (6.0, .62, .47), (6.72, .62, .45)], .042, 14, False)

# ---- wheels: 215/75 R17.5 on blue steel discs with six studs and oval holes
for x0 in (0, WB):
    at = (x0, TRACK, R)
    tyre = [(.222, -.086), (.240, -.100), (.285, -.108), (.325, -.105), (.355, -.095), (.372, -.080), (.380, -.066)]
    for g in (-.045, -.015, .015, .045):
        tyre += [(R, g - .010), (.375, g - .005), (.375, g + .005), (R, g + .010)]
    tyre += [(.380, .066), (.372, .080), (.355, .095), (.325, .105), (.285, .108), (.240, .100), (.222, .086)]
    c.lathe('rueda', 'llanta', tyre, at, 60, 32, mirror=True)
    c.lathe('rueda', 'rin', [(.222, -.090), (.210, -.05), (.206, .02), (.210, .070), (.221, .090), (.232, .096), (.236, .090)], at, 60, 40, mirror=True)
    c.lathe('rueda', 'rin', [(.208, .030), (.190, .050), (.168, .066), (.140, .072), (.110, .068), (.105, .064)], at, 60, 40, mirror=True)
    c.lathe('rueda', 'rin', [(.108, .066), (.078, .068), (.074, .098), (.060, .116), (.040, .122), (0, .123)], at, 40, 32, mirror=True)
    for i in range(6):
        a = i * np.pi / 3
        c.lathe('rueda', 'cromo', [(0, .030), (.0095, .028), (.013, 0)], np.array(at) + [np.cos(a) * .111, .066, np.sin(a) * .111], 6, mirror=True)
        a += np.pi / 6
        t = np.array([[np.cos(a), 0, -np.sin(a)], [0, 1, 0], [np.sin(a), 0, np.cos(a)]])
        c.box('rueda', 'hueco', np.array(at) + [np.cos(a) * .168, .0625, np.sin(a) * .168], (.030, .010, .058), .0145, t, 1, True)
    c.lathe('rueda', 'freno', [(0, -.10), (.185, -.10), (.19, .0)], at, 32, mirror=True)

colours = {m: dict(rgb=(128, 128, 128)) for _, m in c.pieces}
for m, rgb in dict(pintura=(18, 82, 178), techo=(18, 82, 178), cromo=(200, 202, 206), llanta=(30, 30, 32), negro=(24, 24, 26), vidrio=(60, 80, 80), stop=(170, 10, 16), direccional=(220, 110, 14), hueco=(8, 8, 9), rin=(24, 80, 160)).items():
    colours[m] = dict(rgb=rgb)
c.save(sys.argv[1], colours)
print(sum(c.count().values()), 'triangles', 'END', round(float(END), 4), 'U0', round(U0, 4))
print({k: v for k, v in c.count().items() if v > 3000})
