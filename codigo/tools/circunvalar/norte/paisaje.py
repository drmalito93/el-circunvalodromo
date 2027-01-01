import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from norte import *
from norte import _bc
import norte as M;_l,_b=M._l,M._b
def C(k,n):return CAPA[k][n]
import castillo
YO=sys.modules[__name__]
VIAS_=[]   # segmentos de vias laterales, para despejar
ESTR=[]    # paredes de choque: x0,z0,x1,z1,lo,hi,clase
OCUPA=[]   # puntos ocupados
AUTO=set(e['w'])
TIPO=dict(motorway=(7.4,'asfalto_gris'),trunk=(7.6,'asfalto_gris'),trunk_link=(4.5,'asfalto_gris'),primary=(7,'asfalto_gris'),secondary=(6.4,'asfalto_gris'),tertiary=(5.6,'asfalto_gris'),unclassified=(4.6,'destapado'),residential=(5.4,'asfalto_gris'),living_street=(5,'asfalto_gris'),service=(3.6,'destapado'),track=(2.8,'destapado_pasto'))
def trazos():
    for w in W.values():
        t=w.get('tags',{});c=t.get('highway')
        if c not in TIPO or w['id'] in AUTO and c!='trunk':continue
        q=xz(w['nodes'])
        if len(q)<2 or EJE.query(q)[0].min()>420:continue
        an,capa=TIPO[c];su=t.get('surface','')
        if su in('asphalt','paved','concrete','paving_stones'):capa='asfalto_gris'
        elif su in('unpaved','gravel','dirt','ground','compacted','fine_gravel'):capa='destapado'
        if capa!='asfalto_gris' and PUEBLO[EJE.query(q)[1]].any() and EJE.query(q)[0].min()<12:capa='asfalto_gris'
        d=np.r_[0,np.cumsum(np.hypot(*np.diff(q,axis=0).T))]
        if d[-1]<8:continue
        s_=np.linspace(0,d[-1],int(d[-1]/2.5)+2);g=np.c_[np.interp(s_,d,q[:,0]),np.interp(s_,d,q[:,1])];g=np.c_[g1(g[:,0],1.6,mode='nearest'),g1(g[:,1],1.6,mode='nearest')]
        dd,ii,_=cerca(g[:,0],g[:,1]);VIAS_.append((g,an/2,dd));TR.append((s_,an,capa,ii))
    # bocacalles: donde una calle cruza la linea del anden
    for j,lado in enumerate((-1,1)):
        P=Q+RT*(lado*(MEDIO+1))[:,None];t=cKDTree(P)
        for g,h,dd in VIAS_:
            m=g[dd<9]
            if not len(m):continue
            m=np.vstack([m[:-1]+(m[1:]-m[:-1])*q for q in(0,.33,.67)]) if len(m)>1 else m
            for l in t.query_ball_point(m,h+2.2):
                if l:l=np.array(l);d=np.min(np.hypot(*(P[l][:,None]-m[None]).transpose(2,0,1)),1);KB[j,l]=np.minimum(KB[j,l],.15*np.clip((d-h-.3)/1.6,0,1))
TR=[]
def laterales():
    k=0
    for (g,h,dd),(s_,an,capa,ii) in zip(VIAS_,TR):
        u=np.gradient(g,axis=0);u/=np.maximum(np.hypot(*u.T),1e-6)[:,None];nn=np.c_[-u[:,1],u[:,0]];solapa=dd<MEDIO[ii]+.6
        solapa|=(np.abs((u*FW[ii]).sum(1))>.8)&(dd<borde(ii)+an/2)   # la que va pegada a la via no se dibuja encima
        ver=(dd<270)&~solapa
        if 'paso_elevado' in R_:   # lo que pasa por debajo no trepa por el terraplen
            a,b=R_['paso_elevado'];ver&=~((ii>a)&(ii<b)&(dd<15))
        ini=np.where(ver&~np.r_[False,ver[:-1]])[0];fi=np.where(ver&~np.r_[ver[1:],False])[0]
        for a,b in zip(ini,fi):
            a=max(a-1,0);b=min(b+1,len(g)-1)
            if b-a<3:continue
            for a0 in range(a,b,60):
                m=np.arange(a0,min(a0+60,b)+1);cols=5 if dd[m].min()<60 else 3;L=np.linspace(-an/2,an/2,cols);X=g[m][:,None]+nn[m][:,None]*L[None,:,None]
                x,z=X[...,0].ravel(),X[...,1].ravel();y=en_malla(x,z)+.05
                dv,iv,la=cerca(x,z);y=np.where(dv<MEDIO[iv],y_via(iv,la)-.05,y)
                UV=np.stack(np.broadcast_arrays(L/an+.5 if 'gris' not in capa else L/7.,(s_[m]/9)[:,None]),-1).reshape(-1,2)
                q0=(np.arange(len(m)-1)[:,None]*cols+np.arange(cols-1)).ravel();f=np.r_[np.c_[q0,q0+1,q0+cols+1],np.c_[q0,q0+cols+1,q0+cols]]
                p=np.c_[x,y,z];N_,f=normales(p,f);UV=UV-np.floor(UV.min(0));agrega(p,N_,UV,f,'marca','a',C('a',capa));k+=len(f)
    print('laterales tri',k)
def prisma(o,x,z,y0,y1,r,capa,lados=4,k='b',u=.5,giro=0.,r1=None,tapa=True):
    """varios postes a la vez"""
    x,z,y0,y1=map(lambda v:np.atleast_1d(np.asarray(v,'f8')),np.broadcast_arrays(x,z,y0,y1));m=len(x)
    if not m:return
    r1=r if r1 is None else r1;a=np.arange(lados)*2*np.pi/lados+np.asarray(giro).reshape(-1,1);ca,sa=np.cos(a),np.sin(a)
    P=[];N_=[];U=[];F=[];b=0
    for j in range(lados):
        q=(j+1)%lados;ca2,sa2=np.cos(a[:,q]),np.sin(a[:,q]);c0,s0=ca[:,j],sa[:,j]
        v=np.stack([np.c_[x+r*c0,y0,z+r*s0],np.c_[x+r*ca2,y0,z+r*sa2],np.c_[x+r1*ca2,y1,z+r1*sa2],np.c_[x+r1*c0,y1,z+r1*s0]],1)
        nx=np.stack([np.broadcast_to((c0+ca2)/2,(m,)),np.zeros(m),np.broadcast_to((s0+sa2)/2,(m,))],1)
        P.append(v.reshape(-1,3));N_.append(np.repeat(nx,4,0));h=(y1-y0)
        uu=np.stack([np.zeros(m)+0,np.zeros(m)+.4,np.zeros(m)+.4,np.zeros(m)],1) if u is None else np.full((m,4),u);vv=np.stack([h/2,h/2,h*0,h*0],1) if u is None else np.full((m,4),.5)
        U.append(np.c_[uu.ravel(),vv.ravel()]);i=np.arange(m)*4+b;F.append(np.r_[np.c_[i,i+1,i+2],np.c_[i,i+2,i+3]]);b+=4*m
    if tapa:
        v=np.stack([np.c_[x+r1*np.broadcast_to(ca[:,j],(m,)),y1,z+r1*np.broadcast_to(sa[:,j],(m,))] for j in range(lados)],1).reshape(-1,3)
        P.append(v);N_.append(np.tile([0,1.,0],(m*lados,1)));U.append(np.full((m*lados,2),.5 if u is None else u));i=np.arange(m)*lados+b
        F+= [np.c_[i,i+j,i+j+1] for j in range(1,lados-1)]
    P,N_,U,F=np.vstack(P),np.vstack(N_),np.vstack(U),np.vstack(F);orienta(P,N_,F);agrega(P,N_,U,F,o,k,capa)
