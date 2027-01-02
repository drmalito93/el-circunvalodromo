"""Eje, ancho y altura de las dos calzadas de la Autopista entre La Caro y Sesquile. Q las junta: primero TCN (al norte) y luego TCS (al sur).
El ancho lleva los carriles de OpenStreetMap (3,65 m) y las bermas pavimentadas que se ven en las fotos: 1 m a la izquierda y 2,5 m a la derecha."""
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from eje_perfil import *
from scipy.ndimage import percentile_filter,median_filter
CARRIL,IZQ,DER=3.65,1.,2.5
PEAJE=dict(N=29898,S=5658)
def metro(q,*v):
    d=np.r_[0,np.cumsum(np.hypot(*np.diff(q,axis=0).T))];s=np.arange(int(d[-1])+1);return [np.c_[np.interp(s,d,q[:,0]),np.interp(s,d,q[:,1])]]+[np.interp(s,d,a) for a in v]
alisa=lambda q,s:np.c_[g1(q[:,0],s,mode='nearest'),g1(q[:,1],s,mode='nearest')]
if __name__=='__main__':
    D,*_=terreno();e=json.load(open('ejes.json'));O=[]
    for nm in 'NS':
        q=np.array(e[nm]['xy']);q=np.c_[E0-q[:,0],q[:,1]-N0];k=np.r_[True,np.hypot(*np.diff(q,axis=0).T)>.5];q=q[k]
        c=np.r_[e[nm]['carriles'],e[nm]['carriles'][-1]].astype(float)[k];d=np.r_[0,np.cumsum(np.hypot(*np.diff(q,axis=0).T))];c=np.clip(c,2,3)
        e0=PEAJE[nm];c[(d>e0-230)&(d<e0+230)]=2   # en el peaje la plaza se ensancha aparte: aqui va solo el paso del medio
        m=np.linspace(0,d[-1],int(d[-1]*2));ca=c[np.clip(np.searchsorted(d,m,'right')-1,0,len(c)-1)]
        q=PchipInterpolator(d,q)(m);q,ca=metro(q,ca);ca=np.round(median_filter(ca,301));q,ca=metro(alisa(q,14),ca)
        for _ in range(20):   # ninguna curva de autopista mas cerrada que 60 m
            u=np.gradient(q,axis=0);h=np.unwrap(np.arctan2(u[:,0],-u[:,1]));cu=np.abs(np.gradient(h))
            if cu[8:-8].max()<1/60:break
            w=np.clip(g1(np.clip((cu-1/75)*300,0,1),14)*3,0,1)[:,None];q,ca=metro(q*(1-w)+alisa(q,14)*w,ca)
        ca=np.round(ca);an=g1(ca,35,mode='nearest')*CARRIL;w=(an+IZQ+DER)/2
        # el satelite ve copas y techos: se toma la parte baja de lo que hay alrededor
        y0=median_filter(D(q[:,0],q[:,1]),41);y=g1(percentile_filter(y0,25,241,mode='nearest'),75,mode='nearest')
        for _ in range(300):
            g=np.abs(np.diff(y,append=y[-1]))
            if g.max()<.055:break
            k=np.clip(g1((g>.05).astype('f8'),40)*6,0,1);y=y*(1-k)+g1(y,55,mode='nearest')*k
        O.append(dict(q=q,y=y,y0=y0,w=w,ca=ca))
    # donde OpenStreetMap las trae tan juntas que se pisarian, las calzadas se abren a lado y lado hasta dejar 1,6 m de separador, y se acercan en altura
    from scipy.spatial import cKDTree
    for _ in range(4):
        v=[(o['q'].copy(),o['y'].copy()) for o in O]
        for k,o in enumerate(O):
            p,w1=v[k][0],O[1-k]['w'];d,i=cKDTree(v[1-k][0]).query(p);a=p-v[1-k][0][i];a/=np.maximum(np.hypot(*a.T),.1)[:,None];f=np.clip(o['w']+w1[i]+1.6-d,0,None)/2;f=np.maximum(f,g1(f,30,mode='nearest'));f=g1(f,20,mode='nearest')*1.1;a=alisa(a,20);o['q']=p+a*f[:,None]
            t=g1(np.clip((o['w']+w1[i]+6-d)/4,0,1),40,mode='nearest')*.5;o['y']=g1(v[k][1]*(1-t)+v[1-k][1][i]*t,25,mode='nearest')
    for k,o in enumerate(O):
        o['q'],o['y'],o['y0'],o['w'],o['ca']=metro(o['q'],o['y'],o['y0'],o['w'],o['ca']);o['ca']=np.round(o['ca'])
    for nm,o in zip('NS',O):
        q,y,y0,w,ca=(o[k] for k in('q','y','y0','w','ca'));del o['y0']
        u=np.gradient(q,axis=0);h=np.unwrap(np.arctan2(u[:,0],-u[:,1]));cu=g1(np.gradient(h),8);pe=g1(np.clip(-cu*6,-.05,.05),20)
        print(nm,len(q),'radio',round(1/np.abs(cu[8:-8]).max()),'pend',np.abs(np.diff(y)).max().round(3),'y',y[::4000].round(),'dif',np.percentile(np.abs(y-y0),[50,95,99]).round(1),'3 carriles hasta',np.where(np.diff(ca))[0])
        o.update(pe=pe,h=h,c=cu)
    np.savez('o/eje.npz',**{k:np.concatenate([o[k] for o in O]) for k in O[0]},largos=[len(o['q']) for o in O])
