// Cast prepared for the fourth story ("nova" look). Nobody from earlier stories. Names, ages and natures are working notes until the script arrives.
const M = {hip: 414, thigh: 198, shin: 189, ankle: 28, torso: 208, shoulder: 60, pelvis: 16, stance: 19, upper: 118, fore: 104, neck: 11, r: {}, hand: 0.98, head: 0.72};
const W = {hip: 414, thigh: 198, shin: 184, ankle: 33, torso: 186, shoulder: 41, pelvis: 11, stance: 10, upper: 106, fore: 95, neck: 11, r: {}, hand: 0.84, head: 0.73};
const woman = {sex: 'f', style: 'webtoon', body: W, lash: '#22121a', mouthLine: '#96303f', legsLight: '#fff'};
const man = {sex: 'm', style: 'webtoon', body: M, lash: '#1c1318', mouthLine: '#83392f'};

export const PEOPLE = {
  // Long honey-brown waves, rose anarkali with a woven border.
  meher: {
    ...woman, name: 'মেহের', age: 26, nature: 'কোমল, স্বপ্ন দেখে', seed: 503, scale: 0.98, ink: '#5a2338', line: '#a5604c', look: {nova: true, eye: [1.22, 1.3]}, bindi: false,
    skin: '#f7d2b4', skinDark: '#e6ab8c', skinDeep: '#c58a6e', skinLight: '#ffeadb', blush: '#f0807e', browColor: '#5a3526', lip: '#d8485c', lipLight: '#ffa9a8', lid: '#d98a80',
    hair: 'curtain', hairColor: '#5b3020', hairMid: '#7d4528', hairTip: '#a9683a', hairLight: '#dd9d5e', hairGloss: '#ffe0ae', hairDeep: '#3c1d14', hairLine: '#2e140e', irisDark: '#3a1c10', iris: '#8a4f24', irisLight: '#efb35a', gold: '#f3c968',
    outfit: 'gown', print: true, sleeve: 1.5, main: '#d9607e', mainDark: '#b64263', mainLight: '#f393a6', blouse: '#d9607e', blouseDark: '#b64263', border: '#7d2448', clothDeep: '#7d2448', scarf: '#ffe3d2', scarfDark: '#f0bfae', shoe: '#f3c968', shoeDark: '#c79a3c',
  },
  // High ponytail, rust coat over a cream turtleneck.
  tara: {
    ...woman, name: 'তারা', age: 28, nature: 'সাহসী, নিজের মতো চলে', seed: 509, scale: 1.0, ink: '#3a1c1a', line: '#8d4c30', look: {nova: true, eye: [1.2, 1.18], nosePin: true},
    skin: '#dca273', skinDark: '#c07d50', skinDeep: '#9a5f39', skinLight: '#f4c79d', blush: '#dd6450', browColor: '#20161a', lip: '#b83a3c', lipLight: '#ef8d7e', lid: '#a8583c',
    hair: 'pony', hairColor: '#1b1a2c', hairMid: '#2a2944', hairTip: '#3d3b63', hairLight: '#6f72b0', hairGloss: '#c5d0ff', hairDeep: '#100f1c', hairLine: '#0a0912', irisDark: '#26140c', iris: '#6a3c1c', irisLight: '#d2934a', gold: '#f0c15c',
    outfit: 'coat', sleeve: 1.9, main: '#c4593a', mainDark: '#9c3f27', mainLight: '#e47d56', blouse: '#c4593a', blouseDark: '#9c3f27', clothDeep: '#6f2a18', top: '#fbf0df', topDark: '#dfcdb4', legs: '#3b4568', legsDark: '#2a3250', legsDeep: '#1c2238', shoe: '#7b3a24', shoeDark: '#552415',
  },
  // Sage hijab, deep-teal long dress.
  nuha: {
    ...woman, name: 'নুহা', age: 27, nature: 'ধীর, বুদ্ধিমতী', seed: 521, scale: 0.97, plain: true, ink: '#1d3a40', line: '#94543f', look: {nova: true, eye: [1.22, 1.24]},
    skin: '#eebd96', skinDark: '#d79a72', skinDeep: '#b17550', skinLight: '#ffdcbf', blush: '#e97868', browColor: '#37221b', lip: '#c75558', lipLight: '#f6a59c', lid: '#b9785c',
    hair: 'hijab', veil: '#a8c9ae', veilDark: '#7ba58b', veilLight: '#d3e8cf', hairColor: '#2a1c18', hairMid: '#3a2822', hairLight: '#6b4c3e', hairDeep: '#1a100d', hairLine: '#120a08', irisDark: '#1f1a12', iris: '#566032', irisLight: '#b6bd66', gold: '#ecca7a',
    outfit: 'gown', sleeve: 1.92, main: '#1f6f78', mainDark: '#145159', mainLight: '#4aa0a5', blouse: '#1f6f78', blouseDark: '#145159', border: '#123f47', clothDeep: '#123f47', shoe: '#ecca7a', shoeDark: '#b9964a',
  },
  // Centre-parted fringe, long camel coat, black turtleneck.
  rayan: {
    ...man, name: 'রায়ান', age: 28, nature: 'চুপচাপ, গভীর প্রেমিক', seed: 523, scale: 1.05, ink: '#33231f', line: '#96553f', look: {nova: true, eye: [1.18, 1.2]},
    skin: '#f2c8a4', skinDark: '#d9a07a', skinDeep: '#b57c58', skinLight: '#ffe5cc', blush: '#e58a74', browColor: '#2a1d1b', lip: '#c67a6b', lipLight: '#eaa898',
    hair: 'twoblock', hairColor: '#2b2023', hairMid: '#413134', hairTip: '#5c474a', hairLight: '#977a78', hairGloss: '#ffe4d2', hairDeep: '#1b1315', hairLine: '#120b0d', irisDark: '#22150f', iris: '#5f3b22', irisLight: '#c08a50', gold: '#d8b36a',
    outfit: 'coat', sleeve: 1.92, main: '#b98d5e', mainDark: '#936b42', mainLight: '#d8b184', clothDeep: '#6b4a2b', top: '#2d2d38', topDark: '#1f1f28', legs: '#3a3a46', legsDark: '#292932', legsDeep: '#1b1b22', legsLight: '#62626f', shoe: '#4a2c20', shoeDark: '#2f1a12',
  },
  // High quiff, boxed beard, ivory panjabi with a peacock-blue waistcoat.
  zayed: {
    ...man, name: 'জায়েদ', age: 31, nature: 'দায়িত্ববান, জেদি', seed: 541, scale: 1.06, body: {...M, shoulder: 62}, ink: '#1c2238', line: '#7d4228', look: {nova: true, eye: [1.14, 1.1], beard: 'boxed'},
    skin: '#d79f70', skinDark: '#b67a4c', skinDeep: '#8d5a34', skinLight: '#efc295', blush: '#cc6a4c', browColor: '#171114', lip: '#a9604e', lipLight: '#d08c76',
    hair: 'undercut', hairColor: '#1c171b', hairMid: '#2f272c', hairTip: '#453a40', hairLight: '#857278', hairGloss: '#ffe9da', hairDeep: '#110d10', hairLine: '#0b0709', irisDark: '#1a0f0a', iris: '#55321a', irisLight: '#b87c3c', gold: '#e6bd62',
    outfit: 'koti', sleeve: 1.86, main: '#f3ead8', mainDark: '#d2c3a6', mainLight: '#fffaf0', clothDeep: '#b3a283', vest: '#1f4f7d', vestDark: '#143759', pocket: '#e0645a', legs: '#f3ead8', legsDark: '#d2c3a6', legsDeep: '#b0a082', legsLight: '#fff', shoe: '#7a4526', shoeDark: '#502b15',
  },
  // Collar-length loose waves, forest-green cable knit.
  aarav: {
    ...man, name: 'আরাভ', age: 29, nature: 'খোলামেলা, শিল্পীমন', seed: 547, scale: 1.03, body: {...M, shoulder: 58}, ink: '#1f2e26', line: '#85482c', look: {nova: true, eye: [1.18, 1.16], beard: 'stubble'},
    skin: '#e3ad80', skinDark: '#c4875a', skinDeep: '#9b663e', skinLight: '#f8cfa6', blush: '#d87358', browColor: '#3a241a', lip: '#b56a56', lipLight: '#dc9a84',
    hair: 'loose', hairColor: '#4a2c1e', hairMid: '#65402a', hairTip: '#8a5a38', hairLight: '#c48b56', hairGloss: '#ffdca8', hairDeep: '#301b12', hairLine: '#20110b', irisDark: '#1e1a10', iris: '#5c5a2c', irisLight: '#bdb45a', gold: '#d9b56a',
    outfit: 'knit', sleeve: 1.55, main: '#4f7f62', mainDark: '#376049', mainLight: '#7aa98a', clothDeep: '#264636', top: '#fbf5ea', topDark: '#d9cfbf', legs: '#a58a68', legsDark: '#82694b', legsDeep: '#624d35', legsLight: '#cbb08c', shoe: '#f3ede2', shoeDark: '#c5bba9',
  },
};