def orienta(p,nn,f):
    g=np.cross(p[f[:,1]]-p[f[:,0]],p[f[:,2]]-p[f[:,0]]);al=(g*nn[f].sum(1)).sum(1)<0;f[al]=f[al][:,::-1]
def cuadro(o,A,B,y0a,y1a,y0b,y1b,capa,k,uv,doble=True):
    """paneles verticales de A a B (n,2)"""
    A,B=np.asarray(A,'f8'),np.asarray(B,'f8');m=len(A)
    if not m:return
    e=B-A;nx=np.c_[-e[:,1],np.zeros(m),e[:,0]];nx/=np.maximum(np.linalg.norm(nx,axis=1),1e-9)[:,None]
    f1=lambda v:np.broadcast_to(np.asarray(v,'f8'),(m,))
    v=np.stack([np.c_[A[:,0],f1(y0a),A[:,1]],np.c_[B[:,0],f1(y0b),B[:,1]],np.c_[B[:,0],f1(y1b),B[:,1]],np.c_[A[:,0],f1(y1a),A[:,1]]],1).reshape(-1,3)
    U=np.asarray(uv,'f8');U=np.broadcast_to(U,(m,4,2)).reshape(-1,2);U=U-np.floor(np.minimum(U.min(0),0))
    for sg in((1,-1) if doble else(1,)):
        i=np.arange(m)*4;F=np.r_[np.c_[i,i+1,i+2],np.c_[i,i+2,i+3]];N_=np.repeat(nx*sg,4,0);orienta(v,N_,F);agrega(v,N_,U,F,o,k,capa)
