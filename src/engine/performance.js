// Libraries of reusable acting: expressions, arm poses, mouth shapes.
import ep01 from '../episodes/ep01/captions.json';
import ep02 from '../episodes/ep02/captions.json';
import ep03 from '../episodes/ep03/captions.json';
import s2ep01 from '../episodes/s2ep01/captions.json';
import s2ep02 from '../episodes/s2ep02/captions.json';
import s2ep03 from '../episodes/s2ep03/captions.json';
import s3ep01 from '../episodes/s3ep01/captions.json';
import s3ep02 from '../episodes/s3ep02/captions.json';
import s3ep03 from '../episodes/s3ep03/captions.json';
import s3ep04 from '../episodes/s3ep04/captions.json';
import s4ep01 from '../episodes/s4ep01/captions.json';
import voice from '../generated/voice.json';
import {LINES, VIDEO} from '../story/demo.js';
import {clamp, lerp, rng} from './math.js';

// brow: raise(+up) / tilt(+angry, -worried); eye: openness; cheek: lower lid push;
// smile: mouth corners; gape: resting mouth opening; wide: mouth width.
// wet: tears.
const face = (brow, tilt, eye, cheek, smile, gape, wide, wet = 0) => ({brow, tilt, eye, cheek, smile, gape, wide, wet});
export const EMOTIONS = {
  neutral: face(0, 0, 0.92, 0, 0.1, 0, 1),
  waiting: face(-1, -4, 0.72, 0.1, -0.25, 0, 0.95),
  suspicious: face(-3, 9, 0.62, 0.35, -0.3, 0, 0.9),
  angry: face(-5, 15, 0.98, 0.25, -0.6, 0.1, 1),
  hurt: face(3, -12, 0.85, 0.15, -0.55, 0, 0.9, 0.5),
  crying: face(4, -16, 0.6, 0.45, -0.8, 0.15, 0.95, 1),
  bitter: face(-1, 5, 0.66, 0.3, 0.45, 0, 0.9, 0.7),
  shocked: face(9, -5, 1.28, 0, -0.2, 0.55, 0.7),
  guilty: face(2, -11, 0.55, 0.05, -0.4, 0, 0.88),
  casual: face(2, 0, 0.86, 0.1, 0.5, 0, 1),
  pleading: face(6, -15, 1.02, 0.1, -0.45, 0.1, 0.92, 0.35),
  broken: face(1, -14, 0.02, 0.05, -0.7, 0, 0.9, 1),
  warm: face(3, -3, 0.85, 0.35, 0.9, 0, 1.05),
  asleep: face(0, -2, 0.02, 0, 0.05, 0, 1),
  laugh: face(5, -2, 0.12, 0.9, 1, 0.6, 1.1),
};

// sh: shoulder angle, el: elbow bend, wr: wrist (degrees, 0 = arm hanging, + = forward/up).
// swing: how much of the walk/run arm swing to keep. shake: [degrees, Hz] on the elbow.
const arm = (sh, el, wr = 0, hand = 'relax', shake = [0, 0], swing = 0) => ({sh, el, wr, hand, shake, swing});
export const ARMS = {
  relax: arm(-3, 11, 0, 'relax', [0, 0], 1),
  bag: arm(-6, 8, 0, 'fist', [0, 0], 0.35),
  pocket: arm(-16, 34, 0, 'pocket'),
  crossed: arm(12, 92, 4, 'relax', [1, 0.6]),
  hold: arm(20, 118, 0, 'fist', [1, 0.5]),
  showPhone: arm(66, 40, 0, 'fist', [1.5, 1.3]),
  shrug: arm(20, 78, 30, 'open', [3, 1.1]),
  explain: arm(34, 66, 18, 'open', [6, 1.3]),
  plead: arm(52, 44, 10, 'open', [4, 1.7]),
  accuse: arm(84, 8, 0, 'point', [3, 2.1]),
  stop: arm(76, 18, 72, 'open', [2, 1.4]),
  call: arm(112, 24, 0, 'open', [7, 2]),
  neck: arm(120, 118, 0, 'relax', [2, 0.7]),
  hairHold: arm(124, 117, 0, 'open', [2, 1.2]),
  heart: arm(16, 128, 0, 'relax', [1.5, 0.8]),
  wipeTear: arm(38, 142, 8, 'relax', [2, 1.4]),
  behind: arm(-44, 46, 0, 'fist'),
  carry: arm(30, 62, 0, 'fist'),
  wipeBrow: arm(96, 122, 0, 'relax', [5, 1.6]),
  slump: arm(4, 6, 0, 'relax', [1, 0.4]),
};

