"""Dibujos de las estaciones de combustible: franjas de marquesina, logos, totems de precios, surtidores, tiendas y pintura del piso. Los usa estaciones.py.

Un solo atlas de 2048 x 2048 (public/circunvalar/pista/estaciones.webp), la v crece hacia abajo. Se reparte en cuatro cuartos de 1024 que ningun dibujo cruza:
su version encendida, a mitad de tamano, son cuatro capas de la hoja de luces. Son dibujos propios, hechos mirando fotos; ninguna foto entra en ellos.
"""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

N, C, M = 2048, 1024, 8     # atlas, cuarto y margen
X = 3                       # se dibuja al triple y se reduce
INTER = '/usr/share/fonts/opentype/inter/Inter-%s.otf'
BLANCO, NEGRO = (240, 241, 238), (22, 23, 25)

COLORES = dict(
    blanco=(226, 227, 222), hueso=(206, 202, 190), gris=(150, 152, 153), gris_osc=(84, 87, 90), carbon=(44, 46, 50), negro=(20, 21, 23), concreto=(158, 154, 146),
    acero=(182, 186, 190), rojo=(200, 28, 34), rojo_osc=(128, 26, 28), naranja=(240, 108, 24), amarillo=(246, 196, 24), verde_limon=(122, 196, 32), verde=(0, 128, 70),
    verde_osc=(0, 84, 52), azul=(24, 70, 150), azul_osc=(22, 40, 84), morado=(94, 40, 120), cubierta=(176, 178, 176), ladrillo=(158, 84, 60), vidrio=(40, 50, 58), caucho=(28, 28, 30))

# Franja de la marquesina, de arriba abajo: (parte del alto, color). `letra`: color del nombre; `pie`: color de las columnas.
MARCAS = {
    'biomax': dict(nombre='BIOMAX', franja=[(.09, (86, 150, 20)), (.74, (116, 196, 28)), (.17, (30, 120, 48))], letra=BLANCO, fuente='Black', totem=(116, 196, 28), base=(30, 120, 48)),
    # la de verde oscuro, con el nombre en un cuadro blanco
    'biomax2': dict(nombre='BIOMAX', franja=[(.1, (28, 96, 40)), (.74, (28, 140, 50)), (.16, (18, 84, 40))], letra=(24, 120, 44), fuente='Black', totem=(28, 140, 50), base=(28, 110, 48)),
    'texaco': dict(nombre='TEXACO', franja=[(.24, (44, 44, 48)), (.68, (214, 32, 36)), (.08, (132, 20, 24))], letra=BLANCO, fuente='Black', totem=(36, 37, 41), base=(204, 28, 34)),
    'petrobras': dict(nombre='PETROBRAS', franja=[(.1, (190, 194, 194)), (.62, (228, 230, 226)), (.14, (250, 200, 20)), (.14, (0, 138, 66))], letra=(0, 122, 62), fuente='Black', totem=(0, 128, 66),
                      base=(250, 200, 20)),
    'terpel': dict(nombre='terpel', franja=[(.1, (150, 152, 156)), (.42, (122, 124, 130)), (.48, (206, 26, 40))], letra=BLANCO, fuente='Black', totem=(206, 26, 40), base=(206, 26, 40)),
    'primax': dict(nombre='PRIMAX', franja=[(.12, (226, 226, 222)), (.72, (246, 112, 24)), (.16, (208, 78, 14))], letra=BLANCO, fuente='BlackItalic', totem=(246, 112, 24), base=(250, 160, 26)),
    'shell': dict(nombre='Shell', franja=[(.36, (236, 236, 230)), (.5, (252, 196, 12)), (.14, (214, 30, 32))], letra=(214, 30, 32), fuente='Black', totem=(236, 236, 232), base=(252, 196, 12)),
    'brio': dict(nombre='brío', franja=[(.14, (232, 234, 228)), (.72, (18, 142, 72)), (.14, (252, 206, 26))], letra=BLANCO, fuente='BlackItalic', totem=(18, 142, 72), base=(252, 206, 26)),
    'puma': dict(nombre='PUMA', franja=[(.12, (232, 232, 228)), (.64, (0, 112, 66)), (.24, (206, 28, 42))], letra=BLANCO, fuente='BlackItalic', totem=(0, 112, 66), base=(206, 28, 42)),
    'rotonda': dict(nombre='LA ROTONDA', franja=[(.2, (232, 232, 228)), (.62, (28, 74, 152)), (.18, (232, 232, 228))], letra=BLANCO, fuente='Black', totem=(28, 74, 152), base=(28, 74, 152)),
}


