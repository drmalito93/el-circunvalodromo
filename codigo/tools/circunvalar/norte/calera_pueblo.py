"""La entrada al pueblo de La Calera como en las fotos: anden de tableta, centro comercial, locales junto a la via, corte de cantera y postes.

Uso, desde codigo/, una sola vez y despues de calera_calle.py:
  python3 tools/circunvalar/norte/calera_pueblo.py vias.json && python3 tools/circunvalar/dorso.py vias.json calera arregla
La tabla se lleno a ojo con una foto de Mapillary cada 40 m, entre los metros 9880 y 10200 y entre 10560 y 10720 de LCG. Volumenes y colores son
aproximados y sin nombres ni marcas de los negocios. I y D son los costados de quien va de Patios a Guasca.
"""
import collections
import sys

import numpy as np
from scipy.spatial import cKDTree

import calera_calle as calle
from bordes import Piezas, guarda, lee
from mundo import une

patios, ronda = calle.patios, calle.ronda
COLOR = dict(blanco=0, azul=1, amarillo=2, rojo=3, oscuro=4, gris=5, crema=6, cafe=7, verde=8, celeste=9, naranja=11, cemento=12, madera=13, negro=14)
patios.MOJON.update(COLOR)

# Lo que las fotos no muestran, o se cambia por otro edificio: de, a, costado, distancias al eje
BORRA = [(9896, 9930, 'D', 10, 52), (9986, 9996, 'D', 6, 12)]
MUROS = [(9918, 9976, 'D'), (9918, 10012, 'I'), (10085, 10175, 'D'), (10085, 10175, 'I'), (10640, 10770, 'I'), (10640, 10770, 'D')]
# de, a, costado, ancho, textura
PISOS = [(9866, 10176, 'I', 9, 'anden_calera'), (10536, 10764, 'I', 7, 'anden_calera'), (9880, 9924, 'D', 8.5, 'patio'), (9936, 10002, 'D', 9, 'patio'),
         (10004, 10084, 'D', 9, 'grava'), (10576, 10640, 'D', 9, 'grava')]
# de, a, costado, frente, fondo, plantas [(alto, textura, metros por repeticion)], techo, color de la franja y del alero
LOCALES = [
    (9932, 9946, 'I', 10.9, 5, [(3, 'f_pb_comercio', 6.5), (2.8, 'f_casa_blanca1', 9.6)], 'lamina', 'negro'),
    (9964, 9972, 'I', 11, 6, [(2.9, 'f_pb_local', 6.5), (2.7, 'metal_osc', 4)], 'plano', 'rojo'),
    (9984, 9999, 'I', 11, 3.4, [(3.2, 'f_pb_local', 6.5), (1.4, 'metal_osc', 4)], 'lamina', 'negro'),
    (10001, 10015, 'I', 10.8, 7, [(3, 'f_pb_local', 6.5)], 'lamina', 'negro'),
    (10055, 10065, 'I', 11, 5, [(3, 'f_pb_comercio', 6.5), (2.9, 'f_casa_ladr1', 9.6)], 'plano', 'rojo'),
    (10092, 10101, 'I', 11, 7, [(3, 'f_pb_local', 6.5), (2.8, 'f_casa_blanca1', 9.6), (2.6, 'panete', 4)], 'plano', None),
    (10125, 10139, 'I', 10.8, 6, [(3.1, 'f_casa_ladr0', 9.6)], 'lamina', 'azul'),
    (10141, 10163, 'I', 10.4, 7, [(3, 'f_pb_local', 6.5), (2.7, 'f_casa_madera1', 9.6)], 'lamina', 'rojo'),
    (10613, 10623, 'I', 12, 8, [(3, 'f_pb_local', 6.5), (2.8, 'f_casa_ocre1', 9.6), (2.4, 'f_casa_ocre1', 9.6)], 'plano', None),
    (10648, 10664, 'I', 11.6, 6, [(2.8, 'f_casa_madera0', 9.6)], 'lamina', None),
    (10716, 10728, 'I', 11, 7, [(2.9, 'f_casa_blanca0', 9.6), (2.7, 'f_casa_blanca1', 9.6)], 'teja', 'rojo'),
    (10692, 10706, 'D', 9.4, 6, [(3, 'f_pb_local', 6.5)], 'verde', 'naranja'),
    (9898, 9921, 'D', 12.5, 16, [(3.4, 'f_pb_vidrio', 8), (3.6, 'f_vidrio', 9), (3.6, 'f_vidrio', 9)], 'plano', 'rojo'),
]
CENTRO = (9953, 9999, 'D', 13., 24, 11.5)
CANTERA = (10146, 10470, 'D', 11.5, .22, 'cantera')
POSTES = [(9870, 10200, 'I'), (10540, 10765, 'I')]
BOLARDOS = [(10540, 10760, 'I', 1.9)]


