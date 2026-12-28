// Realistic 2D rendering: painted light instead of outlines, natural proportions, strand-by-strand hair.
// Drop-in for <Character>: a cast with `real: true` is drawn here from the same solved pose.
import React from 'react';
import {clamp, lerp, range, rng, smooth, wobble} from '../engine/math.js';
import {finger, HANDS, headPlace, THUMB} from './Character.jsx';

const n1 = (v) => Math.round(v * 100) / 100;
const P = (p) => `${n1(p[0])} ${n1(p[1])}`;
const Lin = ({id, a = [0, 0], b = [1, 0], stops}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]}>{stops.map(([o, c, op = 1]) => <stop key={o} offset={o} stopColor={c} stopOpacity={op} />)}</linearGradient>;

// ── Limbs: one continuous tapered shape with a soft joint ────────────────────
/** Points along shoulder → elbow → wrist; u runs 0..2, the joint is at 1. */
const limbAt = ([a, b, c], u) => {
  const r = 0.2;
  const on = (p, q, k) => [lerp(p[0], q[0], k), lerp(p[1], q[1], k)];
  if (u < 1 - r) return on(a, b, u);
  if (u > 1 + r) return on(b, c, u - 1);
  const [p, q, k] = [on(a, b, 1 - r), on(b, c, r), (u - 1 + r) / (2 * r)];
  return on(on(p, b, k), on(b, q, k), k);
};
const profile = (list, u) => { let i = 0; while (i < list.length - 2 && u > list[i + 1][0]) i++; const [[u0, w0], [u1, w1]] = [list[i], list[i + 1]]; return lerp(w0, w1, smooth(0, 1, clamp((u - u0) / (u1 - u0)))); };
/** side −1..1 picks a line across the width. */
const across = (j, w, u, side) => { const [p, q] = [limbAt(j, u - 0.02), limbAt(j, u + 0.02)]; const L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; const m = limbAt(j, u); const k = profile(w, u) * side; return [m[0] - ((q[1] - p[1]) / L) * k, m[1] + ((q[0] - p[0]) / L) * k]; };
const ribbon = (j, w, from, to, s0 = -1, s1 = 1) => { const us = range(27).map((i) => lerp(from, to, i / 26)); return `M${us.map((u) => P(across(j, w, u, s0))).join('L')}L${us.reverse().map((u) => P(across(j, w, u, s1))).join('L')}Z`; };
const Limb = ({j, w, from, to, id, col, uid, folds = [], cap = false}) => {
  const [base, dark, light, line] = col;
  const d = ribbon(j, w, from, to);
  const end = limbAt(j, from);
  return (
    <g>
      <clipPath id={id}><path d={d} />{cap && <circle cx={end[0]} cy={end[1]} r={profile(w, from)} />}</clipPath>
      <path d={d} fill={base} stroke={line} strokeWidth={2} strokeLinejoin="round" />{cap && <circle cx={end[0]} cy={end[1]} r={profile(w, from)} fill={base} />}
      <g clipPath={`url(#${id})`}><g filter={`url(#${uid}-b5)`}><path d={ribbon(j, w, from - (cap ? 0.3 : 0), to, 0.3, 1.5)} fill={dark} opacity={0.85} /><path d={ribbon(j, w, from - (cap ? 0.12 : 0), to, -0.72, -0.2)} fill={light} opacity={0.6} /></g>
        {folds.map(([u, k, s = 1], i) => { const a = across(j, w, u, s); const b = across(j, w, u + k, s * -0.35); const m = across(j, w, u + k * 0.2, s * 0.2); return <g key={i} fill="none" strokeLinecap="round"><path d={`M${P(a)}Q${P(m)} ${P(b)}`} stroke={dark} strokeWidth={4.5} filter={`url(#${uid}-b2)`} /><path d={`M${P(a)}Q${P(m)} ${P(b)}`} stroke={line} strokeWidth={1.3} opacity={0.55} /></g>; })}</g>
    </g>
  );
};

