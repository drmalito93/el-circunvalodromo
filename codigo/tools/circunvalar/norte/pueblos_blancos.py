"""Paredes encaladas y techos de teja en Sesquile y Guatavita, como en las fotos de Mapillary de 2019.

Uso, desde codigo/, una sola vez:  python3 tools/circunvalar/norte/pueblos_blancos.py vias.json
Las casas las sorteo paisaje.py entre diez acabados. Aqui solo cambia el dibujo de cada pared, sin mover nada: la regla va por acabado, asi
que los cuatro costados de una casa cambian juntos. Sesquile conserva el ladrillo, que tambien esta en sus fotos.
"""
import json
import pathlib
import sys

import numpy as np
from scipy.spatial import cKDTree

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from bordes import guarda, lee
from mundo import hojas

NORTE = pathlib.Path(__file__).resolve().parents[3] / 'public/circunvalar/norte'
COMUN = {'f_casa_piedra': 'f_colonial', 'f_casa_gris': 'f_casa_blanca', 'f_casa_verde': 'f_colonial', 'f_casa_azul': 'f_colonial', 'f_casa_rosa': 'f_casa_blanca',
         'f_casa_rojo': 'f_colonial', 'f_casa_madera': 'f_colonial'}
# de, a, hasta que distancia de la via, acabado nuevo de cada uno
PUEBLOS = [(2650, 3560, 320, COMUN), (17560, 18760, 420, {**COMUN, 'f_casa_ladr': 'f_casa_blanca', 'f_casa_ocre': 'f_colonial'})]


def principal(vias):
    V, R, hechos = np.array(json.load(open(vias))['NOR']), hojas(True)['b'], 0
    zonas = []
    for de, a, radio, acabados in PUEBLOS:
        nueva = np.arange(len(R))
        for viejo, otro in acabados.items():
            for piso in '01':
                nueva[R.index(viejo + piso)] = R.index(otro + piso)
        nueva[R.index('eternit')] = R.index('teja')
        nueva[R.index('panete')] = R.index('i_cal')   # hastiales
        zonas.append((cKDTree(V[(V[:, 0] >= de) & (V[:, 0] <= a)][:, [1, 3]]), radio, nueva))
    for f in sorted(NORTE.glob('z-*.bin')):
        mallas, toca = lee(f), 0
        for m in mallas:
            if m['k'] != 'b' or m['t'] not in ('medio', 'lejos') or not len(m['p']):
                continue
            for arbol, radio, nueva in zonas:
                i = arbol.query(m['p'][:, [0, 2]], distance_upper_bound=radio)[0] < radio
                i[m['f'][~i[m['f']].all(1)]] = False   # nunca media cara
                l = np.where(i, nueva[m['l']], m['l'])
                toca += int((l != m['l']).sum())
                m['l'] = l
        if toca:
            guarda(f, mallas)
            hechos += toca
    print('vertices con otro acabado', hechos)


if __name__ == '__main__':
    principal(sys.argv[1])
