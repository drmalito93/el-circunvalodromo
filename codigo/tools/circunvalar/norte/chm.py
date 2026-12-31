import math,os,json,numpy as np,rasterio
from rasterio.transform import from_origin
from rasterio.warp import reproject,Resampling,transform_bounds
from concurrent.futures import ThreadPoolExecutor
os.environ.update(GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR',CURL_CA_BUNDLE=os.path.expanduser('~/.ccr/ca-bundle.crt'))
x0,y0,x1,y1=json.load(open('caja.json'));w,s,e,n=transform_bounds(9377,4326,x0,y0,x1,y1)
z=10;X=lambda l:int((l+180)/360*2**z);Y=lambda a:int((1-math.asinh(math.tan(math.radians(a)))/math.pi)/2*2**z)
def qk(x,y):return ''.join(str((x>>i&1)+2*(y>>i&1)) for i in range(z-1,-1,-1))
K=[qk(x,y) for x in range(X(w),X(e)+1) for y in range(Y(n),Y(s)+1)];print(K)
os.makedirs('chm',exist_ok=True)
def baja(k):
    p=f'chm/{k}.tif'
    if not os.path.exists(p):os.system(f'curl -s --retry 3 -o {p} https://dataforgood-fb-data.s3.amazonaws.com/forests/v2/global/dinov3_global_chm_v2_ml3/chm/{k}.tif')
    return p
P=list(ThreadPoolExecutor(4).map(baja,K));print([os.path.getsize(p)/1e6 for p in P])
# corredor completo a 2 m
W,H=int((x1-x0)/2),int((y1-y0)/2);O=np.zeros((H,W),'f4')
for p in P:
    with rasterio.open(p) as d:
        print(d.res,d.crs,d.dtypes,d.shape,d.nodata)
        o=np.zeros((H,W),'f4');reproject(rasterio.band(d,1),o,dst_transform=from_origin(x0,y1,2,2),dst_crs=9377,resampling=Resampling.max,num_threads=4,dst_nodata=0,init_dest_nodata=True)
        O=np.maximum(O,np.where(o<200,o,0))
np.save('chm2.npy',np.clip(O*4,0,255).astype('u1'));print(np.percentile(O,[10,50,90,99]))
