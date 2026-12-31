"""Carrera Septima, de la Calle 92 a La Caro. El suelo sale de los poligonos de calzada, anden y separador de IDECA; los edificios,
de Catastro con sus pisos; los arboles, del inventario del Jardin Botanico. Ver LEEME.md."""
import os,sys;os.environ['REGION']='septima';sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import norte as M
from norte import *
from septima_eje import leer,mdt
from scipy.ndimage import minimum_filter1d,median_filter,uniform_filter,binary_closing
# ---------------------------------------------------------------- ejes: N, S1, S2 seguidos en un solo arreglo
LG=np.load('o/eje.npz')['largos'];INI=np.r_[0,np.cumsum(LG)][:3];FINS=np.cumsum(LG);SG=np.repeat([0,1,2],LG);NOMB=['SEN','SES','SET']
MEDIO=np.round(Z['w']*20)/20;KN=cKDTree(Q[:LG[0]]);dN,iN=KN.query(Q);k=(SG>0)
# el separador nunca es un muro: el desnivel entre calzadas crece con lo que las separa
_dy=Y-Y[iN];_li=.17*np.clip(dN-MEDIO-MEDIO[iN]-.8,0,None)
for a,f in zip(np.r_[0,np.cumsum(LG)][1:3],np.cumsum(LG)[1:]):_l=g1(minimum_filter1d(_li[a:f],301),75,mode='nearest');_dy[a:f]=g1(np.clip(g1(_dy[a:f],12,mode='nearest'),-_l,_l),8,mode='nearest')
Y=np.where(k,Y[iN]+_dy,Y)
DOBLE=(SG==0)&(s>=10406)&(s<=17499)   # una sola via de doble sentido
MX0,MY0,MX1,MY1=json.load(open('caja_mdt.json'));DT16=DT
if not os.path.exists('mdt_s.npy'):np.save('mdt_s.npy',mdt())
_m=np.load('mdt_s.npy')
def DT(x,z):
    x,z=np.asarray(x,'f8'),np.asarray(z,'f8');E,Nn=E0-x,z+N0;a=map_coordinates(_m,[(MY1-Nn)/2-.5,(E-MX0)/2-.5],order=1,mode='nearest');f=np.clip(np.minimum.reduce([E-MX0,MX1-E,Nn-MY0,MY1-Nn])/400,0,1)
    return np.where(f>=1,a,a*f+DT16(x,z)*(1-f))
CLS,_=leer('calzada'),0;CAL=CLS[0];AND=leer('anden')[0];SEP=leer('separador')[0]
AND,SEP=[[q for q in L if q.area>4] for L in(AND,SEP)]   # sin migas
POL=CAL+AND+SEP;TIP=np.r_[np.full(len(CAL),1),np.full(len(AND),2),np.full(len(SEP),3)];AR=shapely.STRtree(POL)
def clase(x,z):
    """0 nada, 1 calzada, 2 anden, 3 separador"""
    o=np.zeros(len(x),int);a,b=AR.query(shapely.points(np.c_[x,z]),predicate='intersects');np.maximum.at(o,a,TIP[b]);return o
if not os.path.exists('verde.npy'):
    ORT=np.load('orto1.npy');_g=2*ORT[...,1].astype('f4')-ORT[...,0]-ORT[...,2];_s=ORT.sum(2,dtype='i4').astype('f4');np.save('verde.npy',np.where(_s>0,np.clip(1000*uniform_filter(_g,5)/(uniform_filter(_s,5)+30),-3000,3000),-9999).astype('i2'));del ORT,_g,_s
VER=np.load('verde.npy');HAY=VER>-9000
def orto(x,z):
    j=np.clip((MY1-(np.asarray(z)+N0)).astype(int),0,VER.shape[0]-1);i=np.clip(((E0-np.asarray(x))-MX0).astype(int),0,VER.shape[1]-1);return VER[j,i],HAY[j,i]
