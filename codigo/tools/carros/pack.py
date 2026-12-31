"""Pack a car model from Sketchfab (GLB) for the web game.

usage: python3 pack.py <car> <model.glb> public/carros/<car>

Writes car.bin (a JSON header, then quantised positions, normals, texture
coordinates and indices) and the textures that the car keeps. reglas.py says
what each piece is. The model is scaled to its real length, turned so its nose
points at -Z and centred between the axles. One wheel is kept, on its own
axis, for the four corners. Faces that nobody can see from the road or from
the seats are dropped, and what is left is thinned to the car's budget.
Needs numpy, scipy, pillow, embreex, meshoptimizer and fast-simplification.
"""
import ctypes
import io
import json
import os
import re
import struct
import sys

import fast_simplification
import meshoptimizer
import numpy as np
from embreex import rtcore_scene
from embreex.mesh_construction import TriangleMesh
from PIL import Image
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from scipy.spatial import cKDTree

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from glb import load
from redondo import rounded
from reglas import CARS

# The binding leaves out the types of this call, and sizes go wrong without them.
real, whole32, long = ctypes.POINTER(ctypes.c_float), ctypes.POINTER(ctypes.c_uint), ctypes.c_size_t
meshoptimizer.simplifier.lib.meshopt_simplifyWithAttributes.argtypes = [
    whole32, whole32, long, real, long, long, real, long, real, long, ctypes.POINTER(ctypes.c_ubyte), long, ctypes.c_float, ctypes.c_uint, real]
meshoptimizer.simplifier.lib.meshopt_simplifyWithAttributes.restype = long

car, source, out = sys.argv[1:4]
# Kinds that can be seen through.
CLEAR = ['vidrio', 'lente', 'polarizado']
C = CARS[car]
prims, images, _ = load(source)
for p in list(prims):
    # Some makers modelled one side only. Its twin is the same, mirrored.
    if 'twin' in C and re.search(C['twin'], p['obj']):
        flip = [1, 1, -1] if C['turn'] == 'side' else [-1, 1, 1]
        prims.append({**p, 'v': p['v'] * flip, 'n': p['n'] * flip, 'f': p['f'][:, ::-1]})
    if 'squash' in C and re.search(C['squash'][0], p['obj']):
        _, top, share = C['squash']
        p['v'] = np.c_[p['v'][:, 0], top - (top - p['v'][:, 1]) * share, p['v'][:, 2]]
os.makedirs(out, exist_ok=True)

