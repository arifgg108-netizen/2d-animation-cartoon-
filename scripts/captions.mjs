// script.txt (one caption per line) + voice.wav → captions.json with a time for every word.
//   node scripts/captions.mjs ep01
// Timings come from the recording itself, not from an SRT, so they always match the voice.
import fs from 'node:fs';
import path from 'node:path';
import {readWav, ROOT} from './lib.mjs';
import {align, letters, recognise, recognizer} from './speech.mjs';
import {mouthTrack} from './visemes.mjs';

const id = process.argv[2] ?? 'ep01';
const dir = path.join(ROOT, 'src/episodes', id);
const {SPOKEN_BY} = await import(`../src/episodes/${id}/episode.js`);
const {samples, sampleRate} = readWav(path.join(ROOT, 'public', id, 'voice.wav'));
const lines = fs.readFileSync(path.join(dir, 'script.txt'), 'utf8').trim().split('\n').map((l) => l.trim());
if (!recognizer) throw new Error('Speech recogniser missing. Run: npm run voice:setup');

// Loudness every 10 ms → pauses.
const H = 0.01;
const hop = Math.round(sampleRate * H);
const loud = Array.from({length: Math.floor(samples.length / hop)}, (_, f) => {
  let e = 0;
  for (let i = f * hop; i < (f + 1) * hop; i++) e += samples[i] ** 2;
  return Math.sqrt(e / hop) > 0.013;
});
const speech = []; // [start, end] of voiced stretches; gaps under 0.18 s are joined
loud.forEach((v, f) => {
  if (!v) return;
  const last = speech.at(-1);
  if (last && (f * H) - last[1] < 0.18) last[1] = (f + 1) * H;
  else speech.push([f * H, (f + 1) * H]);
});
// Recognise in chunks of up to ~6 s, cut inside pauses (always at long ones).
const chunks = [];
for (const s of speech) {
  const c = chunks.at(-1);
  if (c && s[1] - c[0] < 6 && s[0] - c[1] < 0.55) c[1] = s[1];
  else chunks.push([...s]);
}
const hyp = [];
for (const [a, b] of chunks) {
  const s = Math.max(0, a - 0.15);
  const r = recognise(samples.slice(Math.floor(s * sampleRate), Math.floor((b + 0.15) * sampleRate)), sampleRate);
  hyp.push(...r.hyp.map((q) => ({...q, t: q.t + s})));
  console.log(`${a.toFixed(1)}–${b.toFixed(1)}`, r.text);
}

// Align all letters at once. Numbers are matched by how they are spoken.
const SPOKEN = {'২৬': 'ছাব্বিশ'};
const words = lines.flatMap((l, k) => l.split(/\s+/).map((text) => ({text, line: k})));
const chars = [];
words.forEach((w, i) => {
  w.from = chars.length;
  chars.push(...letters(Object.entries(SPOKEN).reduce((s, [n, v]) => s.replace(n, v), w.text)), ' ');
  w.to = chars.length;
  w.i = i;
});
const {pairs, coverage} = align(chars, hyp);
for (const w of words) {
  const hits = pairs.filter(([c]) => c >= w.from && c < w.to);
  w.size = w.to - w.from;
  if (hits.length) {
    // Extrapolate to the word's first letter (~60 ms a letter).
    w.t = hits[0][1] - Math.min(0.2, (hits[0][0] - w.from) * 0.05);
    w.sure = hits.length / (w.size - 1);
  }
}
// Drop anchors that run backwards, then fill gaps by letter count.
let last = -1;
for (const w of words) { if (w.t !== undefined && w.sure < 0.25) delete w.t; if (w.t !== undefined) { if (w.t <= last + 0.03) delete w.t; else last = w.t; } }
const total = samples.length / sampleRate;
if (words[0].t === undefined) words[0].t = speech[0][0];
for (let i = 0; i < words.length; i++) {
  if (words[i].t !== undefined) continue;
  let j = i;
  while (j < words.length && words[j].t === undefined) j++;
  const a = words[i - 1];
  const b = words[j]?.t ?? speech.at(-1)[1];
  const span = [a, ...words.slice(i, j)];
  const sum = span.reduce((s, w) => s + w.size, 0);
  let acc = a.size;
  for (let k = i; k < j; k++) { words[k].t = a.t + ((b - a.t) * acc) / sum; acc += words[k].size; }
}
// A line starts where the voice does: snap to the end of a nearby pause.
const out = lines.map((text, k) => {
  const ws = words.filter((w) => w.line === k);
  const start = ws[0].t;
  const before = words.filter((w) => w.line < k).at(-1)?.t ?? -1; // the voice may start a little earlier than the first letter that was recognised
  const snap = speech.map((s) => s[0]).filter((s) => Math.abs(s - start) < 0.35 || (s < start && start - s < 0.6 && s > before + 0.3)).sort((x, y) => Math.abs(x - start) - Math.abs(y - start))[0];
  if (snap !== undefined && snap < (ws[1]?.t ?? Infinity)) ws[0].t = snap;
  return {text, start: ws[0].t, snapped: snap !== undefined, words: ws};
});
out.forEach((l, k) => {
  const next = out[k + 1]?.start ?? total;
  const voicedEnd = Math.max(...speech.map((s) => s[1]).filter((e) => e > l.start && e <= next + 0.05), l.words.at(-1).t + 0.25);
  l.end = Math.min(next, voicedEnd + 0.2);
});
// Lip-sync for the lines a character speaks, anchored at every word.
out.forEach((l, k) => {
  l.who = SPOKEN_BY[k + 1];
  if (!l.who) return;
  let c = 0;
  const anchors = l.words.map((w) => {
    const all = letters(w.text);
    const a = [c + Math.max(0, all.findIndex((ch) => /[\u0980-\u09ff]/.test(ch))), w.t - l.start];
    c += all.length + 1;
    return a;
  });
  l.mouth = mouthTrack(samples.slice(Math.floor(l.start * sampleRate), Math.floor(l.end * sampleRate)), sampleRate, l.text, anchors);
});
const r2 = (v) => Number(v.toFixed(2));
fs.writeFileSync(path.join(dir, 'captions.json'), JSON.stringify({duration: r2(total), speech: speech.map((s) => s.map(r2)), lines: out.map((l) => ({text: l.text, start: r2(l.start), end: r2(l.end), who: l.who, mouth: l.mouth, words: l.words.map((w) => [w.text, r2(w.t)])}))}));
console.log(`${Math.round(coverage * 100)}% of letters anchored to the audio`);
const ts = (s) => { const ms = Math.round(s * 1000); const p = (n, w = 2) => String(n).padStart(w, '0'); return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`; };
fs.mkdirSync(path.join(ROOT, 'out'), {recursive: true});
fs.writeFileSync(path.join(ROOT, 'out', `${id}.srt`), out.map((l, k) => `${k + 1}\n${ts(l.start)} --> ${ts(l.end)}\n${l.text}\n`).join('\n'));
out.forEach((l, k) => console.log(String(k + 1).padStart(2), l.snapped ? ' ' : '·', `${l.start.toFixed(2)}–${l.end.toFixed(2)}`, l.text));
