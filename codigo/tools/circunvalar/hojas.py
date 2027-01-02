#!/usr/bin/env python3
"""Ramas de hojas de verdad para los árboles de la sabana.

Recorta hojas fotografiadas de Poly Haven (CC0) y arma con ellas la lámina
public/ground/hojas.webp: cuatro columnas (eucalipto, acacia, urapán, roble)
por dos filas. El color se guarda casi gris, porque cada árbol trae su
pigmento. Necesita opencv y pillow.

  hojas.py CARPETA   con NOMBRE_diff.png y NOMBRE_alpha.png de cada planta
"""
import sys, math, random
import numpy as np, cv2
from PIL import Image

N, UP = 512, 2
SRC = sys.argv[1]
OUT = __file__.rsplit('/tools/', 1)[0] + '/public/ground/hojas.webp'
# Brillo medio de cada columna: el mismo de las hojas dibujadas que reemplaza.
MEAN = [(134, 148, 140), (142, 149, 125), (129, 143, 117), (140, 143, 120)]
TAU = math.tau


def leaves(name, keep, turn=0):
    rgb = cv2.imread(f'{SRC}/{name}_diff.png')[..., ::-1]
    a = cv2.imread(f'{SRC}/{name}_alpha.png', -1)
    if a.dtype == np.uint16:
        a = (a >> 8).astype(np.uint8)
    if a.ndim == 3:
        a = a[..., 0]
    k, lab, st, _ = cv2.connectedComponentsWithStats((a > 100).astype(np.uint8))
    out = []
    for i in range(1, k):
        x, y, w, h, area = st[i]
        if not keep(x, y, w, h, area):
            continue
        box = np.s_[y:y + h, x:x + w]
        mask = (lab[box] == i)
        c = rgb[box].astype(np.float32)
        alpha = (a[box] * mask).astype(np.float32)
        t = turn(x, y) if callable(turn) else turn
        out.append((np.rot90(c, t).copy(), np.rot90(alpha, t).copy()))
    return out


