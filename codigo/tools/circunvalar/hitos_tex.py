"""Dibujos de los edificios reconocibles (hoja h) y sus ventanas encendidas (segunda pagina de luces). Los usa hitos.py.

Cada dibujo mide 512 x 512. La v crece hacia abajo y, salvo CityU, trae ocho pisos: el borde de arriba es el techo de un piso.
Son dibujos propios, hechos mirando fotos; ninguna foto entra en ellos.
"""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

LADO, S = 512, 2
N = LADO * S
LETRA = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
CORTINAS = [(196, 190, 178), (170, 160, 142), (206, 202, 196), (140, 134, 126), (120, 98, 78), (150, 120, 84), (92, 108, 130), (166, 128, 60), (128, 60, 54)]
CALIDAS = [(255, 214, 150), (255, 226, 178), (255, 200, 126), (244, 236, 214), (214, 226, 240)]


class Dibujo:
    def __init__(self, fondo, semilla):
        self.r = np.random.default_rng(semilla)
        self.im, self.luz = Image.new('RGB', (N, N), fondo), Image.new('RGB', (N, N))
        self.d, self.dl = ImageDraw.Draw(self.im), ImageDraw.Draw(self.luz)

    def rect(self, x0, y0, x1, y1, c):
        """Todo en fracciones del dibujo."""
        a = [round(v * N) for v in (x0, y0, x1, y1)]
        if a[2] > a[0] and a[3] > a[1]:
            self.d.rectangle([a[0], a[1], a[2] - 1, a[3] - 1], fill=tuple(int(np.clip(v, 0, 255)) for v in c))

    def varia(self, c, k):
        return np.array(c) * (1 + self.r.uniform(-k, k))

    def vidrio(self, x0, y0, x1, y1, base=(44, 54, 62), cortina=.4, prende=.2, sombra=.16, k=.35):
        """Un vidrio con su reflejo, a veces con cortina y a veces prendido de noche."""
        r = self.r
        c = self.varia(base, k)
        self.rect(x0, y0, x1, y1, c)
        # el cielo se refleja mas abajo que arriba
        self.rect(x0, y0 + (y1 - y0) * .55, x1, y1, c * 1.18)
        t = CORTINAS[int(r.choice(len(CORTINAS), p=[.27, .19, .26, .14, .05, .03, .03, .015, .015]))]
        if r.random() < cortina:
            t = self.varia(t, .12) * .74
            modo = r.random()
            if modo < .45:
                self.rect(x0, y0, x1, y1, t)
            elif modo < .75:
                m = x0 + (x1 - x0) * r.uniform(.3, .7)
                self.rect(*((x0, y0, m, y1) if r.random() < .5 else (m, y0, x1, y1)), t)
            else:
                self.rect(x0, y0, x1, y0 + (y1 - y0) * r.uniform(.3, .75), t)
        self.rect(x0, y0, x1, y0 + (y1 - y0) * sombra, c * .4)
        if r.random() < prende * .8:
            a = [round(v * N) for v in (x0, y0, x1, y1)]
            g = CALIDAS[int(r.integers(len(CALIDAS)))]
            fuerza = r.uniform(.3, .95)
            self.dl.rectangle([a[0], a[1], a[2] - 1, a[3] - 1], fill=tuple(int(v * fuerza) for v in g))

    def ventana(self, x0, y0, x1, y1, hojas, marco=(176, 178, 176), grueso=.0022, **k):
        """Ventana de varias hojas con su marco."""
        self.rect(x0, y0, x1, y1, marco)
        for a, b in zip(np.linspace(x0, x1, hojas + 1)[:-1], np.linspace(x0, x1, hojas + 1)[1:]):
            self.vidrio(a + grueso / 2, y0 + grueso / 2, b - grueso / 2, y1 - grueso / 2, **k)

    def fin(self, mugre=.05, chorreo=.03):
        """Manchas suaves que se repiten sin costura, y el tamano final."""
        a = np.asarray(self.im.resize((LADO, LADO), Image.LANCZOS)).astype(float)
        r = self.r
        m = np.zeros((LADO, LADO))
        for n, p in ((4, .5), (16, .3), (64, .2)):
            q = np.tile(r.standard_normal((n, n)), (3, 3))
            q = np.asarray(Image.fromarray(q.astype('f4')).resize((3 * LADO, 3 * LADO), Image.BICUBIC))
            m += p * q[LADO:2 * LADO, LADO:2 * LADO]
        c = np.repeat(np.tile(r.standard_normal(128), 1), 4)[None]
        a *= (1 + mugre * m + chorreo * c)[..., None]
        a += r.standard_normal((LADO, LADO))[..., None] * 1.6
        l = self.luz.resize((LADO, LADO), Image.LANCZOS)
        return np.clip(a, 0, 255).astype('u1'), np.asarray(l)


