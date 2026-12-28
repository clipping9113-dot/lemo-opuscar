"""Checks finished videos: shape, length, loudness, black or frozen picture, and whether a speech recogniser hears the script."""
import json, re, subprocess, sys
from pathlib import Path
import numpy as np
R = Path(__file__).resolve().parent.parent; sh = lambda *a: subprocess.run([str(x) for x in a], capture_output=True, text=True)
import sherpa_onnx; m = R.parent / 'history-shorts/models/check/sherpa-onnx-whisper-base.en'
rec = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=str(m / 'base.en-encoder.int8.onnx'), decoder=str(m / 'base.en-decoder.int8.onnx'), tokens=str(m / 'base.en-tokens.txt'), num_threads=1)
W = lambda s: re.sub(r"[^a-z ]", '', s.lower()).split()
for j in sys.argv[1:]:
    f = R / f'output/parts/{j}.mp4'; p, c, _ = j.split('-'); T = json.loads((R / f'build/{p}-{c}/timing.json').read_text())
    pr = json.loads(sh('ffprobe', '-v', 'error', '-show_entries', 'stream=codec_name,width,height,r_frame_rate,duration', '-of', 'json', f).stdout)['streams']; e = sh('ffmpeg', '-hide_banner', '-i', f, '-vf', 'scale=270:-1,blackdetect=d=0.1:pix_th=0.06,freezedetect=n=0.0008:d=1', '-af', 'ebur128=peak=true', '-f', 'null', '-').stderr
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(f), '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True).stdout; a = np.frombuffer(raw, np.float32); L = T['lines']; miss = []; tot = 0
    for l in L:
        s = rec.create_stream(); s.accept_waveform(16000, a[int(max(0, l['t'] - .15) * 16000):int((l['e'] + .2) * 16000)]); rec.decode_stream(s); h = ''.join(W(s.result.text)); w = W(' '.join(x['w'] for x in l['words'])); tot += len(w); miss += [x for x in w if x not in h]
    print(f"{j}: {pr[0]['width']}x{pr[0]['height']} {pr[0]['r_frame_rate']} video {float(pr[0]['duration']):.2f} sound {float(pr[1]['duration']):.2f} voice {T['duration']:.2f} | {re.findall(r'I: +(-[0-9.]+) LUFS', e)[-1]} LUFS peak {re.findall(r'Peak: +(-?[0-9.]+)', e)[-1]} | black {e.count('black_start')} frozen {e.count('freeze_start')} | heard {1 - len(miss) / tot:.0%}, not matched: {sorted(set(miss))}", flush=True)
