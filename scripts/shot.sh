#!/bin/sh
# Takes a screenshot of one page with headless Chrome.
#   scripts/shot.sh <path | url> <file.png> [width] [height]
# A path starting with / is opened on the dev server: DEV_PORT and BASE_PATH are read from .env
# (.env.local overrides it); no port is written here.
# The browser is CHROME_PATH if it is set, then Google Chrome at its usual place on macOS, then the first of
# google-chrome, google-chrome-stable, chromium and chromium-browser found in PATH.
# Examples: scripts/shot.sh '/dev/glyphs/?c=container' shots/container.png 1400 1600
#           scripts/shot.sh 'http://localhost:<PREVIEW_PORT>/vi/setups/simple-distillation/' shots/vi.png
URL="$1"; OUT="$2"; W="${3:-1400}"; H="${4:-1600}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"

env_var() {
  for f in "$ROOT/.env.local" "$ROOT/.env"; do
    [ -f "$f" ] || continue
    v=$(sed -n "s/^$1=//p" "$f" | tail -n 1)
    [ -n "$v" ] && { echo "$v"; return; }
  done
}

case "$URL" in
  /*)
    PORT=$(env_var DEV_PORT)
    [ -n "$PORT" ] || { echo "DEV_PORT is missing from .env" >&2; exit 1; }
    BASE=$(env_var BASE_PATH | sed 's#^/*##; s#/*$##')
    URL="http://localhost:$PORT${BASE:+/$BASE}$URL"
    ;;
esac

CHROME="${CHROME_PATH:-}"
if [ -z "$CHROME" ]; then
  for c in "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" google-chrome google-chrome-stable chromium chromium-browser; do
    if [ -x "$c" ] || command -v "$c" >/dev/null 2>&1; then CHROME="$c"; break; fi
  done
fi
[ -n "$CHROME" ] || { echo "No Chrome found: set CHROME_PATH to a Chrome or Chromium binary" >&2; exit 1; }

mkdir -p "$(dirname "$OUT")"
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
  --window-size="$W,$H" --virtual-time-budget=6000 --screenshot="$OUT" "$URL" >/dev/null 2>&1
echo "$OUT ← $URL"
