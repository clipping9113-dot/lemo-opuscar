# Episode 2 prep (nothing built yet; wait for the user's go-ahead)

**Request:** next Magic Map video in the Roblox-style 3D look used before, with Fable as a Roblox-style character on screen telling the story.
**Idea on the list:** "I Spilled Water on the Sahara". Format as episode 1: one long widescreen film in parts, each part also a vertical Short.
**Voice:** Heart (af_heart). The fast voice is only for "In this town".

## Ready here
- `blox.js`, `kit.js`, `index.html`: copies of the approved look (`../in-this-town-blox`): avatars, printed faces, blocks, studs, trees, clouds.
- To reuse from `../magic-map`: voice and mouth timing (`engine/voice_cli.py`), mixer, music, map data, title cards, join, checks.

## Fable as a blocky character (design to try first)
Plum body, cream dotted belly printed on the torso, cream muzzle, round ears, dark nose, whiskers, yellow scarf with orange tail, flat block tail.

## Facts checked
- Sahara was green roughly 11,000 to 5,000 years ago, with lakes, hippos and crocodiles. (nature.com/scitable, pmc.ncbi.nlm.nih.gov/articles/PMC3021035)
- Saharan dust carries about 22,000 tons of phosphorus a year to the Amazon, 2007-2013 satellite data. (NASA Goddard, 2015)
- Much of it comes from the Bodele Depression in Chad, an ancient lake bed. (NASA Goddard)
- Wadi Al-Hitan, Egypt: fossil whales with hind legs, UNESCO site since 2005. (whc.unesco.org/en/list/1186)
- Cave of Swimmers, SW Egypt: painted swimming figures; age estimates differ, about 6,000 to 9,000 years. (Wikipedia, Live Science)

## Watch out
- 3D is slow: the 5 s clip took about 3 minutes. At that speed, an episode as long as episode 1 in both shapes is roughly 6 to 7 hours of rendering. Test a short shot and speed it up before a full render.

## Fable voice
User picked voice A (Chatterbox Turbo, guide r4_low.wav, temp 0.8, seed 1; see voice_tests/). Speed CONFIRMED: 1.1x (rubberband tempo=1.1, pitch unchanged). Use for Fable from episode 2 onward; "In this town" keeps its own voice.

## Episode 2 status
- User's script is final in ep2/make_script.py (three accuracy tweaks; recaps only in Shorts). Look test: out/ep2_look_test.mp4 (opening line). 
- Render speed at 1920x1080: about 0.95 frames a second with 4 workers. Look for a speed-up before the full render.
- User approved the look, the full build, and saving to the public GitHub (branch claude/magic-map-ep2, with save.sh).
- YouTube visibility: PUBLIC (user, confirmed). Prepare the posts, show them, publish only after the user says yes to the drafts. TikTok: captions only, the user posts.

## Finishing order (28 Dec)
1. `sh engine/render.sh <jobs>` (skips finished ones) -> output/parts; ~2 frames/s
2. `history-shorts/.venv/bin/python engine/join.py` (cards sound, .srt files, chapters) then `npx ffmpeg-skill edit $(cat build/order.txt) -o output/magic_map_ep2_full.mp4 --crf 23`
3. `engine/check.py p1-long-wide ...`; `python3 ep2/post.py` again (fills chapters into the description)
4. Upload to vidIQ, PUBLIC drafts, show them, publish only after the user's yes. TikTok: user posts.

## Shorts longer than 60 s
Each Short ends with a vertical end card: `ep2/outro.json` (Fable's teaser lines), `cards/mouths.mjs` (mouth poses), `engine/outro.py cards|join oN`. Voice: `SCRIPT=ep2/outro.json` with voice.py, assemble.py, timing.py. Final files: `output/fable_ep2_part1..5.mp4` (63.3, 65.8, 63.9, 66.6, 65.8 s).
