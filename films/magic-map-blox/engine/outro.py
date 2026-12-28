"""Vertical end cards that lengthen the Shorts past 60 s. outro.py cards | render oN | join oN"""
import json,sys,re,subprocess
from pathlib import Path
import numpy as np,soundfile as sf
R=Path(__file__).resolve().parent.parent; B=R/'build'; C=R/'cards'; SR=48000; D={p['id']:p for p in json.loads((R/'ep2/outro.json').read_text())['parts']}; run=lambda *a:subprocess.run([str(x) for x in a],check=True)
COL={'o1':('#2f9fe8','#3dadf0','#268bd2'),'o2':('#f0b63a','#f7c655','#e2a32a'),'o3':('#9a86b4','#a893c0','#8875a3'),'o4':('#e2763a','#ee8b4a','#d0652c'),'o5':('#5cc53f','#6dd050','#4db334')}
def caps(ws):
    o=[];c=[]
    for w in ws:
        c.append(w)
        if w['w'][-1] in '.?!,' or len(' '.join(x['w'] for x in c))>14: o.append(c); c=[]
    o+=[c] if c else []; r=[]
    for c in o:
        if r and len(c)==1 and r[-1][-1]['w'][-1] not in '.?!,': r[-1]+=c
        else: r.append(c)
    return r
def page(k):
    p=D[k]; T=json.loads((B/f'{k}-short/timing.json').read_text()); M=json.loads((B/f'{k}-short/mouth.json').read_text())['o']; d=T['duration']; cs=COL[k]; b=[]; w,h=240,120
    for r in range(16):
        for c in range(-1,5):
            x=c*w+(r%2)*w//2; y=1920-(r+1)*h; q=cs[(r*7+c*3+r*c)%3]; b.append(f'<div class="b" style="left:{x}px;top:{y}px;background:{q}">'+''.join(f'<i style="left:{22+i*56}px;background:{q}"></i>' for i in range(4))+'</div>')
    cp=caps(T['lines'][0]['words']); js=[]; last=None
    for i,c in enumerate(cp):
        e=min(cp[i+1][0]['t']-.04 if i+1<len(cp) else 1e9,c[-1]['e']+.22); js.append(f"tl.set('#c{i}',{{opacity:1}},{c[0]['t']-.04:.3f}).fromTo('#c{i}',{{scale:1.14}},{{scale:1,duration:.13}},{c[0]['t']-.04:.3f}).set('#c{i}',{{opacity:0}},{e:.3f});")
    for f in range(0,int(d*30),2):
        v=M[min(len(M)-1,f*2)]; m=0 if v<.16 else 40 if v<.55 else 85
        if m!=last: js.append(''.join(f"tl.set('#m{q}',{{opacity:{int(q==m)}}},{f/30:.3f});" for q in(0,40,85))); last=m
    n=len(p['card']); size=170 if n<14 else 140
    return f"""<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=1080, height=1920"><script src="assets/gsap.min.js"></script><style>
@font-face{{font-family:Lil;src:url(assets/lilita.woff2)}}*{{margin:0;padding:0;box-sizing:border-box}}html,body{{width:1080px;height:1920px;overflow:hidden;background:#1b1420}}#root{{position:relative;width:1080px;height:1920px;overflow:hidden;font-family:Lil}}
.b{{position:absolute;width:236px;height:117px;border-radius:9px;box-shadow:inset 0 7px 0 rgba(255,255,255,.22),inset 0 -10px 0 rgba(0,0,0,.14)}}.b i{{position:absolute;top:-15px;width:36px;height:17px;border-radius:7px 7px 0 0;box-shadow:inset 0 5px 0 rgba(255,255,255,.28)}}
#v{{position:absolute;inset:0;background:radial-gradient(circle at 50% 22%,rgba(27,20,32,.42),rgba(27,20,32,.05) 60%)}}.t{{position:absolute;left:60px;width:960px;text-align:center;color:#fff;line-height:1;-webkit-text-stroke:26px #1b1420;paint-order:stroke fill}}#n{{top:190px;font-size:92px;color:#ffc92e;-webkit-text-stroke-width:20px}}#title{{top:300px;font-size:{size}px}}#sub{{top:{300+size*2+28}px;font-size:76px;color:#ffd84a;-webkit-text-stroke-width:19px}}
#f{{position:absolute;left:15px;top:640px;width:1050px;height:1260px}}#f img{{position:absolute;inset:0;width:1050px}}.c{{position:absolute;left:0;width:1080px;top:1378px;text-align:center;color:#fff;font-size:104px;line-height:1;white-space:nowrap;opacity:0;-webkit-text-stroke:24px #1b1420;paint-order:stroke fill;filter:drop-shadow(0 7px 8px rgba(0,0,0,.35))}}
</style></head><body><div id="root" data-composition-id="main" data-start="0" data-duration="{d:.4f}" data-width="1080" data-height="1920"><div id="scene" class="clip" data-start="0" data-duration="{d:.4f}" data-track-index="0" style="position:absolute;inset:0">{''.join(b)}<div id="v"></div><div id="f">{''.join(f'<img id="m{q}" src="assets/{p["pose"]}_{q}.png">' for q in (0,40,85))}</div><div class="t" id="n">{p['n']}</div><div class="t" id="title">{p['card']}</div><div class="t" id="sub">{p['sub']}</div>{''.join(f'<div class="c" id="c{i}" style="font-size:{min(104,int(880/(.56*len(" ".join(x["w"] for x in c)))))}px">{" ".join(x["w"] for x in c).upper()}</div>' for i,c in enumerate(cp))}</div></div><script>
window.__timelines=window.__timelines||{{}};const tl=gsap.timeline({{paused:true}});
tl.fromTo('.b',{{y:-2050}},{{y:0,duration:.36,ease:'power3.out',stagger:.0026}},0).fromTo('#v',{{opacity:0}},{{opacity:1,duration:.3}},.2);
tl.fromTo('#n',{{opacity:0,y:-60}},{{opacity:1,y:0,duration:.3,ease:'back.out(1.5)'}},.36).fromTo('#title',{{scale:1.35,opacity:0}},{{scale:1,opacity:1,duration:.34,ease:'back.out(1.5)'}},.42).fromTo('#sub',{{y:50,opacity:0}},{{y:0,opacity:1,duration:.4,ease:'back.out(1.5)'}},{d-2.6:.2f});
tl.fromTo('#f',{{y:1350,rotation:6,transformOrigin:'50% 100%'}},{{y:0,rotation:0,duration:.46,ease:'back.out(1.3)'}},.24).to('#f',{{rotation:-2,duration:1.1,ease:'sine.inOut',repeat:{int((d-.8)/1.1)},yoyo:true}},.75);
{''.join(js)}window.__timelines['main']=tl;tl.seek(0);</script></body></html>"""
if sys.argv[1]=='cards':
    for k in D: (C/f'{k}.html').write_text(page(k)); print(k,json.loads((B/f'{k}-short/timing.json').read_text())['duration'],[' '.join(x['w'] for x in c) for c in caps(json.loads((B/f'{k}-short/timing.json').read_text())['lines'][0]['words'])])
