#!/bin/sh
# Screenshots poster.html (built by build-logo.mjs) in headless Chrome and saves ONE image to ~/Documents/Socials/Posters
# (outside the repo). It renders at 2× for sharpness, then saves only the final size.
#   node build-logo.mjs && ./make-poster.sh                    1080 × 1350 (4:5)
#   SIZE=1080x1080 ./make-poster.sh                            square
#   PAGE=peek NAME=launching-soon ./make-poster.sh             another page (peek.html: the launching-soon poster)
#   NAME=<file name> ./make-poster.sh '&face=happy'            name and tuning query ($1)
set -e
cd "$(dirname "$0")"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
OUT="${OUT:-$HOME/Documents/Socials/Posters}"; mkdir -p "$OUT"
PAGE=${PAGE:-poster}; SIZE=${SIZE:-1080x1350}; NAME=${NAME:-learn-electronics-mascot}
PW=${SIZE%x*}; PH=${SIZE#*x}
TMP=$(mktemp -d)
"$CHROME" --headless=new --use-angle=swiftshader --enable-unsafe-swiftshader --hide-scrollbars --allow-file-access-from-files \
  --window-size=$PW,$PH --force-device-scale-factor=2 --virtual-time-budget=20000 \
  --screenshot="$TMP/big.png" "file://$PWD/$PAGE.html?w=$((PW * 2))&h=$((PH * 2))$1" >/dev/null 2>&1
sips -z $PH $PW "$TMP/big.png" --out "$OUT/$NAME.png" >/dev/null
rm -rf "$TMP"
ls -la "$OUT/$NAME.png"
