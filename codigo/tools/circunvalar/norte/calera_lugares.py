"""Lugares con nombre entre Patios y La Calera que pidio Juan: Carulla y el centro comercial de atras, D1, El Tambor, Calera Hills y Calera Gardens.

Uso, desde codigo/, una sola vez, despues de pasarelas.py vias.json calera y de letreros.py:
  python3 tools/circunvalar/norte/calera_lugares.py vias.json && python3 tools/circunvalar/dorso.py vias.json calera arregla
Las plantas salen de OpenStreetMap y los volumenes, de fotos de la calle; lo que no se ve desde la via es aproximado. El terreno de satelite deja
los lotes de Carulla y D1 por debajo de la calzada y las fotos los muestran por encima: MESETAS los sube. Metros de LCG; `q`, distancia al eje,
positiva al lado de Carulla y negativa al de D1.
"""
import collections
import sys

import numpy as np

import calera_calle as calle
import lugares
import negocios
import portones as P
from bordes import Piezas, guarda, lee
from letreros import CUAL, casilla
from mundo import une

patios, ronda, UP = calle.patios, calle.ronda, negocios.UP
# de, a, q0, q1: casas que salen enteras, con sus choques y los arboles que queden encima
P.CASAS = [(556, 652, 11, 110), (1044, 1084, -44, -8), (652, 670, 10, 30), (6160, 6206, 22, 52), (6146, 6268, 6.6, 11), (9972, 9988, 5.3, 7.2), (9896, 9930, 10, 52), (9946, 10008, 9.2, 52)]
P.MUROS, P.PUENTE, P.CERCADO, P.ANCHO = [], [], True, 110
PELADO = [(566, 650, 8, 80), (1036, 1084, -42, -6), (6158, 6212, 9, 46), (9898, 10008, 4, 50)]
# de, a, q0, q1, alto sobre la calzada, y cuantos metros tarda en volver al terreno: por los lados, hacia la via y hacia atras
MESETAS = [(566, 648, 14, 76, 2., 14, 5, 8), (1038, 1084, -40, -9, 1.3, 9, 4.5, 9), (9900, 9930, 6, 23, .35, 3.5, 1.5, 6), (9949, 10006, 6, 20, .35, 3.5, 1.5, 6)]
RAMPA = (625, 635, 5, 15)   # entrada al lote de Carulla: sube de la calzada a la meseta


def amplio(V, x, z):
    """Como negocios.lugar, sin perder lo que queda lejos del eje."""
    from scipy.spatial import cKDTree
    if not hasattr(V, 'arbol'):
        V.arbol = cKDTree(np.c_[V.x, V.z])
        V.paso = np.gradient(V.x, V.s), np.gradient(V.z, V.s)
    d, j = V.arbol.query(np.c_[x, z])
    a = np.clip((x - V.x[j]) * V.paso[0][j] + (z - V.z[j]) * V.paso[1][j], -5, 5)   # el eje trae un punto cada 8 m
    return V.s[j] + a, np.where(d < 130, (x - V.x[j]) * np.cos(V.h[j]) + (z - V.z[j]) * np.sin(V.h[j]), 999)


P.lugar = amplio


def meta(V, s, q):
    """Cuanto manda la meseta en cada punto y a que altura lo lleva."""
    suave = lambda t: np.clip(t, 0, 1) ** 2 * (3 - 2 * np.clip(t, 0, 1))
    w, alto = np.zeros(len(s)), np.zeros(len(s))
    for de, a, q0, q1, h, lado, via, atras in MESETAS:
        g = 1 if q0 > 0 else -1
        lo, hi, d = min(abs(q0), abs(q1)), max(abs(q0), abs(q1)), q * g
        k = suave(1 - np.maximum(de - s, s - a) / lado) * suave(1 - (lo - d) / via) * suave(1 - (d - hi) / atras)
        alto, w = np.where(k > w, h, alto), np.maximum(w, k)
    de, a, q0, q1 = RAMPA
    k = suave(1 - np.maximum(de - s, s - a) / 2.5) * suave((q - q0) / 2.5) * (q <= q1 + 2)
    r = MESETAS[0][4] * np.clip((q - q0) / (q1 - q0), 0, 1)
    return np.where(k > 0, np.maximum(k, w * (1 - k)), w), np.interp(s, V.s, V.y) + np.where(k > 0, k * r + (1 - k) * alto, alto)


def parte(m, si, largo):
    """Corta por la mitad los lados de mas de `largo` metros de los triangulos elegidos. Devuelve si hubo que cortar."""
    F = m['f'][si]
    corta = np.stack([np.linalg.norm(m['p'][F[:, i]] - m['p'][F[:, (i + 1) % 3]], axis=1) > largo for i in range(3)], 1)
    n = corta.sum(1)
    if not n.any():
        return False
    # se giran para que el lado cortado (o el entero, si son dos) quede siempre en el mismo sitio
    g = np.where(n == 1, corta.argmax(1), np.where(n == 2, ((~corta).argmax(1) + 1) % 3, 0))
    F = F[np.arange(len(F))[:, None], (np.arange(3) + g[:, None]) % 3]
    E = np.sort(np.vstack([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]), 1)
    usa = np.r_[n > 0, n > 1, n > 2]
    u, i = np.unique(E[usa], axis=0, return_inverse=True)
    I = np.zeros(len(E), int)
    I[usa] = i.ravel() + len(m['p'])
    for c in ('p', 'n', 'uv'):
        v = (m[c][u[:, 0]] + m[c][u[:, 1]]) / 2
        m[c] = np.vstack([m[c], np.round(v).astype(m[c].dtype) if c == 'n' else v])
    m['l'] = np.r_[m['l'], m['l'][u[:, 0]]]
    (x, y, z), (a, b, c), T = F.T, I.reshape(3, -1), [m['f'][~si], F[n == 0]]
    for k, lista in ((1, ((x, a, z), (a, y, z))), (2, ((a, y, b), (x, a, b), (x, b, z))), (3, ((x, a, c), (a, y, b), (c, b, z), (a, b, c)))):
        T += [np.stack(t, 1)[n == k] for t in lista]
    m['f'] = np.vstack(T)
    return True


