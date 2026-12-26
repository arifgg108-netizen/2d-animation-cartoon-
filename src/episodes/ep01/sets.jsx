// Sets for episode 1: Saudi date farm, village house (outside / inside), and symbolic spaces.
import React from 'react';
import {Bokeh, Glow, Gradient, Plant} from '../../backgrounds/parts.jsx';
import {Layer} from '../../engine/Camera.jsx';
import {lerp, range, rng, wobble} from '../../engine/math.js';

/** Flat colour above / below the painted area: only tall formats see it. */
const Beyond = ({top, bottom}) => <>{top && <path d="M-900 -2600H2900V-498H-900Z" fill={top} />}{bottom && <path d="M-900 1698H2900V3600H-900Z" fill={bottom} />}</>;

const Stars = ({t, n = 70, seed = 11, h = 520}) => range(n).map((i) => { const r = rng(i + seed); return <circle key={i} cx={-300 + r() * 2500} cy={-150 + r() * h} r={1 + r() * 1.7} fill="#fff" opacity={0.4 + 0.35 * Math.sin(t * (1 + r() * 2) + i)} />; });

/** Date palm; `dates` adds hanging bunches. */
export const DatePalm = ({x, y, h, t, s = 1, seed = 1, dates = true, dark = '#4d6b32', light = '#7f9a45', trunk = '#8a6443', trunkDark = '#654628'}) => {
  const sway = wobble(t * 0.7, seed) * 5;
  const frond = (deg, L, c, k) => {
    const g = ((deg + wobble(t * 1.1 + k, seed + k) * 2) * Math.PI) / 180;
    const [ex, ey] = [Math.cos(g) * L, Math.sin(g) * L * 0.75 + L * 0.42];
    const [cx, cy] = [Math.cos(g) * L * 0.55, Math.sin(g) * L - L * 0.06];
    const q = (u) => [2 * (1 - u) * u * cx + u * u * ex, 2 * (1 - u) * u * cy + u * u * ey];
    const spikes = range(15).map((i) => { const u = 0.1 + i / 16; const [px, py] = q(u); const l = Math.sin(Math.PI * (u * 0.82 + 0.12)) * L * 0.27; const dir = Math.sign(ex) || 1; return `M${px} ${py}l${dir * l * 0.55} ${l * 0.85}M${px} ${py}l${dir * l * 0.8} ${-l * 0.35}`; }).join('');
    return <g key={k} stroke={c} fill="none" strokeLinecap="round"><path d={spikes} strokeWidth={6} /><path d={`M0 0Q${cx} ${cy} ${ex} ${ey}`} strokeWidth={7} /></g>;
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M-26 0L${sway - 19} ${-h}H${sway + 19}L28 0Z`} fill={trunk} /><path d={`M8 0L${sway + 6} ${-h}H${sway + 19}L28 0Z`} fill={trunkDark} />
      {range(Math.floor(h / 30)).map((i) => <path key={i} d={`M${-24 + i * 0.3 + (sway * i * 30) / h} ${-i * 30 - 8}l12 -12l12 12l12 -12l12 12`} stroke={trunkDark} strokeWidth={4} fill="none" />)}
      <g transform={`translate(${sway} ${-h})`}>
        {[-172, -145, -112, -78, -45, -12].map((a, k) => frond(a, 215, dark, k))}
        {dates && [-44, -14, 20, 48].map((dx, i) => <g key={dx} transform={`rotate(${wobble(t, i) * 2})`}><path d={`M0 0Q${dx} 8 ${dx * 1.2} 44`} stroke="#d99a2b" strokeWidth={6} fill="none" />{range(16).map((k) => <ellipse key={k} cx={dx * 1.2 + ((k * 37) % 30) - 15} cy={48 + ((k * 23) % 56)} rx={6.5} ry={9} fill={k % 3 ? '#7a3417' : '#a9531f'} />)}</g>)}
        {[-158, -128, -95, -62, -28].map((a, k) => frond(a, 195, light, k + 7))}
      </g>
    </g>
  );
};

const FARM = {
  day: {sky: [[0, '#5fb4df'], [0.45, '#bfe0de'], [0.72, '#ffe5ab']], sand: [[0, '#efc987'], [1, '#c48d4c']], far: '#e3bf8b', mid: '#d6aa6d', sun: [1330, 170, 74, '#fffbe6', '#fff0a8']},
  dusk: {sky: [[0, '#4c4580'], [0.4, '#c0607a'], [0.62, '#f79a5c'], [0.74, '#ffd38a']], sand: [[0, '#c98a5c'], [1, '#6e4240']], far: '#a8607a', mid: '#8d4f62', sun: [560, 560, 98, '#fff0bd', '#ffc05c']},
};
export const Farm = ({t, mode = 'day'}) => {
  const c = FARM[mode];
  const [sx, sy, sr, core, glow] = c.sun;
  const id = `fm-${mode}`;
  const dusk = mode === 'dusk';
  const palm = dusk ? {dark: '#2f3a34', light: '#4d5a3c', trunk: '#5a3d38', trunkDark: '#3c2829'} : {};
  return (
    <>
      <Layer depth={0}><Beyond top={c.sky[0][1]} /><Gradient id={`${id}s`} stops={c.sky} /><path d="M-700 -500H2700V1700H-700Z" fill={`url(#${id}s)`} /><Glow id={`${id}g`} x={sx} y={sy} r={sr * 6.5} color={glow} opacity={0.95} /><circle cx={sx} cy={sy} r={sr} fill={core} /></Layer>
      <Layer depth={0.14}><path d="M-800 690C-300 590 100 640 500 670C900 600 1300 610 1700 668C2000 620 2400 600 2800 660V1500H-800Z" fill={c.far} /></Layer>
      <Layer depth={0.3}><path d="M-800 740C-200 690 300 730 900 706C1500 690 2000 740 2800 704V1500H-800Z" fill={c.mid} />{range(12).map((i) => <DatePalm key={i} x={-400 + i * 235} y={736 + (i % 3) * 7} h={230} s={0.52 + (i % 3) * 0.06} t={t} seed={i} dates={false} {...palm} />)}</Layer>
      <Layer depth={0.62}><Gradient id={`${id}d`} stops={c.sand} /><path d="M-900 800C0 770 1200 806 2900 778V1600H-900Z" fill={`url(#${id}d)`} />{[-330, 90, 520, 980, 1420, 1850, 2270].map((x, i) => <DatePalm key={x} x={x} y={826 + (i % 2) * 14} h={430} s={0.86} t={t} seed={i + 20} {...palm} />)}</Layer>
      <Layer depth={1}><Beyond bottom={c.sand[1][1]} /><path d="M-900 884C0 860 1200 890 2900 868V1700H-900Z" fill={`url(#${id}d)`} />{range(46).map((i) => { const r = rng(i + 5); return <path key={i} d={`M${-700 + r() * 3300} ${910 + r() * 210}q${20 + r() * 40} -8 ${50 + r() * 80} 0`} stroke={dusk ? '#5a3638' : '#b07a3c'} strokeWidth={3} fill="none" opacity={0.45} />; })}
        <DatePalm x={250} y={940} h={560} t={t} seed={31} {...palm} />
        {[1420, 1530, 1475].map((x, i) => <Crate key={x} x={x} y={i === 2 ? 884 : 958} />)}</Layer>
      {/* Heat shimmer: drifting dust */}
      {!dusk && <Layer depth={1.2}>{range(26).map((i) => { const r = rng(i + 300); const x = ((r() * 2600 + t * (30 + r() * 60)) % 2600) - 300; return <circle key={i} cx={x} cy={500 + r() * 520 + Math.sin(t + i) * 14} r={2 + r() * 3} fill="#fff1c9" opacity={0.5} />; })}</Layer>}
    </>
  );
};

export const Crate = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {range(18).map((i) => <ellipse key={i} cx={-42 + ((i * 29) % 86)} cy={-66 - ((i * 13) % 17)} rx={10} ry={7} fill={i % 3 ? '#6d2f16' : '#9a4a1e'} stroke="#3d190b" strokeWidth={1.5} />)}
    <path d="M-56 -62H56L50 0H-50Z" fill="#b98549" stroke="#4a2f1b" strokeWidth={4} strokeLinejoin="round" /><path d="M-54 -42H54M-52 -21H52M-20 -62V0M20 -62V0" stroke="#7d5429" strokeWidth={4} />
  </g>
);

