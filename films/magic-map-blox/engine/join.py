"""Joins the five wide parts with the chapter cards: writes the cards' music, the join, and the subtitles for the long film."""
import json, subprocess, sys
from pathlib import Path
import numpy as np, soundfile as sf
R = Path(__file__).resolve().parent.parent; B = R / 'build'; sys.path.insert(0, str(R / 'ep2')); import music as M
SR = 48000; run = lambda *a: subprocess.run([str(x) for x in a], check=True)
def sting(d, ms, soft):
    N = int(d * SR); o = np.zeros(N); x = np.arange(int(1.2 * SR)) / SR
    for i, m in enumerate(ms): f = M.F(m); M.put(o, sum(np.sin(2 * np.pi * f * k * x) / k ** 1.4 * np.exp(-x * (3 + 1.6 * k)) for k in range(1, 6)) * M.edges(len(x), .01, .4, SR), (.12 + i * .13) * SR, .5)
    y = np.arange(N) / SR; o += sum(np.sin(2 * np.pi * M.F(m - 12) * y) for m in ms[:3]) * .1 * M.edges(N, .3, .6, SR); return np.stack([o, o], 1) / np.abs(o).max() * soft
G = {'p2': (60, 64, 67, 72, 76, 79), 'p3': (57, 62, 65, 69, 74, 77), 'p4': (53, 60, 65, 69, 72, 77), 'p5': (55, 59, 62, 67, 71, 74), 'end': (60, 64, 67, 72, 76, 79)}
V = ['-c:v', 'libx264', '-preset', 'fast', '-crf', '20', '-r', '30', '-video_track_timescale', '30000', '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-ac', '2']
for c, ms in G.items():
    d = 7 if c == 'end' else 2.4; sf.write(B / f'cards/{c}.wav', sting(d, ms, .16), SR); run('ffmpeg', '-y', '-loglevel', 'error', '-i', B / f'cards/{c}.mp4', '-i', B / f'cards/{c}.wav', '-map', '0:v', '-map', '1:a', '-t', d, *V, B / f'cards/{c}-s.mp4')
order = []
for i in range(1, 6): order += ([B / f'cards/p{i}-s.mp4'] if i > 1 else []) + [R / f'output/parts/p{i}-long-wide.mp4']
order.append(B / 'cards/end-s.mp4'); (B / 'order.txt').write_text(' '.join(map(str, order)))
dur = lambda p: float(subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=duration', '-of', 'csv=p=0', str(p)], capture_output=True, text=True).stdout)
t0 = 0; n = 0; out = []; ch = []; names = {p['id']: p['card'] for p in json.loads((R / 'ep2/script.json').read_text())['parts']}
ts = lambda s: f'{int(s // 3600):02}:{int(s % 3600 // 60):02}:{int(s % 60):02},{int(round(s % 1 * 1000)) % 1000:03}'
for f in order:
    if 'parts' in str(f):
        p = f.name[:2]; ch.append((t0 if p == 'p1' else t0 - 2.4, names[p]))
        for l in json.loads((B / f'{p}-long/timing.json').read_text())['lines']:
            c = []
            for w in l['words']:
                c.append(w); s = ' '.join(x['w'] for x in c)
                if w['w'][-1] in '.?!' or len(s) > 62 or (len(s) > 34 and w['w'][-1] == ','): n += 1; out.append(f"{n}\n{ts(t0 + c[0]['t'])} --> {ts(t0 + c[-1]['e'] + .12)}\n{s}\n"); c = []
            if c: n += 1; out.append(f"{n}\n{ts(t0 + c[0]['t'])} --> {ts(t0 + c[-1]['e'] + .12)}\n{' '.join(x['w'] for x in c)}\n")
    t0 += dur(f)
(R / 'output/magic_map_ep2_full.srt').write_text('\n'.join(out)); (B / 'chapters.txt').write_text('\n'.join(f'{int(s // 60)}:{int(s % 60):02} {t}' for s, t in ch)); print('total', round(t0, 1)); print((B / 'chapters.txt').read_text())

for i in range(1, 6):
    n = 0; out = []
    for l in json.loads((B / f'p{i}-short/timing.json').read_text())['lines']:
        c = []
        for k, w in enumerate(l['words']):
            c.append(w); s = ' '.join(x['w'] for x in c)
            if w['w'][-1] in '.?!' or len(s) > 40 or k == len(l['words']) - 1: n += 1; out.append(f"{n}\n{ts(c[0]['t'])} --> {ts(c[-1]['e'] + .12)}\n{s}\n"); c = []
    (R / f'output/short_{i}.srt').write_text('\n'.join(out))
