import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, cancelRender, continueRender, delayRender, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {clamp, easeBack, smooth} from './engine/math.js';
import {TRANSITIONS} from './engine/transitions.jsx';
import voice from './generated/voice.json';
import * as apartment from './scenes/Apartment.jsx';
import * as balcony from './scenes/Balcony.jsx';
import {MESSAGES, PhoneInsert} from './scenes/PhoneInsert.jsx';
import * as street from './scenes/Street.jsx';
import {LINES, SCENES, TITLE, VIDEO} from './story/demo.js';

const COMPONENTS = {apartment: apartment.Apartment, phone: PhoneInsert, balcony: balcony.Balcony, street: street.Street};
const STEPS = {apartment: apartment.steps, phone: [], balcony: balcony.steps, street: street.steps};
// Colour grade per scene: layers of [blend mode, gradient].
const GRADE = {
  apartment: [['multiply', 'linear-gradient(100deg, #bcc7ea, #dcd7e6 50%, #fff0d8)'], ['soft-light', 'linear-gradient(100deg, rgba(60,90,190,.35), rgba(255,170,80,.4))']],
  phone: [],
  balcony: [['multiply', 'linear-gradient(120deg, #c3ccf2, #d8d0ee 55%, #ffe6da)'], ['soft-light', 'linear-gradient(120deg, rgba(70,100,210,.28), rgba(255,150,110,.35))']],
  street: [['multiply', 'linear-gradient(180deg, #c2cdec, #c9d1f0 60%, #a6b0dc)'], ['soft-light', 'linear-gradient(160deg, rgba(70,110,190,.28), rgba(255,180,90,.28))']],
};

const FONTS = [
  ['Hind Siliguri', '600', 'hind-siliguri', 'bengali'], ['Hind Siliguri', '600', 'hind-siliguri', 'latin'],
  ['Baloo Da 2', '700', 'baloo-da-2', 'bengali'], ['Baloo Da 2', '700', 'baloo-da-2', 'latin'],
];
const useFonts = () => {
  const [handle] = useState(() => delayRender('Loading Bengali fonts'));
  useEffect(() => {
    Promise.all(FONTS.map(async ([family, weight, file, subset]) => {
      const face = new FontFace(family, `url(${staticFile(`fonts/${file}-${subset}-${weight}-normal.woff2`)}) format('woff2')`, {
        weight, unicodeRange: subset === 'latin' ? 'U+0000-00FF, U+2000-206F' : 'U+0951-0952, U+0964-0965, U+0980-09FF, U+200C-200D, U+20B9, U+25CC',
      });
      document.fonts.add(await face.load());
    })).then(() => continueRender(handle), cancelRender);
  }, [handle]);
};

/** The title is one word-mark that cracks in two and slips apart. */
const Title = ({t}) => {
  const [from, to] = TITLE.at;
  if (t < from || t > to) return null;
  const o = smooth(from, from + 0.7, t) * (1 - smooth(to - 0.5, to, t));
  const crack = easeBack(clamp((t - from - 1.15) / 0.4));
  const jag = '58% 0, 53% 30%, 59% 44%, 51% 66%, 55% 100%';
  const half = (clipPath, x, y, r) => (
    <div style={{gridArea: '1/1', clipPath, transform: `translate(${x * crack}px, ${y * crack}px) rotate(${r * crack}deg)`, padding: '0 40px'}}>{TITLE.text}</div>
  );
  return (
    <AbsoluteFill style={{opacity: o, left: 96, top: 610, letterSpacing: 0}}>
      <div style={{display: 'grid', width: 'max-content', fontFamily: 'Baloo Da 2', fontWeight: 700, fontSize: 168, lineHeight: 1.35, color: '#fff5ea', textShadow: '0 6px 34px rgba(0,0,0,.75)', whiteSpace: 'nowrap'}}>
        {half(`polygon(-5% 0, ${jag}, -5% 100%)`, -9, 3, -1.2)}
        {half(`polygon(105% 0, ${jag}, 105% 100%)`, 11, 11, 1.8)}
      </div>
    </AbsoluteFill>
  );
};

