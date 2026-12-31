// Who plays in part 3: the cast of parts 1 and 2, and the couple as they were eight years ago.
import {imran, imranHome, nadia, nadiaHome} from '../s3ep01/film.js';
import {keeper} from '../s3ep02/film.js';

export {imran, imranHome, keeper, nadia, nadiaHome};
/** Imran at twenty-four: same face, only stubble, a sky-blue shirt. */
export const imranYoung = {...imran, age: 24, scale: 1.02, look: {...imran.look, beard: 'stubble', eye: [1.05, 1.02]}, body: {...imran.body, shoulder: 60}, outfit: 'shirt', sleeve: 1.05, ink: '#1c2c44', main: '#8fc0de', mainDark: '#6699bb', mainLight: '#c2e2f3', clothDeep: '#3f6a88', legs: '#54617a', legsDark: '#3b465c', legsDeep: '#2a3344', legsLight: '#7d8ba6'};
/** Nadia at twenty-three: marigold kameez, a plain bun that has no jasmine in it yet. */
export const nadiaYoung = {...nadiaHome, age: 23, ink: '#4a2410', main: '#eeb23c', mainDark: '#cb8a22', mainLight: '#fbd57e', blouse: '#eeb23c', blouseDark: '#cb8a22', clothDeep: '#97601a', scarf: '#2f8f86', scarfDark: '#1f6b64', gold: '#fff0c8', bindi: true, lip: '#b8505a'};
/** …and a moment later, with the jasmine he gave her. */
export const nadiaYoungGajra = {...nadiaYoung, gajra: true};
export const PEOPLE6 = {imranYoung, nadiaYoung, nadiaYoungGajra};
