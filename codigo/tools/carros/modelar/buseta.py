"""Classic Bogotá buseta on a Chevrolet chassis, drawn after Juan's pictures.

usage: python3 buseta.py salida.glb [plana | p300 | pajaro | porcelana]

The bodies share this file. The first is the Chevrolet, with the raised saloon
of the Promotora Universo bus and a step in the roof and in the belt. The low
roof, with one level from end to end, belongs to the Dodge P300, which has the
cross in its grille. `plana` is the one of Connalmicros, `p300` follows a
scale model in the colours of Universal de Trans., and `pajaro` the Colcar
"Pájaro Azul", whose windows lean. `porcelana` is "La Porcelana", a restored
Chevrolet with the low roof, the grille of a Mustang, a bar of driving lamps,
a covered spare wheel and a chrome stack at the back. The pictures give proportions
only: 6.85 m long, 2.10 wide, 3.65 between axles and 2.71 high are estimates.

The whole wall is one surface: u runs round the plan from the middle of the
nose to the middle of the tail, z is the height. The game paints it with the
same two coordinates (src/cars/bogota/buseta.js), so the plan below and the
one there must agree. The cabin is drawn by the game.
"""
import sys

import numpy as np
from shapely import segmentize
from shapely.geometry import LineString, Point, Polygon

from malla import Car, arch, curve, line, rounded

PAJARO = 'pajaro' in sys.argv[2:]
UNIV = 'p300' in sys.argv[2:]
DODGE = PAJARO or UNIV
PORC = 'porcelana' in sys.argv[2:]
FLAT = DODGE or PORC or 'plana' in sys.argv[2:]  # every Dodge has the low roof, and one Chevrolet
WB, R, TRACK = 3.65, .39, .87
XF, XR, W = -.91, 5.94, 1.05
AF, NF, AR, NR = .40, 3.4, .32, 4.4
c = Car()
step = lambda t: np.clip(t, 0, 1) ** 2 * (3 - 2 * np.clip(t, 0, 1))

# ---- plan: half a superellipse at each end, joined by straight sides
q = np.linspace(0, np.pi / 2, 4001)
nose = np.c_[XF + AF - AF * np.cos(q) ** (2 / NF), W * np.sin(q) ** (2 / NF)]
tail = np.c_[XR - AR + AR * np.sin(q) ** (2 / NR), W * np.cos(q) ** (2 / NR)]
plan = np.r_[nose, tail]
run = np.r_[0, np.cumsum(np.linalg.norm(np.diff(plan, axis=0), axis=1))]
keep = np.r_[True, np.diff(run) > 1e-9]
plan, run = plan[keep], run[keep]
END = run[-1]
U0 = float(np.interp(XF + AF + .01, plan[:, 0], run)) - .01
us = lambda x: np.asarray(x) - (XF + AF) + U0
uf = lambda y: np.interp(y, plan[plan[:, 0] < 0][:, 1], run[plan[:, 0] < 0])
ur = lambda y: np.interp(-np.asarray(y), -plan[plan[:, 0] > 5][:, 1], run[plan[:, 0] > 5])

rake = curve((.40, .035), (.75, .004), (1.0, 0), (1.35, .012), (1.55, .040), (2.0, .125), (2.3, .185), (2.5, .22))
lean = curve((.40, -.02), (.8, 0), (1.5, 0), (2.0, -.045), (2.45, -.10))
narrow = curve((.40, .985), (.75, 1), (1.5, 1), (1.9, .988), (2.3, .966), (2.5, .952))
if FLAT:
    rail = lambda x: 2.40 + 0 * np.asarray(x, float)
    crown = curve((-1, 2.60), (0, 2.655), (2, 2.68), (5, 2.665), (6.2, 2.63))
    sill = top = None
    LOW, HIGH = (1.545, 1.545), (2.27, 2.27)
else:
    rail = lambda x: 2.30 + .14 * step((np.asarray(x, float) - 1.40) / .20)
    crown = lambda x: 2.505 + .035 * step((np.asarray(x, float) + .9) / 1.2) + .175 * step((np.asarray(x, float) - .95) / .62)
    LOW, HIGH = (1.485, 1.615), (2.20, 2.355)

# the brow over the screens: the edge of the roof climbs towards the middle
BROW = .10 if not FLAT else .075
brim = lambda u: rail(np.interp(np.abs(u), run, plan[:, 0])) + BROW * np.clip(1 - (np.abs(u) / (U0 - .10)) ** 2.4, 0, 1)
# the nose stands out in two steps: 30 mm under the glass, 20 more at the lamps
STEPS = ((1.452, .030), (1.205, .020))
bulge = lambda z: sum(d * step((h - z) / .032) for h, d in STEPS)


def wall(u, z):
    u, z = np.broadcast_arrays(np.asarray(u, float), np.asarray(z, float))
    x, y = np.interp(np.abs(u), run, plan[:, 0]), np.interp(np.abs(u), run, plan[:, 1])
    out, back = bulge(z), np.clip(XF + AF - x, 0, None)
    x, y = x - out * back / AF, y * (1 + out / W * step(back / .12))
    x = x + rake(z) * step((.75 - x) / 1.5) ** .8 + lean(z) * step((x - 4.9) / .9)
    return np.stack([x, y * narrow(z) * np.sign(np.where(u == 0, 1, u)), z], -1)


def frame(u, z):
    return c.frame(wall, np.c_[np.atleast_1d(u), np.broadcast_to(z, np.shape(np.atleast_1d(u)))], (0, 1, 0))


def on(u, z, off=0., s=1):
    """Points at a distance from the wall, on either side."""
    u, z = np.broadcast_arrays(np.atleast_1d(np.asarray(u, float)), np.asarray(z, float))
    p, n = c.frame(wall, np.c_[u, z], (0, 1, 0))
    return (p + n * off) * [1, s, 1]


# `mirror` of the kit copies the driver's side to the other one. These say
# which side a piece goes on: 1 driver, -1 door, 0 both.
class Side:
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


