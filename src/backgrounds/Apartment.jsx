import React from 'react';
import {Layer} from '../engine/Camera.jsx';
import {range, rng, wobble} from '../engine/math.js';
import {Bokeh, Glow, Gradient, Plant, Rain, Skyline} from './parts.jsx';

const Window = ({t}) => (
  <g>
    <clipPath id="a-win"><path d="M700 110H1340V640H700Z" /></clipPath>
    <g clipPath="url(#a-win)">
      <Gradient id="a-night" stops={[[0, '#101a38'], [0.6, '#2b3560'], [1, '#574a6e']]} /><path d="M680 90H1360V660H680Z" fill="url(#a-night)" />
      <Skyline from={680} to={1360} y={560} seed={5} h={250} fill="#1a2242" lit="#ffc877" density={0.26} w={74} />
      <Skyline from={680} to={1360} y={640} seed={8} h={210} fill="#111732" lit="#ffd998" density={0.3} w={96} />
      <Bokeh from={690} to={1350} y={420} h={200} n={16} seed={3} t={t} r={18} />
      <Rain t={t} n={60} seed={2} len={34} speed={900} area={[680, 60, 760, 640]} opacity={0.32} width={1.6} />
      {/* Drops running down the glass */}
      {range(14).map((i) => { const r = rng(i + 60); const u = (t * (0.05 + r() * 0.12) + r()) % 1; const x = 710 + r() * 620; return <g key={i} opacity={0.5}><path d={`M${x} ${110 + u * 530}v${-30 - r() * 60}`} stroke="#bcd2f5" strokeWidth={2} opacity={0.5} /><circle cx={x} cy={110 + u * 530} r={3.4} fill="#dcebff" /></g>; })}
      <path d="M760 110L980 640H900L690 160ZM1130 110L1330 600V480L1190 110Z" fill="#fff" opacity={0.045} />
    </g>
    <path d="M700 110H1340V640H700ZM913 110V640M1127 110V640" fill="none" stroke="#1b1a26" strokeWidth={14} /><path d="M680 640H1360V660H680Z" fill="#3a3442" />
  </g>
);

const Curtain = ({x, t, flip = 1}) => (
  <g transform={`translate(${x} 78) scale(${flip} 1)`}>
    <path d={`M0 0H150C${140 + wobble(t * 0.6, x) * 5} 200 ${112 + wobble(t * 0.5, x) * 7} 420 ${124 + wobble(t * 0.6, x + 1) * 8} 716H-6Z`} fill="#5b4a63" />
    {range(5).map((i) => <path key={i} d={`M${18 + i * 27} 0C${16 + i * 26} 260 ${10 + i * 23 + wobble(t * 0.6, i) * 5} 480 ${12 + i * 23 + wobble(t * 0.6, i) * 6} 714`} stroke={i % 2 ? '#7a6582' : '#42354b'} strokeWidth={9} fill="none" />)}
  </g>
);

const Lamp = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M0 0V-500" stroke="#2a232c" strokeWidth={9} /><path d="M-56 4C-40 -10 40 -10 56 4Z" fill="#2a232c" />
    <Gradient id="a-shade" stops={[[0, '#ffdf9e'], [1, '#ffb75e']]} /><path d="M-52 -640H52L88 -494H-88Z" fill="url(#a-shade)" /><path d="M-88 -494H88" stroke="#fff0c9" strokeWidth={6} />
  </g>
);

