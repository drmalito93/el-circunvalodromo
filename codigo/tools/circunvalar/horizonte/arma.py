"""Bogota mas alla del mapa: suelo, torres y luces de la ciudad de fondo. Escribe public/circunvalar/horizonte/.
Se corre desde la carpeta con ed.json, calles.json, dem.npy y s2.npy (ver LEEME.md)."""
import gzip,json,os,re,sys
import numpy as np,shapely
from scipy.ndimage import gaussian_filter,percentile_filter,maximum_filter,minimum_filter,map_coordinates
from scipy.spatial import Delaunay,cKDTree
from PIL import Image
C=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../..'));P=C+'/public/circunvalar/';SAL=P+'horizonte/'
CAJA=(4838000,2040000,4888000,2110000)
az=np.random.default_rng(7);liso=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
# ---------------------------------------------------------------- relieve: Copernicus ve techos y copas; en el plano se toma la parte baja
DX0,DY1=4826000,2116000
D=np.load('dem.npy');bajo=gaussian_filter(percentile_filter(D,15,11),2.5)
ancho=gaussian_filter(maximum_filter(D[::2,::2],17)-minimum_filter(D[::2,::2],17),6).repeat(2,0).repeat(2,1)[:D.shape[0],:D.shape[1]]
D=bajo+(D-bajo)*liso(45,130,ancho)
def cop(E,N):return map_coordinates(D,[(DY1-N)/32-.5,(E-DX0)/32-.5],order=1,mode='nearest')
def malla(f,x,z,paso,nx):
    h=np.frombuffer(f,'<u2').reshape(-1,nx)/8.
    return (lambda X,Z:map_coordinates(h,[(Z-z)/paso,(X-x)/paso],order=1,mode='nearest')),(x,z,x+(nx-1)*paso,z+(h.shape[0]-1)*paso)
ideca,ID=malla(open(P+'far.bin','rb').read(),-6774,-8502,16,769)
sep,SD=malla(gzip.open(P+'septima/relieve.bin').read(),-7424,-16928,32,465)
E0,N0=4882287.25,2069369.98
g=az.uniform([0,-8000],[5400,9500],(4000,2));df=cop(E0-g[:,0],g[:,1]+N0)-ideca(g[:,0],g[:,1]);SESGO=np.median(df);print('Copernicus menos IDECA',np.percentile(df,[5,50,95]).round(1))
def en(q,x,z,m=0):return (x>=q[0]+m)&(x<=q[2]-m)&(z>=q[1]+m)&(z<=q[3]-m)
TIERRAS=dict(
 bogota=dict(o=(E0,N0),h=ideca,hd=ID,tapa=[(-2564,-3930,1345,5311),(1241,-6575,5287,7565)]),
 septima=dict(o=(4885500.,2085000.),h=sep,hd=SD,tapa=[(-7424,-16928,7400,16840)]))
def altura(t,x,z):
    """del modelo que ya usa el juego donde lo hay, con una franja de paso hacia Copernicus"""
    a=cop(t['o'][0]-x,z+t['o'][1])-SESGO;q=t['hd'];b=np.minimum(np.minimum(x-q[0],q[2]-x),np.minimum(z-q[1],q[3]-z))
    return np.where(b>0,a+(t['h'](x,z)-a)*liso(0,900 if t['o'][0]==E0 else 1,b),a)
def ejes(n):
    s=json.load(open('ejes.json'));return np.array(s[n])
