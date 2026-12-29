# Where the Fable Shorts stand

Nothing here is posted by us; posting needs the user's approval.

**Rule from the user:** Fable keeps the voice from the Sahara video (episode 2). `engine/timing.py` enforces it.

## Done
- "I Gave Every US State a Mountain": finished, 62.5 s, passes `check.py`. Sent for review 28 Dec 2026 (project files: `fable/fable_mountain_v1.mp4`). Uses the 3D look.
- "I Let Every US State Pick a New Neighbor": finished 28 Dec 2026, 61.0 s, 3D look (project files: `fable/fable_neighbor_v1.mp4`, posting kit in `fable/neighbor-post/`). Waiting for the user's opinion. Not posted.
- One-command maker: full run passed on a new machine, about 8 minutes with saved voices, about 10 more when all voices are new.
- `check.py` still says FIX for four ordinary shot changes and one 0.32 s breath in this video; looked at, harmless. `hear.py` lists "1835" and "pocketknife" only because of spelling.
- New machine: `sh engine/setup.sh`, then `sh engine/make.sh <ep>` ("check" as second word stops after a contact sheet). Saved voice takes come back by themselves (`engine/restore.py`).

## Next
1. The user is posting the mountain Short themselves (posting sheet in project files `fable/mountain-post/`). They haven't said whether they like the 3D look.
2. Five scripts are written and pass `lint.py` (29 Dec 2026, facts sourced in each file): `ep/snowball.json`, `birds`, `alphabet`, `colors`, `pieces`, each with `_post.md`. Make them in that order (snowball while it's winter). Every line has a `show` field: what the viewer sees. Some have a `note` to read first. **Nothing is made yet: the user said "dont start creating videos". Wait for their go.** New places use new voice settings that nobody has listened to yet; listen before picking takes.
   - YouTube's daily search limit was used up, so "already made?" was only checked by web search. Run `research.py taken "..."` for each before making it. "Every state at its biggest size ever" was dropped: others have made it.
3. When the user sends Studio numbers after 48 h, log them in FORMULA.md.
