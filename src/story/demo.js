// THE STORY FILE: script, timing and scene order live here (plain data, so both
// Remotion and the Node scripts can read it). All times are in seconds.

export const VIDEO = {width: 1920, height: 1080, fps: 30, duration: 30};

export const TITLE = {text: 'ভাঙা বিশ্বাস', at: [0.6, 3.5]};

// model: 'female' or 'male' (speaker = one of 16 voices). `pitch` shifts pitch +
// formants, `speed` the tempo.
export const VOICES = {
  narrator: {model: 'female', pitch: 0.93, speed: 0.92},
  nila: {model: 'female', pitch: 1.02, speed: 0.95},
  abir: {model: 'male', speaker: 8, pitch: 1, speed: 0.74},
};

// Each scene overlaps the previous one; the overlap is the transition length.
export const SCENES = [
  {id: 'apartment', from: 0, to: 10.7},
  {id: 'phone', from: 10.3, to: 12.9, transition: 'push'},
  {id: 'balcony', from: 12.5, to: 19.9, transition: 'dissolve'},
  {id: 'street', from: 19.3, to: 30, transition: 'whip'},
];

// `at` is absolute video time; optional `speed` overrides the voice's tempo.
// `text` is spoken; it is also the subtitle.
export const LINES = [
  {id: 'l01', who: 'narrator', at: 0.7, text: 'বিশ্বাস ভাঙার কোনো শব্দ হয় না।'},
  {id: 'l02', who: 'nila', at: 4.7, text: 'এত রাত পর্যন্ত কোথায় ছিলে, আবির?'},
  {id: 'l03', who: 'abir', at: 7.6, text: 'অফিসে অনেক কাজ ছিল।'},
  {id: 'l04', who: 'nila', at: 13.0, text: 'তাহলে তানিয়া কে? আমি সব মেসেজ পড়েছি।'},
  {id: 'l05', who: 'abir', at: 16.6, text: 'প্লিজ, আমাকে একটা সুযোগ দাও।'},
  {id: 'l06', who: 'abir', at: 20.2, text: 'নীলা, দাঁড়াও! আমার ভুল হয়ে গেছে।'},
  {id: 'l07', who: 'nila', at: 23.4, text: 'বিশ্বাস একবার ভাঙলে আর জোড়া লাগে না।'},
  {id: 'l08', who: 'narrator', at: 27.2, text: 'কিছু ভুলের কোনো ক্ষমা হয় না।'},
];
