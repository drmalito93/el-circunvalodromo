"""Texturas propias de bordes.py: prado, baranda vieja y muros con grafitis. 1024 x 1024."""
import random
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

L = 1024
LETRA = '/usr/share/fonts/truetype/freefont/FreeSansBoldOblique.ttf'


def ruido(semilla, *escalas):
    """Manchas que casan en los cuatro bordes, entre 0 y 1."""
    g, out = np.random.default_rng(semilla), np.zeros((L, L))
    for paso, peso in escalas:
        n = L // paso
        m = Image.fromarray(np.tile(g.random((n, n)), (3, 3)).astype('f4')).resize((3 * L, 3 * L), Image.BICUBIC)
        out += peso * np.asarray(m)[L:2 * L, L:2 * L]
    return np.clip(out / sum(p for _, p in escalas), 0, 1)


def color(a, b, t):
    return np.array(a) * (1 - t[..., None]) + np.array(b) * t[..., None]


def cierra(a):
    return Image.fromarray(np.clip(a, 0, 255).astype('u1'))


def prado():
    m, f = ruido(1, (256, 1), (128, 1), (64, .6)), ruido(2, (8, .6), (4, 1), (2, 1))
    a = color((62, 78, 34), (96, 104, 48), np.clip((m - .3) * 2.4, 0, 1))
    seco = np.clip((ruido(3, (128, 1), (32, .7)) - .56) * 5, 0, 1) * .55
    a = a * (1 - seco[..., None]) + np.array((122, 112, 66)) * seco[..., None]
    a *= (.66 + .68 * f)[..., None]
    hojas = ruido(4, (4, 1)) > .955
    a[hojas] = a[hojas] * .4 + np.array((112, 84, 48)) * .6
    return cierra(a)


def baranda(im):
    """La misma lamina de la baranda nueva, opaca, con oxido y mugre."""
    g = np.asarray(im.convert('L').resize((L, L))).astype(float)
    t = np.clip((ruido(5, (128, 1), (32, 1), (8, .6)) - .46) * 5, 0, 1)
    a = color((104, 102, 97), (92, 72, 55), t * .75)
    return cierra(a * (.38 + .74 * g / 255)[..., None] * (.8 + .4 * ruido(6, (16, 1), (4, 1)))[..., None])


def letrero(texto, alto, borde, relleno, g):
    f = ImageFont.truetype(LETRA, alto)
    x0, y0, x1, y1 = f.getbbox(texto, stroke_width=alto // 7)
    im = Image.new('RGBA', (x1 - x0 + 20, y1 - y0 + 20))
    d, x = ImageDraw.Draw(im), 10 - x0
    for c in texto:
        d.text((x, 10 - y0 + g.randint(-alto // 9, alto // 9)), c, font=f, fill=relleno, stroke_width=alto // 11, stroke_fill=borde)
        x += int(f.getlength(c) * .86)
    # Letras infladas: se ondulan y se redondean.
    a, h, w = np.asarray(im), im.height, im.width
    yy, xx = np.mgrid[:h, :w]
    k, q = g.uniform(0, 6), g.uniform(.03, .06) * alto
    a = a[np.clip(yy + q * np.sin(xx / alto * 2.6 + k), 0, h - 1).astype(int), np.clip(xx + q * np.sin(yy / alto * 5 + k), 0, w - 1).astype(int)]
    return Image.fromarray(a).filter(ImageFilter.MedianFilter(9))


def firma(d, x, y, t, tinta, g):
    p = [(x, y)]
    for i in range(g.randint(9, 15)):
        p.append((p[-1][0] + g.uniform(-.25, .75) * t, y + g.uniform(-.6, .6) * t))
    q = []
    for i in range(1, len(p) - 2):
        for u in np.linspace(0, 1, 9):
            q.append(tuple(.5 * (2 * p[i][k] + (p[i + 1][k] - p[i - 1][k]) * u + (2 * p[i - 1][k] - 5 * p[i][k] + 4 * p[i + 1][k] - p[i + 2][k]) * u ** 2
                                 + (3 * p[i][k] - p[i - 1][k] - 3 * p[i + 1][k] + p[i + 2][k]) * u ** 3) for k in (0, 1)))
    d.line(q, fill=tinta, width=g.randint(4, 7), joint='curve')


def pintas(semilla, fondo):
    """Una lamina cubre 16 m de largo por 8 m de alto. Los muros solo muestran la parte de abajo."""
    g, capa = random.Random(semilla), Image.new('RGBA', (2 * L, L))
    d, piso = ImageDraw.Draw(capa), L - 14
    x = 30
    while x < 2 * L - 260:
        tinta = g.choice([(28, 28, 32), (30, 34, 44), (62, 82, 118), (150, 62, 84), (34, 34, 36), (70, 104, 92)])
        if g.random() < .74:
            t = g.choice(['RUEK', 'KAZE', 'NOMO', 'SIKO', 'TREN', 'RUMBA', 'OZKA', 'VEDO'])
            lleno = g.choice([None, None, (176, 178, 176), (150, 170, 182), (190, 160, 166)])
            im = letrero(t, g.randint(130, 190), tinta + (235,), lleno + (225,) if lleno else (0, 0, 0, 0), g)
            if x + im.width > 2 * L - 10:
                break
            capa.alpha_composite(im, (x, piso - im.height - g.randint(6, 60)))
            x += im.width + g.randint(20, 220)
        else:
            t = g.randint(40, 70)
            firma(d, x, piso - g.randint(90, 250), t, tinta + (225,), g)
            x += 5 * t + g.randint(30, 160)
    capa = capa.resize((L, L), Image.LANCZOS)
    a = np.asarray(capa).astype(float)
    gasto = np.clip(1.25 - .8 * ruido(semilla + 9, (64, 1), (8, 1), (2, .6)), 0, 1)
    al = a[..., 3:] / 255 * gasto[..., None] * .9
    return cierra(np.asarray(fondo).astype(float) * (1 - al) + a[..., :3] * al)


def concreto():
    m = ruido(7, (256, 1), (64, .8), (16, .4))
    a = color((138, 136, 128), (178, 175, 164), np.clip((m - .25) * 2, 0, 1))
    chorro = np.asarray(cierra(255 * np.tile(ruido(8, (16, 1), (4, 1))[:1], (L, 1))).filter(ImageFilter.GaussianBlur(3))).astype(float) / 255
    baja = np.linspace(1, 0, L)[:, None]
    a *= (1 - .42 * np.clip((chorro - .5) * 3, 0, 1) * (.35 + .65 * baja))[..., None]
    a *= (1 - .34 * np.clip((np.arange(L) - (L - 60)) / 60, 0, 1) ** 1.5)[:, None, None]
    a *= (.93 + .14 * ruido(10, (4, 1), (2, 1)))[..., None]
    for x in range(0, L, 256):
        a[:, x:x + 2] *= .72
    return cierra(a)


def ladrillo(im):
    """El ladrillo de la pista cubre 4 x 4 m; aqui va repetido a la escala de 16 x 8."""
    p = im.convert('RGB').resize((L // 4, L // 2), Image.LANCZOS)
    a = np.tile(np.asarray(p).astype(float), (2, 4, 1)) * np.array((.8, .8, .84))
    a *= (.72 + .5 * ruido(11, (128, 1), (32, 1)))[..., None]
    for x in range(0, L, 256):
        a[:, x:x + 14] = np.array((128, 122, 114)) * (.8 + .4 * ruido(12, (16, 1))[:, x:x + 14, None])
    return cierra(a)
