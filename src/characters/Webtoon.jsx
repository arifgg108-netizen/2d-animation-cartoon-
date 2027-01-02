// Webtoon-drama style: clean coloured line, two-tone cel shading, large expressive eyes, layered hair and a rim light.
// Drop-in for <Character>: a cast with `style: 'webtoon'` is drawn here from the same solved pose.
import React from 'react';
import {clamp, lerp, range, smooth, wobble} from '../engine/math.js';
import {finger, HANDS, headPlace, THUMB} from './Character.jsx';
import {NovaBeard, NovaLids, NovaNose, NovaShade, NOVA_SHAPE, novaHair, novaTops} from './nova.jsx';
import {Beard, FaceExtras, LOOK_SHAPE, moreHair, moreTops} from './webtoonLooks.jsx';

const n1 = (v) => Math.round(v * 100) / 100;
const P = (p) => `${n1(p[0])} ${n1(p[1])}`;
const L2 = (p, q, k) => [lerp(p[0], q[0], k), lerp(p[1], q[1], k)];

// ── Limbs ────────────────────────────────────────────────────────────────────
const limbAt = ([a, b, c], u) => { const r = 0.26; if (u < 1 - r) return L2(a, b, u); if (u > 1 + r) return L2(b, c, u - 1); const p = L2(a, b, 1 - r); const q = L2(b, c, r); const k = (u - 1 + r) / (2 * r); return L2(L2(p, b, k), L2(b, q, k), k); };
const profile = (list, u) => { let i = 0; while (i < list.length - 2 && u > list[i + 1][0]) i++; const [[u0, w0], [u1, w1]] = [list[i], list[i + 1]]; return lerp(w0, w1, smooth(0, 1, clamp((u - u0) / (u1 - u0)))); };
const across = (j, w, u, side) => { const p = limbAt(j, u - 0.02); const q = limbAt(j, u + 0.02); const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; const m = limbAt(j, u); const k = profile(w, u) * side; return [m[0] - ((q[1] - p[1]) / l) * k, m[1] + ((q[0] - p[0]) / l) * k]; };
const ribbon = (j, w, from, to, s0 = -1, s1 = 1) => { const us = range(25).map((i) => lerp(from, to, i / 24)); return `M${us.map((u) => P(across(j, w, u, s0))).join('L')}L${us.reverse().map((u) => P(across(j, w, u, s1))).join('L')}Z`; };
const Limb = ({j, w, from, to, id, fill, shade, line, folds = [], cap, side = 0.25}) => {
  const d = ribbon(j, w, from, to); const e = limbAt(j, from); const r = profile(w, from);
  return (
    <g>
      <clipPath id={id}><path d={d} />{cap && <circle cx={e[0]} cy={e[1]} r={r} />}</clipPath>
      <path d={d} fill={fill} stroke={line} strokeWidth={2.2} strokeLinejoin="round" />{cap && <circle cx={e[0]} cy={e[1]} r={r} fill={fill} />}
      <g clipPath={`url(#${id})`}><path d={ribbon(j, w, from - (cap ? 0.3 : 0), to, side, 1.6)} fill={shade} />{folds.map(([u, k, s = 1], i) => <path key={i} d={`M${P(across(j, w, u, s))}Q${P(across(j, w, u + k * 0.2, s * 0.2))} ${P(across(j, w, u + k, s * -0.3))}`} stroke={line} strokeWidth={1.6} fill="none" strokeLinecap="round" opacity={0.65} />)}</g>
    </g>
  );
};
const Hand = ({arm, c, far}) => {
  const {wrist, angle, hand} = arm; if (hand === 'pocket') return null;
  const f = HANDS[hand]; const r = c.sex === 'f' ? 3 : 3.9;
  const d = `M6.5 -7C9 6 11 14 9.5 24C6 28 -4 28 -9 24C-11 15 -9 5 -6.5 -7Z${f.map((q) => finger(q, r)).join('')}${finger(THUMB[hand], r + 0.3)}`;
  return (
    <g transform={`translate(${P(wrist)}) rotate(${-angle}) scale(${c.body.hand} ${c.body.hand * 1.06})`}>
      <path d={d} fill={c.line} stroke={c.line} strokeWidth={2.8} strokeLinejoin="round" /><path d={d} fill={far ? c.skinDark : c.skin} />{!far && <path d="M3 -6C8 6 7 16 4 26L12 26V-6Z" fill={c.skinDark} opacity={0.7} />}
      {f.slice(1).map((q, i) => <path key={i} d={`M${(f[i][0] + q[0]) / 2} ${q[1] - 1}L${(f[i][2] + q[2]) / 2} ${q[3] - 1}`} stroke={c.line} strokeWidth={1} strokeLinecap="round" opacity={0.6} />)}
      {c.sex === 'f' && f.map((q, i) => <ellipse key={i} cx={q[4]} cy={q[5] + 0.8} rx={1.7} ry={2.6} fill={c.lip} />)}
    </g>
  );
};
const Arm = ({arm, c, uid, far}) => {
  const j = [arm.sh, arm.elbow, arm.wrist]; const f = c.sex === 'f'; const id = `${uid}-a${far ? 'f' : 'n'}`;
  const skin = f ? [[0, 12.5], [0.5, 11], [1, 9], [1.3, 9.6], [2, 6]] : [[0, 20], [0.5, 19], [1, 14.5], [1.32, 16], [2, 9.5]];
  const W = f ? [[0, 14.5], [0.6, 13], [1, 11.5], [2, 9]] : [[0, 22], [0.45, 22.5], [1, 19], [1.3, 19], [2, 14]];
  if (!f && (c.outfit !== 'shirt' || c.look?.nova)) { W[0] = [0, 16]; W.splice(1, 1, [0.34, 21.5], [0.6, 21]); } // set-in sleeve: no puff above the shoulder seam
  const [cl, sh] = f ? [c.blouse, c.blouseDark] : [c.main, c.mainDark];
  const cuff = (u, col, w) => <path d={`M${P(across(j, W, u, -1.08))}L${P(across(j, W, u, 1.08))}`} stroke={col} strokeWidth={w} />;
  return (
    <g>
      <Hand arm={arm} c={c} far={far} />
      <Limb j={j} w={skin} from={Math.max(0.1, c.sleeve - 0.25)} to={2} id={`${id}s`} fill={far ? c.skinDark : c.skin} shade={far ? c.skinDeep : c.skinDark} line={c.line} />
      {f && !c.plain && [1.8, 1.85, 1.9].map((u) => <path key={u} d={`M${P(across(j, skin, u, -1.25))}L${P(across(j, skin, u, 1.25))}`} stroke={c.gold} strokeWidth={2.2} strokeLinecap="round" />)}
      {!f && !far && <g><path d={`M${P(across(j, skin, 1.86, -1.12))}L${P(across(j, skin, 1.86, 1.12))}`} stroke="#22252e" strokeWidth={7} /><circle cx={across(j, skin, 1.86, -0.5)[0]} cy={across(j, skin, 1.86, -0.5)[1]} r={6} fill="#e9edf2" stroke={c.gold} strokeWidth={2} /></g>}
      <Limb j={j} w={W} from={0} to={c.sleeve} id={`${id}c`} cap fill={far ? sh : cl} shade={far ? c.clothDeep : sh} line={c.ink} folds={[[0.3, 0.18, -1], [0.62, 0.15], [0.82, 0.12], [0.98, 0.1]]} />
      {cuff(c.sleeve - 0.01, c.ink, f ? 2 : 13)}{cuff(c.sleeve - 0.01, f ? c.gold : far ? sh : c.mainLight, f ? 4 : 9)}
    </g>
  );
};
const Leg = ({leg, c, uid, far}) => {
  const j = [leg.hip, leg.knee, leg.ankle]; const f = c.sex === 'f';
  const W = [[0, 31], [0.4, 28], [1, 20], [1.3, 19.5], [2, 14.5]];
  const shoe = far ? c.shoeDark : c.shoe;
  return (
    <g>
      <g transform={`translate(${P(leg.ankle)}) rotate(${leg.rot})`}>
        {f ? <g><path d="M-9 -30L-10 8C-4 16 12 26 32 28C38 28 40 24 33 20C20 13 12 0 9 -30Z" fill={far ? c.skinDark : c.skin} stroke={c.line} strokeWidth={2} /><path d="M-13 4C-14 14 -13 22 -13 33H-9C-8 24 -5 19 2 22C12 28 22 33 38 33C46 33 44 25 31 20C28 26 8 24 -13 4Z" fill={shoe} stroke={c.ink} strokeWidth={2} strokeLinejoin="round" /></g>
          : <g><path d="M-16 -12C-19 6 -21 18 -20 27H52C55 17 42 11 29 6C20 2 15 -4 13 -13Z" fill={shoe} stroke={c.ink} strokeWidth={2.2} strokeLinejoin="round" /><path d="M-20 23H53" stroke={c.ink} strokeWidth={6} /><path d="M20 6Q34 9 44 16" stroke="#fff" strokeWidth={2.4} opacity={0.45} fill="none" strokeLinecap="round" /></g>}
      </g>
      {(!f || c.legs) && <Limb j={j} w={f ? [[0, 27], [0.4, 24], [1, 16], [1.3, 15.5], [2, 11]] : W} from={0} to={1.96} id={`${uid}-l${far ? 'f' : 'n'}`} cap fill={far ? c.legsDark : c.legs} shade={far ? c.legsDeep : c.legsDark} line={c.ink} folds={[[0.96, 0.08], [1.06, 0.08], [1.82, 0.06], [1.88, 0.05, -1]]} />}
      {!f && !far && <path d={`M${P(across(j, W, 0.12, -0.35))}L${P(across(j, W, 0.95, -0.2))}L${P(across(j, W, 1.9, -0.2))}`} stroke={c.legsLight} strokeWidth={2} fill="none" opacity={0.6} />}
    </g>
  );
};

