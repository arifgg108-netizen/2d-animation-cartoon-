// Sets and props of part 2. Stage units; the actors' floor line is y = 985 and the bed's top is y = 792.
import React from 'react';
import {AbsoluteFill, staticFile} from 'remotion';
import {Glow, Gradient, Rain, Skyline, Splashes} from '../../backgrounds/parts.jsx';
import {Layer} from '../../engine/Camera.jsx';
import {clamp, easeInOut, lerp, range, rng, smooth, wobble} from '../../engine/math.js';
import {pop, Tiffin} from '../s2ep01/sets.jsx';

const INK = '#241a38';
export const T = {fontFamily: 'Noto Serif Bengali', fontWeight: 800};

// ── The film look ────────────────────────────────────────────────────────────
/** Fine grain over the whole picture, moving every other frame. */
export const Grain = ({t}) => { const r = rng(Math.floor(t * 15) + 3); return <AbsoluteFill style={{backgroundImage: `url(${staticFile('s2ep02/grain.png')})`, backgroundPosition: `${Math.floor(r() * 360)}px ${Math.floor(r() * 360)}px`, mixBlendMode: 'overlay', opacity: 0.11}} />; };
/** Slanting light through air, with dust in it. */
export const Shaft = ({t, id, x = 500, y = -260, len = 1500, w = 330, rot = -32, color = '#ffe3a6', o = 0.3, dust = 40}) => (
  <g><g transform={`translate(${x} ${y}) rotate(${rot})`} style={{mixBlendMode: 'screen'}}><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={color} stopOpacity={o} /><stop offset="1" stopColor={color} stopOpacity={0} /></linearGradient>{[[0, 1], [0.12, 0.34], [0.58, 0.26]].map(([a, b], i) => <path key={i} d={`M${w * a} 0H${w * (a + b)}L${w * (a + b) * 1.75 + wobble(t * 0.4, i) * 14} ${len}H${w * a * 1.4 - 60}Z`} fill={`url(#${id})`} opacity={i ? 0.6 : 0.85} />)}</g>
    {range(dust).map((i) => { const r = rng(i + 31); const u = (r() + t * (0.012 + r() * 0.02)) % 1; return <circle key={i} cx={430 + r() * 1080 + wobble(t * 0.35, i) * 40} cy={-150 + u * 1150} r={1.2 + r() * 2.6} fill={color} opacity={Math.sin(u * Math.PI) * (0.25 + r() * 0.5)} />; })}</g>
);
/** Out-of-focus things close to the lens. */
export const Near = ({t, kind = 'curtain', color = '#1a1026', side = -1, o = 0.92}) => {
  const w = wobble(t * 0.5, 8) * 12;
  return (
    <AbsoluteFill style={{filter: 'blur(16px)', opacity: o}}><svg viewBox="0 0 1080 1920" width={1080} height={1920}><g transform={side > 0 ? 'translate(1080 0) scale(-1 1)' : undefined}>
      {kind === 'curtain' && <path d={`M-60 -40H${170 + w}C${110 + w} 500 ${60 + w} 900 ${120 + w} 1400S${40 + w} 1800 ${90 + w} 1980H-60Z`} fill={color} />}
      {kind === 'frame' && <path d={`M-60 -40H${105 + w * 0.3}V1980H-60Z`} fill={color} />}
      {kind === 'leaves' && range(7).map((i) => <path key={i} transform={`translate(-30 ${1960}) rotate(${8 + i * 11 + wobble(t * 0.7, i) * 2.5})`} d={`M0 0C-60 -200 -40 -${420 + (i % 3) * 90} 10 -${560 + (i % 3) * 110}C60 -${400 + (i % 3) * 90} 70 -200 0 0Z`} fill={color} />)}
      {kind === 'pot' && <path d="M-80 1980C-90 1700 -20 1560 60 1530L50 1470H190L180 1530C280 1570 330 1720 300 1980Z" fill={color} />}
    </g></svg></AbsoluteFill>
  );
};

