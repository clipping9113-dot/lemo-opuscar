import sys,json
from pathlib import Path
R=Path(__file__).resolve().parent.parent; sys.path.insert(0,str(R.parent/'magic-map/engine')); import mix
ep=sys.argv[1]; mix.build({'music_below_voice_db':15,'sfx_under_voice':.22},R/'ep'/ep,R/'build'/ep)
