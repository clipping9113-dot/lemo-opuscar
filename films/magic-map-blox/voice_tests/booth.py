"""Chatterbox Turbo (user's repo) on CPU: whole-script takes. booth.py <tag> <reference.wav> <temp> <script no.> <seed>..."""
import sys,time,torch,torchaudio,numpy as np,soundfile as sf
from chatterbox.tts_turbo import ChatterboxTurboTTS
S={'a':"Okay. So... I erased one tiny border. One! And by morning? Two whole countries were gone! See, I own a magic map. Whatever I change on it, happens in the real world. So I have one rule. Never, ever, touch the borders! But come on! How do you say no to a hungry cat?",
'b':"[sigh] Okay. So, I erased one tiny border. One! And by morning? [gasp] Two whole countries were gone! See, I own a magic map. Whatever I change on it, happens in the real world. So I have one rule. Never, ever, touch the borders! [chuckle] But come on! How do you say no to a hungry cat?",
'c':"[clear throat] Okay, so... I erased one tiny border. One! And by morning? Two whole countries were gone! [laugh] See, I own a magic map. Whatever I change on it, happens in the real world. So I have one rule. Never, ever, touch the borders! [sigh] But come on. How do you say no to a hungry cat?"}
if __name__=='__main__':
    torch.set_num_threads(2); tag,ref,temp,sc=sys.argv[1:5]; t=time.time(); m=ChatterboxTurboTTS.from_local('turbo','cpu'); n=m.norm_loudness; m.norm_loudness=lambda *a,**k: np.asarray(n(*a,**k),np.float32); m.prepare_conditionals(ref); print('ready',round(time.time()-t),flush=True)
    for s in sys.argv[5:]:
        t=time.time(); torch.manual_seed(int(s)); w=m.generate(S[sc],temperature=float(temp)).numpy()[0]; sf.write(f'tk/{tag}_{sc}_{s}.wav',w,m.sr); print(tag,sc,s,round(len(w)/m.sr,1),'took',round(time.time()-t),flush=True)
