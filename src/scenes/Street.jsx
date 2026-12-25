import React from 'react';
import {StreetBack, StreetFront} from '../backgrounds/Street.jsx';
import {CAST} from '../characters/cast.js';
import {Character} from '../characters/Character.jsx';
import {Camera, cameraAt, Layer} from '../engine/Camera.jsx';
import {footContacts} from '../engine/locomotion.js';
import {solve} from '../engine/rig.js';

const GROUND = 988;

// He runs after her in the rain. She gives her answer and leaves him standing there.
export const nila = {
  x: [[19.2, 760, 300], [21.4, 1230], [22.2, 1330], [26.5, 1330], [30.3, 2380, 330]],
  facing: [[0, 1], [22.75, -1], [26.4, 1]],
  emotion: [[0, 'crying'], [22.2, 'broken', 0.4], [22.9, 'crying', 0.4], [23.4, 'bitter', 0.5], [25.0, 'crying', 0.5], [26.3, 'broken', 0.3], [27.2, 'crying']],
  far: [[0, 'relax'], [23.5, 'heart', 0.6], [24.7, 'shrug', 0.5], [26.1, 'relax', 0.5]],
  near: [[0, 'relax'], [22.3, 'slump', 0.4], [26.4, 'wipeTear', 0.6], [28.0, 'relax', 0.6]],
  look: [[0, [0.4, 0.6]], [22.0, [-0.6, 0.2]], [22.8, [0.8, 0]], [26.2, [0.3, 0.8]]],
  tilt: [[0, 8], [22.0, 2], [22.9, -3], [24.6, 6], [26.3, 11]],
};
export const abir = {
  x: [[19.8, -640, 950], [21.3, 700], [22.0, 860]],
  emotion: [[0, 'pleading'], [22.8, 'pleading'], [24.6, 'guilty', 0.5], [26.4, 'crying', 0.8], [28.4, 'broken', 0.8]],
  far: [[0, 'relax'], [20.9, 'call', 0.45], [22.4, 'plead', 0.5], [24.8, 'relax', 0.7], [26.7, 'call', 0.7], [27.6, 'slump', 1]],
  near: [[0, 'relax'], [22.0, 'explain', 0.5], [23.3, 'relax', 0.6], [27.8, 'hairHold', 0.8]],
  look: [[0, [0.7, 0]], [24.6, [0.3, 0.8]], [26.4, [0.8, 0]], [27.8, [0.2, 1]]],
  tilt: [[0, 0], [24.6, 9, 0.5], [26.4, -2], [27.8, 16, 0.9]],
  lean: [[0, 0], [22.1, 4], [26.6, 6], [27.8, 9, 0.9]],
  squat: [[0, 0], [27.7, 22, 1]],
};
const camera = {
  x: [[19.3, 640], [20.6, 640], [22.0, 1060], [22.9, 1095], [23.5, 1290], [26.0, 1285], [26.9, 1180], [30, 1010]],
  y: [[19.3, 560], [20.6, 545], [22.0, 540], [22.9, 520], [23.5, 445], [26.0, 435], [26.9, 520], [30, 470]],
  zoom: [[19.3, 1.02], [20.6, 1.12], [22.0, 1.22], [22.9, 1.35], [23.5, 2.0], [26.0, 2.4], [26.9, 1.2], [30, 1.0]],
};

export const steps = [...footContacts(abir.x, CAST.abir.scale), ...footContacts(nila.x, CAST.nila.scale)];

export const Street = ({t}) => {
  const n = solve('nila', CAST.nila, nila, t, GROUND);
  const a = solve('abir', CAST.abir, abir, t, GROUND);
  const pair = (k) => (
    <>
      <Character cast={CAST.nila} pose={n} groundY={GROUND} uid={`s-nila${k}`} light={k ? 0 : 0.4} />
      <Character cast={CAST.abir} pose={a} groundY={GROUND} uid={`s-abir${k}`} light={k ? 0 : 0.4} />
    </>
  );
  return (
    <Camera cam={cameraAt(camera, t, t < 22 ? 2 : 0.8)}>
      <StreetBack t={t} />
      <Layer>
        {/* Reflections on the wet road */}
        <g transform={`translate(0 ${GROUND * 2 + 8}) scale(1 -1)`} opacity={0.2}>{pair('r')}</g>
        {pair('')}
      </Layer>
      <StreetFront t={t} />
    </Camera>
  );
};
