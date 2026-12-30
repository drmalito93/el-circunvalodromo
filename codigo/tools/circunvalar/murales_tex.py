"""Doce paneles propios de 4 x 2,67 m para los murales que se ven en las fotos. Ninguno copia una obra: solo el tema y los colores.

Quedan en la capa mural1, en tres filas de cuatro. El ultimo son tiras de pintura para las letras de poligonos de murales.py.
"""
import math
import random

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont

from bordes_tex import cierra, ruido
from grafitis_tex import H, L, LETRAS, degradado, firma, gorda, hoja, pega, pieza, tapa

A = 1024   # pixeles de ancho de un panel; de alto son H
TINTA = (16, 16, 20)


def petalos(d, x, y, r, c, g, n=5):
    """Flor grande de petalos anchos, con sombra, venas y pistilo."""
    osc, claro = tuple(int(v * .62) for v in c), tuple(min(255, int(v * 1.18 + 14)) for v in c)
    giro = g.uniform(0, 6)
    for paso in range(2):
        for k in range(n):
            a = giro + 2 * math.pi * (k + paso * 0) / n
            p = []
            for t in np.linspace(-1, 1, 15):
                q = r * (1 - .32 * t * t + .05 * math.sin(9 * t + k)) * (1.06 if paso == 0 else 1)
                p.append((x + q * math.cos(a + t * math.pi / n * .98), y + q * math.sin(a + t * math.pi / n * .98)))
            d.polygon([(x, y)] + p, fill=TINTA if paso == 0 else c, outline=TINTA, width=6)
            if paso:
                d.polygon([(x, y)] + [(x + (u - x) * .55, y + (v - y) * .55) for u, v in p], fill=osc)
                for t in (-.5, 0, .5):
                    b = a + t * math.pi / n
                    d.line([(x + r * .2 * math.cos(b), y + r * .2 * math.sin(b)), (x + r * .84 * math.cos(b), y + r * .84 * math.sin(b))], fill=claro, width=max(3, int(r * .03)))
    b = giro + .5
    d.line([(x, y), (x + r * .6 * math.cos(b), y + r * .6 * math.sin(b))], fill=(250, 226, 120), width=int(r * .09))
    d.ellipse([x - r * .16, y - r * .16, x + r * .16, y + r * .16], fill=(120, 30, 30), outline=TINTA, width=4)


def follaje(d, g, x0, x1, y0, y1, n, colores, r=(90, 190)):
    for _ in range(n):
        hoja(d, g.uniform(x0, x1), g.uniform(y0, y1), g.uniform(*r), g.uniform(-2.8, -.3), g.choice(colores), g)


VERDES = [(38, 110, 60), (64, 146, 66), (24, 84, 58), (110, 166, 60)]


