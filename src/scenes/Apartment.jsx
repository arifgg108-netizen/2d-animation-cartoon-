import React from 'react';
import {ApartmentBack, ApartmentFront} from '../backgrounds/Apartment.jsx';
import {CAST} from '../characters/cast.js';
import {Character} from '../characters/Character.jsx';
import {Phone} from '../characters/props.jsx';
import {Camera, cameraAt, Layer} from '../engine/Camera.jsx';
import {footContacts} from '../engine/locomotion.js';
import {solve} from '../engine/rig.js';

const GROUND = 985;

// ACTING. Cue = [time, value, blend seconds]. Times are video seconds, same clock as the script.
// She waits by the window with his phone; he comes home late and lies.
export const nila = {
  x: [[0, 1060]],
  facing: [[0, 1], [3.7, -1]],
  emotion: [[0, 'waiting'], [1.6, 'hurt', 0.8], [3.7, 'suspicious', 0.4], [6.6, 'hurt', 0.6], [7.8, 'suspicious', 0.5], [9.3, 'bitter', 0.4]],
  far: [[0, 'hold'], [9.45, 'showPhone', 0.55]],
  near: [[0, 'crossed'], [5.0, 'shrug', 0.45], [6.5, 'crossed', 0.6], [9.3, 'relax', 0.5]],
  look: [[0, [0.5, 0.9]], [1.4, [0.9, 0]], [3.0, [-0.2, 0.1], 0.3], [3.7, [0.7, -0.1]], [9.3, [0.8, 0]]],
  tilt: [[0, 9], [1.4, -2, 0.8], [3.7, -3], [5.6, 4], [7.6, -4], [9.4, 3]],
  lean: [[0, 0], [5.0, 3], [6.6, 0]],
};
export const abir = {
  x: [[1.9, -190, 330], [3.9, 440], [4.5, 540]],
  emotion: [[0, 'casual'], [4.9, 'neutral'], [6.2, 'guilty', 0.4], [7.5, 'casual', 0.3], [9.7, 'shocked', 0.2]],
  near: [[0, 'relax'], [4.4, 'pocket', 0.5]],
  far: [[0, 'relax'], [5.8, 'neck', 0.6], [7.4, 'shrug', 0.45], [8.9, 'relax', 0.5]],
  look: [[0, [0.5, 0]], [4.8, [0.8, 0]], [5.9, [-0.5, 0.6]], [7.5, [0.7, 0]], [8.2, [-0.6, 0.3]], [9.2, [0.7, 0.2]]],
  tilt: [[0, 0], [5.9, 7], [7.5, -4], [8.3, 5], [9.6, -4]],
  turn: [[0, 0.1], [5.9, -0.5], [7.5, 0.2], [8.2, -0.4], [9.2, 0.3]],
  lean: [[0, 0], [9.65, -5, 0.25]],
};
// CAMERA: slow push on Nila → two-shot as he enters → her close-up → his → the phone.
const camera = {
  x: [[0, 1120], [2.0, 1060], [3.6, 800], [4.5, 800], [5.1, 1015], [7.2, 1020], [7.7, 560], [9.1, 575], [9.8, 880], [10.7, 850]],
  y: [[0, 430], [2.0, 450], [3.6, 540], [4.5, 540], [5.1, 445], [7.2, 435], [7.7, 400], [9.1, 392], [9.8, 450], [10.7, 440]],
  zoom: [[0, 1.2], [2.0, 1.42], [3.6, 1.12], [4.5, 1.2], [5.1, 2.05], [7.2, 2.3], [7.7, 2.05], [9.1, 2.25], [9.8, 1.75], [10.7, 2.5]],
};

export const steps = footContacts(abir.x, CAST.abir.scale);

export const Apartment = ({t}) => {
  const n = solve('nila', CAST.nila, nila, t, GROUND);
  const a = solve('abir', CAST.abir, abir, t, GROUND);
  return (
    <Camera cam={cameraAt(camera, t, 0.7)}>
      <ApartmentBack t={t} />
      <Layer>
        <Character cast={CAST.nila} pose={n} groundY={GROUND} uid="a-nila" between={<Phone arm={n.armFar} pose={n} at={n.handFar} />} />
        <Character cast={CAST.abir} pose={a} groundY={GROUND} uid="a-abir" />
      </Layer>
      <ApartmentFront t={t} />
    </Camera>
  );
};
