"""Arma el zip para un alojamiento propio (Cloudflare Pages, arrastrar al panel).

Uso: sitio.py https://dominio salida.zip
Antes: VITE_STAGE=circunvalar npx vite build. Toma dist-circunvalar, pone la tarjeta para
compartir el enlace, una pagina 404 y el servidor de las tablas de tiempos (server/), y
revisa los limites de Pages (25 MiB por archivo). El servidor necesita una base de datos D1
enlazada al proyecto con el nombre DB; crea sus tablas solo. Sin ella, el juego sigue andando.
"""
import re, subprocess, sys, zipfile
from pathlib import Path

web, salida = sys.argv[1].rstrip('/'), sys.argv[2]
raiz = Path(__file__).resolve().parents[2] / 'dist-circunvalar'
html = (raiz / 'index.html').read_text('utf8')
html = re.sub(r'\s*<(?:meta name="claude:|link rel="artifact-)[^>]*>', '', html)
nota = re.search(r'<meta name="description" content="([^"]*)"', html)[1]
titulo = re.search(r'<title>(.*?)</title>', html)[1]
datos = {'og:type': 'website', 'og:url': web + '/', 'og:title': titulo, 'og:description': nota,
         'og:image': web + '/circunvalar/thumb.jpg'}
tarjeta = ''.join(f'\n  <meta property="{k}" content="{v}">' for k, v in datos.items())
html = html.replace('</title>', '</title>' + tarjeta + '\n  <meta name="twitter:card" content="summary_large_image">', 1)
# Sin esta pagina, Pages contesta con el juego a cualquier direccion que no existe.
perdida = ('<!doctype html><html lang="es"><meta charset="utf-8"><title>No existe</title>'
           '<p>Esta página no existe. <a href="/">Ir a El Circunvalódromo</a></p></html>\n')
servidor = subprocess.run(['npx', 'esbuild', 'server/worker.js', '--bundle', '--format=esm', '--target=es2022'],
                          cwd=raiz.parent, check=True, capture_output=True, text=True).stdout
# Solo las direcciones de /api/ gastan llamadas del servidor; lo demas son archivos.
rutas = '{"version":1,"include":["/api/*"],"exclude":[]}\n'
total = n = 0
with zipfile.ZipFile(salida, 'w', zipfile.ZIP_DEFLATED) as z:
    z.writestr('index.html', html)
    z.writestr('404.html', perdida)
    z.writestr('_worker.js', servidor)
    z.writestr('_routes.json', rutas)
    for f in sorted(raiz.rglob('*')):
        nombre = f.relative_to(raiz).as_posix()
        if f.is_file() and nombre != 'index.html':
            assert f.stat().st_size < 25 * 2 ** 20, nombre
            z.write(f, nombre)
            total, n = total + f.stat().st_size, n + 1
print(n + 4, 'archivos', round(total / 1e6), 'MB')
