// Character check for part 2: portrait, seated poses, and the soft form lighting.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Character} from '../../characters/Character.jsx';
import {Layer} from '../../engine/Camera.jsx';
import {solve} from '../../engine/rig.js';
import {View} from '../../engine/vertical.jsx';
import {maa, neela, rashedPlain} from './people.js';

const G = 985; const FORM = {side: 1, shade: '#221648', depth: 0.45, glow: 0.35};
const one = (x, face, emotion, more) => ({x: [[0, x]], facing: [[0, face]], emotion: [[0, emotion]], near: [[0, 'relax']], far: [[0, 'relax']], look: [[0, [0.5, 0]]], ...more});
const sit = {sit: [[0, 165]], squat: [[0, 205]]};
const Two = ({cast, act, t, uid, form = FORM}) => <Character cast={cast} pose={solve('-', cast, act, t, G)} groundY={G} uid={uid} form={form} />;
export const Sheet2 = () => {
  const p = useCurrentFrame(); const t = 3;
  const bg = <AbsoluteFill style={{background: 'linear-gradient(#5b4a63,#a0705a)'}} />;
  if (p === 0) return <AbsoluteFill>{bg}<View t={t} x={[[0, 960]]} y={[[0, 560]]} zoom={[[0, 1.15]]}><Layer><Two cast={maa} act={one(760, 1, 'warm')} t={t} uid="a" /><Two cast={neela} act={one(1160, -1, 'hurt', {near: [[0, 'heart']]})} t={t} uid="b" form={{...FORM, side: -1}} /></Layer></View></AbsoluteFill>;
  if (p === 1) return <AbsoluteFill>{bg}<View t={t} x={[[0, 960]]} y={[[0, 620]]} zoom={[[0, 1.4]]}><Layer><rect x={500} y={786} width={900} height={60} fill="#6b4431" /><Two cast={neela} act={one(890, 1, 'crying', {...sit, near: [[0, {reach: [930, 700], hand: 'relax'}]], far: [[0, {reach: [960, 700], hand: 'relax'}]]})} t={t} uid="a" /><Two cast={maa} act={one(1035, -1, 'warm', {...sit, near: [[0, {reach: [975, 690], hand: 'open'}]], far: [[0, {reach: [950, 690], hand: 'relax'}]]})} t={t} uid="b" form={{...FORM, side: -1}} /></Layer></View></AbsoluteFill>;
  const em = ['neutral', 'warm', 'hurt', 'crying', 'suspicious', 'laugh'][p - 2];
  return <AbsoluteFill>{bg}<View t={t} x={[[0, 965]]} y={[[0, 430]]} zoom={[[0, 2.7]]}><Layer><Two cast={maa} act={one(960, 1, em)} t={t} uid="a" /></Layer></View></AbsoluteFill>;
};
