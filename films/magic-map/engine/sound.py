"""Voice + score + soft effects for each part and cut, using the history engine's mixer (music dips under speech, -14 LUFS)."""
import json, os, sys
from pathlib import Path
R = Path(__file__).resolve().parent.parent; sys.path.insert(0, str(Path(__file__).parent)); import mix
for a in sys.argv[1:]:
    out = R / 'build' / a; os.environ['PART'] = a[:2]; c = json.loads((out / 'cfg.json').read_text())
    if a[:2] == 'p5': c['music_out'] = [{'line': 'flew', 'from': 'string', 'seconds': 1.7}]
    c['sfx_under_voice'] = .3; print(a, end=': '); mix.build(c, R / 'ep1', out)
