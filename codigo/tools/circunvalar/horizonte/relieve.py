"""Alturas de Copernicus GLO-30 cada 32 m: dem.npy"""
import os;os.environ.update(GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR',CURL_CA_BUNDLE=os.path.expanduser('~/.ccr/ca-bundle.crt'))
import numpy as np,rasterio
from rasterio.transform import from_origin
from rasterio.warp import reproject,Resampling
x0,x1,y0,y1=4826000,4892000,2034000,2116000;W,H=(x1-x0)//32,(y1-y0)//32
R=np.full((H,W),np.nan,'f4')
for la in(3,4,5):
  for lo in(75,74):
    n=f'Copernicus_DSM_COG_10_N{la:02d}_00_W{lo:03d}_00_DEM'
    try:
      with rasterio.open(f'/vsicurl/https://copernicus-dem-30m.s3.amazonaws.com/{n}/{n}.tif') as s:
        o=np.full((H,W),np.nan,'f4');reproject(rasterio.band(s,1),o,dst_transform=from_origin(x0,y1,32,32),dst_crs=9377,dst_nodata=np.nan,resampling=Resampling.bilinear);k=np.isfinite(o)&np.isnan(R);R[k]=o[k];print(n,k.mean())
    except Exception as e:print(n,repr(e)[:90])
np.save('dem.npy',R);print(np.nanmin(R),np.nanmax(R),np.isnan(R).mean())
