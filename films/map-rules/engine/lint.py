"""Checks a script against FORMULA.md before any voice or picture is made. lint.py ep/x.json"""
import json,re,sys
from pathlib import Path
c=json.loads(Path(sys.argv[1]).read_text()); L=c['lines']; W=lambda s:re.findall(r"[\w'-]+",s); bad=0
def ck(n,ok,why=''):
    global bad; bad+=not ok; print(('ok    ' if ok else 'FIX   ')+n+(' - '+str(why) if why!='' else ''))
f=re.split(r'(?<=[.!?]) ',L[0]['text'])[0]; words=sum(len(W(l['text'])) for l in L); est=words/3.55+sum(l['pause'] for l in L); lo,hi=c['target_seconds']; T=' '.join(l['text'] for l in L).lower()
ck('title has the rule and "every"',re.search(r'\bevery\b',c['title'],re.I),c['title']); ck('title 60 characters or fewer',len(c['title'])<=60,len(c['title']))
ck('first sentence 12 words or fewer',len(W(f))<=12,f); ck('first sentence states the rule (every / all / no)',re.search(r'\b(every|all|no)\b',f,re.I))
ck('on-screen hook 2 lines, 18 letters each at most',len(c['hook'])==2 and all(len(h)<=18 for h in c['hook']),c['hook'])
ck(f'length {lo}-{hi} s',lo<=est<=hi,f'about {est:.0f} s, {words} words')
ck('no sentence over 18 words',not(x:=[l['id'] for l in L for q in re.split(r'(?<=[.!?]) ',l['text']) if len(W(q))>18]),x)
o=[l for l in L if l['who']!='F']; ck('places talk back: 4+ lines, 3+ voices',len(o)>=4 and len({l['who'] for l in o})>=3,f"{len(o)} lines, {len({l['who'] for l in o})} voices")
g=[i for i,l in enumerate(L) if l['who']!='F']; ck('a place speaks in the first 3 lines',g and g[0]<=2)
ck('no recap, intro, part number or subscribe plea',not(x:=re.findall(r"last time|previously|i'm fable|my name is|part \w+|subscribe|follow me|welcome",T)),x)
ck('2+ sourced facts',len(c.get('facts',[]))>=2 and all(x['source'].startswith('http') for x in c['facts']),len(c.get('facts',[]))); ck('question for the comments about the viewer\'s own place',re.search(r'\byour (state|country|home)\b',c.get('question',''),re.I),c.get('question'))
short=c.get('format')=='short'   # 30 to 42 s facts format: no true-story part, under TikTok's pay line on purpose
ids=[l['id'] for l in L]; x=c.get('explain'); short or ck('the real reason comes in the last half, before the turn',x in ids and .5<=ids.index(x)/len(ids)<=.9,x); short or ck('one everyday comparison',re.search(r'\b(like|as if|imagine)\b',T)); short or ck('longer than TikTok\'s one minute',lo>=61,lo)
post=Path(sys.argv[1]).with_name(c['id']+'_post.md'); P=post.read_text().lower() if post.exists() else ''; q=[w.lower() for w in c.get('search',[])]; ck('search words are in the title, the voice and the post text',q and all(w in c['title'].lower() and w in T and w in P for w in q),q)
old=[json.loads(f.read_text()) for f in Path(sys.argv[1]).parent.glob('*.json') if f.resolve()!=Path(sys.argv[1]).resolve()]; same=[o['id'] for o in old if len({l['text'] for l in o['lines']}&{l['text'] for l in L})>1]; ck('no lines reused from another episode',not same,same); ck('last line leads back into the first (check by ear)',True,f"\"{L[-1]['text']}\" -> \"{f}\""); print('READY' if not bad else f'{bad} TO FIX'); sys.exit(bool(bad))