def letras(g):
    """Ocho metros: el nombre del cerro en turquesa sobre negro, con flores de fique abajo."""
    im = Image.new('RGB', (2 * A, H), (24, 23, 25))
    d = ImageDraw.Draw(im)
    for _ in range(26):   # estrellas de fique y hojas
        x, y, r, c = g.uniform(0, 2 * A), g.uniform(H * .72, H), g.uniform(24, 60), g.choice([(240, 232, 150), (70, 170, 190), (120, 190, 90)])
        for k in range(12):
            a = k * math.pi / 6
            d.line([(x, y), (x + r * math.cos(a), y + r * math.sin(a))], fill=c, width=6)
    follaje(d, g, 0, 2 * A, H * .94, H + 40, 26, VERDES, (60, 130))
    f, n, ancho = ImageFont.truetype(LETRAS[0], 350), 'MONSERRATE', 4096
    piezas, x = [], 60
    for i, c in enumerate(n):
        m = Image.new('L', (ancho, H))
        ImageDraw.Draw(m).text((x, 60 + 26 * math.sin(i * 1.9)), c, font=f, fill=255, stroke_width=7)
        piezas.append(m.rotate(g.uniform(-4, 4), center=(x + 120, 260), resample=Image.BICUBIC).filter(ImageFilter.GaussianBlur(9)).point(lambda v: min(255, max(0, (v - 104) * 8))))
        x += int(f.getlength(c) * 1.04 + 16)
    m = Image.new('L', (ancho, H))
    for q in piezas:
        m = ImageChops.lighter(m, q)
    tela, halo = Image.new('RGB', (ancho, H), (24, 23, 25)), gorda(m, 30)
    vol = gorda(m, 15)
    for k in range(4, 34, 4):
        vol = ImageChops.lighter(vol, ImageChops.offset(gorda(m, 13), -k, k))
    pega(tela, ImageChops.lighter(halo, gorda(vol, 9)), (238, 240, 236))
    pega(tela, vol, (18, 70, 140))
    pega(tela, gorda(m, 12), (12, 24, 48))
    pega(tela, m, degradado((ancho, H), (150, 240, 190), (30, 140, 190), g))
    luz = ImageChops.subtract(m, ImageChops.offset(m, 9, 9)).filter(ImageFilter.MinFilter(3))
    pega(tela, luz.point(lambda v: v * 3 // 4), (250, 250, 246))
    todo = ImageChops.lighter(halo, gorda(vol, 9))
    c = todo.getbbox()
    tam = 2 * A - 80, int(H * .8)
    im.paste(tela.crop(c).resize(tam, Image.LANCZOS), (40, 14), todo.crop(c).resize(tam, Image.LANCZOS))
    return im


def flores(g):
    """Flores grandes sobre negro."""
    im = Image.new('RGB', (A, H), (20, 21, 22))
    d = ImageDraw.Draw(im)
    for _ in range(9):
        x, y = g.uniform(0, A), g.uniform(20, H * .4)
        for k in range(14):
            a = k * math.pi / 7
            d.line([(x, y), (x + 44 * math.cos(a), y + 44 * math.sin(a))], fill=(40, 110, 150), width=4)
    follaje(d, g, 0, A, H * .5, H + 60, 34, VERDES)
    for x, y, r, c in ((250, 330, 190, (244, 178, 40)), (690, 470, 120, (226, 92, 116)), (880, 300, 110, (232, 108, 80)), (480, 560, 100, (240, 150, 170)), (930, 560, 120, (246, 190, 60)), (60, 590, 110, (214, 60, 70))):
        petalos(d, x, y, r, c, g)
    for _ in range(7):
        x, y = g.uniform(500, 980), g.uniform(60, 220)
        hoja(d, x, y, 70, g.uniform(-2.5, -.6), (222, 70, 60), g)
    return im


def jardin(g):
    """Amarillo con frailejones, helechos enroscados y pajaros en vuelo."""
    im = degradado((A, H), (246, 218, 40), (226, 186, 36), g)
    d = ImageDraw.Draw(im)
    for _ in range(16):
        x, y, r = g.uniform(30, A - 30), g.uniform(20, H * .5), g.uniform(12, 24)
        d.polygon([(x - 2 * r, y - r), (x, y), (x + 2 * r, y - r * .8), (x + r * .2, y + r * .7)], fill=(60, 110, 70))
    for x, y, r in ((300, 250, 130), (760, 330, 110)):
        d.line([(x, y), (x + 20, H)], fill=(36, 84, 50), width=26)
        for k in range(18):
            hoja(d, x, y, r, 2 * math.pi * k / 18, g.choice([(60, 130, 70), (100, 160, 70), (36, 96, 60)]), g)
        d.ellipse([x - 26, y - 26, x + 26, y + 26], fill=(250, 240, 160), outline=TINTA, width=5)
    for x, y in ((560, 430), (930, 440), (90, 470)):   # helecho en espiral
        p = [(x + (8 + 5.2 * t) * math.cos(t), y + (8 + 5.2 * t) * math.sin(t)) for t in np.linspace(0, 13, 70)]
        d.line(p + [(p[-1][0], H)], fill=(28, 84, 50), width=20, joint='curve')
        d.line(p, fill=(104, 170, 74), width=8, joint='curve')
    follaje(d, g, 0, A, H * .84, H + 60, 24, VERDES)
    for x in range(60, A, 150):
        petalos(d, x + g.uniform(-30, 30), H - g.uniform(40, 120), g.uniform(64, 92), g.choice([(222, 78, 44), (206, 48, 50), (236, 120, 60)]), g)
    return im


def pajaro(g):
    """Un pajaro grande de pecho naranja sobre amarillo, entre una flor roja y una azul."""
    im = degradado((A, H), (244, 222, 110), (240, 196, 50), g)
    d = ImageDraw.Draw(im)
    follaje(d, g, 0, A, H * .62, H + 80, 26, VERDES + [(180, 110, 40)])
    azul, claro, nar = (40, 104, 176), (120, 186, 220), (232, 108, 44)
    d.polygon([(430, 330), (250, 640), (330, 684), (520, 470)], fill=azul, outline=TINTA, width=7)   # cola
    for k in range(4):
        d.line([(440 - k * 8, 360 + k * 24), (290 + k * 16, 640)], fill=claro, width=7)
    d.ellipse([400, 210, 760, 600], fill=nar, outline=TINTA, width=8)
    d.chord([400, 210, 760, 600], 120, 290, fill=azul, outline=TINTA, width=8)   # espalda
    for k in range(7):   # plumas del ala
        d.polygon([(470 + k * 14, 300 + k * 6), (410 + k * 22, 520 + k * 6), (450 + k * 24, 540 + k * 4), (520 + k * 14, 320 + k * 6)], fill=(azul, claro, (28, 70, 130))[k % 3], outline=TINTA, width=5)
    d.ellipse([540, 70, 790, 300], fill=azul, outline=TINTA, width=8)
    d.polygon([(560, 120), (520, 20), (610, 70), (640, 10), (690, 76)], fill=azul, outline=TINTA, width=6)
    d.ellipse([650, 130, 730, 210], fill=(248, 240, 210), outline=TINTA, width=7)
    d.ellipse([678, 152, 712, 190], fill=TINTA)
    d.polygon([(780, 160), (900, 196), (776, 226)], fill=(40, 40, 44), outline=TINTA, width=6)
    d.line([(560, 610), (1024, 560)], fill=(90, 60, 40), width=30)
    for x in (600, 660):
        d.line([(x, 580), (x, 612)], fill=(60, 50, 40), width=14)
    petalos(d, 150, 400, 160, (214, 46, 52), g)
    petalos(d, 900, 400, 120, (72, 176, 170), g)
    petalos(d, 210, 610, 100, (92, 120, 200), g)
    return im


def azul(g):
    """Azul rey con letras rojas."""
    im = degradado((1500, H), (30, 84, 190), (22, 58, 150), g)
    pieza(im, -60, H - 10, 'NOMO', 380, g, [(214, 40, 58), (150, 22, 44)], (12, 12, 30), None, (90, 150, 226), False)
    im = im.resize((A, H), Image.LANCZOS)
    d = ImageDraw.Draw(im)
    for _ in range(5):
        firma(d, g.randrange(A - 250), g.randrange(30, 110), 44, (230, 234, 246), g)
    return im


def rayos(g):
    """Rayos crema y ocre, y una figura en grises con sombrero."""
    im = Image.new('RGB', (A, H), (226, 186, 110))
    d = ImageDraw.Draw(im)
    for k in range(0, 40, 2):
        a, b = k * math.pi / 20, (k + 1) * math.pi / 20
        d.polygon([(A / 2, 300)] + [(A / 2 + 1400 * math.cos(t), 300 + 1400 * math.sin(t)) for t in (a, b)], fill=(246, 222, 164))
    g1, g2, g3 = (64, 62, 64), (128, 124, 120), (196, 190, 180)
    d.polygon([(250, H), (330, 450), (450, 400), (590, 400), (720, 450), (800, H)], fill=g1, outline=TINTA, width=8)   # ruana
    for k in range(5):
        d.line([(340 + k * 90, 440), (290 + k * 116, H)], fill=g2, width=14)
    d.polygon([(450, 400), (520, 520), (590, 400)], fill=g3, outline=TINTA, width=6)
    d.ellipse([420, 160, 620, 430], fill=g2, outline=TINTA, width=8)
    d.chord([420, 160, 620, 430], 270, 90, fill=g3)
    d.arc([440, 250, 500, 290], 190, 350, fill=TINTA, width=8)
    d.arc([540, 250, 600, 290], 190, 350, fill=TINTA, width=8)
    d.ellipse([462, 270, 484, 288], fill=TINTA)
    d.ellipse([560, 270, 582, 288], fill=TINTA)
    d.line([(522, 280), (510, 338), (534, 340)], fill=TINTA, width=6)
    d.arc([476, 340, 570, 390], 10, 170, fill=TINTA, width=8)
    d.ellipse([320, 176, 720, 250], fill=(230, 214, 176), outline=TINTA, width=8)   # sombrero
    d.rounded_rectangle([430, 70, 610, 214], 50, fill=(230, 214, 176), outline=TINTA, width=8)
    d.rectangle([432, 170, 608, 206], fill=TINTA)
    return im


def gato(g):
    """Negro con unos ojos, bigotes y colmillos."""
    im = Image.new('RGB', (A, H), (20, 20, 22))
    d = ImageDraw.Draw(im)
    for s in (-1, 1):
        c = A / 2 + s * 210
        d.polygon([(c - s * 150, 330), (c - s * 40, 220), (c + s * 160, 190), (c + s * 90, 330), (c - s * 30, 370)], fill=(214, 226, 120), outline=(240, 240, 236), width=8)
        d.ellipse([c - 26, 206, c + 26, 352], fill=TINTA)
        d.ellipse([c - 12, 236, c + 8, 262], fill=(250, 250, 250))
        for k in range(4):
            d.line([(A / 2 + s * 120, 470 + k * 26), (A / 2 + s * 470, 400 + k * 70)], fill=(236, 236, 232), width=7)
        d.polygon([(A / 2 + s * 60, 540), (A / 2 + s * 100, 540), (A / 2 + s * 78, 650)], fill=(240, 240, 232))
        d.polygon([(c - s * 60, 130), (c + s * 110, 20), (c + s * 170, 170)], outline=(200, 200, 196), width=9)
    d.polygon([(A / 2 - 50, 430), (A / 2 + 50, 430), (A / 2, 490)], fill=(214, 120, 130))
    d.arc([A / 2 - 110, 460, A / 2, 560], 0, 160, fill=(236, 236, 232), width=9)
    d.arc([A / 2, 460, A / 2 + 110, 560], 20, 180, fill=(236, 236, 232), width=9)
    return im


def sierra(g, x, base, alto, paso):
    """Filo quebrado: picos rectos con detalle cada vez mas fino."""
    y, r = np.zeros(len(x)), np.random.default_rng(g.randrange(9999))
    for k in range(6):
        n = int(3 * paso) * 2 ** k + 2
        y += np.interp(x, np.linspace(0, len(x), n), r.random(n)) * .55 ** k
    y = (y - y.min()) / np.ptp(y)
    return base - alto * y


def paisaje(g, cual):
    """Una foto grande impresa: nevado, canon o lago. Pintada con montanas por capas, con sol de un lado."""
    x, y = np.arange(A), np.arange(H)[:, None]
    n = np.asarray(Image.fromarray((np.random.default_rng(g.randrange(99)).random((H // 6, A // 6)) * 255).astype('u1')).resize((A, H), Image.BICUBIC)).astype(float) / 255 - .5
    nube = np.asarray(Image.fromarray(np.uint8(255 * ruido(g.randrange(99), (4, 1), (16, .6), (64, .3)).clip(0, 1.99) / 2)).resize((A, H), Image.BICUBIC)).astype(float) / 255
    cie = dict(nevado=((52, 110, 190), (176, 208, 232)), canon=((70, 132, 200), (214, 214, 206)), lago=((120, 160, 196), (232, 224, 208)))[cual]
    t = np.clip(y / (H * .6), 0, 1)[..., None]
    a = np.array(cie[0]) * (1 - t) + np.array(cie[1]) * t + 0 * x[None, :, None]
    k = np.clip((nube - .52) * 5, 0, 1)[..., None]
    a = a * (1 - k * .8) + 246 * k * .8
    capas = dict(nevado=[(.62, .30, (228, 236, 244), 1.), (.72, .16, (92, 104, 120), 1.6), (.86, .12, (120, 112, 62), 2), (1., .1, (84, 96, 44), 3)],
                 canon=[(.5, .12, (150, 130, 140), 1), (.66, .2, (196, 128, 84), 1.5), (.82, .2, (176, 98, 56), 2), (1., .18, (130, 74, 44), 3)],
                 lago=[(.42, .16, (112, 140, 150), 1), (.52, .12, (60, 104, 84), 2), (.58, .06, (34, 78, 50), 4)])[cual]
    for base, alto, c, paso in capas:
        s = sierra(g, x, base * H, alto * H * .7, paso)
        dentro = np.clip((y - s) / 3, 0, 1)[..., None]
        # Caras de sol y de sombra que bajan en diagonal desde cada quiebre del filo.
        luz = np.gradient(np.convolve(np.pad(s, 12, 'edge'), np.ones(13) / 13, 'same')[12:-12])
        baja = np.clip(y - s, 0, None)
        k = np.clip(x + baja * .35 * np.sin(x / 90 + paso) + n * 40, 0, A - 1).astype(int)
        osc = 1 - np.clip(luz[k] * 1.4, -.8, 1) * .4 + n * .35 + (.13 * np.sin((y + x * .06) / 6 + n * 5) if cual == 'canon' else 0)
        a = a * (1 - dentro) + np.clip(np.array(c) * osc[..., None], 0, 255) * dentro
    if cual == 'lago':
        o = int(H * .56)
        espejo = a[o - (H - o):o][::-1] * .72 + np.array((20, 44, 54)) * .28
        a[o:] = espejo * (1 + .12 * np.sin(np.arange(H - o) / 3.3)[:, None, None])
    im = Image.fromarray(np.clip(a, 0, 255).astype('u1'))
    d = ImageDraw.Draw(im)
    if cual == 'nevado':
        for q in range(60, A, 150):
            z = H - g.randint(40, 120)
            d.rectangle([q - 9, z, q + 9, H], fill=(60, 46, 34))
            for j in range(13):
                hoja(d, q, z, g.randint(44, 66), -math.pi * j / 12, g.choice([(160, 176, 120), (120, 146, 90)]), g)
    if cual == 'lago':
        for q in (90, 940):
            for j in range(16):
                hoja(d, q + g.randint(-70, 70), H - g.randint(0, 160), g.randint(90, 190), g.uniform(-2.7, -.4), g.choice([(40, 96, 40), (70, 126, 50), (24, 66, 34)]), g)
    return im


TIRAS = ['amarillo', 'negro', 'rojo', 'crema', 'morado', 'blanco', 'verde']   # columnas de pintura de 36 pixeles en la hoja


def pinturas(g):
    c = dict(amarillo=((236, 196, 40), (226, 182, 34)), negro=((30, 29, 31), (24, 23, 25)), rojo=((196, 44, 44), (180, 36, 40)), crema=((226, 222, 128), (220, 214, 120)),
             morado=((72, 50, 140), (206, 34, 112)), blanco=((226, 224, 214), (214, 210, 200)), verde=((50, 140, 70), (40, 120, 64)))
    im = Image.new('RGB', (A, H))
    for i, k in enumerate(TIRAS):
        im.paste(degradado((147 if i < 6 else A - 6 * 147, H), *c[k], random.Random(3)), (i * 147, 0))
    return im


def capa():
    R = random.Random
    filas = [[letras(R(2)), flores(R(3)), jardin(R(4))], [pajaro(R(5)), azul(R(16)), rayos(R(7)), gato(R(8))],
             [paisaje(R(9), 'nevado'), paisaje(R(10), 'canon'), paisaje(R(12), 'lago'), pinturas(R(1))]]
    tiras = []
    for f in filas:
        im, x = Image.new('RGB', (4 * A, H)), 0
        for p in f:
            im.paste(p, (x, 0))
            x += p.width
        tiras.append(im)
    out = [tapa(t, 140 + 5 * i) for i, t in enumerate(tiras)]
    # Las tiras de pintura van sin descascarar: cada letra usa una sola columna.
    p = np.asarray(tiras[2].crop((3 * A, 0, 4 * A, H)).resize((256, L // 3), Image.LANCZOS)).astype(float)
    out[2][:, 768:] = p * (.9 + .08 * ruido(150, (64, 1), (16, 1))[:L // 3, :256, None])
    a = np.vstack(out)
    return cierra(np.vstack([a] + [a[-1:]] * (L - len(a))))


if __name__ == '__main__':
    import sys
    capa().save(sys.argv[1])
