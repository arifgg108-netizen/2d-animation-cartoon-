// The empty sets of story 4, one per page, for checking the drawing.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {BedRoom, LivingRoom, Outside, TeaStall, Wardrobe, WriteTable} from '../../backgrounds/house.jsx';
import {useFonts} from '../../engine/fonts.js';

export const HouseSheet = ({n}) => { useFonts(); const t = useCurrentFrame() / 30; const wide = n === 1 || n === 2; return <AbsoluteFill><svg viewBox={wide ? '300 0 1080 1920' : '0 0 1080 1920'} width="100%" height="100%">{wide ? <g transform="translate(300 380) scale(.62)">{n === 1 ? <LivingRoom.back t={t} /> : <><BedRoom.back t={t} /><WriteTable /><Wardrobe k={1} /></>}</g> : n === 0 ? <Outside t={t} /> : n === 3 ? <Outside t={t} night /> : <TeaStall.back t={t} />}</svg></AbsoluteFill>; };
