"""Mercedes-Benz Sprinter 315 CDI (906) of 2008, the passenger van.

usage: python3 sprinter.py mercedes_sprinter_passenger.glb salida.glb

The body, glass, lamps, bumpers and mirrors come from "Mercedes Sprinter
Passenger" by kuwalol93 (CC BY 4.0,
sketchfab.com/3d-models/d3029b62317c4956bd0a28140ffef83d), set to the sizes of
the real van: 5910 long, 1993 wide, 3665 between axles. It is a light model, so
its panels are rounded here, and the wheels, grille, wipers, door gaps, hinges,
rail of the sliding door and badges are drawn. The game draws the cabin.
"""
import os
import sys

import numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components

sys.path[:0] = [os.path.dirname(os.path.abspath(__file__)), os.path.dirname(os.path.dirname(os.path.abspath(__file__)))]
import redondo
from glb import load
from malla import Car, along, line, rounded, spline, unit

BASE, SCALE, RADIUS, TRACK = 3.665, 5.910 / 10.5748, .352, 1.71
c = Car()


def place(v):
    """From the file to our axes: x back from the front axle, y left, z up."""
    return np.c_[(3.895 - v[:, 2]) * SCALE, v[:, 0] * SCALE * .969, (v[:, 1] + 2.03) * SCALE * 1.05]


def islands(tri):
    ids = np.unique(tri.reshape(-1, 3).round(4), axis=0, return_inverse=True)[1].reshape(-1, 3)
    n = ids.max() + 1
    return connected_components(coo_matrix((np.ones(2 * len(ids)), (np.r_[ids[:, 0], ids[:, 1]], np.r_[ids[:, 1], ids[:, 2]])), (n, n)), False)[1][ids[:, 0]]


# Number in the file: name, kind, times each edge is cut and how sharp a fold stays.
PIECES = {
    20: ('casco', 'pintura', 5, .80), 21: ('labio', 'grafito', 2, .8), 22: ('bumper', 'grafito', 4, .72), 24: ('farola', 'lente', 4, .8), 25: ('farola', 'cuenco', 2, .8),
    27: ('cola', 'direccional', 1, .8), 30: ('bajos', 'chasis', 2, .8), 31: ('cola', 'stop', 1, .8), 32: ('ventana', 'vidrio', 2, .8),
    34: ('cola', 'stop', 3, .8), 35: ('cola', 'reversa', 3, .8), 36: ('goma', 'negro', 2, .8), 37: ('cola', 'reversa', 1, .8),
    38: ('espejo ext', 'grafito', 3, .7), 39: ('espejo luna', 'espejo', 1, .8)}
