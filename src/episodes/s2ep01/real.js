// Realistic versions of the new cast: natural proportions (about 7.3 heads) and painted colours.
import {CAST} from './cast.js';

const M = {hip: 402, thigh: 191, shin: 184, ankle: 28, torso: 216, shoulder: 55, pelvis: 16, stance: 19, upper: 122, fore: 106, neck: 11, r: {}, hand: 1.02, head: 0.74};
const W = {hip: 404, thigh: 192, shin: 180, ankle: 33, torso: 198, shoulder: 39, pelvis: 12, stance: 12, upper: 112, fore: 100, neck: 11, r: {}, hand: 0.86, head: 0.72};
export const REAL = {
  mehrin: {...CAST.mehrin, real: true, body: W, scale: 0.97,
    skin: '#dba27c', skinDark: '#b06f4f', skinLight: '#f6cfae', line: '#7a4431', crease: '#8a4a38', socket: '#a8604a', blush: '#dd6e5e',
    hairColor: '#2e1a14', hairDeep: '#170b09', hairMid: '#54301f', hairLight: '#8a5333', hairShine: '#d79a68', iris: '#4e2c18', irisLight: '#a86a38', lip: '#b84a46', lipDark: '#97353a', lipLight: '#f0a197',
    main: '#e6d6ba', mainDark: '#b59d79', mainDeep: '#947c5a', mainLight: '#f9f0de', clothLine: '#6b5540', top: '#a9472a', topDark: '#6f2814', topLight: '#cf6a47', legs: '#3c5480', legsDark: '#22334f', legsDeep: '#17243a', legsLight: '#6482b0', shoe: '#7c452c', shoeDark: '#522a19'},
  arian: {...CAST.arian, real: true, body: M, scale: 1.02,
    skin: '#cf976d', skinDark: '#9c6243', skinLight: '#efc59d', line: '#6b3c29', crease: '#7c4430', socket: '#94553c', blush: '#cc6650',
    hairColor: '#2c1b14', hairDeep: '#140b08', hairMid: '#4f3223', hairLight: '#80543a', hairShine: '#c08f66', iris: '#473219', irisLight: '#a07a3e', lip: '#b06a58', lipDark: '#8d4b3e', lipLight: '#dea08c',
    main: '#456d9b', mainDark: '#27456b', mainDeep: '#1b3252', mainLight: '#7ba0c9', clothLine: '#1c2b40', top: '#ece6da', topDark: '#aba28f', topLight: '#fffdf7', trim: '#e3b76a', metal: '#c99a4e', legs: '#43454f', legsDark: '#25262d', legsDeep: '#18191e', legsLight: '#6b6e7b', shoe: '#ece6d8', shoeDark: '#b0a693'},
};
