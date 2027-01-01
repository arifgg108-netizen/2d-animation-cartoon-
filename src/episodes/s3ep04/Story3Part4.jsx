import React from 'react';
import {phrases} from '../../engine/Captions.jsx';
import {VerticalFilm} from '../../engine/vertical.jsx';
import {Grain} from '../s2ep02/sets.jsx';
import captions from './captions.json';
import {EPISODE} from './episode.js';
import * as S from './shots.jsx';

// [component, from, to, transition into this shot]
const SHOTS = [
  [S.Hook, 0, 7.3, null], [S.EmptyBed, 7.3, 10.1, null], [S.Waiting, 9.95, 12.5, 'dissolve'], [S.Swears, 12.5, 17.6, null], [S.Asked, 17.6, 22.6, null],
  [S.Slept, 22.6, 27.7, null], [S.Months, 27.7, 33.0, null], [S.WhyNot, 33.0, 35.0, null], [S.CameToTell, 35.0, 37.4, null], [S.Hushes, 37.4, 39.85, null],
  [S.NoWords, 39.85, 42.35, null], [S.TakesPhone, 42.35, 47.0, null], [S.Goes, 47.0, 52.5, null], [S.DoorShuts, 52.5, 54.7, null], [S.LightsUp, 54.5, 57.55, 'dissolve'],
  [S.Rafiq, 57.55, 59.1, null], [S.Meghla, 59.1, 63.8, null], [S.WhoIsYours, 63.65, 66.4, 'dissolve'], [S.Deleted, 66.25, 68.45, 'dissolve'], [S.WouldYou, 68.3, 72.45, 'dissolve'],
  [S.NotJust, 72.3, 77.05, 'dissolve'], [S.Judge, 76.9, 83.35, 'dissolve'], [S.GiveTime, 83.15, 86.65, 'dissolve'], [S.Someday, 86.45, 90.75, 'dissolve'], [S.Silence, 90.55, 93.9, 'dissolve'],
  [S.TooLate, 93.75, 96.9, 'dissolve'], [S.TheEnd, 96.4, EPISODE.duration, 'dissolve'],
];
const ITEMS = phrases(captions.lines, 30);
const ACCENT = /ছয়|ভাত|ছুটে|খালি|ব্যাগ|বিশ্বাস|হয়নি|শুধু|সেটুকুই|অন্য|ঘুমাতে|হাসল|কদিন|ঘুমাইনি|একবার|বলতে|অনেকবার|বলেছিলে|পরে|আর$|ড্রামের|ব্যাগে|ভালোবেসেছিলাম|নিয়ে|রেখে|দরজাটা|বন্ধ|জ্বলে|রফিক|জেগে|সময়|মুছে|মেনে|উত্তর|বলুন|ঠিক|ভুল|গুরুত্ব|একদিন|থাকবে$|চুপ|ভাববেন|বুঝুন|হারিয়ে/;

export const Story3Part4 = (props) => <VerticalFilm episode={EPISODE} shots={SHOTS} items={ITEMS} accent={ACCENT} finish={(t) => <Grain t={t} />} {...props} />;
