"""The skin of the Twingo: panels, windows, lamps and the marks of the two
special editions, all cut from the one outer shape in cuerpo.py."""
import numpy as np
import shapely
from shapely.geometry import Point, box as rect
from scipy.optimize import brentq
from cuerpo import (BASE, RADIUS, XF, XR, Y, YF, YR, Z, bumperEdge, lamp, skin)
from letras import word
from malla import Mesh, distance, gradient, join, outline, shade, slab, smax, solid, spin, split, step, turn, unit, weld

FAR = .12


def pts(f, g, *p):
    return [(float(f(a)), float(g(b))) for a, b in p]


def even(points):
    """Both halves of an outline given for one side of the car."""
    return points + [(-a, b) for a, b in reversed(points)]


def flankField(shape, only=0):
    def field(p):
        d = distance(shape, p[:, 2], p[:, 1])
        off = abs(p[:, 0]) < .42 if not only else p[:, 0] * only < .42
        d[off] = FAR
        return d
    return field


def endField(shape, end):
    """Seen from the front (-1) or from behind (1)."""
    def field(p):
        d = distance(shape, p[:, 0], p[:, 1])
        d[p[:, 2] * end < 0] = FAR
        return d
    return field


def topField(shape, floor=.6):
    def field(p):
        d = distance(shape, p[:, 0], p[:, 2])
        d[p[:, 1] < floor] = FAR
        return d
    return field


doorGlass = outline(pts(Z, Y, (884, 263), (900, 250.5), (930, 236), (960, 221.5), (1000, 204.5), (1030, 196), (1060, 190.5), (1090, 187.5), (1150, 185.5),
                        (1195, 187), (1195, 300), (884, 307.5)), .014)
quarterGlass = outline(pts(Z, Y, (1240, 183), (1290, 188), (1340, 193), (1412, 200), (1422, 217), (1433, 241), (1441, 260), (1446, 284.5), (1340, 291.5), (1242, 297.5)), .024)
screen = outline(even(pts(XF, YF, (106, 273.5), (111, 242), (117, 219), (124, 198), (131, 184), (137, 173.5), (180, 171), (230, 169), (280, 168.5))), .02)
rearGlass = outline(even(pts(XR, YR, (112, 798.5), (115, 778), (121, 757), (129, 735), (139, 709), (144, 703.5), (200, 701), (277, 699.5))), .025)
door = outline(pts(Z, Y, (863, 262), (880, 250), (920, 229), (960, 208), (1000, 190.5), (1040, 181), (1080, 176), (1140, 173.5), (1214, 174), (1219, 240),
                   (1221, 316), (1221.5, 370), (1218, 397), (1211, 420), (1200, 438), (1181, 454), (1155, 462.5), (1100, 463.5), (900, 464.5), (882, 459),
                   (872, 445), (866, 420), (861, 380), (859, 340), (859, 300), (860, 270)), .012)
lamps = shapely.MultiPolygon([lamp, shapely.transform(lamp, lambda c: c * [-1, 1])])
tailSide = outline(pts(Z, Y, (1482, 375.5), (1486, 353), (1492, 334), (1499, 319), (1506, 313), (1512, 311)) + [(1.9, float(Y(311))), (1.9, float(Y(375.5)))], .006)
tailEnd = outline(pts(XR, YR, (131.5, 894.5), (127, 875), (122, 855), (117, 843), (110, 836), (102, 831), (92, 829.2)) + [(.95, float(YR(829))), (.95, float(YR(894.5)))], .006)
archFront = shapely.union_all([Point(-BASE, .283).buffer(.320, 90), rect(-BASE - .316, 0, -BASE + .316, .283)])
archRear = shapely.union_all([Point(BASE, .283).buffer(.309, 90), rect(BASE - .309, 0, BASE + .309, .283)])
foot = outline(pts(Z, Y, (863, 260), (846, 273), (833, 286), (828, 299), (835, 311), (850, 316), (880, 313.5), (882, 306), (880, 262)), .01)
slots = shapely.union_all([shapely.union(g, shapely.transform(g, lambda c: c * [-1, 1])).buffer(-.012, 24).buffer(.012, 24) for g in (shapely.Polygon(pts(XF, YF, *q)) for q in (
    ((191, 384), (196, 381.8), (283, 381.5), (283, 397), (215, 396.5), (199, 394)),
    ((186, 432), (191, 429.5), (283, 429.5), (283, 444), (215, 443.5), (195, 441)),
    ((199, 453), (204, 450), (283, 450), (283, 464), (215, 463.5), (206, 461))))])
