"""Dibujos de los edificios de la Septima entre las calles 116 y 134 y de los moteles junto al Simon Bolivar. Los usa septima_116_134.py.

Van despues de los de septima_hitos_tex.py, en la misma pagina de la hoja h (capas 101 a 127) y de sus luces (165 a 191). 512 x 512, la v crece hacia abajo,
ocho pisos o tiras por dibujo. Son dibujos propios, hechos mirando fotos; ninguna foto entra en ellos.
"""
import pathlib
import sys

import numpy as np
from PIL import Image

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from septima_hitos_tex import LETRA, N, Dibujo, hoja, ladrillos, letrero, limpio, vidrios  # noqa: E402

P = 1 / 8
SERIFA = LETRA.replace('Sans-Bold', 'Serif-Bold')
LAD, LAD_ROJO, LAD_NAR, LAD_CLARO, LAD_CAFE = (160, 106, 82), (146, 84, 66), (172, 112, 82), (186, 150, 116), (134, 96, 76)
CREMA, BLANCO, NEGRO = (212, 198, 170), (226, 226, 222), (30, 31, 33)


def puntos(d, *q):
    return [(round(x * N), round(y * N)) for x, y in q]


def carro(d, x, y, w, c, h=.057):
    """Silueta sencilla de lado; y es el piso. El alto va aparte: cada tira se estira a su manera."""
    a = lambda px, py: (round((x + px * w) * N), round((y - py * h) * N))
    d.d.polygon([a(0, .12), a(0, .5), a(.10, .58), a(.24, .64), a(.38, 1.), a(.74, 1.), a(.90, .62), a(1, .56), a(1, .12)], fill=c)
    d.d.polygon([a(.29, .64), a(.40, .92), a(.55, .92), a(.55, .64)], fill=(30, 36, 42))
    d.d.polygon([a(.575, .64), a(.575, .92), a(.72, .92), a(.83, .64)], fill=(30, 36, 42))
    d.d.rectangle([*a(.96, .52), *a(1, .42)], fill=(170, 40, 36))
    d.d.rectangle([*a(0, .52), *a(.05, .42)], fill=(236, 236, 226))
    for q in (.19, .80):
        (mx, my), rx, ry = a(q, .2), w * .075 * N, h * .2 * N
        for k, t in ((1, (18, 18, 18)), (.55, (150, 152, 154))):
            d.d.ellipse([mx - rx * k, my - ry * k, mx + rx * k, my + ry * k], fill=t)


# --- Fachadas de ocho pisos ----------------------------------------------------
def ladrillo_con(c, semilla, huecos, marco=None, faja=None, hojas=2, mugre=.04, k=.05, **v):
    """Ladrillo con huecos (x0, x1, alto desde, alto hasta) por piso. marco: color del recuadro. faja: (color, desde, hasta) corrida en cada piso."""
    d = Dibujo(c, semilla)
    ladrillos(d, 0, 0, 1, 1, c, 128, k)
    v = dict(dict(base=(56, 66, 72), cortina=.45, prende=.4, sombra=.14), **v)
    for p in range(8):
        y = p * P
        if faja:
            d.rect(0, y + P * faja[1], 1, y + P * faja[2], d.varia(faja[0], .02))
            d.rect(0, y + P * faja[2], 1, y + P * faja[2] + .003, np.array(c) * .6)
        for x0, x1, y0, y1 in huecos:
            if marco:
                d.rect(x0 - .012, y + P * y0 - .008, x1 + .012, y + P * y1 + .010, marco)
            else:
                d.rect(x0 - .003, y + P * y1, x1 + .003, y + P * y1 + .006, np.array(c) * 1.2)
            d.ventana(x0, y + P * y0, x1, y + P * y1, max(1, round((x1 - x0) * 12 / 1.1)) if hojas is None else hojas, marco=(88, 90, 90), **v)
    return d.fin(mugre, .025)


def medicis():
    """Centro Medico Medicis: ladrillo rojo, ventanas cuadradas sueltas."""
    return ladrillo_con(LAD_ROJO, 801, [(x, x + .10, .28, .80) for x in (.075, .325, .575, .825)], hojas=2, cortina=.35)


def franjas_naranja():
    """Fajas de vidrio azul y antepechos naranja tostado."""
    d = Dibujo((190, 138, 96), 802)
    for p in range(8):
        y = p * P
        for k in range(6):
            d.rect(k / 6, y, (k + 1) / 6, y + P * .42, d.varia((192, 140, 98), .035))
            d.rect(k / 6, y, k / 6 + .002, y + P * .42, (130, 86, 54))
        vidrios(d, 0, y + P * .42, 1, y + P, 10, marco=(52, 62, 74), base=(112, 140, 160), cortina=.06, prende=.45, sombra=.06, k=.12)
    return d.fin(.03, .02)


def sabana():
    """Centro Medico de la Sabana: balcones corridos negros sobre vidrio, con remates de ladrillo cada 12 m."""
    d = Dibujo((52, 48, 46), 803)
    for p in range(8):
        y = p * P
        vidrios(d, 0, y, 1, y + P * .62, 9, marco=(96, 92, 86), base=(60, 68, 72), cortina=.4, prende=.55, sombra=.35)
        d.rect(0, y + P * .60, 1, y + P, (40, 38, 38))
        d.rect(0, y + P * .60, 1, y + P * .64, (92, 90, 88))
        for k in range(24):
            d.rect(k / 24, y + P * .64, k / 24 + .003, y + P * .96, (66, 64, 62))
        d.rect(0, y + P * .955, 1, y + P, (128, 118, 108))
    return d.fin(.03, .02)


def ladrillo_crema():
    """Ladrillo rojo con recuadros crema en las ventanas."""
    return ladrillo_con((160, 104, 86), 804, [(x, x + .14, .26, .80) for x in (.045, .235, .545, .735)], marco=(196, 178, 150), base=(78, 88, 90))


def balcon_crema():
    """Ladrillo con balcones crema: a un lado el vacio del balcon con su antepecho, al otro las ventanas de los cuartos."""
    d = Dibujo(LAD, 805)
    ladrillos(d, 0, 0, 1, 1, LAD, 128, .05)
    v = dict(base=(58, 66, 70), cortina=.5, prende=.42, sombra=.3)
    for p in range(8):
        y = p * P
        d.rect(0, y, 1, y + .003, (124, 80, 60))
        d.rect(.04, y + P * .02, .46, y + P * .62, (52, 46, 42))
        vidrios(d, .06, y + P * .10, .44, y + P * .62, 5, marco=(120, 118, 112), **v)
        d.rect(.03, y + P * .62, .47, y + P, d.varia((206, 194, 168), .03))
        d.rect(.03, y + P * .60, .47, y + P * .63, (230, 222, 202))
        d.rect(.03, y + P * .97, .47, y + P, (140, 126, 104))
        for a, b in ((.54, .70), (.79, .95)):
            d.ventana(a, y + P * .28, b, y + P * .80, 2, marco=(190, 184, 170), **dict(v, sombra=.12))
    return d.fin(.035, .03)


