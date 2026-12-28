"""Model the Renault Twingo, phase 2, and pack it for the web game.

usage: python3 twingo.py public/carros/twingo [twingo.glb]
       python3 twingo.py --trafico twingo_trafico.glb   (a light one, for traffic)

The car is made here from measures and photos; no other model is used. The
steps are cuerpo.py (outer shape), carroceria.py (panels, windows, lamps and
badges), piezas.py (wheels and fittings), cabina.py (cabin), tablero.py (dash) and aligera.py
(fewer faces), with detalle.py for what shows from close by. Writes car.bin, in the format of tools/carros/pack.py, and the
same faces as a GLB for other uses.
Needs numpy, scipy, scikit-image, shapely 2.1 and fast-simplification.
"""
import json
import os
import struct
import sys
from concurrent.futures import ProcessPoolExecutor

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import cabina
import carroceria
import detalle
import piezas
import tablero
from aligera import thin
from colores import EDITIONS, GRAINS, LOOKS, TONES
from cuerpo import BASE, RADIUS, skin as surface

TRACK = .697
SKIN = {'pintura': 24000, 'negro': 7500, 'vidrio': 2600, 'junta': 13000, 'stop': 1500, 'stopclaro': 300, 'ambar': 300, 'lente': 800, 'franja': 1500, 'direccional': 200, 'manija': 200}


# The light car keeps the same lines between pieces, with fewer points.
LIGHT = len(sys.argv) > 1 and sys.argv[1] == '--trafico'
if LIGHT:
    SKIN = {'pintura': 5200, 'negro': 1500, 'vidrio': 500, 'junta': 2500, 'stop': 260, 'lente': 200, 'franja': 500, 'direccional': 80, 'manija': 60, '': .5}


def lighter(share):
    if not LIGHT:
        return share
    return {k: lighter(v) for k, v in share.items()} if isinstance(share, dict) else share * .16 if share <= 1 else share * .12


def outer():
    skin = carroceria.build()
    if LIGHT:
        # Traffic draws one side of each face. The wells show both, a little
        # apart, or an importer would drop the second as a copy.
        wells = {k: (np.r_[P, P[:, ::-1] - N[:, ::-1] * .002], np.r_[N, -N[:, ::-1]]) for k, (P, N) in thin(piezas.wells(skin), .1, .001).items()}
        return {'skin': thin(skin, SKIN, .0016, surface, longest=.4), 'wells': wells, 'lining': cabina.lining(skin)}
    wells = piezas.wells(skin)
    lining = cabina.lining(skin)
    return {'skin': thin(skin, SKIN, .0005, surface), 'wells': thin(wells, .12), 'lining': lining}


def lined(m):
    if LIGHT:
        return thin(m, {'puerta': 700, 'techo': 600, 'pinturadentro': 120, 'oscuro': 900, 'boca': .05}, .003, surface, cabina.THICK, .4)
    return thin(m, {'puerta': 6000, 'techo': 7500, 'pinturadentro': 700, 'oscuro': 3600, 'boca': .15}, .0006, surface, cabina.THICK)


SHARES = {
    'bowls': (carroceria.bowls, {'': 1}), 'marks': (carroceria.marks, 1), 'wheel': (piezas.wheel, {'llanta': 1, 'letrallanta': 1, '': .5}), 'mirror': (piezas.mirror, {'negro': 1800, 'espejo': 1}),
    'wipers': (piezas.wipers, 1), 'aerial': (piezas.aerial, 1), 'extras': (piezas.extras, {'stop': 360, 'negro': 120, '': 1}), 'floor': (cabina.floor, .5),
    'dashParts': (tablero.fixtures, 1), 'dash': (tablero.dash, {'tablero': 23000, 'oscuro': 1600, 'boca': 2200, '': 1}), 'console': (tablero.console, {'tablero': 3400, 'moldura': 2600, 'oscuro': .2, '': .3}), 'seats': (cabina.seats, {'tela': 6500, 'lado': 7500, 'oscuro': 400, '': 1}),
    'belts': (cabina.belts, 1), 'fittings': (cabina.fittings, {'techo': 1, '': .4}), 'rearMirror': (cabina.rearMirror, .5), 'display': (tablero.display, 1), 'steering': (tablero.steering, {'timon': 8500, '': 1}),
}

if LIGHT:
    SHARES['wheel'] = (lambda: piezas.wheel(True)), .42
    SHARES['bowls'] = carroceria.bowls, .3
else:
    SHARES.update({'outside': (detalle.outside, {'metal': 700, '': 1}), 'heater': (detalle.heater, 1), 'dashDetails': (tablero.details, 1), 'radio': (tablero.radioName, 1), 'doorDetails': (detalle.doorDetails, {'puerta': 3600, '': 1}),
                   'stitches': (detalle.stitches, 1), 'mats': (detalle.mats, 1), 'trim': (detalle.trim, 1)})


