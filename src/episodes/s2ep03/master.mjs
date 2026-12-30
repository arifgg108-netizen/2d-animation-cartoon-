// Cinematic score, sound design and final mix → public/s2ep03/master.flac   (npm run mix:s2ep03)
import path from 'node:path';
import {ROOT} from '../../../scripts/lib.mjs';
import {studio} from '../../../scripts/studio.mjs';
import {EPISODE} from './episode.js';

const {note, swell, chords, broken, line, put, bed, wind, crickets, heart, fx, finish, STEPS} = await studio('s2ep03', EPISODE.duration, {music: 1.8});
const wav = (n) => path.join(ROOT, `public/audio/${n}.wav`);
const UP = [0, 2, 3, 4, 3, 2];

// 0–10 She knew.  A single cello, then the question
note('pad', 0.05, 4.4, 45, 52); chords('slow', 48, [[0.05, 'Am9', 2.2], [2.25, 'Dm9', 2.2]]); line('cello', 74, [[0.2, 69, 1.9], [2.2, 65, 2.1]]);
note('timp', 4.35, 1.5, 33, 56); chords('trem', 42, [[4.5, 'Dm9', 2.6], [7.1, 'E', 2.6]]); swell('trem', [[4.4, 50], [9.4, 108], [10.0, 20]]);
// 10–27.5 "I was waiting for you": the mother's theme, first on piano
note('pad', 10.0, 3.6, 45, 48); line('piano', 48, [[10.3, 64, 0.9], [11.2, 69, 1.4], [13.4, 72, 0.8], [14.1, 71, 1.2]]);
const you = [[15.7, 'Fmaj', 1.5], [17.2, 'C', 1.5]]; chords('strings', 52, you); broken('piano', 46, you, 0.36, UP); line('flute', 50, [[15.9, 72, 0.8], [16.7, 76, 1.7]]);
const lost = [[18.7, 'Am', 2.1], [20.8, 'Dm9', 2.4], [23.2, 'Fmaj', 2.1], [25.3, 'E', 2.2]]; chords('slow', 50, lost); line('cello', 74, [[18.8, 69, 1.9], [20.8, 65, 2.2], [23.3, 64, 1.9], [25.3, 59, 2.0]]); broken('piano', 40, lost.slice(2), 0.52, [0, 3, 2, 4]);
// 27.5–42.5 Confession, and the hand on her head
chords('strings', 46, [[27.7, 'Am9', 3.0], [30.8, 'Dm9', 3.7]], {top: false}); line('cello', 72, [[27.9, 60, 2.6], [31.6, 62, 2.7]]);
note('timp', 34.65, 1.8, 33, 66); chords('trem', 46, [[34.6, 'E', 2.0]]); swell('trem', [[34.5, 105], [36.6, 30]]);
const hand = [[37.0, 'Fmaj', 2.2], [39.2, 'C', 1.8]]; chords('slow', 54, hand); broken('harp', 44, hand, 0.36, [1, 2, 3, 4]); line('flute', 50, [[37.4, 72, 1.6], [39.2, 76, 1.7]]); note('pad', 41.0, 1.6, 45, 46); line('piano', 46, [[41.9, 69, 0.8]]);
// 42.5–54 Rice for one
const rice = [[42.7, 'Dm9', 2.9], [45.7, 'Fmaj', 1.8], [47.5, 'C', 1.4], [48.9, 'Am', 1.4]]; chords('strings', 48, rice, {top: false}); broken('piano', 46, rice, 0.42, [0, 2, 3, 4]); line('cello', 72, [[43.0, 62, 2.5], [45.8, 69, 1.7], [47.5, 67, 1.3], [48.9, 64, 1.4]]);
note('timp', 52.0, 1.4, 33, 52); chords('slow', 48, [[50.4, 'Dm9', 1.9], [52.3, 'E', 1.6]]);
// 54–64 The phone
chords('strings', 44, [[54.0, 'Am9', 1.9], [55.9, 'Fmaj', 1.7]], {top: false}); line('piano', 46, [[54.2, 76, 0.9], [55.1, 72, 0.9], [56.2, 69, 1.4]]);
chords('trem', 40, [[57.6, 'Dm9', 1.6], [59.2, 'E', 1.5]]); swell('trem', [[57.5, 40], [60.6, 104], [60.9, 25]]); note('timp', 62.4, 2.0, 33, 66); note('pad', 60.7, 3.4, 45, 54); line('piano', 44, [[60.9, 72, 0.9], [62.45, 71, 1.4]]);
// 64–74 His words: the theme in full
const words = [[64.1, 'Am9', 1.9], [66.0, 'Fmaj', 2.4], [68.5, 'C', 1.9], [70.4, 'G', 1.6], [72.0, 'Am', 1.9]];
chords('slow', 50, words); broken('piano', 46, words, 0.32, UP); line('cello', 72, [[64.2, 64, 1.7], [66.0, 69, 2.3], [68.5, 67, 1.8], [70.4, 71, 1.5], [72.0, 72, 1.8]]); swell('slow', [[64, 65], [72.6, 116], [74, 80]]);
// 74–80 The ride.  Then nothing
const ride = [[74.0, 'Fmaj', 1.9], [75.9, 'G', 1.7]]; chords('strings', 54, ride); broken('harp', 46, ride, 0.24, UP); for (let t = 74.0; t < 77.5; t += 0.48) note('bass', t, 0.3, 41, 54); swell('strings', [[73.8, 75], [77.5, 122], [77.8, 20]]);
note('timp', 77.75, 2.4, 33, 80); note('pad', 77.8, 2.3, 45, 54); line('piano', 40, [[78.3, 76, 1.6]]);
// 80–93.6 Home
const home = [[80.3, 'C', 1.7], [82.0, 'G', 1.5], [83.5, 'Am9', 1.1], [84.6, 'Fmaj', 1.1]]; chords('strings', 54, home); broken('piano', 48, home, 0.3, UP); line('flute', 52, [[80.5, 79, 1.4], [82.0, 74, 1.4], [83.5, 76, 1.0], [84.6, 72, 1.1]]);
const now = [[85.8, 'C', 1.8], [87.6, 'Fmaj', 2.3]]; chords('slow', 44, now, {top: false}); broken('harp', 46, now, 0.3, [1, 2, 3, 4]);
const rice2 = [[90.0, 'Fmaj', 1.4], [91.4, 'G', 1.0], [92.4, 'C', 1.4]]; chords('strings', 54, rice2); broken('piano', 46, rice2, 0.3, UP); line('flute', 50, [[90.1, 72, 1.2], [91.4, 74, 0.9], [92.4, 79, 1.3]]);
// 94–110 To the viewer
note('timp', 94.0, 1.8, 33, 58); chords('slow', 50, [[93.9, 'Am', 2.4], [96.3, 'Dm9', 2.5]]); line('cello', 72, [[94.1, 69, 2.1], [96.4, 65, 2.2]]);
const hug = [[98.9, 'Fmaj', 2.0], [100.9, 'C', 2.1]]; chords('strings', 54, hug); broken('piano', 48, hug, 0.32, UP); line('flute', 50, [[99.1, 76, 1.7], [100.9, 79, 1.9]]); chords('slow', 46, [[103.0, 'G', 2.0]]);
note('pad', 105.1, 4.4, 45, 52); line('piano', 44, [[105.2, 76, 1.0], [106.2, 75, 1.0], [107.3, 72, 1.8]]); line('cello', 66, [[107.2, 57, 2.2]]);
// 109.6–116 "মা"
const end = [[109.6, 'Fmaj', 1.8], [111.4, 'G', 1.8]]; chords('strings', 52, end); broken('piano', 48, end, 0.3, UP); line('flute', 52, [[109.7, 72, 1.6], [111.4, 74, 1.7]]); swell('strings', [[109.5, 70], [113.2, 112], [114.2, 118], [115.9, 10]]);
chords('strings', 58, [[113.2, 'C', 2.6]]); line('piano', 52, [[113.3, 60, 2.4], [113.7, 67, 2.0], [114.1, 72, 1.9], [114.5, 76, 1.5]]); note('timp', 114.05, 1.4, 36, 52);

