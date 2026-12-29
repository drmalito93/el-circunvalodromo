"""Junta lo que necesita cobertura.py: el mosaico de las fotos del juego, ESA WorldCover 2021
(CC BY 4.0) y el verdor de Sentinel-2 entre 2022 y 2025 (Copernicus), escena por escena.

Uso: cobertura_datos.py carpeta_de_trabajo carpeta_del_juego
Necesita rasterio, pyproj y red hacia esa-worldcover.s3.eu-central-1 y sentinel-cogs.s3.us-west-2.
"""
import sys, os, re, json, urllib.request
import numpy as np, rasterio
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
from rasterio.transform import from_origin
from rasterio.warp import reproject, Resampling, transform_bounds
from rasterio.windows import from_bounds
from scipy.ndimage import binary_dilation

T, JUEGO = sys.argv[1:3]
os.environ.setdefault('CURL_CA_BUNDLE', '/etc/ssl/certs/ca-certificates.crt')
os.environ.setdefault('GDAL_DISABLE_READDIR_ON_OPEN', 'EMPTY_DIR')
S2 = 'https://sentinel-cogs.s3.us-west-2.amazonaws.com/'
WC = 'https://esa-worldcover.s3.eu-central-1.amazonaws.com/v200/2021/map/ESA_WorldCover_10m_2021_v200_N03W075_Map.tif'

# --- Fotos del juego, a 4 m ---
texto = open(JUEGO + '/src/circunvalar/cerros.js').read()
fotos = {k: v for k, v in json.loads(re.search(r'photographs=(\{.*?\})\n', texto + '\n')[1]).items() if k.startswith('l-')}
x1, z1 = max(v[1] for v in fotos.values()), max(v[2] for v in fotos.values())
x0, z0 = min(v[1] + v[3] for v in fotos.values()), min(v[2] + v[4] for v in fotos.values())
m = Image.new('RGB', (int((x1 - x0) / 4), int((z1 - z0) / 4)))
for u, x, z, w, d in fotos.values():
    im = Image.open(JUEGO + '/public' + u).convert('RGB').resize((round(-w / 4), round(-d / 4)), Image.LANCZOS)
    m.paste(im, (int((x1 - x) / 4), int((z1 - z) / 4)))
m.save(T + '/l.png')

# --- Cuadricula de 8 m en EPSG:9377 (x = 4882287.4 - este, z = norte - 2069369.6) ---
W, H, PX = m.width // 2, m.height // 2, 8
DEST = from_origin(4882287.4 - x1, 2069369.6 + z1, PX, PX)


def recorte(ruta, crs, cerca=False):
    caja = transform_bounds(9377, crs, DEST.c, DEST.f - H * PX, DEST.c + W * PX, DEST.f)
    with rasterio.open('/vsicurl/' + ruta) as d:
        v = from_bounds(*caja, d.transform).round_offsets().round_lengths()
        a, t = d.read(1, window=v, boundless=True, fill_value=0).astype('f4'), d.window_transform(v)
    o = np.zeros((H, W), 'f4')
    reproject(a, o, src_transform=t, src_crs=crs, dst_transform=DEST, dst_crs=9377, resampling=Resampling.nearest if cerca else Resampling.bilinear)
    return o


np.save(T + '/wc.npy', recorte(WC, 4326, True).astype('u1'))


def lee(u):
    return urllib.request.urlopen(u, timeout=40).read().decode()


def carpetas(p):
    return re.findall('<CommonPrefixes><Prefix>(.*?)</Prefix>', lee(S2 + '?list-type=2&delimiter=/&prefix=' + p))


def nubes(p):
    try:
        return json.loads(lee(S2 + p + p.split('/')[-2] + '.json'))['properties'].get('eo:cloud_cover', 99), p
    except (OSError, KeyError, ValueError):
        return 99, p


def verdor(p):
    try:
        rojo, nir, tipo = recorte(S2 + p + 'B04.tif', 32618), recorte(S2 + p + 'B08.tif', 32618), recorte(S2 + p + 'SCL.tif', 32618, True)
    except rasterio.errors.RasterioError:
        return None
    nd = (nir - rojo) / np.maximum(nir + rojo, 1)
    nd[(rojo <= 0) | ~np.isin(tipo, [4, 5]) | (nir < 900) | binary_dilation(np.isin(tipo, [3, 8, 9, 10]), iterations=5)] = np.nan
    return nd


with ThreadPoolExecutor(12) as e:
    meses = ['sentinel-s2-l2a-cogs/18/N/XL/%d/%d/' % (a, b) for a in range(2022, 2026) for b in range(1, 13)]
    escenas = [p for n, p in e.map(nubes, sum(e.map(carpetas, meses), [])) if n < 38]
    S = np.stack([s for s in e.map(verdor, escenas) if s is not None and np.isfinite(s).mean() > .12])
med = np.array([np.nanmedian(s) for s in S])
S, med = S[med > .55], med[med > .55]
S -= (med - np.median(med))[:, None, None]
q, c = np.sort(S, 0), np.isfinite(S).sum(0)
toma = lambda k: np.take_along_axis(q, np.clip(k, 0, len(S) - 1)[None], 0)[0]
np.savez(T + '/ndq.npz', lo=toma(np.clip((c * .1).astype(int), 1, None)), md=toma(c // 2), hi=toma((c * .9).astype(int)))
print('escenas', len(S), 'miradas por cuadro', np.percentile(c, [2, 50]))
