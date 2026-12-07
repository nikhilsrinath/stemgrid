#!/bin/sh
# Screenshots logo.html (built by build-logo.mjs) in headless Chrome and writes the app icons to ../../logos.
set -e
cd "$(dirname "$0")"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
OUT=../../logos; mkdir -p "$OUT"
for bg in sun space; do
  "$CHROME" --headless=new --use-angle=swiftshader --enable-unsafe-swiftshader --hide-scrollbars \
    --window-size=1024,1024 --force-device-scale-factor=2 --virtual-time-budget=8000 \
    --screenshot="$OUT/max-$bg-2048.png" "file://$PWD/logo.html?bg=$bg&size=2048" >/dev/null 2>&1
  for s in 1024 512 192 180 64 32; do sips -Z $s "$OUT/max-$bg-2048.png" --out "$OUT/max-$bg-$s.png" >/dev/null; done
done
ls "$OUT"
