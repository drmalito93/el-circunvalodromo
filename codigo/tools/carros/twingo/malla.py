"""A small modelling kit: solids given by distance functions, cut by curves.

A Mesh holds points, unit normals, faces and one kind for each face. `solid`
turns a function that is negative inside into a mesh. `split` cuts the faces of
a mesh along the line where a field changes sign, so panels, windows and
decals get clean edges whatever the size of the faces.
"""
import numpy as np
import shapely
from scipy.interpolate import CubicSpline, PchipInterpolator
from scipy.ndimage import gaussian_filter1d
from skimage.measure import marching_cubes


def curve(*points, soft=0.):
    """A smooth curve through (x, y) points, straight beyond its ends.

    `soft` evens out the bends over that length, so reflections run clean.
    """
    a = np.array(sorted(points), float)
    f = PchipInterpolator(a[:, 0], a[:, 1])
    lo, hi = a[0, 0], a[-1, 0]
    if soft:
        h = soft / 8
        x = np.arange(lo - 5 * soft, hi + 5 * soft + h, h)
        d = f.derivative()
        y = f(np.clip(x, lo, hi)) + np.minimum(x - lo, 0) * d(lo) + np.maximum(x - hi, 0) * d(hi)
        f = CubicSpline(x, gaussian_filter1d(y, 8, mode='nearest'))
        lo, hi = lo - soft, hi + soft
    d = f.derivative()
    slopes = float(d(lo)), float(d(hi))

    def value(x):
        c = np.clip(x, lo, hi)
        return f(c) + np.minimum(x - lo, 0) * slopes[0] + np.maximum(x - hi, 0) * slopes[1]

    def slope(x):
        return d(np.clip(x, lo, hi))
    value.slope = slope
    return value


def smax(a, b, k):
    h = np.maximum(k - abs(a - b), 0) / k
    return np.maximum(a, b) + h * h * k / 4


def smin(a, b, k):
    return -smax(-a, -b, k)