class Pueblo:
    def __init__(self, V, Z):
        self.V, self.Z, self.cajas = V, Z, []
        i = V.s > 9400
        self.i, self.eje = np.flatnonzero(i), cKDTree(np.c_[V.x[i], V.z[i]])

    def sq(self, x, z):
        """Metro de la via y distancia al eje, positiva a la derecha."""
        d, j = self.eje.query(np.c_[x, z])
        j, V = self.i[j], self.V
        q = (x - V.x[j]) * np.cos(V.h[j]) + (z - V.z[j]) * np.sin(V.h[j])
        return V.s[j], np.where(d < 60, q, 999)

    def esquinas(self, de, a, lado, frente, fondo):
        """Planta rectangular: el frente sigue la via de punta a punta."""
        g = 1 if lado == 'D' else -1
        A, B = (np.array(self.V.en(s, g * frente))[[0, 2]] for s in (de, a))
        t = (B - A) / np.linalg.norm(B - A)
        M = np.array(self.V.en((de + a) / 2, 0))[[0, 2]]
        n = np.array([-t[1], t[0]])
        n *= -np.sign(n @ (M - A))   # hacia atras
        return np.array([A, B, B + n * fondo, A + n * fondo]), t, n

    def alto(self, P, de, a, g, frente):
        s = np.linspace(de, a, 5)
        y = self.V.suelo(s, np.full(5, g * frente))[0][:, 1]
        return np.nanmax(y) + .08

    def panel(self, A, B, y0, y1, uv, n, textura, tipo='medio'):
        self.Z.cara([[A[0], y0, A[1]], [B[0], y0, B[1]], [B[0], y1, B[1]], [A[0], y1, A[1]]], uv, [n[0], 0, n[1]], textura, tipo)

    def color(self, A, B, y0, y1, n, color):
        if color not in COLOR:
            L = np.linalg.norm(B - A) / 4
            return self.panel(A, B, y0, y1, [[0, (y1 - y0) / 4], [L, (y1 - y0) / 4], [L, 0], [0, 0]], n, color)
        u = (COLOR[color] + .5) / 16
        self.panel(A, B, y0, y1, [[u, .5]] * 4, n, 'pal_ext')

    def losa(self, C, y, textura, metros=4., abajo=False):
        L, F = np.linalg.norm(C[1] - C[0]) / metros, np.linalg.norm(C[2] - C[1]) / metros
        uv = [[0, 0], [L, 0], [L, F], [0, F]]
        if textura in COLOR:
            uv, textura = [[(COLOR[textura] + .5) / 16, .5]] * 4, 'pal_ext'
        self.Z.cara([[p[0], h, p[1]] for p, h in zip(C, np.broadcast_to(y, 4))], uv, [0, -1 if abajo else 1, 0], textura, 'medio')

    def cuerpo(self, C, y0, y1):
        """Muros lisos por detras y zocalo enterrado."""
        cen = C.mean(0)
        for k in range(4):
            A, B = C[k], C[(k + 1) % 4]
            n = (A + B) / 2 - cen
            t = (B - A) / np.linalg.norm(B - A)
            n = n - t * (n @ t)
            yield k, A, B, n / np.linalg.norm(n)

    def local(self, de, a, lado, frente, fondo, plantas, techo, franja):
        g = 1 if lado == 'D' else -1
        C, t, atras = self.esquinas(de, a, lado, frente, fondo)
        y = self.alto(C, de, a, g, frente)
        H = sum(p[0] for p in plantas)
        for k, A, B, n in self.cuerpo(C, y, y + H):
            L = np.linalg.norm(B - A)
            self.panel(A, B, y - 2.5, y, [[0, .6], [L / 4, .6], [L / 4, 0], [0, 0]], n, 'concreto')
            h = y
            for j, (alto, textura, metros) in enumerate(plantas):
                piel = textura
                if k and (textura.startswith('f_pb') or L < 4):
                    piel, metros = 'panete' if 'vidrio' not in textura else 'ladrillo', 4
                if piel.startswith('f_'):
                    r = max(1, round(L / metros))
                    uv = [[0, .997], [r, .997], [r, .003], [0, .003]]
                else:
                    uv = [[0, alto / metros], [L / metros, alto / metros], [L / metros, 0], [0, 0]]
                self.panel(A, B, h, h + alto, uv, n, piel)
                h += alto
        F, B = C[0], C[1]
        fuera = -atras
        if franja:
            z = y + plantas[0][0]
            self.color(F + fuera * .06, B + fuera * .06, z - .62, z + .02, fuera, franja)
        q = np.array([C[0] - t * .3 + fuera * 1.1, C[1] + t * .3 + fuera * 1.1, C[2] + t * .3 + atras * .3, C[3] - t * .3 + atras * .3])
        if techo == 'plano':
            self.losa(C, y + H, 'terraza')
            for k, A, B, n in self.cuerpo(C, y, y + H):
                for s in (1, -1):
                    self.color(A - n * .05 * (s < 0), B - n * .05 * (s < 0), y + H, y + H + .35, n * s, 'cemento')
        else:
            piel = {'lamina': 'eternit', 'teja': 'teja', 'verde': 'verde'}[techo]
            h = np.array([y + H + .02, y + H + .02, y + H + .75, y + H + .75])
            self.losa(q, h, piel, 2.)
            self.losa(q, h - .04, 'madera', abajo=True)
            self.color(q[0], q[1], h[0] - .14, h[0], fuera, 'madera')
            for i, j in ((3, 0), (1, 2)):   # cunas de los costados y del fondo
                n = -t if j == 0 else t
                P0, P1 = (C[3], C[0]) if j == 0 else (C[1], C[2])
                bajo, alto = (P1, P0) if j == 0 else (P0, P1)
                self.Z.cara([[bajo[0], y + H - .01, bajo[1]], [alto[0], y + H - .01, alto[1]], [alto[0], y + H + .72, alto[1]], [bajo[0], y + H + .12, bajo[1]]],
                            [[0, .2], [1, .2], [1, 0], [0, .15]], [n[0], 0, n[1]], 'panete', 'medio')
            self.panel(C[3], C[2], y + H - .01, y + H + .73, [[0, .2], [2, .2], [2, 0], [0, 0]], atras, 'panete')
        self.Z.choque(np.array([[p[0], y, p[1]] for p in (C[3], C[0], C[1], C[2])]), H, 2)

    def centro(self, de, a, lado, frente, fondo, H, azar):
        """Centro comercial: primer piso de vidrio en penumbra y encima una fachada de listones de varios tonos."""
        g = 1 if lado == 'D' else -1
        C, t, atras = self.esquinas(de, a, lado, frente, fondo)
        y, fuera, bajo = self.alto(C, de, a, g, frente), -atras, 3.6
        tonos = ['concreto', 'concreto', 'cemento', 'panete', 'madera', 'concreto', 'gris', 'oscuro']
        for k, A, B, n in self.cuerpo(C, y, y + H):
            L = np.linalg.norm(B - A)
            u = (B - A) / L
            self.panel(A, B, y - 2.5, y, [[0, .6], [L / 4, .6], [L / 4, 0], [0, 0]], n, 'concreto')
            if k == 0:
                r = round(L / 8)
                m = np.array([-n * 1.2, -n * 1.2])
                self.panel(A + m[0], B + m[1], y - .1, y + bajo, [[0, .997], [r, .997], [r, .003], [0, .003]], n, 'f_pb_vidrio')
                self.losa(np.array([A, B, B - n * 1.2, A - n * 1.2]), y + bajo, 'oscuro', abajo=True)
                self.losa(np.array([A, B, B - n * 1.2, A - n * 1.2]), y + .01, 'patio')
                for c in np.arange(0, L + .1, L / 7):
                    p = A + u * np.clip(c, .3, L - .3) - n * .3
                    self.Z.caja(p, u, .55, .55, y - .3, y + bajo, 'concreto', 'medio')
            else:
                self.panel(A, B, y, y + bajo, [[0, 1], [L / 4, 1], [L / 4, 0], [0, 0]], n, 'panete')
            if k == 2:
                self.panel(A, B, y + bajo, y + H, [[0, 2], [L / 4, 2], [L / 4, 0], [0, 0]], n, 'panete')
                continue
            alto = (H - bajo) / 8
            for f in range(8):
                x = 0.
                while x < L - .01:
                    w = min(azar.uniform(2.2, 7.5), L - x)
                    w = L - x if L - x - w < 1 else w
                    self.color(A + u * x, A + u * (x + w), y + bajo + f * alto, y + bajo + (f + 1) * alto, n, tonos[azar.integers(len(tonos))])
                    x += w
        # Torreta oscura del aviso, sin letras
        L = np.linalg.norm(C[1] - C[0])
        A, B = C[0] + t * L * .52 + fuera * .5, C[0] + t * L * .74 + fuera * .5
        T = np.array([A, B, B + atras * 3, A + atras * 3])
        for k, P, Q, n in self.cuerpo(T, y, y + H):
            self.color(P, Q, y + bajo, y + H + 2.2, n, 'negro')
        self.losa(T, y + H + 2.2, 'negro')
        self.losa(T, y + bajo, 'negro', abajo=True)
        self.color(A + t * 2.5 + fuera * .04, B - t * 2.5 + fuera * .04, y + H + .2, y + H + 1., fuera, 'verde')
        self.color(A + t * 1.4 + fuera * .04, B - t * 1.4 + fuera * .04, y + H - 1.2, y + H - .7, fuera, 'gris')
        self.losa(C, y + H, 'terraza')
        self.Z.choque(np.array([[p[0], y, p[1]] for p in (C[3], C[0], C[1], C[2])]), H, 2)

    def postes(self, de, a, lado):
        """Postes de luz con cruceta, lampara hacia la via y cables."""
        g, V, Z = 1 if lado == 'D' else -1, self.V, self.Z
        s = np.arange(de, a, 37.)
        b = V.b(s, g) + 1.5
        P = V.suelo(s, b * g)[0]
        O = np.stack(V.en(s, 0), -1)
        for i in range(len(s)):
            v = (O[i] - P[i]) * [1, 0, 1]
            v /= np.linalg.norm(v)
            up = np.array([0, 1., 0])
            Z.caja(P[i][[0, 2]], v[[0, 2]], .22, .22, P[i][1] - .3, P[i][1] + 9.4, 'concreto', 'medio')
            patios.barra(Z, P[i] + up * 8.8 - v * .9, P[i] + up * 8.8 + v * .9, .11, 'cemento')
            patios.barra(Z, P[i] + up * 7.6, P[i] + up * 8. + v * 1.7, .06, 'gris')
            patios.barra(Z, P[i] + up * 8. + v * 1.6, P[i] + up * 8.05 + v * 2.2, .2, 'gris')
            Z.choque(np.array([P[i] - v * .15, P[i] + v * .15]), 6, 0)
            if i + 1 == len(s):
                continue
            for lejos, h, r in ((-.8, 8.9, .03), (0, 8.95, .03), (.8, 8.9, .03), (0, 7.3, .05), (.1, 6.9, .05)):
                w = np.linspace(0, 1, 7)[:, None]
                K = P[i] + v * lejos + up * h + (P[i + 1] - P[i]) * w - up * 3 * w * (1 - w)
                for p, q in zip(K, K[1:]):
                    patios.barra(Z, p, q, r, 'negro')

    def bolardos(self, de, a, lado, d):
        g, V = 1 if lado == 'D' else -1, self.V
        s = np.arange(de, a, 2.6)
        P = V.suelo(s, (V.b(s, g) + d) * g)[0]
        for k, p in enumerate(P):
            if np.isfinite(p).all():
                h = np.interp(s[k], V.s, V.h)
                self.Z.caja(p[[0, 2]], [-np.sin(h), np.cos(h)], .28, .28, p[1] - .2, p[1] + .72, 'concreto', 'cerca')
        self.Z.choque(P[np.isfinite(P).all(1)], .7, 0)


