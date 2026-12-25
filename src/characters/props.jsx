import React from 'react';

/** Phone held in a hand. `at` is the palm in scene space. */
export const Phone = ({arm, pose, at}) => (
  <g transform={`translate(${at[0]} ${at[1]}) scale(${pose.scale * Math.sign(pose.face)} ${pose.scale}) rotate(${-(arm.angle - 180) * 0.35 + 6}) translate(0 16)`}>
    <ellipse cy={-22} rx={70} ry={80} fill="#a9ccff" opacity={0.13} />
    <path d="M-19 -58H19Q25 -58 25 -52V10Q25 16 19 16H-19Q-25 16 -25 10V-52Q-25 -58 -19 -58Z" fill="#10121b" stroke="#454b60" strokeWidth={2.5} />
    <path d="M-20 -52H20V10H-20Z" fill="#dce9ff" /><path d="M-15 -42h22v9h-22zM-6 -27h22v9h-22zM-15 -12h26v9h-26z" fill="#7fa8e6" />
  </g>
);
