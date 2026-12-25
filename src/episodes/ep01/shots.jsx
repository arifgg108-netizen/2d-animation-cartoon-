// Acting and camera for episode 1. All times are seconds of the voice recording.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Glow, Gradient} from '../../backgrounds/parts.jsx';
import {CAST} from '../../characters/cast.js';
import {Character} from '../../characters/Character.jsx';
import {Phone} from '../../characters/props.jsx';
import {Camera, cameraAt, Layer, Stage, useFrame} from '../../engine/Camera.jsx';
import {footContacts} from '../../engine/locomotion.js';
import {clamp, easeBack, easeInOut, lerp, range, rng, smooth, wobble} from '../../engine/math.js';
import {solve} from '../../engine/rig.js';
import {Crate, Doors, Dorm, Farm, House, Perfume, Police, Room, Suitcase, Teacup} from './sets.jsx';

const G = 985;
const {ibrahim, wife} = CAST;
const Ibrahim = (p) => <Character cast={ibrahim} groundY={G} {...p} />;
const Wife = (p) => <Character cast={wife} groundY={G} {...p} />;
const him = (act, t, g = G) => solve('ibrahim', ibrahim, act, t, g);
const her = (act, t, g = G) => solve('wife', wife, act, t, g);
/** Jump cut inside one set: camera keys hold, then jump. */
const cuts = (list) => {
  const out = {x: [], y: [], zoom: []};
  list.forEach(([from, to, a, b]) => ['x', 'y', 'zoom'].forEach((k, i) => out[k].push([from, a[i]], [to - 0.001, b[i]])));
  return out;
};

// 1 ── Date farm: hard work in the heat ───────────────────────────────────────
const farmA = {
  x: [[-0.6, 330, 330], [1.7, 930], [2.3, 1010]],
  emotion: [[0, 'guilty'], [2.6, 'broken', 0.4], [3.4, 'neutral']],
  near: [[0, 'carry'], [2.3, 'wipeBrow', 0.5]], far: [[0, 'carry'], [2.3, 'relax', 0.5]],
  look: [[0, [0.6, 0.3]], [2.9, [0.4, -0.4]]], tilt: [[0, 6], [2.4, -6, 0.5]], lean: [[0, 4], [2.3, 0]],
};
export const Farm1 = ({t}) => {
  const p = him(farmA, t);
  const drop = easeInOut(clamp((t - 2.0) / 0.35));
  const [cx, cy] = [lerp((p.handNear[0] + p.handFar[0]) / 2 + 6, 1190, drop), lerp((p.handNear[1] + p.handFar[1]) / 2 + 22, 990, drop)];
  return (
    <Camera cam={cameraAt({x: [[0, 760], [2.2, 960], [4.4, 1010]], y: [[0, 560], [2.2, 520], [4.4, 420]], zoom: [[0, 1.05], [2.2, 1.35], [4.4, 2.1]]}, t)}>
      <Farm t={t} /><Layer>
        <Ibrahim pose={p} uid="f1" scarf between={<Crate x={cx} y={cy} s={1.1} />} />
        {range(5).map((i) => { const u = (t * 0.9 + i * 0.21) % 1; const hx = p.loco.x + 20 + ((i * 23) % 60) - 20; return t > 1.6 && <path key={i} transform={`translate(${hx} ${G - 700 + u * 120})`} d="M0 -7C5 0 5 7 0 7C-5 7 -5 0 0 -7Z" fill="#dff1ff" opacity={(1 - u) * 0.9} />; })}
      </Layer>
    </Camera>
  );
};

// 2 ── Home at dusk: he arrives smiling, and the door opens ───────────────────
const arrive = {
  x: [[3.7, 120, 270], [7.9, 1080], [8.6, 1150]],
  emotion: [[0, 'warm'], [6.9, 'laugh', 0.4], [7.9, 'warm', 0.4], [9.9, 'neutral', 0.4], [11.0, 'shocked', 0.25], [12.4, 'hurt', 0.8]],
  near: [[0, 'bag'], [8.9, 'relax']], far: [[0, 'relax'], [8.8, {reach: [1330, 640]}, 0.5], [10.4, 'slump', 0.6]],
  look: [[0, [0.6, 0]], [8.5, [0.8, 0]]], tilt: [[0, 0], [6.9, -4], [8.5, 0], [11, -5, 0.3], [12.4, 7, 0.8]], lean: [[0, 0], [9.1, 5, 0.4], [10.9, -5, 0.3], [12.4, 0]],
};
export const Arrive = ({t}) => {
  const p = him(arrive, t);
  const open = easeInOut(clamp((t - 9.3) / 1.5));
  const bagX = Math.min(p.loco.x - 74, 1076);
  return (
    <Camera cam={cameraAt(cuts([[4, 6.5, [560, 520, 1.0], [800, 520, 1.12]], [6.5, 8.7, [930, 400, 1.9], [1140, 395, 2.1]], [8.7, 11.2, [1210, 560, 1.15], [1230, 540, 1.35]], [11.2, 13.7, [1150, 400, 2.0], [1160, 385, 2.9]]]), t)}>
      <House t={t} open={open} /><Layer>
        <Suitcase x={bagX} y={990} s={0.95} handle={110} /><Ibrahim pose={p} uid="a1" />
      </Layer>
    </Camera>
  );
};