def sube(vias, cuenta):
    """Lleva el terreno a las mesetas; calles, pisos y pasto conservan su distancia al suelo."""
    V = patios.Via(vias, 'LCG', 10100)
    foto = lambda m: m['t'] == 'suelo' and m['k'].startswith('o-')
    rayo = lambda E, p: E.rayo(p + [.002, 60, .003], np.tile([0, -1., 0], (len(p), 1)))
    W = np.random.default_rng(0).dirichlet([1, 1, 1], 24)
    viejo, nuevo, tocado, mapas = [], [], set(), {f: lee(f) for f in V.archivos}
    for f, mallas in mapas.items():
        for m in mallas:
            if not foto(m):
                continue
            for _ in range(5):
                p = m['p'][m['f']]
                c = np.einsum('kj,ijl->ikl', W, p)
                s, q = amplio(V, *c.reshape(-1, 3)[:, [0, 2]].T)
                toca = (meta(V, s, q)[0].reshape(len(p), -1) > 0).any(1)
                if not toca.any() or not parte(m, toca, 2.7):
                    break
            s, q = amplio(V, m['p'][:, 0], m['p'][:, 2])
            w, y = meta(V, s, q)
            if not (w > 0).any():
                continue
            tocado.add(f)
            v0 = m['p'].copy()
            m['p'][:, 1] += w * (y - m['p'][:, 1])
            usa = (w[m['f']] > 0).any(1)
            viejo.append(v0[m['f'][usa]].reshape(-1, 3))
            nuevo.append(m['p'][m['f'][usa]].reshape(-1, 3))
            N = np.cross(m['p'][m['f'][:, 1]] - m['p'][m['f'][:, 0]], m['p'][m['f'][:, 2]] - m['p'][m['f'][:, 0]])
            n = np.zeros_like(m['p'])
            for k in range(3):
                np.add.at(n, m['f'][:, k], N)
            n *= np.sign(n[:, 1:2] + 1e-9)
            n /= np.linalg.norm(n, axis=1)[:, None] + 1e-9
            m['n'] = np.where(w[:, None] > 0, np.round(n * 127).astype(m['n'].dtype), m['n'])
            cuenta['terreno movido'] += int((w > 0).sum())
    A, B = (patios.Escena(np.vstack(x), np.arange(sum(map(len, x))).reshape(-1, 3)) for x in (viejo, nuevo))
    for f, mallas in mapas.items():
        for m in mallas:
            if foto(m) or m['t'] not in ('suelo', 'marca') and m['k'] != 'bordes':
                continue
            s, q = amplio(V, m['p'][:, 0], m['p'][:, 2])
            k = np.flatnonzero(meta(V, s, q)[0] > 0)
            if len(k):
                tocado.add(f)
                (fa, ta), (fb, tb) = rayo(A, m['p'][k]), rayo(B, m['p'][k])
                ok = (fa >= 0) & (fb >= 0)
                m['p'][k[ok], 1] += (ta - tb)[ok] + .07
                cuenta['calles y pisos movidos'] += int(ok.sum())
        for m in mallas:
            if foto(m):   # bajo la tableta que ya habia, el terreno un poco mas abajo para que no asome
                s, q = amplio(V, m['p'][:, 0], m['p'][:, 2])
                m['p'][(q > 4.6) & (q < 12.2) & ((s > 9897) & (s < 9923.5) | (s > 9937) & (s < 10001)), 1] -= .12
        if f in tocado:
            guarda(f, mallas)


class Sitio(lugares.Lote):
    """Marco entre dos esquinas (metro, distancia al eje): a, la izquierda vista desde afuera, y b, la derecha. El piso es el terreno."""

    def __init__(self, V, Z, a, b, alza=.05):
        self.V, self.Z = V, Z
        s, q = np.linspace([a[0], a[1]], [b[0], b[1]], 5).T
        G = V.suelo(s, q)[0]
        A, B = G[0], G[-1]
        self.L = float(np.hypot(*(B - A)[[0, 2]]))
        self.u = (B - A) * [1, 0, 1] / self.L
        self.w = np.array([self.u[2], 0, -self.u[0]])
        self.o = (A + B) / 2 * [1, 0, 1] + UP * (np.nanmedian(G[:, 1]) + alza)

    def cara(self, q, n, piel, tipo='medio', dos=False):
        if piel != 'lima':
            return super().cara(q, n, piel, tipo, dos)
        a, b, c, d = casilla(CUAL['CARULLA'])   # el fondo de ese letrero
        for g in (1, -1)[:1 + dos]:
            self.cara_uv(q, [[a + (b - a) * .03, d + (c - d) * .5]] * 4, np.multiply(n, g), 'letreros', tipo)

    def cara_uv(self, q, uv, n, piel, tipo='cerca'):
        self.Z.cara([self.p(*a) for a in q], uv, self.u * n[0] + UP * n[1] + self.w * n[2], piel, tipo)

    def piso(self, x, z):
        """Altura del terreno en un punto del marco."""
        p = self.p(x, 0, z)
        f, t = self.V.E['suelo'].rayo((p + UP * 30)[None], np.array([[0, -1., 0]]))
        return 30 - t[0] if f[0] >= 0 else 0.

    def cortina(self, x0, x1, y0, y1, z, partes, filas, marco='oscuro', piel='vidrio'):
        """Muro de vidrio con su cuadricula."""
        self.pano(x0, x1, y0, y1, piel, z)
        for x in np.linspace(x0, x1, partes + 1):
            self.viga((x, y0, z - .06), (x, y1, z - .06), .08, marco)
        for y in np.linspace(y0, y1, filas + 1):
            self.viga((x0, y, z - .06), (x1, y, z - .06), .07, marco)

    def lado(self, x, z0, z1, y0, y1, piel, n=1, sale=.04):
        """Lamina en una pared lateral."""
        x += n * sale
        self.cara([(x, y0, z0), (x, y0, z1), (x, y1, z1), (x, y1, z0)], (n, 0, 0), piel, 'cerca')

    def ovalo(self, x, y, rx, ry, piel, z):
        t = np.linspace(0, 2 * np.pi, 17)
        for i in range(0, 8):
            a, b = t[i], t[i + 1]
            self.cara([(x + rx * np.cos(a), y - ry * np.sin(a), z), (x + rx * np.cos(b), y - ry * np.sin(b), z), (x + rx * np.cos(b), y + ry * np.sin(b), z),
                       (x + rx * np.cos(a), y + ry * np.sin(a) + (.001 if i == 0 else 0), z)], (0, 0, -1), piel, 'cerca', True)

    def bandera(self, x, z, alto, piel, ancho=.9, largo=2.6):
        y = self.piso(x, z)
        self.viga((x, y - .3, z), (x, y + alto, z), .07, 'gris')
        self.cara([(x + .05, y + alto - largo, z), (x + ancho, y + alto - largo + .1, z), (x + ancho, y + alto - .1, z), (x + .05, y + alto, z)], (0, 0, -1), piel, 'cerca', True)

    def baranda(self, x0, x1, z, piel, alto=1., cada=1.6, rieles=(.5, 1.)):
        X = np.linspace(x0, x1, max(2, int(abs(x1 - x0) / cada) + 1))
        Y = [self.piso(x, z) for x in X]
        for x, y in zip(X, Y):
            self.viga((x, y - .3, z), (x, y + alto, z), .1, piel)
        for (a, h), (b, k) in zip(zip(X, Y), zip(X[1:], Y[1:])):
            for r in rieles:
                self.viga((a, h + r * alto, z), (b, k + r * alto, z), .07, piel)
        self.Z.choque(np.array([self.p(x, y, z) for x, y in zip(X, Y)]), alto, 1)


