"""Lo que va encima del suelo de la Septima. Corre todo y escribe public/circunvalar/septima y src/circunvalar/septima.js."""
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import septima as SP
from septima import *
import paisaje as PJ
from paisaje import C,prisma,cuadro,tono,ESTR,OCUPA,VIAS_,libre
import glob,zlib,time
PJ.orienta=SP.orienta
r0=np.random.default_rng(11);en_malla=M.en_malla
# ---------------------------------------------------------------- edificios
MED=['f_med_gL','f_med_gA','f_med_dL','f_med_dA','f_med_xA','f_med_xL','f_med_mL','f_med_mO','f_med_mA','f_med_hO','f_med_hA','f_med_tA','f_med_sA','f_med_sL','f_beige','f_blanco','f_bla_v','f_ocr_c','f_ocr_b','f_med_sC']
ALT=['f_med_dL','f_med_fL','f_med_gL','f_med_xL','f_med_hO','f_med_hA','f_med_mL','f_med_dA','f_med_gA','f_med_tA','f_ocr_b','f_med_mO','f_blanco','f_med_dW','f_med_dL','f_med_hO']
VID=['f_med_kW','f_vidrio','f_med_fW','f_med_kW','f_med_fG','f_bla_c']
CASA=['ladr','ladr','ladr','blanca','blanca','ocre','gris','piedra','rojo','blanca','ladr','rosa','verde','azul']
PB={'L':'f_pb_osc','A':'f_pb_ocr','O':'f_pb_osc','W':'f_pb_bla','G':'f_pb_con','B':'f_pb_con','C':'f_pb_ocr'}
ZV=[(0,1100),(2650,3750),(6500,7600)]                 # donde hay mas oficinas
ZC=[(2650,3500),(8650,9700),(10350,11700)]              # comercio de barrio a pie de calle
en=lambda v,L:any(a<=v<=b for a,b in L)
def est(P):
    """estacion sobre la calzada N"""
    return KN.query(P)[1]
class Pila:
    """junta caras de muchas piezas y las entrega de una vez"""
    def __init__(s):s.d=collections.defaultdict(list)
    def quad(s,o,k,capa,v,nn,uv):s.d[o,k,capa].append((np.asarray(v,'f8'),np.tile(nn,(4,1)),np.asarray(uv,'f8')))
    def tri(s,o,k,capa,v,f,nn,uv):s.d[o,k,capa,'t'].append((v,np.tile(nn,(len(v),1)),uv,f))
    def suelta(s):
        for q,L in s.d.items():
            if len(q)==3:
                o,k,capa=q;v=np.concatenate([a for a,_,_ in L]);nn=np.concatenate([b for _,b,_ in L]).astype('f8');uv=np.concatenate([c for *_,c in L]);i=np.arange(len(L))*4;f=np.r_[np.c_[i,i+1,i+2],np.c_[i,i+2,i+3]]
            else:
                o,k,capa,_=q;v=np.concatenate([a[0] for a in L]);nn=np.concatenate([a[1] for a in L]).astype('f8');uv=np.concatenate([a[2] for a in L]);b=np.cumsum([0]+[len(a[0]) for a in L[:-1]]);f=np.concatenate([a[3]+c for a,c in zip(L,b)])
            orienta(v,nn,f);agrega(v,nn,uv,f,o,k,capa)
        s.d.clear()
