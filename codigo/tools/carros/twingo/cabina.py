"""The cabin: lining, floor, seats and belts. The dash is in tablero.py.

Drawn after photos of a car sold in Bogotá: light grey plastic, round vents,
three red knobs, open shelves and blue cloth."""
import numpy as np
import shapely
from shapely.geometry import Point, box as rect
from cuerpo import Y, Z, side, skin
from carroceria import doorGlass, door, diamond, flankField, onFront, screen, endField
from letras import word
from malla import Mesh, gradient, box, curve, disc, distance, ellipsoid, join, outline, rod, shade, slab, smax, smin, solid, spin, split, step, tube, turn, unit, weld

SEAT = .345
WHEEL, TILT = (-.350, .893, -.455), -.44
THICK = .030


def lining(m):
    """The inside of the skin, and the sills that join both round the windows."""
    # The lining follows the bare shape, not the grooves and rubbers cut in it.
    m = Mesh(m.P, unit(gradient(skin, m.P)), m.F, m.K)
    glass = m.K == 'vidrio'
    e = np.concatenate([m.F[:, [0, 1]], m.F[:, [1, 2]], m.F[:, [2, 0]]])
    _, i = np.unique(m.P.round(5), axis=0, return_inverse=True)
    w = np.sort(i.ravel()[e], 1)
    face = np.tile(np.arange(len(m.F)), 3)
    u, back, n = np.unique(w, axis=0, return_inverse=True, return_counts=True)
    panes = np.bincount(back.ravel(), glass[face], len(u))
    pick = (panes[back.ravel()] == 1) & (n[back.ravel()] == 2) & ~glass[face]
    rim = e[pick]
    n1, n2 = m.N[rim[:, 0]], m.N[rim[:, 1]]
    A, B = m.P[rim[:, 0]], m.P[rim[:, 1]]
    P = np.stack([A, B, B - n2 * THICK, A - n1 * THICK], 1).reshape(-1, 3)
    k = np.arange(len(rim))[:, None] * 4
    sills = shade(weld(Mesh(P, np.zeros_like(P), np.concatenate([k + [0, 1, 2], k + [0, 2, 3]]), 'oscuro'), 2e-5))

    c, N = m.P[m.F].mean(1), m.N[m.F].mean(1)
    flank = (abs(c[:, 0]) > .5) & (abs(N[:, 0]) > .55) & (c[:, 2] > -.97) & (c[:, 1] > .28)
    keep = ~glass & (flank | (c[:, 1] > .975) | (c[:, 2] > 1.2) & (c[:, 1] > .40)) & (c[:, 2] < 1.62)
    q = m.pick(keep)
    q.K[:] = 'puerta'
    q.P = q.P - q.N * THICK
    q = q.flip()
    q = split(q, lambda p: p[:, 1] - .80)
    q = split(q, lambda p: p[:, 1] - 1.0)
    card = outline([(-.80, .36), (.30, .36), (.40, .50), (.40, .785), (-.80, .785)], .05)
    cardRear = outline([(.50, .36), (1.02, .60), (1.24, .74), (1.24, .82), (.50, .80)], .04)
    field = lambda p: np.minimum(flankField(card)(p), flankField(cardRear)(p))
    speaker = flankField(Point(-.665, .50).buffer(.088, 40))
    tray = flankField(outline([(-.52, .40), (.18, .40), (.20, .52), (-.52, .52)], .03))
    for g, levels in ((field, (-.02, 0)), (speaker, (-.008, 0)), (tray, (-.012, 0))):
        for a in levels:
            q = split(q, g, a)
    c = q.P[q.F].mean(1)
    inside = distance(door, c[:, 2], c[:, 1]) < 0
    q.K[c[:, 1] > 1.0] = 'techo'
    q.K[(c[:, 1] > .80) & (c[:, 1] < 1.0) & inside & (abs(c[:, 0]) > .5)] = 'pinturadentro'
    q.K[speaker(c) < 0] = 'oscuro'
    q.K[tray(c) < 0] = 'oscuro'
    d = field(q.P)
    move = .028 * step(0, -.02, d) + .008 * step(0, -.008, speaker(q.P)) - .022 * step(0, -.012, tray(q.P))
    q.P = q.P + q.N * move[:, None]
    q = shade(q, limit=.75)
    parts = [q, sills]
    return join(*parts)


def corners(at, half):
    return np.array(at) - half, np.array(at) + half


def sheet(height, xs, zs, kind):
    x, z = np.meshgrid(xs, zs, indexing='ij')
    P = np.stack([x, height(x, z), z], -1).reshape(-1, 3)
    n = len(zs)
    F = [f for i in range(len(xs) - 1) for k in range(n - 1) for a in (i * n + k,) for f in ((a, a + 1, a + n + 1), (a, a + n + 1, a + n))]
    m = Mesh(P, np.zeros_like(P), F, kind)
    m = shade(m)
    down = m.N[:, 1] < 0
    if down.mean() > .5:
        m = m.flip()
    return m


