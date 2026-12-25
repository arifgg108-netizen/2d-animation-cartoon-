// Cinematic score, sound design and final mix → public/ep01/master.flac
//   node src/episodes/ep01/master.mjs
// Needs FluidSynth and the free MuseScore General soundfont (Debian/Ubuntu: apt install fluidsynth musescore-general-soundfont).
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {readWav, ROOT, writeWav} from '../../../scripts/lib.mjs';

const SOUNDFONT = process.env.SOUNDFONT ?? '/usr/share/sounds/sf3/MuseScore_General_Full.sf3';
const DUR = 95.4;
const SR = 48000;
const PUB = path.join(ROOT, 'public/ep01');
const TMP = path.join(ROOT, 'out/mix');
fs.mkdirSync(TMP, {recursive: true});
const ff = (...args) => execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...args], {stdio: ['ignore', 'inherit', 'inherit']});

// ── Score ────────────────────────────────────────────────────────────────────
// channel: [General MIDI program, volume, pan, reverb]
const INST = {piano: [0, 88, 58, 70], strings: [48, 80, 64, 90], slow: [49, 78, 64, 95], cello: [42, 86, 74, 85], bass: [43, 92, 60, 60], trem: [44, 96, 60, 85], harp: [46, 74, 44, 85], flute: [73, 64, 52, 95], pad: [89, 104, 64, 90], timp: [47, 62, 64, 80]};
const names = Object.keys(INST);
const channel = (n) => { const i = names.indexOf(n); return i < 9 ? i : i + 1; }; // channel 9 is the drum kit
const events = []; // [ms, bytes]
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const ms = (s) => Math.max(0, Math.round(s * 1000));
names.forEach((n) => { const c = channel(n); const [prog, vol, pan, rev] = INST[n]; events.push([0, [0xc0 | c, prog]], [0, [0xb0 | c, 7, vol]], [0, [0xb0 | c, 10, pan]], [0, [0xb0 | c, 91, rev]], [0, [0xb0 | c, 11, 100]]); });
const note = (inst, t, len, midi, vel) => {
  const c = channel(inst);
  const at = ms(t + (inst === 'piano' || inst === 'harp' ? (rnd() - 0.5) * 0.024 : 0));
  events.push([at, [0x90 | c, midi, Math.round(Math.min(110, vel * (0.93 + rnd() * 0.14)))]], [at + ms(len), [0x80 | c, midi, 0]]);
};
/** Expression curve on a whole section: [[seconds, 0..127], …]. */
const swell = (inst, keys) => {
  const c = channel(inst);
  for (let i = 0; i < keys.length - 1; i++) {
    const [[t0, a], [t1, b]] = [keys[i], keys[i + 1]];
    for (let t = t0; t < t1; t += 0.06) events.push([ms(t), [0xb0 | c, 11, Math.round(a + ((b - a) * (t - t0)) / (t1 - t0))]]);
  }
};
// Chords, voiced close so that lines move by step: [bass, tones…]
const C = {Am: [45, 57, 60, 64, 69], Am9: [45, 59, 60, 64, 67], F: [41, 57, 60, 65, 69], Fmaj: [41, 57, 60, 64, 65], C: [48, 55, 60, 64, 67], G: [43, 55, 59, 62, 67], Gb: [47, 55, 59, 62, 67], Dm: [38, 57, 62, 65, 69], Dm9: [38, 57, 60, 64, 65], E: [40, 56, 59, 64, 68], Esus: [40, 57, 59, 64, 69], Bdim: [47, 56, 59, 62, 65]};
const chords = (inst, vel, list, {low = true, top = true} = {}) => list.forEach(([t, name, len]) => { const [b, ...tones] = C[name]; (top ? tones : tones.slice(0, 3)).forEach((m) => note(inst, t, len + 0.25, m, vel)); if (low) note('bass', t, len + 0.1, b, vel + 6); });
/** Broken chords under the narration. */
const broken = (inst, vel, list, step, pattern) => list.forEach(([t, name, len]) => { const c = C[name]; for (let k = 0; k * step < len - 0.05; k++) note(inst, t + k * step, step * 2.6, pattern[k % pattern.length] === 0 ? c[0] : c[pattern[k % pattern.length]], vel - (k % 2) * 6); });
const line = (inst, vel, notes) => notes.forEach(([t, m, len]) => note(inst, t, len, m, vel));

