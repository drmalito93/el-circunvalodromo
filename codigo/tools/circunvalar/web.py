import sys;sys.path.insert(0,'f3')
from roads import *
from scipy.ndimage import gaussian_filter as gauss,distance_transform_edt
from scipy.interpolate import CubicSpline
from scipy.spatial import cKDTree
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
import os,struct,base64
# Etapas y datos de toda la avenida para la version de navegador.
# Uso: web.py carpeta_del_juego [rutas]   (con "rutas" solo rehace las etapas)
OUT=sys.argv[1];solo=len(sys.argv)>2;PUB=OUT+'/public/circunvalar/';os.makedirs(PUB,exist_ok=True)
E0,N0=np.load('web/o.npy');W=lambda q:np.c_[-(q[:,0]-E0),q[:,1]-N0]
CX,CZ=-630,714                       # centro del relieve lejano (igual que far.py)
AX={'S':S,'N':N};HW=4.4;LEAD=226
rng=np.random.default_rng(11)
ETAPAS=[
 dict(id='circunvalar',a=8.8,p=[('S',6250,9820)]),
 dict(id='javeriana-candelaria',a=8.6,p=[('S',6120,11750)]),
 dict(id='candelaria-javeriana',a=8.4,p=[('N',246,4214),('S',7682,6228),('N',5756,5900)]),
 dict(id='calle92-javeriana',a=7.6,p=[('S',-36,6290)]),
 dict(id='javeriana-calle92',a=7.6,p=[('S',6340,6228),('N',5756,11948)]),
 dict(id='norte-sur',a=8.2,p=[('S',-36,11750)]),
 dict(id='sur-norte',a=8,p=[('N',246,4214),('S',7682,6228),('N',5756,11948)])]
def tramo(n,a,b):
    A=AX[n];m=(A['s']>=min(a,b))&(A['s']<=max(a,b));o=np.c_[W(A['a'][m]),A['z'][m],A['s'][m],np.full(m.sum(),ord(n))];return o if b>=a else o[::-1]
def une(P):
    o=P[0]
    for q in P[1:]:   # paso suave de una calzada a la otra
        a,b=o[-1],q[0];ta=(o[-1,:3]-o[-4,:3]);tb=(q[3,:3]-q[0,:3]);ta=ta/np.hypot(*ta[:2]);tb=tb/np.hypot(*tb[:2]);d=np.hypot(*(b[:2]-a[:2]));t=np.linspace(0,1,max(3,int(d/2)+1))[1:-1,None]
        h=a[:3]*(1-t)**3+3*(a[:3]+ta*d/3)*t*(1-t)**2+3*(b[:3]-tb*d/3)*t*t*(1-t)+b[:3]*t**3
        print('  empalme',d.round(1),'m');o=np.r_[o,np.c_[h,np.full(len(h),a[3]),np.full(len(h),a[4])],q]
    return o