box = lambda a, b, z0, z1, r=.05: Polygon(rounded([(a, z0), (b, z0), (b, z1), (a, z1)], r))
UX = lambda a, b, *k: box(float(us(a)), float(us(b)), *k)
ZA, RA, RB = .39, .50, .485
FA, BA = (arch(float(us(x)), ZA, RA, RB, 41, 2.1) for x in (0, WB))
LEFT = [(-.47, .43, 0), (.545, 1.335, 0), (1.70, 2.86, 1), (2.98, 4.30, 1), (4.42, 5.46, 1)]
GLASS = [UX(a, b, LOW[k], HIGH[k], .075) for a, b, k in LEFT]
if PAJARO:
    # The windows lean: their feet stand further back than their heads.
    LEFT = [(-.47, .50, .01, .10), (.70, 1.42, .06, .06), (1.72, 2.86, .06, .06), (3.12, 4.22, .06, .06), (4.46, 5.48, .05, 0)]
    GLASS = [Polygon(rounded([(float(us(a + f)), 1.545), (float(us(b + g)), 1.545), (float(us(b - g)), 2.27), (float(us(a - f)), 2.27)], .085)) for a, b, f, g in LEFT]
LIMIT = float(uf(.965))
brow = np.linspace(.026, LIMIT, 25)
SCREEN = Polygon(np.r_[[(LIMIT, 1.50), (.026, 1.50)], np.c_[brow, brim(brow) - .046]]).buffer(-.085, 12).buffer(.085, 12)
BACK = box(float(ur(.955)), END - .035, 1.60 if not FLAT else 1.50, 2.31 if not FLAT else 2.28, .10)
DTOP = 2.24 if not FLAT else 2.31 if not UNIV else 2.13
DOOR = UX(.55, 1.35, .47, DTOP, .02)
if FLAT:
    PANES = [UX(a, b, .78, 2.17 if not UNIV else 2.02, .05 if not UNIV else .08) for a, b in ((.645, .855), (1.045, 1.255))]
else:
    PANES = [UX(a, b, z0, z1, .05) for a, b in ((.625, .885), (1.015, 1.275)) for z0, z1 in ((.62, 1.28), (1.42, 2.13))]
BEZEL = box(-1, float(uf(.985)), .835, 1.165, .03)
GRILLE = box(-1, .395, .855, 1.145, .012 if not FLAT else .035)
if PORC:
    GRILLE = Polygon(rounded([(-.352, .925), (.352, .925), (.392, 1.128), (-.392, 1.128)], .018))
LAMPS = [(float(uf(y)), 1.0) for y in (.60, .80)]

FLOORLINE = .44
zr = lambda x: rail(x)
us_top = np.unique(np.r_[np.linspace(0, END, 150), us(np.linspace(1.35, 1.65, 20))])
x_at = lambda u: np.interp(u, run, plan[:, 0])
top_edge = np.c_[us_top, brim(us_top)]
low = np.r_[[(0, FLOORLINE)], FA[FA[:, 1] > FLOORLINE], BA[BA[:, 1] > FLOORLINE], [(END - .9, FLOORLINE + .06), (END, FLOORLINE + .06)]]
shell = Polygon(np.r_[low, top_edge[::-1]]).buffer(0)