// 3 ── Dormitory: the secret ticket ───────────────────────────────────────────
const dorm = {
  x: [[13, 860]],
  emotion: [[0, 'neutral'], [14.4, 'warm'], [15.9, 'laugh', 0.4], [17.0, 'warm']],
  far: [[0, 'showPhone']], near: [[0, 'relax'], [15.8, 'heart', 0.5]],
  look: [[0, [0.7, 0.1]]], tilt: [[0, 3], [15.9, -5], [17, 4]],
};
const Ticket = ({x, y, r, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M-86 -42H86V42H-86Z" fill="#fff8e8" stroke="#22161a" strokeWidth={4} /><path d="M-86 -42H86V-18H-86Z" fill="#1f7a5c" /><path d="M42 -42V42" stroke="#22161a" strokeWidth={2.5} strokeDasharray="6 5" /><text x={-22} y={12} textAnchor="middle" fontFamily="Baloo Da 2" fontWeight={800} fontSize={25} fill="#1a2438">রিয়াদ → ঢাকা</text><path d="M-70 26H18M54 -4h20M54 10h20M54 24h20" stroke="#8a8274" strokeWidth={5} /></g>
);
export const DormShot = ({t}) => {
  const p = him(dorm, t);
  const flip = clamp((t - 14.2) / 1.3) * 6;
  return (
    <Camera cam={cameraAt(cuts([[13.2, 15.85, [700, 430, 1.25], [740, 420, 1.45]], [15.85, 18.4, [930, 410, 2.0], [985, 420, 2.3]]]), t)}>
      <Dorm t={t} />
      <Layer depth={0.9}>
        {/* Wall calendar: the six months everyone expects him to stay away */}
        <g transform="translate(600 300) scale(1.25)" ><path d="M-96 -70H96V140H-96Z" fill="#f7f0e2" stroke="#22161a" strokeWidth={4} /><path d="M-96 -70H96V-28H-96Z" fill="#c9303a" /><text y={-38} textAnchor="middle" fontFamily="Baloo Da 2" fontWeight={800} fontSize={30} fill="#fff">আরও ৬ মাস</text>
          {range(6).map((i) => { const k = clamp(flip - i); const [x, y] = [-62 + (i % 3) * 62, 6 + Math.floor(i / 3) * 66]; return <g key={i}><rect x={x - 25} y={y - 24} width={50} height={52} rx={6} fill="#e4d8bf" /><text x={x} y={y + 15} textAnchor="middle" fontFamily="Baloo Da 2" fontWeight={700} fontSize={35} fill="#4a3a34">{'১২৩৪৫৬'[i]}</text>{k > 0 && <path d={`M${x - 22} ${y - 20}l${44 * k} ${44 * k}M${x + 22} ${y - 20}l${-44 * k} ${44 * k}`} stroke="#c9303a" strokeWidth={6} strokeLinecap="round" />}</g>; })}</g>
      </Layer>
      <Layer><Ibrahim pose={p} uid="d1" between={<Ticket x={p.handFar[0] + 40} y={p.handFar[1] - 26} r={-10 + wobble(t * 2, 3) * 3} />} /></Layer>
    </Camera>
  );
};

// 4 ── The flight home ────────────────────────────────────────────────────────
export const Flight = ({t}) => {
  const u = t - 18;
  const cloud = (k, x, y, s, v, o) => <path key={k} transform={`translate(${((x - u * v + 5200) % 2900) - 450} ${y}) scale(${s})`} d="M-190 30C-240 28 -240 -26 -184 -28C-180 -76 -106 -96 -70 -62C-46 -120 62 -124 84 -60C126 -88 190 -58 180 -16C236 -16 236 34 188 34Z" fill="#dfe4ff" opacity={o} />;
  return (
    <Camera cam={{x: 960, y: 540, zoom: 1, rot: 0}}>
      <Gradient id="fl-s" stops={[[0, '#0c1440'], [0.55, '#4a4a92'], [1, '#e58c78']]} /><path d="M-600 -2600H2600V2H-600Z" fill="#0c1440" /><path d="M0 0H1920V1080H0Z" fill="url(#fl-s)" /><path d="M-600 1078H2600V3600H-600Z" fill="#d9c3d6" />{range(60).map((i) => { const r = rng(i); return <circle key={i} cx={r() * 1920} cy={r() * 600} r={1 + r() * 2} fill="#fff" opacity={0.6} />; })}<circle cx={1500} cy={230} r={84} fill="#f6f1df" /><Glow id="fl-m" x={1500} y={230} r={420} color="#fff" opacity={0.4} />
      {[[0, 300, 760, 1.2], [1, 1300, 820, 1.5], [2, 2200, 730, 1.1]].map(([k, x, y, s]) => cloud(k, x, y, s, 160, 0.35))}
      <g transform={`translate(${lerp(260, 1380, clamp(u / 2.6))} ${620 - u * 74 + Math.sin(t * 3) * 6}) rotate(-7) scale(1.5)`}><path d="M-250 -10C-250 -34 -200 -40 -160 -40H170C220 -40 258 -18 262 0C258 14 220 26 170 26H-150C-210 24 -250 10 -250 -10Z" fill="#f4f6ff" stroke="#1d2448" strokeWidth={5} /><path d="M-236 -26L-280 -110H-236L-176 -40Z" fill="#1f7a5c" stroke="#1d2448" strokeWidth={5} /><path d="M20 0L-90 104H-40L110 6Z" fill="#c4cdea" stroke="#1d2448" strokeWidth={5} /><path d="M-240 8H258" stroke="#1f7a5c" strokeWidth={9} />{range(13).map((i) => <circle key={i} cx={-150 + i * 25} cy={-14} r={6.5} fill="#ffd98a" />)}<path d="M204 -30Q236 -24 246 -10H206Z" fill="#26365e" /></g>
      {[[8, 200, 1230, 3.2], [9, 1200, 1260, 3.4], [10, 2200, 1220, 3.1]].map(([k, x, y, s]) => cloud(k, x, y, s, 400, 0.75))}
      {[[5, 700, 960, 2.4], [6, 1900, 1010, 2.8], [7, 2700, 930, 2.2]].map(([k, x, y, s]) => cloud(k, x, y, s, 620, 0.8))}
    </Camera>
  );
};

// 5 ── What he imagines: his wife's hand in his ───────────────────────────────
const memHim = {x: [[19.5, 760], [20.9, 850]], emotion: [[0, 'warm']], far: [[0, 'relax'], [20.5, {reach: [985, 640]}, 0.7]], near: [[0, 'relax']], look: [[0, [0.7, 0]]], tilt: [[0, 4], [21.5, 7, 0.8]]};
const memHer = {x: [[19.5, 1130]], facing: [[0, -1]], emotion: [[0, 'warm'], [21.6, 'laugh', 0.5], [22.5, 'warm', 0.5]], far: [[0, 'relax'], [20.6, {reach: [990, 640]}, 0.7]], near: [[0, 'relax'], [21.7, 'heart', 0.6]], look: [[0, [0.7, -0.1]], [21.5, [0.5, 0.5]], [22.4, [0.7, 0]]], tilt: [[0, 3], [21.5, 9, 0.6]]};
export const Memory = ({t}) => (
  <AbsoluteFill>
    <Camera cam={cameraAt({x: [[20, 980], [23.4, 990]], y: [[20, 470], [23.4, 440]], zoom: [[20, 1.45], [23.4, 1.85]]}, t)}>
      <House t={t} mode="memory" /><Layer><Wife pose={her(memHer, t)} uid="m2" /><Ibrahim pose={him(memHim, t)} uid="m1" /></Layer>
    </Camera>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, transparent 38%, rgba(255,240,210,.9) 88%)'}} />
    <Stage>{range(22).map((i) => { const r = rng(i + 80); const u = (t * (0.08 + r() * 0.1) + r()) % 1; return <circle key={i} cx={r() * 1920 + Math.sin(t + i) * 30} cy={1080 - u * 1100} r={5 + r() * 10} fill="#fff6d8" opacity={0.55 * Math.sin(u * Math.PI)} />; })}</Stage>
  </AbsoluteFill>
);

