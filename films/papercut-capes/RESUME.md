# Papercut Capes: resume notes (30 Dec 2026)
- YouTube only, 2 a day (12 PM and 3 PM ET). Upload channel name "super". Nothing made or scheduled yet.
- Cast is original (Nia the intern, Big Tuesday, Already, Unkillable Steve, Madame Volume). Claude can't draw or name the real Marvel/DC heroes; told the user twice on 30 Dec.
- Episode 1 = old/01-intern-own-heroes.md in project files. Three stills shown: hero-what-if/episode-1-art/.
- PS2-style stills (three.js, look-ps2/, run with LEMO_ANGLE=swiftshader) made 30 Dec at the user's ask; user said "just give me images for now". PS2 CHOSEN by the user 11:03 PM ET, with our own heroes. No videos until they say go.
- Code: kit.js (paper engine), cast.js (posable characters), look/ (stills: `node films/papercut-capes/look/shot.mjs <dir> [1 2 3]`).
- Next, once they say yes: smooth out the episode 1 script (no "Day one. Day nine." lists), voice Heart (Kokoro af_heart), animate, mix, check, schedule. Then the other four with our cast, saved as new files.

## GO given 30 Dec, 11:08 PM ET: start Friday 1 Jan, make as many as possible, stop when Saturday starts
1. Order: ep 1 intern (everyone vanished), 2 strongest hero gets hiccups, 3 villain won and must run the city, 4 man who can't die has life insurance, 5 one second lasts a year for the fastest man. More only if time is left, after `hero.py taken` and the researcher notes.
2. Heroes are original: own names, shapes, costumes and colours, never a recoloured or renamed Marvel/DC one. Make them feel familiar through the hero type and the power, said in the title and first line. Big Tuesday's PS2 model needs drawing; so do Already, Unkillable Steve and Doctor Regrets.
3. New scripts are new files in hero-what-if/scripts-original/ (leave scripts/ alone). 200-300 words, 62-100 s, flowing story (because/so/but), our own plots.
4. PS2 look: look-ps2/ (make the models posable and animated; render at 448x796, upscale). Voice Kokoro af_heart, original score, subtitles.
5. Check: one contact sheet, every word heard, 62 s or longer. Then post in the thread and schedule with youtube-scheduler, channel "super", 12 PM and 3 PM ET from Sat 2 Jan.
6. Commit and push after each episode; finished files in project files hero-what-if/episodes/.

## Update, user 30 Dec 11:12 PM ET: "finish the hero videos then start on fable and finally town"
Make ONLY the five planned episodes, no extras. When all five are finished and scheduled, say so clearly in the thread AND with message_coordinator: Fable starts on that. Still YouTube only. This overrides "as many as possible" above and in the scheduled start message.

## PS2 starter kit (30 Dec, at the user's ask)
- ps2.js = the PS2 engine (person builder, painted faces, picture pass); cast-ps2.js = Nia, Big Tuesday, Already, Unkillable Steve with pose arguments. USE THESE on Friday; look-ps2/ is the first sample and has its own copy of the helpers. Still to draw: Doctor Regrets, Marjorie-type inspector, and the rest.
- channel-art-ps2/: picture and banner (`LEMO_ANGLE=swiftshader node films/papercut-capes/channel-art-ps2/shot.mjs <dir> [icon banner]`). Finished files: project files hero-what-if/channel-art-ps2/.

## RENAMED by the user, 30 Dec 11:17 PM ET: the channel is now GLITCH CAPES (@glitchcapes)
Use Glitch Capes in every title card, description and tag. The folder name and upload channel name "super" stay the same. Banner: channel-art-ps2/glitch-capes-banner.jpg in project files.