def cinta():
    """Ladrillo con cintas de ventanas de lado a lado."""
    d = Dibujo(LAD, 806)
    ladrillos(d, 0, 0, 1, 1, LAD, 128, .05)
    for p in range(8):
        y = p * P
        d.rect(0, y + P * .38, 1, y + P * .42, (188, 168, 144))
        vidrios(d, 0, y + P * .42, 1, y + P * .94, 9, marco=(76, 78, 78), base=(60, 70, 76), cortina=.45, prende=.42, sombra=.14)
        d.rect(0, y + P * .94, 1, y + P * .97, (110, 70, 54))
        for x in (0, .5):
            d.rect(x, y + P * .38, x + .035, y + P, d.varia(LAD, .04))
    return d.fin(.035, .025)


def ventanas():
    """Costado de ladrillo con ventanas pequenas y mucha pared."""
    return ladrillo_con(LAD, 807, [(.10, .20, .32, .74), (.52, .57, .32, .62), (.72, .86, .32, .74)], hojas=2)


def blanco_azul():
    """Fajas blancas y cinta de vidrio azul."""
    d = Dibujo(BLANCO, 808)
    for p in range(8):
        y = p * P
        d.rect(0, y, 1, y + P * .44, d.varia((222, 222, 218), .012))
        for k in range(4):
            d.rect(k / 4, y, k / 4 + .002, y + P * .44, (186, 186, 182))
        d.rect(0, y + P * .42, 1, y + P * .45, (150, 152, 152))
        vidrios(d, 0, y + P * .45, 1, y + P, 9, marco=(196, 200, 202), base=(62, 84, 104), cortina=.3, prende=.4, sombra=.14, k=.22)
    return d.fin(.03, .03)


def beige():
    """Panete beige con ventanas anchas y sus dinteles."""
    c = (194, 172, 150)
    d = Dibujo(c, 809)
    for p in range(8):
        y = p * P
        d.rect(0, y, 1, y + P, d.varia(c, .015))
        d.rect(0, y, 1, y + .004, (164, 144, 122))
        for a, b in ((.05, .45), (.55, .95)):
            d.rect(a - .01, y + P * .80, b + .01, y + P * .85, (228, 212, 190))
            d.ventana(a, y + P * .26, b, y + P * .80, 4, marco=(214, 210, 200), base=(62, 72, 78), cortina=.5, prende=.4, sombra=.16)
    return d.fin(.035, .035)


def lad_claro():
    """Ladrillo claro, ventanas anchas con cargadero de concreto."""
    d = Dibujo(LAD_CLARO, 810)
    ladrillos(d, 0, 0, 1, 1, LAD_CLARO, 128, .045)
    for p in range(8):
        y = p * P
        d.rect(0, y, 1, y + .006, (212, 198, 172))
        for a, b, m in ((.05, .30, 3), (.38, .62, 3), (.72, .95, 3)):
            d.rect(a - .006, y + P * .24, b + .006, y + P * .29, (216, 204, 180))
            d.ventana(a, y + P * .29, b, y + P * .82, m, marco=(120, 116, 108), base=(60, 68, 72), cortina=.5, prende=.42, sombra=.12)
    return d.fin(.035, .025)


def aqua():
    """Calle 128: vidrio aguamarina en reticula fina."""
    d = Dibujo((84, 118, 122), 811)
    for p in range(8):
        y = p * P
        for k in range(8):
            d.vidrio(k / 8 + .0015, y + .002, (k + 1) / 8 - .0015, y + P * .66, base=(92, 128, 134), cortina=.08, prende=.5, sombra=.04, k=.14)
            d.rect(k / 8 + .0015, y + P * .68, (k + 1) / 8 - .0015, y + P, d.varia((106, 142, 146), .05))
        d.rect(0, y + P * .985, 1, y + P, (196, 204, 204))
    return d.fin(.03, 0)


def espejo():
    """Hotel Bogota Regency: vidrio espejo ahumado sin antepechos."""
    d = Dibujo((92, 104, 110), 812)
    for p in range(8):
        y = p * P
        for k in range(10):
            for a, b, c in ((0, .58, (104, 120, 128)), (.58, 1, (78, 90, 96))):
                d.vidrio(k / 10 + .0012, y + P * a + .0015, (k + 1) / 10 - .0012, y + P * b, base=c, cortina=.04, prende=.32 if a == 0 else 0, sombra=.02, k=.12)
    return d.fin(.05, 0)


def country():
    """Balcones largos de vidrio con cielo rojizo y fachada gris verdosa detras."""
    d = Dibujo((70, 80, 80), 813)
    for p in range(8):
        y = p * P
        d.rect(0, y, 1, y + P * .10, (118, 58, 46))
        vidrios(d, 0, y + P * .10, 1, y + P * .66, 8, marco=(150, 156, 156), base=(78, 96, 98), cortina=.25, prende=.6, sombra=.18, k=.2)
        d.rect(0, y + P * .60, 1, y + P * .90, (128, 150, 150))
        for k in range(8):
            d.rect(k / 8, y + P * .60, k / 8 + .002, y + P * .90, (88, 102, 104))
        d.rect(0, y + P * .59, 1, y + P * .61, (202, 206, 206))
        d.rect(0, y + P * .90, 1, y + P, (206, 206, 202))
    return d.fin(.03, .015)


def negro():
    """Vidrio oscuro con canceles negros."""
    d = Dibujo(NEGRO, 814)
    for p in range(8):
        y = p * P
        for k in range(8):
            d.vidrio(k / 8 + .003, y + P * .05, (k + 1) / 8 - .003, y + P * .72, base=(58, 78, 92), cortina=.05, prende=.5, sombra=.08, k=.18)
            d.rect(k / 8 + .003, y + P * .76, (k + 1) / 8 - .003, y + P, d.varia((40, 44, 50), .08))
    return d.fin(.03, .01)


def verde_negro():
    """Torre oscura con fajas de vidrio verdoso."""
    d = Dibujo((44, 46, 48), 815)
    for p in range(8):
        y = p * P
        d.rect(0, y, 1, y + P * .36, d.varia((48, 50, 53), .05))
        vidrios(d, 0, y + P * .36, 1, y + P, 9, marco=(36, 40, 42), base=(74, 104, 98), cortina=.15, prende=.45, sombra=.1, k=.2)
    return d.fin(.03, .015)