/** Village house from outside. open: how far the door stands open (0..1). */
export const House = ({t, mode = 'dusk', open = 0}) => {
  const night = mode === 'night';
  const warm = mode === 'memory';
  const sky = night ? [[0, '#070d24'], [0.6, '#1d2850'], [1, '#3b3f6b']] : warm ? [[0, '#8fcbe4'], [0.5, '#ffe9bd'], [0.8, '#ffd08a']] : [[0, '#3b3f78'], [0.38, '#a35c86'], [0.6, '#f0905f'], [0.75, '#ffcf86']];
  const id = `h-${mode}`;
  const tree = night ? '#0f1c26' : warm ? '#6da35a' : '#4a3d58';
  const leaf = night ? ['#17332f', '#10262a'] : warm ? ['#5aa24f', '#3f8443'] : ['#3f5a45', '#2e4438'];
  return (
    <>
      <Layer depth={0}><Beyond top={sky[0][1]} /><Gradient id={`${id}s`} stops={sky} /><path d="M-700 -500H2700V1700H-700Z" fill={`url(#${id}s)`} />{night ? <><Stars t={t} /><Glow id={`${id}m`} x={420} y={190} r={330} color="#dfe6ff" opacity={0.6} /><circle cx={420} cy={190} r={56} fill="#f4f1e4" /></> : <Glow id={`${id}m`} x={420} y={600} r={620} color="#ffd98a" opacity={0.9} />}
        {[[300, 260, 1.3], [900, 160, 1], [1500, 300, 1.2]].map(([x, y, s], i) => <path key={i} transform={`translate(${x + t * 6} ${y}) scale(${s})`} d="M-190 16C-140 -14 -90 0 -60 -16C-10 -40 50 -18 80 -12C130 -20 170 0 200 14C120 24 -90 28 -190 16Z" fill={night ? '#3f4a78' : '#fff0e0'} opacity={0.4} />)}</Layer>
      <Layer depth={0.25}>{range(20).map((i) => { const r = rng(i + 61); const x = -500 + i * 160; const h = 90 + r() * 120; return <ellipse key={i} cx={x} cy={760 - h * 0.3} rx={110 + r() * 50} ry={h} fill={tree} opacity={0.75} />; })}{range(6).map((i) => <DatePalm key={i} x={-300 + i * 460} y={760} h={360} s={0.6} t={t} seed={i + 40} dates={false} dark={tree} light={tree} trunk={tree} trunkDark={tree} />)}</Layer>
      <Layer depth={0.55}><path d="M-900 770C0 750 1000 780 2900 760V1600H-900Z" fill={night ? '#152a2c' : warm ? '#8fbf5a' : '#5f6a45'} /><ellipse cx={330} cy={812} rx={360} ry={26} fill={night ? '#33487e' : '#f2b183'} opacity={0.8} />{range(7).map((i) => <path key={i} d={`M${110 + i * 60 + Math.sin(t + i) * 8} ${802 + (i % 3) * 9}h50`} stroke="#fff" strokeWidth={2.5} opacity={0.4} />)}</Layer>
      <Layer depth={1}>
        <Beyond bottom={night ? '#101c24' : warm ? '#8a7440' : '#4f3a35'} /><Gradient id={`${id}g`} stops={night ? [[0, '#2c3b45'], [1, '#101c24']] : warm ? [[0, '#c9ad72'], [1, '#8a7440']] : [[0, '#9a7657'], [1, '#4f3a35']]} /><path d="M-900 866C0 850 1200 868 2900 858V1700H-900Z" fill={`url(#${id}g)`} />
        {/* House: brick plinth, plastered walls, tin roof, veranda */}
        <path d="M1090 836H2300V900H1090Z" fill={night ? '#3a3540' : '#94614a'} /><Gradient id={`${id}w`} x2={1} y2={0} stops={night ? [[0, '#3c4c68'], [1, '#2b3750']] : [[0, '#e8d3a8'], [1, '#c4a678']]} /><path d="M1130 380H2260V836H1130Z" fill={`url(#${id}w)`} />
        <path d="M1130 740H2260V836H1130Z" fill={night ? '#274a5c' : '#5b8a8a'} />
        {/* Door */}
        <path d="M1290 470H1500V836H1290Z" fill="#1a1216" /><g opacity={open}><Gradient id={`${id}l`} stops={[[0, '#ffe3a1'], [1, '#ffb35c']]} /><path d="M1302 482H1488V836H1302Z" fill={`url(#${id}l)`} /><path d="M1340 836V690C1340 660 1372 660 1372 690M1420 836V720h50v116" stroke="#a8683a" strokeWidth={8} fill="none" opacity={0.6} /></g>
        <path d={`M1302 482H${lerp(1488, 1340, open)}V${lerp(836, 850, open)}H1302Z`} fill={night ? '#3a2a30' : '#7a4a31'} stroke="#2a181a" strokeWidth={5} /><path d={`M${lerp(1322, 1308, open)} 510H${lerp(1468, 1332, open)}V640H${lerp(1322, 1308, open)}ZM${lerp(1322, 1308, open)} 668H${lerp(1468, 1332, open)}V806H${lerp(1322, 1308, open)}Z`} fill="none" stroke="#2a181a" strokeWidth={4} opacity={0.6} />
        <path d="M1290 470H1500V836" fill="none" stroke={night ? '#22304a' : '#8d6b4a'} strokeWidth={14} /><path d="M1290 463V836" stroke={night ? '#22304a' : '#8d6b4a'} strokeWidth={14} />
        {/* Window */}
        <path d="M1640 500H1840V690H1640Z" fill={night ? '#e9a95a' : '#ffd99a'} opacity={night || !warm ? 1 : 0.6} /><path d="M1640 500H1840V690H1640ZM1690 500V690M1740 500V690M1790 500V690" fill="none" stroke="#4a3328" strokeWidth={9} />
        <path d="M1040 400L1140 210H2300V400Z" fill={night ? '#46536c' : '#a9604a'} />{range(27).map((i) => <path key={i} d={`M${1062 + i * 44} 400L${1150 + i * 42} 210`} stroke={night ? '#2f3a52' : '#84432f'} strokeWidth={8} />)}<path d="M1030 392H2300V414H1030Z" fill={night ? '#2f3a52' : '#74402f'} />
        {[1080, 1575, 2010].map((x) => <path key={x} d={`M${x} 410V900`} stroke={night ? '#2a3348' : '#6d4c38'} strokeWidth={19} />)}
        <circle cx={1540} cy={452} r={12} fill="#fff0bd" /><Glow id={`${id}b`} x={1540} y={452} r={330} color="#ffc56b" opacity={warm ? 0.2 : 0.65} />
        {open > 0 && <path d="M1302 850H1488L1290 1080H880Z" fill="#ffcf85" opacity={0.32 * open} />}
        <Plant x={1190} y={866} s={0.7} t={t} seed={3} leaf={leaf[0]} leafDark={leaf[1]} pot="#9a5638" potDark="#6e3823" /><Plant x={1930} y={866} s={0.8} t={t} seed={6} leaf={leaf[0]} leafDark={leaf[1]} pot="#9a5638" potDark="#6e3823" />
        <DatePalm x={150} y={905} h={600} t={t} seed={9} dates={false} dark={leaf[1]} light={leaf[0]} trunk={night ? '#2c2b35' : '#7a5a45'} trunkDark={night ? '#1d1c26' : '#573d32'} />
      </Layer>
    </>
  );
};

