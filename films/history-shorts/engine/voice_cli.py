import json, sys
from pathlib import Path
R = Path(__file__).resolve().parent.parent; sys.path.insert(0, str(R)); from engine import voice, mix
story = R / 'stories' / sys.argv[1]; out = R / 'build' / sys.argv[1]; cfg = json.loads((story / 'script.json').read_text()); T = voice.build(cfg, out, R / 'models')
lo, hi = cfg.get('target_seconds', [65, 85]); print(f"narration timed: {T['duration']:.1f} s")
if not lo <= T['duration'] <= hi: raise SystemExit(f"{T['duration']:.1f} s is outside {lo}-{hi} s: change voice.speed or the pauses in script.json")
mix.build(cfg, story, out)
