"""Checks the finished file. Exits with an error if anything is wrong. Writes build/<story>/check/ (a frame every 5 s, plus a sheet)."""
import json, re, subprocess, sys
from pathlib import Path
import numpy as np, soundfile as sf
R = Path(__file__).resolve().parent.parent; name = sys.argv[1]; cfg = json.loads((R / 'stories' / name / 'script.json').read_text()); B = R / 'build' / name; F = R / 'output' / f"{cfg['output']}.mp4"; bad = []
def ok(c, s): print(('  ok   ' if c else '  FAIL ') + s); bad.append(s) if not c else None
run = lambda *a: subprocess.run(a, capture_output=True, text=True)
p = json.loads(run('ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', str(F)).stdout); v = next(s for s in p['streams'] if s['codec_type'] == 'video'); a = next((s for s in p['streams'] if s['codec_type'] == 'audio'), None); d = float(p['format']['duration']); lo, hi = cfg['target_seconds']
ok(lo <= d <= hi, f'length {d:.2f} s (wanted {lo}-{hi})'); ok((v['width'], v['height']) == (1080, 1920), f"size {v['width']}x{v['height']}"); ok(v['r_frame_rate'] == '30/1', f"frame rate {v['r_frame_rate']}"); ok(v['codec_name'] == 'h264' and v['pix_fmt'] == 'yuv420p', f"video {v['codec_name']} {v['pix_fmt']}"); ok(bool(a) and a['codec_name'] == 'aac', f"audio {a and a['codec_name']}"); ok(a and abs(float(a['duration']) - float(v['duration'])) < .08, 'sound and picture end together')
e = run('ffmpeg', '-hide_banner', '-nostats', '-i', str(F), '-af', 'ebur128=peak=true', '-vf', 'blackdetect=d=0.05:pix_th=0.05', '-f', 'null', '-').stderr; I, pk = float(re.findall(r'I:\s+(-?[\d.]+)', e)[-1]), float(re.findall(r'Peak:\s+(-?[\d.]+)', e)[-1]); ok(-16 < I < -13 and pk < -.8, f'loudness {I} LUFS, peak {pk} dBFS'); ok('black_start' not in e, 'no black frames')
raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', str(F), '-vf', 'scale=54:96,format=gray', '-f', 'rawvideo', '-'], capture_output=True).stdout; f = np.frombuffer(raw, np.uint8).reshape(-1, 96 * 54).astype(float); ok(f.std(1).min() > 14, f'no blank frames (least detail {f.std(1).min():.0f})'); m = np.abs(np.diff(f, axis=0)).mean(1); still = np.convolve(m, np.ones(30) / 30, 'valid'); ok(still.min() > .25, f'always moving (stillest second {still.min():.2f}, first 10 frames {m[:10].mean():.2f})')
# captions: an independent speech recogniser listens to each sentence at the time its captions are on screen
T = json.loads((B / 'timing.json').read_text()); words = lambda s: re.sub(r"[^a-z0-9' ]", ' ', s.lower()).split()
flat = [w for l in T['lines'] for w in l['words']]; ok(' '.join(w['w'] for w in flat) == ' '.join(l['text'] for l in cfg['lines']), f'captions use the exact script ({len(flat)} words)'); ok(all(x['e'] > x['t'] and y['t'] >= x['t'] for x, y in zip(flat, flat[1:])), 'caption times run in order')
W = R / 'models' / 'check' / 'sherpa-onnx-whisper-base.en'
if W.exists():
    import sherpa_onnx, difflib
    from scipy.signal import resample_poly
    rec = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=str(W / 'base.en-encoder.int8.onnx'), decoder=str(W / 'base.en-decoder.int8.onnx'), tokens=str(W / 'base.en-tokens.txt'), num_threads=4)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(F), '-vn', '-ac', '1', '-ar', '16000', str(B / 'heard.wav')], check=True); x, _ = sf.read(B / 'heard.wav', dtype='float32'); scores = []
    for l in T['lines']:
        for s in range(max(w['s'] for w in l['words']) + 1):
            ws = [w for w in l['words'] if w['s'] == s]; c = x[max(0, int((ws[0]['t'] - .08) * 16000)): int((ws[-1]['e'] + .1) * 16000)]; st = rec.create_stream(); st.accept_waveform(16000, np.concatenate([np.zeros(4000, np.float32), c, np.zeros(8000, np.float32)])); rec.decode_stream(st)
            said = ''.join(words(' '.join(w['w'] for w in ws))); heard = ''.join(words(st.result.text.replace('fifteen eighteen', '1518'))); q = difflib.SequenceMatcher(None, said, heard).ratio(); scores.append(q)
            if q < .9: print(f"       {ws[0]['t']:.1f}s  script: {' '.join(w['w'] for w in ws)}  | heard: {st.result.text.strip()}  ({q:.2f})")
    ok(np.mean(scores) > .93 and min(scores) > .6, f'speech heard matches captions, sentence by sentence (average {np.mean(scores):.2f}, lowest {min(scores):.2f}, {len(scores)} sentences)')
C = B / 'check'; C.mkdir(exist_ok=True); [q.unlink() for q in C.glob('*.jpg')]; run('ffmpeg', '-y', '-loglevel', 'error', '-i', str(F), '-vf', "select='not(mod(n,150))',scale=540:-1", '-fps_mode', 'vfr', '-q:v', '3', str(C / 'f%02d.jpg')); run('ffmpeg', '-y', '-loglevel', 'error', '-i', str(C / 'f%02d.jpg'), '-vf', 'scale=400:-1,tile=5x3:padding=6', '-frames:v', '1', str(C / 'sheet.jpg'))
print('ALL CHECKS PASSED' if not bad else f'{len(bad)} problem(s)'); sys.exit(bool(bad))
