// Cinematic score, sound design and final mix → public/s2ep01/master.flac   (npm run mix:s2ep01)
import path from 'node:path';
import {ROOT} from '../../../scripts/lib.mjs';
import {studio} from '../../../scripts/studio.mjs';
import {EPISODE} from './episode.js';

const {note, swell, chords, broken, line, put, bed, wind, crickets, heart, fx, finish, STEPS} = await studio('s2ep01', EPISODE.duration, {music: 1.8});
const pulse = (from, to, step, midi, vel) => { for (let t = from; t < to; t += step) note('bass', t, step * 0.55, midi, vel); };

// 0–5 Grief, then the phone lights up
note('pad', 0.05, 2.7, 45, 54); note('pad', 0.05, 2.7, 52, 48); line('piano', 50, [[0.1, 76, 0.9], [0.9, 72, 0.9], [1.7, 71, 1.0]]);
note('timp', 2.7, 1.6, 33, 62); chords('trem', 44, [[2.75, 'Am', 2.2]]); swell('trem', [[2.7, 45], [4.9, 105]]);
// 5–13 Ten o'clock, his name, the lost phone
pulse(4.95, 8.8, 0.62, 33, 52); chords('trem', 42, [[4.95, 'Dm9', 2.0], [6.95, 'E', 2.0]]); swell('trem', [[5.0, 50], [7.9, 118], [8.9, 50]]); note('timp', 8.02, 2.0, 40, 72);
chords('slow', 50, [[9.1, 'Am9', 1.7], [10.8, 'Fmaj', 1.3], [12.1, 'E', 1.3]]); line('cello', 68, [[9.2, 64, 1.5], [10.85, 60, 1.2], [12.1, 59, 1.2]]);
// 13–26 The voice at the other end; "who?"; the line dies
note('pad', 13.4, 3.0, 45, 54); note('pad', 13.4, 3.0, 57, 46); line('piano', 44, [[14.6, 76, 1.4], [15.5, 75, 1.0]]);
const girl = [[16.3, 'Am9', 1.7], [18.0, 'Dm9', 1.6], [19.6, 'Fmaj', 1.7]];
chords('slow', 44, girl, {top: false}); broken('harp', 38, girl, 0.45, [1, 2, 3, 2]); line('flute', 46, [[16.4, 76, 1.3], [18.0, 74, 1.4], [19.6, 72, 1.5]]);
note('timp', 21.35, 1.6, 33, 70); chords('trem', 48, [[21.3, 'Bdim', 1.8], [23.15, 'E', 1.9]]); pulse(21.4, 25.0, 0.5, 40, 56); swell('trem', [[21.2, 60], [23.1, 112], [25.1, 95], [25.3, 25]]);
note('bass', 25.2, 1.5, 33, 58);
// 27–31 The night
const night = [[26.8, 'Am', 2.3], [29.1, 'Fmaj', 2.2]];
chords('strings', 42, night, {top: false}); broken('piano', 44, night, 0.57, [0, 3, 2, 4]); line('cello', 66, [[27.0, 57, 1.1], [28.1, 60, 1.0], [29.2, 65, 1.0], [30.2, 64, 1.0]]);
// 31–43 Warm memories with a crack in them
const past = [[31.4, 'C', 2.2], [33.6, 'Am9', 2.2], [35.9, 'Dm9', 1.5], [37.4, 'E', 1.4], [38.8, 'C', 1.9], [40.7, 'Fmaj', 1.1], [41.8, 'E', 1.1]];
chords('slow', 42, past, {top: false}); broken('harp', 40, past, 0.38, [1, 2, 3, 4]); line('flute', 48, [[31.6, 76, 1.0], [32.6, 79, 0.9], [33.7, 76, 1.6], [38.9, 79, 0.9], [39.8, 76, 0.8]]); line('piano', 48, [[36.0, 74, 1.2], [37.4, 71, 1.2], [41.8, 71, 1.0]]);
// 43–51 Another family?  The hurt theme
chords('strings', 48, [[42.95, 'Am', 1.6]]); note('timp', 44.65, 1.9, 33, 76); chords('trem', 46, [[44.6, 'Bdim', 2.0]]); swell('trem', [[44.5, 90], [46.5, 60]]);
const hurt = [[46.7, 'Am', 1.4], [48.1, 'Fmaj', 1.3], [49.4, 'E', 1.4]];
chords('slow', 56, hurt); broken('piano', 46, hurt, 0.35, [0, 2, 3, 4]); line('cello', 74, [[46.8, 69, 1.2], [48.1, 65, 1.1], [49.4, 64, 1.3]]); swell('slow', [[46.5, 70], [49.6, 116], [50.8, 60]]);
// 51–62 Morning, the lane, the shirt
broken('harp', 40, [[50.9, 'Am9', 2.0]], 0.5, [1, 2, 3, 4]); pulse(51.0, 57.4, 0.5, 45, 50); chords('strings', 44, [[50.9, 'Am9', 2.2], [53.1, 'Dm9', 1.6], [54.7, 'E', 1.6]]); swell('strings', [[50.8, 55], [55.9, 110], [56.5, 60]]);
note('pad', 56.3, 1.6, 40, 54); note('timp', 57.75, 1.8, 33, 72); chords('slow', 52, [[57.75, 'Am', 2.1]]); chords('slow', 48, [[59.9, 'Fmaj', 1.3], [61.2, 'C', 1.2]]); broken('harp', 42, [[59.9, 'Fmaj', 1.3], [61.2, 'C', 1.1]], 0.3, [2, 3, 4]);
// 62–67.5 Rage, the door
chords('trem', 50, [[62.4, 'Dm9', 1.8], [64.2, 'E', 2.3]]); pulse(62.4, 66.4, 0.36, 38, 60); swell('trem', [[62.3, 60], [66.5, 124], [66.7, 25]]); note('timp', 66.6, 2.2, 33, 80);
// 67.5–72 The voice in the dark: almost nothing
note('pad', 67.6, 4.3, 45, 50); note('pad', 67.6, 4.3, 46, 34); line('piano', 40, [[68.0, 76, 1.5], [69.6, 75, 1.4]]);
// 72–77.6 She knows
note('timp', 72.2, 1.4, 33, 66); chords('slow', 54, [[72.2, 'Am', 1.5], [73.7, 'Dm', 1.3], [75.0, 'E', 1.3]]); line('cello', 74, [[72.3, 64, 1.3], [73.7, 65, 1.2], [75.0, 68, 1.2]]); swell('slow', [[72, 70], [76.2, 120]]); note('timp', 76.4, 2.0, 33, 80); chords('strings', 54, [[76.4, 'Fmaj', 1.3]]);
// 77.6–89.6 The question
const ask = [[77.8, 'Am9', 2.2], [80.0, 'Dm9', 1.5], [81.5, 'E', 1.4], [83.0, 'Am', 1.8], [84.8, 'Fmaj', 1.7], [86.5, 'E', 1.6]];
pulse(77.8, 80.0, 0.5, 33, 54); chords('slow', 46, ask); broken('piano', 46, ask, 0.42, [0, 2, 3, 4]); chords('strings', 50, [[88.1, 'Am', 1.4]]); note('timp', 88.55, 1.0, 33, 58); swell('strings', [[88.0, 95], [89.5, 12]]);

