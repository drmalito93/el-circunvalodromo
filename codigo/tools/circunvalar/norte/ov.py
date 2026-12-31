import pyarrow.parquet as pq,pyarrow.fs as fs,pyarrow.dataset as ds,pyarrow.compute as pc,json,time,sys
import numpy as np
t=time.time()
s=fs.S3FileSystem(anonymous=True,region='us-west-2')
b='overturemaps-us-west-2/release/2026-12-16.0/theme=buildings/type=building/'
D=ds.dataset(b,filesystem=s,format='parquet');print(len(D.files),time.time()-t)
import os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from region import E0,N0
from rasterio.warp import transform_bounds
w,s_,e,n=transform_bounds(9377,4326,*json.load(open('caja.json')))
f=(pc.field('bbox','xmin')>w)&(pc.field('bbox','xmax')<e)&(pc.field('bbox','ymin')>s_)&(pc.field('bbox','ymax')<n)
T=D.to_table(filter=f,columns=['geometry','height','num_floors','class','names']);print(T.num_rows,time.time()-t);pq.write_table(T,'edif.parquet')
# centros en coordenadas del juego, para saber donde hay pueblo
import shapely
from pyproj import Transformer
c=shapely.get_coordinates(shapely.centroid(shapely.from_wkb(T.column('geometry').to_pandas().values)));X,Y=Transformer.from_crs(4326,9377,always_xy=True).transform(c[:,0],c[:,1]);np.save('centros.npy',np.c_[E0-np.array(X),np.array(Y)-N0])
