"""Small pieces that show from close by. The light car for traffic has none.

They are drawn after the same photos as the rest: louvres, grille bars, tail
pipe and heated glass outside; speakers, seams, switches and mats inside."""
import numpy as np
import shapely
from shapely.geometry import Point
from cabina import SEAT, floorHeight, seat, seatBench, solidBox
from carroceria import onFront, onSide, onTail, rearGlass, slots, vents
from cuerpo import side, skin
from letras import word
from malla import Mesh, box, ellipsoid, gradient, join, outline, rod, shade, slab, smin, solid, spin, split, tube, turn, unit


def bricks(at, half, kind):
    """Many plain boxes at once, twelve faces each."""
    at, half = np.atleast_2d(np.array(at, float)), np.atleast_2d(np.array(half, float))
    P, N, F = [], [], []
    for ax in range(3):
        b, c = (ax + 1) % 3, (ax + 2) % 3
        for s in (-1, 1):
            q = np.zeros((4, 3))
            q[:, ax] = s
            q[:, b], q[:, c] = np.array([-1, 1, 1, -1]) * s, [-1, -1, 1, 1]
            P.append(at[:, None] + q * half[:, None])
            n = np.zeros(3)
            n[ax] = s
            N.append(np.broadcast_to(n, P[-1].shape))
    P, N = np.concatenate(P).reshape(-1, 3), np.concatenate(N).reshape(-1, 3)
    k = np.arange(len(P) // 4)[:, None] * 4
    return Mesh(P, N, np.concatenate([k + [0, 1, 2], k + [0, 2, 3]]), kind)


def cast(f, start, along, reach=1., steps=260):
    """Where rays first meet the solid f."""
    O, D = np.atleast_2d(np.array(start, float)), unit(np.atleast_2d(np.array(along, float)))
    O, D = np.broadcast_arrays(O, D)
    t = np.linspace(0, reach, steps)
    v = f((O[:, None] + D[:, None] * t[None, :, None]).reshape(-1, 3)).reshape(len(O), steps)
    i = np.maximum((v < 0).argmax(1), 1)
    k = np.arange(len(O))
    a, b = v[k, i - 1], v[k, i]
    return O + D * (t[i - 1] + (t[i] - t[i - 1]) * np.clip(a / np.where(a == b, 1, a - b), 0, 1))[:, None]


def lay(shape, f, plane, along, lift, kind, cell=.02):
    """Lay a flat shape on the solid f. `plane` turns (a, b) into the starts of
    rays that travel along one direction."""
    along = np.array(along, float)
    grid = [shapely.box(x, y, x + cell, y + cell) for x in np.arange(shape.bounds[0], shape.bounds[2], cell) for y in np.arange(shape.bounds[1], shape.bounds[3], cell)]
    cells = [g for g in shapely.get_parts(shapely.intersection(np.array(grid), shape)) if g.geom_type == 'Polygon' and g.area > 1e-9]
    flat = join(*[slab(g, 0) for g in cells])
    flat = flat.pick(abs(flat.N[flat.F[:, 0], 2]) > .5)
    _, first, i = np.unique(flat.P.round(6), axis=0, return_index=True, return_inverse=True)
    F = i.ravel()[flat.F]
    P = cast(f, plane(flat.P[first][:, :2]), along) - unit(along[None]) * lift
    G = np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]])
    F[G @ along > 0] = F[G @ along > 0][:, ::-1]
    return shade(Mesh(P, np.zeros_like(P), F, kind))


def ring(shape, wide):
    return shape.buffer(wide / 2).difference(shape.buffer(-wide / 2))


def onTop(x, z):
    return float(cast(skin, (x, 1.4, z), (0, -1, 0), 1.)[0, 1])


