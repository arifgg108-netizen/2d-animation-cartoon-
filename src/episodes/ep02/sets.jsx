// New sets and props for episode 2. The village room, house and farm come from episode 1.
import React from 'react';
import {Glow, Gradient} from '../../backgrounds/parts.jsx';
import {Layer} from '../../engine/Camera.jsx';
import {clamp, easeBack, lerp, range, rng, wobble} from '../../engine/math.js';
import {DatePalm} from '../ep01/sets.jsx';

const UI = {fontFamily: 'Hind Siliguri', fontWeight: 600};
export const Taka = ({x, y, r = 0, s = 1, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}><path d="M-52 -26H52V26H-52Z" fill="#9ed08a" stroke="#1f4a2c" strokeWidth={4} /><circle r={18} fill="#e9f6df" stroke="#1f4a2c" strokeWidth={3} /><text y={12} textAnchor="middle" fontFamily="Baloo Da 2" fontWeight={800} fontSize={32} fill="#1f4a2c">৳</text></g>
);
/** Banknotes streaming along an arc from a to b between t0 and t1. */
export const MoneyStream = ({t, from, to, a, b, lift = 220, every = 0.22, fly = 1.5, s = 1}) => range(Math.ceil((to - from) / every)).map((i) => {
  const u = (t - from - i * every) / fly;
  return u > 0 && u < 1 && <Taka key={i} x={lerp(a[0], b[0], u)} y={lerp(a[1], b[1], u) - Math.sin(u * Math.PI) * lift + Math.sin(t * 5 + i) * 9} r={Math.sin(t * 4 + i) * 22} s={s * (0.6 + 0.4 * Math.sin(u * Math.PI))} o={Math.min(1, u * 7, (1 - u) * 7)} />;
});
/** Round number that pops in: evidence one, two, three. */
export const Badge = ({x, y, n, t, at}) => { const k = easeBack(clamp((t - at) / 0.35)); return k > 0 && <g transform={`translate(${x} ${y}) scale(${k})`}><circle r={74} fill="#c8102e" stroke="#fff4dc" strokeWidth={9} /><text y={37} textAnchor="middle" fontFamily="Tiro Bangla" fontSize={112} fill="#fff" stroke="#fff" strokeWidth={3}>{n}</text></g>; };

/** Dark theatre-like space with a wooden floor. */
export const Void = ({top = '#0a0a18', mid = '#2a1530', low = '#451b2f', children}) => (
  <>
    <Layer depth={0.2}><Gradient id="v-bg" stops={[[0, top], [0.6, mid], [1, low]]} /><path d="M-900 -2600H2900V-690H-900Z" fill={top} /><path d="M-900 -700H2900V1300H-900Z" fill="url(#v-bg)" /></Layer>
    <Layer depth={1}><Gradient id="v-fl" stops={[[0, '#4a2a3a'], [1, '#140a14']]} /><path d="M-900 850H2900V1700H-900Z" fill="url(#v-fl)" /><path d="M-900 1690H2900V3600H-900Z" fill="#140a14" />{range(14).map((i) => <path key={i} d={`M${960 + (i - 6.5) * 170} 850L${960 + (i - 6.5) * 330} 1700`} stroke="#1d0f16" strokeWidth={4} opacity={0.5} />)}</Layer>
    {children}
  </>
);

