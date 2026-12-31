# Eje, perfil y terreno. Coordenadas de juego: x=E0-E, z=N-N0
import json,glob,numpy as np
from scipy.ndimage import gaussian_filter as G,gaussian_filter1d as g1,map_coordinates,distance_transform_edt as edt,binary_dilation,binary_opening,label,minimum_filter
from scipy.interpolate import PchipInterpolator
from scipy.spatial import cKDTree
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from region import R_,E0,N0,NOMBRE
bx0,by0,bx1,by1=json.load(open('caja.json'))
e=json.load(open('eje0.json'));W={};N={}
for f in glob.glob('d/*.json'):
    for o in json.load(open(f))['elements']:
        if o['type']=='way':W[o['id']]=o
        elif o['type']=='node':N[o['id']]=o
from pyproj import Transformer
T=Transformer.from_crs(4326,9377,always_xy=True)
def xz(ids):
    a=[N[i] for i in ids if i in N]
    E,Nn=T.transform([n['lon'] for n in a],[n['lat'] for n in a])
    return np.c_[E0-np.array(E),np.array(Nn)-N0]
def eje():
    q=np.array(e['xy']);q=np.c_[E0-q[:,0],q[:,1]-N0]
    if NOMBRE!='yerbabuena':   # sigue mas alla del Alto de la Cuchilla
        w=W[437330286]['nodes'];i=w.index(e['n'][-1]);d=1 if e['n'][-2]==w[i-1] else -1
        q=np.vstack([q,xz(w[i+d:(i+60 if d>0 else None):d][:60])])
    k=np.r_[True,np.hypot(*np.diff(q,axis=0).T)>.5];q=q[k]
    def metro(q):
        d=np.r_[0,np.cumsum(np.hypot(*np.diff(q,axis=0).T))];n=int(d[-1]);s=np.arange(n+1)
        return np.c_[np.interp(s,d,q[:,0]),np.interp(s,d,q[:,1])]
    d=np.r_[0,np.cumsum(np.hypot(*np.diff(q,axis=0).T))]
    q=metro(PchipInterpolator(d,q)(np.linspace(0,d[-1],int(d[-1]*3))))
    q=metro(np.c_[g1(q[:,0],7,mode='nearest'),g1(q[:,1],7,mode='nearest')])
    # curvas muy cerradas de las esquinas del pueblo y de los nudos: mas suaves
    for _ in range(12):
        u=np.gradient(q,axis=0);h=np.unwrap(np.arctan2(u[:,0],-u[:,1]));c=np.abs(np.gradient(h))
        m=np.clip((c-1/14)*60,0,1);m=g1(np.array(m),6)*3;m=np.clip(m,0,1)[:,None]
        if c.max()<1/12.5:break
        s=np.c_[g1(q[:,0],6,mode='nearest'),g1(q[:,1],6,mode='nearest')];q=metro(q*(1-m)+s*m)
    print('radio minimo',1/c[5:-5].max(),np.where(c>1/15)[0][::4]);return q[:R_['largo']]
class Raster:
    def __init__(s,a,p):s.a,s.p=a,p
    def __call__(s,x,z,o=1):
        E,Nn=E0-np.asarray(x),np.asarray(z)+N0
        return map_coordinates(s.a,[(by1-Nn)/s.p-.5,(E-bx0)/s.p-.5],order=o,mode='nearest')
def terreno():
    d=np.load('dem16.npy').astype('f4');mal=(d<1500)|~np.isfinite(d)
    if mal.any():
        i=edt(mal,return_distances=False,return_indices=True);d=d[tuple(i)]
    print('dem',d.min(),d.max(),'malos',mal.mean())
    wc=np.load('wc.npy');H,Wd=d.shape
    ag=binary_opening(wc==80,iterations=3);l,n=label(ag);t=np.bincount(l.ravel());t[0]=0;emb=l==t.argmax()
    if not R_['agua']:emb=np.zeros_like(ag)
    print('agua',[(int(t[k]*64/1e4),'ha') for k in np.argsort(-t)[:6]])
    ch=np.load('chm2.npy').astype('f4')/4;h,w=ch.shape;c16=ch[:h//8*8,:w//8*8].reshape(h//8,8,w//8,8).mean((1,3))
    c=np.zeros_like(d);c[:min(H,c16.shape[0]),:min(Wd,c16.shape[1])]=c16[:H,:Wd]
    a16=emb[:H*2,:Wd*2];a16=np.pad(a16,((0,H*2-a16.shape[0]),(0,Wd*2-a16.shape[1]))).reshape(H,2,Wd,2).mean((1,3))>.5
    nivel=-1000. if not emb.any() else np.median(d[a16 & (np.abs(d-np.median(d[a16]))<20)]);print('nivel',nivel,np.percentile(d[a16],[5,50,95]) if emb.any() else '')
    s=G(d-.7*G(c,1.2),1.3)
    return Raster(s,16),Raster(a16.astype('f4'),16),emb,float(nivel)
if __name__=='__main__':
    q=eje();D,A,emb,niv=terreno()
    y=D(q[:,0],q[:,1]);y0=y.copy()
    # puentes: se interpola entre estribos
    for a,b in R_['puentes']:
        y[a:b]=np.interp(np.arange(a,b),[a-20,b+20],[y[a-20],y[b+20]])
    for a,b,v in R_['alza']:y[a:b]+=v
    y=g1(y,42,mode='nearest')
    for _ in range(200):  # pendiente maxima
        g=np.abs(np.diff(y,append=y[-1]))
        if g.max()<R_.get('pend',.112):break
        m=np.clip(g1((g>R_.get('pend',.112)-.004).astype('f8'),30)*6,0,1);y=y*(1-m)+g1(y,45,mode='nearest')*m
    u=np.gradient(q,axis=0);h=np.unwrap(np.arctan2(u[:,0],-u[:,1]));c=g1(np.gradient(h),6)
    pe=np.clip(-c*2.2,-.055,.055)   # peralte: curva a la derecha, sube la izquierda
    print(len(q),'pend max',np.abs(np.diff(y)).max(),'dif terreno',np.percentile(np.abs(y-y0),[50,90,99]),'z',y[0],y[-1],y.max())
    np.savez('o/eje.npz',q=q,y=y,pe=g1(pe,8),h=h,c=c)
