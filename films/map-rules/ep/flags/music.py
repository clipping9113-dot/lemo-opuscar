"""What sounds when, for What If Every US State Became Its Flag?"""
import sys; from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[2]/'engine')); import sound as K
score=K.score(lambda at:[(0,'play'),(at('la')-.1,'warm'),(at('la2')-.1,'chase'),(at('me')-.1,'sneak'),(at('wy')-.1,'chase'),(at('hi')-.1,'play'),(at('or')-.1,'sneak'),(at('or2')-.1,'chase'),(at('end')-.1,'play')])
def plan(k,at,end):
    P=lambda s,g=.05,p=0.,f=300: k.add(k.pop(f),s,g,p)
    for i,l in enumerate('ca la la2 me me2 wy wy2 hi hi2 wa wa2 or or2 end'.split()): k.add(k.whoosh(.36),at(l)-.24,.035,(-1)**i*.3)
    k.add(k.pop(110),.05,.16); k.add(k.rumble(.7),.1,.07); k.add(k.rumble(.8),at('hook','bear')-.1,.1); [P(at('la')+.1+i*.15,.05,-.2+.2*(i%3),620+60*(i%3)) for i in range(12)]
    k.add(k.pop(150),at('la2','lunch')-.03,.18); k.add(k.boing(),at('la2','lunch')+.02,.08); [P(at('me')+i*.2,.06,-.5,170) for i in range(4)]; k.add(k.sad(),at('me','but')-.05,.05); k.add(k.chime((60,64,67)),at('me2'),.04)
    [P(at('wy')+i*.2,.06,-.4,170) for i in range(4)]; k.add(k.rumble(1.),at('wy','giant')-.35,.12); k.add(k.pop(90),at('wy2')+.06,.2); k.add(k.rise(.6,300,1100),at('wy2')+.1,.08); k.add(k.rise(.45,900,250),at('hi')-.02,.06); k.add(k.pop(100),at('hi')+.46,.17); k.add(k.boing(),at('hi')+.48,.06); k.add(k.horn(),at('hi','flag')-.15,.045); k.add(k.chime((76,79,84)),at('hi2'),.05)
    k.add(k.chime((72,76,79,84)),at('wa','picture')-.15,.06); k.add(k.boing(),at('wa2')+.1,.06); k.add(k.whoosh(.6),at('or','turned')-.15,.07); k.add(k.pop(240),at('or','secret')-.12,.13); k.add(k.chime(),at('or2')-.02,.07); [P(at('end')+.1+i*.06,.05,-.5+.14*i,340+40*i) for i in range(8)]; k.add(k.pop(160),at('end','your')-.08,.1)
sfx=K.effects(plan)
