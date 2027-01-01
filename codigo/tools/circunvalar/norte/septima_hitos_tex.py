"""Dibujos de los edificios reconocibles de la Septima (segunda pagina de la hoja h) y sus luces de noche. Los usa septima_hitos.py.

512 x 512 cada uno, la v crece hacia abajo. Casi todos traen ocho franjas: ocho pisos corridos, o ocho tiras distintas que se
escogen por numero. Son dibujos propios, hechos mirando fotos; ninguna foto entra en ellos.
"""
import pathlib
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFont

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from hitos_tex import LETRA, N, Dibujo, hoja  # noqa: F401

P = 1 / 8
LADRILLO = (164, 108, 82)
# Colores lisos, en celdas de 64 x 64 de s_varios.
COLORES = dict(
    ladrillo=LADRILLO, ladrillo_osc=(126, 80, 60), terracota=(142, 72, 50), canela=(196, 156, 120), crema=(214, 198, 166), blanco=(232, 233, 230), blanco_sucio=(206, 206, 200),
    gris=(150, 152, 152), gris_osc=(92, 94, 96), concreto=(158, 154, 146), concreto_osc=(112, 108, 102), carbon=(56, 58, 62), negro=(20, 21, 23), sombra=(34, 32, 32),
    rojo=(126, 24, 34), rojo_vivo=(196, 34, 36), turquesa=(52, 160, 178), verde_limon=(140, 186, 48), verde_osc=(24, 74, 54), azul_marino=(24, 32, 58), azul=(38, 82, 168),
    piedra=(188, 164, 124), piedra_osc=(140, 122, 96), cubierta=(142, 142, 138), cubierta_osc=(76, 78, 80), cubierta_roja=(122, 48, 42), blanca_teja=(214, 214, 210), grama=(76, 104, 46),
    acero=(178, 182, 186), cromo=(206, 210, 214), vidrio_osc=(38, 46, 52), vidrio_verde=(86, 124, 118), vidrio_azul=(64, 98, 126), caoba=(80, 34, 28), agua=(70, 86, 92),
    mango=(206, 172, 118), panete=(178, 170, 156), madera=(120, 82, 50), amarillo=(228, 186, 40),
    # los de septima_116_134.py
    coral=(196, 112, 88), naranja=(214, 118, 44), morado=(104, 62, 150), rosa=(128, 72, 64), lad_rojo=(146, 84, 66), lad_naranja=(172, 112, 82), lad_claro=(186, 150, 116), beige=(204, 184, 160),
    gris_claro=(186, 188, 188), verde=(40, 124, 72), azul_osc=(34, 62, 120), casa_amarilla=(226, 174, 44),
    hueso=(212, 202, 186), bermellon=(206, 62, 36), vidrio_claro=(142, 158, 160), piedra_vieja=(158, 138, 110), cipres=(38, 52, 34))


def celda(n, orilla=.02):
    k = list(COLORES).index(n)
    return k % 8 / 8 + orilla, k // 8 / 8 + orilla, k % 8 / 8 + P - orilla, k // 8 / 8 + P - orilla


def varios():
    d = Dibujo((150, 150, 150), 700)
    for k, c in enumerate(COLORES.values()):
        x, y = k % 8 / 8, k // 8 / 8
        d.rect(x, y, x + P, y + P, c)
    return d.fin(.03, 0)