const COLORS = {nila: '#ffd9a0', abir: '#b9dcff', narrator: '#ffffff'};
const Subtitles = ({t}) => {
  const line = LINES.find((l) => t >= l.at - 0.05 && t < l.at + voice[l.id].duration + 0.25);
  if (!line) return null;
  const o = clamp((t - line.at + 0.05) / 0.12) * clamp((line.at + voice[line.id].duration + 0.25 - t) / 0.15);
  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 52, opacity: o}}>
      <div style={{fontFamily: 'Hind Siliguri', fontWeight: 600, fontSize: 56, lineHeight: 1.4, color: COLORS[line.who], WebkitTextStroke: '12px rgba(28,16,32,.92)', paintOrder: 'stroke fill', whiteSpace: 'nowrap'}}>{line.text}</div>
    </AbsoluteFill>
  );
};

const talking = (t) => LINES.reduce((m, l) => Math.max(m, smooth(l.at - 0.25, l.at, t) * (1 - smooth(l.at + voice[l.id].duration, l.at + voice[l.id].duration + 0.4, t))), 0);

const Sound = () => {
  const {fps, durationInFrames} = useVideoConfig();
  const f = (s) => Math.round(s * fps);
  const sfx = (name, at, volume) => (
    <Sequence key={`${name}${at}`} from={f(at)} durationInFrames={f(1.5)} layout="none"><Audio src={staticFile(`audio/${name}.wav`)} volume={volume} /></Sequence>
  );
  return (
    <>
      {/* Music ducks under the dialogue. */}
      <Audio src={staticFile('audio/music.mp3')} volume={(i) => (0.72 - 0.5 * talking(i / fps)) * clamp((durationInFrames - i) / 24)} />
      {LINES.map((l) => (
        <Sequence key={l.id} from={f(l.at)} durationInFrames={Math.ceil(voice[l.id].duration * fps) + 2} layout="none"><Audio src={staticFile(`voice/${l.id}.wav`)} /></Sequence>
      ))}
      {SCENES.flatMap((s) => STEPS[s.id].filter((c) => c.t > s.from + 0.2 && c.t < s.to - 0.2).map((c) => sfx(s.id === 'street' ? 'splash' : 'step', c.t, c.v > 700 ? 0.4 : 0.22)))}
      {SCENES.filter((s) => s.transition === 'whip').map((s) => sfx('whoosh', s.from - 0.05, 0.4))}
      {MESSAGES.filter((m) => m.at).map((m) => sfx('buzz', m.at, 0.5))}
    </>
  );
};

export const Film = ({subtitles = true, sound = true}) => {
  useFonts();
  const t = useCurrentFrame() / VIDEO.fps; // one clock for the whole film, in seconds
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      {SCENES.map((s, i) => {
        if (t < s.from || t >= s.to) return null;
        const next = SCENES[i + 1];
        const prev = SCENES[i - 1];
        const Scene = COMPONENTS[s.id];
        let view = (
          <AbsoluteFill style={{isolation: 'isolate', overflow: 'hidden'}}>
            <Scene t={t} />
            {GRADE[s.id].map(([mixBlendMode, background], g) => <AbsoluteFill key={g} style={{mixBlendMode, background}} />)}
          </AbsoluteFill>
        );
        if (next && t >= next.from) {
          const {Out} = TRANSITIONS[next.transition];
          view = <Out k={(t - next.from) / (s.to - next.from)}>{view}</Out>;
        } else if (prev && t < prev.to) {
          const {In} = TRANSITIONS[s.transition];
          view = <In k={(t - s.from) / (prev.to - s.from)} t={t}>{view}</In>;
        }
        return <React.Fragment key={s.id}>{view}</React.Fragment>;
      })}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 46%, transparent 62%, rgba(6,6,20,.55) 118%)'}} />
      <Title t={t} />
      {subtitles && <Subtitles t={t} />}
      <Fade t={t} />
      {sound && <Sound />}
    </AbsoluteFill>
  );
};

/** Fade from and to black. */
const Fade = ({t}) => <AbsoluteFill style={{background: '#000', opacity: Math.max(1 - smooth(0, 0.7, t), smooth(VIDEO.duration - 0.6, VIDEO.duration - 0.06, t))}} />;
