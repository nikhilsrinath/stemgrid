#!/bin/sh
# Screenshots cover.html (built by build-logo.mjs) in headless Chrome and writes the LinkedIn covers to ../../logos:
#   linkedin-company-cover.png   1128 × 191 (LinkedIn's size) and -2x (2256 × 382, sharper; same shape, upload either)
#   linkedin-profile-banner.png  1584 × 396 and -2x
set -e
cd "$(dirname "$0")"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
OUT=../../logos; mkdir -p "$OUT"
shot() { # shot <w> <h> <name>
  "$CHROME" --headless=new --use-angle=swiftshader --enable-unsafe-swiftshader --hide-scrollbars \
    --window-size=$1,$2 --force-device-scale-factor=2 --virtual-time-budget=15000 \
    --screenshot="$OUT/$3-2x.png" "file://$PWD/cover.html?w=$(($1 * 2))&h=$(($2 * 2))" >/dev/null 2>&1
  sips -z $2 $1 "$OUT/$3-2x.png" --out "$OUT/$3.png" >/dev/null
}
shot 1128 191 linkedin-company-cover
shot 1584 396 linkedin-profile-banner
ls -la "$OUT"/linkedin-*