def make(name):
    if name == 'skin':
        return outer()
    build, share = SHARES[name]
    return {name: thin(build(), lighter(share), .0012 if LIGHT else .0002, longest=.4 if LIGHT else .09)}


def place(piece, kind):
    if piece == 'wheel':
        return 'llanta'
    if piece == 'steering':
        return 'volante'
    if piece == 'rearMirror' or kind == 'palanca':
        return 'retrovisor'
    if kind in ('vidrio', 'lente'):
        return 'vidrios'
    if kind == 'limpia':
        return 'limpiabrisas'
    return 'interior' if piece in ('floor', 'dash', 'console', 'seats', 'belts', 'fittings', 'display', 'lining', 'dashParts', 'dashDetails', 'radio', 'doorDetails', 'stitches', 'mats', 'trim') else 'carroceria'


def look(part, kind):
    if part in ('interior', 'volante', 'retrovisor') and kind not in ('cromo', 'espejo', 'pinturadentro'):
        return 'interior'
    return LOOKS.get(kind, 'interior')


def drawn(P, tile):
    """Coordinates for the grain: each face takes those of the plane it is
    nearest to, seen from the side, from above or from the front."""
    G = abs(np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0]))
    ax = G.argmax(1)
    pairs = np.array([[2, 1], [0, 2], [0, 1]])[ax]
    return (np.take_along_axis(P, np.repeat(pairs[:, None], 3, 1), 2) / tile).reshape(-1, 2)


def pack(pieces, out):
    groups, materials = {}, {}
    for name, kinds in pieces.items():
        for kind, (P, N) in kinds.items():
            if not len(P):
                continue
            part = place(name, kind)
            groups.setdefault((part, look(part, kind) + ':' + kind), []).append((P, N))
    chunks, entries, at = [], [], 0

    def store(a):
        nonlocal at
        b = a.tobytes()
        b += bytes(-len(b) % 4)
        chunks.append(b)
        at += len(b)
        return at - len(b)
    total = 0
    for (part, material), list_ in sorted(groups.items()):
        kind = material.split(':')[1]
        tone = [round(v / 255, 4) for v in TONES.get(kind, (255, 255, 255))]
        materials[material] = {'kind': material.split(':')[0], 'color': tone, 'map': None}
        if kind in EDITIONS:
            materials[material]['editions'] = {k: v if v is False else [round(c / 255, 4) for c in v] for k, v in EDITIONS[kind].items()}
        P, N = (np.concatenate(a) for a in zip(*list_))
        grain = GRAINS.get(kind)
        if grain:
            materials[material]['grain'] = grain[0]
            flat = drawn(P, grain[1])
        else:
            flat = np.zeros((len(P) * 3, 0))
        P, N = P.reshape(-1, 3), N.reshape(-1, 3)
        corner = np.c_[P.round(5), N.round(2), flat.round(3)]
        used, i = np.unique(corner, axis=0, return_inverse=True)
        i = i.ravel()
        low, span = used[:, :3].min(0), float(np.ptp(used[:, :3], axis=0).max()) or 1
        e = {'part': part, 'material': material, 'vertices': len(used), 'indices': len(i), 'low': [round(float(v), 6) for v in low], 'span': round(span, 6)}
        e['position'] = store(np.c_[np.round((used[:, :3] - low) / span * 65535), np.zeros(len(used))].astype('<u2'))
        e['normal'] = store(np.c_[np.round(np.clip(used[:, 3:6], -1, 1) * 127), np.zeros(len(used))].astype('i1'))
        if grain:
            uv = used[:, 6:]
            wide = float(np.ptp(uv, axis=0).max()) or 1
            e['uvLow'], e['uvSpan'] = uv.min(0).round(4).tolist(), round(wide, 4)
            e['uv'] = store(np.round((uv - uv.min(0)) / wide * 65535).astype('<u2'))
        e['index'] = store(i.astype('<u2' if len(used) < 65536 else '<u4'))
        entries.append(e)
        total += len(i) // 3
        print(f'{part:13} {material:28} {len(i) // 3}')
    shell = np.concatenate([P for (part, _), v in groups.items() if part == 'carroceria' for P, _ in v])
    header = json.dumps({'parts': entries, 'materials': materials, 'files': {}, 'pivots': {'llanta': [TRACK, RADIUS, BASE]},
                         'bounds': [shell.min((0, 1)).round(3).tolist(), shell.max((0, 1)).round(3).tolist()]}, separators=(',', ':')).encode()
    header += b' ' * (-len(header) % 4)
    os.makedirs(out, exist_ok=True)
    with open(f'{out}/car.bin', 'wb') as f:
        f.write(struct.pack('<I', len(header)) + header + b''.join(chunks))
    print(total, 'triangles', round((4 + len(header) + at) / 1e6, 2), 'MB')


