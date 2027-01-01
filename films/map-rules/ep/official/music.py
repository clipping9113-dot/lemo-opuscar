"""What sounds when, for Every US State Made Something Weird Official."""
import sys; from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[2]/'engine')); import sound as K
score=K.score(lambda at:[(0,'play'),(at('md')-.1,'chase'),(at('ky')-.1,'play'),(at('wi')-.1,'chase'),(at('nm')-.1,'sneak'),(at('nm3')-.1,'warm'),(at('or')-.1,'sneak'),(at('or2')-.1,'chase'),(at('end')-.1,'play')])
def plan(k,at,end):
    P=lambda s,g=.05,p=0.,f=300: k.add(k.pop(f),s,g,p)
    for i,l in enumerate('ok ut md ky wi nm nm2 ans nm3 or or2 end'.split()): k.add(k.whoosh(.36),at(l)-.24,.035,(-1)**i*.3)
    k.add(k.pop(120),.2,.15); k.add(k.boing(),.24,.05); P(at('hook','vegetable')-.05,.08,-.5,260); P(at('hook','vegetable')+.07,.08,.5,300); k.add(k.chime(),at('ok','voted')-.15,.05)
    k.add(k.boing(),at('ut','jell-o')-.08,.08); k.add(k.boing(),at('ut','jell-o')+.35,.05)
    [P(at('md')+i*.14,.055,(-1)**i*.3,150+30*(i%3)) for i in range(int((end('md2')-at('md'))/.14))]; k.add(k.horn(),at('md')+.1,.045); k.add(k.rise(.5,200,600),at('md2')-.05,.06); k.add(k.pop(100),end('md2')-.06,.18); k.add(k.rumble(.9),end('md2')-.06,.12); [P(end('md2')+.05+i*.06,.06,(-1)**i*.5,220+50*(i%5)) for i in range(10)]
    k.add(k.rise(.45,180,420),at('ky','but')-.1,.06); k.add(k.chime((84,88,91)),at('ky','silverware'),.06); P(at('ky2')+.3,.08,.3,360); [P(at('wi')+i*.33,.06,(-1)**i*.4,200+60*(i%2)) for i in range(int((end('wi')-at('wi'))/.33))]
    k.add(k.chime((72,76,81)),at('nm','official')-.1,.05); P(at('nm2','red')-.1,.09,-.5,330); P(at('nm2','green')-.1,.09,.5,420); k.add(k.pop(200),at('ans',"there's")-.1,.1); k.add(k.chime((79,83,86,91)),at('nm3')-.05,.07); k.add(k.chime((91,95,98)),at('nm3')+.3,.04)
    [P(at('or','alive')+i*.09,.05,0,380+40*(i%2)) for i in range(5)]; k.add(k.pop(240),at('or','germ')-.1,.13); k.add(k.boing(),at('or','germ')-.05,.06); [P(at('or2')+i*.1,.05,(-1)**i*.7,180+30*(i%4)) for i in range(7)]; k.add(k.chime(),at('or2','bread')-.12,.06); [P(at('end')+.1+i*.05,.05,-.5+.14*i,340+40*i) for i in range(8)]; k.add(k.pop(160),at('end','your')-.08,.1)
sfx=K.effects(plan)
