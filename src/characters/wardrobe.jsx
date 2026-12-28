// Faces, hairstyles and clothes for newer casts. A cast picks them by name in its model sheet.
import React from 'react';
import {lerp, range, wobble} from '../engine/math.js';

// ── Faces: the skull is shared so every hairstyle fits; jaw and cheeks differ ─
const SKULL = {f: 'M-48 -96C-52 -146 -22 -170 8 -169C38 -168 56 -144 55 -106', m: 'M-52 -96C-56 -146 -22 -172 8 -171C40 -170 60 -146 59 -106'};
export const FACES = {
  heart: `${SKULL.f}C55 -88 53 -70 46 -53C39 -32 27 -9 19 -1C14 4 8 4 2 -1C-14 -12 -32 -32 -39 -51C-45 -66 -47 -80 -48 -96Z`,
  round: `${SKULL.f}C56 -84 56 -64 51 -47C45 -25 31 -8 19 -4C12 -1 2 -1 -6 -5C-25 -13 -40 -30 -45 -50C-48 -64 -48 -80 -48 -96Z`,
  sculpted: `${SKULL.f}C55 -86 54 -66 50 -48C46 -31 34 -9 24 -3C17 2 4 2 -3 -3C-17 -13 -36 -29 -42 -46C-47 -62 -47 -80 -48 -96Z`,
  square: `${SKULL.m}C59 -88 58 -68 56 -46C55 -26 44 -8 33 0C24 5 4 5 -6 0C-22 -8 -42 -22 -45 -42C-49 -62 -51 -78 -52 -96Z`,
  slim: `${SKULL.m}C59 -90 56 -74 52 -57C48 -35 37 -11 25 -1C18 5 8 5 1 0C-17 -12 -35 -30 -41 -50C-47 -64 -51 -78 -52 -96Z`,
  strong: `${SKULL.m}C60 -88 60 -68 57 -50C54 -30 44 -11 31 -2C22 4 5 4 -5 -1C-23 -10 -41 -25 -46 -45C-50 -62 -52 -78 -52 -96Z`,
};
export const NOSES = {
  button: 'M23 -73C25 -65 28 -58 25 -54C22 -51 17 -51 14 -52',
  fine: 'M21 -80C23 -68 29 -59 27 -55C24 -51 18 -51 15 -52',
  long: 'M22 -84C25 -70 33 -58 30 -53C27 -48 18 -48 13 -49',
  straight: 'M24 -84C25 -70 29 -60 28 -54C26 -49 19 -49 14 -50',
  broad: 'M23 -82C26 -68 34 -60 31 -53C28 -47 17 -47 11 -49',
};
/** Facial hair other than the short full beard. */
export const FacialHair = ({c, fx, fy, jaw}) => {
  const t = `translate(${fx} ${fy})`;
  const kind = c.facialHair;
  return (
    <g fill={c.hairColor} transform={t}>
      {kind === 'stubble' && <path d="M-62 -84L-42 -72C-36 -54 -24 -44 -6 -41Q16 -48 38 -41C44 -44 50 -52 56 -64L70 -70V16H-62Z" opacity={0.2} />}
      {(kind === 'goatee' || kind === 'moustache') && <path d="M16 -43C8 -48 -4 -42 -9 -32C-2 -36 6 -37 16 -36C26 -37 34 -36 41 -32C36 -42 24 -48 16 -43Z" />}
      {kind === 'goatee' && <path d={`M-8 -33C-11 -20 -8 -8 0 ${2 + jaw}Q15 ${12 + jaw} 30 ${2 + jaw}C38 -8 42 -20 40 -33L34 -31C35 -22 31 ${-13 + jaw} 24 ${-11 + jaw}Q16 ${-15 + jaw} 8 ${-11 + jaw}C1 ${-13 + jaw} -3 -22 -2 -31Z`} />}
    </g>
  );
};
export const Glasses = ({c}) => (
  <g fill="none" stroke="#20222c" strokeWidth={4}><rect x={-34} y={-95} width={41} height={32} rx={10} fill="#dff0ff" fillOpacity={0.13} /><rect x={19} y={-95} width={35} height={32} rx={10} fill="#dff0ff" fillOpacity={0.13} /><path d="M7 -83Q13 -88 19 -83M-34 -84L-52 -80" /><path d="M-26 -72L-14 -90M27 -72L37 -90" stroke="#fff" strokeWidth={3} opacity={0.4} /></g>
);

