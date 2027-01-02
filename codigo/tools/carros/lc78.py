"""Ready the Land Cruiser 78 "La Monjita" of Curva Ciega for pack.py.

usage: python3 lc78.py <land-cruiser-78.glb> <listo.glb>

The source is already to scale, clean and light, with one material for each
finish. This only sorts its loose pieces: it drops the sketched dash, wheel,
front seats and visors, which src/cars/bogota/lc78.js draws in detail, and the
blank plates, and names every other piece by its kind for reglas.py.

Another Land Cruiser of the 70 series can start from here: `pieces` gives each
loose piece with its kind and its limits in the game's frame (x to the right,
nose at -Z, between the axles), and `write` packs a list of them again.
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

# The middle between the axles, on the source.
MIDDLE = .24955
KINDS = {'paint': 'pintura', 'glass': 'vidrio', 'seam': 'junta', 'black plastic': 'plastico', 'steel wheel': 'rin', 'chrome': 'cromo', 'tyre': 'llanta',
         'red lens': 'stop', 'headlamp': 'lente', 'amber lens': 'direccional', 'steel': 'acero', 'dark trim': 'chasis', 'cabin black': 'banca',
         'cabin cloth': 'forro', 'number plate': None, 'reversing lamp': 'reversa'}
# Material, low and high corner of a box that holds the whole piece, and its kind.
PIECES = [
    ('cabin black', (-.7, .9, -.3), (.7, 1.9, .45), None),             # front seats
    ('cabin cloth', (-.72, 1.0, -.7), (.72, 1.9, -.40), None),         # dash and visors
    ('dark trim', (-.6, 1.05, -.54), (.2, 1.9, -.28), None),           # steering wheel, column and mirror
    ('black plastic', (-.12, 1.34, -.83), (.65, 1.42, -.76), 'escobilla'),
    ('dark trim', (-.67, 1.40, -.79), (.39, 1.47, -.73), 'escobilla'),
    ('steel wheel', (-.44, 1.37, -.81), (.49, 1.47, -.74), 'escobilla'),
    ('chrome', (-1.03, 1.37, -.56), (-.84, 1.53, -.52), 'espejo'),
    ('chrome', (.84, 1.37, -.56), (1.03, 1.53, -.52), 'espejo'),
]


def pieces(path):
    """Loose pieces as dicts: kind, v, n, f, uv, and low and high in the game's frame."""
    prims, images, _ = load(path)
    out = []
    for p in prims:
        wheel = p['obj'].startswith('wheel')
        u, weld = np.unique(p['v'].round(4), axis=0, return_inverse=True)
        t = weld.ravel()[p['f']]
        label = connected_components(coo_matrix((np.ones(2 * len(t)), (np.r_[t[:, 0], t[:, 1]], np.r_[t[:, 1], t[:, 2]])), (len(u),) * 2), False)[1][t[:, 0]]
        for i in np.unique(label):
            f = p['f'][label == i]
            used, f = np.unique(f, return_inverse=True)
            v = p['v'][used]
            at = v * [-1, 1, -1] + [0, 0, MIDDLE]
            low, high = at.min(0), at.max(0)
            kind = KINDS[p['mat']]
            if wheel:
                kind = {'llanta': 'llanta', 'rin': 'rueda rin', 'cromo': 'rueda cromo'}.get(kind, 'rueda oscuro')
            else:
                kind = next((k for mat, a, b, k in PIECES if mat == p['mat'] and (low > a).all() and (high < b).all()), kind)
                if kind == 'llanta':
                    kind = 'repuesto'
            if kind == 'plastico' and abs(low[1] - 1.338) < .003 and abs(high[1] - 1.691) < .003:
                # The bar of the vent window stopped short of the frame, and leant to the nose.
                up = at[:, 1:2] - low[1]
                v = v + up * [0, .37, -.19] + up * np.sign(v[:, :1]) * [-.097, 0, 0]
            if kind == 'forro':
                # The front floor is too high for a driver: src/cars/bogota/lc78.js draws it lower.
                y, z = at[f.reshape(-1, 3)][..., 1], at[f.reshape(-1, 3)][..., 2]
                f = f.reshape(-1, 3)[~((abs(y - 1.02).max(1) < .006) & (z.max(1) < .47))]
            if kind:
                out.append(dict(kind=kind, v=v, n=p['n'][used], f=f.reshape(-1, 3), uv=p['uv'][used] if p['uv'] is not None else None, low=low, high=high))
    return out, images


