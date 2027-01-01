"""What sounds when, for What If Every US State Took Its Invention Back?"""
import sys; from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[2]/'engine')); import sound as K
score=K.score(lambda at:[(0,'play'),(at('me')-.1,'sneak'),(at('mn')-.1,'chase'),(at('tn')-.1,'warm'),(at('id')-.1,'play'),(at('ny')-.1,'sneak'),(at('end')-.1,'chase')])
def plan(k,at,end):
    P=lambda s,g=.05,p=0.,f=300: k.add(k.pop(f),s,g,p)
    for i,l in enumerate('nv me me2 mn mn2 tn tn2 id id2 ny ny2 end'.split()): k.add(k.whoosh(.36),at(l)-.24,.035,(-1)**i*.3)
    k.add(k.pop(300),.05,.13); k.add(k.boing(),.1,.06); k.add(k.rise(.4,200,600),at('hook','nevada')-.15,.06); [P(at('nv')+i*.11,.05,(-1)**i*.4,260+40*(i%4)) for i in range(9)]
    [P(at('me')+.05+i*.07,.035,(-1)**i*.5,700+80*(i%2)) for i in range(16)]; k.add(k.pop(160),at('me','maine')-.12,.12); k.add(k.chime(),at('me','fifteen-year-old')-.1,.05); k.add(k.boing(),at('me2'),.04)
    k.add(k.whoosh(1.2,300,1200),at('mn'),.05); k.add(k.rise(.5,700,200),at('mn','right')-.1,.07); k.add(k.pop(100),at('mn','right')+.1,.15); k.add(k.whoosh(.7,400,2200),at('mn','right')+.1,.08); [P(at('mn2')+i*.13,.05,-.5,420+50*(i%4)) for i in range(8)]
    k.add(k.chime((76,79,84,88)),at('tn'),.06); k.add(k.pop(150),at('tn','dentist')-.12,.13); k.add(k.rise(.5,500,760),at('tn2')+.05,.04); k.add(k.rise(.35,800,120),at('id','tv')-.1,.08); k.add(k.pop(90),at('id','tv')+.05,.16); k.add(k.chime(),at('id','dreamed')-.08,.06); k.add(k.pop(260),at('id2')+.05,.1)
    k.add(k.rumble(1.),at('ny','toilet')-.2,.1); [P(at('ny','toilet')-.15+i*.06,.06,-.4+.1*i,180+30*i) for i in range(9)]; k.add(k.chime((60,63,67)),at('ny2'),.05); [P(at('end')+i*.12,.06,(-1)**i*.5,240+50*(i%4)) for i in range(12)]; [P(at('end','so')+i*.06,.05,-.5+.14*i,340+40*i) for i in range(8)]; k.add(k.pop(160),at('end','your')-.08,.1)
sfx=K.effects(plan)