# colores de la paleta
from PIL import Image
def paleta():
    i=CAPA['b']['pal_ext']-_l['b']['from'];im=Image.open(J+'/public'+_l['b']['page']).convert('RGB');s_=512;per=im.width//s_
    a=np.array(im.crop((i%per*s_,i//per*s_,i%per*s_+s_,i//per*s_+s_)));return np.array([a[256,int((k*16+8)*2)] for k in range(16)])
PAL=paleta()
def tono(rgb):return (int(np.abs(PAL.astype(int)-rgb).sum(1).argmin())*16+8)/256
# ---------------------------------------------------------------- casas
FUERA=None   # de una region: casas que no van, por el centro de su planta
FABRICA=None   # de una region con zona industrial: dice si un techo grande es bodega y no invernadero
def casas():
    b=pd.read_parquet('edif.parquet');b=b[EJE.query(np.load('centros.npy'))[0]<620];g=shapely.from_wkb(b.geometry.values);co=shapely.transform(g,lambda a:np.c_[T.transform(a[:,0],a[:,1])])
    co=shapely.transform(co,lambda a:np.c_[E0-a[:,0],a[:,1]-N0]);c=shapely.get_coordinates(shapely.centroid(co));d,i=EJE.query(c);area=shapely.area(co)
    if NOMBRE in('yerbabuena','tocancipa'):co[np.hypot(*(c-castillo.contorno(YO)).T)<34]=shapely.Point(0,0).buffer(.1)   # el castillo se hace aparte
    area=shapely.area(co)
    ok=(d<560)&(area>14)
    if FUERA:ok&=~FUERA(c)
    ok=ok;cl=b['class'].fillna('').values;pis=b.num_floors.values
    pare=['blanca','blanca','blanca','ladr','ocre','blanca','gris','piedra','verde','rojo','azul','rosa','madera'];cnt=0
    for j in np.where(ok)[0]:
        r=shapely.get_coordinates(shapely.minimum_rotated_rectangle(co[j]));
        if len(r)<5:continue
        r=r[:4];a,b_=np.hypot(*(r[1]-r[0])),np.hypot(*(r[2]-r[1]))
        if a<b_:r=np.roll(r,-1,0);a,b_=b_,a
        if b_<2.6:continue
        # fuera de la via y de las calles
        m=np.vstack([r[k]+(r[(k+1)%4]-r[k])*np.linspace(0,1,7)[:,None] for k in range(4)]+[c[j:j+1]]);dd,ii=EJE.query(m);lim=borde(ii)+.6
        if (dd<lim).any():
            falta=(lim-dd).max()
            if falta>3.5:continue
            q=c[j]-Q[i[j]];q=q/max(np.hypot(*q),.1);r=r+q*falta;c[j]+=q*falta
            if (EJE.query(r)[0]<borde(EJE.query(r)[1])+.3).any():continue
        rng=np.random.default_rng(int(abs(c[j,0]*7)+abs(c[j,1]*13)));grande=area[j]>420;pueblo=PUEBLO[i[j]] and d[j]<420
        inv=area[j]>1500 and not pueblo and not(FABRICA and FABRICA(*c[j]))
        pi=int(pis[j]) if pis[j]==pis[j] else (2 if (pueblo and rng.random()<.42) else 1)
        if cl[j]=='roof':pi=1
        pi=min(pi,4);H=(2.9 if pi==1 else 3.1)+2.7*(pi-1)+(1.6 if grande else 0)
        ys=en_malla(r[:,0],r[:,1]);caida=np.ptp(ys);yb=ys.max()+.12 if caida<1.1 else ys.min()+min(1.2+.25*(caida-1.1),2.);y0=ys.min()-.6   # en ladera la casa se entierra, no se levanta sobre un zocalo
        if caida>2.6 and pi<2:pi=2;H+=2.8
        if caida>7:continue
        bodega=grande and pi==1 and not inv
        if bodega and FABRICA:H+=min(area[j]/700,4.5)
        cx,cz=c[j];OCUPA.append((cx,cz,np.hypot(a,b_)/2))
        lejos_=d[j]>230;o='medio'
        if inv:   # invernadero: plastico claro
            capa=C('b','pal_ext');u=tono([215,220,215]);H=3.4
        n_=pare[rng.integers(len(pare))] if not pueblo else pare[rng.integers(8)]
        col0=f'f_colonial0' if (pueblo and rng.random()<.35) or (not pueblo and rng.random()<.15) else f'f_casa_{n_}0'
        col1=col0[:-1]+'1'
        sig=1 if shapely.is_ccw(shapely.linearrings(np.vstack([r,r[:1]]))) else -1
        # paredes
        A_=r;B_=np.roll(r,-1,0);L=np.hypot(*(B_-A_).T);cen=r.mean(0)
        e=B_-A_;nx=np.c_[-e[:,1],e[:,0]]/L[:,None];out=((A_+B_)/2-cen)*nx;out=np.sign(out.sum(1));nx=nx*out[:,None]
        ps=[];F=0
        def pared(k,capa,y0,y1,uv,kk='b'):
            v=np.array([[A_[k,0],y0,A_[k,1]],[B_[k,0],y0,B_[k,1]],[B_[k,0],y1,B_[k,1]],[A_[k,0],y1,A_[k,1]]]);N_=np.tile([nx[k,0],0,nx[k,1]],(4,1));f=np.array([[0,1,2],[0,2,3]]);orienta(v,N_,f);agrega(v,N_,np.array(uv,'f8'),f,o,kk,capa)
        for k in range(4):
            if inv:pared(k,capa,y0,yb+H,[[u,.5]]*4);continue
            nu=max(1,round(L[k]/9.6)) if L[k]>6 else L[k]/9.6
            if d[j]<330:pared(k,C('b','concreto'),y0,yb,[[0,1],[L[k]/2,1],[L[k]/2,0],[0,0]])
            else:pared(k,C('b','panete'),y0,yb,[[0,1],[L[k]/4,1],[L[k]/4,0],[0,0]])
            hacia=(((Q[i[j]]-(A_[k]+B_[k])/2))*nx[k]).sum()/max(d[j],1);mira=hacia>.6
            if bodega:
                q=q_=[('panete',4.),('lad_osc',3.),('ciu_concr',5.),('lad_ocr',3.),('eternit',3.)][int(abs(cx))%5 if not FABRICA else (0,4,3,0,4)[int(abs(cx))%5]];pared(k,C('b',q[0]),yb,yb+H,[[0,H/q[1]],[L[k]/q[1],H/q[1]],[L[k]/q[1],0],[0,0]])
                if mira and L[k]>9 and d[j]<260:
                    t=(B_[k]-A_[k])/L[k];m=max(1,int(L[k]//16));u_=[[tono(c),.5] for c in([60,70,80],[110,40,35],[40,80,60])][int(abs(cz))%3]
                    for g_ in range(m):
                        p=A_[k]+t*(L[k]*(g_+.5)/m)+nx[k]*.05;cuadro(o,[p-t*2.1],[p+t*2.1],yb,yb,yb+3.3,yb+3.3,C('b','pal_ext'),'b',[[u_]*4])
                continue
            h0=min(H,3.1 if pi>1 else H)
            if pueblo and mira and d[j]<34 and L[k]>4.5 and rng.random()<.62:
                pared(k,C('b',['f_pb_comercio','f_pb_local'][int(abs(cx))%2]),yb,yb+h0,[[0,.997],[max(1,round(L[k]/6.5)),.997],[max(1,round(L[k]/6.5)),.003],[0,.003]])
                if pi>1:pared(k,C('b',col1),yb+h0,yb+H,[[0,pi-1],[nu,pi-1],[nu,0],[0,0]])
                continue
            pared(k,C('b',col0),yb,yb+h0,[[0,.997],[nu,.997],[nu,.003],[0,.003]])
            if pi>1:pared(k,C('b',col1),yb+h0,yb+H,[[0,pi-1],[nu,pi-1],[nu,0],[0,0]])
        # techo a dos aguas sobre el lado largo
        plano=pueblo and pi>1 and rng.random()<.4 or inv;ex=(r[1]-r[0])/a;ey=(r[2]-r[1])/b_;al=0 if inv else .5
        if plano and not inv:
            v=np.c_[r[:,0],np.full(4,yb+H),r[:,1]];N_=np.tile([0,1.,0],(4,1));f=np.array([[0,1,2],[0,2,3]]);orienta(v,N_,f);agrega(v,N_,np.array([[0,0],[a/4,0],[a/4,b_/4],[0,b_/4]]),f,o,'b',C('b','terraza') if 'terraza' in CAPA['b'] else C('b','concreto'))
            for k in range(4):
                pass
        else:
            pend=.42 if not grande else .22 if not FABRICA else min(.22,5/b_);hc=pend*b_/2;yt=yb+H
            tc=(C('b','pal_ext'),None) if inv else (C('b','teja'),2.) if (rng.random()<(.75 if pueblo else .5) and not grande) else (C('b','eternit'),2.)
            p0,p1,p2,p3_=r[0]-ex*al-ey*al,r[1]+ex*al-ey*al,r[2]+ex*al+ey*al,r[3]-ex*al+ey*al
            m0,m1=(p0+p3_)/2,(p1+p2)/2;ya=yt-pend*al;yc=yt+hc;ls=np.hypot(b_/2+al,hc+pend*al);la=a+2*al
            for q0,q1 in((p0,p1),(p2,p3_)):
                m_0,m_1=(m0,m1) if q0 is p0 else (m1,m0)
                v=np.array([[q0[0],ya,q0[1]],[q1[0],ya,q1[1]],[m_1[0],yc,m_1[1]],[m_0[0],yc,m_0[1]]]);uv=np.array([[0,ls/2],[la/2,ls/2],[la/2,0],[0,0]]) if not inv else np.full((4,2),u if False else tono([215,220,215]))
                nr=np.cross(v[1]-v[0],v[2]-v[0]);nr=nr/np.linalg.norm(nr);nr*=np.sign(nr[1]);N_=np.tile(nr,(4,1));f=np.array([[0,1,2],[0,2,3]]);orienta(v,N_,f);agrega(v,N_,uv,f,o,'b',tc[0])
                if d[j]<330 and not inv:
                    v2=v-[0,.025,0];f2=f[:,::-1].copy();agrega(v2,-N_,np.full((4,2),tono([120,95,70])),f2,o,'b',C('b','pal_ext'))
                    v3=np.array([v[0],v[1],v2[1],v2[0]]);nh=np.array([q0-cen]).mean(0)+q1-cen;nh=nh/np.hypot(*nh);N3=np.tile([nh[0],0,nh[1]],(4,1));f3=np.array([[0,1,2],[0,2,3]]);orienta(v3,N3,f3);agrega(v3,N3,np.full((4,2),tono([120,95,70])),f3,o,'b',C('b','pal_ext'))
            for q0,q1,q in((r[1],r[2],ex),(r[3],r[0],-ex)):   # hastiales
                w=(q0+q1)/2;v=np.array([[q0[0],yt,q0[1]],[q1[0],yt,q1[1]],[w[0],yc,w[1]]]);N_=np.tile([q[0],0,q[1]],(3,1));f=np.array([[0,1,2]]);orienta(v,N_,f);agrega(v,N_,np.array([[0,.6],[b_/4,.6],[b_/8,.6-hc/4]])+[0,1] if not inv else np.full((3,2),tono([215,220,215])),f,o,'b',C('b',q_[0] if bodega else 'panete') if not inv else C('b','pal_ext'))
        if d[j]<45:
            for k in range(4):ESTR.append([*A_[k],*B_[k],y0+.3,yb+H,0])
        cnt+=1
    print('casas',cnt)
def libre(x,z,g,casa=True):
    """lejos de casas y calles"""
    ok=np.ones(len(x),bool)
    if casa and OCUPA:
        o=np.array(OCUPA);t=cKDTree(o[:,:2]);d,i=t.query(np.c_[x,z],k=6);ok&=(d>o[i,2]*.95+g).all(1)
    t,r=CALLES;d,i=t.query(np.c_[x,z]);ok&=d>r[i]+g;return ok
def calles():
    global CALLES;G=np.vstack([g for g,_,_ in VIAS_]);r=np.concatenate([np.full(len(g),h) for g,h,_ in VIAS_]);dd=np.concatenate([d for *_,d in VIAS_]);k=dd>4;CALLES=(cKDTree(G[k]),r[k])
CHM=None
def alto(x,z):
    global CHM
    if CHM is None:CHM=Raster(np.load('chm2.npy').astype('f4')/4,2)
    return CHM(x,z,1)
# ---------------------------------------------------------------- cercas, postes, barandas y senales
def tramos_(ok,mn=3):
    ini=np.where(ok&~np.r_[False,ok[:-1]])[0];fi=np.where(ok&~np.r_[ok[1:],False])[0];return[(a,b) for a,b in zip(ini,fi) if b-a>=mn]
def lados():
    global BARANDA;BARANDA={}
    BP=np.zeros(n,bool)
    for a,b in R_['baranda']:BP[a:b]=True
    paso=2.5;st0=np.arange(4,n-6,1);postes=0
    for lado in(-1,1):
        s1=np.arange(0,n-3,5);lat=borde(s1)+7;p=Q[s1]+RT[s1]*(lado*lat)[:,None];p2=Q[s1]+RT[s1]*(lado*(lat+9))[:,None]
        cae=(Y[s1]-suelo(p[:,0],p[:,1])>2.3)|(Y[s1]-suelo(p2[:,0],p2[:,1])>5.5);curva=np.abs(g1(Z['c'],15))[s1]>1/160
        ok=(cae&(curva|(Y[s1]-suelo(p2[:,0],p2[:,1])>8)))|BP[s1];ok&=~PUEBLO[s1]|BP[s1]
        ok=binary_dilation(ok,iterations=3);d,_=CALLES[0].query(Q[s1]+RT[s1]*(lado*(MEDIO[s1]+1.2))[:,None]);ok&=d>5.5
        rr=np.where(Z['c'][s1]*lado>1/16,False,True);ok&=rr;mk=np.zeros(n,bool)
        for a,b in tramos_(ok,4):
            i=np.arange(s1[a],s1[b],2);mk[i[0]:i[-1]+1]=True;off=lado*(MEDIO[i]+1.15);P=Q[i]+RT[i]*off[:,None];y=perfil(i,off)
            A_,B_=P[:-1],P[1:];y0,y1=y[:-1],y[1:];cuad=CAPA['b']['strada_galv']
            # perfil en W de cuatro franjas
            pr=[(.45,0.),(.53,.07),(.60,.0),(.68,.07),(.76,0.)]
            for sg in(-1,1):
                for (h0,o0),(h1,o1) in zip(pr,pr[1:]):
                    n2=-lado*RT[i]*sg
                    def fila(h,o):return np.c_[P[:,0]-lado*RT[i,0]*(o+.01*sg),y+h,P[:,1]-lado*RT[i,1]*(o+.01*sg)]
                    a0,a1=fila(h0,o0),fila(h1,o1);m=len(i);v=np.stack([a0,a1],1).reshape(-1,3);q=np.arange(m-1)*2;f=np.r_[np.c_[q,q+1,q+3],np.c_[q,q+3,q+2]]
                    N_=np.repeat(np.c_[n2[:,0],np.full(m,(.6 if o0>o1 else -.4)*sg),n2[:,1]],2,0);orienta(v,N_,f);uu=np.repeat((i-i[0])/3.,2);agrega(v,N_,np.c_[uu,np.tile([h0/1.2,h1/1.2],m)],f,'cerca','b',cuad)
            j=i[::2];of=lado*(MEDIO[j]+1.24);pp=Q[j]+RT[j]*of[:,None];prisma('cerca',pp[:,0],pp[:,1],perfil(j,of)-.3,perfil(j,of)+.74,.07,cuad,u=.3,giro=HD[j]+.785)
            for k in range(0,len(i)-1,2):
                k2=min(k+2,len(i)-1);ESTR.append([*P[k],*P[k2],min(y[k],y[k2]),max(y[k],y[k2])+.8,1])
        BARANDA[lado]=mk
        # cercas de alambre
        pb=g1(PUEBLO.astype(float),20)<.02;st=np.arange(R_['cercas'],n-10,1);dist=borde(st)+1.5+.8*ruido(st,st*0+50*lado,60,3)
        zona=(st>R_['alto']-380);ok=pb[st]&~zona
        p=Q[st]+RT[st]*(lado*dist)[:,None];d,i=EJE.query(p);ok&=d>dist-.25;ok&=libre(p[:,0],p[:,1],1.4)
        ok&=ruido(st,st*0+90*lado,170,5)<np.where(st>R_['paramo'],.3,.80)
        for a,b in tramos_(ok,16):
            i=np.arange(a,b,2);P=p[i];y=en_malla(P[:,0],P[:,1]);i5=np.arange(0,len(i),1);r=np.random.default_rng(a)
            inc=r.normal(0,.03,(len(i),2));h=1.25+r.normal(0,.05,len(i));conc=ruido(np.array([st[a]]),np.array([lado*9.]),900,6)[0]>.62
            prisma('cerca',P[:,0],P[:,1],y-.25,y+h,.06 if not conc else .055,C('b','pal_ext') if conc else C('b','corteza'),lados=4 if conc else 3,u=tono([170,168,160]) if conc else None,giro=r.random(len(i))*3 if not conc else HD[st[i]]+.785);postes+=len(i)
            u=tono([125,122,116]);j=np.arange(0,len(i)-2,2)
            for hh in(.45,.8,1.12):cuadro('cerca',P[j],P[j+2],y[j]+hh,y[j]+hh+.022,y[j+2]+hh,y[j+2]+hh+.022,C('b','pal_ext'),'b',[[u,.5]]*4)
            for q in j:ESTR.append([*P[q],*P[q+2],min(y[q],y[q+2])-.1,max(y[q],y[q+2])+1.25,4])
    print('postes de cerca',postes)
EVITA=None   # filtro propio de una region
def luz():
    """postes de energia: los vistos en las fotos y, entre ellos, cada 45 m"""
    ob=json.load(open('objetos.json'));pl=[];
    for o in ob:
        if o['object_value'] in('object--support--utility-pole',):
            x,z=T.transform(*o['geometry']['coordinates']);pl.append((E0-x,z-N0))
    pl=np.array(pl);d,i,lat=cerca(pl[:,0],pl[:,1]);k=d<16;i,lat=i[k],lat[k];tot=0
    for lado in(-1,1):
        s_=np.sort(i[(np.sign(lat)==lado)]);u=[]
        for v in s_:
            if not u or v-u[-1]>24:u.append(int(v))
        o=[]
        for a,b in zip(u,u[1:]):
            o.append(a);g=b-a
            if 62<g<400:m=round(g/45);o+=[int(a+g*q/m) for q in range(1,m)]
        if u:o.append(u[-1])
        o=[v for v in o if not PUEBLO[v] or lado>0]
        st=np.array(o);off=lado*(np.where(PUEBLO[st],MEDIO[st]+1.45,borde(st)+2.7));P=Q[st]+RT[st]*off[:,None];d,_=EJE.query(P);l=libre(P[:,0],P[:,1],.3,False)
        ok=(d>np.abs(off)-.5)&l&(EVITA(P) if EVITA else True);st,P,off=st[ok],P[ok],off[ok];y=en_malla(P[:,0],P[:,1]);tot+=len(st)
        prisma('medio',P[:,0],P[:,1],y-.3,y+9.4,.16,C('b','concreto'),lados=6,u=None,r1=.1)
        cr=RT[st]*.85;cuadro('cerca',P-cr,P+cr,y+8.75,y+8.87,y+8.75,y+8.87,C('b','pal_ext'),'b',[[tono([90,80,70]),.5]]*4)
        for a in P:pass
        for q in range(len(st)):ESTR.append([P[q,0],P[q,1],.16,0,y[q],y[q]+6,3])
        g=np.where((np.diff(st)<75)&(np.hypot(*np.diff(P,axis=0).T)<95))[0];u_=tono([25,25,25])
        for de,ht in((-.8,8.9),(0,8.95),(.8,8.9),(0,7.3)):
            A_=P[g]+RT[st[g]]*de;B_=P[g+1]+RT[st[g+1]]*de;ya,yb=y[g]+ht,y[g+1]+ht;K=6;gr=.03 if ht>8 else .05
            for q in range(K):
                t0,t1=q/K,(q+1)/K;f=lambda t:-4*.75*t*(1-t);cuadro('cerca',A_+(B_-A_)*t0,A_+(B_-A_)*t1,ya+(yb-ya)*t0+f(t0),ya+(yb-ya)*t0+f(t0)+gr,ya+(yb-ya)*t1+f(t1),ya+(yb-ya)*t1+f(t1)+gr,C('b','pal_ext'),'b',[[u_,.5]]*4)
    print('postes de luz',tot)
ROT={'speed-limit-20':0,'speed-limit-30':1,'speed-limit-40':2,'speed-limit-50':3,'speed-limit-60':4,'height':5,'no-parking':6,'no-overtaking':13,'stop':16,'yield':17,'curve-right':18,'curve-left':19,'turn-right':20,'turn-left':21,'winding-road-first-right':22,'winding':24,'pedestrians':26,'school':27,'children':28,'road-bump':29,'uneven':29,'traffic-signals':31}
UNICO=None
def senales():
    ob=json.load(open('objetos.json'));pu=[];ch=[]
    for o in ob:
        v=o['object_value'];x,z=T.transform(*o['geometry']['coordinates']);x,z=E0-x,z-N0
        if 'chevron' in v:ch.append((x,z));continue
        if not v.startswith(('warning','regulatory')):continue
        k=next((ROT[c] for c in sorted(ROT,key=len,reverse=True) if c in v),None)
        if k is not None:pu.append((x,z,k,o.get('aligned_direction') or 0))
    pu=np.array(pu);d,i,lat=cerca(pu[:,0],pu[:,1]);nor=C('b','strada_galv');puestos=[];tot=0
    def placa(i,lado,celda,cw,ch_,hb,way,hoja='rotulos',sep=.0):
        nonlocal tot
        if UNICO is not None and UNICO[i]:way=1   # calzada de un solo sentido
        off=lado*(np.where(PUEBLO[i],MEDIO[i]+.45,MEDIO[i]+1.75)+sep);P=Q[i]+RT[i]*off;y=float(perfil(np.array([i]),np.array([off]))[0]) if abs(off)<borde(i) else float(en_malla([P[0]],[P[1]])[0])
        if hoja=='rotulos' and UNICO is not None and (any(np.hypot(*(P-q))<9 for q in puestos) or not EVITA(P[None])[0]):return
        if any(np.hypot(*(P-q))<2.2 for q in puestos) or not libre(P[None,0],P[None,1],.2)[0]:return
        puestos.append(P);f=FW[i]*way;r=RT[i]*way  # quien llega va en f; la cara mira hacia -f
        c=P-f*.05;A_=c-r*cw/2;B_=c+r*cw/2;u0,v0,u1,v1=celda
        v=np.array([[A_[0],y+hb,A_[1]],[B_[0],y+hb,B_[1]],[B_[0],y+hb+ch_,B_[1]],[A_[0],y+hb+ch_,A_[1]]]);N_=np.tile([-f[0],0,-f[1]],(4,1));F=np.array([[0,1,2],[0,2,3]]);orienta(v,N_,F);agrega(v,N_,np.array([[u0,v1],[u1,v1],[u1,v0],[u0,v0]]),F,'cerca',hoja,0)
        if hoja!='rotulos':   # el reverso es lamina gris, no el aviso al contrario
            e=c+f*.02;D_=e+r*cw/2;G_=e-r*cw/2;w=np.array([[D_[0],y+hb,D_[1]],[G_[0],y+hb,G_[1]],[G_[0],y+hb+ch_,G_[1]],[D_[0],y+hb+ch_,D_[1]]]);N2=-N_;F2=np.array([[0,1,2],[0,2,3]]);orienta(w,N2,F2);agrega(w,N2,np.full((4,2),tono([120,125,125])),F2,'cerca','b',C('b','pal_ext'))
        for dx in((0,) if cw<1.4 else(-cw*.35,cw*.35)):
            q=P+r*dx;prisma('cerca',q[0],q[1],y-.3,y+hb+(ch_*.8 if cw<1.4 else ch_),.035,nor,u=.3);ESTR.append([q[0],q[1],.05,0,y,y+hb+ch_,3])
        tot+=1
    def celda(k):
        cw,ch_=2048/7/4096,2048/7/2048;a,b=k%7,k//7;e_=.02;return((a+e_)*cw,(b+e_)*ch_,(a+1-e_)*cw,(b+1-e_)*ch_)
    M.placa=placa;M.celda=celda
    for (x,z,k,al),dd,ii,la in zip(pu,d,i,lat):
        if dd>14 or ii<60 or ii>n-300:continue
        lado=1 if la>0 else -1;placa(ii,lado,celda(int(k)),.75 if k not in(26,27,28) else .8,.75 if k not in(26,27,28) else .8,1.75,lado)
    # flechas de curva en las curvas cerradas
    c=g1(Z['c'],5);pk=[];
    for a,b in tramos_(np.abs(c)>1/62,14):
        if PUEBLO[(a+b)//2] or a<R_['flechas']:continue
        lado=-1 if c[(a+b)//2]>0 else 1   # por fuera
        for i in range(a+4,b-2,11):
            for way in(1,-1):
                dere=(c[(a+b)//2]>0)==(way>0);placa(i+(0 if way>0 else 3),lado,celda(41 if dere else 42),.62,.75,1.0,way,sep=.2)
    # avisos verdes propios
    for i,lado,k in LUGARES:placa(i,lado,(.004,(k+.02)/NA,.996,(k+.98)/NA),3.2,1.05,2.0,lado,hoja='letreros_'+R_['hoja'],sep=1.2)
    print('senales',tot)
def propio():
    if NOMBRE!='yerbabuena':return
    castillo.texturas(PUB);castillo.castillo(YO);castillo.barreras(YO,*R_['paso_elevado'])
LUGARES=R_['lugares'];NA=len(R_['avisos'])
def letreros():
    from PIL import ImageDraw,ImageFont
    im=Image.new('RGB',(1024,256*NA),(0,99,60));d=ImageDraw.Draw(im);T_=R_['avisos']
    fn='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
    for k,(a,b) in enumerate(T_):
        y=k*256;d.rounded_rectangle((10,y+10,1014,y+246),18,outline='white',width=7)
        for t,yy,sz in((a,y+88,96),(b,y+186,56)):
            while d.textlength(t,ImageFont.truetype(fn,sz))>930:sz-=2
            d.text((512,yy),t,'white',ImageFont.truetype(fn,sz),anchor='mm')
    im.save(PUB+'letreros.webp',quality=88)
# ---------------------------------------------------------------- plantas y cobertura
def plantas():
    from scipy.ndimage import maximum_filter
    ch=np.load('chm2.npy').astype('f4')/4;c=G(ch,.8);mx=(c==maximum_filter(c,5))&(c>2.6);j,i=np.where(mx);x=E0-(bx0+(i+.5)*2);z=by1-(j+.5)*2-N0;h=ch[j,i]*1.08
    d,ii=EJE.query(np.c_[x,z],distance_upper_bound=120);k=np.isfinite(d);x,z,h,d,ii=x[k],z[k],h[k],d[k],ii[k]
    # Bajo un dosel continuo no hay copas sueltas: cerca de la via se llena con arboles de esa altura.
    P=x0_=None;g=np.random.default_rng(8);m=n*14;st=g.integers(0,n,m);la=g.uniform(4,38,m)*g.choice([-1,1],m);P=Q[st]+RT[st]*la[:,None];hh=Raster(ch,2)(P[:,0],P[:,1],0)
    q=hh>3.2;P,hh=P[q],hh[q];dd,i2=EJE.query(P);q=dd>4;P,hh,dd,i2=P[q],hh[q],dd[q],i2[q];ocu={}
    for a,b in zip(x,z):ocu.setdefault((int(a//4.5),int(b//4.5)),[]).append((a,b))
    si=np.zeros(len(P),bool)
    for q in range(len(P)):
        a,b=P[q];ca,cb=int(a//4.5),int(b//4.5);sep=min(3.2+.12*hh[q],4.5)
        if any((a-u)**2+(b-v)**2<sep*sep for e1 in(-1,0,1) for e2 in(-1,0,1) for u,v in ocu.get((ca+e1,cb+e2),())):continue
        ocu.setdefault((ca,cb),[]).append((a,b));si[q]=True
    print('arboles de relleno',si.sum());x,z,h,d,ii=np.r_[x,P[si,0]],np.r_[z,P[si,1]],np.r_[h,hh[si]*g.uniform(.85,1.12,si.sum())],np.r_[d,dd[si]],np.r_[ii,i2[si]]
    cv=cobertura_en(x,z);r=np.random.default_rng(3);k=(d>borde(ii)+1.1+.12*h)&libre(x,z,1.)&(cv!=4);k&=(d<34)|(cv!=1)|(r.random(len(x))<.3)
    k&=~((np.abs(ii-R_['alto'])<700)&(h<3.4));x,z,h=x[k],z[k],h[k];y=en_malla(x,z);an=np.clip(h*(.75+.35*r.random(len(x))),1.6,11)
    pino=(ruido(x,z,120,11)>.66)&(h>6);tipo=np.where(pino,8+r.integers(0,4,len(x)),np.where(h<3.4,32+r.integers(0,8,len(x)),np.where(ruido(x,z,75,12)>.45,4,0)+r.integers(0,4,len(x))))
    an=np.where(pino,an*.75,an);filas=np.c_[x*10,z*10,(y-2000)*20,h*20,an*20,tipo].round().astype('<i4');print('arboles',len(filas),guarda('arboles.bin',filas.T.tobytes()))
    # frailejones del ultimo tramo
    m=60000;st=r.integers(R_['frailejones'],n-20,m);la=(r.random(m)**1.4)*120;sg=r.choice([-1,1],m);P=Q[st]+RT[st]*(sg*(borde(st)+1.6+la))[:,None];d,ii=EJE.query(P)
    dens=ruido(P[:,0],P[:,1],34,13)*.7+ruido(P[:,0],P[:,1],11,14)*.5;cv=cobertura_en(P[:,0],P[:,1]);yy=en_malla(P[:,0],P[:,1])
    k=(d>borde(ii)+1.3)&(cv==2)&(r.random(m)<np.clip((dens-.52)*2.2,0,1)*np.clip((yy-3190)/110,0,1))&libre(P[:,0],P[:,1],.8);P=P[k];yy=yy[k];h=np.exp(r.normal(np.log(1.2),.35,len(P)));w=h*r.uniform(.8,1.1,len(P))
    t=np.c_[P*100,(yy-2000)*100,h*100,w*100,r.integers(3,5,len(P))].round().astype('<i4');print('frailejones',len(t),guarda('frailejones.bin',t.T.tobytes()))
COB={}
def cobertura():
    p=4;x0=np.ceil((Q[:,0].max()+2300)/p)*p;z0=np.ceil((Q[:,1].max()+2300)/p)*p;nx=int((x0-Q[:,0].min()+2300)/p);nz=int((z0-Q[:,1].min()+2300)/p)
    X=x0-(np.arange(nx)+.5)*p;V=z0-(np.arange(nz)+.5)*p;E=((E0-X)-bx0);Nn=by1-(V+N0)
    def toma(a,paso):return a[np.clip((Nn/paso).astype(int),0,a.shape[0]-1)[:,None],np.clip((E/paso).astype(int),0,a.shape[1]-1)[None]]
    wc=toma(np.load('wc.npy'),8);ch=np.load('chm2.npy');h,w=ch.shape;ch=ch[:h//2*2,:w//2*2].reshape(h//2,2,w//2,2).max((1,3));ch=toma(ch,4)/4.
    s2=np.load('s2.npy');nd=toma(s2[3],8)/250;amp=toma(s2[6]-s2[4],8)/250;del s2
    gx,gz=np.meshgrid(X[::4],V[::4]);y=np.repeat(np.repeat(np.vstack([DT(gx[i],gz[i])[None] for i in range(len(gx))]),4,0),4,1)[:nz,:nx]
    ru=np.repeat(np.repeat(np.vstack([ruido(gx[i],gz[i],140,21)[None] for i in range(len(gx))]),4,0),4,1)[:nz,:nx]
    o=np.zeros((nz,nx),'u1');mo=y+ (ru-.5)*160>3140;o[mo]=2
    # cultivos por lote
    cu=((wc==40)|((wc==30)&(amp>.36)))&~mo;from scipy.ndimage import binary_closing
    cu8=binary_opening(binary_closing(cu[::2,::2],iterations=2),iterations=3);cel=(np.floor(gx[::1,::1]/90+ruido(gx,gz,300,31)*2)*7919+np.floor(gz/70+ruido(gx,gz,300,32)*2)*104729).astype(int);cel=np.repeat(np.repeat(cel,4,0),4,1)[:nz,:nx]
    cu=np.repeat(np.repeat(cu8,2,0),2,1)[:nz,:nx];r=np.random.default_rng(5);tab=r.random(9973);tr=tab[cel%9973];an=(tab[(cel*31)%9973]*16).astype(int)%16
    cl=np.where(tr<.5,16,np.where(tr<.62,32,np.where(tr<.8,48,0)));k=cu&(cl>0);o[k]=(cl+an)[k]
    b=(ch>2.4)&(nd>.3)&(~mo|(ch>5));o[b]=1;o[(wc==60)&(nd<.35)&~mo]=3;o[(wc==80)|toma(EMB,8)]=4;ag=np.repeat(np.repeat(np.vstack([AG(gx[i],gz[i])[None] for i in range(len(gx))]),4,0),4,1)[:nz,:nx];o[ag>.02]=4
    # calles y casas
    def pinta(P,rad,val):
        i=((x0-P[:,0])/p).astype(int);j=((z0-P[:,1])/p).astype(int);R_=int(np.ceil(rad/p))
        for a in range(-R_,R_+1):
            for c in range(-R_,R_+1):
                ii,jj=i+a,j+c;ok=(ii>=0)&(jj>=0)&(ii<nx)&(jj<nz);xx=x0-(ii+.5)*p;zz=z0-(jj+.5)*p;ok&=np.hypot(xx-P[:,0],zz-P[:,1])<rad+.8;o[jj[ok],ii[ok]]=val
    for g,h_,d in VIAS_:pinta(g[d<700],h_+1.7,3)
    oc=np.array(OCUPA);pinta(oc[oc[:,2]<16],7.5,3);
    for q in oc[oc[:,2]>=16]:pinta(q[None],q[2]*.75,3)
    COB.update(o=o,x=float(x0),z=float(z0),nx=nx,nz=nz);print('cobertura',o.shape,{int(a):round(float(b),3) for a,b in zip(*(lambda u:(u[0],u[1]/o.size))(np.unique(np.where(o>15,o&240,o),return_counts=True)))},guarda('cobertura.bin',o.tobytes()))
def cobertura_en(x,z):return COB['o'][np.clip(((COB['z']-z)/4).astype(int),0,COB['nz']-1),np.clip(((COB['x']-x)/4).astype(int),0,COB['nx']-1)]
def muros():
    """muros de adobe y ladrillo junto al anden, donde no hay casa"""
    st=np.arange(0,n-3,3)
    for lado in(-1,1):
        off=borde(st)+.55;P=Q[st]+RT[st]*(lado*off)[:,None];ok=PUEBLO[st]&libre(P[:,0],P[:,1],.6)&(EJE.query(P)[0]>off-.1)&(ruido(st,st*0+7*lado,60,41)>.45)&(cKDTree(M._c).query(P)[0]<32);ok[-1]=False
        L_=[];r=np.random.default_rng(int(lado)+5)
        for a,b in tramos_(ok,4):   # cada predio tiene su muro
            while b-a>4:
                c=min(b,a+int(r.integers(7,20)));L_.append((a,c) if b-c>4 else (a,b));a=c if b-c>4 else b
        for a,b in L_:
            if r.random()<.16:continue
            q=np.arange(a,min(b+1,len(st)));y=en_malla(P[q,0],P[q,1]);nom=[('b','panete',4.),('a','ladrillo',4.),('a','piedra',3.),('b','i_crema',4.),('b','lad_osc',3.),('b','i_cal',4.),('b','lad_claro',3.),('b','ciu_concr',4.)][r.integers(8)];h=r.choice([1.5,1.9,2.2,2.6])
            L=np.arange(len(q)-1)*3.;u=np.stack([np.c_[L/nom[2],L*0+h/nom[2]],np.c_[(L+3)/nom[2],L*0+h/nom[2]],np.c_[(L+3)/nom[2],L*0],np.c_[L/nom[2],L*0]],1)
            for g_ in(0,.18):cuadro('medio',(P[q]+RT[st[q]]*lado*g_)[:-1],(P[q]+RT[st[q]]*lado*g_)[1:],y[:-1]-.4,y[:-1]+h,y[1:]-.4,y[1:]+h,C(nom[0],nom[1]),nom[0],u)
            A2=P[q];B2=P[q]+RT[st[q]]*lado*.18;v=np.stack([np.c_[A2[:,0],y+h,A2[:,1]],np.c_[B2[:,0],y+h,B2[:,1]]],1).reshape(-1,3);m=len(q);k=np.arange(m-1)*2;f=np.r_[np.c_[k,k+1,k+3],np.c_[k,k+3,k+2]];N_,f=normales(v,f);agrega(v,N_,np.tile([[0,0],[.1,0]],(m,1))+np.c_[np.repeat(np.arange(m)*.75,2),np.zeros(2*m)],f,'medio','b',C('b','concreto'))
            for k in range(m-1):ESTR.append([*P[q[k]],*P[q[k+1]],y[k:k+2].min(),y[k:k+2].max()+h,0])
def peaje():
    if 'peaje' not in R_:return
    i=R_['antes']+R_['peaje'];f,r,c=FW[i],RT[i],Q[i];h=MEDIO[i];pe=C('b','pal_ext');b,v=tono([215,220,215]),tono([20,95,60]);y=Y[i]
    def caja(cen,la,lf,y0,y1,u,capa=None,k='b'):
        p=[cen+r*sa*la/2+f*sf*lf/2 for sa,sf in((-1,-1),(1,-1),(1,1),(-1,1))];A_=np.array(p);B_=np.roll(A_,-1,0);cuadro('medio',A_,B_,y0,y1,y0,y1,pe if capa is None else capa,k,[[u,.5]]*4,doble=True)
        for yy,sg in((y1,1),(y0,-1)):
            w=np.c_[A_[:,0],np.full(4,yy),A_[:,1]];N_=np.tile([0,float(sg),0],(4,1));F=np.array([[0,1,2],[0,2,3]]);orienta(w,N_,F);agrega(w,N_,np.full((4,2),u),F,'medio',k,pe if capa is None else capa)
        return A_
    for lado in(-1,1):   # casetas, islas y columnas a los dos lados; los carriles quedan libres
        o=c+r*lado*(h+1.35);A_=caja(o,1.5,9,y-.3,y+.2,tono([170,168,160]));caja(o,1.3,2.6,y+.2,y+1.15,v);caja(o,1.25,2.5,y+1.15,y+2.2,tono([60,70,80]));caja(o,1.4,2.7,y+2.2,y+2.6,b)
        for sf in(-3.6,3.6):q=o+f*sf;prisma('medio',q[0],q[1],y,y+5.3,.16,pe,lados=8,u=b);ESTR.append([q[0],q[1],.16,0,y,y+5,3])
        for k in range(4):ESTR.append([*A_[k],*A_[(k+1)%4],y,y+2.6,0])
    caja(c,2*h+7,10,y+5.3,y+6.1,b);caja(c,2*h+7.1,10.1,y+5.42,y+5.62,v)
    k=len(R_['avisos'])-1
    for sg in(1,-1):
        e=c-f*sg*5.08;A_=e-r*sg*3;B_=e+r*sg*3;w=np.array([[A_[0],y+6.15,A_[1]],[B_[0],y+6.15,B_[1]],[B_[0],y+7.6,B_[1]],[A_[0],y+7.6,A_[1]]])
        N_=np.tile([-f[0]*sg,0,-f[1]*sg],(4,1));F=np.array([[0,1,2],[0,2,3]]);orienta(w,N_,F);agrega(w,N_,np.array([[.004,(k+.98)/NA],[.996,(k+.98)/NA],[.996,(k+.02)/NA],[.004,(k+.02)/NA]]),F,'medio','letreros_'+R_['hoja'],0)
def cunetas():
    """cuneta de concreto en el lado de la montana"""
    m=0
    for lado in(-1,1):
        s1=np.arange(0,n,4);p=Q[s1]+RT[s1]*(lado*(borde(s1)+6))[:,None];sube=suelo(p[:,0],p[:,1])-Y[s1]>.9
        d,_=CALLES[0].query(Q[s1]+RT[s1]*(lado*(MEDIO[s1]+1.2))[:,None]);ok=binary_opening(_bc(sube,np.ones(9)),np.ones(9))&(d>4.5)&~PUEBLO[s1];ok&=~np.array([any(a<=v<=b for a,b in R_['sin_cuneta']) for v in s1])
        ok&=Z['c'][s1]*lado<1/14
        for a,b in tramos_(ok,8):
            for c in range(a,b,60):
                e=s1[c:min(c+61,b)]
                if len(e)<2:continue
                h=MEDIO[e]*lado;w=[.28,.72,1.16,1.30];y=[perfil(e,h+lado*q) for q in w];L=[(h+lado*w[0],y[0]+.035),(h+lado*w[1],y[1]+.012),(h+lado*w[2],y[2]+.11),(h+lado*w[3],y[3]+.0)];U=[0,.22,.45,.5]
                if lado<0:L,U=L[::-1],U[::-1]
                cinta(e,L,U,C('b','concreto'),t='marca',k='b',pp=2);m+=len(e)*4;CUN.append((lado,e[0],e[-1]))
    print('cuneta m',m)
CUN=[]
def choques_():
    A=np.array(ESTR,'f8');m=np.where(A[:,6:7]==3,A[:,:2],(A[:,:2]+A[:,2:4])/2);d,i=EJE.query(m);ends=np.minimum(EJE.query(A[:,:2])[0],np.where(A[:,6]==3,9e9,EJE.query(A[:,2:4])[0]));ok=(d<30)&(np.minimum(d,ends)>MEDIO[i]+.35)
    A=A[ok];y=Y[i[ok]];A=A[(A[:,4]<y+2.5)&(A[:,5]>y-1)];A=A[np.argsort(A[:,1]//256*1e6+A[:,0])];B=np.round(A[:,:6]*100);B[:,4:6]-=200000
    print('choques',len(A),np.bincount(A[:,6].astype(int)),guarda('choques.bin',np.c_[B,A[:,6:],A[:,6:]*0].astype('<i4').T.tobytes()))
def via_js():
    fu=fuente;i=fu.index("def via(k, r)");j=fu.index("def js(o)");ns=dict(np=np,base64=base64,PISO={'a':'asphalt','dest':'gravel','cem':'cement'});exec(fu[i:j],ns)
    return ns['via'](R_['via'],dict(p=np.c_[Q[:,0],Y,Q[:,1]],h=MEDIO,pe=PE,su=R_.get('su',[(0,'a')])))
if __name__=='__main__':
    import glob
    for f in glob.glob(PUB+'*.bin'):os.remove(f)
    trazos();via();terr();lejos();agua();laterales();calles();casas();propio();muros();cunetas();lados();luz();senales();peaje();letreros();cobertura();plantas();choques_()
    L=empaca();js=lambda o:json.dumps(o,separators=(',',':'));F=fotos()
    M.guarda and guarda('cortes.bin',b'{}')
    open(S+NOMBRE+'.js','w').write("// Generated by tools/circunvalar/norte/paisaje.py: the land from %s to the\n// %s, around its own origin (EPSG:9377 %d, %d).\n"%(R_['de'],R_['a'],E0,N0)
      +'export const roads={"%s":%s}\n'%(R_['via'],js(via_js()))+'export const tiles=%s\n'%js({k:CARPETA+'z-%s.bin'%k for k in L})+'export const photographs=%s\n'%js(F)+'export const relief=%s\n'%js(M.REL)
      +'export const cover=%s\n'%js(dict(x=COB['x'],z=COB['z'],step=4,nx=COB['nx'],nz=COB['nz'])))
    print(sum(os.path.getsize(f) for f in glob.glob(PUB+'*'))/1e6,'MB')
