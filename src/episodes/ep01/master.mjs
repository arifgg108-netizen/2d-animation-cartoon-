// Cinematic score, sound design and final mix → public/ep01/master.flac   (npm run mix:ep01)
import path from 'node:path';
import {ROOT} from '../../../scripts/lib.mjs';
import {studio} from '../../../scripts/studio.mjs';

const {C, note, swell, chords, broken, line, put, bed, wind, crickets, heart, fx, finish, STEPS} = await studio('ep01', 95.4);

// 0–4.2 Farm, heat and exhaustion: a low cello over a held chord
chords('slow', 50, [[0.1, 'Am9', 2.1], [2.2, 'Fmaj', 2.0]], {top: false});
line('cello', 70, [[0.3, 57, 1.5], [1.8, 60, 0.7], [2.4, 59, 0.6], [3.0, 57, 1.2]]);
broken('piano', 46, [[0.1, 'Am', 2.1], [2.2, 'Fmaj', 2.0]], 0.7, [0, 2, 3]);
// 4.2–11 Coming home: hope
const home = [[4.2, 'C', 1.7], [5.9, 'Gb', 1.7], [7.6, 'Am', 1.7], [9.3, 'Fmaj', 1.5]];
chords('slow', 54, home); broken('piano', 54, home, 0.425, [0, 2, 3, 4]); broken('harp', 40, home, 0.85, [4, 3]);
line('flute', 60, [[4.7, 76, 0.8], [5.5, 79, 0.4], [5.95, 74, 1.4], [7.6, 72, 0.8], [8.45, 76, 0.8], [9.3, 72, 1.3]]);
// 10.95–13.5 The door opens: warmth drains away
chords('trem', 52, [[10.95, 'Bdim', 2.4]]); note('timp', 10.98, 1.6, 40, 58); line('piano', 50, [[11.0, 40, 2.4], [11.02, 52, 2.4], [12.5, 77, 1.2]]);
swell('trem', [[10.9, 40], [11.5, 105], [13.4, 30]]);
// 13.5–23.3 The secret ticket, the flight, the dream of her
const hope = [[13.5, 'Fmaj', 2.4], [15.9, 'C', 2.1], [18.0, 'G', 2.1], [20.1, 'Fmaj', 1.7], [21.8, 'C', 1.7]];
chords('strings', 50, hope); broken('piano', 52, hope, 0.35, [0, 2, 3, 4, 3, 2]);
line('cello', 58, [[15.9, 64, 1.0], [16.9, 67, 1.0], [18.0, 67, 1.0], [19.0, 62, 1.0]]);
line('flute', 58, [[20.1, 76, 0.9], [21.0, 81, 0.75], [21.8, 79, 1.5]]); broken('harp', 44, hope.slice(3), 0.425, [1, 2, 3, 4]);
swell('strings', [[13.4, 70], [17.9, 95], [19.2, 118], [20.3, 90], [23.4, 60]]);
// 23.4–30.5 Three truths: something is wrong
chords('trem', 46, [[23.4, 'Dm9', 2.2], [25.6, 'Bdim', 1.9], [27.5, 'E', 1.6]]);
for (let t = 23.5; t < 28.2; t += 0.55) note('bass', t, 0.3, t < 25.6 ? 38 : t < 27.4 ? 35 : 40, 58 + (t - 23.5) * 4);
line('piano', 52, [[25.6, 71, 1.6], [26.05, 74, 1.4], [26.5, 77, 1.8]]);
note('timp', 28.35, 1.8, 40, 66); chords('slow', 58, [[28.35, 'E', 1.9]]);
swell('trem', [[23.3, 45], [26.0, 85], [28.2, 118], [29.1, 40], [29.2, 90]]);
// 30.5–40 The price he pays: the main theme
const theme = [[30.5, 'Am', 2.1], [32.6, 'Fmaj', 1.7], [34.3, 'C', 1.6], [35.9, 'G', 1.95], [37.85, 'Am9', 2.1]];
chords('slow', 52, theme); broken('piano', 50, theme, 0.525, [0, 2, 3, 4]);
line('cello', 74, [[30.6, 64, 1.0], [31.6, 69, 1.0], [32.6, 67, 0.85], [33.45, 65, 0.85], [34.3, 64, 1.5], [35.9, 62, 0.95], [36.85, 59, 0.95], [37.9, 60, 0.9], [38.8, 57, 1.2]]);
// 40–44 Distance as love
const love = [[40.0, 'Fmaj', 1.5], [41.5, 'G', 1.4], [42.9, 'Am', 1.3]];
chords('strings', 48, love); broken('piano', 52, love, 0.35, [0, 2, 3, 4]); line('flute', 56, [[40.1, 72, 0.9], [41.0, 76, 0.5], [41.5, 74, 1.3], [42.9, 72, 1.2]]);
// 44–54.4 Silence in the house: almost nothing
[[44.2, 45, 57], [47.2, 41, 57], [49.0, 38, 57], [51.6, 40, 56]].forEach(([t, a, b]) => { note('pad', t, 3, a, 56); note('pad', t, 3, b, 50); });
line('piano', 44, [[44.4, 76, 2.4], [45.8, 75, 2], [47.4, 76, 2.4], [49.1, 65, 2.4], [50.4, 69, 2], [51.7, 68, 2.4], [53.0, 71, 2]]);
// 54.4–61 Caught
chords('trem', 50, [[54.45, 'Bdim', 1.6], [56.05, 'Dm9', 1.6], [57.65, 'E', 2.0], [59.65, 'Am', 1.4]]); note('timp', 54.45, 1.6, 41, 62); note('timp', 57.65, 1.6, 40, 52);
for (let t = 56.05; t < 59.6; t += 0.4) note('bass', t, 0.22, t < 57.6 ? 38 : 40, 60);
swell('trem', [[54.3, 60], [54.7, 112], [56, 62], [57.6, 80], [58.8, 112], [61, 35]]);
// 61–68 Distance as secrecy: the theme, alone
const alone = [[61.0, 'Am', 1.7], [62.7, 'Fmaj', 2.5], [65.2, 'Dm9', 1.3], [66.5, 'E', 1.4]];
chords('slow', 48, alone, {top: false}); broken('piano', 44, alone, 0.65, [0, 3, 2]);
line('cello', 68, [[61.1, 64, 0.8], [61.9, 69, 0.8], [62.7, 67, 1.2], [63.9, 65, 1.2], [65.2, 65, 0.65], [65.85, 62, 0.65], [66.5, 64, 1.4]]);
// 68–82 The quiet question, and her answer
[[68.2, 'Am9', 3.5], [71.7, 'Dm9', 2.8]].forEach(([t, n, l]) => { C[n].slice(0, 3).forEach((m) => note('pad', t, l, m, 52)); });
line('piano', 46, [[68.3, 64, 1.6], [69.8, 60, 1.6], [71.7, 65, 2.4], [73.2, 64, 1.4]]);
chords('trem', 42, [[74.5, 'E', 2.3]], {top: false});
const tears = [[76.9, 'Am', 2.3], [79.2, 'Fmaj', 1.5], [80.7, 'E', 1.4]];
chords('strings', 54, tears); broken('piano', 48, tears, 0.575, [0, 2, 3, 4]); line('cello', 74, [[77.0, 69, 1.1], [78.1, 71, 0.55], [78.65, 72, 1.6], [80.3, 71, 0.5], [80.8, 68, 1.3]]);
swell('strings', [[76.8, 65], [79.2, 112], [80.7, 100], [82.2, 50]]);
// 82–86.6 Someone at the door; title
chords('trem', 44, [[82.0, 'Dm9', 1.9], [83.9, 'Bdim', 1.3]]); [82.0, 82.9, 83.8, 84.5].forEach((t) => note('bass', t, 0.4, 38, 60));
note('timp', 85.2, 2, 33, 70); chords('slow', 60, [[85.2, 'Am', 1.4]]); line('piano', 56, [[85.2, 33, 2], [85.2, 45, 2]]);
swell('trem', [[82, 45], [85.1, 118], [85.3, 40]]);
// 86.6–92.4 What did she hide?
const night = [[86.7, 'Am9', 1.9], [88.6, 'Fmaj', 1.9], [90.5, 'E', 1.9]];
chords('trem', 40, night, {top: false}); broken('harp', 50, night, 0.317, [1, 2, 3, 2]); broken('piano', 42, night, 0.95, [0, 4]);
swell('trem', [[86.6, 50], [90, 80], [92.4, 110], [92.45, 40]]);
// 92.4–95.4 Until part two
chords('strings', 54, [[92.4, 'Am', 2.7]]); line('piano', 54, [[92.45, 45, 2.8], [92.85, 57, 2.4], [93.25, 64, 2.2], [93.65, 69, 2], [94.05, 76, 1.8]]);
swell('strings', [[92.3, 95], [94.3, 100], [95.3, 15]]);

