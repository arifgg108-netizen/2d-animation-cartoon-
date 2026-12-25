import React from 'react';
import {Layer} from '../engine/Camera.jsx';
import {range} from '../engine/math.js';
import {Bokeh, Glow, Gradient, Rain, Skyline, Splashes} from './parts.jsx';

const Shop = ({x, w, name, sign, wall, glow, glowDark, open = true}) => (
  <g transform={`translate(${x} 0)`}>
    <path d={`M0 -300H${w}V840H0Z`} fill={wall} />{range(3).map((r) => range(Math.floor(w / 130)).map((i) => <g key={`${r}${i}`}><path d={`M${36 + i * 130} ${-230 + r * 190}h74v112h-74z`} fill={(i * 3 + r * 5 + x) % 4 < 1 ? '#e8b46a' : '#1a2038'} /><path d={`M${36 + i * 130} ${-230 + r * 190}h74v112h-74zM${73 + i * 130} ${-230 + r * 190}v112`} fill="none" stroke="#131728" strokeWidth={6} /></g>))}
    <path d={`M18 500H${w - 18}V840H18Z`} fill={open ? glow : '#242a3f'} />
    {open ? <g><path d={`M18 700H${w - 18}V840H18Z`} fill={glowDark} />{range(Math.floor(w / 46)).map((i) => <path key={i} d={`M${34 + i * 44} 600v${-26 - ((i * 13) % 22)}h26v${26 + ((i * 13) % 22)}ZM${34 + i * 44} 690v${-30 - ((i * 17) % 20)}h28v${30 + ((i * 17) % 20)}Z`} fill={glowDark} opacity={0.75} />)}<path d={`M18 604H${w - 18}M18 694H${w - 18}`} stroke={glowDark} strokeWidth={7} /></g> : range(12).map((i) => <path key={i} d={`M18 ${514 + i * 28}H${w - 18}`} stroke="#1a1f31" strokeWidth={6} />)}
    <path d={`M18 500H${w - 18}V840H18ZM${w * 0.64} 500V840`} fill="none" stroke="#151828" strokeWidth={12} />
    <path d={`M0 400H${w}V492H0Z`} fill={sign} /><text x={w / 2} y={466} textAnchor="middle" fontFamily="Baloo Da 2" fontWeight={700} fontSize={58} fill="#fff4d9">{name}</text>
    <path d={`M-6 492H${w + 6}L${w + 26} 536H-26Z`} fill={sign} opacity={0.72} />
  </g>
);

const LampPost = ({x, id}) => (
  <g transform={`translate(${x} 0)`}>
    <path d="M0 872V250C0 200 30 186 84 186" stroke="#10131f" strokeWidth={13} fill="none" /><path d="M-15 872V790H15V872Z" fill="#10131f" /><path d="M70 180H128L140 200H62Z" fill="#10131f" /><path d="M72 200H132L128 210H76Z" fill="#fff0c4" />
    <Glow id={id} x={100} y={210} r={270} color="#ffc873" opacity={0.75} /><path d="M80 210H124L330 900H-130Z" fill="#ffd28a" opacity={0.085} />
  </g>
);

const Car = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-250 0C-262 -60 -240 -84 -190 -92C-150 -150 -120 -168 -40 -170H40C100 -168 130 -140 166 -96C222 -90 256 -70 250 0Z" fill="#4d2433" /><path d="M-160 -96C-130 -140 -104 -152 -54 -152H-12V-96ZM6 -152H38C84 -150 108 -130 134 -96H6Z" fill="#92a6cc" opacity={0.7} /><path d="M-250 -36H250V-26H-250Z" fill="#2c1420" /><circle cx={-150} cy={0} r={42} fill="#0e0f18" /><circle cx={-150} cy={0} r={20} fill="#6b7288" /><circle cx={150} cy={0} r={42} fill="#0e0f18" /><circle cx={150} cy={0} r={20} fill="#6b7288" /><path d="M-252 -66h20v22h-20z" fill="#ff5548" /><path d="M232 -66h20v22h-20z" fill="#ffe9b8" />
  </g>
);

