"""Manzanas de Bogota (Catastro): manzanas.json"""
import requests,json,time
from concurrent.futures import ThreadPoolExecutor as TP
B='https://serviciosgis.catastrobogota.gov.co/arcgis/rest/services/Mapa_Referencia/Mapa_Referencia/MapServer/40/query'
def g(**k):
    for t in range(6):
        try:
            j=requests.post(B,data=dict(f='json',**k),timeout=90).json()
            if 'error' not in j:return j
            print(str(j)[:150])
        except Exception as e:print(repr(e)[:80])
        time.sleep(2)
q=g(where='1=1',returnIdsOnly='true');ids=sorted(q['objectIds']);P=[ids[i:i+1000] for i in range(0,len(ids),1000)]
def f(p):
    j=g(where=f"{q['objectIdFieldName']}>={p[0]} AND {q['objectIdFieldName']}<={p[-1]}",outFields='',outSR=9377,geometryPrecision=0,maxAllowableOffset=3)
    return [a['geometry']['rings'][0] for a in j['features'] if a.get('geometry')]
R=sum(TP(6).map(f,P),[]);json.dump(R,open('manzanas.json','w'));print(len(ids),len(R))
