"""La Autopista Norte de La Caro a Tocancipa y Sesquile, con sus dos calzadas. Escribe public/circunvalar/tocancipa y src/circunvalar/tocancipa.js.

Reusa norte.py (terreno, fotos, lejos) y paisaje.py (casas, cercas, postes, plantas) sobre un eje que junta TCN y TCS. Ver LEEME.md."""
import os,sys;os.environ['REGION']='tocancipa';sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import glob,time
import norte as M
from norte import *
import paisaje as PJ
from paisaje import C,prisma,cuadro,tono,ESTR,OCUPA,VIAS_,orienta
import castillo
from autopista_eje import IZQ,DER,CARRIL
LG=Z['largos'];INI=np.r_[0,np.cumsum(LG)][:2];FINS=np.cumsum(LG);NOMB=['TCN','TCS'];CA=Z['ca'].astype(int)
MEDIO=np.round(Z['w']*20)/20;KS=[cKDTree(Q[a:f]) for a,f in zip(INI,FINS)];COLA=np.zeros(n,bool)
for a,f in zip(INI,FINS):COLA[a:a+40]=COLA[f-40:f]=True
# berma de pasto de cada lado; entre las calzadas no pasa de la mitad del separador
B2=np.full((2,n),2.6);SEP=np.zeros((2,n))   # SEP: ancho libre del separador por ese lado
for q,(a,f) in enumerate(zip(INI,FINS)):
    o=1-q
    for j,l in enumerate((-1,1)):
        d,i=KS[o].query(Q[a:f]);i=i+INI[o];la=((Q[i]-Q[a:f])*RT[a:f]).sum(1)*l
        B2[j,a:f]=np.where(la>0,np.clip((d-MEDIO[a:f]-MEDIO[i])/2-.3,.4,2.6),2.6);B2[j,a:f]=g1(B2[j,a:f],12,mode='nearest');SEP[j,a:f]=np.where((la>0)&(d<70),d-MEDIO[a:f]-MEDIO[i],0)
BANQ=B2.max(0);NUEVO=np.zeros(n,bool);NUEVO[20600:FINS[0]-60]=NUEVO[INI[1]+60:INI[1]+15100]=True   # de Tocancipa a Sesquile los postes van tambien por el separador
PUEBLO=M.PUEBLO.copy();SIN=np.zeros(n,bool);S0=14879;KB=np.zeros((2,n))
def y_via(i,lat):return Y[i]+PE[i]*lat-.015*np.abs(lat)
def perfil(i,lat):
    a=np.abs(lat);h=MEDIO[i];return Y[i]+PE[i]*np.clip(lat,-h,h)-.015*np.minimum(a,h)-.06*np.clip(a-h,0,.9)-.09*np.clip(a-h-.9,0,2)
# Las tablas de la calzada al sur nacieron cuando empezaba en Tocancipa: S0 es lo que se agrego antes, desde Sesquile.
# taludes que las alturas de satelite aplanan, vistos en las fotos: calzada, desde, hasta, lado, alto y a cuantos metros del borde arranca
TALUDES=[(0,1620,1890,1,7.,6.),(0,5370,5660,1,10.,7.5),(0,17520,17860,1,13.,20.),(1,S0+9620,S0+9920,1,4.,7.5),
 (0,20150,20370,1,6.9,5.5),(0,34200,34650,1,6.6,4.),(1,1120,1320,1,5.,5.5),(1,1640,1970,1,6.9,4.5),(1,4500,4735,1,6.9,5.),(1,4740,4980,1,11.,6.)]
SOBRAN=(197614155,1056026953)   # callecitas de OSM que subirian por un talud
# y arboles de las fotos que el mapa de copas no trae: calzada, desde, hasta, lado, distancia al eje (desde, hasta), alto
SIEMBRAS=[(1,S0+9600,S0+10080,1,18,50,9.),(0,9480,9820,1,15,32,10.),(0,10740,11000,1,17,34,14.),(0,1630,1900,1,19,50,8.),
 (0,34200,34640,1,12,32,7.),(0,30950,31750,-1,12,24,10.),(1,1640,1970,1,12,34,7.)]
# el peaje El Roble: metro del centro en cada calzada y pasillos (distancias al eje de cada una) entre islas; la planta es la de OpenStreetMap
PEAJE=[(0,29898),(1,5658)];ISLAS={0:(-11.9,-6.7,6.7,12.2),1:(-6.7,6.7,12.,17.2)};ANCHO={0:(-15.2,14.4),1:(-15.2,20.4)}   # las dos plazas se tocan en el separador
def suelo(x,z):
    """el terreno del satelite, que llega a cada calzada con la altura de su borde, y la explanada del castillo"""
    x,z=np.asarray(x,'f8'),np.asarray(z,'f8');y=DT(x,z)+(ruido(x,z,31,1)-.5)*.8+(ruido(x,z,9,2)-.5)*.3;P=np.c_[x,z];num=np.zeros(len(x));den=np.zeros(len(x));em=np.full(len(x),1e9)
    for q,t in enumerate(KS):
        d,i=t.query(P,distance_upper_bound=95);k=np.isfinite(d);i=i[k]+INI[q];la=(x[k]-Q[i,0])*RT[i,0]+(z[k]-Q[i,1])*RT[i,1];b=B2[(la>0).astype(int),i]
        l=np.sign(la)*np.minimum(np.abs(la),MEDIO[i]+b);e=np.maximum(np.maximum(np.abs(la)-MEDIO[i]-b,0),np.abs(d[k]-np.abs(la)));w=1/(e+.03)**2.5;num[k]+=w*perfil(i,l);den[k]+=w;em[k]=np.minimum(em[k],e)
    k=den>0;yv=np.where(k,num/np.maximum(den,1e-12),y);D=np.clip(9+2.*np.abs(y-yv),12,70);t=sm(em/D);y=np.where(k,yv+(y-yv)*t,y)
    for q,c_ in PEAJE:
        i=np.arange(INI[q]+c_-110,INI[q]+c_+111);d,j=cKDTree(Q[i]).query(P);la=((P-Q[i][j])*RT[i][j]).sum(1);l0,l1=ANCHO[q];e=np.maximum(np.maximum(l0-la,la-l1),np.maximum(d-np.abs(la),0));t=1-sm(e/14);t[d>60]=0;y=y*(1-t)+(Y[i][j]-.32)*t
    for q,a,b,l,h,ini in TALUDES:
        i=np.arange(INI[q]+a,INI[q]+b);m=(np.abs(x-Q[i,0].mean())<b-a)&(np.abs(z-Q[i,1].mean())<b-a)
        if not m.any():continue
        d,j=cKDTree(Q[i]).query(P[m]);la=((P[m]-Q[i][j])*RT[i][j]).sum(1)*l;e=la-MEDIO[i][j]-ini;v=sm(np.minimum(j,len(i)-1-j)/45)*(.85+.3*ruido(x[m],z[m],26,8));sube=yv[m]+h*v*np.clip(e/(h*.36),0,1);baja=sm((e-28)/45);y[m]=np.where((e>0)&(la>0),np.maximum(y[m],sube+(y[m]-sube)*baja),y[m])
    (x0,z0),(vx,vz),u0,u1,v0,v1,h=R_['explanada'];X,Zz=x-x0,z-z0;v=X*vx+Zz*vz;u=-X*vz+Zz*vx
    d=np.hypot(np.maximum(np.maximum(u0-u,u-u1),0),np.maximum(np.maximum(v0-v,v-v1),0));w=np.clip((60-d)/20,0,1)*np.clip(em/12,0,1)
    return y+(np.clip(y,h-.22*d,h+.35*d)-y)*w
