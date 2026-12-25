import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Frame} from '../../engine/Camera.jsx';
import {Captions, CinemaCaptions, phrases} from '../../engine/Captions.jsx';
import {useFonts} from '../../engine/fonts.js';
import {smooth} from '../../engine/math.js';
import {TRANSITIONS} from '../../engine/transitions.jsx';
import captions from './captions.json';
import {EPISODE} from './episode.js';
import {frameAt} from './portrait.js';
import * as S from './shots.jsx';

const NIGHT = [['multiply', 'linear-gradient(110deg, #cdd4f2, #e6def0 55%, #fff0dc)']];
const DUSK = [['soft-light', 'linear-gradient(170deg, rgba(120,60,150,.35), rgba(255,150,70,.45))']];
// [component, from, to, transition into this shot, colour grade]
const SHOTS = [
  [S.Farm1, 0, 4.35, null, [['soft-light', 'rgba(255,190,80,.4)']]],
  [S.Arrive, 4.05, 13.5, 'whip', DUSK],
  [S.DormShot, 13.4, 18.3, null, [['multiply', '#fbeedd']]],
  [S.Flight, 17.9, 20.3, 'dissolve', []],
  [S.Memory, 20.0, 23.6, 'dissolve', []],
  [S.DoorsShot, 23.2, 30.75, 'dissolve', []],
  [S.FarmDusk, 30.45, 40.1, 'dissolve', DUSK],
  [S.Split, 39.75, 44.2, 'whip', []],
  [S.RoomShot, 44.0, 49.1, null, NIGHT],
  [S.TableInsert, 48.95, 53.7, null, []],
  [S.RoomShot, 53.6, 61.0, null, NIGHT],
  [S.Split, 60.7, 68.2, 'dissolve', []],
  [S.RoomShot, 68.0, 82.1, null, NIGHT],
  [S.Outside, 81.8, 85.25, 'dissolve', [['multiply', '#c8d0f0']]],
  [S.PartCard, 85.15, 86.8, null, []],
  [S.Hide, 86.6, 89.3, 'dissolve', []],
  [S.PoliceShot, 89.05, 92.45, 'whip', [['multiply', '#e2e4ee']]],
  [S.Cta, 92.35, EPISODE.duration, null, []],
];
const ITEMS = phrases(captions.lines);
const ACCENT = /স্বপ্নেও|সত্য|মাটি|নীরবতা|অচেনা|পারফিউমের|আধখাওয়া|লুকানোর|ছায়ার|গোপনীয়তা|প্রস্তুতি|গন্ধ|জল|লুকিয়েছিল|থানায়|বাস্তবতা|চমকে/;

// The score stays well under the voice and only breathes up in real pauses.
const musicLevel = (t) => {
  const near = Math.min(...captions.speech.map(([a, b]) => Math.max(a - t, t - b, 0)));
  return 0.06 + 0.12 * smooth(0.08, 0.45, near);
};
const FX = 0.28; // effects overall

const Sound = () => {
  const f = (s) => Math.round(s * EPISODE.fps);
  const sfx = (name, at, volume, len = 2) => <Sequence key={`${name}${at}`} from={f(at)} durationInFrames={f(len)} layout="none"><Audio src={staticFile(name)} volume={volume * FX} /></Sequence>;
  const A = (n) => `audio/${n}.wav`;
  const E = (n) => `ep01/${n}.wav`;
  return (
    <>
      <Audio src={staticFile('ep01/voice.wav')} volume={2.2} />
      <Audio src={staticFile('ep01/music.mp3')} volume={(i) => musicLevel(i / EPISODE.fps)} />
      {S.STEPS.map((c) => sfx(A('step'), c.t, 0.16, 0.3))}
      {SHOTS.filter((s) => s[3] === 'whip').map((s) => sfx(A('whoosh'), s[1] - 0.05, 0.3, 1))}
      {sfx(E('plane'), 17.9, 0.4, 2.5)}{sfx(E('creak'), 9.35, 0.32)}{sfx(E('creak'), 53.75, 0.26)}{sfx(E('sting'), 10.98, 0.05)}{sfx(E('sting'), 54.45, 0.24)}{sfx(E('sting'), 57.6, 0.2)}{sfx(E('sting'), 74.3, 0.24)}
      {[25.6, 26.05, 26.5].map((x) => sfx(E('hit'), x, 0.4, 1))}{sfx(E('crack'), 28.35, 0.5)}{sfx(E('crack'), 63.45, 0.35)}
      {range4(47.3, 0.5, 4).map((x) => sfx(E('tick'), x, 0.35, 0.2))}{[83.95, 84.3, 84.65].map((x) => sfx(E('knock'), x, 0.4, 0.4))}
      {sfx(E('hit'), 85.2, 0.5, 1.2)}{sfx(E('siren'), 89.2, 0.13, 3.1)}{sfx(E('tick'), 93.3, 0.5, 0.2)}{sfx(E('pop'), 94.1, 0.45, 0.5)}
    </>
  );
};
const range4 = (from, step, n) => Array.from({length: n}, (_, i) => from + i * step);

export const Episode01 = ({subtitles = true, sound = true, picture = true, portrait = false}) => {
  useFonts();
  const t = useCurrentFrame() / EPISODE.fps;
  if (!picture) return <Sound />; // fast audio-only pass for scripts/check-mix.mjs
  const live = SHOTS.map((s, i) => [s, i]).filter(([s]) => t >= s[1] && t < s[2]);
  // Where two shots overlap without a transition, the later one simply cuts in.
  const visible = live.length > 1 && !live.at(-1)[0][3] ? live.slice(-1) : live;
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      {visible.map(([[Shot, from, to, transition, grade], i]) => {
        let view = (
          <AbsoluteFill style={{isolation: 'isolate', overflow: 'hidden'}}>
            <Frame value={portrait ? frameAt(i, t) : null}><Shot t={t} /></Frame>
            {grade.map(([mixBlendMode, background], g) => <AbsoluteFill key={g} style={{mixBlendMode, background}} />)}
          </AbsoluteFill>
        );
        const next = SHOTS[i + 1];
        const prev = SHOTS[i - 1];
        if (next?.[3] && t >= next[1]) {
          const {Out} = TRANSITIONS[next[3]];
          view = <Out k={(t - next[1]) / (to - next[1])}>{view}</Out>;
        } else if (transition && t < prev[2]) {
          const {In} = TRANSITIONS[transition];
          view = <In k={(t - from) / (prev[2] - from)}>{view}</In>;
        }
        return <React.Fragment key={i}>{view}</React.Fragment>;
      })}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 44%, transparent 60%, rgba(6,4,16,.55) 118%)'}} />
      <AbsoluteFill style={{background: 'linear-gradient(transparent 74%, rgba(5,3,12,.5))'}} />
      {subtitles && (portrait ? <CinemaCaptions items={ITEMS} t={t} /> : <Captions items={ITEMS} t={t} accent={ACCENT} />)}
      <AbsoluteFill style={{background: '#000', opacity: Math.max(1 - smooth(0, 0.35, t), smooth(EPISODE.duration - 0.35, EPISODE.duration - 0.03, t))}} />
      {sound && (portrait ? <Audio src={staticFile('ep01/master.flac')} /> : <Sound />)}
    </AbsoluteFill>
  );
};