# One long list of loose triangles, each with a kind, a colour or texture.
P, N, UV, key, letter, whole = [], [], [], [], [], []
# Pieces that move on their own: name, pattern and pivot ('top' hangs it there).
OWN = C.get('own', [])
keys = []
for p in prims:
    name = p['obj'] + '|' + p['mat']
    kind, colour = p.get('rule') or next(r[1:] for r in C['rules'] if re.search(r[0], name))
    if kind == 'x' or not len(p['f']):
        continue
    if colour == 'P':
        # A sheet with both: the maker's red is paint, the rest is trim.
        sheet = np.asarray(Image.open(io.BytesIO(images[p['tex']])).convert('RGB')).astype(float)
        spots = np.einsum('kj,ijd->ikd', [[.34, .33, .33], [.7, .15, .15], [.15, .7, .15], [.15, .15, .7]], p['uv'][p['f']]) % 1
        dot = sheet[(spots[..., 1] * (sheet.shape[0] - 1)).astype(int), (spots[..., 0] * (sheet.shape[1] - 1)).astype(int)]
        red = (dot[..., 0] > 1.45 * dot[..., 1]).mean(1) >= .5
        prims += [{**p, 'f': p['f'][~red], 'rule': (kind, 'T')}]
        p, kind = {**p, 'f': p['f'][red]}, 'pintura'
    if colour == 'S':
        # A sheet of flat colours, one for each kind of piece.
        sheet = np.asarray(Image.open(io.BytesIO(images[p['tex']])).convert('RGB')).astype(float)
        spots = np.einsum('kj,ijd->ikd', [[.34, .33, .33], [.7, .15, .15], [.15, .7, .15], [.15, .15, .7]], p['uv'][p['f']]) % 1
        dot = np.median(sheet[(spots[..., 1] * (sheet.shape[0] - 1)).astype(int), (spots[..., 0] * (sheet.shape[1] - 1)).astype(int)], 1)
        near = np.argmin([np.abs(dot - tone).sum(1) for tone, _, _ in C['swatches']], 0)
        prims += [{**p, 'f': p['f'][near == i], 'rule': (k, c)} for i, (_, k, c) in enumerate(C['swatches'])]
        continue
    texture = p['tex'] if colour in ('T', 'P') and p['uv'] is not None else None
    if colour is None:
        colour = [round(255 * (12.92 * c if c <= .0031308 else 1.055 * c ** (1 / 2.4) - .055)) for c in p['col'][:3]]
    tone = (255, 255, 255) if texture is not None else tuple(colour) if colour and not isinstance(colour, str) else (0, 0, 0)
    k = (kind, tone, texture, colour == 'P')
    if k not in keys:
        keys.append(k)
    f = p['f']
    if 'within' in C:
        # Scenery and lettering around the car.
        lo, hi = C['within']
        f = f[((p['v'][f] >= lo) & (p['v'][f] <= hi)).all((1, 2))]
        if not len(f):
            continue
    P.append(p['v'][f])
    N.append(p['n'][f])
    UV.append(p['uv'][f] if texture is not None else np.zeros((len(f), 3, 2)))
    key.append(np.full(len(f), keys.index(k)))
    # Thin trim laid close over a panel sinks into it when it loses edges.
    whole.append(np.full(len(f), bool('whole' in C and re.search(C['whole'], name))))
    ghost = C.get('skip') and re.search(C['skip'], name)
    apart = next((i for i, o in enumerate(OWN) if re.search(o['of'], name)), None)
    letter.append(np.full(len(f), 10 + apart if apart is not None else 2 if ghost else 4 if 'lids' in C and re.search(C['lids'], name) else 5 if 'lamps' in C and re.search(C['lamps'], name) else 3 if 'wipers' in C and re.search(C['wipers'], name) else 1 if 'letters' in C and re.search(C['letters'][0], name) else 0))
P, N, UV, key, letter, whole = map(np.concatenate, (P, N, UV, key, letter, whole))
kinds = np.array([k[0] for k in keys])[key]
if C['turn'] == 'mirror':
    # A right-hand drive car with its nose at +Z.
    P, N, UV = P[:, ::-1] * [1, 1, -1], N[:, ::-1] * [1, 1, -1], UV[:, ::-1]
elif C['turn'] == 'side':
    P, N = P[..., [2, 1, 0]] * [-1, 1, 1], N[..., [2, 1, 0]] * [-1, 1, 1]
elif C['turn']:
    P, N = P * [-1, 1, -1], N * [-1, 1, -1]
body = P[letter != 2]
if C['length']:
    P = P * C['length'] / np.ptp(body[..., 2])
paint = P[kinds == 'pintura']
P[..., 0] -= (paint[..., 0].min() + paint[..., 0].max()) / 2
P[..., 1] -= P[kinds == 'llanta'][..., 1].min()

if 'straight' in C:
    # The maker left the front wheels turned. Put copies of the rear ones there.
    turns = np.isin(kinds, ['llanta', 'rin'])
    at = P.mean(1)
    split = P[turns][..., 2].mean()
    fresh, twins = ~(turns & (at[:, 2] < split)), []
    for side in (-1, 1):
        ends = [P[(kinds == 'llanta') & (at[:, 0] * side > 0) & ((at[:, 2] - split) * end > 0)].reshape(-1, 3) for end in (-1, 1)]
        gap = (ends[0].min(0) + ends[0].max(0) - ends[1].min(0) - ends[1].max(0)) / 2
        twins.append((np.where(turns & (at[:, 0] * side > 0) & (at[:, 2] > split))[0], [0, 0, gap[2]]))
    pick = np.r_[np.where(fresh)[0], twins[0][0], twins[1][0]]
    move = np.concatenate([np.zeros((fresh.sum(), 3))] + [np.tile(g, (len(i), 1)) for i, g in twins])
    P = P[pick] + move[:, None]
    N, UV, key, letter, whole, kinds = (a[pick] for a in (N, UV, key, letter, whole, kinds))


def islands(points):
    _, weld = np.unique(points.reshape(-1, 3).round(4), axis=0, return_inverse=True)
    t = weld.reshape(-1, 3)
    n = t.max() + 1
    return connected_components(coo_matrix((np.ones(2 * len(t)), (np.r_[t[:, 0], t[:, 1]], np.r_[t[:, 1], t[:, 2]])), (n, n)), False)[1][t[:, 0]]


