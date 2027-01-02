"""Ready El Palomo, the white Land Cruiser FJ73 of Diomedes Díaz, for pack.py.

usage: python3 palomo.py <land-cruiser-78.glb> <listo.glb>

It starts from the Land Cruiser 78 that the authors of Curva Ciega made
(CC BY 4.0), which shares nose, doors and tail with the FJ73. This takes 38 cm
out between the axles and 42 cm behind them, lowers the roof, gives each side
one long window, and takes off the bull bar, the rack, the ladder and the spare
wheel. New here: the wide polished wheels on lettered tyres, the white prow of
a bumper with its four driving lamps, the white steps and the rear bumper,
drawn from a photograph of the real one. The wheelbase that the photograph
gives, 2.62 m, agrees with the 2.60 m of the FJ73.
"""
import os
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy.spatial import Delaunay

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lc78 import MIDDLE, pieces, write

# Where each slice of the long car goes, along it. The axles were at -1.49 and 1.49.
ALONG = np.array([(-9, -9), (.33, .33), (1.07, .69), (1.49, 1.11), (2.03, 1.51), (2.45, 1.645), (9, 8.195)])
REAR = 1.11
# The foot of the roof on the long car, from the windscreen back.
LIP = np.array([(-.52, 1.846), (-.2, 1.869), (.1, 1.894), (.4, 1.930), (.6, 1.937)])
BELT = 1.325
TYRE, WIDE, RIM = .355, .275, .200      # 275/60 R15
TRACK = .714
# How far the body sits under the height of the long car.
DROP = .115


def low(z):
    """How much of its height the cabin keeps over the belt."""
    return np.interp(z, [-.50, .30], [1, .918])


def warp(v, roof=False):
    """A point of the long car, on the short one. Game frame."""
    x, y, z = v.T
    up = np.where(y > BELT, BELT + (y - BELT) * low(z), y)
    if roof:
        foot = BELT + (np.interp(z, *LIP.T) - BELT) * low(z)
        up = np.where(up > foot, foot + (up - foot) * .66, up)
    return np.c_[x, up, np.interp(z, *ALONG.T)]


def bend(p, move):
    """Move a piece and turn its normals with it."""
    v, n, e = p['v'], p['n'], 1e-4
    a = np.where(abs(n[:, [0]]) < .7, [[1., 0, 0]], [[0, 1., 0]])
    s = np.cross(n, a)
    s /= np.maximum(np.linalg.norm(s, axis=1, keepdims=True), 1e-9)
    t = np.cross(n, s)
    out = np.cross(move(v + e * s) - move(v - e * s), move(v + e * t) - move(v - e * t))
    size = np.linalg.norm(out, axis=1, keepdims=True)
    return {**p, 'v': move(v), 'n': np.where(size > 1e-12, out / np.maximum(size, 1e-12), n)}


def slice_off(p, axis, at, keep):
    """Cut a piece by a plane and keep one side of it: -1 below, 1 above."""
    a = np.c_[p['v'], p['n']]
    t = a[p['f']]
    d = (t[..., axis] - at) * keep
    whole = (d >= 0).all(1)
    out = [t[whole]]
    for q, e in zip(t[(d > 0).any(1) & ~whole], d[(d > 0).any(1) & ~whole]):
        ring = []
        for i in range(3):
            j = (i + 1) % 3
            if e[i] >= 0:
                ring.append(q[i])
            if (e[i] > 0) != (e[j] > 0) and e[i] != e[j]:
                ring.append(q[i] + (q[j] - q[i]) * e[i] / (e[i] - e[j]))
        out += [np.array([[ring[0], ring[i], ring[i + 1]]]) for i in range(1, len(ring) - 1)]
    a = np.concatenate(out).reshape(-1, 6)
    return {**p, 'v': a[:, :3], 'n': a[:, 3:], 'f': np.arange(len(a)).reshape(-1, 3)}


def join(a, b):
    return {**a, 'v': np.r_[a['v'], b['v']], 'n': np.r_[a['n'], b['n']], 'f': np.r_[a['f'], b['f'] + len(a['v'])]}


