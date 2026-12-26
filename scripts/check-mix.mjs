// Is the narration clear? Compares the voice and music+effects stems line by line, and lets the
// speech recogniser listen to the finished master.   node scripts/check-mix.mjs [ep01] [mix.wav]
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {readWav, ROOT} from './lib.mjs';
import {align, letters, recognise} from './speech.mjs';

const [id = 'ep01', given] = process.argv.slice(2);
const tmp = path.join(ROOT, 'out/mix', id);
const wav = given ?? path.join(tmp, 'master.wav');
if (!given) execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', path.join(ROOT, 'public', id, 'master.flac'), '-ac', '1', wav]);
const {lines} = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/episodes', id, 'captions.json')));
const [voice, bed, mix] = [path.join(tmp, 'voice.wav'), path.join(tmp, 'bed.wav'), wav].map(readWav);
const cut = ({samples, sampleRate: r}, a, b) => samples.slice(Math.max(0, Math.floor(a * r)), Math.floor(b * r));
const dB = (x) => 10 * Math.log10(x.reduce((s, v) => s + v * v, 0) / x.length + 1e-12);
let bad = 0;
lines.forEach((l, k) => {
  const v = dB(cut(voice, l.start, l.end));
  const over = v - dB(cut(bed, l.start, l.end));
  const r = recognise(cut(mix, l.start - 0.1, l.end + 0.1), mix.sampleRate);
  const heard = align(letters(l.text), r.hyp).coverage;
  if (over < 12) bad++;
  console.log(over < 12 ? '✗' : '✓', String(k + 1).padStart(2), `voice ${over.toFixed(1)} dB above music+effects · recognised ${heard.toFixed(2)}`, heard < 0.6 ? r.text : '');
});
if (bad) process.exitCode = 1;