def edificios():
    g,a=leer('construccion');pi=np.array([q['CONNPISOS'] or 0 for q in a]);k=pi>0;g=[q for q,b in zip(g,k) if b];a=[q for q,b in zip(a,k) if b];pi=pi[k]
    c=shapely.get_coordinates(shapely.centroid(np.array(g,object)));d,ii=EJE.query(c);ar=shapely.area(np.array(g,object));k=(ar>9)&((d<150)|(d<250)&(pi>1)|(d<430)&(pi>4))
    g=[shapely.orient_polygons(shapely.simplify(q,.35)) for q,b in zip(g,k) if b];a=[q for q,b in zip(a,k) if b];pi,c,d,ii=pi[k],c[k],d[k],ii[k];t=shapely.STRtree(g);SP.EDI=(t,g)
    lote=[q['LOTECODIGO'] for q in a];alt_=collections.defaultdict(int)
    for l,q in zip(lote,pi):alt_[l]=max(alt_[l],int(q))
    # nada invade la calzada
    fuera=[]
    anillos=[shapely.get_coordinates(q.exterior) for q in g];todo=np.concatenate(anillos);dd=SP.dentro(todo,.15);b=np.cumsum([0]+[len(q) for q in anillos])
    fuera=np.array([dd[b[i]:b[i+1]].any() for i in range(len(g))]);print('edificios',len(g),'sobre la via, fuera',fuera.sum())
    ym=suelo(todo[:,0],todo[:,1])+.1;P0,P1,DU=[],[],[]
    for i,q in enumerate(anillos):
        if fuera[i]:continue
        for q in [q]+[shapely.get_coordinates(h) for h in g[i].interiors]:   # tambien los patios de adentro
            for u,v in zip(q[:-1],q[1:]):P0.append(u);P1.append(v);DU.append(i)
    P0,P1,DU=np.array(P0),np.array(P1),np.array(DU);L=np.hypot(*(P1-P0).T);k=L>.25;P0,P1,DU,L=P0[k],P1[k],DU[k],L[k];T_=(P1-P0)/L[:,None];NO=np.c_[T_[:,1],-T_[:,0]]   # exterior de un anillo antihorario
    piso=lambda p:np.where(p<=3,2.75,2.95);H=pi*piso(pi)+np.where(pi>3,.7,.35);base=np.array([ym[b[i]:b[i+1]].min() for i in range(len(g))]);tope=np.array([ym[b[i]:b[i+1]].max() for i in range(len(g))]);suel=np.where(tope-base<1.3,tope,base+np.minimum((tope-base)*.45,1.6))
    # hasta donde tapa el vecino: el punto menos tapado de la pared decide, para que nunca quede un hueco
    TV=np.full(len(P0),1e9)
    for t_ in(.06,.28,.5,.72,.94):
        e=np.full(len(P0),-1e9);x,y_=t.query(shapely.points(P0+(P1-P0)*t_+NO*.3),predicate='intersects');ok=~fuera[y_]&(y_!=DU[x]);np.maximum.at(e,x[ok],(suel+H)[y_[ok]]);TV=np.minimum(TV,e)
    m=(P0+P1)/2+NO*.4
    ESTN=est(c);dw,iw=EJE.query(m);cara=((Q[iw]-m)*NO).sum(1)/np.maximum(dw,.1);X=Pila();rr=lambda l,q=0:zlib.crc32((l+str(q)).encode())/2**32
    for w in np.where(TV<(suel+H)[DU]-.05)[0]:
        i=DU[w];p=pi[i];l=lote[i];mx=alt_[l];yb=suel[i];y0=base[i]-.5;hp=float(piso(p));y1=yb+H[i];lo=TV[w]-.4 if TV[w]>yb+3.5 else None
        A_,B_=P0[w],P1[w];n3=[NO[w,0],0,NO[w,1]];Lw=L[w];cerca=dw[w]<60 and cara[w]>.35
        def q_(ya,yb_,capa,uv,kk='b'):X.quad('medio',kk,capa,[[A_[0],ya,A_[1]],[B_[0],ya,B_[1]],[B_[0],yb_,B_[1]],[A_[0],yb_,A_[1]]],n3,[[uv[1][0]-u_,v_] for u_,v_ in uv])   # visto desde afuera, de izquierda a derecha
        u=rr(l);s1=ESTN[i]
        if lo is None and yb-y0>.02:q_(y0,yb,C('b','concreto' if mx>3 else 'panete'),[[0,(yb-y0)/2],[Lw/2,(yb-y0)/2],[Lw/2,0],[0,0]])
        if mx<=3:
            col=CASA[int(u*len(CASA))];com=en(s1,ZC) and dw[w]<45 and cara[w]>.5 and Lw>3 and rr(l,1)<.75;h0=min(3.,H[i]);nu=max(1,round(Lw/8)) if Lw>5 else Lw/8
            if lo is None:q_(yb,yb+h0,C('b',(['f_pb_comercio','f_pb_local'][int(rr(l,2)*2)] if com else f'f_casa_{col}0')),[[0,.997],[nu if not com else max(1,round(Lw/6.5)),.997],[nu if not com else max(1,round(Lw/6.5)),.003],[0,.003]])
            a0=max(yb+h0,lo or 0)
            if y1>a0:v=(y1-a0)/2.75;q_(a0,y1,C('b',f'f_casa_{col}1'),[[0,v],[nu,v],[nu,0],[0,0]])
        else:
            lis=ALT if mx>=8 else MED;pv=.62 if en(s1,ZV) and mx>=5 else .12
            f_=VID[int(rr(l,3)*len(VID))] if rr(l,4)<pv else lis[int(u*len(lis))];nu=max(1,round(Lw/9.6)) if Lw>4.5 else Lw/9.6;a0=yb
            if lo is None and cerca and Lw>3:
                pb='f_pb_vidrio' if f_ in VID else PB.get(f_[-1],'f_pb_ocr') if f_.startswith('f_med') else 'f_pb_ocr' if 'ocr' in f_ or 'bei' in f_ else 'f_pb_bla'
                if en(s1,ZC) and rr(l,5)<.6:pb='f_pb_local'
                m_=max(1,round(Lw/6));q_(yb,yb+3.3,C('b',pb),[[0,.997],[m_,.997],[m_,.003],[0,.003]]);a0=yb+3.3
            a0=max(a0,lo or 0);v=(y1-a0)/2.95/3
            if v>0:q_(a0,y1,C('b',f_),[[0,v],[nu,v],[nu,0],[0,0]])
        if dw[w]<34 and lo is None:ESTR.append([*A_,*B_,yb-.5,y1,0])
    # cubiertas
    for i,q in enumerate(g):
        if fuera[i]:continue
        tr=[z for z in shapely.get_parts(shapely.constrained_delaunay_triangles(q))]
        if not tr:continue
        v=np.concatenate([shapely.get_coordinates(z)[:3] for z in tr]);f=np.arange(len(v)).reshape(-1,3);y=suel[i]+H[i];cap='teja' if pi[i]<=3 and rr(lote[i],6)<.6 else 'eternit' if pi[i]<=3 and rr(lote[i],6)<.8 else 'ciu_techo'
        X.tri('medio','b',C('b',cap),np.c_[v[:,0],np.full(len(v),y),v[:,1]],f,[0,1.,0],(v-v.min(0))/(2. if cap!='ciu_techo' else 5.));OCUPA.append((*c[i],min(np.sqrt(ar_(q))/1.6,14)))
    print('muros de edificio',sum(len(v) for v in X.d.values()));X.suelta()
