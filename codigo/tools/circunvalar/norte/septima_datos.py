"""Carrera Septima, de la Calle 92 a La Caro: ejes de OpenStreetMap y capas de IDECA (Catastro) a lo largo del corredor."""
import sys,os,io,contextlib,json,time,requests,numpy as np
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from concurrent.futures import ThreadPoolExecutor
from pyproj import Transformer
T=Transformer.from_crs(4326,9377,always_xy=True)
def ejes():
    with contextlib.redirect_stdout(io.StringIO()):import ruta as r
    # hacia el norte y hacia el sur, cada una por su calzada
    k=lambda w:w['tags'].get('name','') in('Avenida Carrera 7','Vía Bogotá - La Caro')
    for a in list(r.G):r.G[a]=[(b,l*(1 if k(r.W[w]) else 6),w) for b,l,w in r.G[a]]
    ok=[a for a in r.G if any(k(r.W[w]) for *_,w in r.G[a])]
    near=lambda la,lo:min(ok,key=lambda n:(r.N[n][0]-la)**2+(r.N[n][1]-lo)**2)
    S0,N0,N1,S1=near(4.6724,-74.0432),near(4.8594,-74.0290),near(4.8594,-74.0290),near(4.6722,-74.0435)
    o={}
    for nm,a,b in(('N',S0,N0),('S',N1,S1)):
        n,w=r.ruta(a,b);xy=np.array([T.transform(r.N[i][1],r.N[i][0]) for i in n]);o[nm]=dict(xy=xy.tolist(),w=w,n=n);s=0;last=None
        d=np.hypot(*np.diff(xy,axis=0).T)
        for i,q in enumerate(w):
            t=r.W[q]['tags'];c=(t.get('name'),t['highway'],t.get('lanes'),t.get('oneway'),t.get('bridge'),t.get('tunnel'),t.get('layer'))
            if c!=last:print(nm,round(s),c,[round(v,4) for v in r.N[n[i]][:2]]);last=c
            s+=d[i]
        print(nm,'largo',round(s))
    json.dump(o,open('ejes7.json','w'))
B='https://serviciosgis.catastrobogota.gov.co/arcgis/rest/services/'
CAPAS=dict(calzada=('Mapa_Referencia/Mapa_Referencia/MapServer/15',160),anden=('Mapa_Referencia/mapa_base_4686/MapServer/11',160),separador=('Mapa_Referencia/mapa_base_4686/MapServer/14',160),
  puente=('Mapa_Referencia/mapa_base_4686/MapServer/6',160),arbol=('Mapa_Referencia/mapa_base_4686/MapServer/5',160),construccion=('catastro/construccion/MapServer/0',420),parque=('Mapa_Referencia/mapa_base_4686/MapServer/17',300),lote=('Mapa_Referencia/mapa_base_4686/MapServer/19',90))
def capa(nm):
    ruta,m=CAPAS[nm];xy=np.array(json.load(open('ejes7.json'))['N']['xy']);R={};paso=250
    d=np.r_[0,np.cumsum(np.hypot(*np.diff(xy,axis=0).T))];cen=[(np.interp(s,d,xy[:,0]),np.interp(s,d,xy[:,1])) for s in np.arange(0,d[-1],paso)]
    def q(c):
        g=[c[0]-m-60,c[1]-paso/2-90,c[0]+m+60,c[1]+paso/2+90];o=[];k=0
        while True:
            for t in range(4):
                try:
                    j=requests.get(B+ruta+'/query',params=dict(f='json',where='1=1',geometry=','.join(map(str,g)),geometryType='esriGeometryEnvelope',inSR=9377,outSR=9377,outFields='*',returnGeometry='true',resultOffset=k,geometryPrecision=2),timeout=40).json()
                    if 'features' in j:break
                    print(nm,str(j)[:100])
                except Exception as e:print(nm,repr(e)[:80])
                time.sleep(2)
            else:return o
            o+=j['features'];k+=len(j['features'])
            if not j.get('exceededTransferLimit'):return o
    for l in ThreadPoolExecutor(3).map(q,cen):
        for f in l:R[f['attributes'].get('OBJECTID',f['attributes'].get('OBJECTID_1'))]=f
    json.dump(list(R.values()),open(f'i_{nm}.json','w'));print(nm,len(R))
if __name__=='__main__':
    ejes() if sys.argv[1]=='ejes' else [capa(c) for c in sys.argv[1:]]
