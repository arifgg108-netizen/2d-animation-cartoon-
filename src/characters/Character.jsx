import React from 'react';
import {Mouth} from '../engine/Mouth.jsx';
import {WebtoonCharacter} from './Webtoon.jsx';
import {CLOTHES, FACES, FacialHair, Glasses, HAIR, NOSES} from './wardrobe.jsx';
import {lerp, range, smooth, wobble} from '../engine/math.js';

const pt = (p) => `${p[0].toFixed(2)} ${p[1].toFixed(2)}`;
const along = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
const deg = (a, b) => (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;

/** Tapered capsule between two points. */
const bone = (a, b, ra, rb) => {
  const n = Math.atan2(b[1] - a[1], b[0] - a[0]) + Math.PI / 2;
  const [c, s] = [Math.cos(n), Math.sin(n)];
  return `M${pt([a[0] + c * ra, a[1] + s * ra])}A${ra} ${ra} 0 0 1 ${pt([a[0] - c * ra, a[1] - s * ra])}L${pt([b[0] - c * rb, b[1] - s * rb])}A${rb} ${rb} 0 0 1 ${pt([b[0] + c * rb, b[1] + s * rb])}Z`;
};

/** Several shapes merged into one outlined silhouette: strokes first, fills on top. */
const Merged = ({d, fill, ink, w = 5, children}) => (
  <g>
    <path d={d} fill={ink} stroke={ink} strokeWidth={w} strokeLinejoin="round" />
    <path d={d} fill={fill} />
    {children}
  </g>
);

// Adult hands: a palm and four tapering, separately posed fingers plus thumb.
// Finger = [base x, base y, knuckle x, knuckle y, tip x, tip y]
export const HANDS = {
  relax: [[-7, 24, -8, 36, -4, 46], [-2.5, 26, -2, 39, 2, 50], [2.5, 26, 4, 39, 7, 48], [7, 23, 9, 34, 11, 42]],
  open: [[-8, 23, -14, 35, -18, 45], [-3, 26, -5, 41, -7, 54], [3, 26, 4, 41, 5, 54], [8, 23, 12, 36, 15, 47]],
  point: [[8, 23, 9, 38, 9, 53], [2, 26, 4, 34, -1, 29], [-3, 26, -2, 33, -5, 28], [-7, 23, -7, 30, -8, 25]],
  fist: [[-7, 23, -7, 30, -2, 25], [-2.5, 25, -2, 32, 3, 26], [2.5, 25, 4, 32, 7, 25], [7, 22, 9, 29, 10, 22]],
};
export const THUMB = {relax: [9, 9, 15, 20, 14, 31], open: [9, 9, 20, 17, 28, 25], point: [9, 9, 13, 19, 6, 25], fist: [9, 9, 14, 18, 7, 24]};
export const finger = ([a, b, c, d, e, f], r) => bone([a, b], [c, d], r, r * 0.94) + bone([c, d], [e, f], r * 0.94, r * 0.78);

const Hand = ({arm, c, flip}) => {
  const {wrist, angle, hand} = arm;
  if (hand === 'pocket') return null;
  const f = HANDS[hand];
  const d = `M9 -2C11 6 13 16 10 24C6 30 -4 30 -10 25C-13 18 -12 8 -9 -2Z${f.map((q) => finger(q, 4.1)).join('')}${finger(THUMB[hand], 4.4)}`;
  const s = c.body.hand;
  return (
    <g transform={`translate(${pt(wrist)}) rotate(${-angle}) scale(${(flip ? -1 : 1) * s} ${s})`}>
      <Merged d={d} fill={c.skin} ink={c.ink} w={4.4} />
      {f.slice(1).map((q, i) => <path key={i} d={`M${(f[i][0] + q[0]) / 2} ${q[1] - 1}L${(f[i][2] + q[2]) / 2} ${q[3] - 1}`} stroke={c.skinDark} strokeWidth={1.7} strokeLinecap="round" />)}
      {c.sex === 'f' && f.map((q, i) => <circle key={i} cx={q[4]} cy={q[5]} r={2.3} fill={c.lip} />)}
    </g>
  );
};

/** cast.sleeve: where the sleeve ends; 0..1 = along the upper arm, 1..2 = along the forearm. */
const Arm = ({arm, c, far}) => {
  const {sh, elbow, wrist} = arm;
  const [r0, r1, r2] = c.body.r.arm;
  const top = c.outfit === 'saree' ? [c.blouse, c.blouseDark, c.blouse] : [c.main, c.mainDark, c.mainLight];
  const main = far ? top[1] : top[0];
  const skin = far ? c.skinDark : c.skin;
  const suit = c.outfit === 'blazer';
  const short = c.sleeve <= 1;
  const cuff = short ? along(sh, elbow, c.sleeve) : along(elbow, wrist, c.sleeve - 1);
  const extra = suit ? 0 : 2;
  const rc = suit ? r2 + 0.5 : short ? lerp(r0, r1, c.sleeve) + 3 : lerp(r1, r2, c.sleeve - 1) + 3;
  const bend = Math.abs(((arm.angle + 540) % 360) - 180);
  const a = deg(short ? sh : elbow, short ? elbow : wrist);
  return (
    <g>
      <Hand arm={arm} c={far ? {...c, skin} : c} />
      {suit
        ? <Merged d={bone(along(elbow, wrist, 0.8), wrist, r2 - 2, r2 - 2.5)} fill={far ? c.trimDark : c.trim} ink={c.ink} />
        : <Merged d={(short ? bone(sh, elbow, r0 - 1, r1) : '') + bone(elbow, wrist, r1, r2)} fill={skin} ink={c.ink} />}
      {c.sex === 'f' && [0.8, 0.87].map((k) => { const p = along(elbow, wrist, k); return <ellipse key={k} cx={p[0]} cy={p[1]} rx={2} ry={r2 + 2.2} transform={`rotate(${deg(elbow, wrist)} ${pt(p)})`} fill="none" stroke={c.trim} strokeWidth={2.6} />; })}
      <Merged d={short ? bone(sh, cuff, r0 + 1, rc) : bone(sh, elbow, r0, r1 + extra) + bone(elbow, cuff, r1 + extra, rc)} fill={main} ink={c.ink}>
        {!far && <path d={`M${pt(along(sh, elbow, 0.12))}L${pt(along(sh, elbow, Math.min(0.82, c.sleeve * 0.8)))}`} stroke={top[2]} strokeWidth={r0 * 0.42} strokeLinecap="round" opacity={0.5} />}
        {bend > 25 && !short && <path d={`M${pt(along(elbow, sh, 0.13))}l${(wrist[0] - sh[0]) * 0.07} ${(wrist[1] - sh[1]) * 0.03}`} stroke={c.mainDark} strokeWidth={3} strokeLinecap="round" />}
        {!suit && <path transform={`translate(${pt(cuff)}) rotate(${a})`} d={`M${rc * 0.35} ${-rc * 0.9}Q${rc * 1.05} 0 ${rc * 0.35} ${rc * 0.9}`} stroke={c.outfit === 'shirt' ? c.mainDark : c.trim} strokeWidth={5} fill="none" />}
        {suit && <g fill={c.ink}>{[0.72, 0.8].map((k) => { const p = along(elbow, wrist, k); return <circle key={k} cx={p[0] - 5} cy={p[1] + 5} r={2.3} />; })}</g>}
      </Merged>
    </g>
  );
};

const Leg = ({leg, c, far}) => {
  const {hip, knee, ankle, rot} = leg;
  const [r0, r1, r2] = c.body.r.leg;
  const cloth = far ? c.legsDark : c.legs;
  const shoe = far ? c.shoeDark : c.shoe;
  const man = c.sex === 'm';
  return (
    <g>
      <g transform={`translate(${pt(ankle)}) rotate(${rot})`}>
        {man ? (
          <Merged d="M-17 -8C-20 8 -22 22 -20 26H50C54 16 40 8 27 3C20 0 16 -6 14 -12Z" fill={shoe} ink={c.ink}>
            <path d="M-21 21H52V27H-21Z" fill={c.ink} /><path d="M16 2l9 -5M22 6l9 -5" stroke={c.skinDark} strokeWidth={2.2} strokeLinecap="round" />
          </Merged>
        ) : (
          <g>
            <Merged d="M-10 -10L-11 6C-4 14 10 24 30 27C38 28 42 24 34 20C22 14 14 2 10 -10Z" fill={far ? c.skinDark : c.skin} ink={c.ink} />
            <Merged d="M-13 3C-15 12 -13 20 -12 33H-7C-7 24 -5 18 2 21C12 27 22 33 38 33C48 33 45 25 32 20L26 27C12 26 -2 14 -7 2Z" fill={shoe} ink={c.ink} w={3.5} />
            <path d="M-11 -4Q0 2 11 -5" stroke={shoe} strokeWidth={4} fill="none" />
          </g>
        )}
      </g>
      <Merged d={bone(hip, knee, r0, r1) + bone(knee, ankle, r1, r2)} fill={cloth} ink={c.ink}>
        {!far && <path d={`M${pt(along(hip, knee, 0.4))}L${pt(along(hip, knee, 0.95))}M${pt(along(knee, ankle, 0.15))}L${pt(along(knee, ankle, 0.85))}`} stroke="#fff" strokeWidth={r2 * 0.5} strokeLinecap="round" opacity={0.09} />}
        <path d={`M${pt(along(knee, ankle, 0.92))}l${-r2 * 0.7} -5M${pt(along(knee, ankle, 0.85))}l${r2 * 0.6} -4`} stroke={c.legsDark} strokeWidth={2.4} strokeLinecap="round" />
      </Merged>
    </g>
  );
};

const Blazer = ({s, c, id}) => {
  const f = s.flap * 5;
  const drag = s.drag * 16;
  const H = c.body.torso;
  const d = `M-24 ${-H + 3}C-42 ${-H + 9} -66 ${-H + 14} -71 ${-H + 38}C-68 -120 -53 -66 -${54 + drag} ${54 + f}Q0 ${66 + f} ${55 - drag * 0.4} ${50 + f}C52 -56 63 -120 65 ${-H + 38}C62 ${-H + 14} 44 ${-H + 8} 29 ${-H + 3}Z`;
  return (
    <>
      <clipPath id={id}><path d={d} /></clipPath>
      <path d={d} fill={c.main} stroke={c.ink} strokeWidth={5} strokeLinejoin="round" />
      <g clipPath={`url(#${id})`}>
        <path d={`M-90 ${-H}H-34C-52 -140 -36 -60 -46 70H-90Z`} fill={c.mainDark} opacity={0.7} />
        <path d={`M44 ${-H}C62 -130 48 -60 60 70H90V${-H}Z`} fill={c.mainDark} opacity={0.55} />
        {/* Shirt, open at the collar */}
        <path d={`M-16 ${-H - 4}L6 -72C0 -30 -4 20 -8 70H36C36 20 36 -30 34 -72L32 ${-H - 4}Z`} fill={c.trim} />
        <path d={`M-16 ${-H - 4}L6 -72C2 -40 -2 20 -8 70H2C6 0 12 -40 14 -90L2 ${-H - 4}Z`} fill={c.trimDark} opacity={0.75} />
        <path d={`M19 ${-H + 50}C22 -100 20 -20 18 70`} stroke={c.trimDark} strokeWidth={2.6} fill="none" />{[-138, -104, -70, -36, -2, 30].map((y) => <circle key={y} cx={21} cy={y} r={2.6} fill="#8593a1" />)}
        <path d={`M-10 ${-H - 4}L17 ${-H + 56}L34 ${-H - 4}Z`} fill={c.skinDark} />
        {/* Lapels */}
        <path d={`M-22 ${-H}L-44 ${-H + 44}L-25 ${-H + 60}L-31 ${-H + 72}L4 -62L8 -78L-10 ${-H}Z`} fill={c.mainLight} stroke={c.ink} strokeWidth={3} strokeLinejoin="round" />
        <path d={`M34 ${-H}L52 ${-H + 42}L42 ${-H + 58}L46 ${-H + 70}L36 -62L33 -78L30 ${-H}Z`} fill={c.mainLight} stroke={c.ink} strokeWidth={3} strokeLinejoin="round" />
        <path d={`M4 -62C-2 -20 -4 20 -10 70M36 -62C38 -20 38 20 38 70`} stroke={c.ink} strokeWidth={3.4} fill="none" />
        <circle cx={-3} cy={-44} r={4} fill={c.ink} />
        <path d="M-46 2L-20 -2L-19 7L-46 11ZM42 -2l14 3v8l-14 -3z" fill={c.mainDark} stroke={c.ink} strokeWidth={2} />
        <path d={`M-52 ${-H + 72}l20 -7l3 5l-20 8z`} fill={c.trim} />
        <path d="M-50 -64Q-34 -56 -20 -60M-46 -40Q-32 -36 -22 -40" stroke={c.mainDark} strokeWidth={3} fill="none" strokeLinecap="round" />
      </g>
      {/* Shirt collar */}
      <path d={`M-15 ${-H - 7}L-20 ${-H + 12}L8 ${-H + 40}L17 ${-H + 24}ZM34 ${-H - 7}L41 ${-H + 12}L25 ${-H + 38}L18 ${-H + 24}Z`} fill={c.trim} stroke={c.ink} strokeWidth={3} strokeLinejoin="round" />
    </>
  );
};

const Kurti = ({s, c, id}) => {
  // The knee-length hem follows the knees and lags behind the movement.
  const H = c.body.torso;
  const local = (p) => p[0] - s.hip[0];
  const knees = [local(s.legNear.knee), local(s.legFar.knee)];
  const back = -s.drag * 26 + s.flap * 6;
  const l = Math.min(...knees, -8) - 34 + Math.min(0, back);
  const r = Math.max(...knees, 8) + 30 + Math.max(0, back) * 0.4;
  const y = 158 + s.flap * 5 - Math.abs(s.drag) * 10;
  const w = wobble(s.t * 1.4, 3) * 4;
  const hem = `C${lerp(l, r, 0.3)} ${y + 12 + w} ${lerp(l, r, 0.65)} ${y + 13 - w} ${r} ${y - 4}`;
  const d = `M-15 ${-H + 2}C-28 ${-H + 8} -46 ${-H + 12} -50 ${-H + 32}C-48 ${-H + 62} -40 -104 -34 -80C-32 -56 -46 -30 -46 6C-48 60 ${l + 8} 110 ${l} ${y}${hem}C${r - 6} 110 46 60 44 4C44 -30 31 -56 32 -78C40 -92 49 -106 46 -124C46 ${-H + 60} 48 ${-H + 44} 45 ${-H + 30}C42 ${-H + 11} 28 ${-H + 7} 19 ${-H + 2}Z`;
  return (
    <>
      <clipPath id={id}><path d={d} /></clipPath>
      <path d={d} fill={c.main} stroke={c.ink} strokeWidth={5} strokeLinejoin="round" />
      <g clipPath={`url(#${id})`}>
        <path d={`M-70 ${-H}H-28C-40 -130 -14 -90 -20 -60C-34 0 ${l + 26} 90 ${l + 22} ${y + 20}H${l - 30}Z`} fill={c.mainDark} opacity={0.75} />
        <path d={`M34 -110C36 -92 24 -80 22 -60C30 -20 ${r - 26} 70 ${r - 20} ${y}`} stroke={c.mainLight} strokeWidth={9} fill="none" opacity={0.42} strokeLinecap="round" />
        <path d="M-22 -108Q2 -92 34 -108" stroke={c.mainDark} strokeWidth={3} fill="none" opacity={0.7} strokeLinecap="round" />
        {[0.28, 0.5, 0.74].map((k, i) => <path key={k} d={`M${lerp(-28, 28, k)} -66Q${lerp(-36, 36, k)} 40 ${lerp(l, r, k)} ${y}`} stroke={i === 1 ? c.trim : c.mainDark} strokeWidth={i === 1 ? 2.6 : 3.4} fill="none" opacity={i === 1 ? 0.7 : 0.8} />)}
        <path d={`M${l} ${y}${hem}`} fill="none" stroke={c.trim} strokeWidth={13} /><path d={`M${l} ${y - 14}C${lerp(l, r, 0.3)} ${y - 2 + w} ${lerp(l, r, 0.65)} ${y - 1 - w} ${r} ${y - 18}`} fill="none" stroke={c.trim} strokeWidth={2.2} strokeDasharray="2 7" strokeLinecap="round" />
        <path d={`M-20 ${-H - 4}Q-8 ${-H + 44} 9 ${-H + 62}Q22 ${-H + 40} 25 ${-H - 4}Z`} fill={c.skin} stroke={c.trim} strokeWidth={9} />
        <path d={`M-20 ${-H - 4}Q-10 ${-H + 26} 0 ${-H + 38}Q-2 ${-H + 14} 2 ${-H - 4}Z`} fill={c.skinDark} opacity={0.7} />
        <path d={`M-13 ${-H + 4}Q7 ${-H + 36} 22 ${-H + 4}`} stroke={c.trim} strokeWidth={2} fill="none" /><circle cx={7} cy={-H + 24} r={4} fill={c.trim} />
      </g>
    </>
  );
};

/** Everyday buttoned shirt, worn untucked. */
const Shirt = ({s, c, id}) => {
  const H = c.body.torso;
  const f = s.flap * 5;
  const drag = s.drag * 16;
  const d = `M-24 ${-H + 3}C-40 ${-H + 8} -60 ${-H + 12} -67 ${-H + 38}C-62 -120 -50 -60 -${50 + drag} ${40 + f}Q-20 ${56 + f} 2 ${48 + f}Q26 ${56 + f} ${51 - drag * 0.4} ${36 + f}C50 -56 60 -120 61 ${-H + 38}C58 ${-H + 13} 42 ${-H + 8} 29 ${-H + 3}Z`;
  return (
    <>
      <clipPath id={id}><path d={d} /></clipPath>
      <path d={d} fill={c.main} stroke={c.ink} strokeWidth={5} strokeLinejoin="round" />
      <g clipPath={`url(#${id})`}>
        <path d={`M-90 ${-H}H-32C-50 -140 -32 -60 -42 70H-90Z`} fill={c.mainDark} opacity={0.7} /><path d={`M44 ${-H}C62 -130 46 -60 56 70H90V${-H}Z`} fill={c.mainDark} opacity={0.5} />
        <path d={`M17 ${-H + 44}C21 -100 17 -20 15 70M29 ${-H + 44}C32 -100 28 -20 26 70`} stroke={c.mainDark} strokeWidth={3} fill="none" />{[-142, -106, -70, -34, 2].map((y) => <circle key={y} cx={23} cy={y} r={3} fill={c.trim} />)}
        <path d={`M-38 ${-H + 74}h38v40q-19 14 -38 0z`} fill={c.main} stroke={c.mainDark} strokeWidth={3} /><path d={`M-38 ${-H + 84}h38`} stroke={c.mainDark} strokeWidth={3} />
        <path d="M-46 -34Q-28 -26 -12 -32M46 -44Q36 -38 32 -40M-44 0Q-30 6 -18 0" stroke={c.mainDark} strokeWidth={3} fill="none" strokeLinecap="round" />
        <path d={`M-12 ${-H - 4}L17 ${-H + 48}L34 ${-H - 4}Z`} fill={c.skinDark} />
      </g>
      <path d={`M-16 ${-H - 7}L-26 ${-H + 14}L4 ${-H + 44}L17 ${-H + 26}ZM34 ${-H - 7}L44 ${-H + 14}L28 ${-H + 42}L18 ${-H + 26}Z`} fill={c.mainLight} stroke={c.ink} strokeWidth={3} strokeLinejoin="round" />
    </>
  );
};

/** Saree: blouse, ankle-length pleated drape, and the anchal over the shoulder. */
const Saree = ({s, c, id}) => {
  const H = c.body.torso;
  const local = (p) => p[0] - s.hip[0];
  const feet = [s.legNear.ankle, s.legFar.ankle, s.legNear.knee, s.legFar.knee].map(local);
  const back = -s.drag * 34 + s.flap * 7;
  const l = Math.min(...feet, -10) - 34 + Math.min(0, back);
  const r = Math.max(...feet, 10) + 34 + Math.max(0, back) * 0.4;
  const y = c.body.hip - 22;
  const w = wobble(s.t * 1.3, 4) * 5;
  const hem = `C${lerp(l, r, 0.3)} ${y + 9 + w} ${lerp(l, r, 0.65)} ${y + 9 - w} ${r} ${y - 3}`;
  const skirt = `M-33 -72C-34 -50 -48 -26 -47 8C-48 120 ${l + 6} 260 ${l} ${y}${hem}C${r - 6} 250 48 110 45 6C45 -28 31 -52 32 -72Z`;
  const top = `M-15 ${-H + 2}C-28 ${-H + 8} -46 ${-H + 12} -50 ${-H + 32}C-48 ${-H + 62} -40 -104 -34 -66H32C40 -92 49 -106 46 -124C46 ${-H + 60} 48 ${-H + 44} 45 ${-H + 30}C42 ${-H + 11} 28 ${-H + 7} 19 ${-H + 2}Z`;
  return (
    <>
      <clipPath id={id}><path d={skirt} /></clipPath><clipPath id={`${id}2`}><path d={top} /></clipPath>
      <path d={top} fill={c.blouse} stroke={c.ink} strokeWidth={5} strokeLinejoin="round" />
      <g clipPath={`url(#${id}2)`}><path d="M-60 -86H60V-60H-60Z" fill={c.skin} /><path d="M-60 -86H-14V-60H-60Z" fill={c.skinDark} opacity={0.6} /><path d={`M-20 ${-H - 4}Q-4 ${-H + 40} 9 ${-H + 44}Q22 ${-H + 34} 25 ${-H - 4}Z`} fill={c.skin} stroke={c.blouseDark} strokeWidth={5} /><path d={`M-13 ${-H + 4}Q7 ${-H + 34} 22 ${-H + 4}`} stroke="#e0b04e" strokeWidth={2.6} fill="none" /><circle cx={7} cy={-H + 23} r={4} fill="#e0b04e" /></g>
      <path d={skirt} fill={c.main} stroke={c.ink} strokeWidth={5} strokeLinejoin="round" />
      <g clipPath={`url(#${id})`}>
        <path d={`M-70 -80H-22C-36 0 ${l + 30} 200 ${l + 26} ${y + 20}H${l - 30}Z`} fill={c.mainDark} opacity={0.75} />
        {range(6).map((i) => <path key={i} d={`M${2 + i * 5} -64Q${4 + i * 8} 120 ${lerp(l, r, 0.42 + i * 0.09)} ${y}`} stroke={i % 2 ? c.mainLight : c.mainDark} strokeWidth={3.6} fill="none" opacity={0.75} />)}
        {range(16).map((i) => { const v = 0.2 + ((i * 7) % 10) / 13; const u = 0.12 + ((i * 5) % 8) / 26; return <circle key={i} cx={lerp(lerp(-40, 40, u), lerp(l, r, u), v)} cy={v * y} r={3.4} fill="#f0d9a0" opacity={0.75} />; })}
        <path d={`M${l} ${y}${hem}`} fill="none" stroke={c.trim} strokeWidth={26} /><path d={`M${l} ${y - 19}C${lerp(l, r, 0.3)} ${y - 10 + w} ${lerp(l, r, 0.65)} ${y - 10 - w} ${r} ${y - 22}`} fill="none" stroke="#f0d9a0" strokeWidth={2.6} />
      </g>
      {/* Anchal: waist (front) → near shoulder → hangs down the back */}
      <path d={`M-52 ${-H + 24}C-72 -120 ${-74 - s.drag * 40 + s.flap * 5} -20 ${-82 - s.drag * 90 + s.flap * 9 + w} 76L${-46 - s.drag * 74 + w} 84C${-50 - s.drag * 30} -20 -44 -120 -30 ${-H + 14}Z`} fill={c.mainDark} stroke={c.ink} strokeWidth={4.5} strokeLinejoin="round" />
      <path d={`M${-82 - s.drag * 90 + s.flap * 9 + w} 66L${-46 - s.drag * 74 + w} 74`} stroke={c.trim} strokeWidth={15} />
      <path d={`M-52 ${-H + 26}C-46 ${-H + 10} -34 ${-H + 7} -22 ${-H + 8}C0 -150 34 -110 45 -40L34 -14C10 -46 -30 -84 -50 -120Z`} fill={c.main} stroke={c.ink} strokeWidth={4.5} strokeLinejoin="round" />
      <path d={`M-19 ${-H + 11}C2 -148 34 -110 43 -44`} stroke={c.trim} strokeWidth={8} fill="none" strokeLinecap="round" /><path d={`M-38 ${-H + 22}C-24 -130 8 -92 32 -36M-48 -136C-34 -104 -6 -76 20 -40`} stroke={c.mainDark} strokeWidth={3} fill="none" opacity={0.8} />
    </>
  );
};
/** Knee-length panjabi. */
const Panjabi = ({s, c, id}) => {
  const H = c.body.torso;
  const f = s.flap * 7;
  const drag = s.drag * 26;
  const d = `M-24 ${-H + 3}C-40 ${-H + 8} -60 ${-H + 12} -67 ${-H + 38}C-62 -120 -52 -60 -${56 + drag} ${176 + f}Q-20 ${190 + f} 2 ${184 + f}Q30 ${190 + f} ${58 - drag * 0.4} ${172 + f}C54 -40 62 -120 61 ${-H + 38}C58 ${-H + 13} 42 ${-H + 8} 29 ${-H + 3}Z`;
  return (
    <>
      <clipPath id={id}><path d={d} /></clipPath><path d={d} fill={c.main} stroke={c.ink} strokeWidth={5} strokeLinejoin="round" />
      <g clipPath={`url(#${id})`}><path d={`M-100 ${-H}H-32C-50 -140 -32 -20 -46 200H-110Z`} fill={c.mainDark} opacity={0.65} /><path d="M-20 10Q-26 100 -22 190M34 0Q40 100 36 190M8 40Q6 120 10 190" stroke={c.mainDark} strokeWidth={3.4} fill="none" /><path d={`M12 ${-H}H34V-92H12Z`} fill={c.mainLight} stroke={c.trim} strokeWidth={3} />{[-172, -146, -120].map((y) => <circle key={y} cx={23} cy={y} r={3.2} fill={c.trim} />)}</g>
      <path d={`M-20 ${-H - 8}Q4 ${-H + 20} 34 ${-H - 8}L38 ${-H + 8}Q8 ${-H + 36} -24 ${-H + 8}Z`} fill={c.mainLight} stroke={c.ink} strokeWidth={3} strokeLinejoin="round" />
    </>
  );
};
const TOPS = {...CLOTHES, panjabi: Panjabi, kurti: Kurti, blazer: Blazer, shirt: Shirt, saree: Saree};

const HEAD = {
  m: 'M-52 -96C-56 -146 -22 -172 8 -171C40 -170 60 -146 59 -106C59 -90 57 -74 56 -58C54 -36 43 -15 29 -4C21 3 7 3 -3 -2C-21 -10 -37 -26 -42 -46C-48 -62 -51 -78 -52 -96Z',
  f: 'M-48 -96C-52 -146 -22 -170 8 -169C38 -168 56 -144 55 -106C55 -86 53 -68 48 -52C42 -31 30 -12 21 -4C14 2 6 2 -1 -3C-17 -13 -34 -31 -40 -50C-45 -64 -47 -80 -48 -96Z',
};

const Eye = ({c, x, y, sx, sy = 1, s, uid, side}) => {
  const {e, gaze} = s;
  const f = c.sex === 'f';
  const o = Math.max(0, e.eye * (1 - s.blink));
  const H = f ? 16.5 : 15.5;
  const joy = e.cheek * (1 - Math.min(1, o * 2)) * (e.smile > 0 ? 1 : 0);
  const top = lerp(lerp(6, -8, joy), -H, Math.min(1.35, o));
  const bot = lerp(lerp(7, -6, joy), 11.5 - e.cheek * 5, Math.min(1, o * 1.4));
  // Almond shape; the outer corner sits a little higher.
  const [ix, iy, ox, oy] = side === 'near' ? [15, 2, -16, -1.5] : [-14, 2, 15, -1.5];
  const upper = `M${ox} ${oy}C${ox * 0.62} ${top} ${ix * 0.5} ${top} ${ix} ${iy}`;
  const d = `${upper}C${ix * 0.5} ${bot} ${ox * 0.55} ${bot} ${ox} ${oy}Z`;
  const id = `${uid}-e${side}`;
  const gx = gaze[0] * 6;
  const gy = gaze[1] * 4.5 - 0.5;
  const R = f ? 8.6 : 7.6;
  return (
    <g transform={`translate(${x} ${y}) scale(${sx} ${sy})`}>
      {o > 0.07 && (
        <>
          <clipPath id={id}><path d={d} /></clipPath>
          <path d={d} fill={e.wet > 0.3 ? '#f6ebe8' : '#f8f5f0'} />
          <g clipPath={`url(#${id})`}>
            <circle cx={gx} cy={gy} r={R} fill={c.iris} /><ellipse cx={gx} cy={gy + 3.4} rx={R * 0.66} ry={R * 0.5} fill={c.irisLight} opacity={0.85} />
            <circle cx={gx} cy={gy} r={R * 0.48} fill="#120a0c" /><circle cx={gx + 3} cy={gy - 3.6} r={2.5} fill="#fff" />
            <circle cx={gx - 3} cy={gy + 3.4} r={1.4} fill="#fff" opacity={0.5 + e.wet * 0.5} />
            <path d={upper} stroke="#3a2028" strokeWidth={7} fill="none" opacity={0.3} />
            {e.wet > 0.05 && <path d={`M${ox} ${oy + 2}C${ox * 0.55} ${bot} ${ix * 0.5} ${bot} ${ix} ${iy}`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.85 * e.wet} />}
          </g>
          <path d={`M${ox * 0.8} ${lerp(oy, bot, 0.42)}C${ox * 0.4} ${bot * 0.86} ${ix * 0.4} ${bot * 0.86} ${ix * 0.8} ${lerp(iy, bot, 0.3)}`} stroke={c.skinDark} strokeWidth={1.8} fill="none" />
        </>
      )}
      <path d={upper} stroke={c.ink} strokeWidth={f ? 4.6 : 3.5} fill="none" strokeLinecap="round" />
      <path d={`M${ox * 0.86} ${oy - 5 - o * 2}C${ox * 0.5} ${top - 6} ${ix * 0.4} ${top - 6} ${ix * 0.8} ${iy - 7}`} stroke={c.skinDark} strokeWidth={2} fill="none" opacity={Math.min(1, o * 1.5)} />
      {f && <path d={`M${ox} ${oy}l${Math.sign(ox) * 7} ${-2 - o * 4}M${ox * 0.84} ${lerp(oy + 2, top * 0.5, o)}l${Math.sign(ox) * 5} ${-1 - o * 5}`} stroke={c.ink} strokeWidth={2.6} strokeLinecap="round" />}
    </g>
  );
};

/** Teardrops that well up and run down the cheek while the emotion is wet. */
const Tears = ({s, x, y}) => {
  const wet = smooth(0.75, 1, s.e.wet);
  if (wet <= 0) return null;
  return [0, 0.5].map((o) => {
    const u = (s.t * 0.42 + o + x * 0.01) % 1;
    const yy = y + u * u * 58;
    return (
      <g key={o} opacity={wet * (1 - smooth(0.85, 1, u))}>
        <path d={`M${x} ${y}Q${x - 3} ${(y + yy) / 2} ${x - 2 * u} ${yy}`} stroke="#e4f3ff" strokeWidth={2.4} fill="none" opacity={0.55} />
        <path transform={`translate(${x - 2 * u} ${yy})`} d="M0 -6C4 0 4 5 0 5.5C-4 5 -4 0 0 -6Z" fill="#dff1ff" stroke="#8fb7d6" strokeWidth={1} />
      </g>
    );
  });
};

export const headPlace = (s, c) => `translate(${s.head.p[0]} ${s.head.p[1] + s.head.dy}) rotate(${s.head.rot}) scale(${c.body.head})`;

/** Long wavy hair behind the shoulders; streams with speed and settles with a lag. */
const BackHair = ({s, c, uid}) => {
  const drift = (k) => (-s.drag * 78 + wobble(s.t * 1.3 - k * 0.8, 6) * 7 + s.flap * 9) * k * k - s.head.rot * 0.9 * k;
  const w = (k, i) => Math.sin(k * 7 + i + s.t * 0.9) * 5 * k;
  const len = 158;
  const left = range(8).map((i) => { const k = i / 7; return [lerp(-60, -56, k) + drift(k) + w(k, 0), -110 + k * (len + 108)]; });
  const right = range(8).map((i) => { const k = 1 - i / 7; return [lerp(48, 14, k) + drift(k) + w(k, 2), -110 + k * (len + 92)]; });
  const curve = (p) => p.slice(1).map((q, i) => `Q${pt(p[i])} ${pt(along(p[i], q, 0.5))}`).join('') + `L${pt(p.at(-1))}`;
  const tip = drift(1.08);
  const d = `M${pt(left[0])}${curve(left)}Q${-34 + tip} ${len + 26} ${-12 + tip} ${len - 4}L${pt(right[0])}${curve(right)}C62 -200 -70 -200 ${pt(left[0])}Z`;
  const id = `${uid}-bh`;
  return (
    <g transform={headPlace(s, c)}>
      <clipPath id={id}><path d={d} /></clipPath>
      <path d={d} fill={c.hairColor} stroke={c.ink} strokeWidth={6} strokeLinejoin="round" />
      <g clipPath={`url(#${id})`} fill="none" strokeLinecap="round">
        {range(6).map((i) => <path key={i} d={`M${-50 + i * 9} -60Q${-56 + i * 10 + drift(0.4)} 30 ${-48 + i * 10 + drift(0.95)} ${len - 6 - i * 4}`} stroke={i % 2 ? c.hairLight : c.hairMid} strokeWidth={i % 2 ? 3 : 7} opacity={i % 2 ? 0.6 : 1} />)}
      </g>
    </g>
  );
};

const Head = ({s, c, uid, scarf}) => {
  const {head, e} = s;
  const f = c.sex === 'f';
  const look = c.look ?? {}; // face shape, eyes, brows, nose and mouth of newer casts
  const outline = FACES[look.face] ?? HEAD[c.sex];
  const {eye = 1, eyeY = 0, brow: browSize = 1, browY = 0, arch = 1, mouth: mouthSize = 1} = look;
  const FrontHair = HAIR[c.hair]?.front;
  const id = `${uid}-h`;
  const fx = 2 + head.turn * 9;
  const fy = head.pitch * 5;
  const jaw = Math.min(9, s.mouth.h * 0.2);
  const m = {...s.mouth, w: s.mouth.w * 0.72, h: s.mouth.h * 0.66};
  const brow = (dir) => {
    const inner = -e.tilt * -0.55; // + = inner end down (anger)
    return dir > 0
      ? `M-19 ${5 - inner * 0.4}C-10 ${-5 - inner * 0.2} 4 ${-4 + inner * 0.3} 17 ${2 + inner}`
      : `M-15 ${2 + inner}C-3 ${-4 + inner * 0.3} 9 ${-5 - inner * 0.2} 17 ${5 - inner * 0.4}`;
  };
  return (
    <g transform={headPlace(s, c)}>
      <clipPath id={id}><path d={outline} /></clipPath>
      <g transform={`translate(${-46 - head.turn * 4} ${-72 + fy * 0.4})`}>
        <path d="M6 -18C-10 -24 -15 -8 -11 4C-9 14 -4 20 5 18Z" fill={c.skin} stroke={c.ink} strokeWidth={5} /><path d="M1 -9Q-9 -9 -4 3L-1 9" fill="none" stroke={c.skinDark} strokeWidth={3} strokeLinecap="round" />
        {f && <g transform={`rotate(${-head.rot - s.drag * 12 + wobble(s.t * 3, 2) * 5} -2 18)`}><circle cx={-2} cy={20} r={3.4} fill={c.trim} /><path d="M-2 24L-8 40H4Z" fill={c.trim} stroke={c.ink} strokeWidth={1.8} strokeLinejoin="round" /><circle cx={-2} cy={43} r={2.6} fill={c.lip} /></g>}
      </g>
      <path d={outline} fill={c.skin} stroke={c.ink} strokeWidth={6} transform={`translate(0 ${jaw * 0.3})`} />
      <g clipPath={`url(#${id})`} transform={`translate(0 ${jaw * 0.3})`}>
        <path d="M-60 -130C-40 -96 -38 -58 -22 -34C-10 -14 6 -4 26 -2V10H-60Z" fill={c.skinDark} opacity={0.5} />
        <path d="M-60 -124C-30 -138 40 -140 64 -120V-180H-60Z" fill={c.skinDark} opacity={0.5} />
        <path d={`M${38 + fx} -62C${46 + fx} -52 ${42 + fx} -38 ${34 + fx} -30`} stroke={c.skinLight} strokeWidth={8} fill="none" opacity={0.45} strokeLinecap="round" />
        <ellipse cx={-14 + fx} cy={-52 + fy} rx={13} ry={7} fill={c.blush} opacity={(f ? 0.28 : 0.12) + e.wet * 0.16} /><ellipse cx={43 + fx} cy={-52 + fy} rx={9} ry={7} fill={c.blush} opacity={(f ? 0.28 : 0.12) + e.wet * 0.16} />
        {c.facialHair && <FacialHair c={c} fx={fx} fy={fy} jaw={jaw} />}
        {!f && !c.facialHair && c.beard > 0 && (
          /* Short beard with a clean cheek line, joined to a moustache */
          <g fill={c.hairColor}>
            <path d={`M-60 -92L-40 -80C-38 -58 -30 -46 -14 -42C-4 -40 -2 ${-46 + fy} ${8 + fx} ${-45 + fy}Q${18 + fx} ${-49 + fy} ${28 + fx} ${-45 + fy}C38 -42 46 -48 51 -62L66 -70V16H-60Z`} opacity={c.beard} />
            <path d={`M${-1 + fx} ${-31 + fy}C${-1 + fx} ${-40 + fy} ${9 + fx} ${-41 + fy} ${15 + fx} ${-40 + fy}C${23 + fx} ${-41 + fy} ${33 + fx} ${-40 + fy} ${33 + fx} ${-31 + fy}C${32 + fx} ${-17 + fy + jaw} ${0 + fx} ${-17 + fy + jaw} ${-1 + fx} ${-31 + fy}Z`} fill={c.skin} />
            <path d={`M${13 + fx} ${-14 + fy + jaw}q4 -3 8 0l-2 7h-4z`} opacity={c.beard} />
          </g>
        )}
      </g>
      <g transform={`translate(${fx} ${fy})`}>
        {f && <g fill={c.lip} opacity={0.16}><ellipse cx={-14} cy={-86} rx={17} ry={8} /><ellipse cx={38} cy={-86} rx={14} ry={8} /></g>}
        <Eye c={c} s={s} uid={uid} side="near" x={-13} y={-79 + eyeY} sx={eye} sy={eye} />
        <Eye c={c} s={s} uid={uid} side="far" x={37 - head.turn} y={-79 + eyeY} sx={(0.84 - head.turn * 0.08) * eye} sy={eye} />
        <g stroke={c.hairColor} strokeWidth={(f ? 4.2 : 7) * browSize} strokeLinecap="round" fill="none">
          <path d={brow(1)} transform={`translate(-14 ${-103 - e.brow + s.blink + browY}) scale(1 ${arch})`} /><path d={brow(-1)} transform={`translate(39 ${-103 - e.brow + s.blink + browY}) scale(0.86 ${arch})`} />
        </g>
        {e.tilt < -9 && <path d="M10 -112q4 -4 9 0" stroke={c.skinDark} strokeWidth={2.4} fill="none" opacity={smooth(9, 15, -e.tilt)} strokeLinecap="round" />}
        {e.tilt > 6 && <path d="M10 -102v-9M17 -102v-9" stroke={c.skinDark} strokeWidth={2.4} opacity={smooth(6, 13, e.tilt)} strokeLinecap="round" />}
        <path d={NOSES[look.nose] ?? (f ? 'M22 -76C24 -66 27 -58 25 -54C23 -50 17 -50 14 -51' : 'M23 -84C25 -70 31 -60 29 -54C27 -49 18 -49 13 -50')} fill="none" stroke={c.skinDark} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
        <path d={`M9 -54q-3 3 0 5`} stroke={c.skinDark} strokeWidth={2.6} fill="none" strokeLinecap="round" />
        <g transform={`translate(${f ? 15 : 16} -30)${mouthSize === 1 ? '' : ` scale(${mouthSize})`}`}><Mouth {...m} uid={uid} c={c} /></g>
        <Tears s={s} x={-16} y={-68} /><Tears s={s} x={40} y={-68} />
        {c.old && <path d="M-14 -126Q12 -133 40 -126M-8 -116Q14 -122 36 -116M-34 -78l-9 5M-34 -72l-8 9M-12 -52Q-20 -40 -16 -28" stroke={c.skinDark} strokeWidth={2.6} fill="none" strokeLinecap="round" />}
      {look.mole && <circle cx={look.mole[0]} cy={look.mole[1]} r={2.4} fill={c.ink} />}{look.nosePin && <circle cx={10} cy={-54} r={2.8} fill="#ffe08a" stroke={c.ink} strokeWidth={0.8} />}{look.freckles && range(8).map((i) => <circle key={i} cx={(i < 4 ? -24 : 34) + ((i * 7) % 4) * 5.4} cy={-57 + ((i * 5) % 3) * 4} r={1.5} fill={c.skinDark} opacity={0.8} />)}{look.glasses && <Glasses c={c} />}
      {c.bindi && <circle cx={13} cy={-110} r={3} fill={c.lip} />}
      </g>
      {FrontHair && <FrontHair s={s} c={c} />}
      {c.hair === 'bun' && (
        <g>
          <path d="M22 -160C2 -158 -30 -140 -39 -104C-42 -92 -43 -84 -48 -74C-56 -66 -64 -72 -66 -96C-66 -156 -28 -188 12 -187C52 -186 72 -152 68 -108C67 -96 64 -84 59 -76C55 -84 54 -92 50 -104C46 -126 40 -146 22 -160Z" fill={c.hairColor} stroke={c.ink} strokeWidth={4.5} strokeLinejoin="round" />
          <g fill="none" strokeLinecap="round"><path d="M14 -176C-18 -172 -46 -148 -54 -104M22 -170C-4 -164 -34 -146 -44 -112" stroke={c.hairMid} strokeWidth={6} /><path d="M4 -180C-26 -172 -52 -146 -58 -100M32 -176C50 -164 60 -140 60 -112" stroke={c.hairLight} strokeWidth={3} opacity={0.85} /><path d={`M-44 -84Q-50 -60 ${-44 - s.drag * 14 + wobble(s.t, 2) * 3} -38`} stroke={c.hairColor} strokeWidth={3.4} /></g>
        </g>
      )}
      {c.hair === 'short' && (
        <g>
          <path d="M-55 -76C-62 -108 -58 -140 -40 -156L-26 -128C-36 -120 -41 -100 -41 -80Z" fill={c.hairMid} stroke={c.ink} strokeWidth={4} strokeLinejoin="round" />
          <path d="M-52 -122C-62 -156 -34 -184 4 -187C44 -188 68 -164 66 -122C62 -128 58 -134 54 -142C44 -134 34 -132 24 -138C12 -130 0 -130 -8 -137C-18 -130 -40 -124 -52 -122Z" fill={c.hairColor} stroke={c.ink} strokeWidth={5} strokeLinejoin="round" />
          <path d="M-40 -136C-34 -158 -10 -172 14 -174M-14 -146C0 -160 24 -168 44 -160M26 -148C36 -154 48 -154 56 -146" stroke={c.hairLight} strokeWidth={3.4} fill="none" strokeLinecap="round" />
        </g>
      )}
      {scarf && (
        <g>
          <pattern id={`${uid}-sc`} width={15} height={15} patternUnits="userSpaceOnUse" patternTransform="rotate(12)"><rect width={15} height={15} fill="#f6ead6" /><rect width={7.5} height={15} fill="#c5362f" opacity={0.65} /><rect width={15} height={7.5} fill="#c5362f" opacity={0.65} /></pattern>
          <path d={`M-58 -96C-70 -60 ${-78 - s.drag * 20} -30 ${-76 - s.drag * 40 + wobble(s.t * 2, 3) * 6} 6L-46 -4C-46 -40 -44 -70 -40 -100Z`} fill={`url(#${uid}-sc)`} stroke={c.ink} strokeWidth={4.5} strokeLinejoin="round" />
          <path d="M-62 -108C-74 -164 -36 -200 8 -200C52 -200 78 -168 70 -118C44 -136 -20 -134 -62 -108Z" fill={`url(#${uid}-sc)`} stroke={c.ink} strokeWidth={5} strokeLinejoin="round" /><path d="M-62 -112C-34 -150 36 -156 70 -122M-54 -140C-20 -172 40 -172 64 -146" stroke="#8f2722" strokeWidth={3} fill="none" opacity={0.6} />
        </g>
      )}
      {c.hair === 'long' && (
        <g>
          {/* Side-parted hair with loose locks framing the face */}
          <path d={`M22 -160C2 -158 -30 -138 -38 -102C-42 -78 -46 -52 ${-50 - s.drag * 14} -22C${-56 - s.drag * 20} -4 ${-60 - s.drag * 24} 6 ${-64 - s.drag * 28} 14C-72 -20 -70 -60 -66 -96C-66 -156 -28 -188 12 -187C52 -186 72 -152 69 -106C68 -80 66 -58 ${62 - s.drag * 5} -36C${60 - s.drag * 8} -24 ${60 - s.drag * 9} -14 ${64 - s.drag * 12} -4C50 -22 52 -60 50 -92C48 -122 40 -146 22 -160Z`} fill={c.hairColor} stroke={c.ink} strokeWidth={4.5} strokeLinejoin="round" />
          <g fill="none" strokeLinecap="round"><path d="M14 -176C-18 -172 -46 -148 -52 -108M22 -170C-4 -164 -34 -146 -44 -112" stroke={c.hairMid} strokeWidth={6} /><path d="M4 -180C-26 -172 -52 -146 -57 -104C-58 -80 -58 -50 -58 -26M32 -176C50 -164 60 -140 60 -108L58 -70" stroke={c.hairLight} strokeWidth={3} opacity={0.85} /></g>
        </g>
      )}
      {c.hair === 'quiff' && (
        <g>
          {/* Faded sides, swept-up quiff */}
          <path d="M-56 -72C-64 -108 -58 -144 -36 -160L-24 -128C-36 -120 -40 -100 -40 -78Z" fill={c.hairMid} stroke={c.ink} strokeWidth={4} strokeLinejoin="round" />
          <path d="M-52 -124C-62 -160 -34 -190 -2 -194C28 -206 66 -194 72 -166C74 -156 68 -146 62 -138C66 -128 62 -118 58 -112C56 -126 48 -136 36 -138C18 -128 -12 -130 -28 -126C-36 -124 -44 -120 -52 -124Z" fill={c.hairColor} stroke={c.ink} strokeWidth={5} strokeLinejoin="round" />
          <g fill="none" strokeLinecap="round"><path d="M-40 -138C-34 -162 -10 -178 18 -180M-22 -138C-8 -158 20 -170 50 -164M6 -138C20 -150 42 -154 60 -148" stroke={c.hairLight} strokeWidth={3.4} /><path d="M-30 -142C-20 -162 6 -174 34 -174" stroke={c.hairMid} strokeWidth={6} /></g>
        </g>
      )}
    </g>
  );
};

/** Draws a solved pose. `between` is painted between body and near arm (held props). */
export const Character = (props) => (props.cast.style === 'webtoon' ? <WebtoonCharacter {...props} /> : <Drawn {...props} />);
const Drawn = ({cast: c, pose: s, groundY, uid, between, light = 0.3, scarf = false}) => {
  const place = `translate(${s.loco.x} ${groundY - s.jump}) scale(${s.scale * s.face} ${s.scale})`;
  const Top = TOPS[c.outfit];
  const Back = HAIR[c.hair]?.back;
  const [nx, ny] = s.neck;
  const rn = c.body.r.neck;
  return (
    <g>
      <ellipse cx={s.loco.x} cy={groundY + 4} rx={92 * s.scale} ry={11 * s.scale} fill="#07060c" opacity={light} />
      <g transform={place}>
        {c.hair === 'bun' && <g transform={headPlace(s, c)}><circle cx={-66} cy={-58} r={33} fill={c.hairColor} stroke={c.ink} strokeWidth={6} /><path d="M-86 -70Q-66 -88 -48 -66M-88 -54Q-70 -66 -54 -40" stroke={c.hairLight} strokeWidth={3} fill="none" strokeLinecap="round" /></g>}
        {Back && <g transform={headPlace(s, c)}><Back s={s} c={c} /></g>}
        {c.hair === 'long' && <BackHair s={s} c={c} uid={uid} />}
        <Arm arm={s.armFar} c={c} far />
        <Leg leg={s.legFar} c={c} far />
        <Leg leg={s.legNear} c={c} />
        <Merged d={bone([nx, ny + 14], [s.head.p[0] - 3, s.head.p[1] - 14], rn + 3, rn)} fill={c.skinDark} ink={c.ink} />
        <g transform={`translate(${pt(s.hip)}) rotate(${s.lean})`}><Top s={s} c={c} id={`${uid}-t`} /></g>
        <Head s={s} c={c} uid={uid} scarf={scarf} />
      </g>
      {between}
      <g transform={place}><Arm arm={s.armNear} c={c} /></g>
    </g>
  );
};