def dentro(P,m):
    """si cae en alguna de las franjas construidas, con margen m"""
    P=np.asarray(P,'f8');o=np.zeros(len(P),bool)
    for q,t in enumerate(KS):
        d,i=t.query(P);i=i+INI[q];la=(P[:,0]-Q[i,0])*RT[i,0]+(P[:,1]-Q[i,1])*RT[i,1];o|=(np.abs(la)<MEDIO[i]+B2[(la>0).astype(int),i]+m)&(d<np.abs(la)+1.2)
    return o
def separador(P,d):
    """si queda entre las dos calzadas"""
    _,i=EJE.query(P);la=((P-Q[i])*RT[i]).sum(1);return SEP[(la>0).astype(int),i]>d
for nm in('MEDIO','BANQ','KB','y_via','perfil','suelo'):setattr(M,nm,globals()[nm]);setattr(PJ,nm,globals()[nm])
M.PUEBLO=PJ.PUEBLO=SIN
# ---------------------------------------------------------------- calzadas
def via():
    for a0,f0 in zip(INI,FINS):
        for c0 in range(a0,f0-1,256):
            b=min(c0+256,f0-1);st=np.unique(np.r_[np.arange(c0,b,2),b]);h=MEDIO[st]
            cinta(st,[(-h,y_via(st,-h)),(0*h,Y[st]),(h,y_via(st,h))],[(-h/7+2,),(0*h+2,),(h/7+2,)],C('a','asfalto_gris'),pp=9)
            for j,l in enumerate((-1,1)):
                w=B2[j][st];yb=y_via(st,l*h);w1=np.minimum(w,.9);L=[(l*h,yb),(l*(h+w1),yb-.06*w1),(l*(h+w),yb-.06*w1-.09*(w-w1)),(l*(h+w+.05),yb-.9)];U=[0,.22,.55,.8]
                if l<0:L,U=L[::-1],U[::-1]
                cinta(st,L,U,C('a','pasto'),pp=4)
                P=np.zeros((len(st),2,3));UV=np.zeros((len(st),2,2))
                if any(abs(c0+128-INI[q]-c_)<230 for q,c_ in PEAJE):
                    en=~np.any([np.abs(st-INI[q]-c_)<101 for q,c_ in PEAJE],0)   # en la plaza del peaje no hay pasto al borde
                else:en=np.ones(len(st),bool)
                for k,(lat,y,v) in enumerate([(l*(h-.35),y_via(st,l*(h-.35))+.012,.9/6),(l*(h+.64),yb-.018,.05/6)]):P[:,k]=np.c_[Q[st,0]+RT[st,0]*lat,y,Q[st,1]+RT[st,1]*lat];UV[:,k]=np.c_[(st-c0)/9.+(3.3 if l>0 else 0),np.full(len(st),v)]
                m=len(st);g=np.arange(m-1)[en[:-1]&en[1:]]*2;f=np.r_[np.c_[g,g+1,g+3],np.c_[g,g+3,g+2]];p=P.reshape(-1,3)
                if not len(f):continue
                N_,f=normales(p,f);agrega(p,N_,UV.reshape(-1,2),f,'marca','bordes',0)
def raya(st,lat,an,color,y=.012):
    lat=np.broadcast_to(lat,st.shape);cinta(st,[(lat-an/2,y_via(st,lat-an/2)+y),(lat+an/2,y_via(st,lat+an/2)+y)],[(.0*lat+color,),(.0*lat+color,)],C('b','pal_ext'),t='marca',k='b',pp=1e9)
def pintura():
    """amarilla a la izquierda, blanca a la derecha y tramos de 4,5 m cada 12 entre carriles, como en las fotos"""
    bl,am=tono([215,215,205]),tono([235,180,40])   # donde las fotos muestran blanca la izquierda, tambien va blanca
    for a,f in zip(INI,FINS):
        for c in range(a,f-1,120):
            st=np.unique(np.r_[np.arange(c,min(c+120,f-1),4),min(c+120,f-1)]);h=MEDIO[st];raya(st,-h+IZQ-.1,.13,bl if (c<12000 if a==0 else S0+9000<c-a<S0+13500) else am);raya(st,h-DER+.1,.13,bl)
        for i in range(a+4,f-6,12):
            st=np.array([i,i+2,i+4]);h=MEDIO[st];w=2*h-IZQ-DER;m=CA[i]
            for q in range(1,m):raya(st,-h+IZQ+w*q/m,.14,bl)
# ---------------------------------------------------------------- terreno
def terr():
    L=[]
    x0,x1,z0,z1=Q[:,0].min()-1500,Q[:,0].max()+1500,Q[:,1].min()-1500,Q[:,1].max()+1500
    for paso,a,b in((6,0,46),(13,46,190),(28,190,600),(64,600,1450)):
        X,Zz=np.meshgrid(np.arange(x0,x1,paso),np.arange(z0,z1,paso));P=np.c_[X.ravel(),Zz.ravel()];P=P[EJE.query(P,distance_upper_bound=b+20)[0]<b+20];P=P+(R.random(P.shape)-.5)*paso*.6;d,_=EJE.query(P);P=P[(d>=a)&(d<b)]
        L.append(P[~dentro(P,1.6)] if a<46 else P)
    for a,f in zip(INI,FINS):
        st=np.r_[np.arange(a,f-1,3),f-1]
        for j,l in enumerate((-1,1)):
            for extra in(0,2.4):P=Q[st]+RT[st]*(l*(MEDIO[st]+B2[j,st]+extra))[:,None];L.append(P[~dentro(P,-.08 if not extra else 1.2)])
    for q,a,b,l,h,ini in TALUDES:   # el corte queda con filo
        st=np.arange(INI[q]+a,INI[q]+b,4)
        for e in(0,h*.18,h*.36,h*.36+3):P=Q[st]+RT[st]*(l*(MEDIO[st]+ini+e))[:,None];L.append(P[~dentro(P,.8)])
    P=np.vstack(L);y=suelo(P[:,0],P[:,1]);t=Delaunay(P);f=t.simplices;c=P[f].mean(1);d,_=EJE.query(c);e=np.linalg.norm(P[f]-P[np.roll(f,1,1)],axis=2).max(1)
    ok=~dentro(c,-.03)&(d<1440)&(e<230);p3=np.c_[P[:,0],y,P[:,1]];N_,f2=normales(p3,f[ok]);print('terreno',len(P),len(f2));d,c=d[ok],c[ok];M.MALLA.update(t=t,p=p3);ho=np.floor(c/4096).astype(int)
    for a,b in np.unique(ho,axis=0):
        for t_,m in(('suelo',d<105),('lejos',d>=105)):
            g=(ho[:,0]==a)&(ho[:,1]==b)&m
            if g.any():u,i=np.unique(f2[g],return_inverse=True);agrega(p3[u],N_[u],np.zeros((len(u),2)),i.reshape(-1,3),t_,'o-'+R_['hoja']+'%d_%d'%(a,b),0,celda=256 if t_=='suelo' else 512)
    M.HOJAS.extend(map(tuple,np.unique(ho,axis=0).tolist()))
