// Cinematic score, sound design and final mix → public/s3ep04/master.flac   (npm run mix:s3ep04)
import path from 'node:path';
import {ROOT} from '../../../scripts/lib.mjs';
import {studio} from '../../../scripts/studio.mjs';
import {EPISODE} from './episode.js';

const {note, swell, chords, broken, line, put, bed, wind, crickets, heart, fx, finish, STEPS} = await studio('s3ep04', EPISODE.duration, {music: 1.8});
const wav = (n) => path.join(ROOT, `public/audio/${n}.wav`);
const UP = [0, 2, 3, 4]; const TURN = [1, 3, 2, 4];
// The promise theme of part 3; here it is always cut short, until the very end.
const PROMISE = [[0, 64, 0.7], [0.75, 69, 0.7], [1.5, 72, 1.0], [2.5, 71, 0.6], [3.1, 69, 1.4]];
const promise = (inst, vel, at, up = 0, n = 5, k = 1) => line(inst, vel, PROMISE.slice(0, n).map(([t, m, d]) => [at + t * k, m + up, d * k]));
const pad = (inst, vel, list, top = false) => chords(inst, vel, list, {top});

// 0–7.2 Six months of suppers
note('pad', 0.05, 3, 45, 48); note('piano', 0.1, 1.6, 57, 50); note('piano', 1.25, 1.5, 64, 46); note('timp', 1.3, 1.4, 33, 52);
const rice = [[3.0, 'Am9', 1.4], [4.4, 'Fmaj', 1.4], [5.8, 'E', 1.4]]; pad('slow', 44, rice); broken('piano', 42, rice, 0.35, TURN); line('cello', 74, [[3.1, 57, 1.3], [4.4, 60, 1.3], [5.8, 59, 1.4]]);
// 7.3–12.4 The empty bed, the bag
const run = [[7.3, 'Am', 0.9], [8.2, 'F', 0.9]]; chords('trem', 44, run); for (let t = 7.3; t < 9.0; t += 0.28) note('bass', t, 0.2, 33, 60); swell('trem', [[7.3, 60], [9.0, 116], [9.08, 0]]); note('timp', 9.08, 2, 33, 74); note('piano', 9.1, 1.8, 45, 54);
pad('slow', 44, [[10.1, 'Dm9', 1.3], [11.4, 'Bdim', 1.3]]); note('harp', 11.4, 1.2, 65, 44); note('timp', 11.83, 1.4, 38, 56);
// 12.5–27.6 The two of them
const talk = [[12.6, 'Am', 1.4], [14.0, 'Dm9', 1.8], [15.9, 'E', 1.7]]; pad('strings', 42, talk); broken('piano', 38, talk, 0.5, [0, 3, 2, 4]);
const ask = [[17.7, 'Am9', 1.3], [19.0, 'Fmaj', 1.3], [20.3, 'C', 1.1], [21.45, 'E', 1.2]]; pad('strings', 48, ask); broken('harp', 38, ask, 0.34, UP); promise('cello', 80, 18.9, 0, 4, 0.95);
const slept = [[22.8, 'Dm', 1.4], [24.2, 'Am9', 1.5], [25.8, 'Bdim', 1.7]]; pad('slow', 44, slept); broken('piano', 38, slept, 0.48, TURN);
// 27.8–32.9 She smiles; six months awake
note('pad', 27.8, 2.6, 45, 44); note('harp', 28.9, 1.2, 76, 42); note('timp', 29.6, 1.3, 33, 56);
const wake = [[30.6, 'F', 1.0], [31.6, 'Am', 1.4]]; chords('strings', 52, wake); broken('harp', 44, wake, 0.2, [0, 1, 2, 3, 4, 3]); swell('strings', [[30.5, 70], [32.0, 116], [33, 64]]); line('cello', 84, [[30.6, 69, 1.0], [31.6, 72, 1.3]]);
// 33–42.2 "Later"
pad('slow', 44, [[33.1, 'Dm9', 1.9]]); const came = [[35.1, 'Am', 0.7], [35.8, 'Fmaj', 0.7], [36.5, 'E', 0.9]]; chords('trem', 38, came); [35.1, 35.8, 36.5].forEach((t, i) => { note('piano', t, 0.6, 64 + i * 3, 52); note('bass', t, 0.5, 33 + i, 56); });
pad('slow', 42, [[37.5, 'F', 1.2], [38.7, 'E', 1.1]]); note('timp', 39.0, 1.3, 33, 56); note('pad', 39.9, 2.4, 45, 46); line('piano', 42, [[40.1, 69, 0.9], [41.1, 64, 1.1]]);
// 42.4–52.5 She takes the man she loved
const take = [[42.4, 'Am9', 1.5], [43.9, 'Dm9', 1.0], [44.9, 'F', 1.0], [45.9, 'E', 1.0]]; pad('strings', 46, take); broken('piano', 40, take, 0.38, UP); note('harp', 44.97, 1.0, 72, 46); note('timp', 46.9, 1.0, 38, 50);
const goes = [[47.1, 'Am9', 1.0], [48.1, 'Fmaj', 1.5], [49.6, 'C', 1.4], [51.0, 'E', 1.5]]; chords('strings', 54, goes); broken('harp', 46, goes, 0.25, [0, 2, 3, 4, 3, 2]); promise('cello', 90, 48.1, 0, 4, 0.9); promise('flute', 50, 48.1, 0, 4, 0.9); swell('strings', [[47, 66], [49.6, 120], [51, 90], [52.5, 50]]);
// 52.6–57.5 The door
pad('slow', 42, [[52.5, 'Dm', 0.9]]); note('timp', 53.38, 2.4, 28, 92); note('piano', 53.39, 2.4, 33, 64); note('piano', 53.41, 2.4, 45, 54); note('pad', 54.2, 2.6, 45, 44); line('cello', 66, [[54.9, 57, 1.3]]); note('harp', 56.3, 1.2, 77, 46); note('harp', 56.45, 1.2, 76, 40);
// 57.6–63.7 The mechanic
note('timp', 57.7, 1.3, 33, 62); const mec = [[57.7, 'Bdim', 1.5], [59.2, 'E', 1.0]]; chords('trem', 38, mec); const lonely = [[60.3, 'Am9', 1.2], [61.5, 'Fmaj', 1.1], [62.65, 'E', 1.1]]; pad('slow', 44, lonely); broken('piano', 42, lonely, 0.36, TURN); note('timp', 62.7, 1.2, 33, 64);
// 63.8–76.9 To the viewer
const you = [[63.8, 'Am', 1.3], [65.1, 'F', 1.2], [66.4, 'Dm', 1.1], [67.5, 'E', 0.9]]; pad('strings', 46, you); for (let t = 63.8; t < 68.2; t += 0.5) note('bass', t, 0.34, t < 65.1 ? 33 : t < 66.4 ? 29 : t < 67.5 ? 38 : 40, 54); note('timp', 65.5, 1.3, 33, 62);
const would = [[68.5, 'Am9', 1.1], [69.6, 'Fmaj', 0.9], [70.5, 'G', 0.8], [71.35, 'E', 1.0]]; chords('strings', 48, would); broken('harp', 44, would, 0.25, UP); swell('strings', [[68.4, 66], [71.3, 114], [72.4, 50]]);
const just = [[72.5, 'Dm9', 1.5], [74.2, 'Bdim', 1.1], [75.3, 'E', 1.3]]; chords('trem', 38, just); pad('slow', 46, just); swell('trem', [[72.4, 40], [76.25, 118], [76.4, 0]]); note('timp', 75.3, 1.2, 33, 62); note('timp', 76.45, 2, 28, 84); note('piano', 76.46, 2, 40, 56);
// 77–83 Right or wrong
const judge = [[77.1, 'Am9', 1.5], [78.6, 'Fmaj', 1.1], [79.7, 'G', 0.9], [80.6, 'Dm9', 1.2], [81.8, 'E', 1.4]]; pad('strings', 48, judge); broken('harp', 44, judge, 0.3, UP);
// 83.2–96.4 What is left to say: warmth, then its loss
const warm = [[83.3, 'Fmaj', 1.1], [84.4, 'G', 1.0], [85.4, 'C', 1.2]]; chords('strings', 54, warm); broken('harp', 48, warm, 0.25, [0, 2, 3, 4, 3, 2]); promise('flute', 54, 83.4, 0, 4, 0.9); swell('strings', [[83.1, 76], [85.4, 116], [86.5, 70]]);
const some = [[86.6, 'Am9', 1.2], [87.8, 'Fmaj', 1.0], [88.8, 'Dm9', 1.0], [89.8, 'E', 1.0]]; pad('slow', 46, some); broken('piano', 42, some, 0.4, UP); promise('cello', 78, 86.8, 0, 3, 1.0); note('timp', 90.1, 1.2, 33, 54);
const mute = [[90.8, 'Am', 1.2], [92.0, 'F', 1.1], [93.1, 'E', 0.8]]; pad('strings', 46, mute); broken('piano', 40, mute, 0.44, [0, 3, 2, 4]);
const late = [[93.9, 'Fmaj', 1.1], [95.0, 'G', 1.4]]; chords('strings', 48, late); swell('strings', [[93.8, 62], [96.2, 84], [97.4, 96]]); line('cello', 70, [[93.9, 69, 1.0], [95.0, 71, 1.3]]);
// 96.4–101 The theme, whole at last
const end = [[96.4, 'Am9', 1.5], [97.9, 'Fmaj', 1.4], [99.3, 'Am', 1.9]]; chords('strings', 56, end); broken('harp', 50, end.slice(0, 2), 0.24, [0, 2, 3, 4, 3, 2]); promise('piano', 64, 96.5, 0, 5, 0.9); promise('cello', 88, 96.5, 0, 5, 0.9); swell('strings', [[97.4, 100], [99, 112], [101, 10]]); note('timp', 96.45, 2, 33, 64); note('harp', 99.9, 1.3, 81, 42);

