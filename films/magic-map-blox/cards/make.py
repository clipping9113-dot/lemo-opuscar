"""Block-style HyperFrames chapter cards: studded bricks drop into a wall, the title stamps on, Fable pops up."""
import json
from pathlib import Path
R=Path(__file__).resolve().parent; parts=json.loads((R.parent/'ep2/script.json').read_text())['parts']
look={'p2':(('#2f9fe8','#3dadf0','#268bd2'),'happy'),'p3':(('#f0b63a','#f7c655','#e2a32a'),'whisper'),'p4':(('#9a86b4','#a893c0','#8875a3'),'worry'),'p5':(('#e2763a','#ee8b4a','#d0652c'),'shock')}
def page(d,cs,pose,title,sub='',n=0):
    b=[]; w,h=240,120
    for r in range(9):
        for c in range(-1,9):
            x=c*w+(r%2)*w//2; y=1080-(r+1)*h; k=cs[(r*7+c*3+r*c)%3]; b.append(f'<div class="b" style="left:{x}px;top:{y}px;background:{k}">'+''.join(f'<i style="left:{22+q*56}px;background:{k}"></i>' for q in range(4))+'</div>')
    size=170 if len(title)<17 else 150 if len(title)<22 else 122
    return f"""<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=1920, height=1080"><script src="assets/gsap.min.js"></script><style>
@font-face{{font-family:Lil;src:url(assets/lilita.woff2)}}*{{margin:0;padding:0;box-sizing:border-box}}html,body{{width:1920px;height:1080px;overflow:hidden;background:#1b1420}}#root{{position:relative;width:1920px;height:1080px;overflow:hidden;font-family:Lil}}
.b{{position:absolute;width:236px;height:117px;border-radius:9px;box-shadow:inset 0 7px 0 rgba(255,255,255,.22),inset 0 -10px 0 rgba(0,0,0,.14)}}.b i{{position:absolute;top:-15px;width:36px;height:17px;border-radius:7px 7px 0 0;box-shadow:inset 0 5px 0 rgba(255,255,255,.28)}}
#v{{position:absolute;inset:0;background:radial-gradient(circle at 34% 50%,rgba(27,20,32,.42),rgba(27,20,32,.05) 60%)}}.t{{position:absolute;left:110px;color:#fff;line-height:1.02;-webkit-text-stroke:26px #1b1420;paint-order:stroke fill}}#n{{top:{200 if sub else 250}px;font-size:76px;color:#ffc92e;-webkit-text-stroke-width:18px}}#title{{top:{190 if sub else 350}px;width:1230px;font-size:{size}px}}#sub{{top:640px;width:1150px;font-size:84px;color:#ffd84a;-webkit-text-stroke-width:20px}}#f{{position:absolute;left:1130px;top:70px;width:870px}}
</style></head><body><div id="root" data-composition-id="main" data-start="0" data-duration="{d}" data-width="1920" data-height="1080"><div id="scene" class="clip" data-start="0" data-duration="{d}" data-track-index="0" style="position:absolute;inset:0">{''.join(b)}<div id="v"></div><img id="f" src="assets/{pose}.png"><div class="t" id="n">{f'PART {n}' if n else ''}</div><div class="t" id="title">{title}</div><div class="t" id="sub">{sub}</div></div></div><script>
window.__timelines=window.__timelines||{{}};const tl=gsap.timeline({{paused:true}});
tl.fromTo('.b',{{y:-1250}},{{y:0,duration:.42,ease:'power3.out',stagger:.0042}},0).fromTo('#v',{{opacity:0}},{{opacity:1,duration:.3}},.3);
tl.fromTo('#n',{{opacity:0,x:-60}},{{opacity:1,x:0,duration:.35,ease:'back.out(1.5)'}},.42).fromTo('#title',{{scale:1.35,opacity:0,transformOrigin:'30% 50%'}},{{scale:1,opacity:1,duration:.36,ease:'back.out(1.5)'}},.5).fromTo('#sub',{{y:50,opacity:0}},{{y:0,opacity:1,duration:.42,ease:'back.out(1.5)'}},1.1);
tl.fromTo('#f',{{y:1000,rotation:6}},{{y:0,rotation:0,duration:.55,ease:'back.out(1.35)'}},.45).to('#f',{{rotation:-1.4,duration:{d}-1.05,ease:'sine.inOut'}},1.02);
window.__timelines['main']=tl;tl.seek(0);</script></body></html>"""
for i,p in enumerate(parts[1:],2): (R/f"{p['id']}.html").write_text(page(2.4,*look[p['id']],p['card'],n=i))
(R/'end.html').write_text(page(7,('#5cc53f','#6dd050','#4db334'),'sly','What should I change next?','Tell me in the comments!')); (R/'index.html').write_text((R/'p2.html').read_text())
