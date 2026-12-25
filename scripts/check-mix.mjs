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
lines.forEach((l, k) => {
  const [a, b] = tracks.map(({samples, sampleRate: r}) => align(letters(l.text), recognise(samples.slice(Math.max(0, Math.floor((l.start - 0.1) * r)), Math.floor((l.end + 0.1) * r)), r).hyp).coverage);
  console.log(String(k + 1).padStart(2), `voice ${a.toFixed(2)}  mix ${b.toFixed(2)}`, b < a - 0.15 ? '← masked' : '');
});