def calles(K):
    """Metros en los que una calle sale de la via: ahi no va anden, local ni bolardo."""
    out, w = {'I': set(), 'D': set()}, np.random.default_rng(0).dirichlet([1, 1, 1], 16)
    for f in K.V.archivos:
        for m in lee(f):
            if m['t'] != 'marca' or m['k'] != 'a' or not len(m['f']):
                continue
            n = np.array(K.V.R['a'])[m['l'][m['f'][:, 0]]].astype(str)
            p = np.einsum('kj,ijl->ikl', w, m['p'][m['f']][np.char.startswith(n, 'asfalto')]).reshape(-1, 3)
            s, q = K.sq(p[:, 0], p[:, 2])
            for lado, g in (('I', -1), ('D', 1)):
                out[lado] |= {int(v) for v in s[(q * g > 6) & (q * g < 16)]}
    return {k: np.array(sorted(v)) for k, v in out.items()}


def libres(de, a, calle_, margen=1.5):
    """Pedazos del tramo sin calles."""
    s = np.arange(de, a + 1)
    ok = np.abs(s[:, None] - calle_[None]).min(1) > margen if len(calle_) else np.ones(len(s), bool)
    return [(int(s[i][0]), int(s[i][-1])) for i in patios.seguidos(ok, 6)]


