# Thabat Quran for Android: dist/Thabat-Quran.apk, package tn.thabat.quran (installs beside Thabat, tn.thabat.app).
#   THABAT_KS_PASS=… python android/mkapk.py      build.py first, then the APK, signed with Thabat's key
#   python android/mkapk.py                       no password: stops at dist/Thabat-Quran-unsigned.apk
# The shell is Thabat's own released APK (same Java code), decoded with apktool and changed only in its manifest:
#   - package renamed (apktool renameManifestPackage; the Java class names stay tn.thabat.app.*)
#   - name «ثبات · قرآن»; versionCode = this edition's own counter (VERSION_CODE below)
#   - no home-screen widgets, quick-settings tile, launcher shortcuts, share/«thabat:» link targets, in-app APK install
#     (all of those belong to Thabat; the shortcuts would even open Thabat itself)
#   - no adhan player and no permission this app has no use for (camera, full-screen alarms); «do not disturb» stays: the full-screen mushaf can turn it on while you read
#   - its file provider gets its own authority (two apps may not share one)
#   - the launcher icon = the edition's logo (edition/logo/android/), in every theme colour like Thabat's (IconSw.java)
# Tools: JDK temurin-24, Android SDK build-tools 35.0.1, apktool 2.10.0 (paths as on the owner's PC; see CLAUDE.md of Thabat).
import os, re, shutil, subprocess, sys, zipfile
VERSION_CODE = 7   # 2 = the edition's own logo · 3 = Thabat 3.235.0, al-Tabari · 4 = 4.0.0, an app of its own · 5 = 4.0.1 · 6 = 4.1.0 · 7 = 4.1.1
PKG = 'tn.thabat.quran'
D = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIST, CACHE = os.path.join(D, 'dist'), os.path.join(D, 'cache')
SDK = os.path.join(os.environ['LOCALAPPDATA'], 'Android', 'Sdk')
BT = os.path.join(SDK, 'build-tools', '35.0.1')
APKTOOL = os.path.join(SDK, 'thabat-tools', 'apktool_2.10.0.jar')
JDK = os.environ.get('THABAT_JDK', r'C:\Users\foura\.jdks\temurin-24.0.2\bin')
KS = os.environ.get('THABAT_KS', r'C:\Users\foura\Documents\Thabat Dev\android\thabat-signing.keystore')
CERT = 'cf19fc4a36f04e0ec75c825cce5f99491390c7065c48070ae7156302d04722f0'   # Thabat's signing key
WORK = os.path.join(CACHE, 'apk-work')

COLORS = {'gold': '#e8b64c', 'orange': '#ff9a3c', 'red': '#ff5e5e', 'pink': '#ff72b8', 'purple': '#ab7dff',
          'darkblue': '#5b86ff', 'lightblue': '#4fcbff', 'green': '#3fd98a',
          'masjid': '#34d399', 'desert': '#e0b07a', 'night': '#a5b4fc', 'ivory': '#d2b27a', 'ink': '#8fb3d9', 'mgold': '#d9b64a'}   # = Thabat's dev/android/mkicons.py

def recolour(im, col):   # Thabat's rule: only the yellow becomes the theme colour, soft edges stay soft
    A = [int(col[i:i + 2], 16) for i in (1, 3, 5)]
    o = im.copy(); px = o.load()
    for y in range(o.height):
        for x in range(o.width):
            r, g, b, a = px[x, y]
            if not a: continue
            mx, mn = max(r, g, b), min(r, g, b); c = mx - mn
            if c < 14 or b > g or b > r: continue
            f = min(1, c / 253)
            px[x, y] = tuple(min(255, round(mn + f * k)) for k in A) + (a,)
    return o

