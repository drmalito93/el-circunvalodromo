"""Sierras del Este: ladrillo mas claro, ventanas a lo ancho, franjas de panete claro y el canto blanco de cada balcon.

Tambien separa las torres: entre una y otra se ve el cielo y solo las une un puente en los pisos altos.

Uso, desde codigo/: python3 tools/circunvalar/sierras.py
Medido en las fotos de la avenida. Correr una sola vez: engrosa las losas de los balcones.
"""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

import fachadas_tex as ft
from bordes import PISTA, Piezas, guarda, lee
from capas_b import pon
from mundo import carga, hojas, une

LADRILLO = 170, 109, 83
ZONA = (-792, -728, 1712, 1858)   # x y z de las cuatro torres
BAJA = .16                         # lo que crece hacia abajo el canto de la losa


def muro(px, metros=3.):
    """Ladrillo de una foto CC0, tenido del color de las torres. Casa por los cuatro lados."""
    f = ft.mosaico('red_brick', 1.5, 12., .08)
    n = int(ft.S * metros / ft.ANCHO)
    f = f[:n, :n]
    gris = f.mean(2, keepdims=True)
    f = (gris + .45 * (f - gris)) ** .8 * np.array(LADRILLO, float)
    return np.asarray(Image.fromarray(f.clip(0, 255).astype('u1')).resize((px, px), Image.LANCZOS)).astype(float)


def panete(px, color, semilla):
    g = np.random.default_rng(semilla)
    n = ft.nube(g, 5)[:px, :px]
    x = ft.nube(g, 40, 2)[:px, :px]
    return np.array(color, float) * (1 + .025 * n + .03 * np.minimum(x, 0))[:, :, None]


def fachada():
    """Un piso (2,8 m). Izquierda, balcon; derecha, ventana corrida entre franjas claras."""
    L = 1024
    im = Image.fromarray(np.tile(muro(512), (2, 2, 1)).clip(0, 255).astype('u1'))
    blanco = Image.fromarray(panete(L, (196, 196, 190), 4).clip(0, 255).astype('u1'))
    d = ImageDraw.Draw(im)
    g = np.random.default_rng(12)

    def vidrio(x0, y0, x1, y1, hojas_, cortina):
        d.rectangle([x0 - 7, y0 - 7, x1 + 7, y1 + 7], fill=(46, 44, 42))
        w = (x1 - x0) / hojas_
        for i in range(hojas_):
            a, b = x0 + i * w + 4, x0 + (i + 1) * w - 4
            for y in range(int(y0), int(y1)):   # reflejo del cielo, mas claro arriba
                t = (y - y0) / (y1 - y0)
                d.line([(a, y), (b, y)], fill=tuple(int(c * (1.12 - .45 * t)) for c in (92, 106, 118)))
            if i in cortina:
                tela = np.array((206, 203, 192))
                for x in range(int(a) + 3, int(b) - 2):
                    d.line([(x, y0 + 10), (x, y1 - 2)], fill=tuple((tela * (.9 + .1 * np.sin(x / 4.) + g.normal(0, .01))).astype(int)))

    # Balcon: hueco en sombra, puertas y la losa blanca abajo y arriba.
    d.rectangle([92, 40, 438, 960], fill=(58, 52, 48))
    vidrio(108, 130, 422, 940, 4, {1, 3})
    d.rectangle([92, 40, 438, 118], fill=(74, 66, 60))
    for y0, y1 in ((0, 52), (944, 1024)):
        im.paste(blanco.crop((0, 0, 370, y1 - y0)), (80, y0))
    d.rectangle([80, 52, 450, 64], fill=(40, 36, 34))
    # Ventana corrida con antepecho claro, y la franja clara de arriba abajo.
    vidrio(574, 300, 868, 640, 3, {0, 2})
    im.paste(blanco.crop((0, 100, 330, 134)), (556, 652))
    d.rectangle([556, 686, 886, 694], fill=(120, 82, 62))
    im.paste(blanco.crop((400, 0, 476, L)), (912, 0))
    d.line([(910, 0), (910, L)], fill=(108, 74, 56), width=4)
    d.line([(989, 0), (989, L)], fill=(108, 74, 56), width=4)
    return np.asarray(im.filter(ImageFilter.GaussianBlur(.7))).astype(float)


def pinta():
    pon('a', dict(i_sierras=fachada()))
    pon('b', dict(i_sierral=muro(512), i_sierrab=panete(512, (226, 224, 217), 9)))


