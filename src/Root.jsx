import React from 'react';
import {Composition, Folder} from 'remotion';
import {CharacterSheet} from './characters/CharacterSheet.jsx';
import {EPISODE} from './episodes/ep01/episode.js';
import {Episode01} from './episodes/ep01/Episode01.jsx';
import {EPISODE as EP02} from './episodes/ep02/episode.js';
import {Episode02} from './episodes/ep02/Episode02.jsx';
import {EPISODE as EP03} from './episodes/ep03/episode.js';
import {Episode03} from './episodes/ep03/Episode03.jsx';
import {Story2} from './episodes/s2ep01/Story.jsx';
import {Story2Part2} from './episodes/s2ep02/Story2Part2.jsx';
import {EPISODE as S2EP02} from './episodes/s2ep02/episode.js';
import {Story2Part3} from './episodes/s2ep03/Story2Part3.jsx';
import {EPISODE as S2EP03} from './episodes/s2ep03/episode.js';
import {Story3Part1} from './episodes/s3ep01/Story3Part1.jsx';
import {EPISODE as S3EP01} from './episodes/s3ep01/episode.js';
import {Story3Part2} from './episodes/s3ep02/Story3Part2.jsx';
import {EPISODE as S3EP02} from './episodes/s3ep02/episode.js';
import {Story3Part3} from './episodes/s3ep03/Story3Part3.jsx';
import {EPISODE as S3EP03} from './episodes/s3ep03/episode.js';
import {Story3Part4} from './episodes/s3ep04/Story3Part4.jsx';
import {EPISODE as S3EP04} from './episodes/s3ep04/episode.js';
import {HouseSheet} from './episodes/s4ep01/HouseSheet.jsx';
import {Story4Part1} from './episodes/s4ep01/Story4Part1.jsx';
import {EPISODE as S4EP01} from './episodes/s4ep01/episode.js';
import {Reel4, Scene4, TESTS} from './episodes/s4/Scenes4.jsx';
import {CastSheet4} from './episodes/s4/CastSheet4.jsx';
import {CastSheet3} from './episodes/s3ep01/CastSheet3.jsx';
import {Sheet2} from './episodes/s2ep02/Sheet.jsx';
import {EPISODE as S2EP01} from './episodes/s2ep01/episode.js';
import {CastSheet} from './episodes/s2ep01/CastSheet.jsx';
import {WebtoonSheet} from './episodes/s2ep01/WebtoonSheet.jsx';
import {Film} from './Film.jsx';
import {VIDEO} from './story/demo.js';

const {width, height, fps} = VIDEO;