// ── Hair ─────────────────────────────────────────────────────────────────────
const Strands = ({c, light = [], mid = []}) => <g fill="none" strokeLinecap="round">{mid.map((d) => <path key={d} d={d} stroke={c.hairMid} strokeWidth={6} />)}{light.map((d) => <path key={d} d={d} stroke={c.hairLight} strokeWidth={3.2} opacity={0.85} />)}</g>;
const swing = (s, k = 1) => (-s.drag * 40 + s.flap * 6 + wobble(s.t * 1.3, 6) * 4 - s.head.rot * 0.7) * k;
/** Overlapping curls merged into one outlined mass. */
const Curls = ({c, list}) => <g><g stroke={c.ink} strokeWidth={9} fill={c.ink}>{list.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} />)}</g><g fill={c.hairColor}>{list.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r + 0.5} />)}</g><g fill="none" strokeLinecap="round">{list.map(([x, y, r], i) => <path key={i} d={`M${x - r * 0.55} ${y + r * 0.1}A${r * 0.58} ${r * 0.58} 0 0 1 ${x + r * 0.4} ${y - r * 0.4}`} stroke={i % 2 ? c.hairLight : c.hairMid} strokeWidth={i % 2 ? 2.8 : 4.5} opacity={0.85} />)}</g></g>;
const outline = (c, w = 5) => ({fill: c.hairColor, stroke: c.ink, strokeWidth: w, strokeLinejoin: 'round'});

