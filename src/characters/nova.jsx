// "Nova": the softer, glossier look for stories after the third one. Painted hair masses, larger eyes, finer coloured line.
// Switched on per person with `look.nova`; earlier casts are drawn exactly as before.
import React from 'react';
import {lerp, range, wobble} from '../engine/math.js';

const n1 = (v) => Math.round(v * 100) / 100;

export const NOVA_SHAPE = {
  nova_f: 'M-46 -106C-50 -152 -22 -178 10 -177C41 -176 57 -150 55 -116C54.5 -106 51 -100 51.5 -90C53 -79 53.5 -68 50 -57C45 -42 35 -22 27 -12C21 -5 13 -5 7 -9C-7 -18 -27 -33 -36 -51C-43 -67 -45 -88 -46 -106Z',
  nova_m: 'M-48 -106C-52 -154 -22 -179 10 -178C42 -177 59 -152 57 -116C56.5 -106 53 -100 53.5 -90C55 -77 54 -62 51 -50C47 -34 38 -15 30 -7C23 -2 13 -2 6 -6C-9 -14 -32 -29 -40 -48C-46 -66 -47 -88 -48 -106Z',
};
export const NovaShade = ({c}) => (c.sex === 'f'
  ? <path d="M-60 -190H70V-108C60 -134 44 -144 24 -150C-6 -146 -28 -124 -35 -92C-38 -68 -30 -46 -10 -24L-50 -20Z" fill={c.skinDark} opacity={0.62} />
  : <path d="M-60 -190H70V-106C62 -126 48 -134 30 -138C2 -138 -24 -122 -35 -94C-39 -70 -32 -44 -8 -20L-50 -16Z" fill={c.skinDark} opacity={0.7} />);
/** Lid colour, drawn under the eyes. */
export const NovaLids = ({c, ex}) => <g fill={c.lid ?? c.skinDark} opacity={c.sex === 'f' ? 0.5 : 0.35}><ellipse cx={-16} cy={-87} rx={19 * ex} ry={9} /><ellipse cx={37} cy={-87} rx={15 * ex} ry={8.5} /></g>;
export const NovaNose = ({c}) => (c.sex === 'f'
  ? <g><path d="M23 -58Q28 -50 24.5 -47.5Q21 -46 18 -47.5Q22 -51 23 -58Z" fill={c.skinDark} opacity={0.75} /><path d="M25 -52.5Q27 -48.5 24 -47Q21.5 -46 19.5 -47" stroke={c.line} strokeWidth={1.6} fill="none" strokeLinecap="round" /><circle cx={23.4} cy={-55} r={1.7} fill="#fff" opacity={0.65} /></g>
  : <g><path d="M24 -80L29.5 -53Q25 -46 17 -47.5Q22 -54 22 -64Z" fill={c.skinDark} opacity={0.7} /><path d="M27.4 -63C28.5 -57 31 -54 29 -50.5Q26 -47 20.5 -47.5M14.5 -49.5q-1.4 1.6 .6 2.8" stroke={c.line} strokeWidth={1.7} fill="none" strokeLinecap="round" /></g>);
/** Short boxed beard: soft edge, clean cheeks, open chin patch. */
export const NovaBeard = ({c}) => <g>
  <path d="M-54 -92L-44 -84C-41 -58 -32 -40 -14 -32C-4 -28 0 -36 5 -41C10 -44.5 27 -44.5 32 -41C37 -35 45 -42 50 -60L64 -66V10H-54Z" fill={c.hairColor} opacity={0.26} />
  <path d="M-54 -88L-45 -78C-41 -54 -32 -36 -15 -27C-4 -22 0 -32 5 -38C10 -41.5 27 -41.5 32 -38C36 -31 44 -35 50 -53L64 -60V10H-54Z" fill={c.hairColor} opacity={0.6} />
  <path d="M1 -29C4 -36 32 -36 36 -28C33 -17 27 -17 19 -17C11 -17 4 -18 1 -29Z" fill={c.skin} opacity={0.92} />
  <path d="M-38 -52l5 7M-30 -42l6 6M-20 -33l7 5M-9 -25l6 6M3 -16l2 6M12 -14l0 6M22 -14l0 6M31 -17l-2 6M39 -27l-3 7M45 -38l-3 7" stroke={c.hairLight} strokeWidth={1.3} opacity={0.45} strokeLinecap="round" />
</g>;

/** One painted mass of hair: gradient fill, inner strands, a soft band of gloss. */
const Mass = ({d, id, c, dark = [], light = [], gloss, tones, w = 1.8}) => { const g = tones ?? [c.hairColor, c.hairMid, c.hairTip ?? c.hairMid]; return <g>
  <linearGradient id={`${id}g`} x1="0" y1="0" x2="0.15" y2="1"><stop offset="0" stopColor={g[0]} /><stop offset="0.45" stopColor={g[1]} /><stop offset="1" stopColor={g[2]} /></linearGradient><clipPath id={`${id}c`}><path d={d} /></clipPath>
  <path d={d} fill={`url(#${id}g)`} /><g clipPath={`url(#${id}c)`} fill="none" strokeLinecap="round">{dark.map((p, i) => <path key={i} d={p} stroke={c.hairDeep} strokeWidth={i % 2 ? 2.2 : 5} opacity={i % 2 ? 0.75 : 0.5} />)}{light.map((p, i) => <path key={i} d={p} stroke={c.hairLight} strokeWidth={i % 2 ? 1.6 : 3} opacity={0.55} />)}{gloss && <g><path d={gloss} stroke={c.hairLight} strokeWidth={22} opacity={0.2} /><path d={gloss} stroke={c.hairLight} strokeWidth={12} opacity={0.35} /><path d={gloss} stroke={c.hairGloss ?? '#fff'} strokeWidth={3.4} opacity={0.55} /></g>}</g>
  <path d={d} fill="none" stroke={c.hairLine} strokeWidth={w} strokeLinejoin="round" /></g>; };
