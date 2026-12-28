"""The dash of the phase 2 car, with the wheel and the console before it.

Measured on two photos of the cabin, one square to the dash and one from the
right door. Above the seam runs a dished shelf, and the hood of the central
display swells out of it. Below, the face slopes to a round edge and tucks back
under it. The stack in the middle stands proud of all that, with a sloping
shelf for the radio."""
import numpy as np
import shapely
from shapely.geometry import Point
from cabina import TILT, WHEEL, corners, drape, solidBox
from carroceria import diamond
from cuerpo import side, skin
from letras import word
from malla import (box, disc, distance, ellipsoid, gradient, join, outline, rod, shade, slab, smax, smin, solid, spin, split, step, tube, turn, unit, Mesh)

BOW = .075
face = outline([(-1.16, .915), (-1.02, .932), (-.86, .944), (-.735, .950), (-.700, .944), (-.668, .915), (-.632, .868), (-.612, .820), (-.618, .782), (-.648, .760),
                (-.662, .735), (-.664, .590), (-.680, .556), (-.730, .548), (-1.02, .575), (-1.16, .76)], .014)
stack = outline([(-1.0, .938), (-.735, .945), (-.692, .938), (-.655, .905), (-.618, .862), (-.594, .800), (-.586, .735), (-.588, .660), (-.580, .632), (-.536, .572),
                 (-.534, .548), (-.556, .510), (-.612, .474), (-.72, .462), (-1.0, .50)], .016)


def shell(p):
    """The bare dash, before anything is cut out of it."""
    x, y = p[:, 0], p[:, 1]
    z = p[:, 2] - BOW * (x / .7) ** 2
    d = distance(face, z, y, .4)
    # The dish of the shelf narrows to a point at each side.
    dish = ellipsoid(np.c_[x, y, z], (0, .976, -.882), (.665, .074, .162))
    d = smax(d, -dish, .012)
    # The hood: blunt towards the driver, drawn out towards the screen.
    long = np.where(p[:, 2] > -.80, .098, .215)
    q = np.stack([abs(x) / .176, abs(y - .925) / .086, abs(p[:, 2] + .80) / long], 1)
    k = ((q[:, 0] ** 2.5 + q[:, 1] ** 2.5) ** (2 / 2.5) + q[:, 2] ** 2.4) ** .45
    d = smin(d, (k - 1) * .075, .022)
    # The stack widens a little towards the vents.
    wide = .134 + .026 * step(.70, .84, y) + .012 * step(.60, .50, y)
    middle = smax(distance(stack, p[:, 2], y, .4), (abs(x) - wide) * .97, .042)
    d = smin(d, middle, .032)
    return smax(d, skin(p) + .032, .008)


def cast(x, y, start=-.35, f=shell):
    """Depth of the dash at points seen from the seats."""
    x, y = np.broadcast_arrays(np.atleast_1d(np.asarray(x, float)), np.atleast_1d(np.asarray(y, float)))
    t = np.linspace(start, start - .75, 420)
    v = f(np.stack([np.repeat(x, 420), np.repeat(y, 420), np.tile(t, len(x))], 1)).reshape(len(x), 420)
    i = np.maximum((v < 0).argmax(1), 1)
    k = np.arange(len(x))
    a, b = v[k, i - 1], v[k, i]
    return t[i - 1] + (t[i] - t[i - 1]) * a / np.where(a == b, 1, a - b)


def pose(x, y, lift=0., level=0.):
    """A point on the dash and the turn that faces a part along +z out of it."""
    p = np.array([[x, y, cast(x, y)[0]]])
    n = unit(gradient(shell, p))[0]
    n = unit((n * [1, 1 - level, 1])[None])[0]
    right = np.cross([0, 1., 0], n)
    right /= np.linalg.norm(right)
    return p[0] + n * lift, np.stack([right, np.cross(n, right), n], 1)


