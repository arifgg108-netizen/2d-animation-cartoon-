// Cast of story 4, "পাওনা". Faces come from the nova cast; only clothes change.
import {PEOPLE} from '../s4/people.js';

/** The husband, who tells the story: at home, and out with his friends. */
export const zayedOut = PEOPLE.zayed;
export const zayedHome = {...PEOPLE.zayed, outfit: 'shirt', sleeve: 1.42, ink: '#22304a', main: '#7f9cb8', mainDark: '#5f7c9a', mainLight: '#a9c2d8', clothDeep: '#3f5874', top: '#f4efe4', topDark: '#d6cdbb', legs: '#4a4f63', legsDark: '#363a4c', legsDeep: '#242736', legsLight: '#747a92', shoe: '#8a5a3a', shoeDark: '#5c3a22'};
/** His wife: a plain, much-washed house dress, no jewellery to speak of. */
export const meherHome = {...PEOPLE.meher, outfit: 'kurti', print: false, plain: true, sleeve: 1.5, ink: '#4a2f3a', main: '#d9a08c', mainDark: '#b97d6c', mainLight: '#f0c3b0', blouse: '#d9a08c', blouseDark: '#b97d6c', border: '#9a5f58', clothDeep: '#8a5550', yoke: '#9a5f58', scarf: '#f3e6d2', scarfDark: '#d9c6ae', gold: '#e6c08a', lip: '#c2606a', lid: '#c98a84', legs: '#efe3d4', legsDark: '#cfc0b0', legsDeep: '#a8998c', legsLight: '#fff', shoe: '#a5765a', shoeDark: '#7a5440'};
export const aarav = PEOPLE.aarav;
export const rayan = PEOPLE.rayan;
/** His mother, seen only in a framed photo. */
export const mother = {...PEOPLE.nuha, name: 'মা', age: 58, seed: 557, look: {nova: true, eye: [1.08, 0.98], old: true}, veil: '#f1e9dc', veilDark: '#cfc2b0', veilLight: '#ffffff', border: '#7c5a72', main: '#b59ab4', mainDark: '#8f7590', mainLight: '#d3bdd2', blouse: '#b59ab4', blouseDark: '#8f7590', clothDeep: '#5f4a62', lip: '#b5686a', browColor: '#8a7f7c'};
export const PEOPLE7 = {zayedOut, zayedHome, meherHome, aarav, rayan, mother};