ar_=lambda q:q.area
def fachas_fuera():
    """mas alla del Distrito, casas de Overture"""
    b=pd.read_parquet('edif.parquet');c=np.load('centros.npy');d,i=EJE.query(c);k=(d<560)&(c[:,1]+N0>2092350);b[k].to_parquet('edif_s.parquet');np.save('centros_s.npy',c[k]);print('casas de fuera',k.sum())
    o,lo_=pd.read_parquet,np.load;PJ.pd=type('p',(),dict(read_parquet=staticmethod(lambda f:o('edif_s.parquet'))));PJ.np=type('n',(),{});PJ.np=NP
    u=M.PUEBLO.copy();M.PUEBLO[:]=False;PJ.PUEBLO=M.PUEBLO;PJ.casas();M.PUEBLO[:]=u;PJ.np=np;PJ.pd=pd
class _NP:
    def __getattr__(s,k):return (lambda f,**q:np.load('centros_s.npy')) if k=='load' else getattr(np,k)
NP=_NP()
# ---------------------------------------------------------------- muros, rejas y setos al borde del anden
def muros():
    t=SP.EDI[0];pq=shapely.STRtree(leer('parque')[0]);tot=0
    for a,f in zip(INI,FINS):
        st=np.arange(a,f-3,3)
        for l in(-1,1):
            j=int(l>0);r=np.random.default_rng(a+j);lt=np.arange(.5,24,.5);h=MEDIO[st]+B2[j,st];Pt=Q[st][:,None]+RT[st][:,None]*(l*(h[:,None]+lt[None]))[...,None];cl=clase(*Pt.reshape(-1,2).T).reshape(len(st),-1)>0
            cl|=SP.dentro(Pt.reshape(-1,2),.5).reshape(cl.shape)
            x=np.full(len(st),np.nan)
            for i in range(len(st)):
                k=np.where(cl[i])[0]
                if len(k) and k[0]<=2 and k[-1]<34:x[i]=lt[k[-1]]+.35
                elif not len(k) and B2[j,st[i]]>2:x[i]=3.2
            ok=np.isfinite(x);x=np.where(ok,x,0);x=median_filter(x,5);sal=np.abs(np.diff(x,append=x[-1]))<1.6;P=Q[st]+RT[st]*(l*(h+x))[:,None]
            ok&=~SP.dentro(P,.4);p=shapely.points(P);z=np.zeros(len(P),bool);z[np.unique(t.query(p,predicate='dwithin',distance=2.6)[0])]=True;ok&=~z;z=np.zeros(len(P),bool);z[np.unique(pq.query(p,predicate='intersects')[0])]=True;ok&=~z
            ok&=clase(*P.T)==0;ok&=(st-a>40)&(f-st>40)
            for b0,e0 in trozos(ok&sal,4):
                b=b0
                while b<e0-3:
                    e=min(e0,b+int(r.integers(8,34)));q=np.arange(b,min(e+1,len(st)));b=e;u=r.random();rur=B2[j,st[q]].mean()>1.5
                    if u<.12 or len(q)<4:continue
                    A_=P[q];y=suelo(A_[:,0],A_[:,1])+.1;L=np.r_[0,np.cumsum(np.hypot(*np.diff(A_,axis=0).T))];tot+=L[-1]
                    if u<.40 or rur and u<.6:   # seto
                        seto(A_,y,L,RT[st[q]]*l,float(r.choice([1.3,1.7,2.2])));h_=1.5
                    elif u<.62:   # murete con reja
                        pared(A_,y,L,RT[st[q]]*l,.5,('a','ladrillo',3.));uv=np.stack([np.c_[L[:-1]/2,L[1:]*0+.99],np.c_[L[1:]/2,L[1:]*0+.99],np.c_[L[1:]/2,L[1:]*0+.01],np.c_[L[:-1]/2,L[1:]*0+.01]],1)
                        cuadro('cerca',A_[:-1],A_[1:],y[:-1]+.5,y[:-1]+2.3,y[1:]+.5,y[1:]+2.3,CAPA['c']['reja_negra'],'c',uv);h_=2.3
                    else:
                        h_=float(r.choice([2.,2.4,2.8,3.2]));pared(A_,y,L,RT[st[q]]*l,h_,[('a','ladrillo',4.),('a','piedra',3.),('b','lad_osc',3.),('b','lad_ocr',3.),('a','piedra',3.),('b','i_cal',4.),('a','ladrillo',4.),('b','lad_claro',3.),('b','i_rbeige',3.),('a','muro_graf',6.)][r.integers(10)])
                    for g in range(len(q)-1):ESTR.append([*A_[g],*A_[g+1],y[g:g+2].min()-.2,y[g:g+2].max()+h_,0])
    print('muros m',round(tot))
def trozos(ok,mn):
    ini=np.where(ok&~np.r_[False,ok[:-1]])[0];fi=np.where(ok&~np.r_[ok[1:],False])[0];return[(a,b) for a,b in zip(ini,fi) if b-a>=mn]