def carulla(V, Z, g):
    c = Sitio(V, Z, (645, 42), (627, 27))
    x0, x1 = -c.L / 2, c.L / 2
    # torre de vidrio oscuro con marco verde
    t0, t1, H = x1 - 6.8, x1, 14.6
    c.muros(t0, t1, H, -.6, 6.4, 'metal_osc', 'cemento')
    c.cortina(t0 + .9, t1 - .9, .2, 10.6, -.6, 4, 9, 'verde')
    for a, b, y, h in ((t0 + .25, t0 + .9, 0, 13.2), (t1 - .9, t1 - .25, 0, 13.2), (t0 + .25, t1 - .25, 10.6, 11.)):
        c.caja(a, b, y, h, -.8, -.6, 'lima', tipo='cerca')
    c.ovalo((t0 + t1) / 2, 12.1, 3., 1.25, 'lima', -.86)
    c.letrero((t0 + t1) / 2 - 2.5, (t0 + t1) / 2 + 2.5, 11.6, 12.6, 'CARULLA', -.84)
    c.lado(t1, .2, 5.6, .2, 10.6, 'vidrio')
    for z in np.linspace(.2, 5.6, 5):
        c.viga((t1 + .08, .2, z), (t1 + .08, 10.6, z), .08, 'gris')
    for y in np.linspace(.2, 10.6, 10):
        c.viga((t1 + .08, y, .2), (t1 + .08, y, 5.6), .07, 'gris')
    c.caja(t1, t1 + .2, 0, 13.2, 5.6, 6.2, 'lima', tipo='cerca')
    c.lado(t1, .2, 5.6, 11.2, 13.1, 'lima', sale=.06)
    u, v, w, h = casilla(CUAL['CARULLA'])
    c.cara_uv([(t1 + .09, 11.6, .4), (t1 + .09, 11.6, 5.4), (t1 + .09, 12.6, 5.4), (t1 + .09, 12.6, .4)], [[u, w], [v, w], [v, h], [u, h]], (1, 0, 0), 'letreros')
    # cuerpo bajo de vidrio, con su bloque de piedra
    c.muros(x0 + 4.6, t0, 4.6, .4, 12, 'metal_osc')
    c.cortina(x0 + 4.7, t0 - .1, .2, 3.9, .4, 8, 3, 'blanco')
    c.caja(x0 + 4.2, t0, 3.9, 4.6, -1., .4, 'blanco')
    c.muros(x0, x0 + 4.6, 6.2, -.2, 9, 'arenisca')
    c.ventana(x0 + .8, x0 + 3.9, .5, 3.4, -.2, 'negro', 3)
    # nave gris de atras, que se ve larga desde la estacion
    c.muros(x0 + 3, x1 - .4, 7.4, 6.4, 27, 'metal_osc', 'eternit')
    for z in np.arange(9, 27, 3.6):
        c.caja(x1 - .42, x1 - .2, 0, 7.5, z - .2, z + .2, 'gris', tipo='cerca')
    c.lado(x1 - .4, 14, 24, .3, 2.9, 'vidrio')
    # aviso de la entrada
    e = Sitio(V, Z, (640, 13.5), (637, 13.5))
    e.caja(-.9, .9, -.4, 5.4, -.15, .15, 'oscuro')
    e.pano(-.8, .8, 1.2, 5.2, 'verde', -.15)
    e.letrero(-.8, .8, 4.2, 4.65, 'CARULLA', -.2)
    # centro comercial de atras: locales terracota, arco gris y la cancha enmallada
    c = Sitio(V, Z, (610, 58), (572, 58))
    a, b = -c.L / 2, c.L / 2
    c.muros(a, b, 5.6, 0, 13, 'lad_osc', 'eternit')
    for x in np.arange(a + .6, b - 3.6, 4.1):
        c.ventana(x, x + 3.4, .2, 2.6, 0, 'oscuro', 3)
        c.caja(x, x + 3.4, 2.75, 3.3, -.5, 0, ('zinc_rojo', 'ocre', 'oscuro', 'cafe')[int(g.integers(4))], tipo='cerca')
        c.ventana(x + .5, x + 2.9, 3.8, 5., 0, 'zinc_rojo', 2)
    c.caja(a, b, 5.4, 6., -.9, 0, 'zinc_rojo', 'eternit')
    X = np.linspace(0, np.pi, 9)
    for p, q in zip(X, X[1:]):   # arco del padel
        h = lambda t: (a + 6 - 5.4 * np.cos(t), 7.2 + 3.4 * np.sin(t))
        (x, y), (u, v) = h(p), h(q)
        c.cara([(x, y, -.4), (u, v, -.4), (u, v, 12), (x, y, 12)], (-np.cos((p + q) / 2), np.sin((p + q) / 2), 0), 'gris', dos=True)
        c.cara([(x, 6, -.3), (u, 6, -.3), (u, v, -.3), (x, y, -.3)], (0, 0, -1), 'oscuro' if 1 < p < 2.5 else 'gris', dos=True)
    c.pano(a + 1.6, a + 10.4, 6.4, 8.3, 'oscuro', -.36)
    for z in (1, 12.5):
        c.cerca(a + 12, b - 1, 4.6, z, 'malla', 'gris', 6.)
    # pabellon de vidrio con friso blanco y azul y techo azul
    c = Sitio(V, Z, (583.5, 33), (571, 33))
    a, b = -c.L / 2, c.L / 2
    c.muros(a, b, 3.4, 0, 22, 'lad_osc', 'cemento')
    for x in np.linspace(a + .5, b - 3.1, 4):
        c.ventana(x, x + 2.6, .2, 2.7, 0, 'oscuro', 2)
    c.caja(a + .6, b - .6, 3.4, 7., 1., 21, 'vidrio')
    for x in np.linspace(a + .6, b - .6, 6):
        c.viga((x, 3.4, .9), (x, 7., .9), .2, 'blanco')
    for z in np.linspace(1, 21, 8):
        c.viga((a + .5, 3.4, z), (a + .5, 7., z), .2, 'blanco')
    c.caja(a - .6, b + .6, 7., 7.5, -.4, 22.4, 'azul', 'blanco')
    c.caja(a - .8, b + .8, 7.5, 8.5, -.6, 22.6, 'blanco', 'cemento')
    negocios.cuatroaguas(c, a + 2, b - 2, 3, 15, 8.5, 3.6, 'azul')
    # orilla del lote: baranda de madera y seto
    c = Sitio(V, Z, (623, 15), (590, 15))
    c.baranda(-c.L / 2, c.L / 2, 0, 'cafe_viejo', 1.1, 1.8, (.4, .7, 1.))
    for s, d, h in [(s, g.uniform(10.5, 12.5), g.uniform(1.1, 1.8)) for s in np.arange(588, 623, 1.3)] + [(s, g.uniform(8.6, 10.6), g.uniform(1.3, 1.8)) for s in np.arange(637, 650, .9)]:
        x, y, z = V.en(s, d)
        P.matas.append((x, y, z, h, h * 1.3, 33))


