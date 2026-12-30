"""Finish the TSE Líder's sheets: no road map on the glovebox, the city that a
plate of 1991 carries, and a plate of its own for the white car.

usage: python3 lider.py public [LiberationSans-Bold.ttf]

Rewrites public/renault4/letreros.webp, as pack.py leaves it, and writes
letreros_blanco.webp beside it. Needs Pillow.
"""
import sys

from PIL import Image, ImageDraw, ImageFont

out = sys.argv[1]
font = sys.argv[2] if len(sys.argv) > 2 else '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'
sheet = Image.open(f'{out}/renault4/letreros.webp').convert('RGBA')
# The map is cut out by its alpha, so clearing its place removes it.
sheet.paste((0, 0, 0, 0), (1606, 1392, 1900, 2048))

ink, yellow = (16, 16, 16, 255), sheet.getpixel((512, 1144))


def letter(text, box, clear):
    """Stretch a line of text to its box, over a clean stretch of plate."""
    ImageDraw.Draw(sheet).rectangle(clear, fill=yellow)
    face = ImageFont.truetype(font, 400)
    left, top, right, bottom = face.getbbox(text)
    glyphs = Image.new('L', (right - left, bottom - top))
    ImageDraw.Draw(glyphs).text((-left, -top), text, font=face, fill=255)
    glyphs = glyphs.resize((box[2] - box[0], box[3] - box[1]), Image.LANCZOS)
    sheet.paste(ink, box[:2], glyphs)


# As src/cars/plateCity.js has it for a car of 1991.
letter('BOGOTA D.E.', (290, 1323, 734, 1382), (270, 1312, 754, 1394))
sheet.save(f'{out}/renault4/letreros.webp', quality=94, method=6)
letter('CHF 455', (62, 1025, 961, 1272), (40, 1015, 984, 1285))
sheet.save(f'{out}/renault4/letreros_blanco.webp', quality=94, method=6)
