"""Kia Carens (RP), the "mamavan de Yarix": grey, black wheels, roof basket.

usage: python3 carens.py salida.glb

Overall sizes: 4525 long, 1805 wide, 1610 high with the rails, 2750 between
axles. The body is adapted from "2013 Kia Carens" by teenlin3 (CC BY 4.0),
stretched to those sizes: its surface is in carens_medidas.npz, its mirrors in
carens_espejo.npz, and the headlamps follow its outline. The nose, the doors,
the glass, the wheels and the basket come from photographs of the real car. The game draws the cabin: carens.js.
"""
import os
import sys

import numpy as np
from scipy.interpolate import RectBivariateSpline
from scipy.spatial import cKDTree
from shapely.geometry import LineString, Point, Polygon, box
from shapely.affinity import translate
from shapely.ops import unary_union

from malla import Car, along, arch, curve, line, rounded, spline, unit

BASE, S, R0 = 2.75, .03, .9
TIP = np.pi / 2 * R0
c = Car()
F = c.frame
M = {k: v / 1e5 for k, v in np.load(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'carens_medidas.npz')).items()}
# the sill tucks under the same all the way: near the wheels the guide loses it
sill_, low_ = (M['u'] > .3) & (M['u'] < 2.5), M['z'] < .305
like = M['belt'][np.argmin(abs(M['u'] - 1.2))]
M['belt'][np.ix_(sill_, low_)] = like[low_] - like[low_][-1] + M['belt'][sill_][:, low_][:, -1:]
reach = RectBivariateSpline(M['u'], M['z'], M['belt'], s=0)
fl = lambda f, u, v: f(np.array([float(u)]), np.array([float(v)]))[0]
step = lambda t: np.clip(t, 0, 1) ** 2 * (3 - 2 * np.clip(t, 0, 1))


def belt(u, z):
    """The whole flank from the middle of the nose to the middle of the tail.
    Between the axles u is x. Past them it turns round the axle."""
    u, z = np.broadcast_arrays(np.asarray(u, float), np.asarray(z, float))
    a = np.where(u < 0, u, np.where(u > BASE, u - BASE, 0)) / R0
    r = reach.ev(u, z)
    return np.stack([np.clip(u, 0, BASE) + np.sin(a) * r, np.cos(a) * r, z], -1)


def table(name):
    f = RectBivariateSpline(M[name + '_x'], np.r_[-M[name + '_y'][:0:-1], M[name + '_y']], np.c_[M[name][:, :0:-1], M[name]], s=0)
    return lambda x, y: np.stack([np.broadcast_to(x, np.broadcast(x, y).shape), np.broadcast_to(y, np.broadcast(x, y).shape), f.ev(x, y)], -1)


hood, screen, roof = table('hood'), table('screen'), table('roof')


def find(axis, where, span):
    """u of the points of the belt with this x (or y) at this height."""
    out = []
    grid = np.linspace(*span, 1500)
    for v, z in np.atleast_2d(where):
        out.append((grid[np.argmin(np.abs(belt(grid, np.full(1500, z))[:, axis] - v))], z))
    return np.array(out)


X = lambda *p: find(0, p, (-1.1, BASE + 1.2))
N = lambda *p: find(1, p, (-TIP, -.15))
T = lambda *p: find(1, p, (BASE + .15, BASE + TIP))
smooth = lambda p, s=.02: spline(p, s)
NOSE, TAIL = -TIP, BASE + TIP

# ---- the upper edge of the belt: bonnet, screen pillar, gutter, tail glass
crest = np.r_[N((0, .862), (.2, .862), (.35, .857), (.43, .842), (.475, .834), (.52, .872), (.6, .932)), X((-.5, .957), (-.4, .986), (-.3, 1.011), (-.15, 1.036), (0, 1.056), (.05, 1.076))]
crest[0, 0] = NOSE
pillar = np.array([(.05, 1.076), (.16, 1.138), (.3, 1.205), (.6, 1.332), (.9, 1.440), (1.04, 1.484)])
gutter = np.array([(1.04, 1.484), (1.3, 1.527), (1.6, 1.551), (2.0, 1.557), (2.4, 1.550), (2.75, 1.532), (2.95, 1.507)])
crest, pillar, gutter = smooth(crest, .015), smooth(pillar), smooth(gutter)
drop = smooth(X((2.95, 1.507), (3.0, 1.492), (3.025, 1.468), (3.04, 1.452)), .01)
drop[0] = gutter[-1]
tail_top = np.r_[[drop[-1]], [[TAIL, 1.452]]]
low = .262
ARCH = lambda x0: arch(x0, .318, .408, .392, 41, 2.15)
FA, BA = ARCH(0), ARCH(BASE)
FA, BA = FA[FA[:, 1] > .30], BA[BA[:, 1] > .30]
under = np.r_[[(NOSE, .268)], N((.5, .266)), X((-.62, .262), (-.44, .262)), FA, [(.425, .235)], [(2.33, .235)], BA, X((3.165, .285), (3.4, .296)), T((.55, .306)), [(TAIL, .31)]]
outline = np.r_[under, tail_top[::-1], drop[::-1][1:], gutter[::-1][1:], pillar[::-1][1:], crest[::-1][1:]]

# ---- lines of the doors and the glass, as solved on the photograph
top_line = np.array([(.03, 1.052), (.16, 1.112), (.4, 1.225), (.765, 1.378), (1.0, 1.452), (1.3, 1.501), (1.56, 1.521), (1.9, 1.529), (2.345, 1.527), (2.44, 1.519), (2.526, 1.509), (2.62, 1.496), (2.700, 1.482), (2.752, 1.463), (2.793, 1.440), (2.828, 1.410), (2.862, 1.372), (2.898, 1.322), (2.920, 1.286), (2.922, 1.266), (2.905, 1.250), (2.862, 1.235), (2.717, 1.207), (2.55, 1.180)])
base_line = np.array([(2.55, 1.180), (2.3, 1.168), (1.8, 1.140), (1.3, 1.106), (.9, 1.084), (.4, 1.062), (.03, 1.052)])
DLO = Polygon(np.r_[smooth(top_line), smooth(base_line)[1:-1]]).buffer(0)
GF = Polygon(rounded([(.36, 1.088), (.685, 1.100), (.715, 1.318)], [.03, .012, .02]))
GD = Polygon(np.r_[rounded([(.735, 1.103), (1.440, 1.140), (1.502, 1.497), (1.3, 1.475)], [.012, .012, .015, 0]), smooth([(1.3, 1.475), (1.0, 1.424), (.785, 1.352)])]).buffer(0)
GR = Polygon(rounded([(1.602, 1.150), (2.385, 1.196), (2.402, 1.355), (2.328, 1.500), (1.95, 1.505), (1.622, 1.498)], [.012, .012, .05, .015, .2, .015]))
GQ = Polygon(rounded([(2.392, 1.497), (2.470, 1.360), (2.572, 1.212), (2.740, 1.232), (2.868, 1.256), (2.866, 1.284), (2.800, 1.374), (2.715, 1.455)], [.012, .4, .010, .05, .010, .05, .08, .03]))
# the trim under the windows turns up round the last one, wide at the corner
KINK = DLO.intersection(box(2.548, 1, 3, 2)).difference(Polygon([(2.40, 1.60), (2.700, 1.488), (2.717, 1.472), (2.784, 1.406), (2.841, 1.334), (2.869, 1.290), (2.874, 1.268), (2.862, 1.252), (2.803, 1.234), (2.700, 1.215), (2.555, 1.192), (2.40, 1.18)]))
GLASS = [GF, GD, GR, GQ]
front_gap = smooth([(.47, 1.064), (.408, .985), (.378, .90), (.370, .80), (.371, .60), (.382, .42), (.410, .340), (.470, .306)])
mid_gap = smooth([(1.563, 1.523), (1.507, 1.122), (1.484, 1.018), (1.462, .860), (1.450, .700), (1.436, .500), (1.446, .335)])
rear_gap = smooth([(2.350, 1.528), (2.445, 1.370), (2.547, 1.195), (2.612, 1.100), (2.622, 1.010), (2.590, .915), (2.528, .819), (2.40, .640), (2.27, .440), (2.225, .385), (2.170, .357)])
sill = np.array([(.470, .306), (1.446, .335), (2.170, .357)])
flap = np.c_[2.804 + .080 * np.cos(np.linspace(0, 2 * np.pi, 49)), .913 + .080 * np.sin(np.linspace(0, 2 * np.pi, 49))]