for s in (1, -1):
    S = Side(s)
    door = s < 0
    glass = [g for i, g in enumerate(GLASS) if not (door and i == 1)]
    cuts = []
    # locker lids along the skirt, and the hatch at the back
    lids = [UX(a, b, .625, .795, .012) for a, b in ((1.55, 2.12), (2.16, 2.98))]
    if not FLAT:
        cuts += [dict(at=g.boundary.buffer(.003), mat='hueco', depth=.008, wall='hueco') for g in lids]
    cuts += [dict(at=line([(END - .50, .88), (END - .50, 1.46), (END, 1.46)], .006), mat='hueco', depth=.008, wall='hueco')]
    if door:
        cuts += [dict(at=DOOR.buffer(.010), mat='negro', depth=.004, wall='negro'), dict(at=DOOR, mat='pintura', depth=.018, wall='negro'),
                 dict(at=UX(.944, .956, .47, DTOP, .001), mat='hueco', depth=.030, wall='hueco')]
        cuts += [dict(at=g.buffer(.020), mat='negro', depth=.010, wall='negro') for g in PANES] + [dict(at=g, mat=None, wall='negro', deep=.034) for g in PANES]
    for g in glass + [SCREEN, BACK]:
        cuts += [dict(at=g.buffer((.034 if not UNIV else .046) if g is not SCREEN else .017), mat='negro', depth=-.007, wall='negro'), dict(at=g, mat=None, wall='negro', deep=.022)]
    cuts += [dict(at=GRILLE, mat=None, wall='hueco', deep=.075)]
    cuts += [dict(at=Point(*p).buffer(.082, 24), mat=None, wall='cromo', deep=.045) for p in LAMPS]
    folds = [[(0, h - k * .008), (float(us(-.42)), h - k * .008)] for h, _ in STEPS for k in range(5)]
    S.panel('lata', 'pintura', shell, cuts, .055, folds=folds)
    for g in glass + [SCREEN, BACK] + (PANES if door else []):
        S.panel('ventana', 'vidrio', g.buffer(.004), step=.09, offset=-.026 if g in PANES else -.012)

    # ---- aluminium frames of the sliding windows
    for g in glass:
        a, z0, b, z1 = g.bounds
        # Where the frame stands at a height, for the ones that lean.
        at = lambda z: LineString([(-9, z), (99, z)]).intersection(g).bounds[::2]
        ring = np.array(g.buffer(-.012).exterior.coords)
        S.strip('marco', 'cromo', ring[:, 0], ring[:, 1], .0075, -.006, 6)
        m = z0 + .30 * (z1 - z0) if not FLAT else z0 + .42 * (z1 - z0)
        a, b = at(m)
        S.strip('marco', 'cromo', np.linspace(a + .01, b - .01, 5), m, .0085, -.008, 6)
        mid = lambda z: sum(at(z)) / 2
        S.strip('marco', 'cromo', np.array([mid(m), mid(z1 - .1) + (mid(z1 - .1) - mid(m)) * .088 / (z1 - .1 - m)]), np.array([m, z1 - .012]), .0085, -.008, 6)
        # catches of the sliding leaf
        for k in (-1, 1):
            p = on(mid(z0 + .72 * (z1 - z0)) + k * .32 * (b - a), z0 + .72 * (z1 - z0), .001, s)[0]
            c.box('marco', 'negro', p, (.022, .016, .075), .004, cells=1, mirror=False)
    # chrome rod round the screens
    for g in (SCREEN, BACK):
        ring = np.array(g.buffer(.009).exterior.coords)
        if g is SCREEN:
            S.strip('goma', 'negro', ring[:, 0], ring[:, 1], .007, .006, 6)
    # ---- gutter where the roof starts
    # The brow has no moulding: only a pressed lip in the colour of the body.
    g = us_top[us_top > us(-.50)]
    S.strip('canal', 'cromo', g, brim(g), .011, .006, 6)
    g = np.linspace(0, us(-.49), 40)
    S.strip('ceja', 'pintura', g, brim(g), .011, .013, 8)


    # ---- bezel, grille and twin lamps
    S.panel('careta', 'pintura', BEZEL.intersection(box(0, 3, 0, 3, 0)).difference(GRILLE).difference(Point(*LAMPS[0]).buffer(.095).union(Point(*LAMPS[1]).buffer(.095))),
            [], .04, .014)
    ring = np.array(BEZEL.exterior.coords)
    ring = ring[ring[:, 0] > 0]
    ring = ring[np.argsort(np.arctan2(ring[:, 1] - 1, ring[:, 0] - .01))]
    ring = np.array(segmentize(LineString(np.r_[[(0, ring[0, 1])], ring, [(0, ring[-1, 1])]]), .03).coords)
    if not PORC:
        S.strip('careta', 'cromo' if not UNIV else 'pintura', ring[:, 0], ring[:, 1], .011 if not PAJARO else .007, .012, 8)
    if PORC:
        # Fine level bars in a bright frame, with room for the horse.
        S.panel('rejilla', 'hueco', GRILLE.intersection(box(0, 3, 0, 3, 0)).buffer(-.001), step=.06, offset=-.055)
        for z in np.linspace(.925, 1.128, 10)[1:-1]:
            reach = .352 + .040 * (z - .925) / .203
            c.sweep('rejilla', 'cromo', on(np.linspace(.080 if abs(z - 1.027) < .045 else 0, reach, 7), z, -.012, s), [(-.018, -.0035), (.018, -.0035), (.018, .0035), (-.018, .0035)], caps=False, mirror=False)
        ring = np.array(segmentize(GRILLE.exterior, .03).coords)
        ring = ring[ring[:, 0] > 0]
        ring = ring[np.argsort(np.arctan2(ring[:, 1] - 1.027, ring[:, 0] - .01))]
        ring = np.r_[[(0, ring[0, 1])], ring, [(0, ring[-1, 1])]]
        S.strip('rejilla', 'cromo', ring[:, 0], ring[:, 1], .012, .010, 8)
        S.strip('rejilla', 'cromo', *np.array([(0, .977), (.070, .977), (.084, .990), (.084, 1.064), (.070, 1.077), (0, 1.077)]).T, .0055, .008, 8)
        for grow, r0, off in ((0, .009, .015), (-.022, .005, .016)):
            ring = np.array(segmentize(box(LAMPS[0][0] - .125, LAMPS[1][0] + .118, .868, 1.132, .035).buffer(grow), .03).exterior.coords)
            S.strip('careta', 'cromo', ring[:, 0], ring[:, 1], r0, off, 8)
    elif FLAT:
        # The cross of the Dodge: four arms that taper to the frame. Behind it
        # the game lays the mesh.
        cross = Polygon([(0, .857), (.013, .857), (.030, .970), (.395, .986), (.395, 1.014), (.030, 1.030), (.013, 1.143), (0, 1.143)])
        S.plate('rejilla', 'cromo', cross, .016, .05, .03)
        S.panel('rejilla', 'hueco', GRILLE.intersection(box(0, 3, 0, 3, 0)).buffer(-.001), step=.06, offset=-.055)
        ring = np.array(segmentize(GRILLE.exterior, .03).coords)
        ring = ring[ring[:, 0] > 0]
        ring = ring[np.argsort(np.arctan2(ring[:, 1] - 1, ring[:, 0] - .01))]
        ring = np.r_[[(0, ring[0, 1])], ring, [(0, ring[-1, 1])]]
        S.strip('rejilla', 'cromo', ring[:, 0], ring[:, 1], .007, .014, 8)
    else:
        # big openings: seven across and three high
        G0, G1, GU = .855, 1.145, .395
        for z in np.linspace(G0, G1, 4):
            c.sweep('rejilla', 'cromo', on(np.linspace(0, GU, 7), z, -.004, s), [(-.020, -.0045), (.020, -.0045), (.020, .0045), (-.020, .0045)], caps=False, mirror=False)
        for u in GU / 3.5 * np.array([.5, 1.5, 2.5, 3.5]):
            c.sweep('rejilla', 'cromo', on(np.full(2, u), np.array([G0, G1]), -.004, s), [(-.0045, -.020), (.0045, -.020), (.0045, .020), (-.0045, .020)], up=(-1, 0, 0), caps=False, mirror=False)
        # a raised frame round each pair of lamps
        ring = np.array(segmentize(box(LAMPS[0][0] - .125, LAMPS[1][0] + .118, .868, 1.132, .035), .03).exterior.coords)
        S.strip('careta', 'cromo', ring[:, 0], ring[:, 1], .008, .015, 8)
    for u, z in LAMPS:
        p, n = c.frame(wall, np.array([[u, z]]), (0, 1, 0))
        n = n[0]
        turn = np.array([n, np.cross([0, 0, 1.], n) / np.linalg.norm(np.cross([0, 0, 1.], n)), [0, 0, 1.]]).T
        turn[:, 2] = np.cross(turn[:, 0], turn[:, 1])

        def disc(obj, mat, profile, sides=36):
            before = len(c.pieces.get((obj, mat), []))
            c.lathe(obj, mat, profile, (0, 0, 0), sides, axis=0)
            v, m, f, w = c.pieces[obj, mat][before]
            v, m = v @ turn.T + p[0], m @ turn.T
            c.pieces[obj, mat][before] = (v * [1, s, 1], m * [1, s, 1], f if s > 0 else f[:, ::-1], w)
        disc('farola', 'cromo', [(.073, -.010), (.076, .020), (.084, .028), (.093, .026), (.097, .010)])
        disc('farola', 'faro', [(.0, -.038), (.03, -.034), (.055, -.020), (.074, .004)])
        disc('farola', 'cromo', [(0, -.008), (.012, -.010), (.014, -.034)], 16)
        disc('farola', 'lente', [(0, .024), (.03, .022), (.055, .016), (.074, .006)])

    # ---- front bumper: a deep painted moulding with two bright lines
    bump = lambda z: np.minimum(.055, .5)
    e = float(us(-.515))
    g = Polygon(rounded([(0, .405), (e, .405), (e, .795), (0, .795)], [0, .02, .02, 0]))
    slots = [dict(at=box(float(uf(a)), float(uf(b)), .570, .665, .035), mat='hueco', depth=.030, wall='negro') for a, b in ((.245, .385), (.475, .615))] if FLAT and not PORC else []
    S.panel('defensa', 'pintura', g, [dict(at=g.buffer(-.0005), mat='pintura', depth=0, wall='pintura', deep=.05)] + slots, .05, .040)
    if PAJARO:
        c.box('defensa', 'cromo', on(float(uf(.43)), .625, .070, s)[0], (.055, .045, .25), .012, mirror=False)
        c.box('defensa', 'negro', on(float(uf(.43)), .625, .098, s)[0], (.012, .028, .23), .005, mirror=False)
        c.box('defensa', 'cromo', on(float(uf(.66)), .425, .048, s)[0], (.05, .15, .075), .014, mirror=False)
        c.box('defensa', 'direccional', on(float(uf(.66)), .425, .070, s)[0], (.022, .125, .052), .008, mirror=False)
    if PORC:
        # two pairs of bright lines at each end, with round tips
        for z in (.748, .698, .590, .540):
            S.strip('defensa', 'cromo', np.linspace(float(uf(.52)), e - .01, 30), z, .010, .046)
    for z in (.780, .560 if not FLAT else .47) if not DODGE and not PORC else ():
        S.strip('defensa', 'cromo', np.linspace(0, e - .01, 40), z, .010, .044)
    # ---- rear bumper
    e = float(us(5.52))
    g = Polygon(rounded([(END, .50), (e, .50), (e, .745), (END, .745)], [0, .02, .02, 0]))
    m = 'pintura' if FLAT else 'cromo'
    S.panel('defensa', m, g, [dict(at=g.buffer(-.0005), mat=m, depth=0, wall=m, deep=.07)] + ([] if FLAT else
            [dict(at=line([(e, .625), (END, .625)], .03), mat='cromo', depth=.012, wall='cromo')]), .05, .070)
    if FLAT:
        for z in (.725, .52, .69, .555) if PORC else (.725, .52) if not DODGE else ():
            S.strip('defensa', 'cromo', np.linspace(e + .02, END, 30), z, .009, .073)
        if PORC:
            S.plate('defensa', 'stop', box(float(ur(.93)), float(ur(.36)), .606, .640, .012), .084, .012)
        else:
            c.box('defensa', 'negro', on(float(ur(.42)), .625, .095, s)[0], (.055, .06, .15), .012, mirror=False)
        # corner guards
        S.plate('defensa', 'cromo' if not DODGE and not PORC else 'pintura', box(e - .02, e + .055, .47, .80, .004), .078, .03)

    # ---- tail lamps
    def lamp(y0, y1, z0, z1, cells):
        a, b = float(ur(y1)), float(ur(y0))
        S.plate('cola', 'cromo' if FLAT else 'negro', box(a - .012, b + .012, z0 - .012, z1 + .012, .012), .022)
        for k0, k1, mat in cells:
            S.plate('cola', mat, box(a + (b - a) * k0 + .003, a + (b - a) * k1 - .003, z0, z1, .005), .032, .012, .03)
    if PORC:
        for z in (1.19, 1.265):
            lamp(.64, .95, z, z + .058, [(0, 1, 'stop')])
    elif FLAT:
        lamp(.52, .93, .98, 1.17, [(0, .28, 'direccional'), (.28, .64, 'stop'), (.64, 1, 'stop')])
        lamp(.30, .40, 1.02, 1.09, [(0, 1, 'reversa')])
    else:
        lamp(.56, .92, 1.25, 1.35, [(0, .30, 'direccional'), (.30, 1, 'stop')])
        lamp(.56, .92, .95, 1.05, [(0, .30, 'direccional'), (.30, .68, 'stop'), (.68, 1, 'reversa')])

    # ---- arches: a bright lip and the wells behind it
    for A, x0 in ((FA, 0), (BA, WB)):
        e = A[A[:, 1] > .43]
        if FLAT and x0:
            # square flare over the rear wheel
            a, b = float(us(x0 - .52)), float(us(x0 + .52))
            e2 = np.array([(a - .10, .50), (a, .52), (a + .16, .95), (b - .16, .95), (b, .52), (b + .10, .50)])
            if PAJARO:
                e2 = arch(float(us(x0)), ZA, RA + .10, RB + .10, 41, 2.1)
                S.strip('arco', 'pintura', *e2[e2[:, 1] > .50].T, .010, .004)
            else:
                S.strip('arco', 'cromo' if not DODGE else 'pintura', *np.array(rounded(np.r_[e2, [(b, .4), (a, .4)]], .05))[7:35].T, .012, .008)
        elif not FLAT:
            S.panel('arco', 'cromo', Polygon(np.r_[arch(float(us(x0)), ZA, RA + .035, RB + .035, 41, 2.1), arch(float(us(x0)), ZA, RA, RB, 41, 2.1)[::-1]]).intersection(box(0, 99, .44, 3, 0)), step=.05, offset=.008)
        edge = on(e[:, 0], e[:, 1], .008, s)
        deep = edge.copy()
        deep[:, 1] = s * .50
        inner = edge - [0, s * .03, 0]
        c.sheet('arco', 'cromo' if not FLAT else 'pintura', [edge, inner], None, False)
        well = 'celeste' if PORC else 'chasis'
        c.sheet('guardabarro', well, [inner, deep], None, False)
        c.sheet('guardabarro', well, [deep, np.repeat([[x0, s * .50, .44]], len(deep), 0)], None, False)

    # ---- bright mouldings along the skirt
    a0, a1, b0, b1 = us(.54), us(WB - .54), us(WB + .54), us(5.50)
    d0, d1 = us(.53), us(1.37)
    spans = [(d1 if door else a0, a1), (b0, b1)]
    for z, r in ((.835, .012), (.600, .012)) if not FLAT else ((.80, .009), (.555, .009)) if PORC else ((.555, .012), (1.005, .009)):
        for a, b in spans:
            if DODGE or FLAT and z > .9:
                continue
            S.strip('bocel', 'cromo', np.linspace(a, b, 12), z, r, .006)
    if DODGE:
        def sheeting(a, b, z0, z1, ribs, out=.007, high=.007):
            """Bright sheet pressed into ribs, with a groove between them."""
            u, h = np.linspace(a, b, max(2, int((b - a) / .10))), (z1 - z0) / ribs
            zs = np.array([z0] + [z0 + (k + t) * h for k in range(ribs) for t in (.02, .14, .5, .86, .98)] + [z1])
            off = np.array([0] + [out + high * q for k in range(ribs) for q in (-.6, .72, 1, .72, -.6)] + [0])
            c.sheet('lamina', 'cromo', np.array([on(u, z, o, s) for z, o in zip(zs, off)]), (0, s, 0), False)
            for e in (u[0], u[-1]):
                S.strip('lamina', 'cromo', np.full(2, e), np.array([z0, z1]), .006, .004, 6)
        lo, ribs = (1.135, 4) if UNIV else (1.205, 5)
        ends = (us(-.46), us(5.42 if UNIV else 5.60))
        for a, b in ((ends[0], us(.50)), (us(1.42), ends[1])) if door else (ends,):
            sheeting(a, b, lo, 1.475, ribs)
        for a, b in spans:
            sheeting(a + .02, b - .02, .505, .575 if UNIV else .625, 1 if UNIV else 3, high=.005)
        # one more across the nose, between the glass and the lamps
        sheeting(0, float(us(-.49)), 1.325, 1.395, 1 if UNIV else 3, .005, .005)
        if UNIV:
            S.strip('bocel', 'cromo', np.linspace(ends[1], END, 20), 1.475, .009, .004, 6)
            wing = [(.955, 2.170), (.985, 2.176), (1.075, 2.205), (1.085, 2.222), (.985, 2.218), (.970, 2.250), (.955, 2.262)]
            if door:
                S.plate('ala', 'cromo', Polygon([(float(us(x)), z) for x, z in wing] + [(float(us(1.9 - x)), z) for x, z in wing[::-1]]).buffer(0), .012)
        else:
            S.plate('luz lateral', 'stop', box(float(us(-.49)), float(us(-.45)), 1.322, 1.398, .006), .016)
            S.plate('luz lateral', 'negro', Polygon([(float(us(a)), z) for a, z in ((-.445, 1.17), (-.415, 1.17), (-.445, 1.30), (-.475, 1.30))]), .008)
    elif not FLAT:
        # the ribbed sheet of the band: fine beads that catch the light
        for a, b in ((us(-.50), d0 if door else us(5.60)), (d1, us(5.60))) if door else ((us(-.50), us(5.60)),):
            u = np.linspace(a, b, 60)
            k = .13 * step((x_at(u) - 1.40) / .22)
            for z in (.985, 1.452):
                S.strip('bocel', 'cromo', u, z + (k if z > 1.2 else 0), .007, .004, 6)
    else:
        for a, b in (((us(-.50), d0), (d1, us(5.60))) if door else ((us(-.50), us(5.60)),)):
            S.strip('bocel', 'cromo', np.linspace(a, b, 40), 1.475, .009, .004, 6)
            if not PORC:
                S.strip('bocel', 'cromo', np.linspace(max(a, us(.62)), b, 40) if b > us(1) else np.linspace(a, b, 8), 1.005, .008, .004, 6)

    # the shield over the grille
    if FLAT and not PAJARO and not PORC:
        S.plate('escudo', 'cromo', Polygon([(0, 1.304), (.080, 1.304), (.087, 1.284), (.074, 1.236), (0, 1.214)]), .024, .02)

    # ---- markers and small fittings
    for x, z, mat in ((-.44, 1.02, 'direccional'), (2.85, .73, 'direccional')) if not FLAT else ((1.62, .565, 'direccional'), (2.86, .565, 'direccional'), (5.20, .565, 'direccional')) if PAJARO else () if UNIV else ((5.05, .655, 'direccional'),) if PORC else ((1.50, 1.19, 'direccional'), (-.30, 1.19, 'direccional'), (3.65, 1.075, 'direccional')):
        S.plate('luz lateral', 'cromo', UX(x - .052, x + .052, z - .030, z + .030, .008), .010 + .008 * PAJARO)
        S.plate('luz lateral', mat, UX(x - .044, x + .044, z - .022, z + .022, .006), .020 + .008 * PAJARO, .010, .03)
    if PORC:
        S.plate('luz lateral', 'cromo', UX(-.485, -.425, .955, 1.095, .010), .012)
        S.plate('luz lateral', 'direccional', UX(-.475, -.435, .966, 1.084, .006), .022, .010, .03)
        S.strip('luz lateral', 'cromo', np.full(2, float(us(-.455))), np.array([.96, 1.09]), .003, .024, 6)
    for x, z in (((1.98, .73), (5.42, .93)) if not FLAT else ()):
        g = Point(float(us(x)), z)
        S.plate('ojo de gato', 'cromo', g.buffer(.032), .007, step=.03)
        S.plate('ojo de gato', 'stop', g.buffer(.024), .012, .006, .02)
    if not FLAT:
        S.plate('placa carrocero', 'cromo', UX(2.32, 2.66, .690, .745, .027), .006)
        S.plate('placa carrocero', 'grafito', UX(2.33, 2.65, .699, .736, .018), .008, .003)
    # grab rails beside the door
    if door:
        for x in (.50, 1.40):
            z = np.array([1.02, 1.05, 1.25, 1.45, 1.48])
            c.rod('manija', 'cromo', on(np.full(5, float(us(x))), z, np.array([0, .045, .055, .045, 0])[:, None], s), .011, 10, False)
    # mud flaps
    for x in (.56, WB + .56):
        c.box('faldilla', 'negro', (x, s * .86, .36), (.012, .34, .36), .003, cells=1, mirror=False)
    # ---- mirrors on their arms
    base = [on(float(us(-.485)), z, .0, s)[0] for z in (2.10, 1.42)]
    out = [np.array([-.80, s * 1.225, z]) for z in (2.12, 1.40)]
    c.rod('brazo', 'cromo', [base[0], base[0] * .4 + out[0] * .6 + [0, 0, .03], out[0], out[0] - [0, 0, .06], out[1] + [0, 0, .06], out[1], base[1] * .4 + out[1] * .6 - [0, 0, .02], base[1]], .010, 8, False)
    face = np.array([[np.cos(.18 * s), -np.sin(.18 * s), 0], [np.sin(.18 * s), np.cos(.18 * s), 0], [0, 0, 1]])
    for z, tall in ((1.905, .34), (1.56, .20)) if not FLAT else ((1.80, .44),) if PORC else ((1.86, .36), (1.56, .17)):
        c.box('espejo ext', 'lima' if UNIV else 'cromo' if not FLAT or PAJARO or PORC else 'negro', out[0] * [1, 1, 0] + [0, 0, z], (.060, .20, tall), .024, face, 2, False)
        c.box('espejo luna', 'espejo', out[0] * [1, 1, 0] + [0, 0, z] + face @ [.031, 0, 0], (.003, .172, tall - .03), .001, face, 1, False)
    # ---- wipers, parked over the lower rubber
    foot, tip = (.62, .30) if s > 0 else (.20, .52)
    foot = float(uf(foot))
    tipu = float(uf(tip))
    # both arms lean the same way, as on a real pair
    if s > 0:
        a, b = on(foot, 1.462, .028, s)[0], on(tipu, 1.74, .030, s)[0]
    else:
        a, b = on(foot, 1.462, .028, s)[0], on(tipu, 1.74, .030, s)[0]
    c.rod('escobilla', 'cromo', [a, (a + b) / 2 + [-.012, 0, .004], b], .006, 8, False)
    c.lathe('escobilla', 'cromo', [(0, .016), (.018, .012), (.020, -.030)], a, 14, axis=0)
    d = (b - a) / np.linalg.norm(b - a)
    c.rod('escobilla', 'negro', [b - d * .20 - [-.012, 0, 0], b - [.004, 0, 0], b + d * .20 - [-.010, 0, 0]], .007, 6, False)

