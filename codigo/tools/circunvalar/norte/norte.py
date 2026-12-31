# Genera la region norte: via, terreno, agua, casas, cercas, postes, senales, plantas.
import sys,os,re,io,gzip,collections,base64
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from eje_perfil import *
from region import NOMBRE,CARPETA
import shapely,pandas as pd
from scipy.spatial import Delaunay
from PIL import Image
J=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..');PUB=J+'/public'+CARPETA;os.makedirs(PUB,exist_ok=True)
fuente=open(J+'/tools/circunvalar/filo.py').read()
CELDA,LOSA=256,1024;grupos=collections.OrderedDict()
for f in('agrega','columna','guarda','empaca'):
    i=fuente.index('def '+f+'(');m=re.compile(r'\n(?=\S)').search(fuente,i+5);exec(fuente[i:m.start()])
S=J+'/src/circunvalar/';_b=json.loads(re.search(r'sheets=(.*)',open(S+'pista.js').read())[1]);_l=json.loads(re.search(r'layers=(.*)',open(S+'cerros.js').read())[1])
CAPA={k:{n:i for i,n in enumerate(_b[k]+['']*(_l[k]['from']-len(_b[k]))+_l[k]['names']) if n} for k in 'abc'}
R=np.random.default_rng(7)
def ruido(x,z,p,seed=0):
    g=np.random.default_rng(seed).random((256,256));return map_coordinates(g,[np.asarray(z)/p%256,np.asarray(x)/p%256],order=1,mode='grid-wrap')
sm=lambda t:np.clip(t,0,1)**2*(3-2*np.clip(t,0,1))
# ---------------------------------------------------------------- eje
Z=np.load('o/eje.npz');Q,Y,PE,HD=Z['q'],Z['y'],Z['pe'],Z['h'];n=len(Q)
FW=np.c_[np.sin(HD),-np.cos(HD)];RT=np.c_[np.cos(HD),np.sin(HD)]
s=np.arange(n);SEC=R_['sec']
SEC_I=np.searchsorted([a for a,_,_ in SEC],s,'right')-1
MEDIO=g1(np.array([h for *_,h in SEC])[SEC_I],12);MEDIO=np.round(MEDIO*20)/20
_c=np.load('centros.npy');_d,_i=cKDTree(Q).query(_c);_k=np.convolve(np.bincount(_i[_d<38],minlength=n),np.ones(121),'same')>=8;_k[:R_['sin_pueblo']]=False
from scipy.ndimage import binary_closing as _bc
PUEBLO=binary_opening(_bc(_k,np.ones(221)),np.ones(151));print('pueblos',[(int(a),int(b)) for a,b in zip(np.where(np.diff(PUEBLO.astype(int))==1)[0],np.where(np.diff(PUEBLO.astype(int))==-1)[0])])
BANQ=np.where(PUEBLO,1.9,2.6)   # anden o berma
EJE=cKDTree(Q);DT,AG,EMB,NIV=terreno()
ORILLA=Raster(binary_dilation(AG.a>.3,iterations=14).astype('f4'),16)   # cerca del embalse nada queda por debajo del agua
def cerca(x,z):
    d,i=EJE.query(np.c_[x,z]);lat=(x-Q[i,0])*RT[i,0]+(z-Q[i,1])*RT[i,1];return d,i,lat
borde=lambda i:MEDIO[i]+BANQ[i]
def y_via(i,lat):return Y[i]+PE[i]*lat-.02*np.abs(lat)
def perfil(i,lat):   # altura de la franja construida
    a=np.abs(lat);h=MEDIO[i];y=Y[i]+PE[i]*np.clip(lat,-h,h)-.02*np.minimum(a,h)
    b=PUEBLO[i];return y+np.where(b,KB[(np.asarray(lat)>0).astype(int),i]*(a>h+.02),-.06*np.clip(a-h,0,.9)-.09*np.clip(a-h-.9,0,2))
