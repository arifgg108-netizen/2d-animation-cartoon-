// Sets and props of "পাওনা", part 1. Everything here lives in the 1080×1920 space of backgrounds/nova.jsx (feet at FLOOR).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FLOOR, SETS4} from '../../backgrounds/nova.jsx';
import {Gradient, Glow, Skyline} from '../../backgrounds/parts.jsx';
import {Character} from '../../characters/Character.jsx';
import {cameraAt} from '../../engine/Camera.jsx';
import {clamp, easeInOut, lerp, range, rng, smooth, wobble} from '../../engine/math.js';
import {solve} from '../../engine/rig.js';
import {pop} from '../s2ep01/sets.jsx';

export {clamp, FLOOR, lerp, pop, range, rng, smooth, wobble, Glow};
export const ramp = (a, b, t) => easeInOut(clamp((t - a) / (b - a)));
export const HAND = {fontFamily: 'Atma', fontWeight: 500};
export const SANS = {fontFamily: 'Noto Sans Bengali', fontWeight: 500};
export const SERIF = {fontFamily: 'Noto Serif Bengali', fontWeight: 800};
const INK = '#2b1b2e';
const PEN = '#27408c';
export const K = 1.42;

/** Camera for the tall sets: x/y is the point at the centre of frame. */
export const Shot = ({t, shake = 1, children, ...keys}) => {
  const c = cameraAt({x: [[0, 540]], y: [[0, 960]], ...keys}, t, shake);
  return <AbsoluteFill><svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{position: 'absolute'}}><g transform={`translate(540 960) rotate(${c.rot}) scale(${c.zoom}) translate(${-c.x} ${-c.y})`}>{children}</g></svg></AbsoluteFill>;
};
export const Flat = ({children, style}) => <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{position: 'absolute', ...style}}>{children}</svg>;
/** One person in a nova set; `prop(pose)` is drawn between body and near arm. */
export const P4 = ({c, act, t, uid, who = '-', light = SETS4.living, prop, k = K}) => {
  const pose = solve(who, c, {scale: k, ...act}, t, FLOOR);
  return <Character cast={c} pose={pose} groundY={FLOOR} uid={uid} rim={light.rim} form={{...light.form, side: light.form.side * Math.sign(pose.face)}} between={prop?.(pose)} />;
};
export const Living = SETS4.living; export const Bedroom = SETS4.bedroom;

