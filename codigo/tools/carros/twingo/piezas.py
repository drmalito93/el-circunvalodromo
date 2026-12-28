"""What bolts on to the skin: wheels, mirrors, wipers, aerial and wheel wells."""
import numpy as np
import shapely
from shapely.geometry import Point
from cuerpo import BASE, RADIUS, XF, Y, Z
from letras import word
from carroceria import archFront, archRear, diamond, onFront, onTail, onSide
from malla import Mesh, box, disc, distance, ellipsoid, join, outline, rod, shade, slab, smax, smin, solid, spin, split, step, tube, turn, weld

RIM = .180


def plate(profile, holes, depth, kind, rings=26, sides=120):
    """A wheel disc facing +x with holes that open on to darkness."""
    r = np.linspace(.0, profile[-1][0], rings)
    a = np.arange(sides) * 2 * np.pi / sides
    q = np.array(profile)
    out = lambda s: np.interp(s, q[:, 0], q[:, 1])
    P = [np.array([[0, 0, 0]])] + [np.c_[np.zeros(sides), s * np.cos(a), s * np.sin(a)] for s in r[1:]]
    F = [(0, 1 + k, 1 + (k + 1) % sides) for k in range(sides)]
    for i in range(rings - 2):
        b, c = 1 + i * sides, 1 + (i + 1) * sides
        for k in range(sides):
            j = (k + 1) % sides
            F += [(b + k, c + k, c + j), (b + k, c + j, b + j)]
    P = np.concatenate(P)
    m = Mesh(P, np.tile([1., 0, 0], (len(P), 1)), F, kind)
    field = lambda p: distance(holes, p[:, 1], p[:, 2])
    for level in (-.006, -.002, 0, .004):
        m = split(m, field, level)
    d = field(m.P[m.F].mean(1))
    m.K[d < -.002] = kind + 'boca'
    s = np.hypot(m.P[:, 1], m.P[:, 2])
    smooth = np.interp(s, np.linspace(0, q[-1, 0], 200), np.convolve(np.pad(out(np.linspace(0, q[-1, 0], 200)), 6, 'edge'), np.ones(13) / 13, 'valid'))
    d = field(m.P)
    m.P[:, 0] = smooth - .003 * step(.004, 0, d) - depth * step(0, -.006, d)
    return shade(m)


def blocks(side, tread, sides=120):
    """The tyre, with cuts across both shoulders of the tread."""
    q = np.array(side + tread + [(-a, b) for a, b in reversed(side)])
    n = len(q)
    a = np.arange(sides) * 2 * np.pi / sides
    r = np.repeat(q[None, :, 1], sides, 0)
    cut = (np.arange(sides) % 4 == 0)[:, None] & (q[:, 1] > RADIUS - .004)[None] & (abs(q[:, 0]) > .044)[None]
    r = r - .0032 * cut
    P = np.stack([np.repeat(q[None, :, 0], sides, 0), r * np.sin(a)[:, None], r * np.cos(a)[:, None]], 2).reshape(-1, 3)
    i, k = np.meshgrid(np.arange(n - 1), np.arange(sides), indexing='ij')
    i, k = i.ravel(), k.ravel()
    j = (k + 1) % sides
    F = np.concatenate([np.stack([k * n + i, k * n + i + 1, j * n + i + 1], 1), np.stack([k * n + i, j * n + i + 1, j * n + i], 1)])
    return shade(Mesh(P, np.zeros_like(P), F, 'llanta'), limit=.75)


def letters():
    """Raised words on the outer wall of the tyre."""
    out = []
    for text, middle in (('CIRCUNVAL', 0), ('165/65 R14', np.pi)):
        g = shapely.segmentize(word(text, .015, .15, .30), .008)
        m = slab(g, 0, 'letrallanta')
        m = m.pick(m.N[m.F[:, 0], 2] > .5)
        r, a = .236 + m.P[:, 1], middle - m.P[:, 0] / .236
        m.P = np.c_[np.interp(r, [RIM + .02, RIM + .045, RADIUS - .032], [.0745, .0775, .0765]) + .0009, r * np.cos(a), r * np.sin(a)]
        m.N = np.tile([1., 0, 0], (len(m.P), 1))
        G = np.cross(m.P[m.F[:, 1]] - m.P[m.F[:, 0]], m.P[m.F[:, 2]] - m.P[m.F[:, 0]])
        m.F[G[:, 0] < 0] = m.F[G[:, 0] < 0][:, ::-1]
        out.append(m)
    return join(*out)