def lay(shape, lift, kind, cell=.016):
    """Lay a flat shape, drawn as seen from the seats, on the dash."""
    grid = [shapely.box(a, b, a + cell, b + cell) for a in np.arange(shape.bounds[0], shape.bounds[2], cell) for b in np.arange(shape.bounds[1], shape.bounds[3], cell)]
    cells = [g for g in shapely.get_parts(shapely.intersection(np.array(grid), shape)) if g.geom_type == 'Polygon' and g.area > 1e-9]
    flat = join(*[slab(g, 0) for g in cells])
    flat = flat.pick(abs(flat.N[flat.F[:, 0], 2]) > .5)
    _, first, i = np.unique(flat.P.round(6), axis=0, return_index=True, return_inverse=True)
    F, q = i.ravel()[flat.F], flat.P[first]
    P = np.c_[q[:, :2], cast(q[:, 0], q[:, 1])]
    N = unit(gradient(shell, P))
    m = Mesh(P + N * lift, N, F, kind)
    G = np.cross(m.P[F[:, 1]] - m.P[F[:, 0]], m.P[F[:, 2]] - m.P[F[:, 0]])
    m.F[(G * N[F].sum(1)).sum(1) < 0] = m.F[(G * N[F].sum(1)).sum(1) < 0][:, ::-1]
    return m


def line(points, r, kind, closed=False, sink=0., sides=5):
    """A thin dark cord along a seam."""
    g = shapely.LineString(points if not closed else [*points, points[0]])
    c = np.array(shapely.segmentize(g, .010 if sides > 5 else .014).coords)
    P = np.c_[c, cast(c[:, 0], c[:, 1])]
    return tube(P + unit(gradient(shell, P)) * -sink, r, sides, kind, ends=not closed)


# Openings, as seen from the seats.
turns = np.linspace(0, 2 * np.pi, 97)[:-1]
opening = shapely.Polygon(np.c_[.113 * np.sign(np.cos(turns)) * abs(np.cos(turns)) ** .62, .9690 + np.where(np.sin(turns) > 0, .0265, .0245) * np.sign(np.sin(turns)) * abs(np.sin(turns)) ** .72])
climate = outline([(-.126, .775), (-.118, .787), (.118, .787), (.126, .775), (.126, .642), (-.126, .642)], .030)
pocket = outline([(.238, .656), (.246, .732), (.590, .732), (.600, .722), (.592, .650), (.250, .648)], .012)
ledge = outline([(.216, .562), (.222, .652), (.598, .652), (.596, .562)], .016)
lid = outline([(.176, .825), (.168, .90), (.176, .941), (.482, .941), (.500, .905), (.492, .840), (.478, .822)], .012)
speaker = [(.508, .941), (.500, .905), (.505, .873), (.60, .868), (.632, .885), (.648, .912), (.640, .941)]
slot = outline([(-.466, .838), (-.466, .864), (-.204, .864), (-.196, .838), (-.205, .832), (-.455, .832)], .010)
VENTS, VENT_Y, VENT_R = .0635, .852, .0465
RADIO = .598, turn('x', -.80)


def cut(p):
    d = shell(p)
    x, y, z = p.T
    zb = z - BOW * (x / .7) ** 2
    front = lambda g: distance(g, x, y, .06)
    radio, R = pose(0, RADIO[0])
    q = (p - radio) @ R
    holes = [smax(front(opening.buffer(-.0025)), -.800 - z, .006),
             # The tray over the shelf has a level floor and an upright back.
             smax(box(np.c_[x, y, zb], (.335, .935, -.640), (.142, .052, .050), .018), -.690 - zb, .004),
             smax(front(pocket), -.735 - zb, .012), smax(front(slot), -.690 - zb, .008),
             smax(distance(climate.buffer(-.003), x, y, .06), -.0055 - d, .002),
             np.maximum(box(q, (0, 0, 0), (.0985, .0315, .030), .005), -.030 - q[:, 2])]
    d = smin(d, smax(front(ledge), d - .013, .012), .008)
    for h in holes:
        d = smax(d, -h, .0045)
    for s in (-1, 1):
        at, R = pose(s * VENTS, VENT_Y)
        q = (p - at) @ R
        d = np.maximum(d, -np.maximum(np.hypot(q[:, 0], q[:, 1]) - VENT_R + .0045, -.022 - q[:, 2]))
    return d


