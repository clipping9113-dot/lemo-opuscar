"""What sounds when, for I Invited Every US State to One Potluck."""
import sys; from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[2]/'engine')); import sound as K
score=K.score(lambda at:[(0,'chase'),(at('meal')-.1,'play'),(at('lob')-.1,'sneak'),(at('me')-.1,'chase'),(at('tom')-.1,'play'),(at('hot')-.1,'sneak'),(at('fire')-.1,'chase'),(at('wi')-.1,'play'),(at('law')-.15,'warm'),(at('vt')-.1,'sneak'),(at('fix')-.1,'warm'),(at('id2')-.1,'sneak'),(at('end')-.1,'chase')])
def plan(k,at,end):
    P=lambda s,g=.05,p=0.,f=300: k.add(k.pop(f),s,g,p)
    for i,l in enumerate('id meal ok lob me tom ar hot la fire wi like law add half vt fix id2 how all end'.split()): k.add(k.whoosh(.36),at(l)-.24,.035,(-1)**i*.3)
    k.add(k.rumble(.9),.0,.12); [P(.05+i*.11,.05,(-1)**i*.4,170+35*(i%4)) for i in range(14)]; k.add(k.boing(),at('id')-.02,.07)
    a=at('meal','whole')-.25; [P(a+.28+i*.13,.08,-.6+i*.17,210+22*i) for i in range(8)]; P(at('meal','one')-.1,.06); [P(at('ok',w)-.06,.08,-.5+.25*i,300+45*i) for i,w in enumerate(('steak','okra','cornbread','grits','pie'))]
    k.add(k.pop(190),at('lob','floor')+.03,.1); [P(at('lob','left')-.2+i*.1,.04,.1*i,520+40*(i%2)) for i in range(7)]; [P(at('me')+i*.12,.045,(-1)**i*.3,480+60*(i%2)) for i in range(10)]
    h=at('tom','arkansas')-.2; [P(at('tom')+i*.11,.035,-.6+.08*i,500+50*(i%2)) for i in range(max(1,int((h-at('tom'))/.11)))]; k.add(k.pop(160),h,.14); k.add(k.boing(),h+.02,.06); k.add(k.rise(.6,240,620),h+.1,.05); P(at('tom','fruit')-.1,.08,0,440); P(at('tom','vegetable')-.1,.09,0,520); k.add(k.chime((72,76,79)),at('ar')+.1,.04)
    k.add(k.rise(.6,150,300),at('hot','needed')-.2,.06); P(at('la','one')+.2,.08,.2,640); k.add(k.rumble(1.),at('la','drop')+.05,.13); k.add(k.whoosh(.8),at('la','drop')+.05,.08); q=at('fire','quick')-.15; k.add(k.whoosh(.9),at('fire')-.1,.08); [k.add(k.rise(.3,260,520),at('fire')+.1+i*.42,.04,(-1)**i*.4) for i in range(max(1,int((q-at('fire'))/.42)))]; k.add(k.horn(),q+.1,.03)
    k.add(k.pop(140),at('wi')+.02,.14); k.add(k.sad(),at('wi','cheese')+.1,.05); [P(at('like')+.1+i*.17,.04,(-1)**i*.5,240+40*(i%4)) for i in range(12)]; k.add(k.chime(),at('law','vermont')-.1,.06); k.add(k.pop(420),at('law','law')-.15,.09)
    [(k.add(k.pop(300+60*i),at('add',w)+.14,.1,-.4+.4*i),k.add(k.chime((72+2*i,79)),at('add',w)+.16,.025)) for i,w in enumerate(('cold','ice','cheddar'))]; P(at('half')+.25,.05,0,600); k.add(k.pop(460),at('half','half')-.15,.09); [P(at('half','somebody')+i*.13,.025,.2,760) for i in range(9)]
    k.add(k.rise(.9,120,200),at('vt')+.05,.05); k.add(k.chime((67,72,76)),at('fix')+.3,.05); k.add(k.chime((79,84)),at('fix','there')-.05,.05); [k.add(k.horn(),at('id2')+i*.42,.022,.4) for i in range(4)]; k.add(k.rumble(1.4),at('id2')-.1,.07); k.add(k.pop(260),at('how')+.02,.07)
    k.add(k.rise(1.,110,230),at('all')-.05,.08); [P(at('all')+.4+i*.12,.05,-.4,180+30*(i%3)) for i in range(5)]; k.add(k.rumble(1.6),at('end')-.05,.13); [P(at('end')+i*.1,.055,(-1)**i*.5,160+35*(i%5)) for i in range(24)]
sfx=K.effects(plan)
