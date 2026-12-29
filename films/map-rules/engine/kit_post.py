"""After a video passes its checks: copies it, makes the posting kit, saves the chosen takes. kit_post.py <ep> <cover second> <ISO time> [send]
Without "send" the YouTube upload is a dry run. TikTok goes through vidIQ (RESUME.md)."""
import json,re,shutil,subprocess as sp,sys
from pathlib import Path
R=Path(__file__).resolve().parent.parent; F=Path('/mnt/project-files/fable'); e,cov,when=sys.argv[1:4]; B=R/'build'/e; v=F/f'fable_{e}_v1.mp4'; K=F/f'{e}-post'; K.mkdir(exist_ok=True)
shutil.copyfile(R/f'output/{e}.mp4',v); sp.run(['ffmpeg','-y','-loglevel','error','-ss',cov,'-i',str(v),'-frames:v','1','-q:v','2',str(K/'cover.jpg')],check=True)
post=(R/f'ep/{e}_post.md').read_text(); (K/'posting-sheet.md').write_text(post.replace('(script only, no video yet)',f'(video: {v.name})'))
ts=lambda s:f"{int(s//3600):02}:{int(s//60%60):02}:{int(s%60):02},{int(round(s%1*1000))%1000:03}"; out=[]
for l in json.loads((B/'timing.json').read_text())['lines']:
    g=[]
    for w in l['words']:
        g.append(w)
        if len(g)>=7 or re.search(r'[.!?]$',w['w']): out.append(g); g=[]
    if g: out.append(g)
(K/'subtitles.srt').write_text('\n'.join(f"{i}\n{ts(g[0]['t'])} --> {ts(g[-1]['e'])}\n{' '.join(w['w'] for w in g)}\n" for i,g in enumerate(out,1)))
T=R/'takes'/e; T.mkdir(parents=True,exist_ok=True); shutil.copy(B/'mouth.json',T/'mouth.json')
for p in B.glob('pick_*'): shutil.copy(p.read_text(),T)
c=json.loads((R/f'ep/{e}.json').read_text()); d=re.search(r'\*\*Description:\*\*\n(.*?)\n\n\*\*Audience',post,re.S)[1]
r=sp.run([sys.executable,str(F.parent/'youtube-scheduler/upload.py'),'--channel','fable','--video',str(v),'--title',c['title'],'--description',d,'--tags',','.join(c['search']+['geography','maps','us states','fable the otter']),'--publish-at',when]+([] if 'send' in sys.argv else ['--dry-run']),capture_output=True,text=True); print(r.stdout[-900:],r.stderr[-500:]); print(v.stat().st_size,re.search(r'\*\*Caption:\*\* (.*)',post)[1])
