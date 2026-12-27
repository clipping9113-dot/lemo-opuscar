#!/bin/bash
# Draws the title cards. Needs Node; fetches GSAP (GreenSock's own licence, so it is not stored here) and HyperFrames from npm.
cd "$(dirname "$0")"; export HYPERFRAMES_NO_TELEMETRY=1 DO_NOT_TRACK=1; mkdir -p ../build/cards
[ -s assets/gsap.min.js ] || (d=$(mktemp -d) && cd "$d" && npm pack gsap@3.15.0 --silent >/dev/null && tar xzf gsap-3.15.0.tgz && cp package/dist/gsap.min.js "$OLDPWD/assets/")
python3 make.py; HF=${HYPERFRAMES:-npx --yes hyperframes@0.10.79}
for c in ${@:-p2 p3 p4 p5 end}; do rm -f ../build/cards/$c.mp4; $HF render . -c $c.html -o ../build/cards/$c.mp4 -f 30 -w 1 --quiet; done; echo ALLCARDS
