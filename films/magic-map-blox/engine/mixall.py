"""mixall.py p1 ... : voice + score + effects for both cuts (uses episode 1's mixer)"""
import sys,os,json
from pathlib import Path
R=Path(__file__).resolve().parent.parent; sys.path.insert(0,str(R.parent/'magic-map/engine')); import mix
for p in sys.argv[1:] or ['p1','p2','p3','p4','p5']:
    for c in('long','short'): os.environ['PART']=p; print(p,c,end=' '); mix.build({'music_below_voice_db':17,'sfx_under_voice':.06},R/'ep2',R/'build'/f'{p}-{c}')