if 'round' in C:
    coarse = ~np.isin(kinds, ['llanta', 'rin'])
    p, n, uv = rounded(P[coarse], UV[coarse], *C['round'])
    times = C['round'][1] ** 2
    P, N, UV = (np.concatenate([a[~coarse], b]) for a, b in ((P, p), (N, n), (UV, uv)))
    key, letter, whole, kinds = (np.concatenate([a[~coarse], np.tile(a[coarse], times)]) for a in (key, letter, whole, kinds))
label = islands(P)
low, high = np.full((label.max() + 1, 3), 9e9), np.full((label.max() + 1, 3), -9e9)
for i in range(3):
    np.minimum.at(low, label, P[:, i])
    np.maximum.at(high, label, P[:, i])

# Wheels: the tyre rubber that reaches the ground, one patch at each corner.
tyre = P[kinds == 'llanta'].reshape(-1, 3)
middle = (tyre[:, 2].min() + tyre[:, 2].max()) / 2
hubs = {}
for side in (-1, 1):
    for end in (-1, 1):
        q = tyre[(tyre[:, 0] * side > 0) & ((tyre[:, 2] - middle) * end > 0)]
        z = np.median(q[q[:, 1] < q[:, 1].min() + .012][:, 2])
        best = max(np.arange(*C.get('tyres', (.24, .46)), .002), key=lambda r: (lambda d: (abs(d - r) < .006).sum() - 3 * ((d > r + .006) & (d < r + .05)).sum())(
            np.hypot(q[:, 2] - z, q[:, 1] - q[:, 1].min() - r)))
        w = q[np.hypot(q[:, 2] - z, q[:, 1] - q[:, 1].min() - best) < best * 1.03]
        lo, hi = w.min(0), w.max(0)
        hubs[side, end] = ((lo + hi) / 2, (hi[1] - lo[1]) / 2, (hi[0] - lo[0]) / 2)
print({k: (v[0].round(3).tolist(), round(v[1], 3), round(v[2], 3)) for k, v in hubs.items()})
rolling = np.zeros(len(P), int)
for i, (c, r, half) in enumerate(hubs.values()):
    reach = np.maximum.reduceat(np.r_[np.hypot(P[..., 1] - c[1], P[..., 2] - c[2]).max(1)][np.argsort(label, kind='stable')],
                                np.r_[0, np.cumsum(np.bincount(label))[:-1]])
    wide = np.maximum(abs(low[:, 0] - c[0]), abs(high[:, 0] - c[0]))
    rolling[(reach[label] < r * 1.04) & (wide[label] < half + .06)] = i + 1
    rolling[(kinds == 'llanta') & (np.hypot(P[..., 1] - c[1], P[..., 2] - c[2]).max(1) < r * 1.05) & (abs(P[..., 0] - c[0]).max(1) < half + .06)] = i + 1
z0 = np.mean([v[0][2] for v in hubs.values()])
halfBase = (np.mean([hubs[s, 1][0][2] for s in (-1, 1)]) - np.mean([hubs[s, -1][0][2] for s in (-1, 1)])) / 2
halfTrack = np.mean([abs(v[0][0]) for v in hubs.values()])
radius = np.mean([v[1] for v in hubs.values()])
if 'letters' in C:
    drop = (letter == 1) & (np.maximum(abs(low[:, 0]), abs(high[:, 0]))[label] < C['letters'][1])
    rolling[drop] = 9
chosen = list(hubs).index(C.get('wheel', (1, -1)))
c = hubs[C.get('wheel', (1, -1))][0]
part = np.where(rolling == chosen + 1, 'llanta', np.where(rolling == 0, 'carroceria', 'x')).astype('<U12')
part[letter == 3] = 'limpiabrisas'
for i, o in enumerate(OWN):
    part[letter == 10 + i] = o['part']
# Headlamps that rise: the lids turn, the lamps under them only go up.
part[letter == 4] = 'tapas'
part[letter == 5] = 'faros'
if 'radius' in C:
    # The model sits on wheels of another size. The game draws its own.
    P[part != 'llanta', :, 1] += C['raise']
    low[:, 1] += C['raise']
    high[:, 1] += C['raise']
    radius = C['radius']
    part[part == 'llanta'] = 'x'