// 6 ── Three hidden truths; the ground gives way ──────────────────────────────
const doorsAct = {x: [[23, 500]], emotion: [[0, 'neutral'], [25.6, 'suspicious'], [27.6, 'shocked', 0.25]], near: [[0, 'relax'], [28.6, 'joy2', 0.4]], far: [[0, 'relax'], [28.6, 'joy2', 0.4]], look: [[0, [0.5, 0]], [28.6, [0.2, 1]]], tilt: [[0, 0], [28.6, 9]], squat: [[0, 0], [28.6, 40, 0.3]]};
doorsAct.near[1][1] = 'call'; doorsAct.far[1][1] = 'call';
export const DoorsShot = ({t}) => {
  const lit = [25.6, 26.05, 26.5].map((at) => easeBack(clamp((t - at) / 0.35)));
  const crack = smooth(28.3, 29.6, t);
  const fall = Math.max(0, t - 29.35);
  const p = him(doorsAct, t);
  return (
    <Camera cam={{...cameraAt({x: [[23, 960], [27.4, 930], [28.4, 840], [30.7, 820]], y: [[23, 540], [27.4, 530], [28.4, 670], [30.7, 690]], zoom: [[23, 1.02], [27.4, 1.15], [28.4, 1.06], [30.7, 1.14]]}, t), rot: t > 28.3 && t < 29.8 ? Math.sin(t * 60) * 0.35 : 0}}>
      <Doors t={t} lit={lit} crack={crack} /><Layer>
        <clipPath id="o-clip"><path d="M-900 -900H2900V1010H-900Z" /></clipPath><g clipPath={fall ? 'url(#o-clip)' : undefined}><g transform={`translate(0 ${fall * fall * 620})`}><Ibrahim pose={p} uid="o1" light={crack ? 0 : 0.4} /></g></g>
      </Layer>
    </Camera>
  );
};

