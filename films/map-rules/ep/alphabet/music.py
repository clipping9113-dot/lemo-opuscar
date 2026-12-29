"""What sounds when, for I Put Every US State in Alphabetical Order."""
import sys; from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[2]/'engine')); import sound as K
score=K.score(lambda at:[(0,'chase'),(at('al')-.1,'sneak'),(at('hi')-.1,'play'),(at('fg')-.1,'chase'),(at('fl')-.1,'play'),(at('m')-.1,'chase'),(at('n')-.1,'play'),(at('q')-.1,'sneak'),(at('like')-.1,'chase'),(at('why')-.15,'warm'),(at('nd')-.1,'play'),(at('wy')-.1,'sneak'),(at('wy2')-.1,'chase')])
def plan(k,at,end):
    P=lambda s,g=.05,p=0.,f=300: k.add(k.pop(f),s,g,p)
    for i,l in enumerate('al ak hi hi2 id fg fl ga m mo mi n nh q like why shuf know nd nd2 sd wy wy2 tx ia end'.split()): k.add(k.whoosh(.36),at(l)-.24,.04,(-1)**i*.3)
    k.add(k.rumble(.8),.25,.12); [P(.3+i*.05,.035,-.7+.045*i,240+8*i) for i in range(32)]; k.add(k.chime((84,88,91)),at('hook','freezing')-.1,.05)
    [P(at('al')+i*.09,.02,-.4,520) for i in range(14)]; k.add(k.stretch(.7,300,180),at('ak')+.05,.05); k.add(k.whoosh(.5,300,1600),at('hi','hawaii')+.1,.06); k.add(k.rumble(.5),at('hi','hawaii')+.3,.1); [P(at('hi','hawaii')+.36+i*.07,.035,(-1)**i*.5,500+50*i) for i in range(6)]
    [P(at('hi2')+.15+i*.29,.05,(-1)**i*.3,200) for i in range(4)]; k.add(k.pop(420),at('id')+.05,.06); k.add(k.whoosh(1.6,300,2400),at('fg')+.4,.07); k.add(k.pop(520),at('fg',"didn't")-.1,.07); k.add(k.chime((76,79,84)),at('fl')+.1,.05); k.add(k.sad(),at('ga')+.05,.06)
    [P(at('m')+.1+i*.09,.045,-.5+.14*i,320+30*i) for i in range(8)]; k.add(k.pop(560),at('m','eight',1)-.1,.08); k.add(k.rise(.3,260,560),at('mo')-.03,.06); k.add(k.rise(.3,220,620),at('mi')-.03,.06)
    [k.add(k.chime((84,88)),at('n',w)-.1,.05,-.5+.33*i) for i,w in enumerate('hampshire jersey mexico york'.split())]; [P(at('nh')+.2+i*.59,.05,.4,190) for i in range(4)]; k.add(k.pop(420),at('nh','new')-.1,.05)
    k.add(k.sad(),at('q')+.15,.06); [P(at('q','only')-.1+i*.045,.03,-.6+.045*i,420+14*i) for i in range(26)]; k.add(k.chime(),at('q','check')-.1,.07)
    [k.add(k.boing(),at('like')+.2+i*.66,.035,(-1)**i*.5) for i in range(6)]; [k.add(k.whoosh(.6),at('like')+.4+i*.9,.03,(-1)**i*.5) for i in range(4)]
    k.add(k.chime((72,76,79)),at('why','same')-.1,.05); s=at('shuf','so')-.1; [k.add(k.whoosh(.22,600,2200),s+i*.33,.05,(-1)**i*.4) for i in range(5)]; k.add(k.pop(300),at('shuf','secret')-.1,.06); k.add(k.pop(230),at('shuf','covered')-.05,.07); k.add(k.whoosh(.5,1200,2600),at('shuf','signed')-.15,.04)
    k.add(k.whoosh(.35),at('know','nobody')-.15,.06); k.add(k.pop(400),at('know','nobody')+.15,.06,-.4); k.add(k.pop(500),at('know','nobody')+.3,.06,.4); k.add(k.chime((79,84,88,91)),at('nd')+.5,.06); P(at('nd2','listed')-.1,.06); P(at('nd2','alphabet')-.05,.06,0,380); k.add(k.chime(),at('sd','best')-.1,.07)
    k.add(k.rise(.6,140,420),at('wy','you')-.15,.07); [P(at('wy2')+i*.23,.05,0,210) for i in range(int((at('wy2','became')-at('wy2'))/.23))]; k.add(k.horn(),at('wy2','aardvark')-.1,.05); k.add(k.rumble(.7),at('tx')+.2,.12); k.add(k.boing(),at('tx')+.24,.06)
    k.add(k.rise(.3,200,520),at('ia')-.03,.06); k.add(k.rumble(1.6),at('ia','iowa')+.1,.08); k.add(k.whoosh(1.2,300,2600),at('end','back')-.1,.09)
sfx=K.effects(plan)