# berma de pasto donde no hay anden; un ancho por lado
B2=np.zeros((2,n))
for j,l in enumerate((-1,1)):
    P=Q+RT*(l*(MEDIO+1.1))[:,None];c=clase(P[:,0],P[:,1]);b=(c==0).astype(float);b=binary_opening(binary_closing(median_filter(b,31)>.5,np.ones(25)),np.ones(41)).astype(float)
    for a,f in zip(INI,FINS):B2[j,a:f]=g1(b[a:f],7,mode='nearest')*2.2
# la berma de una calzada no pasa por encima de la otra
for a,f in zip(INI,FINS):
    ot=np.r_[0:a,f:n];to=cKDTree(Q[ot])
    for j,l in enumerate((-1,1)):
        for t in np.arange(2.4,-.05,-.2):
            d,i=to.query(Q[a:f]+RT[a:f]*(l*(MEDIO[a:f]+t))[:,None]);k=d<MEDIO[ot[i]]+.05;B2[j,a:f][k]=np.minimum(B2[j,a:f][k],t if t>.3 else 0)
URB=(B2.max(0)<1);BANQ=np.maximum(B2.max(0),1.9);PUEBLO=URB.copy();KB=np.zeros((2,n))
AG=lambda x,z:np.zeros(np.shape(x))
def y_via(i,lat):return Y[i]+PE[i]*lat-.015*np.abs(lat)
def perfil(i,lat):
    a=np.abs(lat);h=MEDIO[i];return Y[i]+PE[i]*np.clip(lat,-h,h)-.015*np.minimum(a,h)-.06*np.clip(a-h,0,.9)-.09*np.clip(a-h-.9,0,2)
KS=[cKDTree(Q[:LG[0]]),cKDTree(Q[LG[0]:])]
def suelo(x,z):
    """terreno del MDT que llega a cada calzada con la altura exacta de su borde"""
    x,z=np.asarray(x,'f8'),np.asarray(z,'f8');y=DT(x,z);P=np.c_[x,z];num=np.zeros(len(x));den=np.zeros(len(x));em=np.full(len(x),1e9)
    for q,t in enumerate(KS):
        d,i=t.query(P,distance_upper_bound=90);k=np.isfinite(d);i=i[k]+(LG[0] if q else 0);la=(x[k]-Q[i,0])*RT[i,0]+(z[k]-Q[i,1])*RT[i,1];b=B2[(la>0).astype(int),i]
        l=np.sign(la)*np.minimum(np.abs(la),MEDIO[i]+b);e=np.maximum(np.maximum(np.abs(la)-MEDIO[i]-b,0),np.abs(d[k]-np.abs(la)));w=1/(e+.03)**2.5;num[k]+=w*perfil(i,l);den[k]+=w;em[k]=np.minimum(em[k],e)
    k=den>0;yv=np.where(k,num/np.maximum(den,1e-12),y);D=np.clip(5+2.2*np.abs(y-yv),6,45);t=sm(em/D);return np.where(k,yv+(y-yv)*t,y)
for nm in('MEDIO','Y','DT','BANQ','PUEBLO','KB','y_via','perfil','suelo','AG'):setattr(M,nm,globals()[nm])
M.SEC=[(int(a),'asfalto_gris',5) for a in INI]
M.lejos_dt=DT
# ---------------------------------------------------------------- terreno, andenes y separadores
def cadena(l,j):
    """borde de la franja cada 2 m"""
    st=np.concatenate([np.unique(np.r_[np.arange(a,f,2),f-1]) for a,f in zip(INI,FINS)]);w=MEDIO[st]+B2[j,st];return Q[st]+RT[st]*(l*w)[:,None]
def dentro(P,m):
    """si cae en alguna de las franjas construidas, con margen m"""
    o=np.zeros(len(P),bool)
    for q,t in enumerate(KS):
        d,i=t.query(P);i=i+(LG[0] if q else 0);la=(P[:,0]-Q[i,0])*RT[i,0]+(P[:,1]-Q[i,1])*RT[i,1];b=B2[(la>0).astype(int),i];o|=(np.abs(la)<MEDIO[i]+b+m)&(d<np.abs(la)+1.2)
    return o
