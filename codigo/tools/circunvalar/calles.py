"""Avenidas de la ciudad para el mapa 3D del menu (src/circunvalar/streets.js).

Uso: python3 tools/circunvalar/calles.py
Malla vial de Catastro Bogota (CC BY 4.0), clases arterial e intermedia. Las
coordenadas son las del juego: x crece al occidente, z al norte, en metros
desde la via frente al Parque Nacional.
"""
import base64
import json
import pathlib
import urllib.parse
import urllib.request

import numpy as np

URL = ('https://serviciosgis.catastrobogota.gov.co/arcgis/rest/services/'
       'Mapa_Referencia/Mapa_Referencia/MapServer/13/query')
ORIGEN = 4882287.25, 2069369.98
CAJA = '-74.1000,4.5700,-74.0200,4.7000'
PASO = 4      # metros por unidad guardada
FINO = 7      # desvio permitido al simplificar


def pide(clase, desde):
    datos = dict(f='json', geometry=CAJA, geometryType='esriGeometryEnvelope', inSR=4326, outSR=9377,
                 outFields='MVITCLA', where='MVITCLA=%d' % clase, resultOffset=desde, resultRecordCount=1000)
    return json.loads(urllib.request.urlopen(URL, urllib.parse.urlencode(datos).encode(), timeout=90).read())


def tramos(clase):
    salen, desde = [], 0
    while True:
        r = pide(clase, desde)
        for f in r['features']:
            for c in f['geometry']['paths']:
                p = np.array(c)[:, :2]
                salen.append(np.c_[ORIGEN[0] - p[:, 0], p[:, 1] - ORIGEN[1]])
        desde += len(r['features'])
        if not r.get('exceededTransferLimit') or not r['features']:
            return salen


def une(lineas):
    """Encadena los tramos que se tocan, para guardar menos puntas."""
    puntas, libres = {}, [list(map(tuple, q.round(1))) for q in lineas]
    clave = lambda p: (round(p[0] / 2), round(p[1] / 2))
    for i, q in enumerate(libres):
        for p in (q[0], q[-1]):
            puntas.setdefault(clave(p), []).append(i)
    usada, salen = set(), []
    for i, q in enumerate(libres):
        if i in usada:
            continue
        usada.add(i)
        for _ in range(2):
            while True:
                j = next((j for j in puntas[clave(q[-1])] if j not in usada), None)
                if j is None:
                    break
                usada.add(j)
                r = libres[j]
                q = q + (r if clave(r[0]) == clave(q[-1]) else r[::-1])[1:]
            q = q[::-1]
        salen.append(np.array(q))
    return salen


def simplifica(p):
    if len(p) < 3:
        return p
    d = p[-1] - p[0]
    n = np.hypot(*d)
    e = np.abs(d[0] * (p[:, 1] - p[0, 1]) - d[1] * (p[:, 0] - p[0, 0])) / n if n > 1 else np.hypot(*(p - p[0]).T)
    i = int(e.argmax())
    return np.r_[simplifica(p[:i + 1])[:-1], simplifica(p[i:])] if e[i] > FINO else p[[0, -1]]


def main():
    salen = {}
    for nombre, clase in (('main', 1), ('minor', 2)):
        datos, puntos = [], 0
        for q in une(tramos(clase)):
            if np.hypot(*np.diff(q, axis=0).T).sum() < 120:
                continue
            q = np.round(simplifica(q) / PASO).astype('<i2')
            datos += [np.array([len(q)], '<i2'), q.ravel()]
            puntos += len(q)
        salen[nombre] = base64.b64encode(np.concatenate(datos).tobytes()).decode()
        print(nombre, puntos, 'puntos', len(salen[nombre]), 'bytes')
    destino = pathlib.Path(__file__).parents[2] / 'src/circunvalar/streets.js'
    destino.write_text('// Escrito por tools/circunvalar/calles.py. Datos de Catastro Bogota (CC BY 4.0).\n'
                       '// Cada linea: numero de puntos y luego x, z en unidades de `unit` metros (Int16).\n'
                       'export const unit=%d\nexport const streets=%s\n' % (PASO, json.dumps(salen, separators=(',', ':'))))


main()