KB=np.full((2,n),.15)   # alto del sardinel; baja a cero en las bocacalles
SUB=cKDTree(Q[::4]);
def suelo_(x,z):
    x,z=np.asarray(x,'f8'),np.asarray(z,'f8');y=DT(x,z)+(ruido(x,z,31,1)-.5)*1.0*1+(ruido(x,z,9,2)-.5)*.35
    agua=AG(x,z);y=np.where(agua>.02,np.where(agua>.5,NIV-3,NIV-.6+(.5-agua)*3),np.where((y>NIV-8)&(ORILLA(x,z)>.5),np.maximum(y,NIV+.35),y))
    d,i,lat=cerca(x,z);k=d<95;yv=np.zeros_like(y)
    if k.any():
        dd,ii=SUB.query(np.c_[x[k],z[k]],k=40);w=1/np.maximum(dd-3,.4)**4;jj=ii*4
        yv[k]=(w*(Y[jj]-.02*MEDIO[jj]-.06*.9-.09*1.7*1+PE[jj]*0)).sum(1)/w.sum(1)
        kk=np.where(k)[0];p=np.clip((20-d[kk])/14,0,1);yv[kk]+=p*PE[i[kk]]*np.clip(lat[kk],-MEDIO[i[kk]],MEDIO[i[kk]])
        yv[kk]+=p*np.where(PUEBLO[i[kk]],.3,0)
    D=np.clip(6+1.7*np.abs(y-yv),10,72);t=sm((d-borde(i))/D);return np.where(k,yv+(y-yv)*t,y)
def suelo(x,z):
    """el terreno, con la explanada que la region pida: corte y relleno en talud alrededor de un rectangulo"""
    y=suelo_(x,z)
    if 'explanada' not in R_:return y
    (x0,z0),(vx,vz),u0,u1,v0,v1,h=R_['explanada'];x,z=np.asarray(x)-x0,np.asarray(z)-z0;v=x*vx+z*vz;u=-x*vz+z*vx
    d=np.hypot(np.maximum(np.maximum(u0-u,u-u1),0),np.maximum(np.maximum(v0-v,v-v1),0));w=np.clip((60-d)/20,0,1)
    return y+(np.clip(y,h-.22*d,h+.35*d)-y)*w
# ---------------------------------------------------------------- mallas
def normales(p,f):
    g=np.cross(p[f[:,1]]-p[f[:,0]],p[f[:,2]]-p[f[:,0]]);f=np.where((g[:,1]<0)[:,None],f[:,::-1],f);g=np.where((g[:,1]<0)[:,None],-g,g)
    N_=np.zeros_like(p)
    for k in range(3):np.add.at(N_,f[:,k],g)
    return N_/np.maximum(np.linalg.norm(N_,axis=1,keepdims=True),1e-9),f
def cinta(st,cols,uvs,capa,t='suelo',k='a',pp=None):
    """st: estaciones; cols: lista de (lateral[n], y[n]); uvs: u por columna"""
    m,c=len(st),len(cols);P=np.zeros((m,c,3));UV=np.zeros((m,c,2))
    for j,(lat,y) in enumerate(cols):
        P[:,j,0]=Q[st,0]+RT[st,0]*lat;P[:,j,2]=Q[st,1]+RT[st,1]*lat;P[:,j,1]=y;UV[:,j,0]=uvs[j][0] if isinstance(uvs[j],tuple) else uvs[j];UV[:,j,1]=(st/pp)
    a=(np.arange(m-1)[:,None]*c+np.arange(c-1)).ravel();f=np.r_[np.c_[a,a+1,a+c+1],np.c_[a,a+c+1,a+c]]
    p=P.reshape(-1,3);N_,f=normales(p,f);agrega(p,N_,UV.reshape(-1,2)-np.array([0,np.floor(UV[...,1].min())]),f,t,k,capa)
def ancho_libre(lado,w):
    """que la franja no se cruce con otra pierna de la via ni pase el centro de la curva"""
    c=Z['c']*lado;r=np.where(c>1e-3,1/np.maximum(c,1e-3),1e9);return np.minimum(w,np.maximum(r-2.5,MEDIO+.6))
