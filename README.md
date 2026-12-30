# Bangla Toon Studio

A 2D cartoon production system for Bengali storytelling, built with Remotion, React, SVG and JavaScript.
Characters are jointed SVG rigs that are posed on every frame. No images, no slideshow.

It is made for mature social and relationship drama: adult characters, realistic proportions, restrained acting, cinematic night lighting.

The demo film, **ভাঙা বিশ্বাস** (*Broken Trust*), is 30 seconds long, 1920×1080, 30 fps.
Nila (28) finds another woman's messages on the phone of her husband Abir (32). Four scenes: apartment, phone insert, balcony, rainy street.

## Quick start

Needs Node.js 18 or newer.

```bash
npm install
npm run dev        # preview: opens Remotion Studio in the browser
npm run render     # export: writes out/film.mp4 (Full HD, H.264 + AAC)
```

The voices, music and fonts are already in the repository, so nothing else is needed for the demo.
The first render downloads a headless Chrome. To use one you already have:
`REMOTION_BROWSER=/path/to/chrome-headless-shell npm run render`.

| Command | What it does |
| --- | --- |
| `npm run dev` | Live preview with timeline; edits show up instantly |
| `npm run preview` | Fast half-size MP4 → `out/preview.mp4` |
| `npm run render` | Final MP4 → `out/film.mp4` |
| `npm run render:no-subtitles` | Final MP4 without subtitles |
| `npm run sheet` | Character model sheets (expressions, walk, run, gestures) as PNG |
| `npm run check` | Motion QA: sliding feet, popping limbs |
| `npm run voice:setup` | Once: downloads the offline Bengali voices and speech recogniser (~480 MB) |
| `npm run voice` | Bengali text → voice files → lip-sync |
| `npm run lipsync` | Lip-sync only, e.g. for your own recordings |
| `npm run soundtrack` | Re-synthesises music and sound effects |

Render options go after `--`: `npm run render -- --concurrency=4`, `-- --frames=0-299`, `-- --crf=14` (higher quality).
In Studio you can also press **Render** and pick settings there.

## How it is organised

```
src/story/demo.js        script, line timing, scene order, voices   ← start here
src/scenes/*.jsx         acting cues and camera moves per scene
src/characters/cast.js   model sheet: body, colours, hair, outfit of each character
src/characters/          the SVG character drawing
src/backgrounds/         apartment, balcony, street; reusable parts (skyline, rain, lamp glow…)
src/engine/              rig, walk/run, expressions, lip-sync, camera, transitions
scripts/                 voice, lip-sync, soundtrack, motion check
```

Every scene draws characters from `cast.js` through the same rig, which is what keeps them consistent.
All cues use one clock: seconds of film time.

## Directing a character

A performance is a set of cue tracks: `[time, value, blend seconds]`.

```js
const nila = {
  x: [[26.5, 1330], [30.3, 2380]],              // path; walking or running follows from the speed
  y: [[4.0, 4.6, 120]],                         // jumps: take-off, landing, height
  facing: [[0, 1], [3.7, -1]],                  // 1 = right, -1 = left
  emotion: [[0, 'waiting'], [3.7, 'suspicious', 0.4]],
  near: [[0, 'relax'], [16.9, 'wipeTear', 0.6]], // arm nearest the camera
  far: [[0, 'relax'], [12.9, 'accuse', 0.4]],   // other arm; {reach: [x, y]} grabs a point
  look: [[0, [0.6, 0]]],                        // gaze: forward, down
  tilt, turn, lean, squat                       // optional numbers
};
```

- **Emotions:** neutral, waiting, suspicious, angry, hurt, crying (with tears), bitter, shocked, guilty, casual, pleading, broken, warm, laugh
- **Arms:** relax, bag, pocket, crossed, hold, showPhone, shrug, explain, plead, accuse, stop, call, neck, hairHold, heart, wipeTear, slump
- Blinking, breathing, lip-sync, hair and cloth motion are automatic.
- **Camera:** `{x, y, zoom, rot}` paths, or a function of time for tracking shots. Backgrounds use `<Layer depth>` for parallax.
- **Transitions:** `whip`, `push`, `dissolve`; set in `SCENES`.

## Changing the dialogue

1. Edit `LINES` in `src/story/demo.js` (`who`, `at`, `text`).
2. `npm run voice` (after `npm run voice:setup`). It warns if lines overlap.

**Using real voice actors (recommended for release):** save each line as a 16-bit PCM WAV over
`public/voice/l01.wav`, `l02.wav`… and run `npm run lipsync`. The mouths re-sync to the recording.
With the recogniser installed, mouth shapes are timed to the recognised letters; without it they are spread over the voiced audio.

## Making a longer film

Add a background and a scene file, register the scene in `COMPONENTS`, `STEPS` and `GRADE` in `src/Film.jsx`,
add it to `SCENES`, and raise `VIDEO.duration`. Then lengthen the score in `scripts/soundtrack.mjs`, or replace `public/audio/music.mp3`.
A new character is a new entry in `cast.js` (sex `f`/`m`, hair `long`/`quiff`, outfit `kurti`/`blazer`, any colours) plus a voice in `VOICES`.

