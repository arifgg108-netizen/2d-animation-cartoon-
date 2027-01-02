import React from 'react';
import {phrases} from '../../engine/Captions.jsx';
import {VerticalFilm} from '../../engine/vertical.jsx';
import captions from './captions.json';
import {EPISODE} from './episode.js';
import * as S from './shots.jsx';

// [component, from, to, transition into this shot]
const SHOTS = [
  [S.HookStrip, 0, 1.85, null], [S.HookWife, 1.85, 4.8, null], [S.HookNight, 4.8, 7.1, null], [S.HouseDay, 6.95, 8.25, 'dissolve'], [S.Asks, 8.25, 12.42, null], [S.Scroll, 12.42, 16.8, null], [S.Stares, 16.8, 19.0, null], [S.Leaves, 19.0, 22.45, null],
  [S.TeaTime, 22.2, 28.0, 'dissolve'], [S.HouseNight, 27.85, 28.75, 'dissolve'], [S.Closet, 28.6, 30.85, 'dissolve'], [S.CoverShot, 30.7, 33.2, 'dissolve'], [S.Suspects, 33.2, 36.75, null], [S.PageOne, 36.55, 42.72, 'dissolve'], [S.MyMother, 42.72, 45.0, null],
  [S.Flips, 44.85, 47.05, 'dissolve'], [S.EveryoneElse, 47.05, 51.15, null], [S.Nowhere, 50.95, 54.5, 'dissolve'], [S.TodayPage, 54.3, 61.65, 'dissolve'], [S.LastLeaf, 61.65, 68.7, null], [S.Question, 68.55, 72.5, 'dissolve'], [S.NextPart, 72.1, EPISODE.duration, 'dissolve'],
];
const ITEMS = phrases(captions.lines, 30);
const ACCENT = /ওষুধ[।,]|হিসাব$|কেনেনি|দাম|রাতেই|সকালে|ব্যথা|শেষ,|ফোন|তুলেই|একশো|তাকিয়ে|আস্তে|লাগবে|বন্ধুদের|চারশো|কেউ|আলমারিতে|খাতা$|হিসাব।|মনে$|কোথায়$|কালকের$|চল্লিশ|ষাট|পাতার|ছেলে$|মা$|আছি।|মানুষটা|কোথাও|প্রথমবার|পঞ্চাশ।|কেটে|নাম|নিচে|পাওনা|কমেন্টে/;

export const Story4Part1 = (props) => <VerticalFilm episode={EPISODE} shots={SHOTS} items={ITEMS} accent={ACCENT} vignette={false} {...props} />;
