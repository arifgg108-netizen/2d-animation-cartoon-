// Cinematic score, sound design and final mix → public/s4ep01/master.flac   (npm run mix:s4ep01)
import path from 'node:path';
import {ROOT} from '../../../scripts/lib.mjs';
import {studio} from '../../../scripts/studio.mjs';
import {EPISODE} from './episode.js';

const {note, swell, chords, broken, line, put, bed, wind, crickets, heart, fx, finish, STEPS} = await studio('s4ep01', EPISODE.duration, {music: 1.8});
const wav = (n) => path.join(ROOT, `public/audio/${n}.wav`);
const pad = (inst, vel, list, top = false) => chords(inst, vel, list, {top});
// The ledger theme: five plain notes, like sums in a column. Hers; it is whole only on the end card.
const LEDGER = [[0, 69, 0.6], [0.6, 71, 0.6], [1.2, 72, 0.9], [2.1, 76, 0.7], [2.8, 74, 1.5]];
const ledger = (inst, vel, at, n = 5, k = 1, up = 0) => line(inst, vel, LEDGER.slice(0, n).map(([t, m, d]) => [at + t * k, m + up, d * k]));

// 0–7 Hook: a small price, then the real one
note('pad', 0.05, 3.2, 45, 50); note('piano', 0.12, 1.5, 69, 54); note('piano', 1.0, 1.0, 64, 44); note('timp', 0.14, 1.3, 33, 52);
const hk = [[1.9, 'Am9', 1.4], [3.3, 'Fmaj', 1.4]]; pad('slow', 46, hk); broken('piano', 42, hk, 0.35, [1, 3, 2, 4]); line('cello', 76, [[1.9, 57, 1.3], [3.3, 60, 1.4]]);
const price = [[4.8, 'Dm9', 1.0], [5.8, 'E', 1.2]]; chords('trem', 46, price); swell('trem', [[4.7, 50], [5.72, 118], [7.0, 30]]); note('timp', 5.72, 2.2, 28, 90); note('piano', 5.73, 2, 33, 60); line('cello', 84, [[4.8, 62, 0.9], [5.75, 59, 1.3]]);
// 7–12.3 Morning: the theme, asked softly
const am = [[7.2, 'Am9', 1.5], [8.7, 'Fmaj', 1.4], [10.1, 'C', 1.1], [11.2, 'G', 1.2]]; pad('strings', 42, am); broken('harp', 38, am, 0.36, [0, 2, 3, 4]); ledger('flute', 50, 8.5, 4, 0.9);
// 12.4–22.2 He does not look up
pad('slow', 44, [[12.45, 'Dm9', 2.0], [14.5, 'E', 2.1]]); for (let t = 12.5; t < 16.5; t += 0.5) note('bass', t, 0.3, t < 14.5 ? 38 : 40, 50); note('timp', 14.6, 1.2, 33, 52);
note('pad', 16.8, 2.4, 45, 48); note('piano', 17.0, 1.6, 69, 46); note('piano', 18.0, 1.4, 64, 42);
const hush = [[19.1, 'Fmaj', 1.5], [20.6, 'Am', 1.7]]; pad('strings', 46, hush); ledger('cello', 84, 19.2, 3, 1.1, -12); note('timp', 21.6, 1.3, 33, 50);
// 22.3–27.9 The tea stall: light, pizzicato-like harp; it thins out at "nobody"
const tea = [[22.35, 'C', 1.0], [23.35, 'F', 1.0], [24.4, 'G', 1.0], [25.4, 'C', 0.7]]; broken('harp', 54, tea, 0.17, [0, 2, 3, 4, 3, 2]); chords('strings', 38, tea); tea.forEach(([t]) => { note('bass', t, 0.3, 36, 58); note('bass', t + 0.5, 0.3, 43, 50); }); line('flute', 54, [[22.5, 76, 0.4], [22.9, 79, 0.4], [23.4, 81, 0.7], [24.5, 79, 0.4], [24.9, 83, 0.9]]);
pad('slow', 44, [[26.1, 'Am9', 1.8]]); note('piano', 26.15, 1.6, 64, 46); note('timp', 27.1, 1.2, 33, 50);
// 28–36.6 The wardrobe and the book
pad('slow', 46, [[28.1, 'Am', 1.4], [29.5, 'Bdim', 1.3]]); line('piano', 42, [[28.2, 57, 0.7], [28.9, 60, 0.7], [29.6, 65, 1.0]]); note('harp', 30.3, 1.2, 77, 44);
const book = [[30.85, 'Dm9', 1.2], [32.0, 'E', 1.2]]; pad('strings', 46, book); ledger('piano', 50, 31.0, 4, 0.5); note('timp', 32.1, 1.8, 33, 62);
const hunt = [[33.3, 'Am', 1.1], [34.4, 'F', 1.0], [35.4, 'E', 1.1]]; chords('trem', 40, hunt); for (let t = 33.3; t < 36.4; t += 0.36) note('bass', t, 0.24, t < 34.4 ? 33 : t < 35.4 ? 29 : 40, 56); swell('trem', [[33.2, 60], [36.2, 112], [36.6, 20]]);
// 36.7–44.9 Forty and sixty
const sums = [[36.8, 'Am9', 1.1], [37.9, 'Fmaj', 1.9], [39.8, 'C', 1.7], [41.5, 'E', 1.2]]; pad('strings', 42, sums); broken('piano', 40, sums, 0.42, [1, 2, 3, 4]); note('harp', 38.85, 1, 76, 48); note('harp', 40.8, 1, 79, 48); note('harp', 41.8, 1.2, 84, 50); note('timp', 42.2, 1.2, 33, 52);
const mum = [[42.85, 'Dm9', 0.9], [43.75, 'Fmaj', 1.2]]; chords('strings', 50, mum); line('cello', 84, [[42.9, 62, 0.8], [43.75, 69, 1.2]]);
// 45–51 Page after page
const run = [[45.1, 'Am', 1.0], [46.1, 'G', 0.9]]; broken('harp', 48, run, 0.16, [0, 2, 3, 4, 3, 2]); pad('slow', 42, run);
const all = [[47.1, 'F', 1.45], [48.55, 'C', 1.4], [49.95, 'G', 1.1]]; chords('strings', 46, all); broken('harp', 42, all, 0.24, [0, 2, 3, 4]); swell('strings', [[47, 62], [50.1, 112], [51.1, 40]]); [47.3, 48.85, 50.25].forEach((t, i) => note('piano', t, 1, 72 + i * 2, 50));
// 51.1–54.3 She is nowhere
const gone = [[51.15, 'Am9', 1.5], [52.65, 'Dm9', 1.6]]; pad('slow', 50, gone); ledger('cello', 92, 51.2, 3, 0.85); note('pad', 53.2, 2, 45, 52); note('piano', 53.25, 2, 76, 40); note('timp', 53.2, 1.8, 28, 66);
// 54.5–61.4 Today: fifty
const today = [[54.6, 'Fmaj', 1.2], [55.8, 'G', 1.1], [56.9, 'Am9', 2.2]]; pad('strings', 48, today); broken('harp', 40, today, 0.36, [0, 2, 3, 4]); ledger('flute', 56, 56.9, 4, 0.8); swell('strings', [[54.5, 64], [57.6, 110], [59.2, 54]]);
chords('trem', 44, [[59.3, 'Bdim', 1.1], [60.4, 'E', 1.0]]); swell('trem', [[59.2, 50], [60.3, 120], [60.42, 24], [61.6, 50]]); note('timp', 60.35, 2, 28, 84); note('piano', 60.36, 2, 40, 56);
// 61.7–68.4 The last page
for (let i = 0; i < 6; i++) note('harp', 61.75 + i * 0.13, 0.5, 57 + [0, 3, 7, 12, 15, 19][i], 44); pad('slow', 48, [[62.3, 'Dm', 1.9]]);
const name = [[64.25, 'Am', 1.3], [65.55, 'F', 1.05], [66.6, 'E', 2.0]]; chords('strings', 50, name); chords('trem', 34, name); note('timp', 64.4, 1.6, 33, 70); note('piano', 64.4, 1.6, 45, 54); swell('strings', [[64.2, 70], [67.4, 122], [68.7, 50]]); swell('trem', [[64.2, 30], [67.9, 110], [68.5, 10]]); line('cello', 90, [[64.3, 57, 1.2], [65.6, 60, 1.0], [66.6, 64, 1.9]]);
// 68.8–72 The question
const ask = [[68.8, 'Am9', 1.3], [70.1, 'Fmaj', 1.0], [71.1, 'E', 1.0]]; pad('strings', 46, ask); broken('piano', 42, ask, 0.34, [0, 2, 3, 4]); note('harp', 70.25, 1, 81, 42);
// 72–77 End card: the theme, whole, with the full section
const end = [[72.3, 'F', 0.9], [73.2, 'G', 0.9], [74.1, 'Am', 2.7]]; chords('strings', 62, end); chords('slow', 52, end); broken('harp', 54, end, 0.15, [0, 2, 3, 4, 3, 2]); swell('strings', [[72.1, 56], [74.1, 127], [75.6, 104], [77, 8]]); line('cello', 100, [[72.3, 60, 0.9], [73.2, 62, 0.9], [74.1, 64, 2.5]]); line('flute', 74, [[72.3, 69, 0.45], [72.75, 71, 0.45], [73.2, 74, 0.9], [74.1, 76, 2.2]]); ledger('piano', 66, 74.15, 5, 0.5, 0);
for (let i = 0; i < 10; i++) note('timp', 73.3 + i * 0.08, 0.2, 33, 30 + i * 5); note('timp', 74.1, 2.6, 33, 104); note('piano', 74.1, 2.6, 33, 74); note('bass', 74.1, 2.5, 33, 90);

