// Synthesises an original score and sound effects, so nothing needs licensing.
// Melancholy piano, dark strings and a bamboo flute in A minor, over rain.
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {ROOT, writeWav} from './lib.mjs';

const SR = 44100;
const OUT = path.join(ROOT, 'public/audio');
const DUR = 30;
fs.mkdirSync(OUT, {recursive: true});
let seed = 7;
const rand = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
const L = new Float32Array(SR * DUR);
const R = new Float32Array(SR * DUR);
const hz = (m) => 440 * 2 ** ((m - 69) / 12);
const put = (at, buf, gain, pan = 0) => {
  const s = Math.floor(at * SR);
  for (let i = 0; i < buf.length && s + i < L.length; i++) {
    L[s + i] += buf[i] * gain * Math.min(1, 1 - pan);
    R[s + i] += buf[i] * gain * Math.min(1, 1 + pan);
  }
};
const piano = (m, len = 3) => {
  const f = hz(m);
  const parts = [1, 0.5, 0.26, 0.14, 0.09, 0.05].map((a, k) => ({a, w: 2 * Math.PI * f * (k + 1) * Math.sqrt(1 + 0.0004 * (k + 1) ** 2), d: 1.1 + k * 0.9 + (m - 50) * 0.02}));
  return Float32Array.from({length: Math.floor(SR * len)}, (_, i) => {
    const t = i / SR;
    let v = 0;
    for (const p of parts) v += p.a * Math.sin(p.w * t) * Math.exp(-t * p.d);
    return v * Math.min(1, t / 0.004) * Math.min(1, (len - t) / 0.2);
  });
};
const strings = (m, len) => {
  const f = hz(m);
  let lp1 = 0;
  let lp2 = 0;
  return Float32Array.from({length: Math.floor(SR * len)}, (_, i) => {
    const t = i / SR;
    let v = 0;
    for (const d of [0.996, 1, 1.0045]) v += ((t * f * d * (1 + 0.0015 * Math.sin(t * 31))) % 1) * 2 - 1;
    lp1 += 0.075 * (v - lp1);
    lp2 += 0.075 * (lp1 - lp2);
    return lp2 * Math.min(1, t / 0.9) * Math.min(1, (len - t) / 0.7);
  });
};
const flute = (m, len) => {
  const out = new Float32Array(Math.floor(SR * len));
  let ph = 0;
  let n = 0;
  for (let i = 0; i < out.length; i++) {
    const t = i / SR;
    const vib = 1 + 0.006 * Math.sin(2 * Math.PI * 5.2 * t) * Math.min(1, t / 0.35) - 0.025 * Math.exp(-t * 28);
    ph += (2 * Math.PI * hz(m) * vib) / SR;
    n = n * 0.85 + (rand() * 2 - 1) * 0.15;
    const env = Math.min(1, t / 0.06) * Math.min(1, (len - t) / 0.12);
    out[i] = env * (Math.sin(ph) + 0.28 * Math.sin(2 * ph) + 0.1 * Math.sin(3 * ph) + n * 0.22);
  }
  return out;
};
const boom = () => {
  let ph = 0;
  return Float32Array.from({length: SR * 2}, (_, i) => {
    const t = i / SR;
    ph += (2 * Math.PI * (38 + 45 * Math.exp(-t * 9))) / SR;
    return Math.sin(ph) * Math.exp(-t * 2.6) * Math.min(1, t / 0.004);
  });
};

// [start, length, bass, chord tones]. Follows the story: waiting, lie, discovery, confrontation, rain.
const Am = [45, [57, 60, 64]];
const F = [41, [57, 60, 65]];
const C = [48, [55, 60, 64]];
const E = [40, [56, 59, 64]];
const Dm = [38, [57, 62, 65]];
const G = [43, [55, 59, 62]];
const score = [[0, 2.5, Am], [2.5, 2.5, F], [5, 2.5, C], [7.5, 2.6, E], [10.1, 2.7, Dm], [12.8, 1.9, Am], [14.7, 1.9, F], [16.6, 1.5, Dm], [18.1, 1.5, E], [19.6, 1.9, Am], [21.5, 1.9, G], [23.4, 1.8, F], [25.2, 1.8, E], [27, 3, Am]];
for (const [at, len, [bass, tones]] of score) {
  const tense = at >= 10 && at < 23;
  put(at, piano(bass, len + 1.2), 0.3, -0.15);
  for (const m of tones) put(at, strings(m, len + 0.7), tense ? 0.2 : 0.13, m % 2 ? 0.4 : -0.4);
  put(at, strings(bass, len + 0.7), tense ? 0.22 : 0.12);
  const n = Math.round(len / (at >= 19.6 && at < 23 ? 0.235 : 0.42));
  const order = [0, 1, 2, 1, 2, 0];
  for (let j = 0; j < n; j++) put(at + (j * len) / n, piano(tones[order[j % 6]] + (j % 6 === 4 ? 12 : 0), 2), 0.12 + (j === 0 ? 0.04 : 0), 0.2);
}
// Heartbeat while the messages come in; low hits on the story beats.
for (let t = 10.5; t < 13; t += 0.72) { put(t, boom(), 0.28); put(t + 0.2, boom(), 0.17); }
for (const t of [11.75, 14.25, 19.5, 26.3]) put(t, boom(), 0.6);
// Melody: [time, midi, seconds].
const tune = [[1.2, 76, 1.2], [2.5, 72, 0.8], [3.4, 74, 0.5], [4, 72, 0.9], [9.2, 71, 0.8], [18.2, 76, 0.7], [18.9, 80, 0.6],
  [22.3, 74, 0.5], [22.8, 71, 0.6], [26.3, 76, 0.7], [27, 81, 1.1], [28.1, 79, 0.45], [28.55, 76, 0.45], [29, 72, 1]];
