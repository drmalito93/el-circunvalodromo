"""El CAI de Rosales: la garita de policia de la Circunvalar con calle 76, su parque y su anden.

Uso, desde codigo/: python3 tools/circunvalar/cai.py
La planta sale de la ortofoto 2025 de Bogota (IDECA, CC BY 4.0). Las alturas y los vanos, de cruzar nueve fotos 360 de la
avenida con esa planta. Los dibujos (vidrio, letrero, banderas) son propios. Quita la casa generica que habia en ese lote.
Correr una sola vez.
Todo se mide desde la esquina norte del techo, sobre el anden: a, metros hacia el sur a lo largo de la avenida; b, metros
hacia adentro del parque; h, altura.
"""
import json
import re
import types

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
from shapely.geometry import Polygon, box

from bordes import JS, PISTA, Piezas, guarda, lee
from calle import cable, fuste
from capas_b import pon
from mundo import Escena, carga, hojas, une
from ronda import deja, lee_tabla

ORIGEN = np.array([-1404.26, 2648.86, 3216.07])
T, N, UP = np.array([.456, 0, -.89]), np.array([.89, 0, .456]), np.array([0, 1., 0])
PIEL = 'cai_rosales'
# Sitio de cada dibujo en la hoja: x, y, ancho, alto, en pixeles de 1024.
D = dict(frente=(0, 0, 1024, 384), norte=(0, 392, 240, 320), sur=(248, 392, 240, 320), puerta=(496, 392, 140, 320), ventana=(644, 392, 160, 160),
         idu=(644, 560, 120, 152), policia=(812, 392, 204, 100), colombia=(812, 498, 204, 100), bogota=(812, 604, 204, 100),
         base=(0, 720, 512, 150), cielo=(0, 878, 512, 138), amarillo=(520, 720, 240, 296), muro=(768, 720, 120, 140), gabinete=(896, 720, 120, 140),
         techo=(768, 868, 120, 148), azul=(896, 868, 56, 66), pintura=(960, 868, 56, 66), negro=(896, 942, 56, 74), verde=(960, 942, 56, 74))
ANCHO, LARGO = 6.55, 7.45                    # techo
A0, A1, B0 = .78, 4.5, 1.28                  # garita
SILLAR, DINTEL = 1.13, 2.62
LAMPARAS = (3.75, .66, 2.78), (1.9, .66, 2.78), (.4, 2.9, 2.77), (5.4, 3.2, 2.7)   # a, b, h
LUZ = 'luz_cai'


# --- Dibujos ---------------------------------------------------------------
def letra(px, gruesa=True):
    return ImageFont.truetype('/usr/share/fonts/truetype/liberation/LiberationSans-%s.ttf' % ('Bold' if gruesa else 'Regular'), px)


