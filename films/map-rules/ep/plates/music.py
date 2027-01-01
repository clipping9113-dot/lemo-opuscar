"""What sounds when, for Every US State's License Plate Has a Secret."""
import sys; from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[2]/'engine')); import sound as K
score=K.score(lambda at:[(0,'play'),(at('il2')-.1,'sneak'),(at('ma')-.1,'play'),(at('ma2')-.1,'chase'),(at('id')-.1,'warm'),(at('nh')-.1,'play'),(at('nh','guess')-.1,'sneak'),(at('de')-.1,'play'),(at('de','six')-.1,'chase'),(at('end')-.1,'play')])
def plan(k,at,end):
    P=lambda s,g=.05,p=0.,f=300: k.add(k.pop(f),s,g,p)
    for i,l in enumerate('il il2 ma ma2 ma3 id id2 nh nh2 de de2 end'.split()): k.add(k.whoosh(.36),at(l)-.24,.035,(-1)**i*.3)
    k.add(k.pop(120),.05,.15); k.add(k.boing(),.1,.05); [P(at('hook','pigs')-.05+i*.13,.09,(-1)**i*.2,420-50*(i%3)) for i in range(7)]; k.add(k.horn(),at('il')-.02,.05); [P(at('il')+.2+i*.16,.05,-.5,400) for i in range(6)]
    k.add(k.sad(),at('il2'),.05); [P(at('il2','so')-.1+i*.07,.045,-.5,500+60*(i%4)) for i in range(20)]; [k.add(k.pop(110),at('il2','so')+.2+i*.909,.14) for i in range(2)]
    k.add(k.chime(),at('ma')+.05,.05); k.add(k.sad(),at('ma','but')-.05,.06); k.add(k.pop(120),at('ma','fishermen')-.1,.14); k.add(k.rise(.6,500,250),at('ma2')+.1,.05); k.add(k.whoosh(.5),at('ma3','turned')-.1,.07); k.add(k.chime((76,79,84)),at('ma3','turned')+.25,.06)
    k.add(k.pop(100),at('id','giant')-.1,.17); k.add(k.boing(),at('id','giant')-.05,.06); k.add(k.chime((72,76,79,84,88)),at('id2')-.02,.06); k.add(k.horn(),at('nh','live')-.08,.05); [P(at('nh','guess')-.1+i*.31,.09,(-1)**i*.4,170) for i in range(5)]; k.add(k.pop(85),at('nh','prisoners')+.02,.18); k.add(k.rumble(.6),at('nh','prisoners'),.08); k.add(k.sad(),at('nh2'),.04)
    k.add(k.pop(150),at('de','six')-.05,.15); [k.add(k.chime((84+i,88+i,91+i)),at('de','six')+i*.35,.05,(-1)**i*.4) for i in range(5)]; k.add(k.chime((91,95,98)),at('de2')+.1,.05); [P(at('end')+.1+i*.05,.05,-.5+.12*i,340+40*i) for i in range(10)]; k.add(k.pop(160),at('end','your')-.08,.1)
sfx=K.effects(plan)
