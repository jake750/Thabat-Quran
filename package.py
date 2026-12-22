# Thabat Quran: the PC packages, each one folder «Thabat-Quran/»:
#   dist/Thabat-Quran-Windows.zip   Thabat-Quran.bat                                   (win/)
#   dist/Thabat-Quran-Mac.zip       Thabat-Quran.command, Create-Shortcut.command      (mac/)  + Thabat.icns
#   dist/Thabat-Quran-Linux.zip     Thabat-Quran.sh, install.sh                        (linux/) + thabat.png
#   python package.py            builds first (build.py), then packages
# The mushaf fonts (mushaf/) and the tafsir files (tafsir/) are taken from the release zip of the same Thabat version
# (downloaded into cache/ with the GitHub CLI when the cached one is of another version), so this repository never stores them.
import os, subprocess, sys, zipfile
D = os.path.dirname(os.path.abspath(__file__))
DIST = os.path.join(D, 'dist'); CACHE = os.path.join(D, 'cache')
SRC = os.environ.get('THABAT_SRC') or os.path.join(D, 'thabat')
if '--no-build' not in sys.argv:
    subprocess.run([sys.executable, os.path.join(D, 'build.py')], check=True)
ver = open(os.path.join(DIST, 'Thabat-Quran.html'), encoding='utf-8').read().split("APP_VER='", 1)[1].split("'", 1)[0]
os.makedirs(CACHE, exist_ok=True)
base = os.path.join(CACHE, 'Thabat-Windows.zip')
def ver_in(path, name):   # the APP_VER inside a cached Thabat package
    try:
        with zipfile.ZipFile(path) as z: return z.read(name).split(b"APP_VER='", 1)[1].split(b"'", 1)[0].decode()
    except Exception: return ''
if ver_in(base, 'Thabat/Thabat.html') != ver:   # a cache from an older Thabat would bring that one's tafsir files
    gh = os.environ.get('GH', r'C:\Program Files\GitHub CLI\gh.exe')
    subprocess.run([gh if os.path.exists(gh) else 'gh', 'release', 'download', 'v' + ver, '-R', 'jake750/Thabat', '-p', 'Thabat-Windows.zip', '-D', CACHE, '--clobber'], check=True)

def put(z, name, data, exe=False):
    i = zipfile.ZipInfo('Thabat-Quran/' + name, (2026, 1, 1, 0, 0, 0))
    i.compress_type = zipfile.ZIP_DEFLATED; i.create_system = 3   # Unix, so the mode below counts on Mac and Linux
    i.external_attr = ((0o100755 if exe else 0o100644) << 16)
    z.writestr(i, data)

def script(p):   # launchers always go out with LF line endings
    return open(p, 'rb').read().replace(b'\r\n', b'\n')

LOGO = os.path.join(D, 'edition', 'logo')   # the edition's own icons (edition/logo/make_icons.py)
with zipfile.ZipFile(base) as b:
    shared = [(i.filename[len('Thabat/'):], b.read(i)) for i in b.infolist()
              if not i.is_dir() and i.filename.startswith(('Thabat/mushaf/', 'Thabat/tafsir/'))]
own = {
    'Windows': [('Thabat-Quran.bat', open(os.path.join(D, 'win', 'Thabat-Quran.bat'), 'rb').read().replace(b'\r\n', b'\n').replace(b'\n', b'\r\n'), False),
                ('Thabat.ico', open(os.path.join(LOGO, 'Thabat-Quran.ico'), 'rb').read(), False)],
    'Mac': [(n, script(os.path.join(D, 'mac', n)), True) for n in ('Thabat-Quran.command', 'Create-Shortcut.command')]
           + [('اقرأني - Read me.txt', open(os.path.join(D, 'mac', 'اقرأني - Read me.txt'), 'rb').read(), False),
              ('Thabat.icns', open(os.path.join(LOGO, 'Thabat-Quran.icns'), 'rb').read(), False)],
    'Linux': [(n, script(os.path.join(D, 'linux', n)), True) for n in ('Thabat-Quran.sh', 'install.sh')]
             + [('اقرأني - Read me.txt', open(os.path.join(D, 'linux', 'اقرأني - Read me.txt'), 'rb').read(), False),
                ('thabat.png', open(os.path.join(LOGO, 'thabat-quran.png'), 'rb').read(), False)],
}
for osn, extra in own.items():
    out = os.path.join(DIST, f'Thabat-Quran-{osn}.zip')
    with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for n in sorted(os.listdir(DIST)):
            p = os.path.join(DIST, n)
            if os.path.isfile(p) and not n.endswith(('.zip', '.apk')):
                put(z, n, open(p, 'rb').read())
        for n, data, exe in extra: put(z, n, data, exe)
        for n, data in shared: put(z, n, data)
    print('packaged', os.path.basename(out), os.path.getsize(out) // 1024, 'KB, Thabat', ver)