# ---- front, as sold from 2017: lamps, tiger nose grille, a low mouth and two pockets
LAMP = Polygon(smooth([(-.940, .813), (-.877, .858), (-.793, .902), (-.687, .927), (-.593, .951), (-.487, .973), (-.353, .996), (-.253, 1.010), (-.180, 1.018), (-.253, .985), (-.300, .957), (-.367, .915), (-.420, .883), (-.473, .848), (-.520, .806), (-.573, .770), (-.620, .752), (-.770, .727), (-.820, .715), (-.879, .714), (-.895, .733), (-.940, .813)], .012)).buffer(0)
LAMP = LAMP.buffer(-.003).buffer(.003)
GRILLE = Polygon(np.r_[[(NOSE - .2, .782)], [(NOSE, .782)], N((.075, .783), (.110, .795), (.150, .814), (.21, .818), (.36, .812), (.410, .800), (.440, .768), (.452, .718), (.440, .692), (.405, .668), (.30, .630), (.170, .592), (.145, .589), (.120, .597), (.085, .616)), [(NOSE, .620)], [(NOSE - .2, .620)]]).buffer(0)
GRILLE = GRILLE.buffer(-.016).buffer(.016)
MESH = GRILLE.buffer(-.011)
# bright from the grille to the lamp
CHEEK = Polygon(np.r_[N((.33, .806), (.455, .812), (.475, .800)), [(-.915, .830), (-.86, .72), (-.895, .712)], N((.470, .706), (.440, .690), (.38, .700))]).buffer(0).difference(LAMP.buffer(.0035)).buffer(-.002).buffer(.002)
MOUTH = Polygon(np.r_[[(NOSE - .2, .438)], N((.20, .436), (.36, .424), (.455, .396), (.520, .348), (.500, .334), (.36, .326)), [(NOSE - .2, .324)]]).buffer(0)
MOUTH = MOUTH.buffer(-.006).buffer(.006)
# the pocket of each fog lamp, six-sided, with the lamp lying across it
POCKET = Polygon(rounded([(-.845, .455), (-.795, .535), (-.605, .548), (-.572, .525), (-.585, .400), (-.612, .352), (-.745, .350)], .014)).buffer(0)
FOG = Polygon(rounded([(-.795, .418), (-.607, .414), (-.598, .468), (-.805, .462)], .012))
bumper_front = X((-.50, .822), (-.42, .735), (-.345, .655))

# ---- rear: glass, lamps, gate, reflectors and the dark skirt
# the glass stays behind the corner, so that the D pillar is all body
REAR = Polygon(np.r_[smooth(np.r_[T((.553, 1.452), (.565, 1.39), (.579, 1.33), (.587, 1.286), (.578, 1.254), (.540, 1.224), (.47, 1.194), (.34, 1.168), (.15, 1.153)), [(TAIL, 1.152)]]), [(TAIL, 1.452)]]).buffer(0)
STOP = Polygon(smooth(np.r_[X((2.958, 1.079), (3.009, 1.119), (3.09, 1.141), (3.168, 1.150), (3.30, 1.160), (3.406, 1.158)), T((.52, 1.138), (.43, 1.100), (.408, 1.060), (.405, 1.010), (.43, .962), (.50, .943), (.60, .937)), X((3.379, .945), (3.284, .962), (3.124, 1.006), (3.02, 1.048), (2.958, 1.079))], .012)).buffer(0)
gate = smooth(np.r_[T((.582, 1.254), (.622, 1.21), (.640, 1.166), (.628, 1.05), (.615, .94), (.612, .82), (.600, .735), (.545, .670), (.40, .636), (.2, .630)), [(TAIL, .630)]])
SKIRT = Polygon(np.r_[X((3.36, .29)), X((3.40, .345)), T((.765, .366), (.70, .372), (.62, .396), (.55, .436), (.48, .478), (.40, .498), (.2, .505)), [(TAIL, .506)], [(TAIL, .28)]]).buffer(0)
REFLEX = Polygon(rounded(np.r_[T((.772, .372), (.735, .418), (.545, .446), (.560, .434), (.625, .400), (.70, .377))], .004)).buffer(0)
TRAY = Polygon(np.r_[T((.60, .318), (.54, .352), (.44, .372), (.2, .378)), [(TAIL, .378)], [(TAIL, .335)], T((.2, .334), (.42, .326), (.52, .300))]).buffer(0)
bumper_rear = X((3.305, .950), (2.985, .655))
PLATE = Polygon(rounded(np.r_[[(TAIL + .1, .795)], T((.262, .795), (.285, .815), (.262, .985)), [(TAIL + .1, .985)]], [0, .02, .02, .02, 0]))
handle = lambda a, z: rounded([(a + .030, z - .052), (a + .175, z - .052), (a + .200, z + .012), (a + .150, z + .040), (a + .055, z + .040), (a + .012, z + .012)], .030)
HANDLES = ((1.245, .918), (2.255, .972))

