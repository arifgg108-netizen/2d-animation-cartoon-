// Cinematic score, sound design and final mix → public/s2ep02/master.flac   (npm run mix:s2ep02)
import path from 'node:path';
import {ROOT} from '../../../scripts/lib.mjs';
import {studio} from '../../../scripts/studio.mjs';
import {EPISODE} from './episode.js';

const {note, swell, chords, broken, line, put, bed, wind, crickets, heart, fx, finish, STEPS} = await studio('s2ep02', EPISODE.duration, {music: 1.8});
const pulse = (from, to, step, midi, vel) => { for (let t = from; t < to; t += step) note('bass', t, step * 0.55, midi, vel); };

// 0–8 Jealousy, then the door opens on the wrong face
chords('trem', 46, [[0.05, 'Dm9', 2.0], [2.05, 'E', 2.1]]); pulse(0.1, 4.0, 0.5, 38, 56); swell('trem', [[0, 55], [4.1, 118], [4.3, 25]]);
note('timp', 4.45, 1.8, 33, 66); note('pad', 4.4, 3.8, 45, 52); line('piano', 48, [[6.2, 76, 0.9], [7.0, 72, 1.3]]); chords('slow', 46, [[6.1, 'Fmaj', 1.1], [7.2, 'Am9', 1.2]]);
// 8–19 The quarrel; his silence
chords('strings', 46, [[8.4, 'Am', 2.0], [10.4, 'Dm9', 2.4]]); pulse(8.6, 12.6, 0.5, 45, 54); swell('strings', [[8.3, 60], [12.7, 112]]);
chords('trem', 50, [[12.9, 'Bdim', 1.6], [14.5, 'E', 1.6]]); pulse(12.9, 15.8, 0.36, 40, 60); swell('trem', [[12.8, 80], [16.0, 122], [16.3, 20]]); note('timp', 16.05, 2, 33, 74);
line('piano', 46, [[16.9, 64, 1.0], [17.9, 60, 1.2]]); note('pad', 16.6, 2.5, 45, 50);
// 19–31 He takes her away; her small happiness; the empty chair
const away = [[19.0, 'Am9', 1.9], [20.9, 'Fmaj', 1.9], [22.8, 'Dm9', 2.4]];
chords('slow', 48, away); broken('harp', 40, away, 0.45, [1, 2, 3, 4]); line('cello', 70, [[19.1, 64, 0.95], [20.0, 69, 0.9], [20.9, 65, 1.7], [22.8, 62, 2.0]]);
broken('harp', 44, [[25.5, 'C', 1.9]], 0.24, [1, 2, 3, 4]); line('flute', 50, [[25.6, 79, 0.7], [26.4, 84, 0.9]]);
const chair = [[27.6, 'Am9', 1.8], [29.4, 'E', 1.7]]; chords('strings', 42, chair, {top: false}); broken('piano', 46, chair, 0.6, [0, 3, 2]); line('cello', 66, [[29.4, 59, 1.6]]);
// 31–42.5 The truth: the main theme, growing warm
note('timp', 32.0, 1.4, 33, 62); chords('slow', 50, [[31.0, 'Dm9', 2.4], [33.4, 'Fmaj', 1.6], [35.0, 'E', 1.4]]); line('cello', 72, [[31.1, 62, 2.0], [33.5, 65, 1.4], [35.0, 64, 1.3]]);
line('piano', 48, [[36.7, 69, 0.8], [37.4, 71, 0.6]]); note('timp', 37.88, 1.2, 40, 64); note('pad', 36.5, 2.4, 45, 50);
const love = [[38.9, 'Fmaj', 1.8], [40.7, 'C', 1.8]]; chords('strings', 52, love); broken('piano', 50, love, 0.3, [0, 2, 3, 4, 3, 2]); line('flute', 54, [[39.0, 76, 0.9], [39.9, 79, 0.9], [40.7, 76, 1.6]]); swell('strings', [[38.8, 65], [41.4, 112], [42.6, 65]]);
// 42.5–55.5 On the bed; the kind words; the blow
const words = [[42.6, 'Am9', 1.9], [44.5, 'Fmaj', 1.9], [46.5, 'C', 2.1], [48.6, 'G', 1.9], [50.5, 'Am9', 2.3]];
chords('slow', 42, words, {top: false}); broken('harp', 38, words, 0.47, [1, 2, 3, 2]); line('flute', 44, [[44.6, 72, 1.6], [46.6, 76, 1.8], [48.6, 74, 1.7], [50.6, 72, 2.0]]);
note('timp', 52.95, 2.2, 33, 78); note('pad', 52.9, 2.4, 45, 56); note('pad', 52.9, 2.4, 46, 34); line('piano', 42, [[53.9, 76, 1.4]]);
// 55.5–63 What he hid from both of them
const both = [[55.4, 'Dm', 1.4], [56.8, 'E', 1.4], [58.3, 'Fmaj', 1.6], [59.9, 'G', 1.5], [61.4, 'Am', 1.9]];
chords('strings', 54, both); broken('piano', 48, both, 0.36, [0, 2, 3, 4]); line('cello', 76, [[55.5, 65, 1.3], [56.8, 64, 1.4], [58.3, 69, 0.8], [59.1, 72, 0.8], [59.9, 71, 1.5], [61.4, 69, 1.7]]); swell('strings', [[55.2, 70], [60.6, 120], [63.2, 50]]);
// 63–78 "Didn't Rashed come?"  Almost nothing
note('pad', 63.4, 4.0, 45, 50); line('piano', 44, [[63.6, 72, 1.0], [64.6, 71, 0.9]]); note('timp', 66.5, 1.4, 33, 50);
const lie = [[67.4, 'Am9', 1.8], [69.2, 'Dm9', 1.7], [70.9, 'Fmaj', 1.9], [72.8, 'E', 2.2]]; chords('slow', 46, lie); line('cello', 72, [[67.5, 57, 1.7], [69.2, 62, 1.6], [70.9, 60, 1.8], [72.8, 59, 2.1]]); broken('piano', 40, lie, 0.6, [0, 3, 2]);
note('pad', 75.1, 3.2, 45, 52); note('pad', 75.1, 3.2, 52, 46); line('piano', 44, [[75.3, 76, 1.2], [76.5, 75, 1.5]]);
// 78–92 The newspaper
chords('trem', 44, [[78.4, 'Dm9', 2.5], [80.9, 'Bdim', 2.6]]); pulse(78.5, 83.3, 0.6, 38, 54); swell('trem', [[78.3, 45], [83.4, 108], [83.7, 30]]); note('timp', 83.75, 1.8, 40, 68); note('pad', 83.7, 2.0, 40, 54);
chords('trem', 48, [[85.7, 'Am', 1.4], [87.1, 'E', 1.2]]); swell('trem', [[85.6, 60], [88.2, 122], [88.4, 20]]); note('timp', 88.3, 2.6, 33, 82);
const crash = [[88.4, 'Am', 1.7], [90.1, 'Fmaj', 1.7]]; chords('strings', 52, crash); line('cello', 76, [[88.5, 69, 1.6], [90.1, 65, 1.6]]);
// 92–105 She knew.  Eye to eye
note('timp', 92.05, 1.8, 33, 70); chords('slow', 54, [[92.0, 'Dm', 1.8], [93.8, 'E', 2.8]]); line('cello', 74, [[92.1, 65, 1.6], [93.8, 68, 2.6]]); swell('slow', [[91.9, 70], [95.9, 118], [96.7, 55]]);
pulse(96.9, 99.2, 0.5, 45, 50); chords('strings', 42, [[96.9, 'Am9', 2.4]], {top: false});
const eyes = [[99.5, 'Am', 1.5], [101.0, 'Fmaj', 1.5], [102.5, 'Dm9', 1.4], [103.9, 'E', 1.4]]; chords('slow', 54, eyes); broken('piano', 46, eyes, 0.36, [0, 2, 3, 4]); line('cello', 76, [[99.6, 64, 1.4], [101.0, 69, 1.4], [102.5, 65, 1.3], [103.9, 64, 1.3]]); swell('slow', [[99.3, 70], [103.9, 120], [105.3, 60]]);
// 105–113 The last part is coming
const out = [[105.5, 'Fmaj', 1.8], [107.3, 'G', 1.7], [109.0, 'Am9', 1.8]]; chords('strings', 48, out); broken('piano', 48, out, 0.36, [0, 2, 3, 4]); pulse(105.6, 110.5, 0.6, 45, 48);
chords('strings', 54, [[110.8, 'Am', 2.4]]); note('timp', 112.4, 1, 33, 58); line('piano', 50, [[110.9, 57, 2.2], [111.3, 64, 2.0], [111.7, 69, 1.6]]); swell('strings', [[110.7, 85], [111.8, 105], [113.3, 12]]);

