import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const VOICE_DIR = path.join(ROOT, 'public/voice');
const RELEASE = 'https://github.com/k2-fsa/sherpa-onnx/releases/download';
export const TTS_MODELS = {
  female: {dir: path.join(ROOT, 'models/vits-coqui-bn-custom_female'), url: `${RELEASE}/tts-models/vits-coqui-bn-custom_female.tar.bz2`, file: 'model.onnx'},
  male: {dir: path.join(ROOT, 'models/vits-mimic3-bn-multi_low'), url: `${RELEASE}/tts-models/vits-mimic3-bn-multi_low.tar.bz2`, file: 'bn-multi_low.onnx', data: 'espeak-ng-data'},
};
export const ASR_MODEL = {
  dir: path.join(ROOT, 'models/sherpa-onnx-omnilingual-asr-1600-languages-300M-ctc-int8-2025-11-12'),
  url: `${RELEASE}/asr-models/sherpa-onnx-omnilingual-asr-1600-languages-300M-ctc-int8-2025-11-12.tar.bz2`,
};

/** Reads 16-bit PCM WAV (any rate, any channel count) as mono floats. */
export const readWav = (file) => {
  const b = fs.readFileSync(file);
  let at = 12;
  let fmt = null;
  while (at + 8 <= b.length) {
    const id = b.toString('latin1', at, at + 4);
    const size = b.readUInt32LE(at + 4);
    if (id === 'fmt ') fmt = {channels: b.readUInt16LE(at + 10), rate: b.readUInt32LE(at + 12), bits: b.readUInt16LE(at + 22)};
    if (id === 'data') {
      if (!fmt || fmt.bits !== 16) throw new Error(`${file}: please export as 16-bit PCM WAV`);
      const n = Math.floor(Math.min(size, b.length - at - 8) / 2 / fmt.channels);
      const samples = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        for (let c = 0; c < fmt.channels; c++) samples[i] += b.readInt16LE(at + 8 + (i * fmt.channels + c) * 2) / 32768 / fmt.channels;
      }
      return {samples, sampleRate: fmt.rate};
    }
    at += 8 + size + (size % 2);
  }
  throw new Error(`${file}: not a WAV file`);
};

/** Writes 16-bit PCM WAV. `channels` is an array of Float32Arrays. */
export const writeWav = (file, channels, rate) => {
  const n = channels[0].length;
  const c = channels.length;
  const b = Buffer.alloc(44 + n * c * 2);
  b.write('RIFF', 0); b.writeUInt32LE(36 + n * c * 2, 4); b.write('WAVEfmt ', 8);
  b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(c, 22);
  b.writeUInt32LE(rate, 24); b.writeUInt32LE(rate * c * 2, 28);
  b.writeUInt16LE(c * 2, 32); b.writeUInt16LE(16, 34);
  b.write('data', 36); b.writeUInt32LE(n * c * 2, 40);
  for (let i = 0; i < n; i++) {
    for (let k = 0; k < c; k++) {
      b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, channels[k][i])) * 32767), 44 + (i * c + k) * 2);
    }
  }
  fs.writeFileSync(file, b);
};

export const resample = (x, from, to) => {
  const out = new Float32Array(Math.floor((x.length * to) / from));
  for (let i = 0; i < out.length; i++) {
    const p = (i * from) / to;
    const k = Math.floor(p);
    out[i] = x[k] + ((x[k + 1] ?? 0) - x[k]) * (p - k);
  }
  return out;
};
