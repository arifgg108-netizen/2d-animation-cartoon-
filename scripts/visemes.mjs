// Bengali text + audio → one mouth shape per video frame.
import {letters} from './speech.mjs';

const FPS = 30;
// Viseme names are drawn by src/engine/Mouth.jsx. weight = relative duration.
const VOWEL = {
  'অ': 'O', 'আ': 'A', 'ই': 'I', 'ঈ': 'I', 'উ': 'U', 'ঊ': 'U', 'ঋ': 'I', 'এ': 'E', 'ঐ': 'O', 'ও': 'O', 'ঔ': 'O',
  'া': 'A', 'ি': 'I', 'ী': 'I', 'ু': 'U', 'ূ': 'U', 'ৃ': 'I', 'ে': 'E', 'ৈ': 'O', 'ো': 'O', 'ৌ': 'O',
};
const CONS = {};
for (const c of 'পফবভম') CONS[c] = 'M';
for (const c of 'তথদধনটঠডঢণলর') CONS[c] = 'L';
for (const c of 'চছজঝযশষস') CONS[c] = 'S';
for (const c of 'কখগঘঙহঞ') CONS[c] = 'K';
const VIRAMA = '্';
const NUKTA = '়';

const toVisemes = (text) => {
  const chars = letters(text);
  const out = []; // {v, w, c} c = index in chars, used for anchoring
  chars.forEach((ch, c) => {
    if (VOWEL[ch]) out.push({v: VOWEL[ch], w: ch === 'া' || ch === 'আ' ? 1.5 : 1.2, c});
    else if (CONS[ch]) {
      out.push({v: CONS[ch], w: 0.8, c});
      let n = c + 1;
      while (chars[n] === NUKTA) n++;
      // A bare consonant carries the inherent vowel, except at the end of a word.
      if (CONS[chars[n]]) out.push({v: 'O', w: 0.8, c});
    } else if (/[\s,!?।]/.test(ch) && out.length && out.at(-1).v !== 'X') {
      if (/[,!?।]/.test(ch)) out.push({v: 'X', w: 1.2, c});
    }
  });
  return {chars, visemes: out};
};

/** anchors: [[index in letters(text), seconds]]: known letter times; the rest is interpolated. */
export const mouthTrack = (samples, sampleRate, text, anchors) => {
  const frames = Math.ceil((samples.length / sampleRate) * FPS);
  // Loudness per video frame, normalised.
  const hop = sampleRate / FPS;
  const loud = Array.from({length: frames}, (_, f) => {
    let e = 0;
    const a = Math.floor(f * hop);
    const b = Math.min(samples.length, Math.floor(a + hop));
    for (let i = a; i < b; i++) e += samples[i] ** 2;
    return Math.sqrt(e / Math.max(1, b - a));
  });
  const ref = [...loud].sort((a, b) => a - b)[Math.floor(frames * 0.9)] || 1;
  const open = loud.map((e) => Math.min(1, Math.max(0, e / ref - 0.06) ** 0.6));
  const voiced = open.map((o) => (o > 0.2 ? 1 : 0.04));

  const {visemes} = toVisemes(text);
  // Cumulative voiced time lets us place un-anchored visemes away from pauses.
  const cum = [0];
  voiced.forEach((v) => cum.push(cum.at(-1) + v));
  const toV = (t) => {
    const f = Math.min(frames, Math.max(0, t * FPS));
    const k = Math.min(frames - 1, Math.floor(f));
    return cum[k] + (cum[k + 1] - cum[k]) * (f - k);
  };
  const fromV = (v) => {
    let k = cum.findIndex((c) => c > v);
    if (k < 1) k = v <= 0 ? 1 : frames;
    return (k - 1 + (v - cum[k - 1]) / (cum[k] - cum[k - 1])) / FPS;
  };
  // Knots: (position in viseme-weight space → position in voiced time).
  const pos = [0];
  visemes.forEach((q) => pos.push(pos.at(-1) + q.w));
  const knots = [[0, 0]];
  for (const [c, t] of anchors) {
    const k = visemes.findIndex((q) => q.c === c);
    if (k < 0) continue;
    const p = [pos[k], toV(t)];
    const last = knots.at(-1);
    if (p[0] > last[0] && p[1] > last[1] + 0.3 * (p[0] - last[0]) && p[1] < cum.at(-1)) knots.push(p);
  }
  knots.push([pos.at(-1), cum.at(-1)]);
  const place = (p) => {
    let k = 1;
    while (k < knots.length - 1 && knots[k][0] < p) k++;
    const [a, b] = [knots[k - 1], knots[k]];
    return fromV(a[1] + ((b[1] - a[1]) * (p - a[0])) / (b[0] - a[0] || 1));
  };
  const starts = visemes.map((_, k) => place(pos[k]));

  // One [viseme, openness] per video frame. Lip closures (M) are always kept visible.
  const track = open.map((o, f) => {
    const t = (f + 0.5) / FPS;
    let k = 0;
    while (k < starts.length - 1 && starts[k + 1] <= t) k++;
    const m = starts.findIndex((s, q) => visemes[q].v === 'M' && Math.floor(s * FPS) === f);
    const v = m >= 0 ? 'M' : o < 0.12 ? 'X' : visemes[k].v;
    return [v, Number(o.toFixed(2))];
  });
  return track;
};
