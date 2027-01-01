"""What sounds when, for Every US State Has Its Own Monster."""
import sys; from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[2]/'engine')); import sound as K
score=K.score(lambda at:[(0,'play'),(at('wv')-.1,'sneak'),(at('nj')-.1,'chase'),(at('wa')-.1,'play'),(at('wi')-.1,'chase'),(at('wi2')-.1,'sneak'),(at('end')-.1,'play')])
def plan(k,at,end):
    P=lambda s,g=.05,p=0.,f=300: k.add(k.pop(f),s,g,p)
    for i,l in enumerate('oh wv wv2 nj nj2 wa wy wy2 wi wi2 end'.split()): k.add(k.whoosh(.36),at(l)-.24,.035,(-1)**i*.3)
    k.add(k.pop(120),.05,.15); k.add(k.boing(),.1,.05); k.add(k.boing(),at('hook','stands')-.1,.07); k.add(k.chime((72,76,79)),at('oh')+.1,.05)
    [k.add(k.whoosh(.3,200,700),at('wv')+.15+i*.66,.05,(-1)**i*.3) for i in range(3)]; k.add(k.pop(140),at('wv','statue')-.5,.15); k.add(k.chime((79,83,86,91)),at('wv','statue')-.15,.07); k.add(k.chime((91,95,98)),at('wv2')+.1,.05)
    k.add(k.rise(.6,120,300),at('nj')-.05,.07); k.add(k.rumble(.9),at('nj','schools')-.6,.1); [P(at('nj','schools')-.5+i*.1,.05,(-1)**i*.6,240+40*(i%4)) for i in range(9)]; k.add(k.pop(110),at('nj','closed')-.12,.15); k.add(k.chime(),at('nj2')-.05,.06)
    [P(at('wa')+i*.2,.05,(-1)**i*.5,200+30*(i%3)) for i in range(5)]; k.add(k.pop(130),at('wa','crime')-.7,.13); k.add(k.boing(),at('wa','bigfoot'),.05); [P(at('wy')+i*.29,.06,-.3,260+40*(i%2)) for i in range(4)]; k.add(k.pop(220),at('wy','license')-.12,.1); k.add(k.pop(110),at('wy','june')-.12,.17); k.add(k.sad(),at('wy2')-.05,.05)
    k.add(k.horn(),at('wi')-.05,.05); k.add(k.pop(120),at('wi','hodag')-.1,.15); [P(at('wi','real')+i*.15,.06,-.6+.3*i,180+30*i) for i in range(3)]; k.add(k.boing(),at('wi2')-.02,.08); k.add(k.boing(),at('wi2')+.5,.05); [P(at('end')+.1+i*.06,.05,-.5+.14*i,340+40*i) for i in range(8)]; k.add(k.pop(160),at('end','your')-.08,.1)
sfx=K.effects(plan)