raw = {int(p['obj'].split('_')[1]): p for p in load(sys.argv[1])[0]}
shell = {}
for i, (name, mat, cuts, fold) in PIECES.items():
    p = raw[i]
    tri = place(p['v'])[p['f']]
    P, N, _ = redondo.rounded(tri, np.zeros((len(tri), 3, 2)), fold, cuts)
    # the file turns its faces out; keep them so after the smoothing
    want = np.repeat(np.c_[-p['n'][:, 2], p['n'][:, 0], p['n'][:, 1]][p['f']].mean(1)[None], len(P) // len(tri), 0).reshape(-1, 3)
    back = (N.mean(1) * want).sum(1) < 0
    P[back], N[back] = P[back][:, ::-1], -N[back][:, ::-1]
    if i == 20:
        # A fold in the file dents the tail doors behind the badges. Press them flat.
        q, n = P.reshape(-1, 3), N.reshape(-1, 3)
        y = abs(q[:, 1])
        skin = np.interp(y, [0, .1, .2, .3, .4, .5, .6, .7, .8], [4.8775, 4.875, 4.871, 4.866, 4.859, 4.850, 4.840, 4.830, 4.820])
        door = (q[:, 2] > .69) & (q[:, 2] < 1.36) & (y < .80) & (abs(q[:, 0] - skin) < .02)
        q[door, 0] = skin[door]
        n[door] = unit(np.c_[np.ones(door.sum()), np.interp(y[door], [0, .4, .8], [0, .08, .105]) * np.sign(q[door, 1]), np.zeros(door.sum())])
    if i in (20, 21):
        # The tail doors and the lips of the arches face inwards in the file.
        n = np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0])
        n /= np.linalg.norm(n, axis=1)[:, None] + 1e-12
        m = P.mean(1)
        inward = n[:, 1] * m[:, 1] < 0
        if i == 20:
            inward = (m[:, 0] > 4.5) & ((n * (m - [3.5, 0, 1.4])).sum(1) < 0) | inward & (abs(n[:, 1]) > .5) & (abs(m[:, 1]) > .8)
            inward = np.where((m[:, 0] > 4.80) & (abs(m[:, 1]) < .79) & (m[:, 2] < 1.36) & (abs(n[:, 0]) > .5), n[:, 0] < 0, inward)
        P[inward] = P[inward][:, ::-1]
        N[inward] = N[inward][:, ::-1]
        n[inward] *= -1
        N[(N * n[:, None]).sum(2) < 0] *= -1
    shell[i] = P
    # dark film on the saloon, clear glass in front
    film = P.mean(1)[:, 0] > 1.45 if mat == 'vidrio' else np.zeros(len(P), bool)
    for part, called, kind in ((~film, name, mat), (film, 'ventana salon', 'polarizado')):
        if part.any():
            c.add(called, kind, P[part].reshape(-1, 3), N[part].reshape(-1, 3), np.arange(part.sum() * 3).reshape(-1, 3), False)


# ---- where a line along one axis meets the skin, and which way that skin faces
def cast(tri, points, axis, far=1):
    """Outermost hit of each (a, b) in the other two axes: points and normals."""
    a, b = [k for k in range(3) if k != axis]
    A, B, C = tri[:, 0], tri[:, 1], tri[:, 2]
    det = (B[:, a] - A[:, a]) * (C[:, b] - A[:, b]) - (C[:, a] - A[:, a]) * (B[:, b] - A[:, b])
    ok = np.abs(det) > 1e-9
    A, B, C, det = A[ok], B[ok], C[ok], det[ok]
    face = unit(np.cross(B - A, C - A))
    face *= np.where(face[:, axis] * far < 0, -1, 1)[:, None]
    P, N = np.full((len(points), 3), np.nan), np.full((len(points), 3), np.nan)
    for i, (s, t) in enumerate(points):
        u = ((s - A[:, a]) * (C[:, b] - A[:, b]) - (C[:, a] - A[:, a]) * (t - A[:, b])) / det
        w = ((B[:, a] - A[:, a]) * (t - A[:, b]) - (s - A[:, a]) * (B[:, b] - A[:, b])) / det
        hit = np.where((u > -1e-6) & (w > -1e-6) & (u + w < 1 + 1e-6))[0]
        if len(hit):
            q = A[hit] + (B[hit] - A[hit]) * u[hit, None] + (C[hit] - A[hit]) * w[hit, None]
            k = np.argmax(q[:, axis] * far)
            P[i], N[i] = q[k], face[hit[k]]
    return P, N


def ribbon(obj, mat, tri, path, axis, far=1, width=.006, lift=.0012, mirror=True, step=.02):
    """A flat line that follows the skin: door gaps, seams and rubbers."""
    P, N = cast(tri, along(path, step), axis, far)
    ok = ~np.isnan(P[:, 0])
    start = 0
    for k in range(1, len(ok) + 1):
        # apart at holes and at jumps from one layer of the skin to another
        if k == len(ok) or ok[k] != ok[start] or (ok[k] and np.linalg.norm(P[k] - P[k - 1]) > 4 * step):
            if ok[start] and k - start > 2:
                p, n = P[start:k], N[start:k].copy()
                n[1:-1] = (n[:-2] + n[1:-1] + n[2:]) / 3
                n = unit(n)
                across = unit(np.cross(unit(np.gradient(p, axis=0)), n)) * width / 2
                c.sheet(obj, mat, [p - across + n * lift, p + across + n * lift], n.mean(0), mirror)
            start = k