def step(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


class Mesh:
    def __init__(self, P, N, F, K):
        self.P, self.N, self.F = np.asarray(P, float), np.asarray(N, float), np.asarray(F, int)
        self.K = np.full(len(F), K, 'U24') if isinstance(K, str) else np.asarray(K, 'U24')

    def pick(self, mask):
        used, i = np.unique(self.F[mask], return_inverse=True)
        return Mesh(self.P[used], self.N[used], i.reshape(-1, 3), self.K[mask])

    def paint(self, mask, kind):
        """Give a kind to the faces whose three corners lie in the mask."""
        self.K[mask[self.F].all(1)] = kind
        return self

    def flip(self):
        return Mesh(self.P, -self.N, self.F[:, ::-1], self.K)

    def move(self, turn=None, at=(0, 0, 0)):
        R = np.eye(3) if turn is None else turn
        return Mesh(self.P @ R.T + at, self.N @ R.T, self.F, self.K)

    def mirrored(self):
        s = np.array([-1, 1, 1])
        return Mesh(self.P * s, self.N * s, self.F[:, ::-1], self.K)

    def both(self):
        return join(self, self.mirrored())


def join(*meshes):
    meshes = [m for m in meshes if m is not None and len(m.F)]
    start = np.cumsum([0] + [len(m.P) for m in meshes])
    return Mesh(np.concatenate([m.P for m in meshes]), np.concatenate([m.N for m in meshes]),
                np.concatenate([m.F + s for m, s in zip(meshes, start)]), np.concatenate([m.K for m in meshes]))


def turn(axis, angle):
    c, s = np.cos(angle), np.sin(angle)
    return {'x': np.array([[1, 0, 0], [0, c, -s], [0, s, c]]), 'y': np.array([[c, 0, s], [0, 1, 0], [-s, 0, c]]),
            'z': np.array([[c, -s, 0], [s, c, 0], [0, 0, 1]])}[axis]


def gradient(f, P, e=4e-4):
    g = np.empty_like(P)
    for i in range(3):
        d = np.zeros(3)
        d[i] = e
        g[:, i] = (f(P + d) - f(P - d)) / (2 * e)
    return g


def settle(f, P, rounds=3, limit=.004):
    """Pull points on to the surface of a solid."""
    for _ in range(rounds):
        g = gradient(f, P)
        P = P - np.clip(f(P) / np.maximum((g * g).sum(1), .05), -limit, limit)[:, None] * g
    return P


def unit(v):
    return v / np.maximum(np.linalg.norm(v, axis=1, keepdims=True), 1e-12)


def solid(f, low, high, cell, kind='', deep=2e6):
    """Mesh the surface f = 0 inside a box."""
    axes = [np.arange(a - cell, b + 2 * cell, cell) for a, b in zip(low, high)]
    shape = [len(a) for a in axes]
    values = np.empty(shape)
    slab = max(1, int(deep // (shape[1] * shape[2])))
    y, z = np.meshgrid(axes[1], axes[2], indexing='ij')
    for i in range(0, shape[0], slab):
        x = axes[0][i:i + slab]
        p = np.stack([np.repeat(x, y.size), np.tile(y.ravel(), len(x)), np.tile(z.ravel(), len(x))], 1)
        values[i:i + slab] = f(p).reshape(len(x), *y.shape)
    v, t, _, _ = marching_cubes(values, 0, spacing=(cell,) * 3)
    P = settle(f, v + [a[0] for a in axes], limit=cell / 2)
    N = unit(gradient(f, P))
    return tidy(Mesh(P, N, t, kind))


def tidy(m, close=1e-6):
    """Weld equal points, drop flat faces and face them along the normals."""
    _, first, i = np.unique(np.round(m.P / close), axis=0, return_index=True, return_inverse=True)
    F = i.ravel()[m.F]
    P, N = m.P[first], m.N[first]
    G = np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]])
    ok = np.linalg.norm(G, axis=1) > 1e-12
    F, G = F[ok], G[ok]
    back = (G * N[F].sum(1)).sum(1) < 0
    F[back] = F[back][:, ::-1]
    return Mesh(P, N, F, m.K[ok])


def split(m, field, level=0., snap=3e-4, surface=None):
    """Cut the faces along field = level. The field is a function of points."""
    d = field(m.P) - level
    d[abs(d) < snap] = 0
    s = np.sign(d).astype(int)
    t = s[m.F]
    cut = (t.min(1) < 0) & (t.max(1) > 0)
    if not cut.any():
        return m
    F, K, t = m.F[cut], m.K[cut], t[cut]
    # Turn each face so that its odd corner comes first.
    odd = np.where((t == 0).any(1), (t == 0).argmax(1), 0)
    whole = ~(t == 0).any(1)
    total = t.sum(1)
    odd[whole] = (t[whole] == -total[whole, None]).argmax(1)
    F = np.stack([F[np.arange(len(F)), (odd + k) % 3] for k in range(3)], 1)
    edges = np.concatenate([F[whole][:, [0, 1]], F[whole][:, [0, 2]], F[~whole][:, [1, 2]]])
    e, i = np.unique(np.sort(edges, 1), axis=0, return_inverse=True)
    i = i.ravel() + len(m.P)
    w = (d[e[:, 0]] / (d[e[:, 0]] - d[e[:, 1]]))[:, None]
    P, N = m.P[e[:, 0]] * (1 - w) + m.P[e[:, 1]] * w, unit(m.N[e[:, 0]] * (1 - w) + m.N[e[:, 1]] * w)
    if surface is not None:
        P = settle(surface, P, 1, .002)
    n = int(whole.sum())
    a, b, c = F[whole].T
    p, q, r = i[:n], i[n:2 * n], i[2 * n:]
    o, u, v = F[~whole].T
    new = [np.stack(x, 1) for x in ((a, p, q), (p, b, c), (p, c, q), (o, u, r), (o, r, v))]
    kinds = [K[whole]] * 3 + [K[~whole]] * 2
    return Mesh(np.concatenate([m.P, P]), np.concatenate([m.N, N]), np.concatenate([m.F[~cut], *new]), np.concatenate([m.K[~cut], *kinds]))


