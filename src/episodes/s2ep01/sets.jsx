// Sets and props of "এগারো দিন পর". Stage units; the floor line for the actors is y = 985.
import React from 'react';
import {Glow, Gradient, Rain, Skyline, Splashes} from '../../backgrounds/parts.jsx';
import {Layer} from '../../engine/Camera.jsx';
import {clamp, easeBack, lerp, range, rng, wobble} from '../../engine/math.js';

export const UI = {fontFamily: 'Hind Siliguri', fontWeight: 600};
export const BIG = {fontFamily: 'Tiro Bangla'};
const INK = '#2a2140';
export const pop = (t, at, d = 0.4) => (t < at ? 0 : easeBack(clamp((t - at) / d)));
const bn = (n) => String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);

// ── Home ─────────────────────────────────────────────────────────────────────
const TONES = {
  night: {wall: ['#2c3566', '#3b3f77', '#4a4a80'], floor: '#2a2750', board: '#23214a', sky: ['#10173f', '#3a4a8c'], wood: '#4a3a62', woodD: '#35294d', cloth: '#5a6aa8', clothD: '#424f88', curtain: '#5a5f9e', curtainD: '#454a85'},
  warm: {wall: ['#c98a5c', '#dca06c', '#e8b47e'], floor: '#8a5238', board: '#74402c', sky: ['#1d2352', '#59508c'], wood: '#8c5234', woodD: '#683a24', cloth: '#c4554a', clothD: '#983a36', curtain: '#d97f56', curtainD: '#b8633f'},
  day: {wall: ['#f0cf9c', '#f6dcae', '#fbe7c0'], floor: '#b9774c', board: '#9a5e3a', sky: ['#8fd0ee', '#fdeec4'], wood: '#a5683f', woodD: '#7f4b2b', cloth: '#d9705a', clothD: '#b0513f', curtain: '#f2a56c', curtainD: '#d98650'},
};
export const Clock = ({x, y, r = 58, h = 10, m = 0, s = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${r / 100})`}><circle r={104} fill="#2a1f3d" /><circle r={92} fill="#fff6e2" />{range(12).map((i) => <path key={i} d="M0 -84V-70" stroke="#3a2a4a" strokeWidth={i % 3 ? 4 : 8} transform={`rotate(${i * 30})`} />)}
    <path d="M0 10V-46" stroke="#2a1f3d" strokeWidth={11} strokeLinecap="round" transform={`rotate(${(h % 12) * 30 + m / 2})`} /><path d="M0 14V-68" stroke="#2a1f3d" strokeWidth={7} strokeLinecap="round" transform={`rotate(${m * 6})`} /><path d="M0 22V-76" stroke="#c8322f" strokeWidth={3.4} strokeLinecap="round" transform={`rotate(${s * 6})`} /><circle r={7} fill="#c8322f" /></g>
);
export const Photo = ({x, y, w = 92, h = 116, r = 0, children, frame = '#c9973f'}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-w / 2 - 9} y={-h - 9} width={w + 18} height={h + 18} rx={5} fill={frame} stroke={INK} strokeWidth={2.5} /><svg x={-w / 2} y={-h} width={w} height={h} viewBox="-92 -116 184 232" preserveAspectRatio="xMidYMid slice"><rect x={-300} y={-300} width={600} height={600} fill="#9cc3d8" />{children}</svg><path d={`M${-w / 2} ${-h}h${w * 0.5}L${-w / 2} ${-h * 0.35}Z`} fill="#fff" opacity={0.22} /></g>
);
export const SmallPhone = ({x, y, r = 0, on, s = 1}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>{on && <Glow id={`sp${Math.round(x)}`} x={0} y={0} r={150} color="#9fe0ff" opacity={0.75} />}<rect x={-15} y={-30} width={30} height={60} rx={6} fill="#15151f" stroke="#05050a" strokeWidth={2} /><rect x={-12} y={-26} width={24} height={52} rx={3} fill={on ? '#c9f0ff' : '#2a2c3d'} /></g>;
export const Tiffin = ({x, y, s = 1, tone = '#c9d3dc', dark = '#93a2b0'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={2.6} strokeLinejoin="round"><path d="M-34 -92V-116Q-34 -136 0 -136T34 -116V-92" fill="none" stroke={INK} strokeWidth={11} /><path d="M-34 -92V-116Q-34 -136 0 -136T34 -116V-92" fill="none" stroke={dark} strokeWidth={6} />{[0, 1, 2].map((i) => <g key={i}><rect x={-38} y={-32 - i * 31} width={76} height={31} rx={6} fill={tone} /><path d={`M10 ${-30 - i * 31}H34V${-4 - i * 31}H10Z`} fill={dark} stroke="none" /></g>)}<path d="M-34 -94Q0 -108 34 -94Z" fill={tone} /><path d="M-41 -96V-4M41 -96V-4" stroke={dark} strokeWidth={5} /></g>
);
/** One room, three moods. `moon` slides the light across the night. */
export const Home = ({t, tone = 'night', h = 10, m = 0, moon = 0, door = 0, table}) => {
  const c = TONES[tone]; const night = tone === 'night'; const id = `hm${tone}`;
  return (
    <>
      <Layer depth={0.9}><Gradient id={`${id}w`} stops={[[0, c.wall[0]], [0.6, c.wall[1]], [1, c.wall[2]]]} /><rect x={-400} y={-900} width={2800} height={1830} fill={`url(#${id}w)`} />{range(14).map((i) => <path key={i} d={`M${-300 + i * 190} -900V900`} stroke="#fff" strokeWidth={34} opacity={0.035} />)}
        {/* window */}
        <g transform="translate(700 380)"><Gradient id={`${id}s`} stops={[[0, c.sky[0]], [1, c.sky[1]]]} /><rect x={-150} y={-210} width={300} height={400} fill={`url(#${id}s)`} />{tone !== 'day' && <g>{range(18).map((i) => { const r = rng(i + 9); return <circle key={i} cx={-140 + r() * 280} cy={-200 + r() * 220} r={1 + r() * 1.6} fill="#fff" opacity={0.7} />; })}<circle cx={lerp(-90, 100, moon)} cy={-120 - Math.sin(moon * 3.1) * 40} r={34} fill="#fdf3d0" /><circle cx={lerp(-90, 100, moon) + 12} cy={-128 - Math.sin(moon * 3.1) * 40} r={29} fill={c.sky[0]} opacity={0.35} /></g>}
          <clipPath id={`${id}c`}><rect x={-150} y={-210} width={300} height={400} /></clipPath><g clipPath={`url(#${id}c)`}><Skyline from={-160} to={170} y={190} seed={5} h={150} fill={tone === 'day' ? '#a9c0c4' : '#1a1f4a'} lit="#ffd58a" density={tone === 'day' ? 0 : 0.3} w={48} /></g>
          <path d="M0 -210V190M-150 -40H150" stroke={c.woodD} strokeWidth={9} /><rect x={-155} y={-215} width={310} height={410} fill="none" stroke={c.wood} strokeWidth={16} /><path d="M-172 200H172V218H-172Z" fill={c.wood} />
          {[-1, 1].map((d) => <g key={d}><path d={`M${d * 190} -240H${d * 74}C${d * (96 + wobble(t, d) * 6)} -60 ${d * 128} 60 ${d * (122 + wobble(t * 0.8, d) * 9)} 260H${d * 190}Z`} fill={c.curtain} /><path d={`M${d * 168} -240Q${d * 150} 0 ${d * 164} 260M${d * 132} -240Q${d * 126} 0 ${d * 144} 250`} stroke={c.curtainD} strokeWidth={9} fill="none" /></g>)}<path d="M-210 -246H210" stroke={c.woodD} strokeWidth={13} strokeLinecap="round" /></g>
        <Clock x={985} y={190} h={h} m={m} s={(t % 60)} />
        {/* door on the left */}
        <g transform="translate(330 930)"><rect x={-128} y={-660} width={256} height={660} fill={c.woodD} /><rect x={-108} y={-640} width={216} height={640} fill="#161a3c" /><path d={`M-108 -640L${lerp(108, -40, door)} ${lerp(-640, -664, door)}V${lerp(0, 24, door)}L-108 0Z`} fill={c.wood} stroke={INK} strokeWidth={3} />{door < 0.5 && <><path d="M-78 -600H78V-350H-78ZM-78 -300H78V-50H-78Z" fill="none" stroke={c.woodD} strokeWidth={6} /><circle cx={82} cy={-318} r={9} fill="#e8bb5c" /></>}</g>
        {/* bed */}
        <g transform="translate(1620 930)"><rect x={-190} y={-330} width={26} height={350} rx={8} fill={c.wood} /><path d="M-190 -330Q80 -390 400 -330V0H-190Z" fill={c.wood} opacity={0.85} /><path d="M-180 -170H420V-20H-180Z" fill={c.cloth} /><path d="M-180 -170Q40 -200 420 -170V-120Q100 -140 -180 -112Z" fill="#fff" opacity={night ? 0.35 : 0.75} /><path d="M-150 -204H40Q60 -172 40 -160H-150Q-172 -180 -150 -204Z" fill="#fff" opacity={night ? 0.55 : 0.95} /><path d="M-180 -60H420V-20H-180Z" fill={c.clothD} /></g>
      </Layer>
      <Layer><rect x={-400} y={926} width={2800} height={1300} fill={c.floor} /><path d="M-400 926H2400V948H-400Z" fill={c.board} />{range(9).map((i) => <path key={i} d={`M${-300 + i * 300} 950L${-620 + i * 370} 1700`} stroke={c.board} strokeWidth={4} opacity={0.5} />)}<ellipse cx={960} cy={1010} rx={430} ry={34} fill={c.clothD} opacity={0.55} />
        {night && <path d={`M${600 + moon * 120} 948L${800 + moon * 120} 948L${980 + moon * 260} 1200H${640 + moon * 260}Z`} fill="#c8d6ff" opacity={0.13} />}
        {/* side table */}
        <g transform="translate(1235 0)"><path d="M-104 742H104V764H-104Z" fill={c.wood} stroke={INK} strokeWidth={2.5} /><path d="M-92 764H92V826H-92Z" fill={c.woodD} stroke={INK} strokeWidth={2.5} /><path d="M-90 826H-74L-78 975H-88ZM74 826H90L88 975H78Z" fill={c.woodD} stroke={INK} strokeWidth={2} /><path d="M-22 794H22" stroke="#e8bb5c" strokeWidth={6} strokeLinecap="round" /></g>{table}
      </Layer>
      {night && <Layer depth={0.95}><Glow id="hmg" x={720} y={430} r={620} color="#9db8ff" opacity={0.3} /></Layer>}
      {tone === 'warm' && <Layer depth={0.95}><Glow id="hml" x={1000} y={60} r={820} color="#ffe2a0" opacity={0.55} /></Layer>}
      {tone === 'day' && <Layer depth={0.95}><path d="M560 160L880 160L1500 1100H780Z" fill="#fff6cf" opacity={0.28} /></Layer>}
    </>
  );
};

