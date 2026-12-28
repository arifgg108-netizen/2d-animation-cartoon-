import React from 'react';
import {phrases} from '../../engine/Captions.jsx';
import {VerticalFilm} from '../../engine/vertical.jsx';
import captions from './captions.json';
import {EPISODE} from './episode.js';
import * as S from './shots.jsx';

// [component, from, to, transition into this shot]
const SHOTS = [
  [S.Hook, 0, 5.1, null], [S.Ten, 4.9, 6.85, 'dissolve'], [S.Calling, 6.8, 9.05, null], [S.Shaking, 9.05, 10.95, null], [S.Lost, 10.7, 13.45, 'dissolve'],
  [S.Answer, 13.25, 16.15, 'dissolve'], [S.Girl, 16.15, 21.2, null], [S.Who, 21.2, 23.1, null], [S.Address, 23.0, 25.05, null], [S.Ended, 25.05, 26.85, null],
  [S.Awake, 26.6, 31.5, 'dissolve'], [S.Late, 31.2, 35.95, 'dissolve'], [S.Money, 35.7, 38.85, 'dissolve'], [S.Boxes, 38.65, 43.0, 'whip'], [S.Years, 42.8, 46.75, 'dissolve'],
  [S.Doubt, 46.6, 50.95, 'dissolve'], [S.Walk, 50.65, 53.2, 'dissolve'], [S.Narrow, 53.1, 56.35, null], [S.House, 56.15, 60.1, 'dissolve'], [S.Gift, 59.9, 62.5, 'dissolve'],
  [S.Rage, 62.3, 65.95, 'dissolve'], [S.Door, 65.95, 70.45, null], [S.Voice, 70.4, 72.05, null], [S.Knows, 72.05, 73.75, null], [S.Sent, 73.6, 76.4, 'dissolve'],
  [S.Herself, 76.35, 77.75, null], [S.Riddle, 77.6, 80.1, 'dissolve'], [S.Comment, 79.95, 82.95, 'dissolve'], [S.End, 82.8, EPISODE.duration, 'dissolve'],
];
const ITEMS = phrases(captions.lines, 32);
const ACCENT = /এগারো|নম্বর|দশটা|রাশেদ।|কাঁপছিল|নিখোঁজ|ধরলো|মেয়ের|খেয়ে|উনি\?|ঠিকানা|লাইন|ঘুমাতে|মনে|দেরি|ওভারটাইম|আট|হিসাব|দুটো|খিদে|পাঁচ|আরেকটা|কাঁদছে|ঠকিয়েছে|সরু|টিনের|আধখোলা|নীল |শার্ট|কিনে|রাগে|ধাক্কা|গলা|বাবা|চেনে|পাঠিয়েছে|নিজে।|^কে$|কমেন্টে|পরের|সাবস্ক্রাইব/;

export const Story2 = (props) => <VerticalFilm episode={EPISODE} shots={SHOTS} items={ITEMS} accent={ACCENT} {...props} />;
