"""Sort the Mazda 323F (BG) by solo.grafika into named pieces, at its real size.

usage: python3 mazda323f.py <original.glb> <mazda323f.glb>

The source is one object with a material for each sheet. The game needs the
lids, the frames and the lamps of the retractable headlights apart, the tyres
apart from the rims, and the red, amber and black of the tail lamps apart. The
source is also a little wide, low and short between the axles for its length.
This brings it to the maker's figures: 4,260 x 1,680 x 1,335 mm on a wheelbase
of 2,500 mm, tracks of 1,430 mm and tyres of 185/60 R14.
reglas.py says what each piece is. Needs numpy, scipy and pillow.
"""
import io
import json
import os
import struct
import sys

import numpy as np
from PIL import Image, ImageFilter
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from glb import load

prims, images, _ = load(sys.argv[1])
source = {p['mat']: p for p in prims if p['mat'] != 'Material.001'}  # That one is the paved stand.
points = np.concatenate([p['v'] for p in source.values()])
ground = source['WHEELS']['v'][:, 1].min()
SCALE = 4.26 / np.ptp(points[:, 2])
for p in source.values():
    p['v'] = (p['v'] - [0, ground, 0]) * SCALE
points = np.concatenate([p['v'] for p in source.values()])
AXLES = (-1.2185, 1.2375)  # rear, front: the nose points at +Z
RADIUS = np.ptp(source['WHEELS']['v'][:, 1]) / 2
WIDE, TALL, TYRE, TRACK, BASE = .9715, .289 / RADIUS, .193, 1.4325, 2.5
STEERING = np.array([.3962, .7268, .3759])
half = BASE / 2
overhang = (4.26 - BASE) / (np.ptp(points[:, 2]) - AXLES[1] + AXLES[0])


def warp(v):
    z = np.where(v[:, 2] > AXLES[1], half + (v[:, 2] - AXLES[1]) * overhang, np.where(
        v[:, 2] < AXLES[0], -half + (v[:, 2] - AXLES[0]) * overhang, (v[:, 2] - sum(AXLES) / 2) * BASE / (AXLES[1] - AXLES[0])))
    return np.c_[v[:, 0] * WIDE, v[:, 1] * TALL, z]


def islands(p):
    weld = np.unique(p['v'].round(4), axis=0, return_inverse=True)[1].reshape(-1)[p['f']]
    n = weld.max() + 1
    a = connected_components(coo_matrix((np.ones(2 * len(weld)), (np.r_[weld[:, 0], weld[:, 1]], np.r_[weld[:, 1], weld[:, 2]])), (n, n)), False)[1]
    return np.unique(a[weld[:, 0]], return_inverse=True)[1]


def sheet(p):
    return np.asarray(Image.open(io.BytesIO(images[p['tex']])).convert('RGB')).astype(float)


out = []


def keep(name, p, chosen):
    out.append((name, p, p['f'][chosen]))


for material, p in source.items():
    label, corners = islands(p), p['v'][p['f']]
    count = np.bincount(label)[label]
    low, high = (np.array([f(corners[label == i].reshape(-1, 3), 0) for i in range(label.max() + 1)])[label] for f in (np.min, np.max))
    middle, size = (low + high) / 2, high - low
    if p['uv'] is not None:
        spot = p['uv'][p['f']].mean(1) % 1
    name = np.full(len(count), {
        'Color_one': 'lamina', 'Color_two': 'plastico', 'Trim_panels': 'bocel', 'Window_color_tint': 'vidrio', 'Seat_Pattern': 'tela',
        'Car_carpet': 'alfombra', 'Inside_texture_1': 'cabina1', 'Inside_texture_2': 'cabina2', 'Radio': 'radio', 'switches': 'letras',
        'popup_and_under': 'bajos', 'Mirror': 'cromo'}.get(material, 'x'), 'U20')
    if material == 'Color_one':
        name[count == 102] = 'tapa'
    elif material == 'popup_and_under':
        name[count == 243] = 'marco'
    elif material == 'Color_two':
        name[(middle[:, 2] > .8) & (low[:, 1] > .8) & (size[:, 1] < .06)] = 'escobilla'
        # The rear wiper, in many thin pieces.
        name[(middle[:, 2] < -1.1) & (low[:, 1] > .85) & (middle[:, 0] > .3) & (size[:, 0] < .05)] = 'limpiaparabrisas'
    elif material == 'WHEELS':
        name[:] = np.where(spot[:, 0] < .37, 'llanta', 'rin')
    elif material == 'Window_color_tint':
        name[(size.max(1) < .05) | (count == 192)] = 'x'
    elif material == 'Mirror':
        name[(count == 124)] = 'retrovisor.espejo'
        name[(count == 112)] = 'espejo'
    elif material == 'Inside_texture_1':
        name[(abs(middle[:, 0]) < .13) & (low[:, 1] > 1.1) & (size[:, 0] > .2)] = 'retrovisor.caja'
    elif material == 'Inside_texture_2':
        name[count == 4328] = 'volante'
    elif material == 'Lamps':
        pixels = sheet(p)
        dot = pixels[(spot[:, 1] * 1023).astype(int), (spot[:, 0] * 1023).astype(int)]
        warm, amber = dot[:, 0] > 1.6 * dot[:, 2], dot[:, 1] > .3 * dot[:, 0]
        back = middle[:, 2] < -1.5
        name[back] = np.where(warm, np.where(amber, 'cola.ambar', 'cola.rojo'), 'cola.marco')[back]
        name[count == 272] = np.where(warm, 'delantera.ambar', 'delantera.clara')[count == 272]
        name[count == 42] = 'repetidor'
        name[count == 12] = 'chapa'
        name[count == 164] = np.where((spot[:, 0] < .35) & (spot[:, 1] < .46), 'faro.vidrio', 'faro.cuerpo')[count == 164]
        name[count == 88] = 'x'
        # The reversing lamp and the stop lamp lie under the glass of the tail.
        under = np.asarray(Image.open(io.BytesIO(images[source['Lamps_Under1']['tex']])).convert('RGB').resize((1024, 1024))).astype(float)
        merged = pixels.copy()
        merged[492:560, 150:360] = under[492:560, 150:360] * [1.35, 1.3, 1.3]
        merged[575:650, 150:360] = pixels[575:650, 150:360] * .55 + under[575:650, 150:360] * .55
        # Clear lamps of the nose and the fluted glass of the headlight, brighter.
        merged[:460] = np.where(merged[:460] < 250, merged[:460] * 1.45, merged[:460])
        # The turn signals of the nose, less washed out.
        nose = merged[:460, 415:600]
        nose[...] = np.where((nose[..., :1] > 1.4 * nose[..., 2:]), nose.mean(2, keepdims=True) * [1.35, .72, .14], nose)
        images[p['tex']] = merged.clip(0, 255).astype('u1')
    if material == 'WHEELS':
        # Silver steel, with the vents and the joints still dark.
        pixels = sheet(p)
        grey = pixels.mean(2)
        soft = np.asarray(Image.fromarray((grey * 8).clip(0, 255).astype('u1')).filter(ImageFilter.GaussianBlur(1.3))) / 8.
        silver = np.interp(soft, [0, 2.5, 5, 9, 16], [6, 24, 128, 178, 214])[..., None] * [1, 1.004, 1.015]
        across = np.arange(pixels.shape[1])[None, :, None] / pixels.shape[1]
        images[p['tex']] = np.where(across < .37, pixels * 1.25, silver).clip(0, 255).astype('u1')
    for n in np.unique(name):
        if n != 'x':
            keep(n, p, name == n)

