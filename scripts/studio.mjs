// Scoring and mixing desk shared by the episodes: sampled instruments, sound design beds, final mix.
//   const s = await studio('ep01', 95.4); s.line('cello', …); s.put(…); s.finish();
// Needs ffmpeg, FluidSynth and the free MuseScore General soundfont
// (Debian/Ubuntu: apt install ffmpeg fluidsynth musescore-general-soundfont).
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {readWav, ROOT, writeWav} from './lib.mjs';

const SOUNDFONT = process.env.SOUNDFONT ?? '/usr/share/sounds/sf3/MuseScore_General_Full.sf3';
const SR = 48000;

export const studio = async (id, DUR, {music = 1} = {}) => {
  const PUB = path.join(ROOT, 'public', id);
  const TMP = path.join(ROOT, 'out/mix', id);
  fs.mkdirSync(TMP, {recursive: true});
  const ff = (...args) => execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...args], {stdio: ['ignore', 'inherit', 'inherit']});

  // ── Score ────────────────────────────────────────────────────────────────────
  // channel: [General MIDI program, volume, pan, reverb]
  const INST = {piano: [0, 88, 58, 70], strings: [48, 80, 64, 90], slow: [49, 78, 64, 95], cello: [42, 86, 74, 85], bass: [43, 92, 60, 60], trem: [44, 96, 60, 85], harp: [46, 74, 44, 85], flute: [73, 64, 52, 95], pad: [89, 104, 64, 90], timp: [47, 62, 64, 80]};
  const names = Object.keys(INST);
  const channel = (n) => { const i = names.indexOf(n); return i < 9 ? i : i + 1; }; // channel 9 is the drum kit
  const events = []; // [ms, bytes]
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const ms = (s) => Math.max(0, Math.round(s * 1000));
  names.forEach((n) => { const c = channel(n); const [prog, vol, pan, rev] = INST[n]; events.push([0, [0xc0 | c, prog]], [0, [0xb0 | c, 7, vol]], [0, [0xb0 | c, 10, pan]], [0, [0xb0 | c, 91, rev]], [0, [0xb0 | c, 11, 100]]); });
  const note = (inst, t, len, midi, vel) => {
    const c = channel(inst);
    const at = ms(t + (inst === 'piano' || inst === 'harp' ? (rnd() - 0.5) * 0.024 : 0));
    events.push([at, [0x90 | c, midi, Math.round(Math.min(110, vel * (0.93 + rnd() * 0.14)))]], [at + ms(len), [0x80 | c, midi, 0]]);
  };
  /** Expression curve on a whole section: [[seconds, 0..127], …]. */
  const swell = (inst, keys) => {
    const c = channel(inst);
    for (let i = 0; i < keys.length - 1; i++) {
      const [[t0, a], [t1, b]] = [keys[i], keys[i + 1]];
      for (let t = t0; t < t1; t += 0.06) events.push([ms(t), [0xb0 | c, 11, Math.round(a + ((b - a) * (t - t0)) / (t1 - t0))]]);
    }
  };
  // Chords, voiced close so that lines move by step: [bass, tones…]
  const C = {Am: [45, 57, 60, 64, 69], Am9: [45, 59, 60, 64, 67], F: [41, 57, 60, 65, 69], Fmaj: [41, 57, 60, 64, 65], C: [48, 55, 60, 64, 67], G: [43, 55, 59, 62, 67], Gb: [47, 55, 59, 62, 67], Dm: [38, 57, 62, 65, 69], Dm9: [38, 57, 60, 64, 65], E: [40, 56, 59, 64, 68], Esus: [40, 57, 59, 64, 69], Bdim: [47, 56, 59, 62, 65]};
  const chords = (inst, vel, list, {low = true, top = true} = {}) => list.forEach(([t, name, len]) => { const [b, ...tones] = C[name]; (top ? tones : tones.slice(0, 3)).forEach((m) => note(inst, t, len + 0.25, m, vel)); if (low) note('bass', t, len + 0.1, b, vel + 6); });
  /** Broken chords under the narration. */
  const broken = (inst, vel, list, step, pattern) => list.forEach(([t, name, len]) => { const c = C[name]; for (let k = 0; k * step < len - 0.05; k++) note(inst, t + k * step, step * 2.6, pattern[k % pattern.length] === 0 ? c[0] : c[pattern[k % pattern.length]], vel - (k % 2) * 6); });
  const line = (inst, vel, notes) => notes.forEach(([t, m, len]) => note(inst, t, len, m, vel));

  // ── Sound design ─────────────────────────────────────────────────────────────
  const L = new Float32Array(SR * DUR);
  const R = new Float32Array(SR * DUR);
  const put = (file, at, gain, pan = 0) => {
    const {samples, sampleRate} = readWav(file);
    const o = Math.round(at * SR);
    for (let i = 0; i < (samples.length * SR) / sampleRate - 1; i++) {
      const p = (i * sampleRate) / SR; const k = Math.floor(p);
      const v = (samples[k] + ((samples[k + 1] ?? 0) - samples[k]) * (p - k)) * gain;
      if (o + i >= 0 && o + i < L.length) { L[o + i] += v * (1 - Math.max(0, pan)); R[o + i] += v * (1 + Math.min(0, pan)); }
    }
  };
  /** Continuous bed made by fn(t) → [left, right], faded in and out. */
  const bed = (from, to, fade, fn) => { for (let i = Math.round(from * SR); i < Math.min(L.length, to * SR); i++) { const t = i / SR; const g = Math.min(1, (t - from) / fade, (to - t) / fade); const [l, r] = fn(t); L[i] += l * g; R[i] += r * g; } };
  const wind = (gain, colour) => { let a = 0; let b = 0; return (t) => { const k = colour * (1 + 0.5 * Math.sin(t * 0.9) + 0.3 * Math.sin(t * 2.3)); a += k * (rnd() * 2 - 1 - a); b += k * (rnd() * 2 - 1 - b); const g = gain * (0.7 + 0.3 * Math.sin(t * 0.7)); return [a * g, b * g]; }; };
  const crickets = (gain) => (t) => { const chirp = (f, rate, ph) => { const u = (t * rate + ph) % 1; return u < 0.32 ? Math.sin(2 * Math.PI * f * t) * Math.sin((Math.PI * u) / 0.32) * (0.5 + 0.5 * Math.sin(2 * Math.PI * 42 * t)) : 0; }; return [gain * chirp(4300, 1.9, 0), gain * chirp(4750, 1.6, 0.4)]; };
  const heart = (t, g) => { for (const [d, k] of [[0, 1], [0.24, 0.65]]) { const o = Math.round((t + d) * SR); for (let i = 0; i < SR * 0.3; i++) { const u = i / SR; const v = Math.sin(2 * Math.PI * (52 - 40 * u) * u) * Math.exp(-u * 16) * Math.min(1, u / 0.006) * g * k; if (o + i < L.length) { L[o + i] += v; R[o + i] += v; } } } };
  const fx = (n) => [PUB, path.join(ROOT, 'public/ep01')].map((d) => path.join(d, `${n}.wav`)).find(fs.existsSync); // effects are shared
  const q = createRequire(path.join(ROOT, 'package.json'));
  const bundle = path.join(TMP, 'shots.mjs');
  q('esbuild').buildSync({entryPoints: [path.join(ROOT, `src/episodes/${id}/shots.jsx`)], bundle: true, format: 'esm', platform: 'node', outfile: bundle, jsx: 'automatic', packages: 'external', logLevel: 'error'});
  const {STEPS} = await import(bundle);
  const finish = () => {
    const vlq = (n) => { const b = [n & 127]; while ((n >>= 7)) b.unshift((n & 127) | 128); return b; };
    events.sort((a, b) => a[0] - b[0] || (a[1][0] & 0xf0) - (b[1][0] & 0xf0));
    let now = 0;
    const body = [0, 0xff, 0x51, 3, 0x07, 0xa1, 0x20]; // 500 ms per beat, 500 ticks per beat: 1 tick = 1 ms
    for (const [t, bytes] of events) { body.push(...vlq(t - now), ...bytes); now = t; }
    body.push(...vlq(500), 0xff, 0x2f, 0);
    const u32 = (n) => [n >>> 24, (n >> 16) & 255, (n >> 8) & 255, n & 255];
    const mid = path.join(TMP, 'score.mid');
    fs.writeFileSync(mid, Buffer.from([...Buffer.from('MThd'), ...u32(6), 0, 0, 0, 1, 500 >> 8, 500 & 255, ...Buffer.from('MTrk'), ...u32(body.length), ...body]));
    const scoreWav = path.join(TMP, 'score.wav');
    execFileSync('fluidsynth', ['-ni', '-q', '-g', '0.6', '-r', String(SR), '-o', 'synth.reverb.room-size=0.75', '-o', 'synth.reverb.level=0.8', '-o', 'synth.reverb.damp=0.35', '-o', 'synth.reverb.width=0.9', '-F', scoreWav, SOUNDFONT, mid], {stdio: ['ignore', 'ignore', 'inherit']});

    const fxWav = path.join(TMP, 'fx.wav');
    writeWav(fxWav, [L, R], SR);

    // ── Voice levelling ──────────────────────────────────────────────────────────
    // Every caption line is brought to the same speech level (at most ±6 dB), gliding between lines.
    const raw = readWav(path.join(PUB, 'voice.wav'));
    const {lines} = JSON.parse(fs.readFileSync(path.join(ROOT, `src/episodes/${id}/captions.json`)));
    const hop = Math.round(raw.sampleRate * 0.02);
    const speechLevel = (a, b) => { // average of the voiced 20 ms blocks only, in dB
      const e = [];
      for (let i = Math.floor(a * raw.sampleRate); i + hop < b * raw.sampleRate; i += hop) { let q = 0; for (let k = 0; k < hop; k++) q += raw.samples[i + k] ** 2; if (q / hop > 1.6e-4) e.push(q / hop); }
      return 10 * Math.log10(e.reduce((x, y) => x + y, 0) / Math.max(1, e.length) + 1e-9);
    };
    const levels = lines.map((l) => speechLevel(l.start, l.end));
    const target = [...levels].sort((x, y) => x - y)[levels.length >> 1];
    const gains = levels.map((v) => Math.max(-6, Math.min(6, target - v)));
    console.log(`voice: lines were ${Math.min(...levels).toFixed(1)} … ${Math.max(...levels).toFixed(1)} dB, now ${Math.min(...levels.map((v, i) => v + gains[i])).toFixed(1)} … ${Math.max(...levels.map((v, i) => v + gains[i])).toFixed(1)} dB`);
    const even = path.join(TMP, 'voice-even.wav');
    writeWav(even, [raw.samples.map((v, i) => {
      const t = i / raw.sampleRate;
      let k = lines.findLastIndex((l) => t >= l.start - 0.12); if (k < 0) k = 0;
      const u = k ? Math.min(1, Math.max(0, (t - lines[k].start + 0.12) / 0.12)) : 1;
      return v * 10 ** (((k ? gains[k - 1] : gains[0]) * (1 - u) + gains[k] * u) / 20);
    })], raw.sampleRate);

    // ── Mix ──────────────────────────────────────────────────────────────────────
    // Voice: rumble out, gentle levelling. Music: room made around the voice, and it dips while he speaks.
    const [voiceOut, bedOut] = ['voice.wav', 'bed.wav'].map((f) => path.join(TMP, f));
    const pad = `apad,atrim=0:${DUR}`;
    ff('-i', even, '-i', scoreWav, '-i', fxWav, '-filter_complex', [
      `[0:a]aresample=${SR},highpass=f=75,equalizer=f=3200:t=q:w=1.1:g=1.5,acompressor=threshold=0.09:ratio=2.5:attack=12:release=180:makeup=1.6,pan=stereo|c0=c0|c1=c0,${pad},asplit=3[v][k1][k2]`,
      `[1:a]highpass=f=38,equalizer=f=2300:t=q:w=0.8:g=-4,equalizer=f=280:t=q:w=1:g=-1.5,volume=${process.env.MUSIC ?? music},${pad}[m]`,
      '[m][k1]sidechaincompress=threshold=0.03:ratio=3:attack=90:release=900:knee=6[md]',
      `[2:a]lowpass=f=9000,aecho=0.9:0.5:43|71:0.16|0.1,${pad}[f]`,
      '[f][k2]sidechaincompress=threshold=0.03:ratio=2:attack=30:release=400[fd]',
      `[md][fd]amix=inputs=2:normalize=0,afade=t=in:d=0.3,afade=t=out:st=${DUR - 0.8}:d=0.8[b]`,
    ].join(';'), '-map', '[v]', '-c:a', 'pcm_s16le', voiceOut, '-map', '[b]', '-c:a', 'pcm_s16le', bedOut);

    // Two-pass loudness: one constant gain for the whole film, true peaks limited.
    const master = path.join(PUB, 'master.flac');
    const sum = '[0:a][1:a]amix=inputs=2:normalize=0';
    const probe = execFileSync('sh', ['-c', `ffmpeg -hide_banner -i '${voiceOut}' -i '${bedOut}' -filter_complex "${sum},ebur128=framelog=quiet" -f null - 2>&1`]).toString();
    const lufs = Number(probe.match(/I:\s+(-[\d.]+) LUFS/g).at(-1).match(/-[\d.]+/)[0]);
    ff('-i', voiceOut, '-i', bedOut, '-filter_complex', `${sum},volume=${(-14.3 - lufs).toFixed(2)}dB,aresample=192000,alimiter=limit=0.80:attack=4:release=80:level=0,aresample=${SR}`, '-c:a', 'flac', '-sample_fmt', 's16', master);
    fs.writeFileSync(path.join(TMP, 'mix.json'), JSON.stringify({voice: voiceOut, bed: bedOut, master}));
    console.log(`✓ public/${id}/master.flac (mix was ${lufs} LUFS before the final gain)`);
  };
  return {C, note, swell, chords, broken, line, put, bed, wind, crickets, heart, fx, finish, STEPS};
};
