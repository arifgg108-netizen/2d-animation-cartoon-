// Cinematic score, sound design and final mix → public/s3ep01/master.flac   (npm run mix:s3ep01)
import path from 'node:path';
import {ROOT} from '../../../scripts/lib.mjs';
import {studio} from '../../../scripts/studio.mjs';
import {EPISODE} from './episode.js';

const {note, swell, chords, broken, line, put, bed, wind, crickets, heart, fx, finish, STEPS} = await studio('s3ep01', EPISODE.duration, {music: 1.8});
const wav = (n) => path.join(ROOT, `public/audio/${n}.wav`);
const CREEP = [1, 2, 3, 2]; // the "secret" figure: low, circling

// 0–15 Two in the morning: a glassy question, then warmth remembered
note('pad', 0.05, 6.0, 38, 54); broken('harp', 40, [[0.3, 'Dm9', 2.6], [2.9, 'Am9', 3.1]], 0.52, CREEP); line('cello', 70, [[2.6, 62, 1.6], [4.3, 64, 1.7]]);
const seven = [[6.1, 'Fmaj', 1.9], [8.0, 'C', 2.2], [10.2, 'Am', 2.0]]; chords('strings', 48, seven, {top: false}); broken('piano', 44, seven, 0.4, [0, 2, 3, 4]); line('flute', 46, [[6.2, 69, 1.6], [8.1, 72, 1.0], [9.2, 71, 0.9], [10.2, 64, 1.8]]);
chords('trem', 40, [[12.3, 'Dm9', 1.5]]); swell('trem', [[12.2, 45], [13.7, 108], [13.85, 10]]); note('timp', 13.8, 1.8, 38, 66); note('pad', 13.9, 5.2, 38, 50); line('piano', 40, [[14.3, 74, 1.2], [16.3, 73, 1.0], [18.9, 69, 1.0]]);
// 19.3–28 The search: a pulse that will not sit still
const hunt = [[19.4, 'Dm', 1.6], [21.0, 'Bdim', 1.3], [22.3, 'E', 1.2]]; broken('piano', 44, hunt, 0.2, [1, 3, 2, 3]); chords('trem', 38, hunt); swell('trem', [[19.3, 48], [23.3, 96], [23.6, 40]]); for (let t = 19.4; t < 23.2; t += 0.4) note('bass', t, 0.28, 38, 52);
note('pad', 23.5, 4.6, 45, 52); line('cello', 72, [[23.7, 57, 1.8], [25.6, 59, 1.0]]); chords('slow', 44, [[26.7, 'Bdim', 1.4]]); note('timp', 26.85, 1.8, 33, 62);
// 28–42 The phone, the note
chords('slow', 48, [[28.2, 'Am9', 2.2], [30.4, 'Dm9', 2.1]], {top: false}); line('cello', 74, [[28.3, 64, 2.0], [30.4, 62, 2.0]]);
broken('harp', 40, [[32.6, 'Dm9', 3.4], [36.0, 'Bdim', 2.3]], 0.44, CREEP); note('pad', 32.5, 5.8, 38, 50); note('timp', 36.15, 1.4, 38, 52); note('timp', 38.35, 2.0, 33, 74); chords('slow', 50, [[38.4, 'E', 2.2]]); line('piano', 48, [[38.4, 76, 0.7], [39.6, 75, 0.5], [40.1, 71, 1.2]]); chords('trem', 44, [[40.6, 'E', 1.3]]); swell('trem', [[40.5, 60], [41.8, 112], [42.05, 20]]);
// 42–49.6 The red sari: beautiful, and wrong
const red = [[42.1, 'Am9', 2.3], [44.4, 'Fmaj', 2.1], [46.5, 'Dm9', 1.6], [48.1, 'E', 1.5]]; chords('strings', 48, red, {top: false}); broken('harp', 46, red, 0.29, [0, 1, 2, 3, 4, 3]); line('flute', 50, [[42.3, 76, 1.2], [43.6, 74, 0.8], [44.5, 72, 1.8], [46.6, 69, 1.4], [48.2, 68, 1.3]]);
// 49.7–61.5 He follows; the shop; two cups
const tail = [[49.7, 'Dm', 1.8], [51.5, 'Am', 2.2], [53.7, 'Bdim', 1.4], [55.1, 'E', 1.4]]; chords('trem', 36, tail); broken('piano', 42, tail, 0.3, [1, 2, 3, 2]); for (let t = 49.7; t < 56.3; t += 0.6) note('bass', t, 0.4, 38, 52); line('cello', 72, [[49.8, 62, 1.6], [51.6, 64, 2.0], [53.8, 65, 1.3], [55.1, 64, 1.3]]);
note('pad', 56.6, 5.0, 45, 50); broken('harp', 40, [[56.7, 'Am9', 2.0]], 0.5, [1, 3, 2, 4]); line('piano', 48, [[58.8, 69, 0.9], [59.85, 68, 1.4]]); note('timp', 59.9, 1.6, 33, 58);
// 61.5–69.3 The fist
const rage = [[61.6, 'Am', 1.8], [63.4, 'Dm', 2.2], [65.7, 'F', 1.8], [67.5, 'E', 1.75]]; chords('strings', 50, rage); chords('trem', 44, rage); swell('trem', [[61.5, 40], [65.2, 84], [69.2, 122], [69.4, 0]]); swell('strings', [[61.5, 60], [69.2, 118], [69.4, 10], [75.9, 80]]); for (let t = 63.4; t < 69.2; t += 0.45) note('bass', t, 0.34, t < 65.7 ? 38 : t < 67.5 ? 41 : 40, 60); note('timp', 63.4, 1.2, 38, 64); note('timp', 65.7, 1.2, 41, 66);
// 69.4–80 His own phone: silence, one note, the figure returns under him
note('pad', 69.6, 6.4, 38, 46); note('timp', 72.8, 2.2, 33, 74); line('piano', 40, [[72.9, 77, 1.0], [74.2, 76, 1.6]]);
broken('harp', 44, [[76.2, 'Dm9', 1.4], [77.65, 'Bdim', 2.4]], 0.36, CREEP); chords('slow', 50, [[76.2, 'Dm9', 1.4], [77.65, 'Bdim', 2.3]]); line('cello', 76, [[76.3, 62, 1.2], [77.7, 59, 2.2]]); note('timp', 77.65, 2.0, 35, 70);
// 80–86 Which of them?
const who = [[80.3, 'Am', 1.5], [81.8, 'F', 1.45], [83.3, 'Dm', 1.55], [84.9, 'E', 1.3]]; chords('strings', 54, who); broken('piano', 46, who, 0.24, [0, 2, 3, 4]); swell('strings', [[80.1, 80], [86.0, 120], [86.3, 80]]); [80.4, 83.3, 84.95].forEach((t, i) => note('timp', t, 1.4, [33, 38, 40][i], 72));
// 86–96 To the viewer
const end = [[86.2, 'Am9', 2.0], [88.2, 'Fmaj', 2.2], [90.5, 'C', 1.6], [92.1, 'G', 1.5], [93.6, 'Am', 2.2]]; chords('slow', 50, end); broken('piano', 46, end, 0.3, [0, 2, 3, 4]); line('cello', 72, [[86.3, 64, 1.8], [88.3, 69, 2.0], [90.6, 67, 1.5], [92.1, 71, 1.4], [93.6, 69, 2.2]]); swell('slow', [[86.1, 80], [93, 112], [95.9, 10]]); note('timp', 93.65, 2.0, 33, 60);

