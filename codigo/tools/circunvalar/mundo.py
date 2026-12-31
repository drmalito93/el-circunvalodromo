"""La pista en memoria, para medirla sin navegador: triangulos, clase de cada uno y rayos (pip install embreex trimesh)."""
import json
import re

import numpy as np

from bordes import JS, PISTA, lee

CLASES = ['nada', 'via', 'anden', 'sardinel', 'pasto', 'monte', 'baranda', 'reja', 'muro', 'edificio', 'cielo', 'carro', 'poste', 'linea', 'separador', 'otro']
ANDEN = {'anden', 'i_qanden', 'i_qlanz', 'patio', 'i_plaza', 'i_qgran'}
REJA = {'malla', 'reja', 'reja_negra', 'reja_amarilla', 'i_cerca', 'i_baranda5', 'concertina', 'i_qenred', 'i_balaustre', 'malla_verde'}
MURO = {'concreto_muro', 'muro_graf', 'muro_tag', 'ladrillo_tag', 'piedra', 'i_mampos', 'i_qmuro', 'i_qpiedra', 'mural1', 'mural2', 'i_egmuro',
        'cierre', 'ladrillo_hueco', 'ladrillo', 'i_extpiedra', 'concreto', 'i_hiedra'}
POSTE = {'concreto', 'paleta', 'poste_azul', 'lampara', 'semaforo', 'semaforo_v'}


CERROS = PISTA.parent / 'cerros'


def hojas(cerros=False):
    """Nombre de cada capa. Con `cerros`, tambien las que agregan las vias de los cerros."""
    R = json.loads(re.search(r'export const sheets=(\{.*\})\n', JS.read_text('utf8'))[1])
    if cerros:
        extra = json.loads(re.search(r'export const layers=(\{.*\})\n', (JS.parent / 'cerros.js').read_text('utf8'))[1])
        for k, (desde, nombres) in {k: (v['from'], v['names']) for k, v in extra.items()}.items():
            R[k] = R[k] + [''] * (desde - len(R[k])) + nombres
    return R


def clase(tipo, k, n):
    if n.startswith(('asfalto', 'losa_')):
        return 1
    if tipo == 'suelo':
        return {'pasto': 4, 'prado': 4, 'tierra': 4, 'bosque': 5, 'concreto': 3, 'monte': 5, 'paramo': 4, 'hojarasca': 4, 'roca': 8, 'roca_clara': 8,
                'grava': 4, 'destapado': 1, 'destapado_pasto': 4, 'roca_via': 1, 'cemento_huella': 1, 'cemento_piedra': 1}.get(n, 2)
    if n in ('baranda', 'baranda_vieja', 'strada_galv', 'strada_metal'):
        return 6
    for nombres, c in ((ANDEN, 2), ({'seto', 'yuca'}, 5), ({'amarillo_negro'}, 14), (POSTE if tipo == 'cerca' else (), 12), (REJA, 7), (MURO, 8)):
        if n in nombres:
            return c
    return 15 if k == 'c' else 9


def archivos(cerros=False):
    if isinstance(cerros, str):   # una zona del norte: septima, calera o norte
        return sorted((PISTA.parent / cerros).glob('z-*_*.bin'))
    return sorted(CERROS.glob('z-*_*.bin')) if cerros else sorted(PISTA.glob('z*.bin'))


def carga(cerros=False, tipos=('suelo', 'medio', 'cerca')):
    """Vertices, triangulos, clase, (malla, triangulo, capa) y nombre de cada malla (archivo, numero, tipo, hoja)."""
    R, P, F, C, I, o, nombres = hojas(cerros), [], [], [], [], 0, []
    for f in archivos(cerros):
        for j, m in enumerate(lee(f)):
            if m['t'] not in tipos:
                continue
            capa = m['l'][m['f'][:, 0]]
            foto = 4 if m['k'].startswith(('o-', 'l-')) else 15   # foto aerea sobre el terreno
            C.append(np.array([clase(m['t'], m['k'], n) for n in R[m['k']]], 'u1')[capa] if m['k'] in ('a', 'b', 'c') else np.full(len(capa), foto, 'u1'))
            P.append(m['p'])
            F.append(m['f'] + o)
            o += len(m['p'])
            I.append(np.c_[np.full(len(capa), len(nombres)), np.arange(len(capa)), capa])
            nombres.append((f, j, m['t'], m['k']))
    return np.vstack(P), np.vstack(F), np.concatenate(C), np.vstack(I), nombres


def una_cara(nombres, I):
    """Triangulos que el juego solo pinta por delante."""
    return np.array([k in ('a', 'b') or k.startswith(('o-', 'l-')) for *_, k in nombres])[I[:, 0]]


def une(mallas, nuevas):
    """Agrega piezas a las mallas que ya hay en ese sitio, al final de cada una: menos cosas por dibujar, misma numeracion."""
    mallas = list(mallas)
    for n in nuevas:
        c, mejor = (n['p'].min(0) + n['p'].max(0))[[0, 2]] / 2, None
        for m in mallas:
            if (m['t'], m['k'], m['r']) != (n['t'], n['k'], n['r']) or len(m['p']) + len(n['p']) > 250000:
                continue
            lo, hi = m['p'].min(0)[[0, 2]], m['p'].max(0)[[0, 2]]
            if (c > lo - 40).all() and (c < hi + 40).all() and (hi - lo).max() < 400:
                lejos = np.abs((lo + hi) / 2 - c).max()
                if mejor is None or lejos < mejor[0]:
                    mejor = lejos, m
        if mejor is None:
            mallas.append(n)
            continue
        m = mejor[1]
        m['f'] = np.vstack([m['f'], n['f'] + len(m['p'])])
        for campo in ('p', 'n', 'uv'):
            m[campo] = np.vstack([m[campo], n[campo]])
        m['l'] = np.r_[m['l'], n['l']]
    return mallas


def normales(P, F):
    n = np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]])
    a = np.linalg.norm(n, axis=1)
    return n / np.maximum(a, 1e-9)[:, None], a / 2


class Escena:
    """Rayos contra la pista. Cada cara se corre 2 mm hacia donde mira: asi gana la que da la cara cuando hay dos pegadas."""

    def __init__(self, P, F):
        from embreex import rtcore_scene
        from embreex.mesh_construction import TriangleMesh
        self.n, self.area = normales(P, F)
        q = P[F] + self.n[:, None] * .002
        self.o, self.e = P.mean(0), rtcore_scene.EmbreeScene()
        self.p, self.f = (q - self.o).reshape(-1, 3).astype('f4'), np.arange(3 * len(F), dtype='i4').reshape(-1, 3)
        self.m = TriangleMesh(self.e, self.p, self.f)

    def rayo(self, O, D):
        r = self.e.run((O - self.o).astype('f4'), D.astype('f4'), output=1)
        return r['primID'], r['tfar']