// ── Afternoon tea stall ──────────────────────────────────────────────────────
export const Tea = {
  rim: '#ffdf9c', form: {side: 1, shade: '#5a2a50', depth: 0.3, glow: 0.45},
  back: ({t, uid = 'tea'}) => <g>
    <Gradient id={`${uid}s`} stops={[[0, '#f2a66a'], [0.35, '#ffcf8c'], [0.6, '#ffe9bd']]} /><rect x={-300} y={-300} width={1680} height={2000} fill={`url(#${uid}s)`} /><Glow id={`${uid}g`} x={930} y={520} r={620} color="#fff6d0" opacity={0.95} />
    <Skyline from={-250} to={1400} y={1260} seed={31} h={420} fill="#e7a47c" lit="#fff0c0" density={0.1} w={150} /><Skyline from={-250} to={1400} y={1330} seed={9} h={250} fill="#c97a68" lit="#ffe2a0" density={0.16} w={120} />
    <g stroke="#7c4a4c" strokeWidth={4} fill="none" opacity={0.7}><path d="M-60 330Q460 470 1160 290M-60 390Q520 540 1160 350" /></g>
    <Gradient id={`${uid}f`} stops={[[0, '#d99a70'], [0.4, '#a86a5a'], [1, '#5f3a4c']]} /><rect x={-300} y={1400} width={1680} height={820} fill={`url(#${uid}f)`} /><path d="M-300 1400H1380V1416H-300Z" fill="#8a5048" /><path d="M620 1416H940L1200 2200H500Z" fill="#ffe2a4" opacity={0.25} />
    <g>
      <path d="M90 640H990V1420H90Z" fill="#6a3f34" /><path d="M120 680H960V1130H120Z" fill="#ffc878" /><Glow id={`${uid}i`} x={540} y={820} r={430} color="#fff0b8" opacity={0.85} />
      <path d="M120 830H960V846H120ZM120 980H960V996H120Z" fill="#8a5236" />
      {range(11).map((i) => { const h = 74 + ((i * 29) % 30); return <g key={i} transform={`translate(${146 + i * 74} 830)`}><path d={`M0 0V${-h + 12}Q0 ${-h} 12 ${-h}H42Q54 ${-h} 54 ${-h + 12}V0Z`} fill={['#f7e7c8', '#e98a5a', '#7fb3a0', '#f0c35a', '#d8665a'][i % 5]} /><path d={`M4 ${-h - 12}H50V${-h + 2}H4Z`} fill="#b04a3a" /><path d={`M9 ${-h + 16}V-10`} stroke="#fff" strokeWidth={5} opacity={0.6} /></g>; })}
      {range(13).map((i) => <path key={i} d={`M${150 + i * 62} 980v-30q0 -20 20 -20t20 20v30z`} fill={['#c98a4a', '#e2b06a', '#a8683a'][i % 3]} />)}
      <path d="M60 1130H1020V1176H60Z" fill="#a8653f" /><path d="M90 1176H990V1420H90Z" fill="#2f8078" /><path d="M90 1176H990V1196H90Z" fill="#1f5f5a" />{range(6).map((i) => <path key={i} d={`M${112 + i * 148} 1216h116v176h-116z`} fill="none" stroke="#1f5f5a" strokeWidth={6} />)}
      <g transform="translate(820 1130)"><path d="M-70 0Q-84 -86 -30 -104H30Q84 -86 70 0Z" fill="#c9d3da" stroke={INK} strokeWidth={4} /><path d="M66 -50L116 -92L124 -80L74 -14Z" fill="#aab6c0" stroke={INK} strokeWidth={4} /><path d="M-40 -104Q0 -176 40 -104" stroke={INK} strokeWidth={9} fill="none" /><path d="M-46 -84Q-58 -40 -50 -10" stroke="#fff" strokeWidth={9} fill="none" opacity={0.7} />{range(4).map((i) => { const u = (t * 0.5 + i / 4) % 1; return <circle key={i} cx={122 + wobble(t, i) * 14} cy={-96 - u * 210} r={12 + u * 34} fill="#fff" opacity={0.42 * (1 - u)} />; })}</g>
      <path d="M70 340h20v300h-20zM990 340h20v300h-20z" fill="#5a3430" /><path d="M30 230H1050V366H30Z" fill="#8f2f36" /><path d="M44 244H1036V352H44Z" fill="none" stroke="#ffd98a" strokeWidth={4} /><text x={540} y={326} textAnchor="middle" fontSize={76} fill="#ffe9b8" {...SERIF}>চা-নাস্তা</text>
      {range(12).map((i) => <path key={i} d={`M${30 + i * 85} 574H${115 + i * 85}L${120 + i * 85 + (i - 6) * 3} 700q-42 44 -85 0Z`} fill={i % 2 ? '#fbf0da' : '#d9503f'} />)}<path d="M30 574H1050V592H30Z" fill="#000" opacity={0.18} />
      {[300, 690].map((x, i) => <g key={x}><path d={`M${x} 700V750`} stroke="#3a2420" strokeWidth={5} /><circle cx={x} cy={768 + wobble(t, i) * 2} r={22} fill="#fff8d8" /><Glow id={`${uid}b${i}`} x={x} y={768} r={130} color="#fff0b0" opacity={0.8} /></g>)}
    </g>
  </g>,
  front: ({t}) => <g fill="#fff2c4">{range(22).map((i) => { const r = rng(i + 90); const u = (t * (0.03 + r() * 0.05) + r()) % 1; return <circle key={i} cx={r() * 1080 + wobble(t * 0.6, i) * 24} cy={lerp(1500, 420, u)} r={2 + r() * 4} opacity={0.6 * Math.sin(u * Math.PI)} />; })}</g>,
};
export const Cup = ({p, t, side = 'handNear'}) => { const [x, y] = p[side]; return <g transform={`translate(${x} ${y - 6})`}><path d="M-22 -48H22L16 20H-16Z" fill="#fff" opacity={0.55} stroke={INK} strokeWidth={3.5} /><path d="M-20 -34H20L16 18H-16Z" fill="#b5642e" /><path d="M-20 -34H20V-26H-20Z" fill="#e0a060" />{range(3).map((i) => { const u = (t * 0.6 + i / 3 + x * 0.01) % 1; return <circle key={i} cx={wobble(t, i) * 8} cy={-54 - u * 90} r={6 + u * 15} fill="#fff" opacity={0.4 * (1 - u)} />; })}</g>; };
export const Note = ({x = 0, y = 0, r = 0, s = 1, v = '১০০', c = '#d98a8a', d = '#a85560'}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-130} y={-62} width={260} height={124} rx={8} fill={c} stroke={INK} strokeWidth={4} /><rect x={-116} y={-48} width={232} height={96} rx={6} fill="none" stroke={d} strokeWidth={4} /><circle r={38} fill="#fff4e2" opacity={0.75} /><path d="M-116 20Q-60 -10 0 20T116 20V48H-116Z" fill={d} opacity={0.3} /><text y={17} textAnchor="middle" fontSize={46} fill={d} stroke={d} strokeWidth={2} {...SANS}>{v}</text><text x={-82} y={-16} textAnchor="middle" fontSize={26} fill={d} {...SANS}>{v}</text><text x={82} y={42} textAnchor="middle" fontSize={26} fill={d} {...SANS}>{v}</text></g>;