plinth = rect(-.232, float(YF(433)), .232, float(YF(401)))
vents = shapely.union_all([outline([(x + .037, z0), (x + .037, z0 + .10), (x + .03, z0 + .125), (x - .034, z0 + .118), (x - .037, z0 + .11), (x - .037, z0 + .02), (x - .02, z0)], .012)
                           for x, z0 in ((.549, -1.294), (.460, -1.322), (.371, -1.346))])
roofRails = shapely.union_all([rect(s * .4805 - .0125, -.365, s * .4805 + .0125, 1.262) for s in (-1, 1)])
HANDLE = float(Z(1220.5)), float(Y(337))
CAP = .955, .70
plateRear = outline([(-.185, .632), (-.185, .775), (.185, .775), (.185, .632)], .012)
gateLine = [(float(Z(a)), float(Y(b))) for a, b in ((1436, 140), (1437, 168), (1450, 200), (1470, 243), (1484, 274), (1494, 299), (1501, 322))]
gate = shapely.Polygon(gateLine + [(gateLine[-1][0], .3), (1.95, .3), (1.95, float(Y(140)))])


def tailLamp(p):
    a, b = distance(tailSide, p[:, 2], p[:, 1]), distance(tailEnd, abs(p[:, 0]), p[:, 1])
    a[p[:, 2] < 0] = FAR
    return np.maximum(a, b)


def gateField(p):
    a = distance(gate, p[:, 2], p[:, 1])
    a[p[:, 2] < 0] = FAR
    return np.maximum(np.maximum(a, -tailLamp(p)), -bumperEdge(p))


def bonnet(p):
    d = abs(p[:, 0]) - .652
    return np.where((p[:, 2] < -.9) & (p[:, 1] < .955) & (bumperEdge(p) > 0), d, FAR)


def edge(p):
    return np.where(abs(p[:, 2]) > 1.2, bumperEdge(p), FAR)


def strip(p):
    front = np.maximum(abs(p[:, 1] - .4655) - .0125, .236 - abs(p[:, 0]))
    return np.where(p[:, 2] < -1.2, front, np.where(p[:, 2] > 1.2, abs(p[:, 1] - .487) - .010, FAR))


def sill(p):
    on = (abs(p[:, 0]) > .5) & (abs(p[:, 2]) < 1.0)
    return np.where(on, abs(p[:, 1] - float(Y(439)) - .003 * p[:, 2]), FAR)


def sillLow(p):
    on = (abs(p[:, 0]) > .5) & (abs(p[:, 2]) < 1.0)
    return np.where(on, abs(p[:, 1] - float(Y(471.5)) - .003 * p[:, 2]), FAR)


def below(p):
    return p[:, 1] - np.where(p[:, 2] < -1.15, .252, np.where(p[:, 2] > 1.15, .281, .216))


# Orange blocks of the SoHo, on the left of the car. x and z on the bonnet.
def blocks(x, table, k=1.):
    return [rect(x + a * k, z0, x + b * k, z1) for a, b, z0, z1 in table]


STEPS = [(0, .086, -1.36, -.9), (.030, .086, -1.392, -1.355), (.044, .098, -1.432, -1.385), (.018, .060, -1.448, -1.402), (.018, .046, -1.482, -1.44),
         (.030, .080, -1.522, -1.476), (.052, .092, -1.556, -1.51), (.010, .062, -1.592, -1.55), (-.012, .034, -1.628, -1.58), (.010, .066, -1.656, -1.61), (.034, .07, -1.70, -1.645)]
