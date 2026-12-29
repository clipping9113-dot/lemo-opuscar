"""Many voices, one model load. voice.py ep/x.json <takes> <worker> <workers>   (cached per line)"""
import os,sys,json,hashlib,time,torch,numpy as np,soundfile as sf
from pathlib import Path
R=Path(__file__).resolve().parent.parent; cfg=json.loads(Path(sys.argv[1]).read_text()); n,me,of=map(int,sys.argv[2:5]); torch.set_num_threads(4//of)
C=R/'build/voice'; T=R.parent/'magic-map-blox/voice_tests'
key=lambda l:f"{cfg['id']}_{l['id']}_{hashlib.sha1((l['who']+l['text']).encode()).hexdigest()[:8]}"
kept=lambda l:(p:=R/'build'/cfg['id']/f"pick_{l['id']}").exists() and p.read_text().rsplit('_',1)[0].endswith(key(l))   # a line whose take is already chosen
jobs=[(l,s) for l in sorted((l for l in cfg['lines'] if not kept(l)),key=lambda l:l['who']) for s in range(1,n+1)][me::of]
jobs=[(l,s) for l,s in jobs if not (C/f"{key(l)}_{s}.wav").exists()]
if not jobs: print('ALLDONE'); sys.exit()   # nothing to record: don't load the model (4 GB)
from chatterbox.tts_turbo import ChatterboxTurboTTS
m=ChatterboxTurboTTS.from_local(Path(os.environ.get('VOICES',R/'build/models'))/'turbo','cpu'); f=m.norm_loudness; m.norm_loudness=lambda *a,**k:np.asarray(f(*a,**k),np.float32); last=None
for l,s in jobs:
    h=hashlib.sha1((l['who']+l['text']).encode()).hexdigest()[:8]; o=C/f"{cfg['id']}_{l['id']}_{h}_{s}.wav"
    if o.exists(): continue
    if last!=l['who']: m.prepare_conditionals(str(T/cfg['cast'][l['who']]['guide'])); last=l['who']
    t=time.time(); torch.manual_seed(s); w=m.generate(l['text'],temperature=.8).numpy()[0]; sf.write(o,w,m.sr); print(o.name,round(len(w)/m.sr,1),round(time.time()-t),flush=True)
print('ALLDONE',flush=True)
