// Cast of part 2: the same Neela and Rashed as part 1, and the woman in the dark room.
import {neela, neelaPast, rashed, rashedPlain} from '../s2ep01/people.js';

export {neela, neelaPast, rashed, rashedPlain};
export const maa = {
  ...neela, name: 'মা', age: 62, nature: 'মমতাময়ী, গভীর, সব বোঝেন', seed: 401, scale: 0.9, hair: 'veil', look: {old: true}, plain: true, bindi: false, flower: false,
  ink: '#2b2438', line: '#6a3c2a', skin: '#d6a27a', skinDark: '#b57f5a', skinDeep: '#8f5c3c', skinLight: '#eec39c', blush: '#cf7660', lash: '#2a1a1c', browColor: '#75696e', mouthLine: '#7c3a34', lip: '#b36a5e', lipLight: '#d59a8a',
  hairColor: '#b4b0ba', hairMid: '#c6c2cb', hairLight: '#efedf3', hairDeep: '#7f7a8a', hairLine: '#5b5666', irisDark: '#24150f', iris: '#5a3a24', irisLight: '#a57a4e',
  main: '#a9a2c4', mainDark: '#7d7799', mainLight: '#cfcae4', sheer: '#8f8aa8', blouse: '#5e5878', blouseDark: '#46415c', clothDeep: '#37324a', gold: '#f0e6d2', shoe: '#6b4a38', shoeDark: '#4a3226',
};
export const PEOPLE2 = {neela, neelaPast, rashed, rashedPlain, maa};
