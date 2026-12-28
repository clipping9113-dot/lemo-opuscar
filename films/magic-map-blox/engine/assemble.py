"""Pick the best take of each line (faster-whisper word check, UTMOS, pitch movement). Run with the voice venv."""
import sys,json,re,hashlib,glob,os
from pathlib import Path
import numpy as np,soundfile as sf
from scipy.signal import resample_poly
V=Path('/tmp/claude-0/s/642733002272/scratchpad/voices'); os.chdir(V); sys.path.insert(0,str(V))
from faster_whisper import WhisperModel
from score import mos
R=Path('/home/user/lemo-opuscar/films/magic-map-blox'); cfg=json.loads((R/__import__('os').environ.get('SCRIPT','ep2/script.json')).read_text()); W=WhisperModel('fw',device='cpu',compute_type='int8',cpu_threads=2); P=R/'build/picks.json'; picks=json.loads(P.read_text()) if P.exists() else {}
norm=lambda s:re.sub(r"[^a-z0-9 ]",'',re.sub(r'\[.*?\]','',s).lower().replace('-',' ')).split()
def lively(b):
    f=[]
    for i in range(0,len(b)-800,480):
        x=b[i:i+800]
        if np.sqrt((x**2).mean())<.02: continue
        x=x-x.mean(); c=np.correlate(x,x,'full')[799:]; k=np.argmax(c[40:230])+40
        if c[k]>.5*c[0]: f.append(16000/k)
    f=np.array(f) if len(f) else np.array([1.]); s=12*np.log2(f/np.median(f)); return float(np.median(f)),float(s[abs(s)<10].std())
for p in cfg['parts']:
    for l in p['lines']:
        key=f"{p['id']}_{l['id']}_{hashlib.sha1(l['text'].encode()).hexdigest()[:8]}"
        if sys.argv[1:] and not any(key.startswith(a) for a in sys.argv[1:]): continue
        best=None
        for f in sorted(glob.glob(str(R/'build/voice'/f'{key}_*.wav'))):
            if '.tmp' in f or '_x11' in f: continue
            a,sr=sf.read(f,dtype='float32'); b=resample_poly(a,2,3).astype(np.float32); b/=np.abs(b).max()/.8; g,_=W.transcribe(b,language='en',beam_size=3,initial_prompt=re.sub(r'\[.*?\]','',l['text'])); h=norm(' '.join(x.text for x in g)); r=norm(l['text']); miss=[w for w in r if w not in h]; ex=[w for w in h if w not in r]; pt,lv=lively(b); m=mos(a,sr); sc=m+min(lv,5.5)*.18-len(miss)*.5-len(ex)*.25-abs(np.log2(max(pt,1)/180))*1.2; print(Path(f).name,round(len(a)/sr,1),'mos %.2f pitch %.0f moves %.1f'%(m,pt,lv),miss,ex,'-> %.2f'%sc,flush=True)
            if best is None or sc>best[0]: best=(sc,Path(f).name,miss,ex)
        if best: picks[key]=best; P.write_text(json.dumps(picks,indent=1))