def tapa(A2,B2_,y,capa,k,o='medio',u=.1):
    m=len(A2);v=np.stack([np.c_[A2[:,0],y,A2[:,1]],np.c_[B2_[:,0],y,B2_[:,1]]],1).reshape(-1,3);g=np.arange(m-1)*2;f=np.r_[np.c_[g,g+1,g+3],np.c_[g,g+3,g+2]];N_=np.tile([0,1.,0],(2*m,1));orienta(v,N_,f);agrega(v,N_,np.c_[np.repeat(np.arange(m)*.75,2),np.tile([0,u],m)],f,o,k,capa)
def pared(A_,y,L,nn,h,mat,gr=.2):
    k,nm,e=mat;ca=C(k,nm);u=np.stack([np.c_[L[:-1]/e,L[1:]*0+h/e],np.c_[L[1:]/e,L[1:]*0+h/e],np.c_[L[1:]/e,L[1:]*0],np.c_[L[:-1]/e,L[1:]*0]],1);B_=A_+nn*gr
    for X in(A_,B_):cuadro('medio',X[:-1],X[1:],y[:-1]-.5,y[:-1]+h,y[1:]-.5,y[1:]+h,ca,k,u,)
    tapa(A_-nn*.03,B_+nn*.03,y+h+.01,C('b','concreto'),'b')
    for g in(0,-1):cuadro('medio',A_[[g]],B_[[g]],y[[g]]-.5,y[[g]]+h,y[[g]]-.5,y[[g]]+h,ca,k,[[[0,h/e],[.1,h/e],[.1,0],[0,0]]])
def seto(A_,y,L,nn,h):
    ca=C('a','seto');u=np.stack([np.c_[L[:-1]/2,L[1:]*0+h/2],np.c_[L[1:]/2,L[1:]*0+h/2],np.c_[L[1:]/2,L[1:]*0],np.c_[L[:-1]/2,L[1:]*0]],1);w=.8;v=ruido(A_[:,0],A_[:,1],3,5)*.3
    for q in(0,1):X=A_+nn*(q*w+(v*(1 if q else -1))[:,None]);cuadro('medio',X[:-1],X[1:],y[:-1]-.4,y[:-1]+h+v[:-1],y[1:]-.4,y[1:]+h+v[1:],ca,'a',u)
    tapa(A_-nn*v[:,None],A_+nn*(w+v)[:,None],y+h+v,ca,'a',u=.5)
    for g in(0,-1):cuadro('medio',A_[[g]]-nn[[g]]*.3,A_[[g]]+nn[[g]]*1.1,y[[g]]-.4,y[[g]]+h+.1,y[[g]]-.4,y[[g]]+h+.1,ca,'a',[[[0,h/2],[.6,h/2],[.6,0],[0,0]]])
# ---------------------------------------------------------------- pintura
def raya(st,lat,an,color,y=.012):
    """franja continua sobre la calzada"""
    lat=np.broadcast_to(lat,st.shape);cinta(st,[(lat-an/2,y_via(st,lat-an/2)+y),(lat+an/2,y_via(st,lat+an/2)+y)],[(.0*lat+color,),(.0*lat+color,)],C('b','pal_ext'),t='marca',k='b',pp=1e9)
def pintura():
    bl,am=tono([215,215,205]),tono([235,180,40])
    for q,(a,f) in enumerate(zip(INI,FINS)):
        for a0,b0 in ([(a,10380),(17530,f-1)] if q==0 else [(a+(130 if q==2 else 0),f-1-(130 if q==1 else 0))]):
            for c in range(a0,b0,120):
                st=np.arange(c,min(c+120,b0)+1,4);h=MEDIO[st]
                if len(st)<2:continue
                raya(st,-h+.28,.12,bl);raya(st,h-.28,.12,bl)
            car=np.round(median_filter(MEDIO,201)*2/3.35).astype(int)
            for i in range(a0,b0-4,8):
                m=max(2,min(4,car[i]));st=np.array([i,i+3])
                for q_ in range(1,m):raya(st,-MEDIO[st]+2*MEDIO[st]*q_/m,.13,bl)
    # cebras y lineas de pare en los semaforos
    for i,gr in SEMA:
        if gr>5:continue
        h=MEDIO[i];st=np.array([i-7,i-6]) if i>8 else None
        if st is None:continue
        k=np.arange(-h+.5,h-.4,1.0)
        for la in k:raya(np.array([i-4,i-1]),la,.45,bl)
        cinta(st,[(np.full(2,-h+.3),y_via(st,-h+.3)+.012),(np.full(2,h-.3),y_via(st,h-.3)+.012)],[(np.full(2,bl),),(np.full(2,bl),)],C('b','pal_ext'),t='marca',k='b',pp=1e9)
# ---------------------------------------------------------------- semaforos, luces y puentes peatonales
def osm():
    N_={};W_={}
    for f in glob.glob('d/*.json'):
        for o in json.load(open(f))['elements']:(N_ if o['type']=='node' else W_ if o['type']=='way' else {})[o['id']]=o
    return N_,W_
ON,OW=osm()
def xy_(ns):
    E,Nn=T.transform([q['lon'] for q in ns],[q['lat'] for q in ns]);return np.c_[E0-np.array(E),np.array(Nn)-N0]