def piece(kind, v, f, n=None, uv=None, edge=.6):
    """A new piece. Without normals, faces that meet gently share them."""
    v, f = np.asarray(v, float), np.asarray(f, int)
    if n is None:
        t = v[f]
        g = np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0])
        unit = g / np.maximum(np.linalg.norm(g, axis=1, keepdims=True), 1e-12)
        _, weld = np.unique(t.reshape(-1, 3).round(5), axis=0, return_inverse=True)
        weld, face = weld.ravel(), np.repeat(np.arange(len(f)), 3)
        order = np.argsort(weld, kind='stable')
        n = np.zeros((len(face), 3))
        for ids in np.split(order, np.where(np.diff(weld[order]))[0] + 1):
            near = unit[face[ids]] @ unit[face[ids]].T > edge
            n[ids] = near @ g[face[ids]]
        n /= np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-12)
        v, f = t.reshape(-1, 3), np.arange(len(face)).reshape(-1, 3)
    return dict(kind=kind, v=v, n=np.asarray(n, float), f=f, uv=uv)


def mirror(p):
    return {**p, 'v': p['v'] * [-1, 1, 1], 'n': p['n'] * [-1, 1, 1], 'f': p['f'][:, ::-1]}


def both(p):
    return [p, mirror(p)]


def grid(kind, points, close=False, **o):
    """A sheet through rows of points, all of the same length."""
    points = np.asarray(points, float)
    a, b = points.shape[:2]
    i, j = np.meshgrid(np.arange(a - 1), np.arange(b if close else b - 1), indexing='ij')
    q = np.stack([i * b + j, i * b + (j + 1) % b, (i + 1) * b + (j + 1) % b, (i + 1) * b + j], -1).reshape(-1, 4)
    return piece(kind, points.reshape(-1, 3), np.r_[q[:, [0, 1, 2]], q[:, [0, 2, 3]]], **o)


def rounded(x0, x1, y0, y1, r, k=6):
    """Outline of a rectangle with round corners, anticlockwise."""
    out = []
    for cx, cy, a in ((x1 - r, y1 - r, 0), (x0 + r, y1 - r, 1), (x0 + r, y0 + r, 2), (x1 - r, y0 + r, 3)):
        t = (a + np.linspace(0, 1, k)) * np.pi / 2
        out += list(np.c_[cx + r * np.cos(t), cy + r * np.sin(t)])
    return np.array(out)


def dense(ring, step):
    """More points along the long sides of an outline."""
    return np.concatenate([a + (b - a) * np.linspace(0, 1, max(1, int(np.ceil(np.linalg.norm(b - a) / step))), False)[:, None] for a, b in zip(ring, np.roll(ring, -1, 0))])


def inside(points, ring):
    """Which points fall within a closed outline."""
    x, y = points.T
    a, b = ring, np.roll(ring, -1, 0)
    crosses = ((a[:, 1] > y[:, None]) != (b[:, 1] > y[:, None])) & (x[:, None] < (b[:, 0] - a[:, 0]) * (y[:, None] - a[:, 1]) / np.where(b[:, 1] == a[:, 1], 1e-9, b[:, 1] - a[:, 1]) + a[:, 0])
    return crosses.sum(1) % 2 == 1


def sheet(points, rings):
    """Triangles over flat points, leaving the rings open."""
    flat = np.concatenate([points] + rings)
    f = Delaunay(flat).simplices
    t = flat[f]
    a, b = t[:, 1] - t[:, 0], t[:, 2] - t[:, 0]
    area = a[:, 0] * b[:, 1] - a[:, 1] * b[:, 0]
    f[area < 0] = f[area < 0][:, ::-1]
    mid = t.mean(1)
    hole = np.any([inside(mid, r) for r in rings], 0) | (abs(area) < 1e-9)
    return flat, f[~hole]


def box(kind, lo, hi, r=.006):
    """A block with its edges cut."""
    lo, hi = np.array(lo, float), np.array(hi, float)
    rows = []
    for y, inset in ((lo[1], r), (lo[1] + r, 0), (hi[1] - r, 0), (hi[1], r)):
        ring = rounded(lo[0] + inset, hi[0] - inset, lo[2] + inset, hi[2] - inset, r * 1.5, 3)
        rows.append(np.c_[ring[:, 0], np.full(len(ring), y), ring[:, 1]])
    for y, row in ((lo[1], rows[0]), (hi[1], rows[-1])):
        rows.insert(0 if y == lo[1] else len(rows), np.tile([(lo[0] + hi[0]) / 2, y, (lo[2] + hi[2]) / 2], (len(row), 1)))
    return grid(kind, rows, True, edge=.8)