def en_malla(x,z):
    x,z=np.asarray(x,'f8'),np.asarray(z,'f8');t,p=M.MALLA['t'],M.MALLA['p'];P=np.c_[x,z];k=t.find_simplex(P);T_=t.transform[k];b=np.einsum('ijk,ik->ij',T_[:,:2],P-T_[:,2]);b=np.c_[b,1-b.sum(1)]
    y=(p[t.simplices[k],1]*b).sum(1);y=np.where((k<0)|~np.isfinite(y),suelo(x,z),y);d,i,la=M.cerca(x,z);return np.where(dentro(P,0),perfil(i,la),y)
M.en_malla=PJ.en_malla=en_malla
def roca():
    """la cara de cada corte: con esta capa el juego pinta la roca"""
    for q,a,b,l,h,ini in TALUDES:
        if h<7:continue
        for c in range(INI[q]+a+12,INI[q]+b-12,128):
            st=np.arange(c,min(c+128,INI[q]+b-12)+1,4);cols=[];U=[]
            for e in(-.1,h*.18,h*.36,h*.36+1.6):la=l*(MEDIO[st]+ini+e);P=Q[st]+RT[st]*la[:,None];cols.append((la-l*.12,en_malla(*P.T)+.14));U.append((la/4,))
            if l<0:cols,U=cols[::-1],U[::-1]
            cinta(st,cols,U,C('a','tierra'),pp=4)
# ---------------------------------------------------------------- pasos elevados
OSM_={}
def nodos(ids):
    a=[N[i] for i in ids if i in N];E,Nn=T.transform([q['lon'] for q in a],[q['lat'] for q in a]);return np.c_[E0-np.array(E),np.array(Nn)-N0]
USADAS=set();PASOS=[]
def caja(o,c,e1,e2,a,b,y0,y1,u,capa=None,k='b'):
    p=np.array([c-e1*a/2-e2*b/2,c+e1*a/2-e2*b/2,c+e1*a/2+e2*b/2,c-e1*a/2+e2*b/2]);capa=C('b','pal_ext') if capa is None else capa;B_=np.roll(p,-1,0);cuadro(o,p,B_,y0,y1,y0,y1,capa,k,[[u,.5]]*4)
    for y,sg in((y1,1),(y0,-1)):v=np.c_[p[:,0],np.full(4,y),p[:,1]];N_=np.tile([0,float(sg),0],(4,1));f=np.array([[0,1,2],[0,2,3]]);orienta(v,N_,f);agrega(v,N_,np.full((4,2),u),f,o,k,capa)
def busca_pasos():
    """cada puente de carros sobre la Autopista con las vias que le siguen, hasta donde su rampa de 6 % toca el suelo"""
    li=[shapely.linestrings(Q[a:f:4]) for a,f in zip(INI,FINS)];punta=collections.defaultdict(list)
    via_=lambda w:w.get('tags',{}).get('highway') in PJ.TIPO
    for w in W.values():
        if via_(w) and w['id'] not in PJ.AUTO:
            for i in(w['nodes'][0],w['nodes'][-1]):punta[i].append(w)
    for w in list(W.values()):
        t=w.get('tags',{})
        if not(via_(w) and t.get('bridge') and w['id'] not in PJ.AUTO) or len(nodos(w['nodes']))<2:continue
        q=nodos(w['nodes']);ls=shapely.linestrings(q);x=np.vstack([shapely.get_coordinates(shapely.intersection(ls,l)) for l in li])
        if not len(x):continue
        ids=list(w['nodes']);USADAS.add(w['id'])
        def sigue(ids):
            largo=0
            while largo<330:
                a,b=nodos(ids[-2:]);u=(b-a)/max(np.hypot(*(b-a)),.01);m=None
                for v in punta[ids[-1]]:
                    if v['id'] in USADAS:continue
                    s=v['nodes'] if v['nodes'][0]==ids[-1] else v['nodes'][::-1];p=nodos(s[:2])
                    if len(p)<2:continue
                    k=((p[1]-p[0])/max(np.hypot(*(p[1]-p[0])),.01))@u
                    if k>.6 and (m is None or k>m[0]):m=(k,v,s)
                if m is None:break
                USADAS.add(m[1]['id']);p=nodos(m[2]);largo+=np.hypot(*np.diff(p,axis=0).T).sum();ids=ids+list(m[2][1:])
            return ids
        ids=sigue(ids);ids=sigue(ids[::-1])[::-1];c=nodos(ids);c=c[np.r_[True,np.hypot(*np.diff(c,axis=0).T)>.3]]
        d=np.r_[0,np.cumsum(np.hypot(*np.diff(c,axis=0).T))];s_=np.arange(0,d[-1],3.);g=np.c_[np.interp(s_,d,c[:,0]),np.interp(s_,d,c[:,1])];g=np.c_[g1(g[:,0],2.5,mode='nearest'),g1(g[:,1],2.5,mode='nearest')]
        PASOS.append(dict(id=w['id'],g=g,s=s_,x=x,ab=sorted(np.argmin(np.hypot(*(g-p).T)) for p in(q[0],q[-1])),an=8.6 if int(t.get('lanes',2))==2 else 11.5))
