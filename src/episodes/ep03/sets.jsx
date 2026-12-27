// New sets and props for the last episode.
import React from 'react';
import {Glow, Gradient} from '../../backgrounds/parts.jsx';
import {Layer} from '../../engine/Camera.jsx';
import {clamp, easeBack, lerp, range, rng} from '../../engine/math.js';
import {Crate, DatePalm} from '../ep01/sets.jsx';

const UI = {fontFamily: 'Hind Siliguri', fontWeight: 600};
const BIG = {fontFamily: 'Tiro Bangla'};
const Cloud = ({x, y, s, o = 0.6, c = '#fff'}) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M-190 16C-140 -14 -90 0 -60 -16C-10 -40 50 -18 80 -12C130 -20 170 0 200 14C120 24 -90 28 -190 16Z" fill={c} opacity={o} />;

/** The case file he carries: blue folder, ribbon, papers inside. */
export const CaseFile = ({x, y, r = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M-42 -62H50V58H-42Z" fill="#fffaf0" stroke="#22161a" strokeWidth={3} /><path d="M-52 -56H-14L-6 -44H44V64H-52Z" fill="#2f6aa8" stroke="#14233a" strokeWidth={4} strokeLinejoin="round" /><path d="M-36 -22H28V8H-36Z" fill="#fffaf0" /><path d="M-28 -12H18M-28 -1H8" stroke="#8a93a6" strokeWidth={4} /><path d="M-52 30H44" stroke="#c8102e" strokeWidth={8} /></g>
);
/** Table the elders sit behind. */
export const ElderTable = ({x, w = 460}) => (
  <g transform={`translate(${x} 0)`}><path d={`M${-w / 2} 768H${w / 2}L${w / 2 - 14} 978H${-w / 2 + 14}Z`} fill="#b03a3a" stroke="#4a1418" strokeWidth={5} /><path d={range(9).map((i) => `M${-w / 2 + 30 + (i * (w - 60)) / 8} 786V972`).join('')} stroke="#8a2529" strokeWidth={6} opacity={0.7} /><path d={`M${-w / 2 - 12} 750H${w / 2 + 12}V778H${-w / 2 - 12}Z`} fill="#fff6e2" stroke="#4a1418" strokeWidth={5} /><path d="M-150 712h34l-5 38h-24z" fill="#d9eef5" stroke="#4a5a66" strokeWidth={4} /><path d="M120 724h40v26h-40z" fill="#f6f1e6" stroke="#4a3a34" strokeWidth={4} /></g>
);

/** Giant chess set for the move nobody expected. */
export const Board = () => {
  const px = (i, y) => 960 + (i - 4) * lerp(150, 330, (y - 850) / 750);
  const ys = [850, 900, 965, 1050, 1165, 1320, 1530, 1800];
  return <g>{range(7).flatMap((j) => range(8).map((i) => <path key={`${i}-${j}`} d={`M${px(i, ys[j])} ${ys[j]}L${px(i + 1, ys[j])} ${ys[j]}L${px(i + 1, ys[j + 1])} ${ys[j + 1]}L${px(i, ys[j + 1])} ${ys[j + 1]}Z`} fill={(i + j) % 2 ? '#3a2233' : '#c9a877'} opacity={0.85} />))}</g>;
};
const Base = ({c, d}) => <><path d="M-96 0H96L84 -44H-84Z" fill={c} stroke={d} strokeWidth={6} strokeLinejoin="round" /><path d="M-70 -44H70L60 -74H-60Z" fill={c} stroke={d} strokeWidth={6} /></>;
export const Pawn = ({x, y, s = 1, c = '#f3ead6', d = '#4a3420'}) => <g transform={`translate(${x} ${y}) scale(${s})`}><Base c={c} d={d} /><path d="M-48 -74C-18 -130 -22 -180 -26 -220H26C22 -180 18 -130 48 -74Z" fill={c} stroke={d} strokeWidth={6} /><path d="M-48 -220H48V-240H-48Z" fill={c} stroke={d} strokeWidth={6} /><circle cy={-286} r={50} fill={c} stroke={d} strokeWidth={6} /><path d="M-24 -306Q-12 -324 8 -324" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" /></g>;
export const King = ({x, y, s = 1, r = 0, c = '#57212f', d = '#1c0a10'}) => <g transform={`translate(${x} ${y}) rotate(${r} 90 0) scale(${s})`}><Base c={c} d={d} /><path d="M-54 -74C-26 -200 -36 -320 -40 -390H40C36 -320 26 -200 54 -74Z" fill={c} stroke={d} strokeWidth={6} /><path d="M-62 -390H62V-416H-62Z" fill="#d8a85a" stroke={d} strokeWidth={6} /><path d="M-44 -416L-70 -510L-28 -470L0 -530L28 -470L70 -510L44 -416Z" fill="#d8a85a" stroke={d} strokeWidth={6} strokeLinejoin="round" /><path d="M-20 -120Q-6 -250 -14 -370" stroke="#8a3f52" strokeWidth={10} fill="none" strokeLinecap="round" /></g>;

/** A full-page document with a title, ruled lines and an optional stamp. */
export const Sheet = ({x, y, r = 0, s = 1, title, stamp = 0, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M-330 -430H330V430H-330Z" fill="#000" opacity={0.3} transform="translate(14 18)" /><path d="M-330 -430H330V430H-330Z" fill="#fffaf0" stroke="#22161a" strokeWidth={6} /><path d="M-290 -390H290V390H-290Z" fill="none" stroke="#c9a45e" strokeWidth={4} /><text y={-280} textAnchor="middle" {...BIG} fontSize={92} fill="#1a2438" stroke="#1a2438" strokeWidth={2}>{title}</text><path d="M-200 -240H200" stroke="#c8102e" strokeWidth={7} />{children ?? range(7).map((i) => <path key={i} d={`M-240 ${-170 + i * 56}H${i % 3 === 2 ? 90 : 240}`} stroke="#b9bfcb" strokeWidth={11} strokeLinecap="round" />)}
    {stamp > 0 && <g transform={`translate(96 250) rotate(-14) scale(${lerp(2.6, 1, stamp)})`} opacity={Math.min(1, stamp * 1.6)}><rect x={-170} y={-82} width={340} height={164} rx={22} fill="#fffaf0" fillOpacity={0.6} stroke="#c8102e" strokeWidth={13} /><text y={38} textAnchor="middle" {...BIG} fontSize={112} fill="#c8102e" stroke="#c8102e" strokeWidth={4}>রায়</text></g>}</g>
);

/** Evidence card that slides in. */
export const Evidence = ({y, k, title, sub, icon, tone}) => k > 0 && (
  <g transform={`translate(${960 + (1 - k) * 900} ${y}) rotate(${(1 - k) * 9})`} style={UI}><rect x={-450} y={-135} width={900} height={270} rx={34} fill="#000" opacity={0.3} transform="translate(8 14)" /><rect x={-450} y={-135} width={900} height={270} rx={34} fill="#fffaf0" stroke="#22161a" strokeWidth={6} /><rect x={-420} y={-105} width={210} height={210} rx={26} fill={tone} /><g transform="translate(-315 0)">{icon}</g><text x={-168} y={-4} fontSize={74} fill="#1a2438">{title}</text><text x={-168} y={66} fontSize={44} fill="#c8102e">{sub}</text></g>
);

/** Courthouse front. */
export const Court = ({t}) => (
  <>
    <Layer depth={0}><Gradient id="co-s" stops={[[0, '#7db8dc'], [0.7, '#dcebe6'], [1, '#f6e6c4']]} /><path d="M-900 -2600H2900V-698H-900Z" fill="#7db8dc" /><path d="M-900 -700H2900V1300H-900Z" fill="url(#co-s)" /><Cloud x={620 + t * 6} y={-60} s={1.4} /><Cloud x={1300 + t * 6} y={-260} s={1.2} /></Layer>
    <Layer depth={0.8}><g transform="translate(-240 -215) scale(1.25)"><path d="M420 200H1500V860H420Z" fill="#efe4cb" stroke="#8a7a5a" strokeWidth={6} /><path d="M380 200L960 -40L1540 200Z" fill="#f7efdb" stroke="#8a7a5a" strokeWidth={8} strokeLinejoin="round" /><path d="M380 196H1540V244H380Z" fill="#dccfae" stroke="#8a7a5a" strokeWidth={5} /><g transform="translate(960 118)"><path d="M0 -62V44M-74 -40H74M-34 46H34" stroke="#a8763c" strokeWidth={9} /><path d="M-74 -40L-102 14H-46ZM74 -40L46 14H102Z" fill="#d8a85a" stroke="#a8763c" strokeWidth={5} /></g>
      <path d="M700 212H1220V322H700Z" fill="#1d3f3a" stroke="#d8a85a" strokeWidth={7} /><text x={960} y={298} textAnchor="middle" {...BIG} fontSize={88} fill="#fff" stroke="#fff" strokeWidth={2}>আদালত</text><path d="M860 860V520Q860 430 960 430T1060 520V860Z" fill="#5a3a2a" stroke="#3a231b" strokeWidth={7} /><path d="M960 432V860" stroke="#3a231b" strokeWidth={6} />{[480, 640, 1220, 1380].map((x) => <g key={x}><path d={`M${x} 262H${x + 62}V850H${x}Z`} fill="#fffaf0" stroke="#8a7a5a" strokeWidth={5} /><path d={`M${x + 18} 280V840M${x + 42} 280V840`} stroke="#d5c8a8" strokeWidth={6} /><path d={`M${x - 14} 246H${x + 76}V276H${x - 14}ZM${x - 14} 836H${x + 76}V864H${x - 14}Z`} fill="#dccfae" stroke="#8a7a5a" strokeWidth={5} /></g>)}</g></Layer>
    <Layer depth={1}><path d="M-900 850H2900V3600H-900Z" fill="#b8a98a" />{[850, 884, 918].map((y, i) => <path key={y} d={`M${360 - i * 60} ${y}H${1560 + i * 60}V${y + 34}H${360 - i * 60}Z`} fill={i % 2 ? '#cfc2a2' : '#e0d4b6'} stroke="#8a7a5a" strokeWidth={3} />)}</Layer>
  </>
);

/** Airliner seen from the ground. */
export const Plane = ({x, y, s, r = -9}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M-900 -4L-250 -10V14L-900 8Z" fill="#fff" opacity={0.35} /><path d="M-250 -10C-250 -34 -200 -40 -160 -40H170C220 -40 258 -18 262 0C258 14 220 26 170 26H-150C-210 24 -250 10 -250 -10Z" fill="#f4f6ff" stroke="#1d2448" strokeWidth={6} /><path d="M-236 -26L-280 -110H-236L-176 -40Z" fill="#1f7a5c" stroke="#1d2448" strokeWidth={6} /><path d="M20 0L-90 104H-40L110 6Z" fill="#c4cdea" stroke="#1d2448" strokeWidth={6} /><path d="M-240 8H258" stroke="#1f7a5c" strokeWidth={9} />{range(13).map((i) => <circle key={i} cx={-150 + i * 25} cy={-14} r={6.5} fill="#3a4a7a" />)}</g>;

/** Daybreak over the fields; rise 0..1 lifts the sun. */
export const Dawn = ({t, rise = 0.3, children}) => (
  <>
    <Layer depth={0}><Gradient id="da-s" stops={[[0, '#4a5f9e'], [0.45, '#e78f7e'], [0.68, '#ffd08a'], [1, '#ffe9bd']]} /><path d="M-900 -2600H2900V-698H-900Z" fill="#4a5f9e" /><path d="M-900 -700H2900V1300H-900Z" fill="url(#da-s)" /><Glow id="da-g" x={960} y={lerp(760, 420, rise)} r={760} color="#fff0b8" opacity={0.9} /><circle cx={960} cy={lerp(760, 420, rise)} r={112} fill="#fff7d8" />{[[560, 120, 1.2], [1360, -40, 1.4], [820, -330, 1.3]].map(([x, y, s]) => <Cloud key={x} x={x + t * 5} y={y} s={s} c="#ffe3d2" />)}{children}</Layer>
    <Layer depth={0.35}>{range(18).map((i) => { const r = rng(i + 31); const h = 70 + r() * 90; return <ellipse key={i} cx={-400 + i * 170} cy={760 - h * 0.3} rx={120} ry={h} fill="#7a6a78" opacity={0.75} />; })}{range(6).map((i) => <DatePalm key={i} x={-200 + i * 430} y={764} h={330} s={0.6} t={t} seed={i + 50} dates={false} dark="#5f5468" light="#6d6072" trunk="#5f5468" trunkDark="#4d4456" />)}</Layer>
    <Layer depth={0.6}><path d="M-900 752C0 736 1000 768 2900 748V1600H-900Z" fill="#93ad58" />{range(6).map((i) => <path key={i} d={`M-900 ${782 + i * 18}H2900`} stroke="#7a9446" strokeWidth={5} opacity={0.6} />)}</Layer>
    <Layer depth={1}><path d="M-900 880C0 862 1200 884 2900 868V3600H-900Z" fill="#c79f6c" /><path d="M-900 872C0 854 1200 876 2900 860V890C1200 906 0 884 -900 902Z" fill="#7f9a45" />{range(30).map((i) => { const r = rng(i + 8); return <path key={i} d={`M${-300 + r() * 2500} ${930 + r() * 330}q${20 + r() * 40} -8 ${50 + r() * 70} 0`} stroke="#a67f50" strokeWidth={5} fill="none" strokeLinecap="round" />; })}</Layer>
  </>
);

/** Ibrahim's own date shop. `front` draws the counter in front of the people. */
export const Shop = ({front = false}) => front ? (
  <g><path d="M470 760H1450V985H470Z" fill="#9a6238" stroke="#3a231b" strokeWidth={6} />{range(8).map((i) => <path key={i} d={`M${590 + i * 122} 790V980`} stroke="#7a4a28" strokeWidth={6} />)}<path d="M450 738H1470V772H450Z" fill="#c78a52" stroke="#3a231b" strokeWidth={6} />{[560, 700, 1220, 1360].map((x) => <Crate key={x} x={x} y={740} s={1.05} />)}<path d="M800 832H1120V932H800Z" fill="#fff6e2" stroke="#3a231b" strokeWidth={5} /><text x={960} y={902} textAnchor="middle" {...BIG} fontSize={62} fill="#7a3a1a" stroke="#7a3a1a">খাঁটি খেজুর</text></g>
) : (
  <g><path d="M440 20H1480V985H440Z" fill="#f0dcb4" stroke="#5a3a2a" strokeWidth={7} /><path d="M480 200H1440V760H480Z" fill="#8a5a3a" /><path d="M480 200H1440V270H480Z" fill="#000" opacity={0.22} />{[390, 520, 640].map((y) => <g key={y}><path d={`M500 ${y}H1420V${y + 14}H500Z`} fill="#5a3a24" />{range(11).map((i) => <g key={i}><path d={`M${520 + i * 82} ${y - 62}h48v62h-48z`} fill={['#c9803a', '#8a3a1e', '#e0b04e', '#6d2f16'][i % 4]} stroke="#3a231b" strokeWidth={3} /><path d={`M${516 + i * 82} ${y - 74}h56v14h-56z`} fill="#f3e6c0" stroke="#3a231b" strokeWidth={3} /></g>)}</g>)}
    <g transform="translate(0 -180)">{range(10).map((i) => <path key={i} d={`M${430 + i * 106} 300H${536 + i * 106}V396Q${483 + i * 106} 436 ${430 + i * 106} 396Z`} fill={i % 2 ? '#fff6e2' : '#2f8a6a'} stroke="#3a231b" strokeWidth={4} />)}
    <path d="M470 110H1450V292H470Z" fill="#1f6a54" stroke="#ffe08a" strokeWidth={9} /><text x={960} y={236} textAnchor="middle" {...BIG} fontSize={104} fill="#fff" stroke="#fff" strokeWidth={3}>ইব্রাহিমের খেজুর ঘর</text></g></g>
);
export const Heart = ({x, y, s = 1, o = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><path d="M0 60C-90 0 -84 -70 -42 -72C-18 -73 -4 -56 0 -42C4 -56 18 -73 42 -72C84 -70 90 0 0 60Z" fill="#e0324a" stroke="#5c0c18" strokeWidth={6} /><path d="M-50 -34Q-46 -52 -30 -54" stroke="#ff9aa8" strokeWidth={9} fill="none" strokeLinecap="round" /></g>;
/** Smiling stage mask; crack 0..1 splits it. */
export const Mask = ({x, y, s = 1, r = 0, crack = 0, o = 1}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>{[-1, 1].map((d) => <g key={d} transform={`translate(${d * crack * 46} ${crack * 20}) rotate(${d * crack * 24})`}><path d={`M0 -84C${d * 70} -92 ${d * 92} -60 ${d * 84} 0C${d * 76} 64 ${d * 34} 100 0 108L${d * 12} 60L0 20L${d * 14} -30Z`} fill="#fff4dc" stroke="#22161a" strokeWidth={6} strokeLinejoin="round" /><path d={`M${d * 20} -26Q${d * 42} -50 ${d * 62} -24Q${d * 42} -14 ${d * 20} -26Z`} fill="#22161a" /><path d={`M${d * 4} 58Q${d * 36} 56 ${d * 52} 28Q${d * 36} 36 ${d * 4} 38Z`} fill="#c8102e" /></g>)}</g>;
export const pop = (t, at, d = 0.38) => easeBack(clamp((t - at) / d));