const Hand = ({arm, c, far}) => {
  const {wrist, angle, hand} = arm;
  if (hand === 'pocket') return null;
  const f = HANDS[hand];
  const r = c.sex === 'f' ? 3.5 : 4.1;
  const d = `M8 -5C11 6 12 16 10 24C6 29 -4 29 -10 24C-12 16 -11 6 -8 -5Z${f.map((q) => finger(q, r)).join('')}${finger(THUMB[hand], r + 0.4)}`;
  const k = c.body.hand;
  return (
    <g transform={`translate(${P(wrist)}) rotate(${-angle}) scale(${k})`}>
      <path d={d} fill={c.line} stroke={c.line} strokeWidth={2} strokeLinejoin="round" /><path d={d} fill={far ? c.skinDark : c.skin} />
      <ellipse cx={-3} cy={12} rx={5} ry={10} fill={c.skinLight} opacity={0.45} /><path d="M5 4Q9 14 8 24" stroke={c.skinDark} strokeWidth={4} fill="none" opacity={0.6} />
      {f.slice(1).map((q, i) => <path key={i} d={`M${(f[i][0] + q[0]) / 2} ${q[1] - 2}L${(f[i][2] + q[2]) / 2} ${q[3] - 1}`} stroke={c.line} strokeWidth={1.2} strokeLinecap="round" opacity={0.75} />)}
      {f.map((q, i) => <ellipse key={i} cx={q[4]} cy={q[5] + 0.6} rx={1.9} ry={2.6} fill={c.sex === 'f' ? c.lip : c.skinLight} opacity={0.85} />)}
    </g>
  );
};
const Arm = ({arm, c, uid, far}) => {
  const j = [arm.sh, arm.elbow, arm.wrist];
  const k = c.sex === 'f' ? 0.74 : 1;
  const W = [[0, 17.5 * k], [0.2, 20 * k], [0.45, 20 * k], [1, 16.5 * k], [1.3, 17 * k], [2, 13.5 * k]];
  const skin = [[0, 17 * k], [1, 13 * k], [1.3, 13.5 * k], [2, 8.6 * k]];
  const id = `${uid}-a${far ? 'f' : 'n'}`;
  const cloth = far ? [c.mainDark, c.mainDeep, c.main, c.clothLine] : [c.main, c.mainDark, c.mainLight, c.clothLine];
  const bent = Math.abs(((arm.angle + 540) % 360) - 180) > 12 ? 1 : 0.6;
  const cuff = [across(j, W, c.sleeve, -1.04), across(j, W, c.sleeve, 1.04)];
  return (
    <g>
      <Hand arm={arm} c={c} far={far} />
      <Limb j={j} w={skin} from={Math.max(0.2, c.sleeve - 0.25)} to={2} id={`${id}s`} uid={uid} col={far ? [c.skinDark, c.line, c.skin, c.line] : [c.skin, c.skinDark, c.skinLight, c.line]} />
      <Limb j={j} w={W} from={0} to={c.sleeve} id={`${id}c`} uid={uid} col={cloth} cap folds={[[0.86, 0.12 * bent], [0.98, 0.1 * bent], [1.1, 0.14 * bent], [0.28, 0.16, -1], [1.62, 0.1, -1], [1.76, -0.08]]} />
      <path d={`M${P(cuff[0])}L${P(cuff[1])}`} stroke={c.clothLine} strokeWidth={2} /><path d={`M${P(across(j, W, c.sleeve - 0.1, -1))}L${P(across(j, W, c.sleeve - 0.1, 1))}`} stroke={c.clothLine} strokeWidth={1.4} opacity={0.6} />
    </g>
  );
};
const Leg = ({leg, c, uid, far}) => {
  const j = [leg.hip, leg.knee, leg.ankle];
  const f = c.sex === 'f';
  const W = f ? [[0, 28], [0.4, 25], [1, 15.5], [1.35, 16], [2, 10]] : [[0, 31], [0.4, 28], [1, 19.5], [1.35, 20], [2, 15]];
  const shoe = far ? c.shoeDark : c.shoe;
  return (
    <g>
      <g transform={`translate(${P(leg.ankle)}) rotate(${leg.rot})`}>
        {f ? (
          <g><path d="M-11 -14C-13 4 -14 14 -13 33H-5L-3 24C4 26 14 33 34 33C46 33 45 25 34 21C22 16 13 4 11 -14Z" fill={shoe} stroke={c.clothLine} strokeWidth={1.8} strokeLinejoin="round" /><path d="M2 2C10 14 20 20 34 24" stroke="#fff" strokeWidth={4} opacity={0.18} fill="none" strokeLinecap="round" /><path d="M-13 30H-5M-2 29C10 30 18 34 40 33" stroke="#17100e" strokeWidth={3} fill="none" /></g>
        ) : (
          <g><path d="M-17 -10C-20 6 -22 18 -20 25H49C52 15 41 9 28 4C20 1 16 -4 14 -12Z" fill={shoe} stroke={c.clothLine} strokeWidth={1.8} strokeLinejoin="round" /><path d="M-20 19H50Q52 28 47 28H-18Q-23 28 -20 19Z" fill={c.sole ?? '#fbf8f1'} stroke={c.clothLine} strokeWidth={1.5} /><path d="M12 -4l10 -5M17 1l10 -5M23 5l9 -4" stroke={c.clothLine} strokeWidth={2} strokeLinecap="round" /><path d="M-14 -2Q-4 4 -2 18" stroke={c.shoeDark} strokeWidth={2} fill="none" /></g>
        )}
      </g>
      <Limb j={j} w={W} from={0} to={1.95} id={`${uid}-l${far ? 'f' : 'n'}`} uid={uid} cap col={far ? [c.legsDark, c.legsDeep, c.legs, c.clothLine] : [c.legs, c.legsDark, c.legsLight, c.clothLine]} folds={[[0.95, 0.1], [1.06, 0.1], [1.72, 0.08], [1.84, 0.07, -1], [1.9, -0.05], [0.12, 0.2, -1]]} />
    </g>
  );
};

// ── Clothes ──────────────────────────────────────────────────────────────────
const Cloth = ({d, id, uid, base, dark, light, line, children}) => (
  <g><Lin id={`${id}g`} stops={[[0, dark], [0.38, base], [0.72, light], [1, base]]} /><clipPath id={id}><path d={d} /></clipPath><path d={d} fill={`url(#${id}g)`} stroke={line} strokeWidth={2} strokeLinejoin="round" /><g clipPath={`url(#${id})`}>{children}</g></g>
);
const Folds = ({uid, dark, light, list, hi = []}) => <g fill="none" strokeLinecap="round"><g filter={`url(#${uid}-b3)`}>{list.map(([d, w = 7]) => <path key={d} d={d} stroke={dark} strokeWidth={w} opacity={0.8} />)}{hi.map(([d, w = 7]) => <path key={d} d={d} stroke={light} strokeWidth={w} opacity={0.75} />)}</g>{list.map(([d]) => <path key={d} d={d} stroke={dark} strokeWidth={1.4} opacity={0.75} />)}</g>;

