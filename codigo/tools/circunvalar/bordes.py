"""Bordes de la avenida entre la calle 92 y la Javeriana, segun fotos de 2025 y 2026.

Uso (una sola vez, despues de mod.py y cerros.mjs):
  VITE_STAGE=circunvalar node tools/circunvalar/corte.mjs /tmp/corte
  python3 tools/circunvalar/bordes.py /tmp/corte
  VITE_STAGE=circunvalar node tools/circunvalar/perfil.mjs
Cambia en public/circunvalar/pista/: z0.bin a z4.bin, choques.bin, arboles.bin y a2.webp, renumera
public/circunvalar/cerros/cortes.bin y agrega sus texturas a src/circunvalar/pista.js. Para repetirlo, primero hay que recuperar esos archivos.

Las tablas dicen que hay en cada parte. Los metros son los de las etapas norte-sur (N) y
sur-norte (S). I y D: izquierda y derecha en el sentido de la marcha.
"""
import gzip
import json
import pathlib
import re
import sys

import numpy as np
from PIL import Image
from scipy.ndimage import median_filter, uniform_filter1d
from scipy.spatial import cKDTree

import bordes_tex as tex

RAIZ = pathlib.Path(__file__).resolve().parents[2]
PISTA, JS = RAIZ / 'public/circunvalar/pista', RAIZ / 'src/circunvalar/pista.js'
# Lo que las etapas de los cerros quitan de la avenida, por numero de triangulo, de choque y de arbol.
CORTES = RAIZ / 'public/circunvalar/cerros/cortes.bin'

# El separador es un prado en toda su longitud. En N, su muro de contencion se cambia por un talud
# con un murete de esta altura (0: sin murete).
TALUD = [(1030, 1152, .6), (2130, 2316, .45), (2424, 2462, 0), (2462, 2590, .9), (2822, 2872, 0), (2896, 2944, 0),
         (5466, 5516, .7), (5516, 5592, 0)]
# Barandas que no existen.
QUITA = [('N', 'I', 60, 330), ('N', 'I', 1120, 4000), ('N', 'I', 4740, 6010), ('N', 'D', 1590, 1720), ('N', 'D', 2190, 2425),
         ('N', 'D', 2730, 2880), ('N', 'D', 4590, 4600), ('N', 'D', 5900, 5975)]
# Separador amarillo y negro en vez de baranda, sobre el borde de S.
JERSEY = [('S', 'I', 6965, 7372), ('S', 'I', 7862, 8112), ('S', 'I', 8655, 8812)]
# Cruce de las salidas a La Calera y a Choachi: las etapas de los cerros pasan por el separador y su baranda no se toca.
CRUCE = ('S', 'I', 11080, 11320)
# Barandas de otro tipo en el mismo sitio de la que habia.
CAMBIA = [('N', 'D', 4090, 4296, 'concreto'), ('N', 'D', 5976, 6230, 'concreto'), ('N', 'D', 4296, 4420, 'amarillo')]
# Barandas que faltan: distancia al borde de la calzada.
PONE = [('S', 'D', 7736, 7832, .45), ('S', 'D', 7862, 8016, .45)]
# Muros que faltan: distancia al borde, alto y textura.
MUROS = [('S', 'D', 8640, 8780, 2.9, 2.5, 'ladrillo_tag'), ('N', 'D', 1600, 1716, 2.3, 2.5, 'ladrillo_tag'),
         ('N', 'D', 2336, 2424, 3.1, 1.7, 'ladrillo_tag'), ('S', 'D', 8140, 8236, 4.2, 1.1, 'i_mampos')]
# Prado en vez de monte al lado de la calzada: ancho y parte de los arboles que queda.
PRADO = [('N', 'D', 3955, 4062, 26, .22), ('N', 'D', 5490, 5730, 16, .5), ('S', 'D', 5760, 5870, 9, .7), ('S', 'D', 6100, 6410, 8, .8),
         ('S', 'D', 8230, 8310, 7, .8), ('N', 'D', 4480, 4560, 8, .8)]
# Arboles nuevos en el separador, donde las fotos muestran hilera: cada cuantos metros.
HILERA = [(1120, 1330, 15), (1630, 2040, 14), (2130, 2560, 15), (2700, 3110, 14), (3200, 3560, 16), (4830, 5460, 15), (5530, 5700, 19)]

NUEVAS = ['prado', 'baranda_vieja', 'muro_tag', 'ladrillo_tag']
via_de = {'N': 'norte-sur', 'S': 'sur-norte'}


