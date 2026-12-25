import React from 'react';

/** Draws any mouth, with lips, from numbers, so shapes morph smoothly. s = smile (-1..1). */
export const Mouth = ({w, h, s, teeth, tongue, round, uid, c}) => {
  const y = -s * 6; // corner height
  const lip = c.lipWidth;
  if (h < 2.2) {
    const mid = s * 5;
    return (
      <g strokeLinejoin="round">
        <path d={`M${-w} ${y}C${-w * 0.5} ${mid - lip * 1.3} ${-w * 0.2} ${mid - lip * 1.7} 0 ${mid - lip}C${w * 0.2} ${mid - lip * 1.7} ${w * 0.5} ${mid - lip * 1.3} ${w} ${y}Q0 ${mid * 2 + 1} ${-w} ${y}Z`} fill={c.lip} />
        <path d={`M${-w * 0.8} ${y * 0.8 + mid * 0.2}Q0 ${mid + lip * 3.4} ${w * 0.8} ${y * 0.8 + mid * 0.2}Q0 ${mid * 1.7} ${-w * 0.8} ${y * 0.8 + mid * 0.2}Z`} fill={c.lipLight} />
        <path d={`M${-w - 1} ${y}Q${-w * 0.4} ${mid * 1.1} 0 ${mid * 0.95}Q${w * 0.4} ${mid * 1.1} ${w + 1} ${y}`} fill="none" stroke={c.ink} strokeWidth={2.4} strokeLinecap="round" />
      </g>
    );
  }
  const k = 0.42 + round * 0.14;
  const top = round ? -h * 0.4 * round + y * 0.4 : s * 3;
  const d = `M${-w} ${y}C${-w * k} ${top - 2} ${w * k} ${top - 2} ${w} ${y}C${w * 0.95} ${h * 0.75 + y * 0.2} ${w * 0.5} ${h} 0 ${h}C${-w * 0.5} ${h} ${-w * 0.95} ${h * 0.75 + y * 0.2} ${-w} ${y}Z`;
  return (
    <g>
      <clipPath id={`${uid}-m`}><path d={d} /></clipPath>
      <path d={d} fill={c.lip} stroke={c.lip} strokeWidth={lip * 2.2} strokeLinejoin="round" />
      <path d={`M${-w * 0.6} ${h * 0.92 + lip * 0.4}Q0 ${h + lip * 1.5} ${w * 0.6} ${h * 0.92 + lip * 0.4}`} fill="none" stroke={c.lipLight} strokeWidth={lip * 0.7} strokeLinecap="round" />
      <path d={d} fill="#4a141c" />
      <g clipPath={`url(#${uid}-m)`}>
        <ellipse cx={1} cy={h * 1.12} rx={w * 0.7} ry={h * 0.48} fill="#c4575c" opacity={tongue} />
        <rect x={-w} y={-30} width={w * 2} height={30 + Math.min(6, h * 0.36) + s * 1.5} rx={3} fill="#f7f1ea" opacity={teeth} />
      </g>
    </g>
  );
};