/** back = behind the body, front = over the face. */
export const HAIR = {
  bob: {
    back: ({s, c}) => { const k = swing(s, 0.4); return <g><path d={`M-62 -110C-74 -60 ${-78 + k} -20 ${-66 + k} 14Q${-10 + k} 34 ${54 + k} 10C${70 + k} -30 70 -70 62 -110Z`} {...outline(c, 6)} /><Strands c={c} mid={[`M-58 -70Q${-66 + k} -30 ${-54 + k} 10`]} /></g>; },
    front: ({s, c}) => { const k = swing(s, 0.3); return (
      <g><path d={`M-40 -100C-46 -72 -44 -44 ${-36 + k} -8C${-48 + k} 8 ${-62 + k} 14 ${-74 + k} 8C-78 -30 -72 -70 -68 -98C-66 -158 -28 -190 12 -189C54 -188 75 -154 70 -106C72 -72 72 -36 ${66 + k} 0C${58 + k} 2 ${54 + k} -4 ${52 + k} -14C54 -46 54 -76 50 -104C44 -110 38 -114 32 -122C16 -108 -14 -100 -40 -100Z`} {...outline(c)} />
        <Strands c={c} mid={['M-6 -176C-36 -166 -56 -140 -60 -96', 'M20 -172C6 -150 -8 -130 -28 -112']} light={['M8 -180C-26 -172 -52 -146 -62 -100C-66 -70 -66 -40 -64 -14', 'M34 -176C54 -160 62 -130 61 -96L62 -40', 'M30 -168C24 -150 14 -132 -4 -116', 'M40 -164C42 -148 42 -134 40 -124']} /></g>); },
  },
  braid: {
    front: ({s, c}) => {
      const k = swing(s, 1);
      const at = (u) => [-52 - 8 * Math.sin(u * 2.4) + k * u * u, -58 + u * 214];
      return (
        <g>{range(9).map((i) => { const [x, y] = at(i / 8); const w = 17 - i * 0.8; return <g key={i} transform={`translate(${x} ${y}) rotate(${-k * 0.25})`}><path d={`M0 -14C${w} -16 ${w + 4} 2 0 17C${-w - 4} 2 ${-w} -16 0 -14Z`} {...outline(c, 4)} /><path d={`M${-w * 0.6} -6Q0 2 1 12M${w * 0.6} -6Q2 0 1 10`} stroke={i % 2 ? c.hairLight : c.hairMid} strokeWidth={2.6} fill="none" /></g>; })}
          {(() => { const [x, y] = at(1.06); return <g transform={`translate(${x} ${y})`}><path d="M-8 -4H8L6 6H-6Z" fill={c.trim} stroke={c.ink} strokeWidth={3} /><path d={`M-6 6C-12 20 ${-9 + k * 0.1} 32 ${-2 + k * 0.12} 40C6 30 11 18 6 6Z`} {...outline(c, 4)} /></g>; })()}
          <path d="M8 -166C-10 -152 -32 -132 -39 -100C-42 -86 -44 -72 -44 -56C-58 -44 -70 -54 -68 -96C-68 -158 -28 -190 12 -189C54 -188 75 -152 69 -106C68 -88 66 -74 60 -62C56 -76 55 -92 50 -106C44 -130 30 -150 8 -166Z" {...outline(c)} />
          <Strands c={c} mid={['M2 -176C-30 -166 -52 -138 -56 -96']} light={['M8 -182C-28 -174 -56 -144 -61 -96', 'M16 -180C46 -170 61 -140 61 -106', 'M4 -168C-20 -154 -40 -132 -48 -100']} />
          <path d={`M-42 -78Q-48 -50 ${-40 + k * 0.2} -26M56 -84Q62 -56 ${55 + k * 0.2} -34`} stroke={c.hairColor} strokeWidth={3.6} fill="none" strokeLinecap="round" /></g>
      );
    },
  },
  curly: {
    back: ({s, c}) => { const k = swing(s, 0.5); return <Curls c={c} list={[[-62, -120, 30], [62, -118, 26], [-82, -76, 32], [74, -72, 27], [-88 + k * 0.4, -30, 33], [74 + k * 0.4, -28, 28], [-80 + k * 0.7, 18, 33], [62 + k * 0.7, 16, 28], [-54 + k, 54, 30], [-12 + k, 44, 32], [30 + k, 46, 29]]} />; },
    front: ({s, c}) => { const k = swing(s, 0.25); return <Curls c={c} list={[[-58 + k, -44, 17], [-60, -76, 19], [-56, -108, 22], [-42, -138, 25], [-16, -160, 27], [18, -166, 27], [46, -148, 24], [62, -120, 18], [66, -92, 15], [68 + k, -66, 13], [-24, -134, 14], [2, -142, 14]]} />; },
  },
  wavy: {
    back: ({s, c}) => { const k = swing(s, 0.3); return <path d={`M-56 -120C-70 -84 ${-70 + k} -52 ${-58 + k} -34Q${-40 + k} -26 -20 -40V-120Z`} {...outline(c)} />; },
    front: ({s, c}) => { const k = swing(s, 0.25); return (
      <g><path d={`M-36 -112C-42 -104 -42 -96 -43 -86C-50 -92 -58 -88 ${-62 + k * 0.4} -72C-74 -112 -72 -160 -38 -184C-22 -198 -2 -190 6 -200C30 -212 72 -194 76 -160C80 -140 74 -122 64 -106C62 -116 60 -122 54 -130C48 -140 40 -146 28 -150C30 -138 20 -126 4 -122C8 -128 10 -134 8 -140C-2 -126 -22 -120 -36 -112Z`} {...outline(c)} />
        <Strands c={c} mid={['M22 -164C2 -178 -30 -166 -46 -136C-52 -124 -54 -110 -54 -96']} light={['M10 -190C-16 -184 -44 -168 -56 -136C-60 -122 -61 -108 -59 -96', 'M24 -148C22 -140 18 -134 12 -128', 'M20 -196C48 -198 68 -178 68 -146', 'M14 -162C-4 -164 -24 -150 -34 -128', 'M28 -176C46 -172 58 -160 62 -140']} /></g>); },
  },
  sidepart: {
    front: ({c}) => (
      <g><path d="M-55 -72C-62 -106 -60 -140 -44 -158L-28 -130C-38 -120 -42 -100 -42 -76Z" fill={c.hairMid} stroke={c.ink} strokeWidth={4} strokeLinejoin="round" />
        <path d="M-50 -126C-60 -160 -36 -184 -10 -188C32 -196 68 -178 67 -130C66 -122 64 -114 60 -106C58 -122 54 -134 46 -144C26 -138 2 -140 -20 -152C-24 -140 -36 -130 -50 -126Z" {...outline(c)} />
        <Strands c={c} light={['M-20 -156C-8 -176 24 -182 46 -168', 'M-14 -154C4 -168 34 -168 54 -150', 'M-24 -158C-34 -152 -42 -144 -46 -134']} mid={['M-16 -164C6 -180 38 -178 56 -158']} /><path d="M-20 -152Q-22 -168 -14 -182" stroke={c.ink} strokeWidth={2.6} fill="none" /></g>
    ),
  },
  curls: {
    front: ({c}) => <g><path d="M-55 -72C-62 -106 -60 -140 -44 -152L-28 -126C-38 -118 -42 -98 -42 -76Z" fill={c.hairMid} stroke={c.ink} strokeWidth={4} strokeLinejoin="round" /><Curls c={c} list={[[-46, -138, 17], [-38, -162, 19], [-14, -178, 21], [16, -184, 21], [44, -172, 20], [60, -148, 16], [-22, -144, 16], [6, -152, 17], [34, -148, 16], [56, -130, 10]]} /></g>,
  },
};

