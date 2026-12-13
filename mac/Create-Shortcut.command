#!/bin/bash
# Thabat Quran (ثبات · قرآن) for macOS — created by jake750_
# Creates "Thabat Quran.app" in your Applications folder (~/Applications) with the Thabat icon.
# It shows in Launchpad and Spotlight, can be kept in the Dock, and opens the app from this folder
# (run this again if you move the folder).
DIR="$(cd "$(dirname "$0")" && pwd)"
if [ ! -f "$DIR/Thabat-Quran.html" ] || [ ! -f "$DIR/Thabat-Quran.command" ]; then
  osascript -e 'display alert "ثبات · قرآن" message "Keep Create-Shortcut.command next to Thabat-Quran.html and Thabat-Quran.command."' >/dev/null 2>&1
  exit 1
fi
DEST="$HOME/Applications"
APP="$DEST/Thabat Quran.app"
mkdir -p "$DEST"
rm -rf "$APP"
mkdir -p "$APP/Contents/MacOS" "$APP/Contents/Resources"
[ -f "$DIR/Thabat.icns" ] && cp "$DIR/Thabat.icns" "$APP/Contents/Resources/Thabat.icns"
cat > "$APP/Contents/Info.plist" <<'PLIST'
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>CFBundleName</key><string>Thabat Quran</string>
  <key>CFBundleDisplayName</key><string>ثبات · قرآن</string>
  <key>CFBundleIdentifier</key><string>tn.thabat.quran.mac</string>
  <key>CFBundleExecutable</key><string>ThabatQuran</string>
  <key>CFBundleIconFile</key><string>Thabat</string>
  <key>CFBundlePackageType</key><string>APPL</string>
  <key>CFBundleShortVersionString</key><string>1.0</string>
  <key>CFBundleVersion</key><string>1</string>
  <key>LSMinimumSystemVersion</key><string>10.13</string>
  <key>NSHumanReadableCopyright</key><string>Thabat — created by jake750_</string>
</dict>
</plist>
PLIST
Q=$(printf '%q' "$DIR")
cat > "$APP/Contents/MacOS/ThabatQuran" <<EOF
#!/bin/bash
DIR=$Q
if [ ! -f "\$DIR/Thabat-Quran.command" ]; then
  osascript -e 'display alert "ثبات · قرآن" message "The Thabat Quran folder was moved. Open it and run Create-Shortcut.command again."' >/dev/null 2>&1
  exit 1
fi
exec /bin/bash "\$DIR/Thabat-Quran.command"
EOF
chmod +x "$APP/Contents/MacOS/ThabatQuran"
/usr/bin/codesign --force --deep -s - "$APP" >/dev/null 2>&1
touch "$APP"
/System/Library/Frameworks/CoreServices.framework/Frameworks/LaunchServices.framework/Support/lsregister -f "$APP" >/dev/null 2>&1
echo "Done: Thabat Quran.app is in $DEST"
echo "تم: أُضيف «Thabat Quran» إلى مجلد التطبيقات. افتحه من Launchpad أو Spotlight، واسحبه إلى Dock إن أردت."
open -R "$APP"