PISO = 1 / 8


def fenicia():
    """Un frente completo de 19,6 m: antepecho blanco corrido y ventana corrida de dos apartamentos por piso."""
    d = Dibujo((226, 227, 226), 1)
    for p in range(8):
        y = p * PISO
        d.rect(0, y, 1, y + .004, (196, 198, 200))
        d.rect(.012, y + PISO * .46, .988, y + PISO, (150, 154, 156))
        for a in range(4):
            x = .014 + a * .243
            hojas = [6, 5, 5, 6][a]
            vela = d.r.random() < .55
            for h in range(hojas):
                x0, w = x + h * .243 / hojas, .243 / hojas
                d.vidrio(x0 + .0016, y + PISO * .48, x0 + w - .0016, y + PISO * .985, cortina=.62 if vela else .25, prende=.3, base=(48, 56, 64))
            d.rect(x + .2395, y + PISO * .46, x + .2435, y + PISO, (214, 214, 212))
        d.rect(.012, y + PISO * .455, .988, y + PISO * .475, (120, 122, 124))
    return d.fin(.025, .012)


def fenicia_lado():
    """Costado ciego de 7,9 m con una ventana pequena por piso."""
    d = Dibujo((224, 225, 224), 2)
    for p in range(8):
        y = p * PISO
        d.rect(0, y, 1, y + .003, (206, 208, 208))
        d.rect(.595, y + PISO * .42, .745, y + PISO * .86, (190, 192, 192))
        d.ventana(.605, y + PISO * .44, .735, y + PISO * .84, 2, prende=.25, cortina=.3)
    return d.fin(.03, .03)


def blancas():
    """Bandas crema verdosas y ventana corrida; 22,7 m de frente."""
    d = Dibujo((204, 205, 186), 3)
    for p in range(8):
        y = p * PISO
        d.rect(0, y, 1, y + PISO * .07, (176, 180, 160))
        for a in range(6):
            x = .01 + a * .1635
            hueco = a in (1, 4)
            d.rect(x, y + PISO * .5, x + .162, y + PISO, (92, 98, 92))
            for h in range(4):
                x0 = x + .003 + h * .039
                d.vidrio(x0, y + PISO * .53, x0 + .0365, y + PISO * .97, base=(30, 34, 34) if hueco else (58, 68, 68), cortina=.12 if hueco else .4, prende=.24)
            d.rect(x + .1595, y + PISO * .5, x + .165, y + PISO, (188, 190, 170))
    return d.fin(.04, .035)


def blancas_lado():
    """Costado ciego acanalado."""
    d = Dibujo((198, 198, 178), 4)
    for k in range(16):
        x = k / 16
        d.rect(x, 0, x + .012, 1, (150, 150, 134))
        d.rect(x + .012, 0, x + .02, 1, (216, 216, 198))
    for p in range(8):
        d.rect(0, p * PISO, 1, p * PISO + .003, (176, 176, 158))
        for k in (5, 10):
            d.vidrio(k / 16 + .022, p * PISO + PISO * .45, k / 16 + .056, p * PISO + PISO * .8, prende=.2)
    return d.fin(.05, .06)


