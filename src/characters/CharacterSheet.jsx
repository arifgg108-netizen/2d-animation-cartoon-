// Model sheet: check a character's design, gait, expressions and mouth shapes in one image.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {ARMS, EMOTIONS} from '../engine/performance.js';
import {range} from '../engine/math.js';
import {solve} from '../engine/rig.js';
import {CAST} from './cast.js';
import {Character} from './Character.jsx';

export const CharacterSheet = ({who}) => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const cast = CAST[who];
  const figure = (key, x, y, act, at = t, zoom = 0.5) => {
    const pose = solve('-', cast, {emotion: [[0, 'neutral']], ...act, x: act.x ?? [[0, 0]]}, at, 0);
    return (
      <g key={key} transform={`translate(${x} ${y}) scale(${zoom}) translate(${-pose.loco.x} 0)`}>
        <Character cast={cast} pose={pose} groundY={0} uid={`sheet-${key}`} />
      </g>
    );
  };
  const arms = Object.keys(ARMS);
  const emotions = Object.keys(EMOTIONS);
  return (
    <AbsoluteFill style={{background: '#b9bfc9'}}>
      <svg viewBox="0 0 1920 1080">
        {emotions.map((e, i) => <svg key={e} x={(i % 7) * 274} y={Math.floor(i / 7) * 222} width={272} height={220} viewBox={`-115 ${cast.sex === 'f' ? -745 : -815} 230 186`}>{figure(e, 0, 0, {emotion: [[0, e]]}, t + 3.2, 1)}</svg>)}
        {range(6).map((i) => figure(`w${i}`, 80 + i * 150, 745, {x: [[0, 0, 430], [9, 3870, 430]]}, 2 + t + i / 7, 0.36))}
        {range(5).map((i) => figure(`r${i}`, 1010 + i * 195, 745, {x: [[0, 0, 1150], [9, 10350, 1150]], emotion: [[0, 'pleading']]}, 2 + t + i / 8, 0.36))}
        {arms.map((a, i) => figure(a, 60 + (i * 1800) / (arms.length - 1), 1060, {near: [[0, a]], far: [[0, i % 2 ? a : 'relax']]}, t + 3, 0.36))}
      </svg>
    </AbsoluteFill>
  );
};
