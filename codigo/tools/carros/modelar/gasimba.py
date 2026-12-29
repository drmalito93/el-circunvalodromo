"""International 4300 with a side-loading body for soft drinks, after Juan's pictures.

usage: python3 gasimba.py salida.glb

The nose is two patches of a smooth net: the hood from the middle to the crease,
and the wing from the crease round to the wheel. The cab is one wall, as on the
buseta: u runs round its plan from the middle of the windscreen to the middle of
the back, z is the height. The pictures give the proportions. The 107 inches
from bumper to back of cab and the 11R22.5 tyres are the maker's; 5.51 m between
axles is one of its lengths, and the body was sized to go with it. Two hand
trucks hang from the tail. The game paints the shutters and draws the cabin.
"""
import sys

import numpy as np
from scipy.interpolate import PchipInterpolator
from scipy.optimize import least_squares
from shapely import segmentize
from shapely.geometry import LineString, Point, Polygon

from malla import Car, along, arch, curve, line, rounded, unit

WB, R, TRACK = 5.51, .515, 1.02
c = Car()
step = lambda t: np.clip(t, 0, 1) ** 2 * (3 - 2 * np.clip(t, 0, 1))
box = lambda a, b, z0, z1, r=.05: Polygon(rounded([(a, z0), (b, z0), (b, z1), (a, z1)], r))
BOTH = (1, -1)


# ================================================================ the nose
def net(rows, us):
    """Smooth surface through a net of points: u along the rows, v across."""
    p = np.array(rows, float)
    size = np.linalg.norm(np.diff(p, axis=1), axis=2).mean(0)
    vs = np.r_[0, np.cumsum(size)] / size.sum()
    down = PchipInterpolator(us, p, axis=0)

    def fn(u, v):
        u, v = np.broadcast_arrays(np.asarray(u, float), np.asarray(v, float))
        shape, u, v = u.shape, u.ravel(), np.clip(v.ravel(), -.02, 1.02)
        q = down(np.clip(u, us[0] - .02, us[-1] + .02))
        # Finite differences, limited, as the interpolator does, one row at a time.
        h = np.diff(vs)
        d = np.diff(q, axis=1) / h[None, :, None]
        m = np.zeros_like(q)
        w1, w2 = 2 * h[1:] + h[:-1], h[1:] + 2 * h[:-1]
        a, b = d[:, :-1], d[:, 1:]
        same = a * b > 0
        with np.errstate(divide='ignore', invalid='ignore'):
            m[:, 1:-1] = np.where(same, (w1 + w2)[None, :, None] / (w1[None, :, None] / a + w2[None, :, None] / b), 0)
        m[:, 0], m[:, -1] = d[:, 0] * 1.5 - m[:, 1] * .5, d[:, -1] * 1.5 - m[:, -2] * .5
        i = np.clip(np.searchsorted(vs, v, 'right') - 1, 0, len(h) - 1)
        k = np.arange(len(u))
        t, g = ((v - vs[i]) / h[i])[:, None], h[i][:, None]
        out = ((1 + 2 * t) * (1 - t) ** 2 * q[k, i] + t * (1 - t) ** 2 * g * m[k, i]
               + t * t * (3 - 2 * t) * q[k, i + 1] + t * t * (t - 1) * g * m[k, i + 1])
        return out.reshape(shape + (3,))
    fn.vs = vs
    return fn


US = (-.24, -.12, 0, .25, .55, .82, 1)
CREASE = [(-.835, .672, .92), (-.825, .650, 1.12), (-.760, .650, 1.385), (-.55, .727, 1.425), (-.15, .868, 1.478), (.20, .968, 1.508), (.42, 1.015, 1.518)]
hood = net([
    [(-.93, 0, 1.37), (-.93, .30, 1.36), (-.92, .53, 1.31), (-.89, .640, 1.17), CREASE[0]],
    [(-.85, 0, 1.48), (-.85, .30, 1.47), (-.845, .545, 1.43), (-.82, .652, 1.30), CREASE[1]],
    [(-.775, 0, 1.566), (-.775, .32, 1.556), (-.770, .570, 1.518), (-.764, .640, 1.460), CREASE[2]],
    [(-.55, 0, 1.620), (-.55, .33, 1.609), (-.55, .590, 1.562), (-.55, .694, 1.496), CREASE[3]],
    [(-.17, 0, 1.670), (-.17, .36, 1.659), (-.16, .66, 1.612), (-.15, .822, 1.548), CREASE[4]],
    [(.13, 0, 1.704), (.14, .38, 1.695), (.17, .74, 1.652), (.19, .918, 1.585), CREASE[5]],
    [(.27, 0, 1.722), (.29, .42, 1.712), (.35, .81, 1.672), (.40, .980, 1.598), CREASE[6]]], US)
# A broad U is raised on it, from the foot of the screen almost to the grille.
smooth = hood


def hood(u, v):
    p = smooth(u, v)
    f = (p[..., 0] + .60) / .88 - (p[..., 1] / .46) ** 2
    p[..., 2] += .030 * step((f + .05) / .30) * step((p[..., 0] + .62) / .35)
    return p


# below the joint the side of the hood runs on down into a hollow, and out of it
# the wing swells over the wheel in an arch of its own that dies into the door
wing = net([
    [CREASE[0], (-.812, .730, .92), (-.772, .800, .92), (-.68, .985, .92), (-.57, 1.10, .92), (-.46, 1.155, .92)],
    [CREASE[1], (-.800, .716, 1.09), (-.744, .836, 1.066), (-.655, .992, 1.062), (-.545, 1.105, 1.045), (-.42, 1.163, .975)],
    [CREASE[2], (-.742, .706, 1.205), (-.660, .872, 1.188), (-.578, .998, 1.186), (-.47, 1.115, 1.142), (-.345, 1.168, .965)],
    [CREASE[3], (-.545, .755, 1.288), (-.495, .866, 1.306), (-.43, 1.02, 1.298), (-.34, 1.135, 1.200), (-.19, 1.178, .92)],
    [CREASE[4], (-.145, .878, 1.358), (-.12, .97, 1.378), (-.08, 1.09, 1.352), (-.04, 1.170, 1.210), (.10, 1.182, .81)],
    [CREASE[5], (.205, .972, 1.378), (.21, 1.025, 1.362), (.22, 1.095, 1.305), (.25, 1.150, 1.140), (.46, 1.130, .70)],
    [CREASE[6], (.42, 1.020, 1.370), (.42, 1.035, 1.310), (.425, 1.055, 1.220), (.46, 1.075, 1.040), (.70, 1.085, .60)]], US)


