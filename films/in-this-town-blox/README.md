# "In this town": the channel's look and voice

Use this look for every "In this town" video. Start a new one by copying this folder.

**Voice (only for "In this town" videos):** `en-US-AndrewMultilingualNeural`, rate +15%, pitch +30Hz, then 1.4x faster with the pitch kept. Set in `voice.py` and `timing.js`. All other videos use Heart.

**Look**
- Avatars: block torso, one-piece arms and legs, rounded head, smooth plastic. Arms turn only at the shoulder.
- Faces: flat and printed, solid black eyes with one white shine. They blink, look around and talk.
- Clothes are printed on the body. Hair, hats and moustaches are separate pieces.
- Town: studded green ground, brick walls, stepped roofs with studs, block trees, hedges, clouds and lamps.
- Shoes: stacked bricks with straight laces.
- Soft sun, contact shadows, light background blur, moving camera.
- Captions: Lilita One, white, key words in yellow.

**Sound:** no sounds on cuts or text, nothing like a gunshot, no clicks, nothing louder than the voice.

**Files:** `blox.js` characters, shoes, houses, trees; `kit.js` shared helpers, mailbox, pizza; `main.js` scene and shots; `timing.js` cuts and captions; `lines.txt` spoken words; `mix.py` voice, tune, effects; `stories/` the two shoes scripts from the earlier Roblox tool (its MIT licence is beside them).

**Make the video:** `uv run --with edge-tts python films/in-this-town-blox/voice.py`, then `sh films/in-this-town-blox/build.sh` (about 3 minutes for 5 seconds).
