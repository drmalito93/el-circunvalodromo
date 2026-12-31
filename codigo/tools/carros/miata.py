"""Join two models of the first Mazda MX-5 into one, sorted into named pieces.

usage: python3 miata.py <lexyc16.glb> <jakobolbracht.glb> <mx5.glb>

The body, the seats and the retractable lamps are Lexyc16's. The dash, the
console, the doors inside, the wipers and the seven-spoke wheels are JakobOlbracht's, who
drew them at real size. Both are brought to the wheels that the game already
gives this car, so it drives as before. reglas.py says what each piece is.
"""
import io
import json
import os
import struct
import sys

import numpy as np
from PIL import Image
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from glb import load

BASE, TRACK, RADIUS, TYRE = 2.3025, 1.4445, .299, .19
half = BASE / 2
# Where the small window in the door meets the pillar: height and distance ahead.
EDGE = [.8, .84, .866, .908, .948, .987, 1.024, 1.045], [.318, .282, .248, .192, .14, .086, .035, .005]


def islands(v, f):
    weld = np.unique(v.round(4), axis=0, return_inverse=True)[1].reshape(-1)[f]
    n = weld.max() + 1
    a = connected_components(coo_matrix((np.ones(2 * len(weld)), (np.r_[weld[:, 0], weld[:, 1]], np.r_[weld[:, 1], weld[:, 2]])), (n, n)), False)[1]
    return np.unique(a[weld[:, 0]], return_inverse=True)[1]


out = []


def keep(name, p, chosen=None):
    f = p['f'] if chosen is None else p['f'][chosen]
    if len(f):
        out.append((name, p, f))


# The body. Its nose points at +Z, like the finished file.
body, pictures, _ = load(sys.argv[1])
every = np.concatenate([p['v'] for p in body])
low, high = every.min(0), every.max(0)
scale = 3.97 / (high[2] - low[2])
AXLES = [np.mean([p['v'][:, 2].min() + p['v'][:, 2].max() for p in body if p['obj'].startswith(c)]) / 2 for c in ('Circle.002', 'Circle.003')]
for p in body:
    v = (p['v'] - [(low[0] + high[0]) / 2, low[1], sum(AXLES) / 2]) * scale
    reach = (AXLES[1] - AXLES[0]) * scale / 2
    # The maker's 1,675 mm across, and the axles where the game has them.
    v[:, 0] *= .984
    end = np.sign(v[:, 2])
    v[:, 2] = np.where(abs(v[:, 2]) < reach, v[:, 2] * half / reach, end * (half + (abs(v[:, 2]) - reach) * (3.97 - BASE) / (3.97 - 2 * reach)))
    p['v'] = v
    if p['mat'][-3:] in ('001', '010'):
        # The pillars are deeper than the real ones and hide the bends. Carry
        # the front edge of the small windows forward, up to the painted frame.
        x, y, z = abs(v[:, 0]), v[:, 1], v[:, 2]
        edge = np.interp(y, *EDGE)
        move = np.clip(np.minimum(z / edge, (edge + .055 - z) / .055), 0, 1) * np.clip(edge / .05, 0, 1) * .034
        v[:, 2] += np.where((x > .55) & (y > .79) & (y < 1.08), move, 0)
    if p['mat'][-3:] in ('001', '002', '010'):
        # The rail over the windscreen is 7 cm deep. Bring its lower edge back
        # along the slope of the glass, and the glass with it.
        y, z = v[:, 1], v[:, 2]
        back = np.interp(z, [.015, .098, .35], [0, .036, 0]) * np.clip((y - 1.02) / .08, 0, 1)
        v[:, 2] -= back
        v[:, 1] += back * .5
    if p['obj'].startswith('Circle'):
        continue
    label = islands(p['v'], p['f'])
    corners = p['v'][p['f']]
    box = [(corners[label == i].min((0, 1)), corners[label == i].max((0, 1)), (label == i).sum()) for i in range(label.max() + 1)]
    lo, hi, count = (np.array([b[k] for b in box])[label] for k in range(3))
    middle = (lo + hi) / 2
    lamp, number = p['obj'].startswith('Cube.007'), p['mat'][-3:]
    name = np.full(len(label), 'x', 'U20')
    if lamp:
        name[:] = {'002': 'tapa.pintura', '001': 'tapa.negro', '008': 'tapa.lente', '009': 'tapa.faro'}[number]
    elif number == '002':
        name[:] = 'pintura'
    elif number == '001':
        name[:] = 'cabina'
        at = corners.mean(1)
        # The other model fills these places: its dash, its doors and its seats.
        shell = count == 3500
        name[shell & (at[:, 2] > .08) & (at[:, 1] > .45) & (at[:, 1] < .9) & (abs(at[:, 0]) < .64)] = 'x'
        name[shell & (at[:, 2] > -.625) & (at[:, 2] < .56) & (at[:, 1] > .30) & (at[:, 1] < .80) & (abs(at[:, 0]) > .55)] = 'x'
        name[shell & (abs(at[:, 0]) < .16) & (at[:, 1] > 1.02) & (at[:, 1] < np.where(abs(at[:, 0]) < .05, 1.168, 1.135)) & (at[:, 2] > .03)] = 'retrovisor'
        name[count == 1264] = 'x'
        name[count == 112] = 'espejo'
        name[(hi[:, 1] < .26)] = 'faldon'
        name[count == 48] = 'chorro'
        name[np.isin(count, [264, 1356, 784, 1112])] = 'x'
    elif number == '012':
        name[:] = 'luz'
        name[(middle[:, 2] < -1.5)] = 'stop'
        name[(middle[:, 2] > 1.5) & (hi[:, 1] > .5)] = 'cocuyo'
        name[(abs(middle[:, 0]) > .7) & (middle[:, 2] > 0)] = 'direccional'
    elif number == '013':
        name[:] = 'cromo'
    elif number == '010':
        name[:] = 'vidrio'
    elif number == '005':
        name[:] = 'hueco'
    for n in np.unique(name):
        if n != 'x':
            keep('l.' + n, p, name == n)