def rod(kind, path, r, sides=10):
    path = np.array(path, float)
    rows = []
    for i, p in enumerate(path):
        d = path[min(i + 1, len(path) - 1)] - path[max(i - 1, 0)]
        d /= np.linalg.norm(d)
        a = np.cross(d, [0, 1, 0] if abs(d[1]) < .9 else [1, 0, 0])
        a /= np.linalg.norm(a)
        b = np.cross(d, a)
        t = np.linspace(0, 2 * np.pi, sides, False)[:, None]
        rows.append(p + r * (np.cos(t) * a + np.sin(t) * b))
    return grid(kind, rows, True)


def lathe(kind, profile, axis, at, sides=48, uv=None, **o):
    """Turn a line of (radius, along) about an axis: 'x' for wheels, 'z' for lamps."""
    profile = np.array(profile, float)
    t = np.linspace(0, 2 * np.pi, sides + 1)
    r, along = profile[:, :1], np.tile(profile[:, 1:], (1, sides + 1))
    # From the right of the car the angle runs clockwise, from the top.
    across = (along, r * np.cos(t), -r * np.sin(t)) if axis == 'x' else (r * np.sin(t), r * np.cos(t), along)
    return grid(kind, np.stack(across, -1) + np.array(at), **o)


# ---- The body -----------------------------------------------------------

def side(long):
    """One new side over the belt, with a single window. Right of the car."""
    wall = long['v'][(long['v'][:, 0] > .6) & (long['v'][:, 1] > 1.2)]

    def profile(z):
        s = wall[abs(wall[:, 2] - z) < .03]
        s = s[np.argsort(s[:, 1])]
        return s[:, 1], s[:, 0]
    door, back = profile(.30), profile(1.37)
    end = np.interp(2.27, *ALONG.T)

    def at(q, out=0):
        """From (z, height on the long car) to the sheet."""
        z, y = q.T
        k = np.clip((z - .30) / .13, 0, 1)
        k = k * k * (3 - 2 * k)
        x = np.interp(y, *door) * (1 - k) + np.interp(y, *back) * k
        return np.c_[x + out, BELT + (y - BELT) * low(z), z]
    high = 1.937
    # The photograph shows the foot of the window over that of the door.
    hole = dense(rounded(.435, 1.475, 1.425, 1.885, .045), .07)
    hole[:, 0] -= (hole[:, 1] - 1.425) * .07 * (hole[:, 0] > .9)
    zs, ys = np.r_[np.linspace(.30, .43, 7), np.linspace(.50, end, 16)], np.r_[1.335, 1.37, 1.398, np.linspace(1.45, 1.86, 7), 1.912, high]
    a = np.stack(np.meshgrid(zs, ys), -1).reshape(-1, 2)
    grown = (hole - hole.mean(0)) * [1.035, 1.09] + hole.mean(0)
    flat, f = sheet(a[~inside(a, grown)], [hole])
    # Seen from the right, z grows to the left.
    skin = piece('pintura', at(flat), f[:, ::-1], edge=.5)
    flat2, f2 = sheet(a[~inside(a, grown)], [grown])
    lining = piece('forro', at(flat2, -.022), f2, edge=.5)
    o = hole.mean(0)
    along = np.roll(hole, -1, 0) - np.roll(hole, 1, 0)
    away = np.c_[along[:, 1], -along[:, 0]] / np.linalg.norm(along, axis=1, keepdims=True)
    grow = lambda by: hole + away * by
    # Black rubber around the glass: out, over and in.
    rim = [at(grow(.020), .001), at(grow(.017), .008), at(grow(.002), .009), at(grow(-.008), .003), at(grow(-.010), -.006), at(grow(.022), -.024)]
    rubber = grid('plastico', rim, True)
    centre = at(o[None], -.001)
    pane = at(grow(-.004), -.001)
    glass = piece('vidrio', np.r_[pane, centre], [[i, (i + 1) % len(pane), len(pane)] for i in range(len(pane))])
    return [skin, lining, rubber, glass]


