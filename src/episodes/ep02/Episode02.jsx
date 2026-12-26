import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import {BoxCaptions, phrases} from '../../engine/Captions.jsx';
import {useFonts} from '../../engine/fonts.js';
import {smooth} from '../../engine/math.js';
import {TRANSITIONS} from '../../engine/transitions.jsx';
import captions from './captions.json';
import {EPISODE} from './episode.js';
import * as S from './shots.jsx';

// [component, from, to, transition into this shot]
const SHOTS = [
  [S.Doubt, 0, 4.1, null], [S.Morning, 3.8, 7.45, 'dissolve'], [S.Statement, 7.35, 13.3, null], [S.Behind, 13.0, 18.3, 'dissolve'], [S.Sweat, 18.0, 23.5, 'whip'],
  [S.Curtains, 23.2, 30.2, 'dissolve'], [S.Drama, 29.9, 34.6, 'dissolve'], [S.Excuse, 34.3, 37.75, 'dissolve'], [S.Tired, 37.45, 41.3, 'dissolve'], [S.Folder, 41.2, 47.1, null],
  [S.FlatShot, 46.8, 51.5, 'whip'], [S.Reveal, 51.2, 54.7, 'whip'], [S.Influence, 54.6, 59.6, null], [S.Parents, 59.3, 66.2, 'whip'], [S.Picture, 65.9, 69.0, 'dissolve'],
  [S.ScalesShot, 68.7, 73.4, 'dissolve'], [S.Alone, 73.1, 76.6, 'dissolve'], [S.Fight, 76.3, 87.9, 'dissolve'], [S.Eyes, 87.8, 91.7, null], [S.CallShot, 91.4, 95.1, 'dissolve'],
  [S.Stir, 94.95, 98.5, null], [S.Who, 98.4, 100.25, null], [S.Arrival, 100.15, 102.15, null], [S.Proof, 102.05, 107.25, null], [S.Cta, 107.15, EPISODE.duration, null],
];
const ITEMS = phrases(captions.lines, 32);
const ACCENT = /ভুল|ফোনটা|টাকা|বিশ্বাসঘাতকতা|সামনে|ঘামের|পর্দা|চমকে|নাটক|ওষুধ|ক্লান্ত|ব্যাংক|লুকানো|ফ্ল্যাটের|অচেনা|প্রভাবশালী|যাতায়াত|মা-বাবাকেও|খবর|নির্মম|সম্মান|কষ্টের|স্ক্রিনশট|খেলা|রাগ|মরুভূমিতে|চাহিদা|অভিমান|শীতল|গ্রামকে|কাকে|লোকটা|প্রমাণ|মাটি|তিন/;

export const Episode02 = ({subtitles = true, sound = true}) => {
  useFonts();
  const t = useCurrentFrame() / EPISODE.fps;
  const live = SHOTS.map((s, i) => [s, i]).filter(([s]) => t >= s[1] && t < s[2]);
  const visible = live.length > 1 && !live.at(-1)[0][3] ? live.slice(-1) : live;
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      {visible.map(([[Shot, from, to, transition], i]) => {
        let view = <AbsoluteFill style={{isolation: 'isolate', overflow: 'hidden'}}><Shot t={t} /></AbsoluteFill>;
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
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 44%, transparent 62%, rgba(6,4,16,.5) 120%)'}} />
      {subtitles && <BoxCaptions items={ITEMS} t={t} accent={ACCENT} />}
      <AbsoluteFill style={{background: '#000', opacity: Math.max(1 - smooth(0, 0.3, t), smooth(EPISODE.duration - 0.4, EPISODE.duration - 0.03, t))}} />
      {sound && <Audio src={staticFile('ep02/master.flac')} />}
    </AbsoluteFill>
  );
};