def junta(p,nn,uv,f,*a,**k):
    """agrega solo los vertices que usan esas caras, para no guardar copias enteras"""
    u,i=np.unique(f,return_inverse=True);agrega(p[u],nn[u],uv[u],i.reshape(-1,3),*a,**k)
def terr():
    L=[cadena(-1,0),cadena(1,1)];L=[p[~dentro(p,-.08)] for p in L]
    U=[]
    for t in(1,2,3):
        g=[shapely.simplify(p,.12) for p,q in zip(POL,TIP) if q==t];gx=np.array([p.bounds[1] for p in g])//600
        for c in np.unique(gx):U.append(shapely.union_all(shapely.make_valid(np.array([p for p,q in zip(g,gx) if q==c],object)),grid_size=.01))
    U=shapely.boundary(np.array(U,object));B,C2=[shapely.get_coordinates(shapely.segmentize(U,v)) for v in(2.6,1.)];B=np.vstack([B[EJE.query(B)[0]>=17],C2[EJE.query(C2)[0]<17]]);d,_=EJE.query(B);B=B[(d<175)&~dentro(B,.3)];_,q=np.unique(np.round(B/.35).astype(int),axis=0,return_index=True);B=B[q];L.append(B);tb=cKDTree(B)
    x0,x1,z0,z1=Q[:,0].min()-1500,Q[:,0].max()+1500,Q[:,1].min()-1500,Q[:,1].max()+1500
    for paso,a,b in((6,0,46),(13,46,190),(28,190,600),(64,600,1450)):
        X,Zz=np.meshgrid(np.arange(x0,x1,paso),np.arange(z0,z1,paso));P=np.c_[X.ravel(),Zz.ravel()];P=P[EJE.query(P,distance_upper_bound=b+20)[0]<b+20];P=P+(R.random(P.shape)-.5)*paso*.6;d,_=EJE.query(P);P=P[(d>=a)&(d<b)]
        L.append(P[~dentro(P,1.6)&(tb.query(P,distance_upper_bound=1.5)[0]>1.4)])
    P=np.vstack(L);t=Delaunay(P);f=t.simplices;c=P[f].mean(1);d,i=EJE.query(c);e=np.linalg.norm(P[f]-P[np.roll(f,1,1)],axis=2).max(1);ok=(d<1440)&(e<230)
    cl=np.zeros(len(f),int);k=d<190;cl[k]=clase(c[k,0],c[k,1]);fr=dentro(c,-.02);cl[fr]=9;v,h_=orto(c[:,0],c[:,1]);verde=v>np.where(cl==3,5,24)
    ub=g1(URB.astype(float),25)[i]*np.clip((190-d)/60,0,1)
    y3=suelo(P[:,0],P[:,1]);CH=Raster(np.load('chm2.npy').astype('f4')/4,2)
    # clases: 0 terreno, 1 calzada, 2 anden duro, 3 zona verde, 4 patio, 9 franja
    c2=cl.copy();c2[(cl==2)|(cl==3)]=np.where(verde|~h_,3,2)[(cl==2)|(cl==3)];pd_=np.abs(y3[f]-y3[f].mean(1,keepdims=True)).max(1)/np.maximum(e,.5);c2[(cl==0)&h_&~verde&(d<150)&(ub>.6)&(e<16)&(pd_<.16)&(CH(c[:,0],c[:,1])<2.5)]=4
    alto_={0:.10,1:0.,2:.15,3:.15,4:.11,9:0.};y=y3;dv,iv=EJE.query(P);uv=g1(URB.astype(float),25)[iv]*np.clip((190-dv)/60,0,1);al=np.zeros((len(f),1))
    off=lambda c:alto_[c]*(uv if c in(0,4) else np.ones(len(P)))
    print('terreno',len(P),len(f),{int(a):int(b) for a,b in zip(*np.unique(c2[ok],return_counts=True))})
    p0=np.c_[P[:,0],y,P[:,1]];N_,f=normales(p0,f);MALLA.update(t=t,p=p0.copy());M.MALLA.update(MALLA)
    TOP=np.zeros(len(P))
    for q in(0,1,2,3,4):TOP[np.unique(f[c2==q])]=np.maximum(TOP[np.unique(f[c2==q])],off(q)[np.unique(f[c2==q])])
    MALLA['p'][:,1]+=TOP;M.MALLA['p']=MALLA['p'];M.CLT=c2
    def pone(q,capa,div,t_='suelo'):
        g=ok&(c2==q);p=p0.copy();p[:,1]+=off(q);ff=f[g];cc=p[ff].mean(1);ce=np.floor(cc[:,[0,2]]/256).astype(int)
        for a in np.unique(ce,axis=0):
            s_=(ce==a).all(1);u=np.c_[(P[:,0]-a[0]*256)/div[0],(P[:,1]-a[1]*256)/div[1]]+[np.ceil(60/div[0])+0,np.ceil(60/div[1])];junta(p,N_,u,ff[s_],t_,'a',CAPA['a'][capa])
    pone(1,'asfalto_gris',(7,9));pone(2,'anden',(2,2));pone(3,'prado',(4,4));pone(4,'patio',(4,4))
    p=p0.copy();p[:,1]+=off(0);HX=4096;ho=np.floor(c/HX).astype(int)
    for a,b in np.unique(ho[ok],axis=0):
        for t_,m in(('suelo',d<105),('lejos',d>=105)):
            g=ok&(c2==0)&(ho[:,0]==a)&(ho[:,1]==b)&m
            if g.any():junta(p,N_,np.zeros((len(P),2)),f[g],t_,'o-'+R_['hoja']+'%d_%d'%(a,b),0,celda=256 if t_=='suelo' else 512)
    M.HOJAS.extend(map(tuple,np.unique(ho[ok],axis=0).tolist()))
    # sardineles: donde dos clases vecinas tienen distinta altura
    E_=np.vstack([f[:,[0,1]],f[:,[1,2]],f[:,[2,0]]]);T_=np.tile(np.arange(len(f)),3);k=np.sort(E_,1);o=np.lexsort((k[:,1],k[:,0]));k,T_=k[o],T_[o];q=np.where((k[1:]==k[:-1]).all(1))[0];A,B_,t1,t2=k[q,0],k[q,1],T_[q],T_[q+1]
    H=np.stack([off(q) if q in alto_ else np.zeros(len(P)) for q in range(10)]);m=(ok[t1]|ok[t2])&(c2[t1]!=c2[t2]);A,B_,t1,t2=A[m],B_[m],t1[m],t2[m]
    sw=H[c2[t1],A]+H[c2[t1],B_]<H[c2[t2],A]+H[c2[t2],B_];hi=np.where(sw,t2,t1);lo=np.where(sw,t1,t2);dh=H[c2[hi],A]-H[c2[lo],A];m=np.maximum(dh,H[c2[hi],B_]-H[c2[lo],B_])>.02;A,B_,hi,lo=A[m],B_[m],hi[m],lo[m]
    ch=c[hi]-(P[A]+P[B_])/2;ab=P[B_]-P[A];nn=np.c_[-ab[:,1],ab[:,0]]/np.maximum(np.hypot(*ab.T),1e-6)[:,None];nn*=np.sign((nn*ch).sum(1))[:,None]   # hacia el lado alto
    ya,yb=y[A],y[B_];a0,b0=ya+H[c2[lo],A]-.12,yb+H[c2[lo],B_]-.12;a1,b1=ya+H[c2[hi],A],yb+H[c2[hi],B_];Lg=np.hypot(*ab.T);m=len(A)
    v=np.stack([np.c_[P[A,0],a0,P[A,1]],np.c_[P[B_,0],b0,P[B_,1]],np.c_[P[B_,0],b1,P[B_,1]],np.c_[P[A,0],a1,P[A,1]]],1).reshape(-1,3);NN=np.repeat(np.c_[-nn[:,0],np.zeros(m),-nn[:,1]],4,0)
    UV=np.stack([np.c_[Lg*0,Lg*0+.14],np.c_[Lg/2,Lg*0+.14],np.c_[Lg/2,Lg*0],np.c_[Lg*0,Lg*0]],1).reshape(-1,2);i4=np.arange(m)*4;F=np.r_[np.c_[i4,i4+1,i4+2],np.c_[i4,i4+2,i4+3]];orienta(v,NN,F);agrega(v,NN,UV,F,'suelo','b',CAPA['b']['concreto'])
    # corona del sardinel junto a la calzada
    g=np.isin(c2[lo],(1,9))&np.isin(c2[hi],(2,3));A2,B3,n2,L2=A[g],B_[g],nn[g],Lg[g];m=len(A2);w=.17
    v=np.stack([np.c_[P[A2,0],a1[g]+.006,P[A2,1]],np.c_[P[B3,0],b1[g]+.006,P[B3,1]],np.c_[P[B3,0]+n2[:,0]*w,b1[g]+.008,P[B3,1]+n2[:,1]*w],np.c_[P[A2,0]+n2[:,0]*w,a1[g]+.008,P[A2,1]+n2[:,1]*w]],1).reshape(-1,3)
    UV=np.stack([np.c_[L2*0,L2*0],np.c_[L2/2,L2*0],np.c_[L2/2,L2*0+.09],np.c_[L2*0,L2*0+.09]],1).reshape(-1,2);i4=np.arange(m)*4;F=np.r_[np.c_[i4,i4+1,i4+2],np.c_[i4,i4+2,i4+3]];NN=np.tile([0,1.,0],(4*m,1));orienta(v,NN,F);agrega(v,NN,UV,F,'suelo','b',CAPA['b']['concreto'])
