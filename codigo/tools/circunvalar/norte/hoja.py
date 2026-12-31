import json,subprocess,io,sys,numpy as np
from PIL import Image,ImageDraw
from pyproj import Transformer
from concurrent.futures import ThreadPoolExecutor
F=Transformer.from_crs(4326,9377,always_xy=True)
xy=np.array(json.load(open('eje0.json'))['xy']);d=np.r_[0,np.cumsum(np.hypot(*np.diff(xy,axis=0).T))]
S=np.arange(0,d[-1],10);P=np.c_[np.interp(S,d,xy[:,0]),np.interp(S,d,xy[:,1])]
from scipy.spatial import cKDTree
K=cKDTree(P);u=np.gradient(P,axis=0);R=np.degrees(np.arctan2(u[:,0],u[:,1]))%360
A=[]
for x in json.load(open('fotos.json')):
    g=x.get('computed_geometry') or x['geometry'];q=F.transform(*g['coordinates']);e,i=K.query(q)
    c=x.get('computed_compass_angle',x.get('compass_angle',0));A.append((S[i],e,(c-R[i]+180)%360-180,x['captured_at'],x['is_pano'],x['id']))
if __name__=='__main__':
    ini,fin,paso,sal=float(sys.argv[1]),float(sys.argv[2]),float(sys.argv[3]),sys.argv[4]
    L=[]
    for s in np.arange(ini,fin,paso):
        c=[a for a in A if abs(a[0]-s)<paso/2 and a[1]<15 and not a[4] and (abs(a[2])<25 or abs(a[2])>155)]
        if c:L.append(min(c,key=lambda a:abs(a[0]-s)/50+(abs(a[2])>90)*.5-(a[3]/3e10-50)*.5))
    def g(a):
        r=json.loads(subprocess.run(['curl','-s','-m','20',f'https://graph.mapillary.com/{a[5]}?fields=thumb_1024_url'],capture_output=True,text=True).stdout)
        return Image.open(io.BytesIO(subprocess.run(['curl','-s','-m','25',r['thumb_1024_url']],capture_output=True).stdout)).convert('RGB')
    I=list(ThreadPoolExecutor(8).map(g,L));W=460;H=300;n=4
    h=Image.new('RGB',(W*n,H*(-(-len(I)//n))));D=ImageDraw.Draw(h)
    for k,(a,i) in enumerate(zip(L,I)):
        i.thumbnail((W,H));x,y=k%n*W,k//n*H;h.paste(i,(x,y));D.rectangle((x,y,x+170,y+13),fill='black');D.text((x+2,y+1),f's{a[0]:.0f} {"ida" if abs(a[2])<90 else "vuelta"} {1970+a[3]/31557600000:.1f}',fill='yellow')
    h.save(sal,quality=80);print(len(I))