def inverse(fn, points, axes, start):
    """Net coordinates of points given by two of their three axes."""
    out, guess = [], np.array(start, float)
    gu, gv = np.meshgrid(np.linspace(US[0], 1, 50), np.linspace(0, 1, 40), indexing='ij')
    grid = fn(gu, gv)[..., axes]
    for p in np.atleast_2d(points):
        i = np.argmin(((grid - p) ** 2).sum(-1))
        guess = np.array([gu.flat[i], gv.flat[i]])
        out.append(least_squares(lambda q: fn(q[0], q[1])[axes] - p, guess, bounds=([US[0], 0], [1, 1])).x if US[0] < guess[0] < 1 and 0 < guess[1] < 1
                   else least_squares(lambda q: fn(*np.clip(q, [US[0], 0], [1, 1]))[axes] - p, guess).x)
    return np.clip(out, [US[0], 0], [1, 1])


XZ, YZ = [0, 2], [1, 2]
OUT = (0, .6, .6)
whole = Polygon([(US[0], 0), (1, 0), (1, 1), (US[0], 1)])
# wheel arch, in the plane of the wheel; below the wing it runs on past the edge
a = arch(0, .50, .615, .60, 49, 2.05)
q = inverse(wing, a, XZ, (.5, .9))
near = np.linalg.norm(wing(q[:, 0], q[:, 1])[:, XZ] - a, axis=1) < .004
q = q[near]
ARCH = Polygon(np.r_[q, [(q[-1, 0], 1.02), (q[0, 0], 1.02)]]).buffer(0)
# the lamp is a leaf: blunt against the chrome, pointed where it turns the corner
round_nose = PchipInterpolator((.55, .60, .672, .80, .985, 1.10, 1.150, 1.175), (-.870, -.858, -.835, -.768, -.67, -.56, -.44, -.33))
onlamp = lambda p: np.c_[round_nose(np.asarray(p)[:, 0]), p]
lampline = rounded([(.695, .948), (.869, .946), (1.015, .964), (1.110, 1.015), (1.153, 1.085), (1.172, 1.172), (.945, 1.146), (.780, 1.110)], [.006, .3, .2, .10, .08, .016, .4, .008])
lampline = along(np.r_[lampline, lampline[:1]], .012)[:-1]
LAMP = Polygon(inverse(wing, onlamp(lampline), [0, 1, 2], (-.1, .3))).buffer(0)
onwing = lambda pts, r: Polygon(inverse(wing, onlamp(along(np.array(rounded(pts, r)), .01)), [0, 1, 2], (-.1, .5))).buffer(0)
# the turn signal is a small amber window between the lamp and the point
lay = lambda pts: inverse(wing, onlamp(along(np.array(pts), .01)), [0, 1, 2], (-.1, .5))
over, under = lay([(.780, 1.110), (.945, 1.146), (1.172, 1.172)]), lay([(.695, .948), (.869, .946), (1.015, .964), (1.110, 1.015), (1.153, 1.085), (1.172, 1.172)])


def inlamp(q):
    """Net coordinates of a place in the lamp: 0 to 1 from the shell to the point, 0 to 1 upwards."""
    out = []
    for a, b in np.atleast_2d(q):
        ends = []
        for e in (under, over):
            run = np.r_[0, np.cumsum(np.linalg.norm(np.diff(wing(e[:, 0], e[:, 1]), axis=0), axis=1))]
            ends.append([np.interp(a * run[-1], run, e[:, k]) for k in (0, 1)])
        out.append(np.array(ends[0]) * (1 - b) + np.array(ends[1]) * b)
    return np.array(out)


SIZE = np.array([.66, .19])
piece = lambda pts, rad: Polygon(inlamp(along(np.array(rounded([tuple(np.array(p) * SIZE) for p in pts], rad)), .008) / SIZE)).buffer(0)
BOWL = piece([(.10, .16), (.50, .12), (.57, .84), (.10, .82)], .020)
AMBER = piece([(.615, .16), (.690, .24), (.700, .60), (.640, .80)], [.006, .03, .03, .006])
TURN = piece([(.625, .10), (.860, .30), (.880, .78), (.665, .86)], .016)
# the bright shell goes on past the edge of the wing, up to the straight end of the lamp
TAB = onwing([(.60, .90), (.670, .90), (.778, 1.112), (.722, 1.118), (.678, 1.150), (.650, 1.225), (.60, 1.225)], [.001, .001, .001, .03, .05, .001, .001]).union(Polygon([(-.24, -.01), (.055, -.01), (.030, .022), (-.03, .040), (-.12, .055), (-.24, .055)])).buffer(0).difference(LAMP)
for cutter in (LAMP,):
    assert cutter.is_valid and cutter.area > .004, cutter.area
# a vent like a gill on the side of the hood, before the door
gill = along(np.array(rounded([(-.20, 1.500), (.02, 1.528), (.245, 1.545), (.250, 1.644), (.10, 1.630), (-.06, 1.592)], [.012, .3, .025, .030, .25, .2])), .02)
GILL = Polygon(inverse(hood, gill, XZ, (.7, .7))).buffer(0)
HOOD = Polygon([(0, 0), (1, 0), (1, 1), (0, 1)])
# the shell of the grille turns the corner and lies on the side of the hood
BAND = Polygon(rounded([(-.1, .26), (.0, .26), (.045, .50), (.150, .66), (.150, .76), (.085, .90), (.055, 1.1), (-.1, 1.1)], [0, .05, .2, .06, .06, .1, 0, 0])).intersection(HOOD.buffer(-.0004))
c.panel('capo', 'pintura', hood, HOOD, [dict(at=BAND, mat='cromo', depth=0, wall='cromo'), dict(at=GILL, mat='negro', depth=.022, wall='pintura')], .02, (0, .2, 1))
skin = whole.difference(ARCH)
if skin.geom_type != 'Polygon':
    skin = max(skin.geoms, key=lambda g: g.area)
tab = TAB.intersection(skin.buffer(-.0004))
wings = [dict(at=skin.buffer(-.0004), mat='pintura', depth=0, wall='pintura', deep=.03), dict(at=tab, mat='cromo', depth=0, wall='cromo'), dict(at=LAMP, mat=None, wall='negro', deep=.03)]
c.panel('guardafango', 'pintura', wing, skin, wings, .022, OUT)
for k in range(5):
    t = (k + .5) / 5
    pts = inverse(hood, [(-.18 + .20 * t, 1.505 + .108 * t), (.06, 1.531 + .095 * t), (.246, 1.547 + .092 * t)], XZ, (.7, .7))
    c.rod('rejilla capo', 'negro', c.frame(hood, pts, (0, .2, 1))[0] - c.frame(hood, pts, (0, .2, 1))[1] * .008, .005, 6)
