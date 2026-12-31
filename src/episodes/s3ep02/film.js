// Who plays in part 2: Imran and Nadia as in part 1, Meghla (first shown on the cast sheet as "Anika") and the tea-shop keeper.
import {imran, imranHome, nadia, nadiaHome} from '../s3ep01/film.js';
import {PEOPLE} from '../s3ep01/people.js';

export {imran, imranHome, nadia, nadiaHome};
export const meghla = {...PEOPLE.anika, name: 'মেঘলা', nature: 'হাসিখুশি, সহজ'};
/** At home at night: a soft lilac kameez. */
export const meghlaHome = {...meghla, outfit: 'kameez', sleeve: 1.5, ink: '#2c2348', main: '#a99bd6', mainDark: '#8375b4', mainLight: '#cfc4ee', blouse: '#a99bd6', blouseDark: '#8375b4', clothDeep: '#594c86', scarf: '#e6b7c4', scarfDark: '#c58c9e', gold: '#f3e3ff'};
/** The keeper of the tea shop, greying, a checked gamcha round his neck. */
export const keeper = {...PEOPLE.fahim, name: 'দোকানদার', age: 48, nature: 'সরল, দয়ালু', seed: 467, scale: 0.97, ink: '#2b2416', look: {shape: 'round', beard: 'full', eye: [0.98, 0.92], old: false},
  skin: '#b98256', skinDark: '#96603a', skinDeep: '#734526', skinLight: '#d8a578', browColor: '#6d6660', hairColor: '#8b8681', hairMid: '#a39e98', hairLight: '#bab5af', hairDeep: '#6d6864', hairLine: '#55504c',
  outfit: 'shirt', sleeve: 1.05, main: '#d9cfae', mainDark: '#b3a680', mainLight: '#f2ebd0', clothDeep: '#7e7350', legs: '#4c5a6a', legsDark: '#364250', legsDeep: '#273039', legsLight: '#76869a', gold: '#b99a4e'};
// The same day in other years: only her sari changes.
export const nadiaBlue = {...nadia, ink: '#0e1a3a', main: '#2f5fae', mainDark: '#20437f', mainLight: '#6a95da', sheer: '#27519a', blouse: '#5a1f38', blouseDark: '#3c1224', clothDeep: '#13284e'};
export const nadiaGreen = {...nadia, ink: '#0f2a28', main: '#17786a', mainDark: '#0e574c', mainLight: '#35a08e', sheer: '#12675a', blouse: '#7a1f3a', blouseDark: '#571328', clothDeep: '#0a3d36'};
export const PEOPLE5 = {meghla, meghlaHome, keeper, nadiaBlue, nadiaGreen};