// Sound design: sparse, always under the voice
bed(4.8, 7.0, 0.3, wind(0.05, 0.03)); bed(27.9, 30.8, 0.5, wind(0.035, 0.03)); bed(33, 36.7, 0.5, wind(0.035, 0.03)); bed(51, 54.4, 0.5, wind(0.045, 0.03)); bed(68.6, 77, 0.8, wind(0.045, 0.02)); bed(33, 36.7, 0.5, crickets(0.004));
put(fx('pop'), 0.14, 0.04); put(wav('whoosh'), 1.82, 0.04); heart(5.72, 0.16); put(wav('buzz'), 12.6, 0.03); put(fx('pop'), 10.0, 0.03);
[24.55, 24.71, 24.87, 25.03].forEach((t) => put(wav('whoosh'), t, 0.022)); put(fx('pop'), 24.76, 0.04); [22.8, 23.9].forEach((t) => put(fx('tick'), t, 0.03));
put(fx('creak'), 28.95, 0.05); put(wav('whoosh'), 29.8, 0.035); put(fx('knock'), 31.0, 0.05); [38.35, 40.25].forEach((t) => put(fx('pop'), t, 0.035)); put(fx('tick'), 42.1, 0.04);
[45.05, 45.3, 45.55, 45.8, 46.0, 46.35, 48.5, 49.95, 54.6, 61.72, 62.0, 62.13, 62.26, 62.39, 62.52].forEach((t) => put(wav('whoosh'), t, 0.03)); [47.38, 48.93, 50.33].forEach((t) => put(fx('pop'), t, 0.032));
put(wav('whoosh'), 59.75, 0.05); put(fx('hit'), 60.35, 0.035); heart(67.9, 0.13); put(fx('pop'), 70.2, 0.04); put(wav('whoosh'), 73.1, 0.06); put(fx('hit'), 74.1, 0.04);
STEPS.forEach((c) => put(wav('step'), c.t, 0.04));
finish();