def pasos():
    gr,am=tono([170,168,160]),tono([235,180,40])
    for p in PASOS:
        g,s_,x=p['g'],p['s'],p['x'];te=en_malla(*g.T)+.06;ic=[int(np.argmin(np.hypot(*(g-c).T))) for c in x];yc=max(Y[EJE.query(c)[1]] for c in x)+6.2;a,b=min(ic),max(ic);a,b=min(a,p['ab'][0]),max(b,p['ab'][1])
        # una rampa que nace de la misma Autopista toca el piso antes de entrar a la calzada, aunque quede mas parada
        pisa=dentro(g,p['an']/2-.6);k0=np.where(pisa[:max(a-4,0)])[0];k1=np.where(pisa[b+5:])[0];lejos_=np.maximum(np.maximum(s_[a]-s_,s_-s_[b]),0);baja=np.full(m:=len(g),.06)
        for hay,e,lado in((len(k0),k0.max() if len(k0) else 0,np.arange(m)<a),(len(k1),b+5+k1.min() if len(k1) else 0,np.arange(m)>b)):
            if hay:baja[lado]=np.maximum(.06,(yc-te[e])/max(lejos_[e]-14,20));print('rampa',p['id'],'pendiente',baja[lado].max().round(3))
        y=yc-np.maximum(lejos_-12,0)*baja;y=np.maximum(g1(y,5,mode='nearest'),te);y=g1(y,2,mode='nearest');alza=y-te;va=alza>.5;u=np.gradient(g,axis=0);u/=np.maximum(np.hypot(*u.T),1e-6)[:,None];nn=np.c_[-u[:,1],u[:,0]];h=p['an']/2;m=len(g)
        fue=~dentro(g,h*0+.2)|va
        L=np.linspace(-h,h,3);X=g[:,None]+nn[:,None]*L[None,:,None]
        def faja(lat,dy,uv,capa,k,sg=1.,o='suelo',sel=None):
            P=g[:,None]+nn[:,None]*np.array(lat)[None,:,None];c_=len(lat);v=np.c_[P[...,0].ravel(),np.repeat(y,c_)+np.tile(dy,m),P[...,1].ravel()];UV=np.stack(np.broadcast_arrays(np.array(uv)[None],(s_/9)[:,None]),-1).reshape(-1,2);I=np.arange(m-1) if sel is None else np.where(sel[:-1]&sel[1:])[0]
            for c0 in range(0,len(I),60):
                q=(I[c0:c0+60][:,None]*c_+np.arange(c_-1)).ravel()
                if len(q):f=np.r_[np.c_[q,q+1,q+c_+1],np.c_[q,q+c_+1,q+c_]];N_=np.tile([0,sg,0],(len(v),1));orienta(v,N_,f);r,i=np.unique(f,return_inverse=True);V=UV[r].copy();V[:,1]-=np.floor(V[:,1].min());agrega(v[r],N_[r],V,i.reshape(-1,3),o,k,capa)
        faja(L,[0,0,0],L/7+2,C('a','asfalto_gris'),'a',sel=fue);bl=tono([215,215,205])
        for l in(-h+.45,h-.45):faja([l-.06,l+.06],[.015]*2,[bl]*2,C('b','pal_ext'),'b',o='marca',sel=fue)
        for l in(-.14,.14):faja([l-.06,l+.06],[.015]*2,[am]*2,C('b','pal_ext'),'b',o='marca',sel=fue)
        vano=np.zeros(m,bool);vano[a:b+1]=True
        faja([-h,h],[-1.3]*2,[0,1],C('b','concreto'),'b',-1.,'medio',vano)
        for l in(-1,1):
            e=g+nn*l*h;k=np.where(va[:-1]&va[1:])[0];bajo=np.where(vano,y-1.3,te-.8);U=np.stack([np.c_[s_[k]/2,k*0+.9],np.c_[s_[k+1]/2,k*0+.9],np.c_[s_[k+1]/2,k*0],np.c_[s_[k]/2,k*0]],1)
            cuadro('medio',e[k],e[k+1],bajo[k],y[k]+.02,bajo[k+1],y[k+1]+.02,C('b','concreto'),'b',U);r=e-nn*l*.3
            cuadro('medio',e[k],e[k+1],y[k],y[k]+.85,y[k+1],y[k+1]+.85,C('b','concreto'),'b',U*[1,.45]);cuadro('medio',r[k],r[k+1],y[k],y[k]+.85,y[k+1],y[k+1]+.85,C('b','concreto'),'b',U*[1,.45])
            v=np.stack([np.c_[e[k,0],y[k]+.85,e[k,1]],np.c_[e[k+1,0],y[k+1]+.85,e[k+1,1]],np.c_[r[k+1,0],y[k+1]+.85,r[k+1,1]],np.c_[r[k,0],y[k]+.85,r[k,1]]],1).reshape(-1,3);i=np.arange(len(k))*4;f=np.r_[np.c_[i,i+1,i+2],np.c_[i,i+2,i+3]];N_=np.tile([0,1.,0],(len(v),1));orienta(v,N_,f);agrega(v,N_,np.tile([[0,0],[1.5,0],[1.5,.15],[0,.15]],(len(k),1)),f,'medio','b',C('b','concreto'))
            for z in k:
                if not vano[z]:ESTR.append([*e[z],*e[z+1],te[z]-.5,y[z]+.8,0])
        # columnas: separador y orillas, nunca en la calzada ni en la berma
        for z in range(a+1,b):
            if dentro(g[z:z+1],-.4)[0]:continue
            if z>a+1 and z%8 and dentro(g[z-1:z],-.4)[0]==False and dentro(g[z+1:z+2],-.4)[0]==False:continue
            if dentro(np.array([g[z]+nn[z]*h*.6,g[z]-nn[z]*h*.6]),-.2).any():continue
            for l in(-.6,.6):c=g[z]+nn[z]*h*l;prisma('medio',c[0],c[1],te[z]-.5,y[z]-1.25,.5,C('b','concreto'),lados=10,u=None);ESTR.append([*c,.5,0,te[z],y[z]-1,3])
        for z in np.where(va)[0][::3]:OCUPA.append((*g[z],h+1.5))
        print('paso elevado',p['id'],'en',[int(EJE.query(c)[1]) for c in x],'sube',round(float(alza.max()),1),'largo',round(float(s_[va].max()-s_[va].min())))
def riel(i,l,tubo=False):
    """baranda de perfil en W sobre postes, o de tubos amarillos en los puentes, al borde de la berma"""
    off=l*(MEDIO[i]+1.15);P=Q[i]+RT[i]*off[:,None];y=perfil(i,off);g=CAPA['b']['strada_galv'];m=len(i)
    if tubo:
        am=tono([240,180,30])
        for h in(.35,.72,1.05):
            for o in(0,.09):cuadro('cerca',P[:-1]+RT[i][:-1]*l*o,P[1:]+RT[i][1:]*l*o,y[:-1]+h,y[:-1]+h+.11,y[1:]+h,y[1:]+h+.11,C('b','pal_ext'),'b',[[am,.5]]*4)
        prisma('cerca',P[:,0],P[:,1],y-.4,y+1.2,.11,C('b','pal_ext'),u=am,giro=HD[i]+.785);caja_=np.stack([np.c_[i[:-1]*.5,i[:-1]*0+.4],np.c_[i[1:]*.5,i[1:]*0+.4],np.c_[i[1:]*.5,i[1:]*0],np.c_[i[:-1]*.5,i[:-1]*0]],1)
        for o in(-.16,.25):cuadro('cerca',P[:-1]+RT[i][:-1]*l*o,P[1:]+RT[i][1:]*l*o,y[:-1]-.6,y[:-1]+.22,y[1:]-.6,y[1:]+.22,C('b','concreto'),'b',caja_)
    else:
        pr=[(.45,0.),(.53,.07),(.60,.0),(.68,.07),(.76,0.)]
        for sg in(-1,1):
            for (h0,o0),(h1,o1) in zip(pr,pr[1:]):
                f_=lambda h,o:np.c_[P[:,0]-l*RT[i,0]*(o+.01*sg),y+h,P[:,1]-l*RT[i,1]*(o+.01*sg)];v=np.stack([f_(h0,o0),f_(h1,o1)],1).reshape(-1,3);q=np.arange(m-1)*2;f=np.r_[np.c_[q,q+1,q+3],np.c_[q,q+3,q+2]];n2=-l*RT[i]*sg
                N_=np.repeat(np.c_[n2[:,0],np.full(m,(.6 if o0>o1 else -.4)*sg),n2[:,1]],2,0);orienta(v,N_,f);agrega(v,N_,np.c_[np.repeat((i-i[0])/3.,2),np.tile([h0/1.2,h1/1.2],m)],f,'cerca','b',g)
        of=l*(MEDIO[i]+1.24);pp=Q[i]+RT[i]*of[:,None];prisma('cerca',pp[:,0],pp[:,1],perfil(i,of)-.3,perfil(i,of)+.74,.07,g,u=.3,giro=HD[i]+.785)
    for k in range(m-1):ESTR.append([*P[k],*P[k+1],min(y[k:k+2]),max(y[k:k+2])+.8,1])
    for c in P[::2]:OCUPA.append((*c,.5))
