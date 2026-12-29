"""What sounds when, for I Let Every US State Join One Snowball Fight."""
import sys; from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[2]/'engine')); import sound as K
score=K.score(lambda at:[(0,'chase'),(at('ak')-.1,'play'),(at('tx')-.1,'chase'),(at('ri')-.1,'sneak'),(at('vt')-.1,'play'),(at('wall')-.1,'chase'),(at('fl')-.1,'play'),(at('hi')-.1,'chase'),(at('hi2')-.1,'play'),(at('like')-.1,'chase'),(at('why')-.15,'warm'),(at('co')-.1,'play'),(at('all')-.1,'sneak'),(at('nv3')-.1,'chase')])
def plan(k,at,end):
    P=lambda s,g=.05,p=0.,f=300: k.add(k.pop(f),s,g,p)   # a soft snow "pof"
    def pof(s,g=.07,p=0.): k.add(k.whoosh(.2,300,1500),s-.05,g*.8,p); k.add(k.pop(190),s-.01,g*.7,p)
    for i,l in enumerate('ak tx tx2 ri ri2 vt vt2 wall wy fl fl2 hi hi2 hi3 like why kid bro co all nv2 nv3 end'.split()): k.add(k.whoosh(.36),at(l)-.24,.04,(-1)**i*.3)
    k.add(k.whoosh(1.1),.02,.08); k.add(k.rumble(.9),1.02,.11); [pof(.35+i*.33,.045,(-1)**i*.5) for i in range(9)]; k.add(k.rumble(1.1),at('hook','alaska')-.1,.08)
    k.add(k.boing(),at('ak')-.03,.06); k.add(k.rise(1.4,120,420),at('tx')+.05,.06); k.add(k.sad(),at('tx2','wait')-.05,.05); k.add(k.rumble(1.2),at('tx2','rolling')+.1,.12); k.add(k.boing(),at('tx2','rolling')+.75,.06)
    [pof(at('ri','nobody')-.16+i*.085,.035,-.6+.06*i) for i in range(20)]; [k.add(k.boing(),at('ri2')+i*.62,.045,(-1)**i*.4) for i in range(3)]
    k.add(k.stretch(1.3,420,240),at('vt','poured')-.1,.045); [P(at('vt2','eating')+i*.2,.05,0,260+30*(i%2)) for i in range(5)]
    k.add(k.rumble(.7),at('wall','giant')-.05,.1); [pof(at('wall','giant')+.65+i*.3,.05,-.4) for i in range(9)]; pof(at('wy','built'),.13); k.add(k.chime((76,81)),at('wy','for')-.02,.05)
    k.add(k.chime((84,88,91)),at('fl','one')-.1,.06); k.add(k.pop(520),at('fl','ten')-.05,.08); k.add(k.whoosh(.4),at('fl2','saved')+.02,.06); k.add(k.chime((88,95)),at('fl2','saved')+.2,.05)
    pof(at('hi','ice')+.1,.13); k.add(k.chime((72,76,79,84)),at('hi2')-.02,.06); k.add(k.chime((84,88,91)),at('hi3','real')-.05,.06); k.add(k.rise(1.1,200,560),at('hi3','top')-.5,.045)
    [pof(at('like')+.2+i*.27,.045,(-1)**i*.5) for i in range(11)]; k.add(k.pop(200),at('like','walks')+.4,.07)
    k.add(k.pop(430),at('why','severance')-.05,.06); k.add(k.rumble(.5),at('why','banned')-.03,.08); k.add(k.pop(520),at('why','almost')-.05,.06); [P(at('kid','voted')-.55+i*.16,.06,-.4+.2*i,340+50*i) for i in range(5)]; k.add(k.chime(),at('kid','yes')-.03,.09)
    k.add(k.boing(),at('bro','target')-.05,.06); k.add(k.sad(),at('bro','little')+.1,.05); k.add(k.chime((76,81)),end('co')-.2,.05)
    k.add(k.rise(1,160,620),at('all','threw')-.12,.07); k.add(k.whoosh(.4),at('all','time')-.02,.08); k.add(k.rumble(1.1),at('nv')-.05,.14); pof(at('nv'),.12); k.add(k.pop(520),at('nv2','snowy')-.05,.07)
    k.add(k.rumble(1.3),at('nv3','then')-.1,.09); k.add(k.rise(1.2,120,520),at('nv3','then')-.05,.06); k.add(k.boing(),at('end')-.05,.05); k.add(k.whoosh(.8),at('end','no')-.05,.09)
sfx=K.effects(plan)
