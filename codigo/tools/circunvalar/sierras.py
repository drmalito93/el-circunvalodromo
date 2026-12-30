"""Sierras del Este: ladrillo mas claro, ventanas a lo ancho, franjas de panete claro y el canto blanco de cada balcon.

Tambien separa las torres: entre una y otra se ve el cielo y solo las une un puente en los pisos altos.

Uso, desde codigo/: python3 tools/circunvalar/sierras.py
Medido en las fotos de la avenida. Correr una sola vez: engrosa las losas de los balcones.
"""
import sys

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


# Costado nororiental de la torre del medio, copiado del de la torre norte: dos filas de balcones anchos y ventanas a los lados.
# Lado (de sur a norte) y sus tramos: metros desde el arranque, y que parte del dibujo va ahi (de 0 a .5 es balcon; de .5 a 1, ventana).
MODELO = (-778.8, 1823.5), (-782.6, 1830.0)
COSTADO = [
    ((-769.5, 1765.0), (-772.8, 1771.3), [(0, 1.7, .52, .88), (1.7, 7.11, .06, .46)], (2.0, 6.8)),
    ((-774.1, 1776.8), (-777.8, 1783.3), [(0, 7.48, 0, .5)], (1.43, 6.36)),
    ((-776.7, 1783.9), (-781.6, 1790.2), [(0, 4, .5, 1), (4, 7.98, .5, 1)], None)]
SOBRA = (-769.5, 1803.8), (-765.6, 1806.0)   # pared suelta del cuello, con su fila de balcones en el aire


def costado():
    P, F, _, I, N = carga(tipos=('medio',))
    R = hojas()
    nom = np.array([R[N[m][3]][c] if N[m][3] in R else '' for m, _, c in I])
    q = P[F]
    xz, y = q[:, :, [0, 2]], q[:, :, 1]

    def sobre(X, a, b, lejos):
        """Triangulos pegados al lado a-b, y a que distancia del arranque esta cada punta."""
        a, b = np.array(a), np.array(b)
        L = np.linalg.norm(b - a)
        e = (b - a) / L
        s, d = (X - a) @ e, (X - a) @ np.array([-e[1], e[0]])
        return (np.abs(d) < lejos).all(1) & (s > -.6).all(1) & (s < L + .6).all(1), s, d
    en, *_ = sobre(xz, *SOBRA, 1.1)
    fuera = en & (np.isin(nom, ['i_sierras', 'i_sierrab', 'i_baranda5']) | (nom == 'i_sierral') & ((y.min(1) < PISO) | (y.max(1) > TECHO + .1)))
    balcon = np.isin(nom, ['i_sierrab', 'i_baranda5'])
    en, sm, dm = sobre(xz, *MODELO, 1.1)
    modelo = np.flatnonzero(en & balcon)
    lo, hi = sm[modelo].min(), sm[modelo].max()
    Z, nuevas, M = Piezas(R), {}, {r: lee(r) for r in sorted({n[0] for n in N})}
    luces = lee(PISTA / 'luces.bin')
    capa, extra = R['l'].index('luz_i_sierras'), []
    for a, b, tramos_, losa in COSTADO:
        en, *_ = sobre(xz, a, b, .3)
        fuera |= en & (nom == 'i_sierras')
        en, *_ = sobre(xz, a, b, 1.1)
        fuera |= en & balcon
        a, b = np.array(a), np.array(b)
        e = (b - a) / np.linalg.norm(b - a)
        n = np.array([-e[1], e[0]]) * np.sign(np.array([-e[1], e[0]]) @ (-1, 0))   # hacia la avenida, que queda al oriente
        for s0, s1, u0, u1 in tramos_:
            Q = [np.array([*(a + e * s), h])[[0, 2, 1]] for s, h in ((s0, SUELO), (s1, SUELO), (s1, REMATE), (s0, REMATE))]
            for lado in (1, -1):
                Z.cara(Q, [[u0, 28], [u1, 28], [u1, 0], [u0, 0]], np.array([n[0], 0, n[1]]) * lado, 'i_sierras', 'medio')
        for m in luces:   # las luces de noche siguen al dibujo
            t = m['p'][m['f']]
            suya, s, _ = sobre(t[:, :, [0, 2]], a, b, .4)
            ii = np.flatnonzero(suya & (m['l'][m['f'][:, 0]] == capa))
            if len(ii):
                m['f'] = m['f'].copy()
                afuera = np.array([n[0], 0, n[1]])
                sep = max(float(((t[ii][:, :, [0, 2]] - a) @ n).max()), .03)
                m['f'][ii] = m['f'][ii][:, :1]
                if not any(x[0] is a for x in extra):
                    extra.append((a, m))
                    W = Piezas(dict(R, a=R['l'], b=[], c=[]))
                    for s0, s1, u0, u1 in tramos_:
                        Q = [np.array([*(a + e * s + n * sep), h])[[0, 2, 1]] for s, h in ((s0, SUELO), (s1, SUELO), (s1, REMATE), (s0, REMATE))]
                        W.cara(Q, [[u0, 28], [u1, 28], [u1, 0], [u0, 0]], afuera, 'luz_i_sierras', m['t'])
                    nuevas.setdefault('luces', []).extend(dict(x, k='l') for L in W.mallas().values() for x in L)
        if losa:   # los balcones de la torre norte, llevados a este lado
            em = np.array(MODELO[1]) - MODELO[0]
            em /= np.linalg.norm(em)
            for t in modelo:
                r, k = N[I[t, 0]][:2]
                m = M[r][k]
                v = m['f'][I[t, 1]]
                s = losa[0] + (sm[t] - lo) / (hi - lo) * (losa[1] - losa[0])
                p = a + e * s[:, None] + n * np.abs(dm[t])[:, None]
                p = np.c_[p[:, 0], m['p'][v][:, 1], p[:, 1]]
                nn = m['n'][v].astype(float)
                nm = np.array([-em[1], em[0]]) * np.sign(np.array([-em[1], em[0]]) @ (-1, 0))
                u, w = nn[:, [0, 2]] @ em, nn[:, [0, 2]] @ nm
                nn = np.round(np.c_[u * e[0] + w * n[0], nn[:, 1], u * e[1] + w * n[1]]).clip(-127, 127).astype(int)
                nuevas.setdefault(r.stem, []).append(dict(t=m['t'], k=m['k'], r=None, p=p, n=nn, uv=m['uv'][v], l=m['l'][v], f=np.array([[0, 1, 2]])))
    for banda, L in Z.mallas().items():
        nuevas.setdefault(banda, []).extend(L)
    for r in M:
        toca = False
        for j, (ruta, k, *_) in enumerate(N):
            f = I[(I[:, 0] == j) & fuera, 1] if ruta == r else []
            if len(f):
                M[r][k]['f'] = M[r][k]['f'].copy()
                M[r][k]['f'][f] = M[r][k]['f'][f][:, :1]
                toca = True
        if toca or r.stem in nuevas:
            guarda(r, une(M[r], nuevas.pop(r.stem, [])))
    guarda(PISTA / 'luces.bin', une(luces, nuevas.pop('luces', [])))
    assert not nuevas
    print('costado: triangulos quitados', int(fuera.sum()), 'balcones copiados', 2 * len(modelo))


if __name__ == '__main__':
    if 'costado' not in sys.argv[1:]:   # solo el ultimo paso, sobre un mapa que ya tiene los puentes
        principal()
        separa()
    costado()
