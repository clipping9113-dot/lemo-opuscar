# History shorts

Vertical history videos in a moving woodcut style, drawn in code and rendered with lemo. Free tools only: no accounts, API keys or paid services.

## Rebuild the video

```bash
sh films/history-shorts/build.sh
```

Run it from the `lemo-opuscar` folder. It needs Node, Python 3 and FFmpeg. The first run downloads the voice and speech-check models (about 700 MB). It makes the voice, music and picture, checks the result, and writes `output/dancing_plague.mp4`. If any check fails, it stops with an error.

## Make a new history short

1. Copy `stories/dancing_plague` to `stories/your_story`.
2. Edit `script.json`: the narration, hook, voice speed, pauses, and where the music cuts out. If a name is said wrongly, spell its sounds under `phonemes` and `dictionary`.
3. Edit `scenes.js`: one entry per shot. Each shot starts on a spoken word, for example `at('doctors', 'So')`, so cuts follow the voice if you change it.
4. Edit `music.py` if you want a different tune.
5. Run `sh films/history-shorts/build.sh your_story`.

## What is where

| Path | What it does |
|---|---|
| `stories/<name>/` | Everything specific to one video: script, scenes, music |
| `engine/ink.js` | Woodcut drawing: carved shading, rough outlines, parchment, camera |
| `engine/people.js` | Jointed people: poses, dancing, walking, clothes, faces |
| `engine/places.js` | Houses, cathedral, skies, ground, instruments, candles |
| `engine/film.js` | Plays the shots and adds the hook and captions |
| `engine/voice.py` | Voiceover (Kokoro, "Heart") and the time of every word (PocketSphinx) |
| `engine/mix.py` | Mixes voice and music, sets loudness |
| `engine/check.py` | Checks the finished file; saves a frame every 5 seconds in `build/<name>/check/` |

Captions always use the words in `script.json`, so names can't be misspelled by speech recognition.

## Licences

Voice: Kokoro (Apache 2.0). Fonts: Grenze Gotisch and Alegreya Sans (SIL Open Font License, in `assets/fonts`). Drawings and music are original and made by the code here. Lemo has its own licence in the main folder.