for x in (.0, .10, .19):
    pts = inverse(hood, [(x, 1.528 + .012 * (x > .05)), (x, 1.608 + .025 * (x > .05))], XZ, (.7, .7))
    c.rod('rejilla capo', 'negro', c.frame(hood, pts, (0, .2, 1))[0] - c.frame(hood, pts, (0, .2, 1))[1] * .014, .004, 6)
# the joint between hood and wing runs straight from the shell back, close under the vent
u = np.linspace(.055, .99, 40)
p, n = c.frame(wing, np.c_[u, 0 * u + .004], OUT)
c.rod('junta', 'hueco', p - n * .002, .0045, 6)
# a painted lip round the vent
p, n = c.frame(hood, np.array(GILL.buffer(.004).exterior.coords), (0, .2, 1))
c.rod('capo', 'pintura', p - n * .002, .0095, 8)
edge = np.array([q for q in BAND.exterior.coords[:-1] if q[0] > .003 and q[1] < .995])
edge = edge[np.argsort(edge[:, 1])]
p, n = c.frame(hood, edge, (0, .2, 1))
c.rod('junta', 'hueco', p - n * .0022, .0032, 6)

# dark lining from the rear edge of the hood and the wing in to the cab
for fn, v in ((hood, np.linspace(.35, 1, 20)), (wing, np.linspace(0, .75, 16))):
    edge = fn(np.ones(len(v)), v)
    c.sheet('junta', 'hueco', [edge - [.006, .016, .010], edge * [1, .895, 1] + [.075, 0, -.030]], OUT)

# ---- headlamps: a clear lens, a bright bowl and an amber lamp at the corner
lens = LAMP.buffer(-.003)
c.panel('optica', 'faro', wing, LAMP, step=.03, out=OUT, offset=-.045)
c.panel('optica', 'lente', wing, lens, step=.03, out=OUT, offset=-.002)
for g, mat, deep in ((BOWL, 'cromo', .036), (TURN, 'cromo', .030), (AMBER, 'direccional', .012)):
    c.panel('optica', mat, wing, g, step=.02, out=OUT, offset=-deep)
    p, n = c.frame(wing, np.array(g.exterior.coords), OUT)
    c.rod('optica', 'cromo', p - n * deep * .8, .0032, 6)
def glass(places, deep, radius, mat='cromo'):
    p, n = c.frame(wing, inlamp(places), OUT)
    c.rod('optica', mat, p - n * deep, radius, 6)


# the fluted glass between the two bowls and at the point
for k in range(6):
    glass([(.520 + .014 * k + .055 * t + .022 * np.sin(np.pi * t), .08 + .84 * t) for t in np.linspace(0, 1, 7)], .010, .0024)
for k in range(5):
    glass([(.895 + .014 * k, .50 + .05 * k), (.900 + .014 * k, .86)], .008, .0020)
# reflectors cut in steps, the cap before the main lamp and the amber bulb of the signal
for a in (.20, .27, .34):
    glass([(a, .20), (a + .02, .80)], .033, .0020)
for a, b, deep, mat, size in ((.44, .52, .022, 'cromo', .019), (.790, .56, .018, 'direccional', .015)):
    p, n = c.frame(wing, inlamp([(a, b)]), OUT)
    c.lathe('optica', mat, [(size, .008), (size * .92, -.002), (size * .6, -.011), (0, -.015)], p[0] - n[0] * deep, 20, axis=0, mirror=True)
# a black gasket all round
ring = np.array(LAMP.exterior.coords)[:-1]
p, n = c.frame(wing, ring, OUT)
c.rod('optica', 'negro', np.r_[p, p[:1]] + np.r_[n, n[:1]] * .0005, .0055, 6)
# amber wedge on the wing, before the door
mark = inverse(wing, along(np.array(rounded([(.27, 1.205), (.385, 1.195), (.385, 1.245), (.33, 1.262)], .012)), .02), XZ, (.9, .5))
c.panel('luz lateral', 'direccional', wing, Polygon(mark).buffer(0), [dict(at=Polygon(mark).buffer(0).buffer(-.0004), mat='direccional', depth=0, wall='direccional', deep=.012)], .03, OUT, offset=.010)

# ---- liners round the wheel, and what fills the bay
e = wing(q[:, 0], q[:, 1])
e = e[np.argsort(-np.arctan2(e[:, 2] - .5, e[:, 0]))]
e = np.r_[[e[0] - [0, 0, .12]], e, [e[-1] + [.02, 0, -.10]]]
inner = e * [1, 0, 1] + [0, .52, 0]
c.sheet('guardabarro', 'chasis', [e - [0, .025, 0], inner])
c.box('motor', 'chasis', (-.16, 0, .98), (1.05, 1.06, .72), .02, cells=1, mirror=False)
c.sheet('guardabarro', 'chasis', [inner, np.repeat([[0, .52, .60]], len(inner), 0)])

# ---- the bright shield of the grille
bow = lambda y: .110 * (np.abs(y) / .62) ** 2.0
lean = lambda z: .150 * np.clip((np.asarray(z) - .92) / .58, 0, 1.2) ** 1.1
face = lambda y, z: np.stack([-.945 + bow(y) + lean(z), np.asarray(y, float), np.asarray(z, float)], -1)
half = [(0, .915), (.50, .915), (.662, .925), (.640, 1.06), (.634, 1.18), (.640, 1.30), (.650, 1.43), (.605, 1.528), (.28, 1.548), (0, 1.552)]
outer = Polygon(rounded(half, [0, .05, .015, .10, .15, .3, .08, .07, .2, 0]))
# the mouth opens towards the top, with square shoulders and a notch for the diamond
hole = Polygon(rounded([(0, .970), (.455, .970), (.505, 1.010), (.532, 1.20), (.561, 1.385), (.558, 1.440), (.505, 1.452), (.165, 1.456), (.092, 1.425), (0, 1.335)], [0, .035, .035, .4, .05, .028, .05, .035, .03, 0]))
# a step runs over the mouth and down to half its height
step_in = hole.buffer(.038).union(box(0, .2, 1.40, 1.500, 0)).intersection(box(0, 1, 1.24, 1.500, 0)).intersection(outer.buffer(-.02).union(box(0, .3, 1.2, 1.5, 0)))
c.panel('parrilla', 'cromo', face, outer, [dict(at=step_in, mat='cromo', depth=.010, wall='cromo', open=0), dict(at=hole, mat=None, wall='cromo', deep=.055)], .035, (-1, 0, 0))
c.panel('parrilla', 'hueco', face, hole.buffer(.01).intersection(box(0, 1, 0, 2, 0)), step=.08, out=(-1, 0, 0), offset=-.055)
# a fine bright lip round the mouth
rim = np.array(hole.exterior.coords)[:-1]
rim = np.roll(rim, -int(np.argmin(rim[:, 0] * 9 + rim[:, 1])), 0)
if rim[1, 0] < 1e-6:
    rim = np.r_[rim[:1], rim[1:][::-1]]