def zona(K, x, z, muro):
    """Que puntos caen en lo que se quita: muros junto al anden o edificios enteros."""
    s, q = K.sq(x, z)
    out = np.zeros(len(x), bool)
    for de, a, lado, *r in MUROS if muro else BORRA:
        d0, d1 = (5.9, 7.6) if muro else r
        q1 = q if lado == 'D' else -q
        out |= (s >= de) & (s <= a) & (q1 > d0) & (q1 < d1)
    return out


def quita(vias, A, cuenta):
    V = patios.Via(vias, 'LCG', 11300)
    K = Pueblo(V, None)
    for f in V.archivos:
        mallas, toca = lee(f), False
        for m in mallas:
            if m['t'] not in ('medio', 'cerca') or not len(m['f']):
                continue
            c = m['p'][m['f']].mean(1)
            k = zona(K, c[:, 0], c[:, 2], False)
            if m['k'] in 'ab' and m['t'] == 'medio':
                n = np.array(V.R[m['k']])[m['l'][m['f'][:, 0]]]
                k |= zona(K, c[:, 0], c[:, 2], True) & np.isin(n, calle.MURO + ('piedra', 'ladrillo', 'metal_osc', 'i_qpiedra'))
            if k.any():
                m['f'], toca = m['f'].copy(), True
                m['f'][k] = m['f'][k][:, :1]
                cuenta['quitado ' + m['t']] += int(k.sum())
        if toca:
            guarda(f, mallas)
    T = ronda.lee_tabla(A, 'choques.bin', 8)
    mx, mz = (T[:, 0] + T[:, 2]) / 200, (T[:, 1] + T[:, 3]) / 200
    sobra = zona(K, mx, mz, False) | zona(K, mx, mz, True) & (T[:, 6] != 3)
    T[sobra, 2:4], T[sobra, 4:6] = T[sobra, :2], 0
    ronda.deja(A, 'choques.bin', T, np.ones(len(T), bool))
    cuenta['choques quitados'] = int(sobra.sum())