// Sound design: sparse, always under the voice
bed(0, 4.4, 0.4, crickets(0.007)); bed(8.0, 10.1, 0.3, crickets(0.007)); bed(23.2, 27.5, 0.6, wind(0.06, 0.02)); bed(42.6, 50.2, 0.5, crickets(0.005)); bed(53.9, 57.5, 0.5, crickets(0.006)); bed(64, 66, 0.4, crickets(0.005)); bed(70.4, 73.9, 0.5, crickets(0.005));
bed(73.8, 77.75, 0.35, (t) => { let v = 0; for (const [k, g] of [[1, 1], [2, 0.6], [3, 0.35]]) v += Math.sin(2 * Math.PI * 58 * k * t + Math.sin(t * 9) * 0.6) * g; v *= 0.012 * (0.75 + 0.25 * Math.sin(2 * Math.PI * 14.5 * t)); const n = (Math.random() * 2 - 1) * 0.007; return [v + n, v + n * 0.8]; }); // the bike
bed(77.8, 80.2, 0.5, () => { const n = (Math.random() * 2 - 1) * 0.02; return [n, n * 0.8]; }); // rain
for (let t = 85.9; t < 87.3; t += 0.17) put(fx('tick'), t, 0.018);
for (let t = 66.15; t < 68.0; t += 0.15) put(fx('tick'), t, 0.024);
[3.0, 63.0, 77.9, 78.9].forEach((t) => heart(t, 0.13));
STEPS.forEach((c) => put(wav('step'), c.t, 0.045));
[34.55, 73.75, 93.7].forEach((t) => put(wav('whoosh'), t, 0.04));
[44.05, 62.45, 83.65, 94.15, 110.65, 113.35, 114.1].forEach((t) => put(fx('pop'), t, 0.045));
[87.6, 88.9].forEach((t) => put(wav('buzz'), t, 0.06)); [103.4, 104.3].forEach((t) => put(fx('tick'), t, 0.05)); put(fx('knock'), 52.1, 0.05);
finish();