rim = along(rim[rim[:, 1] < 9], .015)
c.rod('parrilla', 'cromo', face(rim[:, 0], rim[:, 1]) + [-.002, 0, 0], .0055, 8)
# nine bars a side fan out with the mouth, and swell in the middle
wide = lambda z: .500 + (np.asarray(z) - 1.0) * .140
for k in range(10):
    t = k / 9.42
    ray = LineString([(t * wide(z0), z0) for z0 in np.linspace(.94, 1.50, 12)])
    hit = ray.intersection(hole)
    if hit.is_empty or hit.length < .05:
        continue
    z = np.linspace(hit.bounds[1] - .004, hit.bounds[3] + .004, 11)
    swell = np.sin(np.linspace(0, np.pi, 11)) ** .7
    e = .0210 if k == 0 else .0110
    path = face(t * wide(z), z) + np.c_[.022 - .020 * swell, 0 * z, 0 * z]
    c.sweep('parrilla', 'cromo', path, [(-e, -.014), (e, -.014), (e * .9, .002), (e * .4, .011), (-e * .4, .011), (-e * .9, .002)], up=(-1, 0, 0), caps=False, mirror=k > 0)
# from the shield back to the edge of the hood and the lamps
t = np.linspace(0, 1, 40)
back = np.r_[c.frame(hood, np.c_[0 * t, t], (0, .2, 1))[0], c.frame(wing, np.c_[np.linspace(0, US[0], 16)[1:], np.zeros(15)], OUT)[0]]
ring = np.array(outer.exterior.coords)
ring = ring[(ring[:, 0] > .001) | (ring[:, 1] > 1.4)]
ring = ring[np.argsort(-np.arctan2(ring[:, 1] - 1.1, ring[:, 0] + .02))]
ring = ring[(ring[:, 0] > .655) | (ring[:, 1] > .930)]
side = along(ring, count=400)
corner = np.argmin(np.abs(side[:, 1] - 1.385) + (side[:, 0] < .4) * 9)
side = np.r_[along(side[:corner + 1], count=40), along(side[corner:], count=16)[1:]]
front = face(side[:, 0], side[:, 1])
g = np.gradient(side, axis=0)
away = unit(np.c_[0 * g[:, 0], -g[:, 1], g[:, 0]])
from scipy.ndimage import gaussian_filter1d
away = unit(gaussian_filter1d(away, 2.5, axis=0, mode='nearest'))
away *= np.sign((away * (front - [0, 0, 1.15])).sum(1, keepdims=True))
c.blend('parrilla', 'cromo', front, unit(away * .35 + [-1, 0, 0]), back, unit(away + [-.25, 0, 0]), 8, .55)
# the maker's diamond in the notch at the top
at = face(0., 1.452) + [-.016, 0, 0]
for r0, off, mat in ((.106, 0, 'cromo'), (.084, -.007, 'hueco'), (.076, -.009, 'rombo')):
    w, h = r0 * .86, r0
    v = np.array([[off, 0, h], [off, -w, 0], [off, 0, -h], [off, w, 0], [off + .014, 0, h], [off + .014, -w, 0], [off + .014, 0, -h], [off + .014, w, 0]]) + at
    f = [[0, 2, 1], [0, 3, 2]] + [t for i in range(4) for t in ([i, (i + 1) % 4, 4 + (i + 1) % 4], [i, 4 + (i + 1) % 4, 4 + i])]
    c.solid('emblema', mat, v, [x[::-1] for x in f[:2]] + [x[::-1] for x in f[2:]], 30, False)

# the band with the name, and the line that splits the diamond
c.box('emblema', 'hueco', at + [-.0105, 0, 0], (.003, .112, .024), .001, cells=1, mirror=False)
c.box('emblema', 'cromo', at + [-.0118, 0, 0], (.003, .092, .009), .001, cells=1, mirror=False)
for zz in (.043, -.043):
    c.box('emblema', 'cromo', at + [-.0105, 0, zz], (.003, .006, .056), .001, cells=1, mirror=False)

# ---- bumper: one deep grey moulding with three mouths
ph = np.linspace(0, np.pi / 2, 400)
plan = np.c_[-.40 - .615 * np.cos(ph) ** (2 / 3.0), 1.185 * np.sin(ph) ** (2 / 2.5)]
run = np.r_[0, np.cumsum(np.linalg.norm(np.diff(plan, axis=0), axis=1))]
puff = curve((.40, .055), (.47, .012), (.62, 0), (.80, .004), (.875, .022), (.905, .06))


def bumper(u, z):
    x, y = np.interp(u, run, plan[:, 0]), np.interp(u, run, plan[:, 1])
    s = puff(z)
    return np.stack([x + s * (.2 + .8 * np.clip((-.40 - x) / .615, 0, 1)), y * (1 - s * .55), z + 0 * x], -1)


END = run[-1] - .02
uy = lambda y: float(np.interp(y, plan[:, 1], run))
g = Polygon(rounded([(0, .440), (END - .14, .465), (END - .02, .59), (END, .885), (0, .885)], [0, .10, .12, .03, 0]))
# a shallow smile below the lip, and three mouths in it: the outer two run to a point
smile = Polygon(rounded([(-1, .578), (uy(.52), .580), (uy(.78), .625), (uy(1.03), .780), (uy(.95), .797), (-1, .797)], [0, .5, .4, .02, .1, 0]))
mouths = [box(-1, uy(.380), .605, .762, .030), Polygon(rounded([(uy(.480), .608), (uy(.62), .618), (uy(.78), .665), (uy(.945), .768), (uy(.480), .764)], [.025, .3, .3, .012, .025]))]
inside = g.buffer(-.001).union(box(0, .3, .445, .88, 0)).intersection(g)
c.panel('defensa', 'gris', bumper, g, [dict(at=g.buffer(-.0004), mat='gris', depth=0, wall='gris', deep=.05, open=0), dict(at=smile.intersection(inside), mat='gris', depth=.012, wall='gris', open=0)]
        + [dict(at=m.intersection(inside), mat='hueco', depth=.065, wall='gris', open=0) for m in mouths], .05, (-.8, .4, 0))
u = np.linspace(0, END - .01, 40)
c.rod('defensa', 'gris', bumper(u, 0 * u + .828) + [-.001, 0, 0], .005, 6)
for y in (.10,):
    c.box('defensa', 'negro', (-.94, .52, .44), (.05, .05, .09), .01, cells=1)

