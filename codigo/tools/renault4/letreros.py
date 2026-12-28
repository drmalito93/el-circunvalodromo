"""Letter the GTL Master from the TSE Líder's sheet, and cut the grille badge.

usage: python3 letreros.py <texture folder of the source model> public

Writes public/renault4/letreros_master.webp, with the Master's dial, plate and
badges at the places pack.py's texture coordinates expect, and
public/circunvalar/rombo.webp for the Renault 12 Gordini. Needs Pillow.
"""
import sys

from PIL import Image

source, out = sys.argv[1:3]
sheet = Image.open(f'{out}/renault4/letreros.webp').convert('RGBA')
for name, x, y, w, h in [('cluster_master', 0, 0, 2048, 940), ('plate_master', 0, 944, 1024, 512),
                         ('badge_master', 0, 1460, 1024, 154), ('badge_master_script', 0, 1618, 1024, 356)]:
    sheet.paste(Image.open(f'{source}/{name}.png').convert('RGBA').resize((w, h), Image.LANCZOS), (x, y))
sheet.save(f'{out}/renault4/letreros_master.webp', quality=88, method=6)
badge = Image.open(f'{source}/logo.png').convert('RGBA')
badge.thumbnail((256, 256), Image.LANCZOS)
badge.save(f'{out}/circunvalar/rombo.webp', quality=92, method=6)
