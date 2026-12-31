"""Small modelling kit for the cars that we draw ourselves.

Axes while modelling: x runs back from the front axle, y to the driver's left,
z up from the road, in metres. A body panel is a surface given by a function of
two coordinates, cut by flat outlines in those coordinates, so windows, arches
and door gaps keep crisp edges and the shading comes from the true surface.
"""
import json
import struct

import bpy  # noqa: F401  (brings mathutils)
import numpy as np
from scipy.spatial import cKDTree
import shapely
from mathutils.geometry import delaunay_2d_cdt
from scipy.interpolate import PchipInterpolator
from shapely.geometry import LineString, Polygon
from shapely.ops import unary_union


def curve(*points):
    """Smooth curve through (x, value) pairs that never overshoots."""
    x, y = np.array(points, float).T
    f = PchipInterpolator(x, y, extrapolate=False)
    d0, d1 = f.derivative()(x[0]), f.derivative()(x[-1])

    def g(t):
        t = np.asarray(t, float)
        return np.where(t < x[0], y[0] + (t - x[0]) * d0, np.where(t > x[-1], y[-1] + (t - x[-1]) * d1, f(np.clip(t, x[0], x[-1]))))
    return g


def unit(v):
    return v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-12)


def along(points, step=None, count=None):
    """Points at even spacing along a polyline."""
    p = np.array(points, float)
    s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))]
    n = count or max(2, int(np.ceil(s[-1] / step)) + 1)
    t = np.linspace(0, s[-1], n)
    return np.stack([np.interp(t, s, p[:, i]) for i in range(p.shape[1])], 1)


def spline(points, step):
    """Smooth line through the points, at even spacing."""
    p = np.array(points, float)
    s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))]
    t = np.linspace(0, s[-1], 40 * len(p))
    return along(np.stack([PchipInterpolator(s, p[:, i])(t) for i in range(p.shape[1])], 1), step)


def rounded(points, r):
    """Closed outline with rounded corners. r is one radius or one per corner."""
    p = np.array(points, float)
    r = np.broadcast_to(r, len(p))
    out = []
    for i, c in enumerate(p):
        a, b = p[i - 1] - c, p[(i + 1) % len(p)] - c
        la, lb = np.linalg.norm(a), np.linalg.norm(b)
        d = min(r[i], la * .49, lb * .49)
        if d <= 1e-6:
            out.append(c)
            continue
        for t in np.linspace(0, 1, 7):
            out.append((1 - t) ** 2 * (c + a / la * d) + 2 * t * (1 - t) * c + t * t * (c + b / lb * d))
    return np.array(out)


def line(points, width):
    """A line of a given width, as an outline. It draws door gaps and trim."""
    return LineString(points).buffer(width / 2, cap_style='flat', join_style='round')


def soften(v, f, limit=40):
    """Split corners sharper than the limit, share the normal at the others."""
    t = v[f]
    g = np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0])
    size = np.linalg.norm(g, axis=1)
    keep = size > 1e-12
    t, g, size = t[keep], g[keep], size[keep]
    e = [unit(t[:, (i + 1) % 3] - t[:, i]) for i in range(3)]
    angle = np.stack([np.arccos(np.clip(-(e[i] * e[i - 1]).sum(1), -1, 1)) for i in range(3)], 1).ravel()
    u = g / size[:, None]
    _, w = np.unique(t.reshape(-1, 3).round(5), axis=0, return_inverse=True)
    w = w.ravel()
    order = np.argsort(w, kind='stable')
    start = np.r_[0, np.where(np.diff(w[order]))[0] + 1, len(w)]
    n = np.repeat(u, 3, 0)
    result = n.copy()
    c = np.cos(np.radians(limit))
    for a, b in zip(start[:-1], start[1:]):
        i = order[a:b]
        near = (n[i] @ n[i].T > c) * angle[i]
        result[i] = near @ n[i]
    return t.reshape(-1, 3), unit(result), np.arange(len(t) * 3).reshape(-1, 3)


def arch(x0, zc, a, b, n=25, squash=2.2):
    """Half ellipse over a wheel, a little squarer than a circle."""
    t = np.linspace(np.pi, 0, n)
    return np.c_[x0 + a * np.sign(np.cos(t)) * np.abs(np.cos(t)) ** (2 / squash), zc + b * np.sin(t) ** (2 / squash)]


