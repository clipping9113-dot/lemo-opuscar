B=https://huggingface.co/onnx-community/chatterbox-ONNX/resolve/main
for f in default_voice.wav tokenizer.json onnx/embed_tokens.onnx onnx/embed_tokens.onnx_data onnx/speech_encoder.onnx onnx/language_model_q4.onnx onnx/conditional_decoder.onnx onnx/language_model_q4.onnx_data onnx/speech_encoder.onnx_data onnx/conditional_decoder.onnx_data; do
[ -s cb/$f ] && continue; c=$(curl -sL -w '%{http_code}' -o cb/$f.part $B/$f); [ "$c" = 200 ] && mv cb/$f.part cb/$f && echo "ok $f" || { echo "stopped at $f: $c"; rm -f cb/$f.part; break; }; sleep 1; done; echo DLEND