// 0–4.2 Farm, heat and exhaustion: a low cello over a held chord
chords('slow', 50, [[0.1, 'Am9', 2.1], [2.2, 'Fmaj', 2.0]], {top: false});
line('cello', 70, [[0.3, 57, 1.5], [1.8, 60, 0.7], [2.4, 59, 0.6], [3.0, 57, 1.2]]);
broken('piano', 46, [[0.1, 'Am', 2.1], [2.2, 'Fmaj', 2.0]], 0.7, [0, 2, 3]);
// 4.2–11 Coming home: hope
const home = [[4.2, 'C', 1.7], [5.9, 'Gb', 1.7], [7.6, 'Am', 1.7], [9.3, 'Fmaj', 1.5]];
chords('slow', 54, home); broken('piano', 54, home, 0.425, [0, 2, 3, 4]); broken('harp', 40, home, 0.85, [4, 3]);
line('flute', 60, [[4.7, 76, 0.8], [5.5, 79, 0.4], [5.95, 74, 1.4], [7.6, 72, 0.8], [8.45, 76, 0.8], [9.3, 72, 1.3]]);
// 10.95–13.5 The door opens: warmth drains away
chords('trem', 52, [[10.95, 'Bdim', 2.4]]); note('timp', 10.98, 1.6, 40, 58); line('piano', 50, [[11.0, 40, 2.4], [11.02, 52, 2.4], [12.5, 77, 1.2]]);
swell('trem', [[10.9, 40], [11.5, 105], [13.4, 30]]);
// 13.5–23.3 The secret ticket, the flight, the dream of her
const hope = [[13.5, 'Fmaj', 2.4], [15.9, 'C', 2.1], [18.0, 'G', 2.1], [20.1, 'Fmaj', 1.7], [21.8, 'C', 1.7]];
chords('strings', 50, hope); broken('piano', 52, hope, 0.35, [0, 2, 3, 4, 3, 2]);
line('cello', 58, [[15.9, 64, 1.0], [16.9, 67, 1.0], [18.0, 67, 1.0], [19.0, 62, 1.0]]);
line('flute', 58, [[20.1, 76, 0.9], [21.0, 81, 0.75], [21.8, 79, 1.5]]); broken('harp', 44, hope.slice(3), 0.425, [1, 2, 3, 4]);
swell('strings', [[13.4, 70], [17.9, 95], [19.2, 118], [20.3, 90], [23.4, 60]]);
// 23.4–30.5 Three truths: something is wrong
chords('trem', 46, [[23.4, 'Dm9', 2.2], [25.6, 'Bdim', 1.9], [27.5, 'E', 1.6]]);
for (let t = 23.5; t < 28.2; t += 0.55) note('bass', t, 0.3, t < 25.6 ? 38 : t < 27.4 ? 35 : 40, 58 + (t - 23.5) * 4);
line('piano', 52, [[25.6, 71, 1.6], [26.05, 74, 1.4], [26.5, 77, 1.8]]);
note('timp', 28.35, 1.8, 40, 66); chords('slow', 58, [[28.35, 'E', 1.9]]);
swell('trem', [[23.3, 45], [26.0, 85], [28.2, 118], [29.1, 40], [29.2, 90]]);
// 30.5–40 The price he pays: the main theme
const theme = [[30.5, 'Am', 2.1], [32.6, 'Fmaj', 1.7], [34.3, 'C', 1.6], [35.9, 'G', 1.95], [37.85, 'Am9', 2.1]];
chords('slow', 52, theme); broken('piano', 50, theme, 0.525, [0, 2, 3, 4]);
line('cello', 74, [[30.6, 64, 1.0], [31.6, 69, 1.0], [32.6, 67, 0.85], [33.45, 65, 0.85], [34.3, 64, 1.5], [35.9, 62, 0.95], [36.85, 59, 0.95], [37.9, 60, 0.9], [38.8, 57, 1.2]]);
// 40–44 Distance as love
const love = [[40.0, 'Fmaj', 1.5], [41.5, 'G', 1.4], [42.9, 'Am', 1.3]];
chords('strings', 48, love); broken('piano', 52, love, 0.35, [0, 2, 3, 4]); line('flute', 56, [[40.1, 72, 0.9], [41.0, 76, 0.5], [41.5, 74, 1.3], [42.9, 72, 1.2]]);
// 44–54.4 Silence in the house: almost nothing
[[44.2, 45, 57], [47.2, 41, 57], [49.0, 38, 57], [51.6, 40, 56]].forEach(([t, a, b]) => { note('pad', t, 3, a, 56); note('pad', t, 3, b, 50); });
line('piano', 44, [[44.4, 76, 2.4], [45.8, 75, 2], [47.4, 76, 2.4], [49.1, 65, 2.4], [50.4, 69, 2], [51.7, 68, 2.4], [53.0, 71, 2]]);
// 54.4–61 Caught
chords('trem', 50, [[54.45, 'Bdim', 1.6], [56.05, 'Dm9', 1.6], [57.65, 'E', 2.0], [59.65, 'Am', 1.4]]); note('timp', 54.45, 1.6, 41, 62); note('timp', 57.65, 1.6, 40, 52);
for (let t = 56.05; t < 59.6; t += 0.4) note('bass', t, 0.22, t < 57.6 ? 38 : 40, 60);
swell('trem', [[54.3, 60], [54.7, 112], [56, 62], [57.6, 80], [58.8, 112], [61, 35]]);
// 61–68 Distance as secrecy: the theme, alone
const alone = [[61.0, 'Am', 1.7], [62.7, 'Fmaj', 2.5], [65.2, 'Dm9', 1.3], [66.5, 'E', 1.4]];
chords('slow', 48, alone, {top: false}); broken('piano', 44, alone, 0.65, [0, 3, 2]);
line('cello', 68, [[61.1, 64, 0.8], [61.9, 69, 0.8], [62.7, 67, 1.2], [63.9, 65, 1.2], [65.2, 65, 0.65], [65.85, 62, 0.65], [66.5, 64, 1.4]]);
// 68–82 The quiet question, and her answer
[[68.2, 'Am9', 3.5], [71.7, 'Dm9', 2.8]].forEach(([t, n, l]) => { C[n].slice(0, 3).forEach((m) => note('pad', t, l, m, 52)); });
line('piano', 46, [[68.3, 64, 1.6], [69.8, 60, 1.6], [71.7, 65, 2.4], [73.2, 64, 1.4]]);
chords('trem', 42, [[74.5, 'E', 2.3]], {top: false});
const tears = [[76.9, 'Am', 2.3], [79.2, 'Fmaj', 1.5], [80.7, 'E', 1.4]];
chords('strings', 54, tears); broken('piano', 48, tears, 0.575, [0, 2, 3, 4]); line('cello', 74, [[77.0, 69, 1.1], [78.1, 71, 0.55], [78.65, 72, 1.6], [80.3, 71, 0.5], [80.8, 68, 1.3]]);
swell('strings', [[76.8, 65], [79.2, 112], [80.7, 100], [82.2, 50]]);
// 82–86.6 Someone at the door; title
chords('trem', 44, [[82.0, 'Dm9', 1.9], [83.9, 'Bdim', 1.3]]); [82.0, 82.9, 83.8, 84.5].forEach((t) => note('bass', t, 0.4, 38, 60));
note('timp', 85.2, 2, 33, 70); chords('slow', 60, [[85.2, 'Am', 1.4]]); line('piano', 56, [[85.2, 33, 2], [85.2, 45, 2]]);
swell('trem', [[82, 45], [85.1, 118], [85.3, 40]]);
// 86.6–92.4 What did she hide?
const night = [[86.7, 'Am9', 1.9], [88.6, 'Fmaj', 1.9], [90.5, 'E', 1.9]];
chords('trem', 40, night, {top: false}); broken('harp', 50, night, 0.317, [1, 2, 3, 2]); broken('piano', 42, night, 0.95, [0, 4]);
swell('trem', [[86.6, 50], [90, 80], [92.4, 110], [92.45, 40]]);
// 92.4–95.4 Until part two
chords('strings', 54, [[92.4, 'Am', 2.7]]); line('piano', 54, [[92.45, 45, 2.8], [92.85, 57, 2.4], [93.25, 64, 2.2], [93.65, 69, 2], [94.05, 76, 1.8]]);
swell('strings', [[92.3, 95], [94.3, 100], [95.3, 15]]);

