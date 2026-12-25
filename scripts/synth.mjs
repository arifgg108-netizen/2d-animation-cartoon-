// A tiny software synthesiser: instruments return Float32Arrays, `mixer` places them in stereo.
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import {ROOT, writeWav} from './lib.mjs';

export const SR = 44100;
let seed = 7;
export const rand = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
export const hz = (m) => 440 * 2 ** ((m - 69) / 12);
export const piano = (m, len = 3) => {
  const f = hz(m);
  const parts = [1, 0.5, 0.26, 0.14, 0.09, 0.05].map((a, k) => ({a, w: 2 * Math.PI * f * (k + 1) * Math.sqrt(1 + 0.0004 * (k + 1) ** 2), d: 1.1 + k * 0.9 + (m - 50) * 0.02}));
  return Float32Array.from({length: Math.floor(SR * len)}, (_, i) => {
    const t = i / SR;
    let v = 0;
    for (const p of parts) v += p.a * Math.sin(p.w * t) * Math.exp(-t * p.d);
    return v * Math.min(1, t / 0.004) * Math.min(1, (len - t) / 0.2);
  });
};
export const strings = (m, len) => {
  const f = hz(m);
  let lp1 = 0;
  let lp2 = 0;
  return Float32Array.from({length: Math.floor(SR * len)}, (_, i) => {
    const t = i / SR;
    let v = 0;
    for (const d of [0.996, 1, 1.0045]) v += ((t * f * d * (1 + 0.0015 * Math.sin(t * 31))) % 1) * 2 - 1;
    lp1 += 0.075 * (v - lp1);
    lp2 += 0.075 * (lp1 - lp2);
    return lp2 * Math.min(1, t / 0.9) * Math.min(1, (len - t) / 0.7);
  });
};
export const flute = (m, len) => {
  const out = new Float32Array(Math.floor(SR * len));
  let ph = 0;
  let n = 0;
  for (let i = 0; i < out.length; i++) {
    const t = i / SR;
    const vib = 1 + 0.006 * Math.sin(2 * Math.PI * 5.2 * t) * Math.min(1, t / 0.35) - 0.025 * Math.exp(-t * 28);
    ph += (2 * Math.PI * hz(m) * vib) / SR;
    n = n * 0.85 + (rand() * 2 - 1) * 0.15;
    const env = Math.min(1, t / 0.06) * Math.min(1, (len - t) / 0.12);
    out[i] = env * (Math.sin(ph) + 0.28 * Math.sin(2 * ph) + 0.1 * Math.sin(3 * ph) + n * 0.22);
  }
  return out;
};
export const boom = () => {
  let ph = 0;
  return Float32Array.from({length: SR * 2}, (_, i) => {
    const t = i / SR;
    ph += (2 * Math.PI * (38 + 45 * Math.exp(-t * 9))) / SR;
    return Math.sin(ph) * Math.exp(-t * 2.6) * Math.min(1, t / 0.004);
  });
};

export const mixer = (duration) => {
  const L = new Float32Array(SR * duration);
  const R = new Float32Array(SR * duration);
  const put = (at, buf, gain, pan = 0) => {
    const s = Math.floor(at * SR);
    for (let i = 0; i < buf.length && s + i < L.length; i++) {
      L[s + i] += buf[i] * gain * Math.min(1, 1 - pan);
      R[s + i] += buf[i] * gain * Math.min(1, 1 + pan);
    }
  };
  /** Adds a small stereo room, normalises and writes an MP3. */
  const save = (mp3) => {
    // Small stereo room.
    for (const [ch, d] of [[L, [0.071, 0.113, 0.167]], [R, [0.079, 0.127, 0.181]]]) {
      const dry = ch.slice();
      d.forEach((s, k) => {
        const o = Math.floor(s * SR);
        for (let i = o; i < ch.length; i++) ch[i] += dry[i - o] * 0.2 * 0.75 ** k;
      });
    }
    let peak = 0;
    for (let i = 0; i < L.length; i++) peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
    const norm = (c) => c.map((v) => (v / peak) * 0.85);
    const wav = mp3.replace(/mp3$/, 'wav');
    writeWav(wav, [norm(L), norm(R)], SR);
    execFileSync('npx', ['remotion', 'ffmpeg', '-y', '-loglevel', 'error', '-i', wav, '-b:a', '192k', mp3], {cwd: ROOT, stdio: 'inherit'});
    fs.rmSync(wav);
  };
  return {L, R, put, save};
};
