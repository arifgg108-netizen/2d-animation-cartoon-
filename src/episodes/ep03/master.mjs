// Cinematic score, sound design and final mix → public/ep03/master.flac   (npm run mix:ep03)
import path from 'node:path';
import {ROOT} from '../../../scripts/lib.mjs';
import {studio} from '../../../scripts/studio.mjs';
import {EPISODE} from './episode.js';

const {note, swell, chords, broken, line, put, bed, wind, crickets, heart, fx, finish, STEPS} = await studio('ep03', EPISODE.duration, {music: 1.8});
const pulse = (from, to, step, midi, vel) => { for (let t = from; t < to; t += step) note('bass', t, step * 0.55, midi, vel); };

// 0–12 The man from the farm; the file; silence
chords('slow', 52, [[0.1, 'Am', 1.8], [1.9, 'Fmaj', 1.7]]); line('cello', 72, [[0.2, 64, 0.9], [1.1, 69, 0.9], [2.0, 67, 0.8], [2.8, 65, 0.8]]); broken('piano', 46, [[0.1, 'Am', 1.8], [1.9, 'Fmaj', 1.7]], 0.45, [0, 2, 3, 4]);
chords('trem', 44, [[3.6, 'Dm9', 2.2], [5.8, 'E', 2.4]]); pulse(3.6, 7.2, 0.5, 38, 54); swell('trem', [[3.5, 45], [7.2, 118], [8.2, 60]]); note('timp', 7.35, 1.8, 40, 64);
[[8.4, 45], [8.4, 52]].forEach(([t, m]) => note('pad', t, 3.3, m, 54)); line('piano', 46, [[8.5, 76, 1.8], [10.0, 75, 1.6]]);
// 12–18 What they expected: thin and sad
const pity = [[11.8, 'Am9', 1.9], [13.7, 'Dm9', 1.8], [15.5, 'Fmaj', 1.4], [16.9, 'E', 1.3]];
chords('strings', 42, pity, {top: false}); broken('piano', 42, pity, 0.6, [0, 3, 2]); line('flute', 50, [[11.9, 76, 1.2], [13.7, 74, 1.4], [15.6, 72, 1.2], [16.9, 71, 1.2]]);
// 18–25 The move, the verdict
chords('trem', 44, [[18.3, 'Dm9', 2.0], [20.3, 'E', 1.3]]); pulse(18.4, 21.4, 0.5, 38, 58); swell('trem', [[18.2, 50], [21.5, 120], [21.7, 35]]);
note('timp', 21.65, 1.6, 33, 72); chords('slow', 58, [[22.3, 'Am', 1.8], [24.2, 'Fmaj', 1.2]]); note('timp', 24.25, 1.8, 41, 74); line('cello', 70, [[22.4, 57, 1.7], [24.25, 53, 1.2]]);
// 25–40 Morning calm, then they come one after the other
broken('harp', 42, [[25.5, 'C', 1.8], [27.3, 'Am9', 1.8]], 0.45, [1, 2, 3, 4]); chords('slow', 42, [[25.5, 'C', 1.8], [27.3, 'Am9', 1.8]], {top: false});
const come = [[29.2, 'Am', 1.7], [30.9, 'Dm9', 1.6], [32.5, 'Bdim', 1.9], [34.4, 'E', 1.6], [36.05, 'Am', 1.25], [37.3, 'Fmaj', 0.9], [38.2, 'E', 1.5]];
chords('strings', 48, come); pulse(29.2, 39.3, 0.5, 45, 54); swell('strings', [[29, 65], [38.2, 115], [39.8, 55]]); [36.05, 37.3, 38.2].forEach((t, i) => { note('timp', t, 1.0, 40, 52); note('piano', t, 1.4, [69, 72, 76][i], 54); });
// 40–50 He shouts, Ibrahim answers quietly
chords('trem', 48, [[39.8, 'Bdim', 1.6], [41.4, 'E', 1.2]]); pulse(39.8, 42.4, 0.35, 38, 60); swell('trem', [[39.7, 80], [42.2, 112], [42.7, 30]]);
note('pad', 42.7, 4.4, 45, 58); note('pad', 44.7, 2.4, 52, 52); line('piano', 46, [[42.8, 64, 1.6], [44.6, 60, 1.6]]);
chords('slow', 56, [[47.2, 'Fmaj', 1.3], [48.5, 'Am', 1.4]]); line('cello', 68, [[47.3, 60, 1.1], [48.5, 57, 1.3]]);
// 50–58 Innocence, and the voice note
chords('strings', 46, [[50.0, 'Am', 1.7], [51.7, 'Bdim', 1.7]]); line('flute', 50, [[50.2, 76, 0.9], [51.1, 74, 0.8], [51.9, 77, 1.2]]);
chords('trem', 44, [[53.4, 'Dm9', 1.5], [54.9, 'E', 1.1]]); pulse(53.4, 55.9, 0.42, 38, 58); swell('trem', [[53.3, 50], [55.95, 122], [56.1, 35]]); note('timp', 56.0, 2, 33, 76); chords('slow', 60, [[56.0, 'Am', 1.8]]);
// 58–69 The truth: the main theme in full
const truth = [[58.1, 'Am9', 2.3], [60.5, 'Am', 2.1], [62.6, 'Dm', 1.3], [63.9, 'E', 1.2], [65.2, 'Fmaj', 1.8], [67.0, 'G', 1.9]];
chords('slow', 54, truth); broken('piano', 48, truth, 0.45, [0, 2, 3, 4]); line('cello', 76, [[60.6, 64, 1.0], [61.6, 69, 1.0], [62.6, 65, 1.2], [63.9, 64, 1.2], [65.3, 69, 0.9], [66.2, 72, 0.8], [67.0, 71, 1.8]]); swell('slow', [[58, 65], [62.6, 100], [65, 80], [67.4, 118], [69, 70]]);
// 69–76 Without a fight; the law; his parents' hands
const law = [[69.1, 'Am9', 2.1], [71.2, 'C', 1.4], [72.6, 'Gb', 1.2], [73.8, 'Am', 1.3], [75.1, 'Fmaj', 1.2]];
chords('strings', 50, law); broken('harp', 42, law.slice(1), 0.35, [1, 2, 3, 4]); line('cello', 66, [[73.8, 64, 0.65], [74.45, 69, 0.65], [75.1, 67, 1.1]]);
// 76–86 The last words
note('pad', 76.4, 3, 45, 54); note('pad', 76.4, 3, 57, 48); line('piano', 48, [[76.6, 64, 1.3], [77.9, 60, 1.3]]);
const last = [[79.2, 'Am', 2.5], [81.7, 'Dm9', 2.0], [83.7, 'E', 1.4], [85.1, 'Am9', 1.2]];
chords('slow', 50, last); broken('piano', 44, last, 0.62, [0, 3, 2]); line('cello', 70, [[79.3, 57, 1.2], [80.5, 60, 1.1], [81.8, 62, 1.8], [83.8, 59, 1.2], [85.1, 57, 1.1]]);
// 86–96 A new day
const dawn = [[86.4, 'Fmaj', 2.3], [88.7, 'G', 2.1], [90.8, 'C', 2.4], [93.2, 'Fmaj', 1.2], [94.4, 'C', 1.5]];
chords('strings', 54, dawn); broken('piano', 52, dawn, 0.35, [0, 2, 3, 4, 3, 2]); broken('harp', 42, dawn, 0.7, [4, 3]);
line('flute', 58, [[86.5, 72, 1.1], [87.6, 76, 1.0], [88.8, 74, 0.9], [89.7, 79, 1.0], [90.9, 76, 1.0], [91.9, 79, 1.2], [93.3, 81, 1.0], [94.4, 79, 1.4]]); swell('strings', [[86.2, 60], [90.8, 112], [93.4, 118], [95.9, 60]]);
// 96–106 The question stays open
const ask = [[96.0, 'Am9', 1.9], [97.9, 'Fmaj', 1.7], [99.6, 'Dm9', 1.7], [101.3, 'E', 2.0]];
chords('slow', 44, ask, {top: false}); broken('piano', 46, ask, 0.45, [0, 2, 3, 2]);
chords('strings', 52, [[103.4, 'Am', 2.5]]); line('piano', 54, [[103.5, 45, 2.6], [103.9, 57, 2.2], [104.3, 64, 2], [104.7, 69, 1.8]]); swell('strings', [[103.3, 90], [104.8, 100], [106.1, 15]]);