rise = curve((-1.06, .74), (-.98, .60), (-.88, .37), (-.78, .262), (-.70, .245), (.45, .245), (.56, .27), (.62, .36), (1.0, .40), (1.45, .42))


def floorHeight(x, z):
    return rise(z) + .075 * step(.17, .10, abs(x)) * step(-.95, -.75, z) * step(.7, .5, z)


def floor():
    m = sheet(floorHeight, np.r_[np.linspace(-.74, -.2, 6), np.linspace(-.17, .17, 9), np.linspace(.2, .74, 6)], np.linspace(-1.06, 1.5, 44), 'tapete')
    limit = m.P.copy()
    wide = side(np.maximum(limit[:, 1], .24), limit[:, 2]) - .02
    m.P[:, 0] = np.clip(limit[:, 0], -wide, wide)
    return m


def hit(f, x, y, start=-.3, stop=-1.1):
    z = np.linspace(start, stop, 400)
    v = f(np.c_[np.full(400, x), np.full(400, y), z])
    i = int(np.argmax(v < 0))
    return z[i - 1] + (z[i] - z[i - 1]) * v[i - 1] / (v[i - 1] - v[i])


def drape(shape, f, lift, kind, *reach):
    s = slab(shape, 0, kind)
    s = s.pick(abs(s.N[s.F[:, 0], 2]) > .5)
    for x in np.linspace(shape.bounds[0], shape.bounds[2], 12)[1:-1]:
        s = split(s, lambda p: p[:, 0] - x)
    s.P[:, 2] = [hit(f, a, b, *reach) + lift for a, b in s.P[:, :2]]
    s.N[:] = [0, 0, 1]
    G = np.cross(s.P[s.F[:, 1]] - s.P[s.F[:, 0]], s.P[s.F[:, 2]] - s.P[s.F[:, 0]])
    s.F[G[:, 2] < 0] = s.F[G[:, 2] < 0][:, ::-1]
    return shade(s)


def solidBox(at, half, kind, r=.002, R=None):
    """A box with bevelled edges and few faces."""
    h = np.array(half, float)
    r = min(r, h.min() * .9)
    P, F = [], []
    for ax in range(3):
        b, c = (ax + 1) % 3, (ax + 2) % 3
        for s in (-1, 1):
            i = len(P)
            for u, v in ((-1, -1), (1, -1), (1, 1), (-1, 1)):
                q = np.zeros(3)
                q[ax], q[b], q[c] = s * h[ax], u * (h[b] - r), v * (h[c] - r)
                P.append(q)
            F += [(i, i + 1, i + 2), (i, i + 2, i + 3)]
    from scipy.spatial import ConvexHull
    P = np.array(P)
    hull = ConvexHull(P)
    m = Mesh(P, np.zeros_like(P), hull.simplices, kind)
    G = np.cross(P[m.F[:, 1]] - P[m.F[:, 0]], P[m.F[:, 2]] - P[m.F[:, 0]])
    wrong = (G * hull.equations[:, :3]).sum(1) < 0
    m.F[wrong] = m.F[wrong][:, ::-1]
    return shade(m, limit=.9).move(R, at)


def seat(p):
    """The right front seat, down the middle of SEAT."""
    q = p.copy()
    q[:, 0] -= SEAT
    x = abs(q[:, 0])
    lean = turn('x', .22)
    hug = np.c_[x, q[:, 1:]]
    base = box(q, (0, .405, -.02), (.222, .068, .255), .062, turn('x', -.10))
    lobe = smin(rod(hug, (.196, .440, -.20), (.206, .447, .02), .040, .047), rod(hug, (.206, .447, .02), (.198, .455, .19), .047, .040), .02)
    back = box(np.c_[q[:, 0] * (1 + .11 * step(.80, .98, q[:, 1])), q[:, 1:]], (0, .705, .270), (.205, .285, .052), .05, lean)
    wing = smin(rod(hug, (.186, .52, .175), (.192, .70, .200), .042, .045), rod(hug, (.192, .70, .200), (.166, .93, .262), .045, .038), .03)
    d = smin(smin(base, lobe, .045), smin(back, wing, .05), .035)
    # The middle panels give a little and swell between their seams.
    d = d - .006 * np.clip(1 - (x / .14) ** 2, 0, 1)
    head = smax(ellipsoid(q, (0, 1.085, .335), (.138, .092, .058)), box(q, (0, 1.085, .335), (.126, .075, .06), .04), .025)
    return np.minimum(d, head)


