// Cast of story 4, "পাওনা". Faces come from the nova cast; only clothes change.
import {PEOPLE} from '../s4/people.js';

/** The husband, who tells the story: at home, and out with his friends. */
export const zayedOut = PEOPLE.zayed;
export const zayedHome = {...PEOPLE.zayed, outfit: 'shirt', sleeve: 1.42, ink: '#22304a', main: '#7f9cb8', mainDark: '#5f7c9a', mainLight: '#a9c2d8', clothDeep: '#3f5874', top: '#f4efe4', topDark: '#d6cdbb', legs: '#4a4f63', legsDark: '#363a4c', legsDeep: '#242736', legsLight: '#747a92', shoe: '#8a5a3a', shoeDark: '#5c3a22'};
/** His wife: Nuha exactly as designed, sage hijab and deep-teal dress. */
export const nuhaHome = PEOPLE.nuha;
export const aarav = PEOPLE.aarav;
export const rayan = PEOPLE.rayan;
/** His mother: grey hair under the end of a cream saree, glasses. Kept well apart from Nuha. */
export const mother = {...PEOPLE.nuha, name: 'মা', age: 58, seed: 557, look: {nova: true, eye: [1.06, 0.96], old: true, glasses: '#6a3a34'}, hair: 'veil', outfit: 'saree', sleeve: 1.1, ink: '#5a2c3a', sheer: '#f1e2c4', skin: '#dda679', skinDark: '#c08458', skinDeep: '#99623e', skinLight: '#f4cba0', blush: '#d87a62', hairColor: '#a9a3a4', hairMid: '#bdb7b8', hairTip: '#cfcacb', hairLight: '#eeeaea', hairDeep: '#7f7779', hairLine: '#5f5759', browColor: '#8a7f7c', iris: '#5a3a24', irisLight: '#a8703c', main: '#fbf0da', mainDark: '#dcc8a6', mainLight: '#ffffff', blouse: '#a8303f', blouseDark: '#7c1f30', border: '#b8384a', clothDeep: '#8f2438', lip: '#b5686a', gold: '#d9a44a'};
export const PEOPLE7 = {zayedOut, zayedHome, nuhaHome, aarav, rayan, mother};
