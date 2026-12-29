"""Cobertura del suelo de los cerros: que hay en cada cuadro de 4 m (potrero, bosque, paramo,
construido, agua o cultivo, con su tipo y el rumbo de los surcos).

Uso: cobertura.py carpeta_de_trabajo carpeta_del_juego
La carpeta de trabajo trae l.png (mosaico de las fotos l-*.webp a 4 m), wc.npy (ESA WorldCover
2021, 8 m) y ndq.npz (NDVI de Sentinel-2, 2022 a 2025: percentil 10, mediana y percentil 90 por
cuadro de 8 m), que hace cobertura_datos.py.
Un cultivo se reconoce porque el lote queda en tierra pelada parte del tiempo y verde el resto. Un
potrero es verde todo el ano. Cual lote es de papa y cual de cebolla NO se ve en las imagenes: se
reparte por lote, con mas papa cuanto mas alto.
Escribe public/circunvalar/cerros/cobertura.bin (gzip, un byte por cuadro, filas desde z mayor).
"""
import sys, gzip
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as G, binary_opening, binary_closing, label, map_coordinates, find_objects
from skimage.segmentation import felzenszwalb
from skimage.morphology import remove_small_objects
T, JUEGO = sys.argv[1:3]
X1, Z1, PX = 1457.4, 10800.4, 4
foto = np.asarray(Image.open(T + '/l.png').convert('RGB')).astype('f4')
H, W = foto.shape[0] // 2 * 2, foto.shape[1] // 2 * 2
foto = foto[:H, :W]
wc = np.load(T + '/wc.npy')
q = np.load(T + '/ndq.npz')
lo, md, hi = [np.nan_to_num(q[k], nan=.6) for k in ('lo', 'md', 'hi')]


def sin_chicos(a, n):
    return remove_small_objects(a, max_size=n - 1)


def doble(a, orden=1):
    """De la cuadricula de 8 m a la de 4."""
    j, i = np.mgrid[0:H, 0:W]
    return map_coordinates(a.astype('f4'), [(j - .5) / 2, (i - .5) / 2], order=orden, mode='nearest')


# Altura, del relieve de 32 m del juego
R = np.frombuffer(gzip.open(JUEGO + '/public/circunvalar/cerros/relieve.bin').read(), '<u2').reshape(640, 544) / 8
j, i = np.mgrid[0:H // 2, 0:W // 2]
alto = doble(map_coordinates(R, [(Z1 - (j * 2 + 1) * PX + 12800) / 32, (X1 - (i * 2 + 1) * PX + 16576) / 32], order=1, mode='nearest'))
del i, j

L = foto @ np.array([.3, .59, .11], 'f4')
lum = L - G(L, 60)          # la foto trae manchas de color por mosaico: se compara con lo de alrededor
grano = np.sqrt(np.maximum(G(L * L, 2) - G(L, 2) ** 2, 0))
rojo = foto[..., 0] / np.maximum(foto[..., 1], 1)
rojo = G(rojo, 3)

amp = hi - lo
cul8 = (amp > .3) & (lo < .46) & (hi > .58) & (wc != 50) & (wc != 80)
cul8 = sin_chicos(binary_opening(binary_closing(cul8), np.ones((3, 3))), 22)
arbol8 = (wc == 10) & (md > .6)
agua8 = (wc == 80) & (md < .25)

arbol = (G(doble(arbol8), 1) + np.clip(-lum / 45, -.35, .35) + np.clip((grano - 9) / 60, -.1, .15)) > .5
# Cercas vivas y arboles sueltos en lo abierto
seto = (lum < -17) & (doble(md) > .62)
arbol |= sin_chicos(seto, 5)
paramo = (alto > 3130) & (doble(G(md, 2)) < .69) & (doble(G(amp, 2)) < .3) | (alto > 3330)
paramo = G(paramo.astype('f4'), 4) > .5
# Alrededor de los lotes lo abierto es potrero, no reserva
finca = doble(G(cul8.astype('f4'), 14)) > .055
paramo &= ~(finca & (alto < 3420))
nuevo = doble(wc == 50) > .5
claro = (L > 128) & (doble(md) < .5)
cons = binary_closing(nuevo & (lum > 6) | claro)
cons = sin_chicos(cons, 4)

C = np.zeros((H, W), 'u1')
C[paramo] = 2
C[arbol] = 1
C[cons] = 3
C[doble(agua8) > .5] = 4

# Lotes: se parten donde cambia la historia del verdor
cap = np.dstack([lo, hi, amp])
seg = felzenszwalb(cap, scale=1.6, sigma=.5, min_size=22)
seg = np.where(cul8, seg + 1, 0)
lab = np.zeros(seg.shape, 'i4')
n = 0
for s, caja in enumerate(find_objects(seg), 1):
    if caja is None:
        continue
    l, k = label(seg[caja] == s)
    lab[caja][l > 0] = l[l > 0] + n
    n += k
r = np.random.default_rng(1810)
alt8 = alto[::2, ::2]
cuenta = np.zeros(4, int)
cod = np.zeros(n + 1, 'u1')
for s, caja in enumerate(find_objects(lab), 1):
    m = lab[caja] == s
    if m.sum() < 14:
        continue
    y, x = np.where(m)
    if len(x) < 2:
        continue
    v = np.linalg.eigh(np.cov(np.c_[x, y].T))[1][:, 1]
    # Rumbo del surco en el mundo: x crece al reves que la columna, z al reves que la fila
    rumbo = int(round(np.arctan2(-v[1], -v[0]) % np.pi / np.pi * 16)) % 16
    papa = np.clip((alt8[caja][m].mean() - 2300) / 1100, .3, .8)
    u = r.random()
    tipo = 2 if u < .16 else 0 if (u - .16) / .84 < papa else 1  # 0 papa, 1 cebolla, 2 recien arado
    cod[s] = 16 + 16 * tipo + rumbo
    cuenta[tipo] += m.sum()
lote = np.repeat(np.repeat(cod[lab], 2, 0), 2, 1)
k = (lote > 0) & np.isin(C, (0, 2))
C[k] = lote[k]
# Lo que quedo muy angosto entre lote y seto sigue siendo potrero
print({n: round((C == v).mean(), 3) for n, v in (('potrero', 0), ('bosque', 1), ('paramo', 2), ('construido', 3), ('agua', 4))}, 'cultivo', round((C > 15).mean(), 3), 'ha papa/cebolla/arado', cuenta[:3] * 64 // 10000)
open(JUEGO + '/public/circunvalar/cerros/cobertura.bin', 'wb').write(gzip.compress(C.tobytes(), 9, mtime=0))
import os
print(C.shape, os.path.getsize(JUEGO + '/public/circunvalar/cerros/cobertura.bin') / 1e6, 'MB')
np.save(T + '/C.npy', C)
