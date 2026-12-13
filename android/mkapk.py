# Thabat Quran for Android: dist/Thabat-Quran.apk, package tn.thabat.quran (installs beside Thabat, tn.thabat.app).
#   THABAT_KS_PASS=… python android/mkapk.py      build.py first, then the APK, signed with Thabat's key
#   python android/mkapk.py                       no password: stops at dist/Thabat-Quran-unsigned.apk
# The shell is Thabat's own released APK (same Java code), decoded with apktool and changed only in its manifest:
#   - package renamed (apktool renameManifestPackage; the Java class names stay tn.thabat.app.*)
#   - name «ثبات · قرآن»; versionCode = this edition's own counter (VERSION_CODE below)
#   - no home-screen widgets, quick-settings tile, launcher shortcuts, share/«thabat:» link targets, in-app APK install
#     (all of those belong to Thabat; the shortcuts would even open Thabat itself)
#   - its file provider gets its own authority (two apps may not share one)
# Tools: JDK temurin-24, Android SDK build-tools 35.0.1, apktool 2.10.0 (paths as on the owner's PC; see CLAUDE.md of Thabat).
import os, re, shutil, subprocess, sys, zipfile
VERSION_CODE = 1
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
    ver = open(html, encoding='utf-8').read().split("APP_VER='", 1)[1].split("'", 1)[0]
    os.makedirs(CACHE, exist_ok=True)
    base = os.path.join(CACHE, 'Thabat.apk')
    if not os.path.exists(base):
        gh = r'C:\Program Files\GitHub CLI\gh.exe'
        run([gh if os.path.exists(gh) else 'gh', 'release', 'download', '-R', 'jake750/Thabat', '-p', 'Thabat.apk', '-D', CACHE, '--clobber'])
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
    m = sub1(r'android:authorities="tn\.thabat\.app\.apk"', f'android:authorities="{PKG}.apk"', m)
    assert 'Widget' not in m and 'shortcuts' not in m and 'android.intent.action.SEND' not in m
    open(mf, 'w', encoding='utf-8').write(m)

    y = os.path.join(dec, 'apktool.yml'); t = open(y, encoding='utf-8').read()
    t = sub1(r'renameManifestPackage: \S+', f'renameManifestPackage: {PKG}', t)
    t = sub1(r"versionCode: '?\d+'?", f'versionCode: {VERSION_CODE}', t)
    t = sub1(r"versionName: '?[^\n']+'?", f'versionName: {ver}', t)
    open(y, 'w', encoding='utf-8').write(t)

    for dp, _, fs in os.walk(os.path.join(dec, 'res')):
        for f in fs:
            if f == 'strings.xml':
                p = os.path.join(dp, f); s = open(p, encoding='utf-8').read()
                s = re.sub(r'(<string name="app_name">)[^<]*(</string>)', r'\1ثبات · قرآن\2', s)
                open(p, 'w', encoding='utf-8').write(s)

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
    print('signed', out, os.path.getsize(out) // 1024, 'KB, Thabat', ver)

if __name__ == '__main__':
    main()