bonnetBands = shapely.union_all(blocks(-.334, STEPS, .94) + blocks(-.230, STEPS, .94))
roofBands = shapely.union_all([rect(-.334, -.6, -.253, 1.6), rect(-.230, -.6, -.149, 1.6)])
gateBand = shapely.union_all([rect(-.29 + a, y0, -.29 + b, y1) for a, b, y0, y1 in (
    (0, .052, .86, 1.02), (.008, .052, .835, .87), (.022, .072, .80, .84), (.040, .072, .765, .805), (.012, .046, .72, .775), (.028, .062, .675, .725),
    (.006, .044, .645, .685), (.0, .028, .625, .65), (.018, .05, .58, .63))])


def onFront(x, y):
    """The surface of the bonnet and the windscreen at a point seen from the front."""
    f = lambda z: float(skin(np.array([[x, y, z]]))[0])
    a = np.arange(-1.9, .3, .02)
    v = skin(np.c_[np.full(len(a), x), np.full(len(a), y), a])
    i = int(np.argmax(v < 0))
    return brentq(f, a[i - 1], a[i])


def onTail(x, y):
    f = lambda z: float(skin(np.array([[x, y, z]]))[0])
    a = np.arange(1.9, .6, -.02)
    v = skin(np.c_[np.full(len(a), x), np.full(len(a), y), a])
    i = int(np.argmax(v < 0))
    return brentq(f, a[i], a[i - 1])


def onSide(z, y, s=1):
    f = lambda x: float(skin(np.array([[x, y, z]]))[0])
    return s * brentq(f, .4, .95)


def wear(shape, end, lift=.0012, kind='cromo', size=.006, depth=0.):
    """Lay a flat shape on the skin, seen from the front, the back or a side.

    The shape is given in the plane of that view, as the viewer reads it."""
    grid = [rect(x, y, x + size, y + size) for x in np.arange(shape.bounds[0], shape.bounds[2], size) for y in np.arange(shape.bounds[1], shape.bounds[3], size)]
    cells = shapely.intersection(np.array(grid), shape)
    cells = [g for g in shapely.get_parts(cells) if g.geom_type == 'Polygon' and g.area > 1e-10]
    flat = join(*[slab(g, 0) for g in cells])
    flat = flat.pick(abs(flat.N[flat.F[:, 0], 2]) > .5)
    _, first, i = np.unique(flat.P.round(6), axis=0, return_index=True, return_inverse=True)
    q, F = flat.P[first], i.ravel()[flat.F]
    s = {'front': -1, 'rear': 1, 'left': -1, 'right': 1}[end]
    if end in ('front', 'rear'):
        x = q[:, 0] * s
        P = np.c_[x, q[:, 1], [(onFront if s < 0 else onTail)(a, b) for a, b in zip(x, q[:, 1])]]
    else:
        z = q[:, 0] * -s
        P = np.c_[[onSide(a, b, s) for a, b in zip(z, q[:, 1])], q[:, 1], z]
    N = unit(gradient(skin, P))
    top = Mesh(P + N * (lift + depth), N, F, kind)
    G = np.cross(top.P[F[:, 1]] - top.P[F[:, 0]], top.P[F[:, 2]] - top.P[F[:, 0]])
    back = (G * N[F].sum(1)).sum(1) < 0
    top.F[back] = top.F[back][:, ::-1]
    if not depth:
        return top
    e = np.sort(np.concatenate([top.F[:, [0, 1]], top.F[:, [1, 2]], top.F[:, [2, 0]]]), 1)
    u, n = np.unique(e, axis=0, return_counts=True)
    rim = u[n == 1]
    low = P - N * .001
    quads = [np.array([top.P[a], top.P[b], low[b], low[a]]) for a, b in rim]
    m = Mesh(np.concatenate(quads), np.zeros((4 * len(quads), 3)), [(4 * k + a, 4 * k + b, 4 * k + c) for k in range(len(quads)) for a, b, c in ((0, 1, 2), (0, 2, 3))], kind)
    m = shade(m)
    return join(top, m)