SEMA=[]
def busca_semaforos():
    p=xy_([q for q in ON.values() if q.get('tags',{}).get('highway')=='traffic_signals'])
    for q,(a,f) in enumerate(zip(INI,FINS)):
        t=cKDTree(Q[a:f]);d,i=t.query(p);v=sorted(set(int(x)+a for x,e in zip(i,d) if e<7));u=[]
        for x in v:
            if x-a<25 or f-x<25:continue
            if not u or x-u[-1]>38:u.append(x)
        SEMA.extend((x,0) for x in u)
    print('semaforos',len(SEMA))
def caja(o,c,e1,e2,a,b,y0,y1,u,capa=None,k='b'):
    p=np.array([c-e1*a/2-e2*b/2,c+e1*a/2-e2*b/2,c+e1*a/2+e2*b/2,c-e1*a/2+e2*b/2]);capa=C('b','pal_ext') if capa is None else capa;B_=np.roll(p,-1,0);y0,y1=np.broadcast_to(y0,4),np.broadcast_to(y1,4)
    cuadro(o,p,B_,y0,y1,np.roll(y0,-1),np.roll(y1,-1),capa,k,[[u,.5]]*4)
    for y,sg in((y1,1),(y0,-1)):v=np.c_[p[:,0],y,p[:,1]];N_=np.tile([0,float(sg),0],(4,1));f=np.array([[0,1,2],[0,2,3]]);orienta(v,N_,f);agrega(v,N_,np.full((4,2),u),f,o,k,capa)
def semaforos():
    ne,am,ve,ro=tono([25,25,25]),tono([240,190,40]),tono([40,200,90]),tono([200,40,35])
    for i,_ in SEMA:
        for l in(1,):
            f,r=FW[i],RT[i];h=MEDIO[i];j=min(i+1,n-1);P=Q[j]+r*(h+1.0);y=float(suelo([P[0]],[P[1]])[0]);prisma('cerca',P[0],P[1],y-.2,y+6.2,.09,C('b','pal_ext'),lados=6,u=am);ESTR.append([P[0],P[1],.1,0,y,y+6,3])
            fin=P-r*(h+1.2);caja('cerca',(P+fin)/2,r,f,h+1.2,.12,y+5.95,y+6.08,am)
            for c in(P-r*.0-f*.18,fin-f*.12,P-r*(h*.55)-f*.12):
                b=y+(2.6 if c is None else 5.05) if not np.allclose(c,P-f*.18) else y+2.7
                caja('cerca',c,r,f,.36,.22,b,b+1.0,ne)
                for q,(u,hh) in enumerate(((ro,.76),(am,.44),(ve,.12))):
                    cc=c-f*.125;A_,B_=cc-r*.1,cc+r*.1;v=np.array([[A_[0],b+hh,A_[1]],[B_[0],b+hh,B_[1]],[B_[0],b+hh+.2,B_[1]],[A_[0],b+hh+.2,A_[1]]]);N_=np.tile([-f[0],0,-f[1]],(4,1));F=np.array([[0,1,2],[0,2,3]]);orienta(v,N_,F);agrega(v,N_,np.full((4,2),u if q==2 else ne if False else u),F,'cerca','b',C('b','pal_ext'))
def luces():
    """alumbrado: los postes que Mapillary ve, y uno cada 34 m donde falten"""
    ob=json.load(open('objetos.json'));p=np.array([T.transform(*o['geometry']['coordinates']) for o in ob if o['object_value']=='object--street-light']);p=np.c_[E0-p[:,0],p[:,1]-N0];d,i,la=M.cerca(p[:,0],p[:,1]);k=(d<14)&(la>0);v=np.sort(i[k]);u=[]
    for x in v:
        if (not u or x-u[-1]>27):u.append(int(x))
    o=[]
    for a,b in zip(u,u[1:]+[u[-1]]):
        o.append(a);g=b-a
        if 60<g<300:m=round(g/36);o+=[int(a+g*q/m) for q in range(1,m)]
    o=np.array([x for x in o if URB[x] and min(abs(x-c) for c in list(INI)+list(FINS))>30]);off=MEDIO[o]+1.15;P=Q[o]+RT[o]*off[:,None];k=~SP.dentro(P,.35);o,P=o[k],P[k];y=suelo(P[:,0],P[:,1])+.1;m=len(o)
    prisma('medio',P[:,0],P[:,1],y-.3,y+9,.11,C('b','concreto'),lados=6,u=None,r1=.07);B_=P-RT[o]*2.1;g=tono([120,125,125]);cuadro('medio',P,B_,y+8.8,y+8.9,y+9.25,y+9.35,C('b','pal_ext'),'b',[[g,.5]]*4)
    for x,b,yy in zip(o,B_,y):caja('medio',b,RT[x],FW[x],.75,.28,yy+9.2,yy+9.34,g)
    for q in range(m):ESTR.append([*P[q],.12,0,y[q],y[q]+6,3])
    PJ.EVITA=lambda p:(clase(p[:,0],p[:,1])!=1)&(cKDTree(P).query(p)[0]>5)
    print('alumbrado',m)
