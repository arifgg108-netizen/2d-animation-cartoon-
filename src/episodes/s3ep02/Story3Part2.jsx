import React from 'react';
import {phrases} from '../../engine/Captions.jsx';
import {VerticalFilm} from '../../engine/vertical.jsx';
import {Grain} from '../s2ep02/sets.jsx';
import captions from './captions.json';
import {EPISODE} from './episode.js';
import * as S from './shots.jsx';

// [component, from, to, transition into this shot]
const SHOTS = [
  [S.Hook, 0, 6.35, null], [S.Meet, 6.15, 9.2, 'dissolve'], [S.SixMonths, 8.98, 11.85, 'dissolve'], [S.Mirror, 11.62, 16.25, 'dissolve'], [S.Wipes, 16.05, 18.6, 'dissolve'],
  [S.Flip, 18.4, 20.7, 'dissolve'], [S.Types, 20.5, 23.75, 'dissolve'], [S.Later, 23.55, 27.3, 'dissolve'], [S.Guards, 27.05, 31.65, 'dissolve'], [S.Hours, 31.65, 34.6, null],
  [S.NoOne, 34.6, 35.75, null], [S.Drinks, 35.55, 37.6, 'dissolve'], [S.GoneCold, 37.4, 39.35, 'dissolve'], [S.Weeps, 39.15, 41.45, 'dissolve'], [S.StepsIn, 41.45, 45.12, null],
  [S.EveryYear, 45.12, 48.65, null], [S.Years, 48.45, 51.55, 'dissolve'], [S.WhoIs, 51.55, 53.9, null], [S.Showed, 53.7, 55.45, 'dissolve'], [S.Loves, 55.25, 59.0, 'dissolve'],
  [S.Looks, 58.8, 62.42, 'dissolve'], [S.Stops, 62.42, 64.6, null], [S.WhoseFace, 64.4, 67.6, 'dissolve'], [S.Beware, 67.4, EPISODE.duration, 'dissolve'],
];
const ITEMS = phrases(captions.lines, 30);
const ACCENT = /রফিক|মেকানিক|মেয়ের|মেঘলা।|অফিসে|ছয়|খারাপ|কথাই|মুছে|উল্টে|বোঝে|নাদিয়া|পরে|ধোঁকা|দশ|আধ|^এক$|কেউ|নিজের|ঠান্ডা|চোখ|সোজা|কার|প্রতি|দুই|কোনোবারই|কে\?|জানি|ছবি|পাগলের|মুখের|থেমে|কমেন্টে|সাবধান,|তিনে|মেসেজ|ভাবতেও/;

export const Story3Part2 = (props) => <VerticalFilm episode={EPISODE} shots={SHOTS} items={ITEMS} accent={ACCENT} finish={(t) => <Grain t={t} />} {...props} />;
