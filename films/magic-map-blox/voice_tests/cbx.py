"""Chatterbox (MIT) on CPU: say(text, reference, exaggeration, temperature, seed) -> 24 kHz audio. The reference only sets who is speaking."""
import numpy as np, onnxruntime as ort, soundfile as sf
from scipy.signal import resample_poly
from tokenizers import Tokenizer
SR, A, Z = 24000, 6561, 6562
class Voice:
    def __init__(s, d='cb', threads=4):
        o = ort.SessionOptions(); o.intra_op_num_threads = threads; S = lambda f: ort.InferenceSession(f'{d}/onnx/{f}.onnx', o, providers=['CPUExecutionProvider'])
        s.enc, s.emb, s.lm, s.dec = S('speech_encoder'), S('embed_tokens'), S('language_model_q4'), S('conditional_decoder'); s.tok = Tokenizer.from_file(f'{d}/tokenizer.json'); s.refs = {}
        s.kv = [i for i in s.lm.get_inputs() if i.name.startswith('past')]
    def ref(s, f):
        if f not in s.refs: a, r = sf.read(f); a = a if a.ndim == 1 else a.mean(1); a = resample_poly(a, SR, r) if r != SR else a; a = a[:SR * 10]; a = a / np.abs(a).max() * .9; s.refs[f] = s.enc.run(None, {'audio_values': a[None].astype(np.float32)})
        return s.refs[f]
    def say(s, text, ref, ex=.7, temp=.8, cfg=.4, seed=1, top=1000):
        R = np.random.default_rng(seed); ids = np.array([s.tok.encode(text).ids], np.int64); pos = np.where(ids >= A, 0, np.arange(ids.shape[1])[None] - 1); cond, prompt, xv, feat = s.ref(ref); E = lambda i, p: s.emb.run(None, {'input_ids': i, 'position_ids': p.astype(np.int64), 'exaggeration': np.array([ex], np.float32)})[0]
        e = E(ids, pos); u = e.copy(); u[:, ids[0] < A] = 0; B = 2 if cfg > 0 else 1; x = np.concatenate([np.concatenate((cond, q), 1) for q in (e, u)[:B]]); past = {k.name: np.zeros((B, k.shape[1], 0, k.shape[3]), np.float32) for k in s.kv}; n = x.shape[1]; out = []
        for i in range(top):
            r = s.lm.run(None, {'inputs_embeds': x, 'attention_mask': np.ones((B, n), np.int64), **past}); l = r[0][:, -1]; l = l[0] + cfg * (l[0] - l[1]) if B == 2 else l[0]
            for t in set(out): l[t] = l[t] * 1.2 if l[t] < 0 else l[t] / 1.2
            p = np.exp((l - l.max()) / temp); p /= p.sum(); p[p < .05 * p.max()] = 0; p /= p.sum(); t = int(R.choice(len(p), p=p))
            if t == Z: break
            out.append(t); past = dict(zip(past, r[1:])); n += 1; x = np.repeat(E(np.array([[t]]), np.array([[i + 1]])), B, 0)
        w = s.dec.run(None, {'speech_tokens': np.concatenate([prompt, np.array([out], np.int64)], 1), 'speaker_embeddings': xv, 'speaker_features': feat})[0]; return np.squeeze(w).astype(np.float32)