// 7 ── Farm at sunset: worn out, but sending every taka home ──────────────────
const duskAct = {
  x: [[30, 1000]], emotion: [[0, 'guilty'], [31.6, 'neutral'], [33.4, 'broken', 0.5], [34.6, 'guilty', 0.5], [35.9, 'neutral'], [37.0, 'warm', 0.5]],
  near: [[0, 'slump'], [33.2, 'wipeBrow', 0.6], [35.2, 'relax', 0.6]], far: [[0, 'slump'], [35.6, 'hold', 0.5], [37.4, 'showPhone', 0.5], [39.0, 'hold', 0.5]],
  look: [[0, [0.5, 0.3]], [33.3, [0.2, 0.8]], [35.7, [0.6, 0.5]], [38, [0.7, -0.1]]], tilt: [[0, 3], [33.3, 10, 0.6], [35.7, 5], [37.4, -3]], lean: [[0, 2], [33.2, 7, 0.6], [35.4, 0]],
};
export const FarmDusk = ({t}) => {
  const p = him(duskAct, t);
  return (
    <Camera cam={cameraAt(cuts([[30.4, 32.55, [1040, 395, 2.2], [1030, 385, 2.55]], [32.55, 35.8, [900, 520, 1.15], [980, 500, 1.35]], [35.8, 40.2, [1110, 450, 1.55], [1200, 420, 1.4]]]), t)}>
      <Farm t={t} mode="dusk" /><Layer>
        <Ibrahim pose={p} uid="k1" scarf between={t > 35.5 && <Phone arm={p.armFar} pose={p} at={p.handFar} />} />
        {/* Money leaving the phone for home */}
        {t > 36.6 && range(11).map((i) => { const at = 36.6 + i * 0.27; const u = (t - at) / 1.8; return u > 0 && u < 1 && <g key={i} transform={`translate(${p.handFar[0] + 20 + u * 620} ${p.handFar[1] - 60 - Math.sin(u * 2.4) * 250 + Math.sin(t * 5 + i) * 14}) rotate(${Math.sin(t * 4 + i) * 22}) scale(${0.6 + u * 0.5})`} opacity={Math.min(1, u * 6, (1 - u) * 5)}><path d="M-52 -26H52V26H-52Z" fill="#9ed08a" stroke="#1f4a2c" strokeWidth={4} /><circle r={18} fill="#e9f6df" stroke="#1f4a2c" strokeWidth={3} /><text y={12} textAnchor="middle" fontFamily="Baloo Da 2" fontWeight={800} fontSize={32} fill="#1f4a2c">৳</text></g>; })}
      </Layer>
    </Camera>
  );
};

