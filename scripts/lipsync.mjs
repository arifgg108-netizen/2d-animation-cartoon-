// public/voice/*.wav + the script text → src/generated/voice.json (duration + mouth track per line).
//
//  1. The Bengali text becomes a sequence of visemes (mouth shapes).
//  2. Each viseme gets a time. With the speech recogniser installed, its token
//     timestamps anchor the text to the audio; without it, visemes are spread
//     over the voiced parts of the clip.
//  3. Loudness scales how far the mouth opens, so silence always closes it.
//
// Works on TTS output and on your own recordings alike (16-bit PCM WAV).
import fs from 'node:fs';
import path from 'node:path';
import {LINES, VIDEO} from '../src/story/demo.js';
import {readWav, ROOT, VOICE_DIR} from './lib.mjs';
import {align, letters, recognise, recognizer} from './speech.mjs';
import {mouthTrack} from './visemes.mjs';

const result = {};
for (const line of LINES) {
  const file = path.join(VOICE_DIR, `${line.id}.wav`);
  const {samples, sampleRate} = readWav(file);
  const duration = samples.length / sampleRate;
  const chars = letters(line.text);
  let anchors = [];
  let note = 'spread over voiced audio';
  if (recognizer) {
    const {hyp, text} = recognise(samples, sampleRate);
    const a = align(chars, hyp);
    if (a.coverage > 0.4) anchors = a.pairs;
    note = `${Math.round(a.coverage * 100)}% letters anchored, heard "${text}"`;
  }

  const track = mouthTrack(samples, sampleRate, line.text, anchors);
  result[line.id] = {duration: Number(duration.toFixed(3)), mouth: track};
  console.log(line.id, `${line.at.toFixed(1)}–${(line.at + duration).toFixed(2)}s`, note);
}

fs.writeFileSync(path.join(ROOT, 'src/generated/voice.json'), JSON.stringify(result));

let ok = true;
LINES.forEach((l, i) => {
  const end = l.at + result[l.id].duration;
  const next = LINES[i + 1]?.at ?? VIDEO.duration;
  if (end > next) {
    ok = false;
    console.warn(`⚠ ${l.id} ends at ${end.toFixed(2)}s but the next line/end is at ${next}s – adjust "at" in src/story/demo.js`);
  }
});
console.log(ok ? '✓ no overlapping lines' : '');
