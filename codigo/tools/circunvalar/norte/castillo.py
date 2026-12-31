"""El Castillo Marroquin (1898), junto a la Autopista en La Caro, y el paso elevado con sus barreras amarillas y negras.

Lo llama paisaje.py con REGION=yerbabuena. La planta sale del contorno de OpenStreetMap y las alturas, los vanos y los colores, de unas 20 fotos de
Mapillary tomadas desde la Autopista y la via a Bogota (frente, costado norte y esquina). El costado sur y la parte de atras no se ven en
ninguna y son supuestos. Dibuja dos imagenes propias: castillo_muro.webp (hiladas de piedra, 6 x 6 m, se repite) y castillo_det.webp (vanos y cubiertas).
Medidas en metros: u va de norte a sur por el frente, v entra desde el frente hacia el oriente.
"""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy.ndimage import gaussian_filter

A = (4.8626392, -74.0262507)          # esquina norte del frente
LARGO = (13.3, 67.)                   # hacia donde entra el edificio: norte, oriente
N_ALTO, H_CUERPO, H_ALA = 16.4, 9.9, 5.6
MURO, DET = 'castillo_muro', 'castillo_det'
# celdas del atlas de detalles: x, y, ancho, alto en 2048
CEL = dict(ventana=(0, 0, 384, 640), ventana_baja=(384, 0, 384, 704), ojiva=(768, 0, 448, 832), puerta=(1216, 0, 448, 832), puerta_verde=(1664, 0, 384, 832),
           saetera=(0, 704, 160, 560), larga=(160, 704, 224, 640), balaustre=(384, 832, 832, 256), teja=(0, 1344, 1024, 704), toldo=(1216, 832, 512, 256),
           arco=(1728, 832, 320, 576), liso=(1040, 1360, 200, 200), osc=(1300, 1360, 200, 200), teja_roja=(1520, 1440, 512, 512), hueco=(1040, 1620, 200, 200), claro=(1300, 1620, 200, 200))