def puentes():
    """pasos elevados de peatones, y el de la Calle 100"""
    gr,az=tono([150,155,155]),tono([200,170,40]);L=[]
    for w in OW.values():
        t=w.get('tags',{})
        if t.get('highway') in('footway','steps','path','cycleway','pedestrian') and t.get('bridge') and all(x in ON for x in w['nodes']):
            q=xy_([ON[x] for x in w['nodes']])
            if EJE.query(q)[0].min()<45:L.append(q)
    li=shapely.linestrings(Q[::5]);cr=0;PP=[]
    for q in L:
        ls=shapely.linestrings(q);c=shapely.intersection(ls,li)
        x=shapely.get_coordinates(c)
        if not len(x):continue
        cr+=1;PP.append(int(EJE.query(x)[1][0]));q=shapely.get_coordinates(shapely.segmentize(ls,4.));d=np.r_[0,np.cumsum(np.hypot(*np.diff(q,axis=0).T))];yk=Y[EJE.query(x)[1]].max()+5.5;u=np.gradient(q,axis=0);u/=np.maximum(np.hypot(*u.T),1e-6)[:,None];nn=np.c_[-u[:,1],u[:,0]]*1.25;m=len(q)
        for a,b,h0,h1,c_ in((q-nn,q+nn,0,0,gr),(q+nn,q-nn,-.45,-.45,gr)):
            v=np.stack([np.c_[a[:,0],np.full(m,yk+h0),a[:,1]],np.c_[b[:,0],np.full(m,yk+h1),b[:,1]]],1).reshape(-1,3);g=np.arange(m-1)*2;f=np.r_[np.c_[g,g+1,g+3],np.c_[g,g+3,g+2]];N_=np.tile([0,1. if h0==0 else -1.,0],(2*m,1));orienta(v,N_,f);agrega(v,N_,np.full((2*m,2),c_),f,'medio','b',C('b','pal_ext'))
        for sg in(-1,1):
            e=q+nn*sg;cuadro('medio',e[:-1],e[1:],yk-.45,yk+.1,yk-.45,yk+.1,C('b','pal_ext'),'b',[[az,.5]]*4)
            for h in(.45,.8,1.15):cuadro('medio',e[:-1],e[1:],yk+h,yk+h+.05,yk+h,yk+h+.05,C('b','pal_ext'),'b',[[gr,.5]]*4)
            for z in range(0,m):prisma('medio',e[z,0],e[z,1],yk,yk+1.18,.03,C('b','pal_ext'),u=gr)
        pi=[0,m-1]+[z for z in range(1,m-1) if z%3==0];pi=[z for z in pi if not SP.dentro(q[[z]],1.2)[0]]
        for z in pi:y=float(suelo([q[z,0]],[q[z,1]])[0]);prisma('medio',q[z,0],q[z,1],y-.5,yk-.4,.32,C('b','concreto'),lados=8,u=None);ESTR.append([*q[z],.32,0,y,y+5,3])
        for z,sg in((0,-1),(m-1,1)):   # escalera en cada punta, a lo largo del anden
            i=EJE.query(q[z])[1];f=FW[i];y=float(suelo([q[z,0]+f[0]*9],[q[z,1]+f[1]*9])[0]);K=16
            for a in range(K):
                c=q[z]+f*(1.3+a*.55);hh=yk-(yk-y)*(a+1)/K
                if SP.dentro(c[None],.9)[0]:continue
                caja('medio',c,f,RT[i],.6,1.9,hh-.22,hh,gr)
    print('puentes peatonales',cr,PP)
    for q,a in zip(*leer('puente')):
        c=shapely.get_coordinates(q.centroid)[0];d,i=EJE.query(c)
        if a['PUETIPO']!=1 or d>60:continue
        rr=shapely.get_coordinates(shapely.minimum_rotated_rectangle(q))[:4];e=rr[1]-rr[0];e=e if np.hypot(*e)>np.hypot(*(rr[2]-rr[1])) else rr[2]-rr[1];lg=np.hypot(*e);e/=lg;pt=shapely.get_coordinates(shapely.segmentize(q.exterior,3.))[:-1];s_=(pt-c)@e;ex=[c+e*s_.min()*1.02,c+e*s_.max()*1.02];ya,yb=[float(DT([p[0]],[p[1]])[0]) for p in ex];cl=Y[i]+5.4
        def alto(p):
            v=(p-c)@e;t=(v-s_.min())/(s_.max()-s_.min());return np.maximum(ya+(yb-ya)*t,cl-np.maximum(np.abs(v)-22,0)*.09)
        for z in shapely.get_parts(shapely.constrained_delaunay_triangles(shapely.polygons(pt))):
            v=shapely.get_coordinates(z)[:3];h=alto(v)
            for dy,sg,ca,k in((0,1.,C('a','asfalto_gris'),'a'),(-1.1,-1.,C('b','concreto'),'b')):V=np.c_[v[:,0],h+dy,v[:,1]];N_=np.tile([0,sg,0],(3,1));f=np.array([[0,1,2]]);orienta(V,N_,f);agrega(V,N_,(v-v.min(0))/7,f,'suelo' if sg>0 else 'medio',k,ca)
        h=alto(pt);A_,B_=pt,np.roll(pt,-1,0);cuadro('medio',A_,B_,h-1.1,h+.85,np.roll(h,-1)-1.1,np.roll(h,-1)+.85,C('b','concreto'),'b',[[0,1],[1.5,1],[1.5,0],[0,0]])
        print('puente vehicular',a['PUEUBICACI'],round(lg),'m, gálibo',round(cl-Y[i],1),'extremos',round(ya-Y[i],1),round(yb-Y[i],1))
