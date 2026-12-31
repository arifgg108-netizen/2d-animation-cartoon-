// Cinematic score, sound design and final mix → public/s3ep02/master.flac   (npm run mix:s3ep02)
import path from 'node:path';
import {ROOT} from '../../../scripts/lib.mjs';
import {studio} from '../../../scripts/studio.mjs';
import {EPISODE} from './episode.js';

const {note, swell, chords, broken, line, put, bed, wind, crickets, heart, fx, finish, STEPS} = await studio('s3ep02', EPISODE.duration, {music: 1.8});
const wav = (n) => path.join(ROOT, `public/audio/${n}.wav`);
const SLY = [1, 3, 2, 4]; // his secret: light-footed, never resolving
const NADIA = [[0, 69, 1.4], [1.5, 72, 0.9], [2.4, 71, 1.5]]; // her waiting, three notes
const hers = (inst, vel, at, up = 0) => line(inst, vel, NADIA.map(([t, n, d]) => [at + t, n + up, d]));

// 0–6 The name that is not a name
note('pad', 0.05, 6.2, 38, 52); note('timp', 0.1, 1.6, 33, 58); for (let t = 0.3; t < 4.8; t += 0.45) note('bass', t, 0.3, 38, 50); broken('piano', 42, [[1.1, 'Dm9', 2.4], [3.5, 'Bdim', 1.5]], 0.3, SLY);
chords('trem', 38, [[3.6, 'Bdim', 1.5]]); swell('trem', [[3.5, 44], [5.05, 104], [5.3, 14]]); note('timp', 5.25, 1.8, 38, 68); line('harp', 52, [[5.3, 77, 0.8], [5.55, 81, 1.0]]);
// 6–12 Meghla: easy, warm, a little too sweet
const sweet = [[6.3, 'Fmaj', 1.5], [7.8, 'C', 1.4], [9.2, 'Am9', 1.3], [10.5, 'Dm9', 1.3]]; chords('strings', 44, sweet, {top: false}); broken('harp', 46, sweet, 0.26, [0, 1, 2, 3, 4, 3]); line('flute', 48, [[6.4, 72, 1.2], [7.8, 76, 1.2], [9.2, 79, 0.9], [10.2, 77, 0.8], [11.0, 74, 0.8]]);
// 12–23.5 Excuses, wiped chats, the phone turned over
const lie = [[11.8, 'Am', 1.4], [13.2, 'F', 1.6], [14.8, 'E', 1.3]]; broken('piano', 42, lie, 0.35, SLY); chords('slow', 42, lie, {top: false}); line('cello', 66, [[13.2, 60, 1.4], [14.8, 59, 1.4]]);
note('pad', 16.1, 4.4, 38, 48); for (let t = 16.3; t < 19.4; t += 0.4) note('bass', t, 0.26, t < 18.4 ? 38 : 40, 48); broken('piano', 40, [[16.3, 'Dm9', 2.1], [18.6, 'Bdim', 1.0]], 0.2, SLY); note('timp', 20.08, 1.3, 33, 58);
chords('slow', 44, [[20.6, 'Dm', 1.5], [22.1, 'E', 1.4]]); line('piano', 46, [[21.8, 76, 0.7], [22.5, 74, 0.6], [23.1, 71, 1.0]]);
// 23.6–27.2 She stands there and is not heard
chords('strings', 44, [[23.7, 'Am9', 1.7], [25.4, 'Fmaj', 1.9]], {top: false}); hers('cello', 74, 23.8, -12); line('piano', 48, [[26.6, 64, 1.0]]);
// 27.3–31.6 And yet it is he who stands guard
const guard = [[27.3, 'Dm', 1.4], [28.7, 'Am', 1.2], [29.9, 'Bdim', 0.9], [30.8, 'E', 0.8]]; chords('trem', 42, guard); chords('strings', 44, guard); swell('trem', [[27.2, 40], [31.2, 110], [31.6, 8]]); swell('strings', [[27.2, 60], [31.2, 112], [31.7, 70]]); for (let t = 27.3; t < 31.4; t += 0.42) note('bass', t, 0.3, t < 28.7 ? 38 : 40, 56); note('timp', 29.88, 1.4, 38, 62);
// 31.7–35.6 The clock
note('pad', 31.7, 4.0, 45, 46); [31.7, 32.8, 33.7].forEach((t, i) => { note('harp', t, 0.8, [69, 72, 71][i], 50); note('piano', t + 0.02, 1.0, [57, 53, 52][i], 44); }); chords('slow', 40, [[34.5, 'E', 1.2]]);
// 35.7–41.4 Her tea, and the other cup
const cold = [[35.7, 'Am9', 1.8], [37.5, 'Fmaj', 1.8], [39.3, 'Dm9', 1.2], [40.5, 'E', 1.1]]; chords('slow', 50, cold, {top: false}); broken('piano', 42, cold, 0.45, [0, 2, 3, 4]); hers('cello', 80, 35.8); line('cello', 78, [[39.3, 74, 1.1], [40.4, 71, 1.1]]);
// 41.5–46.2 He storms in
const storm = [[41.5, 'Dm', 1.8], [43.3, 'Bdim', 1.0], [44.3, 'E', 0.9]]; chords('trem', 40, storm); for (let t = 41.5; t < 45.0; t += 0.36) note('bass', t, 0.26, t < 43.3 ? 38 : 40, 58); swell('trem', [[41.4, 60], [44.9, 96], [45.2, 8]]); note('timp', 43.3, 1.3, 38, 62); note('pad', 45.1, 3.6, 38, 48);
// 46.3–51.6 The same day, every year
const years = [[46.4, 'Am9', 2.1], [48.6, 'Fmaj', 1.0], [49.6, 'Dm9', 1.0], [50.6, 'E', 1.0]]; chords('slow', 44, years, {top: false}); broken('harp', 46, years, 0.33, [0, 2, 3, 4]); hers('flute', 50, 48.6); note('timp', 51.6, 1.2, 33, 56);
// 52.4–59 The photograph
note('pad', 52.4, 3.0, 45, 46); broken('harp', 42, [[53.8, 'Am9', 1.6]], 0.4, [0, 2, 3, 4]);
const love = [[55.3, 'Fmaj', 1.5], [56.8, 'C', 1.4], [58.2, 'G', 0.9]]; chords('strings', 54, love); broken('piano', 46, love, 0.3, [0, 2, 3, 4]); line('cello', 80, [[55.4, 69, 0.8], [56.2, 72, 1.0], [57.2, 76, 1.0], [58.2, 74, 1.0]]); swell('strings', [[55.2, 70], [58.1, 116], [59.1, 70]]);
// 59–64.4 He looks up; everything stops
const look = [[59.1, 'Dm', 1.6], [60.7, 'Bdim', 1.4]]; chords('trem', 38, look); for (let t = 59.1; t < 62.0; t += 0.5) note('bass', t, 0.3, 38, 50); swell('trem', [[59, 34], [61.9, 116], [63.05, 116], [63.12, 0]]); chords('trem', 44, [[62.1, 'E', 1.0]]); note('timp', 61.9, 1.0, 40, 66); note('timp', 63.5, 2.0, 33, 78); line('piano', 40, [[63.95, 76, 1.0]]);
// 64.5–75 To the viewer; the message that waits
const ask = [[64.5, 'Am9', 1.4], [65.9, 'Fmaj', 1.6]]; chords('slow', 48, ask); broken('piano', 46, ask, 0.3, [0, 2, 3, 4]);
note('timp', 67.75, 1.6, 33, 74); const last = [[67.6, 'Dm', 1.4], [69.0, 'Bdim', 1.4], [70.4, 'Am', 1.4], [71.8, 'E', 1.7]]; chords('strings', 50, last); chords('trem', 42, last); broken('piano', 44, last, 0.24, SLY); for (let t = 67.7; t < 73.2; t += 0.48) note('bass', t, 0.34, t < 70.4 ? 38 : 40, 58); swell('trem', [[67.5, 40], [73.2, 118], [73.5, 0]]); swell('strings', [[67.5, 70], [73.2, 120], [73.6, 10]]); note('timp', 73.5, 1.5, 33, 82); note('pad', 73.5, 1.4, 38, 52);

