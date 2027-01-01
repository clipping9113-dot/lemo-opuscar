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
- "I Made Every US State Grab Its Lost Pieces": finished 30 Dec 2026, 72.0 s (`fable/fable_pieces_v1.mp4`, kit `fable/pieces-post/`). Scheduled for Fri 1 Jan 3 PM ET: YouTube SdtKhQzEBEE, TikTok vidIQ post 7039aa51-e7af-48c5-918a-67ea64ee333a.
- **Batch 3, made 1 Jan 2027, all scheduled at 12 PM ET on YouTube and TikTok the same day** (`fable/fable_<ep>_v1.mp4`, kits `fable/<ep>-post/`; only ordinary shot changes and potluck's brightness .66 are marked FIX, looked at, harmless):
  - potluck 67.5 s, Sun 3 Jan: YouTube hhapBZn4fAs, TikTok post 14c7adbf-19b0-4632-b43c-8c998a29630a
  - seesaw 70.8 s, Mon 4 Jan: YouTube Oe9HFuuVAmI, TikTok post ba3f409a-7ac8-404d-9872-9dbb4b5dc361
  - bedtime 68.2 s, Tue 5 Jan: YouTube -F6kU7QqrWQ, TikTok post f17e2678-ca47-4d35-92dc-227857de36cd
  - chairs 64.7 s, Wed 6 Jan: YouTube 7DtA9JDZqzA, TikTok post d50aa5fd-dcb6-4fc3-9599-fc51988f6d73
  - prices 68.0 s, Thu 7 Jan: YouTube YdOUb17RuoE, TikTok post c616ab2c-69c5-48fc-9e48-8acacf0247f5
  - New shared helpers: `engine/props.js` room, crowd, house, clock, el, rr; face mood 'sleep' and light 'night' in `engine/map.js`. `ep/chairs.js` shows how to add a state that isn't on the map (Franklin).
  - Voices take about 15 minutes per episode and 9 GB with two workers; render beside them with `WORKERS=2`, alone with 4 (the default).
- One-command maker: full run passed on a new machine, about 8 minutes with saved voices, about 10 more when all voices are new.
- `check.py` still says FIX for four ordinary shot changes and one 0.32 s breath in this video; looked at, harmless. `hear.py` lists "1835" and "pocketknife" only because of spelling.
- New machine: `sh engine/setup.sh`, then `sh engine/make.sh <ep>` ("check" as second word stops after a contact sheet). Saved voice takes come back by themselves (`engine/restore.py`).

- **Short format, 1 Jan 2027**: "Every US State Made Something Weird Official" (`ep/official.*`, 35.8 s, `fable/fable_official_v1.mp4`, kit `fable/official-post/`). Made after the user asked to replicate TikTok @harlaefay5f; what we learned is in project files `researcher/map-account-format.md`. `"format": "short"` in the script file skips lint's one-minute and true-story rules; `check.py` still says FIX for its length and ordinary shot changes, harmless. User approved on a card, 1 Jan 2027, 3:04 PM ET. Scheduled Sat 2 Jan 5 PM ET: YouTube iZdCl1N8Gmc, TikTok vidIQ post efef0dfd-811c-40ac-a041-cdd8a679f166. Never upload it again. They also asked for FIVE MORE short ones.
  - **Those five, made 1 Jan 2027, all scheduled at 5 PM ET on YouTube and TikTok the same day** (`fable/fable_<ep>_v1.mp4`, kits `fable/<ep>-post/`; length, ordinary shot changes and brightness .66 in rude and invented are marked FIX, looked at, harmless). Never upload again:
    - monsters 36.8 s, Sun 3 Jan: YouTube EdNnnoJAUk0, TikTok post 8b195a77-9674-4ca1-a958-b6c678b6ec2d
    - rude 34.0 s, Mon 4 Jan: YouTube AYeX5ZPwxXU, TikTok post d976c776-4d5c-4b86-a1ca-b576c701b29a
    - flags 30.2 s, Tue 5 Jan: YouTube 3wTN9739k3U, TikTok post c2134c70-258f-48bd-97e4-392b462bd5d2
    - invented 31.7 s, Wed 6 Jan: YouTube CjnkZtwYt9M, TikTok post c8f525a2-3931-48e6-8f83-68f0b0e0d8e1
    - plates 34.6 s, Thu 7 Jan: YouTube gNgICdurV50, TikTok post d1b0f59b-9402-4710-b84d-343c6c05f8b9. Read hear.txt in full: Fable's 'six' at the end of a line is heard as a rude word, so that line was changed.
    - Next free short day: Fri 8 Jan, 5 PM ET. Dropped idea: weird town names (already widely made).
    - New shared helpers in `engine/props.js`: pa (path), uni (one outline round several shapes), oval, eyes, mouth, glint, inside. Scenes zoom in slowly, so keep words at least 90 px from the frame edge.
    - Short ones take about 5 min of voice and 6 min of render each.
    - Writing any TikTok draft: pass `media` in the first call, or it is refused.
  - Pitfall: attaching a video to a chat message adds a small tag to the file in `/mnt/project-files`, so it changes size. `kit_post.py ... send` copies the clean file back and uploads at once, and YouTube then refused it (400, size changed mid-upload). Run `kit_post.py send` BEFORE attaching the video anywhere, or upload from `output/x.mp4` directly.

## Next
1. The user is posting the mountain Short themselves (posting sheet in project files `fable/mountain-post/`). They haven't said whether they like the 3D look.
2. No script is waiting: batch 3 is made and scheduled. For the next episode: write `ep/x.json` (FORMULA.md, researcher notes), scenes `ep/x.js`, sound `ep/x/music.py`; `engine/voice.py`, `make.sh x check`, look, `make.sh x`, look at `build/x/report.jpg` and `hear.txt`, then `engine/kit_post.py x <cover second> <ISO time> send` (YouTube, posting kit, takes) and TikTok through vidIQ (video_upload localFile, draft, publish).
   - TikTok through vidIQ: always set `allowDeferral: true`. Without it the neighbor TikTok failed on 29 Dec ("vidIQ's limit for Free plan creators"); with it the post waits and goes out when the limit lifts. Neighbor TikTok is now set for Sat 2 Jan 12 PM ET.
   - User, 29 Dec: scripts must have "a natural flow story telling flow". Each narrator line must follow from the one before (so, but, then, that gave X an idea), never a list of states. All four were rewritten for this.
   - `engine/props.js` has the shared drawing helpers. Paint on the map with `M.inMap` BEFORE `board()`, or it doesn't show. `M.far(lon, lat)` works outside the US.
   - Two voice workers use 8 GB: never load more models beside them.
3. When the user sends Studio numbers after 48 h, log them in FORMULA.md.
