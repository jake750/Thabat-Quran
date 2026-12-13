# ثبات · قرآن — Thabat Quran

نسخة من ثبات فيها القرآن وحده: المصحف، الورد، الحفظ والمراجعة، الختمة، التفسير، تذكيرات القرآن، مع الإعدادات العامة وتغيير المظهر (الألوان، الفاتح والداكن، الأسلوب).
A Quran-only edition of Thabat: the mushaf, wird, hifz and review, khatma, tafsir, Quran reminders, plus general settings and the theme switcher.

created by **jake750_**

## How it is made
- `thabat/` — git submodule of [jake750/Thabat](https://github.com/jake750/Thabat). The Quran part is Thabat's own code, unchanged; fixes there reach this edition on the next update.
- `edition/shim.js` — first script of the page: its own storage (localStorage keys prefixed `thq:`, IndexedDB `thabat-quran`), so it never reads or writes Thabat's data even in the same browser profile; requests to Thabat's PC helper/library (47813/47815) and to Thabat's GitHub releases (update check) are refused.
- `edition/quran.js` — appended to the app's script: only the Quran and settings pages, settings groups General · Look · Quran · Privacy · Backup · About (rows about other pages hidden), no Thabat welcome/prayer setup/tour, Quran-only command palette, the name «ثبات · قرآن», one round button at the top that switches Quran ⇄ settings.
- `edition/quran.css` — hides the navigation bar, bell, tour button and the other pages.

## Build
```
git clone --recurse-submodules <this repo>
python build.py        # dist/Thabat-Quran.html (+ side files)
python package.py      # dist/Thabat-Quran-Windows.zip (mushaf/ and tafsir/ from Thabat's latest release)
```
Update to a newer Thabat: `git -C thabat pull origin main && python build.py && git add thabat`.

Not yet: an Android APK (needs its own package id and signing), Mac/Linux packages, its own update channel.
