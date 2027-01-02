// Everything the 1080×1920 episodes share: framing helpers for shots, and the film shell.
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import {BoxCaptions} from './Captions.jsx';
import {Camera, cameraAt, Frame, Stage} from './Camera.jsx';
import {useFonts} from './fonts.js';
import {smooth} from './math.js';
import {TRANSITIONS} from './transitions.jsx';

const OUT = [1080, 1920];
/** Tall frame that follows the camera; w = stage pixels across. */
export const View = ({t, w = 1080, shake = 1, rot = 0, children, ...keys}) => {
  const cam = cameraAt(keys, t, shake);
  return <Frame value={{out: OUT, w, x: cam.x}}><Camera cam={{...cam, rot: cam.rot + rot}}>{children}</Camera></Frame>;
};
/** Fixed drawing area: stage x 420..1500, centre 960. */
export const Flat2D = ({children, w = 1080, style}) => <Frame value={{out: OUT, w, x: 960, screen: true}}><Stage style={style}>{children}</Stage></Frame>;
export const Blurred = ({px = 11, dim = 0.55, children}) => <AbsoluteFill style={{filter: `blur(${px}px) brightness(${dim})`, transform: 'scale(1.06)'}}>{children}</AbsoluteFill>;
export const Tint = ({mode = 'multiply', bg}) => <AbsoluteFill style={{mixBlendMode: mode, background: bg}} />;
/** Camera keys for hard cuts: [from, to, [x, y, zoom] at the start, [x, y, zoom] at the end]. */
export const cuts = (list) => { const o = {x: [], y: [], zoom: []}; list.forEach(([a, b, p, q]) => ['x', 'y', 'zoom'].forEach((k, i) => o[k].push([a, p[i]], [b - 0.001, q[i]]))); return o; };

/** The film shell: shots with transitions, vignette, boxed captions, fades and sound. */
export const VerticalFilm = ({episode, shots, items, accent, captions, finish, subtitles = true, sound = true, vignette = true}) => {
  useFonts();
  const t = useCurrentFrame() / episode.fps;
  const live = shots.map((s, i) => [s, i]).filter(([s]) => t >= s[1] && t < s[2]);
  const visible = live.length > 1 && !live.at(-1)[0][3] ? live.slice(-1) : live;
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      {visible.map(([[Shot, from, to, transition], i]) => {
        let view = <AbsoluteFill style={{isolation: 'isolate', overflow: 'hidden'}}><Shot t={t} /></AbsoluteFill>;
        const next = shots[i + 1];
        const prev = shots[i - 1];
        if (next?.[3] && t >= next[1]) {
          const {Out} = TRANSITIONS[next[3]];
          view = <Out k={(t - next[1]) / (to - next[1])}>{view}</Out>;
        } else if (transition && t < prev[2]) {
          const {In} = TRANSITIONS[transition];
          view = <In k={(t - from) / (prev[2] - from)}>{view}</In>;
        }
        return <React.Fragment key={i}>{view}</React.Fragment>;
      })}
      {vignette && <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 44%, transparent 62%, rgba(6,4,16,.5) 120%)'}} />}
      {finish?.(t)}
      {subtitles && <BoxCaptions items={items} t={t} accent={accent} {...captions} />}
      <AbsoluteFill style={{background: '#000', opacity: Math.max(1 - smooth(0, 0.3, t), smooth(episode.duration - 0.4, episode.duration - 0.03, t))}} />
      {sound && <Audio src={staticFile(`${episode.id}/master.flac`)} />}
    </AbsoluteFill>
  );
};
