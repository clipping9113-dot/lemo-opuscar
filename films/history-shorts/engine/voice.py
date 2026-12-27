"""Voiceover (Kokoro, offline and free) and exact word times (PocketSphinx, aligned to the known script)."""
import hashlib, json, re, subprocess
import numpy as np, soundfile as sf
from pathlib import Path
SR = 48000
clean = lambda w: re.sub(r"[^a-z0-9']", '', w.lower())

def speak(cfg, text, k):
    say, ph = cfg.get('say', {}), cfg.get('phonemes', {})
    for a, b in say.items(): text = text.replace(a, b)
    marks = {}
    p = None
    if any(w in text for w in ph):                      # swap in the hand-written pronunciation of a name
        parts = re.split('(' + '|'.join(map(re.escape, ph)) + ')', text)
        p = ' '.join(ph[x] if x in ph else k.tokenizer.phonemize(x, 'en-us').strip() if re.search(r'\w', x) else x.strip() for x in parts if x.strip())
        p = re.sub(r'\s+([.,?!:])', r'\1', p)
    v = cfg['voice']
    a, sr = k.create(p or text, voice=v['name'], speed=v['speed'], lang='en-us', is_phonemes=bool(p))
    i = np.where(np.abs(a) > .006)[0]
    a = a[max(0, i[0] - int(.03 * sr)): i[-1] + int(.09 * sr)]
    n = int(.012 * sr); a[:n] *= np.linspace(0, 1, n); a[-n * 3:] *= np.linspace(1, 0, n * 3)
    return a, sr

def align(cfg, a, sr, text):
    """Word times for one sentence. The words come from the script, so nothing can be mis-transcribed."""
    from pocketsphinx import Decoder
    from scipy.signal import resample_poly
    x = resample_poly(a, 16000, sr); pcm = (np.clip(x / np.abs(x).max() * .8, -1, 1) * 32767).astype(np.int16)
    pad = np.zeros(3200, np.int16); pcm = np.concatenate([pad, pcm, pad]).tobytes()
    d = Decoder(samprate=16000, bestpath=False, loglevel='FATAL')
    for w, p in cfg.get('dictionary', {}).items():
        if d.lookup_word(w) is None: d.add_word(w, p, True)
    shown, spoken = text.split(), []                    # each shown word may be spoken as several
    for i, w in enumerate(shown):
        s = w
        for q, r in cfg.get('say', {}).items(): s = s.replace(q, r)
        for y in s.split():
            c = clean(y)
            if d.lookup_word(c) is None: raise SystemExit(f'"{c}" is not in the dictionary: add its sounds to "dictionary" in script.json')
            spoken.append((c, i))
    d.set_align_text(' '.join(w for w, _ in spoken)); d.start_utt(); d.process_raw(pcm, full_utt=True); d.end_utt()
    seg = [(s.word, s.start_frame / 100 - .2, (s.end_frame + 1) / 100 - .2) for s in d.seg() if not re.match(r'^[<\[(]', s.word)]
    assert len(seg) == len(spoken), (text, seg)
    out = [{'w': w, 't': None, 'e': None} for w in shown]
    for (_, i), (_, s, e) in zip(spoken, seg):
        if out[i]['t'] is None: out[i]['t'] = max(0, s)
        out[i]['e'] = min(e, len(a) / sr)
    return out

def build(cfg, out, models):
    """Writes voice.wav and timing.json. One call per sentence, cached."""
    out = Path(out); (out / 'voice').mkdir(parents=True, exist_ok=True)
    k = None; t = cfg.get('lead', .12); buf = []; lines = []
    for ln in cfg['lines']:
        sents = re.findall(r'[^.?!]+[.?!]+', ln['text']); words = []; start = t
        for j, s in enumerate(sents):
            s = s.strip(); key = hashlib.sha1(json.dumps([s, cfg['voice'], cfg.get('phonemes'), cfg.get('say'), cfg.get('dictionary'), 3]).encode()).hexdigest()[:14]
            f = out / 'voice' / key
            if not f.with_suffix('.json').exists():
                if k is None:
                    from kokoro_onnx import Kokoro
                    k = Kokoro(str(models / 'kokoro-v1.0.onnx'), str(models / 'voices-v1.0.bin'))
                a, sr = speak(cfg, s, k); sf.write(f.with_suffix('.wav'), a, sr); f.with_suffix('.json').write_text(json.dumps(align(cfg, a, sr, s)))
            a, sr = sf.read(f.with_suffix('.wav')); w = json.loads(f.with_suffix('.json').read_text())
            from scipy.signal import resample_poly
            words += [dict(x, t=round(x['t'] + t, 3), e=round(x['e'] + t, 3), s=j) for x in w]; buf.append((t, resample_poly(a, SR, sr)))
            t += len(a) / sr + (cfg.get('sentence_pause', .2) if j < len(sents) - 1 else 0)
        lines.append({'id': ln['id'], 't': round(start, 3), 'e': round(t, 3), 'words': words}); t += ln.get('pause', .35)
    dur = lines[-1]['e'] + cfg.get('tail', .8); dur = np.ceil(dur * 30) / 30
    v = np.zeros(int(round(dur * SR)))
    for s, a in buf:
        i = int(s * SR); a = a[:len(v) - i]; v[i:i + len(a)] += a
    sf.write(out / 'voice.wav', v, SR, subtype='FLOAT'); T = {'duration': float(dur), 'lines': lines}
    (out / 'timing.json').write_text(json.dumps(T, indent=1)); return T