// Sound design: sparse, always under the voice
bed(0, 2.85, 0.4, crickets(0.005)); bed(9, 12.5, 0.5, crickets(0.005)); bed(25.7, 27.7, 0.4, crickets(0.005)); bed(30.5, 33, 0.4, crickets(0.005)); bed(52.5, 57.6, 0.5, wind(0.05, 0.02)); bed(76.9, 83.3, 0.6, wind(0.045, 0.02)); bed(93.8, 101, 0.8, wind(0.045, 0.02));
[3.1, 3.71, 4.17, 4.63, 5.09, 5.55].forEach((t) => put(fx('pop'), t, 0.03)); put(wav('whoosh'), 7.25, 0.05); [25.95, 26.27, 26.59].forEach((t) => put(fx('pop'), t, 0.03)); range6(30.75, 0.2).forEach((t) => put(fx('pop'), t, 0.03));
[35.0, 35.75, 36.5].forEach((t) => put(wav('whoosh'), t, 0.035)); put(fx('pop'), 42.9, 0.035); put(wav('whoosh'), 45.75, 0.045); put(fx('knock'), 46.25, 0.05); put(wav('whoosh'), 46.5, 0.035);
put(fx('knock'), 53.38, 0.2); put(fx('knock'), 53.4, 0.12); heart(55.2, 0.14); [56.28, 57.62].forEach((t) => put(wav('buzz'), t, 0.055)); put(fx('pop'), 59.05, 0.04); heart(63.0, 0.14);
[63.9, 65.1].forEach((t) => put(wav('buzz'), t, 0.03)); put(wav('whoosh'), 67.2, 0.045); put(fx('pop'), 67.62, 0.035); put(wav('whoosh'), 69.7, 0.035); put(fx('pop'), 70.3, 0.035); put(fx('pop'), 71.45, 0.04); put(fx('pop'), 72.55, 0.035); put(wav('whoosh'), 74.9, 0.045); put(fx('knock'), 76.42, 0.1);
[78.8, 79.92, 80.6, 84.3, 86.75].forEach((t) => put(fx('pop'), t, 0.04)); for (let t = 87; t < 90; t += 0.3) put(fx('tick'), t, 0.02); heart(94.85, 0.1); put(fx('pop'), 98.3, 0.025);
STEPS.forEach((c) => put(wav('step'), c.t, 0.045));
function range6(a, d) { return [0, 1, 2, 3, 4, 5].map((i) => a + i * d); }
finish();
