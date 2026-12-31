"""Round a coarse mesh. pack.py and fiat750z.py share it."""
import numpy as np


def rounded(P, UV, limit, cuts, normals=None):
    """Curve a coarse mesh (PN triangles). Creases and open edges stay straight.

    With normals, one for each corner, the maker's own shading guides the curves."""
    ids = np.unique(P.reshape(-1, 3).round(4), axis=0, return_inverse=True)[1].reshape(-1, 3)
    # Neighbours first agree on which side is out.
    shared = {}
    for t, row in enumerate(ids):
        for k in range(3):
            shared.setdefault(tuple(sorted((row[k], row[(k + 1) % 3]))), []).append((t, row[k] < row[(k + 1) % 3]))
    beside = [[] for _ in ids]
    for uses in shared.values():
        if len(uses) == 2:
            (a, up), (b, also) = uses
            beside[a].append((b, up == also))
            beside[b].append((a, up == also))
    turned = np.full(len(ids), -1)
    for seed in range(len(ids)):
        if turned[seed] < 0:
            turned[seed], queue = 0, [seed]
            while queue:
                t = queue.pop()
                for other, clash in beside[t]:
                    if turned[other] < 0:
                        turned[other] = turned[t] ^ int(clash)
                        queue.append(other)
    turned = turned == 1
    P, UV, ids = P.copy(), UV.copy(), ids.copy()
    if normals is not None:
        normals = normals.copy()
        normals[turned] = normals[turned][:, ::-1]
    P[turned], UV[turned], ids[turned] = P[turned][:, ::-1], UV[turned][:, ::-1], ids[turned][:, ::-1]
    g = np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0])
    face = g / np.maximum(np.linalg.norm(g, axis=1, keepdims=True), 1e-12)
    n = np.zeros_like(P)
    corners = [[] for _ in range(ids.max() + 1)]
    for t, row in enumerate(ids):
        for k, v in enumerate(row):
            corners[v].append((t, k))
    for group in corners:
        t = np.array([c[0] for c in group])
        near = face[t] @ face[t].T > limit
        m = near @ g[t]
        n[t, [c[1] for c in group]] = m / np.maximum(np.linalg.norm(m, axis=1, keepdims=True), 1e-12)
    if normals is not None:
        n = normals
    edges = {}
    for t, row in enumerate(ids):
        for k in range(3):
            edges.setdefault(tuple(sorted((row[k], row[(k + 1) % 3]))), []).append((t, k))
    soft = np.zeros((len(P), 3), bool)
    for uses in edges.values():
        if len(uses) == 2:
            (a, i), (b, j) = uses
            if ids[a][i] == ids[b][j]:
                same = np.allclose(n[a, i], n[b, j], atol=1e-3) and np.allclose(n[a, (i + 1) % 3], n[b, (j + 1) % 3], atol=1e-3)
            else:
                same = np.allclose(n[a, i], n[b, (j + 1) % 3], atol=1e-3) and np.allclose(n[a, (i + 1) % 3], n[b, j], atol=1e-3)
            soft[a, i] = soft[b, j] = same

    def handle(i, j, edge):
        d = P[:, j] - P[:, i]
        return P[:, i] + d / 3 - np.where(soft[:, edge], (d * n[:, i]).sum(1) / 3, 0)[:, None] * n[:, i]
    h = {(i, j): handle(i, j, i if j == (i + 1) % 3 else j) for i in range(3) for j in range(3) if i != j}
    E = sum(h.values()) / 6
    middle = E + (E - P.mean(1)) / 2

    def spot(a, b, c):
        w = np.array([a, b, c]) / cuts
        q = sum(w[i] ** 3 * P[:, i] for i in range(3)) + 6 * w.prod() * middle
        for (i, j), v in h.items():
            q = q + 3 * w[i] ** 2 * w[j] * v
        m = sum(w[i] * n[:, i] for i in range(3))
        return q, m / np.maximum(np.linalg.norm(m, axis=1, keepdims=True), 1e-12), sum(w[i] * UV[:, i] for i in range(3))
    new = []
    for i in range(cuts):
        for j in range(cuts - i):
            k = cuts - 1 - i - j
            new.append([spot(i + 1, j, k), spot(i, j + 1, k), spot(i, j, k + 1)])
            if k:
                new.append([spot(i + 1, j + 1, k - 1), spot(i, j + 1, k), spot(i + 1, j, k)][::1])
    return [np.concatenate([np.stack([c[m] for c in t], 1) for t in new]) for m in range(3)]
