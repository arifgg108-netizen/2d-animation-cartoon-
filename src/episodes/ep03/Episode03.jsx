import React from 'react';
import {phrases} from '../../engine/Captions.jsx';
import {VerticalFilm} from '../../engine/vertical.jsx';
import captions from './captions.json';
import {EPISODE} from './episode.js';
import * as S from './shots.jsx';

// [component, from, to, transition into this shot]
const SHOTS = [
  [S.FromFarm, 0, 3.7, null], [S.PullFile, 3.4, 8.4, 'dissolve'], [S.Silence, 8.3, 11.9, null], [S.Expected, 11.6, 15.6, 'dissolve'], [S.GoBack, 15.3, 18.35, 'dissolve'],
  [S.Chess, 18.05, 22.35, 'dissolve'], [S.Verdict, 22.15, 25.45, null], [S.Smug, 25.2, 29.3, 'dissolve'], [S.Elders, 29.0, 32.6, 'whip'], [S.Family, 32.5, 34.55, null],
  [S.Proofs, 34.45, 39.75, null], [S.Answer, 39.6, 50.0, null], [S.Innocent, 49.75, 53.45, 'dissolve'], [S.VoiceNote, 53.35, 58.05, null], [S.Truth, 57.85, 60.6, null],
  [S.Bury, 60.3, 65.3, 'dissolve'], [S.Light, 65.0, 69.1, 'dissolve'], [S.NoFight, 68.85, 71.3, 'dissolve'], [S.Legal, 71.0, 73.95, 'whip'], [S.Leave, 73.65, 76.5, 'dissolve'],
  [S.Farewell, 76.2, 86.55, 'dissolve'], [S.Stay, 86.15, 91.1, 'dissolve'], [S.NewStart, 90.8, 93.5, 'dissolve'], [S.Ending, 93.2, 95.95, 'dissolve'], [S.Question, 95.65, EPISODE.duration, 'dissolve'],
];
const ITEMS = phrases(captions.lines, 32);
const ACCENT = /খেজুর|আসল|ফাইলটা|বন্ধ|গরিব|অপমান|চালটা|কল্পনাও|সিদ্ধান্তটাই|ভয়|মুরব্বিরা|প্রভাবশালী|স্টেটমেন্ট|নথি|জোর|শান্ত|সম্মান|হিসাব|নির্দোষ|ভয়েস|নাটক|সত্য|আত্মসম্মান|আবেগকে|মিথ্যার|মারামারিতে|আইনি|মা-বাবার|তাকিয়ে|কাঁটার|ছুরি|তোমারই|ফ্লাইটে|নতুন|অভিনয়|ইতি|ভুল|বিশ্বাস|চুপ|মতামত/;

export const Episode03 = (props) => <VerticalFilm episode={EPISODE} shots={SHOTS} items={ITEMS} accent={ACCENT} {...props} />;
