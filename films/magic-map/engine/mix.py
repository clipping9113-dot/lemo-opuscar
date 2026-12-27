"""Voice + the story's score. The music dips under speech and stops dead where script.json says ("music_out")."""
import importlib.util, json, re, subprocess
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
SR = 48000; bare = lambda w: re.sub(r"[^a-z0-9']", '', w.lower())
def lufs(p): return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', str(p), '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr)[-1])
def build(cfg, story, out):
    T = json.loads((out / 'timing.json').read_text()); L = {l['id']: l for l in T['lines']}; dur = T['duration']; N = int(round(dur * SR))
    at = lambda i, w=None, n=0, end=False: L[i]['e' if end else 't'] if w is None else [x['e' if end else 't'] for x in L[i]['words'] if bare(x['w']) == bare(w)][n]
    v, _ = sf.read(out / 'voice.wav'); hp = butter(3, 75, 'high', fs=SR, output='sos'); v = sosfilt(hp, v)
    e = np.sqrt(np.maximum(sosfilt(butter(2, 9, fs=SR, output='sos'), v ** 2), 1e-9)); ref = np.percentile(e[e > e.max() * .1], 75); v *= np.minimum((ref / np.maximum(e, ref * .4)) ** .35, 1.35); v *= .7 / np.abs(v).max()
    spec = importlib.util.spec_from_file_location('score', story / 'music.py'); mod = importlib.util.module_from_spec(spec); spec.loader.exec_module(mod); m = mod.score(at, dur, SR)[:N]
    talk = np.clip(sosfilt(butter(1, 2.2, fs=SR, output='sos'), (e > ref * .15).astype(float)), 0, 1); g = 1 - .35 * talk
    t = np.arange(N) / SR
    for c in cfg.get('music_out', []): a = at(c['line'], c['from']) - .1; b = a + c['seconds']; g *= 1 - np.clip((t - a) / .07, 0, 1) * (1 - np.clip((t - b) / .35, 0, 1))
    m *= g[:, None]; sf.write(out / 'v.wav', np.stack([v, v], 1), SR); sf.write(out / 'm.wav', m, SR, subtype='FLOAT'); gap = cfg.get('music_below_voice_db', 18); k = 10 ** ((lufs(out / 'v.wav') - gap - lufs(out / 'm.wav')) / 20)
    x = v[:, None] + m * k
    if hasattr(mod, 'sfx'):   # effects live in the gaps: they fade to a trace whenever a word is spoken
        s = np.zeros(N)
        for l in T['lines']:
            for w in l['words']: s[max(0, int((w['t'] - .05) * SR)): int((w['e'] + .03) * SR)] = 1
        n = int(.09 * SR); s = np.convolve(np.pad(s, n, mode='edge'), np.hanning(2 * n + 1) / np.hanning(2 * n + 1).sum(), 'same')[n:-n]; s = np.clip(s * 2, 0, 1)
        fx = mod.sfx(at, dur, SR)[:N] * (1 - (1 - cfg.get('sfx_under_voice', .1)) * s)[:, None]; sf.write(out / 'fx.wav', fx, SR, subtype='FLOAT'); x = x + fx
    sf.write(out / 'music.wav', m * k, SR, subtype='FLOAT'); sf.write(out / 'mix_raw.wav', x, SR, subtype='FLOAT')
    gain = -14 - lufs(out / 'mix_raw.wav'); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(out / 'mix_raw.wav'), '-af', f'volume={gain:.2f}dB,aresample=192000,alimiter=limit=0.82:attack=2:release=60:level=0,aresample={SR}', '-c:a', 'pcm_s24le', str(out / 'mix.wav')], check=True)
    print(f'voice {lufs(out / "v.wav") + gain:.1f} LUFS, music {lufs(out / "music.wav") + gain:.1f} LUFS, mix {lufs(out / "mix.wav"):.1f} LUFS')
