"""What sounds when, for Almost Every US State Had a Rude Nickname."""
import sys; from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[2]/'engine')); import sound as K
score=K.score(lambda at:[(0,'play'),(at('il')-.1,'chase'),(at('ne')-.1,'play'),(at('ct')-.1,'sneak'),(at('fl')-.1,'warm'),(at('in')-.1,'play'),(at('in2')-.1,'sneak'),(at('end')-.1,'play')])
def plan(k,at,end):
    P=lambda s,g=.05,p=0.,f=300: k.add(k.pop(f),s,g,p)
    for i,l in enumerate('mo il il2 ne ne2 ct ct2 fl fl2 in in2 end'.split()): k.add(k.whoosh(.36),at(l)-.24,.035,(-1)**i*.3)
    k.add(k.boing(),.1,.05); k.add(k.rise(.5,420,130),at('hook','called')-.2,.08); [P(at('hook','called')+.05+i*.06,.06,(-1)**i*.4,200+60*(i%4)) for i in range(8)]; k.add(k.sad(),at('mo')+.1,.06)
    [P(at('il')+.1+i*.21,.05,-.4,330+50*(i%2)) for i in range(5)]; k.add(k.pop(110),at('il','called')-.15,.17); k.add(k.boing(),at('il','called'),.06); k.add(k.chime((72,76,79)),at('il2'),.05)
    [P(at('ne')+.1+i*.2,.05,.4,300+50*(i%2)) for i in range(5)]; k.add(k.boing(),at('ne','nebraska',1)-.1,.06); k.add(k.horn(),at('ne','football')-.2,.06); [P(at('ne','football')+i*.28,.07,(-1)**i*.4,130) for i in range(6)]; [P(at('ne2','crunchy')+i*.12,.08,(-1)**i*.2,520-60*(i%3)) for i in range(5)]
    k.add(k.whoosh(.5),at('ct','salesmen')-.2,.06); [P(at('ct','salesmen')+.1+i*.07,.05,-.6+.1*i,360+30*i) for i in range(12)]; [P(at('ct2')+.11+i*.227,.1,.4,180) for i in range(6)]
    k.add(k.rise(1.1,180,520),at('fl')-.05,.06); [k.add(k.whoosh(.25,200,800),at('fl')+i*.385,.045,(-1)**i*.3) for i in range(8)]; [P(at('in')+.5+i*.22,.07,0,200) for i in range(4)]; k.add(k.chime(),at('in','indiana')-.1,.06); k.add(k.boing(),at('in',"nobody's")-.1,.07); k.add(k.sad(),at('in2'),.04); [P(at('end')+.1+i*.06,.05,-.5+.12*i,340+40*i) for i in range(9)]; k.add(k.pop(160),at('end','your')-.08,.1)
sfx=K.effects(plan)
