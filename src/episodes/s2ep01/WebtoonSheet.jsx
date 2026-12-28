// The leads in the webtoon-drama style. page 0 = both full length, 1 = portraits, 2 = expressions, 3 = movement test. Not part of any film.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Glow, Gradient} from '../../backgrounds/parts.jsx';
import {Character} from '../../characters/Character.jsx';
import {range, rng} from '../../engine/math.js';
import {solve} from '../../engine/rig.js';
import {WEBTOON as REAL} from './webtoon.js';

const Fig = ({id, uid, act, t}) => <Character cast={REAL[id]} pose={solve('-', REAL[id], {x: [[0, 0]], look: [[0, [0.3, 0]]], ...act}, t, 0)} groundY={0} uid={uid} />;
const r0 = rng(12);
const TOWERS = range(18).map((i) => ({x: -200 + i * 84 + r0() * 20, w: 70 + r0() * 50, h: 170 + r0() * 330, win: range(26).map(() => [r0(), r0(), r0()])}));
/** Rooftop at dusk: glowing sky, lit city, string lights. */
const wire = (x) => 280 + Math.sin(x / 142 + 0.3) * 46;
const Evening = ({soft}) => (
  <g style={soft ? {filter: 'blur(9px)'} : undefined}>
    <Gradient id="rs" stops={[[0, '#2b2a5e'], [0.35, '#7a4a86'], [0.6, '#e8806e'], [0.76, '#ffc27a'], [1, '#ffdf9c']]} /><rect x={-200} width={1500} height={1920} fill="url(#rs)" />
    <Glow id="rg" x={600} y={1240} r={620} color="#fff0c0" opacity={0.85} />
    {[[160, 420, 260], [820, 560, 330], [420, 760, 300], [960, 900, 240]].map(([x, y, w], i) => <path key={i} d={`M${x - w} ${y}C${x - w * 0.6} ${y - 34} ${x - w * 0.3} ${y - 20} ${x - w * 0.1} ${y - 40}C${x + w * 0.2} ${y - 60} ${x + w * 0.5} ${y - 14} ${x + w} ${y}Z`} fill="#ffc9a8" opacity={0.28} />)}
    {TOWERS.map((b, i) => <g key={i}><rect x={b.x} y={1500 - b.h} width={b.w} height={b.h + 700} fill={i % 2 ? '#5a3a6e' : '#6d4578'} />{b.win.map(([u, v, q], k) => <rect key={k} x={b.x + 10 + Math.floor(u * 4) * ((b.w - 20) / 4)} y={1515 - b.h + Math.floor(v * 12) * 28} width={8} height={13} fill="#ffd98c" opacity={0.35 + q * 0.6} />)}</g>)}
    <path d={`M${range(60).map((i) => `${-200 + i * 26} ${wire(-200 + i * 26)}`).join('L')}`} stroke="#2a1c3c" strokeWidth={4} fill="none" />{range(17).map((i) => { const x = -168 + i * 88; const y = wire(x) + 14; return <g key={i}><circle cx={x} cy={y} r={30} fill="#ffdb8a" opacity={0.25} /><circle cx={x} cy={y} r={10} fill="#fff3c8" /></g>; })}
  </g>
);
const Floor = () => <g><path d="M-200 1600H1300V2300H-200Z" fill="#4a2f52" /><path d="M-200 1600H1300V1622H-200Z" fill="#8a5470" /><path d="M-200 1622H1300V1650H-200Z" fill="#33203f" opacity={0.6} /></g>;
/** Movement test: walk in, meet, react; then a close-up of each. */
const Walk = ({t}) => {
  const cut = t < 5.2 ? 0 : t < 7.7 ? 1 : 2;
  const M = {x: [[0, 90, 130], [1.8, 330, 130]], emotion: [[0, 'neutral'], [2.4, 'warm', 0.5], [3.6, 'hurt', 0.6], [5.6, 'crying', 0.8]], near: [[0, 'relax'], [3.4, 'heart', 0.5]], far: [[0, 'relax']], tilt: [[0, 0], [3.6, 5, 0.6]], look: [[0, [0.3, 0]], [6.4, [0.2, 0.7], 0.4], [7, [0.4, 0], 0.3]]};
  const A = {x: [[0, 1000, 130], [1.9, 760, 130]], facing: [[0, -1]], emotion: [[0, 'neutral'], [2.6, 'casual', 0.5], [3.8, 'pleading', 0.5], [8.2, 'guilty', 0.6], [9.2, 'warm', 0.7]], near: [[0, 'relax']], far: [[0, 'relax'], [2.9, 'explain', 0.5], [4, 'plead', 0.5], [7, 'relax', 0.5]], look: [[0, [0.3, 0]]], tilt: [[0, 0], [8.2, -5, 0.6], [9.2, 3, 0.6]]};
  const draw = (id, act, k = 1) => <Character cast={REAL[id]} pose={solve('-', REAL[id], act, t, 0)} groundY={0} uid={`w${id}`} />;
  const push = 1 + (t - [0, 5.2, 7.7][cut]) * 0.012;
  if (cut === 0) return <g transform={`translate(540 1000) scale(${push}) translate(-540 -1000)`}><Floor /><g transform="translate(0 1770) scale(1.35) translate(-140 0)">{draw('mehrin', M)}{draw('arian', A)}</g></g>;
  const [id, act, x, z] = cut === 1 ? ['mehrin', M, 330, 3.3] : ['arian', A, 760, 3.2];
  return <g transform={`translate(540 900) scale(${push}) translate(-540 -900)`}><g transform={`translate(540 ${cut === 1 ? 2980 : 3040}) scale(${z}) translate(${-x} 0)`}>{draw(id, act)}</g></g>;
};
const EM = ['neutral', 'warm', 'angry', 'crying', 'shocked', 'suspicious', 'laugh', 'broken'];
export const WebtoonSheet = ({page = 0}) => {
  const t = useCurrentFrame() / 30 + 3.2;
  return (
    <AbsoluteFill style={{background: '#2b2a5e'}}><svg viewBox="0 0 1080 1920">
      <Evening soft={page === 1 || (page === 3 && t > 8.4)} />
      {page === 0 && <><Floor /><g transform="translate(300 1770) scale(1.62)"><Fig id="mehrin" uid="r1" t={t} act={{emotion: [[0, 'warm']], near: [[0, 'relax']], far: [[0, 'relax']], tilt: [[0, -2]]}} /></g><g transform="translate(790 1780) scale(1.62)"><Fig id="arian" uid="r2" t={t} act={{facing: [[0, -1]], emotion: [[0, 'casual']], near: [[0, 'pocket']], far: [[0, 'relax']], tilt: [[0, 3]]}} /></g></>}
      {page === 3 && <Walk t={t - 3.2} />}
      {page === 1 && <><g transform="translate(520 3560) scale(4.6)"><Fig id="mehrin" uid="r3" t={t} act={{emotion: [[0, 'warm']]}} /></g><g opacity={1}><rect y={960} width={1080} height={960} fill="#3a3566" /><Glow id="rg2" x={560} y={1380} r={620} color="#ffd9a6" opacity={0.45} /><g transform="translate(520 4860) scale(4.7)"><Fig id="arian" uid="r4" t={t} act={{emotion: [[0, 'neutral']]}} /></g></g></>}
      {page === 2 && EM.map((e, i) => ['mehrin', 'arian'].map((id, j) => <svg key={e + id} x={8 + (i % 4) * 268} y={8 + (Math.floor(i / 4) * 2 + j) * 478} width={260} height={468} viewBox={`-95 ${id === 'arian' ? -850 : -806} 190 342`}><rect x={-95} y={-850} width={190} height={500} fill={j ? '#8fa6c4' : '#d9a988'} /><Fig id={id} uid={`e${i}${j}`} t={t} act={{emotion: [[0, e]]}} /></svg>))}
    </svg></AbsoluteFill>
  );
};