def d1(V, Z, g):
    # volumen de la izquierda, con el triangulo hacia la via
    c = Sitio(V, Z, (1047, -32), (1055, -25))
    a, b = -c.L / 2, c.L / 2
    c.muros(a, b, 6.6, 0, 9.5, 'blanco')
    c.dosaguas(a, b, 0, 9.5, 6.6, 3.9, 'teja', 'madera', 1.)
    for x in np.linspace(a + 1.2, b - 1.2, 5)[1:-1]:
        c.viga((x, 6.6, -.05), (x, 6.6 + 3.9 * (1 - abs(x) / b) - .2, -.05), .16, 'cafe')
    c.viga((a, 6.6, -.05), (b, 6.6, -.05), .2, 'cafe')
    c.ventana(a + 3., b - 2.6, 3.6, 6., 0, 'oscuro', 3)
    c.caja(a, b, 2.5, 3.3, -.35, 0, 'rojo', tipo='cerca')
    c.ventana(a + 2., a + 5., .1, 2.4, 0, 'blanco', 2)
    c.pano(b - 3.6, b - .6, .1, 2.4, 'cal_sucia')
    c.letrero(a + .6, a + 2.8, 2.6, 3.2, 'D1', -.35)
    # nave larga: la cumbrera sube hacia el frente de vidrio de la derecha
    c = Sitio(V, Z, (1055, -25), (1069.5, -12))
    a, b, F, e = -c.L / 2, c.L / 2, 11., 4.2
    c.muros(a, b, e, 0, F, 'blanco')
    m, k0, k1 = F / 2, 7.6, 10.4
    p0, p1 = (a - .2, k0, m), (b + 2.4, k1 + .3, m)   # la punta vuela
    for z, n in ((-1.1, -1), (F + 1.1, 1)):
        q0, q1 = (a - .2, e - .35, z), (b + .5, e + .25, z)
        c.cara([q0, q1, p1, p0], (0, 1, n * .8), 'teja')
        c.cara([(x, y - .12, w) for x, y, w in (q0, q1, p1, p0)], (0, -1, -n * .8), 'madera')
        c.viga(q1, p1, .24, 'blanco')
        c.viga((q0[0], q0[1] - .05, z), (q1[0], q1[1] - .05, z), .2, 'blanco')
    c.cara([(b, e, 0), (b, e, F), (b, k1, m + .01), (b, k1, m)], (1, 0, 0), 'vidrio', dos=True)
    c.lado(b, 1.2, F - 1.2, 2.2, e, 'vidrio')
    for z in np.linspace(1.2, F - 1.2, 6):
        y = e + (k1 - e) * (1 - abs(z - m) / m)
        c.viga((b + .07, 2.2, z), (b + .07, y, z), .1, 'gris')
    for y in (2.2, e, 6.2, 8.1):
        h = (F / 2 - 1.2) if y <= e else m * (1 - (y - e) / (k1 - e))
        c.viga((b + .07, y, m - h), (b + .07, y, m + h), .1, 'gris')
    for x, w in ((a + 4.6, 1.5), (a + 11.6, 1.8)):   # dos frontones rojos
        c.caja(x - w, x + w, -1, 3.9, -1.5, 0, 'zinc_rojo')
        c.dosaguas(x - w, x + w, -1.5, 3., 3.9, 2.1, 'teja', 'zinc_rojo', .25, borde='zinc_rojo')
        c.pano(x - w + .5, x + w - .5, .2, 2.5, 'oscuro', -1.5)
    for p, q in ((a + .4, a + 2.9), (a + 6.4, a + 9.6), (b - 4.4, b - .9)):
        c.ventana(p, q, .9 if p > 0 else .2, 3., 0, 'oscuro', 3)
    c.letrero(a + 3.7, a + 5.5, 2.8, 3.4, 'D1', -1.5)
    # muro blanco, gradas y matas del frente
    c.muro(a + 6.6, b + .6, .9, -3.4, 'blanco')
    c.caja(b + .4, b + .6, -1.2, .9, -3.4, 0, 'blanco')
    for i in range(5):
        c.caja(a + 4.2, a + 6.4, -1.4, -.1 - .17 * i, -3.5 - .34 * i, -3.1 - .34 * i, 'cemento', tipo='cerca')
    for x in (a + 4., a + 6.4):
        c.caja(x, x + .22, -1.2, .7, -5.2, -3.1, 'blanco')
    for x in np.arange(a + 7.4, b - .4, 1.4):
        h = g.uniform(1.1, 1.7)
        P.matas.append((*c.p(x, 0, -2.4), h, h * 1.1, 33))
    # banderines y baranda roja del parqueadero
    e = Sitio(V, Z, (1054, -11), (1058, -11))
    e.bandera(-1.6, 0, 6.2, 'rojo')
    e.bandera(1.6, 1.5, 6.2, 'rojo')
    e.pano(-1.5, -.8, e.piso(-1.6, 0) + 4.1, e.piso(-1.6, 0) + 4.5, 'blanco', -.03)
    e = Sitio(V, Z, (1032, -7.4), (1043, -7.4))
    e.baranda(-e.L / 2, e.L / 2, 0, 'rojo', 1.1, 2.2, (.35, .68, 1.))
    e = Sitio(V, Z, (1085.5, -12), (1085.5, -9))
    c = Sitio(V, Z, (1060, -9.4), (1063, -9.4))   # tablero en la orilla
    for x in (-.9, .9):
        c.viga((x, -.4, 0), (x, 3.6, 0), .09, 'blanco')
    c.caja(-.95, .95, 2.1, 3.6, -.04, .04, 'rojo', tipo='cerca')
    c.letrero(-.7, .7, 2.6, 3.2, 'D1', -.04)


