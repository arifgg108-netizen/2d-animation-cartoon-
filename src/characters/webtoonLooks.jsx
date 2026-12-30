// More hairstyles, clothes and face details for the webtoon style, first used by the cast of the third story.
import React from 'react';
import {lerp, range, wobble} from '../engine/math.js';

const n1 = (v) => Math.round(v * 100) / 100;

export const LOOK_SHAPE = {
  round: 'M-47 -104C-51 -152 -22 -177 10 -176C41 -175 58 -150 56.5 -114C56 -104 54 -96 54.5 -86C56 -68 53 -48 46 -34C39 -20 30 -9 22 -4C16 0 9 0 4 -4C-12 -13 -33 -28 -41 -50C-46 -66 -46 -86 -47 -104Z',
  sharp: 'M-46 -104C-50 -152 -22 -177 10 -176C40 -175 56 -150 55 -114C55 -104 52 -96 53 -88C54 -74 50 -60 43 -47C36 -30 29 -13 22 -5C17 0 11 0 6 -4C-6 -14 -26 -34 -35 -52C-43 -68 -45 -86 -46 -104Z',
  broad: 'M-49 -106C-53 -154 -22 -179 10 -178C43 -177 60 -152 58 -116C57 -106 55 -98 55.5 -88C57 -70 56 -52 53 -38C49 -21 39 -6 29 -1C21 3 10 3 3 0C-13 -6 -36 -21 -44 -42C-48 -62 -49 -86 -49 -106Z',
};

