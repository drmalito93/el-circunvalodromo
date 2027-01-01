"""Dibujos de las torres vecinas a la Circunvalar y a la Septima (tercera pagina de la hoja h) y sus luces de noche. Los usa torres.py.

512 x 512 cada uno, ocho pisos, la v crece hacia abajo. Cada fachada se arma con tramos verticales: pared, ventana, cinta de vidrio, balcon, ranura o vidrio
corrido. Son dibujos propios, hechos mirando fotos; ninguna foto entra en ellos.
"""
import pathlib
import sys

import numpy as np

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent / 'norte'))
from hitos_tex import Dibujo, hoja  # noqa: E402,F401
from septima_hitos_tex import ladrillos, letrero, limpio  # noqa: E402

P = 1 / 8
NAR, TER, OCRE, TOSTADO = (190, 122, 90), (178, 112, 90), (190, 152, 104), (164, 138, 112)


def fachada(semilla, tramos, vidrio=(50, 60, 68), marco=(176, 178, 176), cortina=.4, prende=.2, linea=None, mugre=.04):
    """tramos: (ancho, clase, color, opciones). El ancho va en partes; todos llenan el dibujo."""
    d = Dibujo((128, 128, 128), semilla)
    total = sum(t[0] for t in tramos)
    x = 0.
    for ancho, clase, color, *op in tramos:
        op = op[0] if op else {}
        x0, x1 = x, x + ancho / total
        x = x1
        w = x1 - x0
        if op.get('lad'):
            ladrillos(d, x0, 0, x1, 1, color, 96)
        else:
            d.rect(x0, 0, x1, 1, color)
        for p in range(8):
            y = p * P
            Y = lambda v: y + v * P   # noqa: B023
            v = dict(base=op.get('vidrio', vidrio), cortina=op.get('cortina', cortina), prende=op.get('prende', prende))
            m = op.get('marco', marco)
            a, b = op.get('de', .14), op.get('a', .64)
            if clase == 'v':       # ventanas sueltas
                for u0, u1 in op.get('en', [(.16, .84)]):
                    d.rect(x0 + w * u0 - .003, Y(b), x0 + w * u1 + .003, Y(b) + .005, np.array(color) * .72)
                    d.ventana(x0 + w * u0, Y(a), x0 + w * u1, Y(b), op.get('n', 2), marco=m, **v)
            elif clase == 'c':     # cinta corrida
                d.ventana(x0, Y(a), x1, Y(b), op.get('n', 6), marco=m, **v)
                d.rect(x0, Y(b), x1, Y(b) + .006, np.array(color) * .7)
                d.rect(x0, Y(a) - .004, x1, Y(a), np.array(color) * .62)
            elif clase == 'b':     # balcon: hueco en sombra, vidrio al fondo y baranda
                d.rect(x0, Y(.06), x1, Y(1.), (46, 44, 44))
                d.ventana(x0 + w * .06, Y(.16), x1 - w * .06, Y(.62), op.get('n', 3), marco=(96, 96, 96), **dict(v, base=np.array(v['base']) * .7))
                bar = op.get('baranda', color)
                d.rect(x0, Y(.56), x1, Y(.9), bar)
                if op.get('barrotes'):
                    for q in np.arange(x0, x1, .011):
                        d.rect(q, Y(.6), q + .006, Y(.88), (58, 56, 56))
                d.rect(x0, Y(.9), x1, Y(1.06), color)
                d.rect(x0, Y(.0), x1, Y(.06), color)
            elif clase == 'g':     # vidrio de piso a piso, con montantes
                n = op.get('n', 4)
                for q in range(n):
                    u0, u1 = x0 + w * q / n, x0 + w * (q + 1) / n
                    d.rect(u0, Y(0), u1, Y(1), m)
                    g = op.get('g', .0025)
                    d.vidrio(u0 + g, Y(op.get('franja', .2)), u1 - g, Y(1), sombra=.05, **v)
                    d.rect(u0 + g, Y(.02), u1 - g, Y(op.get('franja', .2) - .03), d.varia(op.get('antepecho', np.array(v['base']) * .72), .08))
            elif clase == 'l':     # laminas horizontales
                for q in range(op.get('n', 4)):
                    t = q / op.get('n', 4)
                    for u in range(8):
                        d.vidrio(x0 + w * u / 8, Y(t), x0 + w * (u + 1) / 8, Y(t + 1 / op.get('n', 4)), sombra=.1, k=.12, **dict(v, cortina=v['cortina'] * .3))
                    d.rect(x0, Y(t), x1, Y(t) + .0045, op.get('lamina', (150, 156, 158)))
            elif clase == 'r':     # ranura
                d.rect(x0, Y(0), x1, Y(.93), np.array(color) * d.r.uniform(.85, 1.1))
            elif clase == 'n':     # raya angosta y oscura en cada piso
                d.rect(x0, Y(.34), x1, Y(.48), (50, 52, 56))
            if linea is not None and clase not in 'rgl':
                d.rect(x0, Y(0), x1, Y(0) + .0035, linea)
        if op.get('canto'):        # borde vertical
            d.rect(x0, 0, x0 + .004, 1, np.array(color) * op['canto'])
    return d.fin(mugre, .015)