// ── Phone screens ────────────────────────────────────────────────────────────
export const Screen = ({x = 960, y = 420, r = 0, s = 1, bg = ['#1c2a5a', '#0d1230'], crack = 0, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-262} y={-502} width={524} height={1004} rx={66} fill="#0a0a12" /><rect x={-258} y={-498} width={516} height={996} rx={62} fill="none" stroke="#4b5270" strokeWidth={5} /><Gradient id="phs" stops={[[0, bg[0]], [1, bg[1]]]} /><clipPath id="phc"><rect x={-238} y={-478} width={476} height={956} rx={46} /></clipPath><rect x={-238} y={-478} width={476} height={956} rx={46} fill="url(#phs)" /><g clipPath="url(#phc)">{children}</g><rect x={-62} y={-462} width={124} height={30} rx={15} fill="#0a0a12" />
    {crack > 0 && <g stroke="#e8f2ff" strokeWidth={3} fill="none" opacity={crack}><path d="M80 -300L20 -180L110 -90L-10 40L60 160L-60 300M20 -180L-140 -240L-230 -200M110 -90L238 -130M-10 40L-180 20L-238 90M60 160L238 220M80 -300L150 -478" /></g>}<path d="M-238 -430Q-238 -478 -190 -478H40L-238 60Z" fill="#fff" opacity={0.06} /></g>
);
export const CallButtons = ({t}) => <g>{[[-120, '#e0383e', 135], [120, '#2fb564', 0]].map(([x, f, a]) => <g key={x} transform={`translate(${x} 350)`}>{x > 0 && range(2).map((i) => { const u = (t * 0.9 + i / 2) % 1; return <circle key={i} r={56 + u * 46} fill="none" stroke={f} strokeWidth={5} opacity={1 - u} />; })}<circle r={56} fill={f} /><g transform={`rotate(${a})`}><path d="M-24 -20C-28 4 -4 28 20 24C28 22 28 12 24 8L12 2L4 8C-4 4 -8 0 -10 -6L-4 -14L-10 -26C-14 -30 -23 -28 -24 -20Z" fill="#fff" /></g></g>)}</g>;

