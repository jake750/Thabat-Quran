#!/bin/bash
# Thabat Quran (ثبات · قرآن) launcher for Linux (Fedora, Ubuntu, Mint, openSUSE, Arch…) — created by jake750_
# Opens Thabat-Quran.html in its own app window: Chrome, Chromium, Edge, Brave or Vivaldi, installed as a package or a
# Flatpak; otherwise in the default browser. The browser found the first time is kept while it is installed, because the
# data lives in that browser (apart from Thabat's: both can be used in the same browser).
main() {
  DIR="$(cd "$(dirname "$(readlink -f "$0")")" && pwd)"
  FILE="$DIR/Thabat-Quran.html"
  DATA="${XDG_DATA_HOME:-$HOME/.local/share}/thabat-quran"
  mkdir -p "$DATA" 2>/dev/null
  if [ ! -f "$FILE" ]; then
    ui_alert "Thabat-Quran.html is missing next to this launcher. Keep Thabat-Quran.sh in the Thabat-Quran folder."
    exit 1
  fi
  open_window
}
ui_alert() {
  local T; T="$(printf '%b' "$1")"
  if command -v zenity >/dev/null 2>&1; then zenity --warning --title="ثبات · قرآن" --width=440 --text="$T" >/dev/null 2>&1
  elif command -v kdialog >/dev/null 2>&1; then kdialog --title "ثبات · قرآن" --sorry "$T" >/dev/null 2>&1
  elif command -v notify-send >/dev/null 2>&1; then notify-send "ثبات · قرآن" "$T" >/dev/null 2>&1
  else printf '%s\n' "$T" >&2; fi
}
run_bg() { if command -v setsid >/dev/null 2>&1; then setsid "$@" >/dev/null 2>&1 & else nohup "$@" >/dev/null 2>&1 & fi; }
NATIVE="google-chrome-stable google-chrome chromium-browser chromium microsoft-edge-stable microsoft-edge brave-browser brave vivaldi-stable"
FLATPAKS="com.google.Chrome org.chromium.Chromium com.microsoft.Edge com.brave.Browser io.github.ungoogled_software.ungoogled_chromium"
browser_ok() {
  case "$1" in
    native:*) command -v "${1#native:}" >/dev/null 2>&1 ;;
    flatpak:*) command -v flatpak >/dev/null 2>&1 && flatpak info "${1#flatpak:}" >/dev/null 2>&1 ;;
    *) return 1 ;;
  esac
}
pick_browser() {
  local b saved
  # the one chosen before; else the one Thabat uses, if Thabat is on this computer
  for saved in "$(head -1 "$DATA/browser" 2>/dev/null)" "$(head -1 "${XDG_DATA_HOME:-$HOME/.local/share}/thabat/browser" 2>/dev/null)"; do
    if [ -n "$saved" ] && browser_ok "$saved"; then echo "$saved" > "$DATA/browser"; echo "$saved"; return 0; fi
  done
  for b in $NATIVE; do browser_ok "native:$b" && { echo "native:$b" > "$DATA/browser"; echo "native:$b"; return 0; }; done
  for b in $FLATPAKS; do browser_ok "flatpak:$b" && { echo "flatpak:$b" > "$DATA/browser"; echo "flatpak:$b"; return 0; }; done
  return 1
}
open_window() {
  local URL B ID SIZE=""
  URL="file://$(printf '%s' "$FILE" | sed -e 's/%/%25/g' -e 's/ /%20/g' -e 's/#/%23/g' -e 's/?/%3F/g')"
  [ -f "$DATA/opened" ] || { SIZE="--window-size=1320,860"; : > "$DATA/opened"; }
  B="$(pick_browser)"
  case "$B" in
    native:*) run_bg "${B#native:}" --app="$URL" $SIZE; return 0 ;;
    flatpak:*)
      ID="${B#flatpak:}"
      # a Flatpak browser sees only its own folders: let it read this one (and nothing else)
      flatpak override --user --show "$ID" 2>/dev/null | grep -qF "$DIR" || flatpak override --user --filesystem="$DIR:ro" "$ID" >/dev/null 2>&1
      run_bg flatpak run "$ID" --app="$URL" $SIZE; return 0 ;;
  esac
  if [ ! -f "$DATA/browser-note" ]; then
    : > "$DATA/browser-note"
    ui_alert "يفتح «ثبات · قرآن» الآن في متصفحك الافتراضي. لنافذة مستقلة ثبّت Chromium أو Google Chrome (في Fedora: sudo dnf install chromium) ثم افتحه مرة أخرى قبل أن تبدأ، فبياناتك تبقى في المتصفح الذي تستعمله.\n\nThabat Quran opens in your default browser now. For its own window, install Chromium or Google Chrome (Fedora: sudo dnf install chromium) and open it again before you start: your data stays in the browser you use."
  fi
  run_bg xdg-open "$URL"
}
main "$@"; exit $?
