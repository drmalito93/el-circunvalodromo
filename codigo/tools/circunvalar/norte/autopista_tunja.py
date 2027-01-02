"""Pasa a este juego lo que Anabelle publico de la via Bogota - Tunja, entre Tocancipa y Sesquile (curva-ciega-piezas, roads/tunja).

   REGION=tocancipa python3 autopista_tunja.py .../curva-ciega-piezas/roads/tunja      despues de autopista_eje.py y de mlyf.py

Sus señales, postes y barreras (CC BY-SA 4.0, sacadas de fotos de Mapillary) vienen por kilometro y lado: aqui reciben su sitio con line.json.
Dentro de su tramo reemplazan en objetos.json a las nuestras de la misma clase; las barreras quedan en barreras.json. Las casas son las mismas de
Overture que baja ov.py, que ademas traen alto."""
import sys,os,json,shutil;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from scipy.spatial import cKDTree
from pyproj import Transformer
from region import E0,N0
D=sys.argv[1]+'/';T=Transformer.from_crs(4326,9377,always_xy=True);I=Transformer.from_crs(9377,4326,always_xy=True)
Z=np.load('o/eje.npz');a=Z['largos'][0];Q=dict(N=Z['q'][:a],S=Z['q'][a:]);H=dict(N=Z['h'][:a],S=Z['h'][a:]);W=dict(N=Z['w'][:a],S=Z['w'][a:]);K={k:cKDTree(v) for k,v in Q.items()}
L={}
for r in json.load(open(D+'line.json'))['rows']:L.setdefault(r[0],[]).append((r[2],r[5],r[6]))
NM=dict(toTunja='N',toBogota='S');KM={NM[k]:np.array(sorted(v)) for k,v in L.items()}
def metro(v,km):
    """el metro de nuestra calzada en ese kilometro suyo"""
    m=KM[v];return int(K[v].query([E0-np.interp(km,m[:,0],m[:,1]),np.interp(km,m[:,0],m[:,2])-N0])[1])
def punto(v,s,lat):h=H[v][s];return Q[v][s]+np.array([np.cos(h),np.sin(h)])*lat
km0,km1=KM['N'][0,0]+.05,KM['N'][-1,0];fin=[(v,metro(v,km0),metro(v,km1)) for v in 'NS']
if not os.path.exists('objetos_mly.json'):shutil.copy('objetos.json','objetos_mly.json')
ob=json.load(open('objetos_mly.json'));P=np.array([T.transform(*o['geometry']['coordinates']) for o in ob]);P=np.c_[E0-P[:,0],P[:,1]-N0]
d,i=K['N'].query(P);d2,j=K['S'].query(P);n0,n1=sorted(fin[0][1:]);s0,s1=sorted(fin[1][1:]);suyo=np.where(d<d2,(i>=n0)&(i<=n1),(j>=s0)&(j<=s1))
clase=lambda v:v in('object--support--utility-pole','object--street-light') or v.startswith(('warning','regulatory'))
quedan=[o for o,s in zip(ob,suyo) if not(s and clase(o['object_value']))]
VALE=dict(bendL='warning--curve-left',bendR='warning--curve-right',chevL='warning--chevron-left',chevR='warning--chevron-right',hump='warning--road-bump',noU='regulatory--no-u-turn',nopark='regulatory--no-parking',uneven='warning--uneven-road',walkers='warning--pedestrians-crossing',**{'v%d'%q:'regulatory--maximum-speed-limit-%d'%q for q in(20,30,40,50,80)})
nuevos=[];sin=0
def pone(v,s,lat,valor):e,n=punto(v,s,lat);x,y=I.transform(E0-e,n+N0);nuevos.append(dict(object_value=valor,geometry=dict(coordinates=[x,y]),aligned_direction=0))
for l,km,lado,k in json.load(open(D+'poles.json'))['rows']:
    v=NM[l];s=metro(v,km)
    if lado==1:pone(v,s,W[v][s]+4.5,'object--street-light' if k=='light' else 'object--support--utility-pole')
    elif lado==0 and v=='N':pone(v,s,-W[v][s]-4.5,'object--street-light' if k=='light' else 'object--support--utility-pole')
# la señal que los dos ven a su izquierda esta en el separador: es de la calzada que le queda mas cerca en las fotos
M_=np.array([s and o['object_value'].startswith(('warning','regulatory')) for o,s in zip(ob,suyo)]);km_=cKDTree(P[M_]);de=np.where(d<d2,'N','S')[M_]
S=json.load(open(D+'signs.json'))['rows'];der={v:np.array([metro(v,r[1]) for r in S if NM[r[0]]==v and r[2]==1]) for v in 'NS'}
for l,km,lado,k in S:
    v=NM[l];s=metro(v,km)
    if k not in VALE:sin+=1;continue
    if lado==1:pone(v,s,W[v][s]+2,VALE[k]);continue
    if v!='N':continue
    q=punto('N',s,-W['N'][s]-2);o=int(K['S'].query(q)[1])
    if len(der['S']) and np.abs(der['S']-o).min()<12:continue   # esa es la que va a la derecha de la otra calzada
    w=de[km_.query(q)[1]];t=s if w=='N' else o;pone(w,t,-W[w][t]-2,VALE[k])
json.dump(quedan+nuevos,open('objetos.json','w'))
B=[]
for l,k0,k1,lado,tipo,alto in json.load(open(D+'barriers.json'))['rows']:
    v=NM[l]
    if lado==1 or lado==0 and v=='N':x=sorted((metro(v,k0),metro(v,k1)));B.append([v,*x,1 if lado else -1,tipo,alto])
json.dump(B,open('barreras.json','w'));print('tramo de Anabelle',fin,'objetos nuestros',len(ob)-len(quedan),'por',len(nuevos),'suyos; sin dibujo',sin,'; barreras',len(B),sum(b[2]-b[1] for b in B),'m')