def dash():
    m = solid(cut, (-.76, .45, -1.16), (.76, 1.04, -.50), .0062, 'tablero')
    c, N = m.P[m.F].mean(1), m.N[m.F].mean(1)
    # Nobody sees the underside or the back.
    m = m.pick(~((N[:, 1] < -.85) & (c[:, 2] < -.76)) & (c[:, 2] > -1.14))
    m = split(m, shell, -.006)
    c = m.P[m.F].mean(1)
    deep = shell(c) < -.006
    x, y = c[:, 0], c[:, 1]
    inside = lambda g: distance(g.buffer(.004), x, y, .3) < 0
    m.K[deep & inside(opening) & (c[:, 2] > -.83)] = 'boca'
    m.K[deep & (inside(slot) | inside(pocket))] = 'oscuro'
    m.K[deep & (abs(y - RADIO[0]) < .045) & (abs(x) < .103)] = 'boca'
    m.K[deep & (np.hypot(abs(x) - VENTS, y - VENT_Y) < VENT_R + .012)] = 'boca'
    return m


def fixtures():
    """Vents, knobs, radio and lips, kept whole when the dash is thinned."""
    parts = [lay(climate.buffer(-.0035), -.0048, 'oscuro')]
    # Round lips along the openings.
    for g, r in ((opening, .0055), (slot, .0032), (climate, .0030)):
        parts.append(line(np.array(g.simplify(.0002).exterior.coords)[:-1], r, 'tablero', True, .0022, 8))
    knobs = outline([(-.106, .716), (.106, .716), (.106, .774), (-.106, .774)], .026)
    parts.append(line(np.array(knobs.simplify(.0002).exterior.coords)[:-1], .0016, 'moldura', True, .0045, 6))
    for s in (-1, 1):
        parts.append(vent(s))
        parts.append(sideVent(s))
    for x in (-.0705, 0, .0705):
        at, R = pose(x, .742, -.005)
        turned = R @ turn('y', -np.pi / 2)
        parts.append(spin([(-.002, .0245), (.004, .0240), (.0075, .0205), (.019, .0185), (.022, .0155), (.022, 0)], 28, 'perilla').move(turned, at))
        parts.append(solidBox(at + R @ [0, .008, .023], (.0024, .0105, .0024), 'perilla', .001, R))
    parts += radio()
    # Hazard switch on the seam and the little switch under it.
    at, R = pose(0, .934, .002)
    parts.append(solid(lambda p: ellipsoid(p, at, (.024, .0085, .010), R), at - .03, at + .03, .004, 'hebilla'))
    at, R = pose(0, .902, .001)
    parts.append(solidBox(at, (.0065, .0125, .004), 'oscuro', .003, R))
    return join(*parts)


def vent(s):
    """A round vent: a bright ring with thick slats over darkness."""
    at, R = pose(s * VENTS, VENT_Y)
    r = VENT_R
    aim = R @ turn('y', -np.pi / 2)
    a = np.linspace(0, 2 * np.pi, 49)[:-1]
    hoop = np.c_[(r + .0005) * np.cos(a), (r + .0005) * np.sin(a), np.full(48, .0015)] @ R.T + at
    parts = [tube(np.r_[hoop, hoop[:1]], .0058, 10, 'tablero', ends=False),
             spin([(-.020, r - .002), (.001, r - .003)], 40, 'tablero').move(aim, at),
             spin([(-.018, r - .003), (-.018, 0)], 28, 'boca').move(aim, at)]
    for k in range(-2, 4):
        y = (k - .5) * .0135
        w = np.sqrt((r - .005) ** 2 - y * y)
        parts.append(solidBox(at + R @ [0, y, -.003], (w, .0024, .0065), 'tablero', .0016, R @ turn('x', .25)))
    parts.append(solidBox(at + R @ [0, .0068, .0025], (.008, .0042, .0035), 'tablero', .0015, R))
    return join(*parts)


