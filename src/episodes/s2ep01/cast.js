// Season 2 model sheet: a new cast for the new story. None of these people appear in earlier episodes.
// Names are working names; the story's own names replace them when the script arrives.
const MAN = {hip: 388, thigh: 184, shin: 178, ankle: 28, torso: 214, shoulder: 54, pelvis: 17, stance: 20, upper: 116, fore: 102, neck: 15, r: {arm: [23, 19, 16.5], leg: [31, 22, 17], neck: 21}, hand: 1.12, head: 0.82};
const WOMAN = {hip: 390, thigh: 186, shin: 172, ankle: 34, torso: 200, shoulder: 38, pelvis: 13, stance: 13, upper: 106, fore: 96, neck: 17, r: {arm: [15.5, 12.5, 9.5], leg: [27, 17, 11], neck: 13}, hand: 0.92, head: 0.81};
const woman = {sex: 'f', body: WOMAN, ink: '#2a1820'};
const man = {sex: 'm', body: MAN, ink: '#1f1820'};

export const CAST = {
  mehrin: {
    ...woman, name: 'মেহরিন', age: 27, nature: 'আত্মবিশ্বাসী, স্বাধীনচেতা', seed: 211, scale: 0.98,
    look: {face: 'heart', eye: 1.08, nose: 'fine', brow: 1.15, mouth: 1, mole: [-24, -46]},
    skin: '#e0ab82', skinDark: '#bd8560', skinLight: '#f2c8a4', blush: '#d6655c',
    hair: 'bob', hairColor: '#2b1a17', hairMid: '#452a22', hairLight: '#7a4a35', iris: '#4a2a18', irisLight: '#96603a', lip: '#b8433f', lipLight: '#d9736a', lipWidth: 4.8,
    outfit: 'cardigan', sleeve: 1.9, main: '#e9dcc3', mainDark: '#c3b08e', mainLight: '#f8f0df', top: '#b5502f', topDark: '#863518', trim: '#e0b04e', legs: '#35486b', legsDark: '#24334e', shoe: '#7a3f28', shoeDark: '#512717',
  },
  tithi: {
    ...woman, name: 'তিথি', age: 25, nature: 'কোমল, আবেগী', seed: 223, scale: 0.93,
    look: {face: 'round', eye: 1.16, eyeY: 1, nose: 'button', arch: 0.8, mouth: 0.92, nosePin: true, freckles: true},
    skin: '#c98e63', skinDark: '#a56d47', skinLight: '#e2ad82', blush: '#c9574f',
    hair: 'braid', hairColor: '#17121c', hairMid: '#2c2434', hairLight: '#544a62', iris: '#2f1c14', irisLight: '#6e4630', lip: '#a83e55', lipLight: '#cc6a7c', lipWidth: 4.2,
    outfit: 'dupatta', sleeve: 1.5, main: '#8a79c4', mainDark: '#65559c', mainLight: '#ab9cdd', scarf: '#f4c9b8', scarfDark: '#d99f8c', trim: '#f0cf7c', legs: '#f1e6d6', legsDark: '#cdbda6', shoe: '#a8763c', shoeDark: '#75501f',
  },
  rupsha: {
    ...woman, name: 'রূপসা', age: 31, nature: 'উচ্চাকাঙ্ক্ষী, ধারালো', seed: 227, scale: 1.02,
    look: {face: 'sculpted', eye: 1, eyeY: -1, nose: 'straight', brow: 1.4, arch: 1.45, browY: -2, mouth: 1.1, mole: [31, -40]},
    skin: '#a86f48', skinDark: '#835133', skinLight: '#c78d62', blush: '#a8463c',
    hair: 'curly', hairColor: '#20130f', hairMid: '#3c251c', hairLight: '#74472f', iris: '#54371a', irisLight: '#b07f3c', lip: '#8f1f33', lipLight: '#b84456', lipWidth: 5.2,
    outfit: 'belted', sleeve: 1.93, main: '#17685a', mainDark: '#0e463d', mainLight: '#2b8a78', top: '#15161c', trim: '#e0b04e', legs: '#1d1f28', legsDark: '#111219', shoe: '#8f1f33', shoeDark: '#5e1220',
  },
  arian: {
    ...man, name: 'আরিয়ান', age: 28, nature: 'সংবেদনশীল, স্বপ্নবাজ', seed: 229, scale: 1.02, body: {...MAN, shoulder: 51},
    look: {face: 'slim', eye: 1.1, nose: 'long', brow: 0.9, arch: 0.8}, facialHair: 'stubble',
    skin: '#d6a176', skinDark: '#b07b54', skinLight: '#ecc096', blush: '#c46a56',
    hair: 'wavy', hairColor: '#33211a', hairMid: '#503529', hairLight: '#85593e', iris: '#4f3a1c', irisLight: '#9c7a42', lip: '#a0604c', lipLight: '#bb7a64', lipWidth: 3,
    outfit: 'jacket', sleeve: 1.9, main: '#4a75a6', mainDark: '#325580', mainLight: '#6e98c6', top: '#f4f0e6', topDark: '#cfc7b4', trim: '#e8b765', legs: '#3b3d47', legsDark: '#272932', shoe: '#efe9dc', shoeDark: '#b9b1a0',
  },
  zayan: {
    ...man, name: 'জায়ান', age: 33, nature: 'শান্ত, হিসেবি', seed: 233, scale: 1.05,
    look: {face: 'square', eye: 0.96, nose: 'straight', brow: 1, browY: -4, glasses: true}, beard: 0,
    skin: '#e3b48c', skinDark: '#bf8d66', skinLight: '#f5d0ab', blush: '#c97260',
    hair: 'sidepart', hairColor: '#15151b', hairMid: '#2a2b35', hairLight: '#565a6b', iris: '#26241f', irisLight: '#5d574a', lip: '#a3624f', lipLight: '#bd7d68', lipWidth: 3,
    outfit: 'waistcoat', sleeve: 1.93, main: '#26304f', mainDark: '#182038', mainLight: '#3e4b74', vest: '#8a8f9c', vestDark: '#666b78', trim: '#e6d9a8', legs: '#5b5f6b', legsDark: '#41444e', shoe: '#3b2119', shoeDark: '#24130e',
  },
  rudro: {
    ...man, name: 'রুদ্র', age: 34, nature: 'তীব্র, বিশ্বস্ত', seed: 239, scale: 1.07, body: {...MAN, shoulder: 60, r: {arm: [26, 22, 18], leg: [32, 23, 18], neck: 24}},
    look: {face: 'strong', eye: 0.94, eyeY: 1, nose: 'broad', brow: 1.3, browY: 3}, facialHair: 'goatee',
    skin: '#8f5b3a', skinDark: '#6b4027', skinLight: '#ad7650', blush: '#8f3f32',
    hair: 'curls', hairColor: '#120e10', hairMid: '#292226', hairLight: '#51454b', iris: '#2a1a10', irisLight: '#64422a', lip: '#743f32', lipLight: '#8f5746', lipWidth: 3.4,
    outfit: 'henley', sleeve: 1.35, main: '#7d2433', mainDark: '#581622', mainLight: '#a03e4d', trim: '#e6d3a8', legs: '#7a6a4c', legsDark: '#594c35', shoe: '#2b1d17', shoeDark: '#170e0b',
  },
};