def etapa(e):
    P=[list(p) for p in e['p']];sg=lambda p:1 if p[2]>=p[1] else -1
    P[0][1]-=sg(P[0])*(LEAD+14);P[-1][2]+=sg(P[-1])*(LEAD+14)
    R=une([tramo(*p) for p in P]);p=np.c_[gf(R[:,0],2),gf(R[:,1],2)];zz=gf(R[:,2],2);s=np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))]
    cs=CubicSpline(s,np.c_[p,zz]);u=np.arange(0,s[-1],.25);f=cs(u);s2=np.r_[0,np.cumsum(np.hypot(*np.diff(f[:,:2],axis=0).T))]
    n,a0,_=e['p'][0];q0=tramo(n,a0-1,a0+1)[0,:2];_n,_,b0=e['p'][-1];q1=tramo(_n,b0-1,b0+1)[-1,:2]
    k0=s2[np.hypot(*(f[:,:2]-q0).T).argmin()];k1=s2[np.hypot(*(f[:,:2]-q1).T).argmin()];L=3570 if e['id']=='circunvalar' else int(round((k1-k0)/10)*10)
    t=np.arange(-LEAD,L+LEAD+1)+k0;Q=np.c_[[np.interp(t,s2,f[:,c]) for c in range(3)]].T;z0=Q[LEAD,2];Q[:,2]-=z0
    st=np.interp(np.interp(t,s2,u),s,R[:,3]);ax=R[np.searchsorted(s,np.interp(t,s2,u)).clip(0,len(R)-1),4]
    h=np.unwrap(np.arctan2(np.gradient(Q[:,0]),-np.gradient(Q[:,1])));h=gf(h,2.5,mode='nearest');h-=2*np.pi*np.round(h[LEAD]/2/np.pi);k=np.gradient(h);sl=gf(np.gradient(Q[:,2]),2)
    hm=(h[1:]+h[:-1])/2;X=np.r_[0,np.cumsum(np.sin(hm))];Zw=np.r_[0,-np.cumsum(np.cos(hm))];dr=np.c_[Q[:,0]-X,Q[:,1]-Zw];dr=np.c_[gf(dr[:,0],25,mode='nearest'),gf(dr[:,1],25,mode='nearest')];XY=np.c_[X,Zw]+dr
    paso=np.hypot(*np.diff(XY,axis=0).T);print(e['id'],'L',L,'desvio',np.hypot(*(XY-Q[:,:2]).T).max().round(2),'paso',paso.min().round(3),paso.max().round(3),'pend',np.abs(sl).max().round(3),'radio',(1/np.abs(k[LEAD:LEAD+L]).max()).round(1),'en',int(np.abs(k[LEAD:LEAD+L]).argmax()),'alt',z0.round(1))
    kk=gf(k,5)[LEAD:LEAD+L+1];N_=[]
    def cerrar(a,b,sg):
        d=h[LEAD+b]-h[LEAD+a]
        if abs(d)<.2 or b-a<16:return
        w=np.abs(kk[a:b+1]);c=(w*np.arange(b-a+1)).sum()/w.sum()/(b-a);r=1/w.max();ap=float(np.clip((c-.5)*4,-.5,.5));N_.append([a,b-a,round(float(h[LEAD+a]),4),round(float(d),4),round(float(r),1),round(ap,2)])
    a=None
    for x in range(L+1):
        g_=np.sign(kk[x]) if abs(kk[x])>1/240 else 0
        if a is None:
            if g_:a,g,b=x,g_,x
        elif g_==g:b=x
        elif g_==-g or x-b>8:
            cerrar(a,b,g);a=None
            if g_:a,g,b=x,g_,x
    if a is not None:cerrar(a,b,g)
    N_=[n for n in N_ if n[0]>25 and n[0]+n[1]<L-15]
    zr=Q[:,2]+z0;co,si=np.cos(h),np.sin(h);RA=[];hw=e['a']/2   # barandas donde el terreno cae
    for sd in(1,-1):
        c=np.max([zr-dem(np.c_[E0-(XY[:,0]+sd*co*(hw+o)),N0+XY[:,1]+sd*si*(hw+o)]) for o in(5,7)],0);m=gf((c>1.9).astype(float),6)>.45
        x=np.where(np.diff(np.r_[0,m.astype(int),0]))[0];o_=[]
        for a,b in [[int(a)-LEAD,int(b)-LEAD] for a,b in zip(x[::2],x[1::2])]:
            if o_ and a-o_[-1][1]<14:o_[-1][1]=b
            else:o_.append([a,b])
        for a,b in o_:
            a,b=max(a,16),min(b,L-16)
            if b-a>=26:RA.append([a,b,sd])
    ii=np.arange(len(t))-LEAD;es=ax==ord('S');do=ii[es&(st>=6236)&(st<=7695)];tw=[int(do.min())-(400 if do.min()==-LEAD else 0),int(do.max())+(400 if do.max()==L+LEAD else 0)] if len(do) else None
    vi=[]
    if es.all():
        for a,b in MIR:
            m=ii[(st>=a+6250)&(st<=b+6250)&(ii>0)&(ii<L)]
            if len(m)>40:vi.append([int(m.min()),int(m.max())])
    x,z,y,hh=np.round(XY[:,0]*100).astype(int),np.round(XY[:,1]*100).astype(int),np.round(Q[:,2]*1000).astype(int),np.round(h*1e5).astype(int);D=[np.diff(v) for v in(x,z,y,hh)];assert all(abs(d).max()<32767 for d in D)
    print('   curvas',len(N_),'barandas',sum(b-a for a,b,_ in RA),'doble',tw,'miradores',vi)
    return dict(id=e['id'],length=L,altitude=round(float(z0),1),width=e['a'],twoWay=tw,notes=N_,rails=RA,views=vi,origin=[int(x[0]),int(z[0]),int(y[0]),int(hh[0])],path=base64.b64encode(np.stack(D,1).astype('<i2').tobytes()).decode())