export const Root = () => (
  <>
    <Composition id="Film" component={Film} defaultProps={{subtitles: true, sound: true}} width={width} height={height} fps={fps} durationInFrames={VIDEO.duration * fps} />
    <Composition id="Episode01" component={Episode01} defaultProps={{subtitles: true, sound: true}} width={width} height={height} fps={EPISODE.fps} durationInFrames={Math.round(EPISODE.duration * EPISODE.fps)} />
    <Composition id="Episode01Vertical" component={Episode01} defaultProps={{subtitles: true, sound: true, portrait: true}} width={1080} height={1920} fps={EPISODE.fps} durationInFrames={Math.round(EPISODE.duration * EPISODE.fps)} />
    <Composition id="Episode02" component={Episode02} defaultProps={{subtitles: true, sound: true}} width={1080} height={1920} fps={EP02.fps} durationInFrames={Math.round(EP02.duration * EP02.fps)} />
    <Composition id="Episode03" component={Episode03} defaultProps={{subtitles: true, sound: true}} width={1080} height={1920} fps={EP03.fps} durationInFrames={Math.round(EP03.duration * EP03.fps)} />
    <Composition id="Story2Part1" component={Story2} defaultProps={{subtitles: true, sound: true}} width={1080} height={1920} fps={S2EP01.fps} durationInFrames={Math.round(S2EP01.duration * S2EP01.fps)} />
    <Composition id="Story2Part2" component={Story2Part2} defaultProps={{subtitles: true, sound: true}} width={1080} height={1920} fps={S2EP02.fps} durationInFrames={Math.round(S2EP02.duration * S2EP02.fps)} />
    <Composition id="Story2Part3" component={Story2Part3} defaultProps={{subtitles: true, sound: true}} width={1080} height={1920} fps={S2EP03.fps} durationInFrames={Math.round(S2EP03.duration * S2EP03.fps)} />
    <Composition id="Story3Part1" component={Story3Part1} defaultProps={{subtitles: true, sound: true}} width={1080} height={1920} fps={S3EP01.fps} durationInFrames={Math.round(S3EP01.duration * S3EP01.fps)} />
    <Composition id="Story3Part2" component={Story3Part2} defaultProps={{subtitles: true, sound: true}} width={1080} height={1920} fps={S3EP02.fps} durationInFrames={Math.round(S3EP02.duration * S3EP02.fps)} />
    <Composition id="Story3Part3" component={Story3Part3} defaultProps={{subtitles: true, sound: true}} width={1080} height={1920} fps={S3EP03.fps} durationInFrames={Math.round(S3EP03.duration * S3EP03.fps)} />
    <Composition id="Story3Part4" component={Story3Part4} defaultProps={{subtitles: true, sound: true}} width={1080} height={1920} fps={S3EP04.fps} durationInFrames={Math.round(S3EP04.duration * S3EP04.fps)} />
    {[0, 1, 2, 3, 4].map((n) => <Composition key={n} id={`S4House${n}`} component={HouseSheet} defaultProps={{n}} width={1080} height={1920} fps={30} durationInFrames={90} />)}
    <Composition id="Story4Part1" component={Story4Part1} defaultProps={{subtitles: true, sound: true}} width={1080} height={1920} fps={S4EP01.fps} durationInFrames={Math.round(S4EP01.duration * S4EP01.fps)} />
    <Folder name="Season-2-cast">
      <Composition id="S2Part2Cast" component={Sheet2} width={1080} height={1920} fps={30} durationInFrames={8} />
      <Composition id="ToonFull" component={WebtoonSheet} defaultProps={{page: 0}} width={1080} height={1920} fps={30} durationInFrames={300} />
      <Composition id="ToonMotion" component={WebtoonSheet} defaultProps={{page: 3}} width={1080} height={1920} fps={30} durationInFrames={306} />
      {Object.keys(TESTS).map((k) => <Composition key={k} id={`S4-${k}`} component={Scene4} defaultProps={{set: k}} width={1080} height={1920} fps={30} durationInFrames={150} />)}
      <Composition id="S4Reel" component={Reel4} width={1080} height={1920} fps={30} durationInFrames={450} />
      <Composition id="S4Women" component={CastSheet4} defaultProps={{page: 0}} width={1080} height={1920} fps={30} durationInFrames={300} />
      <Composition id="S4Men" component={CastSheet4} defaultProps={{page: 1}} width={1080} height={1920} fps={30} durationInFrames={300} />
      <Composition id="S4Faces" component={CastSheet4} defaultProps={{page: 2}} width={1080} height={1920} fps={30} durationInFrames={300} />
      <Composition id="S4Moods" component={CastSheet4} defaultProps={{page: 3}} width={1080} height={1920} fps={30} durationInFrames={300} />
      <Composition id="S4Moves" component={CastSheet4} defaultProps={{page: 4}} width={1080} height={1920} fps={30} durationInFrames={300} />
      <Composition id="S3Women" component={CastSheet3} defaultProps={{page: 0}} width={1080} height={1920} fps={30} durationInFrames={300} />
      <Composition id="S3Men" component={CastSheet3} defaultProps={{page: 1}} width={1080} height={1920} fps={30} durationInFrames={300} />
      <Composition id="S3Faces" component={CastSheet3} defaultProps={{page: 2}} width={1080} height={1920} fps={30} durationInFrames={300} />
      <Composition id="S3Moods" component={CastSheet3} defaultProps={{page: 3}} width={1080} height={1920} fps={30} durationInFrames={300} />
      <Composition id="S3Moves" component={CastSheet3} defaultProps={{page: 4}} width={1080} height={1920} fps={30} durationInFrames={300} />
      <Composition id="ToonPortrait" component={WebtoonSheet} defaultProps={{page: 1}} width={1080} height={1920} fps={30} durationInFrames={300} />
      <Composition id="ToonFaces" component={WebtoonSheet} defaultProps={{page: 2}} width={1080} height={1920} fps={30} durationInFrames={300} />
      <Composition id="S2Cast" component={CastSheet} defaultProps={{page: 0}} width={1080} height={1920} fps={30} durationInFrames={300} />
      <Composition id="S2Faces" component={CastSheet} defaultProps={{page: 1}} width={1080} height={1920} fps={30} durationInFrames={300} />
      <Composition id="S2Moves" component={CastSheet} defaultProps={{page: 2}} width={1080} height={1920} fps={30} durationInFrames={300} />
    </Folder>
    <Folder name="Model-sheets">
      <Composition id="SheetNila" component={CharacterSheet} defaultProps={{who: 'nila'}} width={width} height={height} fps={fps} durationInFrames={150} />
      <Composition id="SheetAbir" component={CharacterSheet} defaultProps={{who: 'abir'}} width={width} height={height} fps={fps} durationInFrames={150} />
      <Composition id="SheetIbrahim" component={CharacterSheet} defaultProps={{who: 'ibrahim'}} width={width} height={height} fps={fps} durationInFrames={150} />
      <Composition id="SheetWife" component={CharacterSheet} defaultProps={{who: 'wife'}} width={width} height={height} fps={fps} durationInFrames={150} />
    </Folder>
  </>
);