PASO=2
def via():
    fin=[a for a,_,_ in SEC[1:]]+[n-1]
    for (a,capa,_),b in zip(SEC,fin):
        for c0 in range(a,b,256):
            st=np.unique(np.r_[np.arange(c0,min(c0+256,b),PASO),min(c0+256,b)]);h=MEDIO[st]
            cinta(st,[(-h,y_via(st,-h)),(0*h,Y[st]),(h,y_via(st,h))],[0.004,.5,.996],CAPA['a'][capa],pp=28)
    for lado in(-1,1):
        w1=ancho_libre(lado,MEDIO+.9);w2=ancho_libre(lado,MEDIO+BANQ)
        for tipo in(False,True):
            k=PUEBLO==tipo;ini=np.where(k&~np.r_[False,k[:-1]])[0];fi=np.where(k&~np.r_[k[1:],False])[0]
            for a,b in zip(ini,fi):
                b=min(b+1,n-1)
                for c0 in range(a,b,256):
                    st=np.unique(np.r_[np.arange(c0,min(c0+256,b),PASO),min(c0+256,b)]);h=MEDIO[st];o=[]
                    if tipo:
                        yb=y_via(st,lado*h);w=w2[st];kb=KB[int(lado>0)][st];o=[(lado*(h-.0),yb-.02),(lado*(h+.01),yb+kb)];q=[(lado*(h+.01),yb+kb),(lado*(h+.18),yb+kb)]
                        cinta(st,o if lado>0 else o[::-1],[0,.1],CAPA['b']['concreto'],k='b',pp=2)
                        cinta(st,q if lado>0 else q[::-1],[0,.1],CAPA['b']['concreto'],k='b',pp=2)
                        q=[(lado*(h+.18),yb+kb),(lado*w,yb+kb+.02)];cinta(st,q if lado>0 else q[::-1],[(0,),(.9,)],CAPA['a']['anden'],pp=2)
                        q=[(lado*w,yb+kb+.02),(lado*(w+.02),yb-.5)];cinta(st,q if lado>0 else q[::-1],[(0,),(.3,)],CAPA['b']['concreto'],k='b',pp=2)
                        for j in ([0] if c0==a else [])+([-1] if st[-1]==b else []):
                            e=st[j];x0,x1=Q[e]+RT[e]*lado*MEDIO[e],Q[e]+RT[e]*lado*(w[j]+.02);y0,y1=yb[j]-.5,yb[j]+kb[j]+.02
                            v=np.array([[x0[0],y0,x0[1]],[x1[0],y0,x1[1]],[x1[0],y1,x1[1]],[x0[0],y1,x0[1]]])
                            for sg in(1,-1):agrega(v,np.tile([FW[e,0]*sg,0,FW[e,1]*sg],(4,1)),np.array([[0,.3],[1,.3],[1,0],[0,0]]),np.array([[0,1,2],[0,2,3]])[:,::1 if sg>0 else -1] if np.cross(v[1]-v[0],v[2]-v[0])@np.array([FW[e,0],0,FW[e,1]])>0 else np.array([[0,1,2],[0,2,3]])[:,::-1 if sg>0 else 1],'suelo','b',CAPA['b']['concreto'])
                    else:
                        yb=y_via(st,lado*h);g=PE[st]*0
                        L=[(lado*h,yb),(lado*w1[st],yb-.054),(lado*w2[st],yb-.054-.09*np.maximum(w2[st]-w1[st],0)),(lado*(w2[st]+.05),yb-.9)]
                        U=[0,.22,.62,.8]
                        if lado<0:L,U=L[::-1],U[::-1]
                        cinta(st,L,U,CAPA['a']['paramo' if a>=R_['paramo'] else 'pasto'],pp=4)
                        # fleco de pasto sobre la orilla del asfalto
                        fila=2 if c0>=R_['paramo'] else 0;ds=[(lado*(h-.55),y_via(st,lado*(h-.55))+.012),(lado*(h+.64),yb-.018)]
                        v=[(fila+.9)/6,(fila+.05)/6]
                        P=np.zeros((len(st),2,3));UV=np.zeros((len(st),2,2))
                        for j,(lat,y) in enumerate(ds):
                            P[:,j]=np.c_[Q[st,0]+RT[st,0]*lat,y,Q[st,1]+RT[st,1]*lat];UV[:,j]=np.c_[(st-c0)/9.+(3.3 if lado>0 else 0),np.full(len(st),v[j])]
                        m=len(st);q=(np.arange(m-1)*2);f=np.r_[np.c_[q,q+1,q+3],np.c_[q,q+3,q+2]];p=P.reshape(-1,3);N_,f=normales(p,f)
                        agrega(p,N_*[1,1,1],UV.reshape(-1,2),f,'marca','bordes',0)