def outline(points, r=0., closed=True):
    """A polygon with its corners rounded to radius r."""
    g = shapely.Polygon(points) if closed else shapely.LineString(points)
    if r:
        g = g.buffer(-r, 24).buffer(2 * r, 24).buffer(-r, 24)
    return g


def distance(shape, a, b, reach=.12):
    """Signed distance from points (a, b) to a flat shape, negative inside."""
    x0, y0, x1, y1 = shape.bounds
    near = (a > x0 - reach) & (a < x1 + reach) & (b > y0 - reach) & (b < y1 + reach)
    d = np.full(len(a), reach)
    if near.any():
        q = shapely.points(a[near], b[near])
        shapely.prepare(shape)
        edge = shape.boundary if shape.geom_type != 'LineString' else shape
        shapely.prepare(edge)
        v = np.minimum(shapely.distance(q, edge), reach)
        d[near] = np.where(shapely.contains(shape, q), -v, v) if shape.geom_type != 'LineString' else v
    return d


def shade(m, keep=None, limit=.6):
    """Normals from the faces, split where the surface folds. Points in `keep`
    hold the normal they have."""
    G = np.cross(m.P[m.F[:, 1]] - m.P[m.F[:, 0]], m.P[m.F[:, 2]] - m.P[m.F[:, 0]])
    g = unit(G)
    v = m.F.ravel()
    order = np.argsort(v, kind='stable')
    face = np.repeat(np.arange(len(m.F)), 3)
    start = np.r_[0, np.where(np.diff(v[order]))[0] + 1, len(v)]
    C = np.empty((len(v), 3))
    for a, b in zip(start[:-1], start[1:]):
        ids = order[a:b]
        p = v[ids[0]]
        if keep is not None and keep[p]:
            C[ids] = m.N[p]
            continue
        n, w = g[face[ids]], G[face[ids]]
        C[ids] = (n @ n.T > limit) @ w
    C = unit(C)
    corners = np.c_[m.P[v].round(7), C.round(3)]
    _, first, i = np.unique(corners, axis=0, return_index=True, return_inverse=True)
    return Mesh(m.P[v][first], C[first], i.reshape(-1, 3), m.K)


# Distance functions for the solids of the cabin.
def box(p, at, half, r=.01, R=None):
    q = p - np.asarray(at)
    if R is not None:
        q = q @ R
    q = abs(q) - (np.asarray(half) - r)
    return np.linalg.norm(np.maximum(q, 0), axis=1) + np.minimum(q.max(1), 0) - r


def ellipsoid(p, at, half, R=None):
    q = p - np.asarray(at)
    if R is not None:
        q = q @ R
    k = np.linalg.norm(q / half, axis=1)
    return (k - 1) * min(half)


def rod(p, a, b, r, r2=None):
    a, b = np.asarray(a, float), np.asarray(b, float)
    t = np.clip((p - a) @ (b - a) / ((b - a) @ (b - a)), 0, 1)
    return np.linalg.norm(p - a - t[:, None] * (b - a), axis=1) - (r if r2 is None else r + (r2 - r) * t)


def disc(p, at, r, half, axis, soft=.003):
    n = np.asarray(axis, float) / np.linalg.norm(axis)
    q = p - np.asarray(at)
    h = q @ n
    radial = np.linalg.norm(q - h[:, None] * n, axis=1)
    a, b = radial - r + soft, abs(h) - half + soft
    return np.hypot(np.maximum(a, 0), np.maximum(b, 0)) + np.minimum(np.maximum(a, b), 0) - soft