// Sound design: sparse, always under the voice
bed(0, 3.7, 0.5, wind(0.09, 0.03)); bed(15.4, 18.3, 0.5, wind(0.08, 0.03)); bed(60.4, 65.2, 0.6, wind(0.06, 0.02));
bed(73.6, 86.4, 0.8, crickets(0.007)); bed(86.2, 89.8, 0.9, wind(0.16, 0.02));
const tone = (at, hz, len, g) => bed(at, at + len, 0.02, (t) => { const v = Math.sin(2 * Math.PI * hz * t) * g * Math.exp((-(t - at) / len) * 3); return [v, v]; });
tone(54.28, 784, 0.18, 0.05); tone(54.42, 1047, 0.3, 0.05);                                      // voice note starts
[8.9, 9.8, 42.0, 55.9, 56.8].forEach((t) => heart(t, 0.14));
STEPS.forEach((c) => put(path.join(ROOT, 'public/audio/step.wav'), c.t, 0.05));
[22.2, 29.05, 71.05].forEach((t) => put(path.join(ROOT, 'public/audio/whoosh.wav'), t, 0.05));
[36.05, 37.3, 38.2, 99.65, 101.25, 103.4].forEach((t) => put(fx('pop'), t, 0.05));
put(fx('tick'), 20.35, 0.06); put(fx('knock'), 21.62, 0.13, 0.3); put(fx('knock'), 24.22, 0.15);
put(fx('crack'), 67.4, 0.08, 0.3); put(fx('creak'), 63.9, 0.03);
finish();
