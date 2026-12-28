"""The outer shape of the Twingo, phase 2, as a solid.

Measures: 3.433 m long, 1.630 wide, 1.423 high, 2.347 between the axles.
The profiles were measured on a four-view drawing, in pixels, and turned to
metres here. x is to the right of the driver, y up, nose at -z, with the origin
on the ground in the middle of the wheelbase.
"""
import numpy as np
from scipy.interpolate import RectBivariateSpline
from scipy.ndimage import gaussian_filter
from scipy.spatial import cKDTree
from malla import curve, distance, outline, smax, smin, step

BASE = 1.1735
RADIUS = .278


def Z(px):
    """Along the car, from the side view."""
    return (np.asarray(px) - 1088) * .0035135


def Y(py):
    """Height, from the side view."""
    return (552 - np.asarray(py)) * .003567


def ZT(px):
    """Along the car, from the plan view."""
    return -1.7525 + (np.asarray(px) - 565) * .003546


def XF(px):
    """Half width, from the front view."""
    return (281 - np.asarray(px)) * .00356


def XR(px):
    """Half width, from the rear view."""
    return (278 - np.asarray(px)) * .00356


# The end views are drawn to a slightly different height than the side view.
def YF(py):
    return Y(np.interp(py, [150, 274, 371, 413, 496], [155, 285, 385, 425, 486]))


def YR(py):
    return Y(np.interp(py, [676, 697, 798, 829, 895, 937, 1002], [155, 172, 280, 311, 375, 418, 478]))


def rows(f, g, pts):
    return [(float(f(a)), float(g(b))) for a, b in pts]


# Nose, bonnet and windscreen on the centre line, as z against height.
nose = curve(*[(y, z) for z, y in rows(Z, Y, [(611, 420), (608, 380), (612, 365), (620, 353), (630, 344), (640, 338), (660, 325),
                                             (680, 315), (700, 304), (720, 294.5), (740, 285), (760, 276), (800, 258), (850, 235.8),
                                             (900, 213.4), (950, 191), (990, 173), (1010, 164)])], soft=.022)
# How far each height falls back at the sides, against the shape in plan.
sweep = curve((.5, .1), (.6, .10), (.685, .11), (.756, .15), (.9, .172), (.952, .19), (1.0, .185), (1.113, .15), (1.256, .13), (1.352, .09), (1.5, .06), soft=.04)
plan = curve((0, 0), (.1, .008), (.2, .04), (.38, .15), (.49, .38), (.583, .7), (.657, 1), (.69, 1.25), (.72, 1.6), (.756, 2.1), (.8, 3.2), soft=.03)
roof = curve(*rows(Z, Y, [(960, 183), (1000, 168), (1040, 161), (1080, 157), (1120, 155.5), (1160, 155), (1240, 157), (1300, 160),
                          (1400, 165), (1440, 167.5), (1480, 171)]), soft=.05)
tail = curve(*[(y, z) for z, y in rows(Z, Y, [(1540, 420), (1541, 375), (1543, 345), (1540, 328), (1534, 308), (1530, 288), (1522, 266),
                                             (1500, 229), (1478, 194), (1464, 171), (1455, 156)])], soft=.02)
tailPlan = curve((0, 0), (.3, .003), (.45, .009), (.53, .02), (.6, .035), (.675, .06), (.712, .10), (.75, .19), (.8, .40), soft=.02)
flank = curve(*[(y, x) for x, y in rows(XF, YF, [(119, 168), (115, 170), (108, 184), (100, 200), (90, 224), (80, 249), (75, 268), (70, 283),
                                                (63, 300), (58, 318), (54, 335), (52, 350), (51, 370), (52, 390), (57, 410), (63, 432)])],
              (.30, .762), (.20, .735), soft=.035)
taper = curve((.1, 0), (.3, .002), (.9, .024), (1.25, .046), (1.6, .07), soft=.05)

bumperNose = curve(*[(y, z) for z, y in rows(Z, Y, [(606, 385), (600, 393), (593, 400), (590, 408), (590.5, 418), (595, 426), (600, 440),
                                                   (607, 453), (613, 465), (622, 477), (635, 486)])], soft=.013)
bumperPlan = curve((0, 0), (.15, .003), (.27, .010), (.40, .021), (.49, .038), (.62, .078), (.694, .128), (.749, .195), (.782, .266), (.805, .39), soft=.02)
bumperTail = curve(*[(y, z) for z, y in rows(Z, Y, [(1541, 372), (1546, 386), (1556, 396), (1561, 408), (1560, 420), (1553, 440), (1545, 455),
                                                   (1530, 470), (1512, 478)])], soft=.009)
bumperTailPlan = curve((0, 0), (.3, .008), (.5, .025), (.62, .046), (.712, .108), (.77, .24), (.805, .42), soft=.02)
# Top edge of each bumper across the car. The front one dips under the lamps.
shelf = curve(*rows(XF, YF, [(281, 371), (200, 371), (183, 372), (177, 377), (172, 386), (164, 392), (140, 394), (120, 392), (108, 387),
                             (101, 377), (96, 371.5), (85, 371), (60, 371)]), soft=.006)
