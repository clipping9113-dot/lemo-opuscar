# Fable's Magic Map

Fable the Otter owns a magic map. Whatever is changed on it happens in the real world.
Episode 1, "I Erased One Border": one widescreen film in five parts; every part is also a vertical Short with its own recap.

| Step | File |
|---|---|
| Script, both cuts (`"only": "short"` = recap lines) | `ep1/script.json` |
| Map data (Natural Earth, public domain) and the order in which borders come undone | `engine/geo.py` |
| Voice, word times, mouth shapes | `engine/voice_cli.py` |
| Fable, the cast, the map, the player | `engine/fable.js`, `cast.js`, `map.js`, `kit.js`, `film.js` |
| Scenes | `ep1/p1.js` ... `p5.js` |
| Music and soft effects | `ep1/music.py`, mixed by `engine/sound.py` |
| Chapter cards (HyperFrames) | `cards/make.py` |
| Draw and encode one version | `sh engine/render.sh p1-short-tall p1-long-wide` |
| Join the long film, subtitles, chapters | `engine/join.py` |

## Make it again

1. Voice models and the Python environment come from `../history-shorts` (run its `build.sh` once).
2. `../history-shorts/.venv/bin/python engine/voice_cli.py`, then `engine/sound.py p1-short p1-long ... p5-long`
3. `sh engine/render.sh p1-long-wide ... p5-short-tall`; finished Shorts land in `output/parts/`
4. `node cards/poses.cjs`, `bash cards/render.sh`, `engine/join.py`
5. Long film: `npx ffmpeg-skill edit $(cat build/order.txt) -o output/magic_map_ep1_full.mp4 --crf 23` (a plain copy join lets the sound drift)
6. `engine/check.py p1-short-tall ...`

`data/world.json` is ready to use. To rebuild it, give `engine/geo.py` Natural Earth's 50m countries GeoJSON.
Preview: serve this folder and open `index.html?part=p1&cut=short&fmt=tall`.
Finished videos are not stored here. Font: Bricolage Grotesque, SIL Open Font License (`assets/OFL.txt`).