if 'wiperBox' in C:
    lo, hi = np.array(C['wiperBox'])
    part[((low[:, 0] > lo[0]) & (low[:, 1] > lo[1]) & (low[:, 2] - z0 > lo[2]) & (high[:, 0] < hi[0]) & (high[:, 1] < hi[1]) & (high[:, 2] - z0 < hi[2]))[label] & (part == 'carroceria')] = 'limpiabrisas'
P[part == 'llanta'] -= c
P[part != 'llanta', :, 2] -= z0
for lo, hi, was, now in C.get('patches', []):
    # Faces inside a box of the finished car that are something else.
    at = P.mean(1) * [1, 1, 1]
    at[:, 0] = abs(at[:, 0])
    s = (part == 'carroceria') & (kinds == was) & ((at > lo) & (at < hi)).all(1)
    k = (now[0], tuple(now[1]) if now[1] else (0, 0, 0), None, False)
    if k not in keys:
        keys.append(k)
    key[s], kinds[s] = keys.index(k), now[0]
extra = {}
for o in OWN:
    q = P[part == o['part']]
    at = o['at']
    if at == 'top':
        tip = q.reshape(-1, 3)
        tip = tip[tip[:, 1] > tip[:, 1].max() - .004]
        at = (tip.min(0) + tip.max(0)) / 2
    a, b = np.cos(o.get('tilt', 0)), np.sin(o.get('tilt', 0))
    back = np.array([[1, 0, 0], [0, a, -b], [0, b, a]])
    P[part == o['part']] = (q - at) @ back
    N[part == o['part']] = N[part == o['part']] @ back
    extra[o['part']] = [round(float(v), 4) for v in at]
low[:, 2] -= z0
high[:, 2] -= z0

# The old steering wheel goes: the game turns its own, on the same axis.
if 'steering' in C:
    s = C['steering']
    axis = np.array([0, -np.sin(s['tilt']), np.cos(s['tilt'])])
    d = P - np.array(s['at'])
    along = d @ axis
    off = np.linalg.norm(d - along[..., None] * axis, axis=2)
    part[((off < s['r']) & (along > s['span'][0]) & (along < s['span'][1])).all(1) & (part == 'carroceria')] = 'x'
for lo, hi in C.get('cut', []):
    part[((P > lo) & (P < hi)).all((1, 2)) & (part == 'carroceria')] = 'x'
for kind, lo, hi, exact in C.get('drop', []):
    # Whole pieces that the game draws again: one with these limits, or all inside them.
    s = np.where((part == 'carroceria') & (kinds == kind))[0]
    piece = islands(P[s])
    a, b = np.full((piece.max() + 1, 3), 9e9), np.full((piece.max() + 1, 3), -9e9)
    for i in range(3):
        np.minimum.at(a, piece, P[s][:, i])
        np.maximum.at(b, piece, P[s][:, i])
    gone = (abs(a - lo).max(1) < .02) & (abs(b - hi).max(1) < .02) if exact else ((a > lo) & (b < hi)).all(1)
    if not gone.any():
        raise SystemExit(f'nothing to drop: {kind} {lo} {hi}')
    part[s[gone[piece]]] = 'x'
keep = part != 'x'
P, N, UV, key, kinds, part, label, whole = (a[keep] for a in (P, N, UV, key, kinds, part, label, whole))

# What can be seen, from around the car and from the seats, and from which side.
eyes = np.array([[x, y, z] for x in (-.36, 0, .36) for y in (1.0, 1.25) for z in (-.1, .25, .6)]) + C.get('eyes', [0, 0, 0])
turnGolden = np.arange(90) * 2.39996
rise = -.14 + 1.12 * (np.arange(90) + .5) / 90
flat = np.sqrt(np.maximum(0, 1 - np.minimum(rise, .999) ** 2))
around = np.c_[flat * np.cos(turnGolden), rise, flat * np.sin(turnGolden)]
G = np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0])
area = np.linalg.norm(G, axis=1)
G /= np.maximum(area, 1e-12)[:, None]
fixed = part == 'carroceria'


def scene(mask):
    s = rtcore_scene.EmbreeScene()
    q = P[mask].reshape(-1, 3).astype('f4')
    TriangleMesh(s, q, np.arange(len(q)).reshape(-1, 3).astype('i4'))
    return s