// ── The road, eleven days ago ────────────────────────────────────────────────
export const Road = ({t}) => (
  <g><Gradient id="rdg" stops={[[0, '#0b1030'], [0.4, '#202a58'], [0.55, '#2c3358'], [1, '#0d1024']]} /><rect x={-300} y={-900} width={2600} height={3000} fill="url(#rdg)" /><Skyline from={300} to={1700} y={330} seed={21} h={300} fill="#141a40" lit="#ffcf7a" density={0.2} />
    <path d="M300 330H1700V2100H300Z" fill="#23273f" /><path d="M940 340L980 340L1080 2000H840Z" fill="#e9d9a0" opacity={0.35} strokeDasharray="60 60" /><Glow id="rd1" x={600} y={300} r={420} color="#ff3b3b" opacity={0.35 + 0.3 * Math.max(0, Math.sin(t * 9))} /><Glow id="rd2" x={1340} y={300} r={420} color="#3b7bff" opacity={0.35 + 0.3 * Math.max(0, -Math.sin(t * 9))} />
    {/* bike on its side, far back */}
    <g transform="translate(1250 430) scale(.8)" fill="#0a0c1c"><circle cx={-110} cy={0} r={52} fill="none" stroke="#0a0c1c" strokeWidth={15} /><circle cx={100} cy={16} r={52} fill="none" stroke="#0a0c1c" strokeWidth={15} /><path d="M-112 0L-40 -56L60 -48L100 16L20 26Z" /><path d="M-40 -56L-70 -104L-104 -100" stroke="#0a0c1c" strokeWidth={13} fill="none" /></g><path d="M700 470C820 440 960 500 1130 470" stroke="#0a0c1c" strokeWidth={9} fill="none" opacity={0.7} />
    <ellipse cx={960} cy={900} rx={430} ry={90} fill="#4a5c96" opacity={0.28} /></g>
);