def sideVent(s):
    at = pose(s * .632, .802, .002)[0]
    R = turn('y', -s * .14)
    f = lambda p: smax(box((p - at) @ R, (0, 0, -.004), (.060, .046, .016), .010), -box((p - at) @ R, (s * .004, 0, .012), (.048, .036, .022), .006), .003)
    parts = [solid(f, *corners(at, (.085, .065, .05)), .0055, 'tablero'), solidBox(at + R @ [s * .004, 0, -.007], (.048, .036, .002), 'boca', .001, R)]
    for k in range(5):
        parts.append(solidBox(at + R @ [s * .008, (k - 2) * .0135, .003], (.041, .0024, .006), 'tablero', .0015, R @ turn('x', .2)))
    parts.append(solidBox(at + R @ [-s * .040, 0, .004], (.0035, .026, .007), 'oscuro', .002, R))
    parts.append(solidBox(at + R @ [s * .008, 0, .0085], (.008, .004, .004), 'tablero', .0015, R))
    return join(*parts)


def radio():
    at, R = pose(0, RADIO[0])
    put = lambda x, y, z: at + R @ [x, y, z]
    parts = [solidBox(put(0, 0, -.008), (.0925, .0265, .010), 'boca', .003, R), solidBox(put(.004, .006, .0024), (.052, .0095, .0012), 'pantalla', .0008, R)]
    for x in (-.074, .076):
        parts.append(spin([(0, .0125), (.009, .0115), (.0105, .009), (.0105, 0)], 22, 'moldura').move(R @ turn('y', -np.pi / 2), put(x, .001, .0018)))
    for k in range(6):
        parts.append(solidBox(put(-.0425 + k * .0185, -.0145, .003), (.0075, .0042, .0016), 'oscuro', .001, R))
    return parts


def radioName():
    at, R = pose(0, RADIO[0])
    m = slab(word('KENWOOD', .0062, .17, .22), 0, 'kenwood')
    m = m.pick(m.N[m.F[:, 0], 2] > .5)
    return m.move(R, at + R @ [.004, .006, .0044])


