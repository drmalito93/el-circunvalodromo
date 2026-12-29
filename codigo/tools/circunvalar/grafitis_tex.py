"""Grafitis y murales propios para los muros. Ninguno copia una obra real: solo el estilo, los colores y el oficio.

Cada capa de 1024 x 1024 trae tres tiras de 16 m de largo por 2,67 m de alto (ver ESTILOS en grafitis.py).
"""
import math
import random

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont

from bordes_tex import L, cierra, concreto, firma, ladrillo, ruido

W, H, M = 4096, 684, 256   # M: pixeles por metro
LETRAS = ['/usr/share/fonts/truetype/freefont/FreeSansBold.ttf', '/usr/share/fonts/truetype/freefont/FreeSansBoldOblique.ttf']
NOMBRES = ['RUEK', 'KAZE', 'NOMO', 'SIKO', 'TREN', 'RUMBA', 'OZKA', 'VEDO', 'PARCE', 'FRAILE', 'TINTO', 'CERRO', 'QUINDE', 'AREPA']


def pega(im, mascara, color, x=0, y=0):
    if not isinstance(color, Image.Image):
        color = Image.new('RGB', mascara.size, color)
    im.paste(color, (int(x), int(y)), mascara)


def gorda(m, r):
    """Engorda una mascara r pixeles con borde redondo."""
    return m.filter(ImageFilter.GaussianBlur(r)).point(lambda v: min(255, max(0, (v - 18) * 12)))


def degradado(tam, a, b, g, parado=True):
    w, h = tam
    t = (np.linspace(0, 1, h)[:, None] * np.ones(w) if parado else np.linspace(0, 1, w)[None] * np.ones((h, 1)))
    t = np.clip(t + .12 * np.sin(np.linspace(0, g.uniform(8, 20), w))[None], 0, 1)[..., None]
    a, b = np.array(a), np.array(b)
    return Image.fromarray((a * (1 - t) + b * t).astype('u1'))


def silueta(texto, alto, g, inflada):
    """Letras encajadas unas en otras, cada una con su giro, y torcidas como a mano. Una mascara por letra."""
    f, X, piezas = ImageFont.truetype(g.choice(LETRAS), alto), alto // 2, []
    ancho = int(sum(f.getlength(c) for c in texto) * 1.15 + alto * 1.4)
    for i, c in enumerate(texto):
        m = Image.new('L', (ancho, int(alto * 2.2)))
        ImageDraw.Draw(m).text((X, alto * .55 + g.uniform(-.06, .06) * alto), c, font=f, fill=255, stroke_width=int(alto * (.07 if inflada else .035)))
        m = m.rotate(g.uniform(-9, 9), center=(X + alto * .35, alto * 1.05), resample=Image.BICUBIC)
        X += int(f.getlength(c) * (.86 if inflada else .95))
        piezas.append(m)
    yy, xx = np.mgrid[:m.height, :m.width]
    k1, k2, q = g.uniform(0, 6), g.uniform(0, 6), alto * (.05 if inflada else .075)
    dy = q * np.sin(xx / alto * 3.1 + k1) + (0 if inflada else q * np.sin(xx / alto * 9 + k2) * .5)
    dx = q * np.sin(yy / alto * 6 + k2)
    out = []
    for m in piezas:
        a = np.asarray(m)[np.clip(yy + dy, 0, m.height - 1).astype(int), np.clip(xx + dx, 0, m.width - 1).astype(int)]
        m = Image.fromarray(a)
        if inflada:
            m = m.filter(ImageFilter.GaussianBlur(alto * .035)).point(lambda v: min(255, max(0, (v - 96) * 8)))
        out.append(m)
    return out


def flecha(d, x, y, r, a, color, ancho):
    x1, y1 = x + r * math.cos(a), y + r * math.sin(a)
    d.line([(x, y), (x1, y1)], fill=color, width=ancho)
    p = [(x1 + ancho * 1.5 * math.cos(a + b), y1 + ancho * 1.5 * math.sin(a + b)) for b in (0, 2.2, -2.2)]
    d.polygon(p, fill=color)