def bacata_este():
    """Vidrio oscuro casi continuo de la torre sur."""
    d = Dibujo((60, 68, 78), 5)
    for p in range(8):
        y = p * PISO
        for k in range(20):
            x = k / 20
            c = (78, 90, 106) if k % 5 else (106, 116, 130)
            d.vidrio(x + .002, y + PISO * .3, x + .048, y + PISO * .985, base=c, cortina=.14, prende=.14, sombra=.05, k=.16)
            d.rect(x + .002, y + PISO * .02, x + .048, y + PISO * .28, d.varia((92, 102, 116), .1))
    return d.fin(.03, .02)


def bacata_malla():
    """Vidrio plateado con malla de las terrazas."""
    d = Dibujo((168, 176, 182), 6)
    for p in range(8):
        y = p * PISO
        for k in range(12):
            x = k / 12
            c = d.varia((150, 160, 168), .14)
            d.vidrio(x + .003, y + PISO * .1, x + .08, y + PISO * .97, base=c, cortina=.1, prende=.12, sombra=.03, k=.08)
            for j in range(1, 4):
                d.rect(x + j * .02, y + PISO * .1, x + j * .02 + .0025, y + PISO * .97, (206, 211, 214))
            for j in (.38, .66):
                d.rect(x, y + PISO * j, x + 1 / 12, y + PISO * j + .0025, (200, 206, 210))
        d.rect(0, y, 1, y + PISO * .07, (112, 120, 126))
    d.rect(0, 0, 1, .012, (62, 68, 74))
    return d.fin(.03, .015)


def bacata_bandas():
    """Placas blancas corridas y vidrio hundido."""
    d = Dibujo((206, 208, 206), 7)
    for p in range(8):
        y = p * PISO
        d.rect(0, y + PISO * .36, 1, y + PISO, (70, 76, 82))
        for k in range(14):
            d.vidrio(k / 14 + .002, y + PISO * .42, (k + 1) / 14 - .002, y + PISO * .96, base=(62, 72, 82), cortina=.35, prende=.2, sombra=.25)
        d.rect(0, y + PISO * .33, 1, y + PISO * .37, (150, 152, 150))
    return d.fin(.03, .02)


def bacata_norte():
    """Torre norte: bandas claras y, a la derecha, un panel de concreto."""
    d = Dibujo((190, 188, 178), 8)
    for p in range(8):
        y = p * PISO
        d.rect(0, y + PISO * .5, .655, y + PISO, (96, 100, 102))
        for k in range(12):
            d.vidrio(k * .0545 + .003, y + PISO * .54, k * .0545 + .051, y + PISO * .97, base=(84, 94, 102), cortina=.45, prende=.2)
        for k in range(3):
            d.rect(.665 + k * .111, y + .002, .665 + (k + 1) * .111 - .002, y + PISO, d.varia((176, 172, 158), .03))
    d.rect(.652, 0, .664, 1, (96, 96, 92))
    return d.fin(.035, .03)


def world_service():
    """Banda blanca y ventana hundida, para el remate curvo y el vidrio de cada piso (la mitad de abajo)."""
    d = Dibujo((226, 226, 224), 9)
    for p in range(8):
        y = p * PISO
        d.rect(0, y + PISO * .55, 1, y + PISO, (28, 28, 30))
        for k in range(16):
            d.vidrio(k / 16 + .001, y + PISO * .56, (k + 1) / 16 - .001, y + PISO, base=(46, 46, 50), cortina=.16, prende=.26, sombra=.35)
    return d.fin(.02, .01)


def fonade():
    """Vidrio oscuro con parteluces verticales."""
    d = Dibujo((42, 46, 52), 10)
    for p in range(8):
        y = p * PISO
        for k in range(16):
            d.vidrio(k / 16 + .004, y + PISO * .3, (k + 1) / 16 - .004, y + PISO, base=(58, 66, 76), cortina=.05, prende=.16, sombra=.05, k=.22)
            d.rect(k / 16, y, (k + 1) / 16, y + PISO * .28, d.varia((50, 54, 60), .08))
    for k in range(16):
        d.rect(k / 16 - .003, 0, k / 16 + .004, 1, (106, 108, 106))
        d.rect(k / 16 + .004, 0, k / 16 + .009, 1, (24, 26, 30))
    return d.fin(.03, .01)


