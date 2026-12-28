// Cast of "এগারো দিন পর". Neela is a widow of eleven days: plain white saree, no jewellery; her memories are in colour.
import {WEBTOON} from './webtoon.js';

export const neelaPast = {...WEBTOON.mehrin, name: 'নীলা', bindi: false};
export const neela = {...neelaPast, flower: false, plain: true, main: '#eceef6', mainDark: '#b9bfd6', mainLight: '#ffffff', sheer: '#d3d8e8', blouse: '#7d86a8', blouseDark: '#5d6688', clothDeep: '#474f70', gold: '#93a0c4', ink: '#2c3150', shoe: '#7d86a8', shoeDark: '#5d6688', lip: '#c4656a', blush: '#e58a80'};
const {arian} = WEBTOON;
export const rashedPlain = {...arian, name: 'রাশেদ', main: '#e8dcc6', mainDark: '#bda98a', mainLight: '#f8f0de', clothDeep: '#99876a'};
export const rashed = {...rashedPlain, main: '#3f7fd0', mainDark: '#2759a0', mainLight: '#6aa4ea', clothDeep: '#1c4480'}; // the blue shirt
export const moyna = {
  ...WEBTOON.mehrin, name: 'ময়না', age: 24, nature: 'সরল, সাহসী', seed: 307, scale: 0.92, bindi: false, flower: false, look: {}, ink: '#22303a', line: '#6e3a2a',
  skin: '#d49a6e', skinDark: '#b0744c', skinDeep: '#8c5636', blush: '#d2654e', lip: '#b84c4c', lipLight: '#e08a80', lash: '#1c1012', browColor: '#241618',
  hair: 'braid', hairColor: '#1f1a26', hairMid: '#2c2535', hairLight: '#6a5f86', hairDeep: '#120f18', hairLine: '#0a080e', irisDark: '#1e120e', iris: '#51331f', irisLight: '#a8713f',
  outfit: 'kameez', sleeve: 1.45, main: '#2f9c8f', mainDark: '#1f7269', mainLight: '#56bdb0', blouse: '#2f9c8f', blouseDark: '#1f7269', clothDeep: '#165048', scarf: '#f2a65a', scarfDark: '#cf7f38', gold: '#f6d27a', legs: '#e9e0cf', legsDark: '#c4b79e', legsDeep: '#a19479', legsLight: '#fff', shoe: '#8c5636', shoeDark: '#64391f',
};
export const PEOPLE = {neela, neelaPast, rashed, rashedPlain, moyna};