export const ApartmentBack = ({t}) => (
  <>
    <Layer depth={0.8}>
      <Gradient id="a-wall" x2={1} y2={0.3} stops={[[0, '#2c3448'], [0.45, '#3b4560'], [1, '#594a58']]} /><path d="M-700 -500H2700V830H-700Z" fill="url(#a-wall)" />
      {range(16).map((i) => <path key={i} d={`M${-600 + i * 210} -500V800`} stroke="#252c3f" strokeWidth={3} opacity={0.5} />)}
      <path d="M-700 796H2700V832H-700Z" fill="#20202e" />
      <Window t={t} /><path d="M560 78H1480" stroke="#c9a463" strokeWidth={9} strokeLinecap="round" /><Curtain x={574} t={t} /><Curtain x={1466} t={t} flip={-1} />
      {/* Entrance door, left ajar: light spills in from the corridor */}
      <path d="M26 190H316V800H26Z" fill="#171621" /><Gradient id="a-hall" x2={1} y2={0} stops={[[0, '#ffd58d'], [1, '#c98a4d']]} /><path d="M44 208H298V800H44Z" fill="url(#a-hall)" /><path d="M44 208L120 238V812L44 800Z" fill="#6b4a38" /><path d="M56 250L108 268V480L56 474ZM56 510L108 518V770L56 762Z" fill="#563a2c" /><circle cx={110} cy={530} r={6} fill="#e8c06a" />
      {/* Wedding photo */}
      <g transform="translate(442 250)"><path d="M-66 -86H66V86H-66Z" fill="#c9a463" /><path d="M-54 -74H54V74H-54Z" fill="#efe2cf" /><path d="M-40 74C-40 20 -30 4 -14 2C-24 -24 6 -34 6 -6C10 10 16 30 12 74Z" fill="#8c1f3f" /><circle cx={-8} cy={-14} r={12} fill="#c99470" /><path d="M-22 -10C-26 -34 8 -40 6 -8L2 -18Z" fill="#241820" /><path d="M10 74C8 20 14 -4 28 -6C44 -4 50 30 48 74Z" fill="#39424f" /><circle cx={26} cy={-24} r={13} fill="#b27c56" /><path d="M12 -26C12 -46 42 -46 40 -26C32 -36 20 -34 12 -26Z" fill="#1b1519" /></g>
      {/* Shelf */}
      <path d="M1560 330H1880V346H1560ZM1560 500H1880V516H1560Z" fill="#2a2029" />
      {range(11).map((i) => <path key={i} d={`M${1576 + i * 21} 330v${-64 - ((i * 29) % 34)}h${15}v${64 + ((i * 29) % 34)}Z`} fill={['#8c5a4a', '#46627a', '#c9a463', '#5b4a63', '#7a8a78'][i % 5]} />)}
      <path d="M1600 500v-70h50v70zM1690 500c-30 -30 -14 -70 12 -74c26 4 42 44 12 74z" fill="#b98f6a" />{range(5).map((i) => <path key={i} d={`M${1780 + i * 19} 500v-${50 + (i * 17) % 30}h14v${50 + (i * 17) % 30}Z`} fill={i % 2 ? '#a2596a' : '#46627a'} />)}
      <Glow id="a-lg" x={1612} y={300} r={620} color="#ffb45e" opacity={0.5} />
    </Layer>
    <Layer depth={0.9}>
      <Gradient id="a-floor" stops={[[0, '#5a4238'], [1, '#2a1e20']]} /><path d="M-800 822H2800V1700H-800Z" fill="url(#a-floor)" />
      {range(9).map((i) => <path key={i} d={`M-800 ${838 + i * i * 5 + i * 14}H2800`} stroke="#241a1c" strokeWidth={2 + i * 0.3} opacity={0.6} />)}
      <path d="M710 826H1330L1500 1090H560Z" fill="#8ea2d6" opacity={0.09} />
      <Lamp x={1642} y={846} />
      {/* Sofa */}
      <path d="M1290 640C1290 604 1330 598 1360 598H1880C1920 598 1944 610 1944 650V850H1290Z" fill="#4b5a72" /><path d="M1600 606V730M1290 640" stroke="#364257" strokeWidth={6} /><path d="M1262 716C1262 680 1330 680 1334 716V862H1262Z" fill="#5c6d88" /><path d="M1334 734H1940V790H1334Z" fill="#6a7c98" /><path d="M1334 790H1940V862H1334Z" fill="#44526a" /><path d="M1636 734V790" stroke="#4b5a72" strokeWidth={5} /><path d="M1370 640l88 -12l10 92l-88 12z" fill="#c9875a" /><path d="M1290 862v22M1920 862v22" stroke="#20181c" strokeWidth={12} />
      <Plant x={618} y={858} s={1.05} t={t} />
    </Layer>
    <Layer depth={1}><ellipse cx={860} cy={1010} rx={760} ry={74} fill="#7a4652" /><ellipse cx={860} cy={1010} rx={700} ry={62} fill="none" stroke="#c9a463" strokeWidth={5} opacity={0.7} /><Glow id="a-fl" x={1560} y={930} r={560} ry={120} color="#ffb45e" opacity={0.4} /></Layer>
  </>
);

export const ApartmentFront = ({t}) => (
  <Layer depth={1.5}><g style={{filter: 'blur(9px)'}}><Plant x={-250} y={1330} s={2.7} t={t} seed={5} leaf="#16241f" leafDark="#0e1815" pot="#1d1a22" potDark="#141118" /><path d="M1900 760C2080 720 2300 740 2500 740V1500H1880Z" fill="#171a26" /></g></Layer>
);
