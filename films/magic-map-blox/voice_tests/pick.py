import glob,re,sys,numpy as np,soundfile as sf
from faster_whisper import WhisperModel
from scipy.signal import resample_poly
from score import mos
W=WhisperModel('fw',device='cpu',compute_type='int8',cpu_threads=2); ref="okay so i erased one tiny border and by morning two whole countries were gone".split()
def lively(a):
    f=[]
    for i in range(0,len(a)-800,320):
        x=a[i:i+800]
        if np.sqrt((x**2).mean())<.02: continue
        x=x-x.mean(); c=np.correlate(x,x,'full')[799:]; k=np.argmax(c[40:230])+40
        if c[k]>.5*c[0]: f.append(16000/k)
    f=np.array(f); s=12*np.log2(f/np.median(f)); return np.median(f),s[abs(s)<10].std()
for f in sorted(glob.glob(sys.argv[1])):
    a,sr=sf.read(f,dtype='float32'); b=resample_poly(a,2,3).astype(np.float32); b=b/np.abs(b).max()*.8
    g,_=W.transcribe(b,language='en',beam_size=3); t=' '.join(x.text.strip() for x in g); h=re.sub('[^a-z0-9 ]','',t.lower().replace('2 ','two ').replace('1 ','one ')).split()
    p,l=lively(b); bad=[w for w in ref if w not in h]; ex=[w for w in h if w not in ref]
    print(f'{f[3:]:20} {len(a)/sr:4.1f}s human {mos(a,sr):.2f} pitch {p:3.0f} moves {l:.1f} missing {bad} extra {ex}',flush=True)
