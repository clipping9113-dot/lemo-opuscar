# Paused work: pick up here

Asked for: "do everything you think will optimize our output". Paused by the user. Nothing is posted; posting needs their approval.

**Rule from the user:** Fable keeps the voice from the Sahara video (episode 2). `engine/timing.py` now enforces it. Measured in the beach voice track: matches.

## Done
- 3D map look (`engine/map3d.js`): black corners fixed, cartoon mountains (`M.mount`), the triangle scene works. Used by `"look": "3d"` in an episode's json or `look.mjs ... 3d`. The beach episode stays 2D.
- `engine/kit.js` (shared scenes kit), `engine/sound.py` (shared sounds), `engine/make.sh <ep> [check]` (one command; written, NOT yet run).
- New episode "I Gave Every US State a Mountain": `ep/mountain.json` (lint READY, 6 sourced facts), `ep/mountain.js`, `ep/mountain/music.py`, `ep/mountain_post.md`. All 42 voice takes made, best takes picked.

## Next
1. Timing works, but the episode came out at **56.9 s: too short** (needs 61-72 s). Add one short joke or fact, about 5-7 s: new lines need voice takes (`engine/voice.py`), picks, timing, a scene and sounds. Then `engine/mixdown.py mountain`.
2. First look at the mountain scenes: they have NEVER been drawn. `look.mjs mountain ... 42` from the lemo root; fix what looks wrong.
3. Known 3D flaws: spiky coast walls in close-ups, faces over arms (beach), check 2D beach still looks the same after the edits.
4. Render, `check.py`, `hear.py`, send the video for review.
5. Then `ep/neighbor.json` ("I Let Every State Pick a New Neighbor"); check the Missouri/Tennessee 8 neighbors and Maine facts first.
6. Beach Short: when the user sends Studio numbers after 48 h, log them in FORMULA.md.