def principal(vias):
    azar, cuenta, A = np.random.default_rng(11), collections.Counter(), type('A', (), {'cerros': True})
    quita(vias, A, cuenta)   # antes de medir donde llega el piso
    V = patios.Via(vias, 'LCG', 11300)
    Z = Piezas(V.R)
    K = Pueblo(V, Z)
    cruces = calles(K)
    for de, a, lado, ancho, textura in PISOS:
        for d0, d1 in libres(de, a, cruces[lado]):
            cuenta['piso ' + textura] += patios.piso(Z, V, d0, d1, calle.OTRO[lado], ancho, textura, azar)[0]
    for t in [*LOCALES, CENTRO]:
        c = cruces[t[2]]
        if ((c >= t[0]) & (c <= t[1])).any():
            print('tapa una calle', t[:3], c[(c >= t[0]) & (c <= t[1])])
    for t in LOCALES:
        K.local(*t)
    K.centro(*CENTRO, azar)
    calle.talud(Z, V, *CANTERA, azar, cuenta, atras=8., tras=17.)
    for t in POSTES:
        K.postes(*t)
    for de, a, lado, d in BOLARDOS:
        for d0, d1 in libres(de, a, cruces[lado]):
            K.bolardos(d0, d1, lado, d)
    nuevas = collections.defaultdict(list)
    for m in [m for L in Z.mallas().values() for m in L]:
        c = (m['p'].min(0) + m['p'].max(0)) / 2
        nuevas['z-%d_%d' % (np.floor(c[0] / 1024), np.floor(c[2] / 1024))].append(m)
    for f in V.archivos:
        if f.stem in nuevas:
            guarda(f, une(lee(f), nuevas.pop(f.stem)))
    if nuevas:
        print('sin archivo', list(nuevas))
    q = np.array(Z.choques, float).reshape(-1, 8)
    q[:, 4:6] -= 2000
    q[:, :6] = np.round(q[:, :6] * 100)
    T = np.vstack([ronda.lee_tabla(A, 'choques.bin', 8), q.astype(int)])
    ronda.deja(A, 'choques.bin', T, np.ones(len(T), bool))
    cuenta['choques nuevos'] = len(q)
    # Ni arboles sobre el piso nuevo ni dentro de los locales
    G = ronda.lee_tabla(A, 'arboles.bin', 6)
    s, q = K.sq(G[:, 0] / 10, G[:, 1] / 10)
    fuera = np.zeros(len(G), bool)
    for de, a, lado, d0, d1 in [(t[0], t[1], t[2], 0, 11) for t in PISOS] + [(t[0] - 1, t[1] + 1, t[2], t[3] - 1, t[3] + t[4] + 1) for t in [*LOCALES, CENTRO]] + [(*CANTERA[:3], 12, 17)]:
        w = q if lado == 'D' else -q
        fuera |= (s > de) & (s < a) & (w > d0) & (w < d1)
    G[fuera, 3] = -np.abs(G[fuera, 3])   # con alto negativo el juego no los siembra
    ronda.deja(A, 'arboles.bin', G, np.ones(len(G), bool))
    cuenta['arboles quitados'] = int(fuera.sum())
    print(dict(cuenta))


if __name__ == '__main__':
    principal(sys.argv[1])