def pieza(im, x, y, texto, alto, g, relleno, borde, halo, sombra, inflada=False, brillo=True):
    """Una pieza con halo, volumen, contorno, degradado por letra, dibujo interior y brillos. (x, y) es la esquina de abajo."""
    S = silueta(texto, alto, g, inflada)
    w, h = S[0].size
    y = int(y - h + alto * .3)
    todo = Image.new('L', (w, h))
    for s in S:
        todo = ImageChops.lighter(todo, s)
    if not inflada:   # puntas y flechas que salen de las letras
        d = ImageDraw.Draw(todo)
        caja = todo.getbbox()
        for _ in range(g.randint(3, 6)):
            px, arriba = g.uniform(caja[0] + alto * .2, caja[2] - alto * .2), g.random() < .5
            py = caja[1] + alto * .2 if arriba else caja[3] - alto * .2
            flecha(d, px, py, alto * g.uniform(.25, .4), (-1 if arriba else 1) * g.uniform(.5, 2.6), 255, int(alto * .1))
    linea = max(4, alto // 26)
    cuerpo = gorda(todo, linea)
    if halo:
        pega(im, gorda(todo, alto * .11), halo, x, y)
    if sombra:
        vol = cuerpo.copy()
        for k in range(1, int(alto * .13), 2):
            vol = ImageChops.lighter(vol, ImageChops.offset(cuerpo, -k, k))
        pega(im, gorda(vol, linea * .6), borde, x, y)
        pega(im, vol, sombra, x, y)
    pega(im, cuerpo, borde, x, y)
    pega(im, todo, relleno[0], x, y)
    for i, s in enumerate(S):
        pega(im, gorda(s, linea * .8), borde, x, y)
        t = degradado((w, h), relleno[i % len(relleno)], relleno[(i + 1) % len(relleno)], g)
        d = ImageDraw.Draw(t)
        caja = s.getbbox()
        for _ in range(0 if inflada else 7):   # dibujo interior
            r, px, py = g.uniform(.03, .13) * alto, g.uniform(caja[0], caja[2]), g.uniform(caja[1], caja[3])
            c = tuple(int(min(255, v * g.choice((.72, 1.25)))) for v in relleno[g.randrange(len(relleno))])
            if g.random() < .5:
                d.ellipse([px - r, py - r, px + r, py + r], fill=c)
            else:
                d.line([(px - 3 * r, py + r), (px + 3 * r, py - r)], fill=c, width=int(r * .6) + 1)
        pega(im, s, t, x, y)
        if brillo:
            luz = ImageChops.subtract(s, ImageChops.offset(s, linea, linea)).filter(ImageFilter.MinFilter(3))
            pega(im, luz.point(lambda v: v * 3 // 4), (250, 250, 246), x, y)
    return w - alto


def nube(im, x0, x1, y0, y1, colores, g):
    d = ImageDraw.Draw(im)
    for c in colores:
        for _ in range(int((x1 - x0) / 60)):
            r = g.uniform(30, 110)
            px, py = g.uniform(x0, x1), g.uniform(y0, y1)
            d.ellipse([px - r, py - r * .8, px + r, py + r * .8], fill=c)


def bicho(im, x, y, r, piel, g):
    """Un personaje entre pieza y pieza: calavera, gato o ciclope."""
    d, o, b = ImageDraw.Draw(im), (18, 16, 22), max(5, int(r * .07))
    osc = tuple(int(v * .62) for v in piel)
    cual = g.choice(('calavera', 'gato', 'ciclope'))
    if cual == 'calavera':
        hueso = (226, 222, 206)
        d.rounded_rectangle([x - r * .58, y + r * .2, x + r * .58, y + r * 1.02], int(r * .2), fill=hueso, outline=o, width=b)
        d.ellipse([x - r, y - r, x + r, y + r * .62], fill=hueso, outline=o, width=b)
        d.rectangle([x - r * .52, y + r * .3, x + r * .52, y + r * .7], fill=hueso)
        for s in (-1, 1):
            d.ellipse([x + s * r * .42 - r * .3, y - r * .38, x + s * r * .42 + r * .3, y + r * .22], fill=o)
            d.ellipse([x + s * r * .42 - r * .1, y - r * .16, x + s * r * .42 + r * .1, y + r * .04], fill=piel)
        d.polygon([(x, y + r * .16), (x - r * .14, y + r * .42), (x + r * .14, y + r * .42)], fill=o)
        for i in range(-2, 3):
            d.line([(x + i * r * .2, y + r * .62), (x + i * r * .2, y + r * .98)], fill=o, width=b)
        d.arc([x - r * .8, y - r * .84, x + r * .5, y + r * .3], 200, 270, fill=(255, 255, 250), width=b)
        return
    if cual == 'gato':
        for s in (-1, 1):
            d.polygon([(x + s * r * .2, y - r * .8), (x + s * r * .95, y - r * 1.35), (x + s * r * .98, y - r * .2)], fill=piel, outline=o, width=b)
            d.polygon([(x + s * r * .5, y - r * .85), (x + s * r * .84, y - r * 1.12), (x + s * r * .84, y - r * .5)], fill=osc)
    d.ellipse([x - r, y - r * .92, x + r, y + r * .92], fill=piel, outline=o, width=b)
    d.chord([x - r * .93, y - r * .85, x + r * .93, y + r * .85], 30, 150, fill=osc)
    if cual == 'gato':
        for s in (-1, 1):
            d.polygon([(x + s * r * .14, y + r * .02), (x + s * r * .4, y - r * .4), (x + s * r * .76, y - r * .26), (x + s * r * .5, y + r * .08)], fill=(246, 236, 140), outline=o, width=b)
            d.ellipse([x + s * r * .45 - r * .07, y - r * .3, x + s * r * .45 + r * .07, y + r * .02], fill=o)
            for k in (-1, 0, 1):
                d.line([(x + s * r * .4, y + r * (.34 + k * .08)), (x + s * r * 1.3, y + r * (.26 + k * .22))], fill=o, width=b // 2 + 2)
        d.polygon([(x - r * .12, y + r * .2), (x + r * .12, y + r * .2), (x, y + r * .34)], fill=o)
        d.arc([x - r * .34, y + r * .2, x, y + r * .54], 0, 150, fill=o, width=b)
        d.arc([x, y + r * .2, x + r * .34, y + r * .54], 30, 180, fill=o, width=b)
    else:
        d.ellipse([x - r * .5, y - r * .66, x + r * .5, y + r * .24], fill=(246, 244, 232), outline=o, width=b)
        d.ellipse([x - r * .26, y - r * .42, x + r * .26, y + r * .08], fill=(60, 130, 150), outline=o, width=b)
        d.ellipse([x - r * .1, y - r * .28, x + r * .1, y - r * .06], fill=o)
        d.chord([x - r * .5, y - r * .56, x + r * .5, y + r * .14], 190, 350, fill=osc, outline=o, width=b)
        d.arc([x - r * .6, y - r * .1, x + r * .5, y + r * .66], 20, 150, fill=o, width=b + 2)


def fila(im, g, paletas, alto, halo, fondo=None, inflada=.3, bichos=.25):
    """Piezas una tras otra hasta llenar la tira."""
    tira, grande = im, Image.new('RGB', (2 * W, H))
    for x in (0, W):
        grande.paste(im, (x, 0))
    im, x, nombres, i = grande, -30, g.sample(NOMBRES, len(NOMBRES)), 0
    while x < W * .9:
        a, (rel, borde, sombra, nub) = int(alto * g.uniform(.9, 1.06)), paletas[i % len(paletas)]
        t = nombres[i % len(nombres)]
        ancho = a * (.72 * len(t) + .5)
        if fondo:
            nube(im, x + 60, x + ancho, H * .2, H * .85, nub, g)
        x += pieza(im, x, H - g.randint(-60, -20), t, a, g, rel, borde, halo, sombra, g.random() < inflada) * .93
        i += 1
        if g.random() < bichos:
            bicho(im, x + 230, H * .58, 170, rel[-1], g)
            x += 400
        x += g.randint(0, 70)
    tira.paste(im.crop((0, 0, int(x), H)).resize((W, H), Image.LANCZOS), (0, 0))   # termina en una pieza completa


def color(g=random.Random(4)):
    """Fondo morado y azul, piezas de colores y personajes."""
    im = degradado((W, H), (92, 74, 128), (58, 52, 104), g)
    P = [([(64, 190, 196), (240, 246, 244)], (16, 18, 34), (30, 60, 130), [(120, 86, 160), (76, 110, 176)]),
         ([(232, 96, 60), (246, 196, 62)], (24, 14, 20), (120, 28, 40), [(70, 60, 120), (150, 96, 170)]),
         ([(214, 86, 150), (250, 190, 210)], (20, 12, 30), (70, 30, 110), [(60, 130, 170), (96, 80, 150)]),
         ([(96, 190, 86), (226, 232, 90)], (14, 24, 20), (24, 90, 70), [(86, 60, 130), (60, 90, 160)])]
    fila(im, g, P, 400, (244, 240, 236), True)
    return im


def negro(g=random.Random(11)):
    """Fondo negro y piezas de dos colores."""
    im = Image.new('RGB', (W, H), (22, 21, 24))
    P = [([(204, 44, 48), (150, 24, 34)], (12, 10, 12), (238, 232, 224), []), ([(210, 190, 60), (168, 146, 40)], (12, 10, 12), (90, 78, 30), []),
         ([(196, 130, 170), (130, 84, 130)], (12, 10, 12), (226, 214, 224), []), ([(80, 168, 184), (170, 214, 220)], (12, 10, 12), (30, 74, 92), [])]
    fila(im, g, P, 410, None, bichos=.45, inflada=.15)
    return im


def verde(g=random.Random(71)):
    """Fondo azul petroleo con piezas claras."""
    im = degradado((W, H), (24, 86, 96), (18, 50, 70), g)
    P = [([(244, 214, 90), (238, 150, 60)], (20, 14, 20), (134, 40, 50), [(40, 130, 130), (30, 100, 130)]),
         ([(230, 236, 232), (150, 200, 210)], (14, 18, 32), (40, 50, 110), [(80, 160, 140), (36, 110, 120)]),
         ([(230, 90, 110), (250, 170, 150)], (26, 10, 22), (90, 24, 70), [(50, 140, 150), (30, 80, 110)])]
    fila(im, g, P, 395, None, True, bichos=.35, inflada=.4)
    return im


def rosa(g=random.Random(88)):
    """Fondo claro, casi blanco, con piezas rosadas y moradas."""
    im = degradado((W, H), (214, 206, 198), (182, 176, 176), g)
    P = [([(210, 70, 120), (246, 150, 170)], (30, 12, 34), (84, 36, 110), []), ([(110, 76, 170), (190, 160, 220)], (20, 12, 36), (40, 26, 80), []),
         ([(70, 160, 190), (190, 230, 230)], (12, 24, 40), (24, 80, 120), [])]
    fila(im, g, P, 405, None, bichos=.3, inflada=.35)
    d = ImageDraw.Draw(im)
    for _ in range(9):
        firma(d, g.randrange(W - 300), g.randrange(50, 160), g.randint(36, 60), g.choice([(40, 36, 48), (150, 40, 60)]), g)
    return im


def pintado(g=random.Random(97)):
    """Ladrillo pintado de azul hasta media altura, con bombas y firmas."""
    im = tabique(random.Random(31), False)
    base = np.asarray(im).astype(float)
    corte = (H * .2 + 14 * np.sin(np.arange(W) / 260) + np.random.default_rng(3).normal(0, 2, W)).astype(int)
    m = (np.arange(H)[:, None] > corte)[..., None]
    base = np.where(m, base.mean(2, keepdims=True) * .35 + np.array((22, 44, 104)) * .8, base)
    im = Image.fromarray(np.clip(base, 0, 255).astype('u1'))
    P = [([(214, 218, 224), (170, 178, 196)], (12, 12, 24), None, []), ([(238, 206, 80), (240, 160, 60)], (20, 14, 20), None, []), ([(232, 120, 150), (246, 190, 200)], (24, 10, 24), None, [])]
    fila(im, g, P, 350, None, inflada=.85, bichos=0)
    d = ImageDraw.Draw(im)
    for _ in range(14):
        firma(d, g.randrange(W - 300), g.randrange(180, 330), g.randint(36, 64), g.choice([(236, 236, 232), (190, 200, 230)]), g)
    return im


def tira(a):
    """De una capa de 16 x 8 m a la parte de abajo, en tamano de trabajo."""
    return a.convert('RGB').resize((W, 2048), Image.LANCZOS).crop((0, 2048 - H, W, 2048))


def plata(g=random.Random(23)):
    """Bombas de plata y negro sobre concreto."""
    im = tira(concreto())
    P = [([(196, 200, 204), (150, 156, 164)], (20, 20, 26), None, []), ([(60, 110, 190), (120, 170, 226)], (16, 18, 40), None, []),
         ([(226, 226, 222), (206, 208, 206)], (18, 18, 20), (44, 44, 50), []), ([(150, 190, 186), (206, 224, 218)], (24, 34, 44), None, [])]
    fila(im, g, P, 380, None, inflada=.75, bichos=0)
    d = ImageDraw.Draw(im)
    for _ in range(16):
        firma(d, g.randrange(W - 300), g.randrange(60, 220), g.randint(40, 70), g.choice([(24, 24, 28), (150, 30, 40), (240, 240, 236)]), g)
    return im


def tabique(g=random.Random(31), piezas=True):
    """Piezas sobre el ladrillo a la vista, un panel cada 4 m."""
    from bordes_tex import color as mezcla
    base = Image.new('RGB', (1024, 1024), (126, 66, 46))
    d = ImageDraw.Draw(base)
    for j in range(43):
        for i in range(-1, 11):
            t = g.uniform(.8, 1.2)
            x, y = i * 102 + (j % 2) * 51, j * 24
            d.rectangle([x, y, x + 97, y + 20], fill=tuple(int(v * t) for v in (150, 76, 50)))
    im = tira(ladrillo(base))
    P = [([(150, 206, 214), (236, 242, 240)], (20, 26, 40), (40, 80, 110), []), ([(92, 160, 120), (200, 220, 150)], (14, 26, 22), (24, 70, 60), []),
         ([(216, 218, 216), (170, 176, 184)], (24, 22, 28), (70, 60, 70), []), ([(226, 120, 80), (240, 200, 130)], (30, 14, 16), (100, 34, 36), [])]
    for i, x in enumerate(range(0, W, 1024) if piezas else ()):
        rel, borde, sombra, _ = P[i]
        t = g.choice(['RUEK', 'KAZE', 'SIKO', 'VEDO', 'OZKA'][i::4])
        if i % 2 == 0:
            ImageDraw.Draw(im).rectangle([x + 60, 60, x + 964, H], fill=tuple(int(v * .55) for v in rel[0]))
        pieza(im, x - 40 if len(t) > 4 else x - 10, H + 20, t, 300, g, rel, borde, (236, 236, 230) if i % 2 else None, sombra, i == 2)
    return im


def hoja(d, x, y, r, a, c, g):
    p = []
    for t in np.linspace(0, 1, 14):
        p.append((t * r, math.sin(t * math.pi) * r * .22))
    p += [(u, -v) for u, v in p[::-1]]
    d.polygon([(x + u * math.cos(a) - v * math.sin(a), y + u * math.sin(a) + v * math.cos(a)) for u, v in p], fill=c, outline=tuple(int(v * .4) for v in c), width=5)
    d.line([(x, y), (x + r * .92 * math.cos(a), y + r * .92 * math.sin(a))], fill=tuple(int(v * .5) for v in c), width=4)


def ave(d, x, y, r, c, s):
    """Un quinde: cuerpo, ala abierta, cola larga y pico."""
    osc = tuple(int(v * .45) for v in c)
    for k in range(5):
        a = 2.2 + k * .17
        d.polygon([(x, y), (x + s * r * 2.3 * math.cos(a), y + r * 2.3 * math.sin(a)), (x + s * r * 2 * math.cos(a + .1), y + r * 2 * math.sin(a + .1))], fill=c if k % 2 else osc)
    for k in range(7):
        a = -2.5 + k * .2
        d.polygon([(x, y - r * .2), (x + s * r * 2.1 * math.cos(a), y + r * 2.1 * math.sin(a)), (x + s * r * 1.7 * math.cos(a + .2), y + r * 1.7 * math.sin(a + .2))], fill=(40, 90, 170) if k % 2 else (70, 160, 200), outline=(14, 26, 60), width=4)
    d.ellipse([x - r * .75, y - r * .45, x + r * .75, y + r * .5], fill=c, outline=(14, 26, 40), width=6)
    hx, hy = x + s * r * .85, y - r * .55
    d.ellipse([hx - r * .38, hy - r * .36, hx + r * .38, hy + r * .36], fill=(110, 50, 140), outline=(14, 26, 40), width=6)
    d.line([(hx + s * r * .3, hy), (hx + s * r * 1.5, hy - r * .15)], fill=(16, 16, 20), width=9)
    d.ellipse([hx + s * r * .08 - 9, hy - r * .1 - 9, hx + s * r * .08 + 9, hy - r * .1 + 9], fill=(250, 250, 240))


def flor(d, x, y, r, c, g):
    for k in range(6):
        a = k * math.pi / 3 + g.uniform(0, .3)
        hoja(d, x, y, r, a, c, g)
    d.ellipse([x - r * .2, y - r * .2, x + r * .2, y + r * .2], fill=(250, 214, 70), outline=(80, 30, 20), width=5)


def monte(g=random.Random(47)):
    """Mural de los cerros: sol, montanas, frailejones, flores y quindes."""
    im = degradado((W, H), (238, 196, 40), (240, 150, 60), g)
    d = ImageDraw.Draw(im)
    for x0, cie in ((0, (60, 170, 180)), (2150, (36, 60, 110))):
        d.polygon([(x0, 0), (x0 + 1150, 0), (x0 + 980, H), (x0, H)], fill=cie)
    for x, r in ((1600, 210), (3650, 190)):
        for k in range(24):
            a = k * math.pi / 12
            d.polygon([(x + r * 1.9 * math.cos(a), 260 + r * 1.9 * math.sin(a)), (x + r * math.cos(a + .1), 260 + r * math.sin(a + .1)), (x + r * math.cos(a - .1), 260 + r * math.sin(a - .1))], fill=(250, 226, 110))
        d.ellipse([x - r, 260 - r, x + r, 260 + r], fill=(232, 88, 46), outline=(120, 30, 24), width=9)
    for base, alto, c in ((430, 190, (40, 110, 110)), (520, 150, (30, 84, 70)), (600, 90, (24, 62, 44))):
        k = g.uniform(0, 6)
        p = [(x, base - alto * abs(math.sin(x / 330 + k)) * (.6 + .4 * math.sin(x / 131 + k))) for x in range(0, W + 1, 16)]
        d.polygon(p + [(W, H), (0, H)], fill=c)
        d.line(p, fill=tuple(min(255, v + 60) for v in c), width=7)
    for x in range(180, W, 520):   # frailejones
        x += g.randint(-90, 90)
        y = H - g.randint(230, 300)
        d.rectangle([x - 24, y, x + 24, H], fill=(96, 70, 50), outline=(40, 26, 20), width=5)
        for k in range(15):
            hoja(d, x, y, g.randint(130, 170), -math.pi * k / 14, g.choice([(170, 200, 140), (130, 178, 120), (200, 214, 160)]), g)
        d.ellipse([x - 34, y - 60, x + 34, y + 8], fill=(246, 206, 60), outline=(90, 60, 20), width=5)
    for x in range(60, W, 210):
        flor(d, x + g.randint(-50, 50), H - g.randint(10, 110), g.randint(80, 125), g.choice([(222, 60, 44), (236, 110, 50), (206, 60, 130), (240, 236, 224)]), g)
    for x, y, s in ((820, 250, 1), (2450, 210, -1), (3180, 300, 1)):
        ave(d, x, y, 125, (40, 150, 100), s)
    return im


def afiches(g=random.Random(53)):
    """Carteles repetidos, pegados uno al lado del otro y rasgados."""
    im = tabique(random.Random(31), False)
    f1, f2 = ImageFont.truetype(LETRAS[0], 62), ImageFont.truetype(LETRAS[0], 26)
    lotes = [((74, 160, 196), 'RUMBA', 'SABADO EN EL CERRO'), ((92, 176, 110), 'GRAN FERIA', 'ENTRADA LIBRE'), ((226, 178, 60), 'FESTIVAL', 'PARQUE NACIONAL')]
    x = 0
    while x < W:
        c, t, u = lotes[min(2, x * 3 // W)]
        for y in (40, 350):
            if g.random() < .07:
                continue
            k = g.uniform(.88, 1.08)
            p = Image.new('RGB', (222, 300), tuple(int(min(255, v * k)) for v in c))
            d = ImageDraw.Draw(p)
            d.rectangle([10, 10, 212, 290], outline=(240, 240, 232), width=5)
            d.ellipse([56, 92, 166, 202], fill=(240, 236, 222))
            d.polygon([(70, 190), (111, 110), (152, 190)], fill=tuple(int(v * .5) for v in c))
            m = f1.getlength(t)
            fuente = f1 if m < 190 else ImageFont.truetype(LETRAS[0], int(62 * 190 / m))
            d.text((111 - fuente.getlength(t) / 2, 26), t, font=fuente, fill=(250, 250, 244))
            fu = ImageFont.truetype(LETRAS[0], int(26 * min(1, 190 / f2.getlength(u))))
            d.text((111 - fu.getlength(u) / 2, 222), u, font=fu, fill=(24, 24, 30))
            d.rectangle([24, 256, 198, 272], fill=(24, 24, 30))
            m = Image.new('L', p.size, 255)
            if g.random() < .22:   # rasgado
                e, b = ImageDraw.Draw(m), g.choice((0, 300))
                e.polygon([(0, b)] + [(q, abs(b - g.randint(30, 130))) for q in range(0, 240, 18)] + [(222, b)], fill=0)
            p, m = p.rotate(k * 2 - 2, expand=False), m
            im.paste(p, (x + g.randint(-3, 3), y + g.randint(-5, 5)), m)
        x += 228
    return im


def tapa(im, semilla):
    """Sol, polvo, salpicado del piso y descascarado: la pintura vive en la calle. Vuelve en 1024 x 341."""
    a = np.asarray(im.resize((L, L // 3), Image.LANCZOS)).astype(float)
    h = len(a)
    m = ruido(semilla, (128, 1), (32, .8), (8, .5))[:h]
    f = ruido(semilla + 1, (4, 1), (2, 1))[:h]
    gris = a.mean(2, keepdims=True)
    a = a * .84 + gris * .16
    a = a * (.80 + .22 * m + .1 * f)[..., None]
    pelado = np.clip((ruido(semilla + 2, (32, 1), (8, 1), (4, .7))[:h] - .76) * 14, 0, 1)[..., None] * .8
    a = a * (1 - pelado) + np.array((146, 140, 130)) * pelado
    pie = np.clip((np.arange(h) - (h - 46)) / 46, 0, 1)[:, None, None] ** 1.4
    return a * (1 - .55 * pie) + np.array((70, 60, 48)) * .5 * pie


def capa(tiras, semilla):
    """Tres tiras, la primera abajo. Los muros viejos (muro_tag) van al reves: ver derecha() en grafitis.py."""
    a = np.vstack([tapa(t, semilla + 5 * i) for i, t in list(enumerate(tiras))[::-1]])
    return cierra(np.vstack([a[:1]] * (L - len(a)) + [a]))


def capas():
    return dict(graf_muro=capa([color(), negro(), plata()], 60), graf_arte=capa([monte(), afiches(), tabique()], 80),
                graf_otro=capa([verde(), rosa(), pintado()], 100))


if __name__ == '__main__':
    import sys
    for n, im in capas().items():
        im.save(f'{sys.argv[1]}/{n}.png')
