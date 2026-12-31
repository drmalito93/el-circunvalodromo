# Una sola via por los puntos de paso de region.py
import sys,os,io,contextlib,json;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
with contextlib.redirect_stdout(io.StringIO()):import ruta as r
import numpy as np
from pyproj import Transformer
T=Transformer.from_crs(4326,9377,always_xy=True)
from region import R_
P=R_['paso'];Q=[r.near(*p) for p in P];N,W=[Q[0]],[]
if R_['autopista']:
    # calzada hacia el oriente: la primera ida va con el sentido de la via
    D={n for w in r.W.values() if w['tags']['highway']=='trunk' for n in w['nodes']}
    def tramo(p,q):
        c=sorted((n for n in r.G if n in D),key=lambda n:(r.N[n][0]-p[0])**2+(r.N[n][1]-p[1])**2)[:12]
        m=[]
        for n in c:
            try:a=r.ruta(n,q)
            except KeyError:continue
            m.append((sum(r.d(x,y) for x,y in zip(a[0],a[0][1:])),a))
        return min(m,key=lambda v:v[0])[1]
    N,W=tramo(P[0],Q[2]);Q=Q[2:]
# el sentido no importa: se quita oneway volviendo a armar el grafo en doble via
for a in list(r.G):
    for b,l,w in list(r.G[a]):r.G[b].append((a,l,w))
for a,b in zip(Q,Q[1:]):
    n,w=r.ruta(a,b);N+=n[1:];W+=w
s=0;last=None
for x,y,i in zip(N,N[1:],W):
    t=r.W[i]['tags'];k=(t.get('name'),t['highway'],t.get('bridge'),t.get('maxspeed'))
    if k!=last:print(round(s),k,r.N[x][:2],i);last=k
    s+=r.d(x,y)
print(round(s),len(N))
xy=np.array([T.transform(r.N[n][1],r.N[n][0]) for n in N])
d=np.hypot(*np.diff(xy,axis=0).T);print('largo',d.sum(),'nodos dup',(d<.1).sum(),'max paso',d.max())
u=np.diff(xy,axis=0)/d[:,None];g=np.degrees(np.arccos(np.clip((u[1:]*u[:-1]).sum(1),-1,1)))
cs=np.cumsum(d)
for i in np.where(g>50)[0]:print('giro',round(cs[i]),round(g[i]),r.N[N[i+1]][:2])
json.dump(dict(n=N,xy=xy.tolist(),w=W),open('eje0.json','w'))
b=sum('building' in e.get('tags',{}) for f in __import__('glob').glob('d/*.json') for e in json.load(open(f))['elements']);print('edificios osm',b)
