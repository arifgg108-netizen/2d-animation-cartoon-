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
    hair: 'long', bindi: true, hairColor: '#1f141b', hairMid: '#35222d', hairLight: '#5c3d49',
    iris: '#5a3420', irisLight: '#9a6238', lip: '#a83246', lipLight: '#cc5a68', lipWidth: 4.6,
    outfit: 'kurti', sleeve: 1.42, main: '#8c1f3f', mainDark: '#651230', mainLight: '#ab3553', trim: '#d9a94e',
    legs: '#e4d6c3', legsDark: '#bfae98', shoe: '#2a1a20', shoeDark: '#170d12',
  },
  // Abir, 32. Charcoal blazer over an open-collar shirt, dark jeans, trimmed beard.
  abir: {
    name: 'আবির', sex: 'm', seed: 29, scale: 1.04, body: MAN, ink: '#1f1820',
    skin: '#c08a62', skinDark: '#9a6846', skinLight: '#d9a67d', blush: '#b8604c',
    hair: 'quiff', hairColor: '#1b1519', hairMid: '#2e252b', hairLight: '#54474f',
    iris: '#3f2718', irisLight: '#7a4f30', lip: '#8f5444', lipLight: '#aa6b58', lipWidth: 3,
    outfit: 'blazer', sleeve: 1.93, beard: 0.8, main: '#39424f', mainDark: '#272e39', mainLight: '#525d6d', trim: '#dfe7ee', trimDark: '#b3c0cc',
    legs: '#26334d', legsDark: '#192338', shoe: '#5a3826', shoeDark: '#38210f',
  },
  // Ibrahim, 26. Date-farm worker home from Saudi Arabia: sun-dark skin, rolled-up olive shirt, stubble.
  ibrahim: {
    name: 'ইব্রাহিম', sex: 'm', seed: 41, scale: 1.02, body: {...MAN, shoulder: 51}, ink: '#1f1820',
    skin: '#b07a52', skinDark: '#87583a', skinLight: '#cd9669', blush: '#a8523f',
    hair: 'short', hairColor: '#1a1417', hairMid: '#2d2327', hairLight: '#4f4145', beard: 0.42,
    iris: '#3a2416', irisLight: '#754a2c', lip: '#86503f', lipLight: '#a16752', lipWidth: 3,
    outfit: 'shirt', sleeve: 1.1, main: '#5f7050', mainDark: '#434f39', mainLight: '#7d8f6b', trim: '#d8cfae', trimDark: '#b3a987',
    legs: '#4a3f3a', legsDark: '#332b28', shoe: '#4a2f22', shoeDark: '#2e1b12',
  },
  // His wife, 24. Teal cotton saree with a red border, hair in a low bun, red bangles.
  wife: {
    name: 'স্ত্রী', sex: 'f', seed: 53, scale: 0.96, body: WOMAN, ink: '#2a1820',
    skin: '#cf976e', skinDark: '#ad7450', skinLight: '#e6b48d', blush: '#cc5a52',
    hair: 'bun', hairColor: '#1c1218', hairMid: '#332029', hairLight: '#583a45',
    iris: '#4c2c1b', irisLight: '#8f5a35', lip: '#b03a44', lipLight: '#d0646a', lipWidth: 4.4,
    outfit: 'saree', sleeve: 0.62, main: '#1f7a7d', mainDark: '#14565b', mainLight: '#3a9a99', trim: '#c9303a', trimDark: '#8f1c28', blouse: '#a3242f', blouseDark: '#74161f',
    legs: '#1f7a7d', legsDark: '#14565b', shoe: '#7a4a2c', shoeDark: '#53301b',
  },
  // The influential man of the village, 38: wine blazer, white collar and trousers, heavy moustache-beard.
  leader: {
    name: 'প্রভাবশালী', sex: 'm', seed: 67, scale: 1.05, body: {...MAN, shoulder: 57}, ink: '#1f1820',
    skin: '#b98259', skinDark: '#91613f', skinLight: '#d49f75', blush: '#b05a45',
    hair: 'quiff', hairColor: '#17120f', hairMid: '#2b211d', hairLight: '#5a4a42',
    iris: '#33200f', irisLight: '#6e4726', lip: '#8a5040', lipLight: '#a56552', lipWidth: 3,
    outfit: 'blazer', sleeve: 1.93, beard: 0.95, main: '#57212f', mainDark: '#3a141f', mainLight: '#7a3545', trim: '#f2ead8', trimDark: '#cfc4a8',
    legs: '#e2d9c5', legsDark: '#b9ae97', shoe: '#2a1a16', shoeDark: '#170d0b',
  },
  // Ibrahim's father, 61, and mother, 55.
  father: {
    name: 'বাবা', sex: 'm', old: true, seed: 71, scale: 0.98, body: {...MAN, shoulder: 47}, ink: '#1f1820',
    skin: '#a8744f', skinDark: '#7f5436', skinLight: '#c48f66', blush: '#9c4f3f',
    hair: 'short', hairColor: '#a9a5a2', hairMid: '#8f8b89', hairLight: '#d6d2ce', beard: 0.75,
    iris: '#33200f', irisLight: '#6e4726', lip: '#80503f', lipLight: '#99644f', lipWidth: 2.6,
    outfit: 'panjabi', sleeve: 1.9, main: '#e6dcc6', mainDark: '#bfb298', mainLight: '#f5eedd', trim: '#a5885a', trimDark: '#7d6640',
    legs: '#d8cdb6', legsDark: '#aea288', shoe: '#5a3a26', shoeDark: '#38220f',
  },
  mother: {
    name: 'মা', sex: 'f', old: true, seed: 83, scale: 0.92, body: WOMAN, ink: '#2a1820',
    skin: '#bb8560', skinDark: '#946342', skinLight: '#d5a27b', blush: '#b0584c',
    hair: 'bun', hairColor: '#8d8786', hairMid: '#a5a09e', hairLight: '#d0ccc9',
    iris: '#4c2c1b', irisLight: '#8f5a35', lip: '#94514a', lipLight: '#ad6a61', lipWidth: 3.4,
    outfit: 'saree', sleeve: 0.9, main: '#efe6d3', mainDark: '#c4b799', mainLight: '#fbf5e8', trim: '#8d2f3a', trimDark: '#651f29', blouse: '#8d2f3a', blouseDark: '#651f29',
    legs: '#efe6d3', legsDark: '#c4b799', shoe: '#7a4a2c', shoeDark: '#53301b',
  },
};
