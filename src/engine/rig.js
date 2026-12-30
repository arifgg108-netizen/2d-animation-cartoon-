// Pose solver: turns a performance (cue tracks) into joint positions at time t.
// Rig space: origin on the ground between the feet, facing +x, y down, ~760 units tall (about 6.3 heads). Bone lengths come from cast.body.
import {ARMS, blink, EMOTIONS, speech} from './performance.js';
import {locomotion} from './locomotion.js';
import {clamp, cue, easeBack, lerp, RAD, TAU, wobble} from './math.js';

const rot = ([x, y], deg) => {
  const [c, s] = [Math.cos(deg * RAD), Math.sin(deg * RAD)];
  return [x * c - y * s, x * s + y * c];
};
const add = (a, b) => [a[0] + b[0], a[1] + b[1]];

/** Two-bone IK. bend = +1 puts the joint on the +x side of a downward limb. */
const ik = (a, b, l1, l2, bend) => {
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
  const d = clamp(Math.hypot(dx, dy), Math.abs(l1 - l2) + 1, l1 + l2 - 0.5);
  const base = Math.atan2(dy, dx);
  const k = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1));
  const m = add(a, [Math.cos(base - bend * k) * l1, Math.sin(base - bend * k) * l1]);
  return {mid: m, end: add(a, [Math.cos(base) * d, Math.sin(base) * d])};
};

const armPose = (who, body, act, side, t, sh, loco, toRig) => {
  const track = act[side] ?? [[0, 'relax']];
  const resolve = (v) => {
    if (typeof v === 'string') {
      const a = ARMS[v];
      // Raised near arm goes up on the outer side, so it never crosses the face.
      const m = a.sh > 118 && side === 'near' ? -1 : 1;
      return {...a, sh: a.sh * m, el: a.el * m, wr: a.wr * m, shake0: a.shake[0], shake1: a.shake[1]};
    }
    if (v.reach) {
      // Reach for a point in the scene (a function of time or a fixed point).
      const target = toRig(typeof v.reach === 'function' ? v.reach(t) : v.reach);
      const {mid, end} = ik(sh, target, body.upper, body.fore + 24, 1);
      let a1 = Math.atan2(mid[0] - sh[0], mid[1] - sh[1]) / RAD;
      if (a1 < -90) a1 += 360; // overhead is reached by swinging forward, not behind the back
      const a2 = Math.atan2(end[0] - mid[0], end[1] - mid[1]) / RAD;
      return {...ARMS.relax, swing: 0, sh: a1, el: ((a2 - a1 + 540) % 360) - 180, hand: v.hand ?? 'open', shake0: 0, shake1: 0};
    }
    return {...ARMS.relax, shake0: 0, shake1: 0, ...v};
  };
  const p = cue(track, t, {resolve, dur: 0.38, ease: easeBack});
  // Discrete / oscillating parts use the current cue only, so they never blend wrongly.
  let current = track[0][1];
  for (const c of track) if (t > c[0] + (c[2] ?? 0.38) * 0.4) current = c[1];
  const now = resolve(current);
  const swing = loco.swing * (side === 'near' ? -1 : 1) * p.swing;
  const idle = wobble(t * 1.2, side === 'near' ? 1 : 2) * 2.5;
  const wave = Math.sin(t * now.shake1 * TAU) * p.shake0;
  return {
    sh: p.sh + swing + idle + wave * 0.15 - loco.lean * 0.4 * p.swing,
    el: p.el + Math.max(0, loco.elbow - 12) * p.swing + swing * 0.25 + wave,
    wr: p.wr + Math.sin(t * now.shake1 * TAU - 0.9) * p.shake0 * 0.7,
    hand: now.hand === 'relax' && loco.run > 0.5 ? 'fist' : now.hand,
  };
};

/**
 * act: {x, y?, facing?, emotion, look?, turn?, tilt?, lean?, squat?, near, far, scale?}
 * Every field is a cue track; `x` and `y` are movement paths.
 */
