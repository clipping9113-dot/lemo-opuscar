#!/bin/sh
# render + sound + master: sh films/papercut-capes/finish.sh <ep>  ->  /tmp/out/glitch-ep<ep>.mp4   (SKIP_RENDER=1 keeps the last picture)
set -e; cd "$(dirname "$0")/../.."; e=$1; o=/tmp/out; mkdir -p $o; export LEMO_ANGLE=swiftshader
[ -n "$SKIP_RENDER" ] || node core/render/video.mjs films/papercut-capes --fps 24 --workers 4 --size 1080x1920 --q ep=$e --out $o/ep$e.mp4 >$o/ep$e.log 2>&1 || { tail -5 $o/ep$e.log; exit 1; }
node core/render/events.mjs films/papercut-capes --q ep=$e --out $o/ev$e.json >/dev/null 2>$o/ev$e.log || { cat $o/ev$e.log; exit 1; }
.venv/bin/python films/papercut-capes/sound.py $e $o/ev$e.json $o/mix$e.wav
L=I=-14:TP=-1.5:LRA=11; m=$(ffmpeg -hide_banner -i $o/mix$e.wav -af loudnorm=$L:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
g() { echo "$m" | sed -n "s/.*\"$1\" : \"\(.*\)\".*/\1/p"; }
ffmpeg -y -loglevel error -i $o/ep$e.mp4 -i $o/mix$e.wav -map 0:v -map 1:a -c:v libx264 -preset medium -crf 19 -vf "scale=in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p" -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -af "loudnorm=$L:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true,aresample=48000" -c:a aac -b:a 192k -shortest -movflags +faststart $o/glitch-ep$e.mp4
ffmpeg -hide_banner -i $o/glitch-ep$e.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -E "^ +(I|Peak):" ; ffprobe -v error -show_entries format=duration,size -of csv=p=0 $o/glitch-ep$e.mp4