lipf = lambda x0, k: Polygon(np.r_[arch(x0, .318, .408 * k, .392 * k, 41, 2.15), [(x0 + .408 * k, .1), (x0 - .408 * k, .1)]]).buffer(0)
cuts = [dict(at=lipf(x0, k), mat='pintura') for x0 in (0, BASE) for k in (1.06, 1.03)]
cuts += [dict(at=line(g, .0045), mat='hueco', depth=.012, wall='hueco') for g in (front_gap, mid_gap, rear_gap, sill, bumper_front, bumper_rear, gate)]
cuts += [dict(at=DLO, mat='negro', depth=.002, wall='negro')]
cuts += [dict(at=KINK, mat='negro', depth=-.003, wall='negro')]
cuts += [dict(at=line(g, .004), mat='hueco', depth=.012, wall='hueco') for g in (mid_gap[mid_gap[:, 1] > 1.10], rear_gap[rear_gap[:, 1] > 1.16])]
cuts += [dict(at=g.buffer(.006), mat='caucho', depth=.004, wall='negro') for g in GLASS]
cuts += [dict(at=g, mat=None, wall='negro', deep=.014) for g in GLASS]
cuts += [dict(at=handle(a, z), mat='pintura', depth=.022, wall='pintura') for a, z in HANDLES]
cuts += [dict(at=LAMP.buffer(.003), mat='negro', depth=.004, wall='negro'), dict(at=LAMP, mat=None, wall='negro', deep=.050)]
cuts += [dict(at=CHEEK, mat='cromo', depth=-.002, wall='cromo')]
cuts += [dict(at=GRILLE, mat='cromo', depth=-.005, wall='cromo'), dict(at=MESH, mat='hueco', depth=.034, wall='negro')]
cuts += [dict(at=MOUTH, mat='hueco', depth=.040, wall='negro'), dict(at=POCKET, mat='negro', depth=.002, wall='negro'), dict(at=POCKET.buffer(-.017), mat='negro', depth=.020, wall='negro')]
# the silver lip: a thin slot along it, and the joint where it meets the bumper
cuts += [dict(at=line(q, .0065), mat='hueco', depth=.010, wall='negro') for q in [np.r_[[(NOSE - .1, .310)], N((.20, .311), (.38, .315), (.50, .322))]]]
cuts += [dict(at=line(N((.520, .345), (.560, .300), (.585, .262)), .004), mat='hueco', depth=.010, wall='hueco')]
cuts += [dict(at=REAR.buffer(.007), mat='caucho', depth=.002, wall='negro'), dict(at=REAR.buffer(-.004), mat=None, wall='negro', deep=.012)]
cuts += [dict(at=PLATE, mat='pintura', depth=.014, wall='pintura')]
cuts += [dict(at=SKIRT, mat='negro', depth=.003, wall='negro'), dict(at=TRAY, mat='cromo_mate', depth=-.004, wall='cromo_mate'), dict(at=REFLEX, mat='stop', depth=.001, wall='negro')]
cuts += [dict(at=STOP.buffer(.003), mat='hueco', depth=.006, wall='hueco'), dict(at=STOP, mat='granate', depth=-.002, wall='granate', deep=.01)]
# what shows through the red lens: bright bars, the clear strip and the seam of the gate
inner = STOP.buffer(-.009)
seam = LineString(gate).buffer(.006)
bar = lambda *p: Polygon(rounded(p, .008)).buffer(0).intersection(inner).difference(seam)
bars = [bar(*X((3.055, 1.098), (3.27, 1.108), (3.27, 1.074), (3.115, 1.066))), bar(*X((3.10, 1.052), (3.27, 1.040), (3.27, 1.026), (3.15, 1.030)))]
bars += [bar(*X((3.292, 1.120)), *T((.655, 1.122), (.645, 1.030)), *X((3.292, 1.026))), bar(*T((.600, 1.115), (.470, 1.100), (.448, 1.050), (.590, 1.030)))]
clear = bar(*X((3.24, 1.012)), *T((.655, 1.012), (.432, 1.012), (.445, .935), (.66, .930)), *X((3.33, .945)))
cuts += [dict(at=b, mat='stop', depth=-.003, wall='stop') for b in bars] + [dict(at=clear, mat='reversa', depth=-.003, wall='reversa')]
cuts += [dict(at=STOP.intersection(LineString(gate).buffer(.0022)), mat='hueco', depth=.008, wall='hueco')]


def creases(step_=.011, sharp=3.2):
    """Points wherever the flank bends more than sharp, in 1/m."""
    u, v = np.meshgrid(np.arange(NOSE, TAIL, step_), np.arange(.24, 1.5, step_ * .8))
    u[::2] += step_ / 2
    h = .008
    r = lambda a, b: reach.ev(a, b)
    bend = np.maximum(np.abs(r(u, v + h) + r(u, v - h) - 2 * r(u, v)), np.abs(r(u + h, v) + r(u - h, v) - 2 * r(u, v))) / h ** 2
    return np.c_[u[bend > sharp], v[bend > sharp]]


c.panel('flanco', 'pintura', belt, outline, cuts, .02, fine=creases())
for g in GLASS:
    c.panel('vidrio trasero' if g in (GR, GQ) else 'vidrio puerta', 'vidrio', belt, g.buffer(.004), step=.05, offset=-.008)
c.panel('vidrio porton', 'vidrio', belt, REAR.buffer(.002).intersection(box(0, 0, TAIL, 2)), step=.05, offset=-.006)
# the trim under the glass
c.panel('bocel', 'negro_claro', belt, line(smooth(base_line)[1:-2] + [0, .003], .010), step=.05, offset=.003)
for x0, z in HANDLES:
    p = belt(np.linspace(x0 - .012, x0 + .218, 13), np.full(13, z + .002))
    s = np.linspace(-1, 1, 13)
    c.sweep('manija', 'manija', p + np.c_[0 * s, .029 * (1 - np.abs(s) ** 3.5) - .004, 0 * s], rounded([(-.010, -.020), (.010, -.017), (.010, .017), (-.010, .020)], .008), limit=60, scale=1 - .45 * np.abs(s) ** 4)
c.lathe('manija', 'cromo', [(0, .004), (.008, .004), (.010, -.004)], belt(np.r_[1.428], np.r_[.920])[0] + [0, .021, 0], 14, mirror=True)
m = rounded([(.205, .836), (.302, .845), (.298, .868), (.212, .861)], .009)
c.panel('repetidor', 'faro', belt, m, [dict(at=Polygon(m).buffer(-.0004), mat='faro', depth=0, wall='faro', deep=.007)], .02, offset=.004)
c.panel('repetidor', 'direccional', belt, rounded([(.235, .845), (.285, .850), (.282, .860), (.238, .856)], .004), step=.02, offset=.0048)
c.panel('tapa gasolina', 'hueco', belt, Polygon(flap).buffer(.0022).difference(Polygon(flap).buffer(-.0014)), step=.02, mirror=False, offset=.0007)

# ---- arches
for A, x0 in ((FA, 0), (BA, BASE)):
    A = np.r_[A, [(.425, .236)]] if x0 == 0 else np.r_[[(2.33, .236)], A]
    e = belt(A[:, 0], A[:, 1])
    inner_ = e - [0, .024, 0]
    inner_[:, 0] = x0 + (inner_[:, 0] - x0) * .985
    c.sheet('labio', 'pintura', [e, inner_], None)
    deep = inner_.copy()
    deep[:, 1] = .60
    c.sheet('guardabarro', 'chasis', [inner_, deep], None)
    c.sheet('guardabarro', 'chasis', [deep, np.repeat([[x0, .60, .28]], len(deep), 0)], None)

x = np.linspace(.425, 2.33, 24)
e = belt(x, np.full(24, .236))
c.sheet('guardabarro', 'chasis', [e, np.c_[x, np.minimum(.79, e[:, 1] - .03), np.full(24, .238)]], (0, 0, -1))

# ---- lamps in front: dark housing, projector, bright shell and the lens
def outward(u, z):
    """Unit normals of the belt that always point away from the car, also on the centre line."""
    u, z = np.ravel(u).astype(float), np.ravel(z).astype(float)
    n = F(belt, np.c_[u, z], (0, 1, 0))[1]
    away = belt(u, z) - np.c_[np.clip(u, 0, BASE), 0 * u, z]
    return n * np.where((n * away).sum(1) < 0, -1, 1)[:, None]