// ── Medicine strip: `left` pills still inside ────────────────────────────────
export const Strip = ({left = 10, shine = 0, uid = 'st'}) => <g>
  <linearGradient id={`${uid}f`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f4f7fb" /><stop offset="0.45" stopColor="#b9c4d2" /><stop offset="0.6" stopColor="#e9eef5" /><stop offset="1" stopColor="#93a0b2" /></linearGradient>
  <rect x={-322} y={-166} width={660} height={350} rx={28} fill="#000" opacity={0.28} /><rect x={-330} y={-180} width={660} height={350} rx={26} fill={`url(#${uid}f)`} stroke="#4b5568" strokeWidth={5} />
  <path d="M-330 -6H330" stroke="#7c889a" strokeWidth={3} strokeDasharray="10 9" /><path d={range(6).map((i) => `M${-198 + i * 132} -180V170`).slice(0, 4).join('')} stroke="#7c889a" strokeWidth={3} strokeDasharray="10 9" opacity={0.8} />
  {range(10).map((i) => { const x = -264 + (i % 5) * 132; const y = i < 5 ? -92 : 82; return i < left ? <g key={i} transform={`translate(${x} ${y})`}><ellipse rx={49} ry={49} fill="#8f9bad" /><circle r={42} fill="#f46f6a" /><path d="M-42 0A42 42 0 0 1 42 0Z" fill="#ff9a8c" /><path d="M-28 -18Q-14 -36 10 -34" stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.9} /></g>
    : <g key={i} transform={`translate(${x} ${y})`}><circle r={49} fill="#8f9bad" /><path d="M-38 -8L-20 -34L-4 -20L14 -40L24 -14L42 -6L26 12L32 34L4 26L-14 40L-20 14Z" fill="#3a4254" /><path d="M-38 -8L-20 -34L-14 -12ZM14 -40L24 -14L8 -18ZM32 34L26 12L10 20Z" fill="#eef2f8" /></g>; })}
  {shine > 0 && shine < 1 && <><clipPath id={`${uid}c`}><rect x={-330} y={-180} width={660} height={350} rx={26} /></clipPath><path clipPath={`url(#${uid}c)`} d={`M${lerp(-560, 420, shine)} 190L${lerp(-420, 560, shine)} -200H${lerp(-330, 650, shine)}L${lerp(-470, 510, shine)} 190Z`} fill="#fff" opacity={0.5} /></>}