def build(cell=.010):
    m = solid(skin, (0, .15, -1.8), (.86, 1.46, 1.72), cell, 'pintura')
    m = split(m, lambda p: p[:, 0])
    m = m.pick((m.P[m.F][:, :, 0] > -1e-6).all(1)).both()
    m = weld(m)

    F = dict(doorGlass=flankField(doorGlass), quarterGlass=flankField(quarterGlass), screen=endField(screen, -1), rearGlass=endField(rearGlass, 1),
             door=flankField(door), lamp=endField(lamps, -1), tail=tailLamp, gate=gateField, bonnet=bonnet, edge=edge, strip=strip, sill=sill, sillLow=sillLow,
             arch=lambda p: np.minimum(flankField(archFront)(p), flankField(archRear)(p)), foot=flankField(foot), slots=endField(slots, -1), plinth=endField(plinth, -1),
             vents=topField(vents, .8), rails=topField(roofRails, 1.2), handle=flankField(Point(*HANDLE).buffer(.0735, 48)), cap=flankField(Point(*CAP).buffer(.066, 48), 1),
             lock=flankField(Point(float(Z(1195.5)), float(Y(317.5))).buffer(.0135, 24)),
             blink=flankField(outline(pts(Z, Y, (828, 384.5), (848, 384.5), (848, 393.5), (828, 393.5)), .0155)),
             tow=endField(Point(.415, .385).buffer(.034, 32), -1), plate=endField(plateRear, 1),
             bands=topField(bonnetBands, .62), bandsTop=topField(roofBands, 1.2), bandGate=endField(gateBand, 1))
    G = .003
    ripple = {
        'doorGlass': ((-.006, 0, .017, .0195, .022), lambda d: -.0075 * step(.0, -.006, d) + .002 * step(.0195, .015, d) * step(0, .004, d) - .003 * step(.0025, 0, abs(d - .0195))),
        'quarterGlass': ((-.006, 0, .017, .0195, .022), lambda d: -.006 * step(.0, -.006, d) + .002 * step(.0195, .015, d) * step(0, .004, d) - .003 * step(.0025, 0, abs(d - .0195))),
        'screen': ((-.005, 0, .012, .0145, .017), lambda d: -.004 * step(0, -.005, d) - .004 * step(.0025, 0, abs(d - .0145))),
        'rearGlass': ((-.005, 0, .020, .0225, .025), lambda d: -.004 * step(0, -.005, d) + .002 * step(.0225, .018, d) * step(0, .004, d) - .003 * step(.0025, 0, abs(d - .0225))),
        'door': ((-G, 0, G), lambda d: -.008 * step(G, 0, abs(d))),
        'gate': ((-G, 0, G), lambda d: -.008 * step(G, 0, abs(d))),
        'bonnet': ((-G, 0, G), lambda d: -.008 * step(G, 0, abs(d))),
        'edge': ((-G, 0, G), lambda d: -.006 * step(G, 0, abs(d))),
        'strip': ((-.0025, 0, .0025), lambda d: -.0035 * step(.0025, 0, abs(d))),
        'sill': ((0, .004, .009), lambda d: -.004 * step(.009, .004, d)),
        'sillLow': ((0, .004, .008), lambda d: -.004 * step(.008, .002, d)),
        'lamp': ((-.03, -.012, -.004, 0, .003, .006, .024), lambda d: .0025 * step(0, -.02, d) - .006 * step(.003, 0, abs(d - .003))),
        'tail': ((-.03, -.012, -.004, 0, .003), lambda d: .009 * np.sqrt(np.clip(-d / .03, 0, 1)) - .006 * step(.003, 0, abs(d))),
        'arch': ((0, .006, .02), lambda d: .008 * step(.03, .004, d)),
        'foot': ((-.006, 0), lambda d: .005 * step(0, -.006, d)),
        'slots': ((-.008, -.002, 0), lambda d: -.036 * step(0, -.008, d)),
        'plinth': ((-.004, 0), lambda d: .003 * step(0, -.004, d)),
        'vents': ((-.006, 0), lambda d: -.013 * step(0, -.006, d)),
        'rails': ((-.006, 0), lambda d: -.004 * step(0, -.004, d) + .005 * step(-.004, -.010, d)),
        'cap': ((-G, 0, G), lambda d: -.006 * step(G, 0, abs(d))),
        'lock': ((-.004, 0), lambda d: .002 * step(0, -.004, d)),
        'blink': ((-.005, 0), lambda d: .005 * step(0, -.005, d)),
        'tow': ((-.004, 0, .003), lambda d: -.004 * step(.003, 0, abs(d))),
        'plate': ((-.008, 0), lambda d: -.010 * step(0, -.008, d)),
        'bands': ((0,), None), 'bandsTop': ((0,), None), 'bandGate': ((0,), None),
        'handle': ((-.012, 0), None),
    }
    for name, (levels, _) in ripple.items():
        for at in levels:
            m = split(m, F[name], at, surface=skin)
    # The half of the round recess behind the shut line holds the handle.
    m = split(m, lambda p: np.where(F['handle'](p) < .01, p[:, 2] - HANDLE[0], FAR))
    line = float(YR(859))
    m = split(m, lambda p: np.where(tailLamp(p) < 0, p[:, 1] - line, FAR))
    ring = lambda p: np.where(tailLamp(p) < 0, np.hypot((abs(p[:, 0]) - .655) * .85, p[:, 1] - line) - .062, FAR)
    for at in (-.017, -.014, -.003, 0, .003):
        m = split(m, ring, at)
    m = split(m, lambda p: np.where(F['door'](p) < 0, F['foot'](p), FAR))

    m = split(m, lambda p: np.where(F['lamp'](p) < .03, F['edge'](p), FAR), .012)
    m = split(m, below)

    c = m.P[m.F].mean(1)
    f = {k: v(c) for k, v in F.items()}
    K, back = m.K, m.N[m.F].mean(1)
    K[(below(c) < 0) | (back[:, 1] < -.8) & (c[:, 1] < .42)] = 'negro'
    for name in ('bands', 'bandsTop', 'bandGate'):
        K[(f[name] < 0) & (K == 'pintura')] = 'franja'
    K[(f['bandGate'] < 0) & ~((f['gate'] < 0) & (c[:, 1] > .59))] = 'pintura'
    K[f['edge'] < 0] = np.where(K[f['edge'] < 0] == 'franja', 'pintura', K[f['edge'] < 0])
    K[f['foot'] < 0] = 'negro'
    for g, wide in (('doorGlass', .0195), ('quarterGlass', .0195), ('screen', .0145), ('rearGlass', .0225)):
        K[(f[g] < wide)] = 'negro'
        K[(f[g] < 0)] = 'vidrio'
    for g in ('door', 'gate', 'bonnet', 'edge', 'cap'):
        K[(abs(f[g]) < G) & np.isin(K, ['pintura', 'franja'])] = 'junta'
    K[(f['cap'] < -G)] = 'tapa'
    K[abs(f['strip']) < .0025] = 'junta'
    K[f['plinth'] < 0] = 'negro'
    K[f['slots'] < 0] = 'negro'
    K[f['vents'] < 0] = 'negro'
    K[f['rails'] < 0] = 'negro'
    K[f['tow'] < 0] = 'negro'
    K[f['lock'] < 0] = 'cromo'
    K[f['blink'] < 0] = 'claro'
    K[(f['handle'] < 0) & (c[:, 2] > HANDLE[0])] = 'manija'
    K[(f['lamp'] >= 0) & (f['lamp'] < .006)] = 'junta'
    # The crescent of rubber between each lamp and the bumper.
    K[(f['lamp'] >= 0) & (f['lamp'] < .024) & (f['edge'] > 0) & (f['edge'] < .012)] = 'junta'
    # The top of the bumper before each upright lamp is painted up to the glass.
    K[(c[:, 2] < -1.2) & (abs(c[:, 0]) > .30) & (abs(c[:, 0]) < .70) & (back[:, 1] > .45) & (abs(f['edge']) < .016) & (f['lamp'] >= .006)] = 'pintura'
    K[f['lamp'] < 0] = 'lente'
    K[f['tail'] < 0] = 'stop'
    r = ring(c)
    K[r < 0] = np.where(c[r < 0][:, 1] < line, 'ambar', 'stopclaro')
    K[abs(r) < .003] = 'stop'
    K[(f['tail'] >= 0) & (f['tail'] < .003)] = 'junta'
    gone = f['arch'] < 0
    m = m.pick(~gone)

    # Move the skin along its normals: grooves, rubber, recesses and lenses.
    move = np.zeros(len(m.P))
    for name, (_, shape) in ripple.items():
        if shape:
            by = shape(F[name](m.P))
            # The shelf under each lamp lies almost level: a groove would crease it.
            move += by * np.where(m.P[:, 2] < 0, step(.02, .06, F['lamp'](m.P)), 1) if name == 'edge' else by
    r = ring(m.P)
    move += np.where(tailLamp(m.P) < -.004, .0035 * step(0, -.003, r) - .003 * step(.003, 0, abs(r)) - .0025 * step(.0015, 0, abs(r + .0155)), 0)
    d = F['handle'](m.P)
    move += np.where(m.P[:, 2] < HANDLE[0] - 1e-4, -.024 * step(0, -.05, d), .003 * step(0, -.012, d) * step(HANDLE[0], HANDLE[0] + .004, m.P[:, 2]))
    m.P = m.P + m.N * move[:, None]
    moved = abs(move) > 1e-6
    near = np.zeros(len(m.P), bool)
    near[m.F[moved[m.F].any(1)].ravel()] = True
    return shade(m, ~near)