# ---- centre post of both screens
for u, z0, z1 in ((0, 1.47, 2.22), (END, 1.57 if not FLAT else 1.47, 2.34 if not FLAT else 2.31)):
    pass
# ---- badge on the nose
p = on(0., 1.315, 0)[0]
if not FLAT:
    c.lathe('escudo', 'cromo', [(.066, 0), (.066, -.012), (.058, -.014), (.056, -.008)], p, 32, axis=0)

# ---- roof: from the gutter up to a spine along the middle
half = np.unique(np.r_[np.linspace(0, END, 120), us(np.linspace(.9, 1.7, 30))])
u = np.r_[-half[::-1], half[1:]]
e = wall(u, brim(u))
base_x = x_at(np.abs(u))
spine = np.c_[np.clip(e[:, 0], XF + 1.15, XR - 1.0), 0 * u]
k = 1 - np.cos(np.linspace(0, np.pi / 2, 15))


def dome(drop=0., inset=0.):
    rows = []
    for t in k:
        t = inset + (1 - inset) * t
        xy = e[:, :2] + (spine - e[:, :2]) * t
        r = brim(u)
        f = (1 - (1 - t) ** 2.7) ** (1 / 2.7)
        lift = (crown(xy[:, 0]) - r) * f
        rows.append(np.c_[xy, r + lift - drop])
    return np.array(rows)


