"""Narration + word times for every part, in two cuts: "short" (with recaps, for Shorts) and "long" (without, for the full film)."""
import json, re, sys
import numpy as np, soundfile as sf
from pathlib import Path
R = Path(__file__).resolve().parent.parent; HS = R.parent / 'history-shorts'; sys.path.insert(0, str(Path(__file__).parent)); import voice
cfg = json.loads((R / 'ep1/script.json').read_text()); tot = {}
def mouth(out, T):
    """How open Fable's mouth is (from the recording's loudness) and which shape it makes (from the word being said), 60 times a second."""
    v, sr = sf.read(out / 'voice.wav'); h = sr // 60; n = len(v) // h; e = np.sqrt((v[:n * h].reshape(n, h) ** 2).mean(1)); e = np.convolve(e, [.25, .5, .25], 'same'); o = np.clip((e / np.percentile(e[e > e.max() * .08], 88) - .12) / .88, 0, 1) ** .7; sh = ['a'] * n
    for l in T['lines']:
        for w in l['words']:
            c = re.sub('[^a-z]', '', w['w'].lower()) or 'a'
            for i in range(int(w['t'] * 60), min(n, int(w['e'] * 60) + 1)):
                x = c[min(len(c) - 1, max(0, int((i / 60 - w['t']) / max(.01, w['e'] - w['t']) * len(c))))]; k = 'm' if x in 'mbpfv' else 'o' if x in 'ouwq' else 'e' if x in 'eiysztc' else 'a'; sh[i] = k
                if x in 'mbp': o[i] *= .15
    (out / 'mouth.json').write_text(json.dumps({'o': [round(float(x), 2) for x in np.convolve(o, [.2, .6, .2], 'same')], 's': ''.join(sh)}))
only = sys.argv[1:]
for p in cfg['parts']:
    if only and p['id'] not in only: continue
    for cut in ('short', 'long'):
        out = R / 'build' / f"{p['id']}-{cut}"; c = {k: v for k, v in cfg.items() if k != 'parts'}; c['lines'] = [l for l in p['lines'] if l.get('only', cut) == cut]
        out.mkdir(parents=True, exist_ok=True); cache = R / 'build/voice'; cache.mkdir(exist_ok=True)
        if not (out / 'voice').exists(): (out / 'voice').symlink_to(cache)
        T = voice.build(c, out, HS / 'models'); mouth(out, T); (out / 'cfg.json').write_text(json.dumps({**c, 'part': p['id'], 'cut': cut, 'hook': p['hook'], 'card': p['card'], 'title': p['title']})); tot[cut] = tot.get(cut, 0) + T['duration']; print(p['id'], cut, f"{T['duration']:.1f} s")
print({k: round(v, 1) for k, v in tot.items()})