const k = (sw, y) => n1(sw * Math.max(0, (y + 130) / 190) ** 2); // sway grows toward the tips

export const novaHair = {
  /** Long glossy waves with curtain bangs. */
  curtain: {
    back: ({c, sw, uid}) => { const a = k(sw, 60); const b = k(sw, 190); return <Mass id={`${uid}hb`} c={c} tones={[c.hairDeep, c.hairColor, c.hairTip]} d={`M-30 -186C-92 -168 -84 -92 -80 -52C-72 -18 ${-116 + a} 4 ${-106 + a} 54C${-98 + a} 88 ${-132 + b} 112 ${-114 + b} 176C${-88 + b} 166 ${-84 + b} 190 ${-64 + b} 198C${-58 + b} 178 ${-40 + b} 196 ${-20 + b} 186C${-10 + a} 120 ${44 + a} 120 ${62 + b * 0.6} 112C${84 + a} 78 ${62 + a} 40 72 2C80 -40 84 -110 60 -160Z`}
      dark={[`M-58 -60C-62 20 ${-78 + a} 60 ${-82 + b} 180`, `M-40 -60C-40 20 ${-62 + a} 90 ${-58 + b} 190`, `M-20 -40C-24 40 ${-40 + a} 90 ${-34 + b} 180`, `M62 -60C58 0 ${52 + a} 50 ${62 + a} 100`]} light={[`M-70 -40C-70 20 ${-90 + a} 50 ${-92 + b} 160`, `M-50 -20C-52 40 ${-72 + a} 90 ${-72 + b} 176`, `M70 -30C66 10 ${62 + a} 40 ${72 + a} 84`]} />; },
    front: ({c, sw, uid}) => { const a = k(sw, -10); const b = k(sw, 40); return <g>
      <Mass id={`${uid}h1`} c={c} d={`M12 -200C56 -206 82 -166 78 -116C77 -84 ${84 + a * 0.5} -62 ${78 + a} -26C${74 + b} -2 ${84 + b} 14 ${78 + b} 40C${62 + b} 20 ${58 + a} -6 60 -36C62 -62 62 -84 58 -104C52 -132 34 -150 12 -162Z`} dark={['M18 -184C52 -176 68 -140 68 -96', `M26 -172C50 -160 62 -130 66 -90C66 -60 68 -30 ${70 + a} 0`]} light={['M30 -190C60 -176 72 -140 72 -104', `M64 -110C70 -70 68 -40 ${72 + a} -10`]} gloss="M28 -168Q56 -160 74 -132" />
      <Mass id={`${uid}h2`} c={c} d={`M16 -200C-38 -212 -82 -174 -78 -112C-76 -76 ${-90 + a * 0.5} -50 ${-82 + a} -14C${-70 + a} 14 ${-104 + b} 40 ${-88 + b} 88C${-58 + b} 70 ${-46 + a} 30 ${-52 + a} -6C${-52 + a * 0.5} -30 -44 -46 -46 -72C-44 -108 -22 -142 16 -162Z`} dark={['M8 -184C-34 -178 -62 -144 -62 -96', `M10 -172C-26 -160 -50 -128 -54 -84C-56 -50 ${-68 + a} -20 ${-68 + a} 20`, `M-70 -110C-72 -66 ${-78 + a} -40 ${-76 + b} 40`]} light={['M0 -192C-42 -184 -70 -150 -70 -104', `M-62 -90C-62 -50 ${-74 + a} -26 ${-72 + b} 26`, 'M4 -178C-22 -166 -42 -142 -50 -112']} gloss="M-72 -130Q-40 -168 6 -174" />
      <path d={`M10 -166C-12 -150 -30 -126 -38 -92M20 -164C34 -152 46 -134 50 -106`} stroke={c.hairColor} strokeWidth={2.6} fill="none" strokeLinecap="round" />
    </g>; },
  },
  /** Sleek high ponytail, loose strands by the face. */
  pony: {
    back: ({c, sw, uid}) => { const a = k(sw, 40) * 1.3; const b = k(sw, 130) * 1.3; return <g>
      <Mass id={`${uid}hb`} c={c} tones={[c.hairColor, c.hairMid, c.hairTip]} d={`M-44 -192C-82 -226 -124 -196 -126 -140C-128 -84 ${-112 + a} -42 ${-126 + a} 8C${-132 + a} 56 ${-118 + b} 86 ${-138 + b} 132C${-104 + b} 122 ${-84 + b} 92 ${-82 + a} 44C${-80 + a} 0 -74 -40 -76 -84C-76 -124 -62 -150 -36 -164Z`} dark={[`M-56 -190C-100 -190 -104 -130 -102 -80C-100 -30 ${-112 + a} 20 ${-116 + b} 110`, `M-52 -178C-86 -170 -90 -120 -88 -70C-86 -20 ${-94 + a} 30 ${-106 + b} 100`]} light={[`M-64 -202C-112 -198 -116 -140 -114 -90C-112 -40 ${-120 + a} 10 ${-122 + b} 90`, `M-60 -176C-82 -150 -84 -110 -82 -60`]} gloss="M-128 -120Q-104 -136 -76 -122" />
      <path d="M-44 -150C-70 -120 -64 -50 -46 -26L-20 -60Z" fill={c.hairDeep} /></g>; },
    front: ({c, sw, uid}) => { const a = k(sw, 0); return <g>
      <Mass id={`${uid}h1`} c={c} d="M-45 -62C-62 -86 -70 -136 -46 -172C-22 -206 44 -210 66 -166C78 -138 70 -106 60 -84C60 -116 48 -142 18 -156C-12 -150 -36 -126 -42 -96C-45 -84 -44 -74 -45 -62Z" dark={['M-52 -80C-56 -120 -50 -160 -36 -180', 'M-44 -100C-40 -136 -38 -160 -38 -184', 'M30 -152C10 -176 -14 -184 -40 -184', 'M62 -110C56 -156 20 -190 -38 -186']} light={['M4 -154C-14 -166 -26 -176 -36 -184', 'M52 -136C36 -170 6 -184 -36 -186', 'M-50 -110C-46 -140 -42 -164 -38 -184']} gloss="M-62 -124C-44 -148 10 -176 66 -142" />
      <path d="M-56 -196Q-40 -206 -34 -184Q-36 -166 -48 -162Q-58 -176 -56 -196Z" fill={c.lip} stroke={c.hairLine} strokeWidth={1.8} /><path d="M-52 -190Q-44 -184 -42 -168" stroke="#fff" strokeWidth={2} opacity={0.5} fill="none" />
      <path d={`M-38 -116C-56 -84 ${-40 + a * 0.5} -48 ${-54 + a} -6C${-62 + a} -36 -58 -74 -50 -104ZM52 -124C70 -92 ${56 + a * 0.5} -62 ${66 + a} -22C${74 + a} -54 74 -92 58 -128Z`} fill={c.hairMid} stroke={c.hairLine} strokeWidth={1.6} strokeLinejoin="round" />
    </g>; },
  },
  /** Soft hijab, pleated at the cheek and crossed over the chest. */
  hijab: {
    back: ({c, sw}) => <path d={`M-30 -196C-88 -184 -92 -96 -78 -40C-70 -4 -92 20 -84 44C-40 70 30 66 46 40C50 10 52 -30 70 -90Z`} fill={c.veilDark} stroke={c.ink} strokeWidth={1.8} transform={`rotate(${n1(sw * 0.05)})`} />,
    front: ({c, sw, uid}) => { const a = k(sw, 40); const d = `M12 -208C66 -210 86 -158 76 -104C72 -74 66 -44 50 -18C42 -4 40 8 52 26C${58 + a} 46 ${40 + a} 66 ${10 + a} 74C${-26 + a} 84 ${-62 + a} 70 ${-74 + a} 46C-80 22 -66 4 -68 -22C-88 -70 -92 -200 12 -208ZM10 -163C-26 -160 -44 -132 -42 -98C-41 -72 -38 -56 -28 -42C-16 -26 0 -14 10 -8C18 -5 24 -9 29 -16C38 -28 46 -42 49 -58C52 -74 51 -92 53 -112C54 -142 38 -165 10 -163Z`; return <g>
      <clipPath id={`${uid}hj`}><path d={d} clipRule="evenodd" /></clipPath><linearGradient id={`${uid}hg`} x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c.veilLight} /><stop offset="0.5" stopColor={c.veil} /><stop offset="1" stopColor={c.veilDark} /></linearGradient>
      <path d={d} fillRule="evenodd" fill={`url(#${uid}hg)`} /><g clipPath={`url(#${uid}hj)`} fill="none" strokeLinecap="round">
        <path d="M-30 -196C-92 -140 -74 -60 -30 -14C-8 8 24 12 60 2L70 40L-100 60L-110 -180Z" fill={c.veilDark} opacity={0.42} />
        {[[-52, 4], [-62, 3], [-74, 5]].map(([x, w], i) => <path key={i} d={`M${14 - i * 4} ${-172 - i * 11}C${x + 6} ${-166 - i * 6} ${x} -96 ${x + 14} -44C${x + 30} ${-8 + i * 8} 10 ${6 + i * 12} 46 ${-4 + i * 12}`} stroke={c.veilDark} strokeWidth={w} opacity={0.75} />)}
        <path d="M20 -174C46 -170 62 -142 60 -104C58 -74 52 -46 36 -18M26 -186C60 -180 72 -142 68 -104" stroke={c.veilDark} strokeWidth={3} opacity={0.7} /><path d="M22 -198C60 -194 78 -150 72 -108M-6 -198C-52 -184 -74 -140 -70 -92" stroke={c.veilLight} strokeWidth={6} opacity={0.75} />
        <path d={`M46 2C10 14 -30 22 ${-60 + a} 44M50 14C14 30 -20 40 ${-44 + a} 62M44 6C20 30 0 50 ${-6 + a} 76`} stroke={c.veilDark} strokeWidth={3} opacity={0.8} />
      </g><path d={d} fill="none" stroke={c.ink} strokeWidth={1.8} /><path d="M10 -163C-26 -160 -44 -132 -42 -98C-41 -72 -38 -56 -28 -42" stroke={c.skinDeep} strokeWidth={4} fill="none" opacity={0.35} transform="translate(3 2)" />
      <circle cx={-58} cy={-40} r={4.6} fill={c.gold} stroke={c.ink} strokeWidth={1} /><circle cx={-59.5} cy={-41.5} r={1.6} fill="#fff" /></g>; },
  },
  /** Centre-parted fringe falling to the brows, short at the nape. */
  twoblock: {
    back: ({c}) => <path d="M-42 -126C-62 -96 -56 -60 -42 -38L-26 -60Z" fill={c.hairDeep} stroke={c.hairLine} strokeWidth={1.6} />,
    front: ({c, sw, uid}) => { const a = sw * 0.12; return <g>
      <path d="M-45 -66C-56 -96 -60 -130 -44 -150L-30 -120C-40 -104 -40 -84 -45 -66ZM57 -96C60 -112 62 -124 58 -140L48 -128C54 -116 55 -106 57 -96Z" fill={c.hairDeep} />
      <Mass id={`${uid}h1`} c={c} d={`M10 -196C44 -212 78 -184 76 -142C75 -122 ${70 + a} -108 ${64 + a} -92C60 -104 56 -112 50 -118C50 -110 ${48 + a} -104 ${45 + a} -100C42 -122 32 -142 12 -158Z`} dark={['M16 -182C44 -172 58 -142 60 -104', 'M16 -170C36 -158 46 -136 48 -108']} light={['M26 -190C54 -180 68 -152 66 -112', 'M30 -172C46 -158 54 -140 56 -118']} gloss="M26 -170Q54 -168 70 -140" />
      <Mass id={`${uid}h2`} c={c} d={`M18 -198C-30 -218 -76 -190 -72 -138C-72 -112 ${-66 + a} -92 ${-54 + a} -72C-52 -84 -50 -94 -46 -102C-44 -94 ${-40 + a} -88 ${-35 + a} -84C-34 -98 -30 -106 -25 -112C-22 -106 ${-18 + a} -101 ${-13 + a} -99C-12 -126 -2 -146 16 -158Z`} dark={['M10 -184C-30 -182 -56 -148 -56 -94', 'M12 -174C-18 -164 -36 -138 -38 -98', 'M14 -168C-4 -156 -16 -136 -18 -110']} light={['M4 -194C-38 -190 -64 -156 -62 -110', 'M8 -180C-22 -172 -44 -144 -46 -110', 'M10 -170C-10 -158 -24 -140 -28 -118']} gloss="M-66 -138Q-34 -172 10 -174" />
    </g>; },
  },
  /** High swept quiff over a clean fade. */
  undercut: {
    front: ({c, sw, uid}) => { const a = sw * 0.08; return <g>
      <path d="M-46 -62C-56 -92 -62 -134 -42 -160L54 -150C64 -138 62 -114 57 -96C55 -112 52 -124 46 -132L-24 -136C-38 -114 -38 -88 -46 -62Z" fill={c.hairMid} opacity={0.9} /><path d="M-46 -62C-50 -74 -54 -88 -55 -102L-38 -104C-40 -90 -42 -76 -46 -62Z" fill={c.skinDark} opacity={0.45} /><path d="M-46 -62C-56 -92 -62 -134 -42 -160" stroke={c.hairLine} strokeWidth={1.6} fill="none" />
      <Mass id={`${uid}h1`} c={c} d={`M-51 -124C-64 -156 -50 -188 -14 -200C22 -214 ${70 + a} -206 ${74 + a} -172C76 -156 68 -140 58 -122C55 -134 46 -144 30 -146C16 -140 2 -146 -10 -140C-22 -136 -34 -138 -51 -124Z`} dark={['M-44 -134C-44 -166 -12 -184 36 -184', 'M-26 -138C-20 -162 12 -176 58 -174', 'M0 -143C10 -158 36 -164 68 -158', 'M30 -146C38 -154 52 -154 66 -144']} light={['M-52 -140C-48 -176 -4 -198 50 -194', 'M-34 -136C-30 -164 8 -182 64 -178', 'M14 -144C24 -154 46 -158 68 -150']} gloss="M-48 -152C-32 -178 14 -192 66 -182" />
    </g>; },
  },
  /** Collar-length loose waves pushed off the face. */
  loose: {
    back: ({c, sw, uid}) => { const a = k(sw, 0); return <Mass id={`${uid}hb`} c={c} tones={[c.hairDeep, c.hairDeep, c.hairColor]} d={`M-36 -170C-76 -140 -68 -80 -66 -48C-66 -24 ${-76 + a} -14 ${-70 + a} 4C${-54 + a} -4 ${-50 + a} 8 ${-34 + a} 2C-26 -20 -24 -60 -24 -90Z`} />; },
    front: ({c, sw, uid}) => { const a = k(sw, -30) * 1.4; return <g>
      <Mass id={`${uid}h1`} c={c} d={`M26 -194C62 -204 84 -172 78 -134C74 -114 ${82 + a} -100 ${70 + a} -74C64 -84 58 -90 58 -104C56 -128 46 -144 30 -156Z`} dark={['M36 -182C60 -170 66 -136 66 -96', 'M34 -168C50 -156 56 -130 62 -96']} light={['M44 -188C70 -172 72 -140 70 -110']} gloss="M40 -172Q62 -166 76 -144" />
      <Mass id={`${uid}h2`} c={c} d={`M36 -196C-8 -222 -78 -200 -74 -142C-72 -118 -86 -108 -80 -84C-76 -66 ${-88 + a} -58 ${-78 + a} -34C${-66 + a} -38 ${-58 + a} -48 -52 -62C-44 -78 -52 -92 -44 -108C-36 -128 -16 -130 -6 -144C6 -154 24 -154 34 -164Z`} dark={['M28 -182C-16 -190 -58 -164 -60 -122C-60 -96 -70 -86 -66 -56', 'M28 -172C-10 -174 -40 -150 -48 -118C-52 -96 -58 -84 -58 -66', 'M30 -166C8 -164 -12 -152 -22 -134']} light={['M26 -192C-24 -200 -68 -172 -68 -130C-68 -106 -78 -96 -74 -66', 'M28 -176C-4 -180 -36 -162 -46 -134', 'M30 -170C12 -168 -6 -160 -16 -146']} gloss="M-68 -144Q-40 -186 28 -182" />
    </g>; },
  },
};