// ── Clothes. Each draws the body from neck to hem in the torso frame ─────────
const manShape = (H, s, hem, w = 0) => { const f = s.flap * 5; const g = s.drag * 16; return `M-24 ${-H + 3}C-40 ${-H + 8} -60 ${-H + 12} -67 ${-H + 38}C-62 -120 -50 -60 -${50 + g + w} ${hem + f}Q0 ${hem + 12 + f} ${51 + w - g * 0.4} ${hem - 4 + f}C50 -56 60 -120 61 ${-H + 38}C58 ${-H + 13} 42 ${-H + 8} 29 ${-H + 3}Z`; };
const womanShape = (H, l, r, hem) => `M-15 ${-H + 2}C-28 ${-H + 8} -46 ${-H + 12} -50 ${-H + 32}C-48 ${-H + 62} -40 -104 -34 -80C-32 -56 -46 -30 -46 6C-47 ${hem * 0.4} ${l + 5} ${hem * 0.7} ${l} ${hem}Q${(l + r) / 2} ${hem + 13} ${r} ${hem - 4}C${r - 4} ${hem * 0.7} 46 ${hem * 0.4} 44 4C44 -30 31 -56 32 -78C40 -92 49 -106 46 -124C46 ${-H + 60} 48 ${-H + 44} 45 ${-H + 30}C42 ${-H + 11} 28 ${-H + 7} 19 ${-H + 2}Z`;
const sweep = (s, pad, reach) => { const x = [s.legNear.knee[0] - s.hip[0], s.legFar.knee[0] - s.hip[0]]; const b = -s.drag * reach + s.flap * 6; return [Math.min(...x, -8) - pad + Math.min(0, b), Math.max(...x, 8) + pad - 4 + Math.max(0, b) * 0.4]; };
const Body = ({d, id, fill, c, children}) => <><clipPath id={id}><path d={d} /></clipPath><path d={d} fill={fill} stroke={c.ink} strokeWidth={5} strokeLinejoin="round" /><g clipPath={`url(#${id})`}>{children}</g></>;
const NeckF = ({H, c, deep = 44, edge}) => <><path d={`M-20 ${-H - 4}Q-8 ${-H + deep * 0.75} 8 ${-H + deep}Q21 ${-H + deep * 0.7} 25 ${-H - 4}Z`} fill={c.skin} stroke={edge} strokeWidth={6} /><path d={`M-20 ${-H - 4}Q-10 ${-H + deep * 0.5} 0 ${-H + deep * 0.7}Q-2 ${-H + 14} 2 ${-H - 4}Z`} fill={c.skinDark} opacity={0.6} /></>;