export const StreetBack = ({t}) => {
  const pass = -700 + ((t - 19) % 7.5) * 560; // a car passes in the background
  return (
    <>
      <Layer depth={0.1}><Gradient id="s-sky" stops={[[0, '#0b1024'], [1, '#2f3557']]} /><path d="M-700 -500H2700V1600H-700Z" fill="url(#s-sky)" /><Skyline from={-500} to={2500} y={600} seed={41} h={420} fill="#1b2140" lit="#e8b46a" density={0.16} w={130} /></Layer>
      <Layer depth={0.75}>
        <Shop x={-560} w={420} name="ফার্মেসি" sign="#1f6b5c" wall="#2b3250" glow="#c4e8dc" glowDark="#6fa898" /><Shop x={-130} w={500} name="চা ঘর" sign="#9c3b2e" wall="#3a3048" glow="#ffcf87" glowDark="#b87840" /><Shop x={380} w={400} name="দর্জি" sign="#3b4468" wall="#272d49" open={false} /><Shop x={790} w={540} name="বই ঘর" sign="#2d5b86" wall="#33304e" glow="#ffdf9f" glowDark="#a8744a" /><Shop x={1340} w={440} name="ফুলের দোকান" sign="#7a2f58" wall="#2a3052" glow="#ffc6c0" glowDark="#a85f78" /><Shop x={1790} w={480} name="মিষ্টি" sign="#8a5a22" wall="#3a3048" glow="#ffd694" glowDark="#b07a3c" /><Shop x={2280} w={460} name="ঘড়ি" sign="#3b4468" wall="#272d49" open={false} />
        <path d="M-900 838H2900V868H-900Z" fill="#3c4159" />
      </Layer>
      <Layer depth={0.88}>
        <Gradient id="s-road" stops={[[0, '#2a2f49'], [1, '#12152a']]} /><path d="M-900 858H2900V1700H-900Z" fill="url(#s-road)" />
        {/* Wet reflections of shops, lamps and passing headlights */}
        {[[-300, '#9fe0cc'], [120, '#ffbe6b'], [1060, '#ffd48a'], [1560, '#ff9fa5'], [2030, '#ffc46b']].map(([x, c], i) => <g key={x}><Glow id={`s-r${i}`} x={x} y={920} r={260} ry={100} color={c} opacity={0.42} />{range(7).map((k) => <path key={k} d={`M${x - 90 + ((k * 61) % 120) + Math.sin(t * 2 + k + i) * 8} ${884 + k * 19}h${70 + ((k * 37) % 60)}`} stroke={c} strokeWidth={4} opacity={0.2} strokeLinecap="round" />)}</g>)}
        <LampPost x={560} id="s-l1" /><LampPost x={1700} id="s-l2" /><LampPost x={-420} id="s-l3" />
        <g><Car x={pass} y={866} /><Glow id="s-hl" x={pass + 420} y={850} r={330} ry={70} color="#fff0c4" opacity={0.55} /></g>
      </Layer>
      <Layer depth={0.92}><Rain t={t} n={150} seed={5} len={44} speed={1500} area={[-500, -300, 3200, 1400]} opacity={0.24} /></Layer>
      <Layer depth={1}><path d="M-900 936H2900V1700H-900Z" fill="#171b33" opacity={0.45} />{[[560, 1000, 250], [1500, 1024, 300], [60, 1036, 210]].map(([x, y, r]) => <ellipse key={x} cx={x} cy={y} rx={r} ry={20} fill="#6d7fb8" opacity={0.2} />)}</Layer>
    </>
  );
};

export const StreetFront = ({t}) => (
  <>
    <Layer depth={1}><Splashes t={t} n={34} seed={4} from={-100} to={2400} y={930} h={150} /><Rain t={t} n={120} seed={9} len={80} speed={2100} area={[-500, -300, 3300, 1500]} opacity={0.3} width={2.6} /></Layer>
    <Layer depth={1.5}><g style={{filter: 'blur(3px)'}}><Rain t={t} n={34} seed={12} len={170} speed={3000} area={[-700, -500, 4200, 2000]} opacity={0.2} width={5} /></g><Bokeh from={-300} to={3000} y={1040} h={240} n={8} seed={19} t={t} r={50} /></Layer>
  </>
);
