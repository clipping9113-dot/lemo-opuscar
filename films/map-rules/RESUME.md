# Where the Fable Shorts stand

Nothing here is posted by us; posting needs the user's approval.

**Rule from the user:** Fable keeps the voice from the Sahara video (episode 2). `engine/timing.py` enforces it.

## Done
- "I Gave Every US State a Mountain": finished, 62.5 s, passes `check.py`. Sent for review 28 Dec 2026 (project files: `fable/fable_mountain_v1.mp4`). Uses the 3D look.
- "I Let Every US State Pick a New Neighbor": script and post text READY (`ep/neighbor.json`, facts checked). No voices, scenes or sounds yet.
- New machine: `sh engine/setup.sh`, then `sh engine/make.sh <ep>` ("check" as second word stops after a contact sheet). Saved voice takes come back by themselves (`engine/restore.py`).

## Next
1. User's verdict on the mountain Short (3D look or back to 2D).
2. Neighbor Short: `ep/neighbor.js`, `ep/neighbor/music.py`, then `make.sh neighbor`.
3. Beach Short: when the user sends Studio numbers after 48 h, log them in FORMULA.md.