def liso(color, semilla):
    def f():
        d = Dibujo(color, semilla)
        ladrillos(d, 0, 0, 1, 1, color, 128)
        return d.fin(.05, .02)
    return f


def liston():
    d = Dibujo((112, 86, 68), 1190)
    for i in range(64):
        d.rect(i / 64, 0, i / 64 + .009, 1, d.varia((158, 124, 98), .08))
    return d.fin(.03, 0)


def city():
    """Paneles de piedra amarilla en damero, con las ventanas negras corridas de un piso a otro."""
    d = Dibujo((30, 31, 34), 1130)
    for p in range(8):
        for c in range(8):
            x, y = c / 8, p * P
            if (c + p // 1) % 2:
                d.rect(x + .004, y + .004, x + .125, y + P - .004, d.varia((206, 188, 126), .05))
                for q in range(5):
                    d.rect(x + .004, y + .004 + q * P / 5, x + .125, y + .007 + q * P / 5, (178, 160, 104))
            else:
                d.vidrio(x + .02, y + .012, x + .08, y + P - .012, base=(70, 78, 84), prende=.25)
                d.rect(x + .088, y + .004, x + .125, y + P - .004, d.varia((206, 188, 126), .05))
    return d.fin(.03, .01)


def cedro():
    """Un frente de 14 x 6,4 m: arriba balcon de madera entre muros blancos, abajo arcos y corredor de columnas."""
    d = Dibujo((228, 225, 214), 1210)
    M = (74, 44, 34)
    d.rect(0, 0, 1, .05, M)
    # piso alto
    d.rect(.30, .08, .98, .46, (52, 36, 32))
    for k in range(6):
        u = .32 + k * .11
        d.ventana(u, .13, u + .075, .33, 2, marco=(150, 122, 96), base=(60, 58, 56), prende=.3)
    for q in np.arange(.30, .98, .012):
        d.rect(q, .34, q + .007, .46, (116, 66, 48))
    d.rect(.30, .33, .98, .348, M)
    for k in range(7):
        d.rect(.295 + k * .113, .06, .308 + k * .113, .47, M)
    d.rect(.29, .455, .99, .485, M)
    d.rect(.07, .13, .21, .34, M)
    d.ventana(.08, .145, .20, .33, 2, marco=(120, 92, 70), base=(58, 58, 60), prende=.4)
    # piso bajo
    d.rect(.32, .52, .97, .99, (112, 104, 94))
    for k in range(5):
        u = .34 + k * .13
        d.ventana(u, .60, u + .085, .985, 2, marco=M, base=(54, 50, 48), prende=.35)
    for k in range(5):
        d.rect(.315 + k * .163, .49, .335 + k * .163, .99, (226, 222, 210))
    N = d.im.size[0]
    for u in (.06, .19):
        c, w = u * N, .042 * N
        d.d.pieslice([c - w, .60 * N, c + w, .60 * N + 2 * w], 180, 360, fill=(52, 40, 36))
        d.d.rectangle([c - w, .60 * N + w, c + w, .84 * N], fill=(52, 40, 36))
        d.rect(u - .003, .61, u + .003, .84, (150, 122, 96))
        d.rect(u - .05, .845, u + .05, .86, (196, 190, 176))
    d.rect(0, .955, .31, 1, (150, 140, 122))
    return d.fin(.025, .02)


AVISOS = dict(wtc=(0, 0, 16, 2), cedro=(0, 2, 16, 5), pantalla=(0, 5, 8, 9), resteq=(8, 5, 16, 7), salud=(0, 9, 16, 11), bosques=(8, 7, 16, 9))


def region(n, orilla=.002):
    x0, y0, x1, y1 = (v / 16 for v in AVISOS[n])
    return x0 + orilla, y0 + orilla, x1 - orilla, y1 - orilla


def avisos():
    d = Dibujo((60, 60, 60), 1220)
    q = {n: [w / 16 for w in v] for n, v in AVISOS.items()}
    d.rect(*q['wtc'], (226, 227, 226))
    letrero(d, *q['wtc'], 'WORLD TRADE CENTER BOGOTÁ', (54, 52, 60), None, .86, prende=.2)
    d.rect(*q['cedro'], (206, 188, 150))
    x0, y0, x1, y1 = q['cedro']
    d.rect(x0 + .01, y0 + .012, x1 - .01, y0 + .018, (150, 128, 96))
    d.rect(x0 + .01, y1 - .018, x1 - .01, y1 - .012, (150, 128, 96))
    letrero(d, x0, y0 + .02, x1, (y0 + y1) / 2, 'CENTRO CULTURAL HACIENDA EL CEDRO', (92, 66, 42), None, .8, prende=.15)
    letrero(d, x0, (y0 + y1) / 2, x1, y1 - .02, 'MUSEO FRANCISCO DE PAULA SANTANDER', (92, 66, 42), None, .84, prende=.15)
    x0, y0, x1, y1 = q['pantalla']
    for k, c in enumerate(((36, 70, 178), (52, 104, 214), (90, 60, 190), (30, 44, 120))):
        d.rect(x0 + (x1 - x0) * k / 4, y0, x0 + (x1 - x0) * (k + 1) / 4, y1, c)
        N = d.im.size[0]
        d.dl.rectangle([(x0 + (x1 - x0) * k / 4) * N, y0 * N, (x0 + (x1 - x0) * (k + 1) / 4) * N, y1 * N], fill=c)
    letrero(d, x0, y0 + .02, x1, y1 - .02, 'BOGOTÁ', (250, 250, 250), None, .7)
    d.rect(*q['resteq'], (92, 128, 168))
    letrero(d, *q['resteq'], 'RESIDENCIAS TEQUENDAMA', (190, 206, 222), None, .86, prende=.6)
    d.rect(*q['salud'], (34, 48, 122))
    for k in range(4):
        letrero(d, k / 4, q['salud'][1], k / 4 + .25, q['salud'][3], ('SALUD', 'DROGUERÍA', 'CENTRO MÉDICO', 'FARMACIA')[k], (232, 234, 240), None, .7)
    return limpio(d)


GR = lambda *c: tuple(c)
B = dict(lad=True)


def F(semilla, *tramos, **k):
    return lambda: fachada(semilla, tramos, **k)


def capas():
    AZ, TEAL, OSC = (58, 84, 112), (74, 116, 124), (36, 40, 46)
    claro = (196, 198, 200)
    C = dict(
        t_avisos=avisos, t_lad_naranja=liso(NAR, 1101), t_lad_terra=liso(TER, 1102), t_lad_ocre=liso(OCRE, 1103), t_lad_tostado=liso(TOSTADO, 1104), t_liston=liston,
        # el centro
        t_gjq=F(1110, (12, 'c', (158, 130, 102), dict(lad=True, n=9, a=.62)), vidrio=(40, 44, 52), marco=(120, 114, 106), linea=(120, 98, 78)),
        t_gjq_gris=F(1111, (12, 'c', (132, 140, 148), dict(n=9, a=.62)), vidrio=(42, 48, 58), marco=(120, 124, 130), linea=(100, 106, 114)),
        t_19=F(1112, *[(3, 'v', TOSTADO, dict(lad=True, en=[(.2, .82)], n=3, a=.6, marco=(92, 84, 78), canto=.8))] * 4, vidrio=(40, 42, 48), linea=(142, 118, 96)),
        t_19_balcon=F(1113, (12, 'c', (150, 126, 104), dict(lad=True, n=10, a=.66, marco=(84, 78, 74))), vidrio=(36, 36, 40), linea=(110, 92, 76), cortina=.5),
        t_barichara=F(1114, (12, 'c', (186, 168, 138), dict(n=9, a=.63, marco=(150, 146, 140))), vidrio=(58, 66, 74), linea=(156, 140, 114), cortina=.5),
        t_barichara_ciego=F(1115, (5, 'm', (182, 160, 124)), (2, 'v', (174, 152, 118), dict(en=[(.2, .8)], n=2)), (5, 'm', (182, 160, 124)), linea=(166, 146, 112)),
        t_barcelona=F(1116, (10, 'c', (84, 92, 102), dict(n=8, a=.6, marco=(120, 128, 136))), (1.4, 'm', (66, 72, 80)), vidrio=(58, 68, 80), linea=(64, 70, 78), prende=.25),
        t_barcelona_azul=F(1117, (7, 'm', (164, 174, 198)), (3, 'c', (156, 166, 190), dict(n=3, a=.56, marco=(210, 214, 222))), (2, 'm', (164, 174, 198)), vidrio=(70, 82, 100), linea=(150, 160, 184)),
        t_city=city,
        t_utadeo=F(1118, *[(3, 'v', (200, 192, 178), dict(en=[(.24, .74)], n=2, a=.58))] * 4, vidrio=(62, 74, 88), linea=(182, 174, 160)),
        t_klm=F(1119, (12, 'c', (98, 95, 98), dict(n=8, a=.58, marco=(60, 60, 64))), vidrio=(84, 96, 108), linea=(66, 64, 68), cortina=.3),
        t_klm_verde=F(1120, (4, 'm', (112, 142, 104)), (3, 'v', (112, 142, 104), dict(en=[(.1, .9)], n=3, a=.58)), (2, 'm', (104, 134, 98)), (3, 'v', (112, 142, 104), dict(en=[(.1, .9)], n=3, a=.58)),
                      vidrio=(76, 90, 92), linea=(94, 122, 88)),
        t_aletas=F(1121, *[(1, 'g', OSC, dict(n=1, marco=(158, 148, 122), g=.006, franja=.22, antepecho=(52, 52, 52)))] * 10, vidrio=(46, 50, 56), prende=.14, cortina=.1),
        t_coral_azul=F(1122, (10, 'c', (92, 136, 190), dict(n=7, a=.6, marco=(200, 208, 216))), vidrio=(74, 104, 134), linea=(70, 108, 160)),
        t_resteq=F(1123, *[(1.7, 'v', (178, 162, 130), dict(en=[(.06, .95)], n=2, de=.1, a=.6, marco=(200, 196, 184)))] * 8, vidrio=(92, 100, 106), linea=(150, 136, 108), cortina=.55, prende=.24),
        t_occidente=F(1124, *[(.9, 'm', (214, 214, 212)), (.5, 'r', (46, 48, 52))] * 9, prende=.1),
        t_occidente_malla=F(1125, *[(1, 'v', (208, 208, 204), dict(en=[(.24, .76)], n=1, de=.12, a=.78, marco=(70, 70, 72)))] * 12, vidrio=(46, 48, 54), cortina=.2, linea=(180, 180, 176)),
        t_bulevar=F(1126, (2.4, 'v', (170, 104, 78), dict(lad=True, en=[(.08, .92)], n=3)), (1.4, 'm', (178, 176, 168)), (2.4, 'v', (170, 104, 78), dict(lad=True, en=[(.08, .92)], n=3)), (1.8, 'b', (150, 148, 142)),
                    linea=(130, 82, 62)),
        t_amarillo=F(1127, (7, 'm', (214, 184, 118)), (.8, 'v', (206, 176, 112), dict(en=[(.0, 1.)], n=1, de=.1, a=.7, marco=(150, 142, 122))), (7, 'm', (214, 184, 118)), linea=(204, 174, 110), vidrio=(112, 112, 106)),
        t_central=F(1128, *[(2.6, 'v', (184, 116, 92), dict(lad=True, en=[(.3, .8)], n=2, a=.56, marco=(120, 110, 106)))] * 4, vidrio=(56, 58, 66), linea=(158, 98, 78)),
        t_allianz=F(1129, (12, 'c', (176, 108, 78), dict(lad=True, n=8, de=.2, a=.56, marco=(90, 84, 82))), vidrio=(38, 38, 42), linea=(146, 88, 64), prende=.16),
        t_panorama=F(1131, (3, 'v', NAR, dict(lad=True, en=[(.1, .9)], n=3, a=.6)), (.7, 'm', (182, 116, 86), B), (2.6, 'b', (176, 160, 144), dict(baranda=(150, 140, 130), barrotes=True)), (3, 'v', NAR, dict(lad=True, en=[(.1, .9)], n=3, a=.6)),
                     (1.2, 'v', NAR, dict(lad=True, en=[(.25, .75)], n=1, a=.5)), vidrio=(66, 74, 80), linea=(160, 94, 64)),
        t_dian=F(1132, (6, 'c', (226, 222, 210), dict(n=5, de=.18, a=.78, marco=(60, 70, 72))), (4, 'c', (226, 222, 210), dict(n=4, de=.18, a=.78, marco=(60, 70, 72), vidrio=(96, 158, 160))), (3, 'm', (224, 219, 206)),
                 vidrio=(56, 78, 82), cortina=.12, linea=(196, 192, 180)),
        t_dian_lado=F(1133, (9, 'c', (46, 48, 54), dict(n=7, de=.3, a=.6, marco=(38, 40, 46))), vidrio=(28, 30, 36), prende=.1, linea=(62, 64, 70)),
        t_bancolombia=F(1134, (12, 'g', AZ, dict(n=10, marco=(24, 28, 36), franja=.3, antepecho=(34, 40, 52))), vidrio=(50, 62, 82), cortina=.05),
        t_kandinsky=F(1135, (.9, 'm', (182, 116, 86), B), (2.6, 'b', (150, 148, 146), dict(baranda=(132, 130, 130))), (.7, 'm', (182, 116, 86), B), (2.2, 'v', (146, 144, 142), dict(en=[(.04, .96)], n=3, a=.62)), vidrio=(54, 58, 64),
                      linea=(126, 96, 80)),
        t_segal=F(1136, (3, 'v', NAR, dict(lad=True, en=[(.06, .94)], n=3, a=.6)), (1.2, 'm', (150, 148, 146)), (3, 'b', (156, 154, 150), dict(baranda=(170, 168, 162))), (1, 'm', NAR, B), vidrio=(58, 64, 72), linea=(158, 94, 64)),
        t_calle45=F(1137, (1, 'm', (170, 98, 82), B), (3, 'v', (170, 98, 82), dict(lad=True, en=[(.0, 1.)], n=4, a=.6)), vidrio=(78, 82, 88), linea=(206, 190, 176), cortina=.6),
        t_sanjose=F(1138, (3.4, 'v', (222, 223, 222), dict(en=[(.05, .95)], n=3, a=.56)), (2.2, 'v', (222, 223, 222), dict(en=[(.2, .8)], n=2, a=.56)), vidrio=(78, 86, 94), linea=(198, 200, 202)),
        t_quintessence=F(1139, (12, 'l', (96, 124, 126), dict(n=4, lamina=(196, 208, 206))), vidrio=(82, 112, 114), cortina=.3),
        # la Septima
        t_98=F(1140, (2.2, 'm', TER, B), (4.2, 'v', TER, dict(lad=True, en=[(.03, .97)], n=4, de=.12, a=.66, marco=(66, 58, 56))), (1.4, 'v', TER, dict(lad=True, en=[(.2, .8)], n=1, a=.5)), (2.6, 'b', (166, 102, 80), dict(baranda=(168, 104, 82))),
               vidrio=(78, 88, 90), linea=(150, 92, 72)),
        t_98_blanca=F(1141, (3, 'v', (226, 228, 230), dict(en=[(.14, .88)], n=2, a=.62, marco=(70, 72, 76))), (2.4, 'v', (226, 228, 230), dict(en=[(.38, .56)], n=1, a=.6, marco=(70, 72, 76))),
                      (3, 'v', (226, 228, 230), dict(en=[(.1, .84)], n=2, a=.62, marco=(70, 72, 76))), (2.6, 'c', (108, 112, 122), dict(n=3, a=.6, marco=(70, 72, 76))), vidrio=(66, 70, 76), linea=(206, 208, 212)),
        t_capital=F(1142, *[(1.7, 'v', (102, 106, 116), dict(en=[(.2, .82)], n=1, de=.14, a=.82, marco=(34, 36, 42)))] * 7, vidrio=(104, 134, 136), cortina=.08, prende=.3, linea=(68, 72, 82)),
        t_wtc=F(1143, (14, 'c', (228, 229, 230), dict(n=12, de=.1, a=.44, marco=(52, 52, 56))), vidrio=(38, 40, 46), cortina=.14, prende=.26, linea=(208, 210, 212)),
        t_radisson=F(1145, (12, 'c', (198, 184, 158), dict(n=10, de=.1, a=.64, marco=(62, 80, 84))), vidrio=(72, 104, 110), cortina=.08, prende=.26, linea=(168, 154, 130)),
        t_vidrio_teal=F(1146, (12, 'g', TEAL, dict(n=9, marco=(150, 170, 174), franja=.26, antepecho=(70, 128, 140))), vidrio=(78, 128, 138), cortina=.1),
        t_unidas=F(1147, *[(4.4, 'v', (204, 188, 170), dict(en=[(.1, .9)], n=3, de=.1, a=.88, marco=(120, 122, 122)))] * 3, vidrio=(132, 146, 148), cortina=.18, prende=.3, linea=(180, 164, 148)),
        t_unidas_banda=F(1148, *[(1.5, 'v', (204, 188, 170), dict(en=[(.34, .66)], n=1, de=.3, a=.66, marco=(70, 66, 62)))] * 8, vidrio=(46, 46, 48), linea=(180, 164, 148)),
        t_santaana=F(1149, (3, 'v', OCRE, dict(lad=True, en=[(.2, .84)], n=2, a=.6)), (1.6, 'v', OCRE, dict(lad=True, en=[(.3, .62)], n=1, a=.42)), (3.6, 'b', (206, 198, 184), dict(baranda=(190, 190, 186))), (2.4, 'v', OCRE, dict(lad=True, en=[(.2, .8)], n=2, a=.6)),
                     vidrio=(74, 82, 88), linea=(168, 132, 88)),
        t_chico=F(1150, (4, 'v', TER, dict(lad=True, en=[(.05, .95)], n=4, de=.14, a=.58)), (.8, 'm', TER, B), (3, 'v', TER, dict(lad=True, en=[(.08, .92)], n=3, de=.14, a=.58)), (1.4, 'v', TER, dict(lad=True, en=[(.25, .75)], n=1, de=.2, a=.5)),
                  vidrio=(112, 130, 128), linea=(156, 96, 76)),
        t_mirador=F(1151, (3, 'v', NAR, dict(lad=True, en=[(.2, .8)], n=2, a=.6)), (2.6, 'v', NAR, dict(lad=True, en=[(.2, .8)], n=2, a=.6)), (3.4, 'b', (150, 146, 138), dict(baranda=(116, 116, 114), barrotes=True)), vidrio=(74, 82, 86), linea=(166, 98, 68)),
        t_mirador_piedra=F(1152, (4, 'm', (198, 188, 166)), (1.6, 'v', (198, 188, 166), dict(en=[(.15, .85)], n=1, a=.6, vidrio=(74, 130, 160))), (4, 'm', (198, 188, 166)), linea=(184, 174, 152)),
        t_septimaav=F(1153, (2.6, 'v', (184, 120, 92), dict(lad=True, en=[(.18, .82)], n=2, a=.6)), (2, 'v', (150, 152, 152), dict(en=[(.08, .92)], n=2, a=.6)), (1.4, 'v', (84, 62, 54), dict(en=[(.2, .8)], n=1, a=.5, marco=(70, 54, 48))),
                      (2, 'v', (150, 152, 152), dict(en=[(.08, .92)], n=2, a=.6)), (2.6, 'v', (184, 120, 92), dict(lad=True, en=[(.18, .82)], n=2, a=.6)), vidrio=(66, 74, 80), linea=(142, 92, 72)),
        t_septimaav_balcon=F(1154, (1, 'm', (184, 120, 92), B), (3, 'b', (150, 148, 142), dict(baranda=(110, 100, 94), barrotes=True)), (2, 'v', (184, 120, 92), dict(lad=True, en=[(.15, .85)], n=2, a=.6)), vidrio=(60, 66, 72), linea=(142, 92, 72)),
        t_rioja=F(1155, *[(1.9, 'v', (182, 112, 82), dict(lad=True, en=[(.16, .84)], n=2, a=.62, marco=(150, 146, 142)))] * 3, (2.6, 'b', (98, 100, 102), dict(baranda=(80, 82, 84), barrotes=True)), vidrio=(70, 78, 84), linea=(152, 94, 68)),
        t_rioja_gris=F(1156, (3, 'm', (110, 112, 116)), (1.2, 'v', (110, 112, 116), dict(en=[(.2, .8)], n=1, a=.56)), (3, 'm', (110, 112, 116)), vidrio=(64, 70, 78), linea=(98, 100, 104)),
        t_dostorres=F(1157, (2.4, 'b', (78, 82, 88), dict(baranda=(66, 70, 78))), (2, 'v', (78, 82, 88), dict(en=[(.1, .9)], n=2, a=.62)), (1.6, 'v', NAR, dict(lad=True, en=[(.3, .7)], n=1, a=.5)), vidrio=(62, 72, 84), linea=(64, 68, 74)),
        t_barrancas=F(1158, (10, 'n', (222, 222, 220)), linea=(206, 206, 204)),
        t_barrancas_nar=F(1159, (10, 'n', (206, 122, 74)), linea=(186, 108, 66)),
        t_barrancas_vidrio=F(1160, (10, 'c', (120, 122, 124), dict(n=8, de=.1, a=.82, marco=(70, 72, 74))), vidrio=(92, 104, 110), cortina=.4, linea=(54, 54, 56)),
        t_pino=F(1161, (3, 'v', (210, 126, 76), dict(en=[(.2, .8)], n=2, a=.56)), (3.4, 'b', (190, 194, 196), dict(baranda=(204, 206, 206))), (1, 'm', (136, 146, 154)), (3.4, 'b', (190, 194, 196), dict(baranda=(204, 206, 206))),
                 vidrio=(66, 72, 80), linea=(196, 194, 190)),
        t_pino_blanco=F(1162, *[(2.5, 'v', (222, 224, 226), dict(en=[(.3, .72)], n=1, a=.52))] * 4, vidrio=(70, 78, 86), linea=(206, 208, 210)),
        t_villaverde=F(1163, (3, 'v', NAR, dict(lad=True, en=[(.24, .72)], n=2, a=.6)), (1.6, 'b', (184, 180, 172), dict(baranda=(70, 66, 64), barrotes=True)), (1.6, 'b', (184, 180, 172), dict(baranda=(70, 66, 64), barrotes=True)),
                       (3, 'v', NAR, dict(lad=True, en=[(.18, .84)], n=3, a=.6)), vidrio=(74, 80, 84), linea=(166, 96, 66)),
        t_piedra=F(1164, (2.2, 'v', NAR, dict(lad=True, en=[(.2, .8)], n=2, a=.62)), (.9, 'm', (156, 158, 162)), (1.5, 'b', (92, 88, 86), dict(baranda=(48, 46, 46), barrotes=True)), (2.2, 'v', NAR, dict(lad=True, en=[(.2, .8)], n=2, a=.62)),
                   vidrio=(62, 68, 74), linea=(166, 98, 68)),
        t_cedro=cedro)
    R = {n: f() for n, f in C.items()}
    # la luz del juego sube el color: aqui va un poco mas apagado
    for n, (c, l) in R.items():
        if n != 't_avisos':
            c = c.astype(float)
            c += (c.mean(-1, keepdims=True) - c) * .1
            R[n] = (np.clip(c, 0, 255).astype('u1'), l)
    return R


if __name__ == '__main__':
    C = capas()
    hoja([c[0] for c in C.values()]).save(sys.argv[1])
    if len(sys.argv) > 2:
        hoja([c[1] for c in C.values()]).save(sys.argv[2])
    print(len(C), list(C))