sunk = lambda d, f=None: (lambda u, z: belt(u, z) - outward(u, z).reshape(*np.shape(u), 3) * (d if f is None else (d - f(u, z))[..., None]))
# the turn signal, a clear strip along the lower edge with its bulb in the middle
low_edge = LAMP.buffer(-.012).difference(translate(LAMP.buffer(-.012), 0, .026)).buffer(-.0015).buffer(.0015)
low_edge = max(getattr(low_edge, 'geoms', [low_edge]), key=lambda g: g.area).intersection(Polygon(np.r_[N((.40, .60), (.40, .90)), X((-.40, .92), (-.40, .60))]))
c.panel('frente', 'faro', sunk(.030, lambda u, z: .0014 * np.abs(np.sin(u * 330))), low_edge, [dict(at=low_edge.buffer(-.0004), mat='faro', depth=0, wall='cromo', deep=.014)], .008)
wedge = LAMP.buffer(-.014).intersection(Polygon(X((-.40, .90), (-.40, .93), (-.19, 1.03), (-.19, .985))))
c.panel('frente', 'cromo_mate', sunk(.034), wedge, [dict(at=wedge.buffer(-.0004), mat='cromo_mate', depth=0, wall='cromo', deep=.012)], .014)
amber = Polygon(np.array(N((.60, .752))[0]) + .012 * np.c_[np.cos(np.linspace(0, 6.28, 17)[:-1]), .8 * np.sin(np.linspace(0, 6.28, 17)[:-1])]).intersection(LAMP.buffer(-.010))
c.panel('frente', 'direccional', sunk(.026), amber, step=.02)
brow = LAMP.buffer(-.006).difference(LAMP.buffer(-.012)).intersection(box(-2, .80, 1, 2))
c.panel('frente', 'cromo', sunk(.014), brow, step=.02)
# the projector in its bright bowl, and a smaller reflector ahead of it. Each one
# goes back from the lens until all of it stays CLEAR metres behind the outer skin
CLEAR = .010
gu, gz = (g.ravel() for g in np.meshgrid(np.arange(-1.30, .05, .004), np.arange(.62, 1.04, .004)))
skin, skin_out = belt(gu, gz), outward(gu, gz)
near = cKDTree(skin)
def behind(p):
    """How far each point is under the skin of the car."""
    k = near.query(p)[1]
    return ((skin[k] - p) * skin_out[k]).sum(1)


bowl = [(.064, .016), (.060, .004), (.052, -.006), (.042, -.012)]
face = unit(np.array([-.88, .47, 0]))
turn = np.stack([face, np.cross([0, 0, 1], face), [0, 0, 1]], 1)
wells = []
for spot, size, kinds in ((X((-.590, .868))[0], .80, (('cromo', bowl), ('cromo', [(.041, .008), (.044, .012), (.047, .008), (.048, -.012)]), ('negro', [(.041, .008), (.036, -.004)]), ('faro', [(0, .018), (.014, .016), (.026, .010), (.034, -.002), (.037, -.006)]))),
                          (N((.565, .806))[0], .90, (('cromo', [(.044, .012), (.040, 0), (.028, -.012), (0, -.016)]), ('faro', [(0, .004), (.008, .001), (.010, -.014)])))):
    parts = []
    for mat, q in kinds:
        k = Car()
        k.lathe('x', 'x', np.array(q) * size, (0, 0, 0), 32, 40, axis=0)
        v, n, f, uv = k.pieces['x', 'x'][0]
        parts.append((mat, v @ turn.T, n @ turn.T, f if np.linalg.det(turn) > 0 else f[:, ::-1]))
    solid = np.concatenate([p[1] for p in parts])
    at, inward = fl(belt, *spot), -outward(*spot)[0]
    sink = next(d for d in np.arange(0, .2, .001) if behind(at + inward * d + solid).min() >= CLEAR)
    at = at + inward * sink
    wells.append((spot, behind(at + solid).max()))
    for mat, v, n, f in parts:
        c.add('frente', mat, at + v, n, f)
# the dark back of the lamp, deeper behind those two
def well(u, z):
    d = 0 * u
    for spot, deep in wells:
        d = np.maximum(d, (deep + .008 - .048) * (1 - step((np.hypot(u - spot[0], z - spot[1]) - .075) / .05)))
    return -d


c.panel('frente', 'hueco', sunk(.048, well), LAMP.buffer(.001), step=.012)
print('lamp', wells)
c.panel('farola', 'lente', belt, LAMP, step=.035, offset=-.001)

# ---- honeycomb in the grille, and the ribs of the mouth
def comb(region, z0, z1, pitch, tall, deep, mat='negro'):
    """Zigzag rods, row over row, that leave six-sided holes."""
    rows = np.arange(z0, z1, tall)
    for i, z in enumerate(rows):
        s = np.arange(NOSE, -.50, pitch / 2)
        k = np.arange(len(s))
        q = LineString(np.c_[s, z + np.where((k + i) % 2, 1, -1) * tall * .30])
        for g in getattr(q.intersection(region), 'geoms', [q.intersection(region)]):
            if g.length < .01 or g.geom_type != 'LineString':
                continue
            p = np.array(g.coords)
            c.sweep('persiana', mat, sunk(deep)(p[:, 0], p[:, 1]), [(-.007, -.0040), (.006, -.0052), (.006, .0052), (-.007, .0040)], caps=False)


comb(MESH.buffer(.004), .596, .81, .050, .0225, .010, 'negro')
for z in (.352, .378, .404):
    g = LineString(np.c_[np.arange(NOSE, -.50, .02), np.full(len(np.arange(NOSE, -.50, .02)), z)]).intersection(MOUTH.buffer(.004))
    p = np.array(g.coords)
    c.sweep('persiana', 'negro', sunk(.016)(p[:, 0], p[:, 1]), [(-.010, -.003), (.010, -.003), (.010, .003), (-.010, .003)], limit=30, caps=False)
# ribs above and below each fog lamp
for z in (.372, .382, .392, .492, .502, .512):
    g = LineString([(-.775, z), (-.72, z), (-.67, z), (-.622, z)])
    p = np.array(g.coords)
    c.sweep('persiana', 'negro_claro', sunk(.019)(p[:, 0], p[:, 1]), [(-.004, -.002), (.004, -.002), (.004, .002), (-.004, .002)], limit=30)
# fog lamps
ring = FOG.difference(FOG.buffer(-.005))
c.panel('antiniebla', 'negro_claro', sunk(.002), ring, [dict(at=ring.buffer(-.0004), mat='negro_claro', depth=0, wall='negro_claro', deep=.010)], .012)
c.panel('antiniebla', 'faro', sunk(.007, lambda u, z: .0012 * np.abs(np.sin(z * 260))), FOG.buffer(-.004), step=.008)
c.panel('antiniebla', 'lente', sunk(.001), FOG.buffer(-.004), step=.03)


# ---- the maker's oval: rim, dark field and three letters
def badge(place, right, up, wide, skin=None, out=.004):
    """Oval with the name, on a flat bit of the body."""
    right, up = unit(np.array(right, float)), unit(np.array(up, float))
    n = np.cross(up, right) if skin is None else skin
    t = np.linspace(0, 2 * np.pi, 41)[:-1]
    plan = lambda k: np.c_[np.cos(t), np.sin(t) * .52] * wide / 2 * k
    skin_ = lambda d: (lambda a, b: np.array(place) + np.asarray(a)[..., None] * right + np.asarray(b)[..., None] * up + n * d)
    oval = Polygon(plan(1)).difference(Polygon(plan(.88)))
    c.panel('emblema', 'negro', skin_(out * .6), plan(.95), step=.02, out=n, mirror=False)
    c.panel('emblema', 'cromo', skin_(out), oval, [dict(at=oval.buffer(-.0001), mat='cromo', depth=0, wall='cromo', deep=out + .004)], .02, out=n, mirror=False)
    h = wide * .24
    strokes = [[(-.98, -.5), (-.98, .5)], [(-.30, .5), (-.86, -.02), (-.24, -.5)], [(.0, -.5), (.0, .5)], [(.28, -.5), (.62, .5), (.98, -.5)]]
    word = unary_union([LineString(np.array(s) * [wide * .335, h]).buffer(wide * .026, cap_style='flat', join_style='mitre') for s in strokes])
    for g in getattr(word, 'geoms', [word]):
        c.panel('emblema', 'cromo', skin_(out), g, [dict(at=g.buffer(-.00005), mat='cromo', depth=0, wall='cromo', deep=out * .5)], .02, out=n, mirror=False)