solid, sealed = scene(fixed & ~np.isin(kinds, CLEAR)), scene(fixed)
front, back, outer = (np.zeros(len(P)) for _ in range(3))
index = np.where(fixed)[0]
for w in ((1 / 3, 1 / 3, 1 / 3), (.9, .05, .05), (.05, .9, .05), (.05, .05, .9)):
    at = np.einsum('ijk,j->ik', P[index], w)
    for d in around[::1 if w[0] < .4 and w[1] < .4 else 3]:
        e = G[index] @ d
        o = (at + d * .0015 + np.sign(e)[:, None] * G[index] * .0008).astype('f4')
        free = solid.run(o, np.repeat(d[None].astype('f4'), len(o), 0), output=1)['primID'] < 0
        front[index] += free & (e > .03)
        back[index] += free & (e < -.03)
        outer[index] += sealed.run(o, np.repeat(d[None].astype('f4'), len(o), 0), output=1)['primID'] < 0
    for eye in eyes:
        v = eye - at
        far = np.linalg.norm(v, axis=1)
        d = v / far[:, None]
        e = (G[index] * d).sum(1)
        o = (at + d * .0015 + np.sign(e)[:, None] * G[index] * .0008).astype('f4')
        r = solid.run(o, d.astype('f4'), output=1)
        free = (r['primID'] < 0) | (r['tfar'] > far - .01)
        front[index] += free & (e > .02)
        back[index] += free & (e < -.02)
glass = np.isin(kinds, CLEAR)
seen = ~fixed | glass | (front + back > 0)
flip = fixed & (front == 0) & (back > 0)
P[flip], N[flip], UV[flip] = P[flip][:, ::-1], N[flip][:, ::-1], UV[flip][:, ::-1]
G[flip] *= -1
wrong = (N * G[:, None]).sum(2) < 0
N[wrong] *= -1
bare = np.linalg.norm(N, axis=2) < .5
N[bare] = np.repeat(G[:, None], 3, 1)[bare]
# A piece belongs to the shell when it meets the open air, else to the cabin.
exposed = np.bincount(label, (outer > 1) * area, label.max() + 1) > .12 * np.bincount(label, area, label.max() + 1)
part[fixed] = np.where(glass[fixed], 'vidrios', np.where(exposed[label[fixed]] | np.isin(kinds[fixed], ['pintura', 'techo', 'stop', 'direccional']), 'carroceria', 'interior'))
print('triangles', len(P), 'seen', int(seen.sum()), 'flipped', int(flip.sum()))
P, N, UV, G, key, kinds, part, whole = (a[seen & (area > 1e-9)] for a in (P, N, UV, G, key, kinds, part, whole))


def smooth(points, normals, face, limit=.8):
    """Share a normal among the corners of a point that nearly agree."""
    _, v = np.unique(points.round(4), axis=0, return_inverse=True)
    v = v.ravel()
    order = np.argsort(v, kind='stable')
    start = np.r_[0, np.where(np.diff(v[order]))[0] + 1, len(v)]
    result = normals.copy()
    for a, b in zip(start[:-1], start[1:]):
        ids = order[a:b]
        n = normals[ids]
        near = n @ n.T > limit
        m = near @ n
        result[ids] = m / np.maximum(np.linalg.norm(m, axis=1, keepdims=True), 1e-9)
    return result


