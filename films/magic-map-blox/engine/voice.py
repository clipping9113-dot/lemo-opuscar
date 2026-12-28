"""Fable's approved voice (A): Chatterbox Turbo, guide voice_tests/r4_low.wav, temp .8. Several takes per line, cached.
voice.py <takes> <part:line> ...   (or "all" / "p2")"""
import sys,json,hashlib,time,torch,numpy as np,soundfile as sf
from pathlib import Path
from chatterbox.tts_turbo import ChatterboxTurboTTS
R=Path(__file__).resolve().parent.parent; cfg=json.loads((R/__import__('os').environ.get('SCRIPT','ep2/script.json')).read_text()); C=R/'build/voice'; C.mkdir(parents=True,exist_ok=True)
n=int(sys.argv[1]); want=sys.argv[2:]; torch.set_num_threads(2)
jobs=[(p['id'],l) for p in cfg['parts'] for l in p['lines'] if 'all' in want or p['id'] in want or f"{p['id']}:{l['id']}" in want]
m=ChatterboxTurboTTS.from_local(sys.argv[0] and str(Path('/tmp/claude-0/s/642733002272/scratchpad/voices/turbo')),'cpu'); f=m.norm_loudness; m.norm_loudness=lambda *a,**k:np.asarray(f(*a,**k),np.float32); m.prepare_conditionals(str(R/'voice_tests/r4_low.wav'))
for p,l in jobs:
    h=hashlib.sha1(l['text'].encode()).hexdigest()[:8]
    for s in range(1,n+1):
        o=C/f'{p}_{l["id"]}_{h}_{s}.wav'
        if o.exists(): continue
        t=time.time(); torch.manual_seed(s); w=m.generate(l['text'],temperature=.8).numpy()[0]; sf.write(o.with_suffix('.tmp.wav'),w,m.sr); o.with_suffix('.tmp.wav').rename(o); print('DONE',o.name,round(len(w)/m.sr,1),round(time.time()-t),flush=True)
print('ALLDONE',flush=True)
