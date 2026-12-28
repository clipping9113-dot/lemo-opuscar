# Fable's formula, version 3.1 (28 Dec 2026)

**This is the default style for every new Fable Short** (approved 28 Dec 2026). "In this town" videos keep their own look and voice.

Built from public data: 169 Shorts on 9 map channels, 30 breakout TikToks and 30 breakout Reels (vidIQ search, Oct to Dec 2026).
Version 3 adds the workflow from Mr omi's video [How to Make Viral Animated Shorts Using Claude](https://youtu.be/OtbLL6OBNE4), read from the creator's [own published guide](https://github.com/mromidev/claude-animated-shorts) (measured on 20 Shorts from one channel). Our own code, our own look.
We copy the *structure*. Never copy a script, joke, drawing, character or voice from another channel.

## What the numbers say
| Finding | Data |
|---|---|
| "What If" titles do better | 4 strongest map channels: median 50,000 views with it (49 videos), 4,350 without (18) |
| "Every..." titles do better | median 56,500 with (34), 12,000 without (33). Mixed inside single channels |
| Medium length | 30 breakout TikToks: median 48 s, 19 of 30 under a minute |
| Fast pictures | "fast" pacing on 23 of 30 TikToks and 21 of 30 Reels |
| Voice and music together | voice on 24 of 30 TikToks and 21 of 30 Reels |
| Something with a face or a character in the first shot | about 14 of 30 TikToks |
| A mascot who caused it can work | "I just erased Pakistan!" (talking eraser): 151K views, 5.5x that channel's median |

Limits: breakouts only show what winners share, not what failures did too. YouTube's figures are views to date, so older videos had longer. Nobody's retention is public.

## Script
1. **One rule, stated in the first sentence, 12 words or fewer.** "I just gave every US state a beach."
2. **Fable did it.** First person, present trouble. No introduction, recap or lore.
3. **Every state or every country**, so viewers wait for their own.
4. **Places talk back** in their own voices. The first one speaks within three lines.
5. **A new place or joke every 2 to 4 seconds.** Each one is a small scene: Fable does it, the place reacts.
6. **Two or more true, sourced facts** as the punchlines. Say "it's true".
7. **Compare the mess to everyday life once** ("like a full airplane, fighting over one armrest"). Show it.
8. **The real reason, near the end**: one true story that explains the idea ("You see, real states have done this too"). Vary the wording between videos.
9. **One turn after that**: the rule backfires.
10. **Loop**: the last line leads straight into the first.
11. 61 to 72 seconds, almost no pauses. Longer than a minute because TikTok's main pay program needs it. Complete alone. No "part 2".
12. **Never the same story twice.** New question, new fight, new ending each time. YouTube can refuse pay for repetitive videos.

13. **The two-second picture test**: if a viewer can't picture the idea in two seconds, pick another idea.
14. **Use the words people search** (state names, "US state", the topic) in the title, the description and the voice. Set them as `search` in the script file.
15. Jokes and opinions are ours, not generic. That human touch is what YouTube's reviewers look for.

## Pictures
- Full-screen real map. The places are the stars, with big eyes and mouths. Fable stands in front, about a third of the height.
- Action already happening on frame 1. The rule in huge letters for 2 seconds.
- One idea per shot, camera close on the place that is talking.
- **Camera**: glide between neighbours (about 0.7 s, slow-fast-slow), cut only for big jumps. Never hold still: always push in slowly. A 7-frame shake on impacts, a slight tilt on arguments.
- **Reactions land two frames before the word.** Blinks every 1 to 2 seconds.
- Dark ink outlines, brush texture, soft shadows, clouds nearer than the map.
- **Light follows the story**: day for the chaos, golden for the true story, stormy for the backfire.
- Captions: 3 words at most, huge, the spoken word lit in the speaker's colour.
- Numbers get their own big pop-up.
- Same map style, same Fable, same voice in every video.

## Sound
- **Fable: always the voice from the Sahara video (episode 2)**: voice A, 1.1x, same polish. `timing.py` refuses anything else. Each place: its own voice. No real person's voice, no accents used as the joke.
- Bouncy original music from the first instant. A soft sound for each action. Nothing louder than the voice, no clicks or bangs.

## Title and ending
- "I [did one thing] to Every [State / Country]" or "What If Every [...]". 60 letters at most.
- The question goes on the post, not in the voice: "Where would your state put its beach?"

## Posting
- One lane: maps and geography only, so YouTube learns who to show it to.
- Quality over daily posting. The time of day matters little for this kind of video.
- **Never delete a slow Short and upload it again.** One creator warns YouTube treats that as spam.
- Judge a video by "stayed to watch" against "swiped away", not by likes or the first hour.
- Change the opening, the kind of rule and the ending from video to video. Two of the creators we studied warn that look-alike videos can lose their pay.

## Before applying to earn on YouTube
- Look at the channel as a stranger would: main theme, most viewed, newest, most watch time, titles and pictures, About page.
- If refused for "reused content", one creator won within hours by appealing with an unlisted video under 5 minutes showing how the videos are made. They say the limit is 21 days. Check YouTube's own page first.
- So for each video keep: the script, the code, voice takes, fact links and a screen recording or two of the work.

## Making one
1. `ep/x.json` (script, voices, facts), then `python3 engine/lint.py ep/x.json` until it says READY.
2. `engine/voice.py`, `engine/timing.py ep/x.json pick`, `engine/timing.py ep/x.json`, `engine/mixdown.py x`
3. `ep/x.js` (what happens on the map), `node films/map-rules/engine/look.mjs x sheet.jpg 24`
4. `engine/render.sh x`, then `engine/check.py output/x.mp4 build/x/report.jpg build/x/shots.json` (every frame) and `engine/hear.py ep/x.json output/x.mp4` (every word)
5. Keep the script, code, voice takes and fact links. They prove the work is original if YouTube asks.

## Watching other videos
`python3 engine/watch.py <video id> build/watch/name.md` reads any public YouTube video with Gemini's free plan. Learn the structure; never "change it a little" and reuse someone's video.
Watched so far: [Mr omi](https://youtu.be/OtbLL6OBNE4), [nicheless](https://youtu.be/Pwj3miGekyw), [Zinho Automates](https://youtu.be/thvBhKFX1YU), [mr miro](https://youtu.be/xKDHbRca_gk). Their advice is opinion, not proof: test it against our own numbers.

## Changing the formula
Change one thing per video and write the result here. Keep a rule only if our own numbers agree.
| Video | Changed | Views at 48 h | Stayed to watch | Average % viewed |
|---|---|---|---|---|

## Sources and setup
Map data: us-atlas and world-atlas (US Census, Natural Earth) and Natural Earth lakes, all public domain data. Drawing: d3-geo and topojson-client. Font: Lilita One (license in `assets`).
`sh engine/setup.sh` installs the voice and checking tools on a new machine; the chosen voice takes are in `takes/`, so finished lines never need to be made again. Voice guides and the music composer come from `films/magic-map-blox` and `films/magic-map` on this branch.
