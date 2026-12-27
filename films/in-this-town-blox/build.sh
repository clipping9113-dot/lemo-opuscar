#!/bin/sh
# Rebuild: sh films/in-this-town-blox/build.sh   (the voice files in voice/ must exist)
set -e
HERE=$(cd "$(dirname "$0")" && pwd); LIB=${LIB:-$(cd "$HERE/../.." && pwd)}; export LIB; cd "$LIB"; mkdir -p "$HERE/out"
node core/render/events.mjs "$HERE" --size 1080x1920
"$LIB/.venv/bin/python" "$HERE/mix.py"
node core/render/video.mjs "$HERE" --fps 30 --workers 4 --size 1080x1920 --out "$HERE/out/video.mp4"
# joined here, not with core/render/mux.sh, which needs ffmpeg 7; loudness -14 LUFS
ffmpeg -y -loglevel error -i "$HERE/out/video.mp4" -i "$HERE/out/mix.wav" -map 0:v -map 1:a -c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000,apad" -t 5 -c:a aac -b:a 192k -movflags +faststart "$HERE/in-this-town-blox.mp4"