# ---------------------------------------------------------------- terreno
MALLA={}
def puntos():
    L=[]
    B=[(-26000,0)];x0,x1,z0,z1=Q[:,0].min()-1500,Q[:,0].max()+1500,Q[:,1].min()-1500,Q[:,1].max()+1500
    for paso,a,b in((6,8.5,46),(13,46,190),(28,190,600),(64,600,1450)):
        X,Zz=np.meshgrid(np.arange(x0,x1,paso),np.arange(z0,z1,paso));P=np.c_[X.ravel(),Zz.ravel()]
        P=P[EJE.query(P,distance_upper_bound=b+20)[0]<b+20];P=P+(R.random(P.shape)-.5)*paso*.62
        d,i=EJE.query(P);L.append(P[(d>=a+(0 if a>9 else borde(i)-6.1))&(d<b)])
    st=np.arange(0,n,3)
    for lado in(-1,1):
        w=ancho_libre(lado,MEDIO+BANQ)[st]
        for extra in(0,2.4):
            P=Q[st]+RT[st]*(lado*(w+extra))[:,None];d,i=EJE.query(P);L.append(P[d>w+extra-.12])
    return np.vstack(L)
def terr():
    P=puntos();y=suelo(P[:,0],P[:,1])
    d,i,lat=cerca(P[:,0],P[:,1]);k=d<borde(i)+.1;y[k]=perfil(i[k],lat[k])
    t=Delaunay(P);f=t.simplices;p3=np.c_[P[:,0],y,P[:,1]];c=P[f].mean(1);d,i=EJE.query(c)
    e=np.linalg.norm(P[f]-P[np.roll(f,1,1)],axis=2).max(1)
    ok=(d>borde(i)-.05)&(d<1440)&(e<230)
    N_,f2=normales(p3,f[ok]);print('terreno',len(P),len(f2));d=d[ok];c=c[ok]
    MALLA.update(t=t,p=p3)
    HX=4096
    hoja=np.floor(c/HX).astype(int)
    for a,b in np.unique(hoja,axis=0):
        for t_,m in(('suelo',d<105),('lejos',d>=105)):
            g=(hoja[:,0]==a)&(hoja[:,1]==b)&m
            if g.any():agrega(p3,N_,np.zeros((len(P),2)),f2[g],t_,'o-'+R_['hoja']+'%d_%d'%(a,b),0,celda=256 if t_=='suelo' else 512)
    HOJAS.extend(map(tuple,np.unique(hoja,axis=0).tolist()))
HOJAS=[]
def en_malla(x,z):
    """altura de lo que se dibuja"""
    x,z=np.asarray(x,'f8'),np.asarray(z,'f8');t,p=MALLA['t'],MALLA['p'];P=np.c_[x,z];k=t.find_simplex(P);T_=t.transform[k];b=np.einsum('ijk,ik->ij',T_[:,:2],P-T_[:,2]);b=np.c_[b,1-b.sum(1)]
    y=(p[t.simplices[k],1]*b).sum(1);d,i,lat=cerca(x,z);w=d<borde(i);return np.where(w,perfil(i,lat),np.where(k<0,suelo(x,z),y))