def orienta(p,nn,f):
    g=np.cross(p[f[:,1]]-p[f[:,0]],p[f[:,2]]-p[f[:,0]]);al=(g*nn[f].sum(1)).sum(1)<0;f[al]=f[al][:,::-1]
def via():
    for q,(a,f) in enumerate(zip(INI,FINS)):
        cor=[a,f-1] if q else [a,10406,17499,f-1]
        for a0,b0 in zip(cor,cor[1:]):
            dob=q==0 and a0==10406
            for c0 in range(a0,b0,256):
                b=min(c0+256,b0);st=np.unique(np.r_[np.arange(c0,b,2),b]);h=MEDIO[st];baja=np.where((q>0)&(dN[st]<MEDIO[iN[st]]+h),.04,0)
                cinta(st,[(-h,y_via(st,-h)-baja),(0*h,Y[st]-baja),(h,y_via(st,h)-baja)],[.004,.5,.996] if dob else [(-h/7+2,),(0*h+2,),(h/7+2,)],CAPA['a']['asfalto_choachi' if dob else 'asfalto_gris'],pp=28 if dob else 9)
                for j,l in enumerate((-1,1)):
                    w=B2[j][st]
                    if w.max()<.05:continue
                    yb=y_via(st,l*h);w1=np.minimum(w,.9);L=[(l*h,yb),(l*(h+w1),yb-.06*w1),(l*(h+w),yb-.06*w1-.09*(w-w1)),(l*(h+w+.05),yb-.9)];U=[0,.22,.55,.8]
                    if l<0:L,U=L[::-1],U[::-1]
                    cinta(st,L,U,CAPA['a']['pasto'],pp=4)
                    k=w>1.5
                    if k.all():
                        P=np.zeros((len(st),2,3));UV=np.zeros((len(st),2,2))
                        for jj,(lat,y,v) in enumerate([(l*(h-.5),y_via(st,l*(h-.5))+.012,.9/6),(l*(h+.64),yb-.018,.05/6)]):P[:,jj]=np.c_[Q[st,0]+RT[st,0]*lat,y,Q[st,1]+RT[st,1]*lat];UV[:,jj]=np.c_[(st-c0)/9.+(3.3 if l>0 else 0),np.full(len(st),v)]
                        m=len(st);g=np.arange(m-1)*2;ff=np.r_[np.c_[g,g+1,g+3],np.c_[g,g+3,g+2]];p=P.reshape(-1,3);N_,ff=normales(p,ff);agrega(p,N_,UV.reshape(-1,2),ff,'marca','bordes',0)