## Episodes from your own voiceover

`src/episodes/ep01` is a 95-second episode driven by a recorded narration. Render it with `npm run render:ep01`.

| File | What it holds |
| --- | --- |
| `public/ep01/voice.wav` | the recording |
| `script.txt` | the narration, one caption per line |
| `captions.json` | generated by `npm run captions -- ep01`: a time for every word, plus lip-sync for lines listed in `SPOKEN_BY` |
| `episode.js` | length, and which caption lines a character says aloud |
| `shots.jsx`, `sets.jsx` | acting and camera, scenery |
| `soundtrack.mjs` | score and effects |

Word times come from the recording itself, so an SRT with inaccurate times does not matter. The same command writes a corrected `out/ep01.srt`. Numbers written as digits need their spoken form in `SPOKEN` in `scripts/captions.mjs`.

Caption look: `src/engine/Captions.jsx` (Baloo Da 2 ExtraBold). Red emphasis words: `ACCENT` in `Episode01.jsx`.

### Vertical version (9:16) for Shorts and Reels

`npm run render:ep01:vertical` renders `Episode01Vertical` at 1080×1920. It uses the same acting, cameras, cuts and timing; `portrait.js` only says which part of the stage the tall frame shows. The scenery is drawn further up and down, so nothing is stretched or letterboxed.

Its captions are `CinemaCaptions` (Tiro Bangla in cyan #00E5FF), and its sound is `public/ep01/master.flac`, built by `npm run mix:ep01`: sampled piano, strings, cello, harp and flute, quiet effects, levelled voice, music that dips under speech, about −14.5 LUFS. The mix needs `ffmpeg`, `fluidsynth` and the MuseScore General soundfont (`apt install ffmpeg fluidsynth musescore-general-soundfont`); rendering does not.

## Licences to check before publishing

- **Remotion** is free for individuals and small companies; larger companies need a licence: https://remotion.dev/license
- **Voice models:** Coqui `bn/custom/vits-female` (Nila, narrator) and Mycroft Mimic 3 `bn/multi_low` (Abir), packaged by sherpa-onnx. Check their terms before commercial use, or use your own recordings.
- **Fonts:** Hind Siliguri and Baloo Da 2, SIL Open Font License.
- Characters, backgrounds, music and sound effects are generated by the code in this repository.

- Tiro Bangla (captions of the vertical version): SIL Open Font License 1.1.
- MuseScore General soundfont (instruments in the vertical mix): MIT, with parts CC0 or public domain. The soundfont itself is not in this repository.

## Episode 2 (vertical, 1080×1920)

```bash
npm run mix:ep02      # score, effects and voice → public/ep02/master.flac, then the clarity check
npm run render:ep02   # → out/ep02.mp4
```

Shots are in `src/episodes/ep02/shots.jsx`, new sets and props in `sets.jsx`, and the edit list and the
yellow caption words in `Episode02.jsx`. Captions use `BoxCaptions` (`y` moves the box, `size` the text).
`scripts/studio.mjs` is the scoring and mixing desk both episodes share.

## Episode 3 (vertical, 1080×1920)

`npm run mix:ep03`, then `npm run render:ep03` → `out/ep03.mp4`. Same layout as episode 2, plus `cast.js` for the
elders, villagers and lawyer. `src/engine/vertical.jsx` holds the framing helpers and film shell that both use.

## New story (`src/episodes/s2ep01`)

A separate project with its own cast (`cast.js`); nobody from the earlier episodes appears in it. Faces, hairstyles and
clothes for it are in `src/characters/wardrobe.jsx`. Preview the cast in Remotion Studio under *Season-2-cast*.

Part 1, "এগারো দিন পর": `npm run mix:s2ep01`, then `npm run render:s2ep01` → `out/s2ep01.mp4`. The cast of the film is in
`people.js`, sets in `sets.jsx`, acting and camera in `shots.jsx`, the edit list in `Story.jsx`.

Part 2 is in `src/episodes/s2ep02`: `npm run mix:s2ep02`, then `npm run render:s2ep02`. It adds seated poses (`sit` with
`squat` in an act), soft form lighting (`form` on `<Character>`), light shafts, blurred foreground and film grain.

Part 3, the finale, is in `src/episodes/s2ep03`: `npm run mix:s2ep03`, then `npm run render:s2ep03`. It adds sitting on the
floor (`floor: true` with `squat` 345). `PROJECT_MASTER.md` is the reference for the whole project.

`src/characters/Webtoon.jsx` is the style of the new story: clean line, cel shading, large expressive eyes, layered hair
and a warm rim light. A cast with `style: 'webtoon'` (see `s2ep01/webtoon.js`) is drawn with it from the same poses;
earlier episodes keep their own look.