def outside():
    """Louvres, grille bars, washers, tail pipe box and the plugs of the bumpers."""
    parts = []
    at, half = [], []
    for g in shapely.get_parts(slots):
        x0, y0, x1, y1 = g.bounds
        for x in np.arange(-.3, .301, .0375):
            cut = g.intersection(shapely.LineString([(x, y0 - 1), (x, y1 + 1)]))
            if x0 < x < x1 and cut.length > .02:
                a, b = cut.bounds[1], cut.bounds[3]
                at.append((x, (a + b) / 2, onFront(x, (a + b) / 2) + .020))
                half.append((.0022, (b - a) / 2 + .001, .010))
        # One blade along the middle of each opening.
        y = (y0 + y1) / 2
        xs = np.linspace(x0 + .03, x1 - .03, 15)
        for a, b in zip(xs[:-1], xs[1:]):
            at.append(((a + b) / 2, y, onFront((a + b) / 2, y) + .017))
            half.append(((b - a) / 2 + .001, .0022, .009))
    parts.append(bricks(at, half, 'rejilla'))
    for g in shapely.get_parts(vents):
        x0, z0, x1, z1 = g.bounds
        x = (x0 + x1) / 2
        for z in np.arange(z0 + .016, z1 - .006, .0165):
            R = turn('x', -.75)
            parts.append(bricks((0, 0, 0), (.034, .0014, .009), 'rejilla').move(R, (x, onTop(x, z) - .007, z)))
    for s in (-1, 1):
        x, y = s * .215, .925
        n = np.array([x, y, onFront(x, y)])
        parts.append(solid(lambda p: ellipsoid(p, n, (.010, .008, .013)), n - .02, n + .02, .004, 'negro'))
        for z, y in ((1.525, .552), (-1.50, .533)):
            p = np.array([onSide(z, y, s), y, z])
            e = np.array([[p[0] - onSide(z + .01, y, s), 0, .01]])
            yaw = np.arctan2(e[0, 0], .01)
            parts.append(spin([(-.004, .0085), (.0012, .0080), (.0018, .0065), (.0002, .005), (.0002, 0)], 18, 'negro').move(turn('y', yaw if s > 0 else np.pi + yaw), p))
    # Handle of the tailgate, between the plate and the bumper.
    z = onTail(0, .612)
    parts.append(solid(lambda p: box(p, (0, .611, z), (.060, .010, .016), .008), (-.07, .59, z - .03), (.07, .635, z + .03), .005, 'cromo'))
    # Silencer across the tail, its pipe and the straps.
    parts.append(solid(lambda p: smin(rod(p, (-.18, .262, 1.38), (.30, .262, 1.38), .062), rod(p, (.30, .255, 1.38), (.36, .245, 1.47), .022), .02), (-.26, .18, 1.28), (.40, .34, 1.50), .014, 'metal'))
    parts.append(tube([(-.18, .25, 1.36), (-.10, .235, 1.0), (0, .225, .4), (0, .225, -.8)], .021, 10, 'metal'))
    return join(*parts)


def heater():
    """The wires in the rear window."""
    x0, y0, x1, y1 = rearGlass.bounds
    out = []
    lines = [(y, .0009) for y in np.linspace(y0 + .045, y1 - .045, 12)]
    for y, wide in lines:
        cut = rearGlass.buffer(-.035).intersection(shapely.LineString([(-1, y), (1, y)]))
        a, b = cut.bounds[0], cut.bounds[2]
        xs = np.linspace(a, b, 13)
        P = np.array([(x, y + s * wide, onTail(x, y + s * wide) - .0065) for x in xs for s in (-1, 1)])
        F = [f for i in range(12) for f in ((2 * i, 2 * i + 2, 2 * i + 1), (2 * i + 1, 2 * i + 2, 2 * i + 3))]
        out.append(shade(Mesh(P, np.zeros_like(P), F, 'resistencia')))
    return join(*out)


def panel(y, z, s, off):
    """A point on the door trim, and the turn that faces a part into the cabin."""
    p = np.array([[onSide(z, y, s), y, z]])
    n = -unit(gradient(skin, p))[0]
    up = np.array([0, 1., 0]) - n * n[1]
    up /= np.linalg.norm(up)
    return p[0] + n * (.030 + off), np.stack([n, up, np.cross(n, up)], 1)