c.sheet('techo', 'techo', dome(), (0, 0, 1), False)
c.sheet('cielo', 'techo_int', dome(.028, .03), (0, 0, -1), False)
zc = lambda x, y=0.: float(np.interp(1 - (1 - (1 - abs(y) / W)) , [0, 1], [0, 1])) * 0 + float(rail(x) + (crown(x) - rail(x)) * (1 - (abs(y) / 1.0) ** 2.7) ** (1 / 2.7))
# seams across the sheet
for x in ((2.2, 3.2, 4.2, 5.0) if not FLAT else (.2, 1.1, 2.0, 2.9, 3.8, 4.7)):
    y = np.linspace(-.93, .93, 25)
    c.sweep('costura', 'techo', np.stack([np.full(25, x), y, [zc(x, a) for a in y]], 1), [(-.008, -.002), (.008, -.002), (.004, .004), (-.004, .004)], caps=False, mirror=False)
# hatches
for x, wide in ((2.05, .62), (4.35, .62)) if not FLAT else ((.30, .60), (1.75, .50)) if UNIV else ((2.6, .58),) if PORC else ((1.25, .58), (4.55, .64)):
    z = zc(x)
    c.box('claraboya', 'techo', (x, 0, z + .022), (wide, .60, .055), .018, cells=1, mirror=False)
    c.box('claraboya', 'techo', (x, 0, z + .052), (wide - .07, .53, .030), .012, cells=1, mirror=False)
