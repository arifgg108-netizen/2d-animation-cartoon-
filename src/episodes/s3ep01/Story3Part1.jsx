import React from 'react';
import {phrases} from '../../engine/Captions.jsx';
import {VerticalFilm} from '../../engine/vertical.jsx';
import {Grain} from '../s2ep02/sets.jsx';
import captions from './captions.json';
import {EPISODE} from './episode.js';
import * as S from './shots.jsx';

// [component, from, to, transition into this shot]
const SHOTS = [
  [S.TwoAM, 0, 6.2, null], [S.SevenYears, 5.95, 8.1, 'dissolve'], [S.NotSeen, 7.85, 12.25, 'dissolve'], [S.GoesDark, 12.25, 15.25, null], [S.Who, 15.25, 19.5, null],
  [S.Bath, 19.2, 20.95, 'dissolve'], [S.Search, 20.95, 23.55, null], [S.Drum, 23.35, 25.65, 'dissolve'], [S.Found, 25.4, 28.1, 'dissolve'], [S.NeverTold, 27.95, 32.65, 'dissolve'],
  [S.Note, 32.4, 40.75, 'dissolve'], [S.Boils, 40.7, 42.15, null], [S.RedSari, 41.9, 46.6, 'dissolve'], [S.Lies, 46.4, 49.75, 'dissolve'], [S.Follows, 49.55, 54.0, 'dissolve'],
  [S.Enters, 53.8, 56.6, 'dissolve'], [S.Corner, 56.35, 58.75, 'dissolve'], [S.TwoCups, 58.55, 61.55, 'dissolve'], [S.Across, 61.35, 67.5, 'dissolve'], [S.Buzz, 67.5, 72.65, null],
  [S.Hides, 72.65, 76.2, null], [S.Secrets, 75.95, 80.1, 'dissolve'], [S.Which, 79.9, 86.2, 'dissolve'], [S.Comment, 85.95, 90.6, 'dissolve'], [S.Follow, 90.35, EPISODE.duration, 'dissolve'],
];
const ITEMS = phrases(captions.lines, 30);
const ACCENT = /মেসেজ|হাসছে|সাত|হাসতে|নিভে|^কে\?|ঘুমাও|খুঁজলো|ড্রামের|ফোন।|কোনোদিন|নোট|শুক্রবার|জান,|লাল|কাজল|বোনের|পিছু|চায়ের|কোণের|দুই|মুঠো|হাতেনাতে|নিজের|লুকিয়ে|গোপন|ধোঁকাটা|নাদিয়া\?|নাম|দুইয়ে|ফলো/;

export const Story3Part1 = (props) => <VerticalFilm episode={EPISODE} shots={SHOTS} items={ITEMS} accent={ACCENT} finish={(t) => <Grain t={t} />} {...props} />;
