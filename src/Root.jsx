import React from 'react';
import {Composition, Folder} from 'remotion';
import {CharacterSheet} from './characters/CharacterSheet.jsx';
import {Film} from './Film.jsx';
import {VIDEO} from './story/demo.js';

const {width, height, fps} = VIDEO;

export const Root = () => (
  <>
    <Composition id="Film" component={Film} defaultProps={{subtitles: true, sound: true}} width={width} height={height} fps={fps} durationInFrames={VIDEO.duration * fps} />
    <Folder name="Model-sheets">
      <Composition id="SheetNila" component={CharacterSheet} defaultProps={{who: 'nila'}} width={width} height={height} fps={fps} durationInFrames={150} />
      <Composition id="SheetAbir" component={CharacterSheet} defaultProps={{who: 'abir'}} width={width} height={height} fps={fps} durationInFrames={150} />
    </Folder>
  </>
);