// Mouth shapes: w half-width, h opening, teeth/tongue visibility, round = pursed lips.
const VISEMES = {
  X: {w: 19, h: 0, teeth: 0, tongue: 0, round: 0},
  M: {w: 18, h: 0, teeth: 0, tongue: 0, round: 0},
  A: {w: 22, h: 30, teeth: 1, tongue: 1, round: 0},
  E: {w: 25, h: 18, teeth: 1, tongue: 0.7, round: 0},
  I: {w: 27, h: 11, teeth: 1, tongue: 0.2, round: 0},
  O: {w: 15, h: 23, teeth: 0.2, tongue: 0.5, round: 1},
  U: {w: 10, h: 13, teeth: 0, tongue: 0, round: 1},
  L: {w: 21, h: 14, teeth: 0.9, tongue: 1, round: 0},
  S: {w: 23, h: 8, teeth: 1, tongue: 0, round: 0},
  K: {w: 20, h: 14, teeth: 0.6, tongue: 0.4, round: 0},
};

const shapeAt = (track, f) => {
  const [v, o] = track[f] ?? ['X', 0];
  return {...VISEMES[v], h: VISEMES[v].h * lerp(0.35, 1, o), on: track[f] ? 1 : 0};
};

// Every spoken line of every film: {who, at, duration, mouth}. Character names are unique across films.
const SPOKEN = [
  ...LINES.map((l) => ({who: l.who, at: l.at, ...voice[l.id]})),
  ...[...ep01.lines, ...ep02.lines, ...ep03.lines, ...s2ep01.lines, ...s2ep02.lines, ...s2ep03.lines, ...s3ep01.lines, ...s3ep02.lines, ...s3ep03.lines, ...s3ep04.lines, ...s4ep01.lines].filter((l) => l.who).map((l) => ({who: l.who, at: l.start, duration: l.end - l.start, mouth: l.mouth})),
];

/** Mouth of a character at absolute time t, or null when silent. */
export const speech = (who, t) => {
  for (const v of SPOKEN) {
    if (v.who !== who || t < v.at - 0.08 || t > v.at + v.duration + 0.12) continue;
    const f = Math.floor((t - v.at) * VIDEO.fps + 1e-6);
    // Light smoothing (co-articulation) with half a frame of anticipation; lip closures stay crisp.
    const [a, b, c] = [shapeAt(v.mouth, f - 1), shapeAt(v.mouth, f), shapeAt(v.mouth, f + 1)];
    const crisp = v.mouth[f]?.[0] === 'M';
    const out = {};
    for (const k of Object.keys(b)) out[k] = crisp ? b[k] : a[k] * 0.22 + b[k] * 0.5 + c[k] * 0.28;
    out.energy = v.mouth[f]?.[1] ?? 0;
    return out;
  }
  return null;
};

/** 0 = open, 1 = closed. Irregular but repeatable per character, with double blinks. */
export const blink = (seed, t) => {
  const r = rng(seed);
  let at = 0.7 + r() * 1.5;
  while (at < t + 0.3) {
    const d = t - at;
    if (d >= 0 && d < 0.2) return d < 0.07 ? d / 0.07 : clamp(1 - (d - 0.1) / 0.1);
    at += r() < 0.15 ? 0.34 : 2 + r() * 2.6;
  }
  return 0;
};