def wheel(light=False):
    w = .0775
    R = RADIUS
    tread = []
    for i, x in enumerate(np.linspace(-.056, .056, 9)):
        g = i in (2, 4, 6)
        tread += [(x - .0045, R), (x - .0035, R - .007), (x + .0035, R - .007), (x + .0045, R)] if g else [(x, R)]
    side = [(-.058, RIM - .006), (-.066, RIM), (-.0745, RIM + .02), (-w, RIM + .045), (-.0765, R - .032), (-.070, R - .010), (-.062, R - .002)]
    if light:
        tyre = spin(side + tread + [(-a, b) for a, b in reversed(side)], 72, 'llanta')
    else:
        tyre = join(blocks(side, tread), letters())
    well = spin([(-.060, .178), (-.060, .166), (.030, .160), (.052, .168), (.058, .176), (.0635, .1795), (.0635, .183), (.057, .184)], 64, 'rin')
    back = spin([(-.02, 0), (-.02, .165)], 32, 'boca')
    # Brake disc and its hub, seen through the openings.
    drum = spin([(.022, 0), (.022, .058), (.006, .064), (.006, .070), (.008, .072), (.008, .119), (-.012, .119)], 44, 'disco')
    # Six windows with round corners: the alloy wheel of the SoHo.
    oval = []
    for k in range(6):
        e = outline([(-.022, -.034), (.022, -.034), (.038, .012), (.033, .041), (-.033, .041), (-.038, .012)], .017)
        e = shapely.transform(e, lambda c: c + [0, .1175])
        oval.append(shapely.affinity.rotate(e, k * 60 + 30, origin=(0, 0)))
    alloy = plate([(0, .056), (.054, .056), (.057, .0535), (.060, .0535), (.064, .055), (.09, .057), (.14, .059), (.160, .060), (.166, .055), (.172, .053), (.178, .056)], shapely.union_all(oval), .05, 'aluminio')
    # The plastic trim of the other cars: seven broad arms with notches at the rim.
    notch = [shapely.affinity.rotate(outline([(0, .092), (.020, .138), (.028, .158), (.016, .163), (-.016, .163), (-.028, .158), (-.020, .138)], .006), k * 360 / 7, origin=(0, 0)) for k in range(7)]
    cover = plate([(0, .052), (.03, .052), (.05, .050), (.10, .060), (.15, .062), (.170, .060), (.180, .057)], shapely.union_all(notch), .035, 'tapacubos')
    badge = lambda kind, x: slab(diamond(.036), .0025, kind).move(turn('y', np.pi / 2), (x, 0, 0))
    lock = spin([(.0565, .007), (.0585, .007), (.0585, 0)], 16, 'aluminioboca').move(None, (.0, 0, .038))
    valve = tube([(.055, .158, .050), (.066, .154, .049)], .0035, 7, 'boca')
    return join(tyre, well, back, drum, alloy, cover, lock, valve, badge('cromo', .0565), badge('tapacubos', .0525))


def mirror():
    """The black egg on its foot. The glass faces back."""
    c = np.array([.858, .955, -.765])
    egg = lambda p: smax(ellipsoid(p, c, (.092, .067, .098)), p[:, 2] + .702, .012)
    root = np.array([onSide(-.80, .945), .945, -.80])
    def f(p):
        arm = rod(p, root - [.03, 0, 0], c - [.05, .012, .02], .022, .019)
        arm = smin(arm, rod(p, root - [.03, .0, -.03], c - [.05, .012, -.01], .018, .015), .02)
        return smin(egg(p), arm, .03)
    hole = lambda p: smax(ellipsoid(p, c, (.083, .058, .5)), -.712 - p[:, 2], .002)
    g = lambda p: smax(f(p), -hole(p), .003)
    m = solid(g, (.66, .87, -.88), (.96, 1.04, -.69), .008, 'negro')
    a = np.arange(40) * 2 * np.pi / 40
    ring = np.c_[c[0] + .081 * np.cos(a), c[1] + .056 * np.sin(a), np.full(40, -.7085)]
    glass = Mesh(np.r_[[[*c[:2], -.7085]], ring], np.tile([0, 0, 1.], (41, 1)), [(0, 1 + k, 1 + (k + 1) % 40) for k in range(40)], 'espejo')
    return join(shade(m, np.ones(len(m.P), bool)), glass).both()


def path(points, on, lift):
    """Points a little above the glass."""
    return [(x, y + lift * .8, on(x, y) + (-lift if on is onFront else lift) * .6) for x, y in points]


