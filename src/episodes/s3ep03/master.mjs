// Cinematic score, sound design and final mix → public/s3ep03/master.flac   (npm run mix:s3ep03)
import path from 'node:path';
import {ROOT} from '../../../scripts/lib.mjs';
import {studio} from '../../../scripts/studio.mjs';
import {EPISODE} from './episode.js';

const {note, swell, chords, broken, line, put, bed, wind, crickets, heart, fx, finish, STEPS} = await studio('s3ep03', EPISODE.duration, {music: 1.8});
const wav = (n) => path.join(ROOT, `public/audio/${n}.wav`);
const UP = [0, 2, 3, 4]; const TURN = [1, 3, 2, 4];
// The promise: five notes, first as a memory in the harp, then whole, then broken off.
const PROMISE = [[0, 64, 0.7], [0.75, 69, 0.7], [1.5, 72, 1.0], [2.5, 71, 0.6], [3.1, 69, 1.4]];
const promise = (inst, vel, at, up = 0, n = 5, k = 1) => line(inst, vel, PROMISE.slice(0, n).map(([t, m, d]) => [at + t * k, m + up, d * k]));

// 0–4.9 Four digits
note('pad', 0.05, 5, 45, 50); note('timp', 0.1, 1.4, 33, 56); chords('trem', 36, [[0.2, 'Am', 1.9]]); for (let t = 0.2; t < 2.0; t += 0.45) note('bass', t, 0.3, 33, 50);
broken('harp', 46, [[2.12, 'Fmaj', 1.3]], 0.2, [0, 1, 2, 3, 4, 3]); line('piano', 50, [[2.75, 76, 0.6], [3.3, 74, 0.6], [3.7, 72, 1.1]]); chords('slow', 42, [[3.5, 'Bdim', 1.4]], {top: false});
// 4.9–15.8 The keeper remembers
const kp = [[4.9, 'Dm9', 1.8], [6.7, 'Bdim', 1.8], [8.6, 'Am9', 1.4], [10.0, 'E', 1.3]]; chords('slow', 44, kp, {top: false}); broken('piano', 40, [kp[0], kp[2], kp[3]], 0.4, TURN); swell('trem', [[5.6, 30], [6.6, 98], [7.0, 20]]); note('trem', 5.7, 1.2, 59, 46); note('timp', 6.6, 1.4, 38, 62);
const go = [[11.4, 'Fmaj', 1.5], [12.9, 'C', 1.0], [13.9, 'G', 0.9], [14.8, 'E', 1.2]]; chords('strings', 46, go, {top: false}); line('cello', 72, [[11.5, 60, 1.2], [12.8, 64, 1.0], [13.9, 62, 0.9], [14.8, 59, 1.2]]); promise('harp', 42, 14.9, 0, 2);
// 15.9–21.3 Three o'clock; thousands of messages
note('pad', 15.9, 3.8, 45, 48); [16.0, 16.9, 17.8].forEach((t, i) => { note('harp', t, 0.9, [69, 72, 71][i], 48); note('bass', t, 0.8, 33, 48); }); note('timp', 19.25, 1.2, 33, 58);
broken('harp', 46, [[19.5, 'Fmaj', 0.95], [20.45, 'G', 0.95]], 0.11, [1, 2, 3, 4, 3, 2]); swell('strings', [[19.4, 50], [20.9, 112], [21.5, 72]]); chords('strings', 46, [[19.5, 'Fmaj', 1.0], [20.5, 'G', 1.0]]);
// 21.4–27.2 How sweet he was
const sw = [[21.4, 'C', 1.5], [22.9, 'Am9', 1.3], [24.2, 'Fmaj', 1.5], [25.7, 'G', 1.5]]; chords('slow', 48, sw, {top: false}); broken('piano', 44, sw, 0.3, UP); promise('flute', 50, 22.0, 0, 5, 1.05);
// 27.3–30.9 The burn
const burn = [[27.35, 'Dm', 1.5], [28.85, 'Bdim', 1.0], [29.85, 'E', 1.1]]; chords('trem', 44, burn); chords('strings', 46, burn); swell('trem', [[27.2, 46], [30.4, 112], [30.95, 16]]); swell('strings', [[27.2, 62], [30.4, 112], [31, 66]]); for (let t = 27.35; t < 30.7; t += 0.4) note('bass', t, 0.3, t < 28.8 ? 38 : 40, 58); note('timp', 27.9, 1.3, 38, 66);
// 31–38.3 The number; and he understands
note('pad', 31, 2.3, 40, 46); for (let t = 31.2; t < 32.4; t += 0.24) note('harp', t, 0.3, 64 + Math.round((t - 31.2) * 5), 38); swell('trem', [[32.0, 20], [33.25, 112], [33.4, 0]]); note('trem', 32.1, 1.2, 59, 48); note('trem', 32.1, 1.2, 65, 48); note('timp', 33.35, 2.2, 33, 82); note('piano', 33.36, 2.4, 45, 62); note('piano', 33.38, 2.4, 57, 54);
const un = [[34.95, 'Am9', 1.4], [36.35, 'Dm9', 1.1], [37.4, 'E', 1.1]]; chords('slow', 48, un, {top: false}); broken('piano', 42, un, 0.36, UP); line('cello', 74, [[35.0, 57, 1.3], [36.35, 62, 1.0], [37.35, 59, 1.1]]);
// 38.5–43.4 The man in the photograph
note('pad', 38.4, 2.4, 45, 46); broken('harp', 42, [[38.6, 'Am9', 2.0]], 0.33, UP); swell('strings', [[39.9, 34], [40.7, 118], [42.3, 86]]); chords('strings', 54, [[40.1, 'F', 1.4], [41.55, 'C', 1.8]]); note('timp', 40.7, 1.6, 41, 58); promise('piano', 54, 40.75, 0, 3);
// 43.6–49.8 The proposal, the promise
const love = [[43.5, 'Fmaj', 1.6], [45.1, 'G', 1.5], [46.7, 'C', 1.5], [48.2, 'Am9', 1.6]]; chords('strings', 50, love); broken('harp', 48, love, 0.26, [0, 2, 3, 4, 3, 2]); promise('cello', 80, 43.7, 0, 5, 0.95); promise('flute', 52, 46.8, 0, 4, 0.95); swell('strings', [[43.4, 76], [46.2, 112], [49.7, 60]]);
// 50–52.3 He forgot. She did not.
note('timp', 50.0, 1.4, 33, 60); chords('slow', 42, [[50.0, 'Dm', 1.2], [51.25, 'Fmaj', 1.3]], {top: false}); line('piano', 48, [[50.6, 74, 0.6], [51.3, 72, 0.6], [51.9, 69, 1.0]]);
// 52.5–61.6 One side of a conversation
const one = [[52.6, 'Am9', 1.5], [54.1, 'Fmaj', 1.4], [55.5, 'E', 1.6]]; broken('piano', 42, one, 0.48, [0, 3, 2, 4]); chords('slow', 40, one, {top: false}); note('timp', 55.5, 1.2, 33, 52);
const her = [[57.1, 'Am', 1.3], [58.4, 'Fmaj', 1.5], [59.9, 'Dm9', 1.0], [60.9, 'E', 1.0]]; chords('strings', 50, her, {top: false}); broken('piano', 42, her, 0.4, UP); promise('cello', 88, 57.2, 0, 5, 1.05); swell('cello', [[57, 84], [60, 116], [61.6, 60]]);
// 61.8–69.3 The message
note('pad', 61.7, 3.0, 40, 50); note('harp', 62.35, 1.4, 71, 48); note('harp', 63.35, 1.4, 65, 50); note('timp', 63.35, 1.6, 33, 58);
const msg = [[64.6, 'Am', 1.5], [66.1, 'Bdim', 1.5]]; chords('trem', 40, msg); for (let t = 64.6; t < 67.5; t += 0.42) note('bass', t, 0.3, t < 66.1 ? 33 : 35, 56); swell('trem', [[64.5, 40], [67.5, 122], [67.62, 0]]); note('timp', 65.3, 1.3, 33, 70); note('timp', 67.64, 2.2, 28, 84); note('piano', 67.65, 2.4, 40, 62); note('piano', 67.67, 2.4, 53, 52); line('piano', 40, [[68.85, 76, 1.2]]);
// 69.7–73.9 She knew
const knew = [[69.75, 'Fmaj', 1.4], [71.1, 'Am9', 1.3], [72.4, 'E', 1.5]]; chords('slow', 48, knew, {top: false}); broken('piano', 40, knew, 0.44, UP); promise('cello', 84, 69.8, 0, 3, 1.1); line('flute', 44, [[72.6, 71, 1.3]]);
// 74–82.8 To the viewer
const ask = [[74.0, 'Am9', 1.4], [75.4, 'Fmaj', 1.0], [76.4, 'G', 0.9], [77.25, 'E', 1.0]]; chords('slow', 48, ask); broken('harp', 46, ask, 0.28, UP); note('timp', 75.36, 0.9, 41, 50); note('timp', 76.36, 0.9, 43, 52);
const last = [[78.25, 'Dm', 1.3], [79.6, 'Am', 1.2], [80.8, 'E', 1.1]]; chords('strings', 50, last); chords('trem', 42, last); swell('trem', [[78.2, 40], [81.6, 120], [81.95, 0]]); swell('strings', [[78.2, 70], [81.6, 120], [82, 10]]); for (let t = 78.3; t < 81.7; t += 0.48) note('bass', t, 0.34, t < 79.6 ? 38 : 33, 56); note('timp', 79.62, 1.4, 33, 72); note('timp', 81.9, 1.2, 33, 80); promise('piano', 50, 79.7, 0, 3, 0.8);