</g>;

// ── The wardrobe: doors swing with k ─────────────────────────────────────────
export const Almirah = ({k = 0}) => <g transform="translate(600 0)">
  <path d="M-16 1560H456V1590H-16Z" fill="#000" opacity={0.25} /><path d="M-14 560H454V610H-14Z" fill="#7a4a34" /><path d="M0 606H440V1572H0Z" fill="#8f5a3c" /><path d="M18 626H422V1540H18Z" fill="#2a1726" />
  <g opacity={clamp(k * 3)}><path d="M18 626H422V1540H18Z" fill="#4a2c34" /><Glow id="alg" x={220} y={900} r={330} color="#ffcf8a" opacity={0.5} />
    {[820, 1030, 1260].map((y, j) => <g key={y}><path d={`M18 ${y}H422V${y + 18}H18Z`} fill="#b57a4c" />{range(j === 1 ? 2 : 3).map((i) => range(4).map((q) => <rect key={`${i}${q}`} x={36 + i * 128 + (q % 2) * 4} y={y - 27 - q * 27} width={112} height={25} rx={8} fill={[['#c9607a', '#f0c27a', '#6f9aa8', '#e9dccb'], ['#7a86b8', '#e0907a', '#f3e6d2', '#8fb08a'], ['#d9a15a', '#a66a94', '#eed9c0', '#6aa39a']][(i + j) % 3][q]} />))}</g>)}
    <path d="M30 660H410" stroke="#e6b98a" strokeWidth={9} /><path d="M70 660V776H150L156 690ZM190 660V786H280L270 690ZM320 660V770H392L380 690Z" fill="#a86a80" />
    <g transform="translate(346 1030)"><rect x={-46} y={-62} width={104} height={20} rx={3} fill="#7c2f3a" /><rect x={-42} y={-43} width={98} height={12} fill="#f5ead0" /></g></g>
  {[0, 1].map((i) => { const w = lerp(1, 0.16, k); return <g key={i} transform={i ? `translate(440 0) scale(${-w} 1)` : `scale(${w} 1)`}><g transform={`skewY(${-k * 5})`}><path d="M0 606H220V1560H0Z" fill="#b5754a" stroke="#6a3c2a" strokeWidth={6} /><path d="M30 646H190V1040H30ZM30 1090H190V1520H30Z" fill="#c98a5a" stroke="#8f5a3c" strokeWidth={6} /><path d="M44 660L110 1020M44 1110L110 1500" stroke="#e0a874" strokeWidth={6} opacity={0.5} /><circle cx={200} cy={1064} r={11} fill="#f0cf86" stroke="#6a3c2a" strokeWidth={4} /></g></g>; })}
</g>;

