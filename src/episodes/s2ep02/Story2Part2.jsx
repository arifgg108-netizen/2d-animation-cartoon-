import React from 'react';
import {phrases} from '../../engine/Captions.jsx';
import {VerticalFilm} from '../../engine/vertical.jsx';
import captions from './captions.json';
import {EPISODE} from './episode.js';
import {Grain} from './sets.jsx';
import * as S from './shots.jsx';

// [component, from, to, transition into this shot]
const SHOTS = [
  [S.Imagine, 0, 4.35, null], [S.Found, 4.15, 8.4, 'dissolve'], [S.Quarrel, 8.1, 12.85, 'dissolve'], [S.Ultimatum, 12.85, 16.65, null], [S.Mute, 16.65, 19.05, null],
  [S.Leaving, 18.8, 21.1, 'dissolve'], [S.Return, 20.85, 25.45, 'dissolve'], [S.Glad, 25.45, 27.65, null], [S.Unasked, 27.4, 31.1, 'dissolve'], [S.Uncle, 30.8, 33.4, 'dissolve'],
  [S.Secret, 33.15, 36.6, 'dissolve'], [S.Overtime, 36.4, 38.95, 'dissolve'], [S.Feeding, 38.7, 42.5, 'dissolve'], [S.Hands, 42.2, 46.45, 'dissolve'], [S.Praise, 46.45, 52.85, null],
  [S.Breath, 52.85, 55.5, null], [S.Banished, 55.25, 58.35, 'dissolve'], [S.Praised, 58.1, 61.4, 'dissolve'], [S.Years, 61.2, 63.4, 'dissolve'], [S.Asks, 63.2, 67.35, 'dissolve'],
  [S.Choke, 67.35, 70.85, null], [S.Lie, 70.85, 75.0, null], [S.Gaze, 75.0, 78.25, null], [S.Pillow, 78.25, 83.6, null], [S.Eleven, 83.4, 85.65, 'dissolve'],
  [S.News, 85.45, 88.3, 'dissolve'], [S.Accident, 88.05, 91.85, 'push'], [S.Knew, 91.55, 93.7, 'dissolve'], [S.Silent, 93.7, 96.8, null], [S.Comment, 96.6, 99.4, 'dissolve'],
  [S.EyeToEye, 99.4, 105.45, null], [S.Subscribe, 105.2, 110.8, 'dissolve'], [S.End, 110.6, EPISODE.duration, 'dissolve'],
];
const ITEMS = phrases(captions.lines, 30);
const ACCENT = /প্রেমিকা|শাশুড়ি|তিন|রাগের|তোমার$|আমি।|বলেনি|বেরিয়ে|গ্রামে|খুশি|একবারও|কেমন|রাখেনি|ওভারটাইম|মিথ্যে|রোজ|খাওয়াতো|হাত|রান্না|টিফিন|নিঃশ্বাস|তাড়িয়েছে|ভালো|এলো|সত্যিটা|অফিসের|কদিন|তাকিয়ে|বালিশের|খবরের|এগারো|দুর্ঘটনার|বাইক|জানতেন|চুপ|কমেন্টে|জায়গায়|চোখে|শেষ|সাবস্ক্রাইব|ফলো|পরের/;
const CAPTIONS = {font: 'Noto Serif Bengali', weight: 800, size: 56};

export const Story2Part2 = (props) => <VerticalFilm episode={EPISODE} shots={SHOTS} items={ITEMS} accent={ACCENT} captions={CAPTIONS} finish={(t) => <Grain t={t} />} {...props} />;
