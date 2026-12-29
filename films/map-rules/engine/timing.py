"""Pick the best take of each line, fit speed and pitch per character, exact word times. timing.py ep/x.json"""
import sys,json,re,hashlib,subprocess,os,glob
from pathlib import Path
import numpy as np,soundfile as sf
from scipy.signal import resample_poly
R=Path(__file__).resolve().parent.parent; SR=48000; cfg=json.loads(Path(sys.argv[1]).resolve().read_text()); V=os.environ.get('VOICES',str(R/'build/models')); C=R/'build/voice'; out=R/'build'/cfg['id']; out.mkdir(exist_ok=True)
sys.path[:0]=[V,str(R.parent/'magic-map/engine')];  pk=out/'picks.json'; picks=json.loads(pk.read_text()) if pk.exists() else {}
norm=lambda s:re.sub(r"[^a-z0-9 ]",'',re.sub(r'\[.*?\]','',s).lower().replace('-',' ')).split(); NUM={'1835':'eighteen thirty five','345':'three hundred and forty five','18':'eighteen','3000':'three thousand','1792':'seventeen ninety two','150000':'a hundred and fifty thousand dollars','26':'twenty six','27':'twenty seven','13':'thirteen','465':'four hundred and sixty five','3':'three'}
key=lambda l:f"{cfg['id']}_{l['id']}_{hashlib.sha1((l['who']+l['text']).encode()).hexdigest()[:8]}"
DIC={'trashmore':'T R AE SH M AO R','nebraska':'N AH B R AE S K AH','yard':'Y AA R D','pocketknife':'P AA K AH T N AY F',**cfg.get('dictionary',{})}
if 'dict' in sys.argv:   # before any recording: does the aligner know every word?
    from pocketsphinx import Decoder
    d=Decoder(samprate=16000,loglevel='FATAL'); bad=sorted({w for l in cfg['lines'] for x in l['text'].replace('-',' ').split() if (w:=re.sub(r"[^a-z']",'',x.lower()).strip("'")) and w not in DIC and d.lookup_word(w) is None})
    sys.exit(f'add these words\' sounds to "dictionary" in {sys.argv[1]}: {bad}' if bad else 0)
