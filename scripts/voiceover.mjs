// Bengali text → public/voice/<line id>.wav, using offline neural voices.
//   npm run voice            all lines
//   npm run voice -- l02 l05 only these lines (keeps your own recordings of the others)
import fs from 'node:fs';
import path from 'node:path';
import {LINES, VOICES} from '../src/story/demo.js';
import {resample, TTS_MODELS, VOICE_DIR, writeWav} from './lib.mjs';

if (Object.values(TTS_MODELS).some((m) => !fs.existsSync(m.dir))) {
  console.error('Voice models missing. Run: npm run voice:setup');
  process.exit(1);
}
const {default: sherpa} = await import('sherpa-onnx-node');
const load = (m) => new sherpa.OfflineTts({
  model: {
    vits: {
      model: path.join(m.dir, m.file),
      tokens: path.join(m.dir, 'tokens.txt'),
      dataDir: m.data ? path.join(m.dir, m.data) : '',
      noiseScale: 0.5, noiseScaleW: 0.6, lengthScale: 1,
    },
    numThreads: 4, provider: 'cpu',
  },
  maxNumSentences: 1,
});
const engines = {};

const only = process.argv.slice(2);
const RATE = 44100;
fs.mkdirSync(VOICE_DIR, {recursive: true});
for (const line of LINES.filter((l) => !only.length || only.includes(l.id))) {
  const v = VOICES[line.who];
  const tts = (engines[v.model] ??= load(TTS_MODELS[v.model]));
  // Speak slower by `pitch`, then play back faster by `pitch`: shifts pitch and
  // formants together, without time-stretch artefacts.
  const a = tts.generate({text: v.model === 'male' ? line.text.replace(/!/g, ',') : line.text, sid: v.speaker ?? 0, speed: (line.speed ?? v.speed) / v.pitch});
  let x = resample(a.samples, a.sampleRate * v.pitch, RATE);
  // Trim silence, normalise, short fades.
  let s = 0;
  let e = x.length - 1;
  while (s < e && Math.abs(x[s]) < 0.015) s++;
  while (e > s && Math.abs(x[e]) < 0.015) e--;
  x = x.slice(Math.max(0, s - RATE * 0.04), Math.min(x.length, e + RATE * 0.08));
  const peak = x.reduce((m, q) => Math.max(m, Math.abs(q)), 0);
  const fade = RATE * 0.015;
  x = x.map((q, i) => (q / peak) * 0.85 * Math.min(1, i / fade, (x.length - 1 - i) / fade));
  writeWav(path.join(VOICE_DIR, `${line.id}.wav`), [x], RATE);
  console.log(line.id, line.who.padEnd(8), `${(x.length / RATE).toFixed(2)}s`, line.text);
}