def gris_ventanas():
    """Panete gris oscuro con ventanas en fila."""
    d = Dibujo((92, 92, 92), 816)
    for p in range(8):
        y = p * P
        d.rect(0, y, 1, y + P, d.varia((94, 94, 95), .02))
        d.rect(0, y, 1, y + .003, (66, 66, 68))
        for k in range(4):
            d.ventana(k / 4 + .03, y + P * .30, k / 4 + .22, y + P * .80, 3, marco=(58, 60, 62), base=(56, 68, 72), cortina=.35, prende=.4, sombra=.12)
    return d.fin(.05, .04)


def lad_beige():
    """Paneles de ladrillo y de panete beige, con ventanas de esquina a esquina del panel."""
    d = Dibujo(LAD, 817)
    ladrillos(d, 0, 0, 1, 1, LAD, 128, .05)
    d.rect(.42, 0, 1, 1, (208, 192, 164))
    for p in range(8):
        y = p * P
        d.rect(.42, y, 1, y + P, d.varia((208, 192, 164), .02))
        d.rect(.42, y, 1, y + .003, (166, 148, 120))
        d.ventana(.10, y + P * .28, .30, y + P * .82, 2, marco=(200, 194, 180), base=(58, 66, 70), cortina=.5, prende=.4)
        d.ventana(.48, y + P * .16, .94, y + P * .90, 5, marco=(110, 108, 102), base=(58, 66, 70), cortina=.45, prende=.45, sombra=.2)
    return d.fin(.035, .03)


def lad_altas():
    """Ladrillo naranja con ventanas altas y cornisa delgada en cada piso."""
    d = Dibujo(LAD_NAR, 818)
    ladrillos(d, 0, 0, 1, 1, LAD_NAR, 128, .05)
    for p in range(8):
        y = p * P
        d.rect(0, y, 1, y + .008, (206, 176, 142))
        d.rect(0, y + .008, 1, y + .011, (116, 70, 48))
        for x in (.06, .22, .56, .72):
            d.rect(x - .008, y + P * .16, x + .108, y + P * .21, (206, 176, 142))
            d.ventana(x, y + P * .21, x + .10, y + P * .90, 2, marco=(206, 204, 194), base=(60, 66, 70), cortina=.55, prende=.42, sombra=.1)
    return d.fin(.035, .03)


# --- Tiras ---------------------------------------------------------------------
def adentro(d, y0, y1, piso=(150, 146, 138), luz=(96, 90, 78)):
    d.rect(0, y0, 1, y1, (44, 46, 48))
    d.rect(0, y0 + (y1 - y0) * .8, 1, y1, piso)
    d.dl.rectangle([0, round(y0 * N), N, round(y1 * N)], fill=luz)


def casonas():
    """Tiras de 12 m: 0 cuadricula de ventanas blancas de la casona; 1 tres ventanas de arco en piedra; 2 casa blanca vieja; 3 casa amarilla;
    4 arcos de ladrillo; 5 casa de ladrillo de dos ventanas; 6 pared blanca sin ventanas; 7 puertas y vitrinas de comedor."""
    d = Dibujo((226, 224, 214), 821)
    v = dict(base=(58, 64, 68), cortina=.5, prende=.6, sombra=.14)
    for k in range(4):     # 0
        x = k / 4 + .045
        d.rect(x - .008, P * .14, x + .168, P * .88, (190, 184, 170))
        for i in range(3):
            for j in range(3):
                d.vidrio(x + i * .053 + .002, P * (.18 + j * .23), x + (i + 1) * .053 - .002, P * (.40 + j * .23), **v)
    d.rect(0, P, 1, 2 * P, (176, 158, 126))      # 1
    for i in range(10):
        y = P * (1 + i / 10)
        for k in range(14):
            d.rect((k + i % 2 * .5) / 14, y, (k + 1 + i % 2 * .5) / 14 - .003, y + P / 10 - .002, d.varia((180, 162, 130), .1))
    for k in range(3):
        x = .14 + k * .26
        d.d.pieslice([round(x * N), round((P + P * .12) * N), round((x + .18) * N), round((P + P * .12 + .18) * N)], 180, 360, fill=(212, 206, 190))
        d.d.pieslice([round((x + .014) * N), round((P + P * .12 + .014) * N), round((x + .166) * N), round((P + P * .12 + .166) * N)], 180, 360, fill=(60, 66, 70))
        d.rect(x, P + P * .12 + .09, x + .18, 2 * P - .002, (212, 206, 190))
        d.ventana(x + .014, P + P * .12 + .09, x + .166, 2 * P - .008, 3, marco=(206, 200, 186), **v)
    for t, c, m in ((2, (214, 212, 204), (110, 92, 70)), (3, (212, 172, 84), (236, 230, 214)), (5, LAD_ROJO, (220, 212, 196))):
        y = t * P
        d.rect(0, y, 1, y + P, c)
        if t == 5:
            ladrillos(d, 0, y, 1, y + P, c, 20, .05)
        d.rect(0, y + P * .9, 1, y + P, np.array(c) * .7)
        for a, b in ((.08, .24), (.34, .50), (.76, .92)):
            d.rect(a - .01, y + P * .26, b + .01, y + P * .76, m)
            d.ventana(a, y + P * .3, b, y + P * .72, 3, marco=m, **v)
        d.rect(.58, y + P * .24, .68, y + P, (84, 56, 38))
    y = 4 * P       # 4
    ladrillos(d, 0, y, 1, y + P, LAD_ROJO, 20, .05)
    for k in range(4):
        x = k / 4 + .04
        d.d.pieslice([round(x * N), round((y + .012) * N), round((x + .17) * N), round((y + .182) * N)], 180, 360, fill=(172, 122, 96))
        d.d.pieslice([round((x + .012) * N), round((y + .024) * N), round((x + .158) * N), round((y + .170) * N)], 180, 360, fill=(48, 52, 56))
        d.rect(x, y + .096, x + .17, y + P, (172, 122, 96))
        d.vidrio(x + .012, y + .094, x + .158, y + P, base=(56, 60, 62), cortina=.2, prende=.9, sombra=0)
    y = 6 * P
    d.rect(0, y, 1, y + P, (220, 218, 208))
    d.rect(0, y + P * .88, 1, y + P, (150, 140, 126))
    y = 7 * P
    adentro(d, y, 1, (150, 120, 90))
    for k in range(8):
        d.vidrio(k / 8 + .006, y + P * .2, (k + 1) / 8 - .006, 1 - .004, base=(62, 54, 46), cortina=.2, prende=1, sombra=.05)
        d.rect(k / 8 - .005, y, k / 8 + .005, 1, (96, 68, 46))
    d.rect(0, y, 1, y + P * .18, (96, 68, 46))
    return d.fin(.03, .03)


