"""The "In this town" narrator. Reads lines.txt (one spoken line per row) and writes voice/l1.mp3, l1.json, l2...
Needs internet and edge-tts:  uv run --with edge-tts python films/in-this-town-blox/voice.py
These settings are the channel's voice. mix.py then speeds the voice up by SPEED (1.4) in timing.js with the pitch kept."""
import asyncio, json, os, edge_tts
VOICE, RATE, PITCH = 'en-US-AndrewMultilingualNeural', '+15%', '+30Hz'
H = os.path.dirname(os.path.abspath(__file__))
async def line(i, text):
    for attempt in range(5):   # the service sometimes drops the connection
        try:
            audio, words = b'', []
            async for c in edge_tts.Communicate(text, VOICE, rate=RATE, pitch=PITCH, boundary='WordBoundary').stream():
                if c['type'] == 'audio': audio += c['data']
                elif c['type'] == 'WordBoundary': words.append({'w': c['text'], 't': c['offset'] / 1e7, 'e': (c['offset'] + c['duration']) / 1e7})
            if audio and words: break
        except Exception as e:
            if attempt == 4: raise
            await asyncio.sleep(2 * (attempt + 1))
    else: raise SystemExit(f'no audio for line {i}')
    open(f'{H}/voice/l{i}.mp3', 'wb').write(audio); json.dump(words, open(f'{H}/voice/l{i}.json', 'w')); print(i, len(words), 'words', text)
async def main():
    os.makedirs(f'{H}/voice', exist_ok=True)
    for i, t in enumerate([l.strip() for l in open(f'{H}/lines.txt') if l.strip()], 1): await line(i, t)
asyncio.run(main())
