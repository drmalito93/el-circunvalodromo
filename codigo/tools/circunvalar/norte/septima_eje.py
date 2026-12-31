"""Ejes de la Septima: el centro y el ancho de cada calzada salen de los poligonos de IDECA; la altura, del MDT.
Q junta tres tramos: N (Calle 92 a La Caro), S1 (La Caro hasta donde la via se vuelve una sola) y S2 (de ahi a la 92)."""
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import json,pickle,numpy as np,shapely
from scipy.ndimage import gaussian_filter as G,gaussian_filter1d as g1,map_coordinates,median_filter,percentile_filter
from scipy.spatial import cKDTree
from region import E0,N0
x0,y0,x1,y1=json.load(open('caja_mdt.json'));X0,_,_,Y1=json.load(open('caja.json'))
def leer(n):
    c=f'i_{n}.pkl'
    if os.path.exists(c) and os.path.getmtime(c)>os.path.getmtime(f'i_{n}.json'):return pickle.load(open(c,'rb'))
    v=_leer(n);pickle.dump(v,open(c,'wb'));return v
def _leer(n):
    o=[];A=[]
    for f in json.load(open(f'i_{n}.json')):
        g=f.get('geometry') or {}
        if 'rings' in g:
            r=[np.array(q)*[-1,1]+[E0,-N0] for q in g['rings'] if len(q)>3]
            if not r:continue
            p=shapely.make_valid(shapely.build_area(shapely.multilinestrings([shapely.linestrings(q) for q in r])))
            for q in shapely.get_parts(shapely.get_parts(p)):
                if q.geom_type=='Polygon' and q.area>.5:o.append(q);A.append(f['attributes'])
        elif 'x' in g:o.append((E0-g['x'],g['y']-N0));A.append(f['attributes'])
    return o,A
def metro(q):
    d=np.r_[0,np.cumsum(np.hypot(*np.diff(q,axis=0).T))];s=np.arange(int(d[-1])+1);return np.c_[np.interp(s,d,q[:,0]),np.interp(s,d,q[:,1])]
def alisa(q,s):return np.c_[g1(q[:,0],s,mode='nearest'),g1(q[:,1],s,mode='nearest')]
def rumbo(q):
    u=np.gradient(q,axis=0);h=np.unwrap(np.arctan2(u[:,0],-u[:,1]));return h,np.c_[np.cos(h),np.sin(h)]
def mdt():
    m=np.load('mdt2.npy');d=np.load('dem16.npy');H,W=m.shape;mal=~np.isfinite(m);jj,ii=np.where(mal)
    m[mal]=map_coordinates(d,[(Y1-(y1-(jj+.5)*2))/16-.5,(x0+(ii+.5)*2-X0)/16-.5],order=1,mode='nearest')
    # fuera del Distrito solo hay satelite: se suaviza mas, y las dos fuentes se funden
    f=G(mal.astype('f4'),25);return G(m,1.5)*(1-f)+G(m,14)*f