def tube(points, r, sides=8, kind='', ends=True):
    """A round wire through points."""
    p = np.array(points, float)
    r = np.broadcast_to(r, len(p))
    along = unit(np.gradient(p, axis=0))
    side = np.cross(along, [0, 1, 0] if abs(along[:, 1]).max() < .95 else [1, .1, 0])
    side = unit(side)
    up = np.cross(side, along)
    a = np.arange(sides) * 2 * np.pi / sides
    N = (side[:, None] * np.cos(a)[None, :, None] + up[:, None] * np.sin(a)[None, :, None])
    P = p[:, None] + N * r[:, None, None]
    F = []
    for i in range(len(p) - 1):
        for k in range(sides):
            j = (k + 1) % sides
            F += [(i * sides + k, i * sides + j, (i + 1) * sides + j), (i * sides + k, (i + 1) * sides + j, (i + 1) * sides + k)]
    if ends:
        for i in (0, len(p) - 1):
            F += [(i * sides, i * sides + k, i * sides + k + 1) for k in range(1, sides - 1)]
    m = Mesh(P.reshape(-1, 3), N.reshape(-1, 3), F, kind)
    G = np.cross(m.P[m.F[:, 1]] - m.P[m.F[:, 0]], m.P[m.F[:, 2]] - m.P[m.F[:, 0]])
    back = (G * m.N[m.F].sum(1)).sum(1) < 0
    m.F[back] = m.F[back][:, ::-1]
    return m


def spin(profile, sides=64, kind=''):
    """Turn a list of (distance along x, radius) about the x axis."""
    q = np.array(profile, float)
    a = np.arange(sides + 1) * 2 * np.pi / sides
    P = np.stack([np.repeat(q[:, 0], sides + 1), np.outer(q[:, 1], np.sin(a)).ravel(), np.outer(q[:, 1], np.cos(a)).ravel()], 1)
    n = sides + 1
    F = []
    for i in range(len(q) - 1):
        for k in range(sides):
            F += [(i * n + k, (i + 1) * n + k, (i + 1) * n + k + 1), (i * n + k, (i + 1) * n + k + 1, i * n + k + 1)]
    return shade(weld(Mesh(P, np.zeros_like(P), F, kind)))


def weld(m, close=1e-6):
    _, first, i = np.unique(np.round(m.P / close), axis=0, return_index=True, return_inverse=True)
    F = i.ravel()[m.F]
    ok = (F[:, 0] != F[:, 1]) & (F[:, 1] != F[:, 2]) & (F[:, 0] != F[:, 2])
    return Mesh(m.P[first], m.N[first], F[ok], m.K[ok])


def slab(shape, depth, kind='', bevel=0.):
    """A flat shape in the x-y plane, raised by depth along +z."""
    parts = []
    for g in shapely.get_parts(shape):
        tris = shapely.get_parts(shapely.constrained_delaunay_triangles(g))
        T = np.array([np.array(t.exterior.coords)[:3] for t in tris])
        top = np.c_[T.reshape(-1, 2), np.full(len(T) * 3, depth)]
        parts.append(Mesh(top, np.tile([0, 0, 1.], (len(top), 1)), np.arange(len(top)).reshape(-1, 3), kind))
        for ring in [g.exterior, *g.interiors]:
            c = np.array(ring.coords)
            for a, b in zip(c[:-1], c[1:]):
                P = [(*a, 0), (*b, 0), (*b, depth), (*a, depth)]
                e = b - a
                n = np.array([e[1], -e[0], 0]) / max(np.linalg.norm(e), 1e-9)
                mid = shapely.Point((a + b) / 2 + n[:2] * 1e-5)
                if g.contains(mid):
                    n = -n
                parts.append(Mesh(P, np.tile(n, (4, 1)), [(0, 1, 2), (0, 2, 3)], kind))
    m = join(*parts)
    G = np.cross(m.P[m.F[:, 1]] - m.P[m.F[:, 0]], m.P[m.F[:, 2]] - m.P[m.F[:, 0]])
    back = (G * m.N[m.F].sum(1)).sum(1) < 0
    m.F[back] = m.F[back][:, ::-1]
    return m
