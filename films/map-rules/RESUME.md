# Where the Fable Shorts stand

Finished Fable Shorts are scheduled without asking (user, 28 Dec 2026); tell them what was scheduled. The user posts mountain and beach by hand.

**Rule from the user:** Fable keeps the voice from the Sahara video (episode 2). `engine/timing.py` enforces it.

## Done
- "I Gave Every US State a Mountain": finished, 62.5 s, passes `check.py`. Sent for review 28 Dec 2026 (project files: `fable/fable_mountain_v1.mp4`). Uses the 3D look.
- "I Let Every US State Pick a New Neighbor": finished 28 Dec 2026, 61.0 s, 3D look (project files: `fable/fable_neighbor_v1.mp4`, posting kit in `fable/neighbor-post/`). Waiting for the user's opinion. Not posted.
- "I Let Every US State Join One Snowball Fight": finished 29 Dec 2026, 66.3 s, 3D look (project files: `fable/fable_snowball_v1.mp4`, kit in `fable/snowball-post/`). Scheduled on YouTube (sEc3D72UD8Q) and TikTok for 30 Dec, 12:30 PM ET. `ep/snowball.js` has reusable helpers: ball, splat, toss, volley (endless snowballs), caps (snow on state edges), hold (arms), guy (a person), set (full-screen scene). `check.py` says FIX for four ordinary shot changes and brightness .42 against .43; looked at, harmless.
- "I Moved Every US State to Its State Bird": finished 29 Dec 2026, 69.1 s (`fable/fable_birds_v1.mp4`, kit `fable/birds-post/`). Scheduled for Thu 31 Dec 12 PM ET: YouTube u7JgiyALo1w, TikTok vidIQ post 428b11fa-ef15-4916-b1c6-cf1287b134e7. `check.py` FIX is six ordinary shot changes; harmless.
- "I Put Every US State in Alphabetical Order": finished 29 Dec 2026, 69.8 s (`fable/fable_alphabet_v1.mp4`, kit `fable/alphabet-post/`). Scheduled for Thu 31 Dec 3 PM ET: YouTube OQyEDAfSmDQ, TikTok vidIQ post e8f8518f-8814-4d7f-a791-4960aa59aa6d. Harmless FIX: ordinary shot changes.
- "I Let Every US State Pick Its Own Color": finished 29 Dec 2026, 72.1 s (`fable/fable_colors_v1.mp4`, kit `fable/colors-post/`). Scheduled for Fri 1 Jan 12 PM ET: YouTube vNZqRGcGWYQ, TikTok vidIQ post 119e0bf6-eed3-43f1-87d6-5b497dfc1d53.
- One-command maker: full run passed on a new machine, about 8 minutes with saved voices, about 10 more when all voices are new.
- `check.py` still says FIX for four ordinary shot changes and one 0.32 s breath in this video; looked at, harmless. `hear.py` lists "1835" and "pocketknife" only because of spelling.
- New machine: `sh engine/setup.sh`, then `sh engine/make.sh <ep>` ("check" as second word stops after a contact sheet). Saved voice takes come back by themselves (`engine/restore.py`).

## Next
0. PAUSED 29 Dec 2026, 4:07 PM ET, by the user until Wed 30 Dec, 7:02 PM ET. Only `pieces` is left (Fri 1 Jan, 3 PM ET). Its scenes, sound plan and post text are done and looked at. Copy the raw takes from project files `fable/pieces-raw-takes/` into `build/voice/` (if a file looks cut short, delete it), run `engine/voice.py ep/pieces.json 3 0 2` and `3 1 2` side by side for the missing ones, `engine/timing.py ep/pieces.json pick 0 1`, then `make.sh pieces check` and the steps in 2.
1. The user is posting the mountain Short themselves (posting sheet in project files `fable/mountain-post/`). They haven't said whether they like the 3D look.
2. User, 29 Dec: make birds, alphabet, colors, pieces; two a day, 12 PM and 3 PM ET. Slot left: pieces Fri 1 Jan 3 PM, on YouTube (own scheduler) and TikTok (vidIQ). Scenes and sound plans for all four are done and looked at (with stand-in timing). Left for each: voices (`engine/voice.py`), `make.sh <ep> check`, look, `make.sh <ep>`, look at `build/<ep>/report.jpg` and `hear.txt`, then `engine/kit_post.py <ep> <cover second> <ISO time> send` (YouTube, posting kit, takes) and TikTok through vidIQ (video_upload localFile, draft, publish).
   - User, 29 Dec: scripts must have "a natural flow story telling flow". Each narrator line must follow from the one before (so, but, then, that gave X an idea), never a list of states. All four were rewritten for this.
   - `engine/props.js` has the shared drawing helpers. Paint on the map with `M.inMap` BEFORE `board()`, or it doesn't show. `M.far(lon, lat)` works outside the US.
   - Two voice workers use 8 GB: never load more models beside them.
3. When the user sends Studio numbers after 48 h, log them in FORMULA.md.