def ruido(g, w, h, celda, fuerza):
    r = Image.fromarray(g.normal(0, 1, (max(2, h // celda + 1), max(2, w // celda + 1))).astype('f4')).resize((w, h), Image.BICUBIC)
    return np.asarray(r)[:, :, None] * fuerza


def vidrio(g, w, h):
    """Vidrio oscuro con el reflejo borroso de los arboles y del cielo de la avenida."""
    y = np.linspace(0, 1, h)[:, None, None]
    im = np.array([38., 50, 52]) * (1.25 - .5 * y) * np.ones((h, w, 1))
    copa = np.clip(ruido(g, w, h, 46, 1) + ruido(g, w, h, 17, .6) - .1, 0, 1.6)
    im += copa * np.array([13., 24, 15]) * (1 - .55 * y)
    claro = np.clip(ruido(g, w, h, 60, 1) - .95, 0, 1)
    im += claro * np.array([70., 82, 86]) * (1 - y)
    return im


def letrero(d, X, Y, m, color):
    d.text((X(3.33), Y(2.5)), 'CAI', font=letra(int(.33 * m)), fill=color)
    d.text((X(2.6), Y(2.415)), 'Tel. 2116777', font=letra(int(.215 * m)), fill=color)
    d.text((X(2.1), Y(2.535)), 'ROSALES', font=letra(int(.1 * m)), fill=color)


def dibujos():
    g = np.random.default_rng(76)
    hoja = Image.new('RGB', (1024, 1024), (150, 147, 136))

    def pone(nombre, im):
        x, y, w, h = D[nombre]
        im = im if isinstance(im, Image.Image) else Image.fromarray(np.clip(im, 0, 255).astype('u1'))
        im = im.resize((w, h), Image.LANCZOS)
        hoja.paste(im.resize((w + 8, h + 8)), (x - 4, y - 4))   # orilla repetida, para que de lejos no se mezclen
        hoja.paste(im, (x, y))
    MARCO = (25, 29, 31)

    def marco(im, xs, ys, grueso):
        d = ImageDraw.Draw(im)
        for x in xs:
            d.rectangle([x - grueso / 2, 0, x + grueso / 2, im.height], fill=MARCO)
            d.line([x - grueso / 2, 0, x - grueso / 2, im.height], fill=(58, 64, 66), width=2)
        for y in ys:
            d.rectangle([0, y - grueso / 2, im.width, y + grueso / 2], fill=MARCO)
            d.line([0, y - grueso / 2, im.width, y - grueso / 2], fill=(62, 68, 70), width=2)
        return d

    # Frente: quien mira ve el sur a la izquierda. 3,72 m de ancho y 1,49 de alto.
    W, H = 2048, 820
    m = W / 3.72
    X = lambda a: (A1 - a) * m
    Y = lambda h: (DINTEL - h) / (DINTEL - SILLAR) * H
    im = Image.fromarray(np.clip(vidrio(g, W, H), 0, 255).astype('u1'))
    d = ImageDraw.Draw(im)
    for a, b, h0, h1, c in ((3.1, 2.2, 1.13, 1.42, (22, 34, 27)), (1.3, .95, 1.13, 1.5, (30, 36, 38)), (2.9, 1.6, 1.13, 1.22, (52, 56, 55))):   # mostrador y sillas, apenas
        d.rectangle([X(a), Y(h1), X(b), Y(h0)], fill=c)
    im = im.filter(ImageFilter.GaussianBlur(7))
    d = marco(im, [X(a) for a in (4.47, 3.42, 1.52, .81)], [Y(h) for h in (DINTEL - .03, 2.17, SILLAR + .03)], 34)
    letrero(d, X, Y, m, (214, 219, 218))
    r, cx, cy = .15 * m, X(4.08), Y(1.93)
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(196, 212, 214))
    d.ellipse([cx - r * .78, cy - r * .78, cx + r * .78, cy + r * .78], outline=(74, 120, 128), width=9)
    d.polygon([(cx - r * .4, cy - r * .4), (cx + r * .4, cy - r * .4), (cx + r * .34, cy + r * .16), (cx, cy + r * .52), (cx - r * .34, cy + r * .16)], fill=(74, 128, 112))
    d.rectangle([X(3.28), Y(1.37), X(3.2), Y(1.27)], fill=(206, 212, 206))
    pone('frente', im)
    # Costados de la garita.
    for nombre, hojas_ in (('norte', 1), ('sur', 2)):
        im = Image.fromarray(np.clip(vidrio(g, 480, 640), 0, 255).astype('u1'))
        d = marco(im, [12, 468] + ([240] if hojas_ == 2 else []), [14, 640 * .3, 626], 24)
        if nombre == 'sur':
            for y in (300, 420):
                d.rectangle([80, y, 160, y + 90], fill=(176, 190, 192))
                d.rectangle([90, y + 10, 150, y + 40], fill=(60, 104, 150))
        pone(nombre, im)
    im = Image.fromarray(np.clip(vidrio(g, 280, 640) * 1.5, 0, 255).astype('u1'))   # puerta: vidrio arriba, lamina abajo
    d = marco(im, [14, 266], [14, 640 * .13, 640 * .55], 30)
    d.rectangle([28, 640 * .57, 252, 628], fill=(47, 41, 36))
    d.rectangle([222, 380, 244, 410], fill=(150, 150, 146))
    pone('puerta', im)
    im = Image.fromarray(np.clip(np.full((320, 320, 3), 44.) + ruido(g, 320, 320, 30, 4), 0, 255).astype('u1'))   # persiana cerrada
    d = ImageDraw.Draw(im)
    for y in range(0, 320, 16):
        d.line([0, y, 320, y], fill=(30, 31, 32), width=4)
    d.rectangle([0, 0, 319, 319], outline=(24, 25, 26), width=14)
    pone('ventana', im)
    # Senal del IDU.
    im = Image.new('RGB', (480, 608), (222, 224, 220))
    d = ImageDraw.Draw(im)
    d.rectangle([10, 10, 470, 598], outline=(40, 40, 42), width=6)
    d.rectangle([70, 40, 410, 390], fill=(52, 53, 56))
    d.rectangle([40, 60, 66, 390], fill=(110, 111, 113))
    d.line([(150, 360), (150, 150), (170, 110), (250, 110), (280, 150), (280, 360)], fill=(222, 224, 220), width=34, joint='curve')
    d.line([(215, 360), (215, 190)], fill=(222, 224, 220), width=26)
    d.line([(330, 300), (400, 380)], fill=(222, 224, 220), width=26)
    for y, s in ((424, 'AV CIRCUNVALAR'), (500, 'AL NORTE')):
        f = letra(50)
        d.text((240 - d.textlength(s, font=f) / 2, y), s, font=f, fill=(34, 35, 38))
    pone('idu', im)
    # Banderas.
    for nombre, franjas in (('policia', [(24, 96, 56), (24, 96, 56), (236, 238, 232)]), ('colombia', [(244, 200, 24), (244, 200, 24), (22, 60, 140), (186, 26, 40)]),
                            ('bogota', [(244, 200, 24), (206, 34, 40)])):
        im = Image.new('RGB', (408, 200))
        d = ImageDraw.Draw(im)
        for i, c in enumerate(franjas):
            if nombre == 'bogota':
                d.rectangle([0, 0, 204, 200], fill=franjas[0]) if i == 0 else d.rectangle([204, 0, 408, 200], fill=c)
            else:
                d.rectangle([0, i * 200 / len(franjas), 408, (i + 1) * 200 / len(franjas)], fill=c)
        if nombre == 'policia':
            d.ellipse([160, 50, 248, 150], fill=(222, 186, 60), outline=(240, 240, 236), width=6)
        onda = 1 + .16 * np.sin(np.linspace(0, 11, 408))[None, :, None]
        pone(nombre, np.asarray(im) * onda)
    # Base metalica gris, con la junta de la puerta y la chapa.
    im = np.array([140., 144, 148]) + ruido(g, 1024, 300, 90, 3) + g.normal(0, 1.5, (300, 1024, 1))
    im[270:] *= np.linspace(1, .8, 30)[:, None, None]
    im = Image.fromarray(np.clip(im, 0, 255).astype('u1'))
    d = ImageDraw.Draw(im)
    x = 1024 * (A1 - 3.5) / (A1 - A0)
    d.line([x, 0, x, 300], fill=(70, 73, 76), width=7)
    d.rectangle([x - 20, 90, x - 8, 130], fill=(40, 42, 44))
    d.rectangle([800, 70, 826, 96], fill=(52, 54, 56))
    d.line([0, 4, 1024, 4], fill=(104, 108, 111), width=8)
    pone('base', im)
    im = np.array([186., 177, 160]) + ruido(g, 1024, 276, 60, 4) + g.normal(0, 1.5, (276, 1024, 1))   # cielo raso
    im[:, ::171] *= .84
    pone('cielo', im)
    im = np.array([222., 194, 150]) + ruido(g, 480, 592, 90, 7) + ruido(g, 480, 592, 25, 3) + g.normal(0, 2.5, (592, 480, 1))   # panete amarillo
    chorro = np.clip(np.asarray(Image.fromarray(g.normal(0, 1, (1, 60)).astype('f4')).resize((480, 1), Image.BICUBIC))[0], 0, 2)
    im -= (chorro[None, :] * np.linspace(1, 0, 592)[:, None] ** 2.5)[:, :, None] * 20
    im[520:] *= np.linspace(1, .8, 72)[:, None, None]
    pone('amarillo', im)
    im = np.array([104., 99, 90]) + ruido(g, 240, 280, 40, 6) + g.normal(0, 3, (280, 240, 1))   # muro a la sombra
    im[::47] *= .8
    pone('muro', im)
    im = Image.fromarray(np.clip(np.array([176., 176, 166]) + ruido(g, 240, 280, 50, 5), 0, 255).astype('u1'))   # gabinete de telefonos
    d = ImageDraw.Draw(im)
    d.rectangle([3, 3, 236, 276], outline=(120, 120, 114), width=5)
    d.line([120, 0, 120, 280], fill=(112, 112, 106), width=4)
    for x in (30, 150):
        for y in (50, 62, 74, 200, 212, 224):
            d.line([x, y, x + 60, y], fill=(138, 138, 131), width=4)
    d.rectangle([126, 130, 134, 160], fill=(50, 50, 48))
    pone('gabinete', im)
    im = np.array([214., 214, 210]) + ruido(g, 240, 296, 60, 6)
    im[:, ::30] *= .88
    pone('techo', im)
    for nombre, c in (('azul', (28, 44, 92)), ('pintura', (214, 164, 32)), ('negro', (34, 36, 37)), ('verde', (30, 92, 62))):
        pone(nombre, np.array(c, float) + ruido(g, 60, 70, 20, 3))
    return np.asarray(hoja)


def luces():
    """Hoja de luces, la octava fila: la garita prendida por dentro y los bombillos del alero. Negro es apagado."""
    hoja, g = Image.new('RGB', (512, 512)), np.random.default_rng(3)
    W, H = 2048, 820
    x, y = np.linspace(0, 1, W)[None, :], np.linspace(0, 1, H)[:, None]
    f = (.34 + .3 * np.exp(-((x - .62) / .3) ** 2)) * (1.05 - .5 * y)
    im = Image.fromarray(np.clip(f[:, :, None] * np.array([232., 236, 214]) + ruido(g, W, H, 160, 5), 0, 255).astype('u1'))
    d, m = ImageDraw.Draw(im), W / 3.72
    X, Y = lambda a: (A1 - a) * m, lambda h: (DINTEL - h) / (DINTEL - SILLAR) * H
    d.rectangle([X(3.1), Y(1.42), X(2.2), H], fill=(20, 24, 20))   # mostrador
    d.rectangle([X(1.3), Y(1.5), X(.95), H], fill=(24, 26, 26))
    for a in (4.47, 3.42, 1.52, .81):
        d.rectangle([X(a) - 17, 0, X(a) + 17, H], fill=0)
    for h in (DINTEL - .03, 2.17, SILLAR + .03):
        d.rectangle([0, Y(h) - 17, W, Y(h) + 17], fill=0)
    hoja.paste(im.crop((1180, 0, 1680, H)).resize((120, 192), Image.LANCZOS), (0, 200))   # los costados, sin letrero
    letrero(d, X, Y, m, (255, 255, 250))
    hoja.paste(im.resize((512, 192), Image.LANCZOS), (0, 0))
    r = np.hypot(*np.mgrid[-1:1:100j, -1:1:100j])[:, :, None]
    hoja.paste(Image.fromarray((np.clip(1.25 - r, 0, 1) ** .7 * np.array([255, 246, 222])).astype('u1')), (200, 210))
    return hoja


def prende():
    """Agrega la capa y las luces al final de luces.bin."""
    R = hojas()
    ruta, i = PISTA / 'luces.webp', len(R['l'])
    assert i < 64
    hoja = Image.open(ruta).convert('RGB')
    hoja.paste(luces(), (i % 8 * 512, i // 8 * 512))
    hoja.save(ruta, quality=90, method=5)
    R['l'].append(LUZ)
    JS.write_text(re.sub(r'export const sheets=\{.*\}\n', lambda _: 'export const sheets=' + json.dumps(R, separators=(',', ':')) + '\n', JS.read_text('utf8')), 'utf8')
    W, L = Piezas(dict(R, a=R['l'], b=[], c=[])), lee(PISTA / 'luces.bin')

    def pone(q, uv, m):
        W.cara([pt(*x) for x in q], [[u / 512, v / 512] for u, v in uv], m, LUZ, L[0]['t'])
    b = B0 - .03
    pone([(A1, b, SILLAR), (A0, b, SILLAR), (A0, b, DINTEL), (A1, b, DINTEL)], [(1, 191), (511, 191), (511, 1), (1, 1)], -N)
    for a, s in ((A0 - .03, -1), (A1 + .03, 1)):
        p, q = (B0, 2.42) if s < 0 else (2.42, B0)
        pone([(a, p, SILLAR), (a, q, SILLAR), (a, q, DINTEL), (a, p, DINTEL)], [(1, 391), (119, 391), (119, 201), (1, 201)], T * s)
    for a, x, h in LAMPARAS:
        r = .3
        pone([(a - r, x - r, h - .05), (a + r, x - r, h - .05), (a + r, x + r, h - .05), (a - r, x + r, h - .05)], [(202, 212), (298, 212), (298, 308), (202, 308)], -UP)
    guarda(PISTA / 'luces.bin', une(L, [dict(m, k='l') for x in W.mallas().values() for m in x]))


# --- Piezas ----------------------------------------------------------------
def pt(a, b, h):
    return ORIGEN + T * a + N * b + UP * h


class Obra:
    def __init__(self, Z):
        self.Z = Z

    def cara(self, q, dibujo, mira, tipo='medio', trozo=(0, 0, 1, 1)):
        """q: abajo izquierda, abajo derecha, arriba derecha, arriba izquierda, como lo ve quien esta al frente."""
        x, y, w, h = D[dibujo]
        u0, v0, u1, v1 = trozo
        X = [x + 1 + (w - 2) * u for u in (u0, u1, u1, u0)]
        Y = [y + 1 + (h - 2) * v for v in (v1, v1, v0, v0)]
        self.Z.cara([pt(*p) for p in q], [[i / 1024, j / 1024] for i, j in zip(X, Y)], T * mira[0] + N * mira[1] + UP * mira[2], PIEL, tipo)

    def pared(self, eje, val, p0, p1, h0, h1, dibujo, signo, trozo=(0, 0, 1, 1), h1b=None):
        """Pano vertical. eje 'b': mira hacia la avenida (signo -1) o al parque; eje 'a': hacia el norte (-1) o el sur."""
        izq, der = (p1, p0) if (signo < 0) == (eje == 'b') else (p0, p1)
        f = (lambda s, h: (s, val, h)) if eje == 'b' else (lambda s, h: (val, s, h))
        alto = lambda s: h1 if h1b is None or s == p0 else h1b
        self.cara([f(izq, h0), f(der, h0), f(der, alto(der)), f(izq, alto(izq))], dibujo, (0, signo, 0) if eje == 'b' else (signo, 0, 0), trozo=trozo)

    def bloque(self, a0, a1, b0, b1, h0, h1, dibujo, tapa=None, bajo=False, trozo=(0, 0, 1, 1)):
        self.pared('b', b0, a0, a1, h0, h1, dibujo, -1, trozo)
        self.pared('b', b1, a0, a1, h0, h1, dibujo, 1, trozo)
        self.pared('a', a0, b0, b1, h0, h1, dibujo, -1, trozo)
        self.pared('a', a1, b0, b1, h0, h1, dibujo, 1, trozo)
        self.cara([(a1, b0, h1), (a0, b0, h1), (a0, b1, h1), (a1, b1, h1)], tapa or dibujo, (0, 0, 1), trozo=trozo)
        if bajo:
            self.cara([(a1, b0, h0), (a0, b0, h0), (a0, b1, h0), (a1, b1, h0)], tapa or dibujo, (0, 0, -1), trozo=trozo)

    def disco(self, c, u, v, r, dibujo, mira):
        t = np.linspace(0, 2 * np.pi, 9)
        p = [tuple(np.array(c) + np.array(u) * r * np.cos(x) + np.array(v) * r * np.sin(x)) for x in t]
        for i in (0, 2, 4, 6):
            self.cara([c, p[i], p[i + 1], p[i + 2]], dibujo, mira, trozo=(.3, .3, .7, .7))

    def tubo(self, puntos, r, textura='negro'):
        P = [np.array(p, float) for p in puntos]
        for p, q in zip(P, P[1:]):
            d = (q - p) / np.linalg.norm(q - p)
            e = np.cross(d, [0, 0, 1.] if abs(d[2]) < .9 else [1., 0, 0])
            e /= np.linalg.norm(e)
            f = np.cross(d, e)
            p, q = p - d * r * .6, q + d * r * .6   # los tramos se montan en los codos
            for x, y in ((e, f), (f, -e), (-e, -f), (-f, e)):
                m = (x + y) * r
                k = (x - y) * r
                self.cara([p + m, p + k, q + k, q + m], textura, tuple(x), trozo=(.3, .3, .7, .7))


def techo_h(b):
    return 3.12 - .3 * b / LARGO


def edificio(O):
    # Garita: base de lamina gris y vidrio con marco oscuro.
    O.pared('b', B0, A0, A1, -.35, SILLAR, 'base', -1)
    O.pared('b', B0, A0, A1, SILLAR, DINTEL, 'frente', -1)
    for a, s, dib in ((A0, -1, 'norte'), (A1, 1, 'sur')):
        O.pared('a', a, B0, 2.42, -.35, SILLAR, 'base', s, (.35, 0, .7, 1))
        O.pared('a', a, B0, 2.42, SILLAR, DINTEL, dib, s)
    # Costado norte: puerta, persiana y el muro amarillo, que sube por encima del techo.
    O.pared('a', A0 + .14, 2.42, 3.52, -.35, 2.36, 'puerta', -1)
    O.pared('a', A0, 2.42, 3.52, 2.36, DINTEL, 'negro', -1)
    O.cara([(A0, 2.42, 2.36), (A0 + .14, 2.42, 2.36), (A0 + .14, 3.52, 2.36), (A0, 3.52, 2.36)], 'negro', (0, 0, -1))
    O.pared('b', 2.42, A0, A0 + .14, -.35, 2.36, 'base', 1, (.4, 0, .45, 1))
    M0, M1, W0, W1 = A0 - .03, A0 + .37, 3.52, 8.05
    tope = lambda b: 3.47 + .23 * (b - W0) / (W1 - W0)
    for a, s in ((M0, -1), (M1, 1)):
        O.pared('a', a, W0, W1, -1.1, tope(W0), 'amarillo', s, h1b=tope(W1))
    for b, s in ((W0, -1), (W1, 1)):
        O.pared('b', b, M0, M1, -1.1, tope(b), 'amarillo', s, (.4, 0, .6, 1))
    O.cara([(M1, W0, tope(W0)), (M0, W0, tope(W0)), (M0, W1, tope(W1)), (M1, W1, tope(W1))], 'amarillo', (0, 0, 1), trozo=(.1, .1, .3, .9))
    O.pared('a', M0 - .02, 3.56, 5.06, 1.2, 2.46, 'ventana', -1)
    # Occidente: muro bajo claro con una ventanita, y franja oscura hasta el techo.
    B2 = 7.15
    O.pared('b', B2, M1, A1, -1.1, 2.1, 'amarillo', 1)
    O.pared('b', B2, M1, A1, 2.1, DINTEL + .1, 'negro', 1)
    O.pared('b', B2 + .02, 2.0, 3.6, 1.24, 1.76, 'ventana', 1)
    # Costado sur, bajo el alero: panel azul, tablero amarillo y muro oscuro.
    O.pared('a', A1, 2.42, 3.5, -.35, DINTEL, 'azul', 1)
    O.pared('a', A1, 3.5, B2, -1.1, DINTEL + .1, 'muro', 1)
    O.bloque(A1, A1 + .06, 3.52, 4.18, -.3, 1.15, 'pintura')
    for b in (1.42, 1.94):   # canecas verdes
        O.bloque(A1 + .08, A1 + .55, b, b + .46, .02, 1.0, 'verde')
        O.bloque(A1 + .05, A1 + .58, b - .03, b + .49, 1.0, 1.07, 'negro')
    # Muro amarillo del patio de motos, con una franja abierta.
    for a0, a1, h0, h1 in ((A1, 8.05, -1.3, 1.25), (A1, 8.05, 1.78, 2.15), (A1, 4.72, 1.25, 1.78), (6.4, 8.05, 1.25, 1.78)):
        O.bloque(a0, a1, 7.3, 7.46, h0, h1, 'amarillo', bajo=True, trozo=(.05, .1, .95, .8))
    # Techo: hoja blanca arriba, canto delgado y cielo raso que baja hacia las paredes.
    E, H = [(0, 0), (ANCHO, 0), (ANCHO, LARGO), (0, LARGO)], .12
    O.cara([(ANCHO, 0, techo_h(0)), (0, 0, techo_h(0)), (0, LARGO, techo_h(LARGO)), (ANCHO, LARGO, techo_h(LARGO))], 'techo', (0, 0, 1))
    I = [(A0, B0), (A1, B0), (A1, B2), (A0, B2)]
    for i, m in enumerate(((0, -1, 0), (1, 0, 0), (0, 1, 0), (-1, 0, 0))):
        (a, b), (c, d) = E[i], E[(i + 1) % 4]
        O.cara([(a, b, techo_h(b) - H), (c, d, techo_h(d) - H), (c, d, techo_h(d)), (a, b, techo_h(b))], 'cielo', m, trozo=(0, .1, 1, .25))
        (p, q), (r, s) = I[i], I[(i + 1) % 4]
        O.cara([(a, b, techo_h(b) - H), (c, d, techo_h(d) - H), (r, s, DINTEL), (p, q, DINTEL)], 'cielo', (0, 0, -1))
    for a, b, h in LAMPARAS:   # luces del alero
        O.disco((a, b, h - .02), (1, 0, 0), (0, 1, 0), .17, 'techo', (0, 0, -1))
    for a, b, m in ((.42, .42, (-.6, -.8, -.15)), (ANCHO - .35, .4, (.5, -.86, -.15))):   # cornetas de las esquinas
        m = np.array(m) / np.linalg.norm(m)
        u = np.array([-m[1], m[0], 0]) / np.hypot(m[0], m[1])
        v = np.cross(m, u)
        c = np.array([a, b, 2.66])
        t = np.linspace(0, 2 * np.pi, 9)
        aro = [c + (u * np.cos(x) + v * np.sin(x)) * .19 for x in t]
        cola = [c - m * .22 + (u * np.cos(x) + v * np.sin(x)) * .06 for x in t]
        for i in range(8):
            n = u * np.cos((t[i] + t[i + 1]) / 2) + v * np.sin((t[i] + t[i + 1]) / 2)
            O.cara([aro[i], aro[i + 1], cola[i + 1], cola[i]], 'gabinete', tuple(n), trozo=(.6, .3, .9, .5))
            O.cara([cola[i], cola[i + 1], aro[i + 1], aro[i]], 'gabinete', tuple(m - n), trozo=(.6, .3, .9, .5))
        O.disco(tuple(c - m * .1), tuple(u), tuple(v), .1, 'negro', tuple(m))
        O.tubo([c - m * .1, (a, b, 2.95)], .015)


def banderas(O):
    for i, (a, nombre) in enumerate(((6.9, 'policia'), (7.3, 'colombia'), (7.7, 'bogota'))):
        O.tubo([(a, 7.6, -.9), (a, 7.6, 5.3)], .03, 'gabinete')
        # Caidas, con dos pliegues.
        borde = [(0, 0), (.16, -.07), (.3, .06), (.44, -.03)]
        for (x0, y0), (x1, y1), u in zip(borde, borde[1:], (0, 1 / 3, 2 / 3)):
            q = [(a + x0, 7.6 + y0, 4.0 - x0 * .5), (a + x1, 7.6 + y1, 4.0 - x1 * .5), (a + x1, 7.6 + y1, 5.2 - x1 * 1.1), (a + x0, 7.6 + y0, 5.2 - x0 * 1.1)]
            m = np.array([-(y1 - y0), x1 - x0, 0])
            for s in (1, -1):
                O.cara(q, nombre, tuple(m * s), trozo=(u, 0, u + 1 / 3, 1))


def alrededor(Z, O, suelo):
    """Gabinete, senal, ciclo-aros, materas, el pilar de ladrillo y los faroles."""
    O.bloque(2.4, 3.56, -1.24, -.56, -.15, .96, 'gabinete')
    O.bloque(2.78, 3.5, -1.18, -.62, .96, 2.02, 'gabinete')
    O.tubo([(5.35, -1.95, -.2), (5.35, -1.95, 2.62)], .035, 'gabinete')
    O.bloque(5.31, 5.39, -2.27, -1.63, 1.8, 2.6, 'gabinete', bajo=True, trozo=(.05, .3, .4, .6))
    O.pared('a', 5.3, -2.27, -1.63, 1.8, 2.6, 'idu', -1)
    for a in (.55, 7.95):
        t = np.linspace(0, np.pi, 9)
        y = float(suelo(a, -2.4))
        O.tubo([(a, -2.0, y - .1)] + [(a, -2.42 + .42 * np.cos(x), y + .26 + .42 * np.sin(x)) for x in t] + [(a, -2.84, y - .1)], .03, 'negro')
    for a, b in ((-.62, .62), (-1.75, 1.25)):
        y = float(suelo(a, b))
        O.bloque(a - .29, a + .29, b - .29, b + .29, y - .1, y + .56, 'gabinete', tapa='negro', trozo=(.05, .3, .4, .6))
        for u in ((1, 0), (0, 1), (.7, .7), (.7, -.7)):   # la mata, en cuatro planos cruzados
            u = np.array(u) * .33
            q = [pt(a + s * u[0], b + s * u[1], y + h) for s, h in ((-1, .57), (1, .57), (1, 1.3), (-1, 1.3))]
            Z.cara(q, [[.1, 0], [.6, 0], [.6, .85], [.1, .85]], T * u[1] + N * u[0], 'i_hiedra', 'cerca')   # de cabeza: lo disparejo queda arriba
    # Pilar de ladrillo con remate curvo.
    a0, a1, b0, b1 = -4.2, -3.62, 3.4, 4.36
    y = float(suelo(-3.9, 3.9))
    for eje, val, p0, p1, s in (('a', a0, b0, b1, -1), ('a', a1, b0, b1, 1), ('b', b0, a0, a1, -1), ('b', b1, a0, a1, 1)):
        f = (lambda p, h: pt(p, val, h)) if eje == 'b' else (lambda p, h: pt(val, p, h))
        arco = (p0, .0), (p0 + (p1 - p0) * .25, .13), ((p0 + p1) / 2, .18), (p0 + (p1 - p0) * .75, .13), (p1, .0)
        alto = 1.92
        for (p, h), (q, k) in zip(arco, arco[1:]):
            h, k = (0, 0) if eje == 'a' else (h, k)
            Z.cara([f(p, y - .4), f(q, y - .4), f(q, y + alto + k), f(p, y + alto + h)], [[p / 3, (y + .4) / 3], [q / 3, (y + .4) / 3], [q / 3, -(alto + k) / 3], [p / 3, -(alto + h) / 3]],
                   T * s if eje == 'a' else N * s, 'lad_osc', 'medio')
        if eje == 'b' and s < 0:
            for (p, h), (q, k) in zip(arco, arco[1:]):
                Z.cara([pt(p, b0, y + alto + h), pt(q, b0, y + alto + k), pt(q, b1, y + alto + k), pt(p, b1, y + alto + h)], [[p / 3, 0], [q / 3, 0], [q / 3, .32], [p / 3, .32]], UP, 'lad_osc', 'medio')
    # Farol del prado y el segundo poste de concreto, con su cruceta y el transformador.
    y = float(suelo(12.2, 2.4))
    O.tubo([(12.2, 2.4, y - .3), (12.2, 2.4, y + 7.2), (12.1, 1.9, y + 7.8), (11.9, 1.0, y + 8.0)], .05, 'gabinete')
    O.bloque(11.75, 12.05, .45, 1.05, y + 7.93, y + 8.08, 'gabinete', bajo=True)
    p, q = pt(7.67, -1.56, 0), pt(5.85, -1.56, 0)
    fuste(Z, p[0], p[2], p[1] - .3, p[1] + 10.3, .19, .115)
    O.bloque(5.46, 8.06, -1.62, -1.5, 8.5, 8.64, 'gabinete', bajo=True, trozo=(.05, .3, .4, .6))
    O.bloque(6.45, 7.05, -1.85, -1.3, 8.66, 9.5, 'gabinete', bajo=True, trozo=(.05, .3, .4, .6))
    for u in (-.5, 0, .5):
        cable(Z, pt(5.85, -1.56 + u, 9.75), pt(7.67, -1.56 + u, 9.75), .06, .028)
    return [(7.67, -1.56), (12.2, 2.4)]


def tapete(Z, suelo, borde, piel, alza, escala):
    """Suelo nuevo pegado al terreno, cortado en cuadros de medio metro."""
    g, (a0, b0, a1, b1) = Polygon(borde), Polygon(borde).bounds
    p = lambda a, b: pt(a, b, float(suelo(a, b)) + alza)
    # El pasto va y vuelve como en un espejo, para que no se vea la orilla del dibujo. 7,5 m son diez cuadros justos.
    uv = lambda x: .01 + .98 * abs((x / escala) % 2 - 1) if escala == 7.5 else x / escala
    for i in np.arange(np.floor(a0 / .75), np.ceil(a1 / .75)) * .75:
        for j in np.arange(np.floor(b0 / .75), np.ceil(b1 / .75)) * .75:
            c = g.intersection(box(i, j, i + .75, j + .75))
            for x in getattr(c, 'geoms', [c]):
                if x.geom_type != 'Polygon' or x.area < 1e-4:
                    continue
                q = np.array(x.convex_hull.exterior.coords)[:-1] if x.convex_hull.area < x.area * 1.02 else None
                if q is None:
                    from shapely.ops import triangulate
                    trozos = [np.array(t.exterior.coords)[:3] for t in triangulate(x) if x.contains(t.representative_point())]
                else:
                    trozos = [q[[0, k, k + 1]] for k in range(1, len(q) - 1)] if len(q) != 4 else [q]
                for t in trozos:
                    t = np.vstack([t, t[-1:]]) if len(t) == 3 else t
                    W = np.array([p(*r) for r in t])
                    Z.cara(W, [[uv(r[0]), uv(r[1])] for r in t], UP, piel, 'medio')


def bordillo(Z, suelo, linea, alto, piel, ancho=.22, cierra=True):
    """Piedra o concreto que encierra un prado."""
    L = np.array(linea + linea[:1] if cierra else linea, float)
    P = []
    for a, b in zip(L, L[1:]):
        n = max(1, int(np.ceil(np.linalg.norm(b - a) / 1.)))
        P += [a + (b - a) * k / n for k in range(n)]
    P = np.array(P + [L[-1]])
    s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]
    d = np.gradient(P, axis=0)
    if cierra:
        d[0] = d[-1] = P[1] - P[-2]
    n = np.c_[d[:, 1], -d[:, 0]] / np.linalg.norm(d, axis=1)[:, None]
    h = np.array([float(suelo(*q)) for q in P])
    f = lambda k, x, y: pt(*(P[k] + n[k] * x), h[k] + y)
    for k in range(len(P) - 1):
        for x in (ancho / 2, -ancho / 2):
            m = (T * n[k, 0] + N * n[k, 1]) * np.sign(x)
            Z.cara([f(k, x, -.35), f(k + 1, x, -.35), f(k + 1, x, alto), f(k, x, alto)], [[s[k] / 2, .2], [s[k + 1] / 2, .2], [s[k + 1] / 2, 0], [s[k] / 2, 0]], m, piel, 'medio')
        Z.cara([f(k, ancho / 2, alto), f(k + 1, ancho / 2, alto), f(k + 1, -ancho / 2, alto), f(k, -ancho / 2, alto)], [[s[k] / 2, 0], [s[k + 1] / 2, 0], [s[k + 1] / 2, .1], [s[k] / 2, .1]], UP, piel, 'medio')


    for k, x in () if cierra else ((0, -1), (len(P) - 1, 1)):   # las puntas
        Z.cara([f(k, -ancho / 2, -.35), f(k, ancho / 2, -.35), f(k, ancho / 2, alto), f(k, -ancho / 2, alto)], [[0, .2], [.1, .2], [.1, 0], [0, 0]], (T * d[k, 0] + N * d[k, 1]) * x, piel, 'medio')


# Contornos en el piso, en metros a, b.
PRADO = [(8.95, 1.1), (9.6, .55), (12.6, .75), (13.6, 1.5), (13.9, 3), (13.6, 6.4), (12.8, 8.2), (11, 8.8), (9.6, 8.2), (9.2, 5)]
TIERRA = [(-.35, 1.0), (-.95, -.05), (-3.2, .1), (-5.2, 1.7), (-6.7, 3.9), (-7.1, 6), (-6.4, 7.9), (-4.7, 8.8), (-1.2, 8.9), (.6, 8.4), (.72, 3.55), (.3, 2.3)]
LADRILLO = [(-6.5, -2.75), (16.4, -2.75), (16.6, 0), (16.2, 2.2), (15.6, 8.5), (13.9, 8.6), (13.9, 1), (12.6, .3), (9.4, .05), (8.6, -.75), (-1.2, -.75), (-3.4, -.3), (-5.6, 1.3), (-7.0, 3.6), (-8.2, 3.4), (-7.6, 0)]
SENDERO = [(-4.7, 9.5), (13.3, 9.85), (13.3, 11.95), (-4.7, 11.6)]     # el del parque, por detras
PARQUE = [(-4.7, 11.6), (13.3, 11.95), (13.2, 33), (-4.6, 33)]
GRIS = [(8.6, -.75), (9.4, .05), (8.9, 1.05), (9.15, 5), (9.5, 8.2), (8.6, 9.75), (.6, 9.6), (.72, 3.5), (.3, 2.3), (-.35, 1), (-1.2, -.75)]


def principal():
    assert PIEL not in hojas()['a'], 'ya se corrio'
    P, F, _, I, nombres = carga()
    R = hojas()
    c = P[F].mean(1)
    en = np.linalg.norm(c[:, [0, 2]] - ORIGEN[[0, 2]], axis=1) < 45
    tipo = np.array([x[2] for x in nombres])[I[:, 0]]
    hoja = np.array([x[3] for x in nombres])[I[:, 0]]
    S = Escena(P, F[en & (tipo == 'suelo')])

    def suelo(a, b):
        i, d = S.rayo(np.array([pt(a + x, b + x / 3, 40.) for x in (0, .02, -.02)]), np.tile([0, -1., 0], (3, 1)))   # por si cae justo en una junta
        assert (i >= 0).any(), (a, b)
        return 40 - d[i >= 0][0]
    L = np.c_[(c - ORIGEN) @ T, (c - ORIGEN) @ N, c[:, 1] - ORIGEN[1]]
    vieja = en & (tipo == 'medio') & (hoja != 'c') & (L[:, 0] > -4.7) & (L[:, 0] < .5) & (L[:, 1] > 4.3) & (L[:, 1] < 11.4)
    capa = np.array([R[k][l] if k in ('a', 'b') else '' for k, l in zip(hoja, I[:, 2])])
    vieja |= en & (tipo == 'cerca') & (capa == 'baranda') & (np.hypot(L[:, 0] + .3, L[:, 1] + .35) < .6)   # caneca que no existe
    monte = en & (tipo == 'suelo') & (capa == 'bosque') & (L[:, 0] > -7.5) & (L[:, 0] < 1) & (L[:, 1] > -1) & (L[:, 1] < 9.5)
    pon('a', {PIEL: dibujos()})
    Z = Piezas(hojas())
    O = Obra(Z)
    edificio(O)
    banderas(O)
    palos = alrededor(Z, O, suelo)
    tapete(Z, suelo, LADRILLO, 'ladrillo', .035, 3)
    tapete(Z, suelo, GRIS, 'anden', .03, 2.4)
    tapete(Z, suelo, PRADO, 'prado', .14, 7.5)
    tapete(Z, suelo, TIERRA, 'tierra', .06, 4)
    tapete(Z, suelo, PARQUE, 'prado', .05, 7.5)
    tapete(Z, suelo, SENDERO, 'ladrillo', .04, 3)
    for a, b in ((9.6, 9.75), (11.7, 11.85)):   # sardineles del sendero
        bordillo(Z, suelo, [(x, a + (b - a) * (x + 4.7) / 9) for x in np.linspace(-4.6, 13.2, 10)], .1, 'concreto', .12, cierra=False)
    bordillo(Z, suelo, PRADO, .24, 'piedra')
    bordillo(Z, suelo, TIERRA[:9], .14, 'concreto', .14, cierra=False)
    M = Z.mallas()
    lejos = pt(5.85, -1.56, 0) - pt(3.7, -2.35, 0)   # el poste de concreto va 2 m mas al sur; sus cuerdas lo siguen
    for j, (ruta, *_) in enumerate(nombres):
        if (en & (I[:, 0] == j)).any():
            M.setdefault(ruta.stem, [])
    movidos = 0
    for banda, nuevas in M.items():
        ruta = PISTA / f'{banda}.bin'
        mallas = lee(ruta)
        k = [x for x in range(len(nombres)) if nombres[x][0].stem == banda]
        for x in k:
            m, s = mallas[nombres[x][1]], I[:, 0] == x
            f = I[s & vieja, 1]
            if m['t'] == 'suelo' and m['k'] == 'a':   # el monte del cantero pasa a tierra pisada, con vertices propios
                w = I[s & monte, 1]
                if len(w):
                    v = m['f'][w].ravel()
                    n0 = len(m['p'])
                    for campo in ('p', 'n', 'uv'):
                        m[campo] = np.concatenate([m[campo], m[campo][v]])
                    m['l'] = np.r_[m['l'], np.full(len(v), R['a'].index('tierra'), m['l'].dtype)]
                    m['f'] = m['f'].copy()
                    m['f'][w] = np.arange(n0, n0 + len(v)).reshape(-1, 3)
            if len(f):
                m['f'] = m['f'].copy()
                m['f'][f] = m['f'][f][:, :1]   # aplastados: los demas conservan su numero
            if m['t'] != 'cerca' or m['r'] or m['k'] not in ('a', 'b'):
                continue
            q = m['p'] - ORIGEN
            a, b, h = q @ T, q @ N, q[:, 1]
            nom = np.array(R[m['k']])[m['l']]
            d = np.hypot(a - 3.7, b + 2.35)
            z = ((nom == 'concreto') & (d < 1.4)) | ((nom == 'paleta') & (h > 4.5) & (d < 24))
            if z.any():
                peso = np.where(nom == 'concreto', 1, np.clip(1 - (d - 1.2) / 20, 0, 1))
                m['p'] = m['p'] + lejos * (peso * z)[:, None]
                movidos += int(z.sum())
        guarda(ruta, une(mallas, nuevas))
    A = types.SimpleNamespace(cerros=False)
    C = lee_tabla(A, 'choques.bin', 8)
    q = np.c_[C[:, 0] / 100, np.zeros(len(C)), C[:, 1] / 100] - ORIGEN
    a, b = q @ T, q @ N
    q2 = np.c_[C[:, 2] / 100, np.zeros(len(C)), C[:, 3] / 100] - ORIGEN
    a2, b2 = q2 @ T, q2 @ N
    casa = (C[:, 6] != 3) & (np.minimum(a, a2) > -4.8) & (np.maximum(a, a2) < .6) & (np.minimum(b, b2) > 4.3) & (np.maximum(b, b2) < 11.4)
    C[casa, 2:4] = C[casa, :2]                     # los de la casa vieja quedan en un punto, bajo tierra
    C[casa, 4:6] = 0
    poste = (C[:, 6] == 3) & (np.hypot(a - 3.7, b + 2.35) < .5)
    C[poste, :2] += np.round(lejos[[0, 2]] * 100).astype(int)
    for (a0, b0), (a1, b1), alto in (((A0, B0), (A1, B0), 2.6), ((A0, B0), (A0, 8.05), 2.6), ((A1, B0), (A1, 7.3), 2.6), ((A0, 8.05), (A1, 7.15), 2.1), ((A1, 7.38), (8.05, 7.38), 2.1),
                                     ((2.4, -1.24), (3.56, -1.24), 2), ((2.4, -.56), (3.56, -.56), 2), ((-4.2, 3.4), (-4.2, 4.36), 2), ((-3.62, 3.4), (-3.62, 4.36), 2)):
        x, y = pt(a0, b0, 0), pt(a1, b1, 0)
        Z.choques.append([x[0], x[2], y[0], y[2], x[1] - .8, x[1] + alto, 0, 0])
    q = np.array(Z.choques, float).reshape(-1, 8)
    q[:, 4:6] -= 2000
    q[:, :6] = np.round(q[:, :6] * 100)
    palo = [[round(x[0] * 100), round(x[2] * 100), r, 0, round((x[1] - 2001) * 100), round((x[1] - 1992) * 100), 3, 0] for x, r in ((pt(*palos[0], 0), 18), (pt(*palos[1], 0), 7))]
    C = np.vstack([C, q.astype(int), np.array(palo)])
    deja(A, 'choques.bin', C, np.ones(len(C), bool))
    G = lee_tabla(A, 'arboles.bin', 6)
    x = lambda a, b, alza, w, h, k: [round(pt(a, b, 0)[0] * 10), round(pt(a, b, 0)[2] * 10), round((pt(a, b, float(suelo(a, b)) + alza)[1] - 2000) * 20), w, h, k]
    nuevos = [x(9.9, 2.6, .1, 19, 19, 33), x(10.7, 4.9, .1, 92, 78, 18), x(12.9, 7.0, .1, 140, 112, 4),
              x(-5.6, 5.4, 0, 150, 100, 18), x(-2.6, 7.4, 0, 118, 66, 23),
              x(-3.6, 14.5, 0, 150, 104, 7), x(-3.4, 19.8, 0, 112, 78, 4), x(-3.2, 26.2, 0, 112, 78, 18), x(.6, 22.4, 0, 92, 68, 23), x(3.4, 29.5, 0, 124, 88, 0)]   # copas de la ortofoto
    q = np.c_[G[:, 0] / 10, np.zeros(len(G)), G[:, 1] / 10] - ORIGEN
    a, b = q @ T, q @ N
    fuera = (a > -1.4) & (a < 9) & (b > -3) & (b < 9) | (a > -7) & (a < 0) & (b > 0) & (b < 9) & (G[:, 5] > 31)   # y las matas que tapan el pilar
    sitio = np.flatnonzero(fuera)[:len(nuevos)]   # los nuevos usan esos puestos: si cambia la numeracion, todos los demas arboles cambian de forma
    G[sitio] = nuevos[:len(sitio)]
    fuera[sitio] = False
    G = np.vstack([G, np.array(nuevos[len(sitio):]).reshape(-1, 6)])
    pasa = np.r_[~fuera, np.ones(len(G) - len(fuera), bool)]
    deja(A, 'arboles.bin', G, pasa)
    prende()
    print('triangulos quitados', int(vieja.sum()), 'nuevos', sum(len(m['f']) for v in M.values() for m in v), 'choques viejos', int(casa.sum()), 'postes', int(poste.sum()),
          'vertices del poste', movidos, 'arboles quitados', int((~pasa).sum()))


if __name__ == '__main__':
    principal()
