"""Que es verde y que es duro alrededor de la Septima, segun la ortofoto 2025 de IDECA reducida a 1 m. La foto no va en el juego."""
import json,requests,io,numpy as np
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
x0,y0,x1,y1=json.load(open('caja_mdt.json'));xy=np.array(json.load(open('ejes7.json'))['N']['xy'])
U='https://serviciosgis.catastrobogota.gov.co/image/rest/services/imagenesfunciones/orthourbana2025funcion/ImageServer/exportImage'
O=np.zeros((int(y1-y0),int(x1-x0),3),'u1')
C=[(a,b) for a in np.arange(x0,x1,1024) for b in np.arange(y0,y1,1024) if (np.maximum(np.abs(xy-[a+512,b+512]).max(1)-512,0)).min()<330]
def f(c):
    a,b=c
    for t in range(4):
        try:
            r=requests.get(U,params=dict(f='image',bbox=f'{a},{b},{a+1024},{b+1024}',bboxSR=9377,imageSR=9377,size='1024,1024',format='jpgpng',interpolation='RSP_BilinearInterpolation'),timeout=90)
            return c,np.array(Image.open(io.BytesIO(r.content)).convert('RGB'))
        except Exception as e:x=repr(e)[:80]
    print(c,x);return c,None
for (a,b),o in ThreadPoolExecutor(4).map(f,C):
    if o is not None:O[int(y1-b-1024):int(y1-b),int(a-x0):int(a-x0)+1024]=o
print(len(C),'cuadros',(O.sum(2)>0).mean());np.save('orto1.npy',O)