/** Long open cardigan over a fitted top. */
const Cardigan = ({s, c, id}) => {
  const H = c.body.torso; const [l, r] = sweep(s, 30, 34); const y = 128 + s.flap * 6; const w = wobble(s.t * 1.4, 3) * 4;
  return (
    <>
      <Body d={womanShape(H, -48, 47, 30)} id={id} fill={c.top} c={c}><path d={`M-70 ${-H}H-24C-38 -130 -14 -90 -22 -60L-30 40H-70Z`} fill={c.topDark} opacity={0.6} /><path d="M-24 -104Q2 -90 34 -104M-28 -8Q4 2 40 -10" stroke={c.topDark} strokeWidth={3} fill="none" /><NeckF H={H} c={c} deep={34} edge={c.topDark} /><path d={`M-12 ${-H + 5}Q6 ${-H + 58} 22 ${-H + 5}`} stroke="#e0b04e" strokeWidth={2.4} fill="none" /><circle cx={6} cy={-H + 33} r={5} fill="#e0b04e" /></Body>
      <path d={`M-16 ${-H}C-32 ${-H + 8} -48 ${-H + 12} -53 ${-H + 34}C-52 -110 -42 -92 -38 -72C-40 -40 -54 -10 -54 20C-56 60 ${l} 90 ${l - 4} ${y}Q${l + 20} ${y + 9} ${l + 38 + w} ${y + 2}C${-22 + w} 60 -18 -10 -16 -60C-16 -110 -20 -150 -16 ${-H}Z`} fill={c.main} stroke={c.ink} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M20 ${-H}C34 ${-H + 6} 44 ${-H + 12} 48 ${-H + 32}C50 -110 42 -92 38 -72C44 -40 52 -10 52 20C54 60 ${r + 2} 90 ${r + 4} ${y - 4}Q${r - 8} ${y + 6} ${r - 20 + w} ${y}C44 60 38 -10 34 -60C32 -110 26 -150 20 ${-H}Z`} fill={c.main} stroke={c.ink} strokeWidth={5} strokeLinejoin="round" />
      <g fill="none" strokeLinecap="round"><path d={`M-20 ${-H + 8}C-24 -150 -21 -110 -22 -60C-24 -10 ${-28 + w} 60 ${l + 30 + w} ${y - 4}M24 ${-H + 8}C31 -150 37 -110 39 -60C43 -10 48 60 ${r - 12 + w} ${y - 4}`} stroke={c.mainLight} strokeWidth={6} /><path d={`M-44 -120C-34 -70 -50 0 ${l + 10} ${y - 6}`} stroke={c.mainDark} strokeWidth={10} opacity={0.55} /><path d="M-50 22l22 4v26l-24 -4z" stroke={c.mainDark} strokeWidth={3} /></g>
    </>
  );
};
/** Flared long kameez with an embroidered yoke and a dupatta. */
const Dupatta = ({s, c, id}) => {
  const H = c.body.torso; const [l, r] = sweep(s, 52, 40); const y = 196 + s.flap * 7; const w = wobble(s.t * 1.3, 5) * 6; const b = -s.drag * 80 + s.flap * 9;
  return (
    <>
      <Body d={womanShape(H, l, r, y)} id={id} fill={c.main} c={c}>
        <path d={`M-70 ${-H}H-28C-40 -130 -16 -90 -22 -60C-36 0 ${l + 26} 110 ${l + 24} ${y + 20}H${l - 30}Z`} fill={c.mainDark} opacity={0.65} />{[0.24, 0.42, 0.6, 0.78].map((k, i) => <path key={k} d={`M${lerp(-28, 28, k)} -62Q${lerp(-38, 38, k)} 50 ${lerp(l, r, k)} ${y + 12}`} stroke={i % 2 ? c.mainLight : c.mainDark} strokeWidth={4} fill="none" opacity={0.7} />)}
        <path d="M-36 -78Q0 -64 34 -78V-62Q0 -48 -38 -62Z" fill={c.trim} /><path d={`M${l - 6} ${y - 4}Q${(l + r) / 2} ${y + 9} ${r + 6} ${y - 8}`} stroke={c.trim} strokeWidth={17} fill="none" />{range(9).map((i) => <circle key={i} cx={lerp(l + 8, r - 8, i / 8)} cy={y - 26 + Math.sin((i / 8) * Math.PI) * 5} r={3.6} fill={c.trim} />)}
        <NeckF H={H} c={c} deep={48} edge={c.trim} />
      </Body>
      <path d={`M-46 ${-H + 18}C-66 -120 ${-70 + b * 0.4} -30 ${-80 + b + w} 118L${-44 + b + w} 124C${-44 + b * 0.4} -10 -26 -110 -24 ${-H + 12}Z`} fill={c.scarfDark} stroke={c.ink} strokeWidth={4.5} strokeLinejoin="round" /><path d={`M${-79 + b + w} 104L${-45 + b + w} 110`} stroke={c.trim} strokeWidth={11} />
      <path d={`M-50 ${-H + 20}C-44 ${-H + 4} -28 ${-H + 2} -18 ${-H + 6}C-10 -140 18 -138 24 ${-H + 8}C34 ${-H + 4} 44 ${-H + 10} 48 ${-H + 24}C40 -112 14 -98 -4 -100C-26 -102 -44 -126 -50 ${-H + 20}Z`} fill={c.scarf} stroke={c.ink} strokeWidth={4.5} strokeLinejoin="round" /><path d={`M-40 ${-H + 24}C-28 -124 2 -110 40 ${-H + 36}M-30 ${-H + 16}C-18 -136 10 -126 32 ${-H + 18}`} stroke={c.scarfDark} strokeWidth={3.4} fill="none" strokeLinecap="round" />
    </>
  );
};
/** Belted power blazer. */
const Belted = ({s, c, id}) => {
  const H = c.body.torso; const y = 74 + s.flap * 5; const g = s.drag * 16;
  return (
    <Body d={womanShape(H, -58 - g, 56 - g * 0.4, y)} id={id} fill={c.main} c={c}>
      <path d={`M-70 ${-H}H-28C-42 -130 -16 -90 -24 -60L-34 90H-80Z`} fill={c.mainDark} opacity={0.7} /><path d="M34 -56C38 -20 44 20 42 80" stroke={c.mainLight} strokeWidth={8} fill="none" opacity={0.35} />
      <path d={`M-16 ${-H - 4}C-12 -150 0 -110 10 -84C22 -110 28 -150 24 ${-H - 4}Z`} fill={c.top} /><path d={`M-18 ${-H - 4}Q-6 ${-H + 26} 6 ${-H + 32}Q20 ${-H + 24} 25 ${-H - 4}Z`} fill={c.skin} />
      <path d={`M-20 ${-H - 2}L-40 ${-H + 44}L-24 ${-H + 54}L-28 ${-H + 66}L10 -78C0 -110 -10 -150 -14 ${-H - 2}ZM24 ${-H - 2}L42 ${-H + 40}L32 ${-H + 52}L36 ${-H + 64}L12 -78C22 -110 26 -150 24 ${-H - 2}Z`} fill={c.mainLight} stroke={c.ink} strokeWidth={3} strokeLinejoin="round" />
      <path d={`M12 -78C18 -40 20 20 16 90`} stroke={c.ink} strokeWidth={3.4} fill="none" /><path d="M-46 -78Q0 -62 42 -78V-56Q0 -40 -46 -56Z" fill={c.ink} /><rect x={-4} y={-75} width={27} height={26} rx={5} fill="none" stroke={c.trim} strokeWidth={5} /><path d="M-48 14l26 5M26 18l24 -5" stroke={c.mainDark} strokeWidth={6} strokeLinecap="round" />
    </Body>
  );
};
/** Denim jacket open over a tee. */
const Jacket = ({s, c, id}) => {
  const H = c.body.torso; const f = s.flap * 5;
  return (
    <>
      <Body d={manShape(H, s, 44)} id={id} fill={c.top} c={c}><path d={`M-90 ${-H}H-10C-20 -120 -6 -40 -14 70H-90Z`} fill={c.topDark} opacity={0.6} /><path d={`M-20 ${-H - 4}Q6 ${-H + 38} 34 ${-H - 4}Z`} fill={c.skinDark} stroke={c.topDark} strokeWidth={6} /><path d="M0 -70Q12 -62 26 -70M2 -20Q14 -12 28 -22" stroke={c.topDark} strokeWidth={3} fill="none" /></Body>
      <path d={`M-22 ${-H}C-42 ${-H + 7} -63 ${-H + 12} -71 ${-H + 38}C-66 -120 -54 -60 -${53 + s.drag * 16} ${28 + f}L-10 ${34 + f}C-6 -40 -8 -120 -16 ${-H + 24}Z`} fill={c.main} stroke={c.ink} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M30 ${-H}C44 ${-H + 7} 60 ${-H + 12} 65 ${-H + 38}C62 -120 52 -60 ${54 - s.drag * 7} ${25 + f}L34 ${31 + f}C36 -40 36 -120 32 ${-H + 24}Z`} fill={c.main} stroke={c.ink} strokeWidth={5} strokeLinejoin="round" />
      <g fill="none" stroke={c.trim} strokeWidth={2.6} strokeDasharray="7 5"><path d={`M-16 -150C-12 -90 -14 -30 -17 ${28 + f}M-60 -128L-16 -122M-50 -122L-42 ${24 + f}M38 -150C41 -90 40 -30 39 ${26 + f}`} /></g><path d={`M-54 -118L-20 -113V-100L-37 -88L-53 -103Z`} fill={c.mainLight} stroke={c.mainDark} strokeWidth={3} /><circle cx={-37} cy={-99} r={3.4} fill={c.trim} /><path d={`M-51 ${10 + f}L-10 ${15 + f}M36 ${13 + f}L52 ${8 + f}`} stroke={c.mainDark} strokeWidth={4} />{[-96, -50, -6].map((y) => <circle key={y} cx={-12} cy={y} r={3.6} fill={c.trim} stroke={c.ink} strokeWidth={1.5} />)}
      <path d={`M-20 ${-H - 8}L-40 ${-H + 14}L-14 ${-H + 46}L-6 ${-H + 22}ZM34 ${-H - 8}L52 ${-H + 14}L34 ${-H + 44}L28 ${-H + 22}Z`} fill={c.mainLight} stroke={c.ink} strokeWidth={3.4} strokeLinejoin="round" />
    </>
  );
};
/** Waistcoat over a high-neck knit. */
const Waistcoat = ({s, c, id}) => {
  const H = c.body.torso;
  return (
    <>
      <Body d={manShape(H, s, 38)} id={id} fill={c.main} c={c}>
        <path d={`M-90 ${-H}H-32C-50 -140 -32 -60 -42 70H-90Z`} fill={c.mainDark} opacity={0.7} />
        <path d={`M-40 ${-H - 4}C-48 -150 -56 -120 -72 -100V60H72V-100C56 -120 48 -150 46 ${-H - 4}H36L17 -96L-20 ${-H - 4}Z`} fill={c.vest} stroke={c.ink} strokeWidth={4} /><path d="M-72 -100C-52 -110 -40 -60 -46 60H-80Z" fill={c.vestDark} opacity={0.65} />
        <path d={`M-20 ${-H}L-32 ${-H + 26}L14 -84L17 -96ZM36 ${-H}L46 ${-H + 26}L20 -84L17 -96Z`} fill={c.vestDark} /><path d="M17 -94C20 -40 18 10 14 60" stroke={c.ink} strokeWidth={3} fill="none" />{[-76, -46, -16, 14].map((y) => <circle key={y} cx={9} cy={y} r={3.8} fill={c.trim} />)}<path d="M-46 -18l26 4M32 -16l20 -4M-44 -96l22 4" stroke={c.vestDark} strokeWidth={6} strokeLinecap="round" /><path d="M9 -46Q-14 -24 -32 -18" stroke={c.trim} strokeWidth={2.6} fill="none" />
      </Body>
      <path d={`M-19 ${-H - 22}Q6 ${-H - 10} 31 ${-H - 22}L35 ${-H + 7}Q8 ${-H + 24} -23 ${-H + 7}Z`} fill={c.mainLight} stroke={c.ink} strokeWidth={4} strokeLinejoin="round" /><path d={`M-20 ${-H - 7}Q7 ${-H + 7} 33 ${-H - 7}`} stroke={c.mainDark} strokeWidth={3} fill="none" />
    </>
  );
};
/** Fitted henley with a button placket. */
const Henley = ({s, c, id}) => {
  const H = c.body.torso;
  return (
    <Body d={manShape(H, s, 34)} id={id} fill={c.main} c={c}>
      <path d={`M-90 ${-H}H-34C-52 -140 -34 -60 -42 70H-90Z`} fill={c.mainDark} opacity={0.7} /><path d={`M44 ${-H}C62 -130 46 -60 56 70H90V${-H}Z`} fill={c.mainDark} opacity={0.5} />
      <path d="M-44 -112Q-14 -92 14 -108Q36 -94 54 -112M16 -104V-30M-34 -48Q-14 -40 4 -46M28 -46Q42 -42 50 -48M-42 6Q-20 14 0 6" stroke={c.mainDark} strokeWidth={3.4} fill="none" strokeLinecap="round" />
      <path d={`M7 ${-H + 10}H29V-120H7Z`} fill={c.mainLight} stroke={c.mainDark} strokeWidth={3} />{[-172, -152, -132].map((y) => <circle key={y} cx={18} cy={y} r={3} fill={c.trim} />)}<path d={`M-20 ${-H - 4}Q6 ${-H + 34} 34 ${-H - 4}Z`} fill={c.skinDark} stroke={c.mainDark} strokeWidth={8} />
      <path d={`M-8 ${-H + 4}Q8 ${-H + 78} 26 ${-H + 4}`} stroke="#3a2a22" strokeWidth={3} fill="none" /><path d={`M4 ${-H + 40}h10l-5 16z`} fill={c.trim} stroke={c.ink} strokeWidth={2} /><path d="M-60 34H60V22H-60Z" fill={c.mainDark} opacity={0.6} />
    </Body>
  );
};
export const CLOTHES = {cardigan: Cardigan, dupatta: Dupatta, belted: Belted, jacket: Jacket, waistcoat: Waistcoat, henley: Henley};