def barandas():
    """las que Anabelle encontro en las fotos, ya puestas en nuestros metros por autopista_tunja.py"""
    tot=0
    for v,a,b,l,tipo,_ in json.load(open('barreras.json')):
        q='NS'.index(v);i=np.arange(a,b+1,4)+INI[q];i=i[(i>INI[q]+2)&(i<FINS[q]-3)];P=Q[i]+RT[i]*(l*(MEDIO[i]+1.15))[:,None];t_,r_=PJ.CALLES;d_,j_=t_.query(P);ok=(d_>r_[j_]+1)&(KS[1-q].query(P)[0]>MEDIO[i]+1)
        for a_,b_ in PJ.tramos_(ok,3):riel(i[a_:b_+1],l,tipo=='parapet');tot+=(b_-a_)*4
    print('barandas',tot,'m')
def plaza():
    """el peaje El Roble: un techo oscuro sobre las dos calzadas, islas y casetas amarillas. Por el medio de cada calzada queda un paso ancho"""
    pe=C('b','pal_ext');am,os_,gr,bl,az=tono([240,180,30]),tono([62,66,70]),tono([170,168,160]),tono([235,235,230]),tono([25,80,160]);caras=[]
    for q,c_ in PEAJE:
        st=np.arange(INI[q]+c_-96,INI[q]+c_+97,4);k=sm((96-np.abs(st-INI[q]-c_))/55);h=MEDIO[st];l0,l1=ANCHO[q]
        for l,w in((-1,-l0),(1,l1)):
            a=np.maximum(h+(w-h)*k,h+.02);y=y_via(st,l*h);L,U=[(l*(h-.02),y+.004),(l*a,y+.004),(l*(a+.02),y-.5)],[(h/7+2,),(a/7+2,),(a/7+2.1,)]
            if l<0:L,U=L[::-1],U[::-1]
            cinta(st,L,U,C('a','asfalto_gris'),pp=9)
            for _ in(0,):   # sardinel amarillo por fuera; en el separador las dos plazas se juntan
                P=Q[st]+RT[st]*(l*(a+.1))[:,None];fuera=KS[1-q].query(P)[0]>24
                for x in range(len(st)-1):
                    if fuera[x] and fuera[x+1] and k[x]>.02:cuadro('medio',P[x:x+1],P[x+1:x+2],y[x]-.3,y[x]+.3,y[x+1]-.3,y[x+1]+.3,pe,'b',[[am,.5]]*4);e=P[x:x+2]+RT[st[x:x+2]]*l*.3;cuadro('medio',e[:1],e[1:],y[x]-.3,y[x]+.3,y[x+1]-.3,y[x+1]+.3,pe,'b',[[am,.5]]*4);v=np.array([[P[x,0],y[x]+.3,P[x,1]],[P[x+1,0],y[x+1]+.3,P[x+1,1]],[e[1,0],y[x+1]+.3,e[1,1]],[e[0,0],y[x]+.3,e[0,1]]]);F=np.array([[0,1,2],[0,2,3]]);N_=np.tile([0,1.,0],(4,1));orienta(v,N_,F);agrega(v,N_,np.full((4,2),am),F,'medio','b',pe);ESTR.append([*P[x],*P[x+1],y[x],y[x]+.35,1])
        i=INI[q]+c_;f,r,c=FW[i],RT[i],Q[i];y=Y[i]-.05
        for o in ISLAS[q]:
            p=c+r*o;caja('medio',p,r,f,1.5,11,y-.4,y+.24,gr)
            for sf in(-1,1):caja('medio',p+f*sf*5.3,r,f,1.4,1.3,y-.2,y+1.05,am);prisma('medio',*(p+f*sf*2.9),y,y+5.6,.2,pe,lados=8,u=os_)
            caja('medio',p,r,f,1.35,2.6,y+.24,y+1.2,am);caja('medio',p,r,f,1.25,2.5,y+1.2,y+2.3,os_);caja('medio',p,r,f,1.45,2.8,y+2.3,y+2.5,am)
            A_=[p+r*a*.75+f*b*5.9 for a,b in((-1,-1),(1,-1),(1,1),(-1,1))]
            for k in range(4):ESTR.append([*A_[k],*A_[(k+1)%4],y,y+2.5,0])
            caja('medio',p+r*2.6-f*9.95,r,f,1.,.16,y+5.35,y+5.95,az)   # numero de carril
        for t in np.linspace(-96,96,33):
            for o in np.arange(l0,l1+1,5):OCUPA.append((*(Q[int(i+t)]+RT[int(i+t)]*o),4.5))
        caras.append(c)
        # franjas amarillas pintadas antes de cada isla
        for o in ISLAS[q]:
            j=np.arange(i-26,i-6,4);w=np.linspace(.05,.7,len(j));yy=y_via(j,np.sign(o)*MEDIO[j])+.02;cinta(j,[(o-w,yy),(o+w,yy)],[(0*w+am,),(0*w+am,)],pe,t='marca',k='b',pp=1e9)
    i=INI[0]+PEAJE[0][1];f,r,c=FW[i],RT[i],Q[i];y=max(Y[INI[q]+c_] for q,c_ in PEAJE);a,b=-51.5,15.6;m=c+r*(a+b)/2
    caja('medio',m,r,f,b-a,19.6,y+5.6,y+6.6,os_);caja('medio',m,r,f,b-a-1,18.6,y+5.5,y+5.62,gr)
    k=len(R_['avisos'])-1;na=PJ.NA
    for sg,o in((1,4.),(1,-9.),(-1,-34.),(-1,-22.)):   # el aviso mira a quien llega por su calzada
        e=c+r*o-f*sg*9.9;A_=e-r*sg*3.1;B_=e+r*sg*3.1;w=np.array([[A_[0],y+6.75,A_[1]],[B_[0],y+6.75,B_[1]],[B_[0],y+8.3,B_[1]],[A_[0],y+8.3,A_[1]]]);N_=np.tile([-f[0]*sg,0,-f[1]*sg],(4,1));F=np.array([[0,1,2],[0,2,3]]);orienta(w,N_,F);agrega(w,N_,np.array([[.004,(k+.98)/na],[.996,(k+.98)/na],[.996,(k+.02)/na],[.004,(k+.02)/na]]),F,'medio','letreros_t',0);caja('medio',e+f*sg*.12,r,f,6.3,.12,y+6.65,y+8.35,os_)
def choques():
    """en el peaje las islas quedan pegadas al paso del medio: el filtro de paisaje.py las daria por puestas en la calzada"""
    v=MEDIO.copy()
    for q,c_ in PEAJE:v[INI[q]+c_-12:INI[q]+c_+13]-=.4
    PJ.MEDIO=v;PJ.choques_();PJ.MEDIO=MEDIO