FIN=22040
if __name__=='__main__':
    e=json.load(open('ejes7.json'));cal,_=leer('calzada');t=shapely.STRtree(cal);D=mdt()
    alt=lambda q:map_coordinates(D,[(y1-(q[:,1]+N0))/2-.5,((E0-q[:,0])-x0)/2-.5],order=1,mode='nearest')
    def centra(q,doble,base=3.6):
        """centro y medio ancho segun el poligono de calzada, buscando cada borde a los lados"""
        q=metro(q);q=metro(alisa(q,3));L=np.arange(-13,13.01,.2);ancho=np.full(len(q),np.nan);cen=np.zeros(len(q))
        h,r=rumbo(alisa(q,4));P=q[:,None]+r[:,None]*L[None,:,None];pts=shapely.points(P.reshape(-1,2));den=np.zeros(len(pts),bool)
        den[np.unique(t.query(pts,predicate='intersects')[0])]=True;den=den.reshape(len(q),-1);c0=len(L)//2
        for i in range(len(q)):
            k=np.where(den[i])[0]
            if not len(k):continue
            c=k[np.abs(k-c0).argmin()]
            if abs(c-c0)>18:continue
            a=c
            while a>0 and den[i,a-1]:a-=1
            b=c
            while b<len(L)-1 and den[i,b+1]:b+=1
            if a==0 or b==len(L)-1 or L[b]-L[a]<4.5:continue   # cruce o bahia: no sirve
            ancho[i]=(L[b]-L[a])/2+.1;cen[i]=(L[a]+L[b])/2
        ok=np.isfinite(ancho);print('medido',round(ok.mean(),2),'ancho',np.nanpercentile(ancho*2,[5,25,50,75,95]).round(1))
        s=np.arange(len(q));w=np.interp(s,s[ok],ancho[ok]) if ok.any() else np.full(len(q),base);c=np.interp(s,s[ok],cen[ok]) if ok.any() else np.zeros(len(q))
        lejos=np.abs(s-s[ok][np.clip(np.searchsorted(s[ok],s),0,ok.sum()-1)])>150;w[lejos]=base;c[lejos]=0
        w=np.clip(median_filter(w,61),3.2,7.4);c=median_filter(c,61);w=g1(w,14);c=g1(c,22);return q+r*c[:,None],w
    n,wn=centra(np.array(e['N']['xy'])*[-1,1]+[E0,-N0],0);s,ws=centra(np.array(e['S']['xy'])*[-1,1]+[E0,-N0],0)
    T=cKDTree(n);d,_=T.query(s);una=d<3.0;k=np.where(una)[0]
    m=len(s);a=k[k>3000].min();b=k[k<14000].max();print('una sola via de S',a,'a',b,'; en N',T.query(s[a])[1],T.query(s[b])[1])
    def funde(q,w,ini):
        """los ultimos 110 m se van al centro de la via de doble sentido"""
        f=np.clip(np.arange(len(q))/110,0,1);f=f if ini else f[::-1];f=(f*f*(3-2*f))[:,None];i=T.query(q)[1];return n[i]*(1-f)+q*f,wn[i]*(1-f[:,0])+w*f[:,0]
    p1=funde(s[:a+110],ws[:a+110],False);p2=funde(s[b-110:],ws[b-110:],True);O=[]
    fin=T.query(s[0])[1];print('fin de N en La Caro',fin,len(n));n,wn=n[:FIN],wn[:FIN]   # despues la calzada da la vuelta hacia Chia
    for nm,(q,w) in(('SEN',(n,wn)),('SES',p1),('SET',p2)):
        d=np.r_[0,np.cumsum(np.hypot(*np.diff(q,axis=0).T))];q2=metro(alisa(q,5));w=np.interp(np.linspace(0,1,len(q2)),np.linspace(0,1,len(w)),w)
        for _ in range(20):
            h,r=rumbo(q2);c=np.abs(np.gradient(h));mm=np.clip(g1(np.clip((c-1/28)*200,0,1),8)*3,0,1)[:,None]
            if c[6:-6].max()<1/24:break
            q3=q2*(1-mm)+alisa(q2,8)*mm;q3=metro(q3);w=np.interp(np.linspace(0,1,len(q3)),np.linspace(0,1,len(w)),w);q2=q3
        # El satelite ve las copas de los arboles: fuera del Distrito se toma la parte baja de lo que hay alrededor.
        h,r=rumbo(q2);y0_=median_filter(alt(q2),41);fu=g1((q2[:,1]+N0>2091400).astype(float),45);y=g1(y0_,16,mode='nearest')*(1-fu)+g1(percentile_filter(y0_,20,501,mode='nearest'),110,mode='nearest')*fu;pend=np.abs(np.gradient(y));c=g1(np.gradient(h),6);pe=g1(np.clip(-c*2,-.035,.035),10)
        print(nm,len(q2),'radio',round(1/np.abs(c[6:-6]).max()),'pend',pend.max().round(3),'y',y[0].round(),y[-1].round(),'dif',np.percentile(np.abs(y-alt(q2)),[50,95,99]).round(2));O.append(dict(q=q2,y=y,pe=pe,h=h,c=c,w=w))
    np.savez('o/eje.npz',**{k:np.concatenate([o[k] for o in O]) for k in O[0]},largos=[len(o['q']) for o in O])