def avianca():
    """Antepechos claros y aletas verticales de aluminio."""
    d = Dibujo((172, 170, 162), 11)
    for p in range(8):
        y = p * PISO
        for k in range(20):
            d.vidrio(k / 20 + .003, y + PISO * .36, (k + 1) / 20 - .003, y + PISO * .98, base=(66, 70, 74), cortina=.14, prende=.18, sombra=.12, k=.2)
        d.rect(0, y + PISO * .33, 1, y + PISO * .37, (120, 118, 112))
    for k in range(20):
        d.rect(k / 20 - .004, 0, k / 20 + .004, 1, (190, 188, 180))
        d.rect(k / 20 + .004, 0, k / 20 + .010, 1, (92, 92, 90))
    return d.fin(.03, .02)


def ladrillo(d, c, k=.07):
    """Hiladas muy tenues; de lejos solo se ve el color vivo."""
    for y in np.arange(0, 1, 1 / 128):
        d.rect(0, y, 1, y + 1 / 128, d.varia(c, k))
        for x in d.r.uniform(0, 1, 5):
            d.rect(x, y, x + d.r.uniform(.03, .12), y + 1 / 128, d.varia(c, k * 1.8))


def san_martin():
    """Ladrillo marron, ventanas bajas y balcones en sombra."""
    d = Dibujo((104, 80, 70), 12)
    ladrillo(d, (106, 82, 72))
    for p in range(8):
        y = p * PISO
        d.rect(0, y, 1, y + .004, (84, 60, 50))
        for x in (.04, .54):
            d.ventana(x, y + PISO * .42, x + .2, y + PISO * .8, 4, marco=(150, 146, 140), cortina=.5, prende=.28)
            d.rect(x + .27, y + PISO * .16, x + .44, y + PISO * .98, (26, 20, 20))
            d.vidrio(x + .285, y + PISO * .3, x + .425, y + PISO * .7, base=(44, 42, 44), cortina=.3, prende=.3, sombra=.3)
            d.rect(x + .26, y + PISO * .7, x + .45, y + PISO, d.varia((116, 91, 80), .05))
    return d.fin(.05, .03)


def parque():
    """Ladrillo naranja: antepecho y ventana corrida, con terrazas en sombra."""
    d = Dibujo((173, 112, 86), 13)
    ladrillo(d, (175, 113, 87))
    for p in range(8):
        y = p * PISO
        d.rect(0, y + PISO * .02, 1, y + PISO * .05, (144, 98, 78))
        for a in range(4):
            x = a / 4 + (p % 2) * .06
            for q in (0, -1):
                if a == 3 or q == 0:
                    d.ventana(x + q + .012, y + PISO * .5, x + q + .172, y + PISO * .93, 5, marco=(206, 198, 188), cortina=.6, prende=.3)
            for q in (0, -1):
                d.rect(x + q + .188, y + PISO * .44, x + q + .238, y + PISO * .97, (58, 30, 24))
    return d.fin(.05, .03)


def cityu(modo, semilla):
    """Frente entero, 30 o 26 pisos: marco gris, dos cuerpos y paneles de color como pixeles."""
    pisos = 30 if modo == 'mezcla' else 26
    d = Dibujo((112, 108, 104), semilla)
    r = d.r
    verdes = [(30, 128, 66), (58, 158, 72), (92, 178, 78), (24, 104, 70)]
    limas = [(166, 186, 74), (188, 200, 96), (150, 160, 70), (132, 176, 74), (178, 170, 88)]
    azules = [(38, 118, 186), (66, 148, 210), (24, 92, 160), (108, 176, 224), (50, 132, 200)]
    for c0 in (.055, .53):
        ancho, m = .415, 9
        borde = {k: (r.normal(.6, .06), r.normal(.32, .06)) for k in range(m)}
        for p in range(pisos):
            y = p / pisos
            h = 1 / pisos
            alto = 1 - (p + .5) / pisos
            # los paneles suben o bajan un poco: cada dos columnas se corren medio piso
            for k in range(m):
                x = c0 + k * ancho / m
                w = ancho / m
                a, b = borde[k]
                f = alto + r.normal(0, .035)
                if modo == 'azul':
                    t = azules
                elif modo == 'verde':
                    t = verdes if f < .3 else limas
                else:
                    t = azules if f > a else limas if f > b else verdes
                d.rect(x, y, x + w, y + h, d.varia(t[int(r.integers(len(t)))], .06))
                if (k + p) % 2 == 0 or r.random() < .16:
                    y0 = y + h * (.12 if k % 2 else .3)
                    d.rect(x + w * .1, y0, x + w * .92, y0 + h * .66, (214, 220, 220))
                    d.vidrio(x + w * .16, y0 + h * .05, x + w * .86, y0 + h * .6, base=(120, 136, 150), cortina=.5, prende=.34, k=.25)
    for x in (.0, .49, .97):
        for y in np.arange(0, 1, 2 / pisos):
            d.rect(x, y, x + .03, y + .002, (88, 86, 84))
    return d.fin(.02, .01)