def doorDetails():
    parts = []
    for s in (-1, 1):
        wall = lambda y, z: s * (float(side(np.array([y]), np.array([z]))[0]) - .030)
        # Ring and pierced cover of the big speaker, facing into the cabin.
        at, face = panel(.50, -.655, s, .031)
        parts.append(spin([(-.012, .100), (.006, .099), (.012, .094), (.012, .088), (.006, .084)], 44, 'puerta').move(face, at))
        parts.append(spin([(.006, .085), (.010, .060), (.012, .030), (.0125, 0)], 36, 'oscuro').move(face, at))
        dots = [(a, b + (i % 2) * .0055) for i, a in enumerate(np.arange(-.077, .078, .0105)) for b in np.arange(-.077, .078, .011) if np.hypot(a, b + (i % 2) * .0055) < .077]
        r = np.hypot(*np.array(dots).T)
        high = np.interp(r, [0, .030, .060, .085], [.0125, .012, .010, .006]) + .0006
        t = np.arange(6) * np.pi / 3
        V = np.array([[(h, a + .0028 * np.cos(q), b + .0028 * np.sin(q)) for q in t] for (a, b), h in zip(dots, high)]).reshape(-1, 3)
        k = np.arange(len(dots))[:, None] * 6
        parts.append(Mesh(V, np.tile([1., 0, 0], (len(V), 1)), np.concatenate([k + [0, i, i + 1] for i in range(1, 5)]), 'boca').move(face, at))
        # Arm rest: a long pad that rises to the front and holds the switches.
        x = lambda z, y=.69: wall(y, z) - s * .028
        a, b, c = np.array([x(-.38) - s * .010, .712, -.38]), np.array([x(-.06) - s * .026, .700, -.06]), np.array([x(.20) - s * .014, .690, .20])
        flat = lambda p: p * [1, 1.0, 1]
        rest = lambda p: np.maximum(smin(rod(flat(p), a, b, .026, .034), rod(flat(p), b, c, .034, .026), .02), p[:, 1] - .722)
        low, high = np.minimum(a, np.minimum(b, c)) - .05, np.maximum(a, np.maximum(b, c)) + .05
        parts.append(solid(rest, low, high, .009, 'puerta'))
        tops = [(-.24, .017, .038)] if s > 0 else [(-.24, .017, .044)]
        for z, w, l in tops:
            xx = np.interp(z, [a[2], b[2]], [a[0], b[0]])
            parts.append(solidBox((xx, .7225, z), (w, .003, l), 'boca', .002))
            for k in ((0,) if s > 0 else (-1, 1)):
                parts.append(solidBox((xx, .7275, z + k * .020), (.009, .004, .014), 'oscuro', .002, turn('x', .14)))
        # Oval cup with the lever that opens the door.
        at, face = panel(.742, -.485, s, .0295)
        t = np.arange(33) * 2 * np.pi / 32
        parts.append(tube(np.c_[np.zeros(33), .024 * np.sin(t), .046 * np.cos(t)], .0045, 8, 'oscuro', ends=False).move(face, at))
        parts.append(Mesh(np.r_[[[.001, 0, 0]], np.c_[np.full(33, .001), .024 * np.sin(t), .046 * np.cos(t)]], np.tile([1., 0, 0], (34, 1)), [(0, 1 + i, 2 + i) for i in range(32)], 'boca').move(face, at))
        parts.append(solidBox((.007, 0, .006), (.003, .013, .030), 'moldura', .003).move(face, at))
        # Lock pin on the sill.
        parts.append(tube([(wall(.93, .30) - s * .004, .905, .28), (wall(.95, .30) - s * .010, .955, .28)], [.0045, .0055], 8, 'boca'))
        # Grab handle over the door.
        if s > 0:
            h = [(s * (x_ - .010), y_, z_) for x_, y_, z_ in ((.525, 1.262, -.02), (.505, 1.235, .01), (.500, 1.230, .08), (.505, 1.232, .15), (.525, 1.262, .18))]
            parts.append(tube(h, .0085, 10, 'techo'))
    return join(*parts)