const vlq = (n) => { const b = [n & 127]; while ((n >>= 7)) b.unshift((n & 127) | 128); return b; };
events.sort((a, b) => a[0] - b[0] || (a[1][0] & 0xf0) - (b[1][0] & 0xf0));
let now = 0;
const body = [0, 0xff, 0x51, 3, 0x07, 0xa1, 0x20]; // 500 ms per beat, 500 ticks per beat: 1 tick = 1 ms
for (const [t, bytes] of events) { body.push(...vlq(t - now), ...bytes); now = t; }
body.push(...vlq(500), 0xff, 0x2f, 0);
const u32 = (n) => [n >>> 24, (n >> 16) & 255, (n >> 8) & 255, n & 255];
const mid = path.join(TMP, 'score.mid');
fs.writeFileSync(mid, Buffer.from([...Buffer.from('MThd'), ...u32(6), 0, 0, 0, 1, 500 >> 8, 500 & 255, ...Buffer.from('MTrk'), ...u32(body.length), ...body]));
const scoreWav = path.join(TMP, 'score.wav');
execFileSync('fluidsynth', ['-ni', '-q', '-g', '0.6', '-r', String(SR), '-o', 'synth.reverb.room-size=0.75', '-o', 'synth.reverb.level=0.8', '-o', 'synth.reverb.damp=0.35', '-o', 'synth.reverb.width=0.9', '-F', scoreWav, SOUNDFONT, mid], {stdio: ['ignore', 'ignore', 'inherit']});

