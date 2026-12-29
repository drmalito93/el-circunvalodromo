"""Segunda ronda de la avenida entre la calle 92 y la Javeriana: asfalto, ladrillo, andenes y postes con cables.

Uso (una sola vez, despues de bordes.py y perfil.mjs):
  VITE_STAGE=circunvalar node tools/circunvalar/corte.mjs /tmp/corte2
  python3 tools/circunvalar/calle.py /tmp/corte2
Repinta a0.webp, a1.webp y b0.webp, y agrega piezas a z0.bin a z4.bin y a choques.bin. Todo lo nuevo va
al final de cada archivo, para no mover la numeracion que usa cerros/cortes.bin.
Para repetirlo, primero hay que recuperar public/circunvalar/pista/. Tablas: ver bordes.py.
"""
import gzip
import json
import pathlib
import re
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy.ndimage import gaussian_filter
from scipy.spatial import cKDTree

import bordes_tex as tex
from bordes import JS, PISTA, Piezas, Via, alza, guarda, lee, suave, tramos, via_de

# Franjas en el anden: distancia al borde de la calzada, ancho y textura.
FRANJAS = [('N', 'D', 3225, 3575, .35, 1.1, 'prado'), ('N', 'D', 4480, 4610, .35, 1.2, 'prado'), ('N', 'D', 2325, 2420, .35, 1.3, 'prado'),
           ('N', 'D', 1445, 1580, .4, 2.2, 'i_qanden'), ('N', 'D', 2440, 2600, .4, 2.2, 'i_qanden'), ('N', 'D', 5480, 5725, .4, 2.2, 'i_qanden'),
           ('S', 'D', 8440, 8540, .35, 1.3, 'prado'), ('S', 'D', 9550, 9700, .35, 1.3, 'prado'), ('S', 'D', 9740, 9850, .35, 1.4, 'prado'),
           ('S', 'D', 10555, 10640, .35, 1.0, 'prado'), ('S', 'D', 7260, 7500, .5, 1.4, 'i_qanden'), ('S', 'D', 8030, 8125, .6, 1.5, 'i_qanden')]
# Postes de concreto con cables.
POSTES = [('N', 'D', 1590, 1860), ('N', 'D', 2190, 2420), ('N', 'D', 3210, 3700), ('N', 'D', 4410, 4760), ('N', 'D', 5040, 5420),
          ('N', 'D', 5700, 6000), ('S', 'D', 5860, 6640), ('S', 'D', 7040, 7260), ('S', 'D', 7440, 7540), ('S', 'D', 7950, 8320),
          ('S', 'D', 9640, 9990), ('S', 'D', 10560, 10700)]
PASO, ALTO = 34, 10.5


