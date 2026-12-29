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
2. Next video: pick from project files `researcher/next-videos.md` (top pick: "I Moved Every State to Its State Bird"), in a fresh thread.
3. When the user sends Studio numbers after 48 h, log them in FORMULA.md.