// ── Inside the tin house ─────────────────────────────────────────────────────
const ROOM = {
  day: {tin: ['#6d8288', '#4e6272'], tinD: '#3f5162', floor: ['#8a6c54', '#4a3634'], wood: '#7d5236', woodD: '#55341f', sky: ['#aee0f2', '#fff3cf'], quilt: '#b5525a', quiltD: '#86363f', trim: '#f0cf8a', key: '#ffe2a4'},
  night: {tin: ['#43324a', '#5a3c42'], tinD: '#33253c', floor: ['#5c3a34', '#2b1a24'], wood: '#83502f', woodD: '#55301e', sky: ['#0f1740', '#2d3a78'], quilt: '#b5525a', quiltD: '#7d323c', trim: '#f0b95e', key: '#ffb75a'},
};
export const TinRoom = ({t, mode = 'day', open = 1, pillow = true, items}) => {
  const c = ROOM[mode]; const day = mode === 'day'; const f = 1 + wobble(t * 3.1, 3) * 0.06; const id = `tr${mode}`;
  return (
    <>
      <Layer depth={0.88}>
        <Gradient id={`${id}w`} stops={[[0, c.tin[1]], [0.55, c.tin[0]], [1, c.tin[1]]]} /><rect x={-300} y={-900} width={2600} height={1850} fill={`url(#${id}w)`} />
        {range(66).map((i) => <g key={i}><rect x={-300 + i * 40} y={-900} width={17} height={1850} fill={c.tinD} opacity={0.6} /><rect x={-300 + i * 40 + 24} y={-900} width={4} height={1850} fill="#fff" opacity={0.05} /></g>)}
        <path d="M-300 -210H2300V-168H-300ZM-300 360H2300V390H-300Z" fill={c.woodD} /><path d="M-300 -210H2300V-200H-300ZM-300 360H2300V367H-300Z" fill={c.wood} />{[430, 1480].map((x) => <g key={x}><rect x={x} y={-900} width={44} height={1850} fill={c.woodD} /><rect x={x} y={-900} width={14} height={1850} fill={c.wood} /></g>)}
        {/* barred window */}
        <g transform="translate(985 110)"><Gradient id={`${id}s`} stops={[[0, c.sky[0]], [1, c.sky[1]]]} /><rect x={-128} y={-150} width={256} height={290} fill={`url(#${id}s)`} />{!day && <g><circle cx={50} cy={-78} r={27} fill="#fdf3d0" />{range(12).map((i) => { const r = rng(i + 5); return <circle key={i} cx={-120 + r() * 240} cy={-140 + r() * 200} r={1.7} fill="#fff" opacity={0.8} />; })}</g>}<path d={`M-128 140V${day ? 70 : 90}Q-90 50 -56 84Q-10 40 34 82Q80 48 128 88V140Z`} fill={day ? '#7fae72' : '#121a3e'} />{range(5).map((i) => <path key={i} d={`M${-86 + i * 43} -150V140`} stroke={c.woodD} strokeWidth={8} />)}<rect x={-134} y={-156} width={268} height={302} fill="none" stroke={c.wood} strokeWidth={15} /><path d="M-154 146H154V164H-154Z" fill={c.wood} /></g>
        {/* shelf */}
        <g transform="translate(1330 170)"><path d="M-130 0H120V16H-130Z" fill={c.wood} /><path d="M-110 16V50M100 16V50" stroke={c.woodD} strokeWidth={9} /><g transform="translate(-78 0)"><ellipse cy={-6} rx={36} ry={8} fill="#59626f" /><path d="M-34 -52H34L28 -4H-28Z" fill={day ? '#aeb8c2' : '#b89a84'} /><path d="M8 -52H34L28 -4H10Z" fill="#6d7886" /><ellipse cy={-52} rx={34} ry={8} fill="#dfe5ea" /></g><path d="M2 0C-10 -40 6 -58 20 -60L18 -76H42L40 -60C56 -56 68 -36 56 0Z" fill="#a8552f" /><path d="M36 -60C54 -54 66 -36 56 0H40C50 -24 48 -44 36 -60Z" fill="#74361e" /><path d="M78 -44H106L102 0H82Z" fill="#c9d3dc" /></g>
        <g transform="translate(610 120)"><rect x={-52} y={-70} width={104} height={136} fill="#f4e6c6" stroke={INK} strokeWidth={2.5} /><rect x={-52} y={-70} width={104} height={38} fill="#b3262a" />{range(20).map((i) => <rect key={i} x={-42 + (i % 5) * 18} y={-22 + Math.floor(i / 5) * 20} width={11} height={11} fill="#6b5a58" opacity={0.5} />)}</g>
      </Layer>
      <Layer>
        <Gradient id={`${id}f`} stops={[[0, c.floor[0]], [1, c.floor[1]]]} /><rect x={-300} y={930} width={2600} height={1400} fill={`url(#${id}f)`} /><path d="M-300 930H2300V944H-300Z" fill="#1b1220" opacity={0.55} />{range(26).map((i) => { const r = rng(i + 12); return <ellipse key={i} cx={300 + r() * 1400} cy={975 + r() * 500} rx={20 + r() * 50} ry={3 + r() * 4} fill="#1b1220" opacity={0.2} />; })}
        {day && <path d={`M300 948H${lerp(330, 720, open)}L${lerp(340, 1180, open)} 1500H200Z`} fill={c.key} opacity={0.32 * open} />}
        {/* the wooden bed */}
        <ellipse cx={985} cy={1000} rx={470} ry={24} fill="#0d0816" opacity={0.45} />
        {[590, 1370].map((x) => <g key={x}><path d={`M${x - 17} 800H${x + 17}L${x + 13} 1000H${x - 13}Z`} fill={c.woodD} stroke={INK} strokeWidth={3} /><path d={`M${x - 13} 850V990`} stroke={c.wood} strokeWidth={8} /></g>)}
        <path d="M560 772H1405V806H560Z" fill={c.quilt} stroke={INK} strokeWidth={2.5} /><path d="M556 804H1410V842H556Z" fill={c.wood} stroke={INK} strokeWidth={3} /><path d="M556 830H1410V842H556Z" fill={c.woodD} />
        <path d={`M566 780H1400V${824}${range(22).map((i) => `L${1381 - i * 38} ${i % 2 ? 826 : 846}`).join('')}V780Z`} fill={c.quilt} stroke={INK} strokeWidth={2} />{range(21).map((i) => <g key={i} transform={`translate(${590 + i * 39} 803)`}><path d="M0 -10L10 0L0 10L-10 0Z" fill={i % 2 ? c.trim : '#4f8f8a'} /></g>)}<path d="M566 784H1400" stroke={c.trim} strokeWidth={3} strokeDasharray="9 7" />
        {pillow && <g transform="translate(1345 766)"><path d="M-84 -34C-60 -56 40 -56 66 -40C80 -20 76 4 66 14C20 26 -50 24 -80 12C-92 0 -94 -20 -84 -34Z" fill="#e9e2f0" stroke={INK} strokeWidth={2.8} /><path d="M-86 2C-40 14 30 14 74 0C74 8 70 12 66 14C20 26 -50 24 -80 12Z" fill="#b8adc8" /><path d="M-60 -30Q-30 -22 0 -32" stroke={INK} strokeWidth={2} opacity={0.4} fill="none" /></g>}
        {items}
      </Layer>
      {day ? <Layer depth={0.95}><Glow id={`${id}g`} x={420} y={500} r={900} color={c.key} opacity={0.5 * open} /><Shaft t={t} id={`${id}sh`} x={360} y={-240} rot={-34} o={0.42 * open} color={c.key} /></Layer>
        : <Layer depth={0.95}><path d="M905 -168V60" stroke="#1a1020" strokeWidth={5} /><g transform="translate(905 80)"><path d="M-24 -22H24L30 44H-30Z" fill="#ffe7a6" stroke="#1a1020" strokeWidth={4} /><path d="M-30 44H30V58H-30ZM-18 -36H18L24 -22H-24Z" fill="#6b3a22" stroke="#1a1020" strokeWidth={3} /><path d={`M0 ${36}C-12 22 -8 6 ${wobble(t * 4, 2) * 3} ${-10 * f}C8 6 12 22 0 36Z`} fill="#ff9a2e" /></g><Glow id={`${id}g`} x={905} y={110} r={1000 * f} color={c.key} opacity={0.62} /><Glow id={`${id}g2`} x={905} y={100} r={220} color="#fff2c4" opacity={0.75 * f} /></Layer>}
    </>
  );
};