def icons(res):
    from PIL import Image
    L = os.path.join(D, 'edition', 'logo', 'android')
    for d in ('mdpi', 'hdpi', 'xhdpi', 'xxhdpi', 'xxxhdpi'):
        o = os.path.join(res, 'mipmap-' + d); assert os.path.isdir(o), o
        shutil.copy(os.path.join(L, 'mipmap-' + d, 'ic_launcher.png'), os.path.join(o, 'ic_launcher.png'))
        fg = Image.open(os.path.join(L, 'mipmap-' + d, 'ic_fg.png')).convert('RGBA')
        fg.save(os.path.join(o, 'ic_fg.png'))
        for k, col in COLORS.items():
            assert os.path.exists(os.path.join(o, 'ic_fg_%s.png' % k)), k
            recolour(fg, col).save(os.path.join(o, 'ic_fg_%s.png' % k))

def run(cmd, **kw):
    r = subprocess.run(cmd, capture_output=True, text=True, encoding='utf-8', errors='replace', **kw)
    if r.returncode != 0:
        print(r.stdout[-3000:], r.stderr[-3000:]); raise SystemExit('failed: ' + ' '.join(map(str, cmd[:4])))
    return r.stdout + r.stderr

def sub1(pat, rep, s, flags=re.S, count_min=1):
    s2, n = re.subn(pat, rep, s, flags=flags)
    assert n >= count_min, ('no match', pat[:80])
    return s2