# clearance lamps along the brow: five in front and two behind
for x, y, mat in [(-.42, 0, 'direccional'), (-.40, .27, 'direccional'), (-.33, .54, 'direccional'), (-.12, .84, 'direccional'), (5.52, .80, 'stop')] if not PORC else [(-.12, .84, 'direccional')] + [(5.55, y, 'direccional') for y in (.16, .44, .80)]:
    z = zc(x, y)
    if x < 0:
        z -= .012 + (.030 if y > .5 else 0)
    for s in ((1, -1) if y else (1,)):
        c.box('luz techo', 'cromo', (x, y * s, z + .010), (.15, .062, .030), .014, cells=1, mirror=False)
        c.box('luz techo', mat, (x - .012, y * s, z + .028), (.085, .048, .034), .016, cells=1, mirror=False)
if UNIV:
    # two white rails on green feet over the saloon
    for s in (1, -1):
        ends = []
        for x in (3.05, 5.15):
            z = zc(x, .62)
            c.box('parrilla techo', 'verdin', (x, s * .62, z + .045), (.26, .085, .10), .014, cells=1, mirror=False)
            ends.append((x, s * .62, z + .105))
        c.rod('parrilla techo', 'blanco', [ends[0], ends[1]], .024, 10, False)
elif PORC:
    # A white boomerang on a leaning mast, like the aerials of the limousines.
    ring = np.linspace(0, 2 * np.pi, 17)
    x0, z0 = -.27, zc(-.05) + .19
    t = np.linspace(-1, 1, 41)
    wing = []
    for k in t:
        a = abs(k)
        chord, thick = .150 * np.sqrt(max(0, 1 - a ** 2.6)) + .006, .020 * (1 - .7 * a)
        wing.append(np.c_[x0 + .30 * a ** 1.25 + chord / 2 * np.cos(ring), np.full(17, .46 * k), z0 + .035 * a ** 2 + thick / 2 * np.sin(ring)])
    c.sheet('ala', 'blanco', np.array(wing), None, False)
    mast = []
    for k in np.linspace(0, 1, 9):
        long, wide = .17 - .07 * k + .10 * (1 - k) ** 4, .030 + .05 * (1 - k) ** 4
        mast.append(np.c_[x0 + .16 - .13 * k + long / 2 * np.cos(ring), wide / 2 * np.sin(ring), np.full(17, zc(-.12) - .030 + (z0 - zc(-.12) + .030) * k)])
    c.sheet('ala', 'blanco', np.array(mast), None, False)
    a = np.array([.55, .70, zc(.55, .70)])
    c.rod('antena', 'negro', [a, a + [.10, 0, .75]], .0035, 6, False)
