import sys, numpy as np, soundfile as sf
from cbx import *
L=[("Okay. So. I erased one tiny border. One!",.8,.28),("And by morning? Two whole countries were GONE!",1.1,.45),("See, I own a magic map. Whatever I change on it... happens in the real world!",.85,.35),("So I have one rule. Never, ever, touch the borders!",.9,.4),("But come on! How do you say no to a hungry cat?",1.1,.3)]
v=Voice(threads=2)
def trim(w):
    e=np.convolve(np.abs(w),np.ones(480)/480,'same'); k=np.where(e>.012)[0]; w=w[max(0,k[0]-480):k[-1]+1200]; f=240; w[:f]*=np.linspace(0,1,f); w[-1200:]*=np.linspace(1,0,1200); return w/np.sqrt((w**2).mean())*.09
for r in sys.argv[1:]:
    f='cb/default_voice.wav' if r=='default' else f'r_{r}.wav'; o=[]
    for i,(t,x,p) in enumerate(L):
        w=None
        for s in (1,2,3):
            w=v.say(t,f,ex=x,cfg=.35,seed=s*10+i,top=260); d=len(w)/SR
            if d<len(t)*.105+.8: break
        o+=[trim(w),np.zeros(int(p*SR),np.float32)]
    w=np.concatenate(o); sf.write(f'c_{r}.wav',w/np.abs(w).max()*.9,SR); print(r,round(len(w)/SR,1),flush=True)
