#!/bin/sh
# render.sh p1-short-tall p1-long-wide ... : draw with lemo, encode with the mixed sound
cd "$(dirname "$0")/.."; HERE=$PWD; mkdir -p output/parts
for j in "$@"; do [ -s output/parts/$j.mp4 ] && { echo "$j already done"; continue; }; p=${j%%-*}; r=${j#*-}; c=${r%%-*}; f=${r#*-}; [ $f = wide ] && z=1920x1080 || z=1080x1920; b=build/$p-$c
s=$(date +%s); (cd ../.. && node core/render/video.mjs "$HERE" --q "part=$p&cut=$c" --fps 30 --workers 4 --size $z --out "$HERE/build/$j.mp4" >"$HERE/build/$j.log" 2>&1) || { echo "FAILED $j"; tail -3 build/$j.log; continue; }
ffmpeg -y -loglevel error -i build/$j.mp4 -i $b/mix.wav -map 0:v -map 1:a -vf "scale=in_color_matrix=bt601:out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -preset fast -crf 20 -maxrate 10M -bufsize 20M -r 30 -video_track_timescale 30000 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -c:a aac -b:a 192k -ar 48000 -ac 2 -shortest -movflags +faststart output/parts/$j.mp4 && echo "$j done in $(( $(date +%s) - s )) s"; done
