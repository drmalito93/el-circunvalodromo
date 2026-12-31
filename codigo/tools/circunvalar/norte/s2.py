import os,re,json,urllib.request,numpy as np,rasterio
from concurrent.futures import ThreadPoolExecutor
from rasterio.transform import from_origin
from rasterio.warp import reproject,Resampling,transform_bounds
from rasterio.windows import from_bounds
os.environ.update(GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR',CURL_CA_BUNDLE=os.path.expanduser('~/.ccr/ca-bundle.crt'))
x0,y0,x1,y1=json.load(open('caja.json'));S='https://sentinel-cogs.s3.us-west-2.amazonaws.com/'
lee=lambda u:urllib.request.urlopen(u,timeout=40).read().decode()
def carp(p):return re.findall('<CommonPrefixes><Prefix>(.*?)</Prefix>',lee(S+'?list-type=2&delimiter=/&prefix='+p))
def nub(p):
    try:return json.loads(lee(S+p+p.split('/')[-2]+'.json'))['properties'].get('eo:cloud_cover',99),p
    except Exception:return 99,p
E=ThreadPoolExecutor(16)
esc=sorted(E.map(nub,sum(E.map(carp,['sentinel-s2-l2a-cogs/18/N/XL/%d/%d/'%(a,b) for a in range(2021,2026) for b in range(1,13)]),[])))
print(len(esc),esc[:3]);json.dump(esc,open('esc.json','w'))
W,H=int((x1-x0)/8),int((y1-y0)/8);D=from_origin(x0,y1,8,8)
def rec(p,cerca=False,b=1):
    with rasterio.open('/vsicurl/'+S+p) as d:
        v=from_bounds(*transform_bounds(9377,d.crs,x0,y0,x1,y1),d.transform).round_offsets().round_lengths()
        a=d.read(b,window=v,boundless=True,fill_value=0).astype('f4');o=np.zeros((H,W),'f4')
        reproject(a,o,src_transform=d.window_transform(v),src_crs=d.crs,dst_transform=D,dst_crs=9377,resampling=Resampling.nearest if cerca else Resampling.bilinear)
    return o
from scipy.ndimage import binary_dilation
def esc1(q):
    try:
        t=rec(q[1]+'SCL.tif',True);mal=binary_dilation(np.isin(t,[0,1,3,8,9,10]),iterations=6)
        c=np.stack([rec(q[1]+'TCI.tif',b=k) for k in(1,2,3)]);nir,r=rec(q[1]+'B08.tif'),rec(q[1]+'B04.tif')
        nd=(nir-r)/np.maximum(nir+r,1);o=np.concatenate([c,nd[None]*250]);o[:,mal]=np.nan;return o.astype('f2')
    except Exception as e:print(repr(e)[:90])
L=[o for o in ThreadPoolExecutor(6).map(esc1,esc[:16]) if o is not None];A=np.stack(L);print(A.shape,np.isfinite(A[:,0]).sum(0).min())
del L
R=np.zeros((7,H,W),'f4')
def cuant(b,q):
    b=np.sort(b,0);n=np.isfinite(b).sum(0)
    return np.take_along_axis(b,np.maximum(np.round(q*(n-1)),0).astype(int)[None],0)[0]
for i in range(0,H,500):
    b=A[:,:,i:i+500].astype('f4')
    for k in range(4):R[k,i:i+500]=cuant(b[:,k],.4 if k<3 else .5)
    for k,q in enumerate((.1,.5,.9)):R[4+k,i:i+500]=cuant(b[:,3],q)
np.save('s2.npy',R);from PIL import Image
Image.fromarray(np.clip(np.nan_to_num(R[:3]),0,255).astype('u1').transpose(1,2,0)).save('s2.png')