side = np.concatenate([shell[i] for i in (20, 22, 27, 34, 35)])
body = shell[20]
flank = lambda pts, r=.06: rounded([(-9, 0)] + pts + [(-9, 1)], [0] + [r] * len(pts) + [0])[1:-1]

# ---- lamps: the file has plain discs, so each gets a bowl, a bulb and a ring
def lamp(at, axis, r, bulb):
    at, axis = np.array(at, float), unit(np.array(axis, float))
    u = unit(np.cross(axis, [0, 0, 1.]))
    v, a = np.cross(u, axis), np.linspace(0, 2 * np.pi, 41)
    turn = lambda rows: [[at + (u * np.cos(k) + v * np.sin(k)) * q * r + axis * d * r for k in a] for q, d in rows]
    c.sheet('farola aro', 'cromo', turn([(1.10, -.10), (1.10, .04), (1.05, .09), (.99, .06), (.97, -.02)]), axis)
    c.sheet('farola', 'faro', turn([(.98, -.02), (.80, -.17), (.55, -.29), (.30, -.36), (.001, -.38)]), axis)
    c.sheet('farola aro', 'cromo', turn([(bulb, -.34), (bulb, -.10), (bulb * .8, -.02), (.001, .0)]), axis)


lamp((-.744, .732, .989), (-.90, .40, .12), .094, .26)
lamp((-.824, .617, .892), (-1, 0, 0), .034, .34)
lamp((-.728, .710, .622), (-1, .10, 0), .048, .24)

# ---- doors. The sliding one is on the right, the filler of the tank on the left.
FRONT = [(.47, .30), (.47, .60), (.41, .84), (.26, 1.07), (.05, 1.295)]
c_gap = lambda path, mirror=True, sign=1, tri=side, **k: ribbon('detalle junta', 'hueco', tri, path, 1, sign, mirror=mirror, **k)
c_gap(spline(FRONT, .02))
c_gap(rounded([(.74, 2.262), (1.385, 2.262), (1.385, .30)], [0, .10, 0]))
c_gap([(1.435, .30), (1.435, 2.30)], False)
for path in (rounded([(1.435, .30), (1.435, 2.30), (2.775, 2.30), (2.775, .30)], [0, .08, .08, 0]), ):
    c_gap(path, False, -1)
FLAP = rounded([(1.50, .93), (1.68, .93), (1.68, 1.13), (1.50, 1.13)], .03)
c_gap(np.r_[FLAP, FLAP[:1]], False, step=.008, width=.004)
ribbon('moldura riel', 'negro', body, [(2.80, 1.262), (4.40, 1.262)], 1, -1, width=.034, lift=.004, mirror=False)
ribbon('moldura riel', 'hueco', body, [(2.80, 1.262), (4.40, 1.262)], 1, -1, width=.012, lift=.0055, mirror=False)
# pillars between the panes of the saloon, black behind the glass
for x in (2.735, 3.66):
    ribbon('moldura paral', 'negro', shell[32], [(x, 1.385), (x, 2.195)], 1, 1, width=.075, lift=.002)
# gutter along the roof
ribbon('moldura canal', 'negro', body, [(1.44, 2.345), (4.62, 2.345)], 1, 1, width=.012, lift=.001)

# ---- rear doors
tail = np.concatenate([shell[i] for i in (20, 32)])
rear = lambda path, **k: ribbon('detalle junta', 'hueco', tail, path, 0, 1, **k)
rear([(0, .52), (0, 2.47)], mirror=False, width=.010)
rear(rounded([(0, .505), (.775, .505), (.765, 1.6), (.705, 2.47), (0, 2.47)], [0, .05, .3, .08, 0]))
for z in (.72, 1.27, 2.32):
    p, n = cast(body, [(np.interp(z, [.5, 1.6, 2.47], [.80, .79, .725]), z)], 0)
    c.box('detalle bisagra', 'grafito', p[0] + [.006, 0, 0], (.034, .075, .046), .008, cells=1)