def details():
    """Seams, pierced covers, marks and switches, for the game only."""
    parts = []
    # The seam between shelf and face crosses the whole car.
    xs = np.linspace(-.655, .655, 90)
    y = np.full(90, .9435)
    parts.append(line(np.c_[xs, y], .0010, 'junta', sink=.0002))
    ring = lambda g: list(np.array(g.simplify(.0004).exterior.coords)[:-1])
    parts.append(line(ring(lid), .0011, 'junta', True))
    for s in (-1, 1):
        g = outline([(a * s, b) for a, b in speaker], .020)
        parts.append(line(ring(g), .0011, 'junta', True))
        parts.append(lay(g.buffer(-.004), .0006, 'moldura', .02))
        inner = g.buffer(-.009)
        q = np.array([(a + (i % 2) * .0027, b) for i, b in enumerate(np.arange(.86, .945, .0046)) for a in np.arange(.49, .655, .0054)]) * [s, 1]
        q = q[shapely.contains_xy(inner, q[:, 0], q[:, 1])]
        parts.append(dots(q, .0011, .0011, 'boca'))
        # Two small outlets for the door window.
        for a, b in ((.672, .912), (.683, .893)):
            at, R = pose(s * a, b, .0008)
            parts.append(spin([(0, .0085), (.0006, .0075), (.0002, 0)], 16, 'boca').move(R @ turn('y', -np.pi / 2), at))
    # Marks round the three knobs.
    q = np.array([(x + .0315 * np.sin(a), .742 + .0315 * np.cos(a)) for x in (-.0705, 0, .0705) for a in np.radians(np.arange(-125, 126, 31.25))])
    q = q[shapely.contains_xy(climate.buffer(-.006), q[:, 0], q[:, 1])]
    parts.append(dots(q, .0014, -.0040, 'marca'))
    # Ashtray with its pull, and the lighter.
    tray = outline([(-.116, .651), (-.116, .697), (.068, .697), (.068, .651)], .005)
    parts.append(line(ring(tray), .0010, 'boca', True, .004))
    at, R = pose(-.024, .676, -.004)
    parts.append(solidBox(at + R @ [0, 0, .003], (.026, .005, .004), 'boca', .003, R))
    at, R = pose(.0965, .674, -.005)
    aim = R @ turn('y', -np.pi / 2)
    parts.append(spin([(0, .0155), (.004, .0150), (.005, .013), (.002, .012)], 24, 'cromo').move(aim, at))
    parts.append(spin([(0, .012), (.007, .0115), (.010, .009), (.010, 0)], 22, 'perilla').move(aim, at))
    # Red switches beside the left vent.
    for x in (-.548, -.516):
        at, R = pose(x, .842, .002)
        parts.append(solidBox(at, (.0135, .009, .005), 'perilla', .003, R))
    # Column shroud: ignition lock and key.
    axis = turn('x', TILT) @ np.array([0, 0, 1.])
    at = np.array(WHEEL) - axis * .125 + [.066, -.030, 0]
    R = turn('y', -.75) @ turn('x', TILT)
    aim = R @ turn('y', -np.pi / 2)
    parts.append(spin([(-.05, .021), (.006, .020), (.010, .016)], 20, 'oscuro').move(aim, at))
    parts.append(spin([(.010, .016), (.012, .013), (.009, .008), (.009, 0)], 20, 'cromo').move(aim, at))
    parts.append(solidBox(at + R @ [0, 0, .020], (.0015, .005, .012), 'cromo', .001, R))
    parts.append(solidBox(at + R @ [0, 0, .044], (.004, .012, .015), 'boca', .003, R))
    # Grab handles at the feet of the pillars.
    path = [(1.060, -.775, .034), (1.048, -.755, .056), (1.020, -.728, .066), (.990, -.700, .066), (.965, -.676, .056), (.955, -.655, .034)]
    for s in (-1, 1):
        parts.append(tube([(s * (float(side(np.array([y]), np.array([z]))[0]) - off), y, z) for y, z, off in path], [.007, .0085, .0090, .0090, .0085, .007], 10, 'tablero'))
    return join(*parts)


def dots(q, r, lift, kind):
    P = np.c_[q, cast(q[:, 0], q[:, 1])]
    N = unit(gradient(shell, P))
    right = unit(np.cross([0, 1., 0], N))
    up = np.cross(N, right)
    a = np.arange(6) * np.pi / 3
    V = P[:, None] + N[:, None] * lift + r * (right[:, None] * np.cos(a)[None, :, None] + up[:, None] * np.sin(a)[None, :, None])
    k = np.arange(len(P))[:, None] * 6
    return Mesh(V.reshape(-1, 3), np.repeat(N, 6, 0), np.concatenate([k + [0, i, i + 1] for i in range(1, 5)]), kind)


def display():
    """The glass at the back of the hood. The game lights the digits."""
    return solidBox((0, .9635, -.7905), (.108, .0225, .002), 'pantalla', .001, turn('x', -.10))