// Sound design: sparse, always under the voice
const air = (g) => () => { const n = (Math.random() * 2 - 1) * g; return [n, n * 0.8]; };
bed(0, 6.1, 0.4, crickets(0.007)); bed(8, 19.3, 0.5, crickets(0.006)); bed(19.2, 21.0, 0.3, air(0.014)); // the shower
bed(49.6, 56.5, 0.5, wind(0.05, 0.03)); bed(61.4, 76.0, 0.6, wind(0.05, 0.025));
bed(25.6, 27.4, 0.3, (t) => { const n = Math.random() < 0.02 ? (Math.random() * 2 - 1) * 0.09 : 0; return [n, n * 0.7]; }); // falling rice
[3.15, 3.5, 8.6].forEach((t) => put(fx('tick'), t, 0.03)); put(fx('tick'), 13.75, 0.07); for (let t = 21.1; t < 22.0; t += 0.32) put(wav('whoosh'), t, 0.03);
[36.25, 38.4].forEach((t) => put(fx('pop'), t, 0.045)); put(fx('knock'), 49.55, 0.035);
[59.0, 60.15].forEach((t) => put(fx('tick'), t, 0.06)); bed(61.5, 63.0, 0.5, (t) => { const v = Math.sin(2 * Math.PI * 1900 * t) * Math.exp(-((t * 2.2) % 1) * 9) * 0.012; return [v * 0.6, v]; }); // rickshaw bell
[64.2, 65.0, 74.3, 75.3].forEach((t) => heart(t, 0.14)); [69.45, 70.25, 71.05].forEach((t) => put(wav('buzz'), t, 0.08)); put(wav('whoosh'), 73.75, 0.045);
STEPS.forEach((c) => put(wav('step'), c.t, 0.045)); put(wav('whoosh'), 80.0, 0.05); [83.35, 85.0, 86.15, 88.35, 91.45, 92.97].forEach((t) => put(fx('pop'), t, 0.045));
finish();
