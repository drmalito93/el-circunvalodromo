import requests,os,time
from concurrent.futures import ThreadPoolExecutor
B=[(round(-73.95+.05*i,2),round(4.95+.05*j,2)) for i in range(5) for j in range(3)]
def f(b):
    p=f'd/n{b[0]}_{b[1]}.json'
    for t in range(3):
        if os.path.exists(p):return
        try:
            r=requests.get(f'https://api.openstreetmap.org/api/0.6/map.json?bbox={b[0]},{b[1]},{b[0]+.05:.3f},{b[1]+.05:.3f}',timeout=50)
            if r.ok:open(p,'wb').write(r.content);return
            print(b,r.status_code)
        except Exception as e:print(repr(e)[:80])
        time.sleep(2)
list(ThreadPoolExecutor(2).map(f,B))