def console():
    """Lever in its gaiter behind a cup holder, and the hand brake."""
    plan = outline([(-.085, -.62), (-.060, -.665), (.060, -.665), (.085, -.62), (.098, -.40), (.098, -.05), (-.098, -.05), (-.098, -.40)], .03)

    def f(p):
        top = np.interp(p[:, 2], [-.68, -.60, -.46, -.36, -.20, -.05], [.335, .348, .358, .372, .366, .352])
        d = smax(distance(plan, p[:, 0], p[:, 2], .3), (p[:, 1] - top) * .97, .022)
        d = smin(d, smax(box(p, (0, .385, -.370), (.070, .030, .080), .03), .33 - p[:, 1], .01), .02)
        return smax(d, -disc(p, (0, .365, -.555), .041, .045, (0, 1, 0)), .005)
    m = solid(f, (-.12, .27, -.69), (.12, .44, -.03), .007, 'tablero')
    ring = spin([(0, .041), (.003, .043), (.004, .046), (.001, .048)], 32, 'moldura').move(turn('z', np.pi / 2), (0, .3525, -.555))

    def cloth(p):
        t = np.clip((p[:, 1] - .395) / .115, 0, 1)
        w = .060 * (1 - t) ** .8 + .016
        a = np.arctan2(p[:, 2] + .375 + .025 * t, p[:, 0])
        q = np.hypot(p[:, 0], (p[:, 2] + .375 + .025 * t) * .92)
        fold = .0050 * np.sin(p[:, 1] * 120 + 2.2 * np.sin(a * 1.5 + .6)) * step(0, .3, t) + .0040 * np.sin(4 * a + 9 * t) * (1 - t)
        return smax((q - w - fold) * .8, abs(p[:, 1] - .455) - .062, .006)
    boot = solid(cloth, (-.09, .38, -.49), (.09, .53, -.28), .0055, 'moldura')
    lever = [tube([(0, .50, -.400), (0, .555, -.405)], .008, 10, 'palanca'),
             solid(lambda p: smin(ellipsoid(p, (0, .597, -.409), (.0235, .031, .026)), rod(p, (0, .548, -.404), (0, .575, -.406), .0165), .015), (-.04, .52, -.45), (.04, .64, -.36), .006, 'palanca')]
    brake = solid(lambda p: smin(rod(p, (.0, .36, .16), (.0, .435, -.03), .013, .016), box(p, (0, .335, .17), (.035, .04, .08), .02), .02), (-.05, .28, -.07), (.05, .47, .27), .007, 'oscuro')
    return join(m, ring, boot, *lever, brake)


def steering():
    """Three spokes round a big oval pad with the air bag, on its own axis (z)."""
    R, r = .1735, .0160

    def pad(p):
        return smax(ellipsoid(p, (0, -.010, -.034), (.119, .078, .062)), -.06 - p[:, 2], .01)

    def f(p):
        x, y, z = p.T
        rim = np.hypot(np.hypot(x, y) - R, z) - r
        q = np.c_[abs(x), y, z]
        # Side spokes flare into the rim; the lower one stands like a trunk.
        t = np.clip((abs(x) - .085) / .08, 0, 1)
        a = smax(abs(y - .004) - (.021 + .021 * t ** 2), abs(z - (-.024 + .020 * t)) - .0125, .012)
        a = smax(a, smax(.080 - abs(x), np.hypot(x, y) - R, .004), .004)
        u = np.clip((-.075 - y) / .09, 0, 1)
        b = smax(abs(x) - (.022 + .030 * u ** 1.8), abs(z - (-.020 + .017 * u)) - .0125, .012)
        b = smax(b, smax(y + .066, np.hypot(x, y) - R, .004), .010)
        d = smin(smin(rim, a, .020), b, .024)
        # A dark line parts the pad from the spokes.
        d = smax(d, .0022 - pad(p), .002)
        return np.minimum(d, pad(p))
    m = solid(f, (-.20, -.20, -.10), (.20, .20, .04), .0042, 'timon')
    m = split(m, pad, .0016)
    c = m.P[m.F].mean(1)
    m.K[(abs(pad(c)) < .0035) & (abs(f(c)) < .002) & (pad(c) > .0016) & (np.hypot(c[:, 0], c[:, 1]) < .13)] = 'timon'
    m = shade(m, np.ones(len(m.P), bool))
    logo = shapely.transform(diamond(.036), lambda c: c + [0, .026])
    air = shapely.transform(word('AIRBAG', .0060, .17, .25), lambda c: c + [0, -.006])
    t = np.linspace(-1, 1, 25)
    smile = shapely.LineString(np.c_[.066 * t, -.026 + .006 * t ** 2]).buffer(.0016)
    parts = [m]
    for g, kind in ((logo, 'cromo'), (air, 'oscuro'), (smile, 'boca')):
        for piece in shapely.get_parts(g):
            parts.append(drape(piece, f, .0012, kind, .06, -.1))
    parts.append(tube([(0, 0, -.06), (0, 0, -.16)], .024, 16, 'oscuro'))
    return join(*parts)