const Jacket = ({s, c, uid}) => {
  const H = c.body.torso; const f = s.flap * 5; const g = s.drag * 16; const y = 34 + f;
  const near = `M-20 ${-H - 2}C-40 ${-H + 5} -60 ${-H + 10} -70 ${-H + 30}C-70 -120 -58 -70 -${56 + g} ${y}Q-34 ${y + 7} -11 ${y + 5}C-7 -40 -7 -120 -15 ${-H + 26}Z`;
  const far = `M30 ${-H - 2}C44 ${-H + 5} 56 ${-H + 10} 63 ${-H + 30}C63 -120 53 -66 ${54 - g * 0.4} ${y - 3}Q46 ${y + 4} 33 ${y + 3}C36 -40 37 -120 31 ${-H + 24}Z`;
  const k = {uid, base: c.main, dark: c.mainDark, light: c.mainLight, line: c.clothLine};
  return (
    <g>
      <Cloth id={`${uid}-tee`} uid={uid} base={c.top} dark={c.topDark} light={c.topLight} line="none" d={`M-24 ${-H}C-44 ${-H + 8} -50 -120 -42 48H48C52 -120 50 ${-H + 8} 30 ${-H}Z`}>
        <Folds uid={uid} dark={c.topDark} light="#fff" list={[['M-6 -150C4 -120 2 -90 8 -60', 6], ['M30 -140C24 -100 28 -70 18 -40', 6], ['M-4 -20C8 -10 20 -10 34 -24', 7], ['M-8 14C6 24 22 22 36 10', 6]]} hi={[['M14 -150C12 -110 16 -80 12 -40', 10]]} />
        <path d={`M-12 ${-H}C-14 -60 -12 0 -12 60M32 ${-H}C38 -60 36 0 35 60`} stroke="#3a3f4c" strokeWidth={12} opacity={0.45} filter={`url(#${uid}-b5)`} fill="none" />
      </Cloth>
      <path d={`M-17 ${-H - 6}Q7 ${-H + 38} 31 ${-H - 6}L34 ${-H}Q8 ${-H + 50} -20 ${-H}Z`} fill={c.topLight} stroke={c.topDark} strokeWidth={1.6} />
      <Cloth {...k} id={`${uid}-jn`} d={near}>
        <Folds uid={uid} dark={c.mainDark} light={c.mainLight} list={[['M-62 -140C-50 -120 -40 -110 -22 -108', 8], ['M-52 -70C-44 -50 -34 -44 -18 -46', 8], ['M-54 -26C-42 -16 -30 -14 -14 -20', 7], ['M-50 6C-40 12 -26 12 -12 6', 6]]} hi={[['M-26 -160C-22 -120 -26 -60 -28 0', 12]]} />
        <path d={`M-66 -138L-14 -130M-52 -130C-46 -80 -44 -30 -42 ${y - 12}M-20 -186C-14 -120 -13 -40 -17 ${y}`} stroke={c.trim} strokeWidth={1.5} strokeDasharray="4 3" fill="none" opacity={0.9} /><path d={`M-60 ${y - 12}L-10 ${y - 8}`} stroke={c.clothLine} strokeWidth={1.8} />
        <path d="M-52 -128L-22 -124L-23 -96L-38 -87L-51 -99Z" fill={c.main} stroke={c.clothLine} strokeWidth={1.6} /><path d="M-52 -128L-22 -124L-23 -113L-37 -104L-51 -116Z" fill={c.mainLight} stroke={c.clothLine} strokeWidth={1.5} /><circle cx={-37} cy={-110} r={2.6} fill={c.metal} stroke="#4a3a20" strokeWidth={0.8} />
      </Cloth>
      <Cloth {...k} id={`${uid}-jf`} d={far}><Folds uid={uid} dark={c.mainDark} light={c.mainLight} list={[['M58 -130C50 -110 44 -104 36 -104', 7], ['M54 -60C48 -44 44 -40 36 -40', 7], ['M54 -12C48 -4 42 -2 35 -4', 6]]} /><path d={`M40 -186C44 -120 43 -40 39 ${y}`} stroke={c.trim} strokeWidth={1.5} strokeDasharray="4 3" fill="none" /></Cloth>
      {[-104, -66, -28, 8].map((yy) => <circle key={yy} cx={-13} cy={yy} r={2.8} fill={c.metal} stroke="#4a3a20" strokeWidth={0.8} />)}
      {/* Collar with its own shadow */}
      <path d={`M-20 ${-H + 4}L-38 ${-H + 24}L-16 ${-H + 54}L-2 ${-H + 32}ZM32 ${-H + 4}L48 ${-H + 24}L34 ${-H + 52}L26 ${-H + 30}Z`} fill="#0e1520" opacity={0.35} filter={`url(#${uid}-b3)`} />
      <path d={`M-19 ${-H - 14}C-28 ${-H - 8} -34 ${-H + 4} -40 ${-H + 16}L-17 ${-H + 47}C-14 ${-H + 34} -8 ${-H + 26} -3 ${-H + 22}C-10 ${-H + 10} -16 ${-H} -19 ${-H - 14}Z`} fill={c.mainLight} stroke={c.clothLine} strokeWidth={1.8} strokeLinejoin="round" /><path d={`M33 ${-H - 14}C40 ${-H - 8} 46 ${-H + 4} 50 ${-H + 14}L35 ${-H + 45}C33 ${-H + 34} 30 ${-H + 26} 27 ${-H + 22}C31 ${-H + 10} 33 ${-H} 33 ${-H - 14}Z`} fill={c.main} stroke={c.clothLine} strokeWidth={1.8} strokeLinejoin="round" />
      <path d={`M-36 ${-H + 17}L-17 ${-H + 41}M46 ${-H + 15}L35 ${-H + 38}`} stroke={c.trim} strokeWidth={1.4} strokeDasharray="4 3" />
    </g>
  );
};
const Cardigan = ({s, c, uid}) => {
  const H = c.body.torso; const w = wobble(s.t * 1.4, 3) * 4; const b = -s.drag * 34 + s.flap * 6;
  const kn = [s.legNear.knee[0] - s.hip[0], s.legFar.knee[0] - s.hip[0]];
  const l = Math.min(...kn, -8) - 28 + Math.min(0, b); const r = Math.max(...kn, 8) + 24 + Math.max(0, b) * 0.4; const y = 142 + s.flap * 6;
  const k = {uid, base: c.main, dark: c.mainDark, light: c.mainLight, line: c.clothLine};
  const near = `M-14 ${-H - 1}C-28 ${-H + 5} -42 ${-H + 9} -49 ${-H + 26}C-50 -118 -42 -96 -37 -76C-38 -44 -51 -14 -51 18C-52 60 ${l} 92 ${l - 2} ${y}Q${l + 18} ${y + 7} ${l + 34 + w} ${y + 2}C${-24 + w} 60 -20 -10 -18 -60C-17 -112 -19 -152 -14 ${-H - 1}Z`;
  const far = `M20 ${-H - 1}C32 ${-H + 4} 40 ${-H + 9} 45 ${-H + 26}C47 -112 40 -92 36 -74C42 -42 50 -12 50 18C52 60 ${r + 2} 90 ${r + 2} ${y - 4}Q${r - 8} ${y + 4} ${r - 17 + w} ${y}C43 60 37 -10 33 -60C31 -112 26 -152 20 ${-H - 1}Z`;
  const rib = (a, lo) => <path d={a} stroke={lo} strokeWidth={8} fill="none" strokeDasharray="1.6 2.6" opacity={0.6} />;
  return (
    <g>
      <Cloth id={`${uid}-top`} uid={uid} base={c.top} dark={c.topDark} light={c.topLight} line="none" d={`M-15 ${-H + 2}C-40 ${-H + 10} -46 -120 -34 -78C-34 -50 -46 -20 -45 34H45C46 -20 32 -50 32 -78C46 -120 44 ${-H + 10} 20 ${-H + 2}Z`}>
        <Folds uid={uid} dark={c.topDark} light={c.topLight} list={[['M-30 -116C-14 -100 0 -98 8 -102', 8], ['M34 -118C26 -104 18 -100 10 -102', 7], ['M-30 -78C-24 -66 -12 -60 -2 -60', 7], ['M34 -84C30 -70 22 -58 12 -52', 6], ['M-32 -44C-28 -20 -20 -4 -8 4', 7], ['M36 -46C34 -26 26 -10 16 -4', 7], ['M4 -30C2 -6 6 14 4 34', 6]]} hi={[['M8 -150C12 -120 8 -90 10 -60', 12]]} />
        <path d={`M-18 ${-H}C-20 -100 -20 0 -24 60M24 ${-H}C36 -100 38 0 44 60`} stroke="#2a120a" strokeWidth={13} opacity={0.4} filter={`url(#${uid}-b5)`} fill="none" />
        <path d={`M-22 ${-H - 6}Q-10 ${-H + 34} 7 ${-H + 44}Q21 ${-H + 32} 27 ${-H - 6}Z`} fill={c.skin} /><path d={`M-20 ${-H}Q-10 ${-H + 35} 7 ${-H + 44}Q21 ${-H + 32} 26 ${-H}`} fill="none" stroke={c.topDark} strokeWidth={2.4} /><path d={`M-22 ${-H - 6}Q-12 ${-H + 26} 2 ${-H + 36}Q2 ${-H + 14} 6 ${-H - 6}Z`} fill={c.skinDark} opacity={0.7} filter={`url(#${uid}-b3)`} />
        <path d={`M-14 ${-H + 13}Q-4 ${-H + 17} 3 ${-H + 22}M23 ${-H + 14}Q16 ${-H + 17} 11 ${-H + 22}`} stroke={c.skinDark} strokeWidth={2} fill="none" strokeLinecap="round" />
        <path d={`M-13 ${-H + 4}Q4 ${-H + 38} 9 ${-H + 38}Q16 ${-H + 32} 22 ${-H + 4}`} stroke="#d9a441" strokeWidth={1.5} fill="none" /><circle cx={9} cy={-H + 41} r={3.6} fill="#f2cf73" stroke="#9a6c1e" strokeWidth={0.8} />
      </Cloth>
      <Cloth {...k} id={`${uid}-cn`} d={near}><Folds uid={uid} dark={c.mainDark} light={c.mainLight} list={[['M-42 -130C-38 -108 -32 -96 -24 -92', 8], ['M-38 -70C-40 -30 -44 20 ' + (l + 10) + ' 120', 9], ['M-30 -30C-34 20 -38 70 ' + (l + 22) + ' 130', 6], ['M-36 -74C-32 -66 -28 -62 -20 -62', 6]]} hi={[['M-28 -150C-26 -100 -26 -40 -30 40', 9]]} />{rib(`M-18 ${-H + 6}C-22 -150 -21 -112 -22 -60C-24 -10 ${-28 + w} 60 ${l + 30 + w} ${y}`, c.mainDark)}<path d="M-47 26L-26 30" stroke={c.clothLine} strokeWidth={1.8} /><path d="M-47 29L-26 33" stroke={c.mainDark} strokeWidth={5} filter={`url(#${uid}-b2)`} /></Cloth>
      <Cloth {...k} id={`${uid}-cf`} d={far}><Folds uid={uid} dark={c.mainDark} light={c.mainLight} list={[['M42 -130C38 -108 36 -98 32 -92', 7], ['M40 -60C44 -10 46 60 ' + (r - 4) + ' 120', 8]]} />{rib(`M24 ${-H + 6}C30 -150 34 -112 37 -60C41 -10 47 60 ${r - 12 + w} ${y}`, c.mainDark)}</Cloth>
    </g>
  );
};
const TOPS = {jacket: Jacket, cardigan: Cardigan};

