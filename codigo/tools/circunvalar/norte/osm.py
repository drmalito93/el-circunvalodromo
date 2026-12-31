import requests,json,os,time
from concurrent.futures import ThreadPoolExecutor
# corredor Patios - La Calera - Guasca - Cuchilla, cuadros de 0.05
B=[]
x=-74.05
while x<-73.70:
    y=4.65
    while y<4.96:
        B.append((round(x,3),round(y,3)));y+=.05
    x+=.05
def f(b):
    p=f'd/{b[0]}_{b[1]}.json'
    for t in range(3):
        if os.path.exists(p):return
        try:
            r=requests.get(f'https://api.openstreetmap.org/api/0.6/map.json?bbox={b[0]},{b[1]},{b[0]+.05:.3f},{b[1]+.05:.3f}',timeout=50)
            if r.ok:open(p,'wb').write(r.content);return
            print(b,r.status_code,r.text[:80])
            if r.status_code==400:return
        except Exception as e:print(b,repr(e)[:80])
        time.sleep(2)
os.makedirs('d',exist_ok=True)
list(ThreadPoolExecutor(2).map(f,B))
print(len(B),len(os.listdir('d')))
