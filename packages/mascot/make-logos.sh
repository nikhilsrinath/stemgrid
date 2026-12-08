#!/bin/sh
# Screenshots logo.html (built by build-logo.mjs) in headless Chrome and writes the app icons to ../../logos,
# then puts the sun one in the app as its favicon, apple-touch icon and PWA icons (normal and maskable).
#   node build-logo.mjs && ./make-logos.sh
set -e
cd "$(dirname "$0")"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
OUT=../../logos; mkdir -p "$OUT"
APP=../../apps/stemgrid; ICONS="$APP/public/icons"; mkdir -p "$ICONS"
shot() { # shot <bg> <mask 0|1> <file>
  "$CHROME" --headless=new --use-angle=swiftshader --enable-unsafe-swiftshader --hide-scrollbars \
    --window-size=1024,1024 --force-device-scale-factor=2 --virtual-time-budget=8000 \
    --screenshot="$3" "file://$PWD/logo.html?bg=$1&size=2048&mask=$2" >/dev/null 2>&1
}
for bg in sun space; do
  shot $bg 0 "$OUT/max-$bg-2048.png"
  for s in 1024 512 192 180 64 48 32 16; do sips -Z $s "$OUT/max-$bg-2048.png" --out "$OUT/max-$bg-$s.png" >/dev/null; done
done
shot sun 1 "$OUT/max-sun-maskable-2048.png"
for s in 512 192; do sips -Z $s "$OUT/max-sun-maskable-2048.png" --out "$OUT/max-sun-maskable-$s.png" >/dev/null; done

# the app (Next.js picks up src/app/icon.png, apple-icon.png and favicon.ico by name; manifest.ts lists public/icons)
cp "$OUT/max-sun-512.png" "$APP/src/app/icon.png"
cp "$OUT/max-sun-180.png" "$APP/src/app/apple-icon.png"
node make-ico.mjs "$APP/src/app/favicon.ico" "$OUT/max-sun-16.png" "$OUT/max-sun-32.png" "$OUT/max-sun-48.png"
cp "$OUT/max-sun-192.png" "$ICONS/icon-192.png"; cp "$OUT/max-sun-512.png" "$ICONS/icon-512.png"
cp "$OUT/max-sun-maskable-192.png" "$ICONS/maskable-192.png"; cp "$OUT/max-sun-maskable-512.png" "$ICONS/maskable-512.png"
ls "$OUT" "$ICONS"