if 'pick' in sys.argv:
    os.chdir(V); from faster_whisper import WhisperModel; 
    try: from score import mos; mos(np.random.randn(48000).astype('float32'),24000)
    except Exception: mos=lambda a,sr:0   # no quality model here: choose by the words heard and the pace
    W=WhisperModel('fw',device='cpu',compute_type='int8',cpu_threads=4//(int(sys.argv[4]) if len(sys.argv)>4 else 1))
    me,of=map(int,sys.argv[3:5]) if len(sys.argv)>4 else (0,1)
    for l in cfg['lines'][me::of]:
        f0=out/f"pick_{l['id']}"
        if f0.exists() and f0.read_text().rsplit('_',1)[0].endswith(key(l)): continue
        best=None
        for f in sorted(glob.glob(str(C/f'{key(l)}_?.wav'))):
            a,sr=sf.read(f,dtype='float32'); b=resample_poly(a,2,3).astype(np.float32); g,_=W.transcribe(b/np.abs(b).max()*.8,language='en',beam_size=2); h=' '.join(x.text for x in g)
            for k,v in NUM.items(): h=re.sub(rf'\b{k}\b',v,h)
            h,r=norm(h),norm(l['text']); miss=[w for w in r if w not in h]; ex=[w for w in h if w not in r]; m=mos(a,sr); n=len(a)/sr; sc=m-.5*len(miss)-.25*len(ex)-max(0,n-len(r)*.42)*.3; print(l['id'],f[-5],round(n,1),'mos %.2f'%m,miss,ex,'%.2f'%sc,flush=True)
            if best is None or sc>best[0]: best=(sc,f)
        (out/f"pick_{l['id']}").write_text(best[1])
    sys.exit()
for f in out.glob('pick_*'): picks[f.name[5:]]=f.read_text()
pk.write_text(json.dumps(picks,indent=1))
import voice as A
def words(l,a,c):
    """Exact word times. A voice pitched far up or down can be unreadable to the aligner: then use the same take at its natural pitch, and only if that fails too, share the time out by word length."""
    q={'dictionary':DIC,'say':{w:w.replace('-',' ') for w in re.findall(r"[A-Za-z]+(?:-[A-Za-z]+)+",l['text'])}}
    try: return A.align(q,a,SR,l['text'])
    except (TypeError,AssertionError): pass
    try:
        b=subprocess.run(['ffmpeg','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',f"rubberband=pitch={2**(-c['semi']/12):.4f}",'-f','f32le','-'],input=a.astype(np.float32).tobytes(),capture_output=True,check=True).stdout; b=np.frombuffer(b,np.float32)
        return A.align(q,np.resize(b,len(a)) if len(b)>=len(a) else np.pad(b,(0,len(a)-len(b))),SR,l['text'])
    except (TypeError,AssertionError): print('word times are estimated in',l['id'],file=sys.stderr)
    w=l['text'].split(); e=np.cumsum([0]+[len(x)+1.5 for x in w]); e=e/e[-1]*len(a)/SR; return [{'w':x,'t':float(e[i]),'e':float(e[i+1])} for i,x in enumerate(w)]
def line(l):
    c=cfg['cast'][l['who']]; fable=l['who']=='F'; assert not fable or (c['guide'],c['speed'],c['semi'])==('r4_low.wav',1.1,0),'Fable keeps the Sahara video voice'; tag='fable' if fable else f"{c['speed']}_{c['semi']}"; low='equalizer=f=180:t=q:w=1:g=1.5,' if fable else ''; fit='tempo=1.1:formant=preserved' if fable else f"tempo={c['speed']}:pitch={2**(c['semi']/12):.4f}"; o=C/(Path(picks[l['id']]).stem+f'_{tag}.wav')
    if not o.exists(): subprocess.run(['ffmpeg','-y','-loglevel','error','-i',picks[l['id']],'-af',f"silenceremove=start_periods=1:start_threshold={-48 if fable else -46}dB,areverse,silenceremove=start_periods=1:start_threshold={-48 if fable else -46}dB,areverse,rubberband={fit},aresample=48000,{low}equalizer=f=3500:t=q:w=1.2:g=1.2,deesser=i=0.25,acompressor=threshold=-20dB:ratio=2:attack=12:release=160",'-ac','1',str(o)],check=True)
    a,_=sf.read(o); a=a/np.sqrt(np.mean(a[np.abs(a)>.02]**2))*.12; n=300; a[:n]*=np.linspace(0,1,n); a[-n:]*=np.linspace(1,0,n); return a,words(l,a,c)
t=cfg['lead']; L=[]; buf=[]
for l in cfg['lines']:
    a,w=line(l); 
    for i,x in enumerate(w):   # any word the aligner skipped sits between its neighbours
        if x['t'] is None: x['t']=w[i-1]['e'] if i else 0; x['e']=next((y['t'] for y in w[i+1:] if y['t'] is not None),len(a)/SR)
    L.append({'id':l['id'],'who':l['who'],'t':round(t,3),'e':round(t+len(a)/SR,3),'words':[dict(w=x['w'],t=round(x['t']+t,3),e=round(x['e']+t,3)) for x in w]}); buf.append((t,a)); t+=len(a)/SR+l['pause']
D=float(np.ceil((L[-1]['e']+cfg['tail'])*30)/30); v=np.zeros(int(round(D*SR)))
for s,a in buf: i=int(s*SR); a=a[:len(v)-i]; v[i:i+len(a)]+=a
h=SR//60; n=len(v)//h; e=np.convolve(np.sqrt((v[:n*h].reshape(n,h)**2).mean(1)),[.25,.5,.25],'same'); o=np.clip((e/np.percentile(e[e>e.max()*.08],88)-.12)/.88,0,1)**.7
sf.write(out/'voice.wav',v,SR,subtype='FLOAT'); (out/'timing.json').write_text(json.dumps({'duration':D,'lines':L})); (out/'mouth.json').write_text(json.dumps({'o':[round(float(x),2) for x in o]})); nw=sum(len(l['words']) for l in L); lo,hi=cfg['target_seconds']; print(f"{D:.1f}s, {nw} words, {nw/D*60:.0f} wpm, {'length OK' if lo<=D<=hi else 'LENGTH OUT OF RANGE'}")
for l in L: print(l['id'],l['t'],l['e'],[x['w'] for x in l['words'] if x['e']-x['t']<.03])
