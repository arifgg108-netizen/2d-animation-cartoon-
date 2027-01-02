// Sets and props of "পাওনা", part 1. Everything here lives in the 1080×1920 space of backgrounds/nova.jsx (feet at FLOOR).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BedRoom, LivingRoom, Stool, TableTop, TeaCup, TeaStall, Wardrobe, WriteTable} from '../../backgrounds/house.jsx';
import {FLOOR} from '../../backgrounds/nova.jsx';
import {Glow} from '../../backgrounds/parts.jsx';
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
export const P4 = ({c, act, t, uid, who = '-', light = LivingRoom, prop, k = K}) => {
  const pose = solve(who, c, {scale: k, ...act}, t, FLOOR);
  return <Character cast={c} pose={pose} groundY={FLOOR} uid={uid} rim={light.rim} form={{...light.form, side: light.form.side * Math.sign(pose.face)}} between={prop?.(pose)} />;
};
export const Living = LivingRoom; export const Tea = TeaStall;
/** The whole bedroom: bed, writing table under the window, wardrobe. `seat` is drawn at the table. */
export const Bedroom = {...BedRoom, back: ({t, uid, k = 0, seat, pen, book = false, found = true}) => <g><BedRoom.back t={t} uid={uid} /><Wardrobe k={k} book={found} />{seat && <Stool />}{seat}<WriteTable pen={pen} book={book} uid={`${uid}t`} /></g>};

// ── Tea cups and money ───────────────────────────────────────────────────────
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

// ── The notebook ─────────────────────────────────────────────────────────────
/** Handwriting that writes itself from `at`, over `dur` seconds. */
export const Write = ({t, at, dur = 0.5, x, y, size = 84, fill = PEN, w = 760, anchor = 'start', id, children}) => { const k = clamp((t - at) / dur); const x0 = anchor === 'start' ? x - 20 : anchor === 'end' ? x - w : x - w / 2; return k > 0 && <g><clipPath id={id}><rect x={x0} y={y - size * 1.3} width={(w + 30) * k} height={size * 2} /></clipPath><text clipPath={k < 1 ? `url(#${id})` : undefined} x={x} y={y} textAnchor={anchor} fontSize={size} fill={fill} stroke={fill} strokeWidth={size * 0.012} {...HAND}>{children}</text></g>; };
export const PW = 860; export const PH = 1150;
/** One ruled page, origin at its top-left corner. */
export const Page = ({title, lamp = 0, uid, children}) => <g>
  <linearGradient id={`${uid}p`} x1="0" y1="0" x2="1" y2="0.25"><stop offset="0" stopColor="#e9d8b4" /><stop offset="0.12" stopColor="#fbf1d9" /><stop offset="1" stopColor="#f6e6c4" /></linearGradient>
  <path d={`M0 0H${PW - 26}L${PW} 30V${PH}H0Z`} fill={`url(#${uid}p)`} stroke="#b59a70" strokeWidth={3} /><path d={`M${PW - 26} 0L${PW} 30H${PW - 26}Z`} fill="#d9c298" />
  {range(9).map((i) => <path key={i} d={`M0 ${246 + i * 104}H${PW}`} stroke="#9db6cf" strokeWidth={3} opacity={0.75} />)}<path d="M104 0V1150M112 0V1150" stroke="#e08a86" strokeWidth={3} opacity={0.8} />
  {range(9).map((i) => { const r = rng(i * 7 + uid.length); return <circle key={i} cx={r() * PW} cy={r() * PH} r={4 + r() * 20} fill="#c9a36a" opacity={0.07} />; })}
  {title && <text x={PW / 2 + 40} y={150} textAnchor="middle" fontSize={82} fill={PEN} {...HAND}>{title}</text>}{title && <path d={`M${PW / 2 - 110} 178Q${PW / 2 + 40} 190 ${PW / 2 + 190} 174`} stroke={PEN} strokeWidth={5} fill="none" strokeLinecap="round" />}
  {children}<path d={`M0 0H70V${PH}H0Z`} fill="#6b4a2c" opacity={0.14} /><path d={`M0 0H${PW}V${PH}H0Z`} fill="#2a1540" opacity={lamp * 0.12} />
</g>;
/** Desk at night with the open book; pages are drawn by the shot at the page origin. */
export const Desk = ({t, children, x = 110, y = 270, r = -1.6, s = 1, thumb = true}) => <g>
  <TableTop night /><TeaCup x={150} y={90} s={1.1} /><g transform="translate(560 150) rotate(74) scale(.62)"><Pen x={0} y={0} r={0} /></g>
  <g transform={`translate(${x + 430} ${y + 575}) rotate(${r}) scale(${s}) translate(-430 -575)`}><rect x={-60} y={-14} width={PW + 90} height={PH + 50} rx={16} fill="#3a1f2a" opacity={0.3} /><rect x={-70} y={-30} width={PW + 92} height={PH + 56} rx={14} fill="#7c2f3a" stroke="#4a1824" strokeWidth={5} />{[10, 7, 4].map((o) => <rect key={o} x={o} y={o} width={PW} height={PH} fill="#ecdcb8" stroke="#c4a97c" strokeWidth={2} />)}
    {children}
    {range(13).map((i) => <g key={i} transform={`translate(-6 ${52 + i * 87})`}><circle cx={30} r={9} fill="#4a2a30" /><path d="M30 0C6 -24 -44 -20 -46 4" stroke="#d9dfe6" strokeWidth={9} fill="none" strokeLinecap="round" /></g>)}
    {thumb && <Thumb x={PW - 6} y={PH - 120 + wobble(t, 4) * 3} />}</g>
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