MIR=[(1483,1643),(2042,2200),(2550,2710),(2900,3230)]
ET=[etapa(e) for e in ETAPAS]
def guarda(area):
    open(OUT+'/src/circunvalar/route.js','w').write('// Generado con tools/circunvalar/web.py a partir de datos de Catastro Bogota (CC BY 4.0).\n// path: diferencias de x, z (cm), y (mm) y rumbo (1e-5 rad) cada metro, desde s = -226 hasta length + 226.\n'
      +'export const area='+json.dumps(area,separators=(',',':'))+'\nexport const routes=[\n'+',\n'.join(json.dumps(e,separators=(',',':')) for e in ET)+'\n]\n')
if solo:guarda(json.load(open('web/area.json')));sys.exit()
# ---- ejes de toda la avenida, cada 2 m, en coordenadas de Catastro
gp=np.r_[S['a'],N['a'][N['keep']]];gz=np.r_[S['z'],N['z'][N['keep']]];T=cKDTree(gp);AXG=unary_union([LineString(S['a']),LineString(N['a'])])
F=np.load('web/far.npy').astype(float);bad=(F<1500)|(F>4200)|~np.isfinite(F);ix=distance_transform_edt(bad,return_distances=False,return_indices=True);F=np.where(bad,gauss(F[ix[0],ix[1]],6),F)
F=F[::-1,::-1];np.round(F*8).astype('<u2').tofile(PUB+'far.bin');fz,fx=F.shape;far=dict(x=CX-(fx-1)*8,z=CZ-(fz-1)*8,step=16,nx=fx,nz=fz)
lejos=lambda x,z:map_coordinates(F,[(z-far['z'])/16,(x-far['x'])/16],order=1,mode='nearest')
raw=np.asarray(Image.open('f2/color.png').convert('RGB'));smv=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
# ---- relieve cercano: cuadros de 64 x 3 m a menos de 280 m de la via. Bit alto = suelo verde en la ortofoto
gw=W(gp);bx0,bz0=np.floor(gw.min(0))-290;bx1,bz1=gw.max(0)+290;Zs=gauss(Z,1.0)
def mascara(a_,uno=4,dos=9):
    b=[gauss(a_[...,k].astype('f4'),1.6) for k in range(3)];su=sum(b);ex=2*b[1]-b[0]-b[2];return gauss((ex>np.where(su<200,uno,dos)).astype('f4'),1.5)>.4
verde=mascara(raw);pos=lambda x,z:(Y1-(N0+z)-.5,(E0-x)-X0-.5)
d=3;TT=64;cols,rows=int(np.ceil((bx1-bx0)/(d*TT))),int(np.ceil((bz1-bz0)/(d*TT)));idx=[];cu=[]
for j in range(rows):
    for i in range(cols):
        x,z=np.meshgrid(bx0+(i*TT+np.arange(TT+1))*d,bz0+(j*TT+np.arange(TT+1))*d);dd=T.query(np.c_[E0-x.ravel(),N0+z.ravel()])[0].reshape(x.shape)
        if dd.min()>265:idx.append(-1);continue
        r,c=pos(x,z);dn=(r>1)&(c>1)&(r<Z.shape[0]-2)&(c<Z.shape[1]-2);w=(1-smv(205,262,dd))*dn*(1-smv(-40,0,-np.minimum.reduce([r,c,Z.shape[0]-r,Z.shape[1]-c])));A=map_coordinates(Zs,[r,c],order=1,mode='nearest');B_=lejos(x,z);H=B_+(A-B_)*w
        g=verde[np.clip(np.round(r).astype(int),0,verde.shape[0]-1),np.clip(np.round(c).astype(int),0,verde.shape[1]-1)]|~dn
        idx.append(len(cu));cu.append((np.round(H*20-40000).clip(0,32767).astype('<u2')|(g.astype('<u2')<<15)))
