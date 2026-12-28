"""Lee un GLB con la jerarquía aplicada: lista de primitivas en metros (ejes del GLB)."""
import json,struct,numpy as np
TY={5120:'i1',5121:'u1',5122:'<i2',5123:'<u2',5125:'<u4',5126:'<f4'};W={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
def load(path):
    raw=open(path,'rb').read();n=struct.unpack('<I',raw[12:16])[0];g=json.loads(raw[20:20+n]);blob=raw[20+n+8:]
    def acc(i):
        a=g['accessors'][i];v=g['bufferViews'][a['bufferView']];k=np.dtype(TY[a['componentType']]);w=W[a['type']]
        s=v.get('byteOffset',0)+a.get('byteOffset',0);st=v.get('byteStride',0) or k.itemsize*w;c=a['count']
        b=np.lib.stride_tricks.as_strided(np.frombuffer(blob,'u1',st*(c-1)+k.itemsize*w,s),(c,k.itemsize*w),(st,1)).copy()
        r=b.view(k).reshape(c,w)
        if a.get('normalized'):r=r/np.iinfo(k).max
        return r
    def mat(n):
        if 'matrix' in n:return np.array(n['matrix'],float).reshape(4,4).T
        x,y,z,w=n.get('rotation',[0,0,0,1]);R=np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])
        M=np.eye(4);M[:3,:3]=R*np.array(n.get('scale',[1,1,1]));M[:3,3]=n.get('translation',[0,0,0]);return M
    out=[]
    def walk(i,M):
        n=g['nodes'][i];M=M@mat(n)
        if 'mesh' in n:
            for p in g['meshes'][n['mesh']]['primitives']:
                at=p['attributes']
                if p.get('mode',4)!=4:continue
                v=acc(at['POSITION']).astype(float)@M[:3,:3].T+M[:3,3]
                N=acc(at['NORMAL']).astype(float)@np.linalg.inv(M[:3,:3]) if 'NORMAL' in at else np.zeros_like(v)
                N/=np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-9)
                f=acc(p['indices']).reshape(-1,3).astype(int) if 'indices' in p else np.arange(len(v)).reshape(-1,3)
                if np.linalg.det(M[:3,:3])<0:f=f[:,::-1]
                m=g['materials'][p['material']] if 'material' in p else {}
                pbr=m.get('pbrMetallicRoughness',{});e=m.get('extensions',{}).get('KHR_materials_pbrSpecularGlossiness',{})
                t=pbr.get('baseColorTexture') or e.get('diffuseTexture')
                col=pbr.get('baseColorFactor') or e.get('diffuseFactor') or [1,1,1,1]
                out.append(dict(obj=n.get('name',''),mat=m.get('name',''),v=v,n=N,f=f,uv=acc(at['TEXCOORD_%d'%t.get('texCoord',0)]).astype(float) if t and 'TEXCOORD_%d'%t.get('texCoord',0) in at else None,
                    tex=g['textures'][t['index']]['source'] if t else None,col=col,double=m.get('doubleSided',False),alpha=m.get('alphaMode')))
        for c in n.get('children',[]):walk(c,M)
    for r in g['scenes'][g.get('scene',0)]['nodes']:walk(r,np.eye(4))
    ims=[]
    for im in g.get('images',[]):
        v=g['bufferViews'][im['bufferView']];o=v.get('byteOffset',0);ims.append(blob[o:o+v['byteLength']])
    return out,ims,g