// ── Clothes ──────────────────────────────────────────────────────────────────
const Cel = ({d, id, fill, line, children, w = 2.4}) => <g><clipPath id={id}><path d={d} /></clipPath><path d={d} fill={fill} /><g clipPath={`url(#${id})`}>{children}</g><path d={d.replace(/Z$/, '')} fill="none" stroke={line} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" /></g>;
const Line = ({d, c, w = 1.8, o = 0.7}) => <path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" opacity={o} />;
const Shirt = ({s, c, uid}) => {
  const H = c.body.torso; const f = s.flap * 2;
  const d = `M-22 ${-H}C-40 ${-H + 7} -66 ${-H + 9} -78 ${-H + 30}C-76 -128 -62 -76 -49 -8Q0 ${6 + f} 47 -8C54 -76 66 -128 70 ${-H + 30}C62 ${-H + 9} 46 ${-H + 7} 30 ${-H}Z`;
  return (
    <g>
      <path d="M-49 -12H47L50 26Q0 44 -50 26Z" fill={c.legs} /><path d="M14 -10L20 40H52V-10Z" fill={c.legsDark} />
      <Cel d={d} id={`${uid}-sh`} fill={c.main} line={c.ink}>
        <path d={`M-90 ${-H}H-46C-58 -150 -46 -80 -38 20H-90Z`} fill={c.mainDark} /><path d={`M90 ${-H}L48 ${-H + 10}C42 -130 38 -100 30 -70C34 -40 30 -20 26 20H90Z`} fill={c.mainDark} />
        
        <Line c={c.ink} d="M-48 -30C-36 -26 -26 -34 -20 -44M-44 -14C-30 -14 -18 -20 -10 -30M44 -34C34 -30 30 -36 28 -44M-58 -120C-50 -112 -44 -110 -38 -110M56 -122C48 -112 44 -110 38 -112" />
        <Line c={c.ink} d={`M15 ${-H + 66}C17 -80 15 -30 13 4`} o={0.85} />{[-128, -94, -60, -26].map((y) => <circle key={y} cx={20} cy={y} r={2.4} fill={c.mainLight} stroke={c.ink} strokeWidth={1.1} />)}
        <path d={`M-14 ${-H - 6}L17 ${-H + 70}L34 ${-H - 6}Z`} fill={c.skin} /><path d={`M-14 ${-H - 6}L17 ${-H + 70}L12 ${-H + 30}Q2 ${-H + 22} 34 ${-H + 8}V${-H - 6}Z`} fill={c.skinDark} />
      </Cel>
      <path d={`M-20 ${-H - 15}C-28 ${-H - 4} -30 ${-H + 4} -33 ${-H + 14}L-7 ${-H + 48}L15 ${-H + 60}C4 ${-H + 34} -8 ${-H + 12} -20 ${-H - 15}Z`} fill={c.mainLight} stroke={c.ink} strokeWidth={2.2} strokeLinejoin="round" /><path d={`M34 ${-H - 15}C42 ${-H - 4} 43 ${-H + 4} 46 ${-H + 13}L30 ${-H + 46}L18 ${-H + 60}C26 ${-H + 34} 32 ${-H + 12} 34 ${-H - 15}Z`} fill={c.main} stroke={c.ink} strokeWidth={2.2} strokeLinejoin="round" />
      <path d="M-50 -14Q0 -1 48 -14V0Q0 13 -50 0Z" fill="#2a1c19" stroke={c.ink} strokeWidth={2} /><rect x={6} y={-7} width={20} height={14} rx={2.5} fill="none" stroke={c.gold} strokeWidth={3} />
    </g>
  );
};
const Saree = ({s, c, uid}) => {
  const H = c.body.torso; const feet = [s.legNear.ankle, s.legFar.ankle, s.legNear.knee, s.legFar.knee].map((p) => p[0] - s.hip[0]);
  const w = wobble(s.t * 1.2, 4) * 5; const b = -s.drag * 60 + s.flap * 8;
  const l = Math.min(...feet, -10) - 32 + Math.min(0, b * 0.5); const r = Math.max(...feet, 10) + 38; const y = c.body.hip - 20;
  const top = `M-14 ${-H}C-28 ${-H + 7} -43 ${-H + 9} -49 ${-H + 25}C-49 -128 -39 -104 -30 -80L28 -80C38 -102 48 -122 46 -138C47 -154 46 -164 43 ${-H + 24}C39 ${-H + 9} 29 ${-H + 6} 20 ${-H}Z`;
  const skirt = `M-29 -84C-31 -58 -47 -34 -46 2C-46 90 ${l + 16} 220 ${l} ${y}Q${lerp(l, r, 0.3)} ${y + 13 + w} ${lerp(l, r, 0.55)} ${y + 5}T${r} ${y - 3}C${r - 14} 220 45 90 43 2C43 -34 30 -58 28 -84Z`;
  const kn = [s.legFar.knee[0] - s.hip[0], s.legFar.knee[1] - s.hip[1]]; const an = [s.legFar.ankle[0] - s.hip[0], s.legFar.ankle[1] - s.hip[1]];
  if (s.floor) { // sitting on the ground, legs folded to one side under the saree
    const g = -s.hip[1]; const m = Math.max(0, g - 63);
    const pool = `M-29 -84C-40 -52 -66 -22 ${-78} ${g - 44}C${-150 + m * 0.5} ${g - 36} ${-196 + m * 0.6} ${g - 20} ${-190 + m * 0.6} ${g}Q-40 ${g + 13} ${144 - m * 0.4} ${g + 1}C${176 - m * 0.4} ${g - 6} ${164 - m * 0.4} ${g - 40} ${120 - m * 0.3} ${g - 50}C80 ${g - 62 - m * 0.2} 46 -42 28 -84Z`;
    return (
      <g>
        <Cel d={`M-46 ${-H + 16}C-66 -126 -84 -40 -112 ${g - 24}L-52 ${g - 18}C-36 -20 -26 -110 -18 ${-H + 10}Z`} id={`${uid}-an`} fill={c.sheer} line={c.ink} />
        <Cel d={top} id={`${uid}-blouse`} fill={c.blouse} line={c.ink}><path d={`M-20 ${-H - 5}C-12 ${-H + 22} 0 ${-H + 34} 11 ${-H + 36}C21 ${-H + 30} 27 ${-H + 16} 27 ${-H - 5}Z`} fill={c.skinDark} /></Cel>
        <Cel d={pool} id={`${uid}-sk`} fill={c.main} line={c.ink}><path d={`M-90 -20C-60 ${g - 30} 40 ${g - 14} 160 ${g - 22}V${g + 30}H-210V${g - 10}Z`} fill={c.mainDark} /><Line c={c.ink} d={`M-30 -44C0 ${g - 50} 60 ${g - 44} 116 ${g - 34}M-60 -4C-20 ${g - 24} 40 ${g - 22} 100 ${g - 16}M-150 ${g - 14}Q-90 ${g - 24} -40 ${g - 12}`} /><path d={`M34 -60C50 ${g - 66} 90 ${g - 50} 122 ${g - 42}`} stroke={c.mainLight} strokeWidth={7} opacity={0.6} fill="none" strokeLinecap="round" /><path d={`M-200 ${g - 3}Q-40 ${g + 10} 170 ${g - 4}`} stroke={c.gold} strokeWidth={9} fill="none" /></Cel>
        <Cel d={`M-49 ${-H + 27}C-44 ${-H + 9} -30 ${-H + 4} -16 ${-H + 5}C-6 -152 24 -128 45 -102C46 -76 40 -58 41 -30C22 -52 -10 -66 -31 -84C-36 -104 -50 -130 -49 ${-H + 27}Z`} id={`${uid}-dr`} fill={c.main} line={c.ink}><path d={`M-60 ${-H}L-36 ${-H + 12}C-36 -120 -4 -84 44 -52V-20L-60 -80Z`} fill={c.mainDark} /><Line c={c.ink} d={`M-30 ${-H + 9}C-24 -134 10 -100 43 -76M-40 ${-H + 14}C-36 -122 -10 -86 42 -52`} /><path d={`M-17 ${-H + 5}C-7 -152 23 -128 45 -102`} stroke={c.gold} strokeWidth={8} fill="none" /></Cel>
      </g>
    );
  }
  if (s.sit > 40) {
    const [kx, ky] = kn; const [ax, ay] = an; const by = ay + 20;
    const lap = `M-29 -84C-34 -58 -62 -38 -64 -4C-66 22 -40 44 0 46C50 50 ${kx - 70} ${ky + 50} ${kx - 52} ${ky + 62}C${kx - 60} ${ky + 110} ${ax - 52} ${by - 40} ${ax - 50} ${by}Q${ax} ${by + 12 + w} ${ax + 46} ${by - 2}C${ax + 40} ${by - 60} ${kx + 34} ${ky + 60} ${kx + 27} ${ky + 8}C${kx + 22} ${ky - 26} ${kx - 20} ${ky - 36} ${kx - 60} ${ky - 32}C70 -40 38 -50 28 -84Z`;
    return (
      <g>
        <Cel d={`M-46 ${-H + 16}C-66 -126 -74 -40 -84 26L-40 40C-34 -20 -26 -110 -18 ${-H + 10}Z`} id={`${uid}-an`} fill={c.sheer} line={c.ink}><path d="M-90 10L-30 24" stroke={c.gold} strokeWidth={10} /></Cel>
        <Cel d={top} id={`${uid}-blouse`} fill={c.blouse} line={c.ink}><path d={`M-20 ${-H - 5}C-12 ${-H + 22} 0 ${-H + 34} 11 ${-H + 36}C21 ${-H + 30} 27 ${-H + 16} 27 ${-H - 5}Z`} fill={c.skinDark} /></Cel>
        <Cel d={lap} id={`${uid}-sk`} fill={c.main} line={c.ink}>
          <path d={`M-70 -20C-40 20 40 34 ${kx - 50} ${ky + 34}C${kx - 30} ${ky + 90} ${ax - 26} ${by - 60} ${ax - 20} ${by + 20}H${ax - 80}L${kx - 90} ${ky + 70}L-70 60Z`} fill={c.mainDark} />
          {[0, 1, 2].map((i) => <path key={i} d={`M${kx - 30 + i * 16} ${ky + 4}C${kx - 22 + i * 14} ${ky + 60} ${ax - 14 + i * 18} ${by - 70} ${ax - 12 + i * 20} ${by + 10}`} stroke={c.mainDark} strokeWidth={5} fill="none" />)}
          <Line c={c.ink} d={`M-30 -40C0 -20 50 -22 80 -30M-46 -10C0 14 60 6 110 0M20 -58C40 -44 70 -40 96 -40M${kx - 40} ${ky + 20}Q${kx - 60} ${ky + 34} ${kx - 90} ${ky + 34}`} />
          <path d={`M30 -56C60 -42 ${kx - 60} ${ky - 26} ${kx - 14} ${ky - 18}`} stroke={c.mainLight} strokeWidth={7} opacity={0.6} fill="none" strokeLinecap="round" /><path d={`M${ax - 60} ${by - 8}Q${ax} ${by + 4 + w} ${ax + 60} ${by - 10}`} stroke={c.gold} strokeWidth={13} fill="none" />
        </Cel>
        <Cel d={`M-49 ${-H + 27}C-44 ${-H + 9} -30 ${-H + 4} -16 ${-H + 5}C-6 -152 24 -128 45 -102C46 -76 40 -58 41 -30C22 -52 -10 -66 -31 -84C-36 -104 -50 -130 -49 ${-H + 27}Z`} id={`${uid}-dr`} fill={c.main} line={c.ink}><path d={`M-60 ${-H}L-36 ${-H + 12}C-36 -120 -4 -84 44 -52V-20L-60 -80Z`} fill={c.mainDark} /><Line c={c.ink} d={`M-30 ${-H + 9}C-24 -134 10 -100 43 -76M-40 ${-H + 14}C-36 -122 -10 -86 42 -52`} /><path d={`M-17 ${-H + 5}C-7 -152 23 -128 45 -102`} stroke={c.gold} strokeWidth={8} fill="none" /></Cel>
      </g>
    );
  }
  const bx = -66 + b; // tail of the anchal, trailing behind
  return (
    <g>
      <Cel d={`M-46 ${-H + 16}C-62 -126 ${-58 + b * 0.3} -30 ${bx - 10 + w} 176L${bx + 44 + w} 184C${-36 + b * 0.3} 40 -26 -110 -18 ${-H + 10}Z`} id={`${uid}-an`} fill={c.sheer} line={c.ink}><path d={`M-40 ${-H}C-40 -60 ${-30 + b * 0.3} 40 ${bx + 24 + w} 190H${bx + 60}V-100Z`} fill={c.mainDark} /><path d={`M${bx - 20 + w} 160L${bx + 54 + w} 168`} stroke={c.gold} strokeWidth={13} /><Line c={c.ink} d={`M-46 -120C-50 -20 ${-50 + b * 0.3} 60 ${bx + 6 + w} 150`} /></Cel>
      <Cel d={top} id={`${uid}-blouse`} fill={c.blouse} line={c.ink}><path d={`M-60 ${-H}H-34C-36 -130 -22 -110 -20 -76H-60Z`} fill={c.blouseDark} /><path d={`M-20 ${-H - 5}C-12 ${-H + 26} 0 ${-H + 42} 11 ${-H + 44}C21 ${-H + 38} 27 ${-H + 20} 27 ${-H - 5}Z`} fill={c.skin} /><path d={`M-19 ${-H}C-12 ${-H + 26} 0 ${-H + 42} 11 ${-H + 44}C21 ${-H + 38} 27 ${-H + 20} 26 ${-H}`} fill="none" stroke={c.gold} strokeWidth={3.4} /><path d={`M-18 ${-H - 5}C-12 ${-H + 18} -2 ${-H + 30} 6 ${-H + 34}Q-2 ${-H + 12} 27 ${-H + 5}V${-H - 5}Z`} fill={c.skinDark} /></Cel>
      {!c.plain && <g><path d={`M-10 ${-H + 4}Q2 ${-H + 32} 10 ${-H + 32}Q18 ${-H + 28} 22 ${-H + 4}`} stroke={c.gold} strokeWidth={1.8} fill="none" /><path d={`M10 ${-H + 32}l-3 6l3 6l3 -6z`} fill={c.lip} stroke={c.gold} strokeWidth={1.2} /></g>}
      <Cel d={skirt} id={`${uid}-sk`} fill={c.main} line={c.ink}>
        <path d={`M-60 -90H-20C-30 -20 ${l + 34} 200 ${l + 28} ${y + 30}H${l - 30}Z`} fill={c.mainDark} />{range(5).map((i) => <path key={i} d={`M${6 + i * 5} -70Q${8 + i * 7} 140 ${lerp(l, r, 0.5 + i * 0.1)} ${y + 20}L${lerp(l, r, 0.545 + i * 0.1)} ${y + 20}Q${12 + i * 7} 140 ${8 + i * 5} -70Z`} fill={c.mainDark} />)}
        <path d={`M-8 -40C-14 80 ${lerp(l, r, 0.34)} 220 ${lerp(l, r, 0.34)} ${y}`} stroke={c.mainLight} strokeWidth={7} fill="none" opacity={0.55} strokeLinecap="round" /><path d={`M${l - 6} ${y - 6}Q${lerp(l, r, 0.3)} ${y + 6 + w} ${lerp(l, r, 0.55)} ${y - 3}T${r + 6} ${y - 10}`} stroke={c.gold} strokeWidth={15} fill="none" /><path d={`M${l - 6} ${y - 24}Q${lerp(l, r, 0.3)} ${y - 12 + w} ${lerp(l, r, 0.55)} ${y - 21}T${r + 6} ${y - 28}`} stroke={c.gold} strokeWidth={2} fill="none" />
      </Cel>
      <Cel d={`M-49 ${-H + 27}C-44 ${-H + 9} -30 ${-H + 4} -16 ${-H + 5}C-6 -152 24 -128 45 -102C46 -76 40 -58 41 -30C22 -52 -10 -66 -31 -84C-36 -104 -50 -130 -49 ${-H + 27}Z`} id={`${uid}-dr`} fill={c.main} line={c.ink}><path d={`M-60 ${-H}L-36 ${-H + 12}C-36 -120 -4 -84 44 -52V-20L-60 -80Z`} fill={c.mainDark} /><Line c={c.ink} d={`M-30 ${-H + 9}C-24 -134 10 -100 43 -76M-40 ${-H + 14}C-36 -122 -10 -86 42 -52`} /><path d={`M-17 ${-H + 5}C-7 -152 23 -128 45 -102`} stroke={c.gold} strokeWidth={8} fill="none" /></Cel>
    </g>
  );
};
/** Printed kameez with a dupatta thrown over both shoulders. */
const Kameez = ({s, c, uid}) => {
  const H = c.body.torso; const kn = [s.legNear.knee[0] - s.hip[0], s.legFar.knee[0] - s.hip[0]]; const b = -s.drag * 40 + s.flap * 6; const w = wobble(s.t * 1.3, 5) * 4;
  const l = Math.min(...kn, -8) - 34 + Math.min(0, b); const r = Math.max(...kn, 8) + 32; const y = 172 + s.flap * 5;
  const d = `M-14 ${-H}C-28 ${-H + 7} -43 ${-H + 9} -49 ${-H + 25}C-49 -128 -38 -104 -31 -80C-32 -54 -46 -30 -45 4C-46 60 ${l + 6} 110 ${l} ${y}Q${(l + r) / 2} ${y + 14 + w} ${r} ${y - 4}C${r - 6} 110 44 60 42 4C42 -30 30 -56 28 -80C38 -102 48 -122 46 -138C47 -154 46 -164 43 ${-H + 24}C39 ${-H + 9} 29 ${-H + 6} 20 ${-H}Z`;
  return (
    <g>
      <Cel d={d} id={`${uid}-km`} fill={c.main} line={c.ink}>
        <path d={`M-70 ${-H}H-30C-36 -120 -16 -90 -20 -60C-34 0 ${l + 30} 110 ${l + 26} ${y + 20}H${l - 30}Z`} fill={c.mainDark} />{[0.36, 0.56, 0.76].map((k) => <path key={k} d={`M${lerp(-28, 28, k)} -58Q${lerp(-38, 40, k)} 50 ${lerp(l, r, k)} ${y + 12}`} stroke={c.mainDark} strokeWidth={5} fill="none" />)}
        {range(22).map((i) => <circle key={i} cx={-34 + ((i * 29) % 74)} cy={-150 + i * 14.5} r={3} fill={c.gold} opacity={0.85} />)}<path d={`M${l - 6} ${y - 6}Q${(l + r) / 2} ${y + 8 + w} ${r + 6} ${y - 10}`} stroke={c.gold} strokeWidth={12} fill="none" />
        <path d={`M-20 ${-H - 5}C-12 ${-H + 20} 0 ${-H + 32} 10 ${-H + 33}C20 ${-H + 28} 27 ${-H + 14} 27 ${-H - 5}Z`} fill={c.skinDark} />
      </Cel>
      <Cel d={`M-47 ${-H + 22}C-60 -120 ${-60 + b * 0.4} -20 ${-68 + b + w} 96L${-32 + b + w} 102C${-36 + b * 0.4} -10 -26 -110 -22 ${-H + 14}Z`} id={`${uid}-du`} fill={c.scarfDark} line={c.ink} />
      <Cel d={`M-49 ${-H + 24}C-44 ${-H + 7} -28 ${-H + 3} -17 ${-H + 7}C-8 ${-H + 44} 18 ${-H + 44} 23 ${-H + 7}C34 ${-H + 4} 42 ${-H + 10} 46 ${-H + 24}C38 -118 14 -104 -4 -106C-26 -108 -44 -130 -49 ${-H + 24}Z`} id={`${uid}-dv`} fill={c.scarf} line={c.ink}><Line c={c.ink} d={`M-38 ${-H + 26}C-26 -128 6 -118 38 ${-H + 34}M-28 ${-H + 18}C-16 -140 12 -132 30 ${-H + 20}`} /></Cel>
    </g>
  );
};
const TOPS = {shirt: Shirt, saree: Saree, kameez: Kameez, ...moreTops({Cel, Line})};
Object.assign(TOPS, novaTops({Cel, Line, base: TOPS}));