np.array(cu).astype('<u2').tofile(PUB+'near.bin');near=dict(x=float(bx0),z=float(bz0),step=d,size=TT,cols=cols,rows=rows,tiles=idx);print('relieve',len(cu),'cuadros',len(cu)*65*65*2)
# ---- ortofoto lejana 4 m y cercana 1 m en cuadros de 256 m
O=Image.open('web/orto.png').convert('RGBA');al=np.asarray(O)[...,3]<9;bg=np.where(al[...,None],np.array([74,84,58]),np.asarray(O)[...,:3]).astype('u1');O=Image.fromarray(bg).transpose(Image.FLIP_LEFT_RIGHT);O4=O.resize((3072,4608),Image.LANCZOS);O4.save(PUB+'far.webp',quality=74,method=5);farI=np.asarray(O)
fot=dict(x=CX-6144,z=CZ-9216,w=12288,h=18432)
PT,GU=256,8;pc,pr=int(np.ceil((bx1-bx0)/PT)),int(np.ceil((bz1-bz0)/PT));pi_=[];ps_=[];FI=farI.astype('f4')
for j in range(pr):
    for i in range(pc):
        x,z=np.meshgrid(bx0+i*PT+np.arange(-GU,PT+GU)+.5,bz0+j*PT+np.arange(-GU,PT+GU)+.5);dd=T.query(np.c_[E0-x.ravel(),N0+z.ravel()])[0].reshape(x.shape)
        if dd.min()>175:pi_.append(-1);continue
        r,c=pos(x,z);dn=(r>1)&(c>1)&(r<raw.shape[0]-2)&(c<raw.shape[1]-2);ri,ci=np.clip(np.round(r).astype(int),0,raw.shape[0]-1),np.clip(np.round(c).astype(int),0,raw.shape[1]-1);A=raw[ri,ci].astype('f4')
        fr,fc=(fot['z']+fot['h']-z)/3-.5,(x-fot['x'])/3-.5;B_=np.dstack([map_coordinates(FI[...,k],[fr,fc],order=1,mode='nearest') for k in range(3)]);w=((1-smv(120,172,dd))*dn)[...,None];pi_.append(len(ps_));ps_.append((B_+(A-B_)*w).round().clip(0,255).astype('u1'))