// ── Hair: masses filled with interpolated strands ────────────────────────────
/** A guide is [x0,y0, c1x,c1y,c2x,c2y,x,y, …]. */
const curve = (g) => { let d = `M${n1(g[0])} ${n1(g[1])}`; for (let i = 2; i < g.length; i += 6) d += `C${g.slice(i, i + 6).map(n1).join(' ')}`; return d; };
const back = (g) => { const p = []; for (let i = 0; i < g.length; i += 2) p.push([g[i], g[i + 1]]); return p.reverse().flat(); };
const mix = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
const Lock = ({a, b, c, n = 40, seed = 1, sway = 0, uid, id, shine = 0.3, wave = 0, frizz = 1.6, shade = 0.5}) => {
  const mv = (g) => g.map((v, i) => (i % 2 ? v : v + sway * Math.max(0, (g[i + 1] + 150) / 170) ** 2 + (wave ? Math.sin(g[i + 1] * 0.055 + seed) * wave * clamp((g[i + 1] + 110) / 60) : 0)));
  const [A, B] = [mv(a), mv(b)];
  const r = rng(seed * 7 + 3);
  const d = `${curve(A)}L${n1(B.at(-2))} ${n1(B.at(-1))}${curve(back(B)).replace(/^M[^C]*/, '')}Z`;
  const line = (k) => mix(A, B, k).map((v, i) => (i < 2 ? v : v + (r() - 0.5) * frizz * 2));
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} fill={c.hairColor} stroke={c.hairColor} strokeWidth={2} strokeLinejoin="round" />
      {range(n).map((i) => { const k = (i + r() * 0.8) / n; const q = r(); return <path key={i} pathLength={1} strokeDasharray={`${n1(0.9 + r() * 0.1)} 2`} d={curve(line(k))} stroke={q < 0.3 ? c.hairDeep : q < 0.72 ? c.hairMid : c.hairLight} strokeWidth={0.9 + r() * 1.5} opacity={(q < 0.3 ? 0.75 : q < 0.72 ? 0.6 : 0.34) * (0.7 + shade * k)} />; })}
      {shine > 0 && <g filter={`url(#${uid}-b1)`}>{range(Math.round(n * 0.55)).map((i) => <path key={i} pathLength={1} d={curve(line(0.1 + (0.8 * (i + r())) / (n * 0.55)))} stroke={c.hairShine} strokeWidth={1.2 + r() * 1.4} opacity={0.32 + r() * 0.3} strokeDasharray={`0 ${n1(shine - 0.07 + r() * 0.08)} ${n1(0.1 + r() * 0.12)} 2`} />)}</g>}
      {range(5).map((i) => <path key={`f${i}`} d={curve(line(i < 3 ? -0.01 - r() * 0.035 : 1.01 + r() * 0.03))} stroke={c.hairMid} strokeWidth={0.8} opacity={0.65} />)}
    </g>
  );
};
const HAIR = {
  bob: {
    back: ({c, sw, uid}) => <Lock uid={uid} c={{...c, hairColor: c.hairDeep, hairMid: c.hairColor, hairLight: c.hairMid}} seed={3} sway={sw * 0.9} n={46} shine={0} wave={3} a={[-20, -170, -76, -160, -72, -80, -72, -40, -72, -10, -70, 12, -60, 28]} b={[30, -170, 76, -150, 72, -80, 70, -46, 68, -20, 64, 6, 56, 20]} />,
    front: ({c, sw, uid}) => (
      <g>
        <path d="M14 -158C-10 -150 -32 -128 -38 -96L-46 -96V-150L14 -176L54 -150V-96L49 -98C48 -128 34 -150 14 -158Z" fill={c.line} opacity={0.6} filter={`url(#${uid}-b3)`} />
        <Lock uid={uid} c={c} seed={11} sway={sw * 0.8} n={34} wave={3.5} a={[14, -190, 58, -194, 72, -158, 67, -112, 66, -70, 70, -30, 60, 10]} b={[20, -160, 40, -158, 50, -138, 52, -104, 55, -72, 54, -38, 49, -14]} shine={0.34} />
        <Lock uid={uid} c={c} seed={5} sway={sw} n={64} wave={4} a={[17, -191, -40, -197, -72, -158, -69, -108, -68, -60, -78, -18, -62, 24]} b={[20, -160, -12, -160, -36, -140, -42, -98, -45, -66, -40, -26, -40, 14]} shine={0.3} />
        <Lock uid={uid} c={c} seed={23} sway={sw * 0.7} n={16} wave={2} a={[18, -172, -14, -168, -36, -144, -43, -108, -46, -88, -46, -70, -50, -46]} b={[21, -157, -4, -154, -26, -136, -35, -106, -40, -88, -42, -70, -47, -50]} shine={0.36} />
      </g>
    ),
  },
  wavy: {
    front: ({c, sw, uid}) => (
      <g>
        <path d="M-44 -86C-46 -120 -30 -148 4 -152C30 -154 48 -146 54 -124L58 -150L20 -180L-40 -170L-56 -110Z" fill={c.line} opacity={0.6} filter={`url(#${uid}-b3)`} />
        <Lock uid={uid} c={c} seed={31} n={44} shine={0} frizz={2.4} a={[-28, -180, -58, -172, -66, -128, -52, -66]} b={[-16, -148, -36, -142, -42, -118, -47, -72]} />
        <Lock uid={uid} c={c} seed={37} n={58} shine={0.42} frizz={2.6} a={[62, -132, 74, -176, 50, -205, 8, -202, -34, -201, -68, -172, -60, -112]} b={[40, -144, 36, -156, 18, -156, 2, -152, -20, -150, -42, -140, -52, -106]} />
        <Lock uid={uid} c={c} seed={41} sway={sw * 0.3} n={34} shine={0.3} frizz={2.4} a={[-18, -198, 30, -216, 82, -190, 62, -112]} b={[-30, -152, 0, -168, 40, -166, 58, -114]} />
        <Lock uid={uid} c={c} seed={43} sway={sw * 0.3} n={14} shine={0.35} a={[-24, -186, 14, -192, 54, -172, 50, -122]} b={[-34, -150, -10, -164, 32, -160, 46, -124]} />
      </g>
    ),
  },
};

