// Original score and effects for episode 1:  node src/episodes/ep01/soundtrack.mjs
import path from 'node:path';
import {ROOT, writeWav} from '../../../scripts/lib.mjs';
import {boom, flute, mixer, piano, rand, SR, strings} from '../../../scripts/synth.mjs';

const OUT = path.join(ROOT, 'public/ep01');
const {put, save} = mixer(95.4);
const Am = [45, [57, 60, 64]]; const F = [41, [57, 60, 65]]; const C = [48, [55, 60, 64]]; const E = [40, [56, 59, 64]]; const Dm = [38, [57, 62, 65]]; const G = [43, [55, 59, 62]];
// Sections: [start, end, chords, seconds per chord, mood]
const parts = [
  [0, 4.2, [Am, F], 2.1, 'low'], [4.2, 11, [C, G, F], 2.27, 'warm'], [11, 13.5, [E], 2.5, 'tense'], [13.5, 23.3, [F, C, G, C], 2.45, 'warm'], [23.3, 30.5, [Am, Dm, E], 2.4, 'tense'],
  [30.5, 40, [Am, F, C, G], 2.38, 'low'], [40, 44, [F, C], 2, 'warm'], [44, 54.4, [Am, Dm, Am, E], 2.6, 'sparse'], [54.4, 61, [Dm, E, Am], 2.2, 'tense'], [61, 68, [Am, F, Dm, E], 1.75, 'low'],
  [68, 82, [Am, F, Dm, E, Am, E], 2.33, 'sparse'], [82, 86.6, [Dm, E], 2.3, 'tense'], [86.6, 92.4, [Am, Dm, E], 1.93, 'tense'], [92.4, 95.4, [Am], 3, 'low'],
];
for (const [a, b, chords, len, mood] of parts) {
  chords.forEach(([bass, tones], i) => {
    const at = a + i * len;
    if (at >= b) return;
    put(at, piano(bass, len + 1), mood === 'sparse' ? 0.2 : 0.28, -0.15);
    if (mood !== 'sparse') put(at, strings(bass, len + 0.6), mood === 'tense' ? 0.24 : 0.1);
    for (const m of tones) put(at, strings(m, len + 0.6), {warm: 0.12, tense: 0.2, low: 0.12, sparse: 0.07}[mood], m % 2 ? 0.4 : -0.4);
    const n = {warm: 6, low: 5, tense: 9, sparse: 3}[mood];
    for (let j = 0; j < n; j++) put(at + (j * len) / n, piano(tones[[0, 1, 2, 1, 2, 0][j % 6]] + (mood === 'warm' && j % 3 === 2 ? 12 : 0), 2), 0.11, 0.2);
    if (mood === 'tense') { put(at, boom(), 0.32); put(at + 0.22, boom(), 0.2); put(at + len / 2, boom(), 0.32); put(at + len / 2 + 0.22, boom(), 0.2); }
  });
}
for (const [t, m, l] of [[5, 76, 1], [6.1, 79, 1.2], [7.6, 81, 1], [20.2, 79, 1], [21.3, 76, 0.9], [22.3, 74, 1], [31, 72, 1.2], [34, 69, 1.4], [40.2, 76, 1], [41.4, 79, 1.4], [77, 76, 1.2], [78.6, 72, 1.4], [80.6, 71, 1.2], [92.6, 76, 1], [93.8, 81, 1.3]]) put(t, flute(m, l), 0.075, 0.1);
save(path.join(OUT, 'music.mp3'));

const fx = (name, len, fn) => {
  const b = Float32Array.from({length: Math.floor(SR * len)}, (_, i) => fn(i / SR));
  const p = b.reduce((m, v) => Math.max(m, Math.abs(v)), 0);
  writeWav(path.join(OUT, `${name}.wav`), [b.map((v, i) => (v / p) * 0.8 * Math.min(1, (b.length - i) / 400))], SR);
};
const noise = () => rand() * 2 - 1;
const S = (f, t) => Math.sin(2 * Math.PI * f * t);
let a = 0; let ph = 0;
fx('plane', 2.5, (t) => { a += 0.035 * (noise() - a); return a * Math.sin((Math.PI * t) / 2.5) + 0.03 * S(210 - t * 14, t) * Math.sin((Math.PI * t) / 2.5); });
ph = 0;
fx('creak', 1.3, (t) => { ph += (30 + 34 * Math.sin(t * 2.6) + 9 * Math.sin(t * 17)) / SR; const p = ph % 1; return Math.exp(-p * 9) * (S(640 + 190 * t, t) + 0.6 * S(1130, t)) * Math.sin((Math.PI * t) / 1.3) ** 0.7; });
fx('sting', 1.8, (t) => (S(98, t) + 0.8 * S(103.8, t) + 0.5 * S(196, t) + 0.4 * S(277.2, t) + 0.25 * S(392, t)) * Math.min(1, t / 0.02) * Math.exp(-t * 2.4));
ph = 0;
fx('hit', 0.9, (t) => { ph += (48 + 90 * Math.exp(-t * 26)) / SR; return Math.sin(2 * Math.PI * ph) * Math.exp(-t * 5.5) + noise() * 0.2 * Math.exp(-t * 60); });
a = 0;
fx('crack', 1.3, (t) => { a += 0.3 * (noise() - a); return a * (Math.exp(-t * 5) + (Math.sin(t * 61) > 0.86 ? 1.1 : 0) * Math.exp(-t * 2.2)) + 0.5 * S(44, t) * Math.exp(-t * 3); });
fx('tick', 0.08, (t) => (S(2100, t) + 0.5 * S(3300, t)) * Math.exp(-t * 95));
fx('knock', 0.25, (t) => (S(190, t) + 0.6 * S(318, t) + noise() * 0.25) * Math.exp(-t * 32));
ph = 0;
fx('siren', 3.1, (t) => { ph += (640 + 230 * Math.sin(t * 4.2)) / SR; return Math.sin(2 * Math.PI * ph) * Math.min(1, t / 0.4) * Math.min(1, (3.1 - t) / 0.8); });
ph = 0;
fx('pop', 0.16, (t) => { ph += (420 + 3400 * t) / SR; return Math.sin(2 * Math.PI * ph) * Math.exp(-t * 26); });
console.log('✓ public/ep01 audio written');