def paraderos():
    p=xy_([q for q in ON.values() if q.get('tags',{}).get('highway')=='bus_stop']);d,i,la=M.cerca(p[:,0],p[:,1]);v=[];a_,v_,g=tono([150,160,165]),tono([90,120,135]),tono([25,60,140])
    for x in np.unique(i[(d<14)&(la>0)]):
        if (v and x-v[-1]<60) or not URB[x] or min(abs(x-c) for c in list(INI)+list(FINS))<40:continue
        P=Q[x]+RT[x]*(MEDIO[x]+2.6);e=Q[x+3]+RT[x+3]*(MEDIO[x+3]+3);b=Q[x-3]+RT[x-3]*(MEDIO[x-3]+3)
        if SP.dentro(np.array([P,e,b]),1.0).any() or (clase(*np.array([P,e,b]).T)!=2).any():continue
        v.append(x);y=float(suelo([P[0]],[P[1]])[0])+.15;f,r=FW[x],RT[x];caja('cerca',P,f,r,4.6,1.7,y+2.45,y+2.6,a_);caja('cerca',P+r*.75,f,r,4.2,.06,y+.35,y+2.2,v_);caja('cerca',P+r*.35,f,r,3.2,.4,y+.42,y+.5,a_)
        for z in(-2.1,2.1):q=P+f*z+r*.75;prisma('cerca',q[0],q[1],y-.1,y+2.5,.05,C('b','pal_ext'),u=a_);ESTR.append([*q,.06,0,y,y+2.5,3])
        q=P+f*2.9;prisma('cerca',q[0],q[1],y-.1,y+2.9,.05,C('b','pal_ext'),u=a_);caja('cerca',q,f,r,.06,.6,y+2.1,y+2.9,g)
    print('paraderos',len(v))
# ---------------------------------------------------------------- arboles
def cobertura2():
    """cerca de la via el pasto sale de los planos: nada crece en calzadas, andenes duros, patios ni casas"""
    o,x0,z0=PJ.COB['o'],PJ.COB['x'],PJ.COB['z'];nz,nx=o.shape
    for a in range(0,nz,200):
        jj,ii=np.meshgrid(np.arange(a,min(a+200,nz)),np.arange(nx),indexing='ij');P=np.c_[x0-(ii.ravel()+.5)*4,z0-(jj.ravel()+.5)*4];d,i=EJE.query(P,distance_upper_bound=190);k=np.isfinite(d);P,i=P[k],i[k];jj,ii=jj.ravel()[k],ii.ravel()[k]
        if not len(P):continue
        c=clase(P[:,0],P[:,1]);v,h=orto(P[:,0],P[:,1]);duro=(c==1)|(c==2)&(v<=24)|(c==0)&h&(v<=24)&URB[i];b=np.zeros(len(P),bool);b[np.unique(SP.EDI[0].query(shapely.points(P),predicate='intersects')[0])]=True
        o[jj[duro|b],ii[duro|b]]=3;g=(c>=2)&~duro&~b;o[jj[g],ii[g]]=5
        # en la ciudad no pastan vacas
    jj,ii=np.meshgrid(np.arange(0,nz,8),np.arange(0,nx,8),indexing='ij');_,i=EJE.query(np.c_[x0-(ii.ravel()+4)*4,z0-(jj.ravel()+4)*4]);u=np.repeat(np.repeat((iN[i]<11300).reshape(jj.shape),8,0),8,1)[:nz,:nx]
    o[u&(o==0)]=5
    guarda('cobertura.bin',o.tobytes())
