# First line of each racing circuit, from the AI lines of the Assetto Corsa track.
# Usage: python3 -I circuitos.py <pista.zip> <salida.json>; circuitos.mjs does the rest.
import json,struct,sys,zipfile
import numpy as np
from scipy.ndimage import gaussian_filter1d as gf,median_filter
zf=zipfile.ZipFile(sys.argv[1]);out={}
for c in ['parque','javeriana','monserrate','completo']:
    b=zf.read(f'content/tracks/bogota_circunvalar/circuito_{c}/ai/fast_lane.ai')
    n=struct.unpack('<4i',b[:16])[1]
    P=np.frombuffer(b,np.dtype([('p','<4f4'),('i','<i4')]),n,16)['p'].astype(float);o=20+20*n
    X=np.frombuffer(b,'<f4',18*n,o).reshape(n,18)
    # The game mirrors x and z. Heights are of the line, 28 cm over the road.
    p=np.c_[-P[:,0]-12.6,-P[:,2]-1369.6,P[:,1]+2690-.28]
    t=np.roll(p[:,:2],-1,0)-np.roll(p[:,:2],1,0);t/=np.hypot(*t.T)[:,None]
    left,right=[median_filter(np.clip(X[:,k],1,5),9,mode='wrap') for k in (5,6)]
    move=gf(np.clip((right-left)/2,-2.5,2.5),4,mode='wrap')
    p[:,0]-=t[:,1]*move;p[:,1]+=t[:,0]*move
    out[c]=np.round(p,3).tolist()
json.dump(out,open(sys.argv[2],'w'))
print({k:len(v) for k,v in out.items()})