def tambor(V, Z, g):
    # salon ocre de techo bajo
    c = Sitio(V, Z, (6183, 31), (6166, 31))
    a, b = -c.L / 2, c.L / 2
    c.muros(a, b, 2.9, 0, 15, 'palma')
    c.dosaguas(a, b, 0, 15, 2.9, 2.1, 'eternit', 'palma', .7, borde='cafe_viejo')
    for x in np.linspace(a + 1.2, b - 3.4, 4):
        c.ventana(x, x + 2.2, .8, 2.3, 0, 'cafe_viejo', 3)
    c.pano(-1.2, 1.2, 0, 2.5, 'cafe_viejo', -.02)
    c.letrero(-2.2, 2.2, 3.1, 3.75, 'EL TAMBOR', -.05)
    # comedores largos de techo rojo
    c = Sitio(V, Z, (6203, 38), (6184.5, 38))
    a, b = -c.L / 2, c.L / 2
    c.muros(a, b, 1., 0, 9, 'cafe_viejo')
    for x in np.linspace(a, b, 9):
        for z in (0, 9):
            c.viga((x, .8, z), (x, 3.1, z), .18, 'cafe_viejo')
    c.cumbrera(a, b, 0, 9, 3., 1.7, 'zinc_rojo', 'cafe_viejo', 1.)
    c.caja(a + 1, b - 1, 1, 3, 7, 7.2, 'cal_sucia', tipo='cerca')
    for x in np.arange(a + 2, b - 1, 3.2):
        c.mesa(x, -2.2, 'cafe_viejo')
    # cercas blancas de madera, una junto a la via y otra arriba
    for s0, s1, d in ((6164, 6211, 9.), (6232, 6262, 9.), (6164, 6208, 19.)):
        c = Sitio(V, Z, (s1, d), (s0, d))
        c.baranda(-c.L / 2, c.L / 2, 0, 'blanco', 1.15, 2.3, (.45, .9))
    for s in np.arange(6168, 6206, 5.4):   # arbustos redondos
        h = g.uniform(1.8, 2.8)
        x, y, z = V.en(s + g.uniform(-1, 1), g.uniform(23, 26.5))
        P.matas.append((x, y, z, h, h * 1.3, 33))
    # caseta de la entrada
    c = Sitio(V, Z, (6162.5, 9.6), (6160.5, 9.6))
    for x in (-.9, .9):
        for z in (0, 1.6):
            c.viga((x, -.5, z), (x, 2.5, z), .14, 'cafe_viejo')
    c.caja(-.9, .9, -.5, 1.1, 0, 1.6, 'madera')
    c.dosaguas(-.9, .9, 0, 1.6, 2.5, .8, 'verde', 'cafe_viejo', .45, borde='cafe_viejo')
    # valla grande con el nombre, sobre un seto recortado
    c = Sitio(V, Z, (6230, 13.5), (6227, 11.5))
    for x in (-1.5, 1.5):
        c.viga((x, -.5, 0), (x, 6.4, 0), .24, 'negro')
    c.caja(-2.9, 2.9, 6., 8., -.16, .16, 'madera', tipo='medio')
    c.caja(-2.75, 2.75, 6.15, 7.85, -.2, .2, 'cal_sucia', tipo='cerca')
    c.letrero(-2.6, 2.6, 6.6, 7.45, 'EL TAMBOR', -.2)
    u, v, w, h = casilla(CUAL['EL TAMBOR'])
    c.cara_uv([(2.6, 6.6, .26), (-2.6, 6.6, .26), (-2.6, 7.45, .26), (2.6, 7.45, .26)], [[u, w], [v, w], [v, h], [u, h]], (0, 0, 1), 'letreros')
    c.caja(-3.6, 3.6, -.6, 1.5, -1., 1., 'seto')
    Z.choque(np.array([c.p(-3.6, 0, -1), c.p(3.6, 0, -1)]), 1.5, 1)


