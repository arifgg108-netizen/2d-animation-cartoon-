// Style test for the realistic look. page 0 = both full length, 1 = portraits, 2 = expressions, 3 = movement test. Not part of any film.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Glow, Gradient} from '../../backgrounds/parts.jsx';
import {Character} from '../../characters/Character.jsx';
import {range, rng} from '../../engine/math.js';
import {solve} from '../../engine/rig.js';
import {REAL} from './real.js';

const Fig = ({id, uid, act, t}) => <Character cast={REAL[id]} pose={solve('-', REAL[id], {x: [[0, 0]], look: [[0, [0.3, 0]]], ...act}, t, 0)} groundY={0} uid={uid} />;
const Evening = () => <><Gradient id="rs" stops={[[0, '#1f2a44'], [0.5, '#6b5a73'], [0.78, '#c98a6a'], [1, '#4a3a3c']]} /><rect width={1080} height={1920} fill="url(#rs)" />{range(26).map((i) => { const r = rng(i + 3); return <circle key={i} cx={r() * 1080} cy={300 + r() * 1000} r={20 + r() * 60} fill={['#ffcf8a', '#ff9f6e', '#ffe6b8'][i % 3]} opacity={0.08 + r() * 0.16} style={{filter: 'blur(5px)'}} />; })}<Glow id="rg" x={540} y={760} r={760} color="#ffd9a6" opacity={0.4} /></>;
/** Movement test: walk in, meet, react; then a close-up of each. */
const Walk = ({t}) => {
  const cut = t < 5.2 ? 0 : t < 7.7 ? 1 : 2;
  const M = {x: [[0, -40, 175], [2.2, 330, 175]], emotion: [[0, 'neutral'], [2.4, 'warm', 0.5], [3.6, 'hurt', 0.6], [5.6, 'crying', 0.8]], near: [[0, 'relax'], [3.4, 'heart', 0.5]], far: [[0, 'relax']], tilt: [[0, 0], [3.6, 5, 0.6]], look: [[0, [0.3, 0]], [6.4, [0.2, 0.7], 0.4], [7, [0.4, 0], 0.3]]};
  const A = {x: [[0, 1130, 175], [2.3, 760, 175]], facing: [[0, -1]], emotion: [[0, 'neutral'], [2.6, 'casual', 0.5], [3.8, 'pleading', 0.5], [8.2, 'guilty', 0.6], [9.2, 'warm', 0.7]], near: [[0, 'relax']], far: [[0, 'relax'], [2.9, 'explain', 0.5], [4, 'plead', 0.5], [7, 'relax', 0.5]], look: [[0, [0.3, 0]]], tilt: [[0, 0], [8.2, -5, 0.6], [9.2, 3, 0.6]]};
  const draw = (id, act, k = 1) => <Character cast={REAL[id]} pose={solve('-', REAL[id], act, t, 0)} groundY={0} uid={`w${id}`} />;
  const push = 1 + (t - [0, 5.2, 7.7][cut]) * 0.012;
  if (cut === 0) return <g transform={`translate(540 1000) scale(${push}) translate(-540 -1000)`}><path d="M-200 1690H1280V2200H-200Z" fill="#2e2528" /><g transform="translate(0 1770) scale(1.35) translate(-140 0)">{draw('mehrin', M)}{draw('arian', A)}</g></g>;
  const [id, act, x, z] = cut === 1 ? ['mehrin', M, 330, 3.3] : ['arian', A, 760, 3.2];
  return <g transform={`translate(540 900) scale(${push}) translate(-540 -900)`}><g transform={`translate(540 ${cut === 1 ? 2980 : 3040}) scale(${z}) translate(${-x} 0)`}>{draw(id, act)}</g></g>;
};
const EM = ['neutral', 'warm', 'angry', 'crying', 'shocked', 'suspicious', 'laugh', 'broken'];
export const RealSheet = ({page = 0}) => {
  const t = useCurrentFrame() / 30 + 3.2;
  return (
    <AbsoluteFill style={{background: '#1f2a44'}}><svg viewBox="0 0 1080 1920">
      <Evening />
      {page === 0 && <><path d="M0 1690H1080V1920H0Z" fill="#2e2528" /><g transform="translate(300 1770) scale(1.62)"><Fig id="mehrin" uid="r1" t={t} act={{emotion: [[0, 'warm']], near: [[0, 'relax']], far: [[0, 'relax']], tilt: [[0, -2]]}} /></g><g transform="translate(790 1780) scale(1.62)"><Fig id="arian" uid="r2" t={t} act={{facing: [[0, -1]], emotion: [[0, 'casual']], near: [[0, 'pocket']], far: [[0, 'relax']], tilt: [[0, 3]]}} /></g></>}
      {page === 3 && <Walk t={t - 3.2} />}
      {page === 1 && <><g transform="translate(520 3560) scale(4.6)"><Fig id="mehrin" uid="r3" t={t} act={{emotion: [[0, 'warm']]}} /></g><g opacity={1}><rect y={960} width={1080} height={960} fill="#33405e" /><Glow id="rg2" x={560} y={1380} r={620} color="#ffd9a6" opacity={0.45} /><g transform="translate(520 4860) scale(4.7)"><Fig id="arian" uid="r4" t={t} act={{emotion: [[0, 'neutral']]}} /></g></g></>}
      {page === 2 && EM.map((e, i) => ['mehrin', 'arian'].map((id, j) => <svg key={e + id} x={8 + (i % 4) * 268} y={8 + (Math.floor(i / 4) * 2 + j) * 478} width={260} height={468} viewBox={`-95 ${id === 'arian' ? -850 : -806} 190 342`}><rect x={-95} y={-850} width={190} height={500} fill={j ? '#8fa6c4' : '#d9a988'} /><Fig id={id} uid={`e${i}${j}`} t={t} act={{emotion: [[0, e]]}} /></svg>))}
    </svg></AbsoluteFill>
  );
};
