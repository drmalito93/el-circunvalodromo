import json,glob,heapq,math,collections
N={};W={}
for f in glob.glob('d/*.json'):
    for e in json.load(open(f))['elements']:
        if e['type']=='node':N[e['id']]=(e['lat'],e['lon'],e.get('tags',{}))
        elif e['type']=='way' and 'highway' in e.get('tags',{}):W[e['id']]=e
for n,(a,b,t) in N.items():
    nm=t.get('name','')
    if 'uchilla' in nm or t.get('mountain_pass') or (t.get('place') in('town','village','city')):print(nm,round(a,5),round(b,5),{k:v for k,v in t.items() if k!='name'})
for f in glob.glob('d/*.json'):
    for e in json.load(open(f))['elements']:
        if e['type']!='node' and 'uchilla' in e.get('tags',{}).get('name',''):print(e['type'],e['id'],e['tags'])
def d(a,b):
    p,q=N[a],N[b];return math.hypot((p[0]-q[0])*110574,(p[1]-q[1])*111320*math.cos(math.radians(4.8)))
K=dict(trunk=1,primary=1,secondary=1,tertiary=1.3,trunk_link=1.1,primary_link=1.1,secondary_link=1.1,unclassified=2.5,residential=2.5)
G=collections.defaultdict(list)
for w in W.values():
    k=K.get(w['tags']['highway'])
    if not k:continue
    o=w['tags'].get('oneway')in('yes','1') or w['tags'].get('junction')=='roundabout'
    for a,b in zip(w['nodes'],w['nodes'][1:]):
        if a in N and b in N:
            G[a].append((b,d(a,b)*k,w['id']))
            if not o:G[b].append((a,d(a,b)*k,w['id']))
def near(la,lo):return min(G,key=lambda n:(N[n][0]-la)**2+(N[n][1]-lo)**2)
def ruta(s,t):
    D={s:0};P={};Q=[(0,s)]
    while Q:
        c,u=heapq.heappop(Q)
        if u==t:break
        if c>D[u]:continue
        for v,l,w in G[u]:
            if c+l<D.get(v,1e18):D[v]=c+l;P[v]=(u,w);heapq.heappush(Q,(c+l,v))
    R=[t];X=[]
    while R[-1]!=s:u,w=P[R[-1]];X.append(w);R.append(u)
    return R[::-1],X[::-1]
if __name__=='__main__':
    for nm,r in collections.Counter((w['tags'].get('ref'),w['tags'].get('name'),w['tags']['highway'],w['tags'].get('surface')) for w in W.values() if w['tags']['highway'] in('primary','secondary','trunk')).most_common(70):print(nm,r)