# ---------------------------------------------------------------- lo demas
def lados():
    """entre las calzadas no hay cercas, y las de los potreros quedan unos metros mas afuera que en las otras vias"""
    li,bo=PJ.libre,PJ.borde;PJ.libre=lambda x,z,g,casa=True:li(x,z,g,casa)&~separador(np.c_[x,z],0);PJ.borde=lambda i:bo(i)+4;M.PUEBLO=PJ.PUEBLO=COLA;PJ.lados();M.PUEBLO=PJ.PUEBLO=SIN;PJ.libre,PJ.borde=li,bo
def vallas():
    """avisos grandes donde las fotos vieron publicidad; los textos son inventados"""
    from PIL import Image,ImageDraw,ImageFont
    fn='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf';na=len(R_['avisos']);a=Image.open(M.PUB+'letreros.webp').convert('RGB');im=Image.new('RGB',(1024,256*PJ.NA));im.paste(a,(0,0));d=ImageDraw.Draw(im)
    for k,(t,b,fo,co) in enumerate(VALLAS):
        y=256*na+512*k;d.rectangle((0,y,1023,y+511),fill=fo);d.rectangle((0,y+400,1023,y+511),fill=co)
        for w,yy,sz,c in((t,y+205,150,co),(b,y+456,66,fo)):
            while max(d.textlength(q,ImageFont.truetype(fn,sz)) for q in w.split('\n'))>930:sz-=3
            d.multiline_text((512,yy),w,c,ImageFont.truetype(fn,sz),anchor='mm',align='center')
    for k,(t,b) in enumerate(PORTICOS):
        y=256*(na+2*len(VALLAS)+k);d.rectangle((0,y,1023,y+255),fill=(0,99,60));d.rounded_rectangle((8,y+8,1015,y+247),18,outline='white',width=6)
        for w,yy in((t,y+74),(b,y+182)):d.text((60,yy),'\u2191  '+w,'white',ImageFont.truetype(fn,84),anchor='lm')
    im.save(M.PUB+'letreros.webp',quality=88)
    ob=json.load(open('objetos.json'));p=np.array([T.transform(*o['geometry']['coordinates']) for o in ob if o['object_value']=='object--sign--advertisement']);p=np.c_[E0-p[:,0],p[:,1]-N0];g=tono([95,98,100]);tot=0;todas=[]
    for q,(a,f) in enumerate(zip(INI,FINS)):
        d_,i=KS[q].query(p);i=i+a;la=((p-Q[i])*RT[i]).sum(1);fuera=SEP[(la>0).astype(int),i]<=0;s_=np.sort(i[(d_>MEDIO[i]+6)&(d_<45)&fuera]);u=[]
        for x in s_:
            if ((s_>x-25)&(s_<x+25)).sum()>=3 and not COLA[x] and (not u or x-u[-1]>260):u.append(int(x))
        for x in u:
            l=1. if SEP[1,x]<=0 else -1.;c=Q[x]+RT[x]*l*(MEDIO[x]+13);y=float(en_malla(*c[:,None])[0]);fw=FW[x];r=RT[x]
            if not PJ.libre(c[:1],c[1:],6)[0] or dentro(c[None],5)[0] or (todas and min(np.hypot(*(c-t)) for t in todas)<180):continue
            todas.append(c);prisma('medio',c[0],c[1],y-.5,y+10,.38,C('b','pal_ext'),lados=8,u=g,r1=.34);k=tot%len(VALLAS);v0,v1=(na+2*k+.02)/PJ.NA,(na+2*k+1.98)/PJ.NA;caja('medio',c,r,fw,9.6,.5,y+9.6,y+14.6,g)
            for w in(-1,1):   # una cara para cada sentido
                e=c+fw*w*.28;A_,B_=e+r*w*4.7,e-r*w*4.7;v=np.array([[A_[0],y+9.7,A_[1]],[B_[0],y+9.7,B_[1]],[B_[0],y+14.5,B_[1]],[A_[0],y+14.5,A_[1]]]);N_=np.tile([fw[0]*w,0,fw[1]*w],(4,1));izq=((A_-e)@r)*(-w)<0   # quien la lee ve el comienzo a su izquierda
                F=np.array([[0,1,2],[0,2,3]]);orienta(v,N_,F);t=(0.,1.) if izq else (1.,0.);agrega(v,N_,np.array([[t[0],v1],[t[1],v1],[t[1],v0],[t[0],v0]]),F,'medio','letreros_t',0)
            ESTR.append([*c,.4,0,y,y+10,3]);OCUPA.append((*c,2));tot+=1
    print('vallas',tot)
PORTICOS=[('Tunja','Tocancipá'),('Briceño','Sopó'),('Gachancipá','Sesquilé'),('Bogotá','Autonorte'),('Chía','Zipaquirá')]
def porticos():
    """los marcos con avisos verdes sobre la calzada, donde las fotos los vieron; que dice cada uno es supuesto"""
    ob=json.load(open('objetos.json'));p=np.array([T.transform(*o['geometry']['coordinates']) for o in ob if o['object_value']=='object--support--traffic-sign-frame']);p=np.c_[E0-p[:,0],p[:,1]-N0];g=tono([150,153,155]);b0=len(R_['avisos'])+2*len(VALLAS);tot=0
    pas=[int(EJE.query(c)[1]) for q in PASOS for c in q['x']]
    for q,(a,f) in enumerate(zip(INI,FINS)):
        d_,i=KS[q].query(p);i=i[d_<14]+a;u=[]
        for x in np.sort(i):
            if (np.abs(i-x)<22).sum()>=2 and not COLA[x] and (not u or x-u[-1]>350) and min(abs(x-v) for v in pas)>45:u.append(int(x))
        for x in u:
            fw,r=FW[x],RT[x];of=MEDIO[x]+np.minimum(B2[:,x],2.)+.1;e0,e1=Q[x]-r*of[0],Q[x]+r*of[1]
            if min(np.hypot(*(e0-c[:2])) for c in OCUPA)<3 or min(np.hypot(*(e1-c[:2])) for c in OCUPA)<3:continue
            y=suelo(*np.array([e0,e1]).T);h=Y[x]+5.9
            for e,yy in zip((e0,e1),y):
                for w in(-.35,.35):z=e+fw*w;prisma('medio',z[0],z[1],yy-.3,h+1.3,.09,C('b','pal_ext'),lados=6,u=g)
                ESTR.append([*e,.45,0,yy,yy+5,3])
            L_=np.hypot(*(e1-e0));m=(e0+e1)/2
            for w in(-.35,.35):
                for hh in(h,h+1.2):caja('medio',m+fw*w,r,fw,L_,.1,hh,hh+.1,g)
            K=int(L_/1.3)
            for j in range(K):
                A_,B_=e0+(e1-e0)*j/K-fw*.36,e0+(e1-e0)*(j+1)/K-fw*.36;t0,t1=(0,1.2) if j%2 else (1.2,0);cuadro('cerca',[A_],[B_],h+t0,h+t0+.07,h+t1,h+t1+.07,C('b','pal_ext'),'b',[[g,.5]]*4)
            s_=x-a;cel=((0,2 if s_>13000 else 1) if q==0 else (3,1 if s_<S0+7700 else 4))
            for k,l in zip(cel,(-.27,.27)):
                c=m+r*l*L_-fw*.48;A_,B_=c-r*2.5,c+r*2.5;v0,v1=(b0+k+.02)/PJ.NA,(b0+k+.98)/PJ.NA;yb=h-.15;v=np.array([[A_[0],yb,A_[1]],[B_[0],yb,B_[1]],[B_[0],yb+1.6,B_[1]],[A_[0],yb+1.6,A_[1]]]);N_=np.tile([-fw[0],0,-fw[1]],(4,1));F=np.array([[0,1,2],[0,2,3]]);orienta(v,N_,F)
                agrega(v,N_,np.array([[0,v1],[1,v1],[1,v0],[0,v0]]),F,'medio','letreros_t',0);v2=v+np.array([fw[0],0,fw[1]])*.03;N2=-N_;F2=np.array([[0,1,2],[0,2,3]]);orienta(v2,N2,F2);agrega(v2,N2,np.full((4,2),g),F2,'medio','b',C('b','pal_ext'))
            tot+=1;print('portico',NOMB[q],s_)
    print('porticos',tot)
