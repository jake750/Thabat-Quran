#!/bin/bash
# Thabat Quran (ثبات · قرآن) for Linux — install or update from an unpacked Thabat-Quran-Linux.zip. Created by jake750_.
#   bash install.sh
# For this user only, no password: the program goes to ~/Thabat-Quran (an existing folder is updated; the data lives in
# the browser, not here) and «ثبات · قرآن» joins the applications menu.
#   bash install.sh --uninstall   removes the folder and the menu entry (the data in the browser stays)
set -e
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DEST="${THABAT_QURAN_DIR:-$HOME/Thabat-Quran}"
APPS="${XDG_DATA_HOME:-$HOME/.local/share}/applications"
DESK="$APPS/thabat-quran.desktop"
if [ "${1:-}" = "--uninstall" ]; then
  rm -f "$DESK"; [ -f "$DEST/Thabat-Quran.html" ] && rm -rf "$DEST"
  command -v update-desktop-database >/dev/null 2>&1 && update-desktop-database "$APPS" >/dev/null 2>&1 || true
  echo "Removed. تمت الإزالة."; exit 0
fi
if [ ! -f "$HERE/Thabat-Quran.html" ]; then echo "Thabat-Quran.html is missing next to install.sh. Nothing was changed."; exit 1; fi
mkdir -p "$DEST"
if [ "$(cd "$HERE" && pwd -P)" != "$(cd "$DEST" && pwd -P)" ]; then
  [ -f "$DEST/Thabat-Quran.html" ] && cp -f "$DEST/Thabat-Quran.html" "$DEST/Thabat-Quran.html.bak"
  cp -rf "$HERE/." "$DEST/"
fi
chmod +x "$DEST"/*.sh 2>/dev/null || true
mkdir -p "$APPS"
cat > "$DESK" <<EOF
[Desktop Entry]
Type=Application
Name=Thabat Quran
Name[ar]=ثبات · قرآن
Comment=Quran: mushaf, wird, hifz and review — created by jake750_
Comment[ar]=القرآن: المصحف والورد والحفظ والمراجعة
Exec="$DEST/Thabat-Quran.sh"
Icon=$DEST/thabat.png
Terminal=false
Categories=Education;Utility;
StartupNotify=true
EOF
chmod +x "$DESK"
command -v update-desktop-database >/dev/null 2>&1 && update-desktop-database "$APPS" >/dev/null 2>&1 || true
echo ""
echo "Done: Thabat Quran is in $DEST, and «Thabat Quran» is in your applications menu."
echo "تم: «ثبات · قرآن» في المجلد $DEST، وتجده في قائمة التطبيقات."
[ -n "${THABAT_NO_OPEN:-}" ] || "$DEST/Thabat-Quran.sh" || true