p, _ = cast(body, [(0., 1.09)], 0)
# pocket of the number plate and its lamp
for y, z, w, h in ((0, .985, .56, .016),):
    q, _ = cast(body, [(y + .01, z)], 0)
    c.box('moldura placa', 'negro', q[0] + [.012, -.01, 0], (.035, w, h * 2), .008, cells=1, mirror=False)


# ---- the star
def star(at, r, right, up, deep=.010):
    at, right, up = np.array(at, float), unit(np.array(right, float)), unit(np.array(up, float))
    out = -np.cross(right, up)
    spot = lambda u, v, w: at + right * u + up * v + out * w
    a = np.linspace(0, 2 * np.pi, 49)[:-1]
    ring = np.array([[spot((r - .07 * r + .07 * r * np.cos(b)) * np.cos(k), (r - .07 * r + .07 * r * np.cos(b)) * np.sin(k), deep * .5 * np.sin(b)) for k in np.r_[a, a[:1]]] for b in np.linspace(0, 2 * np.pi, 11)])
    c.sheet('emblema estrella', 'cromo', ring, None, False)
    v, f = [], []
    for k in range(3):
        t = np.pi / 2 + k * 2 * np.pi / 3
        tip = [np.cos(t) * r * .93, np.sin(t) * r * .93]
        for s in (-1, 1):
            b = [np.cos(t + s * np.pi / 3) * r * .115, np.sin(t + s * np.pi / 3) * r * .115]
            i = len(v)
            v += [spot(0, 0, deep), spot(*tip, deep * .35), spot(*b, 0)]
            f.append([i, i + 1, i + 2] if s < 0 else [i, i + 2, i + 1])
    v, f = np.array(v), np.array(f)
    g = np.cross(v[f][:, 1] - v[f][:, 0], v[f][:, 2] - v[f][:, 0]) @ out
    f[g < 0] = f[g < 0][:, ::-1]
    c.solid('emblema estrella', 'cromo', v, f, 5, False)


# ---- grille: four slats with a bright lip, a dark pit behind, the star before them
p = raw[23]
MOUTH = redondo.rounded(place(p['v'])[p['f']], np.zeros((len(p['f']), 3, 2)), .8, 6)[0]
c.add('persiana', 'hueco', MOUTH.reshape(-1, 3) + [.045, 0, 0], np.tile([-1., 0, 0], (len(MOUTH) * 3, 1)), np.arange(len(MOUTH) * 3).reshape(-1, 3), False)


def mouth(y, z):
    return cast(MOUTH, np.c_[y, z], 0, -1)[0]


def slat(z, tall, out, mat, deep=.03, obj='persiana'):
    y = np.linspace(-.60, .60, 121)
    row = mouth(y, np.full(121, z))
    ok = ~np.isnan(row[:, 0])
    row = row[ok]
    row = np.stack([np.interp(np.linspace(row[0, 1] - .004, row[-1, 1] + .004, 61), row[:, 1], row[:, k]) for k in range(3)], 1)
    rise, proud = np.array([-.5, -.5, -.3, .1, .4, .5, .5]) * tall, np.array([-deep, -.004, .002, .004, 0, -.006, -deep])
    c.sheet(obj, mat, np.array([row + [-(out + b), 0, a] for a, b in zip(rise, proud)]), (-1, 0, 0), False)


for z in (.835, .905, .975, 1.040):
    slat(z, .036, -.006, 'grafito')
    slat(z - .015, .006, .0005, 'cromo', .01)