def thin(points, normals, target, agg, error=0):
    """Collapse edges, then take the normals back from the full model.

    With an error, in metres, go as far as it allows and ignore the target."""
    u, i = np.unique(points.reshape(-1, 3).round(5), axis=0, return_inverse=True)
    f = i.reshape(-1, 3)
    f = f[(f[:, 0] != f[:, 1]) & (f[:, 1] != f[:, 2]) & (f[:, 0] != f[:, 2])]
    if error:
        rest = np.zeros(f.size, 'u4')
        # Reflections show a bent normal long before the outline moves: .02 of one counts like the full error.
        mean = np.zeros_like(u)
        np.add.at(mean, i.ravel(), normals.reshape(-1, 3))
        mean /= np.maximum(np.linalg.norm(mean, axis=1, keepdims=True), 1e-9)
        size = np.ptp(u, axis=0).max()
        n = meshoptimizer.simplify_with_attributes(rest, f.astype('u4').ravel(), u.astype('f4'), mean.astype('f4'), np.full(3, error / size / .02, 'f4'),
                                                   target_index_count=300, target_error=error / size)
        t = rest[:n].reshape(-1, 3).astype(int)
        q = u[t]
        g = np.cross(q[:, 1] - q[:, 0], q[:, 2] - q[:, 0])
        size = np.linalg.norm(g, axis=1)
        t, q, g = t[size > 1e-10], q[size > 1e-10], (g / np.maximum(size, 1e-12)[:, None])[size > 1e-10]
        # No corner has moved, so each keeps the maker's normal that suits its face best.
        i = i.ravel()
        order = np.argsort(i, kind='stable')
        first, count = np.searchsorted(i[order], t.ravel()), np.bincount(i, minlength=len(u))[t.ravel()]
        flat, facing = np.repeat(g, 3, 0), normals.reshape(-1, 3)[order]
        best, result = np.full(len(flat), -2.), flat.copy()
        for k in range(count.max()):
            has = np.where(count > k)[0]
            m = facing[first[has] + k]
            fit = (m * flat[has]).sum(1)
            win = fit > best[has] + 1e-6
            best[has[win]], result[has[win]] = fit[win], m[win]
        return q, result.reshape(-1, 3, 3)
    else:
        v, t = fast_simplification.simplify(u.astype('f4'), f.astype('i4'), target_count=int(target), agg=agg)
    if len(t) > 1.3 * target:
        # Beads and frames made of many thin rings resist the first pass.
        rest = np.zeros(f.size, 'u4')
        n = meshoptimizer.simplify(rest, f.astype('u4').ravel(), u.astype('f4'), target_index_count=3 * int(target), target_error=.004)
        v, t = u, rest[:n].reshape(-1, 3)
    q = v[t].astype(float)
    g = np.cross(q[:, 1] - q[:, 0], q[:, 2] - q[:, 0])
    size = np.linalg.norm(g, axis=1)
    ok = size > 1e-10
    q, g = q[ok], g[ok] / size[ok, None]
    mix = np.array([[1, 0, 0], [0, 1, 0], [0, 0, 1], [.5, .5, 0], [0, .5, .5], [.5, 0, .5], [1 / 3, 1 / 3, 1 / 3]])
    cloud = np.einsum('kj,ijd->ikd', mix, points).reshape(-1, 3)
    facing = np.einsum('kj,ijd->ikd', mix, normals).reshape(-1, 3)
    at = (q * .93 + q.mean(1, keepdims=True) * .07).reshape(-1, 3)
    flat = np.repeat(g, 3, 0)
    _, near = cKDTree(cloud).query(at, k=8)
    n = facing[near]
    n /= np.maximum(np.linalg.norm(n, axis=2, keepdims=True), 1e-9)
    fits = (n * flat[:, None]).sum(2) > .5
    pick = np.where(fits.any(1), fits.argmax(1), 0)
    result = np.where(fits.any(1)[:, None], n[np.arange(len(n)), pick], flat)
    return q, smooth(q.reshape(-1, 3), result, flat).reshape(-1, 3, 3)


entries, chunks, at = [], [], 0


def store(data):
    global at
    b = data.tobytes()
    b += bytes(-len(b) % 4)
    chunks.append(b)
    at += len(b)
    return at - len(b)


if C.get('soft'):
    # The source has one flat normal per face. Round its gentle folds.
    s = kinds == 'pintura'
    N[s] = smooth(P[s].reshape(-1, 3), np.repeat(G[s][:, None], 3, 1).reshape(-1, 3), None, C['soft']).reshape(-1, 3, 3)
