#!/bin/sh
# setup.sh: everything a new machine needs for make.sh (about 5 GB). Needs huggingface.co and us.aws.cdn.hf.co open.
set -e; cd "$(dirname "$0")/.."; mkdir -p build/models
[ -x build/tv/bin/python ] || { uv venv -q -p 3.11 build/tv; uv pip install -q -p build/tv/bin/python chatterbox-tts faster-whisper onnxruntime "setuptools<81"; }
[ -x build/mix/bin/python ] || { python3 -m venv build/mix; build/mix/bin/pip -q install numpy scipy soundfile pocketsphinx; }
HF_HUB_DISABLE_XET=1 build/tv/bin/python -c "
from huggingface_hub import snapshot_download as d
d('Systran/faster-whisper-base.en',local_dir='build/models/fw')
d('ResembleAI/chatterbox-turbo',local_dir='build/models/turbo',allow_patterns=['*.safetensors','*.json','*.txt','*.pt','*.model'])"
(cd ../..; [ -d node_modules/three ] || npm install --no-audit --no-fund --ignore-scripts)