// ── Face ─────────────────────────────────────────────────────────────────────
const SHAPE = {
  f: 'M-47 -112C-50 -152 -20 -175 10 -174C38 -173 54 -150 52 -122C51.5 -113 52 -106 50 -99C48.5 -93 50 -87 50.5 -79C50.5 -64 47 -50 42 -38C37 -23 28 -7 20 -1.5C15 1.8 8 1.4 3 -2.5C-10 -10 -29 -22 -37.5 -40C-44 -55 -46 -84 -47 -112Z',
  m: 'M-50 -112C-54 -153 -22 -177 10 -176C42 -175 58 -150 56 -122C56 -113 57 -108 54 -100C52.5 -94 54.5 -87 55 -79C55 -62 52.5 -48 49 -36C45 -19 36 -5 26 0.5C19 4 8 4 1 0C-12 -8 -31 -20 -40 -37C-46 -52 -48 -84 -50 -112Z',
};
const Eye = ({c, s, x, y, k, dir, uid}) => {
  const {e, gaze} = s; const f = c.sex === 'f';
  const id = `${uid}-re${dir}`;
  const o = Math.max(0, e.eye * (1 - s.blink));
  const joy = e.cheek * (e.smile > 0 ? 1 : 0.35);
  const top = lerp(3.4, f ? -8.6 : -7.2, Math.min(1.4, o)); const low = lerp(4.2, 5.6 - joy * 2.6, Math.min(1, o * 1.4));
  const X = (v) => n1(v * dir); // dir 1: inner corner on the right
  const [ox, oy, ix, iy] = [-12.8, f ? -0.6 : 0.6, 11.4, 2.6];
  const up = `M${X(ox)} ${oy}C${X(-8)} ${n1(top)} ${X(3.5)} ${n1(top - 0.6)} ${X(ix)} ${iy}`;
  const d = `${up}C${X(5)} ${n1(low)} ${X(-6)} ${n1(low + 1.4)} ${X(ox)} ${oy}Z`;
  const gx = gaze[0] * 3.6 + 0.6; const gy = gaze[1] * 2.8 - 0.6; const R = f ? 6.5 : 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${k} ${lerp(1, k, 0.4)})`}>
      <ellipse cx={X(-1)} cy={-7} rx={15} ry={7} fill={c.socket} opacity={0.5} filter={`url(#${uid}-b3)`} />
      <clipPath id={id}><path d={d} /></clipPath>
      {o > 0.06 && <g><path d={d} fill="#efe6e0" /><g clipPath={`url(#${id})`}>
        <path d={`M${X(ix + 1)} -4v10h${X(-5)}z`} fill="#c9837a" opacity={0.7} /><circle cx={gx} cy={gy} r={R} fill={`url(#${uid}-iris)`} stroke="#1c100a" strokeWidth={1.1} />
        {range(14).map((i) => { const a = (i / 14) * 6.283; return <path key={i} d={`M${n1(gx + Math.cos(a) * 2.6)} ${n1(gy + Math.sin(a) * 2.6)}L${n1(gx + Math.cos(a) * (R - 1.2))} ${n1(gy + Math.sin(a) * (R - 1.2))}`} stroke={c.irisLight} strokeWidth={0.5} opacity={0.6} />; })}
        <circle cx={gx} cy={gy} r={2.7} fill="#0a0606" /><ellipse cx={gx + 2.2} cy={gy - 2.5} rx={1.7} ry={1.5} fill="#fff" /><circle cx={gx - 2.2} cy={gy + 2.4} r={0.8} fill="#fff" opacity={0.55 + 0.4 * e.wet} />
        <path d={up} stroke="#2a1512" strokeWidth={6.5} fill="none" opacity={0.42} filter={`url(#${uid}-b1)`} />
        {e.wet > 0.05 && <path d={`M${X(ox + 1)} ${oy + 1}C${X(-6)} ${low + 0.8} ${X(5)} ${low - 0.4} ${X(ix)} ${iy}`} stroke="#fff" strokeWidth={1.8} fill="none" opacity={0.9 * e.wet} />}</g></g>}
      {/* lids: crease, lash line, lower rim */}
      <path d={`M${X(ox - 0.6)} ${oy - 3}C${X(-8.5)} ${n1(top - 4.4)} ${X(3.5)} ${n1(top - 4.6)} ${X(ix - 0.6)} ${iy - 4.4}`} stroke={c.crease} strokeWidth={1.3} fill="none" opacity={0.35 + 0.5 * Math.min(1, o)} strokeLinecap="round" />
      <path d={`${up}C${X(4)} ${n1(top - (f ? 3 : 1.7))} ${X(-7)} ${n1(top - (f ? 3.6 : 1.9))} ${X(ox - (f ? 3.4 : 0.6))} ${oy - (f ? 2.6 : 0.4)}Z`} fill="#190d0c" />
      {f && range(6).map((i) => { const u = i / 5; return <path key={i} d={`M${X(lerp(ox - 1, -1, u))} ${n1(lerp(oy - 1.4, top * 0.78, Math.sqrt(u)))}q${X(-2.2)} ${n1(-1.6 - o)} ${X(-4.2 + u * 2.6)} ${n1(-2.8 - o * 1.3)}`} stroke="#190d0c" strokeWidth={0.95} fill="none" strokeLinecap="round" />; })}
      <path d={`M${X(ox)} ${oy}C${X(-6)} ${n1(low + 1.4)} ${X(5)} ${n1(low)} ${X(ix)} ${iy}`} stroke={c.crease} strokeWidth={1} fill="none" opacity={0.75} />
      <path d={`M${X(-10)} ${n1(low + 3.6)}C${X(-3)} ${n1(low + 6)} ${X(5)} ${n1(low + 5)} ${X(10)} ${n1(low + 2)}`} stroke={c.crease} strokeWidth={1.3} fill="none" opacity={(0.16 + e.cheek * 0.4 + e.wet * 0.2) * (f ? 0.55 : 1)} strokeLinecap="round" />
    </g>
  );
};
const Brow = ({c, x, y, k, dir, tilt}) => {
  const f = c.sex === 'f'; const r = rng(dir > 0 ? 5 : 9);
  const inner = tilt * 0.36; const X = (v) => n1(v * dir);
  const at = (u) => [lerp(12, -17, u), lerp(inner + 1.2, 2.2 - inner * 0.2, u) - Math.sin(Math.min(1, u * 1.18) * Math.PI) * (f ? 5.2 : 3.6)];
  const th = (u) => (f ? 2.5 : 4) * (u < 0.22 ? 0.25 + Math.sqrt(u / 0.22) * 0.75 : 1 - (u - 0.22) ** 1.5 * 1.25);
  const pts = range(13).map((i) => i / 12);
  const d = `M${pts.map((u) => { const p = at(u); return `${X(p[0])} ${n1(p[1] - th(u))}`; }).join('L')}L${pts.reverse().map((u) => { const p = at(u); return `${X(p[0])} ${n1(p[1] + th(u))}`; }).join('L')}Z`;
  return <g transform={`translate(${x} ${y}) scale(${k} 1)`}><path d={d} fill={c.hairColor} opacity={f ? 0.6 : 0.66} />{range(f ? 46 : 64).map((i) => { const u = r(); const p = at(u); const o = (r() - 0.5) * 1.5 * th(u); return <path key={i} d={`M${X(p[0])} ${n1(p[1] + o)}l${X(-2.6 - r() * 1.6)} ${n1(-1.7 + u * 3.1)}`} stroke={r() < 0.6 ? c.hairDeep : c.hairMid} strokeWidth={0.6} opacity={0.65} strokeLinecap="round" />; })}</g>;
};
const Lips = ({m, c, uid}) => {
  const f = c.sex === 'f'; const w = m.w * (f ? 0.68 : 0.74); const h = Math.max(0, m.h * 0.62); const y = -m.s * 3.6; const s = m.s;
  const up = f ? 5.4 : 3.9; const lo = f ? 7.2 : 5.4; const it = h > 1.3 ? -h * 0.22 + s * 0.8 : s * 1.6; const ib = h > 1.3 ? h * 0.78 : s * 1.6; const wide = w * (1 + Math.max(0, s) * 0.08);
  const inTop = `C${n1(-wide * 0.5)} ${n1(it - 0.3)} ${n1(-wide * 0.2)} ${n1(it + 0.6)} 0 ${n1(it + 0.9)}C${n1(wide * 0.2)} ${n1(it + 0.6)} ${n1(wide * 0.5)} ${n1(it - 0.3)} ${n1(wide * 0.93)} ${n1(y)}`;
  const upper = `M${n1(-wide)} ${n1(y)}C${n1(-wide * 0.6)} ${n1(it - up * 0.75)} ${n1(-wide * 0.34)} ${n1(it - up * 1.18)} -2.4 ${n1(it - up)}Q0 ${n1(it - up * 0.72)} 2.4 ${n1(it - up)}C${n1(wide * 0.3)} ${n1(it - up * 1.18)} ${n1(wide * 0.56)} ${n1(it - up * 0.75)} ${n1(wide * 0.93)} ${n1(y)}C${n1(wide * 0.5)} ${n1(it - 0.3)} ${n1(wide * 0.2)} ${n1(it + 0.6)} 0 ${n1(it + 0.9)}C${n1(-wide * 0.2)} ${n1(it + 0.6)} ${n1(-wide * 0.5)} ${n1(it - 0.3)} ${n1(-wide)} ${n1(y)}Z`;
  const lower = `M${n1(-wide * 0.95)} ${n1(y + 0.2)}C${n1(-wide * 0.5)} ${n1(ib + 0.4)} ${n1(-wide * 0.2)} ${n1(ib + 1)} 0 ${n1(ib + 1)}C${n1(wide * 0.2)} ${n1(ib + 1)} ${n1(wide * 0.5)} ${n1(ib + 0.4)} ${n1(wide * 0.9)} ${n1(y + 0.2)}C${n1(wide * 0.6)} ${n1(ib + lo * 0.8)} ${n1(wide * 0.3)} ${n1(ib + lo * 1.06)} 0 ${n1(ib + lo * 1.04)}C${n1(-wide * 0.34)} ${n1(ib + lo * 1.06)} ${n1(-wide * 0.64)} ${n1(ib + lo * 0.8)} ${n1(-wide * 0.95)} ${n1(y + 0.2)}Z`;
  const hole = `M${n1(-wide)} ${n1(y)}${inTop}C${n1(wide * 0.6)} ${n1(ib + 1)} ${n1(wide * 0.3)} ${n1(ib + 1.8)} 0 ${n1(ib + 1.8)}C${n1(-wide * 0.3)} ${n1(ib + 1.8)} ${n1(-wide * 0.6)} ${n1(ib + 1)} ${n1(-wide)} ${n1(y)}Z`;
  return (
    <g>
      <ellipse cx={0} cy={ib + lo + 3.6} rx={w * 0.62} ry={3} fill={c.skinDark} opacity={0.75} filter={`url(#${uid}-b2)`} />
      {h > 1.3 && <g><clipPath id={`${uid}-ho`}><path d={hole} /></clipPath><path d={hole} fill="#3a1014" /><g clipPath={`url(#${uid}-ho)`}><ellipse cx={0} cy={ib + 2} rx={w * 0.62} ry={h * 0.34} fill="#b45a5c" /><path d={`M${-w} ${it - 6}H${w}V${n1(it + Math.min(4.6, h * 0.42))}Q0 ${n1(it + Math.min(6, h * 0.5))} ${-w} ${n1(it + Math.min(4.6, h * 0.42))}Z`} fill="#f4ede6" opacity={0.35 + 0.65 * m.teeth} /><path d={`M${-w} ${it - 3}Q0 ${it + 2} ${w} ${it - 3}`} stroke="#3a1014" strokeWidth={3} opacity={0.4} fill="none" filter={`url(#${uid}-b1)`} /></g></g>}
      <path d={lower} fill={c.lip} /><path d={upper} fill={c.lipDark} />
      <path d={`M${n1(-w * 0.34)} ${n1(ib + lo * 0.52)}Q${n1(w * 0.1)} ${n1(ib + lo * 0.78)} ${n1(w * 0.44)} ${n1(ib + lo * 0.44)}`} stroke={c.lipLight} strokeWidth={f ? 2.8 : 1.8} fill="none" strokeLinecap="round" opacity={0.85} filter={`url(#${uid}-b1)`} />
      {h <= 1.3 && <path d={`M${n1(-wide - 0.6)} ${n1(y - 0.2)}${inTop}`} stroke="#4a1c1a" strokeWidth={1.35} fill="none" strokeLinecap="round" />}
      <circle cx={-wide - 0.4} cy={y} r={1.8} fill={c.crease} opacity={0.55} filter={`url(#${uid}-b1)`} /><circle cx={wide * 0.95} cy={y} r={1.5} fill={c.crease} opacity={0.5} filter={`url(#${uid}-b1)`} />
    </g>
  );
};
const Tear = ({s, x, y}) => { const wet = smooth(0.75, 1, s.e.wet); if (!wet) return null; return [0, 0.5].map((o) => { const u = (s.t * 0.36 + o + x * 0.01) % 1; const yy = y + u * u * 56; return <g key={o} opacity={wet * (1 - smooth(0.82, 1, u))}><path d={`M${x} ${y}Q${x - 2} ${(y + yy) / 2} ${n1(x - 2 * u)} ${n1(yy)}`} stroke="#fff" strokeWidth={1.7} fill="none" opacity={0.5} /><ellipse cx={x - 2 * u} cy={yy} rx={2} ry={3} fill="#eef8ff" opacity={0.9} /><circle cx={x - 2 * u + 0.6} cy={yy - 1} r={0.8} fill="#fff" /></g>; }); };