at = mouth([.001], [.935])[0]
star(at + [-.020, 0, 0], .098, (0, 1, 0), (0, 0, 1), .014)
c.lathe('emblema base', 'grafito', [(0, -.012), (.05, -.012), (.05, .03)], at, 24, axis=0)
# the opening in the bumper: a net of bars
p = raw[28]
NET = redondo.rounded(place(p['v'])[p['f']], np.zeros((len(p['f']), 3, 2)), .8, 4)[0]
c.add('persiana', 'hueco', NET.reshape(-1, 3) + [.03, 0, 0], np.tile([-1., 0, 0], (len(NET) * 3, 1)), np.arange(len(NET) * 3).reshape(-1, 3), False)
for z in np.arange(.585, .68, .017):
    q = cast(NET, np.c_[np.linspace(-.42, .42, 43), np.full(43, z)], 0, -1)[0]
    q = q[~np.isnan(q[:, 0])]
    if len(q) > 3:
        c.sheet('persiana', 'negro', [q + [.004, 0, -.0028], q + [-.002, 0, 0], q + [.004, 0, .0028]], (-1, 0, 0), False)
for y in np.linspace(-.38, .38, 27):
    q = cast(NET, np.c_[np.full(9, y), np.linspace(.57, .68, 9)], 0, -1)[0]
    q = q[~np.isnan(q[:, 0])]
    if len(q) > 2:
        c.sheet('persiana', 'negro', [q + [.006, -.0025, 0], q + [.002, 0, 0], q + [.006, .0025, 0]], (-1, 0, 0), False)

# ---- bonnet: its joint, the two air intakes and the washers
p = raw[29]
VENT = redondo.rounded(place(p['v'])[p['f']], np.zeros((len(p['f']), 3, 2)), .8, 3)[0]
c.add('persiana capo', 'negro', VENT.reshape(-1, 3), np.tile(unit(np.array([-.4, 0, 1.])), (len(VENT) * 3, 1)), np.arange(len(VENT) * 3).reshape(-1, 3), False)
for x in np.arange(-.455, -.31, .021):
    q = cast(VENT, np.c_[np.full(30, x), np.linspace(.33, .71, 30)], 2)[0]
    q = q[~np.isnan(q[:, 0])]
    if len(q) > 3:
        c.sheet('persiana capo', 'hueco', [q + [-.004, 0, .002], q + [.004, 0, .003]], (0, 0, 1))
ribbon('detalle junta', 'hueco', body, spline([(-.13, .835), (-.34, .800), (-.56, .728), (-.735, .628)], .02), 2, 1)

# ---- wipers at rest, low on the screen
SCREEN = shell[32][shell[32][..., 0].max(1) < .70]
SCREEN = SCREEN[np.abs(SCREEN[..., 1]).max(1) < .86]


def on_screen(y, z, lift):
    q, n = cast(SCREEN, [(y, z)], 0, -1)
    return q[0] + n[0] * lift


for y0, y1, y2 in ((.62, .16, .56), (-.06, -.56, -.10)):
    foot = on_screen(y0, 1.515, .02) + [-.03, 0, -.03]
    tip = [on_screen(y, z, .012) for y, z in zip(np.linspace(y1 + .02, y2 + .02, 9), np.linspace(1.56, 1.525, 9))]
    c.lathe('escobilla', 'negro', [(0, .03), (.016, .028), (.018, 0)], foot, 14, axis=2)
    c.sweep('escobilla', 'negro', along([foot + [0, 0, .02], (foot + tip[4]) / 2 + [-.02, 0, .03], tip[4] + [-.012, 0, .008]], count=9), [(-.007, -.004), (.007, -.004), (.005, .004), (-.005, .004)], mirror=False)
    c.sweep('escobilla', 'negro', np.array(tip), [(-.004, -.010), (.004, -.010), (.005, .006), (-.005, .006)], mirror=False)

# ---- letters on the rear doors, as the works fixed them
back = lambda y, z: cast(body, [(y, z)], 0)[0][0]
star(back(.001, 1.205) + [.004, 0, 0], .052, (0, -1, 0), (0, 0, 1), .008)
for text, y0, pitch in (('SPRINTER', -.36, .043), ('315 CDI', .62, .040)):
    for i, letter in enumerate(text):
        if letter != ' ':
            y = y0 - i * pitch
            (p, q), z = (back(y + .015, 1.195), back(y - .015, 1.195)), 0
            c.letters('letrero', 'cromo', letter, (p + q) / 2 + [.0012, 0, 0], .040, q - p, back(y, 1.215) - back(y, 1.175), .004)

