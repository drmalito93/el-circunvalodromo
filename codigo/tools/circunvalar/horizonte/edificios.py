"""Edificios de cinco pisos o mas, de Catastro: ed.json"""
import requests,json,time
from concurrent.futures import ThreadPoolExecutor as TP
B='https://serviciosgis.catastrobogota.gov.co/arcgis/rest/services/catastro/construccion/MapServer/0/query'
def g(**k):
    for t in range(6):
        try:
            j=requests.post(B,data=dict(f='json',**k),timeout=90).json()
            if 'error' not in j:return j
            print(str(j)[:150])
        except Exception as e:print(repr(e)[:80])
        time.sleep(2)
W='CONNPISOS>=5'
ids=sorted(g(where=W,returnIdsOnly='true')['objectIds']);print(len(ids))
P=[ids[i:i+500] for i in range(0,len(ids),500)]
def f(p):
    j=g(where=W,objectIds=','.join(map(str,p)),outFields='OBJECTID,CONNPISOS,CONALTURA,LOTECODIGO,CONVOLADIZ',outSR=9377,geometryPrecision=1)
    return [(a['attributes'],a['geometry']['rings']) for a in j['features'] if a.get('geometry')]
R=sum(TP(6).map(f,P),[]);print(len(R));json.dump(R,open('ed.json','w'))
