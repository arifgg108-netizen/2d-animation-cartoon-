import React from 'react';
import {phrases} from '../../engine/Captions.jsx';
import {VerticalFilm} from '../../engine/vertical.jsx';
import {Grain} from '../s2ep02/sets.jsx';
import captions from './captions.json';
import {EPISODE} from './episode.js';
import * as S from './shots.jsx';

// [component, from, to, transition into this shot]
const SHOTS = [
  [S.Vigil, 0, 4.5, null], [S.AskWhy, 4.25, 10.2, 'dissolve'], [S.ForYou, 9.95, 23.45, 'dissolve'], [S.Alone, 23.2, 27.6, 'dissolve'], [S.Confess, 27.35, 36.75, 'dissolve'],
  [S.Blessing, 36.75, 42.7, null], [S.RiceForOne, 42.45, 45.9, 'dissolve'], [S.Gives, 45.65, 50.3, 'dissolve'], [S.HandOver, 50.05, 54.0, 'dissolve'], [S.LeftBehind, 53.8, 57.6, 'dissolve'],
  [S.Opens, 57.35, 60.65, 'dissolve'], [S.Unsent, 60.55, 64.1, 'dissolve'], [S.Writes, 63.85, 74.0, 'dissolve'], [S.Ride, 73.7, 77.9, 'dissolve'], [S.NeverHome, 77.65, 80.35, 'dissolve'],
  [S.BringHome, 80.0, 83.45, 'dissolve'], [S.Settled, 83.2, 85.75, 'dissolve'], [S.Works, 85.5, 87.6, 'dissolve'], [S.Rings, 87.4, 90.0, 'dissolve'], [S.ComeHome, 90.0, 93.85, null],
  [S.Words, 93.6, 99.1, 'dissolve'], [S.Hug, 98.8, 103.05, 'dissolve'], [S.CallNow, 102.85, 105.2, 'dissolve'], [S.NoAnswer, 105.0, 109.8, 'dissolve'], [S.Finale, 109.5, EPISODE.duration, 'dissolve'],
];
const ITEMS = phrases(captions.lines, 30);
const ACCENT = /জানতেন|ফোনে|অপেক্ষাই|অপেক্ষা|ছেলের|তোমার$|তোমারও|ছেলে$|একা|পায়ের|পাঠাইনি|তাড়িয়েছিলাম|মাথায়|জানি।|একজনের|নিজেরটা|বউ|ফোনটা|ভুলে|মেসেজ|পাঠানো|সব|রাগ$|খারাপ|বাড়ি|কোনোদিন|দেরিতে|চাকরি|সন্ধ্যায়|ভাত|রাগের|ফিরিয়ে|জড়িয়ে|সময়|ফোন|হারিয়ে|উত্তর|ভালোবাসলে|মা।/;
const CAPTIONS = {font: 'Noto Serif Bengali', weight: 800, size: 56};

export const Story2Part3 = (props) => <VerticalFilm episode={EPISODE} shots={SHOTS} items={ITEMS} accent={ACCENT} captions={CAPTIONS} finish={(t) => <Grain t={t} />} {...props} />;