// ── The lane and the tin house ───────────────────────────────────────────────
const Tin = ({x, y, w, h, a = '#8fa6ae', b = '#6d848d', rust = 0.35, seed = 3}) => { const r = rng(seed); const id = `tn${seed}`; return <g clipPath={`url(#${id})`}><clipPath id={id}><rect x={x} y={y} width={w} height={h} /></clipPath><rect x={x} y={y} width={w} height={h} fill={a} />{range(Math.ceil(w / 26)).map((i) => <rect key={i} x={x + i * 26 + 13} y={y} width={13} height={h} fill={b} opacity={0.75} />)}{range(12).map((i) => <path key={i} transform={`translate(${x + r() * w} ${y + r() * h})`} d={`M0 0q${20 + r() * 30} -12 ${40 + r() * 40} 4q-10 ${20 + r() * 40} -26 ${50 + r() * 40}q-16 -30 -40 -40z`} fill="#a4582f" opacity={rust * (0.4 + r() * 0.6)} />)}<path d={`M${x} ${y + h * 0.48}H${x + w}`} stroke={INK} strokeWidth={3} opacity={0.4} /></g>; };
export const HangingShirt = ({x, y, t, s = 1, c = ['#3f7fd0', '#2759a0', '#6aa4ea']}) => { const w = wobble(t * 1.4, 4) * 9; return (
  <g transform={`translate(${x} ${y}) rotate(${wobble(t * 1.1, 2) * 3}) scale(${s})`} strokeLinejoin="round"><path d={`M-34 6C-66 10 -92 20 -112 44L${-134 + w} 150L${-92 + w} 160L-74 92C-72 160 ${-74 + w} 220 ${-72 + w} 290Q${w} 304 ${70 + w} 290C${74 + w} 220 72 160 74 92L${92 + w} 160L${134 + w} 150L112 44C92 20 66 10 34 6Z`} fill={c[0]} stroke="#16294c" strokeWidth={4} /><path d={`M-74 92C-72 160 ${-74 + w} 220 ${-72 + w} 290L${-34 + w} 298C-44 200 -46 130 -50 30L-74 24ZM34 60C44 140 ${34 + w} 230 ${40 + w} 296L${70 + w} 290C${74 + w} 220 72 160 74 92L66 30Z`} fill={c[1]} /><path d="M-34 6L-8 60L0 34L8 60L34 6Q0 22 -34 6Z" fill={c[2]} stroke="#16294c" strokeWidth={4} /><path d={`M0 40Q4 160 ${w} 296`} stroke="#16294c" strokeWidth={3} fill="none" />{[86, 136, 186, 236].map((v) => <circle key={v} cx={5 + (w * v) / 400} cy={v} r={4} fill="#eaf2ff" />)}<path d="M20 98H54V138Q37 148 20 138Z" fill="none" stroke="#16294c" strokeWidth={3} />{[-88, 88].map((q) => <rect key={q} x={q * 0.42 - 5} y={-10} width={10} height={30} rx={3} fill="#e8bb5c" stroke={INK} strokeWidth={2} />)}</g>
); };
/** Tin house from the front. open 0..1; night shows a lamp. */
export const TinHouse = ({t, night, open = 0.35, shirt = true, sit}) => (
  <>
    <Layer depth={0.2}><Gradient id="thk" stops={night ? [[0, '#0d1338'], [1, '#33427e']] : [[0, '#7fbfe0'], [0.6, '#cfe7e4'], [1, '#fbe8c0']]} /><rect x={-600} y={-1000} width={3200} height={2400} fill="url(#thk)" />{night ? range(40).map((i) => { const r = rng(i + 2); return <circle key={i} cx={200 + r() * 1500} cy={-500 + r() * 700} r={1 + r() * 2} fill="#fff" opacity={0.7} />; }) : <Glow id="ths" x={1300} y={-100} r={620} color="#fff4c4" opacity={0.9} />}</Layer>
    <Layer depth={0.6}><g fill={night ? '#1d2452' : '#b9a08e'}><rect x={60} y={-190} width={420} height={1200} /><rect x={1440} y={-320} width={460} height={1300} /></g>{!night && <g fill="#8a7464">{range(8).map((i) => <rect key={i} x={i < 4 ? 110 + (i % 2) * 180 : 1500 + (i % 2) * 180} y={-120 + Math.floor((i % 4) / 2) * 260} width={100} height={130} />)}</g>}<path d="M100 -60Q900 90 1900 -120M100 -90Q1000 160 1900 -60" stroke="#1c1a2e" strokeWidth={4} fill="none" opacity={0.7} /></Layer>
    <Layer>
      <g style={night ? {filter: 'brightness(.5) saturate(.8)'} : undefined}><Tin x={520} y={170} w={1000} h={780} /></g>
      <path d="M460 190L1580 150L1560 96L500 130Z" fill={night ? '#3b4468' : '#9c5b3c'} stroke={INK} strokeWidth={4} />{range(27).map((i) => <path key={i} d={`M${512 + i * 40} ${129 - i * 1.3}L${478 + i * 42} ${189 - i * 1.5}`} stroke={INK} strokeWidth={3} opacity={0.35} />)}
      <g transform="translate(1190 950)"><rect x={-128} y={-592} width={256} height={592} fill="#5a3a2a" stroke={INK} strokeWidth={4} /><rect x={-108} y={-572} width={216} height={572} fill="#080611" />{night && <Glow id="thl" x={0} y={-260} r={260} color="#ffb04a" opacity={0.55} />}{sit}<path d={`M108 -572L${lerp(-108, 70, open)} ${lerp(-572, -604, open)}V${lerp(0, 30, open)}L108 0Z`} fill={night ? '#4a3c50' : '#8c5a3a'} stroke={INK} strokeWidth={4} />{range(3).map((i) => { const k = (i + 1) / 4; const q = lerp(lerp(-108, 70, open), 108, k); return <path key={i} d={`M${q} ${lerp(lerp(-572, -604, open), -572, k)}V${lerp(lerp(0, 30, open), 0, k)}`} stroke={INK} strokeWidth={3} opacity={0.5} />; })}</g>
      <rect x={-600} y={948} width={3200} height={1300} fill={night ? '#1f2246' : '#a98a68'} /><path d="M-600 948H2600V966H-600Z" fill={night ? '#171a38' : '#8b6e50'} />{range(16).map((i) => { const r = rng(i + 70); return <ellipse key={i} cx={420 + r() * 1100} cy={1000 + r() * 260} rx={14 + r() * 26} ry={5 + r() * 6} fill={night ? '#2b2f5c' : '#8b6e50'} />; })}
      <path d="M540 300Q800 336 1050 304" stroke="#e9dfc8" strokeWidth={5} fill="none" />{shirt && <HangingShirt x={790} y={326} t={t} />}
      <g transform="translate(1410 950)" stroke={INK} strokeWidth={3}><path d="M-50 -110H50L40 0H-40Z" fill={night ? '#3a4478' : '#3f7f9a'} /><ellipse cy={-110} rx={50} ry={13} fill={night ? '#262e5c' : '#2b5f76'} /></g>
      {night && <g><path d="M1010 420v-50h26" stroke={INK} strokeWidth={6} fill="none" /><circle cx={1010} cy={440} r={17} fill="#fff0b8" /><Glow id="thb" x={1010} y={440} r={420} color="#ffc266" opacity={0.7} /></g>}
    </Layer>
  </>
);
/** Side view of the lane for walking past. */
export const Lane = ({t}) => (
  <>
    <Layer depth={0.15}><Gradient id="lnk" stops={[[0, '#7fbfe0'], [1, '#fdebc2']]} /><rect x={-600} y={-1000} width={3200} height={2600} fill="url(#lnk)" /><Glow id="lns" x={1100} y={40} r={560} color="#fff6d0" opacity={0.9} /></Layer>
    <Layer depth={0.8}>{[['#c98f6e', -200], ['#a9b59a', 330], ['#d8b27c', 860], ['#b8899a', 1390], ['#9fb4b8', 1920]].map(([f, x], i) => <g key={i}><rect x={x} y={-360 + (i % 3) * 110} width={530} height={1400} fill={f} /><path d={`M${x} ${-360 + (i % 3) * 110}h530v24h-530z`} fill="#000" opacity={0.18} />{[0, 1].map((k) => <g key={k} transform={`translate(${x + 120 + k * 270} ${90 + (i % 2) * 40})`}><rect x={-62} y={-80} width={124} height={170} fill="#3a3248" /><path d="M-62 -80H0V90H-62Z" fill={['#3f7f73', '#8a4a3a', '#3f6a9a'][(i + k) % 3]} /><path d="M-72 -92H72V-80H-72ZM-74 90H74V104H-74Z" fill="#fff" opacity={0.5} /></g>)}<path d={`M${x + 40} 720q60 -50 140 -10t120 60v170h-280z`} fill="#000" opacity={0.08} /><rect x={x + 516} y={-300} width={10} height={1240} fill="#5a4a48" /></g>)}
      <path d="M-200 -20Q300 60 860 -30T2400 0M-200 -70Q500 40 1100 -60T2400 -40" stroke="#2a2436" strokeWidth={4} fill="none" />{[['#e8eef8', 420], ['#f0b45a', 520], ['#d4605a', 610], ['#7fb0a8', 1260], ['#f3d9c0', 1360]].map(([f, x]) => <path key={x} d={`M${x} 14h70l${wobble(t, x) * 5} 112h-70z`} fill={f} stroke={INK} strokeWidth={2.5} />)}</Layer>
    <Layer><rect x={-600} y={930} width={3400} height={1300} fill="#a48768" /><path d="M-600 930H2800V956H-600Z" fill="#7f6650" /><path d="M-600 962H2800V974H-600Z" fill="#5f4c44" opacity={0.6} />{range(30).map((i) => { const r = rng(i + 40); return <path key={i} d={`M${-300 + r() * 2600} ${1000 + r() * 300}h${30 + r() * 60}`} stroke="#8a6e54" strokeWidth={5} strokeLinecap="round" />; })}</Layer>
  </>
);
/** Straight down the narrow lane; k 0..1 walks towards the tin house at its end. */
export const LaneDepth = ({t, k}) => {
  const V = [960, 470]; const z = 1 + k * k * 1.5;
  return (
    <g><Gradient id="ldk" stops={[[0, '#6fb4dc'], [1, '#fdeac0']]} /><rect x={0} y={-900} width={1920} height={2900} fill="url(#ldk)" />
      <g transform={`translate(${V[0]} ${V[1]}) scale(${z}) translate(${-V[0]} ${-V[1]})`}><Glow id="ldg" x={960} y={300} r={420} color="#fff7d6" opacity={0.95} />
        <path d={`M-900 2300L${V[0] - 105} 560H${V[0] + 105}L2820 2300Z`} fill="#a98a68" />{range(7).map((i) => { const u = (i / 7) ** 2; return <path key={i} d={`M${lerp(855, -300, u)} ${lerp(575, 1650, u)}H${lerp(1065, 2220, u)}`} stroke="#8b6e50" strokeWidth={2 + u * 12} opacity={0.6} />; })}
        <g transform={`translate(${V[0]} 562)`}><Tin x={-102} y={-150} w={204} h={150} seed={8} /><path d="M-118 -146L118 -152L108 -178L-108 -172Z" fill="#9c5b3c" stroke={INK} strokeWidth={2.5} /><rect x={12} y={-116} width={48} height={116} fill="#080611" stroke="#5a3a2a" strokeWidth={5} /><path d="M60 -116L34 -122V6L60 0Z" fill="#8c5a3a" stroke={INK} strokeWidth={2} /><path d="M-84 -122Q-40 -114 2 -122" stroke="#e9dfc8" strokeWidth={1.6} fill="none" /><HangingShirt x={-44} y={-118} t={t} s={0.2} /></g>
        {[-1, 1].map((d) => <g key={d}>{range(5).map((i) => { const a = (i / 5) ** 1.7; const b = ((i + 1) / 5) ** 1.7; const X = (u) => V[0] + d * lerp(105, 1900, u); const T = (u) => lerp(250, -2600, u) + (i % 2) * 40 * (1 - u); const B = (u) => lerp(562, 2300, u); return <g key={i}><path d={`M${X(a)} ${T(a)}L${X(b)} ${T(b)}V${B(b)}L${X(a)} ${B(a)}Z`} fill={(d < 0 ? ['#b98468', '#94a58a', '#c79f6e', '#a47a88', '#8aa0a6'] : ['#8a6a66', '#7f8f88', '#98775a', '#7a6276', '#6f8288'])[i]} />{[0.28, 0.62].map((f) => { const u0 = lerp(a, b, f); const u1 = lerp(a, b, f + 0.2); const yy = (u, q) => lerp(T(u) * 0.35 + B(u) * 0.65, B(u), q); return <path key={f} d={`M${X(u0)} ${yy(u0, -0.5)}L${X(u1)} ${yy(u1, -0.5)}V${yy(u1, 0.15)}L${X(u0)} ${yy(u0, 0.15)}Z`} fill="#33293f" opacity={0.8} />; })}</g>; })}</g>)}
        {range(5).map((i) => { const u = 0.03 + i * 0.05; return <path key={i} d={`M${960 - lerp(105, 1900, u)} ${lerp(330, -600, u)}Q960 ${lerp(370, -300, u)} ${960 + lerp(105, 1900, u)} ${lerp(320, -650, u)}`} stroke="#2a2436" strokeWidth={2 + i} fill="none" />; })}
        <path d="M850 352Q960 372 1070 346" stroke="#eee" strokeWidth={1.6} fill="none" />{[['#d4605a', 880], ['#f0b45a', 922], ['#e8eef8', 1010]].map(([f, x]) => <path key={x} d={`M${x} 361h20l${wobble(t, x) * 2} 28h-20z`} fill={f} stroke={INK} strokeWidth={1.2} />)}
      </g></g>
  );
};

