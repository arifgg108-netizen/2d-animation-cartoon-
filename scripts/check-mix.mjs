// Audio-only mix first:  npx remotion render Episode01 mix.wav --codec=wav --props='{"picture":false}'
// Is the narration still clear under music and effects? Compares recognised letters, voice alone vs final mix.
//   node scripts/check-mix.mjs mix.wav ep01
import fs from 'node:fs';
import path from 'node:path';
import {readWav, ROOT} from './lib.mjs';
import {align, letters, recognise} from './speech.mjs';

const [file, id = 'ep01'] = process.argv.slice(2);
const {lines} = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/episodes', id, 'captions.json')));
const tracks = [readWav(path.join(ROOT, 'public', id, 'voice.wav')), readWav(file)];
console.log('peak of mix', tracks[1].samples.reduce((m, v) => Math.max(m, Math.abs(v)), 0).toFixed(2));
const [voice, mix] = tracks;
const R = voice.sampleRate;
if (mix.sampleRate !== R) throw new Error(`mix must be ${R} Hz`);
const dB = (x) => 10 * Math.log10(x.reduce((s, v) => s + v * v, 0) / x.length + 1e-12);
let bad = 0;
lines.forEach((l, k) => {
  const [a, b] = [Math.floor(l.start * R), Math.floor(l.end * R)];
  const v = voice.samples.slice(a, b);
  const m = mix.samples.slice(a, b);
  // The voice's gain in the mix is its projection; what is left over is music and effects.
  const gain = v.reduce((s, q, i) => s + q * (m[i] ?? 0), 0) / v.reduce((s, q) => s + q * q, 0);
  const over = dB(v.map((q) => q * gain)) - dB(v.map((q, i) => (m[i] ?? 0) - q * gain));
  const [c0, c1] = tracks.map(({samples}) => align(letters(l.text), recognise(samples.slice(Math.max(0, a - R * 0.1), b + R * 0.1), R).hyp).coverage);
  const ok = over >= 10;
  if (!ok) bad++;
  console.log(ok ? '✓' : '✗', String(k + 1).padStart(2), `voice ${over.toFixed(1)} dB above music+effects · recognised alone ${c0.toFixed(2)}, in mix ${c1.toFixed(2)}`);
});
if (bad) process.exitCode = 1;