export const solve = (who, cast, act, t, groundY) => {
  const B = cast.body;
  const scale = cast.scale * (act.scale ?? 1);
  const jump = act.y ? cueY(act.y, t) : 0; // height above ground (scene px)
  const air = clamp(jump / 30);
  const face = act.facing ? facingAt(act.facing, t) : 1;
  const loco = locomotion(act.x, t, scale, Math.sign(face));
  const talk = speech(who, t);
  const energy = talk?.energy ?? 0;

  const num = (track, d = 0) => (track ? cue(track, t) : d);
  const e = cue(act.emotion, t, {resolve: (n) => EMOTIONS[n], dur: 0.28});
  const squat = num(act.squat);
  const breathe = Math.sin(t * 2.1 + cast.seed);
  const sway = wobble(t * 0.7, cast.seed) * (1 - loco.k);

  const lean = loco.lean + num(act.lean) + sway * 1.3 + energy * 1.2;
  const sit = num(act.sit); // hips this far behind the feet: seated, together with `squat`
  const hip = [sway * (sit ? 1 : 4) - sit, -B.hip + loco.bob + squat - air * 4];
  const up = (p) => add(hip, rot(p, lean));
  const chestLift = breathe * 1.4;
  const neck = up([2, -B.torso - chestLift]);
  const twist = loco.twist * 7;
  const shNear = up([-B.shoulder - twist, -B.torso + 24 - chestLift]);
  const shFar = up([B.shoulder * 0.86 + twist * 0.6, -B.torso + 22 - chestLift]);

  // Feet: gait on the ground, tucked and trailing in the air.
  const footAt = (f, off, tuck) => {
    const p = [f.x + off, -B.ankle + f.y - f.lift - air * tuck];
    return {p, rot: f.rot + air * 34};
  };
  const near = footAt(loco.near, -B.stance, 4);
  const far = footAt(loco.far, B.stance, 34);
  const leg = (h, f) => {
    const s = ik(h, f.p, B.thigh, B.shin, 1);
    return {hip: h, knee: s.mid, ankle: s.end, rot: f.rot};
  };

  const toRig = ([wx, wy]) => [((wx - loco.x) / scale) * Math.sign(face), (wy - (groundY - jump)) / scale];
  const buildArm = (side, sh) => {
    const a = armPose(who, B, act, side, t, sh, loco, toRig);
    const d1 = [Math.sin(a.sh * RAD), Math.cos(a.sh * RAD)];
    const a2 = a.sh + a.el;
    const d2 = [Math.sin(a2 * RAD), Math.cos(a2 * RAD)];
    const elbow = add(sh, [d1[0] * B.upper, d1[1] * B.upper]);
    const wrist = add(elbow, [d2[0] * B.fore, d2[1] * B.fore]);
    const h = a2 + a.wr;
    return {sh, elbow, wrist, angle: h, hand: a.hand, palm: add(wrist, [Math.sin(h * RAD) * 26, Math.cos(h * RAD) * 26])};
  };

  const armNear = buildArm('near', shNear);
  const armFar = buildArm('far', shFar);
  const toScene = ([px, py]) => [loco.x + px * scale * Math.sign(face), groundY - jump + py * scale];

  const look = num(act.look, [0, 0]);
  const gaze = [look[0] + wobble(t * 0.55, cast.seed + 5) * 0.12, look[1] + wobble(t * 0.4, cast.seed + 9) * 0.08];
  const gape = e.gape;
  const mouth = talk
    ? {...talk, w: talk.w * lerp(1, e.wide, 0.6), s: e.smile * (talk.round > 0.5 ? 0.2 : 0.65)}
    : {w: 21 * e.wide, h: gape * 26, s: e.smile, teeth: e.smile > 0 ? 1 : 0.2, tongue: 0.8, round: e.smile > 0 ? 0 : 0.6};

  return {
    scale, face, loco, jump, lean, hip, sit, floor: !!act.floor, neck, talk, t,
    head: {
      p: add(neck, rot([6, -B.neck], lean * 0.4)),
      rot: lean * 0.25 + num(act.tilt) + sway * 1.6 + Math.sin(t * 4.1) * energy * 1.8 - loco.run * 3 + loco.twist * 1.5,
      dy: -energy * 2.5 + Math.sin(TAU * 2 * loco.phase - 0.8) * loco.k * 2.5,
      turn: clamp(num(act.turn) + gaze[0] * 0.35, -1, 1),
      pitch: clamp(gaze[1] * 0.6, -1, 1),
    },
    e, gaze, mouth,
    blink: blink(cast.seed, t),
    legNear: leg(up([-B.pelvis, 0]), near),
    legFar: leg(up([B.pelvis, 0]), far),
    armNear, armFar,
    handNear: toScene(armNear.palm),
    handFar: toScene(armFar.palm),
    // Trailing hair and cloth: dragged by speed, bounced by steps, lifted by jumps.
    drag: clamp(loco.vel * Math.sign(face) / 1100, -1, 1.2),
    flap: Math.sin(TAU * 2 * loco.phase - 1.6) * loco.k,
    float: act.y ? clamp((cueY(act.y, t - 0.04) - cueY(act.y, t + 0.04)) / 40, -1, 1) : 0,
  };
};

/** Jumps: [[takeoff, land, height], ...] → ballistic arcs. */
const cueY = (jumps, t) => {
  for (const [a, b, h] of jumps) {
    if (t > a && t < b) {
      const u = (t - a) / (b - a);
      return h * 4 * u * (1 - u);
    }
  }
  return 0;
};

/** Quick turn: narrows through the profile for a few frames instead of mirroring instantly. */
const facingAt = (track, t) => {
  let f = track[0][1];
  for (const [at, to] of track.slice(1)) {
    const u = clamp((t - at) / 0.2);
    if (u <= 0) break;
    if (to !== f) f = u >= 1 ? to : u < 0.5 ? f * lerp(1, 0.55, u * 2) : to * lerp(0.55, 1, u * 2 - 1);
  }
  return f;
};