// ── Hair: tapered locks, each one filled, lined and lit ──────────────────────
/** lock = [x0,y0, x1,y1, x2,y2, x3,y3, width, tone 0..2] */
const Lock = ({l, c, sway = 0, shine}) => {
  const q = range(4).map((i) => [l[i * 2] + sway * Math.max(0, (l[i * 2 + 1] + 130) / 190) ** 2, l[i * 2 + 1]]);
  const W = l[8]; const at = (u) => { const v = 1 - u; return [0, 1].map((k) => v ** 3 * q[0][k] + 3 * v * v * u * q[1][k] + 3 * v * u * u * q[2][k] + u ** 3 * q[3][k]); };
  const side = (u, s) => { const a = at(Math.max(0, u - 0.02)); const b = at(Math.min(1, u + 0.02)); const n = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; const w = W * (u < 0.35 ? lerp(0.55, 1, Math.sin((u / 0.35) * Math.PI / 2)) : Math.cos(((u - 0.35) / 0.65) * Math.PI / 2) ** 0.8) * s; const p = at(u); return [p[0] - ((b[1] - a[1]) / n) * w, p[1] + ((b[0] - a[0]) / n) * w]; };
  const us = range(33).map((i) => i / 32);
  const band = (u0, u1, s0, s1) => { const v = range(9).map((i) => lerp(u0, u1, i / 8)); return `M${v.map((u, i) => P(side(u, lerp((s0 + s1) / 2, s0, Math.sin((i / 8) * Math.PI))))).join('L')}L${v.map((u, i) => P(side(u, lerp((s0 + s1) / 2, s1, Math.sin((i / 8) * Math.PI))))).reverse().join('L')}Z`; };
  return (
    <g>
      <path d={`M${us.map((u) => P(side(u, -1))).join('L')}L${[...us].reverse().map((u) => P(side(u, 1))).join('L')}Z`} fill={[c.hairDeep, c.hairColor, c.hairMid][l[9] ?? 1]} stroke={c.hairLine} strokeWidth={1.7} strokeLinejoin="round" />
      <path d={band(0.12, 0.95, 0.25, 0.92)} fill={c.hairDeep} opacity={0.55} />
      {shine && <path d={band(shine[0], shine[1], -0.75, 0.1)} fill={c.hairLight} />}{shine && <path d={band(shine[0] + 0.05, shine[1] - 0.05, 0.3, 0.55)} fill={c.hairLight} />}
    </g>
  );
};
const Locks = ({list, c, sway, shine}) => list.map((l, i) => <Lock key={i} l={l} c={c} sway={sway * (0.85 + (i % 3) * 0.15)} shine={l[10] === 0 ? null : shine} />);
const HAIR = {
  /** Grey hair, parted in the middle, under the end of the saree. */
  veil: {
    back: ({c, sw}) => (<g>
      <path d={`M-30 -200C-96 -190 -104 -110 -88 -50C-82 -10 ${-104 + sw * 0.2} 30 ${-96 + sw * 0.3} 78C-40 100 40 90 66 60C74 10 62 -40 68 -100C70 -160 40 -210 -30 -200Z`} fill={c.mainDark} stroke={c.ink} strokeWidth={2.4} />
      <path d="M-60 -60C-64 0 -40 40 -20 62L44 50C56 10 52 -30 54 -70Z" fill={c.clothDeep} />
    </g>),
    front: ({c, sw}) => (<g>
      <path d="M12 -182C-28 -186 -58 -150 -50 -84C-44 -108 -30 -132 -6 -146C6 -153 12 -160 14 -168C18 -158 30 -150 42 -138C52 -126 56 -110 58 -90C68 -140 52 -182 12 -182Z" fill={c.hairColor} stroke={c.hairLine} strokeWidth={1.8} />
      <path d="M8 -172C-20 -166 -40 -138 -45 -104M2 -166C-14 -158 -30 -140 -38 -118M22 -170C40 -160 52 -138 55 -112M20 -162C34 -152 44 -140 50 -124" stroke={c.hairLight} strokeWidth={2.6} fill="none" strokeLinecap="round" /><path d="M10 -174C-16 -172 -40 -152 -48 -116M24 -172C44 -164 56 -146 58 -118" stroke={c.hairDeep} strokeWidth={1.5} fill="none" strokeLinecap="round" />
      <path d={`M14 -180C-26 -178 -52 -146 -52 -92C-54 -50 ${-60 + sw * 0.15} -20 ${-72 + sw * 0.25} 28C-92 0 -94 -50 -92 -96C-92 -170 -46 -214 14 -210C62 -208 86 -168 80 -110C78 -80 ${72 + sw * 0.1} -50 ${76 + sw * 0.15} -14C62 -34 60 -64 61 -92C62 -146 44 -178 14 -180Z`} fill={c.main} stroke={c.ink} strokeWidth={2.4} strokeLinejoin="round" />
      <path d={`M14 -184C-30 -182 -57 -148 -57 -92C-59 -50 ${-66 + sw * 0.15} -20 ${-74 + sw * 0.25} 16M14 -184C48 -182 65 -148 65 -92C64 -66 66 -46 72 -28`} stroke={c.gold} strokeWidth={6.5} fill="none" strokeLinecap="round" />
      <path d="M-76 -110C-76 -160 -44 -196 4 -200M-82 -70C-84 -50 -82 -30 -78 -16" stroke={c.mainLight} strokeWidth={5} opacity={0.6} fill="none" strokeLinecap="round" /><path d="M-66 -60C-72 -110 -60 -160 -20 -188M30 -196C60 -186 74 -150 72 -112" stroke={c.mainDark} strokeWidth={3} fill="none" strokeLinecap="round" />
    </g>),
  },
  braid: {
    front: ({c, sw}) => (<g>
      <path d="M-48 -56C-72 -84 -72 -150 -38 -184C-4 -208 58 -204 70 -150C76 -120 70 -92 62 -72C60 -104 48 -136 18 -154C-10 -146 -36 -126 -43 -96C-46 -82 -46 -70 -48 -56Z" fill={c.hairColor} stroke={c.hairLine} strokeWidth={2} />
      <Locks c={c} sway={sw * 0.2} shine={[0.2, 0.42]} list={[[14, -190, -50, -200, -80, -130, -54, -58, 15, 1], [16, -178, -28, -178, -60, -130, -48, -72, 11, 2], [18, -190, 66, -192, 80, -130, 62, -70, 12, 1], [18, -172, 46, -160, 60, -120, 57, -84, 8, 2]]} />
      {range(9).map((i) => { const u = i / 8; const x = -58 + sw * u * u * 1.2 + Math.sin(u * 2) * 6; const y = -52 + u * 205; const q = 16 - u * 6; return <g key={i} transform={`translate(${n1(x)} ${n1(y)})`}><path d={`M0 -15C${q} -18 ${q + 4} 3 0 17C${-q - 4} 3 ${-q} -18 0 -15Z`} fill={i % 2 ? c.hairMid : c.hairColor} stroke={c.hairLine} strokeWidth={1.8} /><path d={`M${-q * 0.6} -7Q-1 2 0 13`} stroke={c.hairLight} strokeWidth={2} fill="none" opacity={0.6} /></g>; })}
      <g transform={`translate(${n1(-53 + sw * 1.3)} 164)`}><path d="M-7 -6H7L5 4H-5Z" fill={c.lip} stroke={c.hairLine} strokeWidth={1.4} /><path d="M-5 4C-11 18 -5 28 0 34C6 26 10 16 5 4Z" fill={c.hairColor} stroke={c.hairLine} strokeWidth={1.8} /></g>
      <path d={`M-44 -84Q-50 -58 ${n1(-40 + sw * 0.15)} -34M58 -84Q64 -60 ${n1(56 + sw * 0.15)} -40`} stroke={c.hairColor} strokeWidth={2.4} fill="none" strokeLinecap="round" />
    </g>),
  },
  waves: {
    back: ({c, sw}) => (<g>
      <path d={`M-54 -130C-74 -90 -66 -30 -72 30C-60 84 50 80 66 30C64 -30 72 -90 60 -130Z`} fill={c.hairDeep} />
      <Locks c={c} sway={sw} list={[[56, -150, 96, -60, 40, -10, 84, 84, 18, 0, 0], [44, -120, 76, -20, 14, 40, 66, 128, 19, 0, 0], [-46, -130, -104, -40, -22, 50, -92, 142, 24, 0, 0], [20, -60, 48, 20, -4, 70, 36, 148, 19, 0, 0], [-20, -60, -60, 20, 16, 80, -34, 166, 23, 0, 0], [-54, -110, -114, -20, -38, 40, -106, 106, 19, 1, 0]]} />
    </g>),
    front: ({c, sw}) => (<g>
      <path d="M-52 -78C-74 -146 -48 -203 12 -203C68 -203 84 -146 64 -82C63 -114 50 -142 20 -158C-8 -154 -38 -130 -45 -96Z" fill={c.hairColor} stroke={c.hairLine} strokeWidth={2} />
      <Locks c={c} sway={sw} shine={[0.16, 0.34]} list={[
        [10, -196, 92, -206, 78, -100, 78, -28, 14, 1], [14, -188, 88, -180, 62, -70, 76, 52, 12, 2], [22, -172, 62, -168, 62, -118, 64, -62, 7, 1],
        [22, -196, -74, -212, -76, -110, -70, -20, 18, 1], [22, -187, -72, -196, -46, -70, -72, 78, 17, 2], [21, -178, -34, -186, -72, -100, -44, 14, 13, 1], [22, -169, -8, -170, -44, -140, -44, -72, 9, 2]]} />
      <path d={`M-44 -92C-56 -60 ${-36 + sw * 0.2} -40 ${-50 + sw * 0.3} -4M54 -96C66 -70 ${50 + sw * 0.2} -50 ${62 + sw * 0.3} -20`} stroke={c.hairColor} strokeWidth={2.4} fill="none" strokeLinecap="round" />
    </g>),
  },
  tousled: {
    back: ({c, sw}) => <Locks c={c} sway={sw * 0.2} list={[[-44, -116, -62, -90, -58, -64, -48, -42, 9, 0, 0], [-36, -100, -52, -70, -48, -48, -38, -28, 8, 0, 0]]} />,
    front: ({c, sw}) => (<g>
      <path d="M-44 -66C-60 -88 -72 -150 -34 -186C0 -210 60 -200 68 -150C72 -128 66 -112 60 -98C58 -116 52 -130 44 -138C20 -146 -16 -146 -34 -130C-42 -112 -42 -90 -44 -66Z" fill={c.hairColor} stroke={c.hairLine} strokeWidth={2} />
      <Locks c={c} sway={sw * 0.35} shine={[0.24, 0.48]} list={[
        [-14, -178, 6, -222, 64, -208, 76, -146, 13, 1, 0], [-14, -192, -54, -190, -76, -140, -64, -96, 14, 1, 0], [-20, -178, -56, -160, -66, -110, -50, -62, 14, 0, 0], [10, -196, -30, -216, -74, -186, -78, -134, 14, 1, 0],
        [24, -196, 60, -206, 86, -168, 72, -118, 14, 1, 0], [20, -186, 60, -186, 72, -140, 60, -88, 12, 2],
        [2, -192, -36, -186, -58, -140, -46, -92, 14, 2], [8, -192, 48, -186, 60, -148, 46, -108, 14, 1], [6, -194, 34, -180, 42, -146, 24, -106, 14, 2], [4, -194, 14, -172, 16, -142, -2, -102, 14, 1], [0, -194, -10, -170, -14, -142, -28, -98, 14, 2]]} />
    </g>),
  },
};

