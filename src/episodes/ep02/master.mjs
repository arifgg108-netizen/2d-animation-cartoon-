// Cinematic score, sound design and final mix → public/ep02/master.flac   (npm run mix:ep02)
import path from 'node:path';
import {ROOT} from '../../../scripts/lib.mjs';
import {studio} from '../../../scripts/studio.mjs';
import {EPISODE} from './episode.js';

const {note, swell, chords, broken, line, put, bed, wind, crickets, heart, fx, finish, STEPS} = await studio('ep02', EPISODE.duration, {music: 1.8});
const pulse = (from, to, step, midi, vel) => { for (let t = from; t < to; t += step) note('bass', t, step * 0.55, midi, vel); };

// 0–4 Doubt at night
chords('slow', 48, [[0.1, 'Am9', 2.0], [2.1, 'Dm9', 1.8]], {top: false}); line('piano', 48, [[0.2, 64, 1.6], [1.7, 60, 1.4], [3.0, 59, 1.2]]);
// 4–13 Her phone, his money
chords('strings', 42, [[4.0, 'Fmaj', 1.8], [5.8, 'E', 1.6]]); line('piano', 48, [[4.1, 72, 1.2], [5.3, 71, 1.0], [6.4, 68, 1.4]]);
const money = [[7.4, 'Am', 2.2], [9.6, 'Fmaj', 1.8], [11.4, 'E', 1.8]];
chords('trem', 40, money, {top: false}); broken('piano', 44, money, 0.45, [0, 2, 3, 2]); pulse(7.4, 11.3, 0.9, 45, 52); swell('trem', [[7.3, 45], [11.8, 110], [13.2, 40]]);
// 13–18 The one behind
chords('slow', 50, [[13.2, 'Dm9', 2.3], [15.5, 'Bdim', 2.7]]); note('timp', 16.0, 1.8, 41, 60); line('cello', 66, [[13.4, 57, 1.9], [15.5, 53, 2.5]]);
// 18–23 His sweat: the main theme from part one
const theme = [[18.2, 'Am', 1.7], [19.9, 'Fmaj', 1.7], [21.6, 'G', 1.7]];
chords('slow', 54, theme); broken('piano', 50, theme, 0.425, [0, 2, 3, 4]); line('cello', 74, [[18.3, 64, 0.8], [19.1, 69, 0.8], [19.9, 67, 0.85], [20.75, 65, 0.85], [21.6, 62, 0.8], [22.4, 59, 0.9]]);
// 23–30 Three curtains
chords('trem', 46, [[23.4, 'Dm9', 2.0], [25.4, 'Bdim', 1.6], [27.0, 'E', 2.8]]); [[24.35, 69], [24.95, 74], [25.55, 77]].forEach(([t, m]) => { note('harp', t, 1.2, m, 62); note('timp', t, 0.8, 40, 40); });
pulse(26.4, 29.4, 0.5, 40, 60); swell('trem', [[23.3, 45], [26, 80], [28.0, 116], [30, 40]]);
// 30–34 Fake tears: sweet strings with a sour bass
chords('strings', 46, [[30.1, 'Am', 2.0], [32.1, 'Bdim', 2.2]]); line('flute', 52, [[30.3, 76, 0.9], [31.2, 74, 0.7], [32.1, 77, 0.9], [33.1, 75, 1.0]]);
// 34–41 The excuse, and wanting to believe it
const excuse = [[34.4, 'C', 1.6], [36.0, 'Gb', 1.5], [37.5, 'Am9', 1.9], [39.4, 'Fmaj', 1.8]];
chords('slow', 46, excuse); broken('harp', 40, excuse, 0.4, [1, 2, 3, 4]); line('cello', 58, [[37.7, 60, 1.6], [39.5, 57, 1.5]]);
// 41–47 The hidden folder
chords('trem', 44, [[41.3, 'Dm9', 2.4], [43.7, 'Bdim', 1.6], [45.3, 'E', 0.7]]); pulse(41.4, 45.2, 0.6, 38, 58); swell('trem', [[41.2, 45], [45.2, 118], [45.95, 118], [46.0, 30]]);
note('timp', 45.97, 2, 33, 72); chords('slow', 58, [[45.97, 'Am', 1.2]]);
// 47–66 Three facts, each one step higher
const facts = [[47.1, 'Am', 2.2], [49.3, 'Fmaj', 2.1], [51.4, 'Dm9', 3.2], [54.6, 'Bdim', 2.4], [57.0, 'E', 2.4]];
chords('strings', 46, facts); pulse(47.2, 51.2, 0.55, 45, 50); pulse(51.6, 59.2, 0.55, 38, 54); broken('piano', 42, facts, 0.55, [2, 3, 4, 3]);
[47.1, 51.45, 59.5].forEach((t) => note('timp', t, 1.2, 40, 54)); line('cello', 62, [[54.7, 59, 1.6], [56.3, 62, 1.6], [57.9, 56, 1.4]]); swell('strings', [[47, 70], [58.5, 110], [59.6, 60]]);
const old = [[59.6, 'Am', 1.9], [61.5, 'Fmaj', 1.8], [63.3, 'E', 2.6]];
chords('slow', 52, old); line('cello', 72, [[59.8, 69, 1.0], [60.8, 67, 0.8], [61.6, 65, 1.6], [63.3, 64, 1.0], [64.3, 62, 0.8], [65.1, 59, 0.9]]); broken('piano', 42, old, 0.62, [0, 3, 2]);
// 66–76.5 The lesson
[[66.1, 45], [66.1, 57]].forEach(([t, m]) => note('pad', t, 2.8, m, 52)); line('piano', 50, [[66.2, 69, 1.4], [67.35, 68, 1.6]]);
const lesson = [[69.0, 'Am', 2.1], [71.1, 'Dm', 2.1], [73.2, 'Fmaj', 1.6], [74.8, 'E', 1.6]];
chords('slow', 54, lesson); broken('piano', 46, lesson, 0.525, [0, 2, 3, 4]); line('cello', 74, [[69.1, 64, 1.0], [70.1, 69, 1.0], [71.1, 65, 1.0], [72.1, 62, 1.0], [73.3, 60, 1.4], [74.8, 59, 1.4]]);
// 76.5–87.6 Packing; caught; the quarrel
pulse(76.6, 80.1, 0.32, 45, 50); chords('trem', 40, [[76.6, 'Am9', 1.8], [78.4, 'Dm9', 1.8]], {top: false}); note('timp', 81.15, 1.4, 41, 62);
chords('trem', 46, [[80.2, 'Bdim', 2.5], [82.7, 'E', 1.8]]); swell('trem', [[76.5, 55], [80.2, 70], [81.2, 118], [82.6, 80], [84.4, 90], [87.4, 50]]);
chords('slow', 46, [[84.5, 'Dm9', 1.6], [86.1, 'E', 1.5]], {top: false}); pulse(84.5, 87.3, 0.4, 38, 52);
// 87.8–98 Cold calculation, one call, a village awake
note('pad', 87.8, 3.8, 45, 60); note('pad', 89.6, 2.2, 52, 54); line('piano', 48, [[88.0, 64, 1.6], [89.7, 57, 1.8]]);
chords('trem', 42, [[91.5, 'Am9', 1.9], [93.4, 'Dm9', 1.7]], {top: false}); pulse(91.6, 95.0, 0.44, 45, 56);
chords('strings', 56, [[95.1, 'Fmaj', 1.6], [96.7, 'G', 1.7]]); chords('trem', 48, [[95.1, 'Fmaj', 1.6], [96.7, 'G', 1.7]]); note('timp', 96.2, 2, 43, 66); swell('strings', [[95, 70], [97.6, 120], [98.4, 40]]); swell('trem', [[91.4, 55], [95, 80], [97.6, 116], [98.4, 40]]);
// 98.5–107 Who? The arrival. The proof.
line('piano', 46, [[98.6, 76, 1.6], [99.4, 75, 1.4]]); note('pad', 98.6, 1.8, 40, 52);
pulse(100.2, 105.2, 0.5, 40, 60); chords('trem', 46, [[100.2, 'E', 1.9], [102.1, 'Bdim', 2.0], [104.1, 'E', 1.2]]); swell('trem', [[100.1, 50], [103.2, 100], [105.2, 120], [107.2, 40]]);
note('timp', 103.2, 1.4, 40, 58); note('timp', 105.4, 2.2, 33, 74); chords('slow', 62, [[105.35, 'Am', 1.9]]); line('cello', 74, [[105.4, 57, 0.9], [106.3, 45, 1.0]]);
// 107.2–111 Until the last part
chords('strings', 54, [[107.3, 'Am', 3.2]]); line('piano', 54, [[107.35, 45, 3], [107.8, 57, 2.6], [108.25, 64, 2.4], [108.7, 69, 2.2], [109.2, 76, 2]]); swell('strings', [[107.2, 90], [109.4, 100], [111, 15]]);