/** Hair for lib = {Locks, ...}; same head space as Webtoon.jsx (face spans x -46..55, y -176..-4). */
export const moreHair = ({Locks}) => ({
  /** Sleek chin-length bob with a soft side fringe. */
  bob: {
    back: ({c, sw}) => <path d={`M-40 -176C-84 -156 -86 -80 -76 -26C${-68 + sw * 0.2} 4 -34 8 0 0C34 6 ${62 + sw * 0.2} -4 64 -30C72 -90 66 -156 40 -182Z`} fill={c.hairDeep} stroke={c.hairLine} strokeWidth={2} />,
    front: ({c, sw}) => (<g>
      <path d="M-48 -70C-74 -120 -60 -196 14 -198C70 -198 78 -140 63 -76C62 -106 58 -128 48 -140C20 -134 -18 -128 -44 -108Z" fill={c.hairColor} stroke={c.hairLine} strokeWidth={2} />
      <Locks c={c} sway={sw * 0.35} shine={[0.2, 0.36]} list={[
        [30, -190, 90, -188, 76, -92, 56, -18, 11, 1], [30, -184, 74, -170, 68, -96, 60, -40, 7, 2],
        [26, -192, -80, -204, -82, -90, -44, -6, 16, 1], [28, -187, -66, -194, -72, -94, -52, -20, 13, 2], [28, -180, -46, -182, -64, -110, -44, -40, 10, 1],
        [32, -188, -10, -182, -36, -150, -46, -106, 14, 1], [34, -188, 14, -176, -10, -146, -32, -116, 13, 2], [36, -188, 32, -172, 18, -146, -8, -124, 11, 1], [36, -186, 54, -172, 60, -146, 56, -112, 8, 2]]} />
    </g>),
  },
  /** Big soft curls to the shoulders. */
  curls: {
    back: ({c, sw}) => <Curls c={c} sw={sw} tone={c.hairDeep} list={range(26).map((i) => { const a = (i / 26) * Math.PI * 2; return [-6 + Math.cos(a) * 82, -62 + Math.sin(a) * 104, 23 + (i % 3) * 3]; }).concat(range(12).map((i) => [-62 + (i % 4) * 38, -120 + Math.floor(i / 4) * 66, 34]))} />,
    front: ({c, sw}) => <g>
      <path d="M-46 -76C-70 -130 -54 -200 14 -202C72 -200 82 -140 64 -88C62 -116 52 -136 34 -146C6 -148 -34 -132 -44 -100Z" fill={c.hairColor} />
      <Curls c={c} sw={sw} tone={c.hairColor} list={[[-52, -84, 17], [-60, -112, 20], [-56, -142, 21], [-40, -168, 22], [-14, -186, 22], [14, -193, 22], [42, -182, 21], [62, -158, 19], [70, -130, 17], [68, -104, 14], [-34, -138, 17], [-14, -156, 18], [10, -164, 17], [34, -156, 17], [50, -136, 14], [-46, -112, 13], [-66, -58, 18], [-72, -28, 20], [-66, 6, 20], [-74, 36, 18], [72, -78, 14], [74, -50, 15], [70, -22, 15], [76, 6, 13]]} />
    </g>,
  },
  /** Centre parting, low bun with a string of jasmine. */
  bun: {
    back: ({c, sw}) => (<g transform={`translate(${n1(sw * 0.05)} 0)`}>
      <circle cx={-76} cy={-62} r={36} fill={c.hairColor} stroke={c.hairLine} strokeWidth={2.2} /><path d="M-104 -72C-94 -92 -66 -94 -54 -76M-108 -56C-98 -36 -72 -30 -56 -42M-92 -62C-86 -76 -70 -76 -66 -64C-66 -54 -80 -50 -84 -58" stroke={c.hairLight} strokeWidth={2.4} fill="none" strokeLinecap="round" opacity={0.75} />
      {c.gajra && range(13).map((i) => { const a = 1.0 + (i / 12) * 4.3; return <circle key={i} cx={n1(-76 + Math.cos(a) * 37)} cy={n1(-62 + Math.sin(a) * 37)} r={7.4} fill="#fffaf0" stroke="#d8c7b4" strokeWidth={1.3} />; })}
    </g>),
    front: ({c, sw}) => (<g>
      <path d="M16 -200C-46 -204 -78 -156 -62 -92C-60 -78 -54 -68 -46 -62C-48 -92 -40 -128 14 -160C46 -146 58 -120 59 -80C78 -120 74 -196 16 -200Z" fill={c.hairColor} stroke={c.hairLine} strokeWidth={2} strokeLinejoin="round" />
      <path d="M12 -186C-26 -180 -50 -148 -54 -100M8 -174C-20 -164 -42 -140 -50 -110M22 -186C48 -180 62 -152 64 -116" stroke={c.hairDeep} strokeWidth={1.8} fill="none" strokeLinecap="round" /><path d="M-6 -186C-36 -176 -54 -150 -58 -122M-2 -180C-26 -172 -42 -156 -50 -138M36 -184C54 -174 64 -156 66 -138" stroke={c.hairLight} strokeWidth={3.4} fill="none" strokeLinecap="round" /><path d="M15 -198L14 -161" stroke={c.skinDark} strokeWidth={2.6} strokeLinecap="round" />
    </g>),
  },
  /** Neat side parting with height over the forehead. */
  sidepart: {
    front: ({c, sw}) => (<g>
      <path d="M-44 -62C-58 -90 -64 -140 -34 -168C2 -196 56 -190 63 -146C65 -124 62 -108 58 -92C57 -108 55 -118 50 -126C24 -138 -10 -138 -32 -124C-42 -106 -40 -88 -44 -62Z" fill={c.hairDeep} stroke={c.hairLine} strokeWidth={2} />
      <Locks c={c} sway={sw * 0.15} shine={[0.22, 0.44]} list={[[-32, -152, -56, -144, -58, -106, -46, -72, 10, 0, 0], [-34, -166, -62, -152, -62, -116, -51, -90, 11, 1, 0],
        [38, -170, 58, -172, 68, -146, 60, -108, 8, 1], [36, -166, 52, -162, 60, -142, 56, -118, 6, 2],
        [38, -164, 14, -206, -60, -200, -56, -126, 15, 1], [40, -160, 18, -196, -40, -192, -46, -132, 13, 2], [42, -156, 24, -182, -18, -180, -34, -130, 12, 1], [44, -152, 30, -170, 4, -168, -16, -130, 10, 2], [46, -148, 38, -158, 22, -156, 6, -130, 7, 1]]} />
    </g>),
  },
  /** Short textured crop with faded sides. */
  crop: {
    front: ({c, sw}) => (<g>
      <path d="M-44 -66C-54 -92 -60 -138 -34 -166C2 -188 54 -182 60 -146C62 -126 61 -112 57 -98C56 -112 54 -120 49 -128L-32 -126C-40 -108 -40 -90 -44 -66Z" fill={c.hairMid} /><path d="M-44 -66C-54 -92 -60 -138 -34 -166M60 -146C62 -126 61 -112 57 -98" stroke={c.hairLine} strokeWidth={1.8} fill="none" />
      <path d="M-47 -128C-52 -164 -20 -186 14 -187C48 -187 65 -166 61 -130C54 -136 48 -132 40 -138C30 -130 22 -138 12 -134C2 -128 -8 -136 -18 -130C-28 -126 -38 -132 -47 -128Z" fill={c.hairColor} stroke={c.hairLine} strokeWidth={1.8} strokeLinejoin="round" />
      <Locks c={c} sway={sw * 0.08} shine={[0.2, 0.5]} list={[[-44, -156, -40, -182, -6, -186, 2, -166, 8, 2], [-20, -174, -8, -194, 22, -192, 26, -170, 9, 1], [8, -178, 20, -194, 48, -188, 50, -164, 9, 2], [-46, -140, -36, -160, -12, -164, -4, -144, 8, 1], [-12, -154, -2, -170, 22, -168, 28, -146, 8, 2], [20, -156, 32, -172, 54, -164, 58, -140, 8, 1]]} />
    </g>),
  },
  /** Longer hair combed back off the forehead, resting on the nape. */
  swept: {
    front: ({c, sw}) => (<g>
      <path d="M-45 -76C-60 -100 -66 -158 -28 -182C14 -202 58 -186 61 -148C62 -130 60 -112 57 -98C55 -122 49 -140 34 -148C6 -154 -24 -142 -36 -114C-42 -102 -42 -90 -45 -76Z" fill={c.hairColor} stroke={c.hairLine} strokeWidth={2} />
      <Locks c={c} sway={sw * 0.3} shine={[0.2, 0.45]} list={[[-36, -124, -56, -116, -60, -96, -52, -70, 9, 0, 0], [52, -142, 60, -196, -42, -206, -64, -122, 13, 1], [44, -146, 38, -196, -46, -190, -60, -92, 13, 2], [34, -149, 14, -186, -46, -172, -52, -78, 12, 1], [20, -151, -8, -170, -42, -146, -48, -84, 10, 2]]} />
    </g>),
  },
});
/** Curls: one shared outline, then a lit ring in each. */
const Curls = ({c, sw, tone, list}) => { const L = list.map(([x, y, r]) => [n1(x + sw * Math.max(0, (y + 130) / 190) ** 2 * 0.8), y, r]); return <g>{L.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r + 1.6} fill={c.hairLine} />)}{L.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={tone} />)}
  {L.map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${(i * 67) % 360})`} fill="none" strokeLinecap="round"><path d={`M${-r * 0.7} ${r * 0.2}A${r * 0.72} ${r * 0.72} 0 1 1 ${r * 0.3} ${r * 0.62}`} stroke={c.hairLine} strokeWidth={1.5} opacity={0.65} /><path d={`M${-r * 0.36} ${r * 0.1}A${r * 0.38} ${r * 0.38} 0 1 1 ${r * 0.2} ${r * 0.3}`} stroke={c.hairLine} strokeWidth={1.3} opacity={0.5} />{tone !== c.hairDeep && <path d={`M${-r * 0.5} ${-r * 0.24}A${r * 0.56} ${r * 0.56} 0 0 1 ${r * 0.3} ${-r * 0.46}`} stroke={c.hairLight} strokeWidth={2.6} opacity={0.8} />}</g>)}</g>; };

/** Drawn on the skin, under eyes and lips. look.beard: 'stubble' | 'full' */
export const Beard = ({c}) => { const k = c.look?.beard; if (!k) return null; const full = k === 'full';
  const d = 'M-54 -96L-45 -90C-42 -62 -34 -48 -16 -39C-6 -35 0 -37 6 -40C12 -44 26 -44 31 -40C38 -37 47 -44 51 -62L64 -70V10H-54Z';
  return full ? <g><path d={d} fill={c.hairColor} opacity={0.3} transform="translate(0 -5)" /><path d={d} fill={c.hairMid} /><path d="M-42 -66C-38 -46 -26 -30 -10 -17M-34 -50C-24 -34 -12 -22 0 -11M50 -52C48 -34 40 -18 32 -8M14 -13L13 -3M22 -13L23 -3M4 -16L4 -6M31 -17L31 -7M8 -38Q16 -41 28 -38" stroke={c.hairLight} strokeWidth={1.6} opacity={0.55} fill="none" strokeLinecap="round" /><path d="M4 -26C10 -34 28 -34 33 -26C28 -17 10 -17 4 -26Z" fill={c.skinDark} /><path d="M9 -22Q18.5 -17 28 -22Q18.5 -19.5 9 -22Z" fill={c.lip} stroke={c.lip} strokeWidth={2} /></g>
    : <path d={d} fill={c.hairColor} opacity={0.24} />;
};
/** Drawn over the eyes. */
export const FaceExtras = ({c, turn}) => <g>
  {c.look?.nosePin && <g><circle cx={16.5} cy={-49} r={2.6} fill={c.gold} stroke={c.line} strokeWidth={0.8} /><circle cx={15.9} cy={-49.8} r={0.9} fill="#fff" /></g>}
  {c.look?.freckles && [[-22, -55], [-15, -51], [-9, -56], [36, -54], [42, -51]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={1.2} fill={c.line} opacity={0.5} />)}
  {c.look?.glasses && <g fill="#dff1ff" fillOpacity={0.14} stroke={c.look.glasses} strokeWidth={3.2} strokeLinejoin="round"><path d="M-37 -92Q-14 -98 7 -92C9 -76 4 -61 -14 -61C-32 -61 -38 -76 -37 -92Z" /><path d={`M${19 - turn} -92Q${38 - turn} -97 ${56 - turn} -91C${57 - turn} -76 ${52 - turn} -62 ${38 - turn} -62C${23 - turn} -62 ${18 - turn} -76 ${19 - turn} -92Z`} /><path d={`M7 -86Q13 -91 ${19 - turn} -86M-37 -87L-50 -82`} fill="none" /><path d="M-28 -88L-20 -70M-21 -90L-14 -74" stroke="#fff" strokeWidth={2.2} opacity={0.45} /></g>}
</g>;

// ── Clothes ──────────────────────────────────────────────────────────────────
export const moreTops = ({Cel, Line}) => {
  const neck = (H, c, depth) => <><path d={`M-16 ${-H - 6}L10 ${-H + depth}L30 ${-H - 6}Z`} fill={c.skin} /><path d={`M-16 ${-H - 6}L-6 ${-H + 14}Q8 ${-H + 26} 26 ${-H + 6}L30 ${-H - 6}Z`} fill={c.skinDark} /></>;
  /** Tailored blazer over a plain top; cut follows the body. */
  const Blazer = ({s, c, uid}) => {
    const H = c.body.torso; const f = c.sex === 'f'; const k = s.flap * 3; const hem = f ? 40 : 34;
    const d = f ? `M-14 ${-H}C-28 ${-H + 7} -44 ${-H + 8} -51 ${-H + 25}C-51 -128 -40 -100 -33 -78C-36 -50 -50 -20 -52 ${hem}Q0 ${hem + 13 + k} 49 ${hem - 2}C48 -20 34 -50 31 -78C40 -102 49 -122 48 -138C49 -154 48 -166 44 ${-H + 23}C40 ${-H + 8} 29 ${-H + 6} 20 ${-H}Z`
      : `M-22 ${-H}C-40 ${-H + 7} -68 ${-H + 8} -81 ${-H + 30}C-79 -128 -64 -76 -54 ${hem}Q0 ${hem + 14 + k} 52 ${hem - 2}C56 -76 68 -128 73 ${-H + 30}C64 ${-H + 8} 46 ${-H + 7} 30 ${-H}Z`;
    const bx = f ? 12 : 16; const by = f ? -84 : -72; const e = f ? 0.72 : 1;
    return (<g>
      <Cel d={d} id={`${uid}-bz`} fill={c.main} line={c.ink}>
        <path d={f ? `M-80 ${-H}H-36C-38 -130 -20 -96 -22 -70C-34 -30 -34 10 -34 60H-80Z` : `M-100 ${-H}H-50C-60 -150 -48 -80 -40 60H-100Z`} fill={c.mainDark} /><path d={f ? 'M60 -150C40 -120 26 -96 24 -76C34 -40 38 0 38 60H70Z' : `M96 ${-H}L52 ${-H + 12}C44 -130 40 -100 36 -60C40 -20 40 20 38 60H96Z`} fill={c.mainDark} />
        <path d={`M${-20 * e - 2} ${-H - 8}L${bx} ${by}L${36 * e} ${-H - 8}Z`} fill={c.top} /><path d={`M${-20 * e - 2} ${-H - 8}L${bx - 3} ${by - 10}L${-4 * e} ${-H + 20}Z`} fill={c.topDark} />{neck(H, c, f ? 40 : 34)}
        {c.shirtCollar && <><path d={`M-14 ${-H - 8}L-10 ${-H + 26}L10 ${-H + 38}L-4 ${-H + 6}Z`} fill={c.top} stroke={c.ink} strokeWidth={1.8} /><path d={`M32 ${-H - 8}L32 ${-H + 24}L12 ${-H + 38}L24 ${-H + 8}Z`} fill={c.top} stroke={c.ink} strokeWidth={1.8} /><Line c={c.ink} d={`M12 ${-H + 38}L${bx} ${by}`} /></>}
        <path d={`M${bx} ${by}C${bx + 5} -40 ${bx + 4} 10 ${bx - 6} ${hem + 20}`} stroke={c.ink} strokeWidth={2} fill="none" /><circle cx={bx + 7} cy={by + 18} r={3.8} fill={c.gold} stroke={c.ink} strokeWidth={1.3} /><circle cx={bx + 9} cy={by + 48} r={3.8} fill={c.gold} stroke={c.ink} strokeWidth={1.3} />
        <Line c={c.ink} d={f ? 'M-40 -14L-16 -10M28 -10L44 -14M-34 -62Q-24 -56 -16 -60' : 'M-46 -10L-16 -6M34 -8L50 -12M-52 -112C-44 -104 -40 -102 -34 -102M42 -134L58 -138'} />
      </Cel>
      <path d={`M${-19 * e - 3} ${-H - 10}C${-32 * e} ${-H + 8} ${-34 * e} ${-H + 26} ${-34 * e} ${-H + 44}L${-20 * e} ${-H + 48}L${-22 * e} ${-H + 60}L${bx} ${by}C${-2 * e} ${-H + 60} ${-12 * e} ${-H + 24} ${-19 * e - 3} ${-H - 10}Z`} fill={c.mainLight} stroke={c.ink} strokeWidth={2.2} strokeLinejoin="round" /><path d={`M${34 * e} ${-H - 10}C${45 * e} ${-H + 8} ${47 * e} ${-H + 24} ${47 * e} ${-H + 42}L${36 * e} ${-H + 47}L${38 * e} ${-H + 58}L${bx} ${by}C${26 * e} ${-H + 60} ${32 * e} ${-H + 24} ${34 * e} ${-H - 10}Z`} fill={c.main} stroke={c.ink} strokeWidth={2.2} strokeLinejoin="round" />
    </g>);
  };
  /** Open denim jacket over a tee. */
  const Jacket = ({s, c, uid}) => {
    const H = c.body.torso; const k = s.flap * 3;
    const tee = `M-22 ${-H}C-40 ${-H + 7} -60 ${-H + 9} -70 ${-H + 30}C-70 -128 -58 -76 -48 4Q0 ${18 + k} 46 4C52 -76 60 -128 64 ${-H + 30}C58 ${-H + 9} 46 ${-H + 7} 30 ${-H}Z`;
    const L = `M-20 ${-H - 2}C-40 ${-H + 7} -68 ${-H + 8} -81 ${-H + 30}C-79 -128 -66 -76 -56 2L${-14 - k} 8C-10 -50 -10 -110 -18 ${-H + 40}Z`; const R = `M30 ${-H - 2}C46 ${-H + 7} 64 ${-H + 8} 73 ${-H + 30}C70 -128 60 -76 53 2L${36 + k} 6C38 -50 40 -110 34 ${-H + 40}Z`;
    return (<g>
      <path d="M-49 -6H47L50 26Q0 44 -50 26Z" fill={c.legs} />
      <Cel d={tee} id={`${uid}-te`} fill={c.top} line={c.ink}><path d="M-90 -220H-22C-8 -150 -8 -60 -8 30H-90Z" fill={c.topDark} /><path d={`M-16 ${-H - 6}Q8 ${-H + 44} 32 ${-H - 6}Z`} fill={c.skinDark} /><path d={`M-17 ${-H - 2}Q8 ${-H + 48} 33 ${-H - 2}`} stroke={c.ink} strokeWidth={2} fill="none" /><Line c={c.ink} d="M4 -40Q14 -34 28 -40M0 -14Q14 -8 30 -16" /></Cel>
      {[[L, 'l'], [R, 'r']].map(([d, i]) => <Cel key={i} d={d} id={`${uid}-j${i}`} fill={c.main} line={c.ink}>{i === 'l' ? <><path d={`M-100 ${-H}H-56C-64 -140 -50 -70 -44 30H-100Z`} fill={c.mainDark} /><path d="M-60 -132H-22V-126H-60ZM-52 -120H-26V-92L-39 -84L-52 -92Z" fill={c.mainDark} stroke={c.ink} strokeWidth={1.6} /><circle cx={-39} cy={-112} r={2.6} fill={c.gold} /></> : <><path d={`M90 ${-H}H58C54 -120 46 -60 46 30H90Z`} fill={c.mainDark} /><path d="M40 -120H56V-94L48 -86L40 -94Z" fill={c.mainDark} stroke={c.ink} strokeWidth={1.6} /></>}<path d={i === 'l' ? 'M-22 -170C-14 -110 -14 -50 -19 6' : 'M38 -170C44 -110 42 -50 41 6'} stroke={c.mainLight} strokeWidth={1.8} strokeDasharray="5 4" fill="none" />{[-140, -106, -72, -38, -8].map((y) => <circle key={y} cx={i === 'l' ? -17 : 38.5} cy={y} r={2.6} fill={c.gold} stroke={c.ink} strokeWidth={0.9} />)}<path d="M-80 -12H80" stroke={c.mainLight} strokeWidth={1.8} strokeDasharray="5 4" /></Cel>)}
      <path d={`M-20 ${-H - 14}C-34 ${-H - 2} -38 ${-H + 10} -40 ${-H + 24}L-16 ${-H + 44}C-14 ${-H + 24} -16 ${-H + 6} -20 ${-H - 14}Z`} fill={c.mainLight} stroke={c.ink} strokeWidth={2.2} strokeLinejoin="round" /><path d={`M34 ${-H - 14}C46 ${-H - 2} 50 ${-H + 10} 52 ${-H + 22}L34 ${-H + 44}C32 ${-H + 24} 32 ${-H + 6} 34 ${-H - 14}Z`} fill={c.main} stroke={c.ink} strokeWidth={2.2} strokeLinejoin="round" />
    </g>);
  };
  /** Knee-length garment: panjabi for men, straight embroidered kurti for women. */
  const long = (s, c) => { const kn = [s.legNear.knee[0] - s.hip[0], s.legFar.knee[0] - s.hip[0]]; const b = -s.drag * 34 + s.flap * 6; const f = c.sex === 'f'; return {b, l: Math.min(...kn, -8) - (f ? 34 : 44) + Math.min(0, b), r: Math.max(...kn, 8) + (f ? 32 : 42), y: (f ? 170 : 158) + s.flap * 5, w: wobble(s.t * 1.3, 5) * 4}; };
  const Seated = ({s, c, uid, wide, trim}) => { const x = s.legNear.knee[0] - s.hip[0]; const y = s.legNear.knee[1] - s.hip[1]; const a = wide ? 54 : 45; const w = wobble(s.t * 1.2, 4) * 2;
    return <Cel d={`M${-a} -24C${-a - 14} 4 ${-a - 10} 34 -20 40C20 46 ${x - 50} ${y + 46} ${x - 30} ${y + 52}L${x - 26} ${y + 84 + w}Q${x + 4} ${y + 92 + w} ${x + 34} ${y + 82}C${x + 38} ${y + 30} ${x + 36} ${y - 22} ${x - 4} ${y - 34}C${x - 50} ${y - 38} 66 -44 ${wide ? 50 : 40} -36C24 -30 -30 -34 ${-a} -24Z`} id={`${uid}-lp`} fill={c.main} line={c.ink}><path d={`M${-a - 20} -10C-30 18 30 26 ${x - 30} ${y + 22}C${x - 10} ${y + 40} ${x - 4} ${y + 70} ${x - 2} ${y + 100}H${x - 60}L-80 70Z`} fill={c.mainDark} /><Line c={c.ink} d={`M-30 -14C0 0 40 -4 70 -10M10 14Q50 22 90 14M${x - 30} ${y - 10}Q${x - 6} ${y + 4} ${x} ${y + 30}`} /><path d={`M${x - 40} ${y + 74 + w}Q${x + 4} ${y + 82 + w} ${x + 50} ${y + 71}`} stroke={trim} strokeWidth={wide ? 3 : 11} fill="none" /></Cel>; };
  const Panjabi = ({s, c, uid}) => { const H = c.body.torso; const {l, r, y, w} = long(s, c);
    const d = `M-22 ${-H}C-40 ${-H + 7} -66 ${-H + 9} -78 ${-H + 30}C-76 -128 -62 -76 -54 -8C-54 50 ${l + 4} 100 ${l} ${y}Q${(l + r) / 2} ${y + 13 + w} ${r} ${y - 4}C${r - 4} 100 52 50 50 -8C56 -76 66 -128 70 ${-H + 30}C62 ${-H + 9} 46 ${-H + 7} 30 ${-H}Z`;
    const sit = s.sit > 40; const D = sit ? `M-22 ${-H}C-40 ${-H + 7} -66 ${-H + 9} -78 ${-H + 30}C-76 -128 -62 -76 -54 -8Q0 16 50 -8C56 -76 66 -128 70 ${-H + 30}C62 ${-H + 9} 46 ${-H + 7} 30 ${-H}Z` : d;
    return (<g>{sit && <Seated s={s} c={c} uid={uid} wide trim={c.gold} />}<Cel d={D} id={`${uid}-pj`} fill={c.main} line={c.ink}>
      <path d={`M-100 ${-H}H-48C-60 -140 -44 -70 -38 0C-38 60 ${l + 26} 110 ${l + 22} ${y + 20}H${l - 40}Z`} fill={c.mainDark} /><path d={`M96 ${-H}L52 ${-H + 12}C42 -120 38 -60 36 0C38 60 ${r - 18} 110 ${r - 16} ${y + 20}H${r + 40}Z`} fill={c.mainDark} />{[0.42, 0.6].map((k) => <path key={k} d={`M${lerp(-38, 38, k)} -10Q${lerp(-40, 42, k)} 70 ${lerp(l, r, k)} ${y + 12}`} stroke={c.mainDark} strokeWidth={5} fill="none" />)}
      <path d={`M-3 ${-H - 4}L3 -62H27L28 ${-H - 4}Z`} fill={c.mainLight} stroke={c.gold} strokeWidth={2.4} />{range(5).map((i) => <g key={i}><circle cx={15} cy={-H + 26 + i * 23} r={3} fill={c.gold} stroke={c.ink} strokeWidth={0.9} /><path d={`M4 ${-H + 37 + i * 23}l4 -5l4 5M19 ${-H + 37 + i * 23}l4 -5l4 5`} stroke={c.gold} strokeWidth={1.6} fill="none" /></g>)}
      <path d={`M-14 ${-H - 8}L13 ${-H + 24}L30 ${-H - 8}Z`} fill={c.skinDark} /><Line c={c.ink} d="M-52 -14C-40 -10 -28 -18 -20 -30M46 -30C38 -26 34 -32 32 -40M-58 -120C-50 -112 -44 -110 -38 -110" /><path d={`M${l - 8} ${y - 10}Q${(l + r) / 2} ${y + 3 + w} ${r + 8} ${y - 14}`} stroke={c.gold} strokeWidth={3} fill="none" />
    </Cel><path d={`M-20 ${-H - 15}C-26 ${-H - 4} -26 ${-H + 4} -24 ${-H + 10}L12 ${-H + 26}C0 ${-H + 14} -12 ${-H + 2} -20 ${-H - 15}Z`} fill={c.mainLight} stroke={c.ink} strokeWidth={2.2} strokeLinejoin="round" /><path d={`M33 ${-H - 15}C39 ${-H - 4} 38 ${-H + 4} 36 ${-H + 10}L15 ${-H + 26}C23 ${-H + 14} 30 ${-H + 2} 33 ${-H - 15}Z`} fill={c.main} stroke={c.ink} strokeWidth={2.2} strokeLinejoin="round" /></g>); };
  const Kurti = ({s, c, uid}) => { const H = c.body.torso; const {b, l, r, y, w} = long(s, c);
    const d = `M-14 ${-H}C-28 ${-H + 7} -43 ${-H + 9} -49 ${-H + 25}C-49 -128 -38 -104 -31 -80C-32 -54 -46 -30 -45 4C-46 60 ${l + 6} 110 ${l} ${y}Q${(l + r) / 2} ${y + 14 + w} ${r} ${y - 4}C${r - 6} 110 44 60 42 4C42 -30 30 -56 28 -80C38 -102 48 -122 46 -138C47 -154 46 -164 43 ${-H + 24}C39 ${-H + 9} 29 ${-H + 6} 20 ${-H}Z`;
    const sit = s.sit > 40; const D = sit ? `M-14 ${-H}C-28 ${-H + 7} -43 ${-H + 9} -49 ${-H + 25}C-49 -128 -38 -104 -31 -80C-32 -54 -46 -30 -45 -6Q0 14 42 -8C42 -30 30 -56 28 -80C38 -102 48 -122 46 -138C47 -154 46 -164 43 ${-H + 24}C39 ${-H + 9} 29 ${-H + 6} 20 ${-H}Z` : d;
    return (<g>{sit && <Seated s={s} c={c} uid={uid} trim={c.yoke} />}<Cel d={D} id={`${uid}-ku`} fill={c.main} line={c.ink}>
      <path d={`M-70 ${-H}H-32C-36 -120 -18 -90 -20 -60C-34 0 ${l + 28} 110 ${l + 24} ${y + 20}H${l - 30}Z`} fill={c.mainDark} />{[0.4, 0.58, 0.76].map((k) => <path key={k} d={`M${lerp(-28, 28, k)} -58Q${lerp(-38, 40, k)} 50 ${lerp(l, r, k)} ${y + 12}`} stroke={c.mainDark} strokeWidth={5} fill="none" />)}
      <path d={`M-19 ${-H - 2}C-24 -140 -8 -108 9 -96C24 -108 32 -140 27 ${-H - 2}Z`} fill={c.yoke} stroke={c.gold} strokeWidth={2.6} />{range(4).map((i) => <g key={i} transform={`translate(9 ${-150 + i * 14})`}><circle r={2.6} fill={c.gold} /><path d="M-6 0Q-12 -6 -17 -1Q-12 4 -6 0ZM6 0Q12 -6 15 -1Q12 4 6 0Z" fill={c.gold} opacity={0.85} transform={`scale(${1 - i * 0.2})`} /></g>)}
      <path d={`M-18 ${-H - 5}C-10 ${-H + 24} 2 ${-H + 38} 9 ${-H + 38}C18 ${-H + 36} 26 ${-H + 20} 26 ${-H - 5}Z`} fill={c.skin} /><path d={`M-18 ${-H - 5}Q-8 ${-H + 22} 27 ${-H + 4}V${-H - 5}Z`} fill={c.skinDark} />
      {range(7).map((i) => <g key={i} transform={`translate(${n1(lerp(l + 8, r - 8, i / 6))} ${n1(y - 30 + Math.sin((i / 6) * Math.PI) * 9)})`}><path d="M0 -9C6 -4 6 4 0 9C-6 4 -6 -4 0 -9Z" fill={c.gold} /></g>)}<path d={`M${l - 6} ${y - 6}Q${(l + r) / 2} ${y + 8 + w} ${r + 6} ${y - 10}`} stroke={c.yoke} strokeWidth={14} fill="none" /><path d={`M${l - 6} ${y - 15}Q${(l + r) / 2} ${y - 1 + w} ${r + 6} ${y - 19}`} stroke={c.gold} strokeWidth={2.4} fill="none" />
    </Cel>{c.scarf && <Cel d={`M-48 ${-H + 24}C-40 ${-H + 6} -26 ${-H + 3} -16 ${-H + 6}C-24 -120 ${-34 + b * 0.3} -20 ${-30 + b + w} 118L${-66 + b + w} 112C${-62 + b * 0.4} -10 -56 -120 -48 ${-H + 24}Z`} id={`${uid}-ks`} fill={c.scarf} line={c.ink}><path d={`M-70 ${-H}H-40C-48 -80 ${-56 + b * 0.4} 20 ${-52 + b + w} 130H-100Z`} fill={c.scarfDark} /><path d={`M${-76 + b + w} 98L${-20 + b + w} 104`} stroke={c.gold} strokeWidth={6} /></Cel>}</g>); };
  return {blazer: Blazer, jacket: Jacket, panjabi: Panjabi, kurti: Kurti};
};