def tiendas():
    """Tiras de 12 m: 0 vitrina con neveras; 1 almacen de motos; 2 pinturas y tarros; 3 cortinas metalicas rayadas; 4 mercado; 5 taller abierto; 6 drogueria; 7 cortina metalica limpia."""
    d = Dibujo((60, 60, 60), 822)
    r = d.r
    colores = [(176, 46, 42), (214, 206, 188), (62, 112, 76), (190, 146, 60), (66, 88, 132), (206, 210, 210)]
    for t in (0, 2, 4, 6):
        y = t * P
        adentro(d, y, y + P, (150, 146, 138), (150, 146, 132))
        claro = (76, 80, 80) if t in (0, 6) else (66, 64, 60)
        for k in range(12):
            d.vidrio(k / 12, y, (k + 1) / 12, y + P * .96, base=claro, cortina=0, prende=0, sombra=.3, k=.12)
        for j in range(3):          # estantes al fondo, apagados
            for k in range(30):
                c = np.array(colores[int(r.integers(6))]) * .28 + np.array(claro) * .62
                d.rect(k / 30 + .003, y + P * (.34 + j * .19), k / 30 + .031, y + P * (.46 + j * .19), c)
        for k in range(18):         # luces del techo
            d.rect(k / 18 + .01, y + P * .12, k / 18 + .04, y + P * .15, (226, 224, 210))
        for k in ((1, 6, 10), (0, 5, 7), (2, 6, 11), (0, 4, 9))[t // 2]:       # afiches pegados al vidrio
            c = np.array(colores[int(r.integers(6))]) * .8 + 20
            d.rect(k / 12 + .012, y + P * .34, k / 12 + .071, y + P * .86, c)
            d.rect(k / 12 + .02, y + P * .42, k / 12 + .063, y + P * .52, (224, 222, 214))
            d.rect(k / 12 + .02, y + P * .60, k / 12 + .05, y + P * .64, (224, 222, 214))
        for k in range(13):
            d.rect(k / 12 - .0025, y, k / 12 + .0025, y + P, (176, 178, 176) if t in (0, 6) else (44, 46, 48))
        d.rect(0, y, 1, y + P * .05, (70, 72, 74))
        for k in ((3, 8) if t != 4 else (1, 5, 9)):     # puertas abiertas
            d.rect(k / 12 + .006, y + P * .14, (k + 1) / 12 - .006, y + P, (30, 29, 28))
    y = P       # motos
    adentro(d, y, y + P, (200, 200, 196), (150, 146, 136))
    for k in range(8):
        x = .03 + k * .12
        c = [(186, 30, 34), (28, 28, 30), (220, 220, 218), (222, 110, 30)][k % 4]
        for q in (.012, .07):
            m, R = ((x + q) * N, (2 * P - .016) * N), .013 * N
            d.d.ellipse([m[0] - R, m[1] - R, m[0] + R, m[1] + R], outline=(16, 16, 16), width=4)
        d.d.polygon(puntos(d, (x + .008, 2 * P - .022), (x + .02, 2 * P - .044), (x + .05, 2 * P - .040), (x + .082, 2 * P - .044), (x + .066, 2 * P - .018)), fill=c)
    for k in range(9):
        d.rect(k / 8 - .003, y, k / 8 + .003, y + P, (18, 18, 20))
    for t in (3, 7):
        y = t * P
        for k in range(3):
            x = k / 3
            d.rect(x, y, x + 1 / 3, y + P, (112, 108, 102))
            c = d.varia((156, 156, 152), .06)
            d.rect(x + .02, y + P * .06, x + 1 / 3 - .02, y + P, c)
            for q in np.arange(.06, 1, .055):
                d.rect(x + .02, y + P * q, x + 1 / 3 - .02, y + P * q + .0022, c * .74)
            if t == 3:
                garabato(d, x + .03, y + P * .3, x + .30, y + P * .95, k)
    y = 5 * P       # taller
    adentro(d, y, y + P, (128, 124, 118))
    for k in range(3):
        carro(d, .03 + k * .34, y + P - .002, .28, [(176, 178, 180), (150, 34, 34), (48, 60, 80)][k])
        d.rect(k / 3 - .012, y, k / 3 + .012, y + P, (206, 204, 198))
    d.rect(0, y, 1, y + P * .14, (206, 204, 198))
    return d.fin(.02, .01)


def garabato(d, x0, y0, x1, y1, semilla, vivo=1.):
    """Grafiti inventado: letras gordas, claras o de color, con borde negro y apretadas."""
    from PIL import Image, ImageDraw, ImageFont
    palabra = ('ZEKO', 'OKRE', 'NUBE', 'MURA', 'RISA', 'TINTO', 'BOGA', 'LUNA', 'SEPTI', 'KIKE')[semilla * 7 % 10]
    pal = [(206, 208, 206), (222, 222, 218), (120, 160, 196), (206, 206, 200), (214, 150, 170), (188, 192, 190)]
    f, x = ImageFont.truetype(LETRA, 120), 20
    m = Image.new('RGBA', (900, 220))
    q = ImageDraw.Draw(m)
    r = np.random.default_rng(900 + semilla)
    c = tuple(int(v * vivo) for v in pal[int(r.integers(len(pal)))])
    for t in palabra:
        q.text((x, 40 + int(r.integers(-16, 16))), t, font=f, fill=c, stroke_width=13, stroke_fill=(24, 24, 30))
        q.text((x, 40), '', font=f)
        x += int(q.textlength(t, font=f) * .92)
    m = m.crop(m.getbbox()).resize((max(4, round((x1 - x0) * N)), max(4, round((y1 - y0) * N))), Image.LANCZOS)
    d.im.paste(m, (round(x0 * N), round(y0 * N)), m)


def salones():
    """Vitrinas de concesionario, tiras de 12 m por 6 m (dos franjas cada una): 0 vidrio negro; 2 marco claro; 4 vidrio alto con montantes; 6 salon con avisos de colores."""
    d = Dibujo((30, 32, 34), 823)
    for t in range(4):
        y, h = t * 2 * P, 2 * P
        fondo = [(40, 46, 52), (62, 68, 70), (58, 68, 72), (46, 50, 52)][t]
        d.rect(0, y, 1, y + h, fondo)
        d.rect(0, y + h * .80, 1, y + h, [(70, 70, 72), (188, 186, 180), (150, 148, 144), (120, 118, 114)][t])
        d.dl.rectangle([0, round(y * N), N, round((y + h) * N)], fill=[(70, 74, 80), (130, 128, 120), (110, 112, 112), (120, 114, 104)][t])
        for k in range(8):
            d.vidrio(k / 8, y, (k + 1) / 8, y + h * .5, base=fondo, cortina=0, prende=0, sombra=.1, k=.2)
        for k in range(3):
            c = [[(196, 200, 204), (150, 26, 30), (60, 64, 70)], [(206, 208, 210), (44, 84, 140), (180, 40, 36)], [(28, 30, 34), (200, 202, 204), (110, 116, 122)], [(196, 40, 40), (226, 226, 224), (64, 92, 60)]][t][k]
            carro(d, .03 + k * .33, y + h - .012, .30, c, .062)
        m = [(12, 13, 14), (214, 216, 214), (150, 154, 156), (24, 24, 26)][t]
        for k in range(7):
            d.rect(k / 6 - .0035, y, k / 6 + .0035, y + h, m)
        d.rect(0, y + h * .42, 1, y + h * .42 + .005, m)
        d.rect(0, y, 1, y + .006, m)
    return d.fin(.012, 0)


def motel():
    """La Cita y Rocamar. Tiras de 12 m: 0 y 1 calado de piedra gris entre pilares terracota (6 m de alto en dos franjas); 2 celosia de concreto; 3 entrada oscura con cortina;
    4 muro negro con remate naranja; 5 pabellon negro con lineas rojas; 6 tabla de precios y puertas; 7 teja de barril negra."""
    d = Dibujo((128, 72, 64), 824)
    r = d.r
    for k in range(4):
        x = k / 4
        d.rect(x, 0, x + .10, 2 * P, d.varia((130, 74, 66), .03))
        d.rect(x + .10, 0, x + .25, 2 * P, (58, 56, 54))
        for i in range(14):      # piedras irregulares, con huecos
            j = 0.
            while j < .145:
                w = r.uniform(.018, .045)
                if r.random() < .9:
                    d.rect(x + .101 + j, i / 14 * 2 * P + .002, min(x + .249, x + .101 + j + w - .004), (i + 1) / 14 * 2 * P - .002, d.varia((112, 108, 104), .16))
                j += w
    d.rect(0, 0, 1, .012, (226, 222, 214))
    y = 2 * P
    d.rect(0, y, 1, y + P, (142, 138, 130))
    for i in range(4):
        for k in range(32):
            d.rect(k / 32 + .005, y + P * (i / 4 + .05), k / 32 + .026, y + P * (i / 4 + .20), (52, 50, 48))
    y = 3 * P
    d.rect(0, y, 1, y + P, (26, 22, 22))
    d.rect(0, y, 1, y + P * .12, (150, 40, 40))
    for k in range(60):
        d.rect(k / 60, y + P * .12, k / 60 + .010, y + P * .8, d.varia((84, 26, 28), .3))
    y = 4 * P
    d.rect(0, y, 1, y + P, (34, 33, 34))
    d.rect(0, y, 1, y + P * .035, (206, 74, 34))
    for k in range(8):
        d.rect(k / 8, y + P * .09, k / 8 + .002, y + P, (20, 20, 20))
    y = 5 * P
    d.rect(0, y, 1, y + P, (30, 29, 30))
    for q in (.06, .9):
        d.rect(0, y + P * q, 1, y + P * q + .006, (176, 36, 30))
        d.dl.rectangle([0, round((y + P * q) * N), N, round((y + P * q + .006) * N)], fill=(255, 60, 40))
    for k in range(4):
        d.rect(k / 4 + .04, y + P * .28, k / 4 + .20, y + P * .88, (52, 50, 50))
        for i in range(8):
            d.rect(k / 4 + .04, y + P * (.28 + i * .075), k / 4 + .20, y + P * (.28 + i * .075) + .002, (30, 30, 30))
    y = 6 * P
    d.rect(0, y, 1, y + P, (130, 74, 66))
    for k in range(4):
        d.rect(k / 4 + .05, y + P * .2, k / 4 + .2, y + P, (214, 210, 202))
        for i in range(7):
            d.rect(k / 4 + .05, y + P * (.2 + i * .115), k / 4 + .2, y + P * (.2 + i * .115) + .002, (160, 156, 148))
    y = 7 * P
    for k in range(40):
        d.rect(k / 40, y, k / 40 + .5 / 40, y + P, (52, 50, 50))
        d.rect(k / 40 + .5 / 40, y, (k + 1) / 40, y + P, (32, 31, 32))
    return d.fin(.03, .02)


def pieles():
    """Forros, tiras de 12 m: 0 mosaico azul; 1 lamina oscura de listones; 2 lamina plateada; 3 zinc rojo; 4 tela verde de obra; 5 madera; 6 lamina coral; 7 baldosa blanca."""
    d = Dibujo((120, 120, 120), 825)
    for i in range(12):
        for k in range(96):
            d.rect(k / 96, i / 12 * P, (k + 1) / 96 - .001, (i + 1) / 12 * P - .001, d.varia((44, 82, 146), .22))
    for t, c, m, k in ((1, (56, 56, 58), 48, .62), (2, (186, 190, 194), 24, .88), (3, (156, 48, 42), 60, .74), (4, (58, 122, 84), 6, .8), (5, (132, 94, 62), 20, .7), (6, (200, 114, 92), 3, .94), (7, (218, 220, 220), 16, .85)):
        y = t * P
        for q in range(m):
            c1 = d.varia(c, .10 if t == 5 else .035)
            d.rect(q / m, y, (q + 1) / m, y + P, c1)
            d.rect((q + .72) / m if t in (1, 3) else (q + 1) / m - .003, y, (q + 1) / m, y + P, np.array(c) * k)
        if t in (2, 6, 7):
            for q in (0, .33, .66):
                d.rect(0, y + P * q, 1, y + P * q + .0025, np.array(c) * k)
        if t == 4:
            for q in range(5):
                d.rect(0, y + P * q / 5, 1, y + P * q / 5 + .002, np.array(c) * .8)
    return d.fin(.03, .03)


def murales():
    """Muros pintados, tiras de 12 m: 0 a 3 grafitis sobre muro blanco, ladrillo, gris y zinc rojo; 4 mural de montanas y flores; 5 cerca de obra blanca con faja amarilla; 6 ladrillo viejo; 7 piedra."""
    d = Dibujo((150, 150, 148), 826)
    for t, c in ((0, (196, 194, 186)), (1, LAD), (2, (142, 142, 140)), (3, (150, 48, 42))):
        y = t * P
        d.rect(0, y, 1, y + P, c)
        if t == 1:
            ladrillos(d, 0, y, 1, y + P, c, 20, .06)
        if t == 3:
            for k in range(60):
                d.rect(k / 60, y, k / 60 + .006, y + P, (124, 38, 34))
        for k in range(3):
            garabato(d, k / 3 + .02, y + P * .25, k / 3 + .29, y + P * .94, 10 + t * 3 + k, .85)
    y = 4 * P
    d.rect(0, y, 1, y + P, (120, 172, 190))
    for c, a, f in (((74, 110, 130), .75, 3), ((70, 126, 84), .5, 5), ((108, 154, 74), .28, 7)):
        x = np.linspace(0, 1, 65)
        d.d.polygon(puntos(d, *[(u, y + P * (1 - a - .16 * np.sin(2 * np.pi * f * u) * np.sin(2 * np.pi * u))) for u in x], (1, y + P), (0, y + P)), fill=c)
    for k in range(14):
        u, h = d.r.uniform(.02, .98), y + P * d.r.uniform(.5, .85)
        R = d.r.uniform(.008, .016)
        d.d.ellipse([(u - R) * N, (h - R) * N, (u + R) * N, (h + R) * N], fill=[(226, 90, 80), (240, 200, 80), (236, 236, 226), (200, 96, 160)][k % 4])
    y = 5 * P
    d.rect(0, y, 1, y + P, (222, 224, 222))
    d.rect(0, y + P * .66, 1, y + P, (228, 178, 44))
    for k in range(5):
        d.rect(k / 5, y, k / 5 + .003, y + P, (176, 178, 176))
    ladrillos(d, 0, 6 * P, 1, 7 * P, LAD_CAFE, 24, .1)
    y = 7 * P
    d.rect(0, y, 1, 1, (126, 106, 78))
    for i in range(4):
        x = -.02 * (i % 2)
        while x < 1:
            w = d.r.uniform(.03, .10)
            c = d.varia([(178, 150, 110), (158, 132, 98), (190, 168, 132)][int(d.r.integers(3))], .08)
            a, b, q = max(0, x) * N, min(1, x + w - .004) * N, d.r.uniform(.001, .004) * N
            if b - a > 4:
                d.d.rounded_rectangle([a, (y + P * i / 4) * N + q, b, (y + P * (i + 1) / 4) * N - q], 5, fill=tuple(int(v) for v in np.clip(c, 0, 255)))
            x += w
    return d.fin(.03, .03)


# --- Letreros -------------------------------------------------------------------
B, K = (240, 240, 238), (24, 25, 28)
ROJO, AZUL, VERDE, AMAR = (196, 30, 36), (28, 66, 144), (34, 120, 66), (240, 196, 46)
# nombre: (ancho, alto en dieciseisavos, texto, letra, fondo)
LETREROS = dict(
    medicis=(8, 1, 'CENTRO MÉDICO MEDICIS', (60, 40, 34), LAD_ROJO), oxxo=(4, 1, 'OXXO', B, (206, 34, 44)), miniso=(4, 1, 'MINISO', B, (206, 40, 44)), ducati=(4, 1, 'DUCATI', B, (190, 24, 30)),
    vitalea=(4, 1, 'vitalea', B, (60, 130, 90)), sabana=(8, 1, 'Centro Médico de la Sabana', (36, 40, 52), (206, 204, 198)), aural=(8, 1, 'aural  CENTROS AUDITIVOS', (40, 70, 120), (196, 196, 192)),
    parqueadero=(8, 1, 'PARQUEADERO PÚBLICO', K, AMAR), ktm=(4, 1, 'KTM', B, (232, 106, 24)), dominos=(4, 1, "Domino's", B, (28, 88, 146)), myd=(6, 1, 'M&D PINTURAS', (28, 60, 130), B),
    polleria=(8, 1, 'La Pollería del Norte', B, (186, 32, 34)), cafeteria=(8, 1, 'CAFETERÍA  PASTELERÍA', B, (40, 140, 150)), carnes=(8, 1, 'SUPER CARNES LA SÉPTIMA', B, (166, 30, 32)),
    ferreteria=(8, 1, 'FERRETERÍA SÉPTIMA AV', AMAR, (30, 60, 130)), pavco=(4, 1, 'PAVCO', B, (24, 92, 160)), consorcio=(10, 1, 'Ferretería Consorcio Ferreléctrico', (186, 36, 40), (222, 224, 220)),
    pintuco=(4, 1, 'Pintuco', B, (206, 40, 40)), paseoreal=(6, 1, 'Paseo Real', (236, 226, 200), (116, 82, 64)), carulla=(5, 1, 'Carulla', B, (70, 140, 50)), c128=(3, 2, '128', (70, 84, 90), (222, 224, 222)),
    cusezar=(8, 1, 'CUSEZAR', (30, 40, 70), (224, 224, 220)), sopas=(6, 1, 'Sopas & Sopitas', (150, 40, 30), (240, 200, 60)), palmera=(6, 1, 'La Palmera', B, (150, 40, 34)),
    carniceria=(6, 1, 'CARNES FINAS', B, (120, 24, 28)), rebaja=(6, 1, 'La Rebaja Plus', (200, 28, 40), (244, 200, 50)), cruzverde=(6, 1, 'Cruz Verde', B, (28, 130, 72)), copia=(6, 1, 'copiatiendas', (30, 70, 40), (214, 224, 60)),
    honda=(6, 1, 'HONDA', (200, 30, 36), (214, 216, 216)), servicio=(4, 1, 'SERVICIO', B, (128, 92, 60)), cebapets=(5, 1, 'Cebapets', B, (206, 62, 36)), chicago=(5, 1, 'CHICAGO', (190, 30, 40), (244, 204, 50)),
    jomedical=(6, 1, 'JoMedical', B, (22, 24, 28)), baterias=(8, 1, 'BATERÍAS  Pilas & Baterías', (240, 210, 60), (30, 32, 36)), salsas=(6, 1, 'Salsamentaria', B, (160, 36, 34)), daquei=(6, 1, 'Da Quei Matti', B, (44, 90, 60)),
    locatel=(6, 1, 'Locatel 24 horas', B, (22, 128, 76)), laika=(4, 1, 'LAIKA', B, (110, 60, 160)), vanpan=(5, 1, 'VANPAN', (60, 40, 30), (206, 190, 160)), acdelco=(8, 1, 'ACDelco   Quick Stop', B, (24, 70, 150)),
    energiteca=(6, 1, 'Energiteca', (30, 60, 130), (244, 204, 40)), imagenes=(8, 1, 'Imágenes Diagnósticas', B, (32, 46, 84)), mazda=(5, 1, 'MAZDA', (216, 218, 220), (18, 19, 21)),
    audi=(5, 1, 'Audi  Bella Suiza', (40, 42, 46), (196, 200, 204)), hyundai=(5, 1, 'HYUNDAI', (16, 50, 120), (232, 234, 234)), automotor=(6, 1, 'Automotor.co', (70, 74, 80), (232, 234, 234)),
    peugeot=(4, 1, 'PEUGEOT', B, (18, 18, 20)), jeep=(3, 1, 'Jeep', B, (18, 18, 20)), ram=(3, 1, 'RAM', B, (18, 18, 20)), fiat=(3, 1, 'FIAT', B, (150, 24, 36)), demcautos=(6, 1, 'DEMCAUTOS', B, (18, 18, 20)),
    parra=(6, 1, 'PARRA ARANGO', B, (20, 20, 22)), farmatodo=(6, 1, 'Farmatodo', B, (28, 62, 140)), pollo=(6, 1, 'Fabio Gutiérrez', (40, 60, 110), (228, 228, 224)), philippe=(5, 1, 'Philippe', (214, 206, 190), (22, 22, 24)),
    motos=(5, 1, 'MOTOS', B, (180, 28, 32)), hotel=(2, 8, 'HOTEL', B, (20, 20, 22)), bktexto=(8, 1, 'BURGER KING', (206, 44, 36), (150, 112, 76)), burgerking=(3, 3, None, None, None), mcd=(3, 3, None, None, None), mlogo=(2, 3, None, None, None), d1=(3, 3, None, None, None),
    amarilo=(8, 4, None, None, None), corazones=(6, 4, None, None, None), tarifas=(4, 4, None, None, None), rocamar=(8, 4, None, None, None), valla=(8, 4, None, None, None), palmita=(3, 3, None, None, None))


def acomoda():
    """Reparte los letreros en tres dibujos: primero los altos."""
    R, h, x, y, fila = {}, 0, 0, 0, 0
    for n, (a, b, *_) in sorted(LETREROS.items(), key=lambda v: (-v[1][1], -v[1][0])):
        if x + a > 16:
            x, y, fila = 0, y + fila, 0
        if y + b > 16:
            h, x, y, fila = h + 1, 0, 0, 0
        R[n] = (h, x, y, x + a, y + b)
        x, fila = x + a, max(fila, b)
    assert h < 3, h
    return R


SITIO = acomoda()


def region(n, orilla=.002):
    h, *q = SITIO[n]
    x0, y0, x1, y1 = (v / 16 for v in q)
    return f'u_avisos{h}', (x0 + orilla, y0 + orilla, x1 - orilla, y1 - orilla)


def corazon(d, x, y, r, c, luz):
    t = np.linspace(0, 2 * np.pi, 40)
    q = puntos(d, *zip(x + r * np.sin(t) ** 3, y - r * (.8 * np.cos(t) - .32 * np.cos(2 * t) - .12 * np.cos(3 * t) - .05 * np.cos(4 * t))))
    d.d.polygon(q, fill=c)
    d.dl.polygon(q, fill=luz)


def avisos(cual):
    d = Dibujo((70, 70, 70), 840 + cual)
    for n, (h, *q) in SITIO.items():
        if h != cual:
            continue
        x0, y0, x1, y1 = (v / 16 for v in q)
        w, a = x1 - x0, y1 - y0
        _, _, texto, c, fondo = LETREROS[n]
        if texto:
            d.rect(x0, y0, x1, y1, fondo)
            letrero(d, x0, y0, x1, y1, texto, c, None, .86 if len(texto) > 7 else .74, fuente=SERIFA if n in ('medicis', 'paseoreal', 'philippe', 'daquei') else LETRA, gira=n == 'hotel')
        elif n == 'burgerking':
            d.rect(x0, y0, x1, y1, (110, 74, 48))
            for t0, t1, c in ((.08, .30, (236, 150, 40)), (.72, .92, (236, 150, 40))):
                d.d.rounded_rectangle([*puntos(d, (x0 + w * .16, y0 + a * t0))[0], *puntos(d, (x0 + w * .84, y0 + a * t1))[0]], 14, fill=c)
            letrero(d, x0 + w * .1, y0 + a * .33, x1 - w * .1, y0 + a * .52, 'BURGER', (236, 232, 222), None, .95)
            letrero(d, x0 + w * .1, y0 + a * .51, x1 - w * .1, y0 + a * .70, 'KING', (236, 232, 222), None, .95)
        elif n == 'mcd':
            d.rect(x0, y0, x1, y1, (190, 26, 30))
            g = lambda u, v: puntos(d, (x0 + w * u, y0 + a * v))[0]
            for u in (.2, .5):
                d.d.arc([*g(u, .16), *g(u + .3, 1.3)], 180, 360, fill=(250, 200, 40), width=13)
                d.dl.arc([*g(u, .16), *g(u + .3, 1.3)], 180, 360, fill=(255, 210, 60), width=13)
            d.rect(x0, y0 + a * .82, x1, y1, (190, 26, 30))
        elif n == 'mlogo':
            d.rect(x0, y0, x1, y1, (182, 140, 100))
            letrero(d, x0, y0, x1, y1, 'm', (120, 50, 140), None, .8)
        elif n == 'palmita':
            d.rect(x0, y0, x1, y1, (236, 236, 230))
            letrero(d, x0, y0, x1, y1, '+', (28, 130, 72), None, .8)
        elif n == 'd1':
            d.rect(x0, y0, x1, y1, (232, 232, 230))
            d.rect(x0 + w * .1, y0 + a * .1, x1 - w * .1, y1 - a * .1, (214, 30, 40))
            letrero(d, x0 + w * .1, y0 + a * .1, x1 - w * .1, y1 - a * .1, 'D1', B, None, .74)
        elif n == 'amarilo':
            d.rect(x0, y0, x1, y1, (240, 190, 40))
            d.rect(x0 + w * .52, y0, x1, y1, (120, 168, 190))
            for k in range(3):
                d.rect(x0 + w * (.58 + k * .13), y0 + a * (.42 - k * .1), x0 + w * (.69 + k * .13), y1, [(206, 200, 186), (186, 150, 120), (222, 220, 212)][k])
                for i in range(5):
                    d.rect(x0 + w * (.59 + k * .13), y0 + a * (.5 - k * .1 + i * .1), x0 + w * (.68 + k * .13), y0 + a * (.54 - k * .1 + i * .1), (70, 88, 100))
            letrero(d, x0, y0 + a * .06, x0 + w * .52, y0 + a * .38, 'Amarilo', (120, 40, 60), None, .82)
            letrero(d, x0, y0 + a * .44, x0 + w * .52, y0 + a * .68, '¡INICIAMOS', (40, 40, 44), None, .86)
            letrero(d, x0, y0 + a * .68, x0 + w * .52, y0 + a * .92, 'OBRA!', (40, 40, 44), None, .86)
        elif n == 'valla':
            d.rect(x0, y0, x1, y1, (60, 110, 160))
            d.rect(x0, y0 + a * .7, x1, y1, (222, 222, 214))
            d.d.ellipse([*puntos(d, (x0 + w * .68, y0 + a * .12))[0], *puntos(d, (x0 + w * .92, y0 + a * .6))[0]], fill=(240, 200, 70))
            letrero(d, x0, y0 + a * .2, x0 + w * .66, y0 + a * .56, 'El Circunvalódromo', B, None, .88)
            letrero(d, x0, y0 + a * .72, x1, y1, 'juego.almanejo.com', (40, 60, 90), None, .8)
        elif n == 'corazones':
            d.rect(x0, y0, x1, y1, (232, 230, 226))
            for u, c, l in ((.31, (196, 34, 44), (255, 60, 70)), (.69, (44, 84, 170), (70, 120, 255))):
                corazon(d, x0 + w * u, y0 + a * .50, .075, c, l)
        elif n == 'tarifas':
            d.rect(x0, y0, x1, y1, (236, 234, 228))
            letrero(d, x0, y0 + a * .04, x1, y0 + a * .24, 'BIENVENIDOS', (180, 36, 46), None, .84)
            for i in range(5):
                d.rect(x0 + w * .1, y0 + a * (.32 + i * .13), x0 + w * .58, y0 + a * (.37 + i * .13), (90, 90, 96))
                d.rect(x0 + w * .68, y0 + a * (.32 + i * .13), x0 + w * .9, y0 + a * (.37 + i * .13), (180, 36, 46))
        elif n == 'rocamar':
            d.rect(x0, y0, x1, y1, (24, 23, 24))
            g = [*puntos(d, (x0 + w * .02, y0 + a * .06))[0], *puntos(d, (x1 - w * .02, y1 - a * .06))[0]]
            d.d.ellipse(g, fill=(16, 16, 17), outline=(206, 34, 36), width=9)
            d.dl.ellipse(g, outline=(255, 50, 50), width=9)
            letrero(d, x0 + w * .12, y0 + a * .22, x1 - w * .12, y0 + a * .66, 'Rocamar', (240, 236, 230), None, .95, fuente=SERIFA)
            letrero(d, x0 + w * .3, y0 + a * .64, x1 - w * .3, y0 + a * .82, 'MOTEL', (214, 44, 44), None, .9)
    if cual == 0:      # placa tallada del Museo del Chico (septima_chico.py), en sitio libre
        x0, y0, x1, y1 = CHICO
        d.rect(x0, y0, x1, y1, (166, 150, 124))
        for k in (.25, .6, .85):
            d.rect(x0 + (x1 - x0) * k, y0, x0 + (x1 - x0) * k + .002, y1, (128, 114, 92))
        for v0, v1, q in ((.06, .40, 'EL  CHICÓ'), (.38, .64, 'MUSEO'), (.68, .92, 'MERCEDES SIERRA DE PÉREZ')):
            letrero(d, x0, y0 + (y1 - y0) * v0, x1, y0 + (y1 - y0) * v1, q, (92, 34, 26), None, .9, fuente=SERIFA)
    if cual == 2:      # piedra de los muros y torres del Chico
        sillares(d, 0, PIEDRA, 1, 1, 6, 813, (146, 134, 114))
    return limpio(d)


CHICO, PIEDRA = (.64, .01, .99, .115), .69       # esquinas libres de u_avisos0 y desde donde empieza la piedra en u_avisos2


def sillares(d, x0, y0, x1, y1, hiladas, semilla, c):
    """Piedra labrada a mano: bloques desiguales con junta honda, manchas y musgo. Se repite a lo ancho."""
    r = np.random.default_rng(semilla)
    a, b, e, f = (round(v * N) for v in (x0, y0, x1, y1))
    w, h = e - a, f - b
    lado = h / hiladas
    cols = max(4, round(w / lado / 1.45))
    p, t = [], []
    for i in range(-1, hiladas + 1):
        for k in range(cols):
            p.append(((k + .5 * (i % 2) + r.uniform(-.3, .3)) * w / cols, (i + .5 + r.uniform(-.24, .24)) * lado))
            t.append(np.array(c) * r.choice([.78, .9, 1., 1.08, 1.18]) * (1, r.uniform(.95, 1.02), r.uniform(.84, 1.06)))
    p, t = np.array(p), np.array(t)
    X, Y = np.meshgrid(np.arange(w) + .5, np.arange(h) + .5)
    X = X + 2.2 * np.sin(Y / 7.) + 1.3 * np.sin(Y / 2.9 + 1)
    Y = Y + 2. * np.sin(2 * np.pi * np.round(w / 46) * X / w)
    u = np.abs(X[..., None] - p[:, 0])
    u = np.minimum(u, w - u) / 1.35
    v = Y[..., None] - p[:, 1]
    D = (np.abs(u) ** 5 + np.abs(v) ** 5) ** (1 / 5)      # bloques mas cuadrados que redondos
    q = np.argsort(D, -1)[..., :2]
    D1, D2 = (np.take_along_axis(D, q[..., i:i + 1], -1)[..., 0] for i in (0, 1))
    junta = np.clip((D2 - D1) / (lado * .16), 0, 1)
    sombra = 1 + .16 * np.clip(-np.take_along_axis(v, q[..., :1], -1)[..., 0] / lado, -.6, .6)
    grano = sum(np.kron(r.normal(0, 1, (h // g + 1, w // g + 1)), np.ones((g, g)))[:h, :w] * k for g, k in ((1, .035), (3, .05), (9, .05)))
    im = t[q[..., 0]] * ((.46 + .54 * junta ** .7) * sombra * (1 + grano))[..., None]
    musgo = np.clip(np.kron(r.random((h // 16 + 1, w // 16 + 1)), np.ones((16, 16)))[:h, :w] - .8, 0, .2)[..., None] * 2
    im = im * (1 - musgo) + np.array((74, 72, 56)) * musgo
    d.im.paste(Image.fromarray(np.clip(im, 0, 255).astype('u1')), (a, b))


def capas():
    C = dict(u_avisos0=lambda: avisos(0), u_avisos1=lambda: avisos(1), u_avisos2=lambda: avisos(2), u_medicis=medicis, u_franjas=franjas_naranja, u_sabana=sabana, u_lad_crema=ladrillo_crema,
             u_balcon=balcon_crema, u_cinta=cinta, u_ventanas=ventanas, u_blanco=blanco_azul, u_beige=beige, u_lad_claro=lad_claro, u_aqua=aqua, u_espejo=espejo, u_country=country, u_negro=negro,
             u_verde=verde_negro, u_gris=gris_ventanas, u_lad_beige=lad_beige, u_altas=lad_altas, u_murales=murales, u_casonas=casonas, u_tiendas=tiendas, u_salones=salones, u_motel=motel, u_piel=pieles)
    R = {n: f() for n, f in C.items()}
    # la luz del juego sube el color
    for n, k in (('u_franjas', .3), ('u_medicis', .12), ('u_lad_crema', .12), ('u_altas', .12), ('u_aqua', .3), ('u_country', .2)):
        c = R[n][0].astype(float)
        R[n] = (np.clip(c + (c.mean(-1, keepdims=True) - c) * k, 0, 255).astype('u1'), R[n][1])
    # de noche la vitrina deja ver lo que hay adentro, no una lamina pareja
    for n in ('u_tiendas', 'u_salones', 'u_casonas'):
        c, luz = (q.astype(float) for q in R[n])
        dentro = luz.max(-1, keepdims=True) > 24
        R[n] = (R[n][0], np.where(dentro, np.clip(c * .62, 26, 150) * (1, .92, .78), luz).astype('u1'))
    return R


if __name__ == '__main__':
    C = capas()
    hoja([c[0] for c in C.values()]).save(sys.argv[1])
    print(len(C), SITIO)