// ── Inside the dark room ─────────────────────────────────────────────────────
/** open 0..1 swings the door; children stand in the doorway, in front of the light. */
export const DarkRoom = ({t, open = 0, children}) => (
  <>
    <Layer><rect x={-600} y={-1200} width={3200} height={3400} fill="#07060f" />{range(44).map((i) => <rect key={i} x={-200 + i * 52} y={-1200} width={26} height={2140} fill="#0f0d1e" />)}{range(9).map((i) => { const r = rng(i + 5); return <circle key={i} cx={300 + r() * 1300} cy={-100 + r() * 700} r={3 + r() * 4} fill="#ffe9b0" opacity={0.8} />; })}<rect x={-600} y={940} width={3200} height={1400} fill="#0b0915" />
      <rect x={772} y={146} width={376} height={800} fill="#2a1a16" /><clipPath id="drc"><path d={`M800 172H${lerp(812, 1120, open)}V946H800Z`} /></clipPath><g clipPath="url(#drc)"><Gradient id="drl" stops={[[0, '#fff3c8'], [1, '#ffd48a']]} /><rect x={790} y={160} width={350} height={800} fill="url(#drl)" />{children}</g>
      <path d={`M1120 172L${lerp(812, 1150, open)} ${lerp(172, 116, open)}V${lerp(946, 1010, open)}L1120 946Z`} fill="#1d1218" stroke="#000" strokeWidth={4} /></Layer>
    <Layer><Glow id="drg" x={960} y={560} r={lerp(120, 760, open)} color="#ffdc96" opacity={0.2 + open * 0.45} /><path d={`M800 946H${lerp(812, 1120, open)}L${lerp(840, 1420, open)} 1700H${lerp(700, 480, open)}Z`} fill="#ffdf9e" opacity={0.3 + 0.12 * open} /><path d={`M800 172H${lerp(812, 1120, open)}L${lerp(840, 1500, open)} 1700H${lerp(700, 420, open)}Z`} fill="#ffe9b8" opacity={0.07 * open} />{open > 0.2 && range(34).map((i) => { const r = rng(i + 90); return <circle key={i} cx={680 + r() * 620 + wobble(t * 0.5, i) * 20} cy={250 + ((r() * 900 + t * (8 + r() * 12)) % 900)} r={1.4 + r() * 2.6} fill="#fff0c4" opacity={0.25 + r() * 0.4} />; })}</Layer>
  </>
);
/** A hunched person under a shawl: only the outline, never a face. */
export const Shawl = ({x, y, s = 1, t, fill = '#05040b', rim = '#e0a850'}) => <g transform={`translate(${x} ${y}) scale(${s} ${s * (1 + Math.sin(t * 1.7) * 0.006)})`}><path d="M-150 0C-168 -120 -140 -214 -84 -258C-74 -330 -30 -372 22 -366C76 -360 104 -312 96 -262C150 -214 168 -110 160 0V700H-150Z" fill={fill} /><path d="M40 -364C82 -352 104 -312 96 -262C150 -214 168 -110 160 0V700" stroke={rim} strokeWidth={6} fill="none" opacity={0.7} strokeLinecap="round" /></g>;
/** A thin old hand reaching into the light. */
export const OldHand = ({x, y, t, s = 1}) => { const q = Math.sin(t * 17) * 2.4 + Math.sin(t * 11) * 1.6; return (
  <g transform={`translate(${x} ${y + q}) rotate(${-8 + q * 0.5}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round"><path d="M-620 130C-420 60 -250 40 -120 24L-104 124C-260 160 -420 220 -600 330Z" fill="#8f8aa0" stroke="#1c1420" strokeWidth={7} /><path d="M-600 330C-420 220 -260 160 -104 124L-108 96C-280 126 -440 190 -610 270Z" fill="#5f5a72" />
    <path d="M-124 38C-60 8 -10 -4 40 -4C70 -26 150 -50 214 -50C236 -48 234 -28 214 -24L128 -6C190 -14 260 -16 296 -6C314 2 306 20 288 20L142 22C200 24 262 34 288 48C302 60 290 74 272 70L138 48C186 62 230 82 246 98C254 112 238 122 224 114C176 92 140 82 104 80C60 92 0 108 -108 114Z" fill="#c08a62" stroke="#4a2616" strokeWidth={6} /><path d="M-108 114C0 108 60 92 104 80C60 78 -10 76 -114 82Z" fill="#8f5c3c" /><path d="M-20 14Q40 20 84 12M-10 38Q50 44 96 34M40 -4Q80 4 112 0M150 -8q8 6 4 12M152 22q8 5 3 12M150 50q6 5 0 10M-70 40Q-40 48 -20 40" stroke="#5f3420" strokeWidth={3.6} fill="none" opacity={0.75} /></g>
); };

// ── Papers ───────────────────────────────────────────────────────────────────
export const Ledger = ({t, at}) => { const rows = [['বেতন', '২৫,০০০'], ['বাসা ভাড়া', '৯,০০০'], ['বাজার', '৮,০০০']]; const q = smoothstep(at + 1.25, at + 1.75, t); return (
  <g transform="translate(960 400) rotate(-3)"><rect x={-400} y={-470} width={800} height={960} rx={14} fill="#000" opacity={0.35} transform="translate(14 18)" /><rect x={-400} y={-470} width={800} height={960} rx={14} fill="#fbf3dd" />{range(12).map((i) => <path key={i} d={`M-400 ${-330 + i * 70}H400`} stroke="#a9c4d8" strokeWidth={2.5} />)}<path d="M-300 -470V490" stroke="#e08a80" strokeWidth={3} />{range(9).map((i) => <circle key={i} cx={-352} cy={-410 + i * 105} r={13} fill="#3a2a30" />)}
    <text x={20} y={-370} textAnchor="middle" fontSize={64} fill="#2a2140" {...BIG}>মাসের হিসাব</text>{rows.map(([a, b], i) => <g key={a} opacity={smoothstep(at + i * 0.22, at + 0.25 + i * 0.22, t)}><text x={-262} y={-206 + i * 105} fontSize={54} fill="#33406e" {...UI}>{a}</text><text x={360} y={-206 + i * 105} fontSize={54} textAnchor="end" fill="#33406e" {...UI}>{b}</text></g>)}<path d="M-262 70H360" stroke="#33406e" strokeWidth={5} />
    <g opacity={smoothstep(at + 0.8, at + 1.1, t)}><text x={-262} y={150} fontSize={54} fill="#b3262a" {...UI}>হিসাব নেই</text><text x={360} y={152} fontSize={70} textAnchor="end" fill="#b3262a" {...UI}>৮,০০০</text></g><path d="M130 130C140 70 400 60 402 130C404 200 130 200 140 120" pathLength={1} strokeDasharray={`${q} 2`} stroke="#d0282c" strokeWidth={9} fill="none" strokeLinecap="round" /><text x={20} y={360} textAnchor="middle" fontSize={170} fill="#d0282c" {...UI} transform={`translate(20 300) scale(${pop(t, at + 1.8)}) translate(-20 -300)`}>?</text></g>
); };
const smoothstep = (a, b, v) => { const u = clamp((v - a) / (b - a)); return u * u * (3 - 2 * u); };
export const Slip = ({t, at}) => { const rows = ['৭ নম্বর গলি', 'শেষ মাথার', 'টিনের ঘর']; return <g transform={`translate(960 ${lerp(1500, 420, pop(t, at - 0.15, 0.45))}) rotate(-4)`}><path d="M-340 -270H340L330 260L240 244L150 262L40 246L-80 262L-190 246L-332 260Z" fill="#000" opacity={0.35} transform="translate(12 16)" /><path d="M-340 -270H340L330 260L240 244L150 262L40 246L-80 262L-190 246L-332 260Z" fill="#fdf6e2" /><path d="M-340 -270H340V-196H-340Z" fill="#c8504a" /><text y={-216} textAnchor="middle" fontSize={46} fill="#fff" {...UI}>ঠিকানা</text>{rows.map((r, i) => <g key={r}><clipPath id={`sl${i}`}><rect x={-300} y={-190 + i * 130} width={600 * smoothstep(at + 0.2 + i * 0.35, at + 0.55 + i * 0.35, t)} height={130} /></clipPath><text clipPath={`url(#sl${i})`} y={-92 + i * 124} textAnchor="middle" fontSize={88} fill="#26346a" {...BIG}>{r}</text></g>)}</g>; };
export {bn, Rain, Splashes, smoothstep};
