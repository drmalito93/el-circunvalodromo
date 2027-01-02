"""Las dos calzadas de la Autopista Norte entre La Caro y Sesquile, buscadas en OpenStreetMap siguiendo el sentido de cada via.
De Tocancipa a Sesquile (km 19,55 a 36,25) la linea es la que publico Anabelle en curva-ciega-piezas, roads/tunja/line.json (ODbL 1.0):
   python3 autopista_ruta.py .../curva-ciega-piezas/roads/tunja
OpenStreetMap solo pone ahi los carriles y los puentes.
Escribe ejes.json (N y S por separado, con carriles y puentes) y eje0.json (las dos seguidas, para los scripts de datos)."""
import json,glob,sys,collections,math,heapq,numpy as np
from pyproj import Transformer
N={};W={}
for f in glob.glob('d/*.json'):
    for e in json.load(open(f))['elements']:
        if e['type']=='node':N[e['id']]=(e['lat'],e['lon'])
        elif e['type']=='way' and 'highway' in e.get('tags',{}):W[e['id']]=e
d=lambda a,b:math.hypot((N[a][0]-N[b][0])*110574,(N[a][1]-N[b][1])*110900)
K=dict(trunk=1,primary=1.02,motorway=1,trunk_link=1.5,primary_link=1.5);G=collections.defaultdict(list)
for w in W.values():
    k=K.get(w['tags']['highway'])
    if not k:continue
    o=w['tags'].get('oneway')=='yes' or w['tags'].get('junction')=='roundabout'
    for a,b in zip(w['nodes'],w['nodes'][1:]):
        if a in N and b in N:
            G[a].append((b,d(a,b)*k,w['id']))
            if not o:G[b].append((a,d(a,b)*k,w['id']))
def cerca(p,n=14):return sorted(G,key=lambda q:(N[q][0]-p[0])**2+(N[q][1]-p[1])**2)[:n]
def ruta(S,E):
    m=None
    for s in S:
        D={s:0};P={};Q=[(0,s)];F=None
        while Q:
            c,u=heapq.heappop(Q)
            if u in E:F=u;break
            if c>D[u]:continue
            for v,l,w in G[u]:
                if c+l<D.get(v,1e18):D[v]=c+l;P[v]=(u,w);heapq.heappush(Q,(c+l,v))
        if F is None:continue
        R=[F];X=[]
        while R[-1]!=s:u,w=P[R[-1]];X.append(w);R.append(u)
        if m is None or D[F]<m[0]:m=(D[F],R[::-1],X[::-1])
    return m[1:]
CARO,FIN,SUR=(4.8606,-74.0272),(5.0559,-73.7967),4.8606
su=json.load(open(sys.argv[1]+'/line.json'));LINEA={k:np.array([r[5:7] for r in su['rows'] if r[0]==v]) for k,v in dict(N='toTunja',S='toBogota').items()}
T=Transformer.from_crs(4326,9377,always_xy=True);O={};xy=[];ws=[]
for nm,a,b in(('N',CARO,FIN),('S',FIN,(4.8567,-74.0267))):
    n,w=ruta(cerca(a,4 if nm=='N' else 8),set(cerca(b)))
    if nm=='S':   # hasta donde empieza la otra calzada
        k=next(i for i,q in enumerate(n) if N[q][0]<SUR);n,w=n[:k+1],w[:k]
    p=[list(T.transform(N[q][1],N[q][0])) for q in n];t=[W[i]['tags'] for i in w]
    ca,pu=[int(q.get('lanes',2)) for q in t],[q.get('bridge')=='yes' for q in t]
    # el tramo de Anabelle entra en el sitio del de OpenStreetMap
    l=LINEA[nm];z=np.array(p);u=z[1:]-z[:-1];L2=np.maximum((u**2).sum(1),1e-9)
    def tramo(e):t=np.clip(((e-z[:-1])*u).sum(1)/L2,0,1);d=np.hypot(*(z[:-1]+u*t[:,None]-e).T);k=int(d.argmin());return k,d[k]
    K=[tramo(e) for e in l];print('  su linea se aparta de OpenStreetMap',np.percentile([k[1] for k in K],[50,99,100]).round(2),'m')
    a=[q for q in range(len(z)) if q<=K[0][0]] if nm=='N' else [];b=[q for q in range(len(z)) if q>K[-1][0]] if nm=='S' else []
    p=[p[q] for q in a]+l.tolist()+[p[q] for q in b];c=a+[k[0] for k in K]+b;c=[min(q,len(ca)-1) for q in c];ca,pu=[ca[q] for q in c[:-1]],[pu[q] for q in c[:-1]]
    O[nm]=dict(xy=p,w=w,carriles=ca,puente=pu);xy+=p;ws+=w
    print(nm,len(n),round(sum(math.dist(x,y) for x,y in zip(p,p[1:]))),'m',N[n[0]],N[n[-1]],len(ca),len(p))
json.dump(O,open('ejes.json','w'));json.dump(dict(xy=xy,w=ws,n=[]),open('eje0.json','w'))
