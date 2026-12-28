"""Bouncy score from the shared composer, plus soft effects on the action. Nothing clicks, nothing is louder than the voice."""
import importlib.util, os
from pathlib import Path
import numpy as np
os.environ.setdefault('PART','p1')
s=importlib.util.spec_from_file_location('base',Path(__file__).resolve().parents[3]/'magic-map-blox/ep2/music.py'); B=importlib.util.module_from_spec(s); s.loader.exec_module(B)
F,filt,put,edges=B.F,B.filt,B.put,B.edges
B.sections=lambda at,dur:[(0,'chase'),(at('count')-.1,'play'),(at('ne')-.05,'sneak'),(at('pull')-.1,'chase'),(at('nv')-.1,'play'),(at('nh')-.05,'sneak'),(at('mi0')-.1,'play'),(at('arms')-.1,'chase'),(at('like')-.1,'play'),(at('idq')-.1,'play'),(at('why')-.15,'warm'),(at('pa')-.1,'play'),(at('done')-.15,'warm'),(at('where')-.25,'sneak'),(at('end','fix')-.1,'chase')]
def score(at,dur,SR):   # no fade at the end: the last bar runs straight into the first
    return B.score(at,dur+1,SR)[:int(round(dur*SR))]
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
    e=lambda l,w=None:at(l,w,0,True); C=['count','ne','pull','tx','more','nv','ca','vt','nh','mi0','mi','mi2','arms','like','idq','id','idfact','why','penn','pa','where','end']
    for i,c in enumerate(C): add(whoosh(.36),at(c)-.24,.05,(-1)**i*.3)
    add(stretch(1.2),.05,.07); [add(pop(300+i*26),at('count')+.2+i*.09,.05,-.6+i*.15) for i in range(9)]; add(sad(),e('count')-.1,.07)
    [add(pop(420+80*i),at('ne','cross')+.16*i,.06) for i in range(3)]; add(pop(300),at('pull','pulled')-.05,.08); add(stretch(max(.6,e('pull')-at('pull','straight')),170,700),at('pull','straight'),.07); add(chime((76,81)),e('pull')-.05,.07); add(boing(),at('tx')-.05,.08)
    [add(stretch(.5,200+40*i,520+60*i),at('more',w)-.02,.06,(-.5,.5,-.3,.3)[i]) for i,w in enumerate(('kansas','oklahoma','colorado','dakotas'))]; add(stretch(.6,240,640),at('nv','right'),.07); add(pop(520),at('ca','parking')-.02,.07); add(stretch(.5,280,760),at('vt','cut'),.07); add(sad(),e('nh')-.05,.08); add(pop(620),at('nh','thirteen')-.02,.06)
    [add(stretch(.45,190+22*i,560+30*i),at('arms')+.2+.22*i,.045,-.5+.2*i) for i in range(6)]; add(pop(560),at('mi','three')-.02,.06); add(boing(),at('mi2','lakes')-.05,.08); [add(pop(420+70*i),at('mi2','lakes')+.12*i,.05) for i in range(3)]; add(boing(),at('like','fighting')-.05,.07); add(chime((67,72,76)),at('why')-.05,.06); add(pop(360),at('penn','seventeen')-.02,.06); add(chime((74,79,83)),at('penn','triangle')-.02,.09); add(horn(),at('penn','port')-.02,.06); add(chime((84,88,91)),at('pa','hundred')-.02,.06)
    add(horn(),at('idfact')-.12,.09); add(pop(480),at('idfact','four')-.02,.06); add(chime(),at('done')-.05,.1); add(chime((79,84,88)),e('done')-.1,.08); add(sad(),e('where')-.02,.1); add(stretch(.6,170,520),at('end','fix'),.08)
    return o