p, n = F(belt, np.array([[NOSE + .0001, .838]]), (-1, 0, .3))
n = n[0] * np.sign(-n[0][0])
badge(p[0], (0, 1, 0), np.cross((0, 1, 0), n) * np.sign(np.cross((0, 1, 0), n)[2]), .118, n)
p, n = F(belt, np.array([[TAIL - .0001, 1.078]]), (1, 0, 0))
n = n[0] * np.sign(n[0][0])
badge(p[0], (0, -1, 0), np.cross((0, 1, 0), n) * np.sign(np.cross((0, 1, 0), n)[2]), .118, n)

# the yellow "Baby on board" diamond, stuck on the right of the tail glass
def baby(y, z, half):
    u = T((y, z))[0]
    q, n = F(belt, np.array([u]), (1, 0, 0))
    q, n = q[0] * [1, -1, 1], n[0] * np.sign(n[0][0]) * [1, -1, 1]
    right = unit([0, -1, 0] + n * n[1])  # level as seen from behind
    up = np.cross(right, n)
    face = lambda d: (lambda a, b: q + np.asarray(a)[..., None] * right + np.asarray(b)[..., None] * up + n * d)
    diamond = lambda k: Polygon([(k, 0), (0, k), (-k, 0), (0, -k)]).buffer(-.012).buffer(.012)
    edge = diamond(half * .93).difference(diamond(half * .86))
    c.panel('aviso', 'aviso_amarillo', face(.010), diamond(half), [dict(at=edge, mat='aviso_negro', depth=0, wall='aviso_negro')], step=.02, out=n, mirror=False)
    for text, b, high in (('BABY', .030, .0235), ('ON', 0, .0180), ('BOARD', -.030, .0235)):
        c.letters('aviso', 'aviso_negro', text, face(.0108)(0., b * half / .1), high * half / .1, right, up, deep=.0006, stretch=.82, bold=.03)


baby(.36, 1.325, .105)

# the name of the car, low on the left of the gate
LETTERS = dict(C=[[(.9, .82), (.62, 1), (.28, 1), (0, .74), (0, .26), (.28, 0), (.62, 0), (.9, .18)]], A=[[(0, 0), (.45, 1), (.9, 0)], [(.18, .32), (.72, .32)]], R=[[(0, 0), (0, 1), (.6, 1), (.82, .84), (.82, .62), (.6, .46), (0, .46)], [(.42, .46), (.86, 0)]],
               E=[[(.8, 1), (0, 1), (0, 0), (.8, 0)], [(0, .52), (.7, .52)]], N=[[(0, 0), (0, 1), (.85, 0), (.85, 1)]], S=[[(.82, .84), (.6, 1), (.24, 1), (0, .84), (0, .66), (.2, .53), (.62, .47), (.82, .34), (.82, .16), (.6, 0), (.22, 0), (0, .16)]])
start, high = T((.560, .800))[0], .026
for i, k in enumerate('CARENS'):
    for g in [unary_union([LineString(np.array(q) * [high * .95, high]).buffer(.0021, join_style='mitre') for q in LETTERS[k]])]:
        # seen from behind, the text runs towards the middle of the car
        at_ = np.array([start[0] + i * high * 1.18, start[1]])
        g = Polygon(np.array(g.exterior.coords) + at_, [np.array(h.coords) + at_ for h in g.interiors])
        c.panel('emblema', 'cromo', belt, g, [dict(at=g.buffer(-.00005), mat='cromo', depth=0, wall='cromo', deep=.005)], .02, offset=.005, mirror=False)

# ---- bonnet: its gap runs along the fenders and over the nose
K = belt(*along(crest, count=90).T)
flat = K[:, :2]
t = unit(np.gradient(flat, axis=0))
inward = np.c_[t[:, 1], -t[:, 0]]
inward *= np.sign((inward * ([.4, 0] - flat)).sum(1))[:, None]
inward[0] = [1, 0]
edge = flat + inward * np.linspace(.060, .036, 90)[:, None]
edge[0, 1] = 0
soft = np.exp(-np.arange(-12, 13) ** 2 / 50.)
pad = np.r_[2 * edge[0] - edge[12:0:-1], edge, 2 * edge[-1] - edge[-2:-14:-1]]
edge = np.stack([np.convolve(pad[:, i], soft / soft.sum(), 'valid') for i in (0, 1)], 1)
edge[0, 1] = 0
edge = np.array([p for p in edge if p[0] < .012])
cowl_x = lambda y: -.082 + .105 * (np.abs(y) / .70) ** 3
y_end = edge[-1, 1]
yy = np.linspace(y_end, 0, 26)
rear_edge = np.c_[cowl_x(yy), yy]
rear_edge[0] = edge[-1]
bonnet = np.r_[edge, rear_edge[1:]]
gap_line = edge + np.array([inward[i] for i in range(len(edge))]) * .012
gap_line[0, 1] = -.01
c.panel('capo', 'pintura', hood, bonnet, [dict(at=line(gap_line, .005), mat='hueco', depth=.012, wall='hueco')], S, out=(0, 0, 1))
n_edge = len(edge)
kk = along(crest, count=90)[:n_edge]
HK = c.blend('capo', 'pintura', *F(hood, edge, (0, 0, 1)), *F(belt, kk, (0, 1, 0)), 5, 1.)

# ---- screen
side_y = curve((.03, .690), (.12, .704), (.25, .700), (.4, .684), (.6, .655), (.8, .624), (.93, .604))
sx = np.linspace(.03, .93, 46)
front_x = lambda y: -.052 + .082 * (np.abs(y) / .69) ** 3
back_x = lambda y: .950 - .020 * (np.abs(y) / .604) ** 2
yb = np.linspace(0, .690, 26)
screen_low, screen_high = np.c_[front_x(yb), yb], np.c_[back_x(np.linspace(0, .604, 26)), np.linspace(0, .604, 26)]
screen_side = np.c_[sx, side_y(sx)]
WS = Polygon(np.r_[screen_low, screen_side[1:], screen_high[::-1][1:]]).buffer(0)
mirrored = unary_union([WS.buffer(1e-6), Polygon(np.array(WS.exterior.coords) * [1, -1]).buffer(1e-6)])
CLEAR = mirrored.buffer(-.026).intersection(box(-1, 0, 2, 1))
c.panel('parabrisas', 'negro', screen, WS, [dict(at=CLEAR.union(box(-1, -.1, 2, 0)).intersection(mirrored.buffer(-.026)), mat=None)], .05, out=(0, 0, 1))
c.panel('parabrisas', 'vidrio', screen, CLEAR.buffer(.004).intersection(box(-1, 0, 2, 1)), step=.08, out=(0, 0, 1), offset=-.002)
# black scuttle between the bonnet and the glass
y = np.linspace(-.690, .690, 41)
a, b = hood(cowl_x(y) + .002, y), screen(front_x(y), y)
c.sheet('rejilla', 'negro', [a - [0, 0, .004], a - [-.004, 0, .022], b - [.004, 0, .010], b + [0, 0, 0]], (0, 0, 1), False)
for i in range(4):
    q = a + (b - a) * (.25 + .16 * i) - [0, 0, .011]
    c.sweep('rejilla', 'negro_claro', q[3:-3], [(-.0016, -.002), (.0016, -.002), (.0016, .002), (-.0016, .002)], mirror=False, caps=False)