def arboles():
    g,a=leer('arbol');p=np.array(g);h=np.array([float(q['ALTURA_TOT'] or 0) for q in a]);nm=np.array([(q['NOMBRE_ESP'] or '').lower() for q in a]);k=h>.8;p,h,nm=p[k],h[k],nm[k]
    d,i=EJE.query(p);k=(d<135)&~SP.dentro(p,.45);z=np.zeros(len(p),bool);z[np.unique(SP.EDI[0].query(shapely.points(p),predicate='intersects')[0])]=True;k&=~z;p,h,nm,d=p[k],h[k],nm[k],d[k];r=np.random.default_rng(4)
    pin=np.array([any(w in q for w in('pino','cipr','arauc','casuar')) for q in nm]);euc=np.array(['eucalipto' in q and 'flor' not in q for q in nm]);ro=np.array([any(w in q for w in('roble','nogal','liquid')) for q in nm]);an=np.clip(h*np.where(pin,.5,np.where(euc,.42,.82))*r.uniform(.85,1.2,len(h)),1.,12)
    t=np.where(h<2.2,32+r.integers(0,8,len(h)),np.where(pin,8+r.integers(0,4,len(h)),np.where(ro,12+r.integers(0,4,len(h)),np.where(euc,1,0)*4+r.integers(0,4,len(h)))));print('arboles del inventario',len(p),(h>2.2).sum())
    # fuera del Distrito, y en los lotes privados: copas de la altura de dosel
    from scipy.ndimage import maximum_filter
    ch=np.load('chm2.npy').astype('f4')/4;c=G(ch,.8);m=(c==maximum_filter(c,5))&(c>3);jj,ii=np.where(m);q=np.c_[E0-(bx0+(ii+.5)*2),by1-(jj+.5)*2-N0];hh=ch[jj,ii];dd,_=EJE.query(q,distance_upper_bound=130);k=np.isfinite(dd);q,hh=q[k],hh[k]
    nn=r.integers(0,n,n*12);la=r.uniform(4,45,len(nn))*r.choice([-1,1],len(nn));f=Q[nn]+RT[nn]*la[:,None];hf=Raster(ch,2)(f[:,0],f[:,1],0);k=hf>4;q=np.vstack([q,f[k]]);hh=np.r_[hh,hf[k]]
    k=~SP.dentro(q,1.3)&(clase(q[:,0],q[:,1])!=1)&(cKDTree(p).query(q)[0]>5);z=np.zeros(len(q),bool);z[np.unique(SP.EDI[0].query(shapely.points(q),predicate='dwithin',distance=1.)[0])]=True;k&=~z&libre(q[:,0],q[:,1],.4);q,hh=q[k],hh[k]
    oc={};si=np.zeros(len(q),bool)
    for x,(u,v) in enumerate(q):
        a_,b_=int(u//5),int(v//5)
        if any((u-e)**2+(v-w)**2<23 for x1 in(-1,0,1) for x2 in(-1,0,1) for e,w in oc.get((a_+x1,b_+x2),())):continue
        oc.setdefault((a_,b_),[]).append((u,v));si[x]=True
    q,hh=q[si],hh[si];tq=np.where(ruido(q[:,0],q[:,1],110,11)>.62,8,0)+r.integers(0,4,len(q));tq+=np.where((tq<8)&(r.random(len(q))<.4),4,0);aq=np.clip(hh*np.where(tq>7,.5,.75)*r.uniform(.85,1.15,len(q)),1.8,11);print('otros arboles',len(q))
    p=np.vstack([p,q]);h=np.r_[h,hh];an=np.r_[an,aq];t=np.r_[t,tq];y=en_malla(p[:,0],p[:,1]);F=np.c_[p[:,0]*10,p[:,1]*10,(y-2000)*20,h*20,an*20,t].round().astype('<i4');guarda('arboles.bin',F.T.tobytes());guarda('frailejones.bin',np.array([int(Q[0,0]*100),int(Q[0,1]*100)+150000,55000,1,1,3],'<i4').tobytes())
def salida():
    fu=fuente;i=fu.index("def via(k, r)");j=fu.index("def js(o)");ns=dict(np=np,base64=base64,PISO={'a':'asphalt'});exec(fu[i:j],ns)
    js=lambda o:json.dumps(o,separators=(',',':'));P=np.c_[Q[:,0],Y,Q[:,1]]
    v={k:ns['via'](k,dict(p=P[a:f],h=MEDIO[a:f],pe=PE[a:f],su=[(0,'a')])) for k,a,f in zip(NOMB,INI,FINS)}
    L=empaca();F=M.fotos();guarda('cortes.bin',b'{}')
    open(M.S+'septima.js','w').write("// Generated by tools/circunvalar/norte/septima_obra.py: Carrera Septima from Calle 92\n// to La Caro, around its own origin (EPSG:9377 %d, %d). SEN runs north; SES and SET, south.\n"%(E0,N0)
      +'export const roads=%s\n'%js(v)+'export const tiles=%s\n'%js({k:M.CARPETA+'z-%s.bin'%k for k in L})+'export const photographs=%s\n'%js(F)+'export const relief=%s\n'%js(M.REL)
      +'export const cover=%s\n'%js(dict(x=PJ.COB['x'],z=PJ.COB['z'],step=4,nx=PJ.COB['nx'],nz=PJ.COB['nz'])))
    print(sum(os.path.getsize(f) for f in glob.glob(M.PUB+'*'))/1e6,'MB')
if __name__=='__main__':
    t0=time.time()
    def paso(f,*a):
        t=time.time();f(*a);print('   ',getattr(f,'__name__','?'),round(time.time()-t,1),flush=True)
    for f in glob.glob(M.PUB+'*.bin'):os.remove(f)
    e7=json.load(open('ejes7.json'));PJ.AUTO.update(e7['N']['w']+e7['S']['w'])
    paso(PJ.trazos);M.KB[:]=0;paso(SP.via);paso(SP.terr);paso(M.lejos);PJ.calles()
    # las calles laterales de OSM solo donde no llegan los poligonos de Catastro
    for q,(g,h,dd) in enumerate(VIAS_):VIAS_[q]=(g,h,np.where((g[:,1]+N0<2092350)&(dd<215),1e3,dd))
    paso(PJ.laterales);paso(edificios);paso(fachas_fuera);busca_semaforos();paso(muros);paso(pintura);paso(semaforos);paso(luces);paso(puentes);paso(paraderos)
    u=PUEBLO.copy()   # nada se tiende de una calzada a otra
    for a in list(INI)+list(FINS):PUEBLO[max(a-45,0):a+45]=True
    paso(PJ.lados);PUEBLO[:]=u;paso(PJ.luz);PJ.UNICO=~DOBLE;paso(PJ.senales);PJ.letreros();paso(PJ.cobertura);paso(cobertura2);paso(arboles);paso(PJ.choques_);paso(salida);print('FIN',round(time.time()-t0))