groups = sorted({(a, b) for a, b in zip(part, key)})
loose = {g: (part == g[0]) & (key == g[1]) for g in groups}
free = {g: (s & ~whole).sum() for g, s in loose.items() if keys[g[1]][2] is None and g[0] not in ('llanta', *extra)}
budget = C['budget'] - sum(s.sum() for g, s in loose.items() if g not in free) - sum((loose[g] & whole).sum() for g in free if keys[g[1]][0] != 'pintura')
# Thinning shows first as dents in the paint, so paint has a budget of its own.
want = {g: n ** .8 for g, n in free.items() if keys[g[1]][0] != 'pintura'}
total = 0
for g, s in loose.items():
    kind, tone, texture, _ = keys[g[1]]
    p, n, uv = P[s], N[s], UV[s]
    if 'error' in C and whole[s].all():
        pass
    elif 'error' in C and g in free:
        w = whole[s]
        q, m = thin(p[~w], n[~w], 0, 0, C.get('sheen', C['error']) if kind == 'pintura' else C['error'])
        p, n = np.concatenate([p[w], q]), np.concatenate([n[w], m])
        uv = np.zeros((len(p), 3, 2))
    elif C['budget'] and g in free:
        target = budget * want[g] / sum(want.values()) if g in want else C['paint']
        w = whole[s]
        if (~w).sum() > 1.15 * target and (~w).sum() > 2500:
            q, m = thin(p[~w], n[~w], max(400, target), 1 if kind == 'pintura' else 4)
            p, n = np.concatenate([p[w], q]), np.concatenate([n[w], m])
            uv = np.zeros((len(p), 3, 2))
    # Dark paint on nearly flat doors shows the steps of a normal kept in bytes.
    fine = kind == 'pintura' and C.get('fine')
    corner = np.c_[p.reshape(-1, 3).round(5), n.reshape(-1, 3).round(4 if fine else 2), uv.reshape(-1, 2).round(5)]
    used, i = np.unique(corner, axis=0, return_inverse=True)
    i = i.ravel()
    low, span = used[:, :3].min(0), float(np.ptp(used[:, :3], axis=0).max()) or 1
    e = {'part': g[0], 'material': str(g[1]), 'vertices': len(used), 'indices': len(i), 'low': [round(float(v), 6) for v in low], 'span': round(span, 6)}
    e['position'] = store(np.c_[np.round((used[:, :3] - low) / span * 65535), np.zeros(len(used))].astype('<u2'))
    e['normal'] = store(np.c_[np.round(np.clip(used[:, 3:6], -1, 1) * (32767 if fine else 127)), np.zeros(len(used))].astype('<i2' if fine else 'i1'))
    if fine:
        e['fine'] = True
    if texture is not None:
        corner = used[:, 6:].min(0)
        reach = float(np.ptp(used[:, 6:], axis=0).max()) or 1
        e['uvLow'], e['uvSpan'] = [round(float(v), 6) for v in corner], round(reach, 6)
        e['uv'] = store(np.round((used[:, 6:] - corner) / reach * 65535).astype('<u2'))
    e['index'] = store(i.astype('<u2' if len(used) < 65536 else '<u4'))
    entries.append(e)
    total += len(p)
    print(g[0], kind, tone, texture, int(s.sum()), '->', len(p))

files = {}
for kind, tone, texture, painted in keys:
    if texture is None:
        continue
    name = f"{'pintura' if painted else 't'}{texture}"
    if name in files:
        continue
    picture = Image.open(io.BytesIO(images[texture])).convert('RGB')
    if painted:
        # Take the maker's colour out and keep the seams and the wear.
        a = np.asarray(picture).astype(float)
        red = a[..., 0] > 1.45 * a[..., 1]
        a = np.where(red, np.clip(255 * (.8 + .2 * a[..., 0] / np.median(a[..., 0][red])), 0, 255), a.mean(2) * .8)
        picture = Image.fromarray(a.astype('u1'))
    side = min(1024, picture.width)
    files[name] = f'{name}.webp'
    picture.convert('RGB').resize((side, side)).save(f'{out}/{name}.webp', quality=82, method=6)
materials = {str(i): {'kind': k[0], 'color': [v / 255 for v in k[1]], 'map': f"{'pintura' if k[3] else 't'}{k[2]}" if k[2] is not None else None} for i, k in enumerate(keys)}
for i, k in enumerate(keys):
    # Pieces that only some of the versions wear, told apart by their colour.
    for of, worn in C.get('editions', {}).items():
        if k[1] == of:
            materials[str(i)]['editions'] = worn
shell = P[np.isin(part, ['carroceria'])]
header = json.dumps({'parts': entries, 'materials': materials, 'files': files,
                     'pivots': {'llanta': [round(float(v), 5) for v in (halfTrack, radius, halfBase)], **extra},
                     'bounds': [shell.min((0, 1)).round(3).tolist(), shell.max((0, 1)).round(3).tolist()]}, separators=(',', ':')).encode()
header += b' ' * (-len(header) % 4)
open(f'{out}/car.bin', 'wb').write(struct.pack('<I', len(header)) + header + b''.join(chunks))
print(car, total, 'triangles', round((4 + len(header) + at) / 1e6, 2), 'MB', json.loads(header)['pivots'], json.loads(header)['bounds'])