def wipers():
    parts = []
    # One arm carries the single long blade of the Twingo.
    arm = path([(-.20, .957), (-.10, .966), (.05, .975), (.17, .983), (.235, .985)], onFront, .020)
    parts.append(tube(arm, [.012, .009, .007, .006, .006], 8, 'limpia'))
    parts.append(tube(path([(x, .985 + .012 * np.cos(x * 3)) for x in np.linspace(-.12, .56, 14)], onFront, .011), .0055, 6, 'limpia'))
    parts.append(tube(path([(x, .985 + .012 * np.cos(x * 3)) for x in np.linspace(.0, .46, 9)], onFront, .018), .004, 6, 'limpia'))
    parts.append(spin([(0, .018), (.018, .016), (.022, .008), (.022, 0)], 20, 'limpia').move(turn('z', 1.2), (-.20, .950, onFront(-.20, .955))))
    parts.append(spin([(0, .014), (.012, .012), (.014, 0)], 16, 'limpia').move(turn('z', 1.2), (.235, .992, onFront(.235, .985) - .008)))
    back = path([(.105, .905), (.06, .945), (.01, .985), (-.03, .99), (-.20, .985)], onTail, .022)
    parts.append(tube(back, [.013, .010, .007, .006, .004], 8, 'limpiatras'))
    parts.append(tube(path([(x, .983 - .02 * abs(x + .17)) for x in np.linspace(-.40, .02, 9)], onTail, .010), .0055, 6, 'limpiatras'))
    return join(*parts)


def aerial():
    """At the foot of the left pillar, leaning back."""
    x, y = -.668, .985
    a = np.array([x, y, onFront(x, y)])
    b = a + np.array([.03, .63, .30])
    n = np.array([-.5, .75, -.45])
    return join(tube([a - n * .01, a + n * .012, a + [0, .03, .012]], [.013, .011, .006], 10, 'negro'),
                tube([a + (b - a) * t for t in (.02, .5, 1)], [.0030, .0024, .0016], 6, 'antena'), tube([b, b + (b - a) * .008], .0035, 6, 'antena'))


def wells(m):
    """Dark linings that close the wheel arches behind the skin."""
    e = np.sort(np.concatenate([m.F[:, [0, 1]], m.F[:, [1, 2]], m.F[:, [2, 0]]]), 1)
    _, i = np.unique(m.P.round(5), axis=0, return_inverse=True)
    w = np.sort(i.ravel()[e], 1)
    _, first, n = np.unique(w, axis=0, return_index=True, return_counts=True)
    rim = e[first[n == 1]]
    p = m.P[rim]
    rim = rim[(abs(p[:, :, 0]) > .40).all(1) & (p[:, :, 1] < .64).all(1)]
    deep = lambda q: np.c_[np.sign(q[:, 0]) * .50, q[:, 1], q[:, 2]]
    A, B = m.P[rim[:, 0]], m.P[rim[:, 1]]
    P = np.stack([A, B, deep(B), deep(A)], 1).reshape(-1, 3)
    k = np.arange(len(rim))[:, None] * 4
    F = np.concatenate([k + [0, 1, 2], k + [0, 2, 3]])
    lining = shade(weld(Mesh(P, np.zeros_like(P), F, 'negro')))
    walls = []
    for g in (archFront, archRear):
        s = slab(g.buffer(.012).intersection(shapely.box(-3, .31, 3, 2)).simplify(.002), 0, 'negro')
        s = s.pick(abs(s.N[s.F[:, 0], 2]) > .5)
        for side in (-1, 1):
            P = np.c_[np.full(len(s.P), side * .50), s.P[:, 1], s.P[:, 0]]
            walls.append(Mesh(P, np.tile([side, 0, 0.], (len(P), 1)), s.F, 'negro'))
    return join(lining, *walls)


def extras():
    lampTop = solid(lambda p: ellipsoid(p, (0, 1.368, 1.262), (.15, .017, .042)), (-.16, 1.34, 1.2), (.16, 1.40, 1.32), .006, 'stop')
    pipe = tube([(.36, .245, 1.25), (.36, .235, 1.45), (.36, .232, 1.575)], .021, 14, 'cromo', ends=False)
    mouth = spin([(0, 0), (0, .018)], 14, 'boca').move(turn('y', -np.pi / 2), (.36, .232, 1.56))
    trim = solid(lambda p: box(p, (0, .816, onTail(0, .816) + .001), (.045, .008, .012), .006), (-.06, .79, 1.5), (.06, .84, 1.65), .005, 'negro')
    return join(lampTop, pipe, mouth, trim)
