// Cast of the third story, webtoon-drama style. Nobody from earlier stories. Working names until the script arrives.
const M = {hip: 408, thigh: 194, shin: 187, ankle: 28, torso: 212, shoulder: 60, pelvis: 17, stance: 19, upper: 120, fore: 106, neck: 13, r: {}, hand: 0.98, head: 0.76};
const W = {hip: 408, thigh: 194, shin: 181, ankle: 33, torso: 190, shoulder: 38, pelvis: 11, stance: 10, upper: 108, fore: 96, neck: 13, r: {}, hand: 0.82, head: 0.76};
const woman = {sex: 'f', style: 'webtoon', body: W, lash: '#1f1015', mouthLine: '#8c2b35', legsLight: '#fff'};
const man = {sex: 'm', style: 'webtoon', body: M, lash: '#1b1216', mouthLine: '#7c3630'};

export const PEOPLE = {
  anika: {
    ...woman, name: 'আনিকা', age: 27, nature: 'আত্মবিশ্বাসী, স্পষ্টভাষী', seed: 411, scale: 0.98, ink: '#1c1f3a', line: '#8a4a3c', look: {shape: 'sharp', eye: [1.02, 0.92]},
    skin: '#f6d0b0', skinDark: '#dfa686', skinDeep: '#be8266', skinLight: '#ffe8d2', blush: '#ee8078', browColor: '#2a1d22', lip: '#c62f42', lipLight: '#f28e92',
    hair: 'bob', hairColor: '#241d2c', hairMid: '#30283b', hairLight: '#7a6d9a', hairDeep: '#15111c', hairLine: '#0b0910', irisDark: '#20130f', iris: '#5b3a24', irisLight: '#b98352', gold: '#f0c869', plain: true,
    outfit: 'blazer', sleeve: 1.92, main: '#2f5fb0', mainDark: '#224684', mainLight: '#4d80d2', blouse: '#2f5fb0', blouseDark: '#224684', clothDeep: '#17305c', top: '#fff6ea', topDark: '#dccfc0', legs: '#f2ece2', legsDark: '#cbc1b2', legsDeep: '#a89d8d', shoe: '#c62f42', shoeDark: '#8f1f2e',
  },
  shrabani: {
    ...woman, name: 'শ্রাবণী', age: 25, nature: 'প্রাণবন্ত, আবেগী', seed: 419, scale: 0.93, ink: '#3a1f12', line: '#7c4026', look: {shape: 'round', eye: [1.06, 1.1], freckles: true},
    skin: '#d99c6c', skinDark: '#b8764a', skinDeep: '#935934', skinLight: '#f0bd90', blush: '#d8604a', browColor: '#3a2018', lip: '#c4543f', lipLight: '#ec9a80',
    hair: 'curls', hairColor: '#4a2616', hairMid: '#5e331e', hairLight: '#b87342', hairDeep: '#2e160d', hairLine: '#1c0c07', irisDark: '#2c170c', iris: '#7a4a22', irisLight: '#dca24e', gold: '#fff0c8',
    outfit: 'kurti', sleeve: 1.5, main: '#e8a02e', mainDark: '#c47c1a', mainLight: '#f9c565', blouse: '#e8a02e', blouseDark: '#c47c1a', clothDeep: '#955a10', yoke: '#a8412c', scarf: '#2f8a7c', scarfDark: '#1f685d', legs: '#f7eedc', legsDark: '#d6c8ae', legsDeep: '#b2a285', shoe: '#a8412c', shoeDark: '#74291a',
  },
  maya: {
    ...woman, name: 'মায়া', age: 31, nature: 'শান্ত, রহস্যময়', seed: 431, scale: 1.0, ink: '#0f2a28', line: '#6e3a2a', look: {eye: [1.05, 0.86], nosePin: true}, bindi: true, gajra: true,
    skin: '#c48558', skinDark: '#a0643c', skinDeep: '#7c4827', skinLight: '#e0a77a', blush: '#bd5344', browColor: '#1a1112', lip: '#8f2238', lipLight: '#cc6474',
    hair: 'bun', hairColor: '#1d1518', hairMid: '#2c2125', hairLight: '#6e5560', hairDeep: '#100b0d', hairLine: '#080506', irisDark: '#150c09', iris: '#432a18', irisLight: '#99683a', gold: '#e9b949',
    outfit: 'saree', sleeve: 1.02, main: '#17786a', mainDark: '#0e574c', mainLight: '#35a08e', sheer: '#12675a', blouse: '#7a1f3a', blouseDark: '#571328', clothDeep: '#3c0b1a', shoe: '#e9b949', shoeDark: '#b98a30',
  },
  fahim: {
    ...man, name: 'ফাহিম', age: 27, nature: 'হাসিখুশি, সাহসী', seed: 443, scale: 1.0, body: {...M, shoulder: 58}, ink: '#1b2438', line: '#6e3c26', look: {beard: 'stubble', eye: [1.04, 1.08]},
    skin: '#cf9463', skinDark: '#ac7043', skinDeep: '#87532f', skinLight: '#ebb585', blush: '#c4664a', browColor: '#1d1512', lip: '#a65c48', lipLight: '#c98470',
    hair: 'crop', hairColor: '#231a18', hairMid: '#33272a', hairLight: '#7b6258', hairDeep: '#161010', hairLine: '#0a0707', irisDark: '#1c100a', iris: '#5a3719', irisLight: '#b8803c', gold: '#e0a848',
    outfit: 'jacket', sleeve: 1.88, main: '#5583b8', mainDark: '#3a6191', mainLight: '#83aedb', clothDeep: '#274567', top: '#fbf7ef', topDark: '#d6d0c6', legs: '#2c2f3c', legsDark: '#1e202b', legsDeep: '#14151d', legsLight: '#565b70', shoe: '#f4f1ea', shoeDark: '#c2bdb2',
  },
  tanvir: {
    ...man, name: 'তানভীর', age: 33, nature: 'গম্ভীর, হিসেবি', seed: 449, scale: 1.05, ink: '#1a1b26', line: '#8a4c36', look: {glasses: '#22252f', eye: [1, 0.94]},
    skin: '#f0c49e', skinDark: '#d29a74', skinDeep: '#b07a57', skinLight: '#ffe0c2', blush: '#dc8068', browColor: '#2c1d18', lip: '#bd7462', lipLight: '#dea290',
    hair: 'sidepart', hairColor: '#4a2f22', hairMid: '#5d3d2c', hairLight: '#b17f55', hairDeep: '#2f1c14', hairLine: '#1b0f0a', irisDark: '#1a1411', iris: '#4a3a2c', irisLight: '#97795a', gold: '#c9ccd6',
    outfit: 'blazer', shirtCollar: true, sleeve: 1.92, main: '#474c5e', mainDark: '#323647', mainLight: '#666c82', clothDeep: '#22252f', top: '#cfe0f2', topDark: '#a3bad3', legs: '#3a3e4e', legsDark: '#292c39', legsDeep: '#1c1e28', legsLight: '#666c82', shoe: '#6a3a22', shoeDark: '#452412',
  },
  imran: {
    ...man, name: 'ইমরান', age: 32, nature: 'গভীর, রাগী কিন্তু সৎ', seed: 457, scale: 1.04, body: {...M, shoulder: 63}, ink: '#2a1216', line: '#5c2f1e', look: {shape: 'broad', beard: 'full', eye: [1.02, 0.92]},
    skin: '#b57a4c', skinDark: '#925a32', skinDeep: '#6f4122', skinLight: '#d59c6c', blush: '#a84f3a', browColor: '#120c0e', lip: '#8c4a3a', lipLight: '#ad6c58',
    hair: 'swept', hairColor: '#191418', hairMid: '#282126', hairLight: '#655864', hairDeep: '#0e0a0d', hairLine: '#060405', irisDark: '#120a07', iris: '#3f2513', irisLight: '#95612c', gold: '#dcae52',
    outfit: 'panjabi', sleeve: 1.86, main: '#7e2236', mainDark: '#5b1425', mainLight: '#a63c52', clothDeep: '#3c0a17', legs: '#f1e8d6', legsDark: '#cfc3aa', legsDeep: '#aa9d82', legsLight: '#ffffff', shoe: '#6a3e22', shoeDark: '#462612',
  },
};
