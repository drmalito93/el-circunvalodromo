"""Las X amarillas que prohiben bloquear los cruces: un marco y una sola X de esquina a esquina, como se pintan en Bogota.

Uso, desde codigo/, despues de demarca.py y de norte/septima_muros.py:  python3 tools/circunvalar/equis.py
Quita las cuadriculas que habia en la avenida (celda 12 de pintura.webp) y pinta cada X al final de la malla 'pintura' de su sitio. Una sola vez:
repetido, las pintaria doble. Las esquinas se calcaron de la ortofoto 2025 de IDECA (CC BY 4.0) y, donde esa no sirve, de la de 2020: este y
norte en EPSG:9377. La foto no va en el juego.
"""
import collections

import numpy as np

import mundo
from bordes import guarda, lee

LISO = 'asfalto_lat'
ANCHO, PASO = .4, .8   # la raya, en metros, y cada cuanto se apoya en la calzada
MAPAS = {False: (4882287.25, 2069369.98), 'septima': (4885500, 2085000)}   # x = este del origen menos este; z = norte menos norte del origen
EQUIS = [   # esquinas, en orden alrededor
    ((4882316.5, 2066705.3), (4882329.5, 2066699.3), (4882321.9, 2066684.7), (4882309.7, 2066690.1)),   # Circunvalar N 1598
    ((4882199.4, 2066760.5), (4882208.5, 2066756.1), (4882204.1, 2066747.6), (4882196.2, 2066753.0)),   # N 1728
    ((4882194.9, 2066750.3), (4882203.5, 2066746.2), (4882201.1, 2066741.1), (4882192.7, 2066745.0)),   # N 1728
    ((4882468.5, 2070333.1), (4882475.0, 2070332.7), (4882473.9, 2070322.9), (4882467.6, 2070323.7)),   # N 6480
    ((4882482.3, 2070332.5), (4882491.8, 2070331.5), (4882491.1, 2070322.4), (4882481.3, 2070323.2)),   # N 6480
    ((4882798.2, 2071132.4), (4882810.8, 2071129.9), (4882809.3, 2071123.9), (4882796.8, 2071126.8)),   # N 7450
    ((4882796.3, 2071124.7), (4882809.2, 2071122.1), (4882810.6, 2071115.5), (4882794.8, 2071119.0)),   # N 7450
    ((4883468.0, 2071776.0), (4883474.7, 2071774.0), (4883464.7, 2071754.0), (4883458.4, 2071755.4)),   # N 8596
    ((4883481.9, 2071781.1), (4883487.8, 2071779.3), (4883477.0, 2071751.1), (4883469.4, 2071752.9)),   # N 8596
    ((4883618.0, 2072434.7), (4883623.2, 2072431.6), (4883615.7, 2072413.5), (4883609.8, 2072416.5)),   # N 9640
    ((4883625.7, 2072426.4), (4883631.1, 2072423.4), (4883623.5, 2072407.5), (4883618.1, 2072410.4)),   # N 9640
    ((4883701.6, 2072598.0), (4883716.1, 2072590.6), (4883713.0, 2072584.9), (4883699.0, 2072591.9)),   # N 9832
    ((4883900.8, 2073241.0), (4883908.5, 2073240.7), (4883907.9, 2073213.2), (4883901.9, 2073213.3)),   # N 10510
    ((4883911.2, 2073240.8), (4883917.7, 2073240.9), (4883916.5, 2073212.7), (4883910.1, 2073213.0)),   # N 10510
    ((4883976.9, 2073528.2), (4883981.1, 2073525.2), (4883962.5, 2073506.2), (4883956.8, 2073509.4)),   # N 10808
    ((4883980.6, 2073522.2), (4883983.7, 2073518.5), (4883967.4, 2073501.9), (4883964.1, 2073504.8)),   # N 10808
    ((4884284.5, 2074283.2), (4884292.4, 2074279.5), (4884282.2, 2074259.9), (4884274.2, 2074263.9)),   # Septima, Calle 92 (tambien al final de la Circunvalar)
    ((4884512.2, 2074617.4), (4884515.8, 2074612.6), (4884497.2, 2074598.8), (4884493.3, 2074603.8)),   # Septima, SEN 272
    ((4884516.0, 2074605.4), (4884523.8, 2074595.0), (4884507.2, 2074582.7), (4884499.3, 2074593.2)),   # Septima, SEN 272
    ((4885164.3, 2075804.4), (4885181.4, 2075796.9), (4885170.6, 2075771.2), (4885156.4, 2075788.1)),   # Septima, SEN 1665
    ((4885183.8, 2075795.8), (4885198.7, 2075789.2), (4885192.0, 2075772.1), (4885171.8, 2075771.0)),   # Septima, SEN 1665
    ((4885253.7, 2076097.1), (4885283.8, 2076091.4), (4885280.0, 2076073.8), (4885247.1, 2076078.9)),   # Septima, SEN 1975
    ((4885236.9, 2076080.9), (4885267.5, 2076074.7), (4885264.6, 2076059.1), (4885235.4, 2076064.6)),   # Septima, SEN 1975
    ((4885332.5, 2076420.2), (4885349.6, 2076413.7), (4885344.7, 2076397.8), (4885327.8, 2076403.7)),   # Septima, SEN 2310
    ((4885352.7, 2076419.2), (4885370.0, 2076415.1), (4885364.7, 2076398.4), (4885347.4, 2076402.9)),   # Septima, SEN 2310
    ((4885439.5, 2076743.5), (4885451.8, 2076736.2), (4885445.2, 2076716.1), (4885433.0, 2076726.3)),   # Septima, SEN 2645
    ((4885455.2, 2076735.3), (4885462.6, 2076730.8), (4885458.6, 2076719.2), (4885447.9, 2076716.5)),   # Septima, SEN 2645
    ((4885582.5, 2076995.4), (4885589.0, 2076985.8), (4885577.9, 2076969.5), (4885569.9, 2076974.2)),   # Septima, SEN 2925
    ((4885597.9, 2076982.4), (4885606.3, 2076978.8), (4885597.5, 2076966.2), (4885585.4, 2076969.5)),   # Septima, SEN 2925
    ((4885949.4, 2077679.7), (4885959.5, 2077674.9), (4885960.9, 2077658.9), (4885952.4, 2077649.9)),   # Septima, SEN 3765
    ((4885964.0, 2077676.6), (4885979.9, 2077676.8), (4885981.2, 2077658.7), (4885964.9, 2077658.1)),   # Septima, SEN 3765
    ((4885884.0, 2078743.4), (4885892.3, 2078747.3), (4885903.0, 2078704.8), (4885893.6, 2078703.1)),   # Septima, SEN 4830
    ((4885904.0, 2078745.3), (4885913.8, 2078746.2), (4885917.5, 2078730.4), (4885908.5, 2078728.6)),   # Septima, SEN 4830
    ((4885933.8, 2079239.1), (4885943.4, 2079239.5), (4885943.9, 2079203.0), (4885935.0, 2079202.9)),   # Septima, SEN 5340
    ((4885949.7, 2079235.2), (4885961.6, 2079237.2), (4885962.7, 2079216.8), (4885950.8, 2079214.9)),   # Septima, SEN 5340
    ((4886227.3, 2079954.9), (4886235.1, 2079953.9), (4886234.3, 2079932.7), (4886225.3, 2079933.1)),   # Septima, SEN 6145
    ((4886248.4, 2079961.5), (4886257.0, 2079960.7), (4886254.5, 2079939.6), (4886246.2, 2079940.1)),   # Septima, SEN 6145
    ((4886537.5, 2081517.6), (4886545.5, 2081513.3), (4886538.9, 2081505.2), (4886527.1, 2081509.1)),   # Septima, SEN 7812
]
# Restos de una cebra que asomaban al lado de la X de SEN 2925
LIMPIA = [((4885606.3, 2076978.8), (4885609.4, 2076978), (4885600.6, 2076965.4), (4885597.5, 2076966.2))]