def lejos():
    x0,x1,z0,z1=E0-bx1+60,E0-bx0-60,by0-N0+60,by1-N0-60
    X,Zz=np.meshgrid(np.arange(x0,x1,128.),np.arange(z0,z1,128.));m,c=X.shape
    x,z=X.ravel(),Zz.ravel();y=DT(x,z);y=np.where(AG(x,z)>.3,NIV-6,y)
    # Queda justo por debajo del terreno fino, para que no asome ni deje huecos en las lomas.
    P=MALLA['p'];u,v=(P[:,0]-x0)/128,(P[:,2]-z0)/128;i,j=np.floor(u).astype(int),np.floor(v).astype(int);u,v=u-i,v-j;k=i+j*c
    alto_=u>=v;N3=np.stack([k,np.where(alto_,k+1,k+c+1),np.where(alto_,k+c+1,k+c)],1);B=np.stack([np.where(alto_,1-u,1-v),np.where(alto_,u-v,u),np.where(alto_,v,v-u)],1)
    for _ in range(12):
        sobra=(y[N3]*B).sum(1)-P[:,1]+1.5;baja=np.zeros(len(y))
        for q in range(3):np.maximum.at(baja,N3[:,q],np.clip(sobra,0,None)*np.minimum(1,B[:,q]*1.6))
        y-=baja

    print('lejos: baja hasta',round(float((DT(x,z)-y).max())),'m; aun asoma',round(float(sobra.max()),1))
    q=(np.arange(m-1)[:,None]*c+np.arange(c-1)).ravel();f=np.r_[np.c_[q,q+1,q+c+1],np.c_[q,q+c+1,q+c]];p=np.c_[x,y,z];N_,f=normales(p,f)
    agrega(p,N_,np.zeros((len(p),2)),f,'lejos','l-'+NOMBRE,0,archivo='lejos',celda=3072)
    # relieve de 16 m para las consultas y el mapa
    global REL;gx,gz=np.arange(np.ceil(x0/32)*32,x1,32),np.arange(np.ceil(z0/32)*32,z1,32);GX,GZ=np.meshgrid(gx,gz);H=np.vstack([suelo(GX[i:i+60].ravel(),GZ[i:i+60].ravel()).reshape(-1,len(gx)) for i in range(0,len(gz),60)])
    H=np.maximum(H,2000);REL=dict(x=float(gx[0]),z=float(gz[0]),step=32,nx=len(gx),nz=len(gz));guarda('relieve.bin',np.round(H*8).astype('<u2').tobytes())
def agua():
    m=binary_dilation(EMB,iterations=7);H,Wd=m.shape;m=m[:H//8*8,:Wd//8*8].reshape(H//8,8,Wd//8,8).max((1,3));j,i=np.where(m)
    o=[]
    for dj,di in((0,0),(0,1),(1,1),(1,0)):o.append(np.c_[E0-(bx0+(i+di)*64),np.full(len(i),NIV),by1-(j+dj)*64-N0])
    p=np.stack(o,1).reshape(-1,3);q=np.arange(len(i))*4;f=np.r_[np.c_[q,q+1,q+2],np.c_[q,q+2,q+3]];u,inv=np.unique(np.round(p,1),axis=0,return_inverse=True);f=inv.ravel()[f];N_,f=normales(u,f)
    agrega(u,N_,np.zeros((len(u),2)),f,'medio','agua',0,archivo='lejos',celda=2048)
# ---------------------------------------------------------------- fotos y cobertura
def fotos():
    s2=np.load('s2.npy')[:3];s2=np.nan_to_num(s2,nan=80)
    def corta(x1,z1,w,h,a,b):   # x1,z1: esquina noroccidental
        E=(E0-x1-bx0)/8;Nn=(by1-(z1+N0))/8;X=E+(np.arange(a)+.5)*w/a/8-.5;V=Nn+(np.arange(b)+.5)*h/b/8-.5
        gx,gv=np.meshgrid(X,V);return np.stack([map_coordinates(c,[gv,gx],order=3 if w/a<8 else 1,mode='nearest') for c in s2],-1)
    F={}
    for a,b in sorted(set(HOJAS)):
        im=corta((a+1)*4096,(b+1)*4096,4096,4096,1024,1024);im*=((58/np.maximum(G(im.mean(-1),6),8))**.65)[...,None];im+=(np.random.default_rng(abs(a*99+b)).normal(0,1,im.shape[:2])[...,None])*2.5
        nm='o-'+R_['hoja']+'%d_%d'%(a,b);Image.fromarray(np.clip(im,0,255).astype('u1')).save(PUB+nm+'.webp',quality=78,method=6);F[nm]=[CARPETA+nm+'.webp',(a+1)*4096,(b+1)*4096,-4096,-4096]
    w,h=bx1-bx0,by1-by0;im=corta(E0-bx0,by1-N0,w,h,1384,2048);im*=((58/np.maximum(G(im.mean(-1),4),12))**.35)[...,None];Image.fromarray(np.clip(im,0,255).astype('u1')).save(PUB+'lejos.webp',quality=80,method=6)
    F['l-'+NOMBRE]=[CARPETA+'lejos.webp',E0-bx0,by1-N0,-w,-h];return F
