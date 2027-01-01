# Glitch Capes (folder keeps the old name, Papercut Capes): resume notes, 1 Jan 2027
YouTube only, 2 a day (12 PM and 3 PM ET). Upload channel name "super". Original heroes only, never real, renamed or recoloured Marvel/DC ones. PS2 look, voice Kokoro af_heart at 1.12, 62 s or longer, flowing story.
## Made
Episodes 1 to 5: see the schedule at the bottom. Never upload them again (the scheduler's ledger also refuses).
## Make the next one (about 6 minutes of rendering)
1. Script in project files hero-what-if/scripts-original/NN.md; lines, mood and stops go in ep/scripts.json; voice it into ep/voiceN (ep/linesN.json), then `timing.py N` writes ep/timeN.json. Check every word is heard.
2. Scenes: ep/epN.js, one entry per shot (copy the form of ep/ep5.js). People: cast-ps2.js and people.js. Places and props: sets.js, film.js. Poses: rig.js. Sounds: names in sound.py.
3. `sh look.sh N out.jpg [times]` = contact sheet (middle of every shot without times). Captions sit at about 73% of the height: keep faces and signs above them. The picture is narrow: at 3 m and 52 degrees you see about 1.6 m across.
4. `sh finish.sh N` = render, sound, loudness, /tmp/out/glitch-epN.mp4. Check length and a contact sheet.
5. Copy to project files hero-what-if/episodes/, then `sh upload.sh N file when title line question --dry-run`, then without --dry-run.
New machine: LEMO_ANGLE=swiftshader is set by the scripts; voices are backed up in hero-what-if/episodes/voices/.
## Schedule (ET)
1 intern Sat 2 Jan 12 PM 4_xuazVsL5I | 2 hiccups Sat 3 PM 7AESEKGPql8 | 3 mayor Sun 3 Jan 12 PM vDhsSzT_gjM | 4 insurance Sun 3 PM DFHruc2JibE | 5 one second Mon 4 Jan 12 PM yngBsHlOHu0
