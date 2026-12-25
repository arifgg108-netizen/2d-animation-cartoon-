// public/voice/*.wav + the script text → src/generated/voice.json (duration + mouth track per line).
//
//  1. The Bengali text becomes a sequence of visemes (mouth shapes).
//  2. Each viseme gets a time. With the speech recogniser installed, its token
//     timestamps anchor the text to the audio; without it, visemes are spread
//     over the voiced parts of the clip.
//  3. Loudness scales how far the mouth opens, so silence always closes it.
//
// Works on TTS output and on your own recordings alike (16-bit PCM WAV).
import fs from 'node:fs';
import path from 'node:path';
import {LINES, VIDEO} from '../src/story/demo.js';
import {ASR_MODEL, readWav, resample, ROOT, VOICE_DIR} from './lib.mjs';

const FPS = VIDEO.fps;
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

/** Splits nuktas off (ড় → ড + ়) but keeps the two-part vowels ো ৌ whole. */
const letters = (text) => [...text.normalize('NFD').replace(/ে\u09be/g, '\u09cb').replace(/ে\u09d7/g, '\u09cc')];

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

let recognizer = null;
if (fs.existsSync(ASR_MODEL.dir)) {
  const {default: sherpa} = await import('sherpa-onnx-node');
  recognizer = new sherpa.OfflineRecognizer({
    featConfig: {sampleRate: 16000, featureDim: 80},
    modelConfig: {
      omnilingual: {model: path.join(ASR_MODEL.dir, 'model.int8.onnx')},
      tokens: path.join(ASR_MODEL.dir, 'tokens.txt'), numThreads: 4, provider: 'cpu',
    },
  });
}

/** The recogniser may answer in Devanagari; the two Unicode blocks run in parallel, 0x80 apart. */
const toBengali = (ch) => {
  const c = ch.codePointAt(0);
  return c >= 0x900 && c < 0x980 ? String.fromCodePoint(c + 0x80) : ch;
};
/** Letters that sound alike count as equal when aligning. */
const FOLD = {'\u09b5': 'ব', 'ঈ': 'ই', 'ী': 'ি', 'ঊ': 'উ', 'ূ': 'ু', 'ই': 'ি', 'উ': 'ু', 'আ': 'া', 'এ': 'ে', 'ও': 'ো', 'ণ': 'ন', 'ষ': 'স', 'শ': 'স', 'য': 'জ', 'ঢ': 'ড'};
const fold = (ch) => {
  let q = ch;
  for (let i = 0; i < 2 && FOLD[q]; i++) q = FOLD[q];
  return q;
};

const recognise = (samples, rate) => {
  const s = recognizer.createStream();
  s.acceptWaveform({samples: resample(samples, rate, 16000), sampleRate: 16000});
  recognizer.decode(s);
  const r = recognizer.getResult(s);
  const hyp = [];
  r.tokens.forEach((t, i) => {
    for (const ch of letters([...t].map(toBengali).join(''))) if (ch.trim()) hyp.push({ch: fold(ch), t: r.timestamps[i]});
  });
  return {hyp, text: [...r.text.normalize('NFD')].map(toBengali).join('').normalize('NFC')};
};

/** Edit-distance alignment: returns [[char index, time]] for matching letters. */
const align = (chars, hyp) => {
  const ref = chars.map((ch, c) => ({ch: fold(ch), c})).filter((r) => /[\u0980-\u09ff]/.test(r.ch));
  const D = Array.from({length: ref.length + 1}, (_, i) => Array.from({length: hyp.length + 1}, (_, j) => (i ? (j ? 0 : i) : j)));
  const cost = (i, j) => (ref[i - 1].ch === hyp[j - 1].ch ? 0 : 1.2);
  for (let i = 1; i <= ref.length; i++) {
    for (let j = 1; j <= hyp.length; j++) D[i][j] = Math.min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + cost(i, j));
  }
  const pairs = [];
  let i = ref.length;
  let j = hyp.length;
  while (i && j) {
    if (Math.abs(D[i][j] - D[i - 1][j - 1] - cost(i, j)) < 1e-6) {
      if (cost(i, j) === 0) pairs.unshift([ref[i - 1].c, hyp[j - 1].t]);
      i--; j--;
    } else if (Math.abs(D[i][j] - D[i - 1][j] - 1) < 1e-6) i--;
    else j--;
  }
  return {pairs, coverage: pairs.length / ref.length};
};

const result = {};
for (const line of LINES) {
  const file = path.join(VOICE_DIR, `${line.id}.wav`);
  const {samples, sampleRate} = readWav(file);
  const duration = samples.length / sampleRate;
  const frames = Math.ceil(duration * FPS);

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

  const {chars, visemes} = toVisemes(line.text);
  let anchors = [];
  let note = 'spread over voiced audio';
  if (recognizer) {
    const {hyp, text} = recognise(samples, sampleRate);
    const a = align(chars, hyp);
    if (a.coverage > 0.4) anchors = a.pairs;
    note = `${Math.round(a.coverage * 100)}% letters anchored, heard "${text}"`;
  }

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
  result[line.id] = {duration: Number(duration.toFixed(3)), mouth: track};
  console.log(line.id, `${line.at.toFixed(1)}–${(line.at + duration).toFixed(2)}s`, note);
}

fs.writeFileSync(path.join(ROOT, 'src/generated/voice.json'), JSON.stringify(result));

let ok = true;
LINES.forEach((l, i) => {
  const end = l.at + result[l.id].duration;
  const next = LINES[i + 1]?.at ?? VIDEO.duration;
  if (end > next) {
    ok = false;
    console.warn(`⚠ ${l.id} ends at ${end.toFixed(2)}s but the next line/end is at ${next}s – adjust "at" in src/story/demo.js`);
  }
});
console.log(ok ? '✓ no overlapping lines' : '');
