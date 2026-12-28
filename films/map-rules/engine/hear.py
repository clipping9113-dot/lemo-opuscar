"""What a listener hears: transcribe the finished file and list script words that went missing. hear.py ep/x.json output/x.mp4"""
import json,os,re,subprocess,sys,numpy as np
from pathlib import Path
from faster_whisper import WhisperModel
W=WhisperModel(os.environ.get('VOICES',str(Path(__file__).resolve().parent.parent/'build/models'))+'/fw',device='cpu',compute_type='int8',cpu_threads=4)
a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',sys.argv[2],'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
h=' '.join(x.text.strip() for x in W.transcribe(a,language='en',beam_size=2)[0]); print(h); n=lambda s:re.sub(r"[^a-z ]",'',s.lower().replace('-',' ')).split(); print('not heard:',[w for w in n(' '.join(l['text'] for l in json.load(open(sys.argv[1]))['lines'])) if w not in n(h)])
