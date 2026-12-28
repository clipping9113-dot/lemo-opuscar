"""Watches every frame of a finished Short, the way the video's workflow does. check.py output/x.mp4 build/x/report.jpg
Reports: size, length, loudness, black / white / frozen frames, unplanned jumps, how much the picture moves, brightness and colour."""
import json, subprocess, sys
from pathlib import Path
import numpy as np
vid, sheet = sys.argv[1:3]; R = Path(__file__).resolve().parent.parent; run = lambda *a, **k: subprocess.run(a, capture_output=True, **k)
pr = json.loads(run('ffprobe', '-v', 'error', '-show_entries', 'stream=codec_type,width,height,r_frame_rate:format=duration', '-of', 'json', vid).stdout); v = next(s for s in pr['streams'] if s['codec_type'] == 'video'); dur = float(pr['format']['duration'])
W, H = 90, 160; F = np.frombuffer(run('ffmpeg', '-v', 'error', '-i', vid, '-vf', f'scale={W}:{H}:flags=area', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-').stdout, np.uint8).reshape(-1, H, W, 3)
f = F.astype(np.float32) / 255; Y = (f @ np.array([.2126, .7152, .0722], np.float32)).reshape(len(f), -1); mx, mn = f.max(-1), f.min(-1); S = np.where(mx > .06, (mx - mn) / np.maximum(mx, 1e-6), 0).reshape(len(f), -1).mean(1)
d = np.abs(np.diff(F.astype(np.int16), axis=0)).mean((1, 2, 3)); med = np.array([np.median(d[max(0, i - 8):i + 9]) for i in range(len(d))])
plan = json.loads(Path(sys.argv[3]).read_text()) if len(sys.argv) > 3 else {'shots': [], 'kicks': []}; cuts = {round(t * 30) + o for t, glide in plan['shots'] if not glide for o in (-1, 0, 1)} | {int(t * 30) + o for t in plan['kicks'] for o in range(9)}   # planned cuts and impact shakes
jumps = [i + 1 for i in range(len(d)) if d[i] > 3.5 * med[i] + 6 and i + 1 not in cuts]; froz, a = [], None
for i, x in enumerate(np.append(d, 9)):
    if x < .05: a = i if a is None else a
    else:
        if a is not None and i - a >= 12: froz.append((round(a / 30, 1), round(i / 30, 1)))
        a = None
e = run('ffmpeg', '-i', vid, '-map', '0:a:0', '-af', 'ebur128=peak=true,silencedetect=n=-45dB:d=0.3', '-f', 'null', '-', text=True).stderr; g = lambda k: float(next(l for l in e[e.rfind('Summary:'):].splitlines() if l.strip().startswith(k)).split()[1]); quiet = e.count('silence_start')
bad = 0
def ck(n, ok, why):
    global bad; bad += not ok; print(('ok    ' if ok else 'FIX   ') + n + ' - ' + str(why))
ck('1080x1920 at 30', (v['width'], v['height'], v['r_frame_rate']) == (1080, 1920, '30/1'), f"{v['width']}x{v['height']} {v['r_frame_rate']}"); ck('61 to 75 seconds (over TikTok\'s one-minute line)', 61 <= dur <= 75, f'{dur:.1f} s')
ck('loudness -14 +/- 1', abs(g('I:') + 14) <= 1, g('I:')); ck('peak below -1', g('Peak:') <= -1, g('Peak:')); ck('no silence over 0.3 s', quiet == 0, quiet)
ck('no black or white frames', not ((Y.mean(1) < .04) | (Y.mean(1) > .93)).any(), 'all frames'); ck('nothing frozen for 0.4 s', not froz, froz); ck('no unplanned jumps', not jumps, [round(j / 30, 2) for j in jumps])
ck('picture moving in 90% of frames', (d > .3).mean() >= .9, f'{(d > .3).mean() * 100:.0f}%'); m = float(np.median(np.median(Y, 1))); ck('mid brightness .43 to .62', .43 <= m <= .62, f'{m:.2f}'); hi, lo, s = np.median(np.percentile(Y, 98, 1)), np.median(np.percentile(Y, 2, 1)), np.median(S); ck('bright whites, deep darks', hi >= .85 and lo <= .22, f'{hi:.2f} / {lo:.2f}'); ck('strong colour .38 to .68', .38 <= s <= .68, f'{s:.2f}')
run('ffmpeg', '-y', '-v', 'error', '-i', vid, '-vf', f'fps={48 / dur},scale=225:-1,tile=12x4', '-frames:v', '1', '-q:v', '3', sheet); print('PASS' if not bad else f'{bad} TO FIX')