def body(parts):
    out = []
    for p in parts:
        kind, lo, hi = p['kind'], p['low'], p['high']
        mid = (lo + hi) / 2
        p = {**p, 'v': p['v'] * [-1, 1, -1] + [0, 0, MIDDLE], 'n': p['n'] * [-1, 1, -1]}
        tail, nose = lo[2] > 2.3, hi[2] < -1.95
        if kind.startswith('rueda') or kind in ('llanta', 'repuesto'):
            continue
        if kind == 'vidrio' and abs(mid[0]) > .6 and mid[2] > .3:
            continue
        # Bull bar, rack, ladder, carrier of the spare wheel, flaps and side lamps.
        if kind == 'acero' and (nose or lo[1] > 1.5 or tail or mid[1] < .63 and hi[2] - lo[2] < .02):
            continue
        if kind == 'rin' and (tail or nose or lo[1] > 1.5) or kind == 'plastico' and (lo[1] > .9 and lo[2] > 2.7 or hi[1] < .65 and hi[2] - lo[2] < .03):
            continue
        if kind in ('plastico', 'cromo', 'chasis') and lo[1] > 1.45 and .44 < lo[2] < 2.3 and abs(mid[0]) > .6:
            continue
        if kind in ('direccional', 'plastico') and -1.07 < lo[2] and hi[2] < -.99 and abs(mid[0]) > .8:
            continue
        if kind == 'plastico' and tail and hi[1] < .76 and hi[2] > 2.65 or kind in ('stop', 'direccional', 'chasis') and lo[2] > 2.68:
            continue
        # The steps are drawn again, in white.
        if kind in ('acero', 'chasis') and hi[1] < .51 and .6 < abs(mid[0]) and hi[2] < 1:
            continue
        if kind == 'plastico' and nose and lo[1] > .87 and hi[1] < 1.15 and (hi[0] - lo[0] > 1.25 or hi[1] - lo[1] > .23 and hi[0] - lo[0] < .3):
            p['kind'] = 'marco'
        if kind == 'plastico' and lo[1] > 1.34 and hi[1] < 1.56 and abs(mid[0]) > .9:
            p['kind'] = 'cromo'
        if kind == 'forro':
            keep = [slice_off(p, 2, .30, -1), slice_off(slice_off(p, 2, .30, 1), 1, 1.335, -1)]
            upper = slice_off(slice_off(p, 2, .30, 1), 1, 1.335, 1)
            # The walls went with their two windows. The ceiling and the tail stay.
            t = upper['v'][upper['f']]
            wall = (abs(np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0]) @ [1, 0, 0]) > .8 * np.linalg.norm(np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0]), axis=1)) & (abs(t[..., 0]).min(1) > .5)
            p = join(join(*keep), {**upper, 'f': upper['f'][~wall]})
        roof = kind == 'pintura' and lo[1] > 1.8
        if kind == 'pintura' and hi[2] > 2.5 and hi[1] > 1.9:
            new = side(p)
            out += [q for s in new for q in both(s)]
            behind = slice_off(p, 2, .30, 1)
            p = join(join(slice_off(p, 2, .30, -1), slice_off(behind, 1, 1.335, -1)), slice_off(slice_off(behind, 1, 1.335, 1), 2, 2.27, 1))
        rigid = None
        if abs(mid[0]) > .79 and 1.05 < lo[1] and hi[1] < 1.2 and lo[2] > 1.98:
            rigid = -.73                 # vent of the cabin
        elif kind == 'acero' and lo[2] > 1.3 and hi[2] < 1.7:
            rigid = REAR - 1.49         # axle
        if kind == 'espejo' or p['kind'] == 'cromo' and kind == 'plastico':
            # Taller and lower mirrors, as the photograph shows.
            p['v'] = (p['v'] - [mid[0], 1.448, 0]) * [.80, 1.22, 1] + [mid[0] * .985, 1.405, 0]
        out.append(bend(p, (lambda v: v + [0, 0, rigid]) if rigid else lambda v: warp(v, roof)))
    return out


# ---- What is new --------------------------------------------------------

