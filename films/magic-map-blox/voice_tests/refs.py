import soundfile as sf
from kokoro_onnx import Kokoro
m='/home/user/lemo-opuscar/films/history-shorts/models/'; k=Kokoro(m+'kokoro-v1.0.onnx',m+'voices-v1.0.bin')
t="Oh! You are not going to believe this. I was just sitting there, minding my own business, when the whole thing started to move! What would you have done?"
for v in ('am_puck','am_fenrir','bm_fable','af_bella','af_nova','af_heart'): a,r=k.create(t,voice=v,speed=1.08); sf.write(f'r_{v}.wav',a,r); print(v,len(a)/r)
