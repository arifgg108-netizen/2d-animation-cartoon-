export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, v) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
export const easeInOut = (t) => t * t * t * (t * (6 * t - 15) + 10);
/** Accelerates, overshoots a touch, settles: makes gestures feel alive. */
export const easeBack = (t) => {
  const u = t / 0.74;
  return u < 1 ? u * u * (3 - 2 * u) : 1 + 0.05 * Math.sin((Math.PI * (t - 0.74)) / 0.26) ** 2;
};
export const RAD = Math.PI / 180;
export const TAU = Math.PI * 2;

/** Deterministic random generator: every frame must render identically. */
export const rng = (seed) => {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
export const range = (n) => Array.from({length: n}, (_, i) => i);

/** Smooth organic noise, roughly -1..1. */
export const wobble = (t, seed = 0) =>
  (Math.sin(t * 1.13 + seed * 7.1) + Math.sin(t * 2.31 + seed * 3.7) * 0.5 + Math.sin(t * 0.47 + seed) * 0.8) / 2.3;

const mix = (a, b, t) => {
  if (typeof a === 'number') return lerp(a, b, t);
  if (Array.isArray(a)) return a.map((v, i) => mix(v, b[i], t));
  if (a && typeof a === 'object') {
    const out = {};
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) out[k] = k in a && k in b ? mix(a[k], b[k], t) : (b[k] ?? a[k]);
    return out;
  }
  return t < 0.5 ? a : b;
};

/**
 * Cue track: [[time, value, blendSeconds], ...]. At `time` the value starts
 * blending from whatever it was to the new one. `resolve` maps names to values.
 */
export const cue = (track, t, {resolve = (v) => v, dur = 0.35, ease = easeInOut} = {}) => {
  let v = resolve(track[0][1]);
  for (let i = 1; i < track.length; i++) {
    const [at, value, d = dur] = track[i];
    if (t <= at) break;
    v = mix(v, resolve(value), ease(clamp((t - at) / d)));
  }
  return v;
};

/** Path track [[time, value], ...] through all keys with continuous velocity (monotone cubic). */
export const path = (keys, t) => {
  const n = keys.length;
  if (n === 1 || t <= keys[0][0]) return keys[0][1];
  if (t >= keys[n - 1][0]) return keys[n - 1][1];
  let k = 0;
  while (keys[k + 1][0] < t) k++;
  const d = (i) => (keys[i + 1][1] - keys[i][1]) / (keys[i + 1][0] - keys[i][0]);
  const m = (i) => {
    if (i === 0 || i === n - 1) return keys[i][2] ?? 0; // optional end velocity
    const [a, b] = [d(i - 1), d(i)];
    return a * b <= 0 ? 0 : (2 * a * b) / (a + b);
  };
  const [t0, a] = keys[k];
  const [t1, b] = keys[k + 1];
  const h = t1 - t0;
  const u = (t - t0) / h;
  const u2 = u * u;
  const u3 = u2 * u;
  return a * (2 * u3 - 3 * u2 + 1) + m(k) * h * (u3 - 2 * u2 + u) + b * (3 * u2 - 2 * u3) + m(k + 1) * h * (u3 - u2);
};