def stitches():
    """Seams of the seats, laid on the cloth as a thin cord."""
    parts = []
    centre = np.array([0, .74, .02])
    a = np.linspace(np.radians(-122), np.radians(28), 46)
    for x in (SEAT - .148, SEAT + .148):
        P = cast(seat, [(x, *centre[1:])] * len(a), np.c_[np.zeros(len(a)), np.sin(a), np.cos(a)], .8)
        parts.append(tube(P, .0026, 5, 'costura'))
    # Curved seams across the cushion and the back.
    t = np.linspace(-.105, .105, 15)
    P = cast(seat, np.c_[SEAT + t, np.full(15, .74), -.075 + 2.2 * t * t], (0, -1, 0), .6)
    parts.append(tube(P, .0022, 5, 'costura'))
    P = cast(seat, np.c_[SEAT + t, .80 - 2.2 * t * t, np.full(15, .0)], (0, 0, 1), .6)
    parts.append(tube(P, .0022, 5, 'costura'))
    # Knob that leans the back, and the bar that slides the seat.
    parts.append(spin([(0, .034), (.016, .032), (.021, .026), (.021, 0)], 24, 'oscuro').move(None, (SEAT + .235, .415, .20)))
    parts.append(spin([(0, .034), (.016, .032), (.021, .026), (.021, 0)], 24, 'oscuro').move(turn('y', np.pi), (SEAT - .235, .415, .20)))
    parts.append(tube([(SEAT - .13, .335, -.20), (SEAT - .12, .325, -.285), (SEAT + .12, .325, -.285), (SEAT + .13, .335, -.20)], .007, 8, 'boca'))
    front = join(*parts).both()
    more = []
    for x in (-.48, -.10, .10, .48):
        O = np.array([x, .80, .82])
        q = np.linspace(np.radians(-118), np.radians(18), 34)
        more.append(tube(cast(seatBench, [O] * 34, np.c_[np.zeros(34), np.sin(q), np.cos(q)], .8), .0026, 5, 'costura'))
    return join(front, *more)


def mats():
    """Four loose mats with a bound edge. Those of the Xbox car carry its name."""
    parts = []
    flat = lambda q, up: np.c_[q[:, 0], floorHeight(q[:, 0], q[:, 1]) + up, q[:, 1]]

    def cover(shape, up, kind, cell):
        grid = [shapely.box(x, z, x + cell, z + cell) for x in np.arange(shape.bounds[0], shape.bounds[2], cell) for z in np.arange(shape.bounds[1], shape.bounds[3], cell)]
        cells = [g for g in shapely.get_parts(shapely.intersection(np.array(grid), shape)) if g.geom_type == 'Polygon' and g.area > 1e-9]
        m = join(*[slab(g, 0) for g in cells])
        m = m.pick(abs(m.N[m.F[:, 0], 2]) > .5)
        P, F = flat(m.P[:, :2], up), m.F.copy()
        G = np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]])
        F[G[:, 1] < 0] = F[G[:, 1] < 0][:, ::-1]
        return shade(Mesh(P, np.zeros_like(P), F, kind))
    for s in (-1, 1):
        fore = outline([(s * a, b) for a, b in ((.150, -.27), (.150, -.86), (.55, -.86), (.585, -.60), (.585, -.27))], .035)
        aft = outline([(s * a, b) for a, b in ((.150, .22), (.150, .50), (.56, .50), (.56, .22))], .03)
        for g in (fore, aft):
            parts.append(cover(g, .012, 'alfombra', .06))
            c = np.array(shapely.segmentize(g.exterior.simplify(.001), .05).coords)
            parts.append(tube(flat(c, .0125), .0055, 6, 'ribete', ends=False))
        for text, at, kind in (('XBOX', -.052, 'xboxverde'), ('360', .062, 'xboxgris')):
            w = shapely.transform(word(text, .036, .13), lambda q: np.c_[q[:, 0] + s * .365 + at, -.44 - q[:, 1]])
            parts.append(cover(w, .0145, kind, .05))
    return join(*parts)


def trim():
    """Lamp and seams of the roof, and the rubber of the pedals."""
    parts = [solidBox((0, 1.372, -.12), (.050, .008, .030), 'techo', .005), solidBox((0, 1.363, -.12), (.036, .004, .021), 'claro', .003)]
    for x in (-.47, -.36, -.25):
        R = turn('x', .5)
        at = np.array([x, .365, -.748])
        for k in (-1.5, -.5, .5, 1.5):
            parts.append(bricks((0, 0, 0), (.024, .0022, .0018), 'oscuro').move(R, at + R @ [0, k * .0105, .0082]))
    # Coat hooks and the seams of the sun visors.
    for s in (-1, 1):
        parts.append(tube([(s * .158, 1.322, -.312), (s * .412, 1.322, -.312)], .0045, 6, 'techo'))
    return join(*parts)
