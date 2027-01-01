#!/bin/sh
# contact sheet of an episode: sh films/papercut-capes/look.sh <ep> <out.jpg> [times…]  (no times = middle of every shot)
set -e; cd "$(dirname "$0")/../.."; ep=$1; out=$2; shift 2; d=$(mktemp -d); export LEMO_ANGLE=swiftshader
if [ $# = 0 ]; then set -- $(node films/papercut-capes/times.mjs $ep); fi
node core/render/still.mjs films/papercut-capes "$@" --size 1080x1920 --q "ep=$ep" --out $d >$d/log 2>&1 || { cat $d/log; exit 1; }
.venv/bin/python core/render/sheet.py $out $(ls $d/*.jpg | sort -t_ -k2 -n) --cols ${COLS_N:-9} --w ${W:-216}