def stamp(page, leaf, x, y, angle, length, light, squeeze=1):
    """Pone una hoja con el tallo en (x, y), hacia `angle`, sobre lo que ya hay."""
    c, a = leaf
    h, w = a.shape
    k = length * UP / h
    # Antes de reducir, suavizar: una hoja de 400 píxeles queda de 40.
    f = max(1, int(1 / k))
    c, a = [cv2.resize(v, (max(1, w // f), max(1, h // f)), interpolation=cv2.INTER_AREA) for v in (c * (a[..., None] > 0), a)]
    solid = cv2.resize((leaf[1] > 0).astype(np.float32), a.shape[::-1], interpolation=cv2.INTER_AREA)
    c = c / np.maximum(solid, .05)[..., None]
    h, w = a.shape
    k = length * UP / h
    s, o = math.sin(angle), math.cos(angle)
    m = np.float32([[o * k * squeeze, -s * k, 0], [s * k * squeeze, o * k, 0]])
    base = m[:, :2] @ np.float32([w / 2, h])
    # Solo el recuadro que toca la hoja.
    ends = m[:, :2] @ np.float32([[0, w, 0, w], [0, 0, h, h]]) + np.float32([[x * UP - base[0]], [y * UP - base[1]]])
    lo = np.maximum(0, np.floor(ends.min(1)).astype(int) - 2)
    hi = np.minimum(N * UP, np.ceil(ends.max(1)).astype(int) + 2)
    if (hi <= lo).any():
        return
    m[:, 2] = [x * UP - base[0] - lo[0], y * UP - base[1] - lo[1]]
    size = tuple(int(v) for v in hi - lo)
    page = page[lo[1]:hi[1], lo[0]:hi[0]]
    c = cv2.warpAffine(c, m, size, flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    a = cv2.warpAffine(a, m, size, flags=cv2.INTER_LINEAR)[..., None] / 255
    page[..., :3] = page[..., :3] * (1 - a) + c * light * a
    page[..., 3:] = np.maximum(page[..., 3:], a)


def twig(page, p, q, w):
    layer = np.zeros(page.shape[:2], np.uint8)
    cv2.line(layer, *[tuple(int(v * UP * 16) for v in t) for t in (p, q)], 255, max(1, round(w * UP)), cv2.LINE_AA, 4)
    a = layer[..., None] / 255
    page[..., :3] = page[..., :3] * (1 - a) + np.float32([62, 62, 34]) * a
    page[..., 3:] = np.maximum(page[..., 3:], a)


def spray(r, kind, kit):
    page = np.zeros((N * UP, N * UP, 4), np.float32)
    todo = []
    twigs = [11, 13, 12, 14][kind]
    for i in range(twigs):
        f = (i + r.random()) / twigs
        side = 1 if i % 2 else -1
        y, x = N * (.97 - .72 * f), N / 2 + (r.random() - .5) * 26
        reach = N * (.19 + .27 * math.sin(math.pi * min(1, .18 + .74 * f))) * (.6 + .55 * r.random())
        a = side * (1.25 - .95 * f) + (r.random() - .5) * .5
        u, v = x + math.sin(a) * reach, y - math.cos(a) * reach * .72
        twig(page, (N / 2 + (x - N / 2) * .3, min(N - 2, y + 18)), (x + (u - x) * .9, y + (v - y) * .9), 2.6)
        count = [24, 5, 7, 26][kind]
        for j in range(count):
            t = .12 + .88 * (j + r.random()) / count
            bx, by = [p + (q - p) * t + (r.random() - .5) * 12 for p, q in ((x, u), (y, v))]
            depth = r.random()
            todo.append((depth, bx, by, (.52 + .62 * depth + .2 * (1 - by / N)) * (1.2 if r.random() < .07 else 1), a))
    for depth, x, y, lum, a in sorted(todo):
        leaf = r.choice(kit)
        flip = 1 if r.random() < .5 else -1
        if kind == 0:
            stamp(page, leaf, x, y, math.pi + (r.random() - .5) * 1.15, 44 + 30 * r.random(), lum, .8 * flip)
        elif kind == 1:
            stamp(page, leaf, x, y, a + (r.random() - .5) * 2.1, 66 + 34 * r.random(), lum, flip)
        elif kind == 2:
            # Hoja de fresno: cinco a siete folíolos a lado y lado de un nervio.
            b, l = a + (r.random() - .5) * 2.2, 40 + 12 * r.random()
            tip = (x + math.sin(b) * l, y - math.cos(b) * l)
            twig(page, (x, y), tip, .9)
            for t in (.3, .62, .9):
                for s in (-1, 1):
                    stamp(page, r.choice(kit), x + math.sin(b) * l * t, y - math.cos(b) * l * t, b + s * 1.05, 25 * (1.08 - .2 * t), lum * (.95 + .1 * s), .9)
            stamp(page, leaf, *tip, b, 27, lum * 1.06, .9)
        else:
            stamp(page, leaf, x, y, a + (r.random() - .5) * 2.6, 25 + 13 * r.random(), lum, flip)
    page = cv2.resize(page, (N, N), interpolation=cv2.INTER_AREA)
    return page


def main():
    kits = [
        leaves('shrub_02', lambda x, y, w, h, n: n > 3000 and x > 180 and h > 2.2 * w),
        leaves('jacaranda_tree', lambda x, y, w, h, n: n > 20000, lambda x, y: 3 if y > 600 else 1),
        leaves('island_tree_01', lambda x, y, w, h, n: n > 20000),
        leaves('island_tree_01', lambda x, y, w, h, n: n > 20000),
    ]
    print([len(k) for k in kits])
    sheet = np.zeros((2 * N, 4 * N, 4), np.float32)
    for kind in range(4):
        r = random.Random(40417 + kind)
        both = [spray(r, kind, kits[kind]) for _ in range(2)]
        ink = np.concatenate([b[b[..., 3] > .5][:, :3] for b in both])
        grey = ink @ np.float32([.3, .6, .1])
        level = float(np.dot(MEAN[kind], [.3, .6, .1])) / grey.mean()
        print(kind, 'cubre', round(float(np.mean([(b[..., 3] > .5).mean() for b in both])), 3), 'contraste', round(float(grey.std() * level), 1))
        for row, b in enumerate(both):
            g = b[..., :3] @ np.float32([.3, .6, .1])
            tone = b[..., :3] * (np.float32(MEAN[kind]) / ink.mean(0))
            even = g[..., None] * level * np.float32(MEAN[kind]) / np.dot(MEAN[kind], [.3, .6, .1])
            b[..., :3] = .4 * tone + .6 * even
            b[:3] = b[-3:] = 0
            b[:, :3] = b[:, -3:] = 0
            # Color de hoja también donde no hay: los bordes lejanos no se oscurecen.
            hole = b[..., 3] < .35
            blur = cv2.GaussianBlur(b[..., :3] * ~hole[..., None], (0, 0), 9) / np.maximum(cv2.GaussianBlur((~hole).astype(np.float32), (0, 0), 9), .02)[..., None]
            b[..., :3] = np.where(hole[..., None], np.where(blur.sum(-1, keepdims=True) > 60, blur, np.float32(MEAN[kind])), b[..., :3])
            sheet[row * N:(row + 1) * N, kind * N:(kind + 1) * N] = b
    sheet[..., 3] *= 255
    Image.fromarray(np.clip(sheet, 0, 255).astype(np.uint8), 'RGBA').save(OUT, quality=50, alpha_quality=40, method=6, exact=True)
    print(OUT)


main()
