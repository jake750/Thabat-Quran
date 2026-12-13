#!/bin/bash
# Thabat Quran (ثبات · قرآن) launcher for macOS — created by jake750_
# Opens Thabat-Quran.html in its own app window (Chrome, Edge, Brave or Chromium), or in Safari.
# Its data is kept apart from Thabat's, so both can be used in the same browser.
DIR="$(cd "$(dirname "$0")" && pwd)"
FILE="$DIR/Thabat-Quran.html"
if [ ! -f "$FILE" ]; then
  osascript -e 'display alert "ثبات · قرآن" message "Thabat-Quran.html is missing next to this launcher."' >/dev/null 2>&1
  exit 1
fi
URL="file://$(printf '%s' "$FILE" | sed -e 's/%/%25/g' -e 's/ /%20/g' -e 's/#/%23/g' -e 's/?/%3F/g')"
for APP in "Google Chrome" "Microsoft Edge" "Brave Browser" "Chromium"; do
  if open -Ra "$APP" >/dev/null 2>&1; then
    open -na "$APP" --args --app="$URL" --allow-file-access-from-files
    exit 0
  fi
done
open -a Safari "$FILE"