// ── The notebook ─────────────────────────────────────────────────────────────
/** Handwriting that writes itself from `at`, over `dur` seconds. */
export const Write = ({t, at, dur = 0.5, x, y, size = 84, fill = PEN, w = 760, anchor = 'start', id, children}) => { const k = clamp((t - at) / dur); const x0 = anchor === 'start' ? x - 20 : anchor === 'end' ? x - w : x - w / 2; return k > 0 && <g><clipPath id={id}><rect x={x0} y={y - size * 1.3} width={(w + 30) * k} height={size * 2} /></clipPath><text clipPath={k < 1 ? `url(#${id})` : undefined} x={x} y={y} textAnchor={anchor} fontSize={size} fill={fill} stroke={fill} strokeWidth={size * 0.012} {...HAND}>{children}</text></g>; };
export const PW = 860; export const PH = 1150;
/** One ruled page, origin at its top-left corner. */
export const Page = ({title, lamp = 0.35, uid, children}) => <g>
  <linearGradient id={`${uid}p`} x1="0" y1="0" x2="1" y2="0.25"><stop offset="0" stopColor="#e9d8b4" /><stop offset="0.12" stopColor="#fbf1d9" /><stop offset="1" stopColor="#f6e6c4" /></linearGradient>
  <path d={`M0 0H${PW - 26}L${PW} 30V${PH}H0Z`} fill={`url(#${uid}p)`} stroke="#b59a70" strokeWidth={3} /><path d={`M${PW - 26} 0L${PW} 30H${PW - 26}Z`} fill="#d9c298" />
  {range(9).map((i) => <path key={i} d={`M0 ${246 + i * 104}H${PW}`} stroke="#9db6cf" strokeWidth={3} opacity={0.75} />)}<path d="M104 0V1150M112 0V1150" stroke="#e08a86" strokeWidth={3} opacity={0.8} />
  {range(9).map((i) => { const r = rng(i * 7 + uid.length); return <circle key={i} cx={r() * PW} cy={r() * PH} r={4 + r() * 20} fill="#c9a36a" opacity={0.07} />; })}
  {title && <text x={PW / 2 + 40} y={150} textAnchor="middle" fontSize={82} fill={PEN} {...HAND}>{title}</text>}{title && <path d={`M${PW / 2 - 110} 178Q${PW / 2 + 40} 190 ${PW / 2 + 190} 174`} stroke={PEN} strokeWidth={5} fill="none" strokeLinecap="round" />}
  {children}<path d={`M0 0H70V${PH}H0Z`} fill="#6b4a2c" opacity={0.14} /><path d={`M0 0H${PW}V${PH}H0Z`} fill="#2a1540" opacity={lamp * 0.12} />
</g>;
/** Desk at night with the open book; pages are drawn by the shot at the page origin. */
export const Desk = ({t, children, x = 110, y = 270, r = -1.6, s = 1, thumb = true}) => <g>
  <rect x={-400} y={-400} width={1900} height={2800} fill="#3a2030" />{range(9).map((i) => <path key={i} d={`M-400 ${-100 + i * 260}Q500 ${-130 + i * 264} 1500 ${-80 + i * 258}`} stroke="#2a1524" strokeWidth={9} fill="none" opacity={0.8} />)}
  <Glow id="dkg" x={780} y={420} r={1100} color="#ffbe6e" opacity={0.6} />
  <g transform={`translate(${x + 430} ${y + 575}) rotate(${r}) scale(${s}) translate(-430 -575)`}><rect x={-60} y={-14} width={PW + 90} height={PH + 50} rx={16} fill="#000" opacity={0.4} /><rect x={-70} y={-30} width={PW + 92} height={PH + 56} rx={14} fill="#7c2f3a" stroke="#4a1824" strokeWidth={5} />{[10, 7, 4].map((o) => <rect key={o} x={o} y={o} width={PW} height={PH} fill="#ecdcb8" stroke="#c4a97c" strokeWidth={2} />)}
    {children}
    {range(13).map((i) => <g key={i} transform={`translate(-6 ${52 + i * 87})`}><circle cx={30} r={9} fill="#4a2a30" /><path d="M30 0C6 -24 -44 -20 -46 4" stroke="#d9dfe6" strokeWidth={9} fill="none" strokeLinecap="round" /></g>)}
    {thumb && <Thumb x={PW - 6} y={PH - 120 + wobble(t, 4) * 3} />}</g>
  <Glow id="dkh" x={860} y={330} r={620} color="#ffe2a8" opacity={0.25} />
