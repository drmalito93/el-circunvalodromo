"""Small parts that the Renault 18 and the Leone share, inside and out."""
import numpy as np

from malla import along, arch, rounded, unit

UP = np.array([0, 0, 1.])


def heater(c, back, rows=(.17, .85), count=11, half=.84):
    """Heating lines on the inside of the rear window."""
    s = np.linspace(-half, half, 21)
    for t in np.linspace(*rows, count):
        p = back(np.abs(s), np.full(21, t))
        p[:, 1] = np.abs(p[:, 1]) * np.sign(s)
        c.sheet('desempanador', 'negro', [p + [-.004, 0, -.004], p + [-.0055, 0, -.0022]], (1, 0, 1), False)


def ribs(c, obj, mat, fn, y0, y1, z0, z1, count):
    """Raised lines across a lamp lens."""
    for z in np.linspace(z0, z1, count + 2)[1:-1]:
        y = np.linspace(y0, y1, 6)
        c.sweep(obj, mat, fn(y, np.full(6, z)) + [.0015, 0, 0], [(-.0022, -.0022), (.0022, -.0010), (.0022, .0010), (-.0022, .0022)], caps=False)


def belt(c, side, x, top, floor, sill, buckle):
    """Front seat belt at rest on the middle pillar, and its buckle."""
    z = np.r_[np.linspace(top, sill + .03, 4), np.linspace(sill - .03, floor, 6)]
    deep = np.where(z > sill, .052, .076)
    p = side(np.full(len(z), x), z) - np.c_[0 * z, deep, 0 * z]
    c.sweep('detalle cinturon', 'negro', p, [(-.0010, -.022), (.0010, -.022), (.0010, .022), (-.0010, .022)], up=(1, 0, 0))
    c.box('detalle cinturon', 'negro', p[0] + [0, .004, .012], (.060, .014, .030), .005, cells=1)
    c.box('detalle cinturon', 'cromo', p[0] - [0, .006, -.004], (.052, .003, .008), .001, cells=1)
    c.box('detalle cinturon', 'cromo', p[5] - [0, .004, 0], (.050, .003, .040), .001, cells=1)
    c.box('detalle cinturon', 'negro', p[5] - [0, .005, .030], (.056, .010, .030), .003, cells=1)
    c.box('detalle cinturon', 'negro', p[-1] + [0, .012, .05], (.085, .030, .11), .006, cells=1)
    b = np.array(buckle, float)
    c.rod('detalle cinturon', 'negro', [b - [.02, 0, .14], b], .006, 6)
    c.box('detalle cinturon', 'negro', b + [0, 0, .02], (.038, .020, .065), .005, cells=1)
    c.box('detalle cinturon', 'stop', b + [0, 0, .054], (.026, .012, .004), .001, cells=1)


def grab(c, side, a, b, z, mat, both=True):
    """Padded handle over a door."""
    x = np.array([a, a + .03, (a + b) / 2, b - .03, b])
    p = side(x, np.full(5, z)) - np.c_[0 * x, [.046, .078, .084, .078, .046], [0, .004, .006, .004, 0]]
    if not both:
        p[:, 1] *= -1
    c.sweep('detalle manija', mat, along(p, count=11), rounded([(-.007, -.011), (.007, -.011), (.007, .011), (-.007, .011)], .005), limit=60, mirror=both)
    for e in (p[0], p[-1]):
        c.box('detalle manija', mat, e, (.034, .012, .026), .004, cells=1, mirror=both)


def pin(c, side, x, z):
    p = side(x, z) - [0, .034, 0]
    c.lathe('detalle seguro', 'negro', [(0, .030), (.0045, .029), (.0055, .024), (.0035, .006), (.0065, 0)], p, 8, axis=2, mirror=True)


def speaker(c, at, r, axis, sign=-1, mirror=True):
    """Round grille with raised rings. sign points it into the cabin."""
    q = [(0, .010)]
    for k in np.arange(.012, r - .006, .009):
        q += [(k, .010), (k + .002, .0065), (k + .005, .0065), (k + .007, .010)]
    q += [(r - .004, .012), (r, .008), (r, -.004)]
    c.lathe('detalle parlante', 'negro', [(a, b * sign) for a, b in q], at, 28, 25, mirror=mirror, axis=axis)