# --- Archivos de la pista (el formato es el de mod.py) ---------------------
def lee(ruta):
    b = gzip.decompress(ruta.read_bytes())
    ini = 4 + int.from_bytes(b[:4], 'little')
    a, mallas = np.frombuffer(b, 'u1').astype(np.int64), []
    for h in json.loads(b[4:ini]):
        n, m, at = h['n'], h['i'], ini + h['o']

        def toma(largo, bytes_):
            nonlocal at
            u = sum(a[at + k * largo:at + (k + 1) * largo] << 8 * k for k in range(bytes_))
            at += bytes_ * largo
            return u
        largo = lambda: np.cumsum((lambda u: (u >> 1) ^ -(u & 1))(toma(n, 2))) & 65535
        corto = lambda: np.cumsum(toma(n, 1)) & 255
        p = np.stack([h['a'][i] + largo() * h['s'][i] for i in range(3)], 1)
        nn = np.stack([corto() for _ in range(3)], 1)
        uv = np.stack([largo() * h['u'][i] for i in range(2)], 1)
        capa, u = corto(), toma(m, 3)
        mallas.append(dict(t=h['t'], k=h['k'], r=h.get('r'), p=p, n=np.where(nn > 127, nn - 256, nn), uv=uv, l=capa,
                           f=np.cumsum((u >> 1) ^ -(u & 1)).reshape(-1, 3), o=np.arange(m // 3)))
    return mallas


def columna(x, bits):
    d = np.diff(x.astype(np.int64), prepend=0)
    if bits == 8:
        return (d & 255).astype('u1').tobytes()
    if bits == 16:
        d = ((d + 32768) & 65535) - 32768
    u = (d << 1) ^ (d >> 63)
    return b''.join(((u >> s) & 255).astype('u1').tobytes() for s in range(0, bits, 8))


def guarda(ruta, mallas):
    cab, datos, o = [], [], 0
    for m in mallas:
        idx = m['f'].ravel()
        if not len(idx):
            continue
        _, pr = np.unique(idx, return_index=True)
        orden = idx[np.sort(pr)]
        ap = np.zeros(len(m['p']), int)
        ap[orden] = np.arange(len(orden))
        p, nn, uv, capa, I = m['p'][orden], m['n'][orden], m['uv'][orden], m['l'][orden], ap[idx]
        lo = np.round(p.min(0), 3)
        lo -= (lo > p.min(0)) * .001
        paso = np.maximum((p.max(0) - lo) / 65535, 1e-6)
        paso = np.array([float('%.8g' % (x * 1.0000002)) for x in paso])
        up = np.array([float('%.8g' % max(x * 1.0000002 / 65535, 1 / 8192)) for x in uv.max(0)])
        q, w = np.round((p - lo) / paso).astype(int), np.round(uv / up).astype(int)
        trozo = b''.join([columna(q[:, i], 16) for i in range(3)] + [columna(nn[:, i], 8) for i in range(3)]
                         + [columna(w[:, i], 16) for i in range(2)] + [columna(capa, 8), columna(I, 24)])
        cab.append(dict(t=m['t'], k=m['k'], n=len(p), i=len(I), o=o, a=[round(float(x), 3) for x in lo], s=paso.tolist(), u=up.tolist(),
                        **({'r': m['r']} if m['r'] else {})))
        datos.append(trozo)
        o += len(trozo)
    h = json.dumps(cab, separators=(',', ':')).encode()
    h += b' ' * (-len(h) % 4)
    ruta.write_bytes(gzip.compress(len(h).to_bytes(4, 'little') + h + b''.join(datos), 9, mtime=0))


# --- Secciones -------------------------------------------------------------
class Via:
    """Una calzada: sus bordes y el suelo a los lados, cada 2 m."""

    def __init__(self, filas, alto, tipo, ancho, paso, angosta=2.4):
        self.s, self.x, self.y, self.z, self.h = np.array(filas).T
        self.alto, self.tipo, self.ancho, self.paso = alto, tipo, ancho, paso
        self.arbol = cKDTree(np.c_[self.x, self.z])
        self.borde, self.otra = {}, {}
        n0 = int(round(ancho / paso))
        for lado, d in (('I', -1), ('D', 1)):
            b, j = np.full(len(self.s), np.nan), np.full(len(self.s), np.nan)
            for i, t in enumerate(tipo):
                fila = t[n0::d]
                libre = np.where((fila[1:-3] != 2) & (fila[2:-2] != 2) & (fila[3:-1] != 2))[0]
                if not len(libre) or not angosta < (b0 := libre[0] * paso) < 5.4:
                    continue
                b[i] = b0
                vuelve = np.where(fila[libre[0] + 1:] == 2)[0]
                if len(vuelve):
                    j[i] = b0 + (vuelve[0] + 1) * paso
            self.borde[lado], self.otra[lado] = b, j

    def pone(self, i, d, lado):
        q = d * (1 if lado == 'D' else -1)
        return self.x[i] + q * np.cos(self.h[i]), self.z[i] + q * np.sin(self.h[i])

    def suelo(self, i, d, lado):
        q = (np.asarray(d) * (1 if lado == 'D' else -1) + self.ancho) / self.paso
        k = np.clip(q.astype(int), 0, self.alto.shape[1] - 2)
        t = np.clip(q - k, 0, 1)
        return self.y[i] + self.alto[i, k] * (1 - t) + self.alto[i, k + 1] * t

    def lugar(self, x, z):
        """Metro y distancia al eje (derecha positiva) de cada punto. Lejos de la via, nan."""
        d, i = self.arbol.query(np.c_[x, z])
        dx, dz, c, s = x - self.x[i], z - self.z[i], np.cos(self.h[i]), np.sin(self.h[i])
        q, a = dx * c + dz * s, dx * s - dz * c
        return np.where((np.abs(a) < 3) & (d < 60), self.s[i] + a, np.nan), q, i


def tramos(s, valido, a, b, minimo=4):
    """Indices seguidos entre los metros a y b donde se cumple `valido`."""
    ok = valido & (s >= a) & (s <= b)
    corte = np.flatnonzero(np.diff(np.r_[False, ok, False].astype(int)))
    return [np.arange(p, q) for p, q in zip(corte[::2], corte[1::2]) if q - p >= minimo]


def suave(x, n=5):
    return uniform_filter1d(median_filter(x, n, mode='nearest'), n, mode='nearest')


# --- Piezas nuevas ----------------------------------------------------------
class Piezas:
    def __init__(self, hojas):
        self.capa = {n: (k, i) for k in 'abc' for i, n in enumerate(hojas[k])}
        self.caras, self.choques = {}, []

    def cara(self, q, uv, n, textura, tipo):
        """Cuadrilatero visto desde el lado al que apunta n."""
        q, uv, n = np.array(q, float), np.array(uv, float), np.array(n, float)
        g = np.cross(q[2] - q[0], q[3] - q[1])
        largo = np.linalg.norm(g)
        if largo < 1e-6:
            return
        g /= largo
        if g @ n < 0:
            q, uv, g = q[::-1], uv[::-1], -g
        c = q.mean(0)
        k, capa = self.capa[textura]
        cx, cz = int(np.floor(c[0] / 256)), int(np.floor(c[2] / 256))
        self.caras.setdefault((int(np.floor((cz + .5) * 256 / 1024)), tipo, k, cx, cz), []).append((q, uv - np.floor(uv.min(0)), g, capa))

    def cinta(self, A, B, u, va, vb, lado, textura, tipo):
        """Banda entre dos lineas de puntos. `lado` es hacia donde mira."""
        for i in range(len(A) - 1):
            v0, v1, w0, w1 = (np.broadcast_to(v, len(A))[j] for v in (va, vb) for j in (i, i + 1))
            self.cara([A[i], A[i + 1], B[i + 1], B[i]], [[u[i], v0], [u[i + 1], v1], [u[i + 1], w1], [u[i], w0]], np.broadcast_to(lado, A.shape)[i], textura, tipo)

    def caja(self, c, t, largo, ancho, y0, y1, textura='concreto', tipo='cerca'):
        t = np.array([t[0], 0, t[1]])
        n, up = np.array([-t[2], 0, t[0]]), np.array([0, 1., 0])
        m, e = np.array([c[0], (y0 + y1) / 2, c[1]]), [t * largo / 2, up * (y1 - y0) / 2, n * ancho / 2]
        for i in range(3):
            a, b = e[(i + 1) % 3], e[(i + 2) % 3]
            for s in (-1, 1):
                if i == 1 and s < 0:
                    continue
                la, lb = 2 * np.linalg.norm(a) / 4, 2 * np.linalg.norm(b) / 4
                self.cara([m + s * e[i] - a - b, m + s * e[i] + a - b, m + s * e[i] + a + b, m + s * e[i] - a + b],
                          [[0, 0], [la, 0], [la, lb], [0, lb]], s * e[i], textura, tipo)

    def choque(self, P, alto, clase):
        """Muro que toca el carro. clase: 0 concreto, 1 acero, 2 piedra."""
        salto = 1 if np.linalg.norm(P[1] - P[0]) > 3 else 2
        for a, b in zip(P[:-1:salto], P[salto::salto]):
            self.choques.append([a[0], a[2], b[0], b[2], min(a[1], b[1]) - .2, max(a[1], b[1]) + alto, clase, 0])

    def mallas(self):
        out = {}
        for (franja, tipo, k, _, _), caras in self.caras.items():
            p = np.vstack([c[0] for c in caras])
            f = np.arange(0, len(p), 4)[:, None] + np.array([[0, 1, 2, 0, 2, 3]])
            out.setdefault('z%d' % franja, []).append(dict(
                t=tipo, k=k, r=None, p=p, n=np.round(np.repeat([c[2] for c in caras], 4, 0) * 127).astype(int), uv=np.vstack([c[1] for c in caras]),
                l=np.repeat([c[3] for c in caras], 4), f=f.reshape(-1, 3)))
        return out


def alza(P, h):
    return P + np.array([0, 1., 0]) * np.reshape(h, (-1, 1))


def jersey(Z, P, n, s, textura='amarillo_negro'):
    perfil = [(.30, -.3), (.30, .08), (.15, .33), (.08, .82), (-.08, .82), (-.15, .33), (-.30, .08), (-.30, -.3)]
    v = [0, .1, .45, 1, 1, .45, .1, 0]
    for (x0, h0), (x1, h1), v0, v1 in zip(perfil, perfil[1:], v, v[1:]):
        fuera = n * (x0 + x1) + np.array([0, 1., 0]) * (.2 if x0 * x1 > 0 else 1)
        Z.cinta(alza(P + n * x0, h0), alza(P + n * x1, h1), s / 3, v0, v1, fuera, textura, 'medio')
    Z.choque(P, .82, 0)


def baranda(Z, P, n, s, textura='baranda_vieja'):
    """Lamina de dos ondas hacia la via (n) y postes cada 4 m."""
    H = [(0, .36), (.05, .44), (0, .52), (0, .6), (.05, .68), (0, .78)]
    for (x0, h0), (x1, h1) in zip(H, H[1:]):
        for lado in (1, -1):
            Z.cinta(alza(P + n * x0, h0), alza(P + n * x1, h1), s / 4, (h0 - .36) / .42, (h1 - .36) / .42, n * lado, textura, 'medio')
    metros = np.median(np.diff(s))
    for i in range(0, len(P) - 1, max(1, round(4 / metros))):
        t = P[i + 1] - P[i]
        t = t[[0, 2]] / np.hypot(t[0], t[2])
        c = P[i] - n[i] * .1
        Z.caja(c[[0, 2]], t, .1, .12, P[i][1] - .3, P[i][1] + .74, 'baranda_vieja')
    Z.choque(P, .78, 1)


def pasamanos(Z, P, n, s):
    """Baranda de concreto: postes cada 2 m y dos travesanos."""
    for y0, y1 in ((.32, .5), (.68, .9)):
        for lado in (1, -1):
            Z.cinta(alza(P + n * .06 * lado, y0), alza(P + n * .06 * lado, y1), s / 4, 0, (y1 - y0) / 4, n * lado, 'concreto', 'medio')
        Z.cinta(alza(P - n * .06, y1), alza(P + n * .06, y1), s / 4, 0, .03, [0, 1, 0], 'concreto', 'medio')
    for i in range(len(P) - 1):
        t = P[i + 1] - P[i]
        Z.caja(P[i][[0, 2]], t[[0, 2]] / np.hypot(t[0], t[2]), .2, .2, P[i][1] - .4, P[i][1] + .98)
    Z.choque(P, .9, 0)


def muro(Z, P, n, s, alto, textura, grueso=.2):
    largo, alto_tex = (16, 8) if textura.endswith('_tag') else (4, 4)
    for lado in (1, -1):
        base = P + n * grueso / 2 * lado
        Z.cinta(alza(base, -.4), alza(base, alto), lado * s / largo, -.4 / alto_tex, alto / alto_tex, n * lado, textura, 'medio')
    Z.cinta(alza(P - n * grueso / 2, alto), alza(P + n * grueso / 2, alto), s / 4, 0, grueso / 4, [0, 1, 0], 'concreto', 'medio')
    for e, o in ((0, -1), (-1, 1)):
        t = (P[1] - P[0]) if e == 0 else (P[-1] - P[-2])
        a, b = P[e] - n[e] * grueso / 2, P[e] + n[e] * grueso / 2
        u = np.array([0, 1., 0])
        Z.cara([a - u * .4, b - u * .4, b + u * alto, a + u * alto], [[0, 0], [.05, 0], [.05, alto / 4], [0, alto / 4]], t * o, 'concreto', 'medio')
    Z.choque(P, alto, 0 if textura != 'i_mampos' else 2)


# --- Trabajo ----------------------------------------------------------------
def principal(corte):
    texto = JS.read_text('utf8')
    hojas = json.loads(re.search(r'export const sheets=(\{.*\})\n', texto)[1])
    if 'prado' in hojas['a']:
        sys.exit('Los bordes ya estan puestos. Recupere primero public/circunvalar/pista/ y src/circunvalar/pista.js')
    viejas = len(hojas['a'])
    assert viejas % 16 and viejas + len(NUEVAS) <= 48
    hojas['a'] += NUEVAS
    A = {n: i for i, n in enumerate(hojas['a'])}
    c = json.loads(pathlib.Path(corte + '.json').read_text())
    b, o, V = pathlib.Path(corte + '.bin').read_bytes(), 0, {}
    for corta, nombre in via_de.items():
        filas = c['vias'][nombre]
        m = (len(filas), c['n'])
        alto = np.frombuffer(b, '<f4', m[0] * m[1], o).reshape(m).astype(float)
        tipo = np.frombuffer(b, 'u1', m[0] * m[1], o + 4 * m[0] * m[1]).reshape(m)
        o += 5 * m[0] * m[1]
        V[corta] = Via(filas, alto, tipo, c['ancho'], c['paso'])
    N = V['N']
    Z = Piezas(hojas)
    franjas = {'z%d' % i: lee(PISTA / ('z%d.bin' % i)) for i in range(5)}

    # Donde hay separador de verdad: las dos calzadas a la vista, con 1,5 a 9 m en medio.
    bi, ot = N.borde['I'], N.otra['I']
    hueco = ot - bi
    sep = np.isfinite(hueco) & (hueco > .8) & (hueco < 9)

    quitados = []

    def cada(f):
        """f(malla, metro N, lateral N, i N, metro S, lateral S, textura de cada triangulo, centro)."""
        for nombre, mallas in franjas.items():
            for m in mallas:
                if m['r'] or m['t'] not in ('suelo', 'medio', 'cerca'):
                    continue
                cen = m['p'][m['f']].mean(1)
                n, s = N.lugar(cen[:, 0], cen[:, 2]), V['S'].lugar(cen[:, 0], cen[:, 2])
                f(m, n, s, m['l'][m['f'][:, 0]], cen)

    def fuera(m, q, choca=True):
        if choca and q.any():
            t = m['p'][m['f'][q]]
            quitados.append(np.vstack([t.reshape(-1, 3), t.mean(1), (t + np.roll(t, 1, 1)).reshape(-1, 3) / 2]))
        m['f'], m['o'] = m['f'][~q], m['o'][~q]

    # La baranda del separador es una sola, sobre el borde de S: se pone de nuevo, seguida, donde habia alguna.
    S, habia = V['S'], np.zeros(len(V['S'].s), bool)
    de_mas = S.otra['I'] - S.borde['I']

    def entre(s, capa):
        S_, Q_, I_ = s
        with np.errstate(invalid='ignore'):
            return np.isfinite(S_) & (S_ > 5650) & (capa == A['baranda']) & (de_mas[I_] < 9) & (-Q_ > S.borde['I'][I_] - .5) & (-Q_ < S.otra['I'][I_] + .4)

    def busca(m, n, s, capa, cen):
        if m['k'] == 'a' and m['t'] == 'medio':
            habia[s[2][entre(s, capa)]] = True
    cada(busca)
    habia = np.convolve(habia, np.ones(7), 'same') > 0
    habia = np.convolve(~habia, np.ones(7), 'same') == 0   # cierra huecos de hasta 12 m
    for _, _, a, b_ in JERSEY + [CRUCE]:
        habia &= (S.s < a - 1) | (S.s > b_ + 1)

    medido = {}

    def limpia(m, n, s, capa, cen):
        lugares = dict(N=n, S=s)
        k = m['k']
        borra = np.zeros(len(capa), bool)
        (sn, qn, i_n), (ss, qs, i_s) = n, s
        # Lo que hay entre las calzadas, medido desde N.
        with np.errstate(invalid='ignore'):
            dentro = np.isfinite(sn) & sep[i_n] & (-qn > bi[i_n] - .25) & (-qn < ot[i_n] + .25)
            y_ras = cen[:, 1] - N.y[i_n]
        if k == 'a' and m['t'] == 'medio':
            for corta, lado, a, b_ in QUITA + [x[:4] for x in JERSEY] + [x[:4] for x in CAMBIA]:
                S_, Q_, I_ = lugares[corta]
                q = Q_ * (1 if lado == 'D' else -1)
                cambia = (corta, lado, a, b_) in [x[:4] for x in CAMBIA]
                borde, bien = V[corta].borde[lado], np.isfinite(V[corta].borde[lado])
                if cambia:   # aqui la baranda es la guia, aunque el borde no se haya medido
                    borde = np.interp(V[corta].s, V[corta].s[bien], borde[bien])
                e, otra = borde[I_], V[corta].otra[lado][I_]
                ancho = 5 if cambia else 2.6
                tope = np.where(np.isfinite(otra) & (not cambia), np.minimum((otra - e) * .5, ancho), ancho)
                if (corta, lado) == ('S', 'I'):   # el separador entero queda con una sola barrera
                    tope = np.where(np.isfinite(otra), otra - e + .3, 2.6)
                with np.errstate(invalid='ignore'):
                    esta = (capa == A['baranda']) & (S_ > a) & (S_ < b_) & (q > e - .5) & (q < e + tope) & (np.abs(cen[:, 1] - V[corta].y[I_]) < 6)
                for caso in CAMBIA:
                    if caso[:4] == (corta, lado, a, b_) and esta.any():
                        medido.setdefault(caso, []).append(np.c_[S_[esta], q[esta], cen[esta, 1]])
                borra |= esta
            borra |= entre(s, capa) & habia[i_s]
        for a, b_, _ in TALUD:
            z = dentro & (sn > a) & (sn < b_)
            suelo = (k == 'a') & (m['t'] == 'suelo') & ~np.isin(capa, [A[x] for x in hojas['a'] if x.startswith('asfalto')])
            muros = (m['t'] == 'medio') & (k == 'a') & np.isin(capa, [A[x] for x in ('concreto_muro', 'muro_graf', 'i_mampos', 'ladrillo', 'piedra', 'mural1', 'mural2')])
            losas = (k == 'b') & (m['t'] in ('suelo', 'medio')) & (capa == hojas['b'].index('concreto'))
            borra |= z & (suelo | muros | losas)
        # Los postes de las barandas que se fueron se quitan despues, con `quitados`.
        fuera(m, borra)

    cada(limpia)

    ido = cKDTree(np.vstack(quitados)[:, [0, 2]])
    vieja = np.vstack(quitados)

    def postes(m, n, s, capa, cen):
        if m['t'] != 'cerca' or m['k'] not in 'ab':
            return
        nombres = hojas[m['k']]
        poste = np.isin(capa, [i for i, x in enumerate(nombres) if x in ('concreto', 'amarillo_negro')])
        if poste.any():
            d, j = ido.query(cen[:, [0, 2]], distance_upper_bound=.42)
            cerca = np.isfinite(d)
            cerca[cerca] = np.abs(cen[cerca, 1] - vieja[j[cerca], 1]) < 1.6
            fuera(m, poste & cerca, False)
    cada(postes)

    # Cambios de textura.
    def retoca(m, n, s, capa, cen):
        if m['k'] != 'a':
            return
        (sn, qn, i_n), (ss, qs, i_s) = n, s
        nueva = capa.copy()
        en = (np.isfinite(sn) & (sn < 6230) & (np.abs(qn) < 24)) | (np.isfinite(ss) & (ss > 5650) & (np.abs(qs) < 16))
        with np.errstate(invalid='ignore'):
            dentro = np.isfinite(sn) & sep[i_n] & (-qn > bi[i_n] - .3) & (-qn < ot[i_n] + .3) & (sn > 60) & (sn < 6230)
            verde = np.isin(capa, [A[x] for x in ('pasto', 'bosque', 'tierra')]) & (m['t'] == 'suelo')
            nueva[verde & dentro] = A['prado']
            for corta, lado, a, b_, ancho, _ in PRADO:
                S_, Q_, I_ = n if corta == 'N' else s
                q = Q_ * (1 if lado == 'D' else -1)
                nueva[verde & (S_ > a) & (S_ < b_) & (q > 2) & (q < V[corta].borde[lado][I_] + ancho)] = A['prado']
            nueva[(capa == A['muro_graf']) & en] = A['muro_tag']
            nueva[(capa == A['mural2']) & en & (qn > 0) & (sn > 3390) & (sn < 3650)] = A['ladrillo_tag']
            nueva[(capa == A['muro_graf']) & en & (qn > 0) & (sn > 5050) & (sn < 5230)] = A['ladrillo_tag']
            nueva[(capa == A['baranda']) & (np.isfinite(ss) & (ss > 5650) & (-qs > 2) & (-qs < 9))] = A['baranda_vieja']
        q = nueva != capa
        if q.any():   # vertices propios, para no pintar a los vecinos
            f = m['f'][q]
            u, inv = np.unique(np.c_[f.ravel(), np.repeat(nueva[q], 3)], axis=0, return_inverse=True)
            base = len(m['p'])
            for campo in ('p', 'n', 'uv'):
                m[campo] = np.vstack([m[campo], m[campo][u[:, 0]]])
            m['l'] = np.r_[m['l'], u[:, 1]]
            m['f'][q] = inv.reshape(-1, 3) + base
    cada(retoca)

    # Taludes nuevos en el separador.
    for a, b_, murete in TALUD:
        for ii in tramos(N.s, sep, a, b_):
            s = N.s[ii]
            e, w = suave(bi[ii]) - .05, suave(hueco[ii]) + .1
            y0, y1 = suave(N.suelo(ii, e - .15, 'I'), 3), suave(N.suelo(ii, e + w + .2, 'I'), 3)
            # En las puntas, el murete sube hasta el nivel de arriba y empata con el muro que sigue.
            punta = np.clip(np.minimum(s - s[0], s[-1] - s) / 12, 0, 1)
            punta = punta * punta * (3 - 2 * punta)
            hay = [np.abs(N.suelo(np.array([ii[k] + p]), bi[ii[k]] + .9, 'I')[0] - y0[k]) > 1. if 0 <= ii[k] + p < len(N.s) else False for k, p in ((0, -3), (-1, 3))]
            mitad = np.arange(len(s)) < len(s) / 2
            punta = np.where(np.where(mitad, hay[0], hay[1]), punta, 1)
            total = np.maximum(y1 - y0, .15)
            h = np.minimum(np.maximum(total * (1 - punta) + max(murete, .14) * punta, .14), total)
            P = lambda d, y: np.c_[N.pone(ii, d, 'I')[0], y, N.pone(ii, d, 'I')[1]]
            hacia = P(e - 1, y0) - P(e, y0)
            piel = 'i_mampos' if murete else 'concreto'
            Z.cinta(P(e, y0 - .2), P(e, y0 + h), s / 4, -.05, h / 4, hacia, piel, 'medio')
            Z.cinta(P(e, y0 + h), P(e + .28, y0 + h), s / 4, 0, .07, [0, 1, 0], 'concreto', 'suelo')
            cortes = np.linspace(0, 1, 7)
            linea = [P(e + .28 + (w - .5) * t, y0 + h + (y1 + .06 - y0 - h) * (t * .55 + .45 * t * t * (3 - 2 * t))) for t in cortes]
            for k in range(6):
                Z.cinta(linea[k], linea[k + 1], s / 7, cortes[k] * w / 7, cortes[k + 1] * w / 7, [0, 1, 0], 'prado', 'suelo')
            Z.cinta(linea[-1], P(e + w, y1 + .06), s / 4, 0, .05, [0, 1, 0], 'concreto', 'suelo')
            Z.cinta(P(e + w, y1 - .1), P(e + w, y1 + .06), s / 4, 0, .04, -hacia, 'concreto', 'suelo')
            alto = h > .4
            for jj in tramos(s, alto, s[0], s[-1], 3):
                Z.choque(np.c_[P(e, y0)[jj][:, 0], (y0)[jj], P(e, y0)[jj][:, 2]], float(h[jj].max()), 2)

    def linea(corta, lado, a, b_, d):
        """Puntos sobre el suelo a d metros del borde, con la normal hacia la via."""
        v = V[corta]
        for ii in tramos(v.s, np.isfinite(v.borde[lado]), a, b_):
            q = suave(v.borde[lado][ii]) + d
            x, z = v.pone(ii, q, lado)
            P = np.c_[x, suave(v.suelo(ii, q, lado), 3), z]
            x, z = v.pone(ii, q - 1, lado)
            n = np.c_[x, P[:, 1], z] - P
            yield P, n / np.linalg.norm(n, axis=1)[:, None], v.s[ii]

    for corta, lado, a, b_ in JERSEY:
        for P, n, s in linea(corta, lado, a, b_, .42):
            jersey(Z, P, n, s)
    for corta, lado, a, b_, d in PONE:
        for P, n, s in linea(corta, lado, a, b_, d):
            baranda(Z, P, n, s)
    corte_ = np.flatnonzero(np.diff(np.r_[False, habia, False].astype(int)))
    for p, q in zip(corte_[::2], corte_[1::2]):
        if q - p > 5:
            for P, n, s in linea('S', 'I', S.s[p], S.s[q - 1], .42):
                baranda(Z, P[::2], n[::2], s[::2])
    for corta, lado, a, b_, d, alto, piel in MUROS:
        for P, n, s in linea(corta, lado, a, b_, d):
            muro(Z, P, n, s, alto, piel)
    for caso, puntos in medido.items():
        corta, lado, a, b_, estilo = caso
        v, p = V[corta], np.vstack(puntos)
        cubo = np.round(p[:, 0] / 2).astype(int)
        ii, q = [], []
        for i, s in enumerate(v.s):
            esta = p[cubo == round(s / 2)]
            if a <= s <= b_ and len(esta):
                ii.append(i)
                q.append(np.median(esta[:, 1]))
        ii, q = np.array(ii), np.array(q)
        for g in np.split(np.arange(len(ii)), np.flatnonzero(np.diff(ii) > 2) + 1):
            if len(g) < 4:
                continue
            x, z = v.pone(ii[g], suave(q[g]), lado)
            P = np.c_[x, v.suelo(ii[g], suave(q[g]), lado), z]
            x, z = v.pone(ii[g], suave(q[g]) - 1, lado)
            n = np.c_[x, P[:, 1], z] - P
            n /= np.linalg.norm(n, axis=1)[:, None]
            if estilo == 'concreto':
                pasamanos(Z, P, n, v.s[ii[g]])
            else:
                jersey(Z, P, n, v.s[ii[g]])

    cortes = json.loads(gzip.decompress(CORTES.read_bytes()))

    # --- Choques
    T = np.frombuffer(gzip.decompress((PISTA / 'choques.bin').read_bytes()), '<i4').reshape(8, -1).T.astype(float)
    Q = T.copy()
    Q[:, :6] /= 100
    Q[:, 4:6] += 2000
    recta = Q[:, 6] != 3
    pasa = np.ones(len(Q), bool)
    lejos = lambda x, z, y0, y1, r: (lambda d, j: ~np.isfinite(d) | (vieja[np.minimum(j, len(vieja) - 1), 1] < y0 - .6) | (vieja[np.minimum(j, len(vieja) - 1), 1] > y1 + .6))(*ido.query(np.c_[x, z], distance_upper_bound=r))
    libre = np.zeros(len(Q), bool)
    for t in (.08, .5, .92):
        libre |= lejos(Q[:, 0] + (Q[:, 2] - Q[:, 0]) * t, Q[:, 1] + (Q[:, 3] - Q[:, 1]) * t, Q[:, 4], Q[:, 5], .3)
    pasa[recta] = libre[recta]
    nuevos = np.array(Z.choques)
    nuevos[:, 4:6] -= 2000
    nuevos[:, :6] = np.round(nuevos[:, :6] * 100)
    print('choques quitados', (~pasa).sum(), 'nuevos', len(nuevos))
    cortes['choques'] = np.flatnonzero(np.isin(np.flatnonzero(pasa), cortes['choques'])).tolist()
    T = np.vstack([T[pasa], nuevos])
    (PISTA / 'choques.bin').write_bytes(gzip.compress(T.astype('<i4').T.tobytes(), 9, mtime=0))

    # --- Matas y arboles
    G = np.frombuffer(gzip.decompress((PISTA / 'arboles.bin').read_bytes()), '<i4').reshape(6, -1).T
    x, z, mata = G[:, 0] / 10, G[:, 1] / 10, G[:, 5] > 31
    azar = np.random.default_rng(92)
    (sn, qn, i_n), s_ = N.lugar(x, z), V['S'].lugar(x, z)
    with np.errstate(invalid='ignore'):
        dentro = np.isfinite(sn) & (sn > 60) & sep[i_n] & (-qn > bi[i_n] - .3) & (-qn < ot[i_n] + .3)
        pasa = ~(dentro & mata)
        for corta, lado, a, b_, ancho, queda in PRADO:
            S_, Q_, I_ = (sn, qn, i_n) if corta == 'N' else s_
            q = Q_ * (1 if lado == 'D' else -1)
            en = (S_ > a) & (S_ < b_) & (q > 2) & (q < V[corta].borde[lado][I_] + ancho)
            pasa &= ~(en & (mata | (azar.random(len(G)) > queda)))
        for corta, lado, a, b_, d, *_ in MUROS + PONE:   # nada encima de lo nuevo
            S_, Q_, I_ = (sn, qn, i_n) if corta == 'N' else s_
            q = Q_ * (1 if lado == 'D' else -1)
            pasa &= ~((S_ > a) & (S_ < b_) & (q > 2) & (q < V[corta].borde[lado][I_] + d + .8))
    hay, brotes = cKDTree(np.c_[x, z][pasa & ~mata]), []
    for a, b_, cada_ in HILERA:
        s = a + 5
        while s < b_:
            i = int(np.argmin(np.abs(N.s - s)))
            if sep[max(0, i - 2):i + 3].all() and hueco[i] > 3.3:
                d = bi[i] + hueco[i] * azar.uniform(.42, .58)
                px, pz = N.pone(i, d, 'I')
                if hay.query([px, pz])[0] > 5.5:
                    pino = azar.random() < .4
                    alto = azar.uniform(6.5, 11) if pino else azar.uniform(5, 8.5)
                    brotes.append([px * 10, pz * 10, (N.suelo(np.array([i]), d, 'I')[0] - 2000) * 20, alto * 20,
                                   alto * (azar.uniform(.45, .6) if pino else azar.uniform(.75, 1.05)) * 20, azar.integers(8, 12) if pino else azar.integers(0, 8)])
            s += cada_ * azar.uniform(.7, 1.35)
    print('matas fuera', (~pasa & mata).sum(), 'arboles fuera', (~pasa & ~mata).sum(), 'arboles nuevos', len(brotes))
    viejo = np.r_[np.flatnonzero(pasa), np.full(len(brotes), -1)]
    G = np.vstack([G[pasa], np.round(brotes).astype(int)])
    orden = np.lexsort((G[:, 0], G[:, 1] // 500))
    G = G[orden]
    cortes['arboles'] = np.flatnonzero(np.isin(viejo[orden], cortes['arboles'])).tolist()
    (PISTA / 'arboles.bin').write_bytes(gzip.compress(G.astype('<i4').T.tobytes(), 9, mtime=0))

    for nombre, mallas in Z.mallas().items():
        franjas[nombre] += mallas
        print(nombre, 'triangulos nuevos', sum(len(m['f']) for m in mallas))
    for nombre, mallas in franjas.items():
        antes, lista = dict((i, np.cumsum(v)) for i, v in cortes.get(nombre[1:], [])), []
        llenas = [(i, m) for i, m in enumerate(mallas) if len(m['f'])]   # guarda() salta las vacias
        for ahora, (i, m) in enumerate(llenas):
            if i in antes and 'o' in m:
                q = np.flatnonzero(np.isin(m['o'], antes[i]))
                if len(q):
                    lista.append([ahora, np.diff(q, prepend=0).tolist()])
        if nombre[1:] in cortes:
            cortes[nombre[1:]] = lista
        guarda(PISTA / (nombre + '.bin'), mallas)

    CORTES.write_bytes(gzip.compress(json.dumps(cortes, separators=(',', ':')).encode(), 9, mtime=0))

    # --- Texturas
    pagina, base = PISTA / ('a%d.webp' % (viejas // 16)), viejas // 16 * 16
    hoja = Image.open(pagina).convert('RGB')
    grande = Image.new('RGB', (4096, -(-(len(hojas['a']) - base) // 4) * 1024))
    grande.paste(hoja, (0, 0))

    def capa(n):
        i = A[n]
        im = Image.open(PISTA / ('a%d.webp' % (i // 16))).convert('RGB')
        x, y = i % 4 * 1024, i % 16 // 4 * 1024
        return im.crop((x, y, x + 1024, y + 1024))
    for n, im in dict(prado=tex.prado(), baranda_vieja=tex.baranda(capa('baranda')), muro_tag=tex.pintas(3, tex.concreto()),
                      ladrillo_tag=tex.pintas(8, tex.ladrillo(capa('ladrillo')))).items():
        i = A[n] - base
        grande.paste(im, (i % 4 * 1024, i // 4 * 1024))
    grande.save(pagina, quality=82, method=5)
    JS.write_text(texto.replace(re.search(r'export const sheets=\{.*\}\n', texto)[0], 'export const sheets=' + json.dumps(hojas, separators=(',', ':')) + '\n'), 'utf8')


if __name__ == '__main__':
    principal(sys.argv[1])
