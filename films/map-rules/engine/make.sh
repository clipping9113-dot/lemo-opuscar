#!/bin/sh
# make.sh <ep> [check]: script -> voices -> timing -> sound -> picture -> checks. Only what changed is made again. "check" stops after a contact sheet.
set -e; cd "$(dirname "$0")/.."; [ -x /opt/pw-browsers/chromium ] && export PLAYWRIGHT_CHROME=${PLAYWRIGHT_CHROME:-/opt/pw-browsers/chromium} LEMO_ANGLE=${LEMO_ANGLE:-swiftshader}; e=$1; J=ep/$e.json; B=build/$e; mkdir -p $B build/voice output; V=${VOICE_PY:-build/tv/bin/python}; P=${MIX_PY:-build/mix/bin/python}
python3 engine/lint.py $J > $B/lint.txt || { cat $B/lint.txt; exit 1; }; tail -1 $B/lint.txt; $P engine/timing.py $J dict
two() { "$@" 0 2 > $B/w0.log 2>&1 & a=$!; "$@" 1 2 > $B/w1.log 2>&1 & b=$!; wait $a && wait $b || { tail -n 4 $B/w0.log; tail -n 4 $B/w1.log; exit 1; }; }
python3 engine/restore.py $J; two $V engine/voice.py $J ${TAKES:-3}; two $V engine/timing.py $J pick
$P engine/timing.py $J > $B/timing.txt; head -1 $B/timing.txt; $P engine/mixdown.py $e | tail -1
(cd ../..; node films/map-rules/engine/look.mjs $e films/map-rules/$B/look.jpg 42 2>&1 | grep -v note); [ "$2" = check ] && exit 0
sh engine/render.sh $e
$P engine/check.py output/$e.mp4 $B/report.jpg $B/shots.json > $B/check.txt & $V engine/hear.py $J output/$e.mp4 > $B/hear.txt 2>&1 & wait; cat $B/check.txt; tail -1 $B/hear.txt
