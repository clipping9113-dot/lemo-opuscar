# Where the Fable Shorts stand

Nothing here is posted by us; posting needs the user's approval.

**Rule from the user:** Fable keeps the voice from the Sahara video (episode 2). `engine/timing.py` enforces it.

## Done
- "I Gave Every US State a Mountain": finished, 62.5 s, passes `check.py`. Sent for review 28 Dec 2026 (project files: `fable/fable_mountain_v1.mp4`). Uses the 3D look.
- "I Let Every US State Pick a New Neighbor" (`ep/neighbor.*`, 3D look): script, post text, scenes, music and sound plan written. PAUSED by the user 28 Dec 2026 while the voices were being recorded. Finished takes are in project files `fable/neighbor-takes/`: copy them to `build/voice/` first and only the missing ones get recorded.
- New machine: `sh engine/setup.sh`, then `sh engine/make.sh <ep>` ("check" as second word stops after a contact sheet). Saved voice takes come back by themselves (`engine/restore.py`).

## Next
1. The user is posting the mountain Short themselves (posting sheet in project files `fable/mountain-post/`). They haven't said whether they like the 3D look.
2. Neighbor Short: first look at the scenes was good (with stand-in timing). Fix: opening too small and empty (zoom in, bigger states, more action), clouds cover the bus scene (`clouds: () => 0` there), last frame should match the first, party hats too small, lobsters small. Then `sh engine/make.sh neighbor` (first full run of the one command).
3. When the user sends Studio numbers after 48 h, log them in FORMULA.md.
