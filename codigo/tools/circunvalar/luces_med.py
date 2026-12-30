"""Rehace las luces de noche de las fachadas medidas (f_med_*), para que caigan justo sobre sus ventanas.

Uso: python3 tools/circunvalar/luces_med.py        (va al final, despues de medidos.py y dorso.py; se puede repetir)
El dibujo de luces trae dos por dos repeticiones de la fachada: sus coordenadas son la mitad de las de la pared.
Quita las luces luz_med_* que haya y pone una por cada pared f_med_*, tres centimetros afuera.
"""
import numpy as np

from bordes import PISTA, Piezas, guarda, lee
from fachadas_fotos import edificios
from mundo import hojas, normales, une


def compacta(m, queda):
    """Deja solo los triangulos de `queda` con area, y los vertices que usan. A las luces nadie las senala por numero."""
    f = m['f']
    a, b, c = (m['p'][f[:, i]] for i in range(3))
    f = f[queda & (np.linalg.norm(np.cross(b - a, c - a), axis=1) > 1e-4)]
    v, g = np.unique(f, return_inverse=True)
    m['f'] = g.reshape(-1, 3)
    for x in ('p', 'n', 'uv', 'l'):
        m[x] = m[x][v]


def principal():
    P, F, I, N, nom, num = edificios()
    R = hojas()
    M, UV = {}, []
    for f, j, *_ in N:
        if f not in M:
            M[f] = lee(f)
        UV.append(M[f][j]['uv'])
    UV = np.vstack(UV)
    n, area = normales(P, F)
    L = lee(PISTA / 'luces.bin')
    med = [i for i, x in enumerate(R['l']) if x.startswith('luz_med_')]
    fuera = 0
    for m in L:
        k = np.isin(m['l'][m['f'][:, 0]], med)
        fuera += int(k.sum())
        compacta(m, ~k)
    W = Piezas(dict(R, a=R['l'], b=[], c=[]))
    pared = np.flatnonzero(np.char.startswith(nom.astype(str), 'f_med_') & (area > .02) & (np.abs(n[:, 1]) < .1))
    for t in pared:
        q = P[F[t]] + n[t] * .03
        # un triangulo es un cuadrilatero con una punta repetida
        W.cara(q[[0, 1, 2, 2]], (UV[F[t]] / 2)[[0, 1, 2, 2]], n[t], 'luz_med_' + str(nom[t])[6], L[0]['t'])
    extra = [dict(m, k='l') for x in W.mallas().values() for m in x]
    for m in extra:
        compacta(m, True)
    guarda(PISTA / 'luces.bin', une([m for m in L if len(m['f'])], extra))
    print('luces quitadas', fuera, 'puestas', len(pared))


if __name__ == '__main__':
    principal()