# ---- wheels: 235/65 R16 on steel rims with the maker's cover of six slots
half = .1175
tyre = [(.205, .083), (.214, .094), (.228, .1), (.262, half), (.300, half + .001), (.327, .107), (.343, .094)]
for g in (.062, .021):
    tyre += [(RADIUS - .001, g + .014), (RADIUS, g + .006), (RADIUS - .009, g + .004), (RADIUS - .009, g - .004), (RADIUS, g - .006)]
tyre += [(r, -w) for r, w in reversed(tyre)]
for x in (0, BASE):
    at = np.array([x, TRACK / 2, RADIUS])
    c.lathe('llanta', 'llanta', tyre, at, 72, 30, True)
    c.lathe('rueda', 'rin', [(.207, -.088), (.213, .080), (.217, .090), (.212, .095), (.203, .088), (.196, .066), (.188, .058)], at, 64, 30, True)
    c.lathe('rueda', 'rin', [(.190, .058), (.176, .070), (.150, .079), (.115, .082), (.085, .078), (.074, .072), (.070, .080), (.062, .088), (.040, .091), (0, .092)], at, 64, 30, True)
    for k in range(6):
        t = k * np.pi / 3 + np.pi / 6
        # a slot between two spokes, wider at the rim
        rows = []
        for r in np.linspace(.108, .180, 8):
            w = np.interp(r, [.108, .118, .170, .180], [.05, .13, .235, .17])
            lift = np.interp(r, [.085, .115, .150, .176, .190], [.078, .082, .079, .070, .058])
            rows.append([at + [r * np.cos(t + s * w), lift + .0012, r * np.sin(t + s * w)] for s in np.linspace(-1, 1, 9)])
        c.sheet('rueda', 'hueco', rows, (0, 1, 0))
        t += np.pi / 6
        c.lathe('rueda', 'cromo', [(0, .088), (.008, .087), (.010, .074)], at + [.055 * np.cos(t), 0, .055 * np.sin(t)], 6, 20, True)
    c.lathe('rueda freno', 'negro', [(0, .02), (.150, .02), (.150, -.05), (0, -.05)], at, 40, 30, True)

# ---- under the floor, so that daylight does not show between the wheels
c.box('bajos', 'chasis', (1.83, 0, .39), (5.2, 1.0, .10), .02, cells=1, mirror=False)
c.box('bajos', 'chasis', (1.835, 0, .47), (2.55, 1.80, .05), .01, cells=1, mirror=False)
c.box('bajos', 'chasis', (4.45, 0, .50), (.75, 1.60, .05), .01, cells=1, mirror=False)
c.rod('escape', 'chasis', [(1.4, -.55, .36), (3.0, -.60, .36), (3.2, -.88, .33)], .035, 14, mirror=False)

if __name__ == '__main__':
    tone = lambda *rgb, **more: dict(rgb=rgb, **more)
    c.save(sys.argv[2], dict(pintura=tone(236, 236, 232), vidrio=tone(20, 28, 26, alpha=.5), polarizado=tone(10, 12, 14, alpha=.8), lente=tone(220, 230, 235, alpha=.25), faro=tone(214, 218, 222), cuenco=tone(90, 92, 95), stop=tone(150, 10, 16),
                             direccional=tone(214, 104, 14), reversa=tone(226, 226, 222), llanta=tone(30, 30, 32), rin=tone(178, 181, 185), cromo=tone(200, 202, 206, metal=.9, rough=.2), negro=tone(26, 26, 28),
                             chasis=tone(26, 26, 28), grafito=tone(62, 64, 68), hueco=tone(9, 9, 10), espejo=tone(180, 190, 200, metal=1, rough=.05)))
    print({' '.join(k): n for k, n in c.count().items()})
