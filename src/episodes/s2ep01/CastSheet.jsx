// Presentation sheet of the new cast: page 0 = everyone standing, page 1 = expressions, page 2 = movement test. Not part of any film.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Character} from '../../characters/Character.jsx';
import {useFonts} from '../../engine/fonts.js';
import {solve} from '../../engine/rig.js';
import {CAST} from './cast.js';

const POSE = {
  mehrin: {emotion: 'casual', near: 'relax', far: 'heart', tilt: -3}, tithi: {emotion: 'warm', near: 'heart', far: 'relax', tilt: 6}, rupsha: {emotion: 'bitter', near: 'pocket', far: 'relax', tilt: -4},
  arian: {emotion: 'warm', near: 'pocket', far: 'relax', tilt: 4}, zayan: {emotion: 'neutral', near: 'relax', far: 'hold', tilt: 0}, rudro: {emotion: 'suspicious', near: 'relax', far: 'fist', tilt: -2},
};
const TONE = {mehrin: '#e6a77e', tithi: '#b7a9e0', rupsha: '#7fc0ad', arian: '#9cc0e4', zayan: '#c4c7d1', rudro: '#d99a94'};
const FACES = [['warm', 'হাসি'], ['angry', 'রাগ'], ['crying', 'কান্না'], ['shocked', 'চমক'], ['suspicious', 'সন্দেহ'], ['broken', 'ভেঙে পড়া']];
export const CastSheet = ({page = 0}) => {
  useFonts();
  const t = useCurrentFrame() / 30 + 3.2;
  const who = Object.keys(CAST);
  const figure = (id, act, uid) => <Character cast={CAST[id]} pose={solve('-', CAST[id], {x: [[0, 0]], ...act}, t, 0)} groundY={0} uid={uid} />;
  return (
    <AbsoluteFill style={{background: '#f3ead8'}}>
      <svg viewBox="0 0 1080 1920">
        {page === 0 && who.map((id, i) => {
          const p = POSE[id]; const c = CAST[id];
          return (
            <g key={id} transform={`translate(${(i % 3) * 360} ${Math.floor(i / 3) * 960})`}><rect x={12} y={14} width={336} height={932} rx={26} fill={TONE[id]} /><ellipse cx={180} cy={500} rx={150} ry={330} fill="#fff" opacity={0.3} />
              <g transform="translate(174 758) scale(.86)">{figure(id, {emotion: [[0, p.emotion]], near: [[0, p.near]], far: [[0, p.far === 'fist' ? 'bag' : p.far]], look: [[0, [0.3, 0]]], tilt: [[0, p.tilt]]}, `c${i}`)}</g>
              <rect x={12} y={790} width={336} height={156} rx={26} fill="#12303e" /><g textAnchor="middle" fontFamily="Hind Siliguri" fontWeight={600}><text x={180} y={858} fontSize={54} fill="#f0b93a">{c.name}</text><text x={180} y={912} fontSize={29} fill="#f6f5f0">{c.nature}</text></g></g>
          );
        })}
        {page === 1 && FACES.map(([e, label], j) => (
          <g key={e} transform={`translate(0 ${10 + j * 318})`}>
            {who.map((id, i) => { const c = CAST[id]; const top = c.scale * (c.body.hip + c.body.torso + 178); return <svg key={id} x={6 + i * 179} y={0} width={172} height={250} viewBox={`-104 ${-top} 208 302`}><rect x={-104} y={-top} width={208} height={302} rx={22} fill={TONE[id]} />{figure(id, {emotion: [[0, e]], look: [[0, [0.3, 0]]]}, `f${i}${j}`)}</svg>; })}
            <text x={540} y={294} textAnchor="middle" fontFamily="Hind Siliguri" fontWeight={600} fontSize={38} fill="#12303e">{label}</text></g>
        ))}
        {page === 2 && who.map((id, i) => ['walk', 'plead', 'accuse', 'wipeTear', 'crossed'].map((a, j) => <g key={id + a} transform={`translate(${110 + j * 215} ${310 + i * 316}) scale(.37)`}><Character cast={CAST[id]} pose={((p) => ({...p, loco: {...p.loco, x: 0}}))(solve('-', CAST[id], {x: a === 'walk' ? [[0, 0, 300], [20, 6000, 300]] : [[0, 0]], emotion: [[0, 'hurt']], near: [[0, a === 'walk' ? 'relax' : a === 'wipeTear' ? a : 'relax']], far: [[0, a === 'walk' || a === 'wipeTear' ? 'relax' : a]]}, t, 0))} groundY={0} uid={`w${i}${j}`} /></g>))}
      </svg>
    </AbsoluteFill>
  );
};
