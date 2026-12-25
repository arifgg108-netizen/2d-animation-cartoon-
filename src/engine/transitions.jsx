// Scene transitions. Each wraps the outgoing / incoming scene; k runs 0 → 1.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {easeInOut, lerp} from './math.js';

const MotionBlur = ({id, amount}) => (
  <svg width={0} height={0} style={{position: 'absolute'}}>
    <filter id={id} x="-5%" y="0" width="110%" height="100%"><feGaussianBlur stdDeviation={`${amount} 0`} edgeMode="duplicate" /></filter>
  </svg>
);
const whip = (dir) => ({k, children}) => {
  const e = easeInOut(k);
  const amount = Math.sin(Math.PI * k) * 46;
  const id = `whip${dir}`;
  return (
    <AbsoluteFill style={{transform: `translateX(${(dir === 'out' ? -e : 1 - e) * 100}%) scaleX(${1 + amount * 0.004})`, filter: amount > 1 ? `url(#${id})` : undefined}}>
      <MotionBlur id={id} amount={amount} />
      {children}
    </AbsoluteFill>
  );
};

export const TRANSITIONS = {
  // Fast camera pan with directional blur.
  whip: {Out: whip('out'), In: whip('in')},
  // The camera dives into the detail that the next shot shows.
  push: {
    Out: ({k, children}) => <AbsoluteFill style={{transform: `scale(${lerp(1, 1.7, k * k)})`}}>{children}</AbsoluteFill>,
    In: ({k, children}) => <AbsoluteFill style={{opacity: easeInOut(k), transform: `scale(${lerp(0.72, 1, easeInOut(k))})`}}>{children}</AbsoluteFill>,
  },
  dissolve: {
    Out: ({children}) => <AbsoluteFill>{children}</AbsoluteFill>,
    In: ({k, children}) => <AbsoluteFill style={{opacity: easeInOut(k)}}>{children}</AbsoluteFill>,
  },
};