def rayas(q):
    """El marco por dentro de las esquinas y las dos diagonales."""
    q = np.array(q, float)
    c = q.mean(0)
    for a, b in zip(q, np.roll(q, -1, 0)):
        u = (b - a) / np.linalg.norm(b - a)
        n = np.array([-u[1], u[0]])
        n *= np.sign((c - a) @ n)
        yield a + n * ANCHO / 2, b + n * ANCHO / 2, u, n
    for a, b in ((q[0], q[2]), (q[1], q[3])):
        u = (b - a) / np.linalg.norm(b - a)
        yield a + u * ANCHO, b - u * ANCHO, u, np.array([-u[1], u[0]])


def dentro(c, formas):
    si = np.zeros(len(c), bool)
    for q in formas:
        lados = np.stack([(b - a)[0] * (c - a)[:, 1] - (b - a)[1] * (c - a)[:, 0] for a, b in zip(q, np.roll(q, -1, 0))])
        si |= (lados > 0).all(0) | (lados < 0).all(0)
    return si


def pinta(mapa, azar):
    R, (e0, n0), cuenta = mundo.hojas(True), MAPAS[mapa], collections.Counter()
    P, F, _, I, nombres = mundo.carga(mapa, ('suelo',))
    sitios = np.array([np.mean(q, 0) for q in EQUIS])
    sitios = np.c_[e0 - sitios[:, 0], sitios[:, 1] - n0]
    c = P[F[:, 0]][:, [0, 2]]
    cerca = (np.linalg.norm(c[:, None] - sitios, axis=2) < 60).any(1)
    F, I = F[cerca], I[cerca]
    if not len(F):
        return cuenta
    piso = mundo.Escena(P, F)
    piel = np.array([str(R[nombres[a][3]][k]) if nombres[a][3] in R else 'foto' for a, _, k in I])
    calzada = np.char.startswith(piel, 'asfalto') | np.char.startswith(piel, 'losa')
    nuevas = collections.defaultdict(list)

    def en_calzada(r):
        f, _ = piso.rayo(np.c_[r[:, 0] + .002, np.full(len(r), P[F, 1].max() + 5), r[:, 1] + .003], np.tile([0, -1., 0], (len(r), 1)))
        return (f >= 0) & calzada[np.maximum(f, 0)]
    for q in EQUIS:
        q = np.c_[e0 - np.array(q)[:, 0], np.array(q)[:, 1] - n0]
        # Si en el juego la calzada es mas angosta, la esquina se corre hacia su vecina hasta quedar en el asfalto.
        lados = np.linalg.norm(q - np.roll(q, -1, 0), axis=1)
        otra = [1, 0, 3, 2] if lados[0] + lados[2] < lados[1] + lados[3] else [3, 2, 1, 0]
        q0 = q.copy()
        for i, j in enumerate(otra):
            w = np.linspace(0, .5, 40)[:, None]
            r = q0[i] * (1 - w) + q0[j] * w
            hay = en_calzada(r)
            if not hay[0] and hay.any():
                q[i] = r[min(hay.argmax() + 1, len(r) - 1)]
                cuenta['esquinas corridas'] += 1
        # Y si el borde de la calzada es curvo, el lado largo se corre entero, hasta 2,5 m.
        for i, j in ((0, 1), (1, 2), (2, 3), (3, 0)):
            if otra[i] == j:
                continue
            a, b = q[i].copy(), q[j].copy()
            for corre in np.arange(0, 2.6, .25):
                A, B = (p + corre * (q[k] - p) / np.linalg.norm(q[k] - p) for p, k in ((a, otra[i]), (b, otra[j])))
                if en_calzada(A + np.linspace(.02, .98, 40)[:, None] * (B - A)).all():
                    q[i], q[j] = A, B
                    cuenta['lados corridos'] += corre > 0
                    break
        hechas, total, V, U, T = 0, 0, [], [], []
        for a, b, u, n in rayas(q):
            largo = np.linalg.norm(b - a)
            m = max(2, int(np.ceil(largo / PASO)) + 1)
            s = np.linspace(0, largo, m)
            G = a + s[:, None, None] * u + np.array([-.5, .5])[:, None] * ANCHO * n
            x, z = G.reshape(-1, 2).T
            f, t = piso.rayo(np.c_[x + .002, np.full(len(x), P[F, 1].max() + 5), z + .003], np.tile([0, -1., 0], (len(x), 1)))
            y = (P[F, 1].max() + 5 - t).reshape(m, 2)
            bien = ((f >= 0) & calzada[np.maximum(f, 0)]).reshape(m, 2).all(1)
            ok = bien[:-1] & bien[1:]
            hechas, total = hechas + ok.sum(), total + len(ok)
            o = azar.uniform(0, .5, 2)
            w = (o[0] + s / 4) % 1.9
            w = np.where(w > .95, 1.9 - w, w) + .025   # va y vuelve dentro de la celda amarilla (la 11)
            uv = np.stack([np.stack([w, w], 1), np.tile([o[1] + .1, o[1] + .2], (m, 1))], -1)
            k = sum(map(len, V))
            V.append(np.stack([G[..., 0], y + .02, G[..., 1]], -1).reshape(-1, 3))
            U.append((uv.reshape(-1, 2) + [3, 2]) / 4)
            i = np.flatnonzero(ok) * 2 + k
            T.append(np.vstack([np.c_[i, i + 1, i + 3], np.c_[i, i + 3, i + 2]]))
        if hechas < total * .97 and hechas > total * .3:
            print('incompleta', mapa, np.round([e0 - q[:, 0].mean(), q[:, 1].mean() + n0], 1), hechas, total)
        if hechas < total * .6:
            continue
        V, U, T = np.vstack(V), np.vstack(U), np.vstack(T)
        a, b, c = V[T].transpose(1, 0, 2)
        atras = np.cross(b - a, c - a)[:, 1] < 0
        T[atras] = T[atras][:, ::-1]
        nuevas[archivo(mapa, V.mean(0))].append((V, U, T))
        cuenta['equis'] += 1
        cuenta['tramos fuera de la calzada'] += int(total - hechas)
    formas = []
    for q in EQUIS + LIMPIA:
        formas.append(np.c_[e0 - np.array(q)[:, 0], np.array(q)[:, 1] - n0])
    for ruta in mundo.archivos(mapa):
        mallas, toca = lee(ruta), False
        for m in mallas:
            # La linea punteada de la avenida viene en el dibujo del asfalto: debajo de la X va el asfalto liso.
            if not mapa and m['t'] == 'suelo' and m['k'] == 'a':
                k = np.flatnonzero(np.isin(m['l'][m['f'][:, 0]], [R['a'].index('asfalto_dual')]))
                k = k[dentro(m['p'][m['f'][k]].mean(1)[:, [0, 2]], formas)] if len(k) else k
                if len(k):
                    v = m['f'][k].ravel()
                    m['f'][k] = np.arange(len(v)).reshape(-1, 3) + len(m['p'])
                    m['p'], m['uv'], m['n'], m['l'] = np.vstack([m['p'], m['p'][v]]), np.vstack([m['uv'], m['uv'][v]]), np.vstack([m['n'], m['n'][v]]), np.r_[m['l'], np.full(len(v), R['a'].index(LISO), m['l'].dtype)]
                    cuenta['asfalto liso'], toca = cuenta['asfalto liso'] + len(k), True
            # Dentro de la X no van las lineas de los carriles ni las cebras.
            if m['k'] == 'pintura' and not mapa or m['t'] == 'marca' and m['k'] in ('a', 'b'):
                c = m['p'][m['f']].mean(1)[:, [0, 2]]
                sobra = dentro(c, formas)
                sobra &= m['f'][:, 0] != m['f'][:, 1]
                if m['t'] == 'marca':   # las otras marcas son remiendos del asfalto
                    sobra &= np.array([n == 'pal_ext' for n in R[m['k']]])[m['l'][m['f'][:, 0]]]
                if sobra.any():
                    m['f'][sobra] = m['f'][sobra][:, :1]
                    cuenta['lineas dentro'], toca = cuenta['lineas dentro'] + int(sobra.sum()), True
            if m['k'] != 'pintura' or mapa:
                continue
            celda = np.floor(m['uv'][m['f']].mean(1) * 4).astype(int)
            vieja = (celda == [0, 3]).all(1) & (m['f'][:, 0] != m['f'][:, 1])
            if vieja.any():
                m['f'][vieja] = m['f'][vieja][:, :1]
                cuenta['cuadriculas viejas'], toca = cuenta['cuadriculas viejas'] + int(vieja.sum()), True
        for V, U, T in nuevas.get(ruta.name, []):
            L = [m for m in mallas if m['k'] == 'pintura' and np.abs((m['p'].min(0) + m['p'].max(0)) / 2 - V.mean(0))[[0, 2]].max() < 260]
            nn = np.tile([0, 127, 0], (len(V), 1))
            if L:
                m = min(L, key=lambda m: np.abs((m['p'].min(0) + m['p'].max(0)) / 2 - V.mean(0)).max())
                m['f'] = np.vstack([m['f'], T + len(m['p'])])
                m['p'], m['uv'], m['n'], m['l'] = np.vstack([m['p'], V]), np.vstack([m['uv'], U]), np.vstack([m['n'], nn]), np.r_[m['l'], np.zeros(len(V), m['l'].dtype)]
            else:
                mallas.append(dict(t='cerca', k='pintura', r=None, p=V, n=nn, uv=U, l=np.zeros(len(V), int), f=T))
            toca = True
        if toca:
            guarda(ruta, mallas)
    return cuenta


def archivo(mapa, c):
    if mapa:
        return 'z-%d_%d.bin' % (np.floor(c[0] / 1024), np.floor(c[2] / 1024))
    return 'z%d.bin' % np.floor((np.floor(c[2] / 256) + .5) * 256 / 1024)


if __name__ == '__main__':
    for mapa in MAPAS:
        print(mapa or 'avenida', dict(pinta(mapa, np.random.default_rng(12))))