elif FLAT:
    # air horns and the aerial
    for s in (1, -1):
        a = np.array([-.02, s * .16, zc(-.02, .16) + .055])
        c.lathe('corneta', 'cromo', [(0, .30), (.016, .29), (.017, .12), (.026, .04), (.048, 0), (.044, .004), (.012, .06)], a, 20, axis=0)
        for d in (.06, .24):
            c.box('corneta', 'cromo', a + [d, 0, -.032], (.016, .016, .06), .004, cells=1, mirror=False)
    a = np.array([-.10, -.70, zc(-.10, .70)])
    c.rod('antena', 'negro', [a, a + [.05, 0, .55]], .0035, 6, False)

# ---- underbody, chassis rails, tank and exhaust
c.box('bajos', 'chasis', (2.55, 0, .60), (6.4, 1.0, .06), 0, cells=1, mirror=False)
for a, b in ((.53, 3.12), (4.18, 5.55)):
    c.box('bajos', 'chasis', ((a + b) / 2, 0, .56), (b - a, 1.98, .05), 0, cells=1, mirror=False)
c.box('bajos', 'chasis', (-.55, 0, .56), (.30, 1.3, .05), 0, cells=1, mirror=False)
for x in (0, WB):
    c.rod('eje', 'chasis', [(x, -.80, .39), (x, .80, .39)], .05, 10, False)
c.lathe('eje', 'chasis', [(0, -.16), (.12, -.10), (.16, 0), (.12, .10), (0, .16)], (WB, 0, .39), 20, axis=0)
c.rod('eje', 'chasis', [(.6, 0, .46), (WB - .1, 0, .41)], .045, 10, False)
if PORC:
    # ---- the chrome stack: it leaves the body beside the left stop lamp and
    # climbs against the glass, which leans, up to the roof
    Y, Z = .545, 1.255
    lay = lambda z: XR + .112 - .062 * (z - 1.40) / 1.25
    c.rod('mofle', 'escape', [(4.0, .62, .42), (4.8, .60, .42), (5.5, .58, .43)], .032, 14, False)
    ring = np.linspace(0, 2 * np.pi, 24, endpoint=False)
    # Swept about the axis across the car: the pipe passes through the vertical.
    c.sweep('chimenea', 'cromo', [(XR - .06, Y, Z), (XR, Y, Z)] + [(XR + .022 + .091 * np.sin(t), Y, Z + .091 * (1 - np.cos(t))) for t in np.linspace(0, np.pi / 2, 12)]
          + [(lay(z), Y, z) for z in (1.42, 1.9, 2.3, 2.42, 2.49, 2.53, 2.555)] + [(lay(2.56 + .13 * t) + .045 * t ** 2, Y, 2.56 + .125 * t) for t in np.linspace(.15, 1, 8)], np.c_[np.cos(ring), np.sin(ring)] * .044, up=(0, 1, 0), limit=60, mirror=False)
    c.rod('chimenea', 'hueco', [(lay(2.68) + .022, Y, 2.660), (lay(2.68) + .037, Y, 2.688)], .038, 20, False)
    c.lathe('chimenea', 'cromo', [(.044, .030), (.052, .026), (.066, .016), (.070, .006), (.070, -.01)], (XR, Y, Z), 32, axis=0)
    c.rod('chimenea', 'cromo', [(lay(z), Y, z) for z in (1.47, 1.70, 1.93)], .061, 28, False)
    for i in range(7):
        for j in range(7):
            a = (j - 3) * .36 + (i % 2) * .18
            q, p = np.array([np.cos(a), np.sin(a), 0]), np.array([lay(1.50 + .066 * i), Y, 1.50 + .066 * i])
            c.rod('chimenea', 'hueco', [p + q * .055, p + q * .0618], .011, 8, False)
    for z, r0 in ((1.47, .061), (1.93, .061), (2.36, .044)):
        c.lathe('chimenea', 'cromo', [(r0, -.014), (r0 + .006, -.012), (r0 + .006, .012), (r0, .014)], (lay(z), Y, z), 28, axis=2)
    c.rod('chimenea', 'cromo', [(XR - .12, Y, 2.36), (lay(2.36), Y, 2.36)], .012, 8, False)
    # ---- spare wheel in its cover, with a bright emblem
    hub = np.array([XR, -.285, 1.085])
    c.lathe('repuesto', 'marino', [(.375, .0), (.398, .03), (.402, .12), (.398, .20), (.370, .228), (.25, .240), (0, .244)], hub, 64, axis=0)
    c.lathe('repuesto', 'cromo', [(.398, .176), (.408, .184), (.408, .200), (.394, .212)], hub, 64, axis=0)
    for y, tall in ((0, .34), (-.055, .20), (.055, .20)):
        c.rod('repuesto', 'cromo', [hub + [.246, y, -.13], hub + [.250, y, -.13 + tall * .5], hub + [.246, y, -.13 + tall]], .0085, 8, False)
        c.box('repuesto', 'cromo', hub + [.247, y, -.08], (.012, .034, .034), .005, np.array([[1, 0, 0], [0, .7071, -.7071], [0, .7071, .7071]]), 1, False)
    c.box('repuesto', 'cromo', hub + [.247, 0, -.135], (.012, .19, .016), .005, cells=1, mirror=False)
    # ---- bar with four driving lamps between two bright posts
    def aimed(obj, mat, profile, p, sides=32):
        '''A turned piece that looks ahead.'''
        c.lathe(obj, mat, profile, (0, 0, 0), sides, axis=0)
        v, m, f, w = c.pieces[obj, mat][-1]
        flip = np.array([-1, -1, 1])
        c.pieces[obj, mat][-1] = (v * flip + p, m * flip, f, w)
    front = lambda y, z, off: on(float(uf(abs(y))), z, off, 1 if y >= 0 else -1)[0]
    for s in (1, -1):
        c.sweep('barra', 'cromo', np.array([front(s * .455, z, o) for z, o in ((.47, .055), (.52, .085), (.70, .100), (.88, .105), (.965, .090), (1.005, .045))]), [(-.028, -.009), (.028, -.009), (.028, .009), (-.028, .009)], up=(0, 1, 0), mirror=False)
    c.rod('barra', 'cromo', [front(y, .858, .100) for y in np.linspace(-.455, .455, 9)], .013, 12, False)
    for y in (-.312, -.104, .104, .312):
        p = front(y, .892, .118)
        aimed('exploradora', 'cromo', [(0, -.050), (.040, -.044), (.062, -.018), (.068, .014), (.071, .022), (.067, .028), (.061, .024)], p)
        aimed('exploradora', 'faro', [(0, .002), (.03, .005), (.05, .013), (.062, .022)], p)
        aimed('exploradora', 'lente', [(0, .036), (.03, .033), (.05, .028), (.061, .023)], p)