def dome(c, at):
    at = np.array(at, float)
    c.box('detalle luz', 'cromo', at, (.062, .135, .012), .004, cells=1, mirror=False)
    c.box('detalle luz', 'reversa', at - [0, 0, .008], (.046, .096, .012), .005, cells=1, mirror=False)
    c.box('detalle luz', 'negro', at + [0, .057, -.007], (.020, .010, .006), .001, cells=1, mirror=False)


def mat(c, x, y, z, long, wide, tone, lines=9):
    """Rubber floor mat with a rim and ribs."""
    c.box('detalle tapete', tone, (x, y, z), (long, wide, .008), .003, cells=1)
    for s in (-1, 1):
        c.box('detalle tapete', tone, (x, y + s * (wide / 2 - .008), z + .005), (long, .012, .008), .002, cells=1)
        c.box('detalle tapete', tone, (x + s * (long / 2 - .008), y, z + .005), (.012, wide, .008), .002, cells=1)
    for q in np.linspace(-.5, .5, lines + 2)[1:-1]:
        c.box('detalle tapete', tone, (x, y + q * wide, z + .005), (long - .06, .007, .005), 0, cells=1)


def key(c, at):
    """Ignition lock with the key and its ring."""
    at = np.array(at, float)
    c.lathe('detalle llave', 'cromo', [(0, .004), (.013, .004), (.015, 0), (.015, -.010)], at, 16, axis=0)
    c.box('detalle llave', 'cromo', at + [.016, 0, 0], (.026, .0022, .009), 0, cells=1, mirror=False)
    c.box('detalle llave', 'negro', at + [.036, 0, 0], (.022, .005, .024), .002, cells=1, mirror=False)
    a = np.linspace(0, 2 * np.pi, 13)
    c.rod('detalle llave', 'cromo', at + np.c_[.045 + 0 * a, .011 * np.sin(a), -.014 + .011 * np.cos(a)], .0009, 4, mirror=False)
    c.box('detalle llave', 'stop', at + [.046, .001, -.046], (.004, .018, .042), .002, cells=1, mirror=False)


def recliner(c, x, y, z, out):
    """Knob and lever at the foot of a front seat back, and the slide bar."""
    c.lathe('detalle silla', 'negro', [(0, .020 * out), (.030, .018 * out), (.034, .006 * out), (.034, -.010 * out)], (x, y, z), 16, 40, mirror=True)
    c.rod('detalle silla', 'negro', [(x, y + .012 * out, z), (x - .09, y + .016 * out, z + .012)], .007, 6)


def well(c, side, x0, zc, a, b, mat_):
    """Trimmed cover over a rear wheel, inside the car, down to the floor."""
    legs = lambda q, z=.31: np.r_[[[q[0, 0], z]], q, [[q[-1, 0], z]]]
    q = legs(arch(x0, zc, a + .022, b + .022, 21))
    p = legs(arch(x0, zc, a + .007, b + .007, 21), .25)
    out = side(q[:, 0], np.maximum(q[:, 1], .30))
    out[:, 1:] = np.c_[out[:, 1] - .012, q[:, 1]]
    mid, low = np.c_[q[:, 0], 0 * q[:, 0] + .575, q[:, 1]], np.c_[p[:, 0], 0 * p[:, 0] + .552, p[:, 1]]
    # a flange behind the door card, so no daylight shows round the edge
    wide = legs(arch(x0, zc, a + .075, b + .060, 21))
    rim = side(wide[:, 0], np.maximum(wide[:, 1], .30))
    rim[:, 1:] = np.c_[rim[:, 1] - .030, wide[:, 1]]
    out[:, 1] -= .018
    c.sheet('forro rueda', 'negro', [rim, out], (0, -1, 0))
    c.sheet('forro rueda', mat_, [out, mid], (0, 0, 1))
    c.sheet('forro rueda', mat_, [mid, low, low * [0, 1, 0] + [x0, 0, .235]], (0, -1, .2))


def nozzles(c, hood, x, y):
    p = hood(np.array([x]), np.array([y]))[0]
    c.box('detalle chorro', 'negro', p + [0, 0, .003], (.022, .014, .010), .003, cells=1)
