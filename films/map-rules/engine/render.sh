#!/bin/sh
# render.sh <ep>: picture, mixed sound, final file
set -e; cd "$(dirname "$0")/.."; H=$PWD; e=$1; s=$(date +%s); (cd ../.. && node core/render/video.mjs "$H" --q "ep=$e" --fps 30 --workers ${WORKERS:-4} --size 1080x1920 --out "$H/build/$e.mp4" >"$H/build/$e.log" 2>&1) || { tail -5 build/$e.log; exit 1; }
ffmpeg -y -loglevel error -i build/$e.mp4 -i build/$e/mix.wav -map 0:v -map 1:a -vf "scale=in_color_matrix=bt601:out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -preset fast -crf 19 -maxrate 12M -bufsize 24M -r 30 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -c:a aac -b:a 192k -ar 48000 -ac 2 -shortest -movflags +faststart output/$e.mp4; echo "$e done in $(( $(date +%s) - s )) s"
