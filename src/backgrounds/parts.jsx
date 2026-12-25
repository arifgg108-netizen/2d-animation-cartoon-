// Reusable scenery. Everything is vector and animated from the time `t`.
import React from 'react';
import {range, rng, wobble} from '../engine/math.js';

export const Gradient = ({id, stops, x2 = 0, y2 = 1}) => (
  <linearGradient id={id} x1="0" y1="0" x2={x2} y2={y2}>
    {stops.map(([o, c, a = 1]) => <stop key={o} offset={o} stopColor={c} stopOpacity={a} />)}
  </linearGradient>
);

export const Glow = ({id, x, y, r, color, opacity = 0.6, ry = r}) => (
  <g>
    <radialGradient id={id}><stop offset="0" stopColor={color} stopOpacity={opacity} /><stop offset="0.35" stopColor={color} stopOpacity={opacity * 0.4} /><stop offset="1" stopColor={color} stopOpacity={0} /></radialGradient>
    <ellipse cx={x} cy={y} rx={r} ry={ry} fill={`url(#${id})`} />
  </g>
);

/** City blocks at night with lit windows. */
export const Skyline = React.memo(({from, to, y, seed, h, fill, lit, density = 0.35, w: bw = 110}) => {
  const r = rng(seed);
  const blocks = [];
  let windows = '';
  let x = from;
  while (x < to) {
    const w = bw * (0.7 + r() * 0.8);
    const k = h * (0.4 + r() * 0.75);
    blocks.push(`M${x} ${y + 500}V${y - k}H${x + w * 0.96}V${y + 500}Z`);
    if (r() < 0.3) blocks.push(`M${x + w * 0.4} ${y - k}v${-h * 0.14}h5v${h * 0.14}Z`);
    if (r() < 0.25) blocks.push(`M${x + w * 0.2} ${y - k}v-22h${w * 0.3}v22Z`);
    const u = bw * 0.14;
    for (let wy = y - k + u; wy < y; wy += u * 1.7) for (let wx = x + u * 0.8; wx < x + w * 0.96 - u; wx += u * 1.5) if (r() < density) windows += `M${wx.toFixed(1)} ${wy.toFixed(1)}h${(u * 0.8).toFixed(1)}v${u.toFixed(1)}h${(-u * 0.8).toFixed(1)}Z`;
    x += w;
  }
  return <g><path d={blocks.join('')} fill={fill} /><path d={windows} fill={lit} opacity={0.8} /></g>;
});

/** Soft out-of-focus city lights. */
export const Bokeh = ({from, to, y, h, n, seed, t, r: size = 26}) => (
  <g>
    {range(n).map((i) => {
      const r = rng(seed * 97 + i);
      return <circle key={i} cx={from + r() * (to - from)} cy={y + r() * h} r={size * (0.4 + r() * 0.9)} fill={['#ffb35c', '#ff7a59', '#7fc4ff', '#ffe0a0', '#c79bff'][Math.floor(r() * 5)]} opacity={(0.16 + r() * 0.24) * (0.8 + 0.2 * Math.sin(t * (0.6 + r()) + i))} />;
    })}
  </g>
);

/** Slanted falling rain, as one path. */
export const Rain = ({t, n, seed, len = 60, speed = 1900, slant = 0.14, opacity = 0.35, width = 2, area = [-200, -200, 2320, 1400], color = '#cfe2ff'}) => {
  const [x0, y0, w, h] = area;
  let d = '';
  for (let i = 0; i < n; i++) {
    const r = rng(seed * 3001 + i);
    const x = x0 + r() * w;
    const v = speed * (0.8 + r() * 0.4);
    const y = y0 + ((r() * h + t * v) % h);
    d += `M${(x - (y - y0) * slant).toFixed(1)} ${y.toFixed(1)}l${(-len * slant).toFixed(1)} ${len}`;
  }
  return <path d={d} stroke={color} strokeWidth={width} opacity={opacity} strokeLinecap="round" />;
};

/** Little crowns where drops hit the ground. */
export const Splashes = ({t, n, seed, from, to, y, h}) => (
  <g stroke="#cfe2ff" fill="none" strokeWidth={2.2}>
    {range(n).map((i) => {
      const cycle = 0.45;
      const u = ((t + i * 0.137) % cycle) / cycle;
      const r = rng(seed + i * 31 + Math.floor((t + i * 0.137) / cycle) * 977);
      const x = from + r() * (to - from);
      const yy = y + r() * h;
      return <g key={i} opacity={0.55 * (1 - u)}><ellipse cx={x} cy={yy} rx={3 + u * 17} ry={1 + u * 4.5} /><path d={`M${x - 3 - u * 7} ${yy - 8 * Math.sin(u * 3)}v-3M${x + 3 + u * 7} ${yy - 9 * Math.sin(u * 3)}v-3`} /></g>;
    })}
  </g>
);

export const Plant = ({x, y, s = 1, t, seed = 1, leaf = '#2f6b52', leafDark = '#1f4d3c', pot = '#c9b8a6', potDark = '#9a8977'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-62, -40, -20, 0, 18, 38, 60].map((a, i) => (
      <g key={a} transform={`translate(0 -84) rotate(${a + wobble(t * 0.7, seed + i) * 1.6})`}>
        <path d={`M0 0C-26 -60 -26 -${130 + (i % 3) * 30} 0 -${190 + (i % 3) * 36}C28 -${130 + (i % 3) * 30} 26 -60 0 0Z`} fill={i % 2 ? leaf : leafDark} /><path d={`M0 0V-${176 + (i % 3) * 34}`} stroke={i % 2 ? leafDark : leaf} strokeWidth={3} opacity={0.7} />
      </g>
    ))}
    <path d="M-44 -90H44L34 0H-34Z" fill={pot} /><path d="M-44 -90H-14L-14 0H-34Z" fill={potDark} /><path d="M-49 -98H49V-82H-49Z" fill={pot} />
  </g>
);