def principal():
    pinta()
    R, total = hojas()['b'], 0
    de, a = R.index('panete'), R.index('i_sierrab')
    for ruta in sorted(PISTA.glob('z*.bin')):
        M, toco = lee(ruta), 0
        for m in M:
            if m['k'] != 'b' or m['t'] != 'medio' or m['r']:
                continue
            p, x0, x1, z0, z1 = m['p'], *ZONA
            en = (m['l'] == de) & (p[:, 0] > x0) & (p[:, 0] < x1) & (p[:, 2] > z0) & (p[:, 2] < z1)
            if not en.any():
                continue
            m['l'] = np.where(en, a, m['l']).astype(m['l'].dtype)
            f = m['f'][en[m['f'][:, 0]]]
            y = p[f][:, :, 1]
            bajo = y < y.max(1, keepdims=True) - .1   # el lado de abajo de cada canto
            v = set(f[bajo])
            n = m['n'][:, 1]
            v |= set(np.flatnonzero(en & (n < -100)))   # y la cara de abajo
            m['p'] = p.copy()
            m['p'][list(v), 1] -= BAJA
            toco += len(f)
        if toco:
            guarda(ruta, M)
            total += toco
    print('triangulos de losa en blanco', total)


# El catastro cuenta los puentes como parte de la torre del medio, en todos los pisos: es lo que hay que quitar.
CUELLOS = [
    [(-767.6, 1799.9), (-769.7, 1803.4), (-765.8, 1805.7), (-766.6, 1807.2), (-764.2, 1808.7), (-761.4, 1802.7)],
    [(-769.5, 1765), (-764.9, 1757.6), (-761.9, 1759.7), (-761.1, 1758.1), (-758.7, 1759.5), (-762.9, 1766.3)]]
# Fachada que cierra la torre del medio donde estaba cada cuello, y hacia donde mira.
CIERRES = [((-767.4, 1800.3), (-761.4, 1803.1), (0, 0, 1.)), ((-769.5, 1765), (-762.9, 1766.3), (0, 0, -1.))]
# Eje de cada puente, metido un poco en las dos torres.
PUENTES = [((-764.0, 1800.6), (-767.7, 1810.8)), ((-766.6, 1766.9), (-760.4, 1757.6))]
PISO, TECHO, SUELO, REMATE = 2706.5, 2712.4, 2643.6, 2722.0


def adentro(p, Q):
    """Distancia al borde del poligono, negativa adentro."""
    Q, d, si = np.array(Q, float), np.full(len(p), 1e9), np.zeros(len(p), bool)
    for a, b in zip(Q, np.roll(Q, -1, 0)):
        e = b - a
        t = np.clip(((p - a) @ e) / (e @ e), 0, 1)
        d = np.minimum(d, np.linalg.norm(p - a - t[:, None] * e, axis=1))
        si ^= ((a[1] > p[:, 1]) != (b[1] > p[:, 1])) & (p[:, 0] < e[0] * (p[:, 1] - a[1]) / (e[1] or 1e-9) + a[0])
    return np.where(si, -d, d)


def bloque(Z, a, b, t0, t1, ancho, y0, y1, piel, metros=3.):
    """Caja cerrada por sus seis lados, a lo largo del eje a-b entre las fracciones t0 y t1."""
    a, b = np.array(a, float), np.array(b, float)
    e = (b - a) / np.linalg.norm(b - a)
    p, q = a + (b - a) * t0, a + (b - a) * t1
    c = np.array([(p[0] + q[0]) / 2, (y0 + y1) / 2, (p[1] + q[1]) / 2])
    ejes = [np.array([e[0], 0, e[1]]) * np.linalg.norm(q - p) / 2, np.array([0, (y1 - y0) / 2, 0]), np.array([-e[1], 0, e[0]]) * ancho / 2]
    for i in range(3):
        u, v = ejes[(i + 1) % 3], ejes[(i + 2) % 3]
        if i == 0:
            u, v = v, u
        if i == 2:
            u, v = ejes[0], ejes[1]
        lu, lv = 2 * np.linalg.norm(u) / metros, 2 * np.linalg.norm(v) / metros
        for s in (-1, 1):
            m = c + s * ejes[i]
            Z.cara([m - u - v, m + u - v, m + u + v, m - u + v], [[0, lv], [lu, lv], [lu, 0], [0, 0]], s * ejes[i], piel, 'medio')