/** One-room village interior. shade: x of the shadow passing the window (or null). */
export const Room = ({t, shade = null, night = false, day = false, table = <Tabletop />}) => (
  <>
    <Layer depth={0.9}>
      <Gradient id="r-wall" x2={1} y2={0.3} stops={[[0, '#4f7f7a'], [0.55, '#6d9a8c'], [1, '#456a6c']]} /><path d="M-900 -500H2900V850H-900Z" fill="url(#r-wall)" /><path d="M-900 640H2900V960H-900Z" fill="#355a5c" /><path d="M-900 634H2900V648H-900Z" fill="#d8b878" opacity={0.6} />
      {[[300, 300], [820, 180], [1500, 420], [1700, 160]].map(([x, y]) => <path key={x} d={`M${x} ${y}l14 22l-9 20l17 26`} stroke="#3f6a68" strokeWidth={4} fill="none" opacity={0.6} />)}
      <path d="M-900 -2600H2900V-300H-900Z" fill="#33231b" />{range(5).map((i) => <path key={i} d={`M-900 ${-330 - i * 74}H2900`} stroke="#47322a" strokeWidth={13} />)}<path d="M-900 -40H2900V-10H-900Z" fill="#4a3428" />{range(16).map((i) => <path key={i} d={`M${-800 + i * 230} -10l-60 -300h34l60 300z`} fill="#5f4433" />)}
      {/* Open door */}
      <path d="M40 220H330V850H40Z" fill="#2a1b1d" /><Gradient id="r-out" stops={[[0, '#27305c'], [0.6, '#a3617a'], [1, '#d98a62']]} /><path d="M60 240H310V850H60Z" fill={night ? '#131c3c' : day ? '#d8efe6' : 'url(#r-out)'} />{day && <path d="M60 640Q180 590 310 630V850H60Z" fill="#8fb567" />}<path d="M60 240L150 268V866L60 850Z" fill="#7a4a31" stroke="#2a181a" strokeWidth={5} />
      {/* Back window with bars */}
      <clipPath id="r-win"><path d="M1010 210H1330V560H1010Z" /></clipPath>
      <g clipPath="url(#r-win)"><Gradient id="r-night" stops={[[0, '#30427f'], [1, '#8d93c4']]} /><path d="M1000 200H1340V570H1000Z" fill="url(#r-night)" /><circle cx={1270} cy={270} r={30} fill="#f1efe0" /><path d="M1000 480C1050 440 1100 470 1140 450C1200 420 1260 470 1340 440V570H1000Z" fill="#0e1a2b" />{day && <><path d="M1000 200H1340V570H1000Z" fill="#bfe3ee" /><path d="M1000 480C1050 440 1100 470 1140 450C1200 420 1260 470 1340 440V570H1000Z" fill="#7fa95d" /></>}
        {shade !== null && <g transform={`translate(${shade} 0) scale(1.15 1)`} fill="#05070f"><path d="M-58 570C-64 460 -48 410 -14 396H26C60 412 72 460 66 570Z" /><path d="M-30 392C-46 330 -20 292 10 292C44 294 56 336 40 386C24 404 -12 406 -30 392Z" /><path d="M-6 380H26V410H-6Z" /></g>}</g>
      <path d="M1010 210H1330V560H1010ZM1074 210V560M1138 210V560M1202 210V560M1266 210V560" fill="none" stroke="#3b2720" strokeWidth={11} /><path d="M990 556H1350V578H990Z" fill="#5f4030" />
      <path d={`M960 190H1090C${1070 + wobble(t * 0.9, 2) * 14} 330 ${1040 + wobble(t * 0.8, 3) * 20} 480 ${1056 + wobble(t, 4) * 18} 610H970Z`} fill="#c27a4e" /><path d={`M1380 190H1270C${1290 + wobble(t * 0.9, 5) * 14} 330 ${1300 + wobble(t * 0.8, 6) * 20} 480 ${1296 + wobble(t, 7) * 18} 610H1374Z`} fill="#c27a4e" /><path d="M944 186H1396" stroke="#e0b566" strokeWidth={9} strokeLinecap="round" />
      {/* Clock, calendar */}
      <g transform="translate(560 250)"><circle r={54} fill="#f3ead6" stroke="#5f4030" strokeWidth={11} />{range(12).map((i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 -44v8" stroke="#5f4030" strokeWidth={4} />)}<path transform={`rotate(${245 + t * 0.2})`} d="M0 6V-24" stroke="#2a1b1d" strokeWidth={6} strokeLinecap="round" /><path transform={`rotate(${60 + t * 0.5})`} d="M0 6V-36" stroke="#2a1b1d" strokeWidth={4} strokeLinecap="round" /><path transform={`rotate(${Math.floor(t) * 6})`} d="M0 10V-40" stroke="#c9303a" strokeWidth={2.4} /></g>
      <g transform="translate(790 210)"><path d="M-62 0H62V170H-62Z" fill="#f3ead6" /><path d="M-62 0H62V60H-62Z" fill="#3f7a63" /><path d="M-30 46l14 -26l12 14l16 -22l20 34z" fill="#cfe4c4" />{range(20).map((i) => <circle key={i} cx={-46 + (i % 5) * 23} cy={82 + Math.floor(i / 5) * 23} r={5} fill={i === 13 ? '#c9303a' : '#8a8274'} />)}</g>
      {/* Table */}
      {table}<path d="M630 700H920V722H630Z" fill="#8a5a3a" stroke="#3a231b" strokeWidth={4} /><path d="M650 722V872M900 722V872" stroke="#6b432c" strokeWidth={17} /><path d="M650 790H900" stroke="#6b432c" strokeWidth={9} />
      {/* Bed */}
      <path d="M1500 560H1530V880H1500Z" fill="#5a3726" /><path d="M1520 690H2300V760H1520Z" fill="#e8dcc6" /><path d="M1520 740H2300V830H1520Z" fill="#a8434f" />{range(9).map((i) => <circle key={i} cx={1570 + i * 72} cy={785} r={13} fill="#f0c97c" />)}<path d="M1536 640c60 -20 130 -16 170 4v52h-170z" fill="#f6eee0" />
      <Glow id="r-bulb" x={860} y={90} r={820} color="#ffcf85" opacity={night || day ? 0.12 : 0.55} />{day && <path d="M1030 578H1330L1120 850H700Z" fill="#fff3c4" opacity={0.2} />}<path d="M860 -20V70" stroke="#2a1b1d" strokeWidth={4} /><circle cx={860} cy={88} r={19} fill={night || day ? '#8a8274' : '#fff3c9'} />
    </Layer>
    <Layer depth={1}><Beyond bottom="#4b352c" /><Gradient id="r-floor" stops={[[0, '#8d6a50'], [1, '#4b352c']]} /><path d="M-900 850H2900V1700H-900Z" fill="url(#r-floor)" /><path d="M-900 850H2900V862H-900Z" fill="#3a2823" /><path d="M620 930H1300L1400 1040H540Z" fill="#a34d3f" opacity={0.8} /><path d="M646 940H1276L1356 1028H580Z" fill="none" stroke="#e8c27c" strokeWidth={4} opacity={0.8} />{range(8).map((i) => <path key={i} d={`M${-600 + i * 420} ${900 + (i % 3) * 60}h${120 + (i % 4) * 50}`} stroke="#5f4538" strokeWidth={3} opacity={0.6} />)}</Layer>
  </>
);
const Tabletop = () => <g transform="translate(730 702) scale(.62)"><Teacup t={0} /><g transform="translate(120 0)"><Perfume /></g></g>;

export const Teacup = ({t}) => (
  <g><ellipse cx={0} cy={-2} rx={62} ry={11} fill="#d9cdb8" stroke="#3a2a28" strokeWidth={4} /><path d="M-42 -62H42C42 -26 26 -6 0 -6C-26 -6 -42 -26 -42 -62Z" fill="#f7f0e2" stroke="#3a2a28" strokeWidth={4} /><path d="M42 -52C68 -56 68 -22 34 -24" fill="none" stroke="#3a2a28" strokeWidth={12} /><path d="M42 -52C68 -56 68 -22 34 -24" fill="none" stroke="#f7f0e2" strokeWidth={5} /><ellipse cx={0} cy={-62} rx={42} ry={9} fill="#e6dcc8" stroke="#3a2a28" strokeWidth={4} /><ellipse cx={0} cy={-57} rx={32} ry={5} fill="#8a4a22" /><path d="M-36 -40Q0 -30 37 -40" stroke="#c9303a" strokeWidth={4} fill="none" />
    {t > 0 && [-14, 4, 20].map((x, i) => <path key={x} d={`M${x} -74q${Math.sin(t * 2 + i) * 14} -24 0 -44t0 -44`} stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.2 + 0.1 * Math.sin(t * 1.7 + i * 2)} />)}</g>
);
export const Perfume = () => (
  <g><path d="M-34 -92H34V-4Q34 0 30 0H-30Q-34 0 -34 -4Z" fill="#26365e" stroke="#101426" strokeWidth={4} /><path d="M-26 -84H-12V-8H-26Z" fill="#7f9bd6" opacity={0.6} /><path d="M-11 -112H11V-92H-11Z" fill="#c9a24e" stroke="#101426" strokeWidth={4} /><path d="M-20 -140H20V-112H-20Z" fill="#14182a" stroke="#101426" strokeWidth={4} /><path d="M-18 -58H26V-28H-18Z" fill="#c9a24e" /><path d="M-10 -48H18M-6 -38H14" stroke="#26365e" strokeWidth={3} /></g>
);

/** Labourers' dormitory in Saudi Arabia. */
export const Dorm = ({t}) => (
  <>
    <Layer depth={0.9}><path d="M-900 848H2900V960H-900Z" fill="#332a26" /><Gradient id="d-wall" x2={1} y2={0.4} stops={[[0, '#8a7a64'], [1, '#5c5148']]} /><path d="M-900 -500H2900V850H-900Z" fill="url(#d-wall)" />
      <path d="M1250 200H1560V520H1250Z" fill="#17204a" /><Stars t={t} n={0} /><circle cx={1480} cy={270} r={26} fill="#f1efe0" /><path d="M1250 460C1330 420 1420 470 1560 430V520H1250Z" fill="#3a3558" /><path d="M1405 200V520M1250 360H1560M1250 200H1560V520H1250Z" fill="none" stroke="#3f342c" strokeWidth={12} />
      {/* Bunk beds */}
      {[-160, 1700].map((x) => <g key={x} transform={`translate(${x} 0)`}><path d="M0 330V880M440 330V880" stroke="#46525e" strokeWidth={17} />{[450, 700].map((y, i) => <g key={y}><path d={`M0 ${y}H440V${y + 22}H0Z`} fill="#46525e" /><path d={`M6 ${y - 44}H434V${y}H6Z`} fill={i ? '#6d8a9c' : '#a87a5a'} /><path d={`M14 ${y - 72}h110v34h-110z`} fill="#e6dcc8" /></g>)}</g>)}
      <path d="M430 330H700M470 330V500M540 330V470M610 330V520" stroke="#3f342c" strokeWidth={6} /><path d="M440 340h64l8 150h-80z" fill="#5f7050" /><path d="M512 340h58v140h-58z" fill="#d8cfae" /><path d="M582 340h64v170h-64z" fill="#7a5a48" />
      <Glow id="d-b" x={900} y={60} r={760} color="#ffd38a" opacity={0.5} /><path d="M900 -900V50" stroke="#2a2320" strokeWidth={4} /><circle cx={900} cy={66} r={17} fill="#fff3c9" />
    </Layer>
    <Layer depth={1}><path d="M-900 850H2900V1700H-900Z" fill="#574a42" /><path d="M-900 850H2900V862H-900Z" fill="#332a26" /><Suitcase x={1230} y={985} s={1.1} /></Layer>
  </>
);

export const Suitcase = ({x, y, s = 1, handle = 60}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d={`M-26 -150V${-150 - handle}H26V-150`} fill="none" stroke="#22242e" strokeWidth={7} /><path d="M-56 -150H56Q66 -150 66 -140V-18Q66 -8 56 -8H-56Q-66 -8 -66 -18V-140Q-66 -150 -56 -150Z" fill="#a33b32" stroke="#22161a" strokeWidth={5} /><path d="M-40 -148V-10M40 -148V-10" stroke="#74241f" strokeWidth={9} /><path d="M-20 -110H20V-84H-20Z" fill="#f0d9a0" stroke="#22161a" strokeWidth={3} /><circle cx={-42} cy={-2} r={9} fill="#22161a" /><circle cx={42} cy={-2} r={9} fill="#22161a" /></g>
);

export const Police = ({t}) => {
  const f = Math.floor(t * 5) % 2;
  return (
    <>
      <Layer depth={0}><Beyond top="#46546f" /><Gradient id="p-sky" stops={[[0, '#46546f'], [0.6, '#8d95a6'], [1, '#c4b9ae']]} /><path d="M-700 -500H2700V1700H-700Z" fill="url(#p-sky)" />{[[200, 200, 1.7], [900, 120, 2], [1600, 240, 1.8]].map(([x, y, s]) => <path key={x} transform={`translate(${x + t * 5} ${y}) scale(${s})`} d="M-190 16C-140 -14 -90 0 -60 -16C-10 -40 50 -18 80 -12C130 -20 170 0 200 14C120 24 -90 28 -190 16Z" fill="#5a6478" opacity={0.6} />)}</Layer>
      <Layer depth={0.85}><path d="M640 250H1960V860H640Z" fill="#c9bb96" /><path d="M640 640H1960V860H640Z" fill="#7c3b34" /><path d="M600 210H2000V262H600Z" fill="#5a2a28" /><path d="M930 290H1690V410H930Z" fill="#1d3f7a" stroke="#f3e6c0" strokeWidth={7} /><text x={1310} y={384} textAnchor="middle" fontFamily="Baloo Da 2" fontWeight={800} fontSize={98} fill="#fff">থানা</text>
        <path d="M1190 480H1430V860H1190Z" fill="#241d22" /><path d="M1204 494H1304V860H1204ZM1316 494H1416V860H1316Z" fill="#3f5a78" /><path d="M1100 850H1520V884H1100Z" fill="#8f8574" />{[760, 1560, 1760].map((x) => <g key={x}><path d={`M${x} 480h130v130h-130z`} fill="#2f3c50" /><path d={`M${x} 480h130v130h-130zM${x + 32} 480v130M${x + 65} 480v130M${x + 98} 480v130`} fill="none" stroke="#5a2a28" strokeWidth={7} /></g>)}
        {[1140, 1480].map((x) => <path key={x} d={`M${x} 262V860`} stroke="#e4d8b6" strokeWidth={32} />)}</Layer>
      <Layer depth={1}><Beyond bottom="#6f675f" /><path d="M-900 866H2900V1700H-900Z" fill="#6f675f" /><path d="M-900 866H2900V882H-900Z" fill="#4c4641" />
        <g transform="translate(1660 930)"><path d="M-300 0V-150Q-300 -168 -280 -168H60L160 -90H270Q290 -86 290 -60V0Z" fill="#23407a" stroke="#141a2e" strokeWidth={6} /><path d="M-270 -150H-60V-88H-270ZM-40 -150H50L118 -92H-40Z" fill="#a9c4e6" /><path d="M-300 -58H290V-34H-300Z" fill="#f3e6c0" /><text x={-150} y={-37} textAnchor="middle" fontFamily="Baloo Da 2" fontWeight={800} fontSize={27} fill="#23407a">পুলিশ</text>{[-190, 180].map((x) => <g key={x}><circle cx={x} r={46} fill="#14161f" /><circle cx={x} r={20} fill="#8d95a6" /></g>)}<path d="M-150 -168h56v-24h-56z" fill={f ? '#ff3b3b' : '#6b1f22'} /><path d="M-94 -168h56v-24h-56z" fill={f ? '#1f2f6b' : '#4a86ff'} /></g>
        <Glow id="p-bl" x={1560} y={740} r={760} color={f ? '#ff4040' : '#4a86ff'} opacity={0.4} /></Layer>
    </>
  );
};

/** Dark void with three sealed doors; `crack` splits the floor under his feet. */
export const Doors = ({t, lit, crack}) => (
  <>
    <Layer depth={0.3}><Beyond top="#0a0a18" /><Gradient id="o-bg" stops={[[0, '#0a0a18'], [0.7, '#2a1530'], [1, '#451b2f']]} /><path d="M-900 -500H2900V1700H-900Z" fill="url(#o-bg)" /><Bokeh from={-200} to={2200} y={100} h={600} n={16} seed={14} t={t} r={12} /></Layer>
    <Layer depth={0.8}>{[800, 1130, 1460].map((x, i) => (
      <g key={x} transform={`translate(${x} 0)`}><Glow id={`o-g${i}`} x={0} y={560} r={330} color={i ? '#8a3a5a' : '#ff4d4d'} opacity={0.25 + lit[i] * 0.6} /><path d="M-112 340Q0 220 112 340V850H-112Z" fill="#150c14" /><path d="M-96 350Q0 246 96 350V850H-96Z" fill={i ? '#4a2636' : '#7a2430'} stroke="#d8a85a" strokeWidth={5} /><path d="M-66 400H66V570H-66ZM-66 610H66V800H-66Z" fill="none" stroke="#1d0f16" strokeWidth={6} opacity={0.7} /><g transform={`translate(0 588) scale(${1 + lit[i] * 0.16})`}><circle r={44} fill="#d8a85a" stroke="#1d0f16" strokeWidth={5} /><text y={24} textAnchor="middle" fontFamily="Baloo Da 2" fontWeight={800} fontSize={66} fill="#3a1218">{'১২৩'[i]}</text></g></g>))}</Layer>
    <Layer depth={1}><Beyond bottom="#180d18" /><Gradient id="o-fl" stops={[[0, '#4a2a3a'], [1, '#180d18']]} /><path d="M-900 850H2900V1700H-900Z" fill="url(#o-fl)" />
      {crack > 0 && <g transform="translate(-460 0)"><path d={`M${960 - 620 * crack} 962l${190 * crack} ${-16 * crack}l${140 * crack} ${20 * crack}l${120 * crack} ${-26 * crack}L960 ${958 - 24 * crack}l${150 * crack} ${20 * crack}l${170 * crack} ${-18 * crack}l${290 * crack} ${22 * crack}l${-260 * crack} ${34 * crack}l${-190 * crack} ${20 * crack}l${-160 * crack} ${46 * crack}l${-200 * crack} ${-44 * crack}l${-170 * crack} ${-16 * crack}Z`} fill="#05020a" stroke="#ff5a3c" strokeWidth={6 * crack} strokeLinejoin="round" /><Glow id="o-cr" x={960} y={985} r={640 * crack} ry={120} color="#ff4a2a" opacity={0.6} />{range(16).map((i) => { const r = rng(i + 9); const u = (t * (0.5 + r()) + r()) % 1; return <path key={i} transform={`translate(${960 + (r() - 0.5) * 900 * crack} ${960 - u * 300}) rotate(${u * 300})`} d="M-9 -6L8 -9L11 7L-7 9Z" fill="#6b3f4c" opacity={(1 - u) * crack} />; })}</g>}</Layer>
  </>
);
