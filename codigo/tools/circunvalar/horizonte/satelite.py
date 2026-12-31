"""Color del suelo cada 20 m, de Sentinel-2 y sin nubes: s2.npy. Tarda unos diez minutos."""
import os,re,json,urllib.request,numpy as np,rasterio
from concurrent.futures import ThreadPoolExecutor
from rasterio.transform import from_origin
from rasterio.warp import reproject,Resampling
from rasterio.enums import Resampling as RS
os.environ.update(GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR',CURL_CA_BUNDLE=os.path.expanduser('~/.ccr/ca-bundle.crt'))
S='https://sentinel-cogs.s3.us-west-2.amazonaws.com/'
lee=lambda u:urllib.request.urlopen(u,timeout=40).read().decode()
def carp(p):
    try:return re.findall('<CommonPrefixes><Prefix>(.*?)</Prefix>',lee(S+'?list-type=2&delimiter=/&prefix='+p))
    except Exception:return []
def nub(p):
    try:return json.loads(lee(S+p+p.split('/')[-2]+'.json'))['properties'].get('eo:cloud_cover',99),p
    except Exception:return 99,p
E=ThreadPoolExecutor(24)
x0,x1,y0,y1=4826000,4892000,2034000,2116000;W,H=(x1-x0)//20,(y1-y0)//20;D=from_origin(x0,y1,20,20)
from scipy.ndimage import binary_dilation
def esc(q):
    try:
        with rasterio.open('/vsicurl/'+S+q[1]+'SCL.tif') as d:
            t=np.zeros((H,W),'u1');a=d.read(1);reproject(a,t,src_transform=d.transform,src_crs=d.crs,dst_transform=D,dst_crs=9377,resampling=Resampling.nearest)
        with rasterio.open('/vsicurl/'+S+q[1]+'TCI.tif') as d:
            f=2;a=d.read(out_shape=(3,d.height//f,d.width//f),resampling=RS.average).astype('f4');o=np.zeros((3,H,W),'f4')
            reproject(a,o,src_transform=d.transform*d.transform.scale(f,f),src_crs=d.crs,dst_transform=D,dst_crs=9377,resampling=Resampling.bilinear)
        o[:,binary_dilation(np.isin(t,[0,1,3,8,9,10]),iterations=5)]=np.nan
        return o.astype('f2')
    except Exception as e:print(repr(e)[:90])
A=[]
for z,s in(('L','W'),('L','X'),('K','W'),('K','X')):
    pr=[f'sentinel-s2-l2a-cogs/18/N/{s}{z}/{a}/{b}/' for a in range(2020,2027) for b in range(1,13)]
    e=sorted(E.map(nub,sum(E.map(carp,pr),[])));print(s+z,len(e),[round(q[0]) for q in e[:9]])
    A+=[o for o in ThreadPoolExecutor(3).map(esc,e[:9]) if o is not None]
A=np.stack(A);R=np.zeros((3,H,W),'f4')
for i in range(0,H,400):
    b=np.sort(A[:,:,i:i+400].astype('f4'),0);n=np.isfinite(b).sum(0);R[:,i:i+400]=np.take_along_axis(b,np.maximum(np.round(.4*(n-1)),0).astype(int)[None],0)[0]
np.save('s2.npy',R);print('vacio',np.isnan(R[0]).mean())
from PIL import Image
Image.fromarray(np.clip(np.nan_to_num(R),0,255).astype('u1').transpose(1,2,0)).save('s2.png')