// ── The uncle's house in the village ─────────────────────────────────────────
export const Village = ({t, shut = 0, inside}) => (
  <>
    <Layer depth={0.15}><Gradient id="vgk" stops={[[0, '#2a2560'], [0.45, '#8a4a78'], [0.72, '#f08a5a'], [1, '#ffd08a']]} /><rect x={-600} y={-1000} width={3200} height={2100} fill="url(#vgk)" /><Glow id="vgs" x={1220} y={560} r={520} color="#ffdf9a" opacity={0.85} /><circle cx={1220} cy={560} r={74} fill="#fff0c0" />{range(5).map((i) => <path key={i} d={`M${400 + i * 260 + t * 6} ${30 + (i % 3) * 90}q70 -26 150 0t150 6q-150 26 -300 -6z`} fill="#ffb98a" opacity={0.4} />)}</Layer>
    <Layer depth={0.5}>{[[520, 1.1], [660, 0.86], [1480, 1.2], [1620, 0.9]].map(([x, s], k) => <g key={x} transform={`translate(${x} 900) scale(${s})`}><path d="M-9 0C0 -200 -16 -380 6 -560L18 -560C4 -380 20 -200 13 0Z" fill="#2c1a3c" />{range(9).map((i) => <path key={i} transform={`translate(12 -560) rotate(${-120 + i * 30 + wobble(t * 0.8, i + k) * 4})`} d="M0 0Q80 -44 170 24Q84 0 0 8Z" fill="#2c1a3c" />)}</g>)}<path d="M-200 860Q300 790 900 850T2200 830V1100H-200Z" fill="#4a2a4c" /></Layer>
    <Layer><path d="M700 960V380H1420V960Z" fill="#b5744e" /><path d="M700 960V380H860C820 560 830 780 800 960Z" fill="#8a5038" /><path d="M700 880H1420V960H700Z" fill="#7a4430" />{range(9).map((i) => <path key={i} d={`M${730 + i * 78} ${450 + (i % 3) * 110}q30 -10 52 6`} stroke="#8a5038" strokeWidth={5} fill="none" />)}<path d="M620 410L820 150H1300L1500 410Q1060 370 620 410Z" fill="#c99a4e" stroke={INK} strokeWidth={4} />{range(34).map((i) => <path key={i} d={`M${835 + i * 14} 156L${640 + i * 25.5} 402`} stroke="#8a642e" strokeWidth={4} opacity={0.6} />)}
      <g transform="translate(1190 960)"><rect x={-116} y={-470} width={232} height={470} fill="#4a2a1c" stroke={INK} strokeWidth={4} /><Gradient id="vgd" stops={[[0, '#ffdf96'], [1, '#e8953e']]} /><clipPath id="vgc"><rect x={-98} y={-452} width={196} height={452} /></clipPath><rect x={-98} y={-452} width={196} height={452} fill="url(#vgd)" /><g clipPath="url(#vgc)">{inside}</g><path d={`M98 -452L${lerp(80, -98, shut)} ${lerp(-476, -452, shut)}V${lerp(24, 0, shut)}L98 0Z`} fill="#7c4a2e" stroke={INK} strokeWidth={4} />{shut > 0.9 && <path d="M0 -452V0M-98 -300H98M-98 -150H98" stroke="#4a2a1c" strokeWidth={4} />}</g><Glow id="vgl" x={1190} y={740} r={420} color="#ffc266" opacity={0.6 * (1 - shut)} />
      <rect x={-600} y={955} width={3200} height={1300} fill="#5f3a44" /><path d="M-600 955H2600V972H-600Z" fill="#452836" /><path d={`M1092 972H1288L${1380} 1500H820Z`} fill="#ffcf7a" opacity={0.28 * (1 - shut)} />{range(26).map((i) => { const r = rng(i + 60); const x = 380 + r() * 1200; const y = 1000 + r() * 420; return <path key={i} d={`M${x} ${y}q-6 -24 -14 -30M${x} ${y}q2 -28 4 -36M${x} ${y}q8 -20 16 -26`} stroke="#7a5a48" strokeWidth={4} fill="none" strokeLinecap="round" />; })}
    </Layer>
  </>
);