def bowls():
    """Reflectors behind the clear front lenses: cut facets round the main bulb
    over a ribbed band that holds the turn signal."""
    m = solid(skin, (.33, .5, -1.8), (.68, .82, -1.3), .0085, 'cromo')
    field = endField(lamps, -1)
    m = split(m, field, -.002)
    c = m.P[m.F].mean(1)
    m = m.pick((field(c) < -.002) & (m.N[m.F].mean(1)[:, 2] < 0))
    cx, cy, shelf, rays = .502, .672, .607, 9
    amber = lambda p: np.hypot(np.maximum(abs(p[:, 0] - .545) - .026, 0), np.maximum(abs(p[:, 1] - .584) - .006, 0)) - .013
    # Lines between facets, so that each edge is sharp.
    for k in range(rays):
        a = np.pi * k / rays
        m = split(m, lambda p: np.where(p[:, 1] > shelf - .002, (p[:, 0] - cx) * np.sin(a) - (p[:, 1] - cy) * np.cos(a), FAR))
    for r in (.040, .066, .092):
        m = split(m, lambda p: np.where(p[:, 1] > shelf - .002, np.hypot(p[:, 0] - cx, p[:, 1] - cy) - r, FAR))
    m = split(m, lambda p: p[:, 1] - shelf)
    m = split(m, lambda p: p[:, 1] - shelf, .005)
    for at in (0, .003):
        m = split(m, amber, at)
    c = m.P[m.F].mean(1)

    def deep(x, y):
        d = -field(np.c_[x, y, np.full(len(x), -1.5)])
        r, a = np.hypot(x - cx, y - cy), np.arctan2(y - cy, x - cx)
        bands = np.interp(r, [.040, .066, .092, .118], [0, 1, 2, 3])
        facet = np.where(r > .040, .085 * r * abs(np.sin(rays * a)) + .0035 * abs(np.sin(np.pi * bands)), 0)
        upper = .010 + .050 * step(0, .022, d) * (1 - .6 * np.clip(r / .12, 0, 1) ** 2) - facet * step(0, .015, d)
        lower = .010 + .022 * step(0, .012, d) + .0028 * abs(np.sin(x * 130))
        return np.where(y > shelf + .0025, upper, lower)
    # Each corner takes the slope of its own facet, read a little inside the face.
    T = m.P[m.F]
    q = (T * .8 + T.mean(1, keepdims=True) * .2).reshape(-1, 3)
    base, e = m.N[m.F].reshape(-1, 3), 6e-4
    sx = -base[:, 0] / base[:, 2] + (deep(q[:, 0] + e, q[:, 1]) - deep(q[:, 0] - e, q[:, 1])) / (2 * e)
    sy = -base[:, 1] / base[:, 2] + (deep(q[:, 0], q[:, 1] + e) - deep(q[:, 0], q[:, 1] - e)) / (2 * e)
    m.P[:, 2] += deep(m.P[:, 0], m.P[:, 1])
    m = Mesh(m.P[m.F].reshape(-1, 3), unit(np.c_[sx, sy, -np.ones(len(sx))]), np.arange(len(q)).reshape(-1, 3), m.K)
    m.K[amber(c) < 0] = 'direccional'
    z = float(onFront(cx, cy))
    bulb = shade(spinTo([(0, 0), (.004, .010), (.018, .013), (.030, .008), (.032, 0)], (cx, cy, z + .056), 'faro'))
    rim = shade(spinTo([(0, .030), (.010, .033), (.018, .032), (.018, .027), (.003, .026)], (cx, cy, z + .052), 'cromo'))
    # A cap hides the bulb from the front, on two thin legs.
    cap = shade(spinTo([(.030, .0155), (.036, .013), (.038, 0)], (cx, cy, z + .052), 'cromo'))
    side = shade(spinTo([(0, .011), (.006, .012), (.008, .009), (.004, .006), (.009, 0)], (.440, .582, float(onFront(.440, .582)) + .030), 'faro'))
    return join(m, rim, bulb, cap, side).both()


