#!/bin/sh
# Chụp ảnh một trang bằng Chrome headless.
#   scripts/shot.sh <đường dẫn | url> <file.png> [rộng] [cao]
# Đường dẫn bắt đầu bằng / được gắn vào dev server: cổng DEV_PORT và BASE_PATH đọc từ .env
# (.env.local ghi đè), không viết cổng ở đây.
# Ví dụ: scripts/shot.sh '/dev/glyphs/?c=container' shots/container.png 1400 1600
#        scripts/shot.sh 'http://localhost:<PREVIEW_PORT>/vi/setups/simple-distillation/' shots/vi.png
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
    [ -n "$PORT" ] || { echo "Thiếu DEV_PORT trong .env" >&2; exit 1; }
    BASE=$(env_var BASE_PATH | sed 's#^/*##; s#/*$##')
    URL="http://localhost:$PORT${BASE:+/$BASE}$URL"
    ;;
esac

CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
mkdir -p "$(dirname "$OUT")"
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
  --window-size="$W,$H" --virtual-time-budget=6000 --screenshot="$OUT" "$URL" >/dev/null 2>&1
echo "$OUT ← $URL"
