"""Thin a mesh whose kinds meet along shared lines, without opening them."""
import fast_simplification
import numpy as np
from scipy.spatial import cKDTree
from malla import Mesh, gradient, unit, weld


def straighten(m, tolerance=.0002, rounds=14, longest=.09):
    """Drop points from the lines between kinds, and from open edges, where the
    line is nearly straight. Both sides lose the same points, so none opens."""
    m = weld(m, 2e-6)
    P, F, K = m.P, m.F.copy(), np.unique(m.K, return_inverse=True)[1]
    kinds, rng = m.K.copy(), np.random.default_rng(3)
    for _ in range(rounds):
        e = np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]])
        face = np.tile(np.arange(len(F)), 3)
        u, i, n = np.unique(np.sort(e, 1), axis=0, return_inverse=True, return_counts=True)
        i = i.ravel()
        lo, hi = np.full(len(u), 99), np.full(len(u), -1)
        np.minimum.at(lo, i, K[face])
        np.maximum.at(hi, i, K[face])
        border = (n != 2) | (lo != hi)
        pair = lo * 1000 + hi + 100000 * (n != 2)
        b, tag = u[border], pair[border]
        degree = np.bincount(b.ravel(), minlength=len(P))
        ends = np.concatenate([np.c_[b, tag[:, None]], np.c_[b[:, ::-1], tag[:, None]]])
        ends = ends[degree[ends[:, 0]] == 2]
        ends = ends[np.argsort(ends[:, 0], kind='stable')].reshape(-1, 2, 3)
        v, a, c = ends[:, 0, 0], ends[:, 0, 1], ends[:, 1, 1]
        ab = P[c] - P[a]
        far = np.linalg.norm(ab, axis=1)
        t = np.clip(((P[v] - P[a]) * ab).sum(1) / np.maximum(far ** 2, 1e-14), 0, 1)
        off = np.linalg.norm(P[v] - P[a] - t[:, None] * ab, axis=1)
        ok = (ends[:, 0, 2] == ends[:, 1, 2]) & (off < tolerance) & (far < longest) & (a != c)
        # Go to the nearer neighbour.
        near = np.linalg.norm(P[a] - P[v], axis=1) < np.linalg.norm(P[c] - P[v], axis=1)
        v, to = v[ok], np.where(near, a, c)[ok]
        rank = np.zeros(len(P))
        rank[v] = rng.random(len(v)) + 1
        top = rank[F].max(1)
        best = np.zeros(len(P))
        for k in range(3):
            np.maximum.at(best, F[:, k], top)
        win = rank[v] >= best[v]
        goal = np.arange(len(P))
        goal[v[win]] = to[win]
        new = goal[F]
        touched = (new != F).any(1)
        flat = (new[:, 0] == new[:, 1]) | (new[:, 1] == new[:, 2]) | (new[:, 0] == new[:, 2])
        G0 = np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]])
        G1 = np.cross(P[new[:, 1]] - P[new[:, 0]], P[new[:, 2]] - P[new[:, 0]])
        bad = touched & ~flat & ((G0 * G1).sum(1) < .5 * np.linalg.norm(G0, axis=1) * np.linalg.norm(G1, axis=1))
        spoiled = np.zeros(len(P), bool)
        spoiled[F[bad].ravel()] = True
        goal[spoiled] = np.where(spoiled)[0]
        new = goal[F]
        flat = (new[:, 0] == new[:, 1]) | (new[:, 1] == new[:, 2]) | (new[:, 0] == new[:, 2])
        if not (goal != np.arange(len(P))).any():
            break
        F, K, kinds = new[~flat], K[~flat], kinds[~flat]
    return Mesh(P, m.N, F, kinds)


def facing(points, normals, P):
    """Corner normals of new faces, read from the full mesh next to them."""
    mix = np.array([[1, 0, 0], [0, 1, 0], [0, 0, 1], [.5, .5, 0], [0, .5, .5], [.5, 0, .5], [1 / 3, 1 / 3, 1 / 3]])
    cloud = np.einsum('kj,ijd->ikd', mix, points).reshape(-1, 3)
    dirs = unit(np.einsum('kj,ijd->ikd', mix, normals).reshape(-1, 3))
    G = np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0])
    flat = np.repeat(unit(G), 3, 0)
    at = (P * .985 + P.mean(1, keepdims=True) * .015).reshape(-1, 3)
    _, near = cKDTree(cloud).query(at, k=8)
    n = dirs[near]
    fits = (n * flat[:, None]).sum(2) > .5
    pick = np.where(fits.any(1), fits.argmax(1), 0)
    N = np.where(fits.any(1)[:, None], n[np.arange(len(n)), pick], flat)
    # One normal for the corners of a point that nearly agree.
    _, v = np.unique(P.reshape(-1, 3).round(5), axis=0, return_inverse=True)
    v = v.ravel()
    order = np.argsort(v, kind='stable')
    start = np.r_[0, np.where(np.diff(v[order]))[0] + 1, len(v)]
    out = N.copy()
    for a, b in zip(start[:-1], start[1:]):
        ids = order[a:b]
        q = N[ids]
        out[ids] = (q @ q.T > .9) @ q
    return unit(out).reshape(-1, 3, 3)


def rest(P, N, shape, depth=0., slack=.0016):
    """Corners that lie on a known shape take its own normal. Long thin faces
    beside the lines would ripple the shine otherwise."""
    p, n = P.reshape(-1, 3), N.reshape(-1, 3)
    g = unit(gradient(shape, p))
    agree = (g * n).sum(1)
    on = (abs(shape(p) + depth) < slack) & (abs(agree) > .8)
    return np.where(on[:, None], g * np.sign(agree)[:, None], n).reshape(-1, 3, 3)


def thin(m, budget, tolerance=.0002, shape=None, depth=0., longest=.09):
    """Thin each kind to its budget: a number, or a share of its faces."""
    line = straighten(m, tolerance, longest=longest)
    out = {}
    for kind in np.unique(m.K):
        full = m.F[m.K == kind]
        F = line.F[line.K == kind]
        used, i = np.unique(F, return_inverse=True)
        P, F = line.P[used], i.reshape(-1, 3).astype('i4')
        want = budget.get(kind, budget.get('', 1.)) if isinstance(budget, dict) else budget
        want = int(want * len(full)) if want <= 1 else int(want)
        if len(F) > want and len(F) > 60:
            P, F = fast_simplification.simplify(P.astype(float), F, target_count=max(want, 20), agg=4, preserve_border=True)
        T = np.asarray(P, float)[F]
        area = np.linalg.norm(np.cross(T[:, 1] - T[:, 0], T[:, 2] - T[:, 0]), axis=1)
        T = T[area > 1e-10]
        N = facing(m.P[full], m.N[full], T)
        out[kind] = T, N if shape is None else rest(T, N, shape, depth, .009 if depth else max(1.5 * tolerance, .0028 if kind in ('pintura', 'franja') else .0015))
    return out