// ── Clothes ──────────────────────────────────────────────────────────────────
export const novaTops = ({Cel, Line, base}) => {
  const torso = (H, f, b = 2) => (f ? `M-14 ${-H}C-30 ${-H + 6} -47 ${-H + 9} -52 ${-H + 26}C-51 -128 -39 -106 -31 -82C-32 -56 -44 -32 -45 ${b}Q0 ${b + 14} 42 ${b}C42 -32 31 -58 28 -82C38 -104 48 -122 47 -138C48 -154 48 -164 45 ${-H + 24}C40 ${-H + 9} 30 ${-H + 6} 20 ${-H}Z`
    : `M-22 ${-H}C-40 ${-H + 7} -68 ${-H + 8} -80 ${-H + 30}C-78 -128 -64 -76 -52 ${b}Q0 ${b + 16} 49 ${b}C56 -76 68 -128 72 ${-H + 30}C63 ${-H + 8} 46 ${-H + 7} 30 ${-H}Z`);
  const Motif = ({x, y, s = 1, c}) => <g transform={`translate(${n1(x)} ${n1(y)}) scale(${s})`}><path d="M0 -9C5 -5 5 2 0 7C-5 2 -5 -5 0 -9Z" fill={c.gold} /><path d="M0 7C-9 5 -11 -1 -9 -5C-4 -4 -1 0 0 7ZM0 7C9 5 11 -1 9 -5C4 -4 1 0 0 7Z" fill={c.gold} opacity={0.7} /></g>;
  /** Floor-length flared dress with a woven border; optional sheer dupatta (c.scarf). */
  const Gown = ({s, c, uid}) => {
    const H = c.body.torso; const w = wobble(s.t * 1.2, 4) * 6; const b = -s.drag * 54 + s.flap * 9; const sit = s.sit > 40;
    const xs = [s.legNear.ankle, s.legFar.ankle, s.legNear.knee, s.legFar.knee].map((p) => p[0] - s.hip[0]); const l = Math.min(...xs, -10) - 62 + Math.min(0, b * 0.6); const r = Math.max(...xs, 10) + 58; const y = c.body.hip - 24;
    const [kx, ky] = [s.legFar.knee[0] - s.hip[0], s.legFar.knee[1] - s.hip[1]]; const [ax, ay] = [s.legFar.ankle[0] - s.hip[0], s.legFar.ankle[1] - s.hip[1]]; const by = ay + 18;
    const skirt = sit ? `M-31 -82C-36 -58 -66 -38 -70 -4C-72 24 -44 46 0 48C50 52 ${kx - 76} ${ky + 50} ${kx - 58} ${ky + 62}C${kx - 62} ${ky + 110} ${ax - 74} ${by - 40} ${ax - 76} ${by}Q${ax} ${by + 14 + w} ${ax + 64} ${by - 2}C${ax + 50} ${by - 60} ${kx + 38} ${ky + 60} ${kx + 28} ${ky + 8}C${kx + 22} ${ky - 26} ${kx - 20} ${ky - 38} ${kx - 60} ${ky - 34}C70 -42 38 -50 28 -82Z`
      : `M-31 -84C-36 -56 -52 -24 -60 20C-76 120 ${l + 22} 240 ${l} ${y}Q${lerp(l, r, 0.16)} ${y + 15 + w} ${lerp(l, r, 0.34)} ${y + 5}T${lerp(l, r, 0.66)} ${y + 6}T${r} ${y - 4}C${r - 20} 240 72 120 56 20C50 -24 34 -56 28 -84Z`;
    const edge = sit ? (o) => `M${ax - 84} ${by - o}Q${ax} ${by + 13 + w - o} ${ax + 74} ${by - 3 - o}` : (o) => `M${l - 6} ${y - o}Q${lerp(l, r, 0.16)} ${y + 14 + w - o} ${lerp(l, r, 0.34)} ${y + 4 - o}T${lerp(l, r, 0.66)} ${y + 5 - o}T${r + 6} ${y - 5 - o}`;
    return <g>
      <Cel d={skirt} id={`${uid}-gs`} fill={c.main} line={c.ink} w={2}>
        {sit ? <g><path d={`M-80 -20C-40 20 40 34 ${kx - 54} ${ky + 34}C${kx - 34} ${ky + 90} ${ax - 36} ${by - 60} ${ax - 34} ${by + 20}H${ax - 100}L${kx - 90} ${ky + 70}L-80 60Z`} fill={c.mainDark} />{[0, 1, 2].map((i) => <path key={i} d={`M${kx - 30 + i * 17} ${ky + 2}C${kx - 22 + i * 14} ${ky + 60} ${ax - 14 + i * 22} ${by - 70} ${ax - 14 + i * 26} ${by + 10}`} stroke={c.mainDark} strokeWidth={6} fill="none" />)}<path d={`M30 -56C60 -42 ${kx - 60} ${ky - 26} ${kx - 14} ${ky - 18}`} stroke={c.mainLight} strokeWidth={8} opacity={0.55} fill="none" strokeLinecap="round" /></g>
          : <g>{[[0, 0.17], [0.31, 0.38], [0.5, 0.57], [0.7, 0.8], [0.92, 1]].map(([p, q], i) => <path key={i} d={`M${lerp(-30, 27, p)} -70C${lerp(-44, 40, p)} 60 ${lerp(l, r, p)} 220 ${lerp(l, r, p) - 4} ${y + 22}H${lerp(l, r, q)}C${lerp(l, r, q)} 220 ${lerp(-44, 40, q)} 60 ${lerp(-30, 27, (p + q) / 2)} -70Z`} fill={c.mainDark} opacity={0.85} />)}{[0.24, 0.44, 0.63].map((p) => <path key={p} d={`M${lerp(-26, 24, p)} -40C${lerp(-40, 40, p)} 90 ${lerp(l, r, p)} 230 ${lerp(l, r, p)} ${y - 30}`} stroke={c.mainLight} strokeWidth={6} opacity={0.5} fill="none" strokeLinecap="round" />)}
            {c.print && range(4).map((j) => range(5).map((i) => { const u = (i + (j % 2 ? 0.25 : 0.6)) / 5; const yy = 40 + j * 66; const q = (yy + 84) / (y + 84); return <Motif key={`${i}${j}`} c={c} x={lerp(lerp(-46, 44, u), lerp(l, r, u), q)} y={yy} s={0.75 + j * 0.1} />; }))}</g>}
        <path d={edge(13)} stroke={c.border ?? c.gold} strokeWidth={24} fill="none" /><path d={edge(28)} stroke={c.gold} strokeWidth={3} fill="none" /><path d={edge(13)} stroke={c.gold} strokeWidth={9} strokeDasharray="5 11" fill="none" /><path d={edge(1)} stroke={c.gold} strokeWidth={3} fill="none" />
      </Cel>
      <Cel d={torso(H, true, -80).replace(/C-32 -56.*?-82C38/, `Q0 -74 28 -82C38`)} id={`${uid}-gt`} fill={c.main} line={c.ink} w={2}>
        <path d={`M-80 ${-H}H-36C-38 -130 -20 -106 -20 -70H-80Z`} fill={c.mainDark} /><path d="M60 -150C42 -126 26 -100 22 -76H60Z" fill={c.mainDark} opacity={0.7} /><Line c={c.ink} d="M-32 -104Q-18 -96 -8 -100M34 -112Q26 -102 16 -100" />
        {c.hair === 'hijab' ? null : <><path d={`M-19 ${-H - 5}C-12 ${-H + 24} 0 ${-H + 38} 10 ${-H + 39}C20 ${-H + 34} 27 ${-H + 18} 27 ${-H - 5}Z`} fill={c.skin} stroke={c.gold} strokeWidth={6} /><path d={`M-18 ${-H - 5}C-12 ${-H + 16} -2 ${-H + 26} 6 ${-H + 28}Q0 ${-H + 10} 27 ${-H + 4}V${-H - 5}Z`} fill={c.skinDark} /><path d={`M-8 ${-H + 6}Q4 ${-H + 27} 10 ${-H + 27}Q17 ${-H + 24} 21 ${-H + 5}`} stroke={c.gold} strokeWidth={1.4} fill="none" /><circle cx={10} cy={-H + 28} r={3} fill={c.lip} stroke={c.gold} strokeWidth={1} /></>}
      </Cel>
      <path d="M-32 -86Q0 -72 29 -86L29 -72Q0 -58 -33 -72Z" fill={c.border ?? c.gold} stroke={c.ink} strokeWidth={1.6} /><path d="M-31 -79Q0 -65 28 -79" stroke={c.gold} strokeWidth={3} strokeDasharray="4 5" fill="none" />
      {c.scarf && <Cel d={`M-51 ${-H + 24}C-42 ${-H + 5} -28 ${-H + 2} -17 ${-H + 5}C-24 -126 ${-44 + b * 0.3} -20 ${-46 + b + w} 150L${-96 + b + w} 138C${-82 + b * 0.4} -10 -62 -120 -51 ${-H + 24}Z`} id={`${uid}-gd`} fill={c.scarf} line={c.ink} w={1.8}><path d={`M-90 ${-H}H-42C-52 -80 ${-70 + b * 0.4} 20 ${-76 + b + w} 160H-140Z`} fill={c.scarfDark} /><Line c={c.ink} d={`M-30 ${-H + 10}C-40 -80 ${-58 + b * 0.3} 0 ${-62 + b + w} 130`} o={0.4} /><path d={`M${-110 + b + w} 118L${-30 + b + w} 132`} stroke={c.gold} strokeWidth={9} /><path d={`M${-110 + b + w} 102L${-30 + b + w} 116`} stroke={c.gold} strokeWidth={2} /></Cel>}
    </g>;
  };
  /** Knee-length coat worn open over a fine-knit turtleneck. */
  const Coat = ({s, c, uid}) => {
    const H = c.body.torso; const f = c.sex === 'f'; const sit = s.sit > 40; const b = -s.drag * 46 + s.flap * 8; const w = wobble(s.t * 1.3, 5) * 4; const e = f ? 0.68 : 1;
    const kn = [s.legNear.knee[0] - s.hip[0], s.legFar.knee[0] - s.hip[0]]; const l = Math.min(...kn, -10) - (f ? 40 : 48) + Math.min(0, b); const r = Math.max(...kn, 10) + (f ? 34 : 44); const y = (sit ? 34 : 176) + s.flap * 5; const [ls, rs] = f ? [-52, 47] : [-81, 73]; const wa = f ? 34 : 58;
    const L = `M${-20 * e - 2} ${-H - 3}C${-38 * e} ${-H + 6} ${ls + 10} ${-H + 8} ${ls} ${-H + 28}C${ls + 2} -128 ${-wa - 6} -100 ${-wa} -74C${-wa - 8} -20 ${(sit ? -60 : l) - 2} 60 ${sit ? -62 : l} ${y}Q${sit ? -44 : l + 24} ${y + 10 + w} ${sit ? -24 : lerp(l, r, 0.36)} ${y + 4}C${-18 * e} 40 ${-10 * e} -60 ${-16 * e} ${-H + 40}Z`;
    const R = `M${30 * e + 2} ${-H - 3}C${44 * e + 2} ${-H + 6} ${rs - 9} ${-H + 8} ${rs} ${-H + 28}C${rs - 2} -128 ${wa} -100 ${wa - 4} -74C${wa} -20 ${sit ? 60 : r - 2} 60 ${sit ? 62 : r} ${y - 4}Q${sit ? 50 : r - 16} ${y + 7 + w} ${sit ? 42 : lerp(l, r, 0.72)} ${y + 3}C${40 * e} 40 ${38 * e} -60 ${33 * e} ${-H + 40}Z`;
    return <g>
      {!sit && <path d={`M${-wa} -60L${l + 8} ${y - 6}H${r - 8}L${wa - 4} -60Z`} fill={c.clothDeep} clipPath={`url(#${uid}-none)`} opacity={0} />}
      <path d={f ? 'M-44 -20H42L44 24Q0 40 -45 24Z' : 'M-52 -12H49L52 28Q0 46 -52 28Z'} fill={c.legs} />
      <Cel d={torso(H, f, -4)} id={`${uid}-ct`} fill={c.top} line={c.ink} w={2}><path d={`M-90 ${-H}H${-20 * e}C${-8 * e} -130 ${-10 * e} -60 ${-12 * e} 20H-90Z`} fill={c.topDark} />{range(7).map((i) => <path key={i} d={`M${-26 + i * 10} ${-H}V20`} stroke={c.topDark} strokeWidth={1.6} opacity={0.6} />)}<Line c={c.ink} d={f ? 'M-4 -76Q10 -70 22 -78' : 'M-6 -60Q12 -52 30 -62M0 -30Q14 -24 28 -32'} o={0.35} /></Cel>
      {[[L, 'l'], [R, 'r']].map(([d, i]) => <Cel key={i} d={d} id={`${uid}-c${i}`} fill={c.main} line={c.ink} w={2}>{i === 'l' ? <><path d={`M-120 ${-H}H${ls + 26}C${-wa - 8} -140 ${-wa + 14} -80 ${-wa + 12} -50C${-wa} 30 ${l + 26} 100 ${l + 24} ${y + 30}H-150Z`} fill={c.mainDark} /><path d={`M${-30 * e} -50C${-32 * e} 30 ${l + 46} 90 ${l + 44} ${y + 20}`} stroke={c.mainDark} strokeWidth={5} fill="none" /></> : <><path d={`M130 ${-H}H${rs - 14}C${wa + 4} -120 ${wa - 16} -70 ${wa - 16} -40C${wa - 10} 40 ${r - 18} 100 ${r - 16} ${y + 30}H140Z`} fill={c.mainDark} /></>}<Line c={c.ink} d={i === 'l' ? `M${-wa - 2} -8L${-wa + 22 * e} -2` : `M${wa - 24 * e} -4L${wa + 2} -10`} /></Cel>)}
      <path d={`M${-20 * e - 3} ${-H - 10}C${-36 * e} ${-H + 4} ${-40 * e} ${-H + 30} ${-42 * e} ${-H + 50}L${-26 * e} ${-H + 56}L${-28 * e} ${-H + 70}L${-12 * e} -64C${-10 * e} -110 ${-12 * e} ${-H + 30} ${-20 * e - 3} ${-H - 10}Z`} fill={c.mainLight} stroke={c.ink} strokeWidth={1.9} strokeLinejoin="round" /><path d={`M${33 * e + 2} ${-H - 10}C${48 * e} ${-H + 4} ${51 * e} ${-H + 28} ${52 * e} ${-H + 48}L${41 * e} ${-H + 54}L${44 * e} ${-H + 68}L${36 * e} -64C${33 * e} -110 ${33 * e} ${-H + 30} ${33 * e + 2} ${-H - 10}Z`} fill={c.main} stroke={c.ink} strokeWidth={1.9} strokeLinejoin="round" />
      <path d={`M${-17 * (f ? 0.8 : 1)} ${-H - 24}Q8 ${-H - 14} ${30 * (f ? 0.9 : 1)} ${-H - 24}L${33 * (f ? 0.9 : 1)} ${-H + 8}Q8 ${-H + 24} ${-21 * (f ? 0.8 : 1)} ${-H + 8}Z`} fill={c.top} stroke={c.ink} strokeWidth={1.9} strokeLinejoin="round" /><path d={`M${-16 * (f ? 0.8 : 1)} ${-H - 20}L${-4} ${-H - 16}V${-H + 14}L${-19 * (f ? 0.8 : 1)} ${-H + 7}Z`} fill={c.topDark} />
      {f && <><path d={`M-4 ${-H + 20}Q4 -116 12 -114Q20 -118 24 ${-H + 18}`} stroke={c.gold} strokeWidth={1.8} fill="none" /><circle cx={12} cy={-110} r={5} fill={c.gold} stroke={c.ink} strokeWidth={1} /></>}
    </g>;
  };
  /** Panjabi under an embroidered waistcoat. */
  const Koti = ({s, c, uid}) => { const H = c.body.torso; const d = `M-22 ${-H + 4}C-36 ${-H + 8} -48 ${-H + 10} -58 ${-H + 18}C-58 -140 -66 -116 -64 -96C-58 -60 -56 -20 -56 10L10 26L14 10L24 24L54 8C54 -30 58 -66 62 -98C60 -120 54 -140 52 ${-H + 18}C46 ${-H + 9} 38 ${-H + 7} 30 ${-H + 4}L16 -120Z`; return <g><base.panjabi s={s} c={c} uid={uid} />
    <Cel d={d} id={`${uid}-kt`} fill={c.vest} line={c.ink} w={2}><path d={`M-90 ${-H}H-44C-50 -130 -42 -60 -36 30H-90Z`} fill={c.vestDark} /><path d="M80 -190L46 -170C42 -110 38 -50 38 30H80Z" fill={c.vestDark} />{range(5).map((j) => range(4).map((i) => <circle key={`${i}${j}`} cx={-44 + i * 28 + (j % 2) * 13} cy={-122 + j * 29} r={2} fill={c.gold} opacity={0.7} />))}<path d="M16 -120V24" stroke={c.ink} strokeWidth={2} />{range(5).map((i) => <circle key={i} cx={22} cy={-106 + i * 25} r={3.4} fill={c.gold} stroke={c.ink} strokeWidth={1} />)}<path d="M-46 -94H-22M36 -100L52 -96" stroke={c.gold} strokeWidth={3.4} /></Cel><path d={`M-22 ${-H + 4}L16 -120L30 ${-H + 4}`} stroke={c.gold} strokeWidth={2.6} fill="none" strokeLinejoin="round" /><path d="M-44 -94l4 -13l10 9l6 -6l-1 10Z" fill={c.pocket ?? '#fff'} stroke={c.ink} strokeWidth={1.3} /></g>; };
  /** Chunky crew-neck sweater with a shirt collar. */
  const Knit = ({s, c, uid}) => { const H = c.body.torso; const d = torso(H, false, 20); return <g>
    <Cel d={d} id={`${uid}-kn`} fill={c.main} line={c.ink} w={2}><path d={`M-100 ${-H}H-52C-58 -140 -44 -70 -40 40H-100Z`} fill={c.mainDark} /><path d={`M90 ${-H}L54 ${-H + 14}C44 -120 38 -60 38 40H90Z`} fill={c.mainDark} />{[-22, 8, 36].map((x) => <g key={x}>{range(11).map((i) => <path key={i} d={`M${x - 7} ${-168 + i * 16}q7 8 14 0M${x - 7} ${-160 + i * 16}q7 -8 14 0`} stroke={c.mainDark} strokeWidth={2.4} fill="none" />)}<path d={`M${x - 11} ${-H}V20M${x + 11} ${-H}V20`} stroke={c.mainLight} strokeWidth={1.8} opacity={0.7} /></g>)}<path d="M-70 10Q0 24 70 8V40H-70Z" fill={c.mainDark} />{range(18).map((i) => <path key={i} d={`M${-56 + i * 6.6} 6V34`} stroke={c.main} strokeWidth={2} />)}<path d={`M-18 ${-H - 6}Q8 ${-H + 48} 34 ${-H - 6}Z`} fill={c.top} stroke={c.mainLight} strokeWidth={10} /><path d={`M-10 ${-H - 6}L9 ${-H + 26}L26 ${-H - 6}Z`} fill={c.skinDark} /></Cel>
    <path d={`M-20 ${-H - 15}C-28 ${-H - 4} -32 ${-H + 4} -34 ${-H + 14}L-6 ${-H + 34}L9 ${-H + 26}C0 ${-H + 14} -12 ${-H} -20 ${-H - 15}Z`} fill={c.top} stroke={c.ink} strokeWidth={1.9} strokeLinejoin="round" /><path d={`M34 ${-H - 15}C42 ${-H - 4} 44 ${-H + 4} 47 ${-H + 13}L24 ${-H + 34}L10 ${-H + 26}C20 ${-H + 14} 30 ${-H} 34 ${-H - 15}Z`} fill={c.topDark} stroke={c.ink} strokeWidth={1.9} strokeLinejoin="round" /></g>; };
  return {gown: Gown, coat: Coat, koti: Koti, knit: Knit};
};