</g>;
/** His thumb on the page edge. */
export const Thumb = ({x, y}) => <g transform={`translate(${x} ${y}) rotate(-14)`}><path d="M260 -20C170 -44 40 -70 -40 -62C-104 -56 -128 -22 -118 12C-106 50 -50 62 10 62C90 62 170 92 260 130Z" fill="#d79f70" stroke="#7d4228" strokeWidth={5} /><path d="M260 60C170 40 60 34 -20 44C-70 48 -104 36 -116 8C-112 52 -50 62 10 62C90 62 170 92 260 130Z" fill="#b67a4c" /><path d="M-106 -18C-96 -42 -60 -46 -36 -38C-30 -22 -32 -2 -42 10C-70 14 -100 10 -106 -18Z" fill="#f6d3b4" stroke="#a8683f" strokeWidth={3} /><path d="M40 -52Q52 -30 44 -6" stroke="#9c5f38" strokeWidth={4} fill="none" opacity={0.6} /></g>;
/** A pen whose nib is at (x, y). */
export const Pen = ({x, y, r = 34}) => <g transform={`translate(${x} ${y}) rotate(${r})`}><path d="M0 0L-15 -56H15Z" fill="#e9c48a" stroke={INK} strokeWidth={3} /><path d="M0 0L-5 -20H5Z" fill="#1b2a5c" /><path d="M-17 -56H17V-420H-17Z" fill="#2c4fa3" stroke={INK} strokeWidth={4} /><path d="M-10 -60V-416" stroke="#8fb0ee" strokeWidth={6} /><path d="M-19 -300H19V-450Q0 -470 -19 -450Z" fill="#1d3577" stroke={INK} strokeWidth={4} /><path d="M19 -440h12v130l-12 -8z" fill="#e6c272" /></g>;
/** A row: label left, amount right, optional amber marker behind the label. */
export const Row = ({t, n, at, label, sum, dur = 0.45, mark, mw = 300, uid, sumAt, fill}) => { const y = 226 + n * 104; return <g>{mark !== undefined && <path d={`M132 ${y - 32}Q${132 + mw / 2} ${y - 40} ${132 + mw * ramp(mark, mark + 0.4, t)} ${y - 32}`} stroke="#ffcf4a" strokeWidth={74} opacity={0.6} fill="none" />}<Write t={t} at={at} dur={dur} x={140} y={y} id={`${uid}a`} fill={fill} w={520}>{label}</Write>{sum && <Write t={t} at={sumAt ?? at + dur} dur={0.25} x={PW - 50} y={y} anchor="end" w={190} id={`${uid}b`} fill={fill}>{sum}</Write>}</g>; };
/** A page leaving over the spine; k 0 → 1. */
export const Turn = ({k, children}) => k < 1 && <g transform={`scale(${Math.max(0.001, 1 - k)} 1) skewY(${-Math.sin(k * Math.PI) * 9})`}>{children}<path d={`M0 0H${PW}V${PH}H0Z`} fill="#3a1f30" opacity={k * 0.5} /></g>;
export const Cover = ({children}) => <g><rect x={16} y={20} width={PW} height={PH} rx={18} fill="#000" opacity={0.35} /><rect width={PW} height={PH} rx={18} fill="#8f3644" stroke="#4a1824" strokeWidth={6} /><path d={`M0 0H92V${PH}H0Z`} fill="#5f202e" /><path d={`M92 0V${PH}`} stroke="#4a1824" strokeWidth={4} />{range(20).map((i) => { const r = rng(i + 5); return <path key={i} d={`M${120 + r() * 700} ${r() * PH}l${20 + r() * 60} ${r() * 30 - 15}`} stroke="#b8606a" strokeWidth={3} opacity={0.5} />; })}<path d={`M${PW} ${PH - 120}L${PW - 110} ${PH}H${PW}Z`} fill="#6a2634" /><path d={`M${PW - 90} 0H${PW}V90Z`} fill="#6a2634" /><rect x={180} y={270} width={580} height={330} rx={14} fill="#f8ecd0" stroke="#5f202e" strokeWidth={6} /><rect x={200} y={290} width={540} height={290} rx={8} fill="none" stroke="#c98a5a" strokeWidth={4} />{children}</g>;