const Head = ({s, c, uid}) => {
  const {head, e} = s; const f = c.sex === 'f';
  const fx = head.turn * 6; const fy = head.pitch * 4; const jaw = Math.min(8, s.mouth.h * 0.2);
  const b = (k) => `url(#${uid}-b${k})`; const id = `${uid}-rh`;
  const sw = -s.drag * 40 + s.flap * 5 + wobble(s.t * 1.2, 6) * 3 - head.rot * 0.55;
  const Front = HAIR[c.hair].front;
  const shape = SHAPE[c.sex];
  return (
    <g transform={headPlace(s, c)}>
      {/* ear */}
      <g transform={`translate(${-45 - fx * 0.5} ${-76 + fy * 0.4})`}><path d="M6 -17C0 -25 -13 -22 -13 -8C-13 4 -7 9 -5 17C-3 23 5 22 7 14Z" fill={c.skin} stroke={c.line} strokeWidth={1.8} /><path d="M3 -13C-3 -18 -9 -14 -8 -6C-7 1 -3 3 -2 9M-1 -8C-4 -8 -5 -3 -2 0" stroke={c.crease} strokeWidth={1.8} fill="none" strokeLinecap="round" /><path d="M2 -10C-4 -10 -3 6 1 10Z" fill={c.crease} opacity={0.6} filter={b(2)} />{f && <><circle cx={-3} cy={21} r={2.2} fill="#f2cf73" /><path d="M-3 23V34" stroke="#d9a441" strokeWidth={1.4} /><circle cx={-3} cy={36} r={3} fill="#f7e3a4" stroke="#b98a2e" strokeWidth={0.8} /></>}</g>
      <g transform={`translate(0 ${jaw * 0.3})`}>
        <clipPath id={id}><path d={shape} /></clipPath>
        <path d={shape} fill={`url(#${uid}-skin)`} stroke={c.line} strokeWidth={1.2} />
        <g clipPath={`url(#${id})`}>
          <g filter={b(7)}>
            <path d="M-60 -150C-42 -110 -40 -66 -24 -36C-10 -12 6 0 30 2V22H-70Z" fill={c.skinDark} opacity={0.85} />
            <path d="M-60 -160H70V-134C40 -146 -20 -142 -46 -112Z" fill={c.skinDark} opacity={0.6} />
            <path d={`M${50 + fx} -100C${58 + fx} -80 ${54 + fx} -48 ${36 + fx} -14L70 -10V-110Z`} fill={c.skinDark} opacity={0.6} />
            <ellipse cx={-12 + fx} cy={-60 + fy} rx={15} ry={9} fill={c.blush} opacity={(f ? 0.42 : 0.24) + e.wet * 0.2} /><ellipse cx={39 + fx} cy={-60 + fy} rx={9} ry={9} fill={c.blush} opacity={(f ? 0.38 : 0.2) + e.wet * 0.2} />
            <path d={`M${-22 + fx} ${-46 + fy}C${-14 + fx} ${-34 + fy} ${-6 + fx} ${-26 + fy} ${0 + fx} ${-14 + fy}`} stroke={c.skinDark} strokeWidth={9} fill="none" opacity={f ? 0.45 : 0.75} />
          </g>
          <g filter={b(5)}><ellipse cx={14 + fx * 0.6} cy={-134} rx={24} ry={11} fill={c.skinLight} opacity={0.8} /><ellipse cx={-10 + fx} cy={-69 + fy} rx={11} ry={4.5} fill={c.skinLight} opacity={0.85} /><ellipse cx={41 + fx} cy={-69 + fy} rx={6} ry={4} fill={c.skinLight} opacity={0.8} /><ellipse cx={17 + fx} cy={-8 + fy + jaw} rx={9} ry={4.5} fill={c.skinLight} opacity={0.75} /></g>
          {c.facialHair === 'stubble' && <g><path d={`M-50 -84L-39 -78C-35 -56 -26 -46 ${-10 + fx} ${-46 + fy}C${2 + fx} ${-48 + fy} ${10 + fx} ${-49 + fy} ${18 + fx} ${-47 + fy}C${28 + fx} ${-49 + fy} ${38 + fx} -48 46 -56L60 -66V20H-60Z`} fill={c.hairColor} opacity={0.34} filter={b(3)} />
            {(() => { const r = rng(77); return range(760).map((i) => { const x = -44 + r() * 98; const yy = -52 + r() * 54; const edge = x < -18 ? -78 : -47; if (yy < edge + 3 || (Math.abs(x - 17 - fx) < 14 && Math.abs(yy + 34) < 8)) return null; return <path key={i} d={`M${n1(x)} ${n1(yy + (x < -18 ? -16 + r() * 16 : 0))}l${n1((r() - 0.3) * 1.2)} ${n1(1 + r() * 1.1)}`} stroke={c.hairDeep} strokeWidth={0.5} opacity={0.14 + r() * 0.26} strokeLinecap="round" />; }); })()}</g>}
        </g>
      </g>
      <g transform={`translate(${n1(fx)} ${n1(fy)})`}>
        {/* nose: planes of light, wing and nostrils */}
        <g filter={b(3)}><path d="M9 -100C10 -86 8 -72 6 -60L14 -54L16 -96Z" fill={c.skinDark} opacity={f ? 0.6 : 0.8} /><path d="M12 -48Q20 -44 30 -49L27 -42H14Z" fill={c.skinDark} opacity={0.7} /><path d="M20 -94C21 -82 23 -72 24 -63" stroke={c.skinLight} strokeWidth={5} fill="none" strokeLinecap="round" /></g>
        <ellipse cx={23.5} cy={-60} rx={3.6} ry={3} fill="#fff" opacity={0.38} filter={b(1)} />
        <path d={f ? 'M8 -60C5 -58 4.5 -53 8.5 -51.5M28.5 -61C31.5 -58 31 -53 27.5 -51.8' : 'M7 -62C3 -59 2.5 -52.5 7.5 -50.8M29.5 -63C33.5 -59 33 -53 28.8 -51.2'} stroke={c.crease} strokeWidth={1.9} fill="none" strokeLinecap="round" opacity={0.62} filter={b(1)} /><path d="M9.5 -51.5C12 -54.5 15 -54 16.5 -51.5C14.5 -50.4 11.5 -50.2 9.5 -51.5ZM21.5 -51.4C23 -54 26 -54.2 27.5 -51.8C25.5 -50.4 23.5 -50.4 21.5 -51.4Z" fill="#4a211b" opacity={0.7} /><path d="M15 -50.4Q19 -48.4 23 -50.4" stroke={c.crease} strokeWidth={1.4} fill="none" opacity={0.6} filter={b(1)} />
        {/* smile lines */}
        <path d={`M4 -52C-2 -46 -5 -40 ${n1(-4 - e.smile * 2)} -33M33 -52C38 -46 39 -40 38 -35`} stroke={c.crease} strokeWidth={2.2} fill="none" strokeLinecap="round" opacity={clamp(0.08 + Math.abs(e.smile) * 0.26 + e.cheek * 0.3) * (f ? 0.5 : 0.9)} filter={b(1)} />
        <Eye c={c} s={s} uid={uid} x={-11} y={-88} k={f ? 1.25 : 1.14} dir={1} /><Eye c={c} s={s} uid={uid} x={33.5 - head.turn} y={-88} k={(f ? 1.05 : 0.98) - head.turn * 0.06} dir={-1} />
        <Brow c={c} x={-10.5} y={-106 - e.brow * 0.8 + s.blink} k={1} dir={1} tilt={e.tilt} /><Brow c={c} x={34.5} y={-106 - e.brow * 0.8 + s.blink} k={0.8} dir={-1} tilt={e.tilt} />
        {e.tilt > 5 && <path d="M10 -103Q11 -109 9 -114M17.5 -103Q17 -109 19 -114" stroke={c.crease} strokeWidth={1.6} fill="none" opacity={smooth(5, 13, e.tilt) * 0.85} strokeLinecap="round" />}
        {e.tilt < -9 && <path d="M-2 -121Q14 -127 30 -121M2 -129Q14 -134 26 -129" stroke={c.crease} strokeWidth={1.5} fill="none" opacity={smooth(9, 15, -e.tilt) * 0.5} strokeLinecap="round" />}
        <g transform="translate(17.5 -34)"><Lips m={s.mouth} c={c} uid={uid} /></g>
        {c.look?.mole && <circle cx={-22} cy={-45} r={1.5} fill="#4a261c" />}
        <Tear s={s} x={-14} y={-80} /><Tear s={s} x={36} y={-80} />
      </g>
      <Front c={c} sw={sw} uid={uid} />
    </g>
  );
};

