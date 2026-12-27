// People who appear only in the last episode, built on the shared model sheet.
import {CAST} from '../../characters/cast.js';

const {ibrahim, wife, abir, father} = CAST;
export const elder1 = {...father, name: 'মুরব্বি', seed: 91, hairColor: '#f1eee6', hairMid: '#dcd7cb', hairLight: '#ffffff', beard: 0.95, main: '#f7f4ea', mainDark: '#cbc5b4', mainLight: '#ffffff', trim: '#7d8f6b', trimDark: '#5a6a4c'};
export const elder2 = {...father, name: 'মুরব্বি', seed: 97, scale: 1, skin: '#94623f', skinDark: '#6e472c', skinLight: '#b07c55', hairColor: '#8d8984', hairMid: '#a5a19c', hairLight: '#c9c5c0', beard: 0.6, main: '#7f9a94', mainDark: '#5b736e', mainLight: '#a2bab5', trim: '#e9e2cc', trimDark: '#bdb59c'};
export const elder3 = {...father, name: 'মুরব্বি', seed: 101, scale: 0.95, hairColor: '#d9d5cd', hairMid: '#bdb8b0', hairLight: '#f3f1ec', beard: 0.85, main: '#a9835a', mainDark: '#7f5f3e', mainLight: '#c7a47c', trim: '#f0e4c8', trimDark: '#c7b88f'};
export const man1 = {...ibrahim, name: 'গ্রামবাসী', seed: 103, scale: 0.98, hair: 'quiff', beard: 0, skin: '#c48f66', skinDark: '#9b6c49', skinLight: '#dcab82', main: '#a65b3a', mainDark: '#7c4027', mainLight: '#c67c58', trim: '#f0dcc0', legs: '#39465a', legsDark: '#263040'};
export const man2 = {...ibrahim, name: 'গ্রামবাসী', seed: 107, scale: 1.05, beard: 0.7, skin: '#8f5d3c', skinDark: '#6a432a', skinLight: '#aa7751', main: '#3f6a8a', mainDark: '#2b4c66', mainLight: '#6189a8', trim: '#dce6ee', legs: '#54483c', legsDark: '#3a312a'};
export const woman1 = {...wife, name: 'গ্রামবাসী', seed: 109, scale: 0.94, bindi: false, main: '#b8863a', mainDark: '#8a6226', mainLight: '#d3a65c', trim: '#6a2a4a', trimDark: '#4a1b33', blouse: '#6a2a4a', blouseDark: '#4a1b33', legs: '#b8863a', legsDark: '#8a6226'};
export const leaderWife = {...wife, name: 'লোকটার স্ত্রী', seed: 113, scale: 0.97, skin: '#ddab84', skinDark: '#ba8762', skinLight: '#efc6a3', main: '#5a3474', mainDark: '#3f2354', mainLight: '#7a5296', trim: '#d9a94e', trimDark: '#a87c2e', blouse: '#d9a94e', blouseDark: '#a87c2e', legs: '#5a3474', legsDark: '#3f2354'};
export const lawyer = {...abir, name: 'উকিল', seed: 127, beard: 0, main: '#1b1d26', mainDark: '#101118', mainLight: '#343846', trim: '#ffffff', trimDark: '#cfd4dc', legs: '#23252f', legsDark: '#14151c', shoe: '#14151c', shoeDark: '#0a0a0f'};
// Ibrahim after the story: the same man in a clean sky-blue shirt.
export const ibrahimNew = {...ibrahim, main: '#5d93b8', mainDark: '#417090', mainLight: '#86b4d2', trim: '#f4efe2', trimDark: '#cfc7b2'};