// Small things drawn beside the entries
export const Copybook = ({s = 1}) => <g transform={`scale(${s})`}><rect x={-70} y={-88} width={150} height={186} rx={8} fill="#000" opacity={0.2} /><rect x={-78} y={-96} width={150} height={186} rx={8} fill="#3f8fa8" stroke={INK} strokeWidth={5} /><path d="M-78 -96H-54V90H-78Z" fill="#276a80" /><rect x={-38} y={-64} width={92} height={50} rx={5} fill="#fff6de" /><path d="M-26 -46H40M-26 -30H22" stroke="#8a98a8" strokeWidth={5} /><path d="M30 90L96 -40L112 -32L46 98L26 108Z" fill="#f2b53a" stroke={INK} strokeWidth={4} /></g>;
export const Fruit = ({s = 1}) => <g transform={`scale(${s})`}><path d="M-110 20H110Q90 96 0 96T-110 20Z" fill="#c98a4f" stroke={INK} strokeWidth={5} /><path d="M-96 40H96M-80 62H80" stroke="#8f5a30" strokeWidth={5} /><circle cx={-50} cy={-14} r={42} fill="#e0503f" stroke={INK} strokeWidth={5} /><path d="M-64 -30Q-56 -42 -42 -40" stroke="#fff" strokeWidth={7} fill="none" opacity={0.7} strokeLinecap="round" /><circle cx={44} cy={-12} r={42} fill="#f59a33" stroke={INK} strokeWidth={5} /><path d="M-20 -46Q0 -96 66 -84Q40 -30 2 -24Z" fill="#f5d24a" stroke={INK} strokeWidth={5} /><path d="M-50 -56q4 -18 18 -22" stroke="#5f3a24" strokeWidth={6} fill="none" /><path d="M-114 18H114V30H-114Z" fill="#e0a869" stroke={INK} strokeWidth={4} /></g>;
export const Shoes = ({s = 1}) => <g transform={`scale(${s})`}>{[[0, 0], [30, 44]].map(([x, y], i) => <g key={i} transform={`translate(${x - 20} ${y - 30})`}><path d="M-90 -40H-36Q-20 4 40 8Q84 12 84 40H-90Z" fill={i ? '#3f6fb0' : '#2f558c'} stroke={INK} strokeWidth={5} /><path d="M-92 40H86V54H-92Z" fill="#fff" stroke={INK} strokeWidth={4} /><path d="M-34 -18l24 -10M-20 -2l24 -10" stroke="#fff" strokeWidth={6} /></g>)}</g>;
export const Specs = ({s = 1}) => <g transform={`scale(${s})`} fill="none" stroke={INK} strokeWidth={9}><circle cx={-58} r={44} fill="#cfe6ee" /><circle cx={58} r={44} fill="#cfe6ee" /><path d="M-14 -6Q0 -20 14 -6M-102 -8L-130 -40M102 -8L130 -40" /><path d="M-82 -14L-56 -34M34 -14L60 -34" stroke="#fff" /></g>;
export const ShirtIcon = ({s = 1}) => <g transform={`scale(${s})`}><path d="M-40 -84L-110 -44L-86 6L-60 -8V92H60V-8L86 6L110 -44L40 -84Q0 -50 -40 -84Z" fill="#7f9cb8" stroke={INK} strokeWidth={5} strokeLinejoin="round" /><path d="M0 -62V92" stroke="#5f7c9a" strokeWidth={5} />{[-30, 6, 42, 74].map((y) => <circle key={y} cy={y} r={5} fill="#fff" />)}<path d="M-40 -84L-8 -40L0 -62L8 -40L40 -84" fill="#a9c2d8" stroke={INK} strokeWidth={4} /></g>;