def wheel(x, z):
    """One wheel of the right side, its face at +X."""
    at, h = (x, TYRE, z), WIDE / 2
    # Tyre: bead, side, shoulder and tread.
    outer = [(RIM + .002, h - .030), (RIM + .010, h - .012), (RIM + .035, h - .001), (RIM + .075, h), (TYRE - .040, h - .004), (TYRE - .016, h - .014), (TYRE - .005, h - .026)]
    tread = [(TYRE - .005, h - .026), (TYRE, h - .050), (TYRE, 0), (TYRE, -h + .050), (TYRE - .005, -h + .026)]
    inner = [(r, -w) for r, w in outer[::-1]]
    parts, sides = [], 56
    turn = np.linspace(0, 2 * np.pi, sides + 1)
    for line, place in ((outer, 'letters'), (tread, 'tread'), (inner, 'plain')):
        r = np.array([q[0] for q in line])
        k = np.r_[0, np.cumsum(np.hypot(*np.diff(np.array(line), axis=0).T))]
        k /= k[-1]
        if place == 'tread':
            u, v = np.meshgrid(turn / (2 * np.pi) * 9, .5 * k)
        else:
            # The upper half of the tyre reads the first strip and the lower half the second.
            k = (r - RIM) / (TYRE - RIM)
            u, v = np.meshgrid(turn / np.pi + .5, .74 - .22 * k)
        halves = [(0, sides)] if place != 'letters' else [(0, 14), (14, 42), (42, 56)]
        for a, b in halves:
            q = np.array([[(w, r_ * np.cos(t), -r_ * np.sin(t)) for t in turn[a:b + 1]] for r_, w in line]) + at
            p = grid('llanta', q)
            # Coordinates follow the corners in the order that grid gives them.
            n, m = len(line), b - a + 1
            i, j = np.meshgrid(np.arange(n - 1), np.arange(m - 1), indexing='ij')
            c = np.stack([i * m + j, i * m + j + 1, (i + 1) * m + j + 1, (i + 1) * m + j], -1).reshape(-1, 4)
            f = np.r_[c[:, [0, 1, 2]], c[:, [0, 2, 3]]].ravel()
            shift = .25 if place == 'letters' and a == 14 else .5 if place == 'plain' else 0
            p['uv'] = np.c_[u[:, a:b + 1].ravel()[f], v[:, a:b + 1].ravel()[f] + shift * (place == 'letters')]
            if place == 'plain':
                p['uv'][:, 0] = .02
            parts.append(p)
    # Deep polished barrel, the disc far inside it and five slots.
    lip = [(RIM + .006, h - .030), (RIM + .006, h - .012), (RIM + .002, h - .007), (RIM - .004, h - .009), (RIM - .011, h - .022), (RIM - .014, h - .060), (RIM - .030, h - .078), (RIM - .034, .015)]
    parts.append(lathe('rueda pulida', lip, 'x', at, 56, edge=.75))
    parts.append(lathe('rueda oscuro', [(RIM - .012, .0), (RIM - .012, -h + .02), (RIM + .004, -h + .012)], 'x', at, 32))
    reach, deep = RIM - .034, .016
    slots = []
    for i in range(5):
        a = i * 2 * np.pi / 5
        r0, r1, half = .068, .150, .42
        ring = []
        for t in np.linspace(0, 2 * np.pi, 22, False):
            c, s = np.cos(t), np.sin(t)
            c, s = np.sign(c) * abs(c) ** .62, np.sign(s) * abs(s) ** .62
            r = (r0 + r1) / 2 + (r1 - r0) / 2 * c
            w = a + half * s * (.80 + .20 * c)
            ring.append((r * np.sin(w), r * np.cos(w)))
        slots.append(np.array(ring)[::-1])
    t = np.linspace(0, 2 * np.pi, 48, False)
    spread = np.concatenate([np.c_[r * np.sin(t), r * np.cos(t)] for r in (.045, .062, .152, reach)])
    spread = spread[~np.any([inside(spread, s) for s in slots], 0)]
    hub = .045 * np.c_[np.sin(t), np.cos(t)][::-1] * .98
    flat, f = sheet(spread, slots + [hub])
    dish = lambda q: np.c_[deep + .012 * np.cos(np.pi * np.clip((np.hypot(*q.T) - .045) / (reach - .045), 0, 1)) , q[:, 1], -q[:, 0]] + at
    parts.append(piece('rueda pulida', dish(flat), f, edge=.5))
    for s in slots:
        edge = dish(s)
        parts.append(grid('rueda rin', [edge, edge - [.016, 0, 0]], True))
    parts.append(lathe('rueda oscuro', [(reach, -.030), (.02, -.030)], 'x', at, 28))
    parts.append(lathe('rueda rin', [(.128, -.029), (.120, -.018), (.05, -.018)], 'x', at, 28))
    parts.append(lathe('rueda pulida', [(.046, .020), (.046, .046), (.041, .052), (.032, .053)], 'x', at, 28, edge=.7))
    parts.append(lathe('tapa roja', [(.033, .051), (.031, .057), (.022, .061), (.0005, .063)], 'x', at, 24))
    for i in range(6):
        a = (i + .5) * np.pi / 3
        parts.append(lathe('rueda pulida', [(.0075, .020), (.0075, .038), (.0005, .042)], 'x', (at[0], at[1] + .0595 * np.cos(a), at[2] - .0595 * np.sin(a)), 8, edge=.7))
    return parts