def patio(V, Z, s0, s1, d0, q1, piel='patio', g=1, onda=0.):
    """Piso pegado al terreno, de la via a la puerta. Con onda, los bordes salen disparejos, como en la tierra de verdad."""
    Q = np.arange(d0, q1(s0) + .01, 1.)
    k = np.sin(Q * 1.7) * .5 + np.sin(Q * .63 + 1) + np.sin(Q * 3.1 + 2) * .35
    T = np.linspace(0, 1, int((s1 - s0) / 2) + 1)
    S = s0 + onda * k + T[:, None] * (s1 - s0 - 1.7 * onda * k[::-1])
    for a, b in zip(S, S[1:]):
        for j, (c, d) in enumerate(zip(Q, Q[1:])):
            s = np.array([a[j], b[j], b[j + 1], a[j + 1]])
            K = V.suelo(s, g * np.array([c, c, d, d]))[0]
            K[:, 1] += .08
            Z.cara(K, np.c_[s, [c, c, d, d]] / 5, UP, piel, 'suelo')


def hills(V, Z, g):
    c = Sitio(V, Z, (9915, 15), (9902, 15), .08)
    a, b = -c.L / 2, c.L / 2
    bajo, H = 3.9, 12.6
    c.muros(a, b, bajo, 1.4, 30, 'ladrillo')
    c.caja(a, b, bajo, H, 0, 30, 'lad_osc', 'terraza')
    k = b - 4.2   # donde empieza la torre de los avisos
    c.caja(a - .25, k, bajo, bajo + .5, -.35, 1.4, 'cemento')
    c.caja(a - .25, b + .1, H, H + .6, -.35, 30, 'cemento')
    c.caja(b - .25, b + .1, bajo, H, -.35, 30, 'cemento')
    c.cortina(a, k, bajo + .5, H, 0, 9, 4, 'negro')
    c.pano(a, k, 8.1, 8.5, 'oscuro', -.04)
    c.lado(a, .2, 20, bajo + .5, H, 'vidrio', -1)
    for z in np.linspace(.2, 20, 14):
        c.viga((a - .08, bajo + .5, z), (a - .08, H, z), .08, 'negro')
    for y in (6.4, 8.3, 10.4):
        c.viga((a - .08, y, .2), (a - .08, y, 20), .09, 'negro')
    c.caja(k, b - .25, 0, H + .2, -.3, 1.5, 'lad_ocr')
    m = (k + b - .25) / 2
    c.letrero(k + .1, b - .35, 11., 11.9, 'CALERA HILLS', -.32)
    for i, (x, y, p) in enumerate(((-.75, 10., 'rojo'), (.75, 10., 'blanco'), (-.75, 8.5, 'azul'), (.75, 8.5, 'rojo'), (-.75, 7., 'oscuro'), (.75, 7., 'celeste'), (-.75, 5.5, 'gris'), (.75, 5.5, 'blanco'))):
        if i % 3:
            c.ovalo(m + x, y, .58, .58, p, -.36)
        else:
            c.pano(m + x - .58, m + x + .58, y - .55, y + .55, p, -.32)
    # primer piso rojo
    c.caja(a, b, 2.9, bajo, .9, 1.4, 'zinc_rojo')
    c.cortina(a + .3, k - .2, .1, 2.9, 1.38, 6, 1, 'zinc_rojo')
    c.pano(a + 2.4, k - 2.4, 3.05, 3.6, 'blanco', .88)
    for x in (a + 1.6, a + 4.6, a + 7.4):   # sombrillas
        c.viga((x, 0, -1.6), (x, 2.5, -1.6), .06, 'gris')
        negocios.cuatroaguas(c, x - 1.1, x + 1.1, -2.7, -.5, 2.2, .5, 'rojo')
    # ala izquierda: columnas altas, losa volada y pisos de vidrio al fondo
    c = Sitio(V, Z, (9928.5, 21), (9915, 21), .08)
    a, b = -c.L / 2, c.L / 2
    c.muros(a + .6, b, 11., 3.2, 26, 'panete', 'terraza')
    c.cortina(a + .7, b - .1, .1, 11., 3.2, 8, 6, 'negro')
    for y in (3.5, 7.2):
        c.caja(a + .2, b, y, y + .5, 1.4, 3.2, 'cemento')
        c.pano(a + .8, b - .2, y + .5, y + 1.3, 'celeste', 1.5)
        c.viga((a + .2, y + 1.45, 1.42), (b, y + 1.45, 1.42), .07, 'gris')
    c.lado(a + .6, 3.4, 20, .5, 10.8, 'vidrio', -1)
    c.caja(a - .8, b + .3, 11.1, 11.8, -1.2, 26.5, 'cemento', 'terraza')
    for x in (a, a + 4.6, a + 9.2):
        c.caja(x - .3, x + .3, -1, 11.1, -.6, 0, 'concreto')
        Z.choque(np.array([c.p(x - .3, 0, -.6), c.p(x + .3, 0, -.6)]), 4, 0)
    c.ovalo(a + 6.9, 10.3, 1.9, .42, 'blanco', -.5)
    c.ovalo(a + 6.9, 10.3, 1.7, .32, 'oscuro', -.54)
    # banderines y baranda de la orilla
    e = Sitio(V, Z, (9926, 6.4), (9904, 6.4))
    for x, p in ((-9.5, 'verde'), (-3.8, 'rojo'), (6.2, 'verde'), (10.3, 'rojo')):
        e.bandera(x, 0, 5.4, p, .8, 2.6)
    for x0, x1 in ((-7.6, -1.6), (2.4, 6.)):
        e.baranda(x0, x1, .3, 'negro', 1., .5, (.1, 1.))
    # torre de apartamentos de ladrillo que asoma detras
    c = Sitio(V, Z, (9934, 64), (9917, 64))
    for a, b, z, n in ((-8.5, 0, 0, 10), (.2, 8.5, 3, 9)):
        c.caja(a, b, -4, 0, z, z + 15, 'ladrillo')
        c.edificio(a, b, z, z + 15, n * 2.8, n)
        c.caja(a, b, n * 2.8, n * 2.8 + .8, z, z + 15, 'ladrillo', 'terraza')