# The cabin and the wheels. Real size already; only the ground is missing.
cabin, more, _ = load(sys.argv[2])
wheels = np.concatenate([p['v'] for p in cabin if p['mat'] == 'Tire'])
ground = wheels[:, 1].min()
front, rear = ([(p['v'][:, 2].min() + p['v'][:, 2].max()) / 2 for p in cabin if p['mat'] == 'Tire' and (p['v'][:, 2].mean() > 0) == s][0] for s in (True, False))
size = np.ptp(wheels[:, 1]) / 2
sides = [abs(wheels[(wheels[:, 2] > 0) == s][:, 0]) for s in (True, False)]
HUBS, WIDE = [(x.min() + x.max()) / 2 for x in sides], np.ptp(sides[0])
offset = len(pictures)
pictures = pictures + more
for p in cabin:
    p['v'] = p['v'] - [0, ground, (front + rear) / 2]
    if p['tex'] is not None:
        p['tex'] += offset
    n = int(p['obj'].split('_')[1])
    if n in (20, 24, 26, 30, 34, 36):
        # Tyre and rim, on the game's track and as narrow as a 185.
        v = p['v']
        side, end = np.sign(v[:, 0]), np.sign(v[:, 2])
        axle = np.where(end > 0, front, rear) - (front + rear) / 2
        hub = np.where(end > 0, *HUBS)
        p['v'] = np.c_[side * TRACK / 2 + (v[:, 0] - side * hub) * TYRE / WIDE, v[:, 1] * RADIUS / size, end * half + (v[:, 2] - axle) * RADIUS / size]
        keep({24: 'llanta', 34: 'llanta', 20: 'rin', 30: 'rin'}.get(n, 'cubo'), p)
    elif n in (40, 42):
        keep('escobilla', p)
    elif 44 <= n <= 79 and n not in (48, 53, 56):
        # The clocks and their needles are the game's.
        keep(f'j.{n}.{p["mat"]}', p)
    elif n in (124, 125, 127, 133):
        # Without the frames of the small windows, which the body has.
        keep(f'j.puerta.{n}', p, p['v'][p['f']][..., 1].max(1) < .81)
    elif n == 56:
        keep('j.asientos', p)

