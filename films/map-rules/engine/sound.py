"""Sound kit for every episode: the bouncy composer and soft effects. An episode's music.py only lists what happens when.
Nothing clicks or bangs, nothing is louder than the voice."""
import importlib.util, os
from pathlib import Path
import numpy as np
os.environ.setdefault('PART','p1')
s=importlib.util.spec_from_file_location('base',Path(__file__).resolve().parents[2]/'magic-map-blox/ep2/music.py'); B=importlib.util.module_from_spec(s); s.loader.exec_module(B)
F,filt,put,edges=B.F,B.filt,B.put,B.edges
def score(sections):   # sections(at) -> [(start, mood)], moods: chase play sneak warm
    def f(at,dur,SR):
        B.sections=lambda at,dur:sections(at); return B.score(at,dur+1,SR)[:int(round(dur*SR))]   # no fade: the last bar runs into the first
    return f
def effects(plan):   # plan(k, at, end) adds sounds with k.add(sound, second, loudness, side)
    def sfx(at,dur,SR):
        N=int(round(dur*SR)); R=np.random.default_rng(4); o=np.zeros((N,2)); X=lambda d:np.arange(int(d*SR))/SR
        def add(x,s,g,pan=0.): put(o[:,0],x,s*SR,g*np.sqrt((1-pan)/2)); put(o[:,1],x,s*SR,g*np.sqrt((1+pan)/2))
        def whoosh(d=.45,f0=500,f1=2600): n=R.normal(size=int(d*SR)); x=X(d); lo,hi=filt(n,f0,SR),filt(filt(n,f1,SR),f0,SR,'high'); k=np.linspace(0,1,len(x)); return (lo/lo.std()*(1-k)+hi/hi.std()*k)*edges(len(x),d*.55,d*.45,SR)*.3
        def stretch(d=.9,a=180,b=620): x=X(d); f=a*(b/a)**(x/d)*(1+.03*np.sin(2*np.pi*13*x)); p=2*np.pi*np.cumsum(f)/SR; return (np.sin(p)+.35*np.sin(2*p)+.15*np.sin(3*p))*edges(len(x),.06,.2,SR)*.5
        def pop(f=420): x=X(.16); return np.sin(2*np.pi*(f*x+3.6*f*x**2))*edges(len(x),.012,.12,SR)*.7
        def boing(): x=X(.6); return np.sin(2*np.pi*np.cumsum(260+180*np.exp(-x*4)*np.sin(2*np.pi*7*x))/SR)*np.exp(-x*4)*edges(len(x),.015,.3,SR)*.7
        def chime(ms=(72,76,79,84)):
            y=np.zeros(int(1.6*SR)); [put(y,np.sin(2*np.pi*F(m)*X(1.1))*np.exp(-X(1.1)*4)*edges(len(X(1.1)),.01,.4,SR),i*.08*SR,.4) for i,m in enumerate(ms)]; return y
        def horn(): x=X(.8); return filt(sum(np.sin(2*np.pi*f*x)+.4*np.sin(4*np.pi*f*x) for f in(174.6,220)),900,SR)*edges(len(x),.08,.25,SR)*.35
        def sad(): x=X(.7); return sum(np.sin(2*np.pi*np.cumsum(F(m)*(1-.09*x))/SR) for m in(60,55))*edges(len(x),.05,.4,SR)*.3
        def rumble(d=.8): x=X(d); n=filt(R.normal(size=len(x)),140,SR); return (n/n.std()*.5+np.sin(2*np.pi*(52*x+9*x**2))*.8)*edges(len(x),d*.35,d*.5,SR)*.55
        def rise(d=.5,a=190,b=560): return stretch(d,a,b)
        class K: pass
        k=K(); [setattr(k,n,v) for n,v in dict(add=add,whoosh=whoosh,stretch=stretch,pop=pop,boing=boing,chime=chime,horn=horn,sad=sad,rumble=rumble,rise=rise).items()]
        plan(k,at,lambda l,w=None:at(l,w,0,True)); return o
    return sfx