def bumper():
    """The white prow: a flat face in the middle and two wings that fall back."""
    # Half of the plan, from the middle out: x, z, top and foot.
    plan = [(0, -2.560, .808, .528), (.43, -2.560, .808, .528), (.455, -2.552, .808, .530), (.72, -2.400, .795, .575), (.885, -2.296, .786, .618), (.898, -2.280, .783, .626)]
    rows = []
    for x, z, top, foot in plan:
        back = -2.06 if x < .5 else -2.20 if x < .8 else z + .05
        rows.append([(x * .96, back, top + .004), (x * .985, z + .014, top), (x, z, top - .012), (x, z, foot + .014), (x * .985, z + .016, foot), (x * .96, back, foot + .004)])
    # The wings end there, closed at the tip.
    rows.append([rows[-1][i] for i in (0, 0, 0, 5, 5, 5)])
    half = grid('pintura', np.array(rows)[..., [0, 2, 1]], edge=.86)
    out = both(half)
    # Three slots in each wing, next to the fold.
    a, b = np.array(plan[2][:2]), np.array(plan[4][:2])
    for i in range(3):
        y = .735 - .040 * i
        line = lambda s, dy, lift: np.array([a[0] + (b[0] - a[0]) * s + lift * .5, y + dy - .012 * s, a[1] + (b[1] - a[1]) * s - lift * .87])
        for dy, h_, kind, lift in ((0, .0045, 'junta', .0016), (.0085, .0045, 'pintura', .0065)):
            row = [[line(s, dy - h_, .0005), line(s, dy - h_, lift), line(s, dy + h_, lift), line(s, dy + h_, .0005)] for s in np.linspace(.07, .50, 5)]
            out += both(grid(kind, row, edge=.9))
    # Arms to the frame.
    out += both(box('chasis', (.38, .58, -2.45), (.46, .68, -2.02)))
    return out


def lamps():
    """A continuous row of seven round driving lamps, on a bar over the bumper."""
    out = [rod('cromo', [(-.55, .822, -2.395), (.55, .822, -2.395)], .012)]
    for x in (0, .157, .313, .470):
        at, r = (x, .880, -2.40), .066
        shell = [(.0005, .058), (.030, .054), (.052, .034), (r - .002, .004), (r, -.006), (r - .003, -.014), (r - .010, -.015)]
        lamp = lathe('cromo', shell, 'z', at, 28, edge=.5)
        glass = lathe('reflector', [(r - .009, -.010), (.040, .012), (.0005, .020)], 'z', at, 24)
        front = lathe('lente', [(.0005, -.019), (.030, -.0175), (r - .009, -.012)], 'z', at, 24)
        foot = rod('cromo', [(x, .800, -2.40), (x, .822, -2.40)], .010)
        for part in (lamp, glass, front, foot):
            out += both(part) if x else part if isinstance(part, list) else [part]
    for p in out:
        if p['kind'] in ('reflector', 'lente'):
            # Face the road ahead.
            turn = p['n'][:, 2].mean() > 0
            if turn:
                p['n'], p['f'] = -p['n'], p['f'][:, ::-1]
    return out


