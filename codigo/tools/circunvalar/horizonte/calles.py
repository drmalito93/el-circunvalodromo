"""Malla vial de Bogota con su clase: calles.json"""
import requests,json,time,collections
from concurrent.futures import ThreadPoolExecutor as TP
B='https://serviciosgis.catastrobogota.gov.co/arcgis/rest/services/Mapa_Referencia/Mapa_Referencia/MapServer/13/query'
def g(**k):
    for t in range(6):
        try:
            j=requests.post(B,data=dict(f='json',**k),timeout=90).json()
            if 'error' not in j:return j
            print(str(j)[:150])
        except Exception as e:print(repr(e)[:80])
        time.sleep(2)
ids=sorted(g(where='1=1',returnIdsOnly='true')['objectIds']);P=[ids[i:i+1000] for i in range(0,len(ids),1000)]
def f(p):
    j=g(where=f'OBJECTID>={p[0]} AND OBJECTID<={p[-1]}',outFields='MVITCLA',outSR=9377,geometryPrecision=0,maxAllowableOffset=3)
    if j.get('exceededTransferLimit'):print('corto')
    return [(a['attributes']['MVITCLA'],q) for a in j['features'] if a.get('geometry') for q in a['geometry']['paths']]
R=sum(TP(6).map(f,P),[]);json.dump(R,open('calles.json','w'));print(len(R),collections.Counter(a for a,_ in R))
import numpy as np
L=collections.Counter()
for c,q in R:L[c]+=np.hypot(*np.diff(np.array(q),axis=0).T).sum()/1000
print(dict(L))