def glb(pieces, path):
    """The same faces, one node for each piece and kind, with plain colours."""
    data, views, access, meshes, nodes, mats, names = b'', [], [], [], [], [], {}

    def add(a, kind, target):
        nonlocal data
        views.append({'buffer': 0, 'byteOffset': len(data), 'byteLength': a.nbytes, 'target': target})
        data += a.tobytes() + bytes(-a.nbytes % 4)
        e = {'bufferView': len(views) - 1, 'componentType': 5126 if a.dtype == 'f4' else 5125, 'count': a.size if kind == 'SCALAR' else len(a), 'type': kind}
        if kind == 'VEC3':
            e['min'], e['max'] = a.min(0).tolist(), a.max(0).tolist()
        access.append(e)
        return len(access) - 1
    for name, kinds in pieces.items():
        for kind, (P, N) in kinds.items():
            if not len(P):
                continue
            if kind not in names:
                names[kind] = len(mats)
                c = [(v / 255) ** 2.2 for v in TONES.get(kind, (165, 24, 30))]
                clear = kind in ('vidrio', 'lente')
                mats.append({'name': kind, 'doubleSided': True, 'pbrMetallicRoughness': {'baseColorFactor': [*c, .3 if clear else 1], 'metallicFactor': 0, 'roughnessFactor': .5},
                             **({'alphaMode': 'BLEND'} if clear else {})})
            corner = np.c_[P.reshape(-1, 3).round(5), N.reshape(-1, 3).round(3)]
            used, i = np.unique(corner, axis=0, return_inverse=True)
            prim = {'attributes': {'POSITION': add(used[:, :3].astype('f4'), 'VEC3', 34962), 'NORMAL': add(used[:, 3:].astype('f4'), 'VEC3', 34962)},
                    'indices': add(i.ravel().astype('u4'), 'SCALAR', 34963), 'material': names[kind]}
            meshes.append({'primitives': [prim]})
            nodes.append({'name': f'{name}_{kind}', 'mesh': len(meshes) - 1})
    top = {}
    steer = [i for i, n in enumerate(nodes) if n['name'].startswith('steering_')]
    a = cabina.TILT / 2
    top['volante'] = {'name': 'volante', 'children': steer, 'translation': list(cabina.WHEEL), 'rotation': [float(np.sin(a)), 0, 0, float(np.cos(a))]}
    wheel = [i for i, n in enumerate(nodes) if n['name'].startswith('wheel_')]
    for s in (-1, 1):
        for e in (-1, 1):
            copy = []
            for i in wheel:
                # The first wheel takes the nodes that are there already.
                if not top.get('rueda-1-1'):
                    copy.append(i)
                    continue
                nodes.append({'name': nodes[i]['name'], 'mesh': nodes[i]['mesh']})
                copy.append(len(nodes) - 1)
            top[f'rueda{s}{e}'] = {'name': f"rueda_{'del' if e < 0 else 'tras'}_{'izq' if s < 0 else 'der'}", 'children': copy, 'translation': [s * TRACK, RADIUS, e * BASE],
                                   'rotation': [0, 1, 0, 0] if s < 0 else [0, 0, 0, 1]}
    loose = [i for i, n in enumerate(nodes) if i not in steer and not n['name'].startswith('wheel_')]
    for n in top.values():
        nodes.append(n)
        loose.append(len(nodes) - 1)
    g = {'asset': {'version': '2.0', 'generator': 'twingo.py'}, 'scene': 0, 'scenes': [{'nodes': loose}], 'nodes': nodes, 'meshes': meshes, 'materials': mats,
         'accessors': access, 'bufferViews': views, 'buffers': [{'byteLength': len(data)}]}
    head = json.dumps(g, separators=(',', ':')).encode()
    head += b' ' * (-len(head) % 4)
    with open(path, 'wb') as f:
        f.write(struct.pack('<4sII', b'glTF', 2, 28 + len(head) + len(data)) + struct.pack('<I4s', len(head), b'JSON') + head + struct.pack('<I4s', len(data), b'BIN\0') + data)


if __name__ == '__main__':
    pieces = {}
    with ProcessPoolExecutor() as pool:
        for done in pool.map(make, ['skin', 'dash', 'seats', *[k for k in SHARES if k not in ('dash', 'seats')]]):
            pieces.update(done)
        pieces['lining'] = pool.submit(lined, pieces['lining']).result()
    if not LIGHT:
        pack(pieces, sys.argv[1])
    if len(sys.argv) > 2:
        glb(pieces, sys.argv[2])