def edificio(self, x0, x1, z0, z1, H, pisos, piel='f_casa_ladr1'):
    """Cuerpo con la misma fachada en los cuatro lados, un recorte por piso."""
    for y in range(pisos):
        h = H / pisos
        for q, n in (([(x0, z0), (x1, z0)], (0, 0, -1)), ([(x1, z0), (x1, z1)], (1, 0, 0)), ([(x1, z1), (x0, z1)], (0, 0, 1)), ([(x0, z1), (x0, z0)], (-1, 0, 0))):
            (a, b), (c, d) = q
            r = max(1, round(np.hypot(c - a, d - b) / 9.6))
            self.cara_uv([(a, y * h, b), (c, y * h, d), (c, y * h + h, d), (a, y * h + h, b)], [[0, .997], [r, .997], [r, .003], [0, .003]], n, piel, 'medio')


Sitio.edificio = edificio


def gardens(V, Z, g):
    base, tonos = 'concreto', ('cal_sucia', 'cafe_viejo', 'cemento', 'cafe_viejo', 'cortina', 'crema', 'madera')
    bajo, H = 4.1, 14.6

    def panel(c, a, b, uves, densa):
        """Fachada de tabletas: beige, con cunas cafe y tabletas sueltas que se van espaciando hacia los lados."""
        A, h = 1.9, .56
        filo = lambda x, y, izq: x + (1 if izq else -1) * (1 - (y - bajo) / (H - bajo)) * 3.6   # las cunas se cierran hacia abajo
        for u0, u1 in uves:
            q = [(filo(u0, bajo, True), bajo), (filo(u1, bajo, False), bajo), (u1, H), (u0, H)]
            c.cara([(x, y, -.03) for x, y in q], (0, 0, -1), 'cafe_viejo', 'cerca')
            for (x, y), (v, w) in ((q[0], q[3]), (q[1], q[2])):
                c.viga((x, y, -.05), (v, w, -.05), .09, 'blanco')
        for i, y in enumerate(np.arange(bajo + .1, H - h, h)):
            for x in np.arange(a + (i % 2) * A / 2, b - A, A):
                d = min([min(abs(x + A / 2 - filo(u0, y, True)), abs(x + A / 2 - filo(u1, y, False))) for u0, u1 in uves])
                if g.random() < densa * np.exp(-d / 4.5):
                    c.pano(x + .03, x + A - .03, y + .03, y + h - .03, tonos[int(g.integers(len(tonos)))], -.05)
        for y in np.arange(bajo, H, h * 2):   # juntas
            c.pano(a, b, y - .012, y + .012, 'cemento', -.028, .006)

    def locales(c, a, b, n, sin=()):
        X = np.linspace(a, b, n + 1)
        for i, (x, y) in enumerate(zip(X, X[1:])):
            c.caja(x - .3, x + .3, -1, bajo, -.15, 1., 'gris')
            if i in sin:
                continue
            c.cortina(x + .3, y - .3, .1, 2.9, .5, 3, 1, 'negro')
            c.pano(x + .3, y - .3, 2.9, bajo - .3, ('zinc_rojo', 'oscuro', 'oscuro', 'cal_sucia', 'oscuro', 'menta')[i % 6], .5)
        c.caja(b - .3, b + .02, -1, bajo, -.15, 1., 'gris')
        c.caja(a, b, bajo - .3, bajo, -.15, 1., 'gris')

    # ala derecha, mas atras
    c = Sitio(V, Z, (9968, 18.6), (9951.5, 18.6), .08)
    a, b = -c.L / 2, c.L / 2
    c.caja(a, b, -4, bajo, 1, 30, 'panete')
    c.caja(a, b, bajo, H, 0, 30, base, 'terraza')
    Z.choque(np.array([c.p(a, 0, 30), c.p(a, 0, 0), c.p(b, 0, 0), c.p(b, 0, 30)]), H, 0)
    panel(c, a, b, [(a + 6.2, b - 2.6)], .95)
    locales(c, a, b, 4)
    c.caja(b - 4., b - .5, 11.6, 13., -.3, -.05, 'oscuro', tipo='cerca')
    c.pano(b - 3.3, b - 1.2, 12.1, 12.5, 'cal_sucia', -.3)
    # ala izquierda
    c = Sitio(V, Z, (10005, 14), (9973, 14), .08)
    a, b = -c.L / 2, c.L / 2
    c.caja(a, b, -4, bajo, 1, 34, 'panete')
    c.caja(a, b, bajo, H + .6, 0, 34, base, 'terraza')
    Z.choque(np.array([c.p(a, 0, 34), c.p(a, 0, 0), c.p(b, 0, 0), c.p(b, 0, 34)]), H, 0)
    panel(c, a + 1, b, [(a + 6, a + 13.5), (b - 12, b - 1)], .9)
    locales(c, a, b, 8, (0, 1))
    c.pano(a + .3, a + 7.7, .0, bajo - .3, 'negro', .95)   # entrada al parqueadero
    for x0, x1, y0, y1, p, t in ((a + 2, a + 10.5, 13., 14.3, 'celeste', 'amarillo'), (b - 11.5, b - 2.5, 13.1, 14.2, 'oscuro', 'amarillo'), (b - 15, b - 7.6, 9.3, 10.9, 'rojo', 'blanco')):
        c.caja(x0, x1, y0, y1, -.35, -.06, p, tipo='cerca')   # avisos sin nombre
        c.pano(x0 + 1.2, x1 - 1.2, y0 + .42, y1 - .42, t, -.35)
    # torre oscura con el nombre y un arbolito sobre una flor de nopal, dibujo propio
    c = Sitio(V, Z, (9973.4, 12.8), (9966.4, 12.8), .08)
    a, b = -c.L / 2, c.L / 2
    c.caja(a, b, bajo, H + 2.4, 0, 9, 'cafe_viejo')
    c.pano(a, b, bajo, H + 2.4, 'cafe_viejo', -.01)
    c.pano(a + .4, b - .4, .0, bajo, 'negro', 1.8)
    for x in (a, b - .5):
        c.caja(x, x + .5, -1, bajo, 0, 1, 'gris')
        Z.choque(np.array([c.p(x, 0, 0), c.p(x + .5, 0, 0)]), 4, 0)
    for x, y, r, k in ((-.75, 14.9, .8, 'verde'), (.15, 15.35, .95, 'verde'), (.95, 14.85, .7, 'menta')):
        c.ovalo(x, y, r, r * .8, k, -.1)
    for i, x in enumerate((-1., -.5, 0, .5, 1.)):
        c.ovalo(x, 13.9 - .18 * (2 - abs(i - 2)), .36, .55, 'zinc_rojo' if i % 2 else 'rojo', -.13)
    c.letrero(a + .3, b - .3, 11.5, 12.8, 'CALERA GARDENS', -.06)
    c.pano(a + .6, b - .6, 4.6, 5.1, 'azul', -.04)
    # asta de banderas, farolas y materas de la plazoleta
    e = Sitio(V, Z, (9998, 6.4), (9951, 6.4))
    for x, p in ((7, 'azul'), (11, 'rojo'), (15, 'blanco'), (19, 'rojo'), (22.5, 'azul')):
        e.bandera(x, .4, 6.4, p, .7, 2.2)
    for x in (-12, 4.5, 17):
        y = e.piso(x, 2)
        e.viga((x, y - .3, 2), (x, y + 6, 2), .11, 'negro')
        e.viga((x - .8, y + 6, 2), (x + .8, y + 6, 2), .1, 'negro')
    for x in (-8, -3, 1.5, 9, 13, 17.5, 21):
        y = e.piso(x, 4.4)
        e.cilindro(x, 4.4, .5, y, y + .5, 'cemento')
        P.matas.append((*e.p(x, y + .3, 4.4), .9, 1., 33))


