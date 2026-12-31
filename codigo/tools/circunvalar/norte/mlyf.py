# objetos detectados por Mapillary y fotos a lo largo de la via
import json,subprocess,os,sys,time
import numpy as np
from pyproj import Transformer
from concurrent.futures import ThreadPoolExecutor
T=Transformer.from_crs(9377,4326,always_xy=True)
xy=np.array(json.load(open('eje0.json'))['xy']);d=np.r_[0,np.cumsum(np.hypot(*np.diff(xy,axis=0).T))]
S=np.arange(0,d[-1],150);P=np.c_[np.interp(S,d,xy[:,0]),np.interp(S,d,xy[:,1])]
def q(ruta,b,campos):
    for t in range(3):
        r=subprocess.run(['curl','-s','-m','40','-G',f'https://graph.mapillary.com/{ruta}','-d','fields='+campos,'-d','limit=2000','-d','bbox='+','.join(f'{v:.6f}' for v in b)],capture_output=True,text=True).stdout
        try:return json.loads(r)['data']
        except Exception:time.sleep(1.5)
    print('falla',ruta,b,r[:120]);return []
def f(p):
    a,b=T.transform(p[0]-100,p[1]-100),T.transform(p[0]+100,p[1]+100);c=(*a,*b)
    return q('images',c,'id,captured_at,computed_geometry,geometry,compass_angle,computed_compass_angle,is_pano,creator'),q('map_features',c,'id,object_value,geometry,aligned_direction')
I,F={},{}
for i,o in ThreadPoolExecutor(10).map(f,P):
    for x in i:I[x['id']]=x
    for x in o:F[x['id']]=x
json.dump(list(I.values()),open('fotos.json','w'));json.dump(list(F.values()),open('objetos.json','w'))
import collections
print(len(I),'fotos',sum(x.get('is_pano',0) for x in I.values()),'360',len(F),'objetos');print(collections.Counter(x['object_value'] for x in F.values()).most_common(45))