// 8 / 11 ── Split screen: distance as love, then distance as secrecy ──────────
const splitHim = {x: [[0, 420]], emotion: [[0, 'warm'], [60.8, 'neutral'], [64, 'guilty', 0.6]], far: [[0, 'hold']], near: [[0, 'relax'], [41, 'heart', 0.6], [44, 'relax']], look: [[0, [0.6, 0.2]]], tilt: [[0, 3], [42, -3, 0.8], [63, 6, 0.8]]};
const splitHer = {x: [[0, 1500]], facing: [[0, -1], [62.7, 1]], emotion: [[0, 'warm'], [60.8, 'waiting'], [63.3, 'bitter', 0.5], [65.8, 'casual', 0.4]], far: [[0, 'hold']], near: [[0, 'relax'], [65.6, 'crossed', 0.5]], look: [[0, [0.6, 0.2]], [62.7, [0.5, 0.7]]], tilt: [[0, 4], [42, -2, 0.8], [62.9, 8, 0.5]]};
export const Split = ({t}) => {
  const dark = t > 50;
  const h = him(splitHim, t);
  const w = her(splitHer, t);
  const heal = dark ? 1 - smooth(63.4, 64.2, t) : 1;
  const pan = {y: 430 + wobble(t, 4) * 5, zoom: 1.5, rot: 0};
  // The divider is a line on the stage; in other formats it simply runs on past the 1920×1080 area.
  const f = useFrame();
  const h16 = f ? (f.w * f.out[1]) / f.out[0] : 1080;
  const edge = (y) => 960 + ((540 - y) * 58) / 540;
  const [y0, y1] = [540 - h16 / 2, 540 + h16 / 2];
  const [left, width] = f ? [f.x - f.w / 2, f.w] : [0, 1920];
  const [e0, e1] = [y0, y1].map((y) => ((edge(y) - left) / width) * 100);
  const half = (clip, children) => <AbsoluteFill style={{clipPath: clip}}>{children}</AbsoluteFill>;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {half(`polygon(0 0, ${e0}% 0, ${e1}% 100%, 0 100%)`, <Camera cam={{...pan, x: 760}}><Farm t={t} mode="dusk" /><Layer><Ibrahim pose={h} uid="s1" scarf between={<Phone arm={h.armFar} pose={h} at={h.handFar} />} /></Layer></Camera>)}
      {half(`polygon(${e0}% 0, 100% 0, 100% 100%, ${e1}% 100%)`, <AbsoluteFill><Camera cam={{...pan, x: 1130}}><Room t={t} night={dark} /><Layer><Wife pose={w} uid="s2" between={<Phone arm={w.armFar} pose={w} at={w.handFar} />} /></Layer></Camera><AbsoluteFill style={{mixBlendMode: 'multiply', background: dark ? '#7682bd' : '#fff0dc'}} /></AbsoluteFill>)}
      <Stage>
        <path d={`M${edge(y0)} ${y0}L${edge(y1)} ${y1}`} stroke="#fff4dc" strokeWidth={14} />
        {!dark && range(9).map((i) => { const u = (t * 0.33 + i / 9) % 1; return <path key={i} transform={`translate(${lerp(560, 1360, i % 2 ? u : 1 - u)} ${420 - Math.sin(u * Math.PI) * 210}) scale(${0.75 + Math.sin(u * Math.PI) * 0.65})`} d="M0 17C-28 -3 -17 -20 -7 -17Q-2 -16 0 -9Q2 -16 7 -17C17 -20 28 -3 0 17Z" fill="#ff4d6a" opacity={Math.sin(u * Math.PI)} />; })}
        <g transform={`translate(960 ${400 + Math.sin(t * 2) * 6}) scale(${(dark ? 4.6 : 4.2) * (1 + 0.06 * Math.max(0, Math.sin(t * 6.5)))})`}>
          {[-1, 1].map((d) => <g key={d} transform={`translate(${d * (1 - heal) * 7} ${(1 - heal) * 3}) rotate(${d * (1 - heal) * 13})`}><clipPath id={`sp${d}`}><path d={d < 0 ? 'M-40 -40H0L-5 -8L4 -1L-4 7L1 40H-40Z' : 'M40 -40H0L-5 -8L4 -1L-4 7L1 40H40Z'} /></clipPath><path clipPath={`url(#sp${d})`} d="M0 17C-28 -3 -17 -20 -7 -17Q-2 -16 0 -9Q2 -16 7 -17C17 -20 28 -3 0 17Z" fill={dark ? '#a31f3a' : '#e8304f'} stroke="#fff4dc" strokeWidth={1.4} /></g>)}
        </g>
        {dark && <g transform={`translate(1310 ${330}) scale(${easeBack(clamp((t - 64.2) / 0.35)) * 1.5})`}><path d="M-34 0V-24C-34 -70 34 -70 34 -24V0" fill="none" stroke="#e8c27c" strokeWidth={13} /><rect x={-50} y={-8} width={100} height={78} rx={12} fill="#e8a93c" stroke="#22161a" strokeWidth={5} /><path d="M0 20a11 11 0 0 1 6 20l4 18h-20l4 -18a11 11 0 0 1 6 -20z" fill="#22161a" /></g>}
      </Stage>
    </AbsoluteFill>
  );
};

// 9 ── Insert: a stranger's perfume and a half-finished cup ───────────────────
export const TableInsert = ({t}) => {
  const u = t - 49;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{filter: 'blur(10px) brightness(.72)', transform: useFrame() ? 'scale(1.05)' : undefined}}><Camera cam={{x: 1130 + u * 8, y: 470, zoom: 1.9, rot: 0}}><Room t={t} /></Camera></AbsoluteFill>
      <Stage style={{transform: `scale(${1.02 + u * 0.035}) translateX(${lerp(60, -70, clamp(u / 4.8))}px)`}}>
        <Gradient id="ti" stops={[[0, '#9a6442'], [1, '#4a2b1f']]} /><path d="M-300 760H2300V1300H-300Z" fill="url(#ti)" /><path d="M-300 1298H2300V3600H-300Z" fill="#4a2b1f" /><path d="M-300 760H2300V776H-300Z" fill="#c98f60" />{range(7).map((i) => <path key={i} d={`M-300 ${810 + i * 42}C500 ${800 + i * 44} 1200 ${826 + i * 40} 2300 ${808 + i * 43}`} stroke="#5f3a28" strokeWidth={4} fill="none" opacity={0.6} />)}
        <Glow id="ti-g" x={760} y={620} r={560} color="#ffcf85" opacity={0.45} />
        <ellipse cx={700} cy={836} rx={170} ry={20} fill="#2a1510" opacity={0.5} /><g transform="translate(700 826) scale(3.1)"><Perfume /></g><ellipse cx={1230} cy={846} rx={250} ry={24} fill="#2a1510" opacity={0.5} /><g transform="translate(1220 842) scale(3.3)"><Teacup t={t} /></g>
        {/* Scent drifting from the bottle */}
        {range(5).map((i) => { const k = (t * 0.3 + i / 5) % 1; return <path key={i} d={`M${710 + k * 160 + Math.sin(t * 1.5 + i) * 26} ${390 - k * 240}c-50 -44 40 -70 0 -116s50 -60 10 -100`} stroke="#d7b6ff" strokeWidth={15} fill="none" strokeLinecap="round" opacity={0.42 * Math.sin(k * Math.PI)} />; })}
      </Stage>
    </AbsoluteFill>
  );
};