def escribe(nm,cab,cols):
    h=json.dumps(cab).encode();h+=b' '*(-(len(h)+4)%8);b=len(h).to_bytes(4,'little')+h
    for c in cols:c=np.ascontiguousarray(c).tobytes();b+=c+b'\0'*(-len(c)%4)
    open(SAL+nm,'wb').write(gzip.compress(b,9,mtime=0));print(nm,cab,os.path.getsize(SAL+nm)//1024,'KB')
def suelo(nm,t,via):
    x0,x1,z0,z1=t['o'][0]-CAJA[2],t['o'][0]-CAJA[0],CAJA[1]-t['o'][1],CAJA[3]-t['o'][1];K=cKDTree(via)
    dentro=lambda x,z,m:np.any([en(q,x,z,m) for q in t['tapa']],0)
    bor=[]
    for a,b,c,d in t['tapa']:
        for m in(40,240):
            u=np.arange(a+m,c-m+1,(c-a-2*m)/round((c-a-2*m)/250));v=np.arange(b+m,d-m+1,(d-b-2*m)/round((d-b-2*m)/250))
            bor+=[np.c_[u,0*u+b+m],np.c_[u,0*u+d-m],np.c_[0*v+a+m,v],np.c_[0*v+c-m,v]]
    bor=np.concatenate(bor);bor=bor[~dentro(bor[:,0],bor[:,1],245)]
    gx,gz=np.meshgrid(np.linspace(x0,x1,18),np.linspace(z0,z1,24));V=np.r_[np.c_[gx.ravel(),gz.ravel()],bor]
    sx,sz=np.meshgrid(np.arange(x0+40,x1,80),np.arange(z0+40,z1,80));S=np.c_[sx.ravel(),sz.ravel()];S=S[~dentro(S[:,0],S[:,1],100)];hs=altura(t,*S.T);dis=np.maximum(K.query(S)[0],1500);tol=2+dis*.0018*np.where(S[:,0]>t["o"][0]-4843500,4,1)
    for it in range(40):
        V=np.unique(V.round(),axis=0);T=Delaunay(V);hv=altura(t,*V.T);f=T.find_simplex(S);ok=f>=0;A=T.transform[f[ok]];b=np.einsum('ijk,ik->ij',A[:,:2],S[ok]-A[:,2]);b=np.c_[b,1-b.sum(1)]
        e=np.abs((hv[T.simplices[f[ok]]]*b).sum(1)-hs[ok])/tol[ok];o=np.argsort(-e);fo=f[ok][o];_,k=np.unique(fo,return_index=True);k=k[e[o][k]>1]
        if len(k)<30 or len(V)>30000:break
        V=np.r_[V,S[ok][o[k]]]
    F=T.simplices;c=V[F].mean(1);F=F[~dentro(c[:,0],c[:,1],150)]
    y=hv-np.where(dentro(V[:,0],V[:,1],200),14,0)
    # caras hacia arriba y de lo mas lejano a lo mas cercano
    a,b_,c_=V[F[:,0]],V[F[:,1]],V[F[:,2]];s=(b_-a)[:,0]*(c_-a)[:,1]-(b_-a)[:,1]*(c_-a)[:,0]>0;F[s]=F[s][:,[0,2,1]]
    F=F[np.argsort(-K.query(V[F].mean(1))[0])];u,F=np.unique(F,return_inverse=True);F=F.reshape(-1,3);V,y=V[u],y[u];print(nm,'iteraciones',it,'vertices',len(V),'triangulos',len(F))
    assert len(V)<65536
    q=np.r_[V/2].round().astype('<i2');escribe(nm+'-suelo.bin',dict(n=len(V),f=len(F)),[q[:,0],q[:,1],(y*8).round().astype('<u2'),F.astype('<u2').ravel()])
def edificios():
    R=json.load(open('ed.json'));o=[]
    for a,r in R:
        p=shapely.Polygon(r[0])
        if not p.is_valid:p=p.buffer(0)
        if p.is_empty or p.area<60:continue
        q=shapely.get_coordinates(p.minimum_rotated_rectangle)
        if len(q)<4:continue
        l=q[1]-q[0];m=q[2]-q[1];w,d=np.hypot(*l),np.hypot(*m);k=np.sqrt(min(1,max(.35,p.area/(w*d))));c=q[:4].mean(0)
        o.append((c[0],c[1],w*k,d*k,np.arctan2(l[1],l[0]),a['CONNPISOS'],int(a['LOTECODIGO'][:9] or 0) if a['LOTECODIGO'].strip()[:9].isdigit() else 0))
    o=np.array(o);print('edificios',len(o));return o
def casas():
    """Los barrios bajos: cada manzana del catastro, partida en tramos de unos 50 m de casas de dos y tres pisos"""
    A=np.nan_to_num(np.load('s2.npy'));o=[]
    for r in json.load(open('manzanas.json')):
        if len(r)<4:continue
        p=shapely.Polygon(r).buffer(0)
        if not 500<p.area<60000:continue
        c=shapely.get_coordinates(p.representative_point())[0];j,i=int((2116000-c[1])/20),int((c[0]-4826000)/20);v=A[:,max(j-1,0):j+2,max(i-1,0):i+2]
        if not v.size or v[1].mean()>v[0].mean()*1.06:continue   # verde: parque o lote
        q=shapely.get_coordinates(p.minimum_rotated_rectangle);l,m=q[1]-q[0],q[2]-q[1]
        if np.hypot(*l)<np.hypot(*m):q=q[[1,2,3,0]];l,m=q[1]-q[0],q[2]-q[1]
        w,d=np.hypot(*l),np.hypot(*m);k=np.sqrt(min(1,p.area/(w*d)))*.96;c=q[:4].mean(0);n=max(1,round(w*k/50));u=l/w
        for g in range(n):
            e=c+u*((g+.5)/n-.5)*w*k;o.append((e[0],e[1],w*k/n,min(d*k,250),np.arctan2(u[1],u[0]),az.choice([5.6,6.2,8.4,8.9,11.3],p=[.2,.3,.25,.15,.1])))
    print('casas',len(o));return np.array(o)
def torres(nm,t,via,B,H):
    K=cKDTree(via);x,z=t['o'][0]-B[:,0],B[:,1]-t['o'][1];d=K.query(np.c_[x,z])[0];f=B[:,5];ar=B[:,2]*B[:,3]
    if nm=='bogota':fuera=~np.any([en(q,x,z,0) for q in t['tapa']],0);piso=np.interp(d,[0,6000,9000,14000,22000],[5,5,7,9,12])
    else:
        fuera=(d>432)&~((x>-1800)&(x<-1080)&(z>-3900)&(z<-3050));piso=np.interp(d,[0,4000,7000,12000,20000],[5,5,8,10,14])
    k=fuera&(f>=piso)&(ar*f>1200)&(d<30000);x,z,d,f,b=x[k],z[k],d[k],f[k],B[k]
    i=np.argsort(-d);x,z,d,f,b=x[i],z[i],d[i],f[i],b[i];y=altura(t,x,z)-2
    # material: la misma manzana suele ser un solo conjunto y repite color
    s=(b[:,6].astype('i8')*2654435761%2**32)/2**32;u=az.random(len(b))
    cla=np.where((f>=11)&(u<.16)&(b[:,2]*b[:,3]>500),3,np.select([s<.5,s<.68,s<.9],[0,1,2],4));tono=(s*997%1*.6+u*.4)
    print(nm,'torres',len(x),'por distancia',np.histogram(d,[0,2e3,4e3,6e3,9e3,14e3,3e4])[0],'clases',np.bincount(cla))
    alto=f*2.95+3.5
    xh,zh=t['o'][0]-H[:,0],H[:,1]-t['o'][1];dh=K.query(np.c_[xh,zh])[0]
    k=(~np.any([en(q,xh,zh,0) for q in t['tapa']],0)&(dh<7600)) if nm=='bogota' else (dh>455)&(dh<5500)&~((xh>-1800)&(xh<-1080)&(zh>-3900)&(zh<-3050))
    n=k.sum();print(nm,'tramos de casas',n);x,z,d=np.r_[x,xh[k]],np.r_[z,zh[k]],np.r_[d,dh[k]];b=np.r_[b[:,:5],H[k][:,:5]];alto=np.r_[alto,H[k][:,5]+2];cla=np.r_[cla,np.full(n,5)];tono=np.r_[tono,az.random(n)];y=np.r_[y,altura(t,xh[k],zh[k])-2]
    i=np.argsort(-d);x,z,b,alto,cla,tono,y=x[i],z[i],b[i],alto[i],cla[i],tono[i],y[i]
    escribe(nm+'-torres.bin',dict(n=len(x)),[(x/2).round().astype('<i2'),(z/2).round().astype('<i2'),(y*8).round().astype('<u2'),np.clip(b[:,2].round(),4,255).astype('u1'),np.clip(b[:,3].round(),4,255).astype('u1'),np.clip(alto,0,255).round().astype('u1'),((-b[:,4]%np.pi)/np.pi*256).astype('i4').astype('u1'),(cla*32+(tono*31).astype(int)).astype('u1')])
def luces(nm,t,via):
    pts=[];cl=[]
    for c,q in json.load(open('calles.json')):
        q=np.array(q,float);d=np.r_[0,np.cumsum(np.hypot(*np.diff(q,axis=0).T))];paso={1:55,2:90}.get(c,190)
        s=np.arange(az.random()*paso,d[-1],paso)
        if len(s):pts.append(np.c_[np.interp(s,d,q[:,0]),np.interp(s,d,q[:,1])]);cl+=[1 if c==1 else 2 if c==2 else 3]*len(s)
    p=np.concatenate(pts);cl=np.array(cl);x,z=t['o'][0]-p[:,0],p[:,1]-t['o'][1];d=cKDTree(via).query(np.c_[x,z])[0]
    fuera=~np.any([en(q,x,z,0) for q in t['tapa']],0) if nm=='bogota' else d>450
    # lejos se funden: quedan menos, y cada una vale por varias
    k=fuera&(d<26000)&(az.random(len(d))<np.interp(d,[0,5000,14000,26000],[1,.85,.5,.35]));x,z,cl=x[k],z[k],cl[k]
    print(nm,'luces',len(x),np.bincount(cl));escribe(nm+'-luces.bin',dict(n=len(x)),[(x/2).round().astype('<i2'),(z/2).round().astype('<i2'),((altura(t,x,z)+8)*8).round().astype('<u2'),(cl*64+az.integers(0,64,len(x))).astype('u1')])
def franja():
    """Al norte de la ciudad cercana (x 2068 a 5290, z 6640 a 7565) el modelo del juego se acaba antes que `tapa` y se veia el cielo.
    Agrega ahi suelo, edificios y luces al final de los archivos ya hechos; `franja` en el encabezado dice cuantos son."""
    t=TIERRAS['bogota'];az=np.random.default_rng(11)
    def lee(nm,tipos):
        b=gzip.decompress(open(SAL+nm,'rb').read());i=4+int.from_bytes(b[:4],'little');cab=json.loads(b[4:i]);v=cab.pop('franja',{});c=[]
        for d,k,m in tipos:
            q=np.frombuffer(b,d,cab[k]*m,i);i+=-(-q.nbytes//4)*4;c.append(q[:(cab[k]-v.get(k,0))*m])
        for k in v:cab[k]-=v[k]
        return cab,c
    def pega(nm,cab,c,mas):
        n=len(mas[0]);cab=dict(cab,franja=dict(n=n));cab['n']+=n;return cab,[np.r_[a,np.asarray(b).astype(a.dtype)] for a,b in zip(c,mas)]
    lugar=lambda x,z,y:[(x/2).round(),(z/2).round(),(y*8).round()];L=[('<i2','n',1),('<i2','n',1),('<u2','n',1)]
    def tela(x0,x1,z0,z1,nx,nz,alto):
        X,Z=(q.ravel() for q in np.meshgrid(np.linspace(x0,x1,nx),np.linspace(z0,z1,nz)));k=np.arange((nz-1)*nx).reshape(nz-1,nx)[:,:-1].ravel()
        return X,Z,altura(t,X,Z)-np.where(alto(X,Z),0,5),np.c_[k,k+nx,k+1,k+1,k+nx,k+nx+1].reshape(-1,3)[::-1]
    # el del norte, y al sur una orilla que tapa los dientes de la costura; 5 m por debajo donde ya hay suelo
    a,b=tela(1200,5330,6600,7625,35,10,lambda X,Z:(Z>=6700)&(X>=2120)),tela(1200,5330,-6640,-6380,35,4,lambda X,Z:X<0)
    X,Z,y=(np.r_[p,q] for p,q in zip(a[:3],b[:3]));F=np.r_[a[3],b[3]+len(a[0])]
    cab,c=lee('bogota-suelo.bin',L+[('<u2','f',3)]);F=F+cab['n'];cab,m=pega('',cab,c[:3],lugar(X,Z,y));cab['franja']['f']=len(F);cab['f']+=len(F)
    escribe('bogota-suelo.bin',cab,m+[np.r_[c[3],F.ravel().astype('<u2')]])
    aqui=lambda x,z:(x>2110)&(x<5287)&(z>6675)&(z<7565);B,H=edificios(),casas();a=lambda q:aqui(t['o'][0]-q[:,0],q[:,1]-t['o'][1])
    B=B[a(B)&(B[:,5]>=5)&(B[:,2]*B[:,3]*B[:,5]>1200)];H=H[a(H)];n,h=len(B),len(H);print('franja: edificios',n,'casas',h)
    s=(B[:,6].astype('i8')*2654435761%2**32)/2**32;w=az.random(n);cla=np.r_[np.where((B[:,5]>=11)&(w<.16)&(B[:,2]*B[:,3]>500),3,np.select([s<.5,s<.68,s<.9],[0,1,2],4)),np.full(h,5)];tono=np.r_[s*997%1*.6+w*.4,az.random(h)]
    alto=np.r_[B[:,5]*2.95+3.5,H[:,5]+2];b=np.r_[B[:,:5],H[:,:5]];x,z=t['o'][0]-b[:,0],b[:,1]-t['o'][1]
    i=np.argsort(-z);x,z,b,alto,cla,tono=x[i],z[i],b[i],alto[i],cla[i],tono[i]
    escribe('bogota-torres.bin',*pega('',*lee('bogota-torres.bin',L+[('u1','n',1)]*5),lugar(x,z,altura(t,x,z)-2)+[np.clip(b[:,2].round(),4,255),np.clip(b[:,3].round(),4,255),np.clip(alto,0,255).round(),((-b[:,4]%np.pi)/np.pi*256).astype('i4')%256,cla*32+(tono*31).astype(int)]))
    p=[];cl=[]
    for c,q in json.load(open('calles.json')):
        q=np.array(q,float);d=np.r_[0,np.cumsum(np.hypot(*np.diff(q,axis=0).T))];paso={1:55,2:90}.get(c,190);r=np.arange(az.random()*paso,d[-1],paso)
        if len(r):p.append(np.c_[np.interp(r,d,q[:,0]),np.interp(r,d,q[:,1])]);cl+=[1 if c==1 else 2 if c==2 else 3]*len(r)
    p=np.concatenate(p);x,z=t['o'][0]-p[:,0],p[:,1]-t['o'][1];k=aqui(x,z);x,z,cl=x[k],z[k],np.array(cl)[k];print('franja: luces',len(x))
    escribe('bogota-luces.bin',*pega('',*lee('bogota-luces.bin',L+[('u1','n',1)]),lugar(x,z,altura(t,x,z)+8)+[cl*64+az.integers(0,64,len(x))]))
def foto():
    A=np.nan_to_num(np.load('s2.npy'));i0=(CAJA[0]-4826000)//20;j0=(2116000-CAJA[3])//20
    A=np.clip(A[:,j0:j0+(CAJA[3]-CAJA[1])//20,i0:i0+(CAJA[2]-CAJA[0])//20],0,255).astype('u1').transpose(1,2,0)
    # el occidente queda a la derecha en el juego: x crece hacia alla
    Image.fromarray(A[::-1,::-1]).resize((2048,2816),Image.LANCZOS).save(SAL+'sabana.webp',quality=72,method=6);print('foto',os.path.getsize(SAL+'sabana.webp')//1024,'KB')
if __name__=='__main__':
    que=sys.argv[1:] or ['suelo','torres','luces','franja','foto'];os.makedirs(SAL,exist_ok=True)
    B,H=(edificios(),casas()) if 'torres' in que else (None,None)
    for nm,t in TIERRAS.items():
        v=ejes(nm)
        if 'suelo' in que:suelo(nm,t,v)
        if 'torres' in que:torres(nm,t,v,B,H)
        if 'luces' in que:luces(nm,t,v)
    if 'franja' in que:franja()
    if 'foto' in que:foto()