# --- Texturas ---------------------------------------------------------------
def asfalto(im, semilla, junta=None):
    """Gris claro y calido, con una junta larga, grietas selladas y un reparche tenue. Conserva las lineas y el borde."""
    L, a = tex.L, np.asarray(im.convert('RGB')).astype(float)
    luz, tono = a.mean(2), a.max(2) - a.min(2)
    linea = np.clip((np.where((luz > 118) | ((tono > 60) & (luz > 70)), 1., 0.)), 0, 1)
    linea = np.clip(gaussian_filter(linea, .8) * 1.5, 0, 1)
    m, f = tex.ruido(semilla, (256, 1), (128, .7), (64, .4)), tex.ruido(semilla + 1, (4, .7), (2, 1))
    b = tex.color((99, 96, 92), (119, 115, 110), np.clip((m - .3) * 2.2, 0, 1)) * (.89 + .22 * f)[..., None]
    piedra = tex.ruido(semilla + 2, (2, 1)) > .93
    b[piedra] *= 1.09
    capa = Image.new('L', (L, L), 0)
    d, g = ImageDraw.Draw(capa), np.random.default_rng(semilla)

    def grieta(x, y, pasos, dx, dy, ancho):
        p = [(x, y)]
        for _ in range(pasos):
            x, y = x + g.normal(dx, 7), y + dy * g.uniform(.6, 1.4)
            p.append((x, y))
        for oy in (-L, 0, L):
            d.line([(q[0], q[1] + oy) for q in p], fill=int(g.integers(120, 190)), width=ancho, joint='curve')
    if junta is not None:   # la union de las dos franjas de pavimento, casi en la linea del centro
        y = np.arange(0, L + 1, 32)
        x = junta * L + 5 * np.sin(y / L * 2 * np.pi) + 2.5 * np.sin(y / L * 6 * np.pi)
        d.line(list(zip(x, y)), fill=150, width=5)
        for x0, y0, n in ((.3, .15, 9), (.68, .55, 11)):
            grieta(x0 * L, y0 * L, n, g.uniform(-3, 3), 22, 3)
        grieta(.55 * L, .8 * L, 7, 30, 6, 3)
    else:
        for _ in range(3):
            grieta(g.uniform(.15, .85) * L, g.uniform(0, 1) * L, 8, g.uniform(-4, 4), 20, 3)
    k = np.asarray(capa.filter(ImageFilter.GaussianBlur(1.1))).astype(float)[..., None] / 255
    b = b * (1 - k) + np.array((50, 49, 48)) * k
    if junta is not None:   # huella de las llantas
        x = np.arange(L) / L
        huella = sum(np.exp(-((x - c) / .035) ** 2) for c in (junta - .32, junta - .13, junta + .13, junta + .32))
        b *= (1 - .055 * huella)[None, :, None]
    gasto = np.clip((tex.ruido(semilla + 3, (32, 1), (8, 1), (4, .8)) - .34) * 5, .35, 1)
    linea = linea * gasto
    b = b * (1 - linea[..., None]) + a * linea[..., None]
    # Fuera de las lineas blancas o amarillas queda el borde que ya tenia.
    if junta is not None:
        col = np.flatnonzero((np.where((luz > 118) | (tono > 60), 1, 0)).mean(0) > .5)
        fuera = np.ones(L)
        fuera[max(0, col.min() - 14):col.max() + 14] = 0
        fuera = gaussian_filter(fuera, 5)[None, :, None]
        b = b * (1 - fuera) + a * 1.2 * fuera
    return tex.cierra(b)


def naranja(im, fuerza=1):
    """El ladrillo de los edificios, mas claro y naranja. No toca vidrios, concreto ni madera."""
    a = np.asarray(im.convert('RGB')).astype(float)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    # Rojizo, no muy oscuro, y no tan puro como una pintura.
    es = np.clip((r - b - 26) / 22, 0, 1) * np.clip((r - 72) / 30, 0, 1) * np.clip((g / np.maximum(r, 1) - .38) / .08, 0, 1)
    es = gaussian_filter(es, 1)[..., None] * fuerza
    nuevo = a * np.array((1.16, 1.17, 1.20)) + np.array((14, 7, 5))
    return tex.cierra(a * (1 - es) + nuevo * es)