// 7b / 10 / 12 / 15 ── Inside the room: one continuous performance ────────────
const roomHim = {
  x: [[44.0, -120, 260], [46.6, 420], [47.2, 450], [53.6, 450], [54.7, 610], [68.2, 610], [69.7, 760]],
  emotion: [[0, 'neutral'], [47.0, 'suspicious'], [54.8, 'shocked', 0.25], [57.9, 'suspicious'], [68.2, 'hurt', 0.4], [71.5, 'suspicious', 0.4], [74.5, 'angry', 0.4], [76.6, 'hurt', 0.4], [79.3, 'shocked', 0.4], [80.6, 'broken', 0.7]],
  near: [[0, 'relax'], [80.2, 'hairHold', 0.8]], far: [[0, 'relax'], [71.7, 'explain', 0.5], [73.9, 'relax', 0.4], [74.6, 'accuse', 0.4], [76.6, 'slump', 0.6]],
  look: [[0, [0.6, 0]], [47.3, [-0.4, -0.2]], [48.1, [0.8, 0.2]], [57.8, [0.9, -0.3]], [68.2, [0.7, 0]], [74.6, [0.5, 0.6]], [75.6, [0.8, 0]], [80.4, [0.2, 1]]],
  turn: [[0, 0], [47.3, -0.5], [48.1, 0.3]], tilt: [[0, 0], [47.3, -4], [48.2, 3], [54.8, -5, 0.25], [68.3, 5], [71.8, -2], [73.4, 4], [74.6, -3], [80.4, 12, 0.7]],
  lean: [[0, 0], [54.8, -4, 0.25], [57, 0], [74.6, 4], [76.8, 0], [80.4, 5, 0.6]],
};
const roomHer = {
  x: [[44, 1230], [86.4, 1230]],
  facing: [[0, 1], [54.95, -1]],
  emotion: [[0, 'warm'], [54.5, 'shocked', 0.15], [56.1, 'guilty', 0.3], [57.8, 'shocked', 0.3], [59.4, 'guilty'], [71.5, 'guilty'], [73.5, 'shocked', 0.3], [75.2, 'hurt', 0.4], [76.9, 'crying', 0.6], [80.6, 'broken', 0.6]],
  far: [[0, 'hold'], [54.5, 'call', 0.2], [56.0, 'behind', 0.4], [69, 'relax', 0.5], [77.4, 'plead', 0.5], [79.6, 'heart', 0.5]],
  near: [[0, 'relax'], [54.5, 'stop', 0.25], [56.0, 'relax', 0.4], [76.9, 'wipeTear', 0.6], [78.3, 'plead', 0.5], [80.0, 'wipeTear', 0.6]],
  look: [[0, [0.5, 0.6]], [54.5, [0.9, 0]], [56.4, [0.2, 0.9]], [57.8, [-0.9, -0.1], 0.2], [59.6, [0.7, 0.2]], [71.5, [0.5, 0.7]], [73.5, [0.8, 0]], [76.9, [0.4, 0.8]], [78.2, [0.7, 0]], [80.4, [0.1, 1]]],
  tilt: [[0, 8], [54.5, -8, 0.15], [56.3, 7], [57.8, -2], [71.5, 7], [73.5, -4], [76.9, 10], [80.4, 13]],
  lean: [[0, 0], [54.5, -6, 0.15], [56.2, 2]],
};
const roomCam = cuts([
  [43.9, 46.0, [480, 520, 1.05], [560, 520, 1.12]], [46.0, 49.2, [470, 420, 1.7], [470, 400, 2.0]],
  [53.4, 54.35, [900, 520, 1.12], [900, 520, 1.15]], [54.35, 55.95, [1220, 420, 1.95], [1215, 410, 2.15]], [55.95, 57.6, [1230, 500, 1.6], [1236, 510, 1.8]], [57.6, 60.0, [1230, 400, 1.7], [1150, 390, 1.9]], [60.0, 61.2, [650, 390, 2.2], [650, 385, 2.3]],
  [67.9, 69.75, [930, 500, 1.2], [950, 490, 1.28]], [69.75, 71.6, [770, 400, 2.0], [780, 390, 2.2]], [71.6, 74.45, [790, 395, 2.2], [800, 385, 2.45]], [74.45, 76.75, [890, 500, 1.4], [900, 480, 1.5]], [76.75, 79.2, [1210, 420, 2.1], [1205, 410, 2.4]], [79.2, 82.2, [790, 400, 1.95], [775, 385, 2.4]],
]);
export const RoomShot = ({t}) => {
  const h = him(roomHim, t);
  const w = her(roomHer, t);
  const shade = t > 57.7 && t < 60.2 ? lerp(1215, 990, smooth(57.9, 59.9, t)) : null;
  const phone = t < 69 && <Phone arm={w.armFar} pose={w} at={w.handFar} />;
  return (
    <Camera cam={cameraAt(roomCam, t, 0.7)}>
      <Room t={t} shade={shade} /><Layer>
        {t > 56.2 && phone}<Wife pose={w} uid="r2" between={t <= 56.2 && phone} /><Ibrahim pose={h} uid="r1" />
        {t < 69 && <Suitcase x={Math.min(h.loco.x - 74, 330)} y={990} s={0.95} handle={110} />}
      </Layer>
    </Camera>
  );
};

