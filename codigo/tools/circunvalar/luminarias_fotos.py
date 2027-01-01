"""Luminarias que Mapillary vio junto a las vias, para luminarias.mjs: datos/farolas.json, [x, z] en metros del juego por region.

node tools/circunvalar/luminarias.mjs ejes > ejes.json
MAPILLARY_TOKEN=... python3 tools/circunvalar/luminarias_fotos.py ejes.json      # 1 minuto (pip install numpy pyproj)
"""
import concurrent.futures as cf
import json
import os
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

import numpy as np
from pyproj import Transformer

# Los mismos origenes de norte/region.py
ORIGEN = dict(bogota=(4882287.25, 2069369.98), norte=(4906500, 2104500), calera=(4899000, 2083500), septima=(4885500, 2085000), yerbabuena=(4891000, 2093500), tocancipa=(4896500, 2101500))
L = .002
ida, vuelta = Transformer.from_crs(9377, 4326, always_xy=True), Transformer.from_crs(4326, 9377, always_xy=True)
ejes, celdas = json.load(open(sys.argv[1])), []
for k, v in ejes.items():
    a, (E, N) = np.array(v), ORIGEN[k]
    lon, lat = ida.transform(E - a[:, 0], N + a[:, 1])
    celdas += [(k, c) for c in set(zip(np.floor(lon / L).astype(int).tolist(), np.floor(lat / L).astype(int).tolist()))]


def pide(q):
    k, (a, b) = q
    x = dict(fields='id,geometry', object_values='object--street-light', limit=2000, bbox=f'{a * L:.4f},{b * L:.4f},{(a + 1) * L:.4f},{(b + 1) * L:.4f}')
    if os.environ.get('MAPILLARY_TOKEN'):
        x['access_token'] = os.environ['MAPILLARY_TOKEN']
    for i in range(4):
        try:
            return k, json.load(urllib.request.urlopen('https://graph.mapillary.com/map_features?' + urllib.parse.urlencode(x), timeout=30))['data']
        except OSError as e:
            falla = e
            time.sleep(1 + i)
    raise falla


out = {k: {} for k in ejes}
with cf.ThreadPoolExecutor(16) as ex:
    for k, d in ex.map(pide, celdas):
        for o in d:
            e, n = vuelta.transform(*o['geometry']['coordinates'])
            p = [round(ORIGEN[k][0] - e, 1), round(n - ORIGEN[k][1], 1)]
            if np.hypot(*(np.array(ejes[k]) - p).T).min() < 30:
                out[k][o['id']] = p
Path(__file__).with_name('datos').joinpath('farolas.json').write_text(json.dumps({k: sorted(v.values()) for k, v in out.items()}, separators=(',', ':')))
print({k: len(v) for k, v in out.items()})
