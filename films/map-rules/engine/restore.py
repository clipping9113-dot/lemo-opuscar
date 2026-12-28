"""Puts the saved voice takes back on a new machine, so finished lines are never recorded again. restore.py ep/x.json"""
import hashlib,json,shutil,sys
from pathlib import Path
R=Path(__file__).resolve().parent.parent; c=json.loads(Path(sys.argv[1]).read_text()); B=R/'build'/c['id']; V=R/'build/voice'; B.mkdir(parents=True,exist_ok=True); V.mkdir(parents=True,exist_ok=True); new=[]
for l in c['lines']:
    k=f"{c['id']}_{l['id']}_{hashlib.sha1((l['who']+l['text']).encode()).hexdigest()[:8]}"; f=next(iter((R/'takes'/c['id']).glob(k+'_?.wav')),None); p=B/f"pick_{l['id']}"
    if p.exists() and Path(p.read_text()).exists() and Path(p.read_text()).name.startswith(k): continue
    if f: shutil.copy(f,V/f.name); p.write_text(str(V/f.name))
    else: p.unlink(missing_ok=True); new.append(l['id'])
print('lines to record:',new or 'none')
