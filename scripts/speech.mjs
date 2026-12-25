// Speech recognition and text-to-audio alignment, shared by lipsync.mjs and captions.mjs.
import fs from 'node:fs';
import path from 'node:path';
import {ASR_MODEL, resample} from './lib.mjs';

/** Splits nuktas off (ড় → ড + ়) but keeps the two-part vowels ো ৌ whole. */
export const letters = (text) => [...text.normalize('NFD').replace(/ে\u09be/g, '\u09cb').replace(/ে\u09d7/g, '\u09cc')];

export let recognizer = null;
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

export const recognise = (samples, rate) => {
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
export const align = (chars, hyp) => {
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