def texturas(PUB):
    g = np.random.default_rng(1898)
    L = 1024                          # 6 m
    im = np.zeros((L, L, 3))
    tonos = np.array([[214, 194, 152], [200, 178, 136], [222, 204, 166], [176, 152, 112], [160, 136, 100], [206, 182, 136], [146, 124, 92]], float)
    y = 0
    fila = 0
    while y < L:
        h = int(g.choice([36, 42, 48, 56]))
        h = L - y if L - y - h < 40 else h
        # las hiladas claras y oscuras se alternan, como en la torre
        p = [.3, .22, .3, .02, 0, .16, 0] if fila % 5 in (0, 2, 3) else [.05, .16, .02, .38, .14, .22, .03]
        x0 = int(g.integers(0, 60))
        x = x0
        while x < L + x0:
            w = int(g.integers(50, 150))
            w = L + x0 - x if L + x0 - x - w < 46 else w
            c = tonos[g.choice(7, p=p)] * g.uniform(.92, 1.08)
            xs = np.arange(x + 3, x + w - 2) % L
            yy = np.arange(y + 3, y + h - 2)
            b = np.minimum(np.minimum(np.arange(len(yy)), np.arange(len(yy))[::-1])[:, None], np.minimum(np.arange(len(xs)), np.arange(len(xs))[::-1])[None])
            luz = np.where(b < 5, .86 + .03 * b, 1.) + np.linspace(.07, -.08, len(yy))[:, None]
            im[np.ix_(yy, xs)] = c * luz[..., None]
            x += w
        y += h
        fila += 1
    junta = im.sum(2) == 0
    im[junta] = (132, 114, 86)
    r = gaussian_filter(g.standard_normal((L, L)), 1.6, mode='wrap')
    R = gaussian_filter(g.standard_normal((L, L)), (70, 26), mode='wrap')
    im *= (1 + .10 * r / r.std() * .6 + .07 * R / R.std())[..., None]
    Image.fromarray(np.clip(im, 0, 255).astype('u1')).save(PUB + MURO + '.webp', quality=84, method=6)

    a = Image.new('RGB', (2048, 2048), (180, 162, 126))
    d = ImageDraw.Draw(a)
    marco, vidrio, madera = (222, 206, 172), (44, 50, 56), (92, 62, 44)

    def vano(n, arco, hojas, trav, fondo=vidrio, cortina=True, m=30):
        x, y, w, h = CEL[n]
        d.rectangle((x, y, x + w, y + h), fill=marco)
        X0, X1, Y0, Y1 = x + m, x + w - m, y + m, y + h - 8

        def silueta(dx):
            a0, a1, b1 = X0 + dx, X1 - dx, Y1 - dx
            cx, q = (a0 + a1) / 2, []
            t = np.linspace(0, 1, 24)
            if arco == 'ojiva':
                H = (a1 - a0) * .95
                f = lambda t: H * np.sqrt(np.clip(1 - (1 - t) ** 2 * .98, 0, 1))
                q = [(a0 + (cx - a0) * s, Y0 + dx + H - f(s)) for s in t] + [(a1 - (a1 - cx) * s, Y0 + dx + H - f(s)) for s in t[::-1]]
            elif arco == 'rebajado':
                H = (a1 - a0) * .2
                q = [(a0 + (a1 - a0) * s, Y0 + dx + H * (2 * s - 1) ** 2) for s in t]
            elif arco == 'medio':
                rr = (a1 - a0) / 2
                q = [(cx - rr * np.cos(s * np.pi), Y0 + dx + rr - rr * np.sin(s * np.pi)) for s in t]
            else:
                q = [(a0, Y0 + dx), (a1, Y0 + dx)]
            return q + [(a1, b1), (a0, b1)]
        d.polygon(silueta(-9), fill=(120, 102, 76))
        d.polygon(silueta(0), fill=madera)
        mk = Image.new('L', a.size, 0)
        ImageDraw.Draw(mk).polygon(silueta(14), fill=255)
        pa = Image.new('RGB', a.size, fondo)
        p = ImageDraw.Draw(pa)
        if cortina:
            for k in range(0, w, 3):
                c = 150 + int(26 * np.sin(k * .2))
                e = abs(k - w / 2) / (w / 2)
                p.rectangle((x + k, y, x + k + 2, y + h * (.5 + .5 * e)), fill=(c, c - 8, c - 22)) if e > .3 else None
        for k in range(1, hojas):
            u = X0 + (X1 - X0) * k / hojas
            p.rectangle((u - 7, y, u + 7, y + h), fill=madera)
        for t in trav:
            p.rectangle((x, Y0 + (Y1 - Y0) * t - 6, x + w, Y0 + (Y1 - Y0) * t + 6), fill=madera)
        a.paste(pa, mask=mk)
    vano('ventana', 'rebajado', 2, (.34, .68))
    vano('ventana_baja', 'rebajado', 2, (.3, .62))
    vano('ojiva', 'ojiva', 3, (.42, .72), m=44)
    vano('larga', 'recto', 2, (.35, .7), m=22)
    vano('saetera', 'recto', 1, (), (24, 24, 26), False, 34)
    vano('arco', 'medio', 2, (.4, .7), m=26)
    for n, c in (('puerta', (112, 72, 48)), ('puerta_verde', (38, 62, 46))):
        vano(n, 'rebajado', 2, (), c, False, 36)
        x, y, w, h = CEL[n]
        for i in range(2):
            for j in range(4):
                X, Y = x + 66 + i * (w - 132) / 2 + 12 * i, y + 120 + j * (h - 150) / 4
                b = [X, Y, X + (w - 132) / 2 - 18, Y + (h - 150) / 4 - 22]
                d.rectangle(b, fill=tuple(int(v * .78) for v in c))
                d.rectangle([b[0] + 9, b[1] + 9, b[2] - 9, b[3] - 9], fill=tuple(int(v * 1.12) for v in c))
    # balaustrada gotica: arcos entrelazados en piedra
    x, y, w, h = CEL['balaustre']
    t = Image.new('RGB', (w, h), (70, 60, 48))
    q = ImageDraw.Draw(t)
    for k in range(-1, 9):
        for s in (0, 52):
            q.ellipse((k * 104 + s, 40, k * 104 + s + 104, h + 60), outline=(204, 186, 150), width=15)
    q.rectangle((0, 0, w, 40), fill=(212, 196, 160))
    q.rectangle((0, h - 30, w, h), fill=(196, 178, 142))
    a.paste(t, (x, y))

    def escamas(n, dx, dy, tonos):
        x, y, w, h = CEL[n]
        t = Image.new('RGB', (w, h), tonos[0])
        q = ImageDraw.Draw(t)
        for j in range(h // dy + 1, -2, -1):
            for i in range(-1, w // dx + 2):
                c = np.array(tonos[g.integers(len(tonos))]) * g.uniform(.86, 1.12)
                X = i * dx + (j % 2) * dx // 2
                q.rounded_rectangle((X, (j - 1) * dy, X + dx - 2, j * dy + dy // 2), dy // 3, fill=tuple(int(min(255, v)) for v in c), outline=tuple(int(v * .55) for v in c))
        a.paste(t, (x, y))
    escamas('teja', 40, 36, [(146, 112, 86), (128, 98, 76), (160, 128, 100), (112, 88, 70)])
    escamas('teja_roja', 32, 40, [(150, 62, 52), (132, 52, 46), (164, 76, 60)])
    x, y, w, h = CEL['toldo']
    for k in range(8):
        d.rectangle((x + k * 64, y, x + k * 64 + 64, y + h), fill=(146, 34, 44) if k % 2 else (226, 214, 204))
    for n, c in (('liso', (206, 190, 156)), ('osc', (112, 96, 74)), ('hueco', (22, 20, 20)), ('claro', (226, 216, 190))):
        x, y, w, h = CEL[n]
        d.rectangle((x - 16, y - 16, x + w + 16, y + h + 16), fill=c)
    b = np.asarray(a, float)
    s = gaussian_filter(g.standard_normal((2048, 2048)), 2.2)
    b = b * (1 + .035 * s / s.std())[..., None]
    Image.fromarray(np.clip(b, 0, 255).astype('u1')).save(PUB + DET + '.webp', quality=86, method=6)


class Obra:
    """Arma caras en el sistema del castillo y las pasa al del juego."""

    def __init__(self, P):
        self.P = P
        e, n = P.T.transform(A[1], A[0])
        self.o = np.array([P.E0 - e, n - P.N0])
        v = np.array([-LARGO[1], LARGO[0]])
        self.v = v / np.hypot(*v)
        self.u = np.array([-self.v[1], self.v[0]])         # hacia el sur
        self.y = P.R_['explanada'][-1] + .1            # sobre la explanada de region.py
        q = self.xz(np.array([[a, b] for a in (0, 12, 24) for b in (-13, -8.6, -4.2, 0, 24, 64)], float))
        print('castillo: piso', self.y, 'terreno', (P.en_malla(q[:, 0], q[:, 1]) - self.y).round(1).tolist())
        self.n = 0

    def xz(self, q):
        q = np.atleast_2d(q)
        return self.o + q[:, :1] * self.u + q[:, 1:2] * self.v

    def cara(self, p, uv, mat=MURO, fuera=None, t='medio'):
        """p: (m,3) en u, y, v; poligono convexo. fuera: hacia donde mira, en u, y, v"""
        p = np.asarray(p, float)
        w = self.xz(p[:, [0, 2]])
        P = np.c_[w[:, 0], self.y + p[:, 1], w[:, 1]]
        nn = np.cross(P[1] - P[0], P[2] - P[0])
        nn /= max(np.linalg.norm(nn), 1e-9)
        if fuera is not None:
            f = np.array(fuera, float)
            h = self.u * f[0] + self.v * f[2]
            if nn @ np.array([h[0], f[1], h[1]]) < 0:
                nn = -nn
        N = np.tile(nn, (len(P), 1))
        F = np.array([[0, k, k + 1] for k in range(1, len(P) - 1)])
        self.P.orienta(P, N, F)
        uv = np.asarray(uv, float)
        self.P.agrega(P, N, uv - np.floor(uv.min(0)) if mat == MURO else uv, F, t, mat, 0)
        self.n += len(F)

    def muro(self, a, b, y0, y1, fuera, t='medio'):
        L = np.hypot(b[0] - a[0], b[1] - a[1])
        s = (a[0] + a[1]) / 6
        self.cara([(a[0], y0, a[1]), (b[0], y0, b[1]), (b[0], y1, b[1]), (a[0], y1, a[1])], [(s, -y0 / 6 + 9), (s + L / 6, -y0 / 6 + 9), (s + L / 6, -y1 / 6 + 9), (s, -y1 / 6 + 9)], MURO, fuera, t)

    def det(self, n, a, b, y0, y1, fuera, t='medio', rep=(0, 1), sale=0., inc=0.):
        x, y, w, h = CEL[n]
        e = np.array([fuera[0], fuera[2]], float) * sale
        i = np.array([fuera[0], fuera[2]], float) * inc
        u0, u1 = (x + 2 + (w - 4) * rep[0]) / 2048, (x + 2 + (w - 4) * rep[1]) / 2048
        self.cara([(a[0] + e[0] + i[0], y0, a[1] + e[1] + i[1]), (b[0] + e[0] + i[0], y0, b[1] + e[1] + i[1]), (b[0] + e[0], y1, b[1] + e[1]), (a[0] + e[0], y1, a[1] + e[1])],
                  [(u0, (y + h - 2) / 2048), (u1, (y + h - 2) / 2048), (u1, (y + 2) / 2048), (u0, (y + 2) / 2048)], DET, fuera, t)

    def caja(self, a, b, y0, y1, mat='liso', t='medio', piso=False):
        """caja de a a b, en u y v"""
        q = [(a[0], a[1]), (b[0], a[1]), (b[0], b[1]), (a[0], b[1])]
        for k, f in enumerate(((0, 0, -1), (1, 0, 0), (0, 0, 1), (-1, 0, 0))):
            c, e = q[k], q[(k + 1) % 4]
            self.muro(c, e, y0, y1, f, t) if mat is None else self.det(mat, c, e, y0, y1, f, t)
        for y, s in ((y1, 1), (y0, -1))[:2 if piso else 1]:
            P = [(c[0], y, c[1]) for c in q]
            if mat is None:
                self.cara(P, [(c[0] / 6 + 9, c[1] / 6 + 9) for c in q], MURO, (0, s, 0), t)
            else:
                x, z, w, h = CEL[mat]
                self.cara(P, [((x + w / 2) / 2048, (z + h / 2) / 2048)] * 4, DET, (0, s, 0), t)

    def almenas(self, a, b, y, fuera, alto=.95, ancho=.95, hueco=.75, grueso=.45):
        """cornisa con canecillos y almenas sobre un muro"""
        a, b = np.array(a, float), np.array(b, float)
        L = np.hypot(*(b - a))
        d = (b - a) / L
        f = np.array([fuera[0], fuera[2]], float)

        def bloque(s0, s1, y0, y1, dentro, sale, mat=None):
            c, e = a + d * s0 - f * dentro, a + d * s1 + f * sale
            lo, hi = np.minimum(c, e), np.maximum(c, e)
            self.caja(lo, hi, y0, y1, mat, piso=True)
        bloque(0, L, y - .35, y - .12, .1, .22, 'liso')
        bloque(0, L, y - .12, y + .35, grueso - .2, .2)
        m = max(1, round((L + hueco) / (ancho + hueco)))
        p = (L + hueco) / m
        for k in range(m):
            bloque(k * p, min(k * p + p - hueco, L), y + .35, y + .35 + alto, grueso - .2, .2)
        for k in range(int(L / .8)):
            bloque((k + .3) * L / int(L / .8), (k + .3) * L / int(L / .8) + .24, y - .7, y - .35, 0, .18, 'liso')

    def cilindro(self, c, r0, r1, y0, y1, lados=24, mat=None, giro=0., rep=1.):
        a = np.arange(lados + 1) * 2 * np.pi / lados + giro
        for k in range(lados):
            p, q = a[k], a[k + 1]
            f = (np.cos((p + q) / 2), .0, np.sin((p + q) / 2))
            P = [(c[0] + r0 * np.cos(p), y0, c[1] + r0 * np.sin(p)), (c[0] + r0 * np.cos(q), y0, c[1] + r0 * np.sin(q)), (c[0] + r1 * np.cos(q), y1, c[1] + r1 * np.sin(q)),
                 (c[0] + r1 * np.cos(p), y1, c[1] + r1 * np.sin(p))]
            if mat is None:
                R = 2 * np.pi * max(r0, r1) / 6
                m = round(max(1, R))            # la piedra da la vuelta sin costura
                self.cara(P, [(k * m / lados, -y0 / 6 + 9), ((k + 1) * m / lados, -y0 / 6 + 9), ((k + 1) * m / lados, -y1 / 6 + 9), (k * m / lados, -y1 / 6 + 9)], MURO, f)
            else:
                x, y, w, h = CEL[mat]
                n = rep / lados
                u0, u1 = (x + 3 + (w - 6) * (k * n % 1)) / 2048, 0
                u1 = u0 + (w - 6) * n / 2048
                H = np.hypot(y1 - y0, r1 - r0)
                vv = min(1, H / 5)
                S = r1 / max(r0, .01)
                uc = (u0 + u1) / 2
                self.cara(P[:3] if r1 < .03 else P, [(u0, (y + h * vv - 3) / 2048), (u1, (y + h * vv - 3) / 2048), (uc + (u1 - uc) * S, (y + 3) / 2048), (uc + (u0 - uc) * S, (y + 3) / 2048)][:3 if r1 < .03 else 4],
                          DET, (f[0], .5 if r1 < r0 - .05 else -.5 if r1 > r0 + .05 else 0, f[2]))

    def disco(self, c, r, y, lados=24, s=1, mat='osc', giro=0.):
        a = np.arange(lados) * 2 * np.pi / lados + giro
        x, z, w, h = CEL[mat]
        self.cara([(c[0] + r * np.cos(t), y, c[1] + r * np.sin(t)) for t in a], [((x + w / 2) / 2048, (z + h / 2) / 2048)] * lados, DET, (0, s, 0))

    def anillo_almenas(self, c, r, y, m, alto=1., parte=.62, g=.4):
        for k in range(m):
            t = np.linspace(k, k + parte, 4) * 2 * np.pi / m
            for p, q in zip(t, t[1:]):
                f = (np.cos((p + q) / 2), 0, np.sin((p + q) / 2))
                P = lambda R, w, Y: (c[0] + R * np.cos(w), Y, c[1] + R * np.sin(w))
                uv = lambda w, Y: (w * r / 6 + 1, -Y / 6 + 9)
                self.cara([P(r, p, y), P(r, q, y), P(r, q, y + alto), P(r, p, y + alto)], [uv(p, y), uv(q, y), uv(q, y + alto), uv(p, y + alto)], MURO, f)
                self.cara([P(r - g, p, y), P(r - g, q, y), P(r - g, q, y + alto), P(r - g, p, y + alto)], [uv(p, y), uv(q, y), uv(q, y + alto), uv(p, y + alto)], MURO, (-f[0], 0, -f[2]))
                self.cara([P(r - g, p, y + alto), P(r - g, q, y + alto), P(r, q, y + alto), P(r, p, y + alto)], [uv(p, 0), uv(q, 0), uv(q, g), uv(p, g)], MURO, (0, 1, 0))
            for w, s in ((t[0], -1), (t[-1], 1)):
                f = (-np.sin(w) * s, 0, np.cos(w) * s)
                self.cara([P(r - g, w, y), P(r, w, y), P(r, w, y + alto), P(r - g, w, y + alto)], [(0, 1), (g / 6, 1), (g / 6, 1 - alto / 6), (0, 1 - alto / 6)], MURO, f)

    def vano_torre(self, c, r, ang, y0, y1, w, n):
        """vano recto sobre un muro curvo, con jambas que salen de la piedra"""
        f = (np.cos(ang), 0, np.sin(ang))
        t = np.array([-np.sin(ang), np.cos(ang)])
        m = np.array(c) + np.array([f[0], f[2]]) * (r + .02)
        a, b = m - t * w / 2, m + t * w / 2
        self.det(n, a, b, y0, y1, f, sale=.02)
        for s in (-1, 1):
            e = m + t * s * w / 2 - np.array([f[0], f[2]]) * .3
            h = m + t * s * w / 2 + np.array([f[0], f[2]]) * .02
            self.det('liso', e, h, y0, y1, (t[0] * s, 0, t[1] * s))
        P = [(q[0], y1, q[1]) for q in (a, b, b - np.array([f[0], f[2]]) * .4, a - np.array([f[0], f[2]]) * .4)]
        x, z, ww, hh = CEL['liso']
        self.cara(P, [((x + 9) / 2048, (z + 9) / 2048)] * 4, DET, (0, 1, 0))

    def ventana(self, n, u, v, w, y0, y1, f, cornisa=True):
        """vano en un muro recto: f es (0,0,-1) para el frente o (-1,0,0) para el norte"""
        a, b = ((u - w / 2, v), (u + w / 2, v)) if f[2] else ((u, v - w / 2), (u, v + w / 2))
        self.det(n, a, b, y0, y1, f, sale=.04)
        k = np.array([f[0], f[2]], float)

        def tira(c, e, y, h, s):
            c, e = np.array(c, float), np.array(e, float) + k * s
            self.caja(np.minimum(c, e), np.maximum(c, e), y, y + h, 'liso', piso=True)
        d = (np.array(b) - np.array(a)) / w
        if cornisa:
            tira(np.array(a) - d * .16, np.array(b) + d * .16, y0 - .2, .2, .22)      # alfeizar
            tira(np.array(a) - d * .16, np.array(b) + d * .16, y1, .18, .16)          # guardapolvo
            for q in (np.array(a) - d * .16, np.array(b) + d * .02):
                tira(q, q + d * .14, y0, y1 - y0, .1)


def castillo(P):
    o = Obra(P)
    fr, no, su, at = (0, 0, -1), (-1, 0, 0), (1, 0, 0), (0, 0, 1)
    B = -4.5                                            # la piedra baja hasta el terreno en ladera
    # -- torre norte, la alta con almenas
    T = (2.9, 2.6)
    o.cilindro(T, 3.0, 3.0, B, 1.1)
    o.cilindro(T, 3.0, 2.86, 1.1, 1.3, mat='liso')
    o.cilindro(T, 2.86, 2.78, 1.3, 15.5)
    o.cilindro(T, 2.8, 3.12, 15.5, 16.0, mat='liso')
    o.cilindro(T, 3.12, 3.12, 16.0, 17.2)
    o.anillo_almenas(T, 3.12, 17.2, 13)
    o.disco(T, 3.0, 16.9)
    for k in range(26):
        a = k * 2 * np.pi / 26
        c = np.array(T) + np.array([np.cos(a), np.sin(a)]) * 2.95
        o.caja(c - .13, c + .13, 15.2, 15.75, 'liso', piso=True)
    for a in (-np.pi / 2, np.pi, -np.pi / 4 + .12, np.pi * .75):
        for y0, y1, w, n in ((1.0, 3.7, .95, 'larga'), (4.7, 7.0, .95, 'larga'), (8.0, 9.8, .9, 'larga'), (11.2, 13.0, .7, 'saetera')):
            o.vano_torre(T, 2.83, a, y0, y1, w, n)
    # -- cuerpo principal de dos plantas
    X0, X1 = 4.6, 20.9
    for a, b, f in (((X0, 0), (10.4, 0), fr), ((15.2, 0), (X1, 0), fr), ((5.4, 2), (5.4, 10), no), ((X1, 0), (X1, 24), su), ((5.4, 10), (9.4, 10), at),
                    ((9.4, 10), (9.4, 24), no), ((9.4, 24), (X1, 24), at)):
        o.muro(a, b, B, H_CUERPO, f)
    for a, b, f in (((5.4, 0), (10.2, 0), fr), ((15.4, 0), (X1, 0), fr), ((5.4, 5), (5.4, 10), no), ((X1, 0), (X1, 24), su), ((9.4, 10), (9.4, 24), no), ((9.4, 24), (X1, 24), at),
                    ((5.4, 10), (9.4, 10), at)):
        o.almenas(a, b, H_CUERPO, f)
    x, z, w, h = CEL['osc']
    for q in (((5.4, 0), (X1, 10)), ((9.4, 10), (X1, 24))):
        (a, c), (b, d) = q
        o.cara([(a, H_CUERPO, c), (b, H_CUERPO, c), (b, H_CUERPO, d), (a, H_CUERPO, d)], [((x + 50) / 2048, (z + 50) / 2048)] * 4, DET, (0, 1, 0))
    for u in (7.3, 16.8, 19.3):
        o.ventana('ventana_baja', u, 0, 1.75, .85, 3.55, fr)
        o.ventana('ventana', u, 0, 1.75, 5.2, 7.6, fr)
        o.det('balaustre', (u - .85, 0), (u + .85, 0), 4.35, 5.05, fr, rep=(0, .5), sale=.12)
        o.caja((u - .9, -.24), (u + .9, 0), 4.2, 4.36, 'liso', piso=True)
    for lado in ((5.4, 10.4), (15.2, X1)):
        o.caja((lado[0], -.12), (lado[1], 0), 4.0, 4.16, 'liso', piso=True)
        o.caja((lado[0], -.2), (lado[1], 0), -.5, .35, None)
    for v in (7.6,):
        o.ventana('arco', 5.4, v, 1.3, .9, 3.6, no)
        o.ventana('arco', 5.4, v, 1.3, 5.4, 8.0, no)
    for v in (12.5, 16, 19.5):
        o.ventana('arco', 9.4, v, 1.2, 6.7, 8.7, no)
    for v in (10.5, 14, 17.5, 21):
        o.ventana('ventana_baja', X1, v, 1.4, .8, 3.7, su)
        o.ventana('ventana', X1, v, 1.4, 5.3, 7.7, su)
    # -- hastial del centro, con puerta, balcon y ventana ojival
    g0, g1, gc, vf = 10.4, 15.2, 12.8, -.55
    o.muro((g0, vf), (g1, vf), B, 9.9, fr)
    o.cara([(g0, 9.9, vf), (g1, 9.9, vf), (gc, 13.7, vf)], [(0, 1), (.8, 1), (.4, .37)], MURO, fr)
    o.cara([(g0, 9.9, .5), (g1, 9.9, .5), (gc, 13.7, .5)], [(0, 1), (.8, 1), (.4, .37)], MURO, at)
    o.muro((g0, vf), (g0, 0), B, 9.9, no)
    o.muro((g1, vf), (g1, 0), B, 9.9, su)
    m = 7
    for s in (-1, 1):                                    # remate escalonado
        for k in range(m):
            t0, t1 = k / m, (k + 1) / m
            u0, u1 = gc + s * (gc - g0) * (1 - t0), gc + s * (gc - g0) * (1 - t1)
            Y0, Y1 = 9.9 + 3.8 * t0, 9.9 + 3.8 * t1
            q = [(u0, Y0 + .02), (u1, Y1 + .02), (u1, Y1 + .3), (u0, Y0 + .3)]
            c = [((CEL['liso'][0] + 60) / 2048, (CEL['liso'][1] + 60) / 2048)] * 4
            o.cara([(a, y, vf - .16) for a, y in q], c, DET, fr)
            o.cara([(a, y, .55) for a, y in q], c, DET, at)
            o.cara([(q[3][0], q[3][1], vf - .16), (q[2][0], q[2][1], vf - .16), (q[2][0], q[2][1], .55), (q[3][0], q[3][1], .55)], c, DET, (s, 1, 0))
            if k in (1, 3, 5):
                o.caja((min(u0, u1) - .02, vf - .2), (max(u0, u1) - .1, .55), Y0 + .3, Y1 + .52, 'liso')
    o.caja((gc - .22, vf - .2), (gc + .22, .3), 13.6, 14.3, 'liso')
    o.cilindro((gc, -.25), .07, .05, 14.3, 15.6, 6, 'hueco')
    o.caja((gc - .3, -.29), (gc + .3, -.21), 15.05, 15.15, 'hueco', piso=True)
    o.ventana('puerta', gc, vf, 2.0, .15, 3.75, fr)
    o.ventana('ojiva', gc, vf, 2.1, 5.0, 8.9, fr, False)
    o.caja((gc - .38, vf - .1), (gc + .38, vf), 10.1, 10.8, 'claro', piso=True)
    o.caja((g0 + .15, vf - 1.15), (g1 - .15, vf), 4.35, 4.65, 'liso', piso=True)
    for k in range(7):
        u = g0 + .45 + k * .63
        o.caja((u, vf - .8), (u + .22, vf), 3.95, 4.35, 'liso', piso=True)
    o.det('balaustre', (g0 + .15, vf - 1.12), (g1 - .15, vf - 1.12), 4.65, 5.65, fr)
    o.det('balaustre', (g0 + .15, vf - 1.12), (g1 - .15, vf - 1.12), 4.65, 5.65, at)
    for u, f in ((g0 + .15, no), (g1 - .15, su)):
        o.det('balaustre', (u, vf - 1.12), (u, vf), 4.65, 5.65, f, rep=(0, .25))
    o.caja((g0 + .1, vf - 1.2), (g1 - .1, vf - 1.04), 5.6, 5.74, 'liso', piso=True)
    # -- dos torrecillas que cuelgan a los lados del hastial
    for u in (g0 - .05, g1 + .05):
        c = (u, vf - .1)
        for r0, r1, y0, y1 in ((.05, .34, 2.5, 3.2), (.34, .66, 3.2, 3.9), (.72, .72, 3.9, 4.1), (.6, .6, 4.1, 10.6), (.6, .78, 10.6, 10.9), (.78, .78, 10.9, 11.1)):
            o.cilindro(c, r0, r1, y0, y1, 10, 'liso', rep=1)
        o.cilindro(c, .8, .02, 11.1, 13.3, 10, 'teja')
        o.cilindro(c, .04, .03, 13.2, 14.1, 5, 'hueco')
        o.vano_torre(c, .58, -np.pi / 2, 5.4, 7.5, .42, 'saetera')
    # -- torre sur: fuste de piedra, dos tambores octogonales y chapitel
    S = (21.7, 4.6)
    g8 = np.pi / 8
    o.cilindro(S, 2.75, 2.5, B, .9)
    o.cilindro(S, 2.5, 2.42, .9, 10.2)
    o.cilindro(S, 2.42, 3.05, 10.2, 11.0, 8, 'liso', g8)
    o.cilindro(S, 3.05, 3.05, 11.0, 12.1, 8, 'claro', g8)
    o.cilindro(S, 3.25, 1.95, 12.1, 13.9, 8, 'teja', g8)
    o.cilindro(S, 1.95, 2.25, 13.9, 14.5, 8, 'claro', g8)
    o.cilindro(S, 2.25, 2.25, 14.5, 15.7, 8, 'claro', g8)
    o.cilindro(S, 2.5, .02, 15.7, 19.9, 8, 'teja', g8)
    o.disco(S, 2.5, 15.7, 8, -1, 'osc', g8)
    o.disco(S, 3.25, 12.1, 8, -1, 'osc', g8)
    o.cilindro(S, .07, .03, 19.7, 21.6, 6, 'hueco')
    o.cilindro(S, .2, .2, 20.2, 20.4, 8, 'hueco')
    for k in range(8):
        a = k * np.pi / 4
        for d in (-.55, .55):                            # troneras del tambor
            t = np.array([-np.sin(a), np.cos(a)])
            for r, y0, y1, w in ((3.05 * np.cos(g8), 11.25, 11.75, .42), (2.25 * np.cos(g8), 15.0, 15.4, .3)):
                m_ = np.array(S) + np.array([np.cos(a), np.sin(a)]) * (r + .02) + t * d * (r / 2.8)
                o.det('hueco', m_ - t * w / 2, m_ + t * w / 2, y0, y1, (np.cos(a), 0, np.sin(a)))
    for k in range(20):
        a = k * np.pi / 10
        c = np.array(S) + np.array([np.cos(a), np.sin(a)]) * 2.5
        o.caja(c - .11, c + .11, 9.8, 10.35, 'liso', piso=True)
    o.vano_torre(S, 2.5, -np.pi / 2 + .25, .1, 3.0, 1.35, 'puerta_verde')
    for a in (-np.pi / 2 + .1, 0., -.8):
        o.vano_torre(S, 2.46, a, 6.4, 8.6, .5, 'saetera')
    # -- ala larga de una planta: portico con fronton, toldos y almenas (costado norte)
    V0, V1, U0, U1 = 10., 62., 5.4, 29.4
    for a, b, f in (((U0, V0), (U0, V1), no), ((U0, V1), (U1, V1), at), ((U1, 24), (U1, V1), su), ((X1, 24), (U1, 24), fr)):
        o.muro(a, b, B - 2, H_ALA, f)
    o.cara([(U0, H_ALA, V0), (U1, H_ALA, V0), (U1, H_ALA, V1), (U0, H_ALA, V1)], [((x + 50) / 2048, (z + 50) / 2048)] * 4, DET, (0, 1, 0))
    for a, b, f in (((U0, V0), (U0, V1), no), ((U0, V1), (U1, V1), at), ((U1, 24), (U1, V1), su)):
        o.almenas(a, b, H_ALA, f, .7, .8, .7)
    p0, p1, pu = 12., 40., U0 - 3.2                       # galeria
    q0, q1 = CEL['teja_roja'][:2]
    for k in range(7):                                    # tejado rojo, en tramos de 4 m
        a, b = p0 + 4 * k, p0 + 4 * k + 4
        o.cara([(pu - .3, 3.5, a), (pu - .3, 3.5, b), (U0, 4.6, b), (U0, 4.6, a)], [((q0 + 3) / 2048, (q1 + 440) / 2048), ((q0 + 509) / 2048, (q1 + 440) / 2048), ((q0 + 509) / 2048, (q1 + 3) / 2048), ((q0 + 3) / 2048, (q1 + 3) / 2048)], DET, (-.4, 1, 0))
    o.caja((pu - .1, p0), (pu + .15, p1), 3.1, 3.5, 'claro', piso=True)
    o.caja((pu - .2, p0), (U0, p1), B - 2, .12, 'liso')
    ce = (p0 + p1) / 2
    for v in np.r_[np.arange(p0 + .2, ce - 3, 3.6), np.arange(ce + 3.4, p1, 3.6), p1 - .3]:
        o.caja((pu - .1, v - .16), (pu + .2, v + .16), .1, 3.1, 'claro')
        if abs(v - ce) > 3.3 and v < p1 - 3:
            o.ventana('arco', U0, v + 1.8, 1.7, .15, 2.9, no, False)
    for a, b in ((p0 + .3, ce - 3.2), (ce + 3.2, p1 - .3)):
        k = round((b - a) / 4)
        for i in range(k):
            c, e = a + (b - a) * i / k, a + (b - a) * (i + 1) / k
            o.cara([(pu - 1.5, 2.35, c), (pu - 1.5, 2.35, e), (pu - .12, 3.15, e), (pu - .12, 3.15, c)],
                   [((CEL['toldo'][0] + s_) / 2048, (CEL['toldo'][1] + t_) / 2048) for s_, t_ in ((2, 250), (510, 250), (510, 4), (2, 4))], DET, (-.5, 1, 0))
            o.det('toldo', (pu - 1.5, c), (pu - 1.5, e), 2.08, 2.36, no)
    for v in (ce - 2.7, ce + 2.3):                        # portico del centro
        o.caja((pu - 1.3, v), (pu - .85, v + .45), 0, 3.6, 'claro')
    o.caja((pu - 1.4, ce - 3), (pu, ce + 3), 3.5, 3.95, 'claro', piso=True)
    cl = [((CEL['claro'][0] + 60) / 2048, (CEL['claro'][1] + 60) / 2048)] * 3
    o.cara([(pu - 1.35, 3.95, ce - 3), (pu - 1.35, 3.95, ce + 3), (pu - 1.35, 5.3, ce)], cl, DET, no)
    for s in (-1, 1):
        o.cara([(pu - 1.6, 3.9, ce + 3.2 * s), (U0, 3.9, ce + 3.2 * s), (U0, 5.4, ce), (pu - 1.6, 5.4, ce)],
               [((q0 + a) / 2048, (q1 + b) / 2048) for a, b in ((3, 440), (509, 440), (509, 3), (3, 3))], DET, (0, 1, s))
    o.ventana('puerta', U0, ce, 2.4, .12, 3.2, no, False)
    # -- jardin del frente: muros de contencion en terrazas, escalera, setos y dos faroles
    for v, y0, y1, a, b in ((-4.2, -3, .3, -1.5, 25.5), (-8.6, -4, -.55, -3., 27.), (-13., -5, -1.35, -4.5, 28.5)):
        for c, e in ((a, gc - 1.6), (gc + 1.6, b)):
            o.caja((c, v - .45), (e, v), y0, y1, None)
    for k in range(18):
        o.caja((gc - 1.6, -4.2 - .5 * (k + 1)), (gc + 1.6, -4.2 - .5 * k), -5, -.1 - .105 * k, None)
    for q in ((-1.5, -4.2, 25.5, .2, -.04), (-3., -8.6, gc - 1.6, -4.6, -.75), (gc + 1.6, -8.6, 27., -4.6, -.75), (-4.5, -13., gc - 1.6, -9., -1.55), (gc + 1.6, -13., 28.5, -9., -1.55)):
        a, c, b, d, y = q                                 # pasto de cada terraza
        C = P.CAPA['a']['pasto']
        e = o.xz(np.array([(a, c), (b, c), (b, d), (a, d)]))
        w_ = np.c_[e[:, 0], np.full(4, o.y + y), e[:, 1]]
        N = np.tile([0, 1., 0], (4, 1))
        F = np.array([[0, 1, 2], [0, 2, 3]])
        P.orienta(w_, N, F)
        P.agrega(w_, N, np.array([[0, 0], [(b - a) / 4, 0], [(b - a) / 4, 1], [0, 1]]), F, 'medio', 'a', C)
    for u0, v0, u1, v1, y in ((-1.2, -4., gc - 2.2, -3.4, .3), (gc + 2.2, -4., 25., -3.4, .3), (-2.5, -5.4, gc - 2.2, -4.7, -.75), (gc + 2.2, -5.4, 26.5, -4.7, -.75),
                              (-4., -9.9, gc - 2.2, -9.1, -1.55), (gc + 2.2, -9.9, 28., -9.1, -1.55), (6, -1.5, 9, -.8, 0), (15.8, -1.5, 20, -.8, 0)):
        q = o.xz(np.array([(u0, v0), (u1, v0), (u1, v1), (u0, v1)]))
        for i in range(4):                                # setos
            c, e = q[i:i + 1], q[(i + 1) % 4:(i + 1) % 4 + 1]
            L = float(np.hypot(*(c - e)[0])) / 1.6
            P.cuadro('medio', c, e, *(np.array([o.y + y - .1 + h]) for h in (0, .85, 0, .85)), P.CAPA['a']['seto'], 'a', np.array([[[0, 1], [L, 1], [L, .4], [0, .4]]]))
        w_ = np.c_[q[:, 0], np.full(4, o.y + y + .75), q[:, 1]]
        N = np.tile([0, 1., 0], (4, 1))
        F = np.array([[0, 1, 2], [0, 2, 3]])
        P.orienta(w_, N, F)
        P.agrega(w_, N, np.array([[0, 0], [(u1 - u0) / 1.6, 0], [(u1 - u0) / 1.6, .4], [0, .4]]), F, 'medio', 'a', P.CAPA['a']['seto'])
    for u in (gc - 2.6, gc + 2.6):
        c = (u, -3.2)
        o.caja((u - .3, -3.5), (u + .3, -2.9), -.1, .8, 'liso')
        o.cilindro(c, .16, .1, .8, 2.3, 8, 'hueco')
        o.cilindro(c, .09, .22, 2.3, 2.5, 8, 'claro')
        o.cilindro(c, .22, .2, 2.5, 2.75, 8, 'claro')
        o.cilindro(c, .2, .02, 2.75, 2.92, 8, 'claro')
    print('castillo:', o.n, 'triangulos')
    # nada crece ni se construye encima
    for u in np.arange(-2, 32, 5):
        for v in np.arange(-9, 66, 5):
            c = o.xz([(u, v)])[0]
            P.OCUPA.append((c[0], c[1], 5.))
    for a, b in (((0, 0), (X1 + 3, 0)), ((0, 0), (0, V1)), ((X1 + 3, 0), (U1, V1)), ((-3, -9), (27, -9))):
        c, e = o.xz([a])[0], o.xz([b])[0]
        P.ESTR.append([*c, *e, o.y - 4, o.y + 9, 0])


def contorno(P):
    """el edificio de los datos que ocupa este sitio, para no dibujar su caja"""
    e, n = P.T.transform(-74.02595, 4.86256)
    return np.array([P.E0 - e, n - P.N0])


def barreras(P, a, b):
    """muros de concreto con franjas amarillas y negras a los lados del paso elevado"""
    st = np.arange(a, b, 2)
    for lado in (-1, 1):
        off = lado * (P.MEDIO[st] + 1.2)
        p = P.Q[st] + P.RT[st] * off[:, None]
        q = P.Q[st] + P.RT[st] * (off + lado * .35)[:, None]
        y = P.perfil(st, off)
        u = st / 4.
        uv = np.stack([np.c_[u[:-1], u[:-1] * 0 + .98], np.c_[u[1:], u[1:] * 0 + .98], np.c_[u[1:], u[1:] * 0 + .02], np.c_[u[:-1], u[:-1] * 0 + .02]], 1)
        C = P.CAPA['a']['amarillo_negro']
        for w in (p, q):
            P.cuadro('medio', w[:-1], w[1:], y[:-1] - .35, y[:-1] + .85, y[1:] - .35, y[1:] + .85, C, 'a', uv)
        v = np.stack([np.c_[p[:, 0], y + .85, p[:, 1]], np.c_[q[:, 0], y + .85, q[:, 1]]], 1).reshape(-1, 3)
        k = np.arange(len(st) - 1) * 2
        N, F = P.normales(v, np.r_[np.c_[k, k + 1, k + 3], np.c_[k, k + 3, k + 2]])
        P.agrega(v, N, np.tile([[0, 0], [.1, 0]], (len(st), 1)) + np.c_[np.repeat(st / 4., 2), np.zeros(2 * len(st))], F, 'medio', 'b', P.CAPA['b']['concreto'])
        for i in range(len(st) - 1):
            P.ESTR.append([*p[i], *p[i + 1], y[i] - .2, y[i] + .9, 0])
