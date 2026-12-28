"""Watch a public YouTube video with Gemini's free plan. watch.py <video id> <out.md> ["question"]   (the key is added by the environment, never stored here)"""
import json, sys, time, urllib.request, urllib.error
vid, out = sys.argv[1:3]
Q = sys.argv[3] if len(sys.argv) > 3 else """Watch this whole video, picture and sound. Report only what is really in it; write "not shown" where something is missing. Give timestamps.
1. Length, and a one-paragraph summary.
2. EVERY concrete step of the method in order: tools, settings, numbers, prompts (quote prompts shown on screen or read aloud word for word as far as readable).
3. Script, hook, pacing, visuals, sound, title, thumbnail and posting advice, each with the exact claim.
4. Results claimed (views, money, dates) and what proof is shown on screen.
5. Mistakes, warnings, rejections and appeals described.
6. Paid products, sponsors or affiliate links promoted.
7. What the example videos shown look like (style, length, captions, characters)."""
body = {'contents': [{'parts': [{'file_data': {'file_uri': f'https://www.youtube.com/watch?v={vid}'}}, {'text': Q}]}], 'generationConfig': {'temperature': .2, 'mediaResolution': 'MEDIA_RESOLUTION_LOW'}}
for m in ('gemini-flash-latest', 'gemini-3.6-flash', 'gemini-2.5-flash', 'gemini-flash-lite-latest'):
    try:
        t = time.time(); r = json.load(urllib.request.urlopen(urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent', json.dumps(body).encode(), {'Content-Type': 'application/json'}), timeout=280))
        c = r['candidates'][0]; txt = ''.join(p.get('text', '') for p in c.get('content', {}).get('parts', []))
        if not txt: print(vid, m, 'empty', c.get('finishReason')); continue
        open(out, 'w').write(txt); print(vid, m, f'{time.time() - t:.0f}s', c.get('finishReason'), len(txt), 'letters', r['usageMetadata'].get('promptTokenCount'), 'tokens'); break
    except urllib.error.HTTPError as e: print(vid, m, e.code, e.read().decode()[:300])
    except Exception as e: print(vid, m, repr(e)[:200])