pl = along(pillar, count=46)
PS = c.blend('paral', 'pintura', *F(screen, along(screen_side, count=46), (0, 0, 1)), *F(belt, pl, (0, 1, 0)), 5, 1.)
# the corner where bonnet, pillar and glass meet
tri = np.array([PS[0, 0], *PS[1:, 0], *HK[::-1, -1], hood(np.r_[rear_edge[0, 0]], np.r_[rear_edge[0, 1]])[0]])
c.solid('capo', 'pintura', np.r_[[tri.mean(0)], tri], [[0, i, i + 1] for i in range(1, len(tri))] + [[0, len(tri), 1]], 80)

# ---- roof, to the lip over the tail glass
gl = along(gutter, count=60)
g3 = belt(gl[:, 0], gl[:, 1])
roof_side = np.c_[np.linspace(.965, 2.95, 60), np.interp(np.linspace(.965, 2.95, 60), g3[:, 0], g3[:, 1]) - .050]
lip_y = np.linspace(roof_side[-1, 1], 0, 40)
lip_x = lambda y: 3.375 - .012 * (np.abs(y) / .5) ** 2 - .40 * np.clip((np.abs(y) - .34) / .25, 0, 1) ** 2.6
over = smooth(np.r_[[roof_side[-1]], [(3.10, .578), (3.22, .556), (3.30, .515), (3.345, .43), (3.365, .30), (3.373, .15), (3.375, 0)]], .02)
roof_front = np.c_[back_x(yb / .69 * .604) + .012, yb / .69 * roof_side[0, 1]]
roof_side[0] = roof_front[-1]
spoiler_gap = smooth([(2.99, .60), (3.00, .52), (3.035, .40), (3.05, .20), (3.055, -.02)])
ditch = line(np.c_[np.linspace(1.0, 2.93, 40), np.interp(np.linspace(1.0, 2.93, 40), roof_side[:, 0], roof_side[:, 1]) - .012], .010)
c.panel('techo', 'pintura', roof, np.r_[roof_front, roof_side[1:], over[1:]], [dict(at=line(spoiler_gap, .004), mat='hueco', depth=.010, wall='hueco')], step=.035, out=(0, 0, 1))
RS = c.blend('techo', 'pintura', *F(roof, along(roof_side, count=60), (0, 0, 1)), *F(belt, gl, (0, 1, 0)), 5, 1.)
c.sheet('parabrisas', 'negro', [screen(*screen_high.T), (screen(*screen_high.T) + roof(*roof_front.T)) / 2 - [0, 0, .004], roof(*roof_front.T)], (0, 0, 1))
tri = np.array([PS[0, -1], *PS[1:, -1], *RS[::-1, 0]])
c.solid('techo', 'pintura', np.r_[[tri.mean(0)], tri], [[0, i, i + 1] for i in range(1, len(tri))] + [[0, len(tri), 1]], 80)
# the lip: a rounded edge, then a flat underside down to the glass
o = along(over, count=48)
p, n = F(roof, o, (0, 0, 1))
t = unit(np.gradient(o, axis=0))
away = np.c_[-t[:, 1], t[:, 0], 0 * t[:, 0]]
away *= np.sign((away[:, :2] * (o - [2.6, 0])).sum(1))[:, None]
away[-1] = [1, 0, 0]
meet = np.r_[drop[::1], np.c_[np.linspace(drop[-1, 0], TAIL, 60), np.full(60, 1.452)][1:]]
m = belt(*along(meet, count=48).T)
thick = np.linspace(.004, .034, 48)[:, None]
fall = np.array([0, 0, 1.])
rim = [p, p + away * .008 - fall * thick * .35, p + away * .007 - fall * thick, p - away * .010 - fall * (thick + .006)]
c.sheet('spoiler', 'pintura', rim, None)
c.sheet('spoiler', 'pintura', [rim[-1], rim[-1] * .5 + m * .5 + [0, 0, .006], m + [0, 0, .001]], (0, 0, -1))
q = np.linspace(-.105, .105, 9)
e = roof(np.interp(np.abs(q), over[::-1, 1], over[::-1, 0]), q)
c.sweep('tercer stop', 'stop', e + [-.010, 0, -.036], rounded([(-.022, -.008), (.016, -.008), (.016, .007), (-.022, .007)], .003), mirror=False)

# ---- rails of the roof, silver
rx = np.linspace(.985, 2.925, 60)
ry = np.interp(rx, roof_side[:, 0], roof_side[:, 1]) + .012
base = roof(rx, ry)
k = np.linspace(0, 1, 60)
rail = base + np.c_[0 * k, 0 * k, .034 * np.clip(np.minimum(k, 1 - k) / .055, 0, 1) ** .7 + .002]
c.sweep('riel', 'riel', rail, rounded([(-.014, -.009), (.014, -.009), (.011, .011), (-.011, .011)], .006), limit=60)
for a in (.10, .5, .90):
    c.box('riel', 'negro', base[int(a * 59)] + [0, 0, .014], (.09, .016, .034), .005, cells=1)

# ---- cross bars and the aluminium basket, from the photographs of the real car: two
# planks with the name along the sides, dark ends, and flat slats between them
BARS = (1.70, 2.36)
at_side = lambda x: np.interp(x, roof_side[:, 0], roof_side[:, 1])
for x in BARS:
    c.rod('barra', 'aluminio', [(x, -.655, 1.684), (x, 0, 1.686), (x, .655, 1.684)], .0145, 18, mirror=False)
    c.lathe('barra', 'gris', [(0, .012), (.012, .010), (.0165, .002), (.0165, -.020)], (x, .655, 1.684), 18, mirror=True)
    y = at_side(x) - .035
    low = roof(np.r_[x], np.r_[y])[0, 2]
    taper = lambda v: np.c_[v[:, 0] * (1 - 5 * np.minimum(v[:, 2], 0)), v[:, 1:]]
    c.box('barra', 'gris', (x, y, (low + 1.700) / 2), (.062, .060, 1.700 - low), .010, cells=4, shape=taper)
    c.box('barra', 'negro', (x, y, low + .006), (.150, .085, .016), .005, cells=2)
    c.lathe('barra', 'aluminio', [(0, .003), (.007, .002), (.008, -.004)], (x, y + .030, 1.672), 12, mirror=True)
X0, X1 = 1.415, 2.600
# outline of the plank, seen from the front: it bulges out and folds over the top
plank = smooth(np.array([(.598, 1.702), (.602, 1.722), (.597, 1.748), (.582, 1.772), (.556, 1.788), (.520, 1.794), (.488, 1.790)]), .006)
back = np.gradient(plank, axis=0)
back = unit(np.c_[-back[:, 1], back[:, 0]])
back *= np.sign((back * ([.50, 1.70] - plank)).sum(1))[:, None]
ring_ = np.r_[plank, (plank + back * .010)[::-1]]


def slab(x0, x1, mat, scale=None, n=2):
    """Carry the plank from x0 to x1. scale(s) shrinks the end towards the slats."""
    xs = np.linspace(x0, x1, n)
    k = np.ones(n) if scale is None else scale(np.linspace(0, 1, n))
    rows = np.stack([np.r_[ring_, ring_[:1]] * 1. for _ in xs])
    q = np.array([.535, 1.704])
    rows = q + (rows - q) * k[:, None, None]
    v = np.concatenate([np.broadcast_to(xs[:, None, None], (n, len(rows[0]), 1)), rows], 2)
    c.sheet('canasta', mat, v, None)
    for e in (v[0], v[-1]):
        m = len(plank)
        c.solid('canasta', mat, e[:-1], [t for i in range(m - 1) for t in ([i, i + 1, 2 * m - 2 - i], [i, 2 * m - 2 - i, 2 * m - 1 - i])])


