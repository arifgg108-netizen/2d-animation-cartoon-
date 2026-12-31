import React from 'react';
import {phrases} from '../../engine/Captions.jsx';
import {VerticalFilm} from '../../engine/vertical.jsx';
import {Grain} from '../s2ep02/sets.jsx';
import captions from './captions.json';
import {EPISODE} from './episode.js';
import * as S from './shots.jsx';

// [component, from, to, transition into this shot]
const SHOTS = [
  [S.Hook, 0, 5.0, null], [S.Froze, 4.75, 8.45, 'dissolve'], [S.NoName, 8.3, 11.2, 'dissolve'], [S.GoHome, 11.2, 15.95, null], [S.ThreeAM, 15.7, 19.62, 'dissolve'],
  [S.Thousands, 19.45, 21.4, 'dissolve'], [S.FirstLines, 21.25, 23.6, 'dissolve'], [S.AllNight, 23.4, 27.35, 'dissolve'], [S.Burns, 27.15, 31.0, 'dissolve'], [S.Number, 30.8, 34.7, 'dissolve'],
  [S.Understands, 34.7, 38.6, null], [S.Revealed, 38.4, 41.75, 'dissolve'], [S.EightYears, 41.5, 46.85, 'dissolve'], [S.Promise8, 46.65, 49.95, 'dissolve'], [S.Forgot, 49.95, 52.6, null],
  [S.OnlyHers, 52.4, 57.05, 'dissolve'], [S.Writes, 56.85, 59.9, 'dissolve'], [S.NextRoom, 59.9, 61.75, null], [S.TheMessage, 61.55, 69.6, 'dissolve'], [S.Knew, 69.4, 72.35, 'dissolve'],
  [S.Silent, 72.15, 73.95, 'dissolve'], [S.Choice, 73.75, 78.2, 'dissolve'], [S.LastPart, 78.0, EPISODE.duration, 'dissolve'],
];
const ITEMS = phrases(captions.lines, 30);
const ACCENT = /গোপন|জন্মদিন|থমকে|ছবির|নাম$|বাড়ি|ঘরেই|তিনটা|জান"|হাজার|খাব|সারারাত|ঘুম$|জ্বলে|ভালোবাসে|নম্বরটা|নিজের|বুঝল,|ইমরান।|আট|বিয়ের|প্রতি|ভুলে|ভোলেনি|শুধু|বন্ধ|আজও|মনে|পাশের|মেসেজ।|ছয়|রফিক|মেকানিক|পড়েছ|প্রথম|চুপ|কী|থাকতেন|যেতেন|কমেন্টে|শেষ/;

export const Story3Part3 = (props) => <VerticalFilm episode={EPISODE} shots={SHOTS} items={ITEMS} accent={ACCENT} finish={(t) => <Grain t={t} />} {...props} />;
