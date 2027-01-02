import {useEffect, useState} from 'react';
import {cancelRender, continueRender, delayRender, staticFile} from 'remotion';

const FONTS = [
  ['Hind Siliguri', '600', 'hind-siliguri', 'bengali'], ['Hind Siliguri', '600', 'hind-siliguri', 'latin'],
  ['Baloo Da 2', '700', 'baloo-da-2', 'bengali'], ['Baloo Da 2', '700', 'baloo-da-2', 'latin'],
  ['Noto Sans Bengali', '500', 'noto-sans-bengali', 'bengali'], ['Noto Sans Bengali', '500', 'noto-sans-bengali', 'latin'],
  ['Tiro Bangla', '400', 'tiro-bangla', 'bengali'], ['Tiro Bangla', '400', 'tiro-bangla', 'latin'],
  ['Noto Serif Bengali', '800', 'noto-serif-bengali', 'bengali'], ['Noto Serif Bengali', '800', 'noto-serif-bengali', 'latin'],
  ['Baloo Da 2', '800', 'baloo-da-2', 'bengali'], ['Baloo Da 2', '800', 'baloo-da-2', 'latin'],
  ['Atma', '500', 'atma', 'bengali'], ['Atma', '500', 'atma', 'latin'],
];
export const useFonts = () => {
  const [handle] = useState(() => delayRender('Loading Bengali fonts'));
  useEffect(() => {
    Promise.all(FONTS.map(async ([family, weight, file, subset]) => {
      const face = new FontFace(family, `url(${staticFile(`fonts/${file}-${subset}-${weight}-normal.woff2`)}) format('woff2')`, {
        weight, unicodeRange: subset === 'latin' ? 'U+0000-00FF, U+2000-206F' : 'U+0951-0952, U+0964-0965, U+0980-09FF, U+200C-200D, U+20B9, U+25CC',
      });
      document.fonts.add(await face.load());
    })).then(() => continueRender(handle), cancelRender);
  }, [handle]);
};