# ================================================================ the cab
XF, XR, W = .335, 1.665, 1.018
AF, NF, AR, NR = .34, 2.55, .13, 2.6
q0 = np.linspace(0, np.pi / 2, 4001)
nose = np.c_[XF + AF - AF * np.cos(q0) ** (2 / NF), W * np.sin(q0) ** (2 / NF)]
tail = np.c_[XR - AR + AR * np.sin(q0) ** (2 / NR), W * np.cos(q0) ** (2 / NR)]
cab = np.r_[nose, tail]
cr = np.r_[0, np.cumsum(np.linalg.norm(np.diff(cab, axis=0), axis=1))]
keep = np.r_[True, np.diff(cr) > 1e-9]
cab, cr = cab[keep], cr[keep]
CEND = cr[-1]
rake = curve((1.0, 0), (1.70, 0), (1.80, .040), (2.10, .172), (2.36, .300), (2.45, .350))
narrow = curve((.9, .985), (1.2, 1), (1.6, 1), (1.9, .978), (2.2, .942), (2.40, .912))
tuck = curve((.9, 0), (1.8, 0), (2.2, -.035), (2.45, -.09))


def wall(u, z):
    u, z = np.broadcast_arrays(np.asarray(u, float), np.asarray(z, float))
    x, y = np.interp(np.abs(u), cr, cab[:, 0]), np.interp(np.abs(u), cr, cab[:, 1])
    x = x + rake(z) * step((1.70 - x) / 1.40) + tuck(z) * step((x - 1.2) / .45)
    return np.stack([x, y * narrow(z), z], -1)


grid = np.linspace(0, CEND, 4000)


def us(x, z):
    """u of a point of the side, or of the pillar, from its x."""
    ok = cab[np.searchsorted(cr, grid).clip(0, len(cr) - 1), 1] > .55
    xs = wall(grid, float(z))[:, 0]
    m = ok & (grid < CEND * .8)
    return float(np.interp(x, np.maximum.accumulate(xs[m]), grid[m]))


def uw(y, z):
    ys = wall(grid, float(z))[:, 1]
    m = grid < CEND * .35
    return float(np.interp(y, np.maximum.accumulate(ys[m]), grid[m]))


def ub(y, z):
    ys = wall(grid, float(z))[:, 1]
    m = grid > CEND * .6
    return float(np.interp(-y, np.maximum.accumulate(-ys[m]), grid[m]))


def onside(points, r):
    """An outline given in x and z, rounded there and then laid on the wall."""
    p = along(np.r_[rounded(points, r), rounded(points, r)[:1]], .02)[:-1]
    return Polygon([(us(x, z), z) for x, z in p]).buffer(0)


CAB = (0, .8, 0)
BROW = 2.385
brim = lambda u: BROW - .028 * step((np.abs(u) - 1.2) / 1.2)
top = np.linspace(0, CEND, 90)
low = us(.44, 1.4)
shell = Polygon(np.r_[[(0, .985), (CEND, .985)], np.c_[top, brim(top)][::-1]]).buffer(0)
DOOR = onside([(.447, .995), (1.44, .995), (1.44, 2.20), (1.36, 2.325), (.825, 2.325), (.565, 1.845), (.447, 1.70)], [.02, .06, .14, .10, .05, .2, .08])
MAIN = onside([(.822, 1.665), (1.385, 1.665), (1.385, 2.265), (.878, 2.265)], [.05, .06, .09, .05])
VENT = onside([(.545, 1.60), (.60, 1.565), (.772, 1.585), (.827, 2.205), (.797, 2.205), (.612, 1.835), (.545, 1.72)], [.03, .05, .05, .014, .014, .2, .06])
z = np.linspace(1.70, 2.325, 14)
edge = lambda zz: .915 - .055 * (zz - 1.70) / .62
SCREEN = Polygon(np.r_[[(0, 1.715)], [(uw(edge(h), h), h) for h in z], [(0, 2.335)]]).buffer(-.05, 10).buffer(.05, 10).union(box(0, .3, 1.7165, 2.3335, 0)).intersection(box(0, 9, 1.7, 2.334, 0))
REAR = box(ub(.62, 1.95), CEND + 1, 1.72, 2.14, .08).intersection(box(0, CEND, 0, 3, 0))
cuts = [dict(at=DOOR.boundary.buffer(.0045), mat='hueco', depth=.012, wall='hueco')]
cuts += [dict(at=VENT.union(MAIN).buffer(.020), mat='negro', depth=.005, wall='negro')]
for g, r in ((MAIN, .001), (VENT, .001), (SCREEN, .020), (REAR, .022)):
    cuts += [dict(at=g.buffer(r).intersection(shell), mat='negro', depth=.004, wall='negro', open=0), dict(at=g, mat=None, wall='negro', deep=.03, open=0)]
handle = onside([(1.285, 1.265), (1.365, 1.265), (1.365, 1.475), (1.285, 1.475)], .025)
cuts += [dict(at=handle, mat='negro', depth=.014, wall='negro')]
c.panel('cabina', 'pintura', wall, shell, cuts, .045, CAB)
for g in (MAIN, VENT, SCREEN, REAR):
    c.panel('ventana', 'vidrio', wall, g.buffer(.003).intersection(box(0, CEND, 0, 3, 0)), step=.07, out=CAB, offset=-.014)
p = wall(us(1.325, 1.37), 1.37)
c.box('manija', 'negro', p + [0, .004, 0], (.032, .026, .165), .010, cells=1)
# fresh-air slats and wipers at the foot of the screen
u = np.linspace(0, low - .06, 30)
c.sweep('canal', 'negro', wall(u, 0 * u + 1.690) + [-.022, 0, .002], [(-.040, -.012), (.040, -.012), (.040, .016), (-.040, .008)], caps=False)
for s, foot, tip in ((1, .62, .16), (-1, .10, .60)):
    f, t0 = wall(uw(foot, 1.71), 1.712) * [1, s, 1], wall(uw(tip, 1.93), 1.90) * [1, s, 1]
    lift = np.array([-.030, 0, .014])
    c.rod('escobilla', 'negro', [f + lift, (f + t0) / 2 + lift * 1.7, t0 + lift], .007, 8, False)
    d = unit(t0 - f)
    m0 = f + (t0 - f) * .95
    c.rod('escobilla', 'negro', [m0 - d * .30 + lift * .7, m0 + lift * .8, m0 + d * .20 + lift * .7], .008, 6, False)
# ---- roof: from the brow up to a spine
u = np.r_[-top[::-1], top[1:]]
e = wall(np.abs(u), brim(u)) * np.c_[np.ones(len(u)), np.where(u < 0, -1, 1), np.ones(len(u))]
spine = np.c_[np.clip(e[:, 0], 1.18, 1.42), 0 * u]
k = np.linspace(0, 1, 12) ** 1.6