// ── The accident ─────────────────────────────────────────────────────────────
const Wheel = ({x, y, spin = 0}) => <g transform={`translate(${x} ${y})`}><circle r={92} fill="none" stroke="#0d0f18" strokeWidth={30} /><circle r={74} fill="none" stroke="#b9c2cf" strokeWidth={7} /><g transform={`rotate(${spin})`}>{range(6).map((i) => <path key={i} d="M0 0V-72" stroke="#8f99aa" strokeWidth={7} transform={`rotate(${i * 60})`} />)}</g><circle r={19} fill="#5a6374" stroke="#0d0f18" strokeWidth={4} /></g>;
export const Bike = ({x, y, s = 1, r = 0, spin, whole}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><Wheel x={-240} y={0} spin={spin} /><Wheel x={245} y={0} /><path d="M-240 0L-120 -20L-60 -110" stroke="#3a4256" strokeWidth={17} fill="none" /><path d="M245 0L168 -190" stroke="#aab4c4" strokeWidth={17} strokeLinecap="round" />
    <path d="M-104 -96L60 -100L112 -20L20 34H-84Z" fill="#4a5266" stroke="#0d0f18" strokeWidth={5} /><circle cx={-8} cy={-22} r={44} fill="#727d92" stroke="#0d0f18" strokeWidth={5} /><path d="M-30 -48H16M-36 -30H22M-36 -12H22" stroke="#4a5266" strokeWidth={6} /><path d="M-20 34C-120 50 -220 40 -330 24" stroke="#c7cfdb" strokeWidth={17} fill="none" strokeLinecap="round" />
    <path d="M-10 -190C40 -222 130 -216 176 -170L150 -120C90 -92 30 -96 -14 -112Z" fill="#c02a33" stroke="#0d0f18" strokeWidth={5} /><path d="M10 -190C50 -208 110 -204 150 -174" stroke="#ff8a80" strokeWidth={9} fill="none" strokeLinecap="round" /><path d="M-14 -112C30 -96 90 -92 150 -120L156 -136C90 -112 30 -114 -12 -132Z" fill="#7d1620" /><path d="M-236 -150C-160 -170 -70 -166 -8 -146L-14 -106C-80 -116 -150 -112 -210 -106Z" fill="#1d212e" stroke="#0d0f18" strokeWidth={5} /><path d="M-300 -96C-250 -140 -190 -112 -170 -90" stroke="#c02a33" strokeWidth={20} fill="none" strokeLinecap="round" />
    <path d="M168 -190L196 -150M168 -190L122 -232M122 -232L92 -226" stroke="#0d0f18" strokeWidth={13} strokeLinecap="round" /><circle cx={204} cy={-152} r={33} fill="#e8edf4" stroke="#0d0f18" strokeWidth={6} />{!whole && <path d="M196 -176L206 -150L192 -138L212 -126" stroke="#5a6374" strokeWidth={4} fill="none" />}</g>
);
/** The road that night. `still`: the frozen, printed version. */
export const Crash = ({t, still}) => { const b = still ? 0 : Math.sin(t * 8); return (
  <g><Gradient id={`cr${still ? 1 : 0}`} stops={[[0, '#0a0e2a'], [0.42, '#28315f'], [0.5, '#3a3f66'], [1, '#0b0d1e']]} /><rect x={-200} y={-900} width={2400} height={2900} fill={`url(#cr${still ? 1 : 0})`} /><Skyline from={200} to={1720} y={420} seed={33} h={420} fill="#121840" lit="#ffcf7a" density={0.22} />
    <path d="M200 420H1720V2000H200Z" fill="#262b45" /><path d="M200 420H1720V436H200Z" fill="#4a5278" />{range(5).map((i) => <path key={i} d={`M${950 - i * 26} ${470 + i * i * 52}h${26 + i * 16}l${-10 - i * 4} ${40 + i * 26}h${-28 - i * 18}z`} fill="#e9d9a0" opacity={0.5} />)}
    {!still && <><Glow id="crr" x={560} y={360} r={640} color="#ff3040" opacity={0.25 + 0.4 * Math.max(0, b)} /><Glow id="crb" x={1370} y={360} r={640} color="#3b7bff" opacity={0.25 + 0.4 * Math.max(0, -b)} /></>}
    <g transform="translate(560 430)"><path d="M-6 0V-400" stroke="#0d1128" strokeWidth={14} /><path d="M-6 -396H90" stroke="#0d1128" strokeWidth={10} /><ellipse cx={92} cy={-388} rx={26} ry={9} fill="#fff0b8" /></g><path d="M640 50L560 900H980Z" fill="#ffe7a0" opacity={0.1} />
    <ellipse cx={960} cy={835} rx={470} ry={70} fill="#05060f" opacity={0.6} /><g transform="translate(975 785) rotate(-13) scale(1.08 .6) skewX(-30)"><g opacity={0.5} transform="translate(-14 34)" style={{filter: 'brightness(.1)'}}><Bike x={0} y={0} /></g><Bike x={0} y={0} spin={still ? 20 : 20 + 260 * (1 - Math.exp(-(t - 88.2) * 0.7))} /></g>
    <g transform="translate(700 1035) rotate(-24)"><path d="M-62 26C-74 -40 -30 -74 14 -70C58 -66 78 -26 70 22Z" fill="#e9edf5" stroke="#0d0f18" strokeWidth={5} /><path d="M10 -28H74C78 -8 74 10 70 22H8Z" fill="#1c2236" /><path d="M-40 -34L-14 -52" stroke="#c02a33" strokeWidth={9} strokeLinecap="round" /></g>
    {range(18).map((i) => { const r = rng(i + 7); return <path key={i} transform={`translate(${620 + r() * 760} ${850 + r() * 200}) rotate(${r() * 360})`} d="M0 -9L9 5L-7 7Z" fill="#cfe4ff" opacity={0.75} />; })}
    <g transform="translate(1330 960)"><path d="M-40 60H40L10 -60H-10Z" fill="#f26a2e" stroke="#0d0f18" strokeWidth={4} /><path d="M-25 14H25L18 -14H-18Z" fill="#fff" /></g></g>
); };