class Car:
    def __init__(self):
        self.pieces = {}

    def add(self, obj, mat, v, n, f, mirror=True, uv=None):
        v, n, f = np.asarray(v, float), np.asarray(n, float), np.asarray(f, int)
        if not len(f):
            return
        uv = np.zeros((len(v), 2)) if uv is None else uv
        store = self.pieces.setdefault((obj, mat), [])
        store.append((v, n, f, uv))
        if mirror:
            store.append((v * [1, -1, 1], n * [1, -1, 1], f[:, ::-1], uv))

    def solid(self, obj, mat, v, f, limit=40, mirror=True):
        self.add(obj, mat, *soften(np.asarray(v, float), np.asarray(f, int), limit), mirror)

    def panel(self, obj, mat, fn, outline, cuts=(), step=.05, out=(0, 1, 0), mirror=True, offset=0, folds=(), seam=False, fine=None):
        """Surface fn(u, v) inside the outline. Each cut is a dict with
        'at' (outline), 'mat' (None leaves a hole), 'depth', 'wall' and 'open'.
        The mesh follows each line in folds, so that a pressed line stays sharp.
        More points go where fine says, a list of (u, v), as along a crease.
        With seam, no wall is drawn on the line u = 0, where the mirrored half begins."""
        whole = outline if hasattr(outline, 'geom_type') else Polygon(outline).buffer(0)
        regions, taken = [], None
        for c in reversed(list(cuts)):
            g = (c['at'] if hasattr(c['at'], 'geom_type') else Polygon(c['at'])).buffer(0).intersection(whole)
            free = g if taken is None else g.difference(taken)
            taken = g if taken is None else taken.union(g)
            if free.area > 1e-8:
                regions.append((free, c))
        rest = whole if taken is None else whole.difference(taken)
        regions.append((rest, dict(mat=mat)))
        net = unary_union([shapely.segmentize(r.boundary, step) for r, _ in regions]
                          + [shapely.segmentize(LineString(q).intersection(whole), step) for q in folds])
        lines = [net] if net.geom_type == 'LineString' else [g for g in net.geoms if g.length > 0]
        pts, ids, edges = [], {}, []
        for g in lines:
            k = []
            for q in np.array(g.coords):
                key = tuple(q.round(5))
                if key not in ids:
                    ids[key] = len(pts)
                    pts.append(key)
                k.append(ids[key])
            edges += [(a, b) for a, b in zip(k[:-1], k[1:]) if a != b]
        x0, y0, x1, y1 = whole.bounds
        gx, gy = np.meshgrid(np.arange(x0 + step / 2, x1, step), np.arange(y0 + step / 2, y1, step))
        gx[::2] += step / 4
        gx[1::2] -= step / 4
        g = np.c_[gx.ravel(), gy.ravel()]
        q = shapely.points(g)
        g = g[shapely.contains_xy(whole, g[:, 0], g[:, 1]) & (shapely.distance(q, net) > .4 * step)]
        if fine is not None:
            f = np.asarray(fine, float)
            f = f[shapely.contains_xy(whole, f[:, 0], f[:, 1]) & (shapely.distance(shapely.points(f), net) > .12 * step)]
            g = np.r_[g[cKDTree(f).query(g)[0] > .5 * step], f]
        pts += [tuple(a) for a in g]
        uv, _, tri, *_ = delaunay_2d_cdt(pts, edges, [], 0, 1e-6)
        uv = np.array([tuple(a) for a in uv])
        tri = np.array(tri)
        c = uv[tri].mean(1)
        which = np.full(len(tri), -1)
        for i, (r, _) in enumerate(regions):
            which[shapely.contains_xy(r, c[:, 0], c[:, 1])] = i
        p, n = self.frame(fn, uv, out)
        p = p + n * offset
        a = np.cross(p[tri[:, 1]] - p[tri[:, 0]], p[tri[:, 2]] - p[tri[:, 0]])
        back = (a * n[tri].mean(1)).sum(1) < 0
        tri[back] = tri[back][:, ::-1]
        depth = np.array([r[1].get('depth', 0) if r[1]['mat'] else 0 for r in regions] + [0])
        # how far each region goes in, holes included: a step between two of
        # them is one wall, drawn by the deeper side
        floor = np.array([r[1].get('depth', 0) if r[1]['mat'] else 9 for r in regions] + [0])
        owner = {}
        for i, t in enumerate(tri):
            for j in range(3):
                owner[t[j], t[(j + 1) % 3]] = i
        for i, (r, cut) in enumerate(regions):
            mine = tri[which == i]
            d = depth[i]
            if cut['mat'] and len(mine):
                used, back = np.unique(mine, return_inverse=True)
                self.add(cut.get('obj', obj), cut['mat'], p[used] - n[used] * d, n[used], back.reshape(-1, 3), mirror)
            wall = cut.get('wall')
            if not wall:
                continue
            deep = d or cut.get('deep', .02)
            quads, start = [], []
            for t in mine:
                for j in range(3):
                    e = t[j], t[(j + 1) % 3]
                    o = owner.get((e[1], e[0]))
                    if o is not None and which[o] == i:
                        continue
                    # `open` is the u of the plane of symmetry: a recess that crosses it has no wall there
                    if o is None and cut.get('open') is not None and max(abs(uv[e[0]][0] - cut['open']), abs(uv[e[1]][0] - cut['open'])) < 1e-6:
                        continue
                    if seam and o is None and abs(uv[list(e), 0]).max() < 1e-6:
                        continue
                    f0 = 0 if o is None else floor[which[o]]
                    if f0 > 0 and f0 >= floor[i]:
                        continue
                    quads.append(e)
                    start.append(max(f0, 0))
            if quads:
                e, top = np.array(quads), np.array(start)[:, None]
                v = np.stack([p[e[:, 0]] - n[e[:, 0]] * top, p[e[:, 1]] - n[e[:, 1]] * top, p[e[:, 1]] - n[e[:, 1]] * deep, p[e[:, 0]] - n[e[:, 0]] * deep], 1).reshape(-1, 3)
                k = np.arange(len(e))[:, None] * 4
                # a recess shows its walls from within, a raised piece from outside
                faces = np.r_[k + [0, 1, 2], k + [0, 2, 3]] if d or not cut['mat'] else np.r_[k + [0, 2, 1], k + [0, 3, 2]]
                self.solid(cut.get('obj', obj), wall, v, faces, 50, mirror)
        return regions

    @staticmethod
    def frame(fn, uv, out):
        h = 2e-4
        u, v = np.asarray(uv, float).T
        n = unit(np.cross(fn(u + h, v) - fn(u - h, v), fn(u, v + h) - fn(u, v - h)))
        if (n @ np.array(out, float)).mean() < 0:
            n = -n
        return fn(u, v), n

    def blend(self, obj, mat, a, na, b, nb, rows=6, pull=1., mirror=True, bands=()):
        """Rounded joint between two edges that leaves each one on its tangent."""
        chord = b - a
        size = np.linalg.norm(chord, axis=1, keepdims=True)
        ta = unit(chord - na * (chord * na).sum(1, keepdims=True)) * size * pull
        tb = unit(chord - nb * (chord * nb).sum(1, keepdims=True)) * size * pull
        t = np.linspace(0, 1, rows + 1)[:, None, None]
        p = (2 * t ** 3 - 3 * t ** 2 + 1) * a + (t ** 3 - 2 * t ** 2 + t) * ta + (3 * t ** 2 - 2 * t ** 3) * b + (t ** 3 - t ** 2) * tb
        self.sheet(obj, mat, p, na.mean(0) + nb.mean(0), mirror, (na, nb))
        return p

    def sheet(self, obj, mat, p, out=None, mirror=True, ends=None, closed=False):
        """A grid of points, rows by columns, as one smooth surface."""
        p = np.asarray(p, float)
        r, c = p.shape[:2]
        du = np.gradient(p, axis=1) if not closed else (np.roll(p, -1, 1) - np.roll(p, 1, 1))
        dv = np.gradient(p, axis=0) if r > 2 else np.repeat((p[-1:] - p[:1]), r, 0)
        n = unit(np.cross(du, dv))
        i = np.arange(r * c).reshape(r, c)
        j = np.roll(i, -1, 1) if closed else i[:, 1:]
        i = i if closed else i[:, :-1]
        A, B, C, D = i[:-1].ravel(), j[:-1].ravel(), j[1:].ravel(), i[1:].ravel()
        f = np.r_[np.c_[A, B, C], np.c_[A, C, D]]
        if out is not None and (n.reshape(-1, 3) @ np.asarray(out, float)).mean() < 0:
            n, f = -n, f[:, ::-1]
        if ends:
            n[0], n[-1] = ends
        v = p.reshape(-1, 3)
        q = v[f]
        self.add(obj, mat, v, n.reshape(-1, 3), f[np.linalg.norm(np.cross(q[:, 1] - q[:, 0], q[:, 2] - q[:, 0]), axis=1) > 1e-10], mirror)

    def sweep(self, obj, mat, path, profile, up=(0, 0, 1), limit=40, mirror=True, caps=True, scale=None):
        """Carry a closed outline along a path. Outline: (sideways, upwards)."""
        path, q = np.asarray(path, float), np.asarray(profile, float)
        t = unit(np.gradient(path, axis=0))
        side = unit(np.cross(t, np.broadcast_to(np.array(up, float), t.shape)))
        top = np.cross(side, t)
        k = np.ones(len(path)) if scale is None else np.asarray(scale)
        v = path[:, None] + (q[None, :, :1] * side[:, None] + q[None, :, 1:] * top[:, None]) * k[:, None, None]
        m, c = v.shape[:2]
        i = np.arange(m * c).reshape(m, c)
        j = np.roll(i, -1, 1)
        A, B, C, D = i[:-1].ravel(), j[:-1].ravel(), j[1:].ravel(), i[1:].ravel()
        f = [np.c_[A, B, C], np.c_[A, C, D]]
        if caps:
            _, _, tri, *_ = delaunay_2d_cdt([tuple(a) for a in q], [], [list(range(c))], 1, 1e-7)
            tri = np.array([a for a in tri if max(a) < c])
            f += [tri, tri[:, ::-1] + (m - 1) * c]
        f = np.concatenate(f)
        v = v.reshape(-1, 3)
        w = v[f]
        volume = np.einsum('ij,ij->i', w[:, 0] - v.mean(0), np.cross(w[:, 1] - v.mean(0), w[:, 2] - v.mean(0))).sum()
        self.solid(obj, mat, v, f if volume > 0 else f[:, ::-1], limit, mirror)

    def corner(self, obj, mat, ab, cb, ac, out, mirror=True):
        """Fill the gap where three blends meet. Curves run a-b, c-b and a-c."""
        ring = np.concatenate([ab[:-1], cb[::-1][:-1], ac[::-1][:-1]])
        middle = (4 * sum(q[len(q) // 2] if len(q) % 2 else (q[len(q) // 2 - 1] + q[len(q) // 2]) / 2 for q in (ab, cb, ac)) - ab[0] - ab[-1] - cb[0]) / 9
        n, k = len(ring), 4
        rows = np.stack([ring + (middle - ring) * t for t in np.linspace(0, 1, k)[:-1]])
        # bow the inner rings so the corner stays round
        v = np.r_[rows.reshape(-1, 3), [middle]]
        i = np.arange(n)
        j = np.roll(i, -1)
        f = [np.r_[np.c_[i + r * n, j + r * n, j + (r + 1) * n], np.c_[i + r * n, j + (r + 1) * n, i + (r + 1) * n]] for r in range(k - 2)]
        f.append(np.c_[i + (k - 2) * n, j + (k - 2) * n, np.full(n, len(v) - 1)])
        f = np.concatenate(f)
        w = v[f]
        if np.cross(w[:, 1] - w[:, 0], w[:, 2] - w[:, 0]).sum(0) @ np.array(out, float) < 0:
            f = f[:, ::-1]
        self.solid(obj, mat, v, f, 80, mirror)

    def pane(self, name, f, out, rim=(.045, .06), trim='negro'):
        """Windscreen or rear window with its rubber. Returns its four edges."""
        s, t = np.linspace(0, 1, 26), np.linspace(0, 1, 30)
        a, b = rim
        o = np.array(out, float)
        self.panel(name, trim, f, [(0, 0), (1, 0), (1, 1), (0, 1)], [dict(at=rounded([(-.2, b), (1 - a, b), (1 - a - .005, 1 - b + .005), (-.2, 1 - b + .005)], [0, .05, .05, 0]), mat=None)], .05, out=o)
        self.panel(name, 'vidrio', f, rounded([(0, b - .01), (1.01 - a, b - .01), (1.005 - a, 1.015 - b), (0, 1.015 - b)], [0, .05, .05, 0]), step=.09, out=o, offset=-.002)
        return dict(low=np.c_[s, 0 * s], high=np.c_[s, 0 * s + 1], edge=np.c_[0 * t + 1, t])

    def letters(self, obj, mat, text, centre, height, right, up, deep=.003, stretch=1., bold=.02):
        """Raised lettering, from the font that comes with Blender."""
        curve_ = bpy.data.curves.new('t', 'FONT')
        curve_.body, curve_.align_x, curve_.align_y, curve_.size = text, 'CENTER', 'CENTER', height * 1.4
        curve_.extrude, curve_.resolution_u, curve_.offset = deep / 2, 2, height * bold
        o = bpy.data.objects.new('t', curve_)
        bpy.context.scene.collection.objects.link(o)
        m = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh()
        m.calc_loop_triangles()
        v = np.array([tuple(q.co) for q in m.vertices])
        f = np.array([tuple(q.vertices) for q in m.loop_triangles])
        bpy.data.objects.remove(o)
        right, up = unit(np.array(right, float)), unit(np.array(up, float))
        out = -np.cross(right, up)
        v = np.array(centre, float) + v[:, :1] * right * stretch + v[:, 1:2] * up + (v[:, 2:] + deep / 2) * out
        self.solid(obj, mat, v, f, 30, False)

    def rod(self, obj, mat, path, r, sides=10, mirror=True):
        a = np.linspace(0, 2 * np.pi, sides, endpoint=False)
        self.sweep(obj, mat, path, np.c_[np.cos(a), np.sin(a)] * r, up=(.013, .021, 1), limit=60, mirror=mirror)

    def box(self, obj, mat, centre, size, r=.01, turn=None, cells=2, mirror=True, shape=None):
        """Box with rounded edges. shape can bend its points afterwards."""
        half = np.array(size, float) / 2
        cells = np.broadcast_to(cells, 3)
        r = min(r, *(half * .999))
        s = np.linspace(0, 1, 5 if r > .03 else 3) if r > 0 else np.r_[0]
        vs, fs, at = [], [], 0
        for ax in range(3):
            u, w = (ax + 1) % 3, (ax + 2) % 3

            def ticks(h, m):
                e = h - r + r * np.sin(s * np.pi / 2)
                return np.unique(np.r_[-e, np.linspace(-(h - r), h - r, m + 1), e].round(7))
            a, b = np.meshgrid(ticks(half[u], cells[u]), ticks(half[w], cells[w]), indexing='ij')
            for sign in (-1, 1):
                q = np.zeros(a.shape + (3,))
                q[..., u], q[..., w], q[..., ax] = a, b, sign * half[ax]
                core = np.clip(q, -(half - r), half - r)
                q = core + unit(q - core) * r
                m, c = a.shape
                i = np.arange(m * c).reshape(m, c) + at
                A, B, C, D = i[:-1, :-1].ravel(), i[1:, :-1].ravel(), i[1:, 1:].ravel(), i[:-1, 1:].ravel()
                f = np.r_[np.c_[A, B, C], np.c_[A, C, D]]
                fs.append(f if sign > 0 else f[:, ::-1])
                vs.append(q.reshape(-1, 3))
                at += m * c
        v = np.concatenate(vs)
        if shape:
            v = shape(v)
        if turn is not None:
            v = v @ np.asarray(turn).T
        self.solid(obj, mat, v + np.array(centre, float), np.concatenate(fs), 50, mirror)

    def lathe(self, obj, mat, profile, centre=(0, 0, 0), sides=48, limit=35, mirror=False, axis=1, span=(0, 2 * np.pi)):
        """Turn (radius, along) pairs around the y axis."""
        q = np.asarray(profile, float)
        whole = abs(span[1] - span[0] - 2 * np.pi) < 1e-6
        a = np.linspace(*span, sides, endpoint=not whole)
        v = np.stack([np.cos(a)[:, None] * q[:, 0], np.broadcast_to(q[:, 1], (sides, len(q))), np.sin(a)[:, None] * q[:, 0]], 2)
        if axis == 0:
            v = v[..., [1, 0, 2]]
        if axis == 2:
            v = v[..., [0, 2, 1]]
        i = np.arange(sides * len(q)).reshape(sides, len(q))
        j = np.roll(i, -1, 0) if whole else i[1:]
        i = i if whole else i[:-1]
        A, B, C, D = i[:, :-1].ravel(), i[:, 1:].ravel(), j[:, 1:].ravel(), j[:, :-1].ravel()
        f = np.r_[np.c_[A, B, C], np.c_[A, C, D]]
        if axis != 1:
            f = f[:, ::-1]
        self.solid(obj, mat, v.reshape(-1, 3) + np.array(centre, float), f, limit, mirror)

    def count(self):
        return {k: sum(len(p[2]) for p in v) for k, v in self.pieces.items()}

    def save(self, path, colours):
        """Write a GLB: nose to -Z, up +Y, the driver's left at -X."""
        blob, views, access, meshes, nodes = b'', [], [], [], []
        mats = sorted({m for _, m in self.pieces})

        def put(a, kind, target, **more):
            nonlocal blob
            views.append(dict(buffer=0, byteOffset=len(blob), byteLength=a.nbytes, target=target))
            access.append(dict(bufferView=len(views) - 1, componentType=5126 if a.dtype == np.float32 else 5125, count=len(a), type=kind, **more))
            blob += a.tobytes()
            return len(access) - 1
        for (obj, mat), parts in self.pieces.items():
            v, n, f, uv, at = [], [], [], [], 0
            for p in parts:
                v.append(p[0]), n.append(p[1]), f.append(p[2] + at), uv.append(p[3])
                at += len(p[0])
            turn = np.array([[0, -1, 0], [0, 0, 1], [1, 0, 0]])
            v = (np.concatenate(v) @ turn.T).astype('<f4')
            n = unit(np.concatenate(n) @ turn.T).astype('<f4')
            i = np.concatenate(f)[:, ::-1].astype('<u4').ravel()
            at = dict(POSITION=put(v, 'VEC3', 34962, min=v.min(0).tolist(), max=v.max(0).tolist()), NORMAL=put(n, 'VEC3', 34962))
            meshes.append(dict(name=obj, primitives=[dict(attributes=at, indices=put(i, 'SCALAR', 34963), material=mats.index(mat))]))
            nodes.append(dict(name=obj, mesh=len(meshes) - 1))

        def material(m):
            c = colours[m]
            rgb = [(x / 255 / 12.92 if x / 255 <= .04045 else ((x / 255 + .055) / 1.055) ** 2.4) for x in c['rgb']]
            d = dict(name=m, doubleSided=True, pbrMetallicRoughness=dict(baseColorFactor=rgb + [c.get('alpha', 1)], metallicFactor=c.get('metal', 0), roughnessFactor=c.get('rough', .6)))
            if 'alpha' in c:
                d['alphaMode'] = 'BLEND'
            return d
        g = dict(asset=dict(version='2.0', generator='El Circunvalodromo'), scene=0, scenes=[dict(nodes=list(range(len(nodes))))], nodes=nodes,
                 meshes=meshes, materials=[material(m) for m in mats], accessors=access, bufferViews=views, buffers=[dict(byteLength=len(blob))])
        h = json.dumps(g, separators=(',', ':')).encode()
        h += b' ' * (-len(h) % 4)
        open(path, 'wb').write(struct.pack('<III', 0x46546C67, 2, 28 + len(h) + len(blob)) + struct.pack('<II', len(h), 0x4E4F534A) + h + struct.pack('<II', len(blob), 0x004E4942) + blob)
