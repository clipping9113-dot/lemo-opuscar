"""What sounds when, for I Moved Every US State to Its State Bird."""
import sys; from pathlib import Path
import numpy as np
sys.path.insert(0,str(Path(__file__).resolve().parents[2]/'engine')); import sound as K
score=K.score(lambda at:[(0,'chase'),(at('oh')-.1,'play'),(at('card')-.1,'chase'),(at('ri')-.1,'play'),(at('nm')-.1,'chase'),(at('la')-.1,'play'),(at('fl')-.1,'sneak'),(at('fl2')-.1,'play'),(at('like')-.1,'chase'),(at('why')-.15,'warm'),(at('ut')-.1,'play'),(at('cold','then')-.15,'sneak'),(at('loon')-.1,'play'),(at('end')-.1,'chase')])
def plan(k,at,end):
    SR=48000
    def tweet(s,g=.035,p=0.,n=2,f=2300):   # a soft little bird
        for i in range(n):
            x=np.arange(int(.09*SR))/SR; k.add(np.sin(2*np.pi*(f*x+2600*x**2*(1 if i%2 else -1)))*np.sin(np.pi*x/.09)**2,s+i*.12,g,p)
    def flap(s,g=.045,p=0.): k.add(k.whoosh(.18,250,900),s,g,p)
    P=lambda s,g=.05,p=0.,f=300: k.add(k.pop(f),s,g,p)
    for i,l in enumerate('oh wv card ri ri2 de nm nm2 la la2 fl fl2 like why ut1 ut2 ut cold mn loon fl3 end'.split()): k.add(k.whoosh(.36),at(l)-.24,.04,(-1)**i*.3)
    k.add(k.rumble(.8),.25,.12); k.add(k.boing(),.28,.06); [tweet(.5+i*.42,.03,(-1)**i*.5) for i in range(5)]; k.add(k.pop(520),at('hook','seven')-.1,.07)
    [P(at('oh')+.1+i*.385,.05,.2,240) for i in range(4)]; k.add(k.rise(.4,200,520),at('wv')-.05,.06); k.add(k.stretch(.5,700,300),at('wv','worm'),.05,-.5)
    [P(at('card')+.05+i*.1,.05,-.5+.16*i,320+40*i) for i in range(7)]; k.add(k.boing(),at('card','most')-.15,.05)
    k.add(k.stretch(.45,260,420),at('ri','so')+.05,.05); [k.add(k.pop(260),at('ri','so')+.9+.22*i,.06) for i in range(2)]; [tweet(at('ri')+.4+i*.6,.022,.4,3,1300) for i in range(3)]; k.add(k.chime((76,79,84)),at('ri2')-.02,.05); k.add(k.pop(420),at('de')+.02,.06)
    k.add(k.whoosh(1.4,400,2400),at('nm')+.1,.08); [P(at('nm2')+i*.09,.022,0,200+20*(i%2)) for i in range(17)]; k.add(k.boing(),at('la','moved')+.4,.07); k.add(k.stretch(.5,300,640),at('la','moved')-.05,.05)
    [P(at('la2')+.3+i*.5,.04,(-1)**i*.4,210) for i in range(5)]; k.add(k.whoosh(.3),at('fl','trade')-.15,.06); k.add(k.pop(520),at('fl','flamingo')-.1,.07); k.add(k.chime((79,83,86)),at('fl2','pink')-.05,.05)
    [tweet(at('like')+.2+i*.3,.028,(-1)**i*.6,2,2000+130*i) for i in range(7)]; k.add(k.rumble(.6),at('like','tiny')-.1,.06)
    k.add(k.whoosh(.5),at('why','bird')-.1,.06); k.add(k.pop(430),at('why','ocean')-.12,.07)
    [P(at('ut1')+.6+i*.16,.022,(-1)**i*.5,500+40*(i%4)) for i in range(20)]; f=at('ut1','flock')-.5; k.add(k.rise(1.2,160,520),f,.05); [flap(f+.2+i*.19,.05,(-1)**i*.5) for i in range(14)]; [P(f+1+i*.15,.03,(-1)**i*.4,350) for i in range(9)]
    k.add(k.rumble(.7),at('ut2')+.1,.09); k.add(k.chime(),at('ut2','monument')-.1,.07); k.add(k.pop(420),at('ut')+.05,.06)
    c=at('cold','then')-.1; k.add(k.whoosh(1.3,250,1200),c,.08); k.add(k.sad(),at('cold','cold')-.05,.05)
    [flap(at('mn')+i*.59,.07) for i in range(int((end('loon')-at('mn'))/.59))]; k.add(k.pop(520),at('loon','as')-.05,.06); k.add(k.rumble(.5),at('fl3')-.02,.09); k.add(k.boing(),at('fl3')+.02,.05)
    k.add(k.rise(.6,200,600),at('end','nests')-.1,.07); k.add(k.whoosh(.6),at('end','nests')-.05,.07)
sfx=K.effects(plan)