export const RealCharacter = ({cast: c, pose: s, groundY, uid, between, light = 0.3}) => {
  const place = `translate(${s.loco.x} ${groundY - s.jump}) scale(${s.scale * s.face} ${s.scale})`;
  const Top = TOPS[c.outfit]; const Back = HAIR[c.hair].back; const [nx, ny] = s.neck; const f = c.sex === 'f';
  const sw = -s.drag * 40 + s.flap * 5 + wobble(s.t * 1.2, 6) * 3 - s.head.rot * 0.55;
  const hx = s.head.p[0]; const hy = s.head.p[1]; const w = f ? 14.5 : 23;
  const neck = `M${n1(hx - w - 5)} ${n1(hy - 34)}C${n1(hx - w)} ${n1(hy - 10)} ${n1(nx - w)} ${n1(ny)} ${n1(nx - w - (f ? 13 : 17))} ${n1(ny + 20)}L${n1(nx + w + 14)} ${n1(ny + 20)}C${n1(nx + w)} ${n1(ny + 2)} ${n1(hx + w + 1)} ${n1(hy - 6)} ${n1(hx + w + 2)} ${n1(hy - 26)}Z`;
  return (
    <g>
      <ellipse cx={s.loco.x} cy={groundY + 5} rx={96 * s.scale} ry={10 * s.scale} fill="#07060c" opacity={light} />
      <defs>
        {[1, 2, 3, 5, 7].map((k) => <filter key={k} id={`${uid}-b${k}`} x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation={k * 0.9} /></filter>)}
        <Lin id={`${uid}-skin`} stops={[[0, c.skinDark], [0.34, c.skin], [0.68, c.skinLight], [1, c.skin]]} />
        <radialGradient id={`${uid}-iris`}><stop offset="0.3" stopColor={c.irisLight} /><stop offset="0.75" stopColor={c.iris} /><stop offset="1" stopColor="#1c100a" /></radialGradient>
      </defs>
      <g transform={place}>
        {Back && <g transform={headPlace(s, c)}><Back c={c} sw={sw} uid={uid} /></g>}
        <Arm arm={s.armFar} c={c} uid={uid} far />
        <Leg leg={s.legFar} c={c} uid={uid} far /><Leg leg={s.legNear} c={c} uid={uid} />
        <clipPath id={`${uid}-nk`}><path d={neck} /></clipPath><path d={neck} fill={c.skin} stroke={c.line} strokeWidth={1.8} />
        <g clipPath={`url(#${uid}-nk)`}><path d={`M${hx - 60} ${hy - 50}H${hx + 50}V${hy - 4}Q${hx + 14} ${hy + 14} ${hx - 60} ${hy + 6}Z`} fill={c.crease} opacity={0.7} filter={`url(#${uid}-b5)`} /><path d={`M${nx - w - 16} ${ny + 24}C${nx - w + 4} ${ny} ${hx - w + 2} ${hy} ${hx - w - 4} ${hy - 30}`} stroke={c.skinDark} strokeWidth={16} fill="none" filter={`url(#${uid}-b5)`} /><path d={`M${hx - w + 10} ${hy - 6}Q${nx - 4} ${ny} ${nx + 4} ${ny + 18}`} stroke={c.skinDark} strokeWidth={3.4} fill="none" filter={`url(#${uid}-b2)`} /></g>
        <g transform={`translate(${P(s.hip)}) rotate(${s.lean})`}><Top s={s} c={c} uid={uid} /></g>
        <Head s={s} c={c} uid={uid} />
      </g>
      {between}
      <g transform={place}><Arm arm={s.armNear} c={c} uid={uid} /></g>
    </g>
  );
};
