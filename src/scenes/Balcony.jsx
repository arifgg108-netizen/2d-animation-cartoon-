import React from 'react';
import {BalconyBack, BalconyFront} from '../backgrounds/Balcony.jsx';
import {CAST} from '../characters/cast.js';
import {Character} from '../characters/Character.jsx';
import {Camera, cameraAt, Layer} from '../engine/Camera.jsx';
import {footContacts} from '../engine/locomotion.js';
import {solve} from '../engine/rig.js';

const GROUND = 992;

// The confrontation: she knows; he begs; she walks out.
export const nila = {
  x: [[18.6, 1190], [20.2, 1830, 520]],
  facing: [[0, -1], [18.35, 1]],
  emotion: [[0, 'angry'], [14.6, 'hurt', 0.4], [15.4, 'angry', 0.4], [16.7, 'crying', 0.8], [18.3, 'broken', 0.4], [18.9, 'crying', 0.4]],
  far: [[0, 'relax'], [12.95, 'accuse', 0.4], [14.4, 'heart', 0.5], [15.5, 'shrug', 0.4], [16.5, 'relax', 0.5], [17.6, 'stop', 0.35], [18.4, 'relax', 0.45]],
  near: [[0, 'slump'], [14.5, 'relax', 0.4], [16.9, 'wipeTear', 0.6], [18.3, 'relax', 0.5]],
  look: [[0, [0.8, -0.1]], [16.6, [0.2, 0.7], 0.5], [17.6, [0.7, 0]], [18.4, [0.6, 0.4]]],
  tilt: [[0, -3], [14.4, 5], [15.3, -4], [16.6, 11, 0.6], [17.6, 0], [18.4, 9]],
  turn: [[0, 0.2], [16.7, 0.5], [17.7, -0.2]],
  lean: [[0, 4], [14.4, -2], [15.3, 4], [16.6, 0]],
};
export const abir = {
  x: [[16.2, 640], [17.2, 745], [18.8, 745], [19.9, 860]],
  emotion: [[0, 'shocked'], [14.4, 'guilty', 0.4], [16.3, 'pleading', 0.4], [18.6, 'shocked', 0.25], [19.2, 'pleading']],
  near: [[0, 'relax'], [14.5, 'hairHold', 0.6], [15.9, 'plead', 0.85], [18.0, 'explain', 0.4]],
  far: [[0, 'relax'], [16.3, 'plead', 0.5], [18.7, 'call', 0.45]],
  look: [[0, [0.8, 0]], [14.4, [-0.3, 0.8]], [16.2, [0.8, 0]]],
  tilt: [[0, -4], [14.4, 11, 0.4], [16.2, -3], [17.2, 5]],
  turn: [[0, 0.2], [14.4, -0.4], [16.2, 0.3]],
  lean: [[0, -4], [14.4, 3], [16.3, 8, 0.5], [18.7, 4]],
};
const camera = {
  x: [[12.5, 930], [13.6, 950], [14.2, 660], [15.1, 665], [15.6, 1135], [16.3, 1130], [16.9, 775], [18.0, 790], [18.7, 1010], [19.9, 1130]],
  y: [[12.5, 520], [13.6, 510], [14.2, 410], [15.1, 415], [15.6, 455], [16.3, 450], [16.9, 440], [18.0, 430], [18.7, 540], [19.9, 545]],
  zoom: [[12.5, 1.12], [13.6, 1.3], [14.2, 1.95], [15.1, 2.1], [15.6, 2.05], [16.3, 2.2], [16.9, 1.8], [18.0, 1.95], [18.7, 1.22], [19.9, 1.14]],
};

export const steps = [...footContacts(abir.x, CAST.abir.scale), ...footContacts(nila.x, CAST.nila.scale)];

export const Balcony = ({t}) => {
  const n = solve('nila', CAST.nila, nila, t, GROUND);
  const a = solve('abir', CAST.abir, abir, t, GROUND);
  return (
    <Camera cam={cameraAt(camera, t, 0.9)}>
      <BalconyBack t={t} />
      <Layer>
        <Character cast={CAST.nila} pose={n} groundY={GROUND} uid="b-nila" />
        <Character cast={CAST.abir} pose={a} groundY={GROUND} uid="b-abir" />
      </Layer>
      <BalconyFront t={t} />
    </Camera>
  );
};
