"""Writes the HyperFrames chapter cards: two pieces of felt, a seam that sews itself shut, a title, and Fable peeking in."""
import json
from pathlib import Path
R = Path(__file__).resolve().parent; parts = json.loads((R.parent / 'ep1/script.json').read_text())['parts']
look = {'p2': ('#f2655a', '#ee8b3d', 'worry'), 'p3': ('#2f5f59', '#5f9a78', 'shock'), 'p4': ('#22305c', '#34487f', 'sly'), 'p5': ('#ee8b3d', '#f6b42c', 'firm')}
def page(d, a, b, pose, title, sub=''):
    size = 150 if len(title) < 18 else 124 if len(title) < 26 else 116
    return f"""<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=1920, height=1080"><script src="assets/gsap.min.js"></script><style>
@font-face{{font-family:Bri;src:url(assets/bricolage-grotesque-latin-800-normal.woff2);font-weight:800}}
*{{margin:0;padding:0;box-sizing:border-box}}html,body{{width:1920px;height:1080px;overflow:hidden;background:#3a1c2b}}#root{{position:relative;width:1920px;height:1080px;overflow:hidden;font-family:Bri;font-weight:800}}
.felt{{position:absolute;left:0;width:1920px;height:660px;background-image:radial-gradient(rgba(255,248,230,.13) 3px,transparent 3.6px);background-size:26px 26px}}#a{{top:-140px;background-color:{a}}}#b{{top:520px;background-color:{b}}}
svg{{position:absolute;inset:0}}#title{{position:absolute;left:110px;top:{(170 if len(title) > 25 else 250) if not sub else 170}px;width:1240px;font-size:{size}px;line-height:1.02;color:#fffaf0;letter-spacing:-.02em;text-shadow:0 8px 0 #3a1c2b}}#sub{{position:absolute;left:114px;top:660px;width:1100px;font-size:76px;line-height:1.08;color:#fffaf0;text-shadow:0 6px 0 #3a1c2b}}#f{{position:absolute;left:1130px;top:190px;width:900px}}
</style></head><body><div id="root" data-composition-id="main" data-start="0" data-duration="{d}" data-width="1920" data-height="1080"><div id="scene" class="clip" data-start="0" data-duration="{d}" data-track-index="0" style="position:absolute;inset:0"><div id="a" class="felt"></div><div id="b" class="felt"></div>
<svg viewBox="0 0 1920 1080">{''.join(f'<path class="st" d="M{40 + i * 96} 498L{76 + i * 96} 582" stroke="#3a1c2b" stroke-opacity=".45" stroke-width="20" stroke-linecap="round" transform="translate(6 9)"/><path class="st" d="M{40 + i * 96} 498L{76 + i * 96} 582" stroke="#fff8e6" stroke-width="18" stroke-linecap="round"/>' for i in range(20))}</svg>
<img id="f" src="assets/{pose}.png"><div id="title">{title}</div><div id="sub">{sub}</div></div></div><script>
window.__timelines=window.__timelines||{{}};const tl=gsap.timeline({{paused:true}});
tl.fromTo('#a',{{y:-70}},{{y:0,duration:.5,ease:'back.out(1.56)'}},0).fromTo('#b',{{y:70}},{{y:0,duration:.5,ease:'back.out(1.56)'}},0);
tl.fromTo('.st',{{scale:0,transformOrigin:'50% 50%'}},{{scale:1,duration:.3,ease:'back.out(1.56)',stagger:.022}},.1);
tl.fromTo('#title',{{y:60,opacity:0}},{{y:0,opacity:1,duration:.42,ease:'back.out(1.56)'}},.16).fromTo('#sub',{{y:50,opacity:0}},{{y:0,opacity:1,duration:.42,ease:'back.out(1.56)'}},{'.9' if sub else '.2'});
tl.fromTo('#f',{{y:760,rotation:7}},{{y:0,rotation:0,duration:.55,ease:'back.out(1.4)'}},.28).to('#f',{{rotation:-1.6,duration:{d}-.95,ease:'sine.inOut'}},.9);
window.__timelines['main']=tl;tl.seek(0);</script></body></html>"""
for p in parts[1:]: (R / f"{p['id']}.html").write_text(page(2.2, *look[p['id']], p['card']))
(R / 'end.html').write_text(page(6, '#3a1c2b', '#22305c', 'worry', 'Who has the red thread?', 'Tell me what to change on the map next.')); (R / 'index.html').write_text((R / 'p2.html').read_text())
