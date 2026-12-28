import sys,time,torch,numpy as np,soundfile as sf
from chatterbox.tts_turbo import ChatterboxTurboTTS
P={'plain':"Okay, so... I erased one tiny border. And by morning? Two whole countries were gone!",
'gasp':"Okay, so I erased one tiny border. And by morning? [gasp] Two whole countries were gone!",
'laugh':"Okay, so I erased one tiny border. [chuckle] And by morning? Two whole countries were gone!",
'sigh':"[sigh] Okay. So, I erased one tiny border. And by morning? Two whole countries were gone."}
torch.set_num_threads(2); m=ChatterboxTurboTTS.from_local('turbo','cpu'); n=m.norm_loudness; m.norm_loudness=lambda *a,**k:np.asarray(n(*a,**k),np.float32)
B=m.conds
for job in sys.argv[1:]:
    tag,ref,p,T=job.split(','); (m.prepare_conditionals(ref) if ref!="builtin" else setattr(m,"conds",B))
    for s in range(1,4):
        t=time.time(); torch.manual_seed(s); w=m.generate(P[p],temperature=float(T)).numpy()[0]; sf.write(f'tk/s{tag}_{p}_{s}.wav',w,m.sr); print('DONE',tag,p,s,round(len(w)/m.sr,1),round(time.time()-t,1),flush=True)
