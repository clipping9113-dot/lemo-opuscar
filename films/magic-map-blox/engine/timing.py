"""Chosen takes -> 1.1x speed -> exact word times -> voice.wav, timing.json, mouth.json per part and cut. timing.py [part ...] [--only id,id]"""
import sys,json,re,hashlib,subprocess
from pathlib import Path
import numpy as np,soundfile as sf
R=Path(__file__).resolve().parent.parent; SR=48000; cfg=json.loads((R/__import__('os').environ.get('SCRIPT','ep2/script.json')).read_text()); picks=json.loads((R/'build/picks.json').read_text())
sys.path.insert(0,str(R.parent/'magic-map/engine')); import voice as V
SAY={'twenty-two':'twenty two'}; DIC={'hippos':'HH IH P OW Z','hippo':'HH IH P OW','sahara':'S AH HH AE R AH','phosphorus':'F AA S F ER AH S','al':'AE L','hitan':'HH IH T AA N','wadi':'W AA D IY','crumb':'K R AH M','bathtub':'B AE TH T AH B','teaspoon':'T IY S P UW N','dryer':'D R AY ER','saharan':'S AH HH AE R AH N','napkin':'N AE P K IH N'}
args=[a for a in sys.argv[1:] if a[0]!='-']; only=next((a.split('=')[1].split(',') for a in sys.argv if a.startswith('--only=')),None)
def line(p,l):
    key=f"{p}_{l['id']}_{hashlib.sha1(l['text'].encode()).hexdigest()[:8]}"; src=R/'build/voice'/picks[key][1]; o=R/'build/voice'/(src.stem+'_x11.wav')
    if not o.exists(): subprocess.run(['ffmpeg','-y','-loglevel','error','-i',str(src),'-af','silenceremove=start_periods=1:start_threshold=-48dB,areverse,silenceremove=start_periods=1:start_threshold=-48dB,areverse,rubberband=tempo=1.1:formant=preserved,aresample=48000,equalizer=f=180:t=q:w=1:g=1.5,equalizer=f=3500:t=q:w=1.2:g=1.2,deesser=i=0.25,acompressor=threshold=-20dB:ratio=2:attack=12:release=160','-ac','1',str(o)],check=True)
    a,_=sf.read(o); a=a/np.sqrt(np.mean(a[np.abs(a)>.02]**2))*.12; n=300; a[:n]*=np.linspace(0,1,n); a[-n:]*=np.linspace(1,0,n); txt=re.sub(r'\s+',' ',re.sub(r'\[.*?\]','',l['text'])).strip().replace('Al-Hitan','Al Hitan')
    return a,V.align({'dictionary':DIC,'say':SAY},a,SR,txt)
def mouth(v,lines):
    h=SR//60; n=len(v)//h; e=np.sqrt((v[:n*h].reshape(n,h)**2).mean(1)); e=np.convolve(e,[.25,.5,.25],'same'); o=np.clip((e/np.percentile(e[e>e.max()*.08],88)-.12)/.88,0,1)**.7; sh=['a']*n
    for l in lines:
        for w in l['words']:
            c=re.sub('[^a-z]','',w['w'].lower()) or 'a'
            for i in range(int(w['t']*60),min(n,int(w['e']*60)+1)):
                x=c[min(len(c)-1,max(0,int((i/60-w['t'])/max(.01,w['e']-w['t'])*len(c))))]; sh[i]='m' if x in 'mbpfv' else 'o' if x in 'ouwq' else 'e' if x in 'eiysztc' else 'a'
                if x in 'mbp': o[i]*=.15
    return {'o':[round(float(x),2) for x in np.convolve(o,[.2,.6,.2],'same')],'s':''.join(sh)}
for p in cfg['parts']:
    if args and p['id'] not in args: continue
    for cut in('short','long'):
        t=cfg['lead']; lines=[]; buf=[]
        for l in p['lines']:
            if l.get('only',cut)!=cut or only and l['id'] not in only: continue
            a,w=line(p['id'],l); lines.append({'id':l['id'],'t':round(t,3),'e':round(t+len(a)/SR,3),'words':[dict(w=x['w'],t=round(x['t']+t,3),e=round(x['e']+t,3)) for x in w]}); buf.append((t,a)); t+=len(a)/SR+l['pause']
        dur=float(np.ceil((lines[-1]['e']+cfg['tail'])*30)/30); v=np.zeros(int(round(dur*SR)))
        for s,a in buf: i=int(s*SR); v[i:i+len(a)]+=a
        o=R/'build'/f"{p['id']}-{cut}"; o.mkdir(exist_ok=True); sf.write(o/'voice.wav',v,SR,subtype='FLOAT'); (o/'timing.json').write_text(json.dumps({'duration':dur,'lines':lines})); (o/'mouth.json').write_text(json.dumps(mouth(v,lines))); print(p['id'],cut,round(dur,1),'s')
        if only: print([(x['w'],x['t'],x['e']) for x in lines[0]['words']])
