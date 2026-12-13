# Thabat Quran (ثبات · قرآن): builds dist/Thabat-Quran.html from Thabat's source plus the files in edition/.
#   thabat/      git submodule = github.com/jake750/Thabat (the whole app; its Quran part is used as it is)
#   edition/     shim.js   first script in <head>: own storage (prefix «thq:»), no PC helper/library
#                quran.js  end of the app's script: only the Quran and settings, the edition's name
#                quran.css end of the app's styles
# Usage:  python build.py                 (Thabat source = thabat/, the pinned commit)
#         THABAT_SRC="C:/…/Thabat Dev" python build.py   (build from another Thabat checkout)
# Update to a newer Thabat:  git -C thabat pull origin main && python build.py && git add thabat
import os, re, shutil, subprocess, sys
D = os.path.dirname(os.path.abspath(__file__))
SRC = os.environ.get('THABAT_SRC') or os.path.join(D, 'thabat')
ED = os.path.join(D, 'edition')
OUT = os.path.join(D, 'dist')

os.makedirs(os.path.join(SRC, 'Thabat'), exist_ok=True)   # git-ignored in Thabat's repo, so missing in a fresh clone
subprocess.run([sys.executable, os.path.join(SRC, 'dev', 'build.py')], check=True)
s = open(os.path.join(SRC, 'Thabat', 'Thabat.html'), encoding='utf-8').read()
rd = lambda n: open(os.path.join(ED, n), encoding='utf-8').read()

def one(old, new):
    global s
    assert s.count(old) == 1, ('expected once', old[:80], s.count(old))
    s = s.replace(old, new)

ver = re.search(r"APP_VER='([0-9.]+)'", s).group(1)
# 1. its own IndexedDB (Thabat's is «thabat»)
for a in ("indexedDB.open('thabat'", "indexedDB.deleteDatabase('thabat'"):
    n = s.count(a); assert n >= 1, a
    s = s.replace(a, a[:-1] + "-quran'")
# 2. the shim before every other script; the helper key file is not loaded
one('<title>ثبات</title>', '<title>ثبات · قرآن</title>\n<script>' + rd('shim.js') + '</script>')
one('<script src="thabat-key.js"></script>', '')
# 3. the edition's logo (edition/logo/: «ثبات» in Thuluth; make_icons.py makes the pictures): page icons + start-up screen.
#    The splash logo is drawn in the theme's colours (text above, water below), in every language.
import base64
LOGO = os.path.join(ED, 'logo')
b64 = lambda n: base64.b64encode(open(os.path.join(LOGO, n), 'rb').read()).decode()
for sz, n in (('192x192', 'icon-192.png'), ('32x32', 'icon-32.png')):
    s, c = re.subn(r'(rel="icon" type="image/png" sizes="%s" href=")data:image/png;base64,[^"]+"' % sz,
                   lambda m: m.group(1) + 'data:image/png;base64,' + b64(n) + '"', s)
    assert c == 1, (sz, c)
lsv = open(os.path.join(LOGO, 'thabat-thuluth.svg'), encoding='utf-8').read()
LD = re.search(r' d="([^"]+)"', lsv).group(1)
x0, y0, w, h = map(float, re.search(r'viewBox="([^"]+)"', lsv).group(1).split())
wat = float(re.search(r'data-water="([0-9.]+)"', lsv).group(1))
splash = ('<svg class="tsgw" viewBox="%g %g %g %g" aria-label="ثبات"><g transform="scale(1,-1)">'
          '<clipPath id="tsgC"><rect x="-5000" y="-5000" width="20000" height="%g"/></clipPath>'
          '<path d="%s" fill="var(--text)" stroke="var(--text)" stroke-width="28" stroke-linejoin="round"/>'
          '<path d="%s" fill="var(--water)" stroke="var(--water)" stroke-width="28" stroke-linejoin="round" clip-path="url(#tsgC)"/>'
          '</g></svg>') % (x0, -(y0 + h), w, h, 5000 + wat, LD, LD)
one('<div class="tsl">ثبات</div>', '<div class="tsl tsg">' + splash + '</div><div class="tsq">قرآن</div>')
one("el.firstChild.textContent='Thabat'", "el.querySelector('.tsq').textContent='Quran'")
# 4. styles at the end of the first style sheet, code at the end of the app's script
i = s.index('</style>'); s = s[:i] + rd('quran.css') + s[i:]
m = s.index('<script type="text/x-thabat" id="thMain">'); k = s.index('</script>', m)
s = s[:k] + rd('quran.js') + s[k:]

os.makedirs(OUT, exist_ok=True)
open(os.path.join(OUT, 'Thabat-Quran.html'), 'w', encoding='utf-8', newline='').write(s)
# the side files the Quran part reads (Qalun ayah map, roots search, Turkish) and the licences
for n in os.listdir(os.path.join(SRC, 'dev', 'data')):
    shutil.copy(os.path.join(SRC, 'dev', 'data', n), os.path.join(OUT, n))
shutil.copy(os.path.join(SRC, 'LICENSE.txt'), os.path.join(OUT, 'LICENSE.txt'))
print('built dist/Thabat-Quran.html', len(s), 'from Thabat', ver)