// Sound design: sparse, always under the voice
bed(0, 6.2, 0.4, wind(0.05, 0.02)); bed(9, 11.8, 0.4, crickets(0.006)); bed(18.4, 27.2, 0.5, crickets(0.005)); bed(27.1, 31.6, 0.5, wind(0.05, 0.025)); bed(33.7, 41.4, 0.6, crickets(0.005)); bed(40.2, 42.6, 0.4, wind(0.05, 0.025)); bed(67.4, 74, 0.8, wind(0.04, 0.02));
[0.25, 1.15, 2.4].forEach((t) => put(wav('buzz'), t, 0.06)); put(wav('whoosh'), 5.0, 0.05); [6.97, 9.22].forEach((t) => put(fx('pop'), t, 0.045)); [9.5, 9.95, 10.4, 10.9].forEach((t) => put(fx('pop'), t, 0.018));
for (let i = 0; i < 6; i++) put(wav('whoosh'), 16.76 + i * 0.205, 0.022); put(fx('tick'), 18.02, 0.05); put(wav('whoosh'), 19.7, 0.04); put(fx('knock'), 20.08, 0.05);
for (let t = 21.8; t < 23.05; t += 0.11) put(fx('tick'), t, 0.018); put(wav('whoosh'), 23.2, 0.035); put(fx('pop'), 28.32, 0.045);
for (let t = 31.7; t < 34.5; t += 0.25) put(fx('tick'), t, 0.03); put(fx('tick'), 37.15, 0.06);
[42.6, 63.1].forEach((t) => put(fx('knock'), t, 0.04)); [48.6, 49.5, 50.55].forEach((t) => put(wav('whoosh'), t - 0.05, 0.025)); [62.5, 62.8].forEach((t) => put(fx('tick'), t, 0.02));
[63.3, 64.05].forEach((t) => heart(t, 0.15)); [65.02, 66.02, 68.97].forEach((t) => put(fx('pop'), t, 0.045)); put(wav('whoosh'), 68.2, 0.05); [70.0, 70.9, 71.8, 72.7].forEach((t) => put(wav('buzz'), t, 0.055));
STEPS.forEach((c) => put(wav('step'), c.t, 0.045));
finish();
