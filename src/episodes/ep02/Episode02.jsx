import React from 'react';
import {phrases} from '../../engine/Captions.jsx';
import {VerticalFilm} from '../../engine/vertical.jsx';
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

export const Episode02 = (props) => <VerticalFilm episode={EPISODE} shots={SHOTS} items={ITEMS} accent={ACCENT} {...props} />;