// 13 ── The real story is still standing outside the door ─────────────────────
const strangerAct = {x: [[81.5, 860, 160], [83.2, 1110]], emotion: [[0, 'neutral']], far: [[0, 'relax'], [83.4, {reach: [1330, 600]}, 0.5]], near: [[0, 'pocket']], tilt: [[0, 4]]};
export const Outside = ({t}) => (
  <Camera cam={cameraAt({x: [[81.6, 1080], [85.3, 1190]], y: [[81.6, 520], [85.3, 500]], zoom: [[81.6, 1.05], [85.3, 1.5]]}, t)}>
    <House t={t} mode="night" /><Layer>
      <g style={{filter: 'brightness(.1) saturate(.4)'}}><Character cast={CAST.abir} pose={solve('-', CAST.abir, strangerAct, t, G)} groundY={G} uid="x1" /></g>
    </Layer>
  </Camera>
);

// 15 ── That night: what is she hiding? ───────────────────────────────────────
const hideAct = {
  x: [[86, 1230], [86.5, 1230], [87.4, 1120]], facing: [[0, -1]], emotion: [[0, 'worry']], far: [[0, 'hold'], [87.3, {reach: [985, 800]}, 0.55], [88.4, 'relax', 0.5]], near: [[0, 'hold'], [87.3, 'relax', 0.5], [88.5, 'heart', 0.4]],
  look: [[0, [-0.9, 0]], [86.9, [0.6, 0.8]], [88.5, [-0.9, 0]]], tilt: [[0, -4], [87, 9], [88.5, -3]], lean: [[0, 0], [87.3, 26, 0.5], [88.4, 0, 0.5]], squat: [[0, 0], [87.3, 62, 0.5], [88.4, 0, 0.5]],
};
hideAct.emotion = [[0, 'guilty'], [86.6, 'shocked', 0.3], [87.2, 'guilty', 0.3], [88.5, 'pleading', 0.3]];
export const Hide = ({t}) => {
  const p = her(hideAct, t);
  const lid = smooth(86.9, 87.3, t) * (1 - smooth(88.25, 88.55, t));
  const into = smooth(87.75, 88.1, t);
  const [px, py] = [lerp(p.handFar[0] - 8, 950, into), lerp(p.handFar[1] - 6, 900, into)];
  return (
    <AbsoluteFill>
      <Camera cam={cameraAt({x: [[86.3, 1140], [89.4, 1040]], y: [[86.3, 480], [87.6, 610], [89.4, 560]], zoom: [[86.3, 1.4], [87.6, 1.65], [89.4, 1.75]]}, t)}>
        <Room t={t} night /><Layer>
          <Glow id="hd" x={960} y={850} r={380} color="#ffc56b" opacity={0.3 + lid * 0.5} />
          <g transform={`translate(840 840) rotate(${-lid * 62})`}><path d="M0 0V-34Q0 -50 16 -50H214Q230 -50 230 -34V0Z" fill="#8a4a38" stroke="#22161a" strokeWidth={5} /></g>
          <Wife pose={p} uid="n2" />
          {into < 1 && <g transform={`translate(${px} ${py}) rotate(${-12 + into * 20})`}><path d="M-44 -28H44V28H-44Z" fill="#d9b277" stroke="#22161a" strokeWidth={4} /><path d="M-44 -28L0 6L44 -28" fill="none" stroke="#22161a" strokeWidth={4} /><circle cy={6} r={9} fill="#c9303a" /></g>}
          <path d="M840 842H1070V985H840Z" fill="#a35a42" stroke="#22161a" strokeWidth={5} /><path d="M840 880H1070M885 842V985M1025 842V985" stroke="#6b3427" strokeWidth={8} /><path d="M940 858h30v34h-30z" fill="#e0b04e" stroke="#22161a" strokeWidth={4} />
        </Layer>
      </Camera>
      <AbsoluteFill style={{mixBlendMode: 'multiply', background: 'radial-gradient(circle at 46% 62%, #ffe2b0, #4a5796 62%)'}} />
    </AbsoluteFill>
  );
};

// 16 ── The next day ──────────────────────────────────────────────────────────
const policeAct = {x: [[88.8, 420, 230], [91.3, 900], [91.9, 960]], emotion: [[0, 'hurt'], [91.4, 'broken', 0.5], [92, 'hurt', 0.4]], near: [[0, 'relax']], far: [[0, 'relax']], look: [[0, [0.6, 0.4]], [91.4, [0.8, -0.3]]], tilt: [[0, 7], [91.5, -3]]};
export const PoliceShot = ({t}) => (
  <Camera cam={cameraAt({x: [[89, 900], [92.5, 1020]], y: [[89, 540], [92.5, 480]], zoom: [[89, 1.0], [92.5, 1.45]]}, t)}><Police t={t} /><Layer><Ibrahim pose={him(policeAct, t)} uid="p1" /></Layer></Camera>
);

