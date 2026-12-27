#!/bin/sh
# One command, start to finish:  sh build.sh [story]     (default story: dancing_plague)
set -e
cd "$(dirname "$0")"; HERE=$PWD; STORY=${1:-dancing_plague}; LIB=$(cd ../.. && pwd); PY=.venv/bin/python; REL=https://github.com
[ -d "$LIB/node_modules" ] || (cd "$LIB" && npm install)
[ -x $PY ] || python3 -m venv .venv
$PY -c "import kokoro_onnx, pocketsphinx, scipy, soundfile, sherpa_onnx" 2>/dev/null || $PY -m pip install -q -r requirements.txt
mkdir -p models/check output "build/$STORY"
get() { [ -s "$1" ] || { echo "downloading $1"; curl -fL --retry 3 -o "$1.part" "$2" && mv "$1.part" "$1"; }; }
get models/kokoro-v1.0.onnx $REL/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx
get models/voices-v1.0.bin $REL/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin
[ -d models/check/sherpa-onnx-whisper-base.en ] || { get models/check/w.tar.bz2 $REL/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-base.en.tar.bz2; tar xjf models/check/w.tar.bz2 -C models/check; rm models/check/w.tar.bz2; }
OUT=$($PY -c "import json;print(json.load(open('stories/$STORY/script.json'))['output'])")
$PY engine/voice_cli.py "$STORY"
(cd "$LIB" && node core/render/video.mjs "$HERE" --q "story=$STORY" --fps 30 --workers "${WORKERS:-4}" --size 1080x1920 --out "$HERE/build/$STORY/video.mp4")
ffmpeg -y -loglevel error -i "build/$STORY/video.mp4" -i "build/$STORY/mix.wav" -map 0:v -map 1:a -vf "scale=in_color_matrix=bt601:out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -preset medium -crf 21 -maxrate 8M -bufsize 16M -r 30 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart "output/$OUT.mp4"
$PY engine/check.py "$STORY"
echo "finished: $HERE/output/$OUT.mp4"