// ── Sound design ─────────────────────────────────────────────────────────────
const L = new Float32Array(SR * DUR);
const R = new Float32Array(SR * DUR);
const put = (file, at, gain, pan = 0) => {
  const {samples, sampleRate} = readWav(file);
  const o = Math.round(at * SR);
  for (let i = 0; i < (samples.length * SR) / sampleRate - 1; i++) {
    const p = (i * sampleRate) / SR; const k = Math.floor(p);
    const v = (samples[k] + ((samples[k + 1] ?? 0) - samples[k]) * (p - k)) * gain;
    if (o + i >= 0 && o + i < L.length) { L[o + i] += v * (1 - Math.max(0, pan)); R[o + i] += v * (1 + Math.min(0, pan)); }
  }
};
/** Continuous bed made by fn(t) → [left, right], faded in and out. */
const bed = (from, to, fade, fn) => { for (let i = Math.round(from * SR); i < Math.min(L.length, to * SR); i++) { const t = i / SR; const g = Math.min(1, (t - from) / fade, (to - t) / fade); const [l, r] = fn(t); L[i] += l * g; R[i] += r * g; } };
const wind = (gain, colour) => { let a = 0; let b = 0; return (t) => { const k = colour * (1 + 0.5 * Math.sin(t * 0.9) + 0.3 * Math.sin(t * 2.3)); a += k * (rnd() * 2 - 1 - a); b += k * (rnd() * 2 - 1 - b); const g = gain * (0.7 + 0.3 * Math.sin(t * 0.7)); return [a * g, b * g]; }; };
const crickets = (gain) => (t) => { const chirp = (f, rate, ph) => { const u = (t * rate + ph) % 1; return u < 0.32 ? Math.sin(2 * Math.PI * f * t) * Math.sin((Math.PI * u) / 0.32) * (0.5 + 0.5 * Math.sin(2 * Math.PI * 42 * t)) : 0; }; return [gain * chirp(4300, 1.9, 0), gain * chirp(4750, 1.6, 0.4)]; };
bed(0, 4.35, 0.5, wind(0.1, 0.03)); bed(30.5, 39.9, 0.8, wind(0.08, 0.025));                      // open desert
bed(4.1, 13.4, 0.8, crickets(0.012)); bed(44, 49, 0.6, crickets(0.007)); bed(53.6, 61, 0.6, crickets(0.007)); bed(68, 82, 0.8, crickets(0.007)); bed(81.8, 86.4, 0.4, crickets(0.014)); bed(86.6, 89.2, 0.3, crickets(0.009)); // village evening
bed(17.95, 20.3, 0.7, wind(0.28, 0.02));                                                              // jet
bed(89.1, 92.4, 0.5, wind(0.05, 0.05));
const heart = (t, g) => { for (const [d, k] of [[0, 1], [0.24, 0.65]]) { const o = Math.round((t + d) * SR); for (let i = 0; i < SR * 0.3; i++) { const u = i / SR; const v = Math.sin(2 * Math.PI * (52 - 40 * u) * u) * Math.exp(-u * 16) * Math.min(1, u / 0.006) * g * k; if (o + i < L.length) { L[o + i] += v; R[o + i] += v; } } } };
[54.6, 55.5, 56.4, 84.0, 84.6].forEach((t) => heart(t, 0.16));
const fx = (n) => path.join(PUB, `${n}.wav`);
const q = createRequire(path.join(ROOT, 'package.json'));
const bundle = path.join(TMP, 'shots.mjs');
q('esbuild').buildSync({entryPoints: [path.join(ROOT, 'src/episodes/ep01/shots.jsx')], bundle: true, format: 'esm', platform: 'node', outfile: bundle, jsx: 'automatic', packages: 'external', logLevel: 'error'});
const {STEPS} = await import(bundle);
STEPS.forEach((c) => put(path.join(ROOT, 'public/audio/step.wav'), c.t, c.t > 81 && c.t < 86 ? 0.07 : 0.05));
[4.0, 39.7, 89.0].forEach((t) => put(path.join(ROOT, 'public/audio/whoosh.wav'), t, 0.05));
put(fx('creak'), 9.35, 0.07, 0.3); put(fx('creak'), 53.75, 0.05, -0.4);
put(fx('crack'), 28.35, 0.12); put(fx('crack'), 63.45, 0.05);
[47.3, 48.3, 60.1, 60.6].forEach((t) => put(fx('tick'), t, 0.05, 0.2));
[83.95, 84.3, 84.65].forEach((t) => put(fx('knock'), t, 0.14, 0.3));
put(fx('siren'), 89.2, 0.018, 0.4); put(fx('tick'), 93.3, 0.07); put(fx('pop'), 94.1, 0.07);
const fxWav = path.join(TMP, 'fx.wav');
writeWav(fxWav, [L, R], SR);