else:
    c.rod('mofle', 'escape', [(4.0, .62, .42), (4.6, .70, .43), (5.0, .90, .45), (5.08, 1.09, .45)] if not FLAT else [(4.0, .62, .42), (4.9, .62, .42), (6.0, .62, .46)], .032, 14, False)

# ---- wheels: 7.50-16 tyres on polished discs with six windows
for x0 in (0, WB):
    at = (x0, TRACK, R)
    tyre = [(.205, -.088), (.225, -.100), (.27, -.107), (.32, -.104), (.355, -.094), (.378, -.080), (.386, -.066)]
    for g in (-.045, -.015, .015, .045):
        tyre += [(R, g - .010), (.380, g - .005), (.380, g + .005), (R, g + .010)]
    tyre += [(.386, .066), (.378, .080), (.355, .094), (.32, .104), (.27, .107), (.225, .100), (.205, .088)]
    c.lathe('rueda', 'llanta', tyre, at, 60, 32, mirror=True)
    if PORC:
        # Long spiked covers on the nuts of the front wheel.
        for i in range(10):
            a = i * np.pi / 5
            c.lathe('rueda', 'cromo', [(0, .085), (.004, .070), (.010, .030), (.014, .022), (.014, 0)], np.array(at) + [np.cos(a) * .113, .071, np.sin(a) * .113], 10, mirror=True)
    c.lathe('rueda', 'rin' if not PAJARO else 'aro', [(.205, -.090), (.196, -.05), (.192, .02), (.196, .070), (.206, .092), (.219, .098), (.223, .092)], at, 60, 40, mirror=True)
    c.lathe('rueda', 'rin' if not UNIV else 'verdin', [(.194, .030), (.178, .050), (.160, .066), (.128, .074), (.098, .070)], at, 60, 40, mirror=True)
    c.lathe('rueda', 'rin', [(.098, .070), (.092, .098), (.070, .108), (.066, .128), (.050, .138), (0, .140)], at, 40, 32, mirror=True)
    if UNIV:
        # five polished spokes over a green disc
        for i in range(5):
            a = i * 2 * np.pi / 5 + np.pi / 2
            turn = np.array([[np.cos(a), 0, -np.sin(a)], [0, 1, 0], [np.sin(a), 0, np.cos(a)]])
            c.box('rueda', 'cromo', np.array(at) + [np.cos(a) * .125, .070, np.sin(a) * .125], (.145, .034, .042), .010, turn, 1, True)
            a += np.pi / 5
            c.lathe('rueda', 'cromo', [(0, .010), (.0075, .008), (.010, -.010)], np.array(at) + [np.cos(a) * .140, .072, np.sin(a) * .140], 8, mirror=True)
    for i in range(8 if not UNIV else 0):
        a = i * np.pi / 4 + np.pi / 8
        c.lathe('rueda', 'hueco', [(0, .0015), (.020, .001), (.021, -.004)], np.array(at) + [np.cos(a) * .150, .0725, np.sin(a) * .150], 16, mirror=True)
        a += np.pi / 8
        c.lathe('rueda', 'cromo', [(0, .026), (.0075, .024), (.010, 0)], np.array(at) + [np.cos(a) * .113, .071, np.sin(a) * .113], 8, mirror=True)
    c.lathe('rueda', 'freno', [(0, -.10), (.18, -.10), (.185, .0)], at, 32, mirror=True)

colours = {m: dict(rgb=(128, 128, 128)) for _, m in c.pieces}
for m, rgb in dict(pintura=(20, 90, 70), techo=(190, 30, 30), cromo=(200, 202, 206), llanta=(30, 30, 32)).items():
    colours[m] = dict(rgb=rgb)
c.save(sys.argv[1], colours)
print(sum(c.count().values()), 'triangles', 'END', round(float(END), 4), 'U0', round(U0, 4))
print({k: v for k, v in c.count().items() if v > 3000})
