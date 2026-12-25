// Walking and running are not canned loops: the step cycle is derived from the
// character's real speed, and each planted foot is locked to a point on the
// ground until it lifts off, so feet never slide.
import {clamp, lerp, path, smooth, TAU} from './math.js';

const DT = 1 / 120;
const cache = new WeakMap();

const gaitAt = (v) => {
  const run = smooth(720, 940, v);
  const cadence = lerp(0.6 + v * 0.0008, 1.05 + v * 0.0004, run); // cycles per second
  const duty = lerp(0.6, 0.36, run); // share of the cycle a foot is on the ground
  return {run, cadence, duty};
};

/** Pre-integrates the step phase along a movement track (deterministic for any frame). */
const integrate = (keys, scale) => {
  const byScale = cache.get(keys) ?? {};
  if (byScale[scale]) return byScale[scale];
  const start = keys[0][0];
  const n = Math.ceil((keys.at(-1)[0] - start + 1.5) / DT);
  const phase = new Float64Array(n);
  const step = new Float64Array(n); // 0..1: how much the feet are stepping
  let settle = 1; // cycles walked since the body stopped
  const contacts = [];
  for (let i = 1; i < n; i++) {
    const t = start + i * DT;
    const v = Math.abs(path(keys, t) - path(keys, t - DT)) / DT / scale;
    const moving = v > 12;
    if (moving) settle = 0;
    // After a stop the feet finish their steps and only rest with both on the ground.
    const settling = !moving && (settle < 0.4 || phase[i - 1] % 0.5 > 0.06);
    const d = moving ? gaitAt(v).cadence * DT : settling ? 1.7 * DT : 0;
    if (!moving) settle += d;
    phase[i] = phase[i - 1] + d;
    const want = Math.max(smooth(12, 150, v), settling ? 0.4 : 0);
    step[i] = step[i - 1] + clamp(want - step[i - 1], -DT * 5, DT * 9);
    if (Math.floor(phase[i] * 2) !== Math.floor(phase[i - 1] * 2) && v > 110) contacts.push({t, v});
  }
  byScale[scale] = {start, phase, step, contacts};
  cache.set(keys, byScale);
  return byScale[scale];
};

/** Times at which a foot touches down; used for footstep sounds and dust. */
export const footContacts = (keys, scale = 1) => integrate(keys, scale).contacts;

/** Where step number n of a foot lands: directly under the body at mid-stance. */
const foothold = (keys, {start, phase}, step, scale) => {
  const timeOf = (p) => {
    let a = 0;
    let b = phase.length - 1;
    while (a < b) {
      const m = (a + b) >> 1;
      if (phase[m] < p) a = m + 1;
      else b = m;
    }
    return start + a * DT;
  };
  const near = timeOf(step + 0.2);
  const v = Math.abs(path(keys, near + DT) - path(keys, near - DT)) / (2 * DT) / scale;
  return path(keys, timeOf(step + gaitAt(v).duty / 2));
};

const foot = (keys, track, offset, p, x, dir, scale, g, k) => {
  const n = Math.floor(p + offset);
  const c = p + offset - n;
  const at = (i) => clamp(((foothold(keys, track, i - offset, scale) - x) * dir) / scale, -215, 215);
  const heel = lerp(22, 52, g.run) * k; // ankle rise at push-off
  if (c < g.duty) {
    const u = c / g.duty;
    return {x: at(n), y: 0, rot: k * (-16 * (1 - smooth(0, 0.22, u)) + 30 * smooth(0.68, 1, u)), lift: smooth(0.5, 1, u) * heel};
  }
  const u = (c - g.duty) / (1 - g.duty);
  const s = u * u * (3 - 2 * u);
  const h = Math.sin(Math.PI * Math.pow(u, lerp(0.85, 0.62, g.run)));
  return {x: lerp(at(n), at(n + 1), s) - g.run * 26 * h * k, y: -h * lerp(30, 130, g.run) * k, rot: k * lerp(30, lerp(46, 85, g.run) * (1 - u) - 16 * u, smooth(0, 0.25, u)), lift: heel * (1 - smooth(0, 0.3, u))};
};

export const locomotion = (keys, t, scale = 1, facing = 1) => {
  const track = integrate(keys, scale);
  const {start, phase} = track;
  const x = path(keys, t);
  const vel = (path(keys, t + DT) - path(keys, t - DT)) / (2 * DT) / scale;
  const v = Math.abs(vel);
  const i = clamp((t - start) / DT, 0, phase.length - 1.001);
  const k0 = Math.floor(i);
  const p = lerp(phase[k0], phase[k0 + 1], i - k0);
  const g = gaitAt(v);
  const k = smooth(15, 150, v);
  const lift = lerp(track.step[k0], track.step[k0 + 1], i - k0);
  const mid = Math.cos(2 * TAU * (p - g.duty / 2)); // +1 when a foot is mid-stance
  return {
    x, vel, v, k, run: g.run, phase: p,
    near: foot(keys, track, 0, p, x, facing, scale, g, lift),
    far: foot(keys, track, 0.5, p, x, facing, scale, g, lift),
    bob: k * lerp(15 - mid * 7, 30 + mid * 20, g.run), // +down
    lean: k * lerp(1.5, 14, g.run),
    twist: Math.cos(TAU * p) * k,
    swing: Math.cos(TAU * p) * k * lerp(20, 46, g.run),
    elbow: lerp(12 + k * 10, 88, g.run),
  };
};
