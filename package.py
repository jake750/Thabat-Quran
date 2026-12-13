# Thabat Quran: dist/Thabat-Quran-Windows.zip (folder «Thabat-Quran/»).
#   python package.py            builds first (build.py), then packages
# The mushaf fonts (mushaf/) and the tafsir files (tafsir/) are taken from Thabat's latest release zip
# (downloaded once into cache/ with the GitHub CLI), so this repository never stores them.
import os, subprocess, sys, zipfile
D = os.path.dirname(os.path.abspath(__file__))
DIST = os.path.join(D, 'dist'); CACHE = os.path.join(D, 'cache')
subprocess.run([sys.executable, os.path.join(D, 'build.py')], check=True)
ver = open(os.path.join(DIST, 'Thabat-Quran.html'), encoding='utf-8').read().split("APP_VER='", 1)[1].split("'", 1)[0]
os.makedirs(CACHE, exist_ok=True)
base = os.path.join(CACHE, 'Thabat-Windows.zip')
if not os.path.exists(base):
    gh = os.environ.get('GH', r'C:\Program Files\GitHub CLI\gh.exe')
    subprocess.run([gh if os.path.exists(gh) else 'gh', 'release', 'download', '-R', 'jake750/Thabat', '-p', 'Thabat-Windows.zip', '-D', CACHE, '--clobber'], check=True)
out = os.path.join(DIST, 'Thabat-Quran-Windows.zip')
with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as z:
    for n in sorted(os.listdir(DIST)):
        p = os.path.join(DIST, n)
        if os.path.isfile(p) and not n.endswith(('.zip', '.apk')):
            z.write(p, 'Thabat-Quran/' + n)
    z.write(os.path.join(D, 'win', 'Thabat-Quran.bat'), 'Thabat-Quran/Thabat-Quran.bat')
    with zipfile.ZipFile(base) as b:
        for i in b.infolist():
            for pre in ('Thabat/mushaf/', 'Thabat/tafsir/', 'Thabat/Thabat.ico'):
                if i.filename.startswith(pre) and not i.is_dir():
                    z.writestr('Thabat-Quran/' + i.filename[len('Thabat/'):], b.read(i))
print('packaged', out, os.path.getsize(out) // 1024, 'KB, Thabat', ver)