// Sound design: sparse, always under the voice
bed(0, 4.0, 0.6, crickets(0.008)); bed(29.9, 34.4, 0.6, crickets(0.006)); bed(37.5, 41.2, 0.5, crickets(0.006)); bed(51.3, 54.6, 0.3, crickets(0.01)); bed(91.4, 95, 0.4, crickets(0.012)); bed(100.1, 102.1, 0.3, crickets(0.01));
bed(18, 23.3, 0.7, wind(0.09, 0.03)); bed(73.2, 76.5, 0.7, wind(0.09, 0.03));
bed(89, 91.6, 0.8, wind(0.06, 0.02));
const tone = (at, hz, len, g) => bed(at, at + len, 0.02, (t) => { const v = Math.sin(2 * Math.PI * hz * t) * g * Math.exp((-(t - at) / len) * 3); return [v, v]; });
const ringing = (at, len, g) => bed(at, at + len, 0.04, (t) => { const v = Math.sin(2 * Math.PI * 425 * t) * g; return [v, v]; });
[42.8].forEach((t) => { tone(t, 1175, 0.25, 0.05); tone(t + 0.13, 1568, 0.4, 0.05); });     // bank message
[8.6, 9.4, 10.7, 11.2, 11.85].forEach((t) => put(fx('tick'), t, 0.05));
[[94.0, 0.8], [98.5, 0.7]].forEach(([t, l]) => ringing(t, l, 0.02));
[95.5, 95.9, 96.3, 96.7, 97.2].forEach((t, i) => { tone(t, 880 + i * 40, 0.14, 0.02); tone(t + 0.16, 1040 + i * 40, 0.14, 0.02); }); // phones across the village
[27.9, 28.8, 51.9, 52.7, 81.2, 81.9, 104.4, 105.1].forEach((t) => heart(t, 0.15));
STEPS.forEach((c) => put(path.join(ROOT, 'public/audio/step.wav'), c.t, 0.055));
[18.0, 46.85, 51.25, 59.35].forEach((t) => put(path.join(ROOT, 'public/audio/whoosh.wav'), t, 0.05));
[47.1, 51.45, 59.5].forEach((t) => put(fx('pop'), t, 0.06));
put(fx('creak'), 62.9, 0.06, 0.4); put(fx('tick'), 63.6, 0.09, 0.4); put(fx('tick'), 45.3, 0.08);
put(fx('crack'), 45.95, 0.11); put(fx('crack'), 67.35, 0.12); put(fx('crack'), 105.35, 0.13);
put(fx('knock'), 103.2, 0.1, -0.2);
put(fx('tick'), 109.25, 0.07); put(fx('pop'), 110.0, 0.06);
finish();
