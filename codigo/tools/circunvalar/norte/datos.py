import os,json,numpy as np,rasterio,sys
from rasterio.transform import from_origin
from rasterio.warp import reproject,Resampling,transform_bounds
from rasterio.windows import from_bounds
os.environ.update(GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR',CURL_CA_BUNDLE=os.path.expanduser('~/.ccr/ca-bundle.crt'),GDAL_HTTP_MULTIRANGE='YES',VSI_CACHE='TRUE')
xy=np.array(json.load(open('eje0.json'))['xy']);m=6000
x0,y0=np.floor((xy.min(0)-m)/1000)*1000;x1,y1=np.ceil((xy.max(0)+m)/1000)*1000
json.dump([x0,y0,x1,y1],open('caja.json','w'));print(x0,y0,x1,y1)
def trae(ruta,px,re,dt='f4',banda=1):
    W,H=int((x1-x0)/px),int((y1-y0)/px);T=from_origin(x0,y1,px,px);o=np.zeros((H,W),dt)
    with rasterio.open(ruta) as d:
        b=transform_bounds(9377,d.crs,x0,y0,x1,y1);v=from_bounds(*b,d.transform).round_offsets().round_lengths()
        f=max(1,int(px/2/ (abs(d.res[0])*(111000 if d.crs.is_geographic else 1))))
        a=d.read(banda,window=v,boundless=True,fill_value=0,out_shape=(int(v.height//f),int(v.width//f))).astype(dt)
        t=d.window_transform(v)*rasterio.Affine.scale(v.width/a.shape[1],v.height/a.shape[0])
        reproject(a,o,src_transform=t,src_crs=d.crs,dst_transform=T,dst_crs=9377,resampling=re)
    return o
if sys.argv[1]=='dem':
    np.save('dem16.npy',trae('W074.tif',16,Resampling.cubic))
if sys.argv[1]=='wc':
    np.save('wc.npy',trae('/vsicurl/https://esa-worldcover.s3.eu-central-1.amazonaws.com/v200/2021/map/ESA_WorldCover_10m_2021_v200_N03W075_Map.tif',8,Resampling.nearest,'u1'))