def repinta(hojas):
    for k, lado, columnas in (('a', 1024, 4), ('b', 512, 8)):
        paginas = {}
        for i, n in enumerate(hojas[k]):
            hoja, j = divmod(i, columnas * columnas)
            caja = (j % columnas * lado, j // columnas * lado)

            def pagina():
                if hoja not in paginas:
                    paginas[hoja] = Image.open(PISTA / f'{k}{hoja}.webp').convert('RGB')
                return paginas[hoja]
            corte = lambda: pagina().crop((*caja, caja[0] + lado, caja[1] + lado))
            if n in ('asfalto_uni', 'asfalto_dual', 'asfalto_doble', 'asfalto_lat'):
                pagina().paste(asfalto(corte(), 40 + 7 * i, None if n == 'asfalto_lat' else .515), caja)
            elif n in ('ladrillo_hueco', 'ladrillo', 'ladrillo_tag', 'f_balcon', 'f_cinta', 'f_pilares', 'f_ventana',
                       'f_casa_ladr0', 'f_casa_ladr1', 'f_pb_torre'):
                pagina().paste(naranja(corte(), .45 if n.startswith('ladrillo') else .85), caja)
        for hoja, im in paginas.items():
            im.save(PISTA / f'{k}{hoja}.webp', quality=84, method=5)


# --- Postes -----------------------------------------------------------------
def fuste(Z, x, z, y0, y1, r0, r1, textura='concreto', lados=8):
    t = np.linspace(0, 2 * np.pi, lados + 1)
    n = np.c_[np.cos(t), np.zeros(lados + 1), np.sin(t)]
    c = np.array([x, 0, z])
    Z.cinta(c + n * r0 + [0, y0, 0], c + n * r1 + [0, y1, 0], t / (2 * np.pi), 0, (y1 - y0) / 4, n, textura, 'cerca')


NEGRO = np.array([[.18, .1], [.18, .9], [.19, .9], [.19, .1]])


def cable(Z, a, b, flecha, grueso):
    """Cuerda entre dos puntos, como una cinta vertical y otra acostada."""
    t = np.linspace(0, 1, 7)
    P = a + (b - a) * t[:, None] - np.array([0, 1., 0]) * (4 * flecha * t * (1 - t))[:, None]
    d = (b - a) / np.linalg.norm(b - a)
    n, up = np.array([-d[2], 0, d[0]]), np.array([0, 1., 0])
    for p, q in zip(P[:-1], P[1:]):
        for s in (-1, 1):
            Z.cara([p - up * grueso / 2, q - up * grueso / 2, q + up * grueso / 2, p + up * grueso / 2], NEGRO, n * s, 'paleta', 'cerca')
        Z.cara([p - n * grueso / 2, q - n * grueso / 2, q + n * grueso / 2, p + n * grueso / 2], NEGRO, -up, 'paleta', 'cerca')


def principal(corte):
    hojas = json.loads(re.search(r'export const sheets=(\{.*\})\n', JS.read_text('utf8'))[1])
    if 'prado' not in hojas['a']:
        sys.exit('Primero va bordes.py')
    c = json.loads(pathlib.Path(corte + '.json').read_text())
    b, o, V = pathlib.Path(corte + '.bin').read_bytes(), 0, {}
    for corta, nombre in via_de.items():
        filas = c['vias'][nombre]
        m = (len(filas), c['n'])
        alto = np.frombuffer(b, '<f4', m[0] * m[1], o).reshape(m).astype(float)
        tipo = np.frombuffer(b, 'u1', m[0] * m[1], o + 4 * m[0] * m[1]).reshape(m)
        o += 5 * m[0] * m[1]
        V[corta] = Via(filas, alto, tipo, c['ancho'], c['paso'])
    Z = Piezas(hojas)
    franjas = {'z%d' % i: lee(PISTA / ('z%d.bin' % i)) for i in range(5)}

    def tipo_en(v, i, d, lado):
        k = int(round((d * (1 if lado == 'D' else -1) + v.ancho) / v.paso))
        return v.tipo[i, k]

    largo = 0
    for corta, lado, a, b_, d, ancho, piel in FRANJAS:
        v = V[corta]
        e = v.borde[lado]
        plano = np.zeros(len(v.s), bool)
        for i in np.flatnonzero(np.isfinite(e) & (v.s >= a) & (v.s <= b_)):
            q = e[i] + d + np.linspace(0, ancho, 6)
            y = v.suelo(np.full(6, i), q, lado)
            plano[i] = all(tipo_en(v, i, x, lado) == 1 for x in q) and np.ptp(y) < .16
        for ii in tramos(v.s, plano, a, b_, 6):
            q = suave(e[ii]) + d
            P = lambda x: (lambda xz: np.c_[xz[0], np.maximum(v.suelo(ii, x, lado), v.suelo(ii, q + ancho / 2, lado)) + .035, xz[1]])(v.pone(ii, x, lado))
            A, B, s = P(q), P(q + ancho), v.s[ii]
            u = 7 if piel == 'prado' else 3
            Z.cinta(A, B, s / u, 0, ancho / u, [0, 1, 0], piel, 'suelo')
            afuera = A - B
            for E, n in ((A, afuera), (B, -afuera)):
                Z.cinta(alza(E, -.08), E, s / 4, 0, .03, n, 'concreto', 'suelo')
            largo += s[-1] - s[0]
    print('franjas de anden', round(largo), 'm')

    # Un poste no puede quedar dentro de un muro, de otro poste ni de un tronco.
    T = np.frombuffer(gzip.decompress((PISTA / 'choques.bin').read_bytes()), '<i4').reshape(8, -1).T
    Q = T[:, :4] / 100
    es_poste = T[:, 6] == 3
    puntos = [Q[es_poste][:, :2]] + [(Q[:, :2] + (Q[:, 2:4] - Q[:, :2]) * t)[~es_poste] for t in (0, .25, .5, .75, 1)]
    estorbo = cKDTree(np.vstack(puntos))
    G = np.frombuffer(gzip.decompress((PISTA / 'arboles.bin').read_bytes()), '<i4').reshape(6, -1).T
    troncos = cKDTree(G[G[:, 5] < 32][:, :2] / 10)
    nuevos, vanos = [], 0
    azar = np.random.default_rng(18)
    for corta, lado, a, b_ in POSTES:
        v, previo, s = V[corta], None, a + 6
        while s < b_:
            mejor = None
            for paso in (0, 2, -2, 4, -4, 6, -6, 8, -8):
                i = int(np.argmin(np.abs(v.s - s - paso)))
                e = v.borde[lado][i]
                if not np.isfinite(e):
                    continue
                for d in (.75, 1.1, 1.5, 2., 2.6):
                    x, z = v.pone(i, e + d, lado)
                    otra = V['S' if corta == 'N' else 'N']
                    if tipo_en(v, i, e + d, lado) == 2 or estorbo.query([x, z])[0] < .5 or troncos.query([x, z])[0] < 1.4:
                        continue
                    if otra.arbol.query([x, z])[0] < 5.5:
                        continue
                    mejor = (i, e + d, x, z)
                    break
                if mejor:
                    break
            if not mejor:
                previo, s = None, s + PASO / 2
                continue
            i, d, x, z = mejor
            y = float(v.suelo(np.array([i]), d, lado)[0])
            alto = ALTO + azar.uniform(-.5, .6)
            fuste(Z, x, z, y - .3, y + alto, .19, .115)
            t = np.array([np.sin(v.h[i]), -np.cos(v.h[i])])   # a lo largo de la via
            n = np.array([-t[1], t[0]])
            Z.caja((x, z), n, 1.9, .11, y + alto - .75, y + alto - .62)
            if azar.random() < .22:   # transformador
                p = np.array([x, z]) + n * .42
                fuste(Z, p[0], p[1], y + alto - 2.6, y + alto - 1.6, .27, .27, lados=8)
            nuevos.append([round(x * 100), round(z * 100), 18, 0, round((y - 2000) * 100) - 20, round((y - 2000 + 8) * 100), 3, 0])
            C = np.array([x, y + alto, z])
            if previo is not None and np.linalg.norm(C - previo[0]) < 52:
                C0, n0 = previo
                if n0 @ n < 0:
                    n = -n
                for q in (-.85, 0, .85):
                    cable(Z, C0 + [n0[0] * q, -.56, n0[1] * q], C + [n[0] * q, -.56, n[1] * q], .55, .028)
                for baja, gr, fl in ((3.3, .04, .75), (3.55, .03, .95)):
                    cable(Z, C0 + [0, -baja, 0], C + [0, -baja, 0], fl, gr)
                vanos += 1
            previo, s = (C, n), v.s[i] + PASO * azar.uniform(.9, 1.1)
    print('postes', len(nuevos), 'vanos', vanos)
    T = np.vstack([T, np.array(nuevos)])
    (PISTA / 'choques.bin').write_bytes(gzip.compress(T.astype('<i4').T.tobytes(), 9, mtime=0))
    for nombre, mallas in Z.mallas().items():
        franjas[nombre] += mallas
        print(nombre, 'triangulos nuevos', sum(len(m['f']) for m in mallas))
    for nombre, mallas in franjas.items():
        guarda(PISTA / (nombre + '.bin'), mallas)
    repinta(hojas)


if __name__ == '__main__':
    principal(sys.argv[1])
