import React, {createContext, useContext} from 'react';
import {lerp, path, wobble} from './math.js';

const Ctx = createContext({x: 960, y: 540, zoom: 1, rot: 0});
export const useCamera = () => useContext(Ctx);

/**
 * keys: {x, y, zoom, rot}: movement paths, or functions of time (tracking shots).
 * x/y is the scene point at the centre of frame. `shake` adds handheld life.
 */
export const cameraAt = (keys, t, shake = 1) => {
  const get = (k, d) => (typeof keys[k] === 'function' ? keys[k](t) : keys[k] ? path(keys[k], t) : d);
  return {
    x: get('x', 960) + wobble(t * 1.1, 21) * 5 * shake,
    y: get('y', 540) + wobble(t * 1.4, 22) * 4 * shake,
    zoom: get('zoom', 1),
    rot: get('rot', 0) + wobble(t * 0.9, 23) * 0.16 * shake,
  };
};

export const Camera = ({cam, children}) => (
  <Ctx.Provider value={cam}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', display: 'block'}}>
      {children}
    </svg>
  </Ctx.Provider>
);

/** depth: 0 = infinitely far (sky), 1 = the characters' plane, >1 = foreground. */
export const Layer = ({depth = 1, children, ...rest}) => {
  const c = useContext(Ctx);
  const z = 1 + (c.zoom - 1) * lerp(0.25, 1, Math.min(depth, 1.6));
  const x = 960 + (c.x - 960) * depth;
  const y = 540 + (c.y - 540) * lerp(0.2, 1, Math.min(depth, 1.6));
  return (
    <g transform={`translate(960 540) rotate(${c.rot}) scale(${z}) translate(${-x} ${-y})`} {...rest}>
      {children}
    </g>
  );
};

/** Visible x-range on a layer: used to skip drawing what is off screen. */
export const useVisible = (depth, pad = 200) => {
  const c = useContext(Ctx);
  const z = 1 + (c.zoom - 1) * lerp(0.25, 1, Math.min(depth, 1.6));
  const x = 960 + (c.x - 960) * depth;
  return [x - 960 / z - pad, x + 960 / z + pad];
};