// 14, 17 ── End cards ─────────────────────────────────────────────────────────
/** Lettering of the end cards: the caption typeface in tall formats. */
const useBig = () => (useFrame() ? {...big, fontFamily: 'Tiro Bangla', fontWeight: 400, WebkitTextStroke: '4px currentColor', textShadow: '0 6px 34px rgba(0,0,0,.75)', color: '#fff'} : big);
const big = {fontFamily: 'Baloo Da 2', fontWeight: 800, WebkitTextStroke: '26px #12060c', paintOrder: 'stroke fill', whiteSpace: 'nowrap', lineHeight: 1.25};
export const PartCard = ({t}) => {
  const title = useBig();
  const k = easeBack(clamp((t - 85.15) / 0.4));
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{filter: 'blur(9px) brightness(.45)', transform: useFrame() ? 'scale(1.05)' : undefined}}><Outside t={85.2 + (t - 85.2) * 0.2} /></AbsoluteFill>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', paddingBottom: 130}}><div style={{color: '#ffd23f', ...title, fontSize: 250, transform: `scale(${lerp(2.2, 1, k)}) rotate(-4deg)`, opacity: clamp(k * 1.5)}}>পর্ব ১</div></AbsoluteFill>
    </AbsoluteFill>
  );
};
export const Cta = ({t}) => {
  const title = useBig();
  const k = easeBack(clamp((t - 92.4) / 0.45));
  const typed = t > 93.3;
  const sent = easeBack(clamp((t - 94.05) / 0.35));
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{filter: 'blur(9px) brightness(.4)', transform: useFrame() ? 'scale(1.05)' : undefined}}><PoliceShot t={92.4} /></AbsoluteFill>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', gap: 46, paddingBottom: 190, transform: `scale(${k})`}}>
        <div style={{color: '#ffd23f', ...title, fontSize: 176}}>পার্ট ২ চান?</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 28, width: 980, height: 150, borderRadius: 80, background: '#fff', padding: '0 24px 0 32px', boxSizing: 'border-box', fontFamily: 'Hind Siliguri', fontWeight: 600, fontSize: 62, color: typed ? '#14161f' : '#8d93a3', boxShadow: '0 14px 0 rgba(0,0,0,.45)'}}>
          <div style={{width: 94, height: 94, borderRadius: 99, background: 'linear-gradient(140deg,#5f7050,#a3242f)', flex: 'none'}} />
          <div style={{flex: 1}}>{typed ? <span style={{fontFamily: title.fontFamily, fontWeight: title.fontWeight, fontSize: 92}}>২</span> : 'কমেন্ট লিখুন…'}{Math.floor(t * 3) % 2 === 0 && <span style={{color: '#c8102e'}}>|</span>}</div>
          <div style={{width: 112, height: 112, borderRadius: 99, background: typed ? '#c8102e' : '#c9cdd8', display: 'grid', placeItems: 'center', transform: `scale(${1 + 0.18 * Math.sin(sent * Math.PI)})`}}><svg width={62} height={62} viewBox="0 0 24 24"><path d="M2 21L23 12L2 3V10L17 12L2 14Z" fill="#fff" /></svg></div>
        </div>
      </AbsoluteFill>
      <Stage>{sent > 0 && range(8).map((i) => { const u = clamp((t - 94.1 - i * 0.05) / 1.2); return <path key={i} transform={`translate(${1395 + Math.sin(i * 2.1 + u * 4) * 90} ${520 - u * 430}) scale(${1.6 + (i % 3) * 0.5})`} d="M0 17C-28 -3 -17 -20 -7 -17Q-2 -16 0 -9Q2 -16 7 -17C17 -20 28 -3 0 17Z" fill="#ff4d6a" opacity={(1 - u) * (u > 0 ? 1 : 0)} />; })}</Stage>
    </AbsoluteFill>
  );
};

/** Everything scripts/check.mjs verifies: [name, cast id, act, from, to]. */
export const ACTS = [['farm', 'ibrahim', farmA, 0, 4.3], ['arrive', 'ibrahim', arrive, 4.1, 13.5], ['dorm', 'ibrahim', dorm, 13.3, 18.2], ['memory', 'ibrahim', memHim, 20, 23.4], ['memory', 'wife', memHer, 20, 23.4], ['doors', 'ibrahim', doorsAct, 23.2, 30], ['dusk', 'ibrahim', duskAct, 30.6, 40], ['room', 'ibrahim', roomHim, 44, 82], ['room', 'wife', roomHer, 44, 82], ['outside', 'abir', strangerAct, 81.7, 85.2], ['hide', 'wife', hideAct, 86.5, 89.3], ['police', 'ibrahim', policeAct, 89.1, 92.4]];
export const STEPS = [[farmA, 0, 4.2], [arrive, 4.1, 13], [roomHim, 44, 71], [strangerAct, 81.7, 85], [policeAct, 89.1, 92.3]].flatMap(([a, from, to]) => footContacts(a.x, 1.02).filter((c) => c.t > from && c.t < to));