def extras():
    out = []
    # White steps, thin at the front, and the white bumper of the tail.
    rows = []
    for z, wide in ((-.985, .02), (-.96, .10), (-.80, .165), (.52, .165), (.66, .10), (.69, .02)):
        rows.append([(.700, .500, z), (.700 + wide - .012, .500, z), (.700 + wide, .490, z), (.700 + wide, .462, z), (.700 + wide - .012, .452, z), (.700, .452, z)])
    out += both(grid('pintura', rows, edge=.86))
    out += both(grid('junta', [[(.735, .5015, z), (.835, .5015, z)] for z in (-.76, .46)]))
    end = 1.78
    plan = [(0, end + .155), (.60, end + .155), (.80, end + .125), (.868, end + .060), (.872, end - .12)]
    rows = [[(x * .97, .735, min(z - .03, end + .10) if x < .8 else z), (x * .99, .735, z - .012), (x, .722, z), (x, .575, z), (x * .99, .562, z - .012), (x * .97, .562, min(z - .03, end + .10) if x < .8 else z)] for x, z in plan]
    rows = [[(0 if x == 0 else q[0], q[1], q[2]) for q in row] for (x, _), row in zip(plan, rows)]
    out += both(grid('pintura', rows, edge=.86))
    out += [grid('chasis', [[(x, .733, end - .03), (x, .733, end + .135)] for x in (-.83, .83)])]
    # White flaps that carry on the lip of each wheel arch.
    for z, foot in ((-1.118, .372), (1.500, .455)):
        out += both(box('pintura', (.655, foot, z), (.853, .60, z + .016), .004))
    # The post between the quarter light and the glass of the door.
    y = np.linspace(1.338, 1.845, 6)
    edge = np.interp(y, [1.335, 1.824], [.789, .668])
    z = -.385
    post = [[(x + .004, BELT + (v - BELT) * low(z), z - .009), (x + .006, BELT + (v - BELT) * low(z), z + .009), (x - .012, BELT + (v - BELT) * low(z), z + .009), (x - .012, BELT + (v - BELT) * low(z), z - .009)] for x, v in zip(edge, y)]
    out += both(grid('plastico', post, True, edge=.9))
    return out


def outward(p):
    """Face a new closed shape away from its middle."""
    t = p['v'][p['f']]
    g = np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0])
    if (g * (t.mean(1) - p['v'].mean(0))).sum() < 0:
        return {**p, 'f': p['f'][:, ::-1], 'n': -p['n']}
    return p


def rubber():
    """Tread above; below, the two halves of the side with the white letters."""
    n = 1024
    a = Image.new('L', (n, n), 30)
    d = ImageDraw.Draw(a)
    # Road tread: four grooves and slanted cuts in the ribs.
    for v in (.19, .40, .60, .81):
        d.rectangle((0, n * .5 * v - 7, n, n * .5 * v + 7), fill=9)
    for i in range(16):
        x = i * n / 16
        for lo, hi, s in ((0, .17, 1), (.21, .38, -1), (.42, .58, 1), (.62, .79, -1), (.83, 1, 1)):
            d.line((x, n * .5 * lo, x + 30 * s, n * .5 * hi), fill=12, width=6)
    bold = next(p for p in ('/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf', '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf') if os.path.exists(p))
    for row, text in ((.52, 'BFGoodrich'), (.77, 'Radial T/A')):
        top = n * row
        d.rectangle((0, top - 4, n, top + n * .225), fill=27)
        for k in (.04, .06, .165, .172):
            d.line((0, top + n * k, n, top + n * k), fill=38, width=2)
        # Three times as large, squeezed to the arc.
        big = Image.new('L', (2400, 300), 0)
        ImageDraw.Draw(big).text((1200, 150), text, font=ImageFont.truetype(bold, 210), fill=255, anchor='mm')
        word = big.crop(big.getbbox()).resize((int(n * (.60 if row < .6 else .46)), 66), Image.LANCZOS)
        a.paste(232, (int((n - word.width) / 2), int(top + n * .078)), word)
    return np.repeat(np.asarray(a)[..., None], 3, 2)


def build(source):
    found, _ = pieces(source)
    parts = body(found)
    new = bumper() + lamps() + extras()
    parts += [outward(p) if p['kind'] in ('pintura', 'cromo', 'chasis', 'plastico') else p for p in new]
    for p in parts:
        p['v'] = p['v'] - [0, DROP, 0]
    for z in (-1.49, REAR):
        for p in wheel(TRACK, z):
            parts += both(p)
    for p in parts:
        p['low'], p['high'] = p['v'].min(0), p['v'].max(0)
    return parts


if __name__ == '__main__':
    parts = build(sys.argv[1])
    for p in parts:
        # write() and pack.py keep the frame of the source, with its nose at +Z.
        p['v'], p['n'] = p['v'] * [-1, 1, -1], p['n'] * [-1, 1, -1]
    write(sys.argv[2], parts, rubber())
