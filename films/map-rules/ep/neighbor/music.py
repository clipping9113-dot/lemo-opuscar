"""What sounds when, for I Let Every US State Pick a New Neighbor."""
import sys; from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[2]/'engine')); import sound as K
score=K.score(lambda at:[(0,'chase'),(at('hi')-.1,'play'),(at('me')-.1,'sneak'),(at('fl')-.1,'chase'),(at('tn')-.1,'play'),(at('az')-.1,'chase'),(at('nd')-.1,'sneak'),(at('ak')-.1,'chase'),(at('like')-.1,'play'),(at('why')-.15,'warm'),(at('done')-.15,'chase'),(at('ks')-.1,'sneak'),(at('end','okay'),'chase')])
def plan(k,at,end):
    for i,l in enumerate('hi me me2 nh fl fl2 tn tn2 sea az az2 mn nd nd2 sd ak ri like why knife deal mi done ks end'.split()): k.add(k.whoosh(.36),at(l)-.24,.045,(-1)**i*.3)
    k.add(k.whoosh(1.2),.1,.07); [k.add(k.pop(300+25*i),.5+.11*i,.035,-.5+.1*i) for i in range(10)]; k.add(k.boing(),at('hi')-.05,.07); k.add(k.pop(460),at('me','one')-.05,.07); k.add(k.sad(),end('me2')-.2,.06); k.add(k.boing(),at('nh')-.05,.06)
    k.add(k.stretch(1,240,520),at('fl')+.1,.06); k.add(k.rumble(.6),at('fl')+1.05,.08); [k.add(k.pop(300+45*(i%4)),at('fl2')+.4+i*.13,.05,-.4+.1*i) for i in range(9)]
    [k.add(k.pop(320+28*i),at('tn','eight')-.15+i*.07,.045,-.35+.1*i) for i in range(8)]; k.add(k.horn(),at('tn2')+.1,.06); k.add(k.stretch(1.6,520,200),at('sea')+.3,.06); k.add(k.stretch(1.1,220,560),at('az','moved')-.05,.06); k.add(k.rumble(.6),at('az','moved')+1.05,.08); k.add(k.chime((88,91,95)),at('az2')-.05,.05); k.add(k.boing(),at('mn')-.05,.05); k.add(k.rumble(.6),at('nd','broke')-.03,.08); k.add(k.sad(),end('nd')-.1,.07); k.add(k.sad(),end('sd')-.15,.06)
    k.add(k.rise(1.3,150,520),at('ak')+.1,.07); k.add(k.rumble(1),at('ak')+1.35,.1); k.add(k.boing(),at('ri')-.05,.07); k.add(k.horn(),at('like')+.1,.07); k.add(k.horn(),at('like','back')-.05,.05)
    k.add(k.pop(420),at('why','eighteen')-.05,.06); k.add(k.rumble(1),at('why','troops')-.05,.08); k.add(k.pop(560),at('why','toledo')-.05,.07); k.add(k.chime((84,88)),at('knife','tiny')-.05,.06); k.add(k.rise(.6,180,560),at('deal','michigan')-.05,.06); k.add(k.chime((72,76,79)),at('deal','giant')-.05,.07); k.add(k.chime((76,81)),at('mi')-.02,.05)
    k.add(k.chime(),at('done')-.05,.1); k.add(k.sad(),end('ks')-.1,.08); k.add(k.boing(),at('end')-.05,.06); k.add(k.whoosh(1),at('end','okay')-.05,.07)
sfx=K.effects(plan)
