"""What sounds when, for I Made Every US State Grab Its Lost Pieces."""
import sys; from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[2]/'engine')); import sound as K
score=K.score(lambda at:[(0,'chase'),(at('dot')-.1,'warm'),(at('mn')-.1,'play'),(at('ia')-.1,'sneak'),(at('mi')-.1,'play'),(at('ak')-.1,'sneak'),(at('like')-.1,'chase'),(at('why')-.15,'warm'),(at('loop')-.1,'sneak'),(at('ky3')-.1,'play'),(at('pull')-.1,'chase')])
def plan(k,at,end):
    P=lambda s,g=.05,p=0.,f=300: k.add(k.pop(f),s,g,p)
    for i,l in enumerate('ky dot ky2 mn mn2 cn ia ia2 ne mi wi ak cn2 like why guess loop ky3 pull ok de end'.split()): k.add(k.whoosh(.36),at(l)-.24,.035,(-1)**i*.3)
    k.add(k.pop(180),.02,.11); k.add(k.boing(),.05,.05); [P(.15+i*.13,.03,(-1)**i*.5,230+40*(i%4)) for i in range(6)]; k.add(k.rise(1.,170,480),at('hook',"can't")-.9,.05); k.add(k.pop(430),at('hook',"can't")-.1,.08)
    [k.add(k.rise(.3,200,360),at('ky')+.1+i*.5,.03) for i in range(3)]; k.add(k.chime(),at('dot')+.2,.04); k.add(k.pop(520),at('dot','nine')-.15,.09); [P(at('dot','nine')-.05+i*.07,.045,-.5+.12*i,340+30*i) for i in range(9)]; k.add(k.chime((72,76,79)),at('ky2')+.05,.05)
    k.add(k.rise(1.2,180,520),at('mn','drive')-.1,.04); k.add(k.pop(460),at('mn','canada')-.1,.08); [P(at('mn2')+.1+i*.25,.045,-.3+.15*i,210) for i in range(6)]; k.add(k.whoosh(.5),at('cn')+.05,.05); [P(at('cn')+.5+i*.14,.03,(-1)**i*.3,600+50*(i%3)) for i in range(6)]
    f=at('ia','flood')-.1; P(at('ia','town')-.1,.06); k.add(k.rumble(.8),f-.35,.08); k.add(k.whoosh(.7),f-.05,.08); k.add(k.boing(),f+.1,.05); k.add(k.sad(),at('ia2')+.1,.04); k.add(k.rumble(.5),at('ne',"don't")+.02,.13); k.add(k.pop(150),at('ne',"don't")+.02,.12)
    a,b=at('mi','pulled')-.1,at('mi','jacket')+.3; [P(a+(b-a)*i/18,.028,-.5+i/18,520+18*i) for i in range(18)]; k.add(k.chime(),b,.05); k.add(k.pop(230),at('wi')-.02,.1); k.add(k.horn(),at('wi')+.03,.03)
    k.add(k.rise(.4,150,420),at('ak','stood')-.15,.06); s=at('ak','started')-.15; [k.add(k.pop(130),s+i*.33,.08,-.2+.05*i) for i in range(int((end('cn2')-s)/.33))]
    [P(at('like')+.1+i*.22,.035,(-1)**i*.5,240+30*(i%4)) for i in range(9)]; k.add(k.pop(420),at('why','guessed')-.1,.09); k.add(k.sad(),at('why','guessed')+.15,.04); [P(at('guess')+.3+i*.2,.022,.5-.09*i,640) for i in range(11)]; k.add(k.boing(),at('guess','estimated')-.05,.04)
    c=at('loop','sliced')-.12; k.add(k.whoosh(1.),at('loop')+.2,.04); [P(at('loop','line')+i*.16,.04,0,760) for i in range(max(1,int((c-at('loop','line'))/.16)))]; k.add(k.pop(560),c,.12); k.add(k.whoosh(.4),c-.05,.07)
    k.add(k.rise(.7,180,460),at('ky3')+.1,.05); e=at('pull','everybody')-.2; [k.add(k.rise(.35,170,380),at('pull')+.1+i*.42,.035) for i in range(max(1,int((e-at('pull'))/.42)))]; k.add(k.rumble(1.2),e,.08); k.add(k.pop(170),e+.1,.12)
    k.add(k.boing(),at('ok')+.02,.06); [P(at('de')+.1+i*.2,.04,(-1)**i*.4,200) for i in range(6)]; g=at('end','go')-.12; k.add(k.rise(max(.5,g-at('end')),180,760),at('end'),.08); k.add(k.pop(140),g,.15); k.add(k.boing(),g+.03,.07); k.add(k.whoosh(.7),g+.02,.1)
sfx=K.effects(plan)