// Sound design
bed(0, 4.35, 0.5, wind(0.1, 0.03)); bed(30.5, 39.9, 0.8, wind(0.08, 0.025));                      // open desert
bed(4.1, 13.4, 0.8, crickets(0.012)); bed(44, 49, 0.6, crickets(0.007)); bed(53.6, 61, 0.6, crickets(0.007)); bed(68, 82, 0.8, crickets(0.007)); bed(81.8, 86.4, 0.4, crickets(0.014)); bed(86.6, 89.2, 0.3, crickets(0.009)); // village evening
bed(17.95, 20.3, 0.7, wind(0.28, 0.02));                                                              // jet
bed(89.1, 92.4, 0.5, wind(0.05, 0.05));
[54.6, 55.5, 56.4, 84.0, 84.6].forEach((t) => heart(t, 0.16));
STEPS.forEach((c) => put(path.join(ROOT, 'public/audio/step.wav'), c.t, c.t > 81 && c.t < 86 ? 0.07 : 0.05));
[4.0, 39.7, 89.0].forEach((t) => put(path.join(ROOT, 'public/audio/whoosh.wav'), t, 0.05));
put(fx('creak'), 9.35, 0.07, 0.3); put(fx('creak'), 53.75, 0.05, -0.4);
put(fx('crack'), 28.35, 0.12); put(fx('crack'), 63.45, 0.05);
[47.3, 48.3, 60.1, 60.6].forEach((t) => put(fx('tick'), t, 0.05, 0.2));
[83.95, 84.3, 84.65].forEach((t) => put(fx('knock'), t, 0.14, 0.3));
put(fx('siren'), 89.2, 0.018, 0.4); put(fx('tick'), 93.3, 0.07); put(fx('pop'), 94.1, 0.07);
finish();