for (const [t, m, l] of tune) put(t, flute(m, l), 0.085, 0.1);
// Rain: muffled behind the window at first, open on the street. Thunder as she leaves.
let muffled = [0, 0];
let rumble = 0;
for (let i = 0; i < L.length; i++) {
  const t = i / SR;
  const inside = t < 10.5 ? 1 : t < 12.5 ? 0.6 : 0;
  const outside = Math.min(1, Math.max(0, (t - 19.4) / 0.4));
  [L, R].forEach((ch, c) => {
    const w = rand() * 2 - 1;
    muffled[c] += 0.05 * (w - muffled[c]);
    ch[i] += muffled[c] * 0.16 * inside + (w * 0.007 + muffled[c] * 0.07) * outside;
  });
  rumble += 0.012 * (rand() * 2 - 1 - rumble);
  const th = t > 19.7 ? Math.exp(-(t - 19.7) * 1.1) * Math.min(1, (t - 19.7) / 0.1) : 0;
  L[i] += rumble * th * 3; R[i] += rumble * th * 3;
}
// Small stereo room.
for (const [ch, d] of [[L, [0.071, 0.113, 0.167]], [R, [0.079, 0.127, 0.181]]]) {
  const dry = ch.slice();
  d.forEach((s, k) => {
    const o = Math.floor(s * SR);
    for (let i = o; i < ch.length; i++) ch[i] += dry[i - o] * 0.2 * 0.75 ** k;
  });
}
let peak = 0;
for (let i = 0; i < L.length; i++) peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
const norm = (c) => c.map((v) => (v / peak) * 0.85);
const wav = path.join(OUT, 'music.wav');
writeWav(wav, [norm(L), norm(R)], SR);
execFileSync('npx', ['remotion', 'ffmpeg', '-y', '-loglevel', 'error', '-i', wav, '-b:a', '192k', path.join(OUT, 'music.mp3')], {cwd: ROOT, stdio: 'inherit'});
fs.rmSync(wav);

const sfx = (name, len, fn) => {
  const b = Float32Array.from({length: Math.floor(SR * len)}, (_, i) => fn(i / SR, i));
  const p = b.reduce((m, v) => Math.max(m, Math.abs(v)), 0);
  writeWav(path.join(OUT, `${name}.wav`), [b.map((v) => (v / p) * 0.8)], SR);
};
let lp = 0;
sfx('step', 0.16, (t) => { lp = lp * 0.88 + (rand() * 2 - 1) * 0.12; return (lp * 2 + Math.sin(2 * Math.PI * 95 * t) * 0.5) * Math.exp(-t * 38) * Math.min(1, t / 0.003); });
let a1 = 0; let a2 = 0;
sfx('whoosh', 0.75, (t) => {
  const u = t / 0.75;
  const k = 0.03 + 0.25 * Math.sin(Math.PI * u) ** 2;
  a1 += k * (rand() * 2 - 1 - a1); a2 += k * 0.25 * (a1 - a2);
  return (a1 - a2) * Math.sin(Math.PI * u) ** 1.5;
});
let sp = 0;
sfx('splash', 0.3, (t) => { sp += 0.4 * (rand() * 2 - 1 - sp); return sp * Math.exp(-t * 17) * Math.min(1, t / 0.006) + Math.sin(2 * Math.PI * 90 * t) * 0.35 * Math.exp(-t * 34); });
sfx('buzz', 0.42, (t) => Math.sign(Math.sin(2 * Math.PI * 155 * t)) * Math.sin(2 * Math.PI * 78 * t) * (t < 0.16 || (t > 0.22 && t < 0.38) ? 1 : 0) * 0.7);
console.log('✓ public/audio written');