class Lienzo:
    """Un dibujo y cuanto brilla de noche cada parte (0 a 1)."""

    def __init__(self, w, h, fondo, luz=0., alfa=False):
        self.w, self.h = w, h
        self.im = Image.new('RGBA', (w * X, h * X), (*fondo, 0 if alfa else 255))
        self.luz = Image.new('L', (w * X, h * X), round(luz * 255))
        self.d, self.e = ImageDraw.Draw(self.im), ImageDraw.Draw(self.luz)

    def rect(self, x0, y0, x1, y1, c, luz=None, r=0):
        q = [x0 * X, y0 * X, x1 * X - 1, y1 * X - 1]
        self.d.rounded_rectangle(q, r * X, fill=(*c, 255))
        if luz is not None:
            self.e.rounded_rectangle(q, r * X, fill=round(luz * 255))

    def poli(self, q, c, luz=None):
        q = [(x * X, y * X) for x, y in q]
        self.d.polygon(q, fill=(*c, 255))
        if luz is not None:
            self.e.polygon(q, fill=round(luz * 255))

    def disco(self, x, y, r, c, luz=None):
        q = [(x - r) * X, (y - r) * X, (x + r) * X, (y + r) * X]
        self.d.ellipse(q, fill=(*c, 255))
        if luz is not None:
            self.e.ellipse(q, fill=round(luz * 255))

    def texto(self, x0, y0, x1, y1, t, c, luz=None, fuente='ExtraBold', lado='c'):
        """Texto tan grande como quepa en la caja."""
        f = ImageFont.truetype(INTER % fuente, 200)
        a = f.getbbox(t)
        k = min((x1 - x0) * X / (a[2] - a[0]), (y1 - y0) * X / (a[3] - a[1])) * 200
        f = ImageFont.truetype(INTER % fuente, max(6, int(k)))
        a = f.getbbox(t)
        px = {'c': (x0 + x1) * X / 2 - (a[0] + a[2]) / 2, 'i': x0 * X - a[0], 'd': x1 * X - a[2]}[lado]
        py = (y0 + y1) * X / 2 - (a[1] + a[3]) / 2
        self.d.text((px, py), t, font=f, fill=(*c, 255))
        if luz is not None:
            self.e.text((px, py), t, font=f, fill=round(luz * 255))

    def fin(self, sucio=.03, semilla=1):
        a = np.asarray(self.im.resize((self.w, self.h), Image.LANCZOS)).astype(float)
        g = np.random.default_rng(semilla)
        if sucio:
            m = np.asarray(Image.fromarray(g.uniform(0, 255, (max(2, self.h // 12), max(2, self.w // 12))).astype('u1')).resize((self.w, self.h), Image.BICUBIC)) / 255.
            a[..., :3] *= (1 - sucio + 2 * sucio * m + g.normal(0, sucio / 3, (self.h, self.w)))[..., None]
        luz = np.asarray(self.luz.resize((self.w, self.h), Image.LANCZOS)) / 255.
        return a.clip(0, 255), a[..., :3].clip(0, 255) * luz[..., None]


def estrella(L, x, y, r, c, luz=None):
    t = np.arange(10) * np.pi / 5 - np.pi / 2
    k = np.where(np.arange(10) % 2, .39, 1) * r
    L.poli(np.c_[x + k * np.cos(t), y + k * np.sin(t)].tolist(), c, luz)


def concha(L, x, y, r, luz=None):
    rojo, am = (214, 30, 32), (252, 204, 20)
    for k, c in ((1., rojo), (.86, am)):
        t = np.linspace(np.pi, 2 * np.pi, 40)
        o = 1 + .045 * np.abs(np.cos((t - np.pi) * 3.5))
        borde = np.c_[x + r * k * 1.08 * o * np.cos(t), y + r * .1 + r * k * 1.02 * o * np.sin(t)]
        L.poli(borde.tolist() + [(x + r * k * .94, y + r * .42 * k), (x + r * k * .42, y + r * .62 * k), (x + r * k * .36, y + r * .86 * k), (x - r * k * .36, y + r * .86 * k),
                                 (x - r * k * .42, y + r * .62 * k), (x - r * k * .94, y + r * .42 * k)], c, luz)
    for a in np.radians([200, 222, 245, 270, 295, 318, 340]):
        n = np.array([-np.sin(a), np.cos(a)]) * r * .032
        p, q = np.array([x + np.cos(a) * r * .84, y + r * .1 + np.sin(a) * r * .8]), np.array([x + np.cos(a) * r * .16, y + r * .62])
        L.poli([tuple(p + n), tuple(q + n * .6), tuple(q - n * .6), tuple(p - n)], rojo, luz)


def emblema(L, marca, x, y, r, luz=None):
    if marca == 'texaco':
        L.disco(x, y, r, (206, 24, 30), luz)
        estrella(L, x, y - r * .02, r * .92, BLANCO, luz)
        L.rect(x - r * .13, y - r * .26, x + r * .13, y + r * .32, (206, 24, 30), luz)
        L.rect(x - r * .32, y - r * .3, x + r * .32, y - r * .1, (206, 24, 30), luz)
    elif marca == 'shell':
        concha(L, x, y, r, luz)
    elif marca == 'terpel':
        L.disco(x, y, r, BLANCO, luz)
        L.disco(x, y, r * .82, (206, 26, 40), luz)
        t = np.linspace(-.6, 3.6, 30)
        L.poli([(x + r * .56 * np.cos(a), y + r * .56 * np.sin(a)) for a in t] + [(x + r * .2 * np.cos(a) + r * .1, y + r * .24 * np.sin(a)) for a in t[::-1]], (252, 200, 30), luz)
        L.disco(x + r * .08, y - r * .26, r * .2, BLANCO, luz)
    elif marca.startswith('biomax'):
        L.disco(x, y, r, BLANCO, luz)
        L.poli([(x - r * .55, y + r * .5), (x - r * .4, y - r * .3), (x + r * .6, y - r * .6), (x + r * .3, y + r * .4)], (84, 168, 30), luz)
        L.poli([(x - r * .55, y + r * .5), (x + r * .6, y - r * .6), (x + r * .3, y + r * .4)], (20, 110, 50), luz)
    elif marca == 'petrobras':
        L.rect(x - r, y - r * .8, x + r, y + r * .8, BLANCO, luz)
        L.rect(x - r * .84, y - r * .64, x + r * .84, y + r * .64, (0, 128, 66), luz)
        L.poli([(x - r * .5, y + r * .5), (x - r * .5, y - r * .5), (x + r * .3, y - r * .5), (x + r * .55, y - r * .18), (x + r * .3, y + r * .14), (x - r * .16, y + r * .14), (x - r * .16, y + r * .5)],
               BLANCO, luz)
        L.rect(x - r * .84, y + r * .4, x + r * .84, y + r * .64, (250, 200, 20), luz)
    elif marca == 'primax':
        L.poli([(x - r * .9, y + r * .7), (x - r * .1, y - r * .8), (x + r * .35, y - r * .8), (x - r * .4, y + r * .7)], BLANCO, luz)
        L.poli([(x - r * .1, y + r * .7), (x + r * .5, y - r * .5), (x + r * .95, y - r * .5), (x + r * .35, y + r * .7)], (94, 40, 120), luz)
    elif marca == 'brio':
        L.disco(x, y, r, (18, 142, 72), luz)
        L.poli([(x - r * .8, y - r * .1), (x - r * .1, y - r * .2), (x + r * .35, y - r * .75), (x + r * .3, y), (x + r * .8, y + r * .1), (x + r * .1, y + r * .5), (x - r * .4, y + r * .3)], (252, 206, 26), luz)
    elif marca == 'puma':
        L.disco(x, y, r, BLANCO, luz)
        L.poli([(x - r * .7, y + r * .45), (x - r * .1, y - r * .6), (x + r * .7, y - r * .35), (x + r * .25, y + r * .05), (x + r * .3, y + r * .5), (x - r * .1, y + r * .15)], (206, 28, 42), luz)
    else:
        L.disco(x, y, r, BLANCO, luz)
        L.disco(x, y, r * .72, (28, 74, 152), luz)
        L.disco(x, y, r * .4, BLANCO, luz)


def fondo_franja(L, m):
    y = 0
    for k, c in m['franja']:
        L.rect(0, y * L.h, L.w, (y + k) * L.h, c, .34)
        y += k


def franja(marca):
    L = Lienzo(32, 96, BLANCO)
    fondo_franja(L, MARCAS[marca])
    return L.fin(.012)


def logo(marca):
    """5 m de franja con el nombre, para poner encima de la lisa sin que se note la union."""
    m = MARCAS[marca]
    L = Lienzo(480, 96, BLANCO)
    fondo_franja(L, m)
    alto = {'terpel': (54, 90), 'texaco': (30, 82), 'shell': (36, 80), 'petrobras': (16, 62)}.get(marca, (22, 74))
    if marca in ('biomax', 'primax', 'rotonda', 'brio', 'puma'):
        emblema(L, marca, 60, sum(alto) / 2, (alto[1] - alto[0]) * .58, .95)
        L.texto(104, alto[0] + 4, 440, alto[1] - 4, m['nombre'], m['letra'], 1., m['fuente'], 'i')
    elif marca == 'biomax2':
        L.rect(110, 12, 370, 78, BLANCO, .8, 4)
        L.texto(124, 24, 356, 66, m['nombre'], m['letra'], .8, m['fuente'])
    elif marca == 'shell':
        concha(L, 240, 46, 42, 1.)
    elif marca == 'terpel':
        emblema(L, marca, 130, 71, 21, 1.)
        L.texto(164, alto[0], 400, alto[1], m['nombre'], m['letra'], 1., m['fuente'], 'i')
    else:
        L.texto(40, alto[0], 440, alto[1], m['nombre'], m['letra'], 1., m['fuente'])
        if marca == 'texaco':
            emblema(L, marca, 32, 57, 22, 1.)
    return L.fin(.012)


PRECIOS = [('CORRIENTE', '15.570'), ('EXTRA', '20.990'), ('ACPM', '10.984')]


def totem(marca):
    """1.6 x 4.8 m."""
    m, w, h = MARCAS[marca], 160, 480
    oscuro = marca == 'texaco'
    L = Lienzo(w, h, m['totem'], .3)
    L.rect(0, 0, w, 6, tuple(int(c * .7) for c in m['totem']))
    if marca == 'shell':
        L.rect(0, 0, w, 150, (252, 196, 12), .6)
        concha(L, 80, 76, 56, 1.)
        L.rect(0, 150, w, 158, (214, 30, 32), .5)
    elif marca == 'terpel':
        L.rect(12, 12, 148, 150, BLANCO, .7, 10)
        emblema(L, marca, 80, 66, 46, 1.)
        L.texto(24, 118, 136, 144, 'terpel', (206, 26, 40), .8, 'Black')
    elif marca == 'petrobras':
        emblema(L, marca, 80, 70, 56, 1.)
        L.texto(14, 126, 146, 148, 'PETROBRAS', BLANCO, 1., 'Black')
    elif marca == 'primax':
        L.rect(0, 0, w, 158, (246, 112, 24), .6)
        emblema(L, marca, 80, 62, 48, 1.)
        L.texto(14, 114, 146, 146, 'PRIMAX', BLANCO, 1., 'BlackItalic')
    elif marca == 'texaco':
        L.rect(10, 10, 150, 150, (206, 24, 30), .5, 6)
        emblema(L, marca, 80, 66, 50, 1.)
        L.texto(20, 122, 140, 144, 'TEXACO', BLANCO, 1., 'Black')
    else:
        emblema(L, marca, 80, 66, 50, 1.)
        L.texto(14, 122, 146, 150, m['nombre'], BLANCO, 1., m['fuente'])
    y = 172
    for n, p in PRECIOS:
        L.rect(10, y, 150, y + 66, NEGRO if oscuro else BLANCO, .55, 5)
        L.texto(18, y + 5, 142, y + 19, n, BLANCO if oscuro else (50, 52, 56), .6, 'ExtraBold')
        L.rect(16, y + 24, 144, y + 61, (18, 18, 20), 0., 3)
        L.texto(22, y + 29, 138, y + 57, p, (255, 74, 40) if n != 'ACPM' else (90, 232, 110), 1., 'Bold')
        y += 74
    L.rect(10, y + 4, 150, y + 34, BLANCO, .5, 4)
    L.texto(18, y + 10, 142, y + 28, 'LUBRICANTES', (40, 42, 48), .5)
    L.rect(10, y + 40, 78, y + 72, (24, 70, 150), .5, 4)
    L.texto(18, y + 46, 70, y + 66, 'WC', BLANCO, .9)
    L.rect(82, y + 40, 150, y + 72, (24, 70, 150), .5, 4)
    L.texto(90, y + 46, 142, y + 66, 'AIRE', BLANCO, .9)
    return L.fin(.02)


def surtidor(marca):
    """1.0 x 2.05 m: cabezal, pantalla, teclas, tres pistolas por lado y zocalo."""
    m = MARCAS[marca]
    L = Lienzo(124, 254, (222, 223, 220), .13)
    L.rect(0, 0, 124, 40, m['totem'], .55)
    if marca == 'shell':
        concha(L, 22, 20, 15, .9)
        L.texto(44, 10, 116, 30, 'Shell', (214, 30, 32), .9, 'Black')
    else:
        L.texto(8, 9, 116, 31, m['nombre'], BLANCO, .9, m['fuente'])
    L.rect(0, 40, 124, 44, (60, 62, 66))
    L.rect(28, 52, 96, 98, (30, 32, 36), 0., 3)
    for y, t in ((57, '80.000'), (72, '5.138')):
        L.rect(33, y, 91, y + 13, (150, 164, 136), .75)
        L.texto(38, y + 2, 88, y + 11, t, (20, 24, 20), .1, 'Bold', 'd')
    L.texto(34, 88, 90, 95, 'LITROS   GALONES', BLANCO)
    for i, c in enumerate(((200, 28, 34), (246, 196, 24), (40, 40, 44))):
        L.rect(32 + i * 21, 104, 49 + i * 21, 118, c, 0., 2)
        L.rect(35 + i * 21, 121, 46 + i * 21, 126, (90, 92, 96))
    L.rect(28, 134, 96, 176, m['base'], .1, 3)
    L.texto(34, 142, 90, 154, 'APAGUE EL MOTOR', BLANCO if sum(m['base']) < 500 else NEGRO)
    L.texto(34, 158, 90, 170, 'NO FUME', BLANCO if sum(m['base']) < 500 else NEGRO)
    for x in (4, 102):
        L.rect(x, 50, x + 18, 180, (64, 66, 70), 0., 3)
        for y, c in ((58, (200, 28, 34)), (98, (24, 128, 60)), (138, (36, 38, 42))):
            L.rect(x + 4, y, x + 14, y + 22, c, 0., 3)
            L.rect(x + 7, y + 20, x + 11, y + 34, (20, 20, 22))
    L.rect(10, 188, 114, 236, (206, 207, 204))
    L.rect(12, 190, 112, 234, (190, 192, 190))
    for x in range(24, 104, 8):
        L.rect(x, 200, x + 4, 224, (120, 122, 122))
    L.rect(0, 240, 124, 254, (52, 54, 56))
    return L.fin(.035, 5)


def techo():
    """Cielo raso de 4 x 4 m: laminas blancas y una lampara cuadrada."""
    L = Lienzo(192, 192, (208, 210, 208), .16)
    for i in range(0, 192, 16):
        L.rect(0, i, 192, i + 1.4, (164, 167, 166), .1)
    L.rect(74, 74, 118, 118, (120, 122, 122))
    L.rect(78, 78, 114, 114, (252, 252, 246), 1.)
    return L.fin(.03, 2)


def tienda(nombre, aviso, letra, franja_, otro=None, taller=False):
    """8 x 3.5 m: aviso corrido, vitrinas con neveras y estantes, puerta de vidrio o portones de taller."""
    w, h = 480, 210
    L = Lienzo(w, h, (224, 224, 218))
    L.rect(0, 0, w, 46, aviso, .6)
    L.texto(16, 9, 300 if otro else 464, 39, nombre, letra, 1., 'Black', 'i' if otro else 'c')
    if otro:
        L.rect(320, 5, 474, 41, otro[1], .7, 4)
        L.texto(330, 12, 464, 34, otro[0], otro[2], 1., 'BlackItalic')
    L.rect(0, 46, w, 51, franja_, .3)
    g = np.random.default_rng(len(nombre))
    if taller:
        for x in (10, 168, 326):
            L.rect(x, 60, x + 144, h, (34, 35, 38), .1)
            L.rect(x + 4, 62, x + 140, 74, (110, 112, 114))
            for i in range(3):
                L.rect(x + 14 + i * 42, 150 - i * 6, x + 46 + i * 42, h - 6, [(70, 74, 82), (96, 40, 36), (60, 66, 60)][i], .1, 4)
            for i in range(6):
                L.disco(x + 20 + i * 20, 100, 9, (18, 18, 20))
                L.disco(x + 20 + i * 20, 100, 4, (90, 92, 94))
            L.rect(x + 20, 80, x + 124, 84, (250, 250, 240), .9)
        return L.fin(.05, 9)
    for x0, x1 in ((10, 158), (166, 226), (232, 292), (300, 470)):
        puerta = x1 - x0 < 70
        L.rect(x0, 58, x1, h - (4 if puerta else 26), (52, 54, 58))
        for a, b in ([(x0 + 3, x1 - 3)] if puerta else [(x0 + 3 + k * (x1 - x0 - 3) / 3, x0 + (k + 1) * (x1 - x0 - 3) / 3) for k in range(3)]):
            b0 = h - (8 if puerta else 30)
            L.rect(a, 61, b, b0, (58, 70, 74), .3)
            L.rect(a, 61, b, 66, (240, 240, 226), .9)
            if not puerta:
                for y in range(80, b0 - 8, 22):
                    x = a + 2
                    while x < b - 8:
                        c = [(196, 40, 40), (240, 190, 40), (40, 110, 180), (230, 230, 220), (40, 140, 70), (150, 80, 40)][g.integers(6)]
                        L.rect(x, y + g.uniform(0, 5), x + 6, y + 15, tuple(int(v * .7) for v in c), .55)
                        x += g.uniform(7, 11)
                    L.rect(a, y + 15, b, y + 17, (120, 122, 122), .3)
            else:
                L.rect(b - 7 if x0 < 200 else a + 4, 120, b - 4 if x0 < 200 else a + 7, 150, (200, 202, 204))
                L.rect(a + 4, 98, b - 4, 108, aviso, .4)
            L.poli([(a + (b - a) * .55, 61), (a + (b - a) * .8, 61), (a + (b - a) * .35, b0), (a + (b - a) * .1, b0)], (92, 106, 112), .3)
    return L.fin(.04, 9)


def reja():
    """Edificio de detras: panete claro con franja de color y dos ventanas."""
    L = Lienzo(240, 210, (216, 214, 206))
    L.rect(0, 160, 240, 210, (150, 152, 152))
    for x in (30, 140):
        L.rect(x, 50, x + 70, 110, (58, 62, 66))
        L.rect(x + 4, 54, x + 33, 106, (84, 98, 106), .35)
        L.rect(x + 37, 54, x + 66, 106, (72, 86, 94), .2)
    return L.fin(.05, 4)


def rotulo(filas, fondo, w=240, h=120, luz=.5, marco=None):
    L = Lienzo(w, h, marco or fondo, luz)
    if marco:
        L.rect(4, 4, w - 4, h - 4, fondo, luz)
    alto = (h - 16) / sum(k for _, k, _ in filas)
    y = 8
    for t, k, c in filas:
        L.texto(12, y + alto * k * .1, w - 12, y + alto * k * .9, t, c, min(1, luz * 1.8), 'Black')
        y += alto * k
    return L.fin(.025)


def pintura(que):
    c = (222, 220, 210) if que != 'flecha' else (228, 186, 40)
    if que == 'entrada':
        L = Lienzo(300, 72, c, 0, True)
        L.texto(4, 6, 296, 66, 'ENTRADA', c, None, 'ExtraBold')
    elif que == 'flecha':     # apunta hacia arriba
        L = Lienzo(64, 176, c, 0, True)
        L.poli([(32, 4), (60, 62), (41, 62), (41, 172), (23, 172), (23, 62), (4, 62)], c)
    else:                     # chevrones
        L = Lienzo(96, 128, c, 0, True)
        for y in (0, 42, 84):
            L.poli([(4, y + 36), (48, y + 6), (92, y + 36), (92, y + 20), (48, y - 0), (4, y + 20)], c)
    return L.fin(0)


def sardinel(a, b):
    L = Lienzo(128, 24, a)
    for x in range(0, 128, 64):
        L.rect(x, 0, x + 32, 24, b)
    return L.fin(.06, 3)


def liso(c, luz=0.):
    return Lienzo(24, 24, c, luz).fin(0)


def brillo():
    """Charco de luz blanca que se apaga hacia la orilla; de dia no se usa."""
    n = 192
    y, x = np.mgrid[0:n, 0:n] / (n - 1) * 2 - 1
    k = np.clip(1 - np.maximum(abs(x), abs(y)) ** 2.2, 0, 1) * np.clip(1.25 - .5 * np.hypot(x, y), 0, 1)
    a = k[..., None] * np.array([255, 246, 226.])
    return np.dstack([a, np.full((n, n), 255.)]), a * .34


def dibujos():
    D = {'techo': techo(), 'reja': reja(), 'brillo': brillo()}
    for m in MARCAS:
        D.update({f'franja_{m}': franja(m), f'logo_{m}': logo(m), f'totem_{m}': totem(m), f'surtidor_{m}': surtidor(m)})
        D[f'c_{m}'] = liso(MARCAS[m]['base'], .16)
        D[f't_{m}'] = liso(MARCAS[m]['totem'], .12)
    D.update({'c_' + k: liso(c, .16 if k == 'blanco' else 0.) for k, c in COLORES.items()})
    am = (240, 190, 24)
    D.update(
        starmart=tienda('STAR MART', (190, 26, 32), BLANCO, (240, 240, 236), ('El Corral', (200, 28, 30), (255, 220, 40))),
        starmart2=tienda('STAR MART', (190, 26, 32), BLANCO, (240, 240, 236)),
        restaurante=tienda('RUMBOS', (22, 104, 56), (250, 206, 40), (250, 206, 40), ('24 horas', (250, 206, 40), (22, 84, 46))),
        bodytech=rotulo([('BODYTECH', 1., BLANCO)], (20, 21, 24), 320, 48, .5),
        altoque=tienda('altoque', (206, 26, 40), BLANCO, (246, 196, 24)),
        biomarket=tienda('BIOMARKET', (208, 30, 36), (255, 214, 30), (250, 200, 24), ('café', (250, 200, 24), (150, 24, 28))),
        spacio1=tienda('Spacio 1', (24, 84, 168), BLANCO, (250, 200, 20)),
        listo=tienda('Listo!', (246, 112, 24), BLANCO, (94, 40, 120)),
        minimarket=tienda('MINIMERCADO', (24, 120, 60), BLANCO, (250, 200, 24)),
        taller=tienda('LUBRICANTES  ·  SERVITECA', (40, 78, 150), BLANCO, (226, 226, 220), None, True),
        taller_rojo=tienda('CAMBIO DE ACEITE', (196, 28, 32), BLANCO, (246, 196, 24), None, True),
        montallantas=rotulo([('MONTALLANTAS', 1.1, BLANCO), ('LAVADO · CAMBIO DE ACEITE', .7, BLANCO), ('SUPER PRECIO', .9, (255, 220, 60)), ('$15.570', 1.7, BLANCO)], (200, 28, 34), 240, 200, .5, BLANCO),
        puntos=rotulo([('Puntos', 1.3, BLANCO), ('COLOMBIA', .6, (250, 200, 60))], (94, 40, 120), 200, 76),
        veinticuatro=rotulo([('24', 1.6, (30, 110, 50)), ('HORAS', .6, (30, 110, 50))], (250, 206, 30), 120, 160, .7, (30, 110, 50)),
        valla=rotulo([('VECI, TANQUEE AQUÍ', 1.2, BLANCO), ('AIRE Y AGUA GRATIS', .8, (255, 214, 40))], (24, 70, 150), 300, 110, .7, (40, 42, 46)),
        nofume=rotulo([('NO FUME', 1., (200, 24, 30)), ('APAGUE EL MOTOR', .7, NEGRO), ('NO USE CELULAR', .7, NEGRO)], BLANCO, 120, 80, 0., (200, 24, 30)),
        entrada=pintura('entrada'), flecha=pintura('flecha'), chevron=pintura('chevron'),
        bordillo=sardinel(am, (34, 34, 36)), extintor=rotulo([('EXTINTOR', 1., BLANCO)], (200, 26, 30), 60, 60, 0.))
    return D


def hueco(ocupado, w, h, n):
    for q in range(4):
        o = ocupado[q // 2 * C:q // 2 * C + C, q % 2 * C:q % 2 * C + C]
        S = np.pad(o.cumsum(0).cumsum(1), ((1, 0), (1, 0)))
        y, x = np.nonzero(S[h:, w:] - S[:-h, w:] - S[h:, :-w] + S[:-h, :-w] == 0)
        if len(y):
            return q, x[0], y[0]
    raise SystemExit('no cabe ' + n)


def atlas():
    """Imagen, imagen encendida y donde quedo cada dibujo: {nombre: (u0, v0, u1, v1)}."""
    D = dibujos()
    A, E, sitio = np.zeros((N, N, 4)), np.zeros((N, N, 3)), {}
    cuartos = [[0, 0, 0] for _ in range(4)]    # x, y, alto de la fila
    ocupado = np.zeros((N, N), bool)

    def pega(n, a, e, X0, Y0, w, h):
        borde = lambda t: np.pad(t, ((M, M), (M, M), (0, 0)), 'edge')
        A[Y0:Y0 + h + 2 * M, X0:X0 + w + 2 * M], E[Y0:Y0 + h + 2 * M, X0:X0 + w + 2 * M] = borde(a), borde(e)
        sitio[n] = ((X0 + M + .5) / N, (Y0 + M + .5) / N, (X0 + M + w - .5) / N, (Y0 + M + h - .5) / N)
        ocupado[Y0:Y0 + h + 2 * M, X0:X0 + w + 2 * M] = True

    # Las marcas nuevas van al final: asi no se corren los dibujos de las estaciones que ya estan en los mapas
    for n in sorted(D, key=lambda n: (n.endswith('_puma'), -D[n][0].shape[0], n)):
        a, e = D[n]
        h, w = a.shape[:2]
        if n.endswith('_puma'):    # en el primer hueco que quede
            q, x, y = hueco(ocupado, w + 2 * M, h + 2 * M, n)
            X0, Y0 = q % 2 * C + x, q // 2 * C + y
            pega(n, a, e, X0, Y0, w, h)
            continue
        for q, c in enumerate(cuartos):
            x, y, fila = c
            if x + w + 2 * M > C:
                x, y, fila = 0, y + fila, 0
            if y + h + 2 * M <= C:
                break
        else:
            raise SystemExit('no cabe ' + n)
        cuartos[q] = [x + w + 2 * M, y, max(fila, h + 2 * M)]
        X0, Y0 = q % 2 * C + x, q // 2 * C + y
        pega(n, a, e, X0, Y0, w, h)
    im = Image.fromarray(A.round().astype('u1'), 'RGBA')
    luz = Image.fromarray(E.round().astype('u1'), 'RGB').resize((C, C), Image.BOX)
    return im, luz, sitio


if __name__ == '__main__':
    im, luz, S = atlas()
    f = Image.new('RGB', (N + C, N), (70, 90, 120))
    f.paste(im, (0, 0), im)
    f.paste(luz, (N, 0))
    f.save('/tmp/w/atlas.jpg', quality=88)
    print(len(S))