shelfTail = curve((0, float(YR(907))), (.47, float(YR(907))), (.49, float(YR(904))), (.525, float(YR(895))), (.6, float(YR(895))), (.8, float(YR(895))))


def bumperEdge(p):
    """Height above the top edge of the bumpers, or below their ends."""
    x, y, z = abs(p[:, 0]), p[:, 1], p[:, 2]
    front = np.maximum(y - shelf(np.minimum(x, .8)), (y - .5957 + (z + 1.398) * .8) * .78)
    rear = np.maximum(y - shelfTail(np.minimum(x, .8)), (y - .631 - (z - 1.3246) * 1.05) * .69)
    return np.where(z < 0, front, rear)


def side(y, z):
    return flank(y) - taper(z) * step(.5, .95, y) - .010 * step(.7, 1.3, z)


lamp = outline(rows(XF, YF, [(106.5, 368), (107.5, 354), (112, 343), (120, 336), (130, 332), (140, 331), (150, 332), (160, 336), (168, 343), (172.5, 354), (174.5, 369),
                            (172, 379), (167, 385), (160, 387), (140, 388), (120, 387), (112, 383), (108, 377)]), .012)


def brow():
    """How far the front moves at each lamp, as (x, y) -> z. The side drawing
    shows a flat glass, almost upright, so the bonnet arches out over its top
    and runs back nearly level from there."""
    X, Y_ = np.arange(.10, .84, .005), np.arange(.44, 1.06, .005)
    x, y = np.meshgrid(X, Y_, indexing='ij')
    z = nose(y) + sweep(y) * plan(x)
    glass = -1.618 + .20 * (x - .5) + .17 * (y - .56)
    move = glass - z
    out = distance(lamp, x.ravel(), y.ravel(), .4).reshape(x.shape) > 0
    points = np.c_[x.ravel(), y.ravel(), z.ravel()]
    inside = np.where(~out.ravel())[0]
    flat = points[:, :2]
    d, near = cKDTree(flat[inside]).query(flat)
    # Averaged over a few neighbours, so no edge of the grid shows.
    _, few = cKDTree(flat[inside]).query(flat, k=12)
    d = d.reshape(x.shape)
    fade = .5 * step(.10, .014, d) + .5 * step(.26, .02, d)
    # The lid over the glass stands a little proud of it.
    lid = .020 * np.exp(-((d - .024) / .030) ** 2) * step(.60, .71, y)
    move = np.where(out, move.ravel()[inside][few].mean(1).reshape(x.shape) * fade - lid, move)
    return RectBivariateSpline(X, Y_, gaussian_filter(move, 1.2))


swell = brow()


def body(p):
    x, y, z = abs(p[:, 0]), p[:, 1], p[:, 2]
    s = flank.slope(y)
    fs = (x - side(y, z)) / np.sqrt(1 + s * s)
    w, g = sweep(y), plan(np.minimum(x, .83))
    c = np.clip(x, .1, .835), np.clip(y, .44, 1.055)
    zf = nose(y) + w * g + swell.ev(*c)
    ff = (zf - z) / np.sqrt(1 + (nose.slope(y) + sweep.slope(y) * g + swell.ev(*c, dy=1)) ** 2 + (w * plan.slope(np.minimum(x, .83)) + swell.ev(*c, dx=1)) ** 2)
    ft = (y - roof(z) + .073 * x * x) / np.sqrt(1 + roof.slope(z) ** 2 + (.146 * x) ** 2)
    zr = tail(y) - tailPlan(np.minimum(x, .83))
    fr = (z - zr) / np.sqrt(1 + tail.slope(y) ** 2 + tailPlan.slope(np.minimum(x, .83)) ** 2)
    low = .2 + .16 * step(1.3, 1.5, abs(z))
    f = smax(fs, ft, .085)
    f = smax(f, ff, .05)
    f = smax(f, fr, .045)
    return smax(f, low - y, .03)


def bumpers(p):
    x, y, z = abs(p[:, 0]), p[:, 1], p[:, 2]
    c = np.minimum(x, .83)
    s = flank.slope(y)
    fs = (x - side(y, z) - .004 * step(.9, 1.3, abs(z))) / np.sqrt(1 + s * s)
    ff = (bumperNose(y) + bumperPlan(c) - z) / np.sqrt(1 + bumperNose.slope(y) ** 2 + bumperPlan.slope(c) ** 2)
    fr = (z - bumperTail(y) + bumperTailPlan(c)) / np.sqrt(1 + bumperTail.slope(y) ** 2 + bumperTailPlan.slope(c) ** 2)
    end = np.where(z < 0, ff, fr)
    low = np.where(z < 0, .235, .264)
    f = smax(fs, end, .04)
    f = smax(f, low - y, .05)
    f = smax(f, bumperEdge(p), .016)
    return np.maximum(f, 1.0 - abs(z))


def skin(p):
    return smin(body(p), bumpers(p), .004)
