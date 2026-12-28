import sys,io;sys.path.insert(0,'/mnt/project-files/circunvalar-test/scripts')
import numpy as np
from get import P
from PIL import Image
from concurrent.futures import ThreadPoolExecutor as TP
import os;os.makedirs('web',exist_ok=True)
# Relieve de 16 m y ortofoto de 3 m para toda la avenida: 12,3 x 18,4 km
R=np.load('f3/roads.npz');i=np.abs(R['Ss']-6250).argmin();E0,N0=R['Sa'][i].round(1);np.save('web/o.npy',[E0,N0])
CX,CZ=-630,714;ce,cn=E0-CX,N0+CZ;hx,hz=6144,9216
S='/image/rest/services/'
def m(j):
    b=(ce-hx-8,cn-hz-8+(1-j)*0,ce+hx+8,cn+hz+8)
    return P(S+'Imagenes/modelodigitalterreno2025funcion/ImageServer/exportImage',bbox='%f,%f,%f,%f'%b,bboxSR=9377,imageSR=9377,size='769,1153',format='tiff',pixelType='F32',noData='-9999',interpolation='RSP_BilinearInterpolation',f='image')
Z=np.asarray(Image.open(io.BytesIO(m(0))));print(Z.shape,np.percentile(Z,[0,1,5,50,95,100]),(Z<1000).mean());np.save('web/far.npy',Z)
w=3072
def o(a):
    s,i,j=a;x,y=ce-hx+i*w,cn-hz+j*w
    for _ in range(4):
        try:return Image.open(io.BytesIO(P(S+f'imagenesfunciones/{s}/ImageServer/exportImage',bbox=f'{x},{y},{x+w},{y+w}',bboxSR=9377,imageSR=9377,size='1024,1024',format='jpgpng',f='image'))).convert('RGBA')
        except Exception as e:print(a,e)
T=[(s,i,j) for s in('orthocerros2025funcion','orthourbana2025funcion') for i in range(4) for j in range(6)]
im=Image.new('RGBA',(4096,6144),(0,0,0,0))
with TP(6) as p:
    for (s,i,j),g in zip(T,p.map(o,T)):im.paste(g,(i*1024,(5-j)*1024),g)
im.save('web/orto.png',compress_level=1);a=np.asarray(im);print('vacio',(a[...,3]<9).mean())
im.convert('RGB').resize((600,900)).save('web/orto_s.jpg')