slab(X0 + .115, X1 - .085, 'aluminio', n=3)
quarter = lambda s: np.sqrt(np.clip(1 - .93 * (1 - s) ** 2.2, .02, 1))
slab(X0, X0 + .115, 'gris', quarter, 12)
slab(X1, X1 - .085, 'gris', quarter, 12)
slat = lambda w: rounded([(-w, -.006), (w, -.006), (w, .006), (-w, .006)], .003)
for x in (X0 + .050, X1 - .045):
    c.sweep('canasta', 'aluminio', [(x, -.540, 1.712), (x, 0, 1.714), (x, .540, 1.712)], slat(.030), mirror=False)
    c.box('canasta', 'gris', (x, .548, 1.712), (.085, .050, .026), .006)
for y in (.075, .235, .395):
    c.sweep('canasta', 'aluminio', [(X0 + .06, y, 1.7075), ((X0 + X1) / 2, y, 1.7075), (X1 - .06, y, 1.7075)], slat(.021), limit=30)
    for x in BARS:
        c.box('canasta', 'negro', (x, y, 1.698), (.040, .034, .022), .004, cells=1)
# the oval and the name, dark, readable from each side
face_ = lambda z: np.interp(z, plank[:4 * len(plank) // 7, 1], plank[:4 * len(plank) // 7, 0])
for side in (1, -1):
    skin_ = lambda a, b: np.stack([2.30 + side * np.asarray(a), side * (face_(1.745 + np.asarray(b)) + .0012), 1.745 + np.asarray(b)], -1)
    t = np.linspace(0, 2 * np.pi, 33)[:-1]
    oval = Polygon(np.c_[np.cos(t), np.sin(t) * .52] * .036 + [-.150, 0])
    marks = [oval.difference(oval.buffer(-.0028))]
    marks += [LineString(np.array(q) * [.021, .017] + [-.150, 0]).buffer(.0019, cap_style='flat', join_style='mitre') for q in
              ([(-.98, -.5), (-.98, .5)], [(-.30, .5), (-.86, -.02), (-.24, -.5)], [(.0, -.5), (.0, .5)], [(.28, -.5), (.62, .5), (.98, -.5)])]
    for i, k in enumerate('CARENS'):
        h = .034 if i == 0 else .027
        g = unary_union([LineString(np.array(q) * [.027, h]).buffer(.0026, join_style='mitre') for q in LETTERS[k]])
        marks.append(translate(g, -.100 + i * .034, -.015))
    for g in marks:
        for g in getattr(g, 'geoms', [g]):
            c.panel('canasta', 'caucho', skin_, g, step=.012, out=(0, side, 0), mirror=False)

# ---- under the car
c.solid('piso', 'chasis', [[-.72, .62, .262], [-.44, .70, .255], [-.44, .55, .25], [.42, .55, .22], [.42, .70, .240], [2.33, .70, .240], [2.33, .55, .23], [3.17, .55, .27], [3.17, .74, .285], [3.40, .66, .30],
                            [-.88, 0, .268], [-.44, 0, .23], [.42, 0, .20], [2.33, 0, .21], [3.17, 0, .26], [3.62, 0, .31], [-.84, .40, .267], [3.57, .40, .306]],
        [[0, 1, 11], [0, 11, 16], [16, 11, 10], [1, 2, 11], [2, 3, 12], [2, 12, 11], [3, 4, 12], [4, 5, 13], [4, 13, 12], [5, 6, 13], [6, 7, 14], [6, 14, 13], [7, 8, 14], [8, 9, 14], [9, 17, 14], [17, 15, 14]])
c.box('mofle', 'escape', (3.28, -.42, .315), (.28, .34, .11), .045, mirror=False)

# ---- small parts outside
def wiper(y0, y1, foot):
    ys = np.linspace(y0, y1, 9)
    xs = front_x(ys) + np.linspace(.050, .078, 9)
    q = screen(xs, ys) + [-.004, 0, .012]
    c.sweep('escobilla', 'negro', q, [(-.004, -.010), (.004, -.010), (.007, .004), (0, .010), (-.007, .004)], mirror=False)
    m = q[4] + [-.006, 0, .010]
    f = np.array([front_x(foot) - .004, foot, screen(np.r_[front_x(foot)], np.r_[foot])[0, 2] + .004])
    c.lathe('escobilla', 'negro', [(0, .014), (.012, .012), (.014, -.014)], f, 12, axis=2)
    c.rod('escobilla', 'negro', [f + [0, 0, .010], (f + m) / 2 + [-.008, 0, .012], m], .006, 8, mirror=False)


wiper(.60, -.04, .56)
wiper(-.10, -.55, .02)
# rear wiper, on the gate under the glass
p = belt(np.linspace(TAIL - .0001, TAIL - .33, 9), np.linspace(1.196, 1.206, 9))
c.sweep('escobilla tras', 'negro', p + [.014, 0, 0], [(-.004, -.010), (.004, -.010), (.007, .004), (0, .010), (-.007, .004)], mirror=False)
c.box('escobilla tras', 'negro', p[0] + [.022, .015, -.012], (.040, .070, .040), .014, mirror=False)
c.rod('escobilla tras', 'negro', [p[0] + [.030, 0, -.004], p[4] + [.028, 0, .002]], .008, 8, mirror=False)
# handle strip over the number plate
p = belt(np.linspace(TAIL - .30, TAIL - .0001, 12), np.full(12, .996))
c.sweep('bocel porton', 'pintura', p + [.004, 0, 0], rounded([(-.012, -.010), (.010, -.014), (.012, .004), (-.012, .012)], .005), limit=50, caps=False)
c.box('luz placa', 'reversa', belt(np.r_[TAIL - .1], np.r_[.985])[0] + [-.004, 0, -.004], (.014, .045, .008), .002, cells=1)
# aerial
f = roof(np.r_[2.80], np.r_[0.])[0]
c.box('antena', 'negro', f + [.010, 0, .010], (.085, .040, .034), .014, mirror=False, shape=lambda v: np.c_[v[:, 0], v[:, 1] * (1 - .35 * (v[:, 2] > 0)), v[:, 2] * (1 + 4 * v[:, 0])])
c.rod('antena', 'negro', [f + [.020, 0, .020], f + [.150, 0, .150]], .0032, 6, mirror=False)
# door mirrors: shell and foot from the model, with our glass
E = np.load(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'carens_espejo.npz'))
v, t = E['v'] / 1e5, E['t'].astype(int)
face = np.cross(v[t[:, 1]] - v[t[:, 0]], v[t[:, 2]] - v[t[:, 0]])
for mat, k in (('pintura', ~E['foot']), ('negro', E['foot'])):
    # soft over the shell, sharp at the rim of the glass
    unit_ = face / (np.linalg.norm(face, axis=1)[:, None] + 1e-15)
    corner = [[] for _ in v]
    for i, tri in enumerate(t):
        for a in tri:
            corner[a].append(i)
    n = np.array([[sum((face[j] for j in corner[a] if unit_[j] @ unit_[i] > .65), 1e-12 * face[i]) for a in t[i]] for i in np.flatnonzero(k)]).reshape(-1, 3)
    c.add('espejo ext', mat, v[t[k]].reshape(-1, 3), n / (np.linalg.norm(n, axis=1)[:, None] + 1e-15), np.arange(k.sum() * 3).reshape(-1, 3))
ka, kb, kc = E['plane']
c.panel('espejo luna', 'espejo', lambda y, z: np.stack([ka * y + kb * z + kc, y, z], -1), Polygon(E['glass'] / 1e5), step=.02, out=(1, 0, 0), offset=.0025)


# ---- wheel, 225/45 R17: silver, ten blades in five pairs, each pair parallel
def wheel(x0, y0):
    R = .316
    at = (x0, y0, R)
    tyre = [(.2157, -.092), (.223, -.102), (.242, -.1105), (.268, -.1125), (.290, -.108), (.306, -.099), (.3135, -.088)]
    for g in (-.057, -.020, .020, .057):
        tyre += [(R, g - .006), (.309, g - .0035), (.309, g + .0035), (R, g + .006)]
    tyre += [(.3135, .088), (.306, .099), (.290, .108), (.268, .1125), (.242, .1105), (.223, .102), (.2157, .092)]
    c.lathe('rueda', 'llanta', tyre, at, 60, 32, mirror=True)
    c.lathe('rueda', 'rin', [(.2157, -.092), (.209, -.096), (.201, -.05), (.193, .0), (.195, .040), (.203, .062), (.2132, .080)], at, 60, 40, mirror=True)
    prof = curve((0, .068), (.030, .068), (.046, .064), (.080, .070), (.135, .080), (.180, .086), (.204, .088), (.2157, .0965))
    turn = lambda a: np.array([[np.cos(a), np.sin(a)], [-np.sin(a), np.cos(a)]])
    # the line along the middle of a blade, off the axis of its pair
    blade = lambda x: .0270 + (x - .08) * .152
    # each blade is pressed in two planes that meet on that line
    def disc(a, b):
        r, k = np.hypot(a, b), np.arctan2(b, a) * 5 / (2 * np.pi)
        k = (k - np.round(k)) * 2 * np.pi / 5
        off = np.abs(np.abs(r * np.sin(k)) - blade(r * np.cos(k)))
        fade = step((r - .050) / .035) * (1 - step((r - .178) / .022))
        return np.stack([x0 + a, y0 + prof(r) - .0065 * np.clip(off / .018, 0, 1.3) * fade, R + b], -1)
    t = np.linspace(0, 2 * np.pi, 121)[:-1]
    slots, folds = [], []
    rim = lambda h: .2045 * np.array([(np.cos(e), np.sin(e)) for e in np.linspace(-1, 1, 7) * np.arcsin(h / .2045)])
    for i in range(5):
        a = np.pi / 2 + i * 2 * np.pi / 5
        # between the two of a pair, a straight slot
        q = np.r_[[(.084, .0140), (.077, 0), (.084, -.0140)], rim(.0250)]
        slots.append(dict(at=rounded(q @ turn(a), .005), mat=None, wall='rin', deep=.040))
        # between pairs, a wedge that stops at a wheel nut
        q = np.array([(.0935, .0135), (.071, .0045)])
        q = np.r_[q, (q * [1, -1])[::-1], rim(.0575)]
        slots.append(dict(at=rounded(q @ turn(a + np.pi / 5), .004), mat=None, wall='rin', deep=.040))
        for s in (-1, 1):
            folds.append(np.array([(.060, s * blade(.060)), (.192, s * blade(.192))]) @ turn(a))
    c.panel('rueda', 'aluminio', disc, np.c_[np.cos(t), np.sin(t)] * .2157, slots, .009, folds=folds)
    c.lathe('rueda', 'aluminio', [(.2157, .0965), (.2197, .0985), (.2232, .0970), (.2247, .091)], at, 60, 40, mirror=True)
    c.lathe('rueda', 'gris', [(0, .072), (.024, .0715), (.029, .068), (.030, .058)], at, 28, mirror=True)
    c.lathe('rueda', 'cromo', [(.0215, .0716), (.0215, .0730), (.0245, .0730), (.0250, .0712)], at, 28, mirror=True)
    for s in ([(-.98, -.5), (-.98, .5)], [(-.30, .5), (-.86, -.02), (-.24, -.5)], [(0, -.5), (0, .5)], [(.28, -.5), (.62, .5), (.98, -.5)]):
        g = LineString(np.array(s) * [.0135, .011]).buffer(.0012, cap_style='flat')
        c.panel('rueda', 'cromo', lambda a, b: np.stack([x0 + a, y0 + .0728 + 0 * a, R + b], -1), np.array(g.exterior.coords)[:-1], step=.01)
    c.lathe('rueda', 'freno', [(0, -.020), (.140, -.020), (.140, -.034), (.05, -.036)], at, 40, mirror=True)
    c.lathe('rueda', 'chasis', [(.139, -.050), (.186, -.052)], at, 40, mirror=True)
    for i in range(5):
        a = np.pi / 2 + np.pi / 5 + i * 2 * np.pi / 5
        nut = (x0 + .0555 * np.cos(a), y0, R + .0555 * np.sin(a))
        c.lathe('rueda', 'hueco', [(0, .0672), (.0125, .0672), (.0130, .060)], nut, 14, 30, mirror=True)
        c.lathe('rueda', 'cromo', [(0, .0715), (.0062, .0710), (.0085, .066)], nut, 6, 30, mirror=True)


wheel(0, .762)
wheel(BASE, .764)

COLOURS = dict(aviso_amarillo=dict(rgb=(244, 176, 8), rough=.45), aviso_negro=dict(rgb=(16, 16, 17), rough=.5), pintura=dict(rgb=(112, 108, 106), rough=.3), vidrio=dict(rgb=(20, 24, 26), rough=.05, alpha=.5), lente=dict(rgb=(235, 240, 242), rough=.05, alpha=.2),
               negro=dict(rgb=(26, 27, 29), rough=.5), negro_claro=dict(rgb=(66, 67, 70), rough=.5), caucho=dict(rgb=(14, 14, 15), rough=.6), hueco=dict(rgb=(8, 8, 9), rough=.9), cromo=dict(rgb=(208, 210, 213), rough=.15, metal=1),
               aluminio=dict(rgb=(206, 209, 213), rough=.35, metal=.7), gris=dict(rgb=(92, 94, 97), rough=.5), cromo_mate=dict(rgb=(176, 178, 181), rough=.3, metal=.8), manija=dict(rgb=(196, 196, 194), rough=.25, metal=.7), riel=dict(rgb=(190, 192, 194), rough=.35, metal=.7), grafito=dict(rgb=(24, 25, 27), rough=.4),
               faro=dict(rgb=(222, 226, 229), rough=.2, metal=.6), stop=dict(rgb=(176, 14, 20), rough=.2), granate=dict(rgb=(70, 8, 14), rough=.12), direccional=dict(rgb=(222, 106, 14), rough=.2), reversa=dict(rgb=(206, 200, 200), rough=.2),
               espejo=dict(rgb=(190, 200, 206), rough=.04, metal=1), llanta=dict(rgb=(27, 27, 28), rough=.9), rin=dict(rgb=(38, 39, 42), rough=.4, metal=.3), freno=dict(rgb=(110, 108, 106), rough=.5),
               chasis=dict(rgb=(22, 22, 23), rough=.95), escape=dict(rgb=(110, 106, 102), rough=.6, metal=.5))
# recesses that cross the centre line need no wall there
for parts in c.pieces.values():
    for i, (v, n, f, uv) in enumerate(parts):
        parts[i] = v, n, f[~(np.abs(v[f][:, :, 1]) < 2e-3).all(1)], uv
if __name__ == '__main__':
    c.save(sys.argv[1], COLOURS)
    total = c.count()
    print(sum(total.values()), 'triangles')
    b = np.concatenate([p[0] for k, q in c.pieces.items() if k[0] in ('flanco', 'capo', 'spoiler') for p in q])
    print('size', np.ptp(b, axis=0).round(3), 'min', b.min(0).round(3), 'max', b.max(0).round(3))
