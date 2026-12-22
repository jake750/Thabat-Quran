# ثبات · قرآن — Thabat Quran

تطبيق مستقل للقرآن وحده: المصحف، الورد، الحفظ والمراجعة، الختمة، التفسير، تذكير الورد والحفظ. له بياناته ومزامنته وإصداراته وإشعار تحديثه، ولا مهام فيه ولا أذكار ولا مؤقّت ولا أي تنبيه آخر.
An app of its own for the Quran alone: the mushaf, wird, hifz and review, khatma, tafsir, the wird and hifz reminders. Its own data, sync, versions and update notice; no tasks, adhkar, timer or any other alert.

created by **jake750_**

## How it is made
The mushaf's code is Thabat's (submodule `thabat/`, a pinned commit), so a fix there reaches this app on its next release. Everything else is this app's own:
- `edition/VERSION` — this app's version (4.0.0 on), apart from Thabat's. The About page shows both.
- `edition/timers.txt` — every repeating timer in Thabat's code, by the first characters of what it runs: `+` runs here, `-` never starts. `build.py` stops when a new Thabat has a timer that is on neither side, so no new alert can slip in unseen.
- `build.py` — takes Thabat's build, drops the `-` timers and the functions that add tasks (al-Mulk, al-Kahf, the wird task, the lesson of the day), gives the sync file, backups, folders and error reports names of their own, then adds the parts below. It stops when any of these is no longer where it was.
- `edition/shim.js` — first script of the page: its own storage (localStorage keys prefixed `thq:`, IndexedDB `thabat-quran`), so it never reads or writes Thabat's data even in the same browser profile; requests to Thabat's PC helper/library (47813/47815) and to Thabat's releases are refused; timers dropped by name never start; one time, it lets go of Thabat's sync file (3.x shared it) and keeps the GitHub token.
- `edition/quran.js` — appended to the app's script: its words, the two pages (Quran and settings) and what shows in them, only the wird and hifz reminders (off on a new install), only Quran data (what came from Thabat's sync is taken out once, with a copy kept in «بيانات ما قبل الفصل»), its own sync (`Thabat Quran sync — ثبات · قرآن`), bringing Quran data from a Thabat backup or from Thabat's sync (read only), its own update notice (this repository's latest release, once a day).
- `edition/quran.css` — hides the rows and buttons of the other pages.

## Build
```
git clone --recurse-submodules <this repo>
python build.py        # dist/Thabat-Quran.html (+ side files)
python package.py      # dist/Thabat-Quran-{Windows,Mac,Linux}.zip (mushaf/ and tafsir/ from the release of the same Thabat version, which must be published first)
python android/mkapk.py   # dist/Thabat-Quran.apk, package tn.thabat.quran (needs THABAT_KS_PASS to sign)
```
Try it against a Thabat checkout that is not released yet: `THABAT_SRC="<path>" python build.py`.

Release: `git -C thabat pull origin main` (Thabat's release must be out first), raise `edition/VERSION`, `VERSION_CODE` + 1 in `android/mkapk.py`, the «what's new» text `qed.new` in `edition/quran.js` (ar, en, tr), then `build.py`, `package.py`, `android/mkapk.py`, and `gh release create v<VERSION>` with `Thabat-Quran.apk` and the three zips: the update notice looks for exactly these names.

Android: the shell is Thabat's own released APK with a renamed package (`tn.thabat.quran`, installs beside Thabat), without Thabat's widgets, tile, shortcuts, share targets, adhan player, camera and full-screen alarm permissions; `VERSION_CODE` in `android/mkapk.py` goes up by one each release.

PC launchers: `win/Thabat-Quran.bat`; `mac/Thabat-Quran.command` + `Create-Shortcut.command` (→ ~/Applications/Thabat Quran.app); `linux/Thabat-Quran.sh` + `install.sh` (→ ~/Thabat-Quran and a menu entry). No PC helper.