def main():
    if '--no-build' not in sys.argv:
        subprocess.run([sys.executable, os.path.join(D, 'build.py')], check=True)
    html = os.path.join(DIST, 'Thabat-Quran.html')
    ver = open(html, encoding='utf-8').read().split("APP_VER='", 1)[1].split("'", 1)[0]      # the Thabat it is built on (whose shell and tafsirs it takes)
    qver = open(os.path.join(D, 'edition', 'VERSION'), encoding='utf-8').read().strip()      # this app's own version
    assert "window.THABAT_QVER='%s'" % qver in open(html, encoding='utf-8').read(), 'dist/ was built from another edition/VERSION: run build.py'
    os.makedirs(CACHE, exist_ok=True)
    base = os.path.join(CACHE, 'Thabat.apk')
    try: had = zipfile.ZipFile(base).read('assets/www/Thabat.html').split(b"APP_VER='", 1)[1].split(b"'", 1)[0].decode()
    except Exception: had = ''
    if had != ver:   # the shell carries the tafsir files too: it must be the APK of the same Thabat version
        gh = r'C:\Program Files\GitHub CLI\gh.exe'
        run([gh if os.path.exists(gh) else 'gh', 'release', 'download', 'v' + ver, '-R', 'jake750/Thabat', '-p', 'Thabat.apk', '-D', CACHE, '--clobber'])
    shutil.rmtree(WORK, ignore_errors=True); os.makedirs(WORK)
    dec = os.path.join(WORK, 'dec')
    run([os.path.join(JDK, 'java'), '-jar', APKTOOL, 'd', '-s', '-f', '-o', dec, base])

    mf = os.path.join(dec, 'AndroidManifest.xml'); m = open(mf, encoding='utf-8').read()
    act = re.search(r'<activity [^>]*MainActivity.*?</activity>', m, re.S).group(0)
    m = m.replace(act, re.sub(r'\s*<intent-filter.*?</intent-filter>', '', act, flags=re.S))      # no share / link / PDF targets
    # (apktool writes attributes in its own order, so these patterns never depend on it)
    m = sub1(r'\s*<meta-data [^>]*android:name="android\.app\.shortcuts"[^>]*/>', '', m)                       # launcher shortcuts open Thabat's features
    m = sub1(r'\s*<receiver [^>]*android:name="tn\.thabat\.app\.Widget\d*"[^>]*>.*?</receiver>', '', m)        # home-screen widgets
    m = sub1(r'\s*<service [^>]*android:name="tn\.thabat\.app\.ThabatTile"[^>]*>.*?</service>', '', m)         # quick-settings tile
    m = sub1(r'\s*<uses-permission [^>]*android:name="android\.permission\.REQUEST_INSTALL_PACKAGES"[^>]*/>', '', m)
    m = sub1(r'\s*<service [^>]*android:name="tn\.thabat\.app\.AdhanService"[^>]*(?:/>|>.*?</service>)', '', m)     # the adhan
    for x in ('CAMERA', 'USE_FULL_SCREEN_INTENT'):
        m = sub1(r'\s*<uses-permission [^>]*android:name="android\.permission\.%s"[^>]*/>' % x, '', m)
    m = sub1(r'\s*<uses-feature [^>]*android:name="android\.hardware\.camera"[^>]*/>', '', m)
    m = sub1(r'android:authorities="tn\.thabat\.app\.apk"', f'android:authorities="{PKG}.apk"', m)
    assert 'Widget' not in m and 'AdhanService' not in m and 'MediaSvc' in m and 'AlarmReceiver' in m and 'shortcuts' not in m and 'android.intent.action.SEND' not in m
    open(mf, 'w', encoding='utf-8').write(m)

    y = os.path.join(dec, 'apktool.yml'); t = open(y, encoding='utf-8').read()
    t = sub1(r'renameManifestPackage: \S+', f'renameManifestPackage: {PKG}', t)
    t = sub1(r"versionCode: '?\d+'?", f'versionCode: {VERSION_CODE}', t)
    t = sub1(r"versionName: '?[^\n']+'?", f'versionName: {qver}', t)
    open(y, 'w', encoding='utf-8').write(t)

    for dp, _, fs in os.walk(os.path.join(dec, 'res')):
        for f in fs:
            if f == 'strings.xml':
                p = os.path.join(dp, f); s = open(p, encoding='utf-8').read()
                s = re.sub(r'(<string name="app_name">)[^<]*(</string>)', r'\1ثبات · قرآن\2', s)
                open(p, 'w', encoding='utf-8').write(s)

    icons(os.path.join(dec, 'res'))
    shutil.copy(html, os.path.join(dec, 'assets', 'www', 'Thabat.html'))   # the shell opens assets/www/Thabat.html
    for n in os.listdir(DIST):
        if n.endswith('.js') and os.path.exists(os.path.join(dec, 'assets', 'www', n)):
            shutil.copy(os.path.join(DIST, n), os.path.join(dec, 'assets', 'www', n))

    u, a = os.path.join(WORK, 'u.apk'), os.path.join(WORK, 'a.apk')
    run([os.path.join(JDK, 'java'), '-jar', APKTOOL, 'b', dec, '-o', u])
    run([os.path.join(BT, 'zipalign.exe'), '-f', '-p', '4', u, a])
    badging = run([os.path.join(BT, 'aapt2.exe'), 'dump', 'badging', a])
    assert f"package: name='{PKG}'" in badging, badging[:300]
    print(badging.split('\n', 1)[0])
    pw = os.environ.get('THABAT_KS_PASS')
    if not pw:
        out = os.path.join(DIST, 'Thabat-Quran-unsigned.apk'); shutil.copy(a, out)
        print('no THABAT_KS_PASS: unsigned', out); return
    env = dict(os.environ, PATH=JDK + os.pathsep + os.environ['PATH'])
    signer = os.path.join(BT, 'lib', 'apksigner.jar'); out = os.path.join(DIST, 'Thabat-Quran.apk')
    run([os.path.join(JDK, 'java'), '-jar', signer, 'sign', '--ks', KS, '--ks-pass', 'env:THABAT_KS_PASS', '--ks-key-alias', 'thabat',
         '--min-sdk-version', '26', '--v4-signing-enabled', 'false', '--out', out, a], env=env)
    assert CERT in run([os.path.join(JDK, 'java'), '-jar', signer, 'verify', '--print-certs', out], env=env), 'unexpected key'
    print('signed', out, os.path.getsize(out) // 1024, 'KB, version', qver, '· Thabat', ver)

if __name__ == '__main__':
    main()