/** One of the three curtains; open 0..1 parts it. */
export const Curtain = ({x, open, n, glow, t, shake = 0}) => {
  const half = (d) => {
    const w = lerp(118, 34, open);
    return <g key={d} transform={`translate(${x + d * 118} 0) scale(${-d} 1)`}><path d={`M0 250H${w}C${w - 8 + wobble(t * 1.3, d + n.charCodeAt(0)) * 7} 500 ${w + 9} 700 ${w - 12 * open} 868H0Z`} fill="#8f1626" stroke="#2a060d" strokeWidth={5} />{range(4).map((i) => <path key={i} d={`M${(w * (i + 0.6)) / 4.4} 256Q${(w * (i + 0.9)) / 4.4} 560 ${(w * (i + 0.6)) / 4.4} 860`} stroke={i % 2 ? '#c02a3c' : '#5c0c18'} strokeWidth={7} fill="none" opacity={0.75} />)}</g>;
  };
  return (
    <g transform={`translate(${Math.sin(t * 47) * shake * 5} 0)`}>
      <path d={`M${x - 118} 250H${x + 118}V868H${x - 118}Z`} fill="#0b0409" /><Glow id={`cu${n}`} x={x} y={580} r={170} ry={360} color="#ffcf7a" opacity={open * 0.9 * glow} />
      {half(-1)}{half(1)}
      <path d={`M${x - 140} 236H${x + 140}V262H${x - 140}Z`} fill="#d8a85a" stroke="#2a060d" strokeWidth={4} /><circle cx={x} cy={180} r={42} fill="#d8a85a" stroke="#2a060d" strokeWidth={5} /><text x={x} y={202} textAnchor="middle" fontFamily="Tiro Bangla" fontSize={64} fill="#3a1218" stroke="#3a1218">{n}</text>
    </g>
  );
};

/** Stage curtains that close in from the sides of the frame. */
export const Proscenium = ({k, cx, half}) => [-1, 1].map((d) => (
  <g key={d} transform={`translate(${cx + d * (half + 40 + (1 - k) * 330)} 0) scale(${-d} 1)`}><path d="M-60 -900H190C150 -300 250 300 150 560C110 900 200 1200 170 1900H-60Z" fill="#8f1626" stroke="#2a060d" strokeWidth={6} />{[10, 60, 110].map((x, i) => <path key={x} d={`M${x} -900C${x + 20} 0 ${x + 60} 400 ${x + 20} 1900`} stroke={i % 2 ? '#5c0c18' : '#c02a3c'} strokeWidth={12} fill="none" opacity={0.7} />)}</g>
));

/** New apartment block; floors light up one by one. */
export const Flat = ({x, y, floors, s = 1, sign}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {range(6).map((i) => { const k = easeBack(clamp(floors - i)); return k > 0 && (
      <g key={i} transform={`translate(0 ${-i * 118}) scale(1 ${k})`}><path d="M-210 -118H210V0H-210Z" fill={i % 2 ? '#e9e2d3' : '#f6f1e6'} stroke="#3a3444" strokeWidth={4} /><path d="M-210 -14H210V0H-210Z" fill="#c9836a" />
        {i === 0 ? <><path d="M-46 -92H46V0H-46Z" fill="#6b4632" stroke="#3a3444" strokeWidth={4} /><path d="M0 -92V0" stroke="#3a3444" strokeWidth={4} />{[-150, 100].map((w) => <path key={w} d={`M${w} -90h56v60h-56z`} fill="#8fc2dd" stroke="#3a3444" strokeWidth={4} />)}</>
          : [-170, -52, 66].map((w) => <g key={w}><path d={`M${w} -98h104v78h-104z`} fill={floors > i + 1.3 ? '#ffe0a0' : '#8fc2dd'} stroke="#3a3444" strokeWidth={4} /><path d={`M${w + 52} -98v78`} stroke="#3a3444" strokeWidth={3} /><path d={`M${w - 6} -40h116v24h-116z`} fill="none" stroke="#5a6a7c" strokeWidth={5} /></g>)}</g>); })}
    {floors > 6 && <path d="M-226 -722H226V-706H-226Z" fill="#c9836a" stroke="#3a3444" strokeWidth={4} />}
    {sign > 0 && <g transform={`translate(0 -780) scale(${sign})`}><path d="M-190 -60H190V48H-190Z" fill="#1f7a5c" stroke="#fff4dc" strokeWidth={8} /><text y={18} textAnchor="middle" fontFamily="Tiro Bangla" fontSize={62} fill="#fff" stroke="#fff">স্ত্রীর নামে</text></g>}
  </g>
);
export const City = ({t, children}) => (
  <>
    <Layer depth={0}><Gradient id="ci-s" stops={[[0, '#6cb8e0'], [0.7, '#d9eee6'], [1, '#ffe9bd']]} /><path d="M-900 -2600H2900V-698H-900Z" fill="#6cb8e0" /><path d="M-900 -700H2900V1300H-900Z" fill="url(#ci-s)" />{[[500, 60, 1.3], [1300, -160, 1.5], [900, -420, 1.2]].map(([x, y, s]) => <path key={x} transform={`translate(${x + t * 6} ${y}) scale(${s})`} d="M-190 16C-140 -14 -90 0 -60 -16C-10 -40 50 -18 80 -12C130 -20 170 0 200 14C120 24 -90 28 -190 16Z" fill="#fff" opacity={0.7} />)}</Layer>
    <Layer depth={0.35}>{range(16).map((i) => { const r = rng(i + 9); const h = 180 + r() * 330; const x = -300 + i * 165; return <g key={i}><path d={`M${x} ${840 - h}h140V900h-140z`} fill={['#b9c7d3', '#c9bfc9', '#d8c7b2'][i % 3]} />{range(Math.floor(h / 60)).map((k) => <path key={k} d={`M${x + 22} ${860 - h + k * 60}h34v26h-34zM${x + 84} ${860 - h + k * 60}h34v26h-34z`} fill="#eef4f6" opacity={0.7} />)}</g>; })}</Layer>
    <Layer depth={1}><path d="M-900 850H2900V3600H-900Z" fill="#8d8a86" /><path d="M-900 850H2900V900H-900Z" fill="#c9c2b4" />{children}</Layer>
  </>
);