def reserva():
    """los puentes peatonales se hacen despues, con pasarelas.py: aqui solo se les guarda el puesto"""
    sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'));from pasarelas import PUENTES
    for _,m,_,_,tab,*acc in PUENTES['tocancipa']:
        for (a,b),ac in zip(tab,acc):
            pts=[(a,b)]+[p for k in ac if k[0]=='rampa' for p in k[1]]+[(a+k[1]*12,b) for k in ac if k[0]=='escalera']
            for (a0,b0),(a1,b1) in zip(pts,pts[1:]):
                for t in np.linspace(0,1,max(2,int(abs(a1-a0)/2.5))):s_=a0+(a1-a0)*t;i=int(round(s_));OCUPA.append((*(Q[i]+RT[i]*(b0+(b1-b0)*t)),2.2))
VALLAS=[('SE ARRIENDA\nESTA VALLA','Informes aquí mismo',(245,245,240),(190,30,35)),('EL CIRCUNVALÓDROMO','by Dr Malito',(20,26,34),(240,185,45)),('BODEGAS\nEN ARRIENDO','Zona industrial de Tocancipá',(20,70,130),(245,245,240)),('FRESAS\nCON CREMA','A 500 metros',(200,30,70),(255,240,225)),('LOTES\nCAMPESTRES','Sabana Norte',(35,95,55),(240,235,210))]
def plantas():
    """copas del mapa de alturas; donde WorldCover ve bosque y ese mapa no, siembras de unos 8 m; y los arboles jovenes del separador ancho, que son puestos a ojo"""
    ch=np.load('chm2.npy');wc=np.load('wc.npy');nd=np.load('s2.npy')[3]/250.;ve=(wc==10)|(nd>.74);h,w=ch.shape;v=np.repeat(np.repeat(ve,4,0),4,1)[:h,:w];al=(26+10*np.random.default_rng(4).random((h,w))).astype(ch.dtype);k=v&(ch<10);viejo=np.load;c2=np.where(k,al,ch)
    r=np.random.default_rng(12)
    for q,(a,f) in enumerate(zip(INI[:1],FINS[:1])):
        st=np.arange(a+30,f-30,7);st=st[r.random(len(st))<.34+.4*(ruido(st,st*0+7,300,41)-.5)];j=(SEP[1,st]>0).astype(int);an=SEP[j,st];ok=an>12;st,j,an=st[ok],j[ok],an[ok];l=np.where(j==1,1,-1);la=l*(MEDIO[st]+5+r.random(len(st))*(an-10));P=Q[st]+RT[st]*la[:,None]
        P=P[~dentro(P,1.6)];co=((E0-P[:,0]-bx0)/2).astype(int);fi=((by1-(P[:,1]+N0))/2).astype(int);c2[fi,co]=(r.uniform(17,40,len(P))).astype(ch.dtype);print('separador',len(P))
    for q,a,b,l,l0,l1,al_ in SIEMBRAS:
        s_,la=np.meshgrid(np.arange(INI[q]+a,INI[q]+b,1.5),np.arange(l0,l1,1.5));s_=s_.ravel().astype(int);P=Q[s_]+RT[s_]*(l*la.ravel())[:,None];co=((E0-P[:,0]-bx0)/2).astype(int);fi=((by1-(P[:,1]+N0))/2).astype(int);c2[fi,co]=np.maximum(c2[fi,co],(al_*4*r.uniform(.75,1.15,len(P))).astype(ch.dtype))
    try:np.load=lambda f,*a_,**k_:c2 if f=='chm2.npy' else viejo(f,*a_,**k_);PJ.plantas()
    finally:np.load=viejo
def caseria():
    """casas.py con dos cambios: los techos claros y grandes son bodegas de la zona industrial, no invernaderos"""
    s2=np.load('s2.npy')[:3];r,g,b=[Raster(np.nan_to_num(c),8) for c in s2]
    def fabrica(x,z):
        v=np.array([c([x],[z])[0] for c in(r,g,b)]);return not(95<v.mean()<190 and v[2]>v[0]-4)   # el plastico se ve gris azulado y parejo
    def fuera_(c):   # ni casas en el separador ni colgadas de un talud
        o=separador(c,0)
        for q,a,b,l,h,_ in TALUDES:
            k=np.arange(INI[q]+a,INI[q]+b);d,j=cKDTree(Q[k]).query(c);o|=(d<50)&(((c-Q[k][j])*RT[k][j]).sum(1)*l>0)
        return o
    PJ.FABRICA=fabrica;PJ.FUERA=fuera_;PJ.PUEBLO=PUEBLO;PJ.casas();PJ.PUEBLO=SIN
def luces():
    ob=json.load(open('objetos.json'));p=np.array([T.transform(*o['geometry']['coordinates']) for o in ob if o['object_value']=='object--street-light']);p=np.c_[E0-p[:,0],p[:,1]-N0];g=tono([120,125,125]);tot=0;PO=[]
    for q,t in enumerate(KS):
        d,i=t.query(p);i=i+INI[q];la=((p-Q[i])*RT[i]).sum(1)
        for l in(-1,1):
            u=[]
            for x in np.sort(i[(d<19)&(np.sign(la)==l)]):
                if not COLA[x] and (not u or x-u[-1]>27):u.append(int(x))
            o=[]
            for a,b in zip(u,u[1:]+u[-1:]):
                o.append(a)
                if 60<b-a<200:m=round((b-a)/38);o+=[int(a+(b-a)*k/m) for k in range(1,m)]
            if not o:continue
            o=np.array(o);off=l*(MEDIO[o]+np.minimum(B2[int(l>0),o],1.6)+.2);P=Q[o]+RT[o]*off[:,None];ot=KS[1-q].query(P)[0]>MEDIO[o]+1;ot&=PJ.libre(P[:,0],P[:,1],.4,True)
            if PO:ot&=cKDTree(np.vstack(PO)).query(P)[0]>14
            o,P=o[ot],P[ot]
            if not len(o):continue
            PO.append(P);y=suelo(*P.T);prisma('medio',P[:,0],P[:,1],y-.3,y+10,.12,C('b','concreto'),lados=6,u=None,r1=.07);B_=P-RT[o]*l*2.2;cuadro('medio',P,B_,y+9.8,y+9.9,y+10.2,y+10.3,C('b','pal_ext'),'b',[[g,.5]]*4);tot+=len(o)
            for x,b,yy in zip(o,B_,y):caja('medio',b,RT[x],FW[x],.75,.28,yy+10.15,yy+10.29,g)
            for k in range(len(o)):ESTR.append([*P[k],.12,0,y[k],y[k]+6,3])
    PO=np.vstack(PO);t=cKDTree(PO);PJ.EVITA=lambda p:(t.query(p)[0]>5)&~COLA[EJE.query(p)[1]];print('alumbrado',tot)