// Sound design: sparse, always under the voice
bed(0, 4.9, 0.5, crickets(0.007)); bed(13.4, 21.2, 0.5, crickets(0.006)); bed(26.8, 31.3, 0.6, crickets(0.008));
bed(10.75, 13.3, 0.4, () => { const n = (Math.random() * 2 - 1) * 0.02; return [n, n * 0.8]; });                    // rain on the road
bed(53.1, 59.8, 0.6, wind(0.07, 0.02)); bed(67.0, 72.0, 0.5, wind(0.06, 0.02));
const tone = (at, hz, len, g) => bed(at, at + len, 0.02, (t) => { const v = Math.sin(2 * Math.PI * hz * t) * g * Math.exp((-(t - at) / len) * 3); return [v, v]; });
[2.72, 5.0, 7.0, 8.4].forEach((t) => put(path.join(ROOT, 'public/audio/buzz.wav'), t, 0.06));
[25.2, 25.6, 26.0].forEach((t) => tone(t, 480, 0.24, 0.04));                                                         // engaged tone
[5.4, 6.0, 6.6, 27.2, 27.9, 28.6].forEach((t) => put(fx('tick'), t, 0.05));
[9.3, 10.1, 21.6, 22.9, 49.8, 71.6, 77.0].forEach((t) => heart(t, 0.13));
STEPS.forEach((c) => put(path.join(ROOT, 'public/audio/step.wav'), c.t, 0.05));
[38.7, 50.8].forEach((t) => put(path.join(ROOT, 'public/audio/whoosh.wav'), t, 0.04));
[29.4, 29.95, 30.5, 34.6, 37.75, 80.05, 85.1].forEach((t) => put(fx('pop'), t, 0.045));
[39.3, 40.1].forEach((t) => put(fx('tick'), t, 0.07)); put(fx('crack'), 44.6, 0.1); put(fx('creak'), 56.5, 0.04); put(fx('knock'), 66.58, 0.2); put(fx('creak'), 66.8, 0.04); tone(86.1, 1047, 0.3, 0.04);
finish();
