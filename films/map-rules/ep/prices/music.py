"""What sounds when, for I Put a Price Tag on Every US State."""
import sys; from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[2]/'engine')); import sound as K
score=K.score(lambda at:[(0,'chase'),(at('two')-.1,'warm'),(at('ca')-.1,'play'),(at('nj')-.1,'sneak'),(at('de')-.1,'chase'),(at('ri')-.1,'sneak'),(at('like')-.1,'play'),(at('deal')-.1,'warm'),(at('la')-.1,'chase'),(at('dbl')-.1,'warm'),(at('off')-.1,'play'),(at('gun')-.1,'sneak'),(at('ak2')-.1,'sneak'),(at('end')-.1,'chase')])
def plan(k,at,end):
    P=lambda s,g=.05,p=0.,f=300: k.add(k.pop(f),s,g,p)
    for i,l in enumerate('ak two ca nv nj nj2 de de2 ri ct like deal fr la dbl off gun ak2 end'.split()): k.add(k.whoosh(.36),at(l)-.24,.035,(-1)**i*.3)
    K2=lambda s,g=.05,p=0.: (k.add(k.pop(620),s,g,p),k.add(k.chime((84,88)),s+.05,g*.4,p))
    k.add(k.pop(140),.02,.15); k.add(k.chime((76,84)),.06,.06); [P(.5+i*.16,.045,-.5+.14*i,300+40*(i%4)) for i in range(8)]; k.add(k.boing(),at('ak','three')-.1,.06); k.add(k.chime(),at('two')+.1,.045); k.add(k.pop(260),at('two','eighteen')-.1,.08); [k.add(k.chime((84+i%3*2,)),at('two','bought')-.1+i*.1,.03,-.4+.1*i) for i in range(9)]; K2(at('two','two')-.15,.09)
    [P(at('ca')+.15+i*.2,.06,-.5+.3*i,340+50*i) for i in range(4)]; [P(at('ca','added')-.2+i*.13,.065,-.2+.06*i,300+45*i) for i in range(9)]; k.add(k.whoosh(.5),at('nv')-.1,.09); k.add(k.boing(),at('nv')+.05,.06); k.add(k.chime((79,84)),at('nj','free')-.1,.05); k.add(k.rumble(1.6),at('nj')+.2,.05); k.add(k.pop(170),at('nj','pay')+.1,.12); k.add(k.horn(),at('nj','pay')+.35,.035); K2(at('nj2')+.05,.09)
    k.add(k.rumble(1.8),at('de')-.05,.13); [P(at('de')+i*.11,.05,(-1)**i*.5,180+30*(i%5)) for i in range(20)]; k.add(k.chime((72,76,79)),at('de','no')-.1,.055); [P(at('de2')+i*.16,.05,(-1)**i*.6,200+30*(i%4)) for i in range(11)]; P(at('ri'),.06,-.3,180); k.add(k.pop(160),at('ri','sign')-.1,.13); k.add(k.chime((76,79,84)),at('ri','free')-.1,.05); k.add(k.rise(.5,300,200),at('ct')-.02,.05); K2(at('like')+.1,.05); k.add(k.rise(.5,120,240),at('like','sell')-.2,.07)
    k.add(k.pop(260),at('deal','eighteen')-.1,.08); k.add(k.pop(420),at('deal','city')-.15,.08); k.add(k.pop(480),at('deal','new')-.1,.08); [P(at('fr','all')-.2+i*.07,.06,-.4+.06*i,260+28*i) for i in range(13)]; K2(at('fr','fifteen')-.1,.11); k.add(k.rumble(1.1),at('fr','fifteen')-.1,.11); k.add(k.rumble(.6),at('la')+.05,.09); [P(at('la')+.1+i*.14,.06,.3,200+40*i) for i in range(6)]; k.add(k.chime((72,76,79,84)),at('dbl','doubled')-.05,.05)
    k.add(k.whoosh(.9),at('off','tags')-.1,.1); [P(at('off','tags')+i*.05,.04,(-1)**i*.5,640-20*i) for i in range(16)]; k.add(k.rise(.9,130,210),at('gun')-.02,.06)
    for i,w in enumerate((at('ak2','two'),at('ak2','two',1),at('ak2','everybody'),at('ak2','two',2))): k.add(k.pop(150),w-.08,.13,(-1)**(i+1)*.4); k.add(k.pop(900),w-.06,.05,(-1)**(i+1)*.4)
    [P(at('end')+i*.09,.055,(-1)**i*.5,520+50*(i%4)) for i in range(14)]; k.add(k.rise(.7,220,620),at('end')-.05,.07); k.add(k.whoosh(.8),at('end','only')-.15,.08)
sfx=K.effects(plan)