// ── Voice levelling ──────────────────────────────────────────────────────────
// Every caption line is brought to the same speech level (at most ±6 dB), gliding between lines.
const raw = readWav(path.join(PUB, 'voice.wav'));
const {lines} = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/episodes/ep01/captions.json')));
const hop = Math.round(raw.sampleRate * 0.02);
const speechLevel = (a, b) => { // average of the voiced 20 ms blocks only, in dB
  const e = [];
  for (let i = Math.floor(a * raw.sampleRate); i + hop < b * raw.sampleRate; i += hop) { let q = 0; for (let k = 0; k < hop; k++) q += raw.samples[i + k] ** 2; if (q / hop > 1.6e-4) e.push(q / hop); }
  return 10 * Math.log10(e.reduce((x, y) => x + y, 0) / Math.max(1, e.length) + 1e-9);
};
const levels = lines.map((l) => speechLevel(l.start, l.end));
const target = [...levels].sort((x, y) => x - y)[levels.length >> 1];
const gains = levels.map((v) => Math.max(-6, Math.min(6, target - v)));
console.log(`voice: lines were ${Math.min(...levels).toFixed(1)} … ${Math.max(...levels).toFixed(1)} dB, now ${Math.min(...levels.map((v, i) => v + gains[i])).toFixed(1)} … ${Math.max(...levels.map((v, i) => v + gains[i])).toFixed(1)} dB`);
const even = path.join(TMP, 'voice-even.wav');
writeWav(even, [raw.samples.map((v, i) => {
  const t = i / raw.sampleRate;
  let k = lines.findLastIndex((l) => t >= l.start - 0.12); if (k < 0) k = 0;
  const u = k ? Math.min(1, Math.max(0, (t - lines[k].start + 0.12) / 0.12)) : 1;
  return v * 10 ** (((k ? gains[k - 1] : gains[0]) * (1 - u) + gains[k] * u) / 20);
})], raw.sampleRate);

