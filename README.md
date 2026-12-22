# ثبات · قرآن — Thabat Quran

نسخة من ثبات فيها القرآن وحده: المصحف، الورد، الحفظ والمراجعة، الختمة، التفسير، تذكيرات القرآن، مع الإعدادات العامة وتغيير المظهر (الألوان، الفاتح والداكن، الأسلوب).
A Quran-only edition of Thabat: the mushaf, wird, hifz and review, khatma, tafsir, Quran reminders, plus general settings and the theme switcher.

created by **jake750_**

## How it is made
- `thabat/` — git submodule of [jake750/Thabat](https://github.com/jake750/Thabat). The Quran part is Thabat's own code, unchanged; fixes there reach this edition on the next update.
- `edition/shim.js` — first script of the page: its own storage (localStorage keys prefixed `thq:`, IndexedDB `thabat-quran`), so it never reads or writes Thabat's data even in the same browser profile; requests to Thabat's PC helper/library (47813/47815) and to Thabat's GitHub releases (update check) are refused; Thabat's named reminder timers (prayers, adhkar, tasks, reviews) never start.
- `edition/quran.js` — appended to the app's script: only the Quran and settings pages, settings groups General · Look · Quran · Privacy · Backup · About (rows about other pages hidden), no Thabat welcome/prayer setup/tour, Quran-only command palette, the name «ثبات · قرآن», one round button at the top that switches Quran ⇄ settings, only the Quran reminders reach the user. Nothing is switched off through `S.settings`: the sync file is shared with Thabat.
- `edition/quran.css` — hides the navigation bar, bell, tour button and the other pages.

## Build
```
git clone --recurse-submodules <this repo>
python build.py        # dist/Thabat-Quran.html (+ side files)
python package.py      # dist/Thabat-Quran-{Windows,Mac,Linux}.zip (mushaf/ and tafsir/ from the release of the same Thabat version, which must be published first)
python android/mkapk.py   # dist/Thabat-Quran.apk, package tn.thabat.quran (needs THABAT_KS_PASS to sign)
```
Update to a newer Thabat: `git -C thabat pull origin main && python build.py && git add thabat`, `VERSION_CODE` + 1, then `package.py` and `android/mkapk.py`.

Android: the shell is Thabat's own released APK with a renamed package (`tn.thabat.quran`, installs beside Thabat), without Thabat's widgets, tile, shortcuts and share targets; `VERSION_CODE` in `android/mkapk.py` goes up by one each release.

PC launchers: `win/Thabat-Quran.bat`; `mac/Thabat-Quran.command` + `Create-Shortcut.command` (→ ~/Applications/Thabat Quran.app); `linux/Thabat-Quran.sh` + `install.sh` (→ ~/Thabat-Quran and a menu entry). No PC helper, no update check.

Not yet: its own update channel.