// ── Paper things ─────────────────────────────────────────────────────────────
const lines = (x, y, w, n, seed, c = '#3b3640') => { const r = rng(seed); return range(n).map((i) => <path key={i} d={`M${x} ${y + i * 17}H${x + w * (i === n - 1 ? 0.55 : 0.92 + r() * 0.08)}`} stroke={c} strokeWidth={4.6} opacity={0.42} />); };
export const NewsPage = ({k = 1}) => ( // k: 0 folded → 1 open
  <g><rect x={-400} y={-560} width={800} height={1120} fill="#000" opacity={0.4} transform="translate(16 22)" clipPath={undefined} style={{display: k < 1 ? 'none' : undefined}} />
    <g><rect x={-400} y={-560} width={800} height={560} fill="#ece2cb" /><text y={-470} textAnchor="middle" fontSize={84} fill="#231d28" {...T}>প্রভাতী বার্তা</text><path d="M-370 -440H370M-370 -396H370" stroke="#231d28" strokeWidth={3} /><text x={-366} y={-408} fontSize={25} fill="#4a4048" {...T}>প্রথম পাতা</text><text x={366} y={-408} textAnchor="end" fontSize={25} fill="#4a4048" {...T}>মূল্য ৫ টাকা</text><text y={-322} textAnchor="middle" fontSize={62} fill="#1b151f" {...T}>মাঝরাতে সড়ক দুর্ঘটনা</text>
      <svg x={-370} y={-290} width={740} height={290} viewBox="430 380 1060 415" preserveAspectRatio="xMidYMid slice"><g style={{filter: 'grayscale(1) contrast(1.15) brightness(1.5) sepia(.25)'}}><Crash t={90} still /></g></svg></g>
    <g transform={`scale(1 ${Math.max(0.001, k)})`}><rect y={0} x={-400} width={800} height={560} fill="#ece2cb" /><svg x={-370} y={0} width={740} height={226} viewBox="430 795 1060 324" preserveAspectRatio="xMidYMid slice"><g style={{filter: 'grayscale(1) contrast(1.15) brightness(1.5) sepia(.25)'}}><Crash t={90} still /></g></svg>{lines(-370, 262, 226, 16, 3)}{lines(-113, 262, 226, 16, 4)}{lines(144, 262, 226, 16, 5)}<rect x={-400} width={800} height={560} fill="#1b1220" opacity={(1 - k) * 0.6} /></g>
    <path d="M-400 0H400" stroke="#8a7c66" strokeWidth={3} opacity={0.6} /><path d="M0 -560V560" stroke="#8a7c66" strokeWidth={2} opacity={0.35} /></g>
);
/** The paper as it comes from under the pillow: folded twice. */
export const Folded = () => <g><path d="M-250 -110H250V104H-250Z" fill="#000" opacity={0.35} transform="translate(8 12)" /><path d="M-250 -110H250V104H-250Z" fill="#d9cdb2" stroke={INK} strokeWidth={4} /><path d="M-250 -110H250V-90H-250ZM-250 86H250V104H-250Z" fill="#b8a98a" /><text x={-220} y={-24} fontSize={58} fill="#231d28" {...T}>প্রভাতী বার্তা</text><path d="M-220 0H220" stroke="#231d28" strokeWidth={3} />{lines(-220, 22, 200, 4, 7)}{lines(16, 22, 200, 4, 8)}</g>;
export const Calendar = ({title, children}) => <g><rect x={-330} y={-390} width={660} height={800} rx={16} fill="#000" opacity={0.4} transform="translate(14 20)" /><rect x={-330} y={-390} width={660} height={800} rx={16} fill="#fbf4e2" stroke={INK} strokeWidth={5} /><path d="M-330 -374Q-330 -390 -314 -390H314Q330 -390 330 -374V-226H-330Z" fill="#b3262a" />{[-190, 190].map((x) => <g key={x}><circle cx={x} cy={-374} r={13} fill="#5a1216" /><path d={`M${x} -376V-430`} stroke="#c9cfd8" strokeWidth={13} strokeLinecap="round" /></g>)}<text y={-276} textAnchor="middle" fontSize={78} fill="#fff" {...T}>{title}</text>{children}</g>;
const bn = (n) => String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);
export {bn, clamp, easeInOut, Glow, Gradient, INK, lerp, pop, Rain, range, smooth, Splashes, Tiffin, wobble};