def spinTo(profile, at, kind, sides=28):
    """A turned part that points forward, to -z."""
    return spin(profile, sides, kind).move(turn('y', np.pi / 2), at)


def diamond(size, thick=.26):
    """The maker's mark: a tall diamond with a slot of the same shape."""
    a, b = size * .39, size * .5
    cut = lambda k: [(a * k, 0), (a * .16 * k, b * k), (-a * .16 * k, b * k), (-a * k, 0), (-a * .16 * k, -b * k), (a * .16 * k, -b * k)]
    return outline(cut(1), .001).difference(shapely.Polygon([(a * .42, 0), (0, b * .55), (-a * .42, 0), (0, -b * .55)]))


def shifted(shape, x, y):
    return shapely.transform(shape, lambda c: c + [x, y])


def marks():
    """Badges for every car and the lettering of each edition."""
    out = [wear(shifted(diamond(.082), 0, .664), 'front', kind='cromo', depth=.005),
           wear(shifted(diamond(.082), 0, .872), 'rear', kind='cromo', depth=.005),
           wear(shifted(word('RENAULT', .020, .16), -.40, .668), 'rear', kind='rotulo', size=.02),
           wear(shifted(word('twingo', .040, .17), .34, .682), 'rear', kind='rotulo', size=.02)]
    z, y = float(Z(838)), float(Y(389))
    for side, s in (('left', -1), ('right', 1)):
        # Seen from the right the nose points right, so z runs the other way.
        c = -z * s
        w = word('16V', .017, .16)
        out.append(wear(shifted(w, c, y - .046), side, kind='rotulo', size=.02))
        out.append(wear(shifted(word('SoHo', .030, .17), c, y + .040), side, kind='soho', size=.02))
        out.append(wear(shifted(word('XBOX', .036, .12), 1.12 * -s - .066, .815), side, kind='xboxverde', size=.02))
        out.append(wear(shifted(word('360', .036, .10), 1.12 * -s + .068, .815), side, kind='xboxgris', size=.02))
        ball = Point(1.12 * -s, .873).buffer(.033, 32)
        cross = shapely.union_all([shapely.LineString([(1.12 * -s - a, .873 - .026), (1.12 * -s + a * .15, .873), (1.12 * -s - a, .873 + .026)]).buffer(.0035) for a in (.017, -.017)])
        out.append(wear(ball.difference(cross), side, kind='xboxgris', size=.02))
        out.append(wear(cross.intersection(ball), side, kind='xboxverde', size=.02))
    out.append(wear(shifted(word('SoHo', .034, .17), .34, .735), 'rear', kind='soho', size=.02))
    # On the nose, between the diamond and the left lamp.
    out.append(wear(shifted(word('XBOX', .046, .12), .135, .664), 'front', kind='xboxverde', size=.02))
    out.append(wear(shifted(word('360', .046, .10), .278, .664), 'front', kind='xboxgris', size=.02))
    return join(*out)
