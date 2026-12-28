"""Turn the 1979 Dodge Aspen from Sketchfab into the Dodge Dart of Colombia.

usage: python3 dart.py <aspen.glb> <dart.glb>

Colmotores sold the Aspen as the new Dart. The source is a complete car, with
spare parts, engine and odd wheels that nobody sees here. This keeps the body
and the cabin, puts four equal wheels under it, brings the body down to the
height of the real one, and cuts the roof along the line of the vinyl top that
only the Special Edition wears. The American badges, plates and stickers go.

The result is in metres, nose at -Z, and names its materials by kind of piece,
as reglas.py expects.
"""
import json
import os
import re
import struct
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from glb import load

LENGTH = 5.11
SCALE = LENGTH / 5.626
CENTRE = np.array([0, -.76, -.2])  # on the ground, between the axles
LOWER = .035
HUB = np.array([.853, -.395, -1.797])  # the right front wheel, in the source
BASE = 1.6
# The vinyl ends here on the pillar behind the doors, and here over the screen.
BELT, BROW = .372, .772

# First match wins, on "object|material" of the source.
KINDS = [
    (r'^(eng|extra|hub_|steely|magnum|hubcap003|bump_\w+_bump|movsteer|rear_glass001|gauges)|default_day|sticker', None),
    (r'^f_shake\S*\|f_shake\S*\.2$', 'negro'), ('^f_shake', None),
    (r'^chassis_chassis.(0|10)_', None), (r'^interior_interior.0_', None), (r'^boot_ok_door_lf_ok.1', None),
    (r'\|door_lf_ok.4|\|Object103.8', None),
    (r'chassis_door_lf_ok.1', 'TRIM'), (r'\|door_lf_ok.1|\|interior.0|\|bonnet_ok.0|\|wing_rf_ok.4', 'cromo'),
    (r'\|door_lf_ok.2', 'espejo'), (r'^Object001_primary_0', 'SHELL'), (r'\|primary$|\|Object001.1', 'pintura'),
    (r'\|glass$', 'vidrio'), (r'\|wing_rf_ok.6|\|wing_lf_ok.6', 'LAMP'), (r'\|wing_[lr]f_ok.7', 'direccional'),
    (r'\|wing_rf_ok.2', 'cromo'), (r'^wing\S+\|wing_rf_ok.5', 'direccional'), (r'^Object076_wing_rf_ok.5', 'stop'),
    (r'\|wing_rf_ok.3', 'cromo'), (r'\|Object103.[45]', 'reversa'), (r'\|glass.00[34]|\|Object103', 'stop'),
    (r'\|door_lf_ok.5', 'HANDLE'), (r'\|secondary$', 'tablero'), (r'\|interior.8', 'BEZEL'), (r'\|interior.6', 'mandos'), (r'\|interior.7', 'cromo'),
    (r'\|secondary.005', 'puerta'), (r'\|secondary.003', 'tela'), (r'\|secondary.002', 'cielo'),
    (r'\|secondary.004', 'BITS'), (r'\|secondary.001', 'alfombra'), (r'\|interior.1', 'tapete'), ('', 'negro')]


def divide(P, N, way, base):
    """Split along a plane. Both sides, cutting the faces that cross it."""
    d = P @ np.array(way, float) + base
    sides = []
    for sign in (1, -1):
        h_ = d * sign
        keep = (h_ >= 0).all(1)
        points, normals = [P[keep]], [N[keep]]
        for p, n, h in zip(*(a[(h_ > 0).any(1) & ~keep] for a in (P, N, h_))):
            loop = []
            for i in range(3):
                j = (i + 1) % 3
                if h[i] >= 0:
                    loop.append((p[i], n[i]))
                if (h[i] >= 0) != (h[j] >= 0):
                    t = h[i] / (h[i] - h[j])
                    loop.append((p[i] + (p[j] - p[i]) * t, n[i] + (n[j] - n[i]) * t))
            for i in range(1, len(loop) - 1):
                points.append(np.stack([loop[k][0] for k in (0, i, i + 1)])[None])
                normals.append(np.stack([loop[k][1] for k in (0, i, i + 1)])[None])
        sides.append((np.concatenate(points), np.concatenate(normals)))
    return sides


