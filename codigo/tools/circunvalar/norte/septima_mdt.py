"""Terreno del corredor de la Septima: MDT 2025 de IDECA a 2 m y, fuera del Distrito, Copernicus."""
import json,requests,io,numpy as np,rasterio,os
from rasterio.transform import from_origin
from rasterio.warp import reproject,Resampling
from concurrent.futures import ThreadPoolExecutor
xy=np.array(json.load(open('ejes7.json'))['N']['xy']);m=2600
x0,y0=np.floor((xy.min(0)-m)/1024)*1024;x1,y1=np.ceil((xy.max(0)+m)/1024)*1024
json.dump([x0,y0,x1,y1],open('caja_mdt.json','w'));print(x0,y0,x1,y1,(x1-x0)/1e3,(y1-y0)/1e3)
U='https://serviciosgis.catastrobogota.gov.co/image/rest/services/Imagenes/modelodigitalterreno2025funcion/ImageServer/exportImage'
def f(c):
    a,b=c
    for t in range(4):
        try:
            r=requests.get(U,params=dict(f='image',bbox=f'{a},{b},{a+2048},{b+2048}',bboxSR=9377,imageSR=9377,size='1024,1024',format='tiff',pixelType='F32',interpolation='RSP_BilinearInterpolation'),timeout=90)
            with rasterio.open(io.BytesIO(r.content)) as d:return c,d.read(1)
        except Exception as e:x=repr(e)[:80]
    print(c,x);return c,None
C=[(a,b) for a in np.arange(x0,x1,2048) for b in np.arange(y0,y1,2048)]
H,W=int((y1-y0)/2),int((x1-x0)/2);D=np.full((H+1024,W+1024),np.nan,'f4')
for (a,b),o in ThreadPoolExecutor(4).map(f,C):
    if o is not None:j=int((y1-b-2048)/2);i=int((a-x0)/2);D[max(j,0):j+1024,i:i+1024]=o[max(-j,0):]
D=D[:H,:W];D[(D<2400)|(D>3700)]=np.nan
print('MDT cubre',np.isfinite(D).mean());np.save('mdt2.npy',D)
