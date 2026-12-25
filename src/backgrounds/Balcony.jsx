import React from 'react';
import {Layer} from '../engine/Camera.jsx';
import {range, rng, wobble} from '../engine/math.js';
import {Bokeh, Glow, Gradient, Plant, Skyline} from './parts.jsx';

export const BalconyBack = ({t}) => (
  <>
    <Layer depth={0}>
      <Gradient id="b-sky" stops={[[0, '#0c1330'], [0.45, '#25305f'], [0.75, '#5f4a78'], [1, '#a5627a']]} /><path d="M-700 -500H2700V1600H-700Z" fill="url(#b-sky)" />
      {range(70).map((i) => { const r = rng(i + 11); return <circle key={i} cx={-200 + r() * 2300} cy={-100 + r() * 480} r={1 + r() * 1.6} fill="#fff" opacity={0.35 + 0.35 * Math.sin(t * (1 + r() * 2) + i)} />; })}
      <Glow id="b-mg" x={1450} y={210} r={330} color="#dfe6ff" opacity={0.55} /><circle cx={1450} cy={210} r={58} fill="#f4f1e4" /><g fill="#d9d5c6"><circle cx={1432} cy={196} r={12} /><circle cx={1468} cy={226} r={16} /><circle cx={1460} cy={184} r={7} /></g>
      {[[300, 300, 1.3], [1100, 170, 1], [1750, 380, 1.4]].map(([x, y, s], i) => <path key={i} transform={`translate(${x + t * 7} ${y}) scale(${s})`} d="M-190 16C-140 -14 -90 0 -60 -16C-10 -40 50 -18 80 -12C130 -20 170 0 200 14C120 24 -90 28 -190 16Z" fill="#8a7aa6" opacity={0.32} />)}
    </Layer>
    <Layer depth={0.12}><Skyline from={-500} to={2500} y={720} seed={21} h={330} fill="#33366a" lit="#ffc98a" density={0.18} w={100} /></Layer>
    <Layer depth={0.24}><Skyline from={-600} to={2700} y={780} seed={24} h={360} fill="#1f2450" lit="#ffd489" density={0.3} w={140} /><Bokeh from={-300} to={2300} y={650} h={190} n={34} seed={9} t={t} /></Layer>
    <Layer depth={0.42}><Skyline from={-700} to={2900} y={900} seed={27} h={300} fill="#12163a" lit="#ffdf9f" density={0.3} w={190} /></Layer>
    <Layer depth={0.85}>
      {/* Glass railing */}
      <path d="M-700 668H2700V860H-700Z" fill="#a9c0ea" opacity={0.13} />{range(18).map((i) => <path key={i} d={`M${-660 + i * 200} 640V880`} stroke="#262a3e" strokeWidth={12} />)}{range(9).map((i) => <path key={i} d={`M${-600 + i * 400} 850l110 -170h40l-110 170z`} fill="#fff" opacity={0.06} />)}
      <path d="M-700 628H2700V652H-700Z" fill="#454b66" /><path d="M-700 628H2700V635H-700Z" fill="#8b94bd" />
      {/* String lights */}
      {range(4).map((k) => <g key={k}><path d={`M${-300 + k * 640} 60Q${20 + k * 640} ${220 + wobble(t * 0.6, k) * 7} ${340 + k * 640} 60`} stroke="#171a2c" strokeWidth={4} fill="none" />{range(8).map((i) => { const u = (i + 0.5) / 8; const x = -300 + k * 640 + u * 640; const y = 60 + 2 * u * (1 - u) * (160 + wobble(t * 0.6, k) * 7) + 12; return <g key={i}><circle cx={x} cy={y} r={30} fill="#ffc46b" opacity={0.16 + 0.04 * Math.sin(t * 2 + i)} /><circle cx={x} cy={y} r={8.5} fill="#ffe7ae" /></g>; })}</g>)}
      <Plant x={300} y={890} s={1.1} t={t} seed={2} leaf="#2c5a50" leafDark="#1b3f3b" pot="#8b7480" potDark="#64525e" /><Plant x={1610} y={884} s={0.95} t={t} seed={4} leaf="#2c5a50" leafDark="#1b3f3b" pot="#8b7480" potDark="#64525e" />
    </Layer>
    <Layer depth={1}>
      <Gradient id="b-fl" stops={[[0, '#4a4866'], [1, '#1c1b30']]} /><path d="M-900 874H2900V1700H-900Z" fill="url(#b-fl)" />{range(13).map((i) => <path key={i} d={`M${960 + (i - 6) * 230} 874L${960 + (i - 6) * 420} 1300`} stroke="#191a30" strokeWidth={3} opacity={0.6} />)}{[904, 958, 1040].map((y) => <path key={y} d={`M-900 ${y}H2900`} stroke="#191a30" strokeWidth={3} opacity={0.6} />)}
      <Glow id="b-warm" x={1560} y={980} r={680} ry={130} color="#ffb45e" opacity={0.42} />
    </Layer>
  </>
);
export const BalconyFront = ({t}) => <Layer depth={1.5}><g style={{filter: 'blur(9px)'}}><Plant x={2060} y={1330} s={2.5} t={t} seed={7} leaf="#0f1a2c" leafDark="#0a1220" pot="#12131f" potDark="#0c0d17" /></g></Layer>;