/** Dark SUV. dir 1 faces right. */
export const Car = ({x, y, s = 1, dir = 1, lights = 0, t = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`}>
    {lights > 0 && <path d="M262 -92L1000 -190V60L262 -58Z" fill="#fff0b8" opacity={0.28 * lights} />}
    <path d="M-280 -30V-130Q-276 -150 -250 -152L-200 -236Q-192 -250 -172 -250H70Q88 -250 98 -238L156 -154H240Q268 -150 270 -120V-30Z" fill="#1c1f2b" stroke="#0a0b12" strokeWidth={6} /><path d="M-178 -226H-62V-156H-218ZM-44 -226H66L118 -156H-44Z" fill="#7f97ad" /><path d="M-280 -96H270" stroke="#454b60" strokeWidth={5} /><path d="M246 -104h24v30h-24z" fill="#fff3c4" />
    {[-170, 160].map((w) => <g key={w} transform={`translate(${w} -28) rotate(${t * 400})`}><circle r={48} fill="#0d0e14" /><circle r={24} fill="#a9b0bf" /><path d="M-22 0H22M0 -22V22" stroke="#4a5060" strokeWidth={6} /></g>)}
  </g>
);

/** Whole village at night; ring = seconds since the call went out. */
export const Village = ({t, ring}) => {
  const huts = [[430, 640, 0.6], [760, 590, 0.55], [1120, 610, 0.6], [1460, 650, 0.62], [560, 800, 0.85], [960, 760, 0.8], [1360, 810, 0.88], [760, 960, 1.05], [1200, 975, 1.05]];
  return (
    <>
      <Layer depth={0}><Gradient id="vi-s" stops={[[0, '#070d24'], [1, '#33406f']]} /><path d="M-900 -2600H2900V-690H-900Z" fill="#070d24" /><path d="M-900 -700H2900V900H-900Z" fill="url(#vi-s)" />{range(80).map((i) => { const r = rng(i + 3); return <circle key={i} cx={100 + r() * 1800} cy={-600 + r() * 1000} r={1 + r() * 2} fill="#fff" opacity={0.6} />; })}<circle cx={1240} cy={40} r={64} fill="#f4f1e4" /><Glow id="vi-m" x={1240} y={40} r={320} color="#dfe6ff" opacity={0.5} /></Layer>
      <Layer depth={0.8}><path d="M-900 520C200 440 900 500 1500 450C2000 430 2500 500 2900 470V3600H-900Z" fill="#13262c" /><path d="M700 3600C760 1400 980 1100 900 860C860 700 1000 600 980 480H1010C1040 640 930 720 980 860C1060 1100 1180 1400 1260 3600Z" fill="#33414a" />
        {[[250, 760], [1660, 740], [620, 560], [1290, 540]].map(([x, y], i) => <DatePalm key={x} x={x} y={y} h={300} s={0.6} t={t} seed={i + 4} dates={false} dark="#0f2226" light="#1c3a38" trunk="#1d2028" trunkDark="#14161d" />)}
        {huts.map(([x, y, s], i) => { const d = Math.hypot(x - 960, y - 760); const lit = clamp((ring - 0.3 - d / 420) / 0.25); const j = lit > 0 && lit < 1 ? Math.sin(t * 70) * 5 : 0; return (
          <g key={i} transform={`translate(${x + j} ${y}) scale(${s})`}><path d="M-120 -130H120V0H-120Z" fill="#33405a" stroke="#0c1220" strokeWidth={5} /><path d="M-150 -120L-70 -230H80L150 -120Z" fill="#4b4456" stroke="#0c1220" strokeWidth={5} /><path d="M-30 -92H26V0H-30Z" fill="#1a1a26" />{[-94, 54].map((w) => <path key={w} d={`M${w} -92h42v44h-42z`} fill={lit > 0 ? '#ffcf6a' : '#1f2638'} stroke="#0c1220" strokeWidth={4} />)}{lit > 0 && <Glow id={`vh${i}`} x={0} y={-70} r={210} color="#ffc56b" opacity={0.55 * lit} />}{lit > 0 && <text x={0} y={-250 - lit * 20} textAnchor="middle" fontFamily="Tiro Bangla" fontSize={92} fill="#ffe08a" stroke="#ffe08a" strokeWidth={3} opacity={lit}>!</text>}</g>); })}
        {ring > 0 && range(5).map((i) => { const u = (ring - i * 0.55) / 2; return u > 0 && u < 1 && <circle key={i} cx={960} cy={760} r={u * 900} fill="none" stroke="#7fd4ff" strokeWidth={10 * (1 - u)} opacity={0.8 * (1 - u)} />; })}</Layer>
    </>
  );
};

/** Phone filling the frame. Children draw in screen coordinates 0..620 × 0..1160. */
export const BigPhone = ({x = 960, y = 500, r = 0, s = 1, bg = '#eef2f8', crack = 0, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s}) translate(-310 -580)`}>
    <path d="M10 -34H610Q650 -34 650 6V1154Q650 1194 610 1194H10Q-30 1194 -30 1154V6Q-30 -34 10 -34Z" fill="#10121b" stroke="#454b60" strokeWidth={7} /><clipPath id="bp"><rect width={620} height={1160} rx={26} /></clipPath>
    <g clipPath="url(#bp)" style={UI}><rect width={620} height={1160} fill={bg} />{children}<path d="M0 0H160L-200 1160H-300Z" fill="#fff" opacity={0.08} />
      {crack > 0 && <g stroke="#0b0d14" fill="none" strokeLinejoin="round"><path pathLength={1} strokeDasharray={`${crack} 1`} d="M330 560L210 470L240 330L90 210L60 0" strokeWidth={6} /><path pathLength={1} strokeDasharray={`${crack} 1`} d="M330 560L470 440L430 300L560 160L620 120" strokeWidth={6} /><path pathLength={1} strokeDasharray={`${crack} 1`} d="M330 560L450 700L420 860L560 990L600 1160" strokeWidth={6} /><path pathLength={1} strokeDasharray={`${crack} 1`} d="M330 560L200 690L220 850L80 960L0 1040" strokeWidth={6} /><path pathLength={1} strokeDasharray={`${crack} 1`} d="M210 470L70 500L0 440M470 440L620 470M450 700L620 680M200 690L0 740M240 330L430 300M220 850L420 860" strokeWidth={3.5} /><path pathLength={1} strokeDasharray={`${crack} 1`} d="M336 564L216 474L246 334" stroke="#fff" strokeWidth={2} /></g>}
    </g>
    <rect x={240} y={-22} width={140} height={14} rx={7} fill="#2a2e3c" />
  </g>
);