def separa():
    P, F, _, I, N = carga(tipos=('medio',))
    R = hojas()
    nom = np.empty(len(F), 'U24')
    for j, (*_, k) in enumerate(N):
        if k in R:
            s = I[:, 0] == j
            nom[s] = np.array(R[k])[I[s, 2]]
    q = P[F]
    cen, alto = q.mean(1), q[:, :, 1].min(1) > 2649.5
    x0, x1, z0, z1 = ZONA
    cerca = (cen[:, 0] > x0) & (cen[:, 0] < x1) & (cen[:, 2] > z0) & (cen[:, 2] < z1)
    fuera = cerca & np.isin(nom, ['f_vidrio', 'concreto', 'concreto_muro']) & (cen[:, 1] > 2700)   # el puente viejo, casi tapado
    for Q in CUELLOS:
        d = np.stack([adentro(q[:, k][:, [0, 2]], Q) for k in range(3)], 1).max(1)
        en = cerca & (d < .45) & (adentro(cen[:, [0, 2]], Q) < .1)
        fuera |= en & (np.isin(nom, ['i_sierras', 'i_sierral', 'i_sierrab', 'i_baranda5', 'ciu_techo']) | alto & (nom == 'concreto'))
    # Balcones y machones que colgaban de las paredes quitadas: se van los que tienen una de ellas mas cerca que una que se queda.
    n, xz = np.cross(q[:, 1] - q[:, 0], q[:, 2] - q[:, 0]), cen[:, [0, 2]]
    pared = cerca & (nom == 'i_sierras') & (np.abs(n[:, 1]) < 1) & (np.linalg.norm(n, axis=1) > 20)

    def lejos(cuales):
        S = [(t[i], t[j]) for t in q[cuales][:, :, [0, 2]] for i, j in [max(((0, 1), (1, 2), (0, 2)), key=lambda w: np.linalg.norm(t[w[0]] - t[w[1]]))]]
        d = np.full(len(xz), 1e9)
        for a, b in {(tuple(a), tuple(b)) for a, b in S}:
            a, e = np.array(a), np.array(b) - a
            t = np.clip(((xz - a) @ e) / (e @ e), 0, 1)
            d = np.minimum(d, np.linalg.norm(xz - a - t[:, None] * e, axis=1))
        return d
    van, quedan = lejos(pared & fuera), lejos(pared & ~fuera)
    fuera |= cerca & np.isin(nom, ['i_sierrab', 'i_baranda5', 'i_sierral']) & (van < 2) & (van < quedan - .02)
    Z = Piezas(R)
    for a, b, n in CIERRES:
        p = lambda w, y: [w[0], y, w[1]]
        Z.cara([p(a, SUELO), p(b, SUELO), p(b, REMATE), p(a, REMATE)], [[.5, 28], [1, 28], [1, 0], [.5, 0]], n, 'i_sierras', 'medio')
        for s in (1, -1):
            Z.cara([p(a, REMATE), p(b, REMATE), p(b, REMATE + 1.1), p(a, REMATE + 1.1)], [[0, .37], [2.2, .37], [2.2, 0], [0, 0]], np.array(n) * s, 'i_sierral', 'medio')
    for a, b in PUENTES:
        bloque(Z, a, b, 0, 1, 4.6, PISO, PISO + .55, 'concreto')
        bloque(Z, a, b, 0, .43, 4.3, PISO + .55, TECHO, 'i_sierral')
        bloque(Z, a, b, .6, 1, 4.3, PISO + .55, TECHO, 'i_sierral')
        bloque(Z, a, b, .43, .6, 3.8, PISO + .55, TECHO - .5, 'f_vidrio')
        bloque(Z, a, b, 0, 1, 4.6, TECHO, TECHO + .25, 'i_sierrab')
    M = Z.mallas()
    for banda in sorted({N[j][0].stem for j in np.unique(I[fuera, 0])} | set(M)):
        ruta = PISTA / f'{banda}.bin'
        L = lee(ruta)
        for j, (r, k, *_) in enumerate(N):
            f = I[(I[:, 0] == j) & fuera, 1] if r.stem == banda else []
            if len(f):
                L[k]['f'] = L[k]['f'].copy()
                L[k]['f'][f] = L[k]['f'][f][:, :1]   # aplastados: los demas conservan su numero
        guarda(ruta, une(L, M.get(banda, [])))
    print('triangulos quitados entre las torres', int(fuera.sum()))


if __name__ == '__main__':
    principal()
    separa()