// ── Mix ──────────────────────────────────────────────────────────────────────
// Voice: rumble out, gentle levelling. Music: room made around the voice, and it dips while he speaks.
const [voiceOut, bedOut] = ['voice.wav', 'bed.wav'].map((f) => path.join(TMP, f));
const pad = `apad,atrim=0:${DUR}`;
ff('-i', even, '-i', scoreWav, '-i', fxWav, '-filter_complex', [
  `[0:a]aresample=${SR},highpass=f=75,equalizer=f=3200:t=q:w=1.1:g=1.5,acompressor=threshold=0.09:ratio=2.5:attack=12:release=180:makeup=1.6,pan=stereo|c0=c0|c1=c0,${pad},asplit=3[v][k1][k2]`,
  `[1:a]highpass=f=38,equalizer=f=2300:t=q:w=0.8:g=-4,equalizer=f=280:t=q:w=1:g=-1.5,volume=${process.env.MUSIC ?? 1},${pad}[m]`,
  '[m][k1]sidechaincompress=threshold=0.03:ratio=3:attack=90:release=900:knee=6[md]',
  `[2:a]lowpass=f=9000,aecho=0.9:0.5:43|71:0.16|0.1,${pad}[f]`,
  '[f][k2]sidechaincompress=threshold=0.03:ratio=2:attack=30:release=400[fd]',
  '[md][fd]amix=inputs=2:normalize=0,afade=t=in:d=0.3,afade=t=out:st=94.6:d=0.8[b]',
].join(';'), '-map', '[v]', '-c:a', 'pcm_s16le', voiceOut, '-map', '[b]', '-c:a', 'pcm_s16le', bedOut);

// Two-pass loudness: one constant gain for the whole film, true peaks limited.
const master = path.join(PUB, 'master.flac');
const sum = '[0:a][1:a]amix=inputs=2:normalize=0';
const probe = execFileSync('sh', ['-c', `ffmpeg -hide_banner -i '${voiceOut}' -i '${bedOut}' -filter_complex "${sum},ebur128=framelog=quiet" -f null - 2>&1`]).toString();
const lufs = Number(probe.match(/I:\s+(-[\d.]+) LUFS/g).at(-1).match(/-[\d.]+/)[0]);
ff('-i', voiceOut, '-i', bedOut, '-filter_complex', `${sum},volume=${(-14.3 - lufs).toFixed(2)}dB,aresample=192000,alimiter=limit=0.80:attack=4:release=80:level=0,aresample=${SR}`, '-c:a', 'flac', '-sample_fmt', 's16', master);
fs.writeFileSync(path.join(TMP, 'mix.json'), JSON.stringify({voice: voiceOut, bed: bedOut, master}));
console.log(`✓ public/ep01/master.flac (mix was ${lufs} LUFS before the final gain)`);