def tequendama():
    """Ladrillo rojo con filas de ventanas de marco claro; 15 m."""
    d = Dibujo((150, 100, 88), 17)
    ladrillo(d, (152, 101, 89))
    for p in range(8):
        y = p * PISO
        d.rect(0, y, 1, y + .003, (132, 88, 76))
        for a in range(4):
            x = a / 4 + .025
            d.rect(x - .006, y + PISO * .4, x + .206, y + PISO * .86, (206, 196, 172))
            d.ventana(x, y + PISO * .43, x + .2, y + PISO * .82, 4, marco=(196, 194, 184), cortina=.6, prende=.3)
    return d.fin(.04, .03)


def hospital():
    """Crema con ventanas cuadradas en fila y nervios verticales; 16 m."""
    d = Dibujo((206, 196, 170), 18)
    for p in range(8):
        y = p * PISO
        d.rect(0, y, 1, y + .006, (186, 176, 150))
        for a in range(6):
            x = a / 6
            d.rect(x + .02, y + PISO * .84, x + .146, y + PISO * .88, (180, 170, 146))
            d.ventana(x + .028, y + PISO * .36, x + .138, y + PISO * .82, 2, marco=(170, 168, 156), cortina=.45, prende=.42, base=(58, 66, 70))
    for a in range(6):
        d.rect(a / 6 - .008, 0, a / 6 + .008, 1, (222, 212, 188))
        d.rect(a / 6 + .008, 0, a / 6 + .014, 1, (156, 148, 126))
    return d.fin(.04, .04)


def concreto(c, semilla, alto=8, ancho=6):
    """Concreto a la vista en paneles."""
    d = Dibujo(c, semilla)
    for p in range(alto):
        for a in range(ancho):
            d.rect(a / ancho, p / alto, (a + 1) / ancho, (p + 1) / alto, d.varia(c, .03))
            d.rect(a / ancho, p / alto, a / ancho + .003, (p + 1) / alto, np.array(c) * .8)
        d.rect(0, p / alto, 1, p / alto + .003, np.array(c) * .8)
    return d.fin(.06, .05)


# Avisos y colores lisos: donde queda cada uno en h_varios (u0, v0, u1, v1).
VARIOS = dict(davivienda=(0, 0, 1, 74 / 512), tequendama=(0, 84 / 512, 1, 164 / 512),
              **{n: (k % 8 / 8 + .02, .75 + k // 8 / 8 + .02, k % 8 / 8 + .105, .75 + k // 8 / 8 + .105) for k, n in enumerate(
                  ['blanco', 'oscuro', 'bronce', 'teja', 'marron', 'naranja', 'gris', 'verdoso', 'cubierta', 'beige'])})
LISOS = dict(blanco=(228, 228, 226), oscuro=(34, 36, 40), bronce=(142, 104, 78), teja=(152, 101, 89), marron=(104, 80, 70), naranja=(175, 113, 87),
             gris=(116, 112, 108), verdoso=(134, 146, 134), cubierta=(150, 148, 142), beige=(190, 180, 158))