# --- Ayudas -------------------------------------------------------------------
def ladrillos(d, x0, y0, x1, y1, c, hiladas=None, k=.07):
    """Aparejo: hiladas de tono parejo, piezas sueltas mas claras u oscuras y la junta."""
    n = hiladas or max(4, round((y1 - y0) * 128))
    alto = (y1 - y0) / n
    for i in range(n):
        y = y0 + i * alto
        d.rect(x0, y, x1, y + alto, d.varia(c, k * .5))
        m = max(2, round((x1 - x0) * 40))
        for q in d.r.choice(m, max(1, m // 3), replace=False):
            d.rect(x0 + (x1 - x0) * q / m, y, x0 + (x1 - x0) * (q + 1) / m, y + alto, d.varia(c, k * 1.6))
        d.rect(x0, y + alto * .82, x1, y + alto, np.array(c) * .84)


def vidrios(d, x0, y0, x1, y1, n, marco=(70, 74, 76), g=.003, **k):
    d.rect(x0, y0, x1, y1, marco)
    e = np.linspace(x0, x1, n + 1)
    for a, b in zip(e[:-1], e[1:]):
        d.vidrio(a + g / 2, y0 + g, b - g / 2, y1 - g, **k)


def letrero(d, x0, y0, x1, y1, texto, c, fondo=None, cuanto=.8, prende=.9, fuente=LETRA, gira=False):
    """Texto ajustado a una caja; brilla de noche."""
    if fondo is not None:
        d.rect(x0, y0, x1, y1, fondo)
    w, h = (x1 - x0) * N, (y1 - y0) * N
    if gira:
        w, h = h, w
    t = 200
    f = ImageFont.truetype(fuente, t)
    a = f.getbbox(texto)
    t = max(6, int(t * min(w * cuanto / (a[2] - a[0]), h * cuanto / (a[3] - a[1]))))
    f = ImageFont.truetype(fuente, t)
    a = f.getbbox(texto)
    m = Image.new('L', (max(1, round(w)), max(1, round(h))))
    ImageDraw.Draw(m).text(((w - a[2] - a[0]) / 2, (h - a[3] - a[1]) / 2), texto, font=f, fill=255)
    if gira:
        m = m.transpose(Image.ROTATE_90)
    at = (round(x0 * N), round(y0 * N))
    d.im.paste(tuple(int(v) for v in c), at, m)
    brillo = np.array(c, float)
    brillo = brillo * 255 / max(brillo.max(), 1) * prende
    d.luz.paste(tuple(int(v) for v in brillo), at, m)


def limpio(d):
    """Sin manchas que rompan un letrero."""
    return d.fin(.012, 0)


# --- Ladrillos y muros --------------------------------------------------------
def lad_naranja():
    d = Dibujo(LADRILLO, 701)
    ladrillos(d, 0, 0, 1, 1, LADRILLO, 96)
    return d.fin(.05, .03)


def lad_canela():
    d = Dibujo((196, 154, 118), 702)
    ladrillos(d, 0, 0, 1, 1, (196, 154, 118), 96, .05)
    for y in (.25, .75):
        d.rect(0, y, 1, y + .004, (140, 108, 84))
    return d.fin(.04, .02)


def santafe():
    """Tiras: 0 a 3 rendijas corridas de la torre, 4 ventanas del segundo piso, 5 portico, 6 rendijas cortas, 7 ventana ancha del lado norte."""
    d = Dibujo(LADRILLO, 703)
    ladrillos(d, 0, 0, 1, 1, LADRILLO, 128)
    v = dict(base=(48, 52, 56), cortina=.15, prende=.35, sombra=.3)
    for i in range(4):
        y = i * P
        d.rect(.03, y + P * .30, .97, y + P * .36, (170, 160, 146))
        for a, b in ((.03, .47), (.53, .97)):
            vidrios(d, a, y + P * .36, b, y + P * .56, 6, **v)
    y = 4 * P
    d.rect(.02, y + P * .18, .98, y + P * .24, (176, 172, 160))
    for k in range(5):
        vidrios(d, .03 + k * .195, y + P * .24, .19 + k * .195, y + P * .74, 4, **v)
    y = 5 * P
    d.rect(0, y, 1, y + P * .22, (166, 160, 146))
    d.rect(0, y + P * .22, 1, y + P, (44, 34, 30))
    for k in range(6):
        d.rect(k / 6, y + P * .22, k / 6 + .035, y + P, (140, 76, 50))
        d.vidrio(k / 6 + .05, y + P * .34, k / 6 + .15, y + P, base=(58, 52, 48), cortina=.1, prende=.9, sombra=.2)
    y = 6 * P
    for k in range(5):
        vidrios(d, .04 + k * .19, y + P * .4, .17 + k * .19, y + P * .58, 3, **v)
    y = 7 * P
    vidrios(d, .08, y + P * .3, .92, y + P * .72, 10, **v)
    return d.fin(.045, .02)


def santaana():
    """Santa Ana Medical Center: antepechos de piedra beige y cinta de vidrio azul, 8 pisos por 12 m."""
    d = Dibujo((206, 190, 160), 704)
    for p in range(8):
        y = p * P
        d.rect(0, y, 1, y + P * .42, (208, 192, 162))
        for k in range(8):
            d.rect(k / 8, y, k / 8 + .003, y + P * .42, (176, 160, 132))
        d.rect(0, y + P * .4, 1, y + P * .43, (150, 136, 112))
        vidrios(d, 0, y + P * .43, 1, y + P, 8, marco=(60, 68, 78), base=(54, 84, 116), cortina=.12, prende=.35, sombra=.12)
    return d.fin(.03, .02)


def hampton():
    """8 pisos por 14,4 m: seis paneles de ladrillo con junta gris, ventanas altas corridas de piso en piso y aleros rojos."""
    c = (166, 104, 82)
    d = Dibujo(c, 705)
    ladrillos(d, 0, 0, 1, 1, c, 128, .05)
    for p in range(8):
        y = p * P
        d.rect(0, y, 1, y + .0025, (136, 76, 56))
        for k in range(6):
            x = k / 6
            d.rect(x + .012, y, x + .018, y + P, (142, 132, 122))
            a, b = (x + .02, x + .075) if (p + k) % 2 else (x + .062, x + .117)
            d.rect(a, y, b, y + P, (132, 124, 116))
            d.rect(a, y + P * .30, b, y + P * .92, (196, 200, 200))
            d.vidrio(a + .004, y + P * .33, b - .004, y + P * .9, base=(120, 142, 150), cortina=.55, prende=.4, sombra=.08)
            if (p * 2 + k * 3) % 5 < 2:
                d.rect(a - .008, y + P * .2, b + .008, y + P * .30, (134, 26, 40))
                d.rect(a - .008, y + P * .28, b + .008, y + P * .31, (78, 14, 24))
    return d.fin(.035, .02)


def locales():
    """Pisos bajos, 16 m por tira: 0 locales de pilares crema; 1 salon de vidrio con montantes negros; 2 vitrina con carros; 3 porche con locales; 4 vitrinas altas;
    5 bocas de parqueadero; 6 banco de vidrio; 7 vitrina oscura."""
    d = Dibujo((60, 60, 60), 706)
    r = d.r

    def adentro(y0, y1, piso=(150, 146, 138)):
        d.rect(0, y0, 1, y1, (46, 48, 50))
        d.rect(0, y0 + (y1 - y0) * .78, 1, y1, piso)
        d.dl.rectangle([0, round(y0 * N), N, round(y1 * N)], fill=(84, 78, 66))
        for k in range(24):
            x = r.uniform()
            d.rect(x, y0 + (y1 - y0) * .08, x + .02, y0 + (y1 - y0) * .12, (236, 232, 214))

    def carro(x, y, w, c):
        """Silueta sencilla de lado."""
        a = lambda px, py: (round((x + px * w) * N), round((y - py * w * .4) * N))
        d.d.polygon([a(0, 0), a(0, .42), a(.18, .55), a(.33, 1.), a(.7, 1.), a(.88, .55), a(1, .45), a(1, 0)], fill=c)
        d.d.polygon([a(.24, .55), a(.36, .92), a(.67, .92), a(.8, .55)], fill=(30, 36, 42))
        for q in (.2, .8):
            m, R = a(q, .02), w * .085 * N
            d.d.ellipse([m[0] - R, m[1] - R, m[0] + R, m[1] + R], fill=(18, 18, 18))
            d.d.ellipse([m[0] - R * .55, m[1] - R * .55, m[0] + R * .55, m[1] + R * .55], fill=(150, 152, 154))
    # 0
    adentro(0, P)
    for k in range(4):
        x = k / 4
        d.rect(x + .04, P * .06, x + .25, P * .3, [(40, 44, 48), (66, 60, 54), (90, 84, 76), (46, 56, 60)][k])
        for q in range(5):
            d.rect(x + .04 + q * .042, P * .3, x + .043 + q * .042, P, (170, 172, 172))
        d.rect(x, 0, x + .04, P, (216, 198, 166))
    # 1
    adentro(P, 2 * P, (206, 206, 202))
    for k in range(3):
        carro(.06 + k * .33, 2 * P - .008, .2, [(214, 216, 218), (52, 92, 128), (30, 32, 36)][k])
    for k in range(13):
        d.rect(k / 12 - .003, P, k / 12 + .003, 2 * P, (16, 17, 19))
    for q in (0, .33):
        d.rect(0, P + P * q, 1, P + P * q + .004, (16, 17, 19))
    # 2
    adentro(2 * P, 3 * P)
    for k, c in enumerate([(196, 66, 30), (150, 160, 168), (214, 214, 212), (40, 66, 110)]):
        x = k / 4
        if k < 2:   # pendon del carro
            d.rect(x + .008, 2 * P, x + .242, 3 * P, [(110, 84, 58), (62, 84, 74)][k])
            carro(x + .03, 3 * P - .016, .19, c)
        else:
            carro(x + .02, 3 * P - .005, .15, c)
            carro(x + .13, 3 * P - .003, .11, (64, 66, 70))
        d.rect(x - .006, 2 * P, x + .006, 3 * P, (206, 208, 206))
    # 3
    adentro(3 * P, 4 * P)
    d.rect(0, 3 * P, 1, 3 * P + P * .2, (34, 32, 32))
    for k in range(20):
        c = [(150, 40, 40), (214, 210, 196), (60, 110, 70), (180, 140, 60), (90, 96, 110)][int(r.integers(5))]
        d.rect(k / 20 + .004, 3 * P + P * .36, k / 20 + .046, 3 * P + P * r.uniform(.6, .92), np.array(c) * .75)
    for k in range(21):
        d.rect(k / 20 - .002, 3 * P + P * .2, k / 20 + .002, 4 * P, (120, 122, 122))
    # 4
    adentro(4 * P, 5 * P, (180, 176, 168))
    for k in range(8):
        d.vidrio(k / 8 + .003, 4 * P + .003, (k + 1) / 8 - .003, 5 * P - .004, base=(48, 58, 62), cortina=.3, prende=1., sombra=.1)
        d.rect(k / 8 - .002, 4 * P, k / 8 + .002, 5 * P, (190, 192, 192))
    # 5
    d.rect(0, 5 * P, 1, 6 * P, (30, 28, 27))
    for k in range(4):
        x = k / 4
        d.rect(x, 5 * P, x + .05, 6 * P, (150, 144, 134))
        d.rect(x + .05, 5 * P, x + .25, 5 * P + P * .12, (120, 114, 106))
        d.rect(x + .08, 5 * P + P * .5, x + .22, 5 * P + P * .54, (190, 160, 50))
    # 6
    adentro(6 * P, 7 * P, (190, 186, 178))
    for k in range(10):
        d.rect(k / 10 - .003, 6 * P, k / 10 + .003, 7 * P, (150, 154, 156))
        if r.random() < .5:
            d.rect(k / 10 + .01, 6 * P + P * .25, k / 10 + .09, 6 * P + P * .7, d.varia((150, 36, 46), .3))
    # 7
    d.rect(0, 7 * P, 1, 1, (26, 28, 30))
    for k in range(6):
        d.vidrio(k / 6 + .003, 7 * P + .003, (k + 1) / 6 - .003, 1 - .006, base=(44, 58, 62), cortina=.05, prende=1., sombra=.12, k=.25)
    return d.fin(.015, 0)


def lumina():
    """Tiras de 12 m. 0: vidrio de arriba con banda celeste; 1: vidrio de abajo con baranda; 2: ranuras altas entre paneles blancos; 3: base de ladrillo con vanos;
    4: paneles blancos; 5: caja de vidrio de la esquina; 6 y 7: pantalla."""
    d = Dibujo((226, 227, 224), 707)
    gl = dict(base=(118, 152, 150), cortina=.12, prende=.75, sombra=.06, k=.16)
    for f, y in ((0, 0.), (1, P), (5, 5 * P)):
        vidrios(d, 0, y, 1, y + P, 5, marco=(66, 78, 78), base=(112, 146, 146), cortina=.1, prende=.8, sombra=.05, k=.14)
        d.rect(0, y + P * .55, 1, y + P * .565, (74, 88, 88))
        if f == 0:
            d.rect(0, y + P * .86, 1, y + P, (150, 196, 206))
        if f == 1:
            d.rect(0, y + P * .92, 1, y + P, (196, 200, 198))
    y = 2 * P
    d.rect(0, y, 1, y + P, (228, 229, 226))
    for k in range(6):
        d.vidrio(k / 6 + .05, y, k / 6 + .115, y + P, **gl)
        d.rect(k / 6 + .05, y + P * .86, k / 6 + .115, y + P, (150, 196, 206))
    y = 3 * P
    ladrillos(d, 0, y, 1, y + P, (142, 74, 52), 18, .05)
    for k in range(3):
        d.rect(k / 3 + .06, y + P * .22, k / 3 + .24, y + P * .86, (26, 24, 24))
    y = 4 * P
    d.rect(0, y, 1, y + P, (228, 229, 226))
    for k in range(6):
        d.rect(k / 6, y, k / 6 + .003, y + P, (190, 190, 186))
    # pantalla: manchas de color de un anuncio cualquiera
    r = d.r
    y = 6 * P
    d.rect(0, y, 1, 1, (26, 20, 34))
    d.dl.rectangle([0, round(y * N), N, N], fill=(60, 44, 84))
    for k in range(46):
        x, q, w = r.uniform(-.05, 1), r.uniform(y, 1), r.uniform(.03, .16)
        c = [(96, 54, 160), (206, 60, 120), (60, 40, 110), (230, 160, 80), (40, 90, 170)][int(r.integers(5))]
        a = [round(v * N) for v in (x, max(y, q - w * .4), x + w, min(1, q + w * .4))]
        if a[3] > a[1]:
            for g, m in ((d.d, .8), (d.dl, .75)):
                g.ellipse(a, fill=tuple(int(v * m) for v in c))
    return d.fin(.015, 0)


def hacienda():
    """Casa colonial, 14 m de ancho. Mitad de arriba: segundo piso; mitad de abajo: primero, con su zocalo de piedra."""
    d = Dibujo((228, 228, 224), 708)
    rojo = (128, 26, 32)
    for k in range(3):
        x = k / 3 + .1
        a, b = x, x + .115
        d.rect(a, .10, b, .47, rojo)
        d.vidrio(a + .010, .125, b - .010, .455, base=(74, 40, 40), cortina=.35, prende=.4, sombra=.05)
        d.rect((a + b) / 2 - .005, .12, (a + b) / 2 + .005, .46, rojo)
        for q in np.linspace(.125, .455, 5)[1:-1]:
            d.rect(a + .01, q, b - .01, q + .004, rojo)
        for q in np.linspace(a + .01, b - .01, 9):
            d.rect(q - .0012, .28, q + .0012, .47, (92, 18, 24))
        if k != 1:
            d.rect(a - .006, .56, b + .006, .90, rojo)
            d.vidrio(a + .008, .575, b - .008, .885, base=(52, 40, 42), cortina=.2, prende=.4, sombra=.05)
            for q in np.linspace(a + .008, b - .008, 9):
                d.rect(q - .0014, .575, q + .0014, .89, (196, 190, 184))
            for q in np.linspace(.575, .885, 6):
                d.rect(a + .008, q, b - .008, q + .003, (196, 190, 184))
    d.rect(0, .5, 1, .507, (186, 186, 182))
    d.rect(0, .515, 1, .522, (196, 196, 192))
    for k in range(14):
        d.rect(k / 14, .91, (k + 1) / 14, 1, d.varia((150, 138, 118), .12))
        d.rect(k / 14, .91, k / 14 + .003, 1, (112, 102, 88))
    d.rect(.0, .02, .008, .5, rojo)
    return d.fin(.02, .03)


def patria():
    """Arriba: costado de ladrillo con reticula de concreto (dos modulos de 4 m por dos de 3 m). Abajo: piedra (0,5 a 0,75) y puertas oscuras del foyer."""
    d = Dibujo((158, 92, 64), 709)
    ladrillos(d, 0, 0, 1, .5, (184, 128, 100), 64)
    for x in (0, .5):
        d.rect(x, 0, x + .045, .5, (196, 180, 150))
    for y in (0, .25):
        d.rect(0, y, 1, y + .03, (196, 180, 150))
    r = d.r
    d.rect(0, .5, 1, .75, (150, 128, 96))
    for y in np.arange(.5, .75, .03125):
        x = 0.
        while x < 1:
            w = r.uniform(.04, .12)
            d.rect(x + .002, y + .002, min(1, x + w), min(.75, y + .0305), d.varia((190, 164, 122), .16))
            x += w
    d.rect(0, .75, 1, 1, (48, 40, 38))
    for k in range(8):
        d.rect(k / 8 + .01, .775, k / 8 + .115, .995, (74, 28, 26))
        d.vidrio(k / 8 + .024, .80, k / 8 + .10, .95, base=(66, 48, 40), cortina=0, prende=1., sombra=.05)
    return d.fin(.03, .02)


def torre():
    """Vidrio espejo de la torre sin terminar: 8 pisos por 12 m, con el cielo reflejado."""
    d = Dibujo((128, 148, 160), 710)
    r = d.r
    for p in range(8):
        y = p * P
        for k in range(9):
            d.rect(k / 9 + .002, y, (k + 1) / 9 - .001, y + P, d.varia((134, 156, 168), .05))
        d.rect(0, y + P * .74, 1, y + P * .755, (176, 182, 178))
        d.rect(0, y + P * .985, 1, y + P, (176, 182, 178))
        for k in range(9):
            d.rect(k / 9 - .0015, y, k / 9 + .0015, y + P, (92, 108, 118))
    a, l = d.fin(.09, 0)
    return a, np.zeros_like(l)


def torre_negra():
    """Obra negra: pisos tapados con polisombra oscura, losas apenas mas claras y vanos vacios."""
    d = Dibujo((34, 36, 38), 711)
    r = d.r
    for p in range(8):
        y = p * P
        d.rect(0, y, 1, y + P, d.varia((38, 40, 42), .08))
        d.rect(0, y, 1, y + P * .1, (62, 62, 60))
        for k in range(12):
            d.rect(k / 12, y + P * .1, k / 12 + .003, y + P, (28, 29, 31))
        for k in range(3):
            if r.random() < .3:
                x = r.uniform(0, .9)
                d.rect(x, y + P * .14, x + r.uniform(.03, .09), y + P, (12, 12, 13))
    a, l = d.fin(.05, .03)
    return a, np.zeros_like(l)


def colsubsidio():
    """8 pisos por 12 m: antepecho de ladrillo naranja y cinta de vidrio verde."""
    d = Dibujo((166, 108, 82), 712)
    for p in range(8):
        y = p * P
        ladrillos(d, 0, y, 1, y + P * .5, (176, 100, 68), 14, .05)
        d.rect(0, y + P * .47, 1, y + P * .5, (120, 68, 48))
        vidrios(d, 0, y + P * .5, 1, y + P, 9, marco=(66, 86, 82), base=(74, 128, 122), cortina=.12, prende=.4, sombra=.14, k=.2)
    return d.fin(.03, .02)


def byd():
    """8 pisos por 12 m: fajas de ladrillo claro y delgado, y vidrio entre azul y violeta."""
    d = Dibujo((172, 142, 116), 713)
    for p in range(8):
        y = p * P
        ladrillos(d, 0, y, 1, y + P * .46, (178, 146, 118), 16, .06)
        d.rect(0, y + P * .43, 1, y + P * .47, (108, 86, 70))
        for k in range(9):
            t = [(66, 118, 150), (80, 92, 150), (92, 98, 160), (60, 130, 150)][int(d.r.integers(4))] if k % 3 == 0 else t
            d.rect(k / 9, y + P * .47, (k + 1) / 9, y + P, (40, 46, 60))
            d.vidrio(k / 9 + .002, y + P * .48, (k + 1) / 9 - .002, y + P * .99, base=t, cortina=.05, prende=.4, sombra=.12, k=.12)
    return d.fin(.03, .02)


def vidrio_azul():
    """Edificio de vidrio de la esquina (Davivienda): 8 pisos por 12 m."""
    d = Dibujo((40, 70, 90), 714)
    for p in range(8):
        y = p * P
        for k in range(8):
            d.vidrio(k / 8 + .002, y + .002, (k + 1) / 8 - .002, y + P * .7, base=(48, 92, 118), cortina=.04, prende=.35, sombra=.05, k=.2)
            d.rect(k / 8 + .002, y + P * .7 + .002, (k + 1) / 8 - .002, y + P - .002, d.varia((58, 122, 138), .1))
    return d.fin(.03, 0)


def bmw():
    """Tiras: 0 a 3 lamina perforada gris; 4 a 7 vidrio del BMW Plaza con sus bandas menta (12 m)."""
    d = Dibujo((150, 154, 160), 715)
    for k in range(64):
        y = k / 128
        d.rect(0, y, 1, y + 1 / 128, d.varia((160, 164, 170), .04))
        d.rect(0, y, 1, y + .0022, (112, 116, 122))
    for x in np.arange(0, 1, 1 / 128):
        d.rect(x, 0, x + .0016, .5, (138, 142, 148))
    for x in (0, .25, .5, .75):
        d.rect(x, 0, x + .003, .5, (104, 108, 114))
    for p in range(4, 8):
        y = p * P
        for k in range(9):
            d.vidrio(k / 9 + .002, y + .002, (k + 1) / 9 - .002, y + P * .72, base=(116, 146, 156), cortina=.06, prende=.45, sombra=.05, k=.12)
            d.rect(k / 9 + .002, y + P * .74, (k + 1) / 9 - .002, y + P - .002, d.varia((150, 190, 178), .05))
            if d.r.random() < .16:   # ventana abierta hacia afuera
                d.rect(k / 9 + .012, y + P * .2, (k + 1) / 9 - .012, y + P * .7, (166, 184, 190))
                d.rect(k / 9 + .012, y + P * .7, (k + 1) / 9 - .012, y + P * .745, (28, 34, 38))
    return d.fin(.02, .01)


def palatino():
    """Mitad de arriba: paneles blancos con olas turquesa (24 m por 12 m). Mitad de abajo: lo mismo sobre verde, con pajaros."""
    d = Dibujo((228, 230, 228), 716)
    x = np.linspace(0, 1, 129)
    for m, y0 in ((0, 0.), (1, .5)):
        if m:
            d.rect(0, .5, 1, 1, (226, 229, 228))
            d.d.ellipse([round(.3 * N), round(.47 * N), round(1.0 * N), round(1.2 * N)], fill=(140, 188, 50))
            d.rect(0, .44, 1, .5, (228, 230, 228))
        for k in range(9):
            y = y0 + .03 + k * .052
            c = (44, 160, 184) if k % 3 else (84, 186, 200)
            q = [(round(a * N), round(min(y0 + .496, max(y0 + .002, y + .016 * np.sin(2 * np.pi * (a + k * .13)) + .008 * np.sin(4 * np.pi * a + k))) * N)) for a in x]
            d.d.line(q, fill=c, width=13)
        for a in np.arange(0, 1, 1 / 6):
            d.rect(a, y0, a + .0016, y0 + .5, (170, 176, 176))
        for a in (0, .1666, .3333):
            d.rect(0, y0 + a, 1, y0 + a + .0016, (170, 176, 176))
        r = d.r
        for k in range(6 if m else 2):
            a, b, w = r.uniform(.05, .9), y0 + r.uniform(.08, .42), r.uniform(.02, .035)
            pt = lambda u, v: (round((a + u * w) * N), round((b + v * w) * N))
            d.d.polygon([pt(-1, -.6), pt(0, 0), pt(.9, -.9), pt(.35, .25), pt(1.1, .5), pt(0, .5), pt(-.6, 1.)], fill=(40, 66, 96))
    return d.fin(.015, .01)


def np_lama():
    """Podio de North Point: lamas horizontales grises en franjas claras y oscuras, 8 pisos."""
    d = Dibujo((150, 152, 152), 717)
    for p in range(8):
        y = p * P
        for k in range(12):
            claro = k < 6
            c = (176, 178, 178) if claro else (122, 126, 128)
            d.rect(0, y + k * P / 12, 1, y + (k + 1) * P / 12, d.varia(c, .03))
            d.rect(0, y + k * P / 12, 1, y + k * P / 12 + .0028, (84, 88, 90))
    for x in np.arange(0, 1, 1 / 6):
        d.rect(x, 0, x + .0018, 1, (110, 114, 116))
    return d.fin(.025, .02)


def np_blanca():
    """Torres 1 y 2: fajas blancas y ventana corrida partida por dos columnas grises, 8 pisos por 13 m."""
    d = Dibujo((224, 225, 222), 718)
    for p in range(8):
        y = p * P
        for a, b in ((.02, .31), (.355, .645), (.69, .98)):
            vidrios(d, a, y + P * .42, b, y + P * .97, 3, marco=(120, 122, 122), base=(60, 68, 76), cortina=.15, prende=.35, sombra=.2)
    for x in (.317, .652):
        d.rect(x, 0, x + .03, 1, (170, 168, 154))
    return d.fin(.025, .025)


def np_curva():
    """Torre 3: vidrio gris con listones blancos y machones claros, 8 pisos por 12 m."""
    d = Dibujo((200, 204, 206), 719)
    for p in range(8):
        y = p * P
        vidrios(d, 0, y, 1, y + P, 8, marco=(150, 156, 160), base=(92, 104, 112), cortina=.1, prende=.35, sombra=.1, k=.22)
        d.rect(0, y + P * .78, 1, y + P * .9, (204, 208, 210))
    for x in (0, .5):
        d.rect(x, 0, x + .05, 1, (214, 216, 216))
    return d.fin(.025, .01)


def np_krystal():
    """Krystal: vidrio oscuro de piso a techo, 8 pisos por 12 m."""
    d = Dibujo((40, 48, 54), 720)
    for p in range(8):
        y = p * P
        for k in range(9):
            d.vidrio(k / 9 + .0015, y + .002, (k + 1) / 9 - .0015, y + P * .74, base=(66, 80, 88), cortina=.05, prende=.35, sombra=.04, k=.22)
            d.rect(k / 9 + .0015, y + P * .75, (k + 1) / 9 - .0015, y + P - .001, d.varia((52, 62, 70), .08))
    return d.fin(.04, 0)


def np_torre_e():
    """Torre E: vidrio violeta con antepechos metalicos, 8 pisos por 12 m."""
    d = Dibujo((92, 84, 120), 721)
    for p in range(8):
        y = p * P
        for k in range(10):
            d.vidrio(k / 10 + .0015, y + P * .3, (k + 1) / 10 - .0015, y + P, base=(108, 98, 138), cortina=.03, prende=.3, sombra=.05, k=.13)
        d.rect(0, y, 1, y + P * .3, (134, 126, 154))
        d.rect(0, y, 1, y + P * .05, (190, 186, 200))
    return d.fin(.05, 0)


def np_balcon():
    """Costado con balcones de Krystal y la Torre E: losa clara, vacio oscuro y baranda de vidrio, 8 pisos por 12 m."""
    d = Dibujo((44, 46, 50), 722)
    for p in range(8):
        y = p * P
        vidrios(d, 0, y + P * .1, 1, y + P, 8, marco=(40, 42, 46), base=(48, 54, 60), cortina=.2, prende=.4, sombra=.45)
        d.rect(0, y, 1, y + P * .12, (138, 140, 144))
        d.rect(0, y + P * .66, 1, y + P, (76, 86, 94))
        d.rect(0, y + P * .64, 1, y + P * .67, (150, 154, 158))
    return d.fin(.03, .01)


def bolivar():
    """Hospital: panel de ladrillo entre pares de listones crema, una ventana de tres hojas por panel; 8 pisos por 11 m."""
    c = (160, 104, 80)
    d = Dibujo(c, 723)
    ladrillos(d, 0, 0, 1, 1, c, 128, .05)
    for x in (0, .5):
        for q in (.012, .034):
            d.rect(x + q, 0, x + q + .013, 1, (178, 156, 122))
        d.rect(x + .025, 0, x + .034, 1, (92, 62, 46))
    for p in range(8):
        y = p * P
        d.rect(0, y, 1, y + .003, (120, 70, 50))
        for x in (0, .5):
            d.ventana(x + .14, y + P * .3, x + .41, y + P * .72, 3, marco=(204, 204, 196), base=(74, 84, 86), cortina=.6, prende=.55, sombra=.1)
    return d.fin(.035, .025)


def bh():
    """Hotel bh: concreto gris y cintas de vidrio verdoso con marco blanco; 8 pisos por 12 m."""
    d = Dibujo((108, 110, 114), 724)
    for p in range(8):
        y = p * P
        d.rect(0, y, 1, y + P * .5, d.varia((110, 112, 116), .02))
        d.rect(0, y, 1, y + .002, (78, 80, 84))
        for a, b in ((.05, .47), (.53, .95)):
            d.ventana(a, y + P * .46, b, y + P * .93, 5, marco=(214, 218, 216), base=(92, 142, 128), cortina=.35, prende=.4, sombra=.1, k=.2)
    return d.fin(.03, .03)


def bh_base():
    """Zocalo del bh, tiras de 12 m: 0 a 3 vidrio verde de doble altura con cortinas; 4 a 7 salon del Zeekr House."""
    d = Dibujo((40, 66, 58), 725)
    for p in range(4):
        y = p * P
        vidrios(d, 0, y, 1, y + P, 6, marco=(74, 80, 82), base=(46, 118, 88), cortina=0, prende=.6, sombra=.05, k=.25)
        for k in range(20):
            x = d.r.uniform()
            d.rect(x, y + .004, x + .012, y + P - .004, d.varia((52, 126, 98), .15))
    y = .5
    d.rect(0, y, 1, 1, (58, 62, 66))
    d.dl.rectangle([0, N // 2, N, N], fill=(150, 150, 146))
    d.rect(0, .9, 1, 1, (150, 152, 152))
    for k in range(2):
        x = .1 + k * .5
        a = lambda px, py: (round((x + px * .3) * N), round((.95 - py * .16) * N))
        d.d.polygon([a(0, 0), a(0, .5), a(.2, .62), a(.36, 1), a(.72, 1), a(.92, .6), a(1, .5), a(1, 0)], fill=[(196, 200, 204), (72, 82, 98)][k])
        d.d.polygon([a(.26, .62), a(.38, .94), a(.7, .94), a(.84, .62)], fill=(24, 28, 32))
        for q in (.2, .8):
            m, R = a(q, .02), .026 * N
            d.d.ellipse([m[0] - R, m[1] - R, m[0] + R, m[1] + R], fill=(16, 16, 16))
    for k in range(7):
        d.rect(k / 6 - .003, .5, k / 6 + .003, 1, (150, 154, 156))
    return d.fin(.015, 0)


def usaquen():
    """Usaquen Plaza: paneles gris calido con ventanas sueltas y marcos salidos; 8 pisos por 14 m."""
    c = (160, 152, 146)
    d = Dibujo(c, 726)
    r = d.r
    for y in np.arange(0, 1, P / 4):
        for k in range(12):
            d.rect(k / 12, y, (k + 1) / 12, y + P / 4, d.varia(c, .025))
            d.rect(k / 12, y, k / 12 + .0016, y + P / 4, (120, 112, 108))
        d.rect(0, y, 1, y + .0016, (120, 112, 108))
    for p in range(8):
        y = p * P
        x = .02 + (p % 3) * .05
        while x < .9:
            if r.random() < .38:   # marco salido
                d.rect(x, y + P * .16, x + .13, y + P * .92, (112, 90, 76))
                d.vidrio(x + .014, y + P * .24, x + .118, y + P * .82, base=(136, 146, 156), cortina=.3, prende=.5, sombra=.06)
                x += .17
            else:
                d.rect(x, y + P * .2, x + .05, y + P * .88, (58, 54, 56))
                d.vidrio(x + .004, y + P * .22, x + .046, y + P * .86, base=(128, 138, 148), cortina=.3, prende=.45, sombra=.08)
                x += .085
    return d.fin(.025, .02)


def w_oscuro():
    """Torre del W: vidrio gris verdoso con aletas claras en cada piso; 8 pisos por 12 m."""
    d = Dibujo((52, 64, 66), 727)
    for p in range(8):
        y = p * P
        for k in range(8):
            d.vidrio(k / 8 + .0015, y, (k + 1) / 8 - .0015, y + P, base=(62, 80, 84), cortina=.06, prende=.35, sombra=.04, k=.2)
        for q in (0, .34, .67):
            d.rect(0, y + P * q, 1, y + P * q + .0045, (142, 156, 158) if q == 0 else (104, 120, 122))
    return d.fin(.035, 0)


def granito():
    """Edificio de granito rosado con ventanas cuadradas; 8 pisos por 12 m."""
    c = (152, 116, 108)
    d = Dibujo(c, 728)
    for p in range(8):
        y = p * P
        for k in range(4):
            x = k / 4
            d.rect(x, y, x + .25, y + P, d.varia(c, .03))
            d.rect(x, y, x + .25, y + .002, (112, 70, 66))
            d.rect(x + .035, y + P * .16, x + .215, y + P * .9, (92, 58, 54))
            d.ventana(x + .042, y + P * .2, x + .208, y + P * .87, 2, marco=(70, 54, 52), base=(84, 92, 96), cortina=.1, prende=.35, sombra=.1, k=.25)
    return d.fin(.03, .02)


def beige_azul():
    """Edificio de fajas beige y vidrio azul intenso; 8 pisos por 12 m."""
    d = Dibujo((190, 178, 156), 729)
    for p in range(8):
        y = p * P
        d.rect(0, y, 1, y + P * .36, (194, 182, 160))
        for k in range(6):
            d.rect(k / 6, y, k / 6 + .002, y + P * .36, (160, 148, 128))
        vidrios(d, 0, y + P * .36, 1, y + P, 7, marco=(40, 56, 72), base=(44, 92, 128), cortina=.05, prende=.35, sombra=.08, k=.2)
    return d.fin(.03, .02)


# --- La Mariposa ---------------------------------------------------------------
# Cuatro colores por dibujo; cada color es una columna de ocho pisos por 6 m.
MARIPOSA = dict(
    s_mari_azul=[(74, 192, 208), (88, 140, 220), (112, 218, 206), (150, 196, 240)],
    s_mari_lima=[(224, 232, 96), (252, 222, 84), (190, 226, 104), (252, 240, 150)],
    s_mari_naranja=[(248, 160, 74), (250, 194, 92), (224, 116, 84), (188, 122, 96)],
    s_mari_rosa=[(240, 150, 172), (178, 136, 214), (86, 196, 212), (230, 222, 206)],
    s_mari_ladrillo=[(168, 112, 88), (156, 146, 136), (178, 126, 100), (196, 188, 174)])


def mariposa(colores, semilla):
    d = Dibujo((180, 180, 170), semilla)
    r = d.r
    for k, c in enumerate(colores):
        x = k / 4
        for p in range(8):
            y = p * P
            d.rect(x, y, x + .25, y + P, d.varia(c, .025))
            d.rect(x, y, x + .25, y + P * .07, np.array(c) * .78)
            tipo = (p * 3 + k * 5) % 4
            marco = [(226, 226, 220), (60, 60, 62), (120, 74, 48)][(p + k) % 3]
            for a, w in {0: ((.03, .075), (.145, .075)), 1: ((.035, .18),), 2: ((.03, .055), (.10, .055), (.17, .055)), 3: ((.05, .06), (.14, .08))}[tipo]:
                h = .82 if tipo == 3 and w == .06 else .64
                d.ventana(x + a, y + P * .26, x + a + w, y + P * h, 2, marco=marco, base=(58, 62, 66), cortina=.5, prende=.55, sombra=.1)
    return d.fin(.05, .05)


# --- Avisos --------------------------------------------------------------------
# nombre: (hoja, x0, y0, x1, y1) en dieciseisavos
AVISOS = dict(
    santafe=(0, 0, 0, 8, 2), hampton=(0, 8, 0, 16, 2), avvillas=(0, 0, 2, 8, 3), drogueria=(0, 8, 2, 16, 3), opticas=(0, 0, 3, 4, 4), locatel=(0, 4, 3, 8, 4), hsb=(0, 8, 3, 16, 5),
    patria=(0, 0, 4, 8, 5), colsubsidio=(0, 0, 5, 8, 6), ara=(0, 8, 5, 16, 6), byd=(0, 0, 6, 4, 7), spaces=(0, 4, 6, 8, 7), davivienda=(0, 8, 6, 16, 7), autogermana=(0, 0, 7, 8, 8),
    bmwplaza=(0, 8, 7, 14, 8), marcaw=(0, 14, 7, 16, 8), bolivar=(0, 0, 8, 16, 9), northpoint=(0, 0, 9, 8, 10), quickoil=(0, 0, 10, 16, 11), diezmin=(0, 0, 11, 12, 12), zeekr=(0, 8, 9, 16, 10),
    bh=(0, 12, 11, 14, 13), usaquen=(0, 0, 12, 8, 13), suzuki=(0, 0, 13, 4, 14), subaru=(0, 4, 13, 8, 14), gwm=(0, 8, 13, 12, 14), inchcape=(0, 8, 12, 12, 13), itau=(0, 14, 11, 16, 12),
    entrada=(0, 12, 13, 16, 14), olimpica=(0, 0, 14, 5, 15), motorysa=(0, 5, 14, 10, 15), bienvenidos=(0, 10, 14, 16, 15), servita=(0, 0, 15, 8, 16), ensenanza=(0, 8, 15, 16, 16),
    lumina=(1, 0, 0, 3, 12), familia=(1, 3, 0, 11, 4), npmall=(1, 3, 4, 11, 8), palatino=(1, 11, 0, 16, 2), graf1=(1, 3, 8, 16, 10), graf2=(1, 3, 10, 16, 12), aviso1=(1, 0, 12, 8, 16),
    aviso2=(1, 8, 12, 16, 16), totem=(1, 11, 2, 13, 8), pendon=(1, 13, 2, 16, 8))


def region(n, orilla=.002):
    h, *q = AVISOS[n]
    x0, y0, x1, y1 = (v / 16 for v in q)
    return f's_avisos{h}', (x0 + orilla, y0 + orilla, x1 - orilla, y1 - orilla)


def avisos(cual):
    d = Dibujo((60, 60, 60), 740 + cual)
    q = {n: [w / 16 for w in v[1:]] for n, v in AVISOS.items() if v[0] == cual}

    def pon(n, texto, c, fondo, cuanto=.78, parte=(0, 0, 1, 1), limpia=True, **k):
        x0, y0, x1, y1 = q[n]
        w, h = x1 - x0, y1 - y0
        if limpia:
            d.rect(x0, y0, x1, y1, fondo)
        letrero(d, x0 + parte[0] * w, y0 + parte[1] * h, x0 + parte[2] * w, y0 + parte[3] * h, texto, c, None, cuanto, **k)
    B, G = (240, 240, 238), (52, 54, 58)
    if cual == 0:
        x0, y0, x1, y1 = q['santafe']
        ladrillos(d, x0, y0, x1, y1, LADRILLO, 20)
        for t in range(12):   # roseta del emblema
            a = t * np.pi / 6
            cx, cy, R = (x0 + .052) * N, (y0 + y1) / 2 * N, .036 * N
            d.d.ellipse([cx + R * np.cos(a) - 11, cy + R * np.sin(a) - 11, cx + R * np.cos(a) + 11, cy + R * np.sin(a) + 11], fill=(34, 36, 74))
        for i, t in enumerate(('Fundación', 'Santa Fe de Bogotá', 'Urgencias Pediátricas', 'Clínicas Urológicas')):
            w = [.42, .8, .95, .84][i]
            letrero(d, x0 + .1, y0 + .008 + i * .028, x0 + .1 + .39 * w, y0 + .034 + i * .028, t, (32, 34, 70), None, .98, .25)
        x0, y0, x1, y1 = q['hampton']
        ladrillos(d, x0, y0, x1, y1, LADRILLO, 20)
        letrero(d, x0, y0, x1 - .12, y1, 'Hampton', (150, 14, 30), None, .92, fuente=LETRA.replace('Sans-Bold', 'SerifCondensed-BoldItalic') if pathlib.Path(LETRA.replace('Sans-Bold', 'SerifCondensed-BoldItalic')).exists() else LETRA)
        letrero(d, x1 - .12, y0 + .04, x1, y1 - .04, 'by Hilton', (236, 230, 224), (92, 40, 40), .84)
        pon('avvillas', 'Banco AV Villas', B, (178, 24, 44))
        pon('drogueria', 'Droguería', B, (62, 40, 96), parte=(.18, 0, 1, 1))
        x0, y0, x1, y1 = q['drogueria']
        d.d.polygon([(round((x0 + a) * N), round((y0 + b) * N)) for a, b in ((.02, .031), (.06, .008), (.06, .054))], fill=(240, 186, 40))
        pon('opticas', 'ópticas', B, (110, 172, 184))
        pon('locatel', 'Locatel', B, (22, 128, 76))
        x0, y0, x1, y1 = q['hsb']
        d.rect(x0, y0, x1, y1, (206, 184, 144))
        letrero(d, x0, y0, x1, (y0 + y1) / 2, 'SANTA BÁRBARA', (92, 74, 54), None, .84, .3, fuente=LETRA.replace('Sans-Bold', 'Serif-Bold'))
        letrero(d, x0, (y0 + y1) / 2, x1, y1, 'CENTRO COMERCIAL', (92, 74, 54), None, .8, .3, fuente=LETRA.replace('Sans-Bold', 'Serif-Bold'))
        pon('patria', 'TEATRO  PATRIA', (24, 26, 28), (150, 152, 152), .7, prende=.5)
        pon('colsubsidio', 'Colsubsidio', B, (24, 92, 178))
        pon('ara', 'ara', B, (222, 64, 34), .9)
        pon('byd', 'BYD', B, (18, 18, 20), .8)
        pon('spaces', 'SPACES.', B, (22, 22, 26), .7)
        pon('davivienda', 'DAVIVIENDA', B, (24, 28, 36), .8)
        pon('autogermana', 'Autogermana', B, (22, 30, 60), .74)
        pon('bmwplaza', 'BMW Plaza', (196, 198, 200), (84, 84, 88), .8, prende=.6)
        pon('marcaw', 'W', B, (40, 48, 50), .9)
        x0, y0, x1, y1 = q['bolivar']
        ladrillos(d, x0, y0, x1, y1, (150, 88, 62), 10)
        letrero(d, x0, y0, x1, y1, 'Hospital   Simón   Bolívar', (36, 36, 44), None, .86, .3)
        pon('northpoint', 'NORTH POINT', G, (206, 208, 206), .76, prende=.4)
        x0, y0, x1, y1 = q['quickoil']
        d.rect(x0, y0, x1, y1, (222, 224, 220))
        d.rect(x0 + .12, y0 + .006, x0 + .76, y1 - .006, (20, 84, 62))
        letrero(d, x0 + .12, y0 + .004, x0 + .76, y1 - .004, 'QUICK OIL', B, None, .8, fuente=LETRA.replace('Sans-Bold', 'Serif-Bold'))
        letrero(d, x0 + .01, y0 + .01, x0 + .11, y1 - .01, 'Mobil 1', (30, 60, 150), (238, 238, 236), .84)
        letrero(d, x0 + .78, y0 + .01, x0 + .88, y1 - .01, 'Shell', (196, 40, 34), (240, 206, 60), .8)
        letrero(d, x0 + .89, y0 + .01, x0 + .99, y1 - .01, 'QUAKER', B, (30, 110, 70), .8)
        pon('diezmin', 'CAMBIO DE ACEITE EN 10 MINUTOS', (44, 66, 58), (222, 224, 220), .9, prende=.4)
        pon('zeekr', 'Z E E K R', B, (30, 32, 34), .8, prende=1.)
        pon('bh', 'bh', B, (92, 94, 98), .66)
        pon('usaquen', 'USAQUÉN PLAZA', B, (48, 40, 40), .8)
        pon('suzuki', 'SUZUKI', (30, 66, 158), (226, 228, 230), .8)
        pon('subaru', 'SUBARU', (20, 22, 40), (150, 154, 158), .8)
        pon('gwm', 'GWM', B, (120, 124, 128), .8)
        pon('inchcape', 'inchcape', B, (70, 74, 80), .84)
        pon('itau', 'itaú', B, (26, 28, 32), .8)
        pon('entrada', 'ENTRADA', (236, 220, 60), (24, 78, 58), .8)
        pon('olimpica', 'OLÍMPICA', B, (196, 26, 36), .86)
        pon('motorysa', 'MOTORYSA', B, (24, 24, 28), .86)
        pon('bienvenidos', 'BIENVENIDOS', B, (30, 40, 40), .86)
        pon('servita', 'SERVITÁ', B, (38, 124, 128), .8)
        pon('ensenanza', 'EN OBRA', (230, 190, 50), (28, 28, 30), .8, prende=0)
        return limpio(d)
    # --- segunda hoja: piezas grandes
    x0, y0, x1, y1 = q['lumina']
    d.rect(x0, y0, x1, y1, (46, 48, 54))
    letrero(d, x0 + .008, y0 + .04, x1 - .008, y0 + .13, 'LUMINA', (222, 170, 96), None, .94)
    letrero(d, x0 + .05, y0 + .17, x1 - .05, y0 + .26, 'CC', B, None, .9)
    letrero(d, x0 + .02, y0 + .265, x1 - .02, y0 + .295, 'Cine Colombia', B, None, .9)
    d.rect(x0 + .03, y0 + .36, x1 - .03, y1 - .05, (14, 14, 18))
    letrero(d, x0 + .035, y0 + .48, x1 - .035, y0 + .54, 'LUMINA', (232, 120, 60), None, .9)
    x0, y0, x1, y1 = q['familia']
    d.rect(x0, y0, x1, y1, (112, 158, 128))
    d.dl.rectangle([round(v * N) for v in (x0, y0, x1, y1)], fill=(40, 52, 44))
    r = d.r
    for k in range(70):
        lado = r.random() < .5
        a, b, w = (r.uniform(x0, x0 + .1) if lado else r.uniform(x1 - .1, x1 - .01)), r.uniform(y0, y1 - .02), r.uniform(.01, .03)
        d.d.ellipse([round(v * N) for v in (max(a, x0), b, min(a + w, x1), min(b + w * .5, y1))], fill=tuple(int(v) for v in d.varia((64, 124, 84), .25)))
    for a, c, e in ((x0 + .07, (24, 24, 28), (226, 130, 30)), (x1 - .08, (30, 96, 190), (236, 190, 50))):   # tucan y guacamaya
        d.d.ellipse([round(v * N) for v in (a - .03, y0 + .05, a + .03, y0 + .2)], fill=c)
        d.d.ellipse([round(v * N) for v in (a - .015, y0 + .08, a + .02, y0 + .15)], fill=e)
        d.d.polygon([(round((a + u) * N), round((y0 + v) * N)) for u, v in ((-.028, .06), (-.065, .09), (-.025, .1))], fill=e)
    letrero(d, x0 + .13, y0 + .02, x1 - .13, y0 + .07, 'PALATINO', B, None, .8, .5)
    letrero(d, x0 + .11, y0 + .08, x1 - .11, y0 + .19, 'EN FAMILIA', B, None, .98, .5)
    x0, y0, x1, y1 = q['npmall']
    for k in range(40):
        d.rect(x0 + k * (x1 - x0) / 40, y0, x0 + (k + 1) * (x1 - x0) / 40, y1, d.varia((150, 186, 178), .05))
        d.rect(x0 + k * (x1 - x0) / 40, y0, x0 + k * (x1 - x0) / 40 + .001, y1, (110, 146, 140))
    letrero(d, x0 + .12, y0 + .04, x1 - .12, y0 + .16, 'NPM', G, None, .95, .8)
    letrero(d, x0 + .16, y0 + .17, x1 - .16, y0 + .21, 'NORTH POINT MALL', G, None, .98, .6)
    pon('palatino', 'PALATINO', (36, 130, 150), (232, 234, 232), .8)
    for n, semilla in (('graf1', 5), ('graf2', 9)):   # pinturas del muro de Servita
        r = np.random.default_rng(semilla)
        x0, y0, x1, y1 = q[n]
        d.rect(x0, y0, x1, y1, (40, 42, 48))
        X = x0
        while X < x1 - .05:
            w = min(r.uniform(.09, .16), x1 - X)
            c = [(48, 160, 150), (60, 100, 190), (200, 80, 60), (190, 190, 200), (130, 80, 160), (110, 170, 80)][int(r.integers(6))]
            for k in range(26):
                p = [(round(np.clip(X + r.uniform(0, w), x0, x1) * N), round((y0 + r.uniform(.1, .9) * (y1 - y0)) * N)) for _ in range(3)]
                d.d.polygon(p, fill=tuple(int(v) for v in d.varia(c, .3)), outline=(18, 18, 22))
            X += w + .01
    r = np.random.default_rng(12)
    for n, A, C in (('aviso1', (36, 60, 120), [(230, 120, 60), (240, 200, 90), (80, 150, 200)]), ('aviso2', (196, 60, 70), [(250, 220, 190), (90, 40, 90), (240, 160, 70)])):
        x0, y0, x1, y1 = q[n]
        d.rect(x0, y0, x1, y1, A)
        d.dl.rectangle([round(v * N) for v in (x0, y0, x1, y1)], fill=tuple(int(v * .7) for v in A))
        for k in range(9):
            a, b, w = r.uniform(x0, x1 - .1), r.uniform(y0, y1 - .1), r.uniform(.04, .1)
            for g in (d.d, d.dl):
                g.ellipse([round(v * N) for v in (a, b, a + w, b + w)], fill=C[k % 3])
    letrero(d, *[q['aviso1'][0] + .02, q['aviso1'][1] + .16, q['aviso1'][2] - .02, q['aviso1'][3] - .01], 'BOGOTÁ', B, None, .9)
    letrero(d, *[q['aviso2'][0] + .02, q['aviso2'][1] + .16, q['aviso2'][2] - .02, q['aviso2'][3] - .01], 'USAQUÉN', B, None, .9)
    x0, y0, x1, y1 = q['totem']
    d.rect(x0, y0, x1, y1, (28, 104, 214))
    d.dl.rectangle([round(v * N) for v in (x0, y0, x1, y1)], fill=(20, 70, 150))
    letrero(d, x0 + .01, y0 + .03, x1 - .01, y1 - .03, 'usaquén', B, None, .95, gira=True)
    x0, y0, x1, y1 = q['pendon']
    d.rect(x0, y0, x1, y1, (226, 228, 226))
    d.rect(x0 + .01, y0 + .02, x1 - .01, y0 + .22, (120, 150, 190))
    for k in range(3):
        d.rect(x0 + .03 + k * .045, y0 + .08 - k * .02, x0 + .065 + k * .045, y0 + .22, (206, 210, 214))
    d.rect(x0 + .01, y0 + .24, x1 - .01, y0 + .3, (110, 60, 140))
    return limpio(d)


def capas():
    C = dict(s_varios=varios, s_avisos0=lambda: avisos(0), s_avisos1=lambda: avisos(1), s_lad_naranja=lad_naranja, s_lad_canela=lad_canela, s_santafe=santafe, s_santaana=santaana,
             s_hampton=hampton, s_locales=locales, s_lumina=lumina, s_hacienda=hacienda, s_patria=patria, s_torre=torre, s_torre_negra=torre_negra, s_colsub=colsubsidio, s_byd=byd,
             s_vidrio=vidrio_azul, s_bmw=bmw, s_palatino=palatino, s_np_lama=np_lama, s_np_blanca=np_blanca, s_np_curva=np_curva, s_np_krystal=np_krystal, s_np_torre_e=np_torre_e,
             s_np_balcon=np_balcon, s_bolivar=bolivar, s_bh=bh, s_bh_base=bh_base, s_usaquen=usaquen, s_w=w_oscuro, s_granito=granito, s_beige_azul=beige_azul)
    R = {n: f() for n, f in C.items()}
    for i, (n, c) in enumerate(MARIPOSA.items()):
        R[n] = mariposa(c, 760 + i)
    # La luz del juego sube mucho el color: los vidrios y el ladrillo vistos en la via quedan mas apagados que en su propia foto.
    for n, k, claro in (('s_byd', .3, 1.), ('s_vidrio', .35, 1.), ('s_colsub', .25, 1.), ('s_bh', .4, 1.), ('s_bh_base', .4, 1.05), ('s_beige_azul', .35, 1.), ('s_np_torre_e', .3, 1.),
                        ('s_usaquen', 0, 1.18), ('s_santafe', .1, 1.), ('s_lad_naranja', .1, 1.), ('s_bolivar', .1, 1.)):
        c = R[n][0].astype(float)
        c = (c + (c.mean(-1, keepdims=True) - c) * k) * claro
        R[n] = (np.clip(c, 0, 255).astype(R[n][0].dtype), *R[n][1:])
    return R


if __name__ == '__main__':
    C = capas()
    hoja([c[0] for c in C.values()]).save(sys.argv[1])
    print(len(C), list(C))