out = {}


def add(kind, P, N):
    if len(P):
        out.setdefault(kind, []).append((P, N))


wheel = {}
for p in load(sys.argv[1])[0]:
    name = p['obj'] + '|' + p['mat']
    P, N = p['v'][p['f']], p['n'][p['f']]
    at = P.mean(1)
    if re.search('^hubcap2?_', name):
        # One corner carries several wheels at once: the steel one with its
        # small cap, and the full cover with the white band.
        full = name.startswith('hubcap_')
        kind = next((k for m, k in (('chassis.0', 'llanta'), ('chassis.10', 'rin'), ('hubcap2.2', 'tapa'), ('hubcap.4', 'copa'), ('hubcap.1', 'banda')) if p['mat'] == m), None)
        if kind and full == (kind in ('copa', 'banda')):
            wheel[kind] = P - HUB, N
        continue
    kind = next(k for pattern, k in KINDS if re.search(pattern, name))
    if kind is None:
        continue
    if kind == 'TRIM':
        wiper = (at[:, 2] < -.75) & (at[:, 1] > .27) & (abs(at[:, 0]) < .8)
        add('escobilla', P[wiper], N[wiper])
        add('cromo', P[~wiper], N[~wiper])
    elif kind == 'LAMP':
        lamp = (at[:, 2] < -2.55) & (abs(at[:, 0]) > .635)
        add('faro', P[lamp], N[lamp])
        add('direccional', P[~lamp], N[~lamp])
    elif kind == 'BEZEL':
        # The face of the dash, up to the middle, with its knobs and switches. The
        # rest are vents and the column. The lever by the wheel goes: the game
        # draws one for the automatic alone.
        dash = (at[:, 2] < -.835) & (at[:, 0] < .02)
        knob = np.zeros(len(P), bool)
        for x, y in ((-.724, .117), (-.241, .139), (-.192, .14)):
            knob |= (abs(at[:, 0] - x) < .022) & (abs(at[:, 1] - y) < .022)
        knob &= at[:, 2] > np.where(at[:, 0] < -.5, -.9465, -.905 + (at[:, 0] + .175) * .17 - .0145)
        switch = np.zeros(len(P), bool)
        for x, y in ((-.677, .127), (-.665, .128), (-.578, .127), (-.231, .28), (-.199, .245), (-.142, .28)):
            switch |= (abs(at[:, 0] - x) < .011) & (abs(at[:, 1] - y) < .011) & (N[:, :, 2].min(1) < .999)
        switch &= dash & ~knob & (np.ptp(P, 1).max(1) < .04)
        lever = (at[:, 2] > -.735) & (at[:, 2] < -.6) & (at[:, 0] > -.35) & (at[:, 0] < -.2)
        add('perilla', P[dash & knob], N[dash & knob])
        add('mandos', P[switch], N[switch])
        add('panel', P[dash & ~knob & ~switch], N[dash & ~knob & ~switch])
        add('negro', P[~dash & ~lever], N[~dash & ~lever])
    elif kind == 'HANDLE':
        # Winders and pulls on the inner side of the doors.
        inside = (abs(at[:, 0]) < .9) & (abs(at[:, 0]) > .77) & (abs(at[:, 2]) < .8) & (at[:, 1] < .33)
        add('manija', P[inside], N[inside])
        add('negro', P[~inside], N[~inside])
    elif kind == 'BITS':
        visor, winder = at[:, 1] > .6, (abs(at[:, 0]) > .74) & (at[:, 1] < .3)
        belt = visor & (abs(at[:, 0]) > .62)
        visor &= ~belt
        add('cielo', P[visor], N[visor])
        add('cromo', P[winder], N[winder])
        rest = ~visor & ~winder
        add('correa', P[rest], N[rest])
    elif kind == 'SHELL':
        # The skin looks out, and the same sheet has an inner face over the seats.
        g = np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0])
        g /= np.maximum(np.linalg.norm(g, axis=1, keepdims=True), 1e-9)
        away = at - [0, .35, .45]
        away[:, 0] *= 1.4
        inner = ((g * away).sum(1) < 0) & (at[:, 1] > BELT)
        add('cielo', P[inner], N[inner])
        (P, N), low = divide(P[~inner], N[~inner], (0, 1, 0), -BELT)
        add('pintura', *low)
        (P, N), front = divide(P, N, (0, 0, 1), -.75)
        top, pillar = divide(*front, (0, 1, 0), -BROW)
        add('pintura', *pillar)
        add('vinilo', P, N)
        add('vinilo', *top)
    elif kind == 'cromo':
        # The maker's emblem behind the front wheels.
        mark = (abs(at[:, 0]) > .93) & (abs(at[:, 1] + .095) < .06) & (abs(at[:, 2] + 1.223) < .07)
        add(kind, P[~mark], N[~mark])
    elif kind == 'tapete':
        # Mats and pedals; the same black tops the visors.
        high = at[:, 1] > .5
        add('cielo', P[high], N[high])
        add(kind, P[~high], N[~high])
    elif kind == 'cielo':
        # The shelf under the rear glass goes with the dash, not with the roof.
        shelf = (at[:, 1] < .43) & (at[:, 2] > .8)
        add('tablero', P[shelf], N[shelf])
        add(kind, P[~shelf], N[~shelf])
    else:
        add(kind, P, N)