/** Handbag-sized travel bag, open at the top. */
export const Bag = ({x, y, s = 1, puff = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s} ${s * (1 + puff * 0.05)})`}><path d="M-84 -112C-80 -190 80 -190 84 -112" fill="none" stroke="#3a231b" strokeWidth={13} /><path d="M-140 -118H140L122 0H-122Z" fill="#7a4a31" stroke="#22161a" strokeWidth={6} strokeLinejoin="round" /><path d="M-140 -118H140L134 -84H-134Z" fill="#5a3222" stroke="#22161a" strokeWidth={5} /><path d="M-60 -60H60V-14H-60Z" fill="#8f5a3c" stroke="#22161a" strokeWidth={4} /><path d="M-12 -92h24v24h-24z" fill="#e0b04e" stroke="#22161a" strokeWidth={4} /></g>
);
export const Paper = ({x, y, r, s = 1, kind = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>{kind === 1 ? <><rect x={-34} y={-58} width={68} height={116} rx={9} fill="#10121b" /><rect x={-28} y={-48} width={56} height={96} fill="#dce9ff" /><path d="M-20 -36h34v13h-34zM-8 -14h28v13h-28zM-20 8h38v13h-38z" fill="#7fa8e6" /></> : <><path d="M-46 -60H46V60H-46Z" fill="#fffaf0" stroke="#22161a" strokeWidth={4} /><path d="M-32 -42H18M-32 -24H32M-32 -6H32M-32 12H22" stroke="#8a93a6" strokeWidth={5} />{kind === 2 && <circle cx={20} cy={36} r={15} fill="none" stroke="#c8102e" strokeWidth={5} />}</>}</g>
);
export const Padlock = ({x, y, s}) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-34 0V-24C-34 -70 34 -70 34 -24V0" fill="none" stroke="#e8c27c" strokeWidth={13} /><rect x={-50} y={-8} width={100} height={78} rx={12} fill="#e8a93c" stroke="#22161a" strokeWidth={5} /><path d="M0 20a11 11 0 0 1 6 20l4 18h-20l4 -18a11 11 0 0 1 6 -20z" fill="#22161a" /></g>;

/** Balance: tilt −1 (left pan down) … 1 (right pan down). */
export const Scales = ({x, y, tilt, notes}) => {
  const a = tilt * 13;
  const [dx, dy] = [Math.cos((a * Math.PI) / 180) * 250, Math.sin((a * Math.PI) / 180) * 250];
  const pan = (px, py, content) => <g transform={`translate(${px} ${py})`}><path d="M0 0L-105 210M0 0L105 210" stroke="#d8a85a" strokeWidth={5} /><path d="M-128 210H128Q96 268 0 268Q-96 268 -128 210Z" fill="#d8a85a" stroke="#2a1408" strokeWidth={5} />{content}</g>;
  return (
    <g transform={`translate(${x} ${y})`}><path d="M-16 0H16L22 560H-22Z" fill="#b98a3f" stroke="#2a1408" strokeWidth={5} /><path d="M-130 560H130L160 610H-160Z" fill="#d8a85a" stroke="#2a1408" strokeWidth={5} />
      <path d={`M${-dx} ${-dy}L${dx} ${dy}`} stroke="#d8a85a" strokeWidth={20} strokeLinecap="round" /><circle r={26} fill="#f0cd84" stroke="#2a1408" strokeWidth={5} />
      {pan(-dx, -dy, <g transform="translate(0 208)"><path d="M-74 0V-74L0 -134L74 -74V0Z" fill="#f3ead6" stroke="#2a1408" strokeWidth={5} /><path d="M-92 -66L0 -142L92 -66" fill="none" stroke="#a33b32" strokeWidth={15} strokeLinejoin="round" /><text y={-20} textAnchor="middle" fontFamily="Tiro Bangla" fontSize={42} fill="#7a1420" stroke="#7a1420">সম্মান</text></g>)}
      {pan(dx, dy, <g>{range(8).map((i) => { const k = clamp(notes - i); return k > 0 && <Taka key={i} x={((i * 37) % 60) - 30} y={186 - i * 24 - (1 - k) * 260} r={((i * 53) % 24) - 12} o={k} />; })}</g>)}
    </g>
  );
};