elif sys.argv[1]=='join':
    sys.path.insert(0,str(R/'ep2')); import music as M; G={'o1':(60,64,67,72,76,79),'o2':(57,62,65,69,74,77),'o3':(53,60,65,69,72,77),'o4':(55,59,62,67,71,74),'o5':(60,64,67,72,76,79)}
    lufs=lambda f:float(re.findall(r'I: +(-[0-9.]+) LUFS',subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',str(f),'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr)[-1])
    for k in sys.argv[2:]:
        i=k[1]; q=B/f'{k}-short'; v,_=sf.read(q/'voice.wav'); N=len(v); sf.write(q/'v2.wav',np.stack([v,v],1),SR); g=10**((-14.4-lufs(q/'v2.wav'))/20); o=np.zeros(N); x=np.arange(int(1.2*SR))/SR
        for j,m in enumerate(G[k]): f=M.F(m); M.put(o,sum(np.sin(2*np.pi*f*n*x)/n**1.4*np.exp(-x*(3+1.6*n)) for n in range(1,6))*M.edges(len(x),.01,.4,SR),(.06+j*.09)*SR,.5)
        y=np.arange(N)/SR; o+=sum(np.sin(2*np.pi*M.F(m-12)*y) for m in G[k][:3])*.1*M.edges(N,.3,.8,SR); o/=np.abs(o).max(); a=v*g+o*.05; a=np.tanh(a/.8*1.0)*.8 if np.abs(a).max()>.8 else a; sf.write(q/'mix.wav',np.stack([a,a],1),SR); print(k,'card LUFS',lufs(q/'mix.wav'),'peak dB',round(20*np.log10(np.abs(a).max()),1))
        s=R/f'output/parts/p{i}-short-tall.mp4'; c=q/'card.mp4'
        run('ffmpeg','-y','-loglevel','error','-i',B/f'cards/{k}.mp4','-vf','format=yuv420p','-t',N/SR,'-c:v','libx264','-preset','fast','-crf','20','-maxrate','10M','-bufsize','20M','-r','30','-video_track_timescale','30000','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv','-an',c)
        run('ffmpeg','-y','-loglevel','error','-i',s,'-map','0:v','-c','copy','-an',q/'body.mp4'); (q/'l.txt').write_text(f"file '{q/'body.mp4'}'\nfile '{c}'\n")
        m0,_=sf.read(B/f'p{i}-short/mix.wav',always_2d=True); T=json.loads((B/f'p{i}-short/timing.json').read_text())['duration']; n0=round(T*SR); m0=np.vstack([m0,np.zeros((max(0,n0-len(m0)),m0.shape[1]))])[:n0]; m0=np.repeat(m0,2,1) if m0.shape[1]==1 else m0; m0[-480:]*=np.linspace(1,0,480)[:,None]; sf.write(q/'full.wav',np.vstack([m0,np.stack([a,a],1)]),SR)
        run('ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',q/'l.txt','-i',q/'full.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',R/f'output/fable_ep2_part{i}.mp4')
        srt=(R/f'output/short_{i}.srt').read_text().split('\n\n\n')[0]; W=json.loads((q/'timing.json').read_text())['lines'][0]['words']; body=[x for x in re.split(r'\n\s*\n',srt.strip()) if x.strip() and not x.startswith('9')] if 0 else re.split(r'\n\s*\n',srt.strip()); body=body[:len(json.loads('[]')) or len(body)]
        ts=lambda s:f'{int(s//3600):02}:{int(s%3600//60):02}:{int(s%60):02},{int(round(s%1*1000))%1000:03}'; body=[z for z in body if int(z.split(chr(10))[1][3:5])*60+float(z.split(chr(10))[1][6:12].replace(',','.'))<T]; n=len(body); c=[]
        for w in W:
            c.append(w); t=' '.join(z['w'] for z in c)
            if w['w'][-1] in '.?!' or len(t)>40: n+=1; body.append(f"{n}\n{ts(T+c[0]['t'])} --> {ts(T+c[-1]['e']+.12)}\n{t}"); c=[]
        (R/f'output/short_{i}.srt').write_text('\n\n'.join(body)+'\n')
