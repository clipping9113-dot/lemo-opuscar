"""What sounds when, for I Gave Every US State a Mountain."""
import sys; from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[2]/'engine')); import sound as K
score=K.score(lambda at:[(0,'chase'),(at('co')-.1,'play'),(at('fl')-.1,'sneak'),(at('push')-.1,'chase'),(at('ks')-.1,'play'),(at('more')-.1,'chase'),(at('de')-.1,'play'),(at('low')-.1,'sneak'),(at('why')-.15,'warm'),(at('done')-.15,'chase'),(at('ak')-.1,'play'),(at('dirt')-.15,'sneak'),(at('end','ohio')+.3,'chase')])
def plan(k,at,end):
    for i,l in enumerate('co fl fl2 push fl3 ks ks2 more la de de2 tx ok like low co2 why va done ak dirt end'.split()): k.add(k.whoosh(.36),at(l)-.24,.045,(-1)**i*.3)
    k.add(k.rumble(1.1),.05,.09); k.add(k.rise(.9,150,520),.1,.06); k.add(k.boing(),at('co')-.05,.07); k.add(k.pop(380),at('fl','three'),.06); k.add(k.sad(),end('fl')-.1,.07); k.add(k.pop(520),at('fl2','hotels')-.05,.07)
    k.add(k.rumble(1),at('push','pushed')-.05,.09); k.add(k.rise(.6,170,680),at('push','mountain')-.1,.08); k.add(k.chime((84,88,91,96)),at('push','snow')-.05,.07); k.add(k.pop(560),at('ks','mount')-.05,.07); k.add(k.sad(),end('ks')-.15,.07); k.add(k.chime((72,76)),at('ks2'),.05)
    for i,w in enumerate(('kansas','iowa','illinois','louisiana')): k.add(k.rise(.45,170+40*i,520+70*i),at('more',w)-.05,.07,(-.3,0,.3,.1)[i]); k.add(k.rumble(.5),at('more',w)-.05,.05)
    k.add(k.stretch(1,620,240),at('la')+.1,.05); k.add(k.rumble(.9),at('de','wide')-.35,.1); k.add(k.boing(),at('de2')-.05,.06); [k.add(k.pop(420+30*i),at('like','giant')+.05*i,.035,-.5+.09*i) for i in range(12)]
    k.add(k.stretch(.5,520,240),at('tx','took')-.05,.07); k.add(k.rumble(.8),at('tx','took')+.35,.09); k.add(k.boing(),at('ok')-.05,.06)
    k.add(k.rise(.7,160,460),at('low','its')-.05,.07); k.add(k.pop(420),at('low','eighteen')-.05,.07); k.add(k.chime((67,74)),at('co2')-.05,.06); [k.add(k.pop(260+20*i),at('why','huge')-.05+.08*i,.045) for i in range(8)]; k.add(k.rise(.6,180,520),at('why','covered')-.05,.06); k.add(k.chime((74,79,83)),at('why','mount')-.05,.08); k.add(k.chime((76,81)),at('va')-.02,.05)
    k.add(k.chime(),at('done')-.05,.1); k.add(k.horn(),at('ak')-.1,.07); k.add(k.sad(),end('dirt')-.05,.08); k.add(k.boing(),at('end','ohio')-.05,.08); k.add(k.rumble(.6),end('end')+.05,.06)
sfx=K.effects(plan)