Object.assign(HAIR, moreHair({Locks}), novaHair);

// ── Face ─────────────────────────────────────────────────────────────────────
const SHAPE = {
  f: 'M-46 -104C-50 -152 -22 -177 10 -176C40 -175 56 -150 55 -114C55 -104 52 -96 52.5 -86C53 -72 50 -56 44 -42C37 -26 28 -11 21 -4C16 1 10 1 5 -3C-9 -14 -29 -32 -37 -52C-43 -68 -45 -86 -46 -104Z',
  m: 'M-48 -106C-52 -154 -22 -179 10 -178C42 -177 59 -152 57 -116C57 -106 54 -98 54.5 -88C55 -72 53 -56 49 -43C44 -26 34 -9 26 -2C20 3 11 3 5 -1C-10 -10 -32 -26 -40 -46C-46 -64 -48 -86 -48 -106Z',
};
SHAPE.old = 'M-46 -104C-50 -152 -22 -177 10 -176C40 -175 56 -150 55 -114C55 -104 53 -96 53 -86C54 -72 53 -54 49 -40C43 -22 32 -8 23 -2C17 2 9 2 3 -2C-12 -10 -34 -28 -42 -50C-46 -68 -45 -86 -46 -104Z';
const Eye = ({c, s, x, y, k, dir, uid}) => {
  const {e, gaze} = s; const f = c.sex === 'f'; const id = `${uid}-we${dir}`; const X = (v) => n1(v * dir * k);
  const o = Math.max(0, e.eye * (1 - s.blink)); const joy = e.smile > 0 ? e.cheek * (1 - clamp(o * 1.6)) : 0; const O = Math.min(1.25, o);
  const top = lerp(lerp(7, -6, joy), f ? -15.5 : -11, O); const low = lerp(lerp(8, -3, joy), (f ? 9.5 : 7.5) - e.cheek * 2.5, Math.min(1, o * 1.5));
  const [ox, oy, ix, iy] = [-17, lerp(4, 0, Math.min(1, o)), 14, 5];
  const up = `M${X(ox)} ${n1(oy)}C${X(-12)} ${n1(top)} ${X(4)} ${n1(top - 1.5)} ${X(ix)} ${iy}`;
  const d = `${up}C${X(8)} ${n1(low + 1.5)} ${X(-8)} ${n1(low + 3)} ${X(ox)} ${n1(oy)}Z`;
  const gx = gaze[0] * 4.4 * k; const gy = gaze[1] * 3 - (f ? 0.6 : 0.2); const [rx, ry] = f ? [9.2 * k, 11.4] : [7.7 * k, 9];
  const t = f ? 4.8 : 3.4;
  return (
    <g transform={`translate(${n1(x)} ${n1(y)})`}>
      <clipPath id={id}><path d={d} /></clipPath>
      {o > 0.06 && <g><path d={d} fill="#fffaf5" /><g clipPath={`url(#${id})`}>
        <ellipse cx={gx} cy={gy} rx={rx} ry={ry} fill={c.irisDark} /><ellipse cx={gx} cy={gy + ry * 0.12} rx={rx * 0.84} ry={ry * 0.84} fill={`url(#${uid}-iris)`} /><ellipse cx={gx} cy={gy - 0.4} rx={rx * 0.4} ry={ry * 0.44} fill="#130809" />
        <path d={`M${n1(gx - rx * 0.62)} ${n1(gy + ry * 0.42)}Q${n1(gx)} ${n1(gy + ry * 0.98)} ${n1(gx + rx * 0.62)} ${n1(gy + ry * 0.42)}`} stroke={c.irisLight} strokeWidth={2.2} fill="none" strokeLinecap="round" opacity={0.9} />
        <path d={`${up}V-24H${X(ox)}Z`} fill="#5a3038" opacity={0.3} transform="translate(0 4)" />
        <ellipse cx={gx + rx * 0.38} cy={gy - ry * 0.42} rx={rx * 0.32} ry={ry * 0.27} fill="#fff" /><circle cx={gx - rx * 0.42} cy={gy + ry * 0.36} r={1.6 + e.wet} fill="#fff" opacity={0.9} />
        {e.wet > 0.05 && <path d={`M${X(ox + 1)} ${oy + 2}C${X(-8)} ${low + 2} ${X(8)} ${low + 0.6} ${X(ix)} ${iy}`} stroke="#fff" strokeWidth={3} fill="none" opacity={e.wet} />}</g></g>}
      <path d={`M${X(ox + 1)} ${n1(oy - 5 - O)}C${X(-11)} ${n1(top - 6)} ${X(4)} ${n1(top - 7)} ${X(ix - 3)} ${iy - 7}`} stroke={c.line} strokeWidth={1.5} fill="none" strokeLinecap="round" opacity={0.35 + 0.45 * Math.min(1, o)} />
      <path d={`${up}C${X(4)} ${n1(top - t * 0.6)} ${X(-13)} ${n1(top - t)} ${X(ox - (f ? 5.5 : 1.5))} ${n1(oy - (f ? 4 : 0.6))}Q${X(ox - 1)} ${n1(oy + 0.6)} ${X(ox)} ${n1(oy)}Z`} fill={c.lash} stroke={c.lash} strokeWidth={1} strokeLinejoin="round" />
      {f && <path d={`M${X(-15)} ${n1(lerp(oy, top, 0.42))}Q${X(-20)} ${n1(lerp(oy, top, 0.6))} ${X(-22)} ${n1(lerp(oy, top, 0.62) - 3)}M${X(-11.5)} ${n1(lerp(oy, top, 0.66))}Q${X(-15)} ${n1(lerp(oy, top, 0.9))} ${X(-16.5)} ${n1(top - 2.5 * O)}`} stroke={c.lash} strokeWidth={1.9} fill="none" strokeLinecap="round" />}
      <path d={`M${X(ox)} ${n1(oy + 0.5)}Q${X(-12)} ${n1(low + 1.6)} ${X(-2)} ${n1(low + 1.7)}`} stroke={c.lash} strokeWidth={1.3} fill="none" opacity={0.6} strokeLinecap="round" />
    </g>
  );
};
const Brow = ({c, x, y, k, dir, tilt}) => { const f = c.sex === 'f'; const X = (v) => n1(v * dir * k); const i = tilt * 0.42; const w = f ? 2 : 3.2; return <path transform={`translate(${n1(x)} ${n1(y)})`} d={`M${X(15)} ${n1(i - w + 1)}C${X(4)} ${n1(i * 0.4 - 6 - w)} ${X(-10)} ${n1(-6.5 - w)} ${X(-21)} ${n1(3 - i * 0.25)}C${X(-10)} ${n1(-4)} ${X(4)} ${n1(i * 0.4 - 4 + w)} ${X(15)} ${n1(i + w + 1)}Q${X(17)} ${n1(i + 1)} ${X(15)} ${n1(i - w + 1)}Z`} fill={c.browColor} />; };
const Lips = ({m, c, uid}) => {
  const f = c.sex === 'f'; const w = m.w * (f ? 0.5 : 0.6); const h = Math.max(0, m.h * 0.62); const y = -m.s * 4; const open = h > 1.4; const it = open ? -h * 0.2 + m.s : m.s * 1.5; const ib = open ? h * 0.8 : it;
  const mid = `C${n1(-w * 0.55)} ${n1(it - 0.6)} ${n1(-w * 0.25)} ${n1(it + 0.3)} 0 ${n1(it + 0.8)}C${n1(w * 0.25)} ${n1(it + 0.3)} ${n1(w * 0.55)} ${n1(it - 0.6)} ${n1(w)} ${n1(y)}`;
  const hole = `M${n1(-w)} ${n1(y)}${mid}C${n1(w * 0.75)} ${n1(ib + 1.6)} ${n1(-w * 0.75)} ${n1(ib + 1.6)} ${n1(-w)} ${n1(y)}Z`;
  return (
    <g>
      {f && <path d={`M${n1(-w)} ${n1(y)}C${n1(-w * 0.55)} ${n1(it - 4.5)} ${n1(-w * 0.3)} ${n1(it - 5.2)} -1.5 ${n1(it - 3.6)}Q0 ${n1(it - 2.6)} 1.5 ${n1(it - 3.6)}C${n1(w * 0.3)} ${n1(it - 5.2)} ${n1(w * 0.55)} ${n1(it - 4.5)} ${n1(w)} ${n1(y)}C${n1(w * 0.6)} ${n1(ib + 7)} ${n1(-w * 0.6)} ${n1(ib + 7)} ${n1(-w)} ${n1(y)}Z`} fill={c.lip} />}
      {f && <path d={`M${n1(-w * 0.32)} ${n1(ib + 3.3)}Q0 ${n1(ib + 4.4)} ${n1(w * 0.34)} ${n1(ib + 3.1)}`} stroke={c.lipLight} strokeWidth={1.8} fill="none" strokeLinecap="round" />}
      {open && <g><clipPath id={`${uid}-wm`}><path d={hole} /></clipPath><path d={hole} fill="#5b1a22" /><g clipPath={`url(#${uid}-wm)`}><ellipse cx={0} cy={ib + 1.5} rx={w * 0.6} ry={h * 0.36} fill="#d9696c" /><path d={`M${-w} ${it - 8}H${w}V${n1(it + Math.min(4, h * 0.34))}H${-w}Z`} fill="#fff" opacity={0.3 + 0.7 * m.teeth} /></g></g>}
      <path d={`M${n1(-w - 0.8)} ${n1(y - 0.3)}${mid}`} stroke={c.mouthLine} strokeWidth={f ? 1.7 : 2.1} fill="none" strokeLinecap="round" />
      {!f && <path d={`M${n1(-w * 0.35)} ${n1(ib + 6)}Q0 ${n1(ib + 7.4)} ${n1(w * 0.35)} ${n1(ib + 6)}`} stroke={c.line} strokeWidth={1.5} opacity={0.55} fill="none" strokeLinecap="round" />}
    </g>
  );
};
const Tear = ({s, x, y}) => { const wet = smooth(0.75, 1, s.e.wet); if (!wet) return null; return <g opacity={wet}><path d={`M${x} ${y}C${x - 2} ${y + 18} ${x + 1} ${y + 34} ${x - 3} ${y + 54}`} stroke="#fff" strokeWidth={2.6} fill="none" opacity={0.55} strokeLinecap="round" />{[0, 0.5].map((o) => { const u = (s.t * 0.36 + o + x * 0.01) % 1; return <path key={o} transform={`translate(${n1(x - 2 * u)} ${n1(y + u * u * 58)})`} d="M0 -6C5 1 4 6 0 6C-4 6 -5 1 0 -6Z" fill="#eaf7ff" stroke="#8fc3e6" strokeWidth={0.9} opacity={1 - smooth(0.85, 1, u)} />; })}</g>; };
/** Age, drawn lightly: crow's feet, laugh lines, soft pouches under the eyes. */
const Wrinkles = ({c}) => <g stroke={c.line} fill="none" strokeLinecap="round" strokeWidth={1.5} opacity={0.55}><path d="M-37 -84l-6 -5M-38 -79l-7 0M-36 -74l-5 4M54 -82l3 -4" /><path d="M-28 -66Q-16 -58 -3 -64M29 -65Q38 -59 47 -66" /><path d="M2 -46C-5 -40 -9 -32 -8 -23M31 -46C37 -40 39 -33 38 -26" strokeWidth={1.9} /><path d="M-22 -128Q4 -134 34 -129M-14 -136Q8 -141 28 -137" opacity={0.7} /><path d="M11 -9Q17 -6 23 -9" /></g>;
const Head = ({s, c, uid, sw}) => {
  const {head, e} = s; const f = c.sex === 'f'; const fx = head.turn * 6; const fy = head.pitch * 4; const jaw = Math.min(8, s.mouth.h * 0.18); const id = `${uid}-wh`; const Front = HAIR[c.hair].front;
  const nova = c.look?.nova; const shape = (nova && NOVA_SHAPE[`nova_${c.sex}`]) || LOOK_SHAPE[c.look?.shape] || SHAPE[c.look?.old ? 'old' : c.sex]; const [ex, ey] = c.look?.eye ?? [1, 1];
  const by = (f ? -111 : -107) - e.brow * 0.85 + s.blink;
  return (
    <g transform={headPlace(s, c)}>
      <g transform={`translate(${-44 - fx * 0.5} ${-74 + fy * 0.4})`}><path d="M6 -16C0 -24 -13 -20 -12 -7C-11 5 -6 9 -4 15C-2 20 5 20 7 13Z" fill={c.skin} stroke={c.line} strokeWidth={2} /><path d="M2 -12C-7 -16 -10 -4 -3 4" stroke={c.line} strokeWidth={1.5} fill="none" opacity={0.7} strokeLinecap="round" />{f && !c.plain && <g transform={`rotate(${n1(-head.rot + sw * 0.4)} -3 17)`}><circle cx={-3} cy={19} r={2.6} fill={c.gold} /><path d="M-3 22L-9 36Q-3 42 3 36Z" fill={c.gold} stroke={c.ink} strokeWidth={1} /><circle cx={-3} cy={43} r={2.4} fill={c.lip} /></g>}</g>
      <g transform={`translate(0 ${n1(jaw * 0.35)})`}>
        <clipPath id={id}><path d={shape} /></clipPath><path d={shape} fill={c.skin} />
        <g clipPath={`url(#${id})`}>
          {nova ? <NovaShade c={c} /> : <path d={f ? 'M-60 -190H70V-112C62 -138 44 -146 24 -152C-6 -148 -30 -124 -37 -90C-37 -64 -26 -44 -12 -26L-50 -20Z' : c.hair === 'swept' || c.hair === 'crop' || c.hair === 'sidepart' ? 'M-60 -190H70V-106C64 -124 54 -132 40 -134C8 -138 -22 -126 -34 -98C-40 -72 -32 -46 -12 -24L-50 -20Z' : 'M-60 -190H70V-104C62 -118 50 -124 42 -128C30 -100 28 -104 20 -128C10 -98 2 -96 -2 -120C-12 -90 -24 -92 -30 -112C-38 -88 -36 -56 -14 -24L-50 -20Z'} fill={c.skinDark} opacity={0.8} />}
          {[[-17, 14], [41, 9]].map(([x, rx]) => <g key={x}><ellipse cx={x + fx} cy={-52 + fy} rx={rx} ry={6.5} fill={`url(#${uid}-bl)`} opacity={(f ? 0.85 : 0.4) + e.wet * 0.5} />{f && <path d={`M${x + fx - 5} ${-50 + fy}l3 -5M${x + fx} ${-50 + fy}l3 -5M${x + fx + 5} ${-50 + fy}l3 -5`} stroke={c.blush} strokeWidth={1.1} opacity={0.3} strokeLinecap="round" />}</g>)}
        {nova && c.look.beard === 'boxed' ? <NovaBeard c={c} /> : <Beard c={c} />}</g><path d={shape} fill="none" stroke={c.line} strokeWidth={2.2} />
      </g>
      <g transform={`translate(${n1(fx)} ${n1(fy)})`}>
        {/* nose: a soft wedge of shade, a tip and one nostril line */}
        {nova ? <><NovaLids c={c} ex={ex} /><NovaNose c={c} /></> : <><path d={f ? 'M22 -66L26 -49Q22 -45 17 -46Z' : 'M23 -82L30 -51Q24 -45 16 -46.5Q21 -52 21 -62Z'} fill={c.skinDark} opacity={0.85} /><path d={f ? 'M25 -55Q28 -50 25 -47.5Q21 -45.5 18 -46.5' : 'M25 -80C27 -68 32 -57 30 -51Q27 -46 20 -46.5M13 -49q-2 2 1 3.4'} stroke={c.line} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round" /></>}
        {[[-14, 1, 1], [(nova ? 35 : 37) - head.turn, 0.84 - head.turn * 0.06, -1]].map(([x, k, dir]) => { const E = <Eye key={dir} c={c} s={s} uid={uid} x={x} y={-80} k={k} dir={dir} />; return c.look?.eye ? <g key={dir} transform={`translate(${x} -80) scale(${nova && dir < 0 ? ex * 0.92 : ex} ${ey}) translate(${-x} 80)`}>{E}</g> : E; })}
        <Brow c={c} x={-14} y={by} k={1} dir={1} tilt={e.tilt} /><Brow c={c} x={38} y={by} k={0.8} dir={-1} tilt={e.tilt} />
        {e.tilt > 6 && <path d="M11 -104l2 -8M19 -104l-1 -8" stroke={c.line} strokeWidth={1.6} opacity={smooth(6, 13, e.tilt) * 0.7} strokeLinecap="round" />}
        <g transform={`translate(${f ? 17 : 18} ${f ? -27 : -26})`}><Lips m={s.mouth} c={c} uid={uid} /></g>
        {c.look?.mole && <circle cx={34} cy={-32} r={1.5} fill={c.lash} />}{c.bindi && <circle cx={13} cy={-114} r={2.8} fill={c.lip} />}
        {c.look?.old && <Wrinkles c={c} />}<FaceExtras c={c} turn={head.turn} />
        <Tear s={s} x={-20} y={-68} /><Tear s={s} x={42} y={-68} />
      </g>
      <Front c={c} sw={sw} uid={uid} />
      {/* brows read through the fringe */}
      <g opacity={0.3} transform={`translate(${n1(fx)} ${n1(fy)})`}><Brow c={c} x={-14} y={by} k={1} dir={1} tilt={e.tilt} /><Brow c={c} x={38} y={by} k={0.8} dir={-1} tilt={e.tilt} /></g>
      {c.flower && <g transform="translate(-50 -108)">{range(5).map((i) => <ellipse key={i} cx={0} cy={-9} rx={6.5} ry={9} transform={`rotate(${i * 72})`} fill="#fff6ee" stroke="#d9a9a0" strokeWidth={1.2} />)}<circle r={4} fill="#f2c14e" /></g>}
    </g>
  );
};

/** Soft form lighting: a wide warm wrap on the lit side, a cool shade that rolls off the other, and a crisp rim. side = +1 lit from the right. */
const FormLight = ({id, rim, side = 1, shade = '#1a1440', depth = 0.42, glow = 0.4, size = 15}) => (
  <filter id={id} x="-12%" y="-6%" width="124%" height="112%" colorInterpolationFilters="sRGB">
    <feGaussianBlur in="SourceAlpha" stdDeviation={size * 0.8} result="soft" />
    <feOffset in="soft" dx={side * size * 1.25} dy={-size * 0.4} result="o1" /><feComposite in="SourceAlpha" in2="o1" operator="out" result="dark" /><feFlood floodColor={shade} floodOpacity={depth} /><feComposite in2="dark" operator="in" result="d" />
    <feOffset in="soft" dx={-side * size} dy={size * 0.7} result="o2" /><feComposite in="SourceAlpha" in2="o2" operator="out" result="lite" /><feFlood floodColor={rim} floodOpacity={glow} /><feComposite in2="lite" operator="in" result="l" />
    <feOffset in="SourceAlpha" dx={-side * 2.2} dy="1.8" result="o3" /><feComposite in="SourceAlpha" in2="o3" operator="out" result="edge" /><feFlood floodColor={rim} floodOpacity="0.85" /><feComposite in2="edge" operator="in" result="r" />
    <feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in="d" /><feMergeNode in="l" /><feMergeNode in="r" /></feMerge>
  </filter>
);

export const WebtoonCharacter = ({cast: c, pose: s, groundY, uid, between, light = 0.3, rim = '#ffd9a8', form}) => {
  const place = `translate(${n1(s.loco.x)} ${n1(groundY - s.jump)}) scale(${s.scale * s.face} ${s.scale})`;
  const Top = TOPS[c.outfit]; const Back = HAIR[c.hair].back; const [nx, ny] = s.neck; const f = c.sex === 'f';
  const sw = -s.drag * 44 + s.flap * 6 + wobble(s.t * 1.2, 6) * 4 - s.head.rot * 0.7;
  const [hx, hy] = s.head.p; const w = f ? 11 : 18.5;
  const nb = c.look?.nova ? 40 : 16; const neck = `M${n1(hx - w - 3)} ${n1(hy - 32)}C${n1(hx - w)} ${n1(hy - 8)} ${n1(nx - w)} ${n1(ny - 4)} ${n1(nx - w - 12)} ${n1(ny + nb)}L${n1(nx + w + 12)} ${n1(ny + nb)}C${n1(nx + w)} ${n1(ny - 2)} ${n1(hx + w)} ${n1(hy - 6)} ${n1(hx + w + 1)} ${n1(hy - 24)}Z`;
  const lit = rim ? `url(#${uid}-rim)` : undefined;
  return (
    <g>
      <ellipse cx={s.loco.x} cy={groundY + 5} rx={92 * s.scale} ry={10 * s.scale} fill="#07060c" opacity={light} />
      <defs>
        {form ? <FormLight id={`${uid}-rim`} rim={rim} {...form} /> : <filter id={`${uid}-rim`} x="-10%" y="-5%" width="120%" height="110%"><feOffset in="SourceAlpha" dx="-2" dy="1.8" result="o" /><feComposite in="SourceAlpha" in2="o" operator="out" result="edge" /><feFlood floodColor={rim} floodOpacity="0.7" /><feComposite in2="edge" operator="in" result="r" /><feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in="r" /></feMerge></filter>}
        <linearGradient id={`${uid}-iris`} x1="0" y1="0" x2="0" y2="1"><stop offset="0.1" stopColor={c.irisDark} /><stop offset="0.55" stopColor={c.iris} /><stop offset="1" stopColor={c.irisLight} /></linearGradient>
        <radialGradient id={`${uid}-bl`}><stop stopColor={c.blush} stopOpacity={0.7} /><stop offset="1" stopColor={c.blush} stopOpacity={0} /></radialGradient>
      </defs>
      <g filter={lit}><g transform={place}>
        {Back && <g transform={headPlace(s, c)}><Back c={c} sw={sw} uid={uid} /></g>}
        <Arm arm={s.armFar} c={c} uid={uid} far />{!s.floor && <><Leg leg={s.legFar} c={c} uid={uid} far /><Leg leg={s.legNear} c={c} uid={uid} /></>}
        {c.look?.nova && !f && <ellipse cx={n1(nx + 2)} cy={n1(ny + 6)} rx={w + 11} ry={24} fill={c.mainDark || c.line} />}
        <clipPath id={`${uid}-wn`}><path d={neck} /></clipPath><path d={neck} fill={c.skin} stroke={c.look?.nova ? 'none' : c.line} strokeWidth={2} />{c.look?.nova && <path d={neck.replace('L', 'M').replace('Z', '')} fill="none" stroke={c.line} strokeWidth={2} />}<path clipPath={`url(#${uid}-wn)`} d={`M${n1(hx - 50)} ${n1(hy - 40)}H${n1(hx + 50)}V${n1(hy + 2)}Q${n1(hx + 8)} ${n1(hy + 22)} ${n1(hx - 50)} ${n1(hy + 8)}Z`} fill={c.skinDark} />
        <g transform={`translate(${P(s.hip)}) rotate(${s.lean})`}><Top s={s} c={c} uid={uid} /></g>
        <Head s={s} c={c} uid={uid} sw={sw} />
      </g></g>
      {between}
      <g filter={lit}><g transform={place}><Arm arm={s.armNear} c={c} uid={uid} /></g></g>
    </g>
  );
};
