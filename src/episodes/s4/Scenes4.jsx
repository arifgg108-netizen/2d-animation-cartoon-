// Look test for the fourth story: the new cast in the new sets, two people to a set.
import React from 'react';
import {AbsoluteFill, interpolate, Sequence, useCurrentFrame} from 'remotion';
import {FLOOR, SETS4} from '../../backgrounds/nova.jsx';
import {Character} from '../../characters/Character.jsx';
import {solve} from '../../engine/rig.js';
import {PEOPLE} from './people.js';

const up = (sh, el, wr = 10) => [[0, {sh, el, wr, swing: 0, hand: 'relax'}]];
const hold = [[0, 'relax']];
/** id -> [person, x, facing, act]; x may be a walk [[t0, a, a], [t1, a, b]] */
export const TESTS = {
  rooftop: [['rayan', 330, 1, {emotion: [[0, 'warm']], near: [[0, 'pocket']], tilt: [[0, 3]]}], ['meher', [[0, 1060, -260], [1.15, 770]], -1, {emotion: [[0, 'casual'], [1.3, 'laugh']], tilt: [[0, -4]]}]],
  rain: [['tara', 300, 1, {emotion: [[0, 'suspicious'], [1.1, 'angry']]}], ['zayed', 780, -1, {emotion: [[0, 'hurt']], near: up(6, 48), tilt: [[0, 4]]}]],
  river: [['nuha', 420, 1, {emotion: [[0, 'warm']]}], ['aarav', [[0, 980, -180], [1, 800]], -1, {emotion: [[0, 'warm'], [1, 'laugh']], near: [[0, 'pocket']]}]],
  living: [['zayed', 300, 1, {emotion: [[0, 'warm']]}], ['nuha', 790, -1, {emotion: [[0, 'neutral'], [0.9, 'warm']], tilt: [[0, -3]]}]],
  bedroom: [['meher', 420, 1, {emotion: [[0, 'crying']], near: [[0, 'heart']], tilt: [[0, 5]]}], ['rayan', 850, -1, {emotion: [[0, 'hurt']]}]],
  cafe: [['aarav', 310, 1, {emotion: [[0, 'casual']], near: up(10, 62, 16)}], ['tara', 780, -1, {emotion: [[0, 'casual'], [1, 'laugh']], tilt: [[0, -4]]}]],
};
const K = 1.42;
export const Scene4 = ({set, at = null}) => {
  const f = useCurrentFrame(); const t = at ?? f / 30; const S = SETS4[set]; const z = 1 + Math.min(t, 6) * 0.012;
  return <AbsoluteFill><svg viewBox="0 0 1080 1920" width="100%" height="100%"><g transform={`translate(540 1000) scale(${z}) translate(-540 -1000)`}>
    <S.back t={t + 3} uid={set} />
    {TESTS[set].map(([id, x, dir, act], i) => { const pose = solve('-', PEOPLE[id], {x: Array.isArray(x) ? x : [[0, x]], facing: [[0, dir]], look: [[0, [0.45, 0]]], near: hold, far: hold, scale: K, ...act}, t, FLOOR); return <Character key={id} cast={PEOPLE[id]} pose={pose} groundY={FLOOR} uid={`${set}${i}`} rim={S.rim} form={{...S.form, side: S.form.side * dir}} />; })}
    {S.front && <S.front t={t + 3} uid={`${set}f`} />}
  </g></svg></AbsoluteFill>;
};
const ORDER = Object.keys(TESTS); const LEN = 75;
export const Reel4 = () => { const f = useCurrentFrame(); return <AbsoluteFill style={{background: '#000'}}>{ORDER.map((s, i) => <Sequence key={s} from={i * LEN - (i ? 10 : 0)} durationInFrames={LEN + 10}><AbsoluteFill style={{opacity: i ? interpolate(f, [i * LEN - 10, i * LEN], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 1}}><Scene4 set={s} /></AbsoluteFill></Sequence>)}</AbsoluteFill>; };
