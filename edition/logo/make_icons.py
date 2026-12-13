# The edition's logo in every size, from thabat-thuluth.svg (outlines only, no font needed).
#   python edition/logo/make_icons.py      (needs: pip install playwright pillow && playwright install chromium)
# Writes next to this file:
#   icon-192.png, icon-32.png      page favicons (the PC window's title-bar/taskbar icon; Thabat recolours their yellow)
#   Thabat-Quran.ico               Windows shortcut icon      Thabat-Quran.icns   Mac app icon
#   thabat-quran.png               Linux .desktop icon (512)
#   android/mipmap-<dpi>/ic_fg.png (adaptive foreground, 108 dp) + ic_launcher.png (legacy, 48 dp)
import os, re, io
from PIL import Image
from playwright.sync_api import sync_playwright

D = os.path.dirname(os.path.abspath(__file__))
svg = open(os.path.join(D, 'thabat-thuluth.svg'), encoding='utf-8').read()
PATH = re.search(r' d="([^"]+)"', svg).group(1)
X0, Y0, W, H = map(float, re.search(r'viewBox="([^"]+)"', svg).group(1).split())
WATER = float(re.search(r'data-water="([0-9.]+)"', svg).group(1))
BG, GREY, YEL = '#0D1015', '#E5E7EE', '#FDDB00'

def art(size, frac, bg):
    """an SVG of size×size: the word centred, its width = frac·size; bg = rounded dark square or none"""
    k = frac * size / W
    tx = (size - W * k) / 2 - X0 * k
    ty = (size + H * k) / 2 + Y0 * k          # flip: font y up -> screen y down
    sw = 28                                   # the same light stroke as the mock-ups (fills hairline gaps)
    sq = f'<rect width="{size}" height="{size}" rx="{size * 0.22:.2f}" fill="{BG}"/>' if bg else ''
    g = f'<g transform="translate({tx:.3f} {ty:.3f}) scale({k:.5f} {-k:.5f})">' \
        f'<clipPath id="c"><rect x="-5000" y="-5000" width="20000" height="{5000 + WATER}"/></clipPath>' \
        f'<path d="{PATH}" fill="{GREY}" stroke="{GREY}" stroke-width="{sw}" stroke-linejoin="round"/>' \
        f'<path d="{PATH}" fill="{YEL}" stroke="{YEL}" stroke-width="{sw}" stroke-linejoin="round" clip-path="url(#c)"/></g>'
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{size}" height="{size}" viewBox="0 0 {size} {size}">{sq}{g}</svg>'

def render(page, size, frac, bg, scale=4):
    """draw at 4× and shrink with Lanczos: cleaner small sizes than the browser's own"""
    S = size * scale
    page.set_viewport_size({'width': S, 'height': S})
    page.set_content('<html><body style="margin:0;background:transparent">' + art(S, frac, bg) + '</body></html>')
    png = page.screenshot(omit_background=True, clip={'x': 0, 'y': 0, 'width': S, 'height': S})
    return Image.open(io.BytesIO(png)).convert('RGBA').resize((size, size), Image.LANCZOS)

ICON = 0.76            # word width in the rounded square
FG = 0.56              # word width in the adaptive foreground (the 66/108 safe circle)
DPI = {'mdpi': 1, 'hdpi': 1.5, 'xhdpi': 2, 'xxhdpi': 3, 'xxxhdpi': 4}

with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page()
    render(pg, 192, ICON, True).save(os.path.join(D, 'icon-192.png'), optimize=True)
    render(pg, 32, ICON + .08, True).save(os.path.join(D, 'icon-32.png'), optimize=True)
    big = render(pg, 1024, ICON, True, 2)
    big.resize((512, 512), Image.LANCZOS).save(os.path.join(D, 'thabat-quran.png'), optimize=True)
    ico = [render(pg, s, ICON + (.08 if s <= 32 else 0), True) for s in (16, 24, 32, 48, 64, 128, 256)]
    ico[-1].save(os.path.join(D, 'Thabat-Quran.ico'), sizes=[(i.width, i.height) for i in ico], append_images=ico[:-1])
    big.save(os.path.join(D, 'Thabat-Quran.icns'))
    for d, m in DPI.items():
        o = os.path.join(D, 'android', 'mipmap-' + d); os.makedirs(o, exist_ok=True)
        render(pg, round(108 * m), FG, False).save(os.path.join(o, 'ic_fg.png'), optimize=True)
        render(pg, round(48 * m), ICON, True).save(os.path.join(o, 'ic_launcher.png'), optimize=True)
    b.close()
print('icons written to', D)