def dome(drop=0., inset=0., rise=.125):
    rows = []
    for t in k:
        t = inset + (1 - inset) * t
        xy = e[:, :2] + (spine - e[:, :2]) * t
        rows.append(np.c_[xy, brim(u) + rise * (1 - (1 - t) ** 2.5) ** (1 / 2.5) - drop])
    return np.array(rows)


c.sheet('techo', 'pintura', dome(), (0, 0, 1), False)
from scipy.interpolate import LinearNDInterpolator
skin_z = LinearNDInterpolator(dome().reshape(-1, 3)[:, :2], dome().reshape(-1, 3)[:, 2])
for y in (.10, .30, .50, .69):
    x = np.linspace(.80, 1.545 - .05 * y, 9)
    c.sweep('techo', 'pintura', np.c_[x, 0 * x + y, skin_z(x, 0 * x + y) - .004 + .010 * np.sin(np.linspace(0, np.pi, 9)) ** .4], [(-.050, -.012), (.050, -.012), (.036, 0), (-.036, 0)], caps=False)
c.sheet('cielo', 'cielo', dome(.030, .04), (0, 0, -1), False)
ROOFTOP = BROW + .125
# five clearance lamps over the screen
for y in (0, .17, .74):
    x = wall(uw(y, 2.36) if y else 0., 2.36)[0] + .085
    t = np.clip((x - e[len(u) // 2, 0]) / (1.18 - e[len(u) // 2, 0]), 0, 1)
    zz = BROW + .125 * (1 - (1 - t) ** 2.5) ** .4 - (.012 if y > .5 else 0)
    for s in BOTH if y else (1,):
        c.box('luz techo', 'negro', (x, y * s, zz + .002), (.075, .135, .020), .009, cells=1, mirror=False)
        c.box('luz techo', 'direccional', (x - .004, y * s, zz + .016), (.055, .110, .032), .014, cells=1, mirror=False)
# ---- mirrors on their long hoops
hoop = [wall(us(.84, 2.30), 2.30) + [0, -.01, .03], np.array([.79, 1.10, 2.335]), np.array([.74, 1.30, 2.315]), np.array([.72, 1.325, 2.24]), np.array([.72, 1.325, 1.62]),
        np.array([.735, 1.29, 1.545]), np.array([.72, 1.12, 1.525]), wall(us(.68, 1.525), 1.525) + [0, -.005, 0]]
c.rod('brazo', 'negro', along(np.array(hoop), .03), .013, 8)
c.box('brazo', 'negro', wall(us(.68, 1.525), 1.525) + [0, .012, 0], (.12, .05, .07), .012, cells=1)
turn = np.array([[np.cos(.16), np.sin(.16), 0], [-np.sin(.16), np.cos(.16), 0], [0, 0, 1]])
for zz, tall in ((2.04, .40), (1.70, .20)):
    c.box('espejo ext', 'negro', (.705, 1.300, zz), (.085, .215, tall), .032, turn, 2)
    c.box('espejo luna', 'espejo', np.array([.705, 1.300, zz]) + turn @ [.0425, 0, 0], (.003, .183, tall - .04), .001, turn, 1)
c.box('espejo ext', 'direccional', (.655, 1.325, 2.06), (.012, .03, .13), .005, turn, 1)
# ---- floor of the cab, its back sill and the steps
c.box('bajos', 'chasis', (1.02, 0, .965), (1.24, 1.98, .07), .01, cells=1, mirror=False)
c.box('estribo', 'negro', (1.24, .88, .72), (.80, .46, .34), .02, cells=1)
for x0, zz, w0 in ((1.24, .905, .30), (1.22, .435, .34)):
    c.box('estribo', 'negro', (x0, 1.03, zz), (.82, w0, .035), .008, cells=1)
    for i in range(5):
        c.box('estribo', 'aluminio', (x0, .93 + .052 * i, zz + .019), (.76, .014, .006), .002, cells=1)
for x in (.86, 1.60):
    c.box('estribo', 'negro', (x, 1.05, .58), (.035, .20, .28), .008, cells=1)

# ================================================================ the body
X0, X1, HALF, FLOOR, ROOF = 1.83, 7.19, 1.22, .53, 3.28
FACE = 1.186
c.box('caja', 'pintura', ((X0 + X1) / 2, 0, ROOF - .13), (X1 - X0 - .012, 2 * HALF, .26), .095, cells=(6, 2, 1), mirror=False)
c.box('caja', 'pintura', (X0 + .075, 0, (ROOF + FLOOR) / 2 - .06), (.15, 2 * HALF, ROOF - FLOOR - .12), .072, cells=(1, 2, 2), mirror=False)
c.box('caja', 'pintura', (X1 - .065, 0, (ROOF + FLOOR) / 2 - .02), (.13, 2 * HALF, ROOF - FLOOR - .05), .020, cells=(1, 2, 2), mirror=False)
A, B = X0 + .13, X1 - .13
posts = np.linspace(A, B, 6)
BAR, HEAD = .655, 3.035
PITCH = .108
SPLIT = BAR + PITCH * 4 + .012
# roll-up shutters: each slat is a shallow arch between two grooves
slat = lambda zz: (np.asarray(zz) - SPLIT) / PITCH % 1
leaf = lambda x, zz: np.stack([np.asarray(x, float), FACE + .0045 * np.clip(1 - np.abs(2 * slat(zz) - 1) ** 6, 0, 1) - .0045, np.asarray(zz, float)], -1)
well = Polygon(arch(WB, .50, .635, .63, 41, 2.1))
for i, (a0, b0) in enumerate(zip(posts[:-1], posts[1:])):
    a0, b0 = a0 + .022, b0 - .022
    lines = [zz + d for zz in SPLIT + PITCH * np.arange(-4, 24) for d in (-.010, 0, .010)]
    folds = [[(a0, zz), (b0, zz)] for zz in lines if BAR < zz < HEAD]
    cutsb = [dict(at=line([(a0 - 1, SPLIT), (b0 + 1, SPLIT)], .010), mat='hueco', depth=.010, wall='hueco')]
    g = box(a0, b0, BAR, HEAD, 0)
    if well.intersects(g):
        g = g.difference(well)
    c.panel('persiana', 'persiana', leaf, g, cutsb, .30, (0, 1, 0), folds=folds)
for i, x in enumerate(posts):
    # over the wheel a post stops at the arch
    over = LineString([(x, 0), (x, 3)]).intersection(well)
    foot = BAR if over.is_empty else over.bounds[3]
    c.box('parales', 'aluminio', (x, FACE + .012, (foot + HEAD) / 2), (.046, .036, HEAD - foot), .006, cells=1)
c.sweep('riel', 'aluminio', [(X0 + .10, HALF - .012, 0), (X1 - .03, HALF - .012, 0)], [(-.02, HEAD - .008), (.026, HEAD - .008), (.026, HEAD + .010), (.014, HEAD + .022), (.022, HEAD + .036), (.022, HEAD + .062), (-.02, HEAD + .062)])
# lower rail, in two lengths, with its pockets
for a0, b0 in ((X0 + .12, WB - .66), (WB + .66, X1)):
    fn = lambda x, zz: np.stack([np.asarray(x, float), HALF - .004 + 0 * np.asarray(x, float), np.asarray(zz, float)], -1)
    n = max(1, int((b0 - a0) / .26))
    holes = [dict(at=box(a0 + (i + .5) * (b0 - a0) / n - .055, a0 + (i + .5) * (b0 - a0) / n + .055, FLOOR + .040, FLOOR + .095, .014), mat='hueco', depth=.03, wall='aluminio') for i in range(n) if (i + .5) * (b0 - a0) / n > .3]
    g = box(a0, b0, FLOOR, BAR, .006)
    c.panel('zocalo', 'aluminio', fn, g, [dict(at=g.buffer(-.0004), mat='aluminio', depth=0, wall='aluminio', deep=.05)] + holes, .2, (0, 1, 0))
    c.box('zocalo', 'aluminio', ((a0 + b0) / 2, HALF - .003, BAR - .004), (b0 - a0, .028, .010), .003, cells=1)
rim = well.exterior.coords
rim = np.array([p for p in rim if p[1] > BAR - .10])[:-1]
rim = rim[np.argsort(rim[:, 0])]
c.rod('arco', 'aluminio', np.c_[rim[:, 0], np.full(len(rim), FACE + .010), rim[:, 1]], .012, 8)
c.sheet('guardabarro', 'chasis', [np.c_[rim[:, 0], np.full(len(rim), FACE - .02), rim[:, 1]], np.c_[rim[:, 0], np.full(len(rim), .46), rim[:, 1]]])
c.box('caja', 'chasis', ((X0 + WB - .66) / 2, 0, .60), (WB - .66 - X0 - .10, 2.32, .10), .01, cells=1, mirror=False)
c.box('caja', 'chasis', ((X1 + WB + .66) / 2, 0, .60), (X1 - WB - .70, 2.32, .10), .01, cells=1, mirror=False)
c.box('caja', 'chasis', (WB, 0, 1.20), (1.4, 2.2, .06), .01, cells=1, mirror=False)
# side markers and the lamps at the corners of the roof
for x, zz, mat in ((X0 + .24, .593, 'direccional'), (WB - .85, .593, 'direccional'), (X1 - .14, .593, 'stop')):
    c.box('luz lateral', mat, (x, HALF + .004, zz), (.10, .022, .042), .009, cells=1)
for x, mat in ((X0 + .12, 'direccional'), (X1 - .10, 'stop')):
    c.box('luz lateral', mat, (x, HALF + .003, ROOF - .125), (.065, .026, .036), .010, cells=1)
# ---- vertical exhaust on the right, bent round the corner of the body
xe, ye = 1.745, -1.125
c.rod('escape', 'escape', [(xe - .15, -.70, .60), (xe, -.98, .62), (xe, ye, .74), (xe, ye, 1.0)], .048, 14, False)
c.lathe('escape', 'cromo', [(.052, 0), (.066, .01), (.066, 1.40), (.052, 1.41)], (xe, ye, .90), 24, axis=2)
for i in range(17):
    c.lathe('escape', 'hueco', [(.0664, -.012), (.0674, 0), (.0664, .012)], (xe, ye, 1.0 + i * .075), 14, axis=2, span=(np.pi * 1.15, np.pi * 1.85))
c.rod('escape', 'cromo', along(np.array([(xe, ye, 2.30), (xe, ye, 2.95), (xe, ye - .008, 3.10), (xe + .02, ye + .02, 3.24), (xe + .10, ye + .06, 3.35), (xe + .22, ye + .09, 3.40)]), .05), .046, 16, False)
for zz in (1.05, 2.15):
    c.box('escape', 'negro', (xe + .045, ye + .02, zz), (.10, .05, .03), .006, cells=1, mirror=False)

# ================================================================ the tail
def disc(obj, mat, y, zz, r, out, mirror=False):
    c.lathe(obj, mat, [(r, 0), (r, out * .7), (r * .8, out), (0, out)], (X1, y, zz), 24, axis=0, mirror=mirror)


for y in (.93, ):
    c.box('cola', 'negro', (X1 + .006, y, 1.19), (.022, .40, .145), .008, cells=1)
    for dy, w0, mat in ((.125, .125, 'stop'), (0, .115, 'stop'), (-.122, .115, 'direccional')):
        c.box('cola', mat, (X1 + .017, y + dy, 1.19), (.022, w0, .115), .008, cells=1)
    c.box('cola', 'reversa', (X1 + .010, y - .02, 1.075), (.020, .16, .055), .007, cells=1)
for y in (0, .16):
    c.box('luz techo', 'stop', (X1 + .006, y, ROOF - .055), (.020, .085, .030), .008, cells=1, mirror=y > 0)
# frame across the foot, with its reflectors
c.box('parachoque', 'aluminio', (X1 + .045, 0, .575), (.12, 2.40, .10), .010, cells=1, mirror=False)
c.box('parachoque', 'negro', (X1 - .02, .62, .47), (.08, .07, .16), .008, cells=1)
c.box('parachoque', 'negro', (X1 + .02, 0, .40), (.08, 2.0, .09), .010, cells=1, mirror=False)
for i in range(12):
    c.box('reflectivo', 'reflejo' if i % 2 else 'blanco', (X1 + .106, -1.045 + i * .19, .575), (.004, .186, .045), .001, cells=1, mirror=False)
for x in (WB + .72,):
    c.box('faldilla', 'negro', (x, .90, .36), (.012, .62, .42), .003, cells=1)


def handtruck(at, roll, out):
    """A steel hand truck hung flat against the tail: two bent rails, rungs, a
    toe plate that sits in its bracket and two rubber wheels on the outside.
    Local axes: a across, b up along the frame, o out from the wall."""
    ca, sa = np.cos(roll), np.sin(roll)
    place = lambda a, b, o: np.array([at[0] + out + o, at[1] + a * ca - b * sa, at[2] + a * sa + b * ca])
    turn = np.array([place(*q) - place(0, 0, 0) for q in ((0, 0, 1), (1, 0, 0), (0, 1, 0))]).T
    steel = 'acero'
    path = lambda pts, r, mat=steel, n=10: c.rod('carretilla', mat, [place(*p) for p in pts], r, n, False)
    w, tall = .165, 1.30
    for s in BOTH:
        rail = [(s * w, 0, 0), (s * w, .55, 0), (s * w, 1.02, .004), (s * w * .98, 1.16, .030), (s * w * .95, 1.25, .085), (s * w * .93, tall, .150)]
        path(along(np.array(rail), .035), .0145)
        path([(s * w * .935, tall - .025, .118), (s * w * .925, tall + .015, .195)], .0195, 'caucho', 12)
        # braces from the rail down to the axle
        path([(s * w, .40, .004), (s * w * 1.06, .22, .075), (s * w * 1.10, .115, .125)], .010)
        path([(s * w, .03, .004), (s * w * 1.10, .115, .125)], .010)
    for b in (.17, .42, .67, .92):
        path([(-w, b, 0), (0, b, .010 if b < .9 else 0), (w, b, 0)], .0105)
    for a in (-.055, .055):
        path([(a, .17, .004), (a, .92, .004)], .0075, n=8)
    path([(-.235, .115, .125), (.235, .115, .125)], .011)
    c.box('carretilla', steel, place(0, .004, -.055), (.150, .40, .008), .002, turn, 1, False)
    for s in BOTH:
        m = place(s * .215, .115, .125)
        for rr, half, mat in ((.115, .030, 'caucho'), (.066, .033, 'aluminio'), (.022, .042, 'hueco')):
            q1 = [(rr * .80, -half), (rr * .97, -half * .72), (rr, 0), (rr * .97, half * .72), (rr * .80, half)] if mat == 'caucho' else [(rr, half * .8), (rr * .7, half), (0, half)]
            for side in ((1,) if mat == 'caucho' else BOTH):
                before = len(c.pieces.get(('carretilla', mat), []))
                c.lathe('carretilla', mat, [(r1, a1 * side) for r1, a1 in q1][::side], (0, 0, 0), 26, axis=1)
                v, nn, f, uv = c.pieces['carretilla', mat][before]
                c.pieces['carretilla', mat][before] = (v @ turn.T + m, nn @ turn.T, f, uv)
    # the hook that carries it, and the ledge for the toe plate
    h = place(0, .67, 0)
    c.box('gancho', 'negro', (at[0] + out / 2 - .01, h[1], h[2] - .012), (out + .02, .05, .022), .005, cells=1, mirror=False)
    c.box('gancho', 'negro', (at[0] + out + .016, h[1], h[2] + .012), (.010, .05, .050), .004, cells=1, mirror=False)
    h = place(0, 0, 0)
    c.box('gancho', 'negro', (at[0] + .055, h[1], h[2] - .022), (.13, .30, .020), .004, cells=1, mirror=False)


handtruck((X1, -.12, .700), .26, .150)
handtruck((X1, -.63, .700), -.05, .150)

# ================================================================ chassis
for x0, x1 in ((-.70, 7.0),):
    c.box('chasis', 'chasis', ((x0 + x1) / 2, .43, .86), (x1 - x0, .08, .25), .01, cells=1)
for x in (.0, WB):
    c.rod('eje', 'chasis', [(x, -.95, R), (x, .95, R)], .065, 12, False)
c.lathe('eje', 'chasis', [(0, -.20), (.16, -.13), (.21, 0), (.16, .13), (0, .20)], (WB, 0, R), 24, axis=0)
c.rod('eje', 'chasis', [(.8, 0, .74), (2.9, 0, .66), (WB - .1, 0, R + .03)], .055, 12, False)
c.sweep('ballesta', 'chasis', [(-.62, .43, .72), (-.3, .43, .60), (0, .43, .565), (.3, .43, .60), (.62, .43, .72)], [(-.045, -.03), (.045, -.03), (.045, .03), (-.045, .03)])
c.sweep('ballesta', 'chasis', [(WB - .75, .50, .74), (WB - .35, .50, .62), (WB, .50, .60), (WB + .35, .50, .62), (WB + .75, .50, .74)], [(-.045, -.05), (.045, -.05), (.045, .05), (-.045, .05)])
c.lathe('tanque', 'chasis', [(0, -.35), (.22, -.35), (.24, -.33), (.24, .33), (.22, .35), (0, .35)], (2.5, .80, .72), 28, axis=0)

# ================================================================ wheels: 11R22.5 on steel discs with ten studs
for x0 in (0, WB):
    at = (x0, TRACK, R)
    tyre = [(.288, -.118), (.305, -.128), (.36, -.139), (.42, -.137), (.468, -.124), (.495, -.108), (.509, -.094)]
    for g0 in (-.060, -.020, .020, .060):
        tyre += [(R, g0 - .013), (.505, g0 - .006), (.505, g0 + .006), (R, g0 + .013)]
    tyre += [(.509, .094), (.495, .108), (.468, .124), (.42, .137), (.36, .139), (.305, .128), (.288, .118)]
    c.lathe('rueda', 'llanta', tyre, at, 72, 32, mirror=True)
    c.lathe('rueda', 'rin', [(.288, -.118), (.276, -.08), (.262, .02), (.268, .080), (.280, .112), (.294, .126), (.301, .118)], at, 72, 40, mirror=True)
    c.lathe('rueda', 'rin', [(.264, .020), (.254, .062), (.236, .090), (.205, .104), (.178, .112), (.110, .114)], at, 72, 40, mirror=True)
    c.lathe('rueda', 'negro', [(.110, .113), (.106, .150), (.092, .168), (.060, .174), (.056, .190), (0, .194)], at, 40, 32, mirror=True)
    for i in range(10):
        a = i * np.pi / 5
        c.lathe('rueda', 'hueco', [(0, .0015), (.024, .001), (.0255, -.004)], np.array(at) + [np.cos(a) * .216, .1012, np.sin(a) * .216], 18, mirror=True)
        a += np.pi / 10
        c.lathe('rueda', 'tuerca', [(0, .034), (.010, .034), (.011, .018), (.0165, .016), (.018, 0)], np.array(at) + [np.cos(a) * .143, .113, np.sin(a) * .143], 8, mirror=True)
    c.lathe('rueda', 'freno', [(0, -.12), (.24, -.12), (.245, .0)], at, 32, mirror=True)

colours = {m: dict(rgb=(128, 128, 128)) for _, m in c.pieces}
for m, rgb in dict(pintura=(24, 62, 150), persiana=(24, 62, 150), cromo=(200, 202, 206), llanta=(30, 30, 32)).items():
    colours[m] = dict(rgb=rgb)
c.save(sys.argv[1], colours)
print(sum(c.count().values()), 'triangles')
print({k: v for k, v in c.count().items() if v > 2500})