def rubber(images):
    """The drawn tread in the grey of the tyre, with the relief of its normals as light."""
    relief, drawing = (np.asarray(Image.open(io.BytesIO(b)).convert('RGB')).astype(float) for b in images)
    slope = (relief[..., 1] - 128) / 127
    return np.clip(drawing * .30 * (1 + .55 * slope[..., None]), 0, 255).astype('u1')


def write(path, parts, picture):
    """One mesh for each kind. Those with coordinates wear the picture."""
    blob, views, accessors, meshes, nodes = bytearray(), [], [], [], []

    def view(data):
        blob.extend(b'\0' * (-len(blob) % 4))
        views.append(dict(buffer=0, byteOffset=len(blob), byteLength=len(data)))
        blob.extend(data)
        return len(views) - 1

    def accessor(a, kind, code):
        accessors.append(dict(bufferView=view(a.tobytes()), componentType=code, count=len(a), type=kind,
                              min=np.atleast_1d(a.min(0)).tolist(), max=np.atleast_1d(a.max(0)).tolist()))
        return len(accessors) - 1

    png = io.BytesIO()
    Image.fromarray(picture).save(png, 'PNG')
    image = dict(mimeType='image/png', bufferView=view(png.getvalue()))
    for kind in sorted({p['kind'] for p in parts}):
        own = [p for p in parts if p['kind'] == kind]
        start = np.cumsum([0] + [len(p['v']) for p in own])
        attributes = dict(POSITION=accessor(np.concatenate([p['v'] for p in own]).astype('<f4'), 'VEC3', 5126),
                          NORMAL=accessor(np.concatenate([p['n'] for p in own]).astype('<f4'), 'VEC3', 5126))
        drawn = own[0]['uv'] is not None
        if drawn:
            attributes['TEXCOORD_0'] = accessor(np.concatenate([p['uv'] for p in own]).astype('<f4'), 'VEC2', 5126)
        f = np.concatenate([p['f'] + s for p, s in zip(own, start)])
        meshes.append(dict(primitives=[dict(attributes=attributes, indices=accessor(f.astype('<u4').ravel(), 'SCALAR', 5125), material=int(drawn))]))
        nodes.append(dict(name=kind, mesh=len(meshes) - 1))
        print(kind, len(f), np.min([p['low'] for p in own], 0).round(3), np.max([p['high'] for p in own], 0).round(3))
    blob.extend(b'\0' * (-len(blob) % 4))
    head = json.dumps(dict(asset=dict(version='2.0'), scene=0, scenes=[dict(nodes=list(range(len(nodes))))], nodes=nodes, meshes=meshes, images=[image],
                           textures=[dict(source=0)], accessors=accessors, bufferViews=views, buffers=[dict(byteLength=len(blob))],
                           materials=[dict(name='liso'), dict(name='labrado', pbrMetallicRoughness=dict(baseColorTexture=dict(index=0)))])).encode()
    head += b' ' * (-len(head) % 4)
    with open(path, 'wb') as file:
        file.write(struct.pack('<4sII', b'glTF', 2, 28 + len(head) + len(blob)) + struct.pack('<I4s', len(head), b'JSON') + head + struct.pack('<I4s', len(blob), b'BIN\0') + blob)


if __name__ == '__main__':
    found, sheets = pieces(sys.argv[1])
    write(sys.argv[2], found, rubber(sheets))