def taj():
    """la replica del Taj Mahal del Parque Jaime Duque, que se ve desde la via; medidas a ojo sobre la planta de OpenStreetMap"""
    q=nodos(W[60004884]['nodes'])[:-1];c=q.mean(0);r=shapely.get_coordinates(shapely.minimum_rotated_rectangle(shapely.polygons(q)))[:4];e1=r[1]-r[0];L1=np.hypot(*e1);e1/=L1;e2=np.array([-e1[1],e1[0]]);L2=np.hypot(*(r[2]-r[1]));c=r.mean(0);y=float(en_malla(*c[:,None]).max());b=tono([235,232,225]);pe=C('b','pal_ext');so=tono([120,118,112])
    K=min(L1,L2);caja('lejos',c,e1,e2,L1*.96,L2*.96,y-2,y+3,b);A=K*.5;caja('lejos',c,e1,e2,A,A,y+3,y+17,b)
    def gira(c,pf,la=14):
        for (r0,h0),(r1,h1) in zip(pf,pf[1:]):prisma('lejos',c[0],c[1],h0,h1,r0,pe,lados=la,u=b,r1=max(r1,.05),tapa=False)
    gira(c,[(A*.19,y+17),(A*.19,y+21),(A*.235,y+24),(A*.235,y+27),(A*.19,y+31),(A*.09,y+34),(.3,y+36),(.1,y+39)])
    for i in(-1,1):
        for j in(-1,1):
            m=c+(e1*i+e2*j)*A*.33;gira(m,[(A*.075,y+17),(A*.075,y+20),(A*.09,y+21),(A*.06,y+23.5),(.1,y+25)],10);m=c+e1*i*L1*.44+e2*j*L2*.44;gira(m,[(1.7,y+3),(1.3,y+24),(1.9,y+24.2),(1.9,y+24.8),(1.2,y+25),(1.3,y+27),(.1,y+29)],10)
    for f,g in((e1,e2),(-e1,e2),(e2,e1),(-e2,e1)):   # portal hundido y nichos
        for w,h,d in((A*.28,12.5,0),(A*.11,5,-.33),(A*.11,5,.33)):o=c+f*(A/2+.08)+g*A*d;cuadro('lejos',[o-g*w/2],[o+g*w/2],y+3,y+3+h,y+3,y+3+h,pe,'b',[[so,.5]]*4)
    OCUPA.append((*c,K*.6));print('taj',L1.round(),L2.round(),EJE.query(c))
def cobertura2():
    """el separador y la franja de la via se guadanan: pasto corto"""
    o,x0,z0=PJ.COB['o'],PJ.COB['x'],PJ.COB['z'];nz,nx=o.shape;P=np.vstack([Q+RT*l for l in np.arange(-26,27,3)]);i=((x0-P[:,0])/4).astype(int);j=((z0-P[:,1])/4).astype(int);k=np.isin(o[j,i],(0,3))|(o[j,i]>15);o[j[k],i[k]]=5;guarda('cobertura.bin',o.tobytes())
def salida():
    fu=fuente;i=fu.index("def via(k, r)");j=fu.index("def js(o)");ns=dict(np=np,base64=base64,PISO={'a':'asphalt'});exec(fu[i:j],ns);js=lambda o:json.dumps(o,separators=(',',':'));P=np.c_[Q[:,0],Y,Q[:,1]]
    v={k:ns['via'](k,dict(p=P[a:f],h=MEDIO[a:f],pe=PE[a:f],su=[(0,'a')])) for k,a,f in zip(NOMB,INI,FINS)};L=empaca();F=M.fotos();guarda('cortes.bin',b'{}')
    open(M.S+'tocancipa.js','w').write("// Generated by tools/circunvalar/norte/autopista.py: the Autopista Norte from La Caro to\n// Tocancipá and Sesquilé, around its own origin (EPSG:9377 %d, %d). TCN runs north and TCS, south.\n"%(E0,N0)
      +'export const roads=%s\n'%js(v)+'export const tiles=%s\n'%js({k:M.CARPETA+'z-%s.bin'%k for k in L})+'export const photographs=%s\n'%js(F)+'export const relief=%s\n'%js(M.REL)+'export const cover=%s\n'%js(dict(x=PJ.COB['x'],z=PJ.COB['z'],step=4,nx=PJ.COB['nx'],nz=PJ.COB['nz'])))
    print(sum(os.path.getsize(f) for f in glob.glob(M.PUB+'*'))/1e6,'MB')
if __name__=='__main__':
    t0=time.time()
    def paso(f,*a):t=time.time();f(*a);print('   ',getattr(f,'__name__','?'),round(time.time()-t,1),flush=True)
    for f in glob.glob(M.PUB+'*.bin'):os.remove(f)
    PJ.TIPO.update(raceway=(11,'asfalto_gris'));busca_pasos();print('pasos',[p['id'] for p in PASOS])
    PJ.W={i:w for i,w in W.items() if i not in PJ.AUTO and i not in USADAS and i not in SOBRAN and not w.get('tags',{}).get('tunnel') and not w.get('tags',{}).get('bridge')}
    paso(PJ.trazos);M.KB[:]=0;paso(via);paso(pintura);paso(terr);paso(M.lejos);paso(PJ.laterales);PJ.calles();paso(roca);paso(pasos);paso(taj);PJ.NA=len(R_['avisos'])+2*len(VALLAS)+len(PORTICOS);paso(plaza);paso(reserva);paso(caseria);castillo.castillo(PJ)
    PJ.NA=len(R_['avisos'])+2*len(VALLAS)+len(PORTICOS);paso(barandas);paso(lados);paso(luces);ev=PJ.EVITA;PJ.EVITA=lambda p:ev(p)&(~separador(p,0)|(NUEVO[EJE.query(p)[1]]&separador(p,9)));paso(PJ.luz);PJ.EVITA=ev;PJ.UNICO=np.ones(n,bool);PJ.ROT.update({'speed-limit-80':43,'speed-limit-70':44,'side-road-acute-right':45,'side-road-perpendicular-right':45,'merges-right':38,'double-curve-first-right':23,'double-curve-first-left':24,'no-u-turn':7,'bicycles':35});ev2=PJ.EVITA;PJ.EVITA=lambda p:ev2(p)&~np.any([t.query(p)[0]<MEDIO[t.query(p)[1]+i0]+.35 for t,i0 in zip(KS,INI)],0);paso(PJ.senales);tot_=PJ.NA;PJ.NA=len(R_['avisos']);PJ.letreros();PJ.NA=tot_;paso(vallas);paso(porticos);paso(PJ.cobertura);paso(cobertura2);paso(plantas);paso(choques);paso(salida);print('FIN',round(time.time()-t0))
