"""Dibujos de los edificios de la Javeriana, en la hoja h despues de los de hitos_tex.py. Los usa javeriana.py.

Son dibujos propios, hechos mirando fotos; ninguna foto entra en ellos. 512 x 512, la v crece hacia abajo.
"""
import numpy as np

from hitos_tex import PISO, Dibujo

# Colores lisos, en celdas de 128 x 128 de j_varios.
COLORES = dict(crema=(214, 200, 170), crema_osc=(176, 162, 134), concreto=(170, 162, 148), concreto_osc=(98, 94, 88), blanco=(232, 233, 232),
               oscuro=(30, 32, 34), bronce=(140, 109, 78), bronce_osc=(82, 62, 44), cobre=(110, 80, 63), cobre_osc=(70, 50, 40), cobre_claro=(136, 102, 82),
               prado=(112, 106, 58), baldosa=(136, 132, 124), entablado=(132, 146, 156), agua=(84, 90, 94), solar=(48, 60, 92))


def celda(n, orilla=.012):
    k = list(COLORES).index(n)
    return k % 4 / 4 + orilla, k // 4 / 4 + orilla, k % 4 / 4 + .25 - orilla, k // 4 / 4 + .25 - orilla


VENTANAS = 8   # j_ventana: ocho por ocho ventanas distintas


def crema():
    """Concreto claro estriado de Teologia y Ciencias Sociales: 6,4 m, con una estria cada 40 cm."""
    d = Dibujo((218, 204, 174), 41)
    for k in range(16):
        y = k / 16
        d.rect(0, y, 1, y + 1 / 16, d.varia((218, 204, 174), .025))
        d.rect(0, y, 1, y + .006, (178, 164, 136))
        d.rect(0, y + .006, 1, y + .012, (232, 219, 190))
    for x in (0, .5):
        d.rect(x, 0, x + .003, 1, (190, 176, 148))
    return d.fin(.045, .02)


def concreto_viejo():
    """Concreto a la vista del Baron: tablas de formaleta, juntas y chorreaduras; 6,4 m."""
    d = Dibujo((172, 163, 148), 42)
    for k in range(32):
        d.rect(k / 32, 0, (k + 1) / 32, 1, d.varia((172, 163, 148), .035))
    for y in (0, .5):
        d.rect(0, y, 1, y + .005, (128, 120, 108))
    for _ in range(60):
        x, y, h = d.r.uniform(), d.r.choice([0, .5]), d.r.uniform(.05, .4)
        d.rect(x, y, x + d.r.uniform(.002, .012), y + h, d.varia((146, 137, 122), .05))
    return d.fin(.07, .05)


def ventanas():
    """Ventanas de marco claro; cada una es una celda. Devuelve tambien cuales estan prendidas."""
    d = Dibujo((60, 66, 68), 43)
    for j in range(VENTANAS):
        for i in range(VENTANAS):
            x, y, w = i / 8, j / 8, 1 / 8
            d.rect(x, y, x + w, y + w, (196, 192, 180))
            d.vidrio(x + .006, y + .006, x + w - .006, y + w * .70, base=(66, 74, 78), cortina=.3, prende=.42, sombra=.1)
            d.vidrio(x + .006, y + w * .74, x + w - .006, y + w - .006, base=(52, 62, 68), cortina=.2, prende=.3, sombra=.03)
    return d.fin(.02, 0)


def cinta():
    """Ventana corrida del Baron, 8 pisos por 12 m: vidrio oscuro y, a trechos, pelicula turquesa."""
    d = Dibujo((40, 46, 48), 44)
    for p in range(8):
        y = p * PISO
        tono = d.r.random(3) < .42
        for k in range(12):
            x = k / 12
            azul = tono[k // 4] and d.r.random() < .85
            d.rect(x, y, x + 1 / 12, y + PISO, (74, 78, 78))
            d.vidrio(x + .004, y + .003, x + 1 / 12 - .004, y + PISO - .003, base=(38, 146, 160) if azul else (40, 52, 56), cortina=0 if azul else .22, prende=.26,
                     sombra=.2, k=.12 if azul else .3)
    return d.fin(.02, 0)


def ingenieria():
    """Vidrio de la torre de Ingenieria, detras de las aletas: 8 pisos por 10 modulos de 1,45 m."""
    d = Dibujo((108, 84, 60), 45)
    for p in range(8):
        y = p * PISO
        d.rect(0, y, 1, y + PISO * .2, (116, 90, 64))
        d.rect(0, y + PISO * .2, 1, y + PISO, (80, 61, 43))
        lleno = d.r.random() < .45
        for k in range(10):
            d.vidrio(k / 10 + .008, y + PISO * .23, k / 10 + .092, y + PISO * .97, base=(96, 116, 130), cortina=.4 if lleno else .12, prende=.5 if lleno else .16, sombra=.16, k=.16)
    return d.fin(.02, .01)


def persiana():
    """Piso tecnico de Ingenieria: lamas verticales de color bronce."""
    d = Dibujo((98, 75, 53), 46)
    for k in range(40):
        d.rect(k / 40, 0, k / 40 + .009, 1, (66, 50, 35))
        d.rect(k / 40 + .009, 0, k / 40 + .015, 1, (130, 101, 72))
    return d.fin(.03, .02)


def ciencias():
    """Detras de la piel de cobre de Ciencias: vidrio de piso a techo, 8 pisos por 12 m."""
    d = Dibujo((34, 34, 36), 47)
    for p in range(8):
        y = p * PISO
        for k in range(12):
            d.vidrio(k / 12 + .004, y + PISO * .16, (k + 1) / 12 - .004, y + PISO, base=(66, 82, 98), cortina=.1, prende=.34, sombra=.1, k=.2)
    return d.fin(.02, 0)


def lamina():
    """Cubierta metalica clara, con sus nervios y manchas; 6 m."""
    d = Dibujo((214, 214, 212), 48)
    for k in range(20):
        d.rect(k / 20, 0, k / 20 + .008, 1, (176, 176, 174))
        d.rect(k / 20 + .008, 0, k / 20 + .014, 1, (232, 232, 230))
    for y in (.0, .5):
        d.rect(0, y, 1, y + .004, (170, 168, 162))
    return d.fin(.05, .03)


def varios():
    d = Dibujo((128, 126, 122), 49)
    for n, c in COLORES.items():
        x0, y0, x1, y1 = celda(n, 0)
        d.rect(x0, y0, x1, y1, c)
    x0, y0, x1, y1 = celda('prado', 0)
    for _ in range(900):
        x, y = d.r.uniform(x0, x1 - .008), d.r.uniform(y0, y1 - .008)
        d.rect(x, y, x + .008, y + .006, d.varia((112, 108, 54) if d.r.random() < .6 else (134, 112, 74), .2))
    x0, y0, x1, y1 = celda('solar', 0)
    for k in range(6):
        d.rect(x0 + k * .25 / 6, y0, x0 + k * .25 / 6 + .004, y1, (150, 156, 166))
        d.rect(x0, y0 + k * .25 / 6, x1, y0 + k * .25 / 6 + .003, (120, 128, 142))
    return d.fin(.03, 0)


def capas():
    return dict(j_crema=crema(), j_concreto=concreto_viejo(), j_ventana=ventanas(), j_cinta=cinta(), j_ingenieria=ingenieria(), j_persiana=persiana(),
                j_ciencias=ciencias(), j_lamina=lamina(), j_varios=varios())


if __name__ == '__main__':
    import sys
    from hitos_tex import hoja
    C = capas()
    hoja([a for c in C.values() for a in c]).save(sys.argv[1])