// Sound design: sparse, always under the voice
bed(4.4, 8.2, 0.6, wind(0.06, 0.02)); bed(18.9, 20.9, 0.4, wind(0.1, 0.03)); bed(30.9, 33.3, 0.4, crickets(0.008)); bed(33.4, 36.5, 0.5, crickets(0.006)); bed(38.9, 42.3, 0.5, crickets(0.007)); bed(58.2, 61.2, 0.5, crickets(0.006)); bed(74.9, 78.2, 0.6, wind(0.06, 0.02));
bed(88.2, 91.8, 0.4, () => { const n = (Math.random() * 2 - 1) * 0.026; return [n, n * 0.8]; });
bed(80.7, 82.5, 0.3, (t) => { const n = (Math.random() * 2 - 1) * 0.016 * Math.max(0, Math.sin(t * 9)); return [n, n]; }); bed(85.5, 86.1, 0.1, (t) => { const n = (Math.random() * 2 - 1) * 0.03 * Math.max(0, Math.sin(t * 22)); return [n, n]; }); // paper
[5.3, 53.0, 53.9, 54.8, 77.0, 92.8, 104.2].forEach((t) => heart(t, 0.13));
STEPS.forEach((c) => put(path.join(ROOT, 'public/audio/step.wav'), c.t, 0.045));
[8.2, 55.3, 88.1].forEach((t) => put(path.join(ROOT, 'public/audio/whoosh.wav'), t, 0.045));
[8.8, 58.95, 94.8, 97.0, 105.65, 106.65, 107.05, 110.9].forEach((t) => put(fx('pop'), t, 0.045));
put(fx('creak'), 4.35, 0.05); put(fx('knock'), 32.2, 0.17); put(fx('knock'), 37.88, 0.12); [61.6, 62.0, 62.4].forEach((t) => put(fx('tick'), t, 0.07));
for (let i = 0; i < 11; i++) put(fx('tick'), 83.86 + i * 0.1, 0.035);
[107.92, 109.42].forEach((t) => put(fx('tick'), t, 0.07));
finish();
