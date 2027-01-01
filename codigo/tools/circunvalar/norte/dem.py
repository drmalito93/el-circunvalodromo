import os,json,numpy as np,rasterio
from rasterio.transform import from_origin
from rasterio.warp import reproject,Resampling
x0,y0,x1,y1=json.load(open('caja.json'));W,H=int((x1-x0)/16),int((y1-y0)/16);R=np.full((H,W),np.nan,'f4')
for f in('W074.tif','N05W074.tif','W075.tif','N05W075.tif'):
    if not os.path.exists(f):continue
    with rasterio.open(f) as s:
        o=np.full((H,W),np.nan,'f4');reproject(rasterio.band(s,1),o,dst_transform=from_origin(x0,y1,16,16),dst_crs=9377,dst_nodata=np.nan,resampling=Resampling.cubic)
        k=np.isnan(R)&(o>500);R[k]=o[k]
print(R.shape,np.isnan(R).mean(),np.nanmin(R),np.nanmax(R));np.save('dem16.npy',np.nan_to_num(R))