// Sound design: sparse, always under the voice
bed(0, 4.9, 0.4, crickets(0.005)); bed(15.7, 19.5, 0.5, crickets(0.006)); bed(27.1, 31, 0.5, wind(0.05, 0.025)); bed(56.9, 61.7, 0.6, crickets(0.005)); bed(69.4, 74, 0.6, crickets(0.005)); bed(78, 82.6, 0.6, wind(0.045, 0.02));
[1.28, 1.5, 1.72, 1.92].forEach((t) => put(fx('tick'), t, 0.055)); put(fx('knock'), 2.12, 0.05); [2.62, 2.95, 8.6, 10.15].forEach((t) => put(fx('pop'), t, 0.035)); put(fx('knock'), 6.6, 0.04);
for (let t = 16.0; t < 18; t += 0.5) put(fx('tick'), t, 0.022); put(fx('tick'), 19.2, 0.06); put(wav('whoosh'), 19.7, 0.045); put(wav('whoosh'), 20.4, 0.035); put(fx('pop'), 21.35, 0.04);
[27.9, 28.75, 34.95, 35.75].forEach((t) => heart(t, 0.15)); put(wav('whoosh'), 33.1, 0.05); put(fx('pop'), 33.62, 0.04); put(fx('pop'), 36.55, 0.03); put(wav('whoosh'), 40.35, 0.04); put(wav('whoosh'), 41.05, 0.05); put(fx('pop'), 48.0, 0.03);
put(wav('whoosh'), 52.6, 0.04); put(fx('pop'), 55.5, 0.04); put(wav('whoosh'), 60.45, 0.025); [62.35, 63.35].forEach((t) => put(fx('pop'), t, 0.04));
for (let t = 64.6; t < 67.5; t += 0.19) put(fx('tick'), t, 0.014); [67.66, 69.85].forEach((t) => put(wav('buzz'), t, 0.055)); heart(68.7, 0.16);
[75.31, 76.31, 77.2].forEach((t) => put(fx('pop'), t, 0.045)); put(wav('whoosh'), 79.5, 0.05); STEPS.forEach((c) => put(wav('step'), c.t, 0.04));
finish();