nodes, meshes, accessors, views, blob, textures, materials = [], [], [], [], b'', {}, []


def store(data, kind, component, **extra):
    global blob
    views.append(dict(buffer=0, byteOffset=len(blob), byteLength=data.nbytes))
    blob += data.tobytes() + bytes(-data.nbytes % 4)
    accessors.append(dict(bufferView=len(views) - 1, componentType=component, count=len(data), type=kind, **extra))
    return len(accessors) - 1


# The lens of the front lamps is painted in shade. Bring it to clear plastic.
clear = np.asarray(Image.open(io.BytesIO(pictures[0])).convert('RGB')).astype(float)
grey = clear.mean(2, keepdims=True)
clear = np.where(clear.max(2, keepdims=True) > 90, 90 + 1.05 * grey + .28 * (clear - grey), clear).clip(0, 255).astype('u1')
file = io.BytesIO()
Image.fromarray(clear).save(file, 'PNG')
pictures.append(file.getvalue())
for name, p, f in out:
    if name == 'l.cocuyo':
        p = {**p, 'tex': len(pictures) - 1}
    used, f = np.unique(f, return_inverse=True)
    v, n = p['v'][used], p['n'][used]
    at = dict(POSITION=store(v.astype('<f4'), 'VEC3', 5126, min=v.min(0).tolist(), max=v.max(0).tolist()), NORMAL=store(n.astype('<f4'), 'VEC3', 5126))
    look = dict(baseColorFactor=[float(c) for c in p['col'][:4]], metallicFactor=0)
    if p['tex'] is not None and p['uv'] is not None:
        at['TEXCOORD_0'] = store(p['uv'][used].astype('<f4'), 'VEC2', 5126)
        look['baseColorTexture'] = dict(index=textures.setdefault(p['tex'], len(textures)))
    materials.append(dict(name=p['mat'], doubleSided=True, pbrMetallicRoughness=look))
    meshes.append(dict(primitives=[dict(attributes=at, indices=store(f.reshape(-1, 1).astype('<u4'), 'SCALAR', 5125), material=len(materials) - 1)]))
    nodes.append(dict(name=name, mesh=len(meshes) - 1))
    print(name, len(p['f']), v.min(0).round(3), v.max(0).round(3))
sheets = []
for index in textures:
    file = io.BytesIO()
    Image.open(io.BytesIO(pictures[index])).convert('RGB').save(file, 'PNG')
    data = file.getvalue()
    views.append(dict(buffer=0, byteOffset=len(blob), byteLength=len(data)))
    blob += data + bytes(-len(data) % 4)
    sheets.append(dict(bufferView=len(views) - 1, mimeType='image/png'))
text = json.dumps(dict(asset=dict(version='2.0'), scene=0, scenes=[dict(nodes=list(range(len(nodes))))], nodes=nodes, meshes=meshes, materials=materials,
                       accessors=accessors, bufferViews=views, buffers=[dict(byteLength=len(blob))], images=sheets,
                       textures=[dict(source=i) for i in range(len(sheets))])).encode()
text += b' ' * (-len(text) % 4)
with open(sys.argv[3], 'wb') as f:
    f.write(struct.pack('<4sII', b'glTF', 2, 28 + len(text) + len(blob)) + struct.pack('<I4s', len(text), b'JSON') + text + struct.pack('<I4s', len(blob), b'BIN\0') + blob)
