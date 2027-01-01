// Model sheets for the fourth story: 0 women, 1 men, 2 portraits, 3 moods, 4 walking and seated.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Glow, Gradient} from '../../backgrounds/parts.jsx';
import {Character} from '../../characters/Character.jsx';
import {solve} from '../../engine/rig.js';
import {bn} from '../s2ep02/sets.jsx';
import {PEOPLE} from './people.js';

const T = {fontFamily: 'Noto Sans Bengali', fontWeight: 500};
const Fig = ({id, uid, act, t}) => <Character cast={PEOPLE[id]} pose={solve('-', PEOPLE[id], {x: [[0, 0]], look: [[0, [0.3, 0]]], near: [[0, 'relax']], far: [[0, 'relax']], ...act}, t, 0)} groundY={0} uid={uid} rim="#fff0d2" form={{side: -1, shade: '#5a2a6a', depth: 0.22, glow: 0.3}} />;
const GROUPS = [['meher', 'tara', 'nuha'], ['rayan', 'zayed', 'aarav']];
const BG = {meher: ['#ffd9cf', '#e88a9a'], tara: ['#ffe3b8', '#e99a62'], nuha: ['#d8efe0', '#6fb3ac'], rayan: ['#e4dcf2', '#9a8cc4'], zayed: ['#cfe6f6', '#6a9cc8'], aarav: ['#e6ecc8', '#93ab6c']};
const POSE = {meher: {emotion: [[0, 'warm']], tilt: [[0, -3]], near: [[0, {sh: 14, el: 62, wr: 18, swing: 0, hand: 'relax'}]], far: [[0, {sh: 2, el: 66, wr: 8, swing: 0, hand: 'relax'}]]}, tara: {emotion: [[0, 'casual']], tilt: [[0, 3]]}, nuha: {emotion: [[0, 'warm']], tilt: [[0, -2]]}, rayan: {emotion: [[0, 'casual']], near: [[0, 'pocket']], tilt: [[0, 3]]}, zayed: {emotion: [[0, 'neutral']]}, aarav: {emotion: [[0, 'warm']], near: [[0, 'pocket']], tilt: [[0, -3]]}};
const MOODS = ['laugh', 'angry', 'crying', 'shocked'];
const Panel = ({id, x, y, w, h, view, uid, t, act}) => <svg x={x} y={y} width={w} height={h} viewBox={view.join(' ')} preserveAspectRatio="xMidYMid slice"><Gradient id={`${uid}bg`} stops={[[0, BG[id][0]], [1, BG[id][1]]]} /><rect x={view[0] - 400} y={view[1] - 400} width={view[2] + 800} height={view[3] + 800} fill={`url(#${uid}bg)`} /><Glow id={`${uid}gl`} x={view[0] + view[2] * 0.25} y={view[1] + view[3] * 0.25} r={view[3] * 0.6} color="#fffbe8" opacity={0.75} /><Fig id={id} uid={uid} t={t} act={act} /></svg>;

export const CastSheet4 = ({page = 0}) => {
  const t = useCurrentFrame() / 30 + 3.2; const ids = Object.keys(PEOPLE);
  const head = (id) => { const c = PEOPLE[id]; return -(c.body.hip + c.body.torso + 72) * c.scale; };
  return <AbsoluteFill style={{background: '#fff6ec'}}><svg viewBox="0 0 1080 1920">
    {page < 2 && GROUPS[page].map((id, i) => { const c = PEOPLE[id]; return <g key={id}><Panel id={id} uid={`l${i}`} x={12 + i * 356} y={12} w={344} h={1640} view={[-112, -930, 224, 1068]} t={t} act={POSE[id]} /><g textAnchor="middle" transform={`translate(${184 + i * 356} 1730)`} fill="#4a2a3c" {...T}><text fontSize={64} fill="#c23a5c">{c.name}</text><text y={62} fontSize={36}>{bn(c.age)} বছর</text>{c.nature.split(', ').map((n, k) => <text key={n} y={112 + k * 42} fontSize={31} opacity={0.85}>{n}</text>)}</g></g>; })}
    {page === 2 && ids.map((id, i) => { const col = Math.floor(i / 3); const row = i % 3; return <g key={id}><Panel id={id} uid={`p${i}`} x={12 + col * 534} y={12 + row * 636} w={522} h={624} view={[-112, head(id) - 124, 224, 268]} t={t} act={{emotion: POSE[id].emotion, tilt: POSE[id].tilt}} /><g transform={`translate(${36 + col * 534} ${600 + row * 636})`}><rect x={-6} y={-52} width={190} height={70} rx={16} fill="#12303e" opacity={0.92} /><text x={89} fontSize={44} textAnchor="middle" fill="#fff" {...T}>{PEOPLE[id].name}</text></g></g>; })}
    {page === 4 && ids.map((id, i) => [0, 1].map((j) => <Panel key={id + j} id={id} uid={`q${i}${j}`} x={8 + (i % 3) * 358} y={8 + (Math.floor(i / 3) * 2 + j) * 478} w={350} h={470} view={j ? [-250, -760, 560, 780] : [-280, -930, 560, 960]} t={t} act={j ? {emotion: [[0, 'warm']], sit: [[0, 165]], squat: [[0, 205]], lean: [[0, 3]], near: [[0, {sh: 8, el: 50, wr: 14, swing: 0, hand: 'relax'}]], far: [[0, {sh: 15, el: 50, wr: 10, swing: 0, hand: 'relax'}]]} : {x: [[t - 1, -150, 150], [t + 1, 150, 150]], emotion: [[0, 'casual']]}} />))}
    {page === 3 && ids.map((id, i) => MOODS.map((e, j) => <Panel key={id + e} id={id} uid={`m${i}${j}`} x={8 + j * 268} y={8 + i * 319} w={260} h={311} view={[-88, head(id) - 92, 176, 211]} t={t} act={{emotion: [[0, e]]}} />))}
  </svg></AbsoluteFill>;
};