def varios():
    d = Dibujo((128, 126, 122), 21)
    # Davivienda: letras rojas y la casita sobre el concreto del ultimo piso.
    w, h = N, 74 * S
    d.d.rectangle([0, 0, N, 79 * S], fill=(196, 192, 182))
    for k in range(5):
        d.d.line([k * N // 4, 0, k * N // 4, 79 * S], fill=(168, 164, 154), width=3)
    alto = 52 * S
    f = ImageFont.truetype(LETRA, 58 * S)
    texto = Image.new('L', (f.getbbox('DAVIVIENDA')[2] + 20, 90 * S))
    ImageDraw.Draw(texto).text((0, 0), 'DAVIVIENDA', font=f, fill=255)
    texto = texto.crop(texto.getbbox()).resize((int(N * .80), alto), Image.LANCZOS)
    casa = Image.new('L', (200, 200))
    c = ImageDraw.Draw(casa)
    c.polygon([(100, 4), (196, 78), (196, 118), (178, 118), (178, 196), (22, 196), (22, 118), (4, 118), (4, 78)], fill=255)
    c.rectangle([58, 104, 142, 172], fill=0)
    c.rectangle([86, 128, 114, 172], fill=255)
    casa = casa.resize((int(N * .068), alto), Image.LANCZOS)
    y = (h - alto) // 2
    for im, x in ((casa, int(N * .035)), (texto, int(N * .135))):
        sombra = im.point(lambda v: v * .45)
        d.im.paste((90, 60, 54), (x + 5, y + 6), sombra)
        d.im.paste((226, 30, 36), (x, y), im)
        d.luz.paste((90, 8, 8), (x, y), im.filter(ImageFilter.GaussianBlur(9)))
        d.luz.paste((255, 44, 38), (x, y), im)
    # Tequendama: letras oscuras sobre el tablero gris de la cubierta.
    d.d.rectangle([0, 82 * S, N, 166 * S], fill=(176, 178, 176))
    f = ImageFont.truetype(LETRA, 60 * S)
    t = Image.new('L', (f.getbbox('TEQUENDAMA')[2] + 20, 90 * S))
    ImageDraw.Draw(t).text((0, 0), 'TEQUENDAMA', font=f, fill=255)
    t = t.crop(t.getbbox()).resize((int(N * .86), 46 * S), Image.LANCZOS)
    d.im.paste((48, 50, 54), (int(N * .07), 101 * S), t)
    d.luz.paste((200, 196, 180), (int(N * .07), 101 * S), t)
    for k, c in enumerate(LISOS.values()):
        d.rect(k % 8 / 8, .75 + k // 8 / 8, k % 8 / 8 + .125, .875 + k // 8 / 8, c)
    return d.fin(.015, 0)


def capas():
    """nombre -> (dibujo, luces)"""
    return dict(
        h_fenicia=fenicia(), h_fenicia_lado=fenicia_lado(), h_blancas=blancas(), h_blancas_lado=blancas_lado(),
        h_bacata_este=bacata_este(), h_bacata_malla=bacata_malla(), h_bacata_bandas=bacata_bandas(), h_bacata_norte=bacata_norte(),
        h_world=world_service(), h_fonade=fonade(), h_avianca=avianca(), h_sanmartin=san_martin(), h_parque=parque(),
        h_cityu_mezcla=cityu('mezcla', 14), h_cityu_azul=cityu('azul', 15), h_cityu_verde=cityu('verde', 16),
        h_tequendama=tequendama(), h_hospital=hospital(), h_concreto=concreto((184, 176, 156), 19), h_gris=concreto((116, 112, 108), 20), h_varios=varios())


def hoja(dibujos):
    """Junta dibujos de 512 en filas de ocho."""
    im = Image.new('RGB', (8 * LADO, -(-len(dibujos) // 8) * LADO))
    for k, a in enumerate(dibujos):
        im.paste(Image.fromarray(a), (k % 8 * LADO, k // 8 * LADO))
    return im


if __name__ == '__main__':
    import sys
    C = capas()
    hoja([c[0] for c in C.values()]).save(sys.argv[1])
    hoja([c[1] for c in C.values()]).save(sys.argv[2])