nodes, meshes, accessors, views, blob, textures, materials = [], [], [], [], b'', {}, []


def store(data, kind, component, **more):
    global blob
    views.append(dict(buffer=0, byteOffset=len(blob), byteLength=data.nbytes))
    blob += data.tobytes() + bytes(-data.nbytes % 4)
    accessors.append(dict(bufferView=len(views) - 1, componentType=component, count=len(data), type=kind, **more))
    return len(accessors) - 1


for name, p, f in out:
    used, f = np.unique(f, return_inverse=True)
    f = f.reshape(-1, 3)
    v, n = p['v'][used], p['n'][used]
    if name in ('llanta', 'rin'):
        # Wheels stay round, on the maker's track and wheelbase.
        side, front = np.sign(v[:, 0]), v[:, 2] > 0
        axle = np.where(front, AXLES[1], AXLES[0])
        hub = side * .711 - .0035
        v = np.c_[side * TRACK / 2 + (v[:, 0] - hub) * TYRE / .241, v[:, 1] * TALL, np.where(front, half, -half) + (v[:, 2] - axle) * TALL]
    else:
        v = warp(v)
        n = n / [WIDE, TALL, 1]
        if name == 'volante':
            # The gloves of the crew close on a rim of 190 mm.
            v = STEERING + (v - STEERING) * .97
    n /= np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9)
    at = dict(POSITION=store(v.astype('<f4'), 'VEC3', 5126, min=v.min(0).tolist(), max=v.max(0).tolist()), NORMAL=store(n.astype('<f4'), 'VEC3', 5126))
    look = dict(baseColorFactor=[float(c) for c in p['col'][:4]], metallicFactor=0)
    if p['uv'] is not None:
        at['TEXCOORD_0'] = store(p['uv'][used].astype('<f4'), 'VEC2', 5126)
        look['baseColorTexture'] = dict(index=textures.setdefault(p['tex'], len(textures)))
    materials.append(dict(name=p['mat'], doubleSided=True, pbrMetallicRoughness=look))
    meshes.append(dict(primitives=[dict(attributes=at, indices=store(f.reshape(-1, 1).astype('<u4'), 'SCALAR', 5125), material=len(materials) - 1)]))
    nodes.append(dict(name=name, mesh=len(meshes) - 1))
    print(name, p['mat'], len(f), v.min(0).round(3), v.max(0).round(3))
pictures = []
for index in textures:
    data = images[index]
    if not isinstance(data, bytes):
        file = io.BytesIO()
        Image.fromarray(data).save(file, 'PNG')
        data = file.getvalue()
    views.append(dict(buffer=0, byteOffset=len(blob), byteLength=len(data)))
    blob += data + bytes(-len(data) % 4)
    pictures.append(dict(bufferView=len(views) - 1, mimeType='image/png' if data[:4] == b'\x89PNG' else 'image/jpeg'))
text = json.dumps(dict(asset=dict(version='2.0'), scene=0, scenes=[dict(nodes=list(range(len(nodes))))], nodes=nodes, meshes=meshes, materials=materials,
                       accessors=accessors, bufferViews=views, buffers=[dict(byteLength=len(blob))], images=pictures,
                       textures=[dict(source=i) for i in range(len(pictures))])).encode()
text += b' ' * (-len(text) % 4)
with open(sys.argv[2], 'wb') as f:
    f.write(struct.pack('<4sII', b'glTF', 2, 28 + len(text) + len(blob)) + struct.pack('<I4s', len(text), b'JSON') + text + struct.pack('<I4s', len(blob), b'BIN\0') + blob)
