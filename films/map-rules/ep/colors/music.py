"""What sounds when, for I Let Every US State Pick Its Own Color."""
import sys; from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[2]/'engine')); import sound as K
score=K.score(lambda at:[(0,'chase'),(at('mi')-.1,'play'),(at('rule')-.1,'sneak'),(at('co')-.1,'play'),(at('ny')-.1,'sneak'),(at('nj')-.1,'play'),(at('hi')-.1,'chase'),(at('ak')-.1,'sneak'),(at('tx')-.1,'chase'),(at('why')-.15,'warm'),(at('mi2')-.1,'play'),(at('nv')-.1,'sneak'),(at('math')-.1,'warm'),(at('nv3')-.1,'play'),(at('four')-.1,'chase'),(at('tn')-.1,'sneak'),(at('tn3')-.1,'play'),(at('end')-.1,'chase')])
def plan(k,at,end):
    P=lambda s,g=.05,p=0.,f=300: k.add(k.pop(f),s,g,p)
    for i,l in enumerate('mi rule co wy co2 ny ny2 nj ny3 hi hi2 ak ak2 tx tx2 like why piece mi2 nv nv2 math nv3 four tn tn2 tn3 end'.split()): k.add(k.whoosh(.36),at(l)-.24,.035,(-1)**i*.3)
    s=at('hook','blue')+.16; [P(.05+i*.37,.03,(-1)**i*.5,240+20*(i%4)) for i in range(int(s/.37))]; k.add(k.rise(1.1,160,520),s-1.1,.06); k.add(k.pop(180),s-.01,.11); k.add(k.boing(),s+.02,.05)
    P(at('mi')+.2,.05); k.add(k.pop(460),at('rule','turn')-.06,.1); k.add(k.boing(),at('rule','turn')-.02,.05); k.add(k.pop(420),at('co','orange')-.1,.09); k.add(k.boing(),at('co2')-.03,.05)
    k.add(k.chime((67,71,74)),at('ny','black')-.05,.06); k.add(k.chime((79,83)),at('ny2','everything'),.04); k.add(k.rise(.35,240,600),at('nj')-.03,.05); [P(at('ny3',w)-.05,.07,0,200) for w in ("don't",'you','dare')]
    k.add(k.chime((72,76,79,84,88)),at('hi','every')-.1,.08); k.add(k.chime((76,79,84)),at('hi2')+.02,.05); k.add(k.whoosh(.5),at('ak','handed')-.05,.05); k.add(k.rumble(.6),at('ak2',"i'm",1)-.1,.09); k.add(k.sad(),at('ak2',"i'm",1),.03)
    [P(at('tx')+.15+i*.1,.05,-.3+.3*i,320+60*i) for i in range(3)]; k.add(k.chime(),at('tx','three')-.1,.06); k.add(k.pop(520),at('tx',"that's")-.1,.07); k.add(k.chime((84,88)),at('tx2','texas')-.05,.07)
    [k.add(k.whoosh(.3),at('like')+.2+i*.4,.035,(-1)**i*.6) for i in range(7)]; [P(at('like')+.4+i*.31,.03,(-1)**i*.4,260) for i in range(8)]
    f=at('why','just')-.1; [k.add(k.pop(300+60*i),f+.4+i*.12,.06,-.45+.3*i) for i in range(4)]; k.add(k.chime(),f+.9,.05); P(at('piece','two')-.1,.06); k.add(k.pop(230),at('mi2')-.02,.07)
    k.add(k.sad(),at('nv',"won't")-.05,.06); r=at('nv','ring')-.3; [P(r+i*.16,.055,-.4+.2*i,300+40*i) for i in range(5)]; k.add(k.pop(430),at('math','eighteen')-.05,.06); [P(at('math')+.4+i*.24,.022,0,480+40*(i%3)) for i in range(9)]
    p=at('math','proving'); [P(p+i*.13,.024,(-1)**i*.5,[620,780,540,900][i%4]) for i in range(int((end('math')-p)/.13))]; k.add(k.pop(520),at('math','nineteen')-.1,.06); k.add(k.chime(),at('nv3','math')-.1,.07)
    w=at('four','worked')-.25; [P(at('four')+.15+i*(w-at('four')-.2)/12,.035,-.6+.1*i,280+25*i) for i in range(12)]; k.add(k.chime((72,76,79,84,88)),w,.09); k.add(k.pop(240),at('tn','green')-.15,.08)
    [k.add(k.pop(300+60*i),at('tn2',x)-.06,.1,[.5,.4,-.4,-.5][i]) for i,x in enumerate('virginia georgia mississippi missouri'.split())]; k.add(k.horn(),at('tn3')+.02,.04); k.add(k.rise(.7,180,600),at('end','pick')-.1,.07); k.add(k.whoosh(.7),at('end','pick')-.05,.07)
sfx=K.effects(plan)
