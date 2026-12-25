// The model sheet. Every scene draws characters from these definitions, which is
// what keeps their look identical across the whole film.
// body: bone lengths and widths in rig units (a man is ~760 units tall, ~6.3 heads).
const MAN = {hip: 388, thigh: 184, shin: 178, ankle: 28, torso: 214, shoulder: 54, pelvis: 17, stance: 20, upper: 116, fore: 102, neck: 15, r: {arm: [23, 19, 16.5], leg: [31, 22, 17], neck: 21}, hand: 1.12, head: 0.82};
const WOMAN = {hip: 390, thigh: 186, shin: 172, ankle: 34, torso: 200, shoulder: 38, pelvis: 13, stance: 13, upper: 106, fore: 96, neck: 17, r: {arm: [15.5, 12.5, 9.5], leg: [27, 17, 11], neck: 13}, hand: 0.92, head: 0.81};

export const CAST = {
  // Nila, 28. Wine-red kurti, long dark hair, gold jewellery.
  nila: {
    name: 'নীলা', sex: 'f', seed: 11, scale: 0.97, body: WOMAN, ink: '#2a1820',
    skin: '#d6a07a', skinDark: '#b67c59', skinLight: '#ebbd98', blush: '#d0605a',
    hair: 'long', hairColor: '#1f141b', hairMid: '#35222d', hairLight: '#5c3d49',
    iris: '#5a3420', irisLight: '#9a6238', lip: '#a83246', lipLight: '#cc5a68', lipWidth: 4.6,
    outfit: 'kurti', main: '#8c1f3f', mainDark: '#651230', mainLight: '#ab3553', trim: '#d9a94e',
    legs: '#e4d6c3', legsDark: '#bfae98', shoe: '#2a1a20', shoeDark: '#170d12',
  },
  // Abir, 32. Charcoal blazer over an open-collar shirt, dark jeans, trimmed beard.
  abir: {
    name: 'আবির', sex: 'm', seed: 29, scale: 1.04, body: MAN, ink: '#1f1820',
    skin: '#c08a62', skinDark: '#9a6846', skinLight: '#d9a67d', blush: '#b8604c',
    hair: 'quiff', hairColor: '#1b1519', hairMid: '#2e252b', hairLight: '#54474f',
    iris: '#3f2718', irisLight: '#7a4f30', lip: '#8f5444', lipLight: '#aa6b58', lipWidth: 3,
    outfit: 'blazer', main: '#39424f', mainDark: '#272e39', mainLight: '#525d6d', trim: '#dfe7ee', trimDark: '#b3c0cc',
    legs: '#26334d', legsDark: '#192338', shoe: '#5a3826', shoeDark: '#38210f',
  },
};
