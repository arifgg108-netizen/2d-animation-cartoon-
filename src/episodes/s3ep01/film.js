// Who plays in part 1. Imran keeps his design; Nadia is the woman first shown on the cast sheet as "Maya".
import {PEOPLE} from './people.js';

export const imran = PEOPLE.imran; // Friday panjabi
export const imranHome = {...imran, outfit: 'shirt', sleeve: 1.05, main: '#7d9aa8', mainDark: '#587484', mainLight: '#aac3cd', clothDeep: '#3b5260', ink: '#1b2733', legs: '#3b4256', legsDark: '#2a3042', legsDeep: '#1e2230', legsLight: '#5c6580'};
const nadiaBase = {...PEOPLE.maya, name: 'নাদিয়া', nature: 'শান্ত, রহস্যময়'};
/** At home: soft kameez, plain bun. */
export const nadiaHome = {...nadiaBase, gajra: false, bindi: false, plain: true, outfit: 'kameez', sleeve: 1.5, ink: '#3a1f36', main: '#c98aa0', mainDark: '#a3657e', mainLight: '#e6b3c2', blouse: '#c98aa0', blouseDark: '#a3657e', clothDeep: '#7c4860', scarf: '#8f6fae', scarfDark: '#6b5088', gold: '#f3d3b4', lip: '#a8485a', legs: '#efe3da', legsDark: '#cdbfb6', legsDeep: '#a8998f', legsLight: '#fff'};
/** Friday: the red sari, kohl, jasmine. */
export const nadia = {...nadiaBase, ink: '#3a0c1a', main: '#c91f35', mainDark: '#931127', mainLight: '#ec5562', sheer: '#a8172c', blouse: '#2c1a35', blouseDark: '#1b0f22', clothDeep: '#5e0a1a', gold: '#f0bf55', lip: '#b3162e', lipLight: '#e8707c'};
export const PEOPLE4 = {imran, imranHome, nadia, nadiaHome};