def seatBench(p):
    x = abs(p[:, 0])
    base = box(p, (0, .43, .80), (.575, .070, .235), .06, turn('x', -.12))
    back = box(p, (0, .70, 1.085), (.560, .235, .055), .05, turn('x', .30))
    d = smin(base, back, .035)
    d = d + .008 * np.exp(-(x / .010) ** 2) - .008 * np.clip(1 - ((x - .29) / .19) ** 2, 0, 1)
    head = box(np.c_[x, p[:, 1:]], (.30, 1.055, 1.165), (.125, .070, .040), .038)
    return smax(np.minimum(d, head), skin(p) + .035, .01)


def seats():
    m = solid(seat, (SEAT - .27, .31, -.31), (SEAT + .27, 1.19, .43), .0105, 'lado')
    middle = lambda p: np.maximum(abs(p[:, 0] - SEAT) - .148, .40 - p[:, 1])
    m = split(m, middle)
    c = m.P[m.F].mean(1)
    m.K[middle(c) < 0] = 'tela'
    rail = solidBox((SEAT, .29, .0), (.19, .045, .20), 'boca', .01)
    posts = [tube([(SEAT + a, .93, .315), (SEAT + a, 1.05, .335)], .0065, 8, 'cromo') for a in (-.055, .055)]
    m = join(shade(m, np.ones(len(m.P), bool)), rail, *posts).both()

    b = solid(seatBench, (-.60, .33, .53), (.60, 1.15, 1.26), .014, 'lado')
    mid = lambda p: abs(abs(p[:, 0]) - .29) - .19
    b = split(b, mid)
    b.K[mid(b.P[b.F].mean(1)) < 0] = 'tela'
    shelf = solid(lambda p: smax(box(p, (0, .885, 1.36), (.70, .010, .20), .008), skin(p) + .036, .004), (-.7, .86, 1.14), (.7, .91, 1.60), .011, 'oscuro')
    posts = [tube([(a, .88, 1.13), (a, 1.02, 1.165)], .0065, 8, 'cromo') for a in (-.35, -.25, .25, .35)]
    return join(m, shade(b, np.ones(len(b.P), bool)), shelf, *posts)


def ribbon(points, across, wide, kind):
    p, a = np.array(points, float), np.array(across, float) * wide / 2
    P = np.concatenate([p - a, p + a])
    n = len(p)
    F = [f for i in range(n - 1) for f in ((i, i + 1, n + i + 1), (i, n + i + 1, n + i))]
    return shade(Mesh(P, np.zeros_like(P), F, kind))


def belts():
    parts = []
    for s in (-1, 1):
        parts.append(ribbon([(s * .600, 1.150, .425), (s * .612, 1.10, .430), (s * .655, .80, .46), (s * .665, .42, .50)], (0, 0, 1), .046, 'cinturon'))
        parts.append(ribbon([(s * .600, 1.150, .425), (s * .56, 1.02, .30), (s * .50, .90, .215), (s * .49, .80, .185)], (0, .3, .95), .046, 'cinturon'))
        parts.append(solidBox((s * .600, 1.155, .425), (.010, .022, .030), 'oscuro', .006))
        parts.append(solidBox((s * .105, .455, .13), (.013, .045, .022), 'boca', .005))
        parts.append(solidBox((s * .105, .497, .13), (.009, .006, .015), 'hebilla', .003))
    return join(*parts)


def fittings():
    """Column, stalks, pedals and sun visors."""
    axis = turn('x', TILT) @ np.array([0, 0, 1.])
    at = np.array(WHEEL)
    col = lambda p: smax(rod(p, at - axis * .055, at - axis * .30, .042, .055), rod(p, at - axis * .055, at - axis * .30, .07), .01)
    parts = [solid(col, *corners(at - axis * .17, (.09, .15, .20)), .009, 'tablero')]
    for s in (-1, 1):
        a = at - axis * .075 + [s * .04, 0, 0]
        parts.append(tube([a, a + [s * .06, .008, .01], a + [s * .135, .020, .025]], [.007, .0065, .009], 10, 'boca'))
    for x in (-.47, -.36, -.25):
        parts.append(tube([(x, .60, -.86), (x, .42, -.80), (x, .37, -.755)], .008, 8, 'boca'))
        parts.append(solidBox((x, .365, -.748), (.028, .024, .007), 'boca', .003, turn('x', .5)))
    for s in (-1, 1):
        parts.append(solidBox((s * .285, 1.324, -.250), (.132, .007, .070), 'techo', .005, turn('x', -.28)))
    return join(*parts)


def rearMirror():
    """The inside mirror. The game hides it in the cockpit for a live one."""
    return join(solid(lambda p: box(p, (0, 1.265, -.392), (.108, .033, .016), .014), (-.13, 1.22, -.43), (.13, 1.31, -.36), .007, 'boca'),
                solidBox((0, 1.265, -.3745), (.099, .026, .001), 'espejo', .0005), tube([(0, 1.29, -.40), (0, 1.325, -.405), (0, 1.335, -.40)], .008, 8, 'boca'))