ac=12;ar=int(np.ceil(len(ps_)/ac));cell=PT+2*GU;AT=np.zeros((ar*cell,ac*cell,3),'u1')
for n,q in enumerate(ps_):AT[n//ac*cell:(n//ac+1)*cell,n%ac*cell:(n%ac+1)*cell]=q
Image.fromarray(AT[::-1]).save(PUB+'near.webp',quality=78,method=5);photo=dict(x=float(bx0),z=float(bz0),size=PT,gutter=GU,cols=pc,rows=pr,across=ac,down=ar,tiles=pi_);print('ortofoto',len(ps_),'cuadros',AT.shape)
# ---- cobertura 32 m: r = vegetacion, g = claridad; filas z creciente
o=np.asarray(O.resize((384,576),Image.BOX)).astype(float)[::-1];r_,g_,b_=[gauss(o[...,k],.6) for k in range(3)];ex=2*g_-r_-b_;su=r_+g_+b_;leaf=np.clip((ex-4)/22,0,1)*np.clip((330-su)/90,0,1)
np.dstack([leaf*255,np.clip(su/765,0,1)*255]).astype('u1').tofile(PUB+'land.bin');land=dict(x=fot['x'],z=fot['z'],step=32,nx=384,nz=576)
area=dict(far=far,near=near,photo=photo,wide=fot,land=land,centre=[CX,CZ]);json.dump(area,open('web/area.json','w'));guarda(area)
# ---- edificios
def polo(fs):
    for f in fs:
        g=f.get('geometry')
        if g and g['rings'] and len(g['rings'][0])>3:
            q=Polygon([v[:2] for v in g['rings'][0]])
            if not q.is_valid:q=q.buffer(0);q=max(q.geoms,key=lambda z:z.area) if hasattr(q,'geoms') and len(q.geoms) else q
            if q.geom_type=='Polygon' and q.area>14:yield q,int(f['attributes'].get('CONNPISOS') or 1)
road=AXG.buffer(HW+1.1);shapely.prepare(road)
def color(q):
    c=q.representative_point();x,y=c.x,c.y
    if X0+3<x<X1-3 and Y0+3<y<Y1-3:i,j=int(Y1-y),int(x-X0);v=raw[i-2:i+3,j-2:j+3]
    else:
        i,j=int((fot['z']+fot['h']-(y-N0))/3),int((E0-x-fot['x'])/3)
        if not(2<i<6141 and 2<j<4093):return [120,110,105]
        v=farI[i-1:i+2,j-1:j+2]
    return np.median(v.reshape(-1,3),0).astype(int).tolist()
foot=[];B=[]
for q,ps in polo(json.load(open('f3/const.json'))):
    c=q.centroid;dd=T.query([c.x,c.y])[0]
    if dd<200:dd=q.distance(AXG)
    if dd>620 or (dd<9 and q.intersects(road)) or (dd>300 and q.area<45):continue
    q=q.simplify(.35 if dd<120 else .9)
    if q.geom_type!='Polygon' or q.area<14 or len(q.exterior.coords)>200:continue
    foot.append(q);B.append((q,ps,dd))
n1=len(B);TF=shapely.STRtree(foot)
for q,ps in polo(json.load(open('city/edif.json'))):
    c=q.centroid;dd=T.query([c.x,c.y])[0]
    if (dd<900 and ps<4) or (900<=dd<1700 and ps<5) or (1700<=dd<2700 and ps<8) or (dd>=2700 and ps<14) or dd>4300 or q.area<60 or len(TF.query(c,predicate='dwithin',distance=1)):continue
    if dd<30 and q.intersects(road):continue
    q=q.simplify(1.5)
    if q.geom_type!='Polygon' or len(q.exterior.coords)>200:continue
    B.append((q,ps,dd))
buf=bytearray();nv=nb=0
for q,ps,dd in B:
    R=np.array(shapely.geometry.polygon.orient(q).exterior.coords)[:-1];w=np.round((W(R)-[CX,CZ])*5)
    if np.abs(w).max()>32767:continue
    nv+=len(w);nb+=1;buf+=struct.pack('<BBBBBB',len(w),min(ps,255),*color(q),1 if dd<45 else 0)+w.astype('<i2').tobytes()
open(PUB+'city.bin','wb').write(struct.pack('<I',nb)+buf);print('edificios',n1,nb-n1,'vertices',nv,'bytes',len(buf))
# ---- arboles segun la ortofoto
b3=np.dstack([gauss(raw[...,k].astype('f4'),1.5) for k in range(3)]);sb=b3.sum(2);ex=2*b3[...,1]-b3[...,0]-b3[...,2];veg=gauss(((ex>np.where(sb<200,7,13))&(sb<215)).astype('f4'),2.2)>.45
TC=cKDTree(shapely.get_coordinates(shapely.segmentize(U.boundary,1.)))
def siembra(n,R,r,mv):
    u=rng.integers(0,len(gp),n);q=gp[u]+rng.uniform(-R,R,(n,2));i=(Y1-q[:,1]).astype(int);j=(q[:,0]-X0).astype(int);m=(i>=0)&(j>=0)&(i<veg.shape[0])&(j<veg.shape[1]);q,i,j=q[m],i[m],j[m];q=q[veg[i,j]]
    d=T.query(q)[0];q=q[(d>HW+2.4)&(d<R)];q=q[~shapely.contains_xy(U,q[:,0],q[:,1])];q=q[TC.query(q)[0]>mv];b=np.zeros(len(q),bool);b[TF.query(shapely.points(q),predicate='dwithin',distance=1.5)[0]]=True;q=q[~b]
    c=np.floor(q/r).astype(int);_,i=np.unique(c[:,0]*100003+c[:,1],return_index=True);q=q[np.sort(i)];dead=np.zeros(len(q),bool);pr=cKDTree(q).query_pairs(r*.74,output_type='ndarray');dead[pr.max(1)]=True;return q[~dead]
q1=siembra(1700000,70,4.1,1.2);q2=siembra(1300000,240,7.6,2.5);q2=q2[T.query(q2)[0]>66];q=np.r_[q1,q2];w=W(q)
# miradores hacia el centro (los mismos de la pista de Assetto Corsa): al lado del valle no quedan arboles que tapen la vista
sw=W(S['a']);tg=np.gradient(sw,axis=0);tg/=np.hypot(*tg.T)[:,None];d_,i_=cKDTree(sw).query(w);v_=w-sw[i_];lat=-v_[:,0]*tg[i_,1]+v_[:,1]*tg[i_,0];s_=S['s'][i_]-6250;tapa=dem(q)+9-(S['z'][i_]+1.2-.03*d_)>0;fuera=np.zeros(len(q),bool)
for a_,b_ in MIR:fuera|=(s_>a_)&(s_<b_)&(lat>0)
fuera&=tapa&(d_<240)&(rng.random(len(q))>.07);w=w[~fuera];print('quitados en miradores',fuera.sum())
np.round((w-[CX,CZ])*5).astype('<i2').tofile(PUB+'trees.bin');print('arboles',len(q1),len(q2))