for kind, (P, N) in wheel.items():
    for s in (-1, 1):
        for end in (0, 2 * BASE):
            # Half a turn, not a mirror, takes the outer face to the left.
            flip = [s, 1, s]
            add(kind, P * flip + HUB * [s, 1, 1] + [0, 0, end], N * flip)

names = sorted(out)
g = {'asset': {'version': '2.0', 'generator': 'dart.py'}, 'scene': 0, 'scenes': [{'nodes': list(range(len(names)))}],
     'nodes': [], 'meshes': [], 'accessors': [], 'bufferViews': [], 'materials': [{'name': k, 'doubleSided': True} for k in names]}
blob = b''


def store(data, kind, component, **more):
    global blob
    g['bufferViews'].append({'buffer': 0, 'byteOffset': len(blob), 'byteLength': data.nbytes})
    g['accessors'].append({'bufferView': len(g['bufferViews']) - 1, 'componentType': component, 'count': len(data), 'type': kind, **more})
    blob += data.tobytes()
    return len(g['accessors']) - 1


for i, k in enumerate(names):
    P, N = (np.concatenate(q) for q in zip(*out[k]))
    P = (P - CENTRE) * SCALE
    if k not in ('llanta', 'rin', 'tapa', 'copa', 'banda'):
        P = P - [0, LOWER, 0]
    print(k, len(P), P.min((0, 1)).round(3), P.max((0, 1)).round(3))
    used, index = np.unique(np.c_[P.reshape(-1, 3), N.reshape(-1, 3)].astype('<f4'), axis=0, return_inverse=True)
    v = np.ascontiguousarray(used[:, :3])
    g['meshes'].append({'primitives': [{'attributes': {
        'POSITION': store(v, 'VEC3', 5126, min=v.min(0).tolist(), max=v.max(0).tolist()),
        'NORMAL': store(np.ascontiguousarray(used[:, 3:]), 'VEC3', 5126)},
        'indices': store(index.ravel().astype('<u4'), 'SCALAR', 5125), 'material': i}]})
    g['nodes'].append({'name': 'dart', 'mesh': i})
g['buffers'] = [{'byteLength': len(blob)}]
text = json.dumps(g, separators=(',', ':')).encode()
text += b' ' * (-len(text) % 4)
with open(sys.argv[2], 'wb') as f:
    f.write(struct.pack('<4sII', b'glTF', 2, 28 + len(text) + len(blob)) + struct.pack('<I4s', len(text), b'JSON') + text
            + struct.pack('<I4s', len(blob), b'BIN\0') + blob)