def principal(vias):
    g, cuenta = np.random.default_rng(83), collections.Counter()
    V = patios.Via(vias, 'LCG', 10100)
    P.quita(V, cuenta)
    sube(vias, cuenta)
    V = patios.Via(vias, 'LCG', 10100)
    Z = Piezas(V.R)
    patio(V, Z, 9900, 9930, 12.4, lambda s: 22.)
    patio(V, Z, 9950, 9972, 12.8, lambda s: 20.)
    patio(V, Z, 9972, 10006, 12.8, lambda s: 16.)
    patio(V, Z, 1043, 1057, 5.2, lambda s: 27., 'grava', -1, 1.1)   # parqueadero de D1
    for f in (carulla, d1, tambor, hills, gardens):
        f(V, Z, g)
    nuevas = collections.defaultdict(list)
    for m in [m for M in Z.mallas().values() for m in M]:
        clave = np.floor(m['p'][m['f']].mean(1)[:, [0, 2]] / 1024).astype(int)
        for u in np.unique(clave, axis=0):
            nuevas['z-%d_%d' % tuple(u)].append(dict(m, f=m['f'][(clave == u).all(1)]))
        cuenta['triangulos'] += len(m['f'])
    for f in V.archivos:
        if f.stem in nuevas:
            guarda(f, une(lee(f), nuevas.pop(f.stem)))
    assert not nuevas, list(nuevas)
    T = type('A', (), {'cerros': True})
    q = np.array(Z.choques, float).reshape(-1, 8)
    q[:, 4:6] -= 2000
    q[:, :6] = np.round(q[:, :6] * 100)
    C = ronda.lee_tabla(T, 'choques.bin', 8)
    viejo = P.zona(*amplio(V, (C[:, 0] + C[:, 2]) / 200, (C[:, 1] + C[:, 3]) / 200), P.CASAS)
    C[viejo, 2:4], C[viejo, 4:6] = C[viejo, :2], 0
    cuenta['choques'], cuenta['choques quitados'] = len(q), int(viejo.sum())
    C = np.vstack([C, q.astype(int)])
    ronda.deja(T, 'choques.bin', C, np.ones(len(C), bool))
    G = ronda.lee_tabla(T, 'arboles.bin', 6)
    fuera = P.zona(*amplio(V, G[:, 0] / 10, G[:, 1] / 10), PELADO) & (G[:, 3] > 0)
    G[fuera, 3] *= -1
    G = np.vstack([G, np.round([[x * 10, z * 10, G[np.hypot(G[:, 0] / 10 - x, G[:, 1] / 10 - z).argmin(), 2], h * 20, w * 20, k] for x, y, z, h, w, k in P.matas]).astype(G.dtype)])
    cuenta['matas'], cuenta['arboles quitados'] = len(P.matas), int(fuera.sum())
    ronda.deja(T, 'arboles.bin', G, np.ones(len(G), bool))
    print(dict(cuenta))


if __name__ == '__main__':
    principal(sys.argv[1])
