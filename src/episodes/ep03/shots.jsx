// Acting and camera for the last episode, staged for a tall frame. Times are seconds of the voice recording.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Glow} from '../../backgrounds/parts.jsx';
import {CAST} from '../../characters/cast.js';
import {Character} from '../../characters/Character.jsx';
import {Layer} from '../../engine/Camera.jsx';
import {footContacts} from '../../engine/locomotion.js';
import {clamp, easeInOut, lerp, range, smooth, wobble} from '../../engine/math.js';
import {solve} from '../../engine/rig.js';
import {Blurred, cuts, Flat2D, Tint, View} from '../../engine/vertical.jsx';
import {Farm, House, Room, Suitcase} from '../ep01/sets.jsx';
import {Bag, BigPhone, Car, Paper, Proscenium, Void} from '../ep02/sets.jsx';
import {elder1, elder2, elder3, ibrahimNew, lawyer, leaderWife, man1, man2, woman1} from './cast.js';
import {Board, CaseFile, Court, Dawn, ElderTable, Evidence, Heart, King, Mask, Pawn, Plane, pop, Sheet, Shop} from './sets.jsx';

const G = 985;
const {ibrahim, wife, leader, father, mother} = CAST;
/** One acted character. `who` is only needed for lines spoken aloud. */
const P = ({c, act, t, uid, who = '-', g = G, prop, ...rest}) => {
  const pose = solve(who, c, act, t, g);
  return <Character cast={c} pose={pose} groundY={g} uid={uid} between={prop?.(pose)} {...rest} />;
};
const Him = (p) => <P c={ibrahim} who="ibrahim3" {...p} />;
const Her = (p) => <P c={wife} who="wife3" {...p} />;
const NIGHT = 'linear-gradient(180deg, #7f8dc4, #a9a4cc 55%, #6f78b4)';
const DUSK = 'linear-gradient(170deg, rgba(120,60,150,.35), rgba(255,150,70,.45))';
const CREAM = 'radial-gradient(ellipse at 50% 45%, transparent 36%, rgba(255,240,210,.94) 82%)';
const still = (x, face, emotion, more = {}) => ({x: [[0, x]], facing: [[0, face]], emotion: Array.isArray(emotion) ? emotion : [[0, emotion]], near: [[0, 'relax']], far: [[0, 'relax']], look: [[0, [0.7, 0]]], ...more});

// ── The gathering in the yard ────────────────────────────────────────────────
/** Villagers at the back and the elders behind their table; mood(i) gives each one's emotion track. */
const Gathering = ({t, mood, id, back = true}) => (
  <>
    {back && <g style={{filter: 'brightness(.88)'}}>
      <P c={woman1} act={still(395, 1, mood(0), {near: [[0, 'heart']]})} t={t} g={935} uid={`${id}a`} /><P c={man2} act={still(520, 1, mood(1), {far: [[0, 'crossed']]})} t={t} g={930} uid={`${id}b`} /><P c={man1} act={still(650, 1, mood(2))} t={t} g={935} uid={`${id}c`} /></g>}
    <clipPath id={`${id}cl`}><path d="M900 -400H1700V772H900Z" /></clipPath><g clipPath={`url(#${id}cl)`}><P c={elder2} act={still(1120, -1, mood(3))} t={t} g={1000} uid={`${id}d`} /><P c={elder3} act={still(1400, -1, mood(5))} t={t} g={1006} uid={`${id}f`} /><P c={elder1} act={still(1262, -1, mood(4))} t={t} g={992} uid={`${id}e`} /></g>
    <ElderTable x={1262} />
  </>
);
const NOON = <Tint mode="soft-light" bg="rgba(255,225,150,.3)" />;

// 1 ── The man from the date farm ─────────────────────────────────────────────
const back = {x: [[-0.5, 560, 130], [3.9, 1080, 110]], emotion: [[0, 'guilty'], [1.9, 'suspicious', 0.6]], near: [[0, 'bag']], far: [[0, 'relax']], look: [[0, [0.5, 0.4]], [1.9, [0.7, 0]]], tilt: [[0, 7], [1.9, -1, 0.6]]};
export const FromFarm = ({t}) => (
  <AbsoluteFill><View t={t} x={[[0, 700], [3.7, 1060]]} y={[[0, 510], [3.7, 460]]} zoom={[[0, 1.2], [3.7, 1.55]]}><Farm t={t} mode="dusk" /><Layer><Him act={back} t={t} uid="a1" scarf prop={(p) => <Suitcase x={p.handNear[0] - 6} y={p.handNear[1] + 190} s={0.86} handle={30} />} /></Layer></View><Tint mode="soft-light" bg={DUSK} /></AbsoluteFill>
);

// 2 ── He takes the real file out of his pocket ───────────────────────────────
const pull = {x: [[3, 860]], emotion: [[0, 'neutral'], [6.6, 'suspicious', 0.4]], near: [[0, 'relax']], far: [[0, 'relax'], [5.7, 'pocket', 0.45], [6.7, 'hold', 0.4], [7.3, {reach: [975, 335]}, 0.4]], look: [[0, [0.7, 0]], [5.6, [0.4, 0.8]], [6.8, [0.7, 0]]], tilt: [[0, -2], [5.6, 8, 0.4], [6.9, -4, 0.4]]};
const waitMood = (i) => [[0, ['suspicious', 'casual', 'bitter', 'waiting', 'neutral', 'suspicious'][i]], [7.2 + i * 0.06, 'shocked', 0.3]];
export const PullFile = ({t}) => (
  <AbsoluteFill><View t={t} w={1200} {...cuts([[3.4, 5.5, [900, 520, 1.0], [890, 510, 1.1]], [5.5, 8.5, [890, 500, 1.65], [905, 430, 1.75]]])}><House t={t} mode="memory" /><Layer><Gathering t={t} mood={waitMood} id="b" /><Him act={pull} t={t} uid="b1" prop={(p) => t > 6.55 && <CaseFile x={p.handFar[0] + 8} y={p.handFar[1] - 18} r={8} s={0.95} />} /></Layer></View>{NOON}</AbsoluteFill>
);

// 3 ── Silence ────────────────────────────────────────────────────────────────
const mute = (i) => [[0, i === 4 ? 'suspicious' : 'casual'], [8.5 + (5 - i) * 0.28, 'shocked', 0.25]];
const stunned = still(860, -1, [[0, 'casual'], [10.0, 'shocked', 0.25], [10.9, 'guilty', 0.5]], {near: [[0, 'crossed'], [10.0, 'relax', 0.3]], far: [[0, 'relax']], look: [[0, [0.6, 0]], [10.9, [0.2, 0.8]]], tilt: [[0, -4], [10.9, 8, 0.4]]});
export const Silence = ({t}) => (
  <AbsoluteFill><View t={t} {...cuts([[8.3, 10.0, [1330, 420, 1.75], [1200, 420, 1.75]], [10.0, 11.8, [860, 430, 1.7], [855, 390, 2.05]]])}><House t={t} mode="memory" /><Layer>{t < 10 ? <Gathering t={t} mood={mute} id="c" back={false} /> : <P c={leader} act={stunned} t={t} uid="c1" />}</Layer></View>{NOON}</AbsoluteFill>
);

// 4–5 ── What everybody expected of him ───────────────────────────────────────
const weep = {x: [[11, 760]], emotion: [[0, 'crying'], [14.0, 'pleading', 0.5]], near: [[0, 'wipeTear'], [13.6, 'relax', 0.5]], far: [[0, 'relax'], [13.7, 'plead', 0.5]], look: [[0, [0.4, 0.8]], [13.8, [0.7, -0.3]]], tilt: [[0, 13], [13.8, 2, 0.6]], lean: [[0, 8]], squat: [[0, 40]]};
const scorn = still(1215, -1, 'bitter', {near: [[0, 'crossed']], look: [[0, [0.7, 0.4]]], tilt: [[0, -6]]});
export const Expected = ({t}) => (
  <AbsoluteFill><View t={t} x={[[11.6, 975]]} y={[[11.6, 520], [15.5, 500]]} zoom={[[11.6, 1.15], [15.5, 1.25]]}><Room t={t} night /><Layer><Her act={scorn} t={t} uid="d2" /><Him act={weep} t={t} uid="d1" /></Layer></View><Tint bg={NIGHT} /><Tint mode="normal" bg={CREAM} /></AbsoluteFill>
);
const goBack = {x: [[15, 1180, -110], [18.6, 760, -110]], facing: [[0, -1]], emotion: [[0, 'broken'], [16.4, 'hurt', 0.6]], near: [[0, 'bag']], far: [[0, 'slump']], look: [[0, [0.3, 0.9]]], tilt: [[0, 15]], lean: [[0, 7]]};
export const GoBack = ({t}) => (
  <AbsoluteFill><View t={t} x={[[15.4, 960], [18.3, 900]]} y={[[15.4, 500]]} zoom={[[15.4, 1.2], [18.3, 1.28]]}><Farm t={t} mode="dusk" /><Layer><Him act={goBack} t={t} uid="e1" prop={(p) => <Suitcase x={p.handNear[0] + 6} y={p.handNear[1] + 190} s={0.86} handle={30} />} /></Layer></View><Tint mode="normal" bg={CREAM} /></AbsoluteFill>
);

// 6 ── The move nobody imagined ───────────────────────────────────────────────
const pawnX = (t) => lerp(845, 1035, easeInOut(clamp((t - 20.3) / 0.75)));
const push = {x: [[18, 560], [20.25, 560], [21.05, 750], [21.2, 755]], emotion: [[0, 'neutral'], [19.4, 'suspicious', 0.5], [21.5, 'casual', 0.5]], near: [[0, 'relax']], far: [[0, 'relax'], [19.7, {reach: (t) => [pawnX(t) - 50, 690]}, 0.45], [21.5, 'relax', 0.5]], look: [[0, [0.7, 0.3]], [21.0, [0.8, -0.1]]], tilt: [[0, 5], [21.3, -3, 0.4]], lean: [[0, 0], [19.8, 7, 0.4], [21.4, 0, 0.4]]};
export const Chess = ({t}) => {
  const f = clamp((t - 21.02) / 0.62);
  const j = t > 21.6 ? Math.exp(-(t - 21.6) * 7) * Math.sin(t * 80) : 0;
  return (
    <View t={t} w={1300} rot={j * 0.8} x={[[18.1, 960], [22.3, 1020]]} y={[[18.1, 540], [22.3, 580]]} zoom={[[18.1, 1.1], [20.4, 1.1], [21.4, 1.0]]}><Void top="#0b0b1a" mid="#2b1a34" low="#5a2a2e"><Layer><Board /><Glow id="ch" x={980} y={480} r={680} color="#ffcf85" opacity={0.4} /><Pawn x={1370} y={905} s={0.7} c="#57212f" d="#1c0a10" /><King x={1200} y={985} s={0.94} r={f * f * 82} /><Him act={push} t={t} uid="f1" /><Pawn x={pawnX(t)} y={1000} s={1.1} /></Layer></Void></View>
  );
};

// 7 ── The decision was the verdict ───────────────────────────────────────────
export const Verdict = ({t}) => {
  const st = clamp((t - 24.12) / 0.16);
  const j = t > 24.28 ? Math.exp(-(t - 24.28) * 8) * Math.sin(t * 85) * 11 : 0;
  return (
    <AbsoluteFill><Blurred dim={0.42}><View t={t} x={[[0, 950]]} y={[[0, 470]]} zoom={[[0, 1.25]]}><House t={t} mode="memory" /></View></Blurred>
      <Flat2D><Glow id="vd" x={960} y={450} r={760} color="#ffcf85" opacity={0.45} /><Sheet x={960 + j} y={lerp(1500, 460, pop(t, 22.2, 0.5))} r={-2 + wobble(t, 4)} s={lerp(1.08, 1.16, clamp((t - 22.2) / 3))} title="সিদ্ধান্ত" stamp={st} /></Flat2D></AbsoluteFill>
  );
};

// 8 ── The morning she thought he was afraid ──────────────────────────────────
const smug = {x: [[25, 1080]], facing: [[0, 1]], emotion: [[0, 'casual'], [27.2, 'warm', 0.5]], near: [[0, 'relax'], [26.4, 'hairHold', 0.6], [27.8, 'relax', 0.5]], far: [[0, 'crossed']], look: [[0, [0.5, 0]], [26.8, [-0.9, 0], 0.4]], tilt: [[0, -4], [27.2, 5, 0.6]]};
const calm = {x: [[25, 640]], emotion: [[0, 'guilty'], [28.0, 'suspicious', 0.4]], near: [[0, 'relax']], far: [[0, 'relax']], look: [[0, [0.3, 0.9]], [28.0, [0.8, 0], 0.3]], tilt: [[0, 13], [28.0, -2, 0.4]]};
export const Smug = ({t}) => (
  <AbsoluteFill><View t={t} x={[[25.3, 900], [27.6, 960], [29.2, 860]]} y={[[25.3, 510], [29.2, 480]]} zoom={[[25.3, 1.2], [29.2, 1.35]]}><Room t={t} day table={<Bag x={775} y={700} s={0.66} />} /><Layer><Him act={calm} t={t} uid="g1" /><Her act={smug} t={t} uid="g2" /></Layer></View>{NOON}</AbsoluteFill>
);

// 9–10 ── The elders and the man's family arrive ──────────────────────────────
const walkIn = (a, b, d = 0) => ({x: [[28.6, a, 110], [31.7 + d, b]], emotion: [[0, 'suspicious']], near: [[0, 'relax']], far: [[0, 'relax']], look: [[0, [0.7, 0]]], tilt: [[0, 2]]});
const E1 = walkIn(560, 1000); const E2 = walkIn(400, 850, 0.15); const E3 = walkIn(250, 700, 0.3);
const startled = still(1330, -1, [[0, 'casual'], [30.3, 'shocked', 0.25], [31.8, 'guilty', 0.5]], {near: [[0, 'relax'], [30.3, 'heart', 0.3]], tilt: [[0, 4], [30.3, -6, 0.25]], lean: [[0, 0], [30.3, -4, 0.25]]});
export const Elders = ({t}) => (
  <AbsoluteFill><View t={t} w={1240} x={[[29.1, 760], [32.6, 1010]]} y={[[29.1, 510]]} zoom={[[29.1, 1.15], [32.6, 1.22]]}><House t={t} mode="memory" open={1} /><Layer><Her act={startled} t={t} uid="h4" /><P c={elder3} act={E3} t={t} uid="h3" /><P c={elder2} act={E2} t={t} uid="h2" /><P c={elder1} act={E1} t={t} uid="h1" /></Layer></View>{NOON}</AbsoluteFill>
);
const brought = {x: [[32.2, 760, 120], [33.8, 930]], emotion: [[0, 'guilty'], [33.7, 'suspicious', 0.4]], near: [[0, 'relax']], far: [[0, 'relax']], look: [[0, [0.3, 0.7]], [33.7, [0.7, 0]]], tilt: [[0, 9], [33.7, -2]]};
const furious = {x: [[32.2, 990, 120], [33.8, 1170]], facing: [[0, 1], [33.75, -1]], emotion: [[0, 'hurt'], [33.6, 'angry', 0.3]], near: [[0, 'relax']], far: [[0, 'relax'], [33.95, 'accuse', 0.3]], look: [[0, [0.6, 0]]], tilt: [[0, 4]]};
export const Family = ({t}) => (
  <AbsoluteFill><View t={t} w={1160} x={[[32.5, 860], [34.5, 1020]]} y={[[32.5, 500], [34.5, 470]]} zoom={[[32.5, 1.15], [34.5, 1.35]]}><House t={t} mode="memory" open={1} /><Layer><Car x={520} y={925} s={0.95} /><P c={leaderWife} act={furious} t={t} uid="i2" /><P c={leader} act={brought} t={t} uid="i1" /></Layer></View>{NOON}</AbsoluteFill>
);

// 11 ── Bank statement, call record, deed ─────────────────────────────────────
const holdFile = still(860, 1, 'suspicious', {far: [[0, 'hold'], [34.9, {reach: [968, 400]}, 0.4]], tilt: [[0, -3]]});
const ICON = {
  bank: <g stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M-62 -22L0 -66L62 -22ZM-46 -4V44M-15 -4V44M15 -4V44M46 -4V44M-66 62H66" /></g>,
  call: <path d="M-60 -40C-54 30 -10 66 42 62Q62 58 60 38L56 22L24 14L8 30C-12 20 -26 4 -34 -14L-18 -30L-24 -62L-44 -66Q-62 -62 -60 -40Z" fill="#fff" />,
  deed: <g stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M-64 0L0 -62L64 0M-46 -10V62H46V-10M-14 62V22H14V62" /></g>,
};
export const Proofs = ({t}) => t < 35.95 ? (
  <AbsoluteFill><View t={t} w={1200} x={[[34.4, 890]]} y={[[34.4, 450], [36, 430]]} zoom={[[34.4, 1.6], [36, 1.75]]}><House t={t} mode="memory" /><Layer><Gathering t={t} mood={() => 'suspicious'} id="j" /><Him act={holdFile} t={t} uid="j1" prop={(p) => <CaseFile x={p.handFar[0] + 8} y={p.handFar[1] - 18} r={8} s={0.95} />} /></Layer></View>{NOON}</AbsoluteFill>
) : (
  <AbsoluteFill><Blurred dim={0.42}><View t={t} x={[[0, 890]]} y={[[0, 430]]} zoom={[[0, 1.75]]}><House t={t} mode="memory" /></View></Blurred>
    <Flat2D style={{transform: `scale(${lerp(1, 1.04, clamp((t - 36) / 3.6))})`}}><Evidence y={150} k={pop(t, 36.05)} title="ব্যাংক স্টেটমেন্ট" sub="টাকা কোথায় গেছে" icon={ICON.bank} tone="#1f7a5c" /><Evidence y={460} k={pop(t, 37.3)} title="কল রেকর্ড" sub="কার সাথে কথা হতো" icon={ICON.call} tone="#2f6aa8" /><Evidence y={770} k={pop(t, 38.2)} title="সম্পত্তির নথি" sub="ফ্ল্যাট কার নামে" icon={ICON.deed} tone="#a8503a" /></Flat2D></AbsoluteFill>
);

// 12 ── He shouts; Ibrahim answers quietly ────────────────────────────────────
const shout = still(1165, -1, [[0, 'angry'], [42.6, 'suspicious', 0.5], [47.2, 'shocked', 0.3], [48.4, 'guilty', 0.5]], {far: [[0, 'explain'], [40.5, 'accuse', 0.3], [41.4, 'stop', 0.3], [42.7, 'relax', 0.5]], near: [[0, 'relax'], [41.4, 'heart', 0.4], [42.7, 'relax', 0.5]], tilt: [[0, 5], [40.5, -5, 0.3], [41.4, 6, 0.3], [47.2, -5, 0.3], [48.4, 12, 0.5]], lean: [[0, 7], [42.7, 0, 0.5], [47.2, -5, 0.3]], look: [[0, [0.8, 0]], [48.4, [0.2, 0.9]]]});
const answer = {x: [[39, 700]], emotion: [[0, 'neutral'], [44.6, 'suspicious', 0.5], [47.2, 'neutral', 0.4]], near: [[0, 'relax']], far: [[0, 'relax'], [44.8, 'heart', 0.5], [46.0, 'relax', 0.5], [47.3, {reach: [860, 470]}, 0.4]], look: [[0, [0.8, 0]]], tilt: [[0, 0], [44.7, -3, 0.5], [47.3, 3, 0.5]]};
const voice = still(1385, -1, 'suspicious');
export const Answer = ({t}) => (
  <AbsoluteFill><View t={t} w={1160} {...cuts([[39.5, 41.3, [930, 500, 1.15], [930, 490, 1.22]], [41.3, 42.6, [1125, 410, 1.7], [1125, 395, 1.85]], [42.6, 44.55, [710, 440, 1.5], [715, 410, 1.8]], [44.55, 47.15, [735, 385, 2.1], [735, 375, 2.4]], [47.15, 50, [900, 480, 1.3], [900, 470, 1.4]]])}><House t={t} mode="memory" /><Layer>
    <g style={{filter: 'brightness(.88)'}}><P c={man2} act={still(470, 1, 'suspicious')} t={t} g={930} uid="k4" /><P c={elder1} act={voice} t={t} g={940} uid="k3" /></g>
    <P c={leader} act={shout} t={t} uid="k2" /><Him act={answer} t={t} uid="k1" prop={(p) => t > 47.2 && <g>{[0, 1, 2].map((i) => <Paper key={i} x={p.handFar[0] + 12 + i * 11} y={p.handFar[1] - 14 - i * 5} r={-16 + i * 16} s={0.95} kind={i} />)}</g>} /></Layer></View>{NOON}</AbsoluteFill>
);

// 13 ── Still playing innocent ────────────────────────────────────────────────
const innocent = {x: [[49, 960]], facing: [[0, 1]], emotion: [[0, 'pleading'], [51.4, 'crying', 0.4]], near: [[0, 'heart'], [51.5, 'wipeTear', 0.4], [52.5, 'heart', 0.4]], far: [[0, 'plead'], [51.0, 'explain', 0.4], [52.0, 'plead', 0.4]], look: [[0, [0.7, -0.1]], [51.5, [0.5, 0.5]], [52.4, [0.8, -0.1]]], tilt: [[0, 6], [51.0, -4, 0.4], [51.8, 9, 0.4]], lean: [[0, 5]]};
export const Innocent = ({t}) => (
  <AbsoluteFill><View t={t} w={1160} x={[[49.7, 1080], [53.4, 1090]]} y={[[49.7, 500], [53.4, 460]]} zoom={[[49.7, 1.15], [53.4, 1.4]]}><House t={t} mode="memory" /><Layer><P c={elder2} act={still(1350, -1, 'suspicious', {near: [[0, 'crossed']]})} t={t} g={950} uid="l3" /><P c={elder1} act={still(1475, -1, 'waiting')} t={t} g={960} uid="l2" /><Her act={innocent} t={t} uid="l1" /></Layer></View>{NOON}</AbsoluteFill>
);

// 14 ── Her own voice note ────────────────────────────────────────────────────
const exposed = still(960, 1, [[0, 'crying'], [55.95, 'shocked', 0.2]], {near: [[0, 'heart']], far: [[0, 'plead'], [55.95, 'stop', 0.25], [56.8, 'slump', 0.4]], look: [[0, [0.7, 0]], [56.0, [0.8, 0.4]]], tilt: [[0, 5], [55.95, -7, 0.2], [56.8, 10, 0.5]]});
export const VoiceNote = ({t}) => {
  if (t >= 55.95) {
    const k = easeInOut(clamp((t - 56.35) / 0.95));
    return <AbsoluteFill><View t={t} x={[[55.9, 960]]} y={[[55.9, 420]]} zoom={[[55.9, 1.75], [58, 1.95]]}><House t={t} mode="memory" /><Layer><Her act={exposed} t={t} uid="m1" /></Layer></View><Flat2D>{[455, 275, 95].map((h) => <Proscenium key={h} k={1} cx={960} half={h + (1 - k) * 640} />)}</Flat2D></AbsoluteFill>;
  }
  const on = t > 54.3;
  const u = clamp((t - 54.3) / 2.2);
  return (
    <AbsoluteFill><Blurred><View t={t} x={[[0, 1000]]} y={[[0, 430]]} zoom={[[0, 1.6]]}><House t={t} mode="memory" /></View></Blurred>
      <Flat2D><BigPhone y={480} r={wobble(t * 0.8, 5) * 1.2} s={lerp(0.95, 1.05, clamp((t - 53.3) / 2.6))} bg="#e9e1d3"><rect width={620} height={150} fill="#12303e" /><circle cx={86} cy={76} r={44} fill="#a3242f" /><text x={156} y={96} fontSize={54} fill="#fff">স্ত্রী</text>
        <rect x={40} y={230} width={360} height={104} rx={26} fill="#fff" /><rect x={40} y={360} width={280} height={104} rx={26} fill="#fff" />{[[70, 265, 290], [70, 299, 190], [70, 395, 210], [70, 429, 130]].map(([x, y, w]) => <rect key={y} x={x} y={y - 8} width={w} height={16} rx={8} fill="#c9cdd8" />)}
        <g transform={`translate(310 640) scale(${1 + (on ? 0.02 * Math.sin(t * 22) : 0)})`}><rect x={-285} y={-105} width={570} height={210} rx={38} fill="#d6f2cf" stroke="#1f7a3c" strokeWidth={6} /><circle cx={-210} cy={-6} r={54} fill="#1f7a5c" />{on ? <path d="M-226 -30V18M-196 -30V18" stroke="#fff" strokeWidth={14} strokeLinecap="round" /> : <path d="M-226 -34L-184 -6L-226 22Z" fill="#fff" />}{range(20).map((i) => { const h = 14 + 46 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6)) * (on ? 0.7 + 0.5 * Math.abs(Math.sin(t * 13 + i)) : 0.8); return <rect key={i} x={-128 + i * 19} y={-6 - h / 2} width={10} height={h} rx={5} fill={i / 20 < u ? '#c8102e' : '#8fb59a'} />; })}<text x={-128} y={78} fontSize={34} fill="#1f5a3c">ভয়েস নোট</text></g>
        <g opacity={smooth(54.6, 54.9, t)} stroke="#c8102e" strokeWidth={10} fill="none" strokeLinecap="round">{[0, 1, 2].map((i) => <path key={i} d={`M${240 - i * 46} ${850 + i * 34}Q310 ${906 + i * 52} ${380 + i * 46} ${850 + i * 34}`} opacity={0.35 + 0.65 * Math.abs(Math.sin(t * 9 - i))} />)}</g></BigPhone></Flat2D></AbsoluteFill>
  );
};

// 15 ── The greatest truth ────────────────────────────────────────────────────
const truth = still(940, 1, [[0, 'broken'], [59.2, 'neutral', 0.6]], {look: [[0, [0.2, 0.9]], [59.2, [0.3, -0.1], 0.5]], tilt: [[0, 11], [59.2, -2, 0.8]]});
export const Truth = ({t}) => <View t={t} x={[[57.9, 950]]} y={[[57.9, 470], [60.5, 385]]} zoom={[[57.9, 1.4], [60.5, 2.1]]}><Void><Layer><path d="M820 -900H1060L1260 985H620Z" fill="#fff3cf" opacity={0.13} /><Glow id="tr" x={940} y={420} r={520} color="#ffcf85" opacity={0.4} /><Him act={truth} t={t} uid="n1" /></Layer></Void></View>;

// 16 ── Burying the feeling ───────────────────────────────────────────────────
const bury = {x: [[60, 760]], emotion: [[0, 'hurt'], [62.6, 'broken', 0.5], [64.4, 'neutral', 0.6]], near: [[0, 'relax']], far: [[0, {reach: [975, 560]}], [62.7, {reach: [1010, 690]}, 0.6], [63.6, 'relax', 0.6]], look: [[0, [0.7, 0.4]], [62.6, [0.6, 0.9]], [64.4, [0.5, 0]]], tilt: [[0, 6], [62.6, 13, 0.5], [64.4, -2, 0.7]], lean: [[0, 3], [62.6, 11, 0.5], [63.8, 0, 0.6]]};
export const Bury = ({t}) => {
  const p = solve('-', ibrahim, bury, t, G);
  const d = clamp((t - 63.0) / 0.9);
  const hy = lerp(p.handFar[1] - 44, 1062, d * d);
  const soil = smooth(63.9, 64.5, t);
  const grow = pop(t, 64.45, 0.7);
  return (
    <AbsoluteFill><View t={t} x={[[60.4, 900], [65.2, 930]]} y={[[60.4, 590], [63, 660], [65.2, 680]]} zoom={[[60.4, 1.4], [63, 1.3], [65.2, 1.35]]}><Dawn t={t} rise={0} /><Layer><path d="M960 985H1200L1170 1075H990Z" fill="#3a2418" stroke="#22130c" strokeWidth={5} /><Him act={bury} t={t} uid="o1" /><Glow id="bu" x={d ? 1080 : p.handFar[0] + 24} y={hy} r={170} color="#ff6a7a" opacity={0.6 * (1 - soil)} /><Heart x={lerp(p.handFar[0] + 24, 1080, d)} y={hy} s={(0.92 + 0.07 * Math.sin(t * 7)) * (1 - soil * 0.4)} o={1 - soil} />
      {soil > 0 && <path d={`M930 990Q1080 ${990 - 78 * soil} 1230 990L1180 ${1000 + 78 * soil}H980Z`} fill="#6b4630" stroke="#3a2418" strokeWidth={5} />}
      {grow > 0 && <g transform={`translate(1080 948) scale(${grow})`}><path d="M0 0Q-6 -50 0 -96" stroke="#4d7a32" strokeWidth={9} fill="none" /><path d="M0 -50Q-56 -70 -66 -112Q-14 -104 0 -50ZM0 -80Q50 -96 62 -142Q10 -134 0 -80Z" fill="#7fb04a" stroke="#355a22" strokeWidth={5} /></g>}</Layer></View><Tint bg="linear-gradient(180deg, #8f93cc, #d8b4b4)" /></AbsoluteFill>
  );
};

// 17 ── Lies have nowhere to stand ────────────────────────────────────────────
const lamp = still(640, 1, 'neutral', {far: [[0, 'hold'], [65.5, {reach: [790, 380]}, 0.6]], tilt: [[0, -3]]});
const shrink = (x, m, arm) => still(x, -1, [[0, 'casual'], [66.9, 'shocked', 0.3], [68, 'guilty', 0.5]], {far: [[0, 'relax'], [66.9, arm, 0.3]], near: [[0, m]], lean: [[0, 0], [66.9, -8, 0.4]], tilt: [[0, 0], [66.9, -6, 0.4], [68, 10, 0.5]], look: [[0, [0.7, 0]], [68, [0.2, 0.9]]]});
export const Light = ({t}) => {
  const k = smooth(65.7, 67.0, t);
  const c = clamp((t - 67.0) / 0.9);
  return (
    <View t={t} w={1160} x={[[65, 960]]} y={[[65, 510], [69, 490]]} zoom={[[65, 1.08], [69, 1.2]]}><Void><Layer><path d="M810 340L1900 -500V1300Z" fill="#fff0b8" opacity={0.32 * k} /><Glow id="li" x={810} y={345} r={lerp(180, 820, k)} color="#fff0b8" opacity={0.5 + 0.4 * k} />
      <g style={{filter: `brightness(${lerp(0.06, 1, k)})`}}><P c={leader} act={shrink(1310, 'relax', 'behind')} t={t} uid="p3" /><Her act={shrink(1110, 'heart', 'stop')} t={t} uid="p2" /></g>
      {[[1090, 1], [1275, -1]].map(([x, d]) => c < 1 && <Mask key={x} x={x + d * c * 30} y={lerp(d > 0 ? 372 : 306, 900, c * c)} s={0.62} r={d * c * 50} crack={clamp(c * 1.6)} o={1 - Math.max(0, c - 0.75) * 4} />)}
      <Him act={lamp} t={t} uid="p1" prop={(p) => <CaseFile x={p.handFar[0] + 8} y={p.handFar[1] - 18} r={6} s={0.95} />} /></Layer></Void></View>
  );
};

// 18 ── No fight ──────────────────────────────────────────────────────────────
const provoke = still(1090, -1, 'angry', {x: [[68.6, 1270, -60], [69.5, 1175]], far: [[0, 'accuse'], [70.3, 'relax', 0.5]], near: [[0, 'relax']], lean: [[0, 9], [70.3, 0, 0.5]]});
const peace = {x: [[68, 740]], emotion: [[0, 'neutral']], near: [[0, 'relax']], far: [[0, 'relax'], [69.2, 'stop', 0.35], [70.5, 'relax', 0.45]], look: [[0, [0.8, 0]]], tilt: [[0, 0], [70.4, 4, 0.5]]};
export const NoFight = ({t}) => <AbsoluteFill><View t={t} w={1100} x={[[68.9, 950]]} y={[[68.9, 480], [71.2, 470]]} zoom={[[68.9, 1.2], [71.2, 1.3]]}><House t={t} mode="memory" /><Layer><g style={{filter: 'brightness(.88)'}}><P c={man1} act={still(500, 1, 'shocked')} t={t} g={930} uid="q3" /><P c={elder2} act={still(1380, -1, 'suspicious')} t={t} g={940} uid="q4" /></g><P c={leader} act={provoke} t={t} uid="q2" /><Him act={peace} t={t} uid="q1" /></Layer></View>{NOON}</AbsoluteFill>;

// 19 ── The lawful way, then home with his parents ────────────────────────────
const hand = [955, 600];
const give = {x: [[71, 760]], emotion: [[0, 'neutral'], [73, 'casual', 0.5]], near: [[0, 'relax']], far: [[0, 'hold'], [71.7, {reach: hand}, 0.45], [73.0, 'relax', 0.5]], look: [[0, [0.7, 0.2]]], tilt: [[0, 3]]};
const take = still(1160, -1, 'neutral', {far: [[0, 'relax'], [71.9, {reach: [975, 605]}, 0.45], [72.9, 'hold', 0.5]], near: [[0, 'relax']], tilt: [[0, 4]]});
export const Legal = ({t}) => <View t={t} w={1080} x={[[71, 960]]} y={[[71, 470], [73.8, 470]]} zoom={[[71, 1.0], [73.8, 1.15]]}><Court t={t} /><Layer><P c={lawyer} act={take} t={t} uid="r2" prop={(p) => t >= 72.5 && <CaseFile x={p.handFar[0] - 8} y={p.handFar[1] - 18} s={0.95} />} /><Him act={give} t={t} uid="r1" prop={(p) => t < 72.5 && <CaseFile x={p.handFar[0] + 8} y={p.handFar[1] - 18} s={0.95} />} /></Layer></View>;

const LX = {emotion: [[0, 'neutral']], x: [[73, 1160, -105], [76.8, 740, -105]]};
const lx = (t) => solve('-', ibrahim, LX, t, G).loco.x;
const trio = (d, more) => ({x: LX.x.map(([a, x, v]) => [a, x + d, v]), facing: [[0, -1]], look: [[0, [0.6, 0.1]]], near: [[0, 'relax']], far: [[0, 'relax']], ...more});
const lead = trio(0, {emotion: [[0, 'neutral']], far: [[0, {reach: (t) => [lx(t) - 92, 690]}]], near: [[0, {reach: (t) => [lx(t) + 92, 700]}]], tilt: [[0, -2]]});
const papa = trio(-180, {emotion: [[0, 'hurt']], near: [[0, {reach: (t) => [lx(t) - 92, 690]}]], tilt: [[0, 6]]});
const mama = trio(180, {emotion: [[0, 'hurt']], far: [[0, {reach: (t) => [lx(t) + 92, 700]}]], tilt: [[0, 8]]});
export const Leave = ({t}) => <AbsoluteFill><View t={t} w={1160} x={[[73.6, 1030], [76.4, 830]]} y={[[73.6, 500]]} zoom={[[73.6, 1.2], [76.4, 1.28]]}><House t={t} open={1} /><Layer><P c={mother} act={mama} t={t} uid="s3" /><P c={father} act={papa} t={t} uid="s2" /><Him act={lead} t={t} uid="s1" /></Layer></View><Tint mode="soft-light" bg={DUSK} /></AbsoluteFill>;

// 20 ── The last words ────────────────────────────────────────────────────────
const farewell = {x: [[76, 780, -60], [77.0, 740], [85.9, 740], [87.2, 600, -90]], facing: [[0, -1], [77.3, 1], [85.75, -1]], emotion: [[0, 'neutral'], [77.4, 'hurt', 0.5], [81.75, 'suspicious', 0.4], [83.7, 'neutral', 0.5]], near: [[0, 'relax']], far: [[0, 'relax'], [79.3, 'explain', 0.45], [81.0, 'relax', 0.45], [81.9, 'heart', 0.4], [83.2, 'relax', 0.35]], look: [[0, [0.7, 0]]], tilt: [[0, 3], [79.3, -3, 0.5], [81.8, 6, 0.4], [83.8, -2, 0.5]]};
const regret = still(1150, -1, [[0, 'guilty'], [81.8, 'hurt', 0.4], [83.6, 'crying', 0.5]], {near: [[0, 'relax'], [83.7, 'heart', 0.5]], far: [[0, 'relax'], [77.9, 'plead', 0.5], [79.2, 'relax', 0.5]], look: [[0, [0.7, 0]], [83.9, [0.3, 0.9], 0.4]], tilt: [[0, 6], [83.8, 13, 0.6]]});
export const Farewell = ({t}) => (
  <AbsoluteFill><View t={t} w={1100} {...cuts([[76.1, 79.15, [850, 500, 1.06], [870, 490, 1.15]], [79.15, 81.7, [775, 390, 2.0], [775, 380, 2.25]], [81.7, 83.6, [765, 365, 2.6], [765, 355, 2.95]], [83.6, 84.95, [1130, 400, 2.0], [1130, 390, 2.15]], [84.95, 86.6, [850, 490, 1.12], [850, 500, 1.06]]])} shake={0.8}><House t={t} open={1} /><Layer>
    {(t < 79.15 || t >= 84.95) && <g style={{filter: 'brightness(.85)'}}><P c={father} act={still(470, 1, 'hurt', {tilt: [[0, 6]]})} t={t} g={960} uid="u4" /><P c={mother} act={still(580, 1, 'hurt', {near: [[0, 'heart']]})} t={t} g={960} uid="u3" /></g>}
    <Her act={regret} t={t} uid="u2" /><Him act={farewell} t={t} uid="u1" /></Layer></View><Tint mode="soft-light" bg={DUSK} /></AbsoluteFill>
);

// 21 ── The flight leaves without him ─────────────────────────────────────────
const stay = {x: [[86, 860], [88.8, 860], [91.4, 1180, 130]], emotion: [[0, 'neutral'], [88.0, 'warm', 0.6]], near: [[0, 'relax']], far: [[0, 'relax']], look: [[0, [0.6, -0.9]], [88.5, [0.7, 0], 0.4]], tilt: [[0, -13], [88.5, 0, 0.5]]};
export const Stay = ({t}) => (
  <View t={t} x={[[86.1, 930], [88.8, 930], [91.1, 1080]]} y={[[86.1, 380], [88.3, 440], [91.1, 480]]} zoom={[[86.1, 1.05], [88.6, 1.2], [91.1, 1.35]]}><Dawn t={t} rise={smooth(86, 91, t) * 0.8}><Plane x={lerp(520, 1650, (t - 86) / 3.4)} y={lerp(130, -190, (t - 86) / 3.4)} s={0.95} r={-15} /></Dawn><Layer><P c={ibrahimNew} act={stay} t={t} uid="v1" /></Layer></View>
);

// 22 ── No more acting ────────────────────────────────────────────────────────
const keeper = still(960, 1, [[0, 'warm'], [92.0, 'laugh', 0.4]], {far: [[0, {reach: [1130, 690]}], [91.9, 'relax', 0.5]], near: [[0, 'relax']], look: [[0, [0.6, 0.4]], [91.9, [0.3, 0]]], tilt: [[0, 4], [91.9, -3, 0.5]], squat: [[0, 10]]});
export const NewStart = ({t}) => (
  <AbsoluteFill><View t={t} w={1160} x={[[90.8, 960]]} y={[[90.8, 500], [93.4, 490]]} zoom={[[90.8, 1.2], [93.4, 1.06]]}><Dawn t={t} rise={1} /><Layer><Shop /><P c={father} act={still(740, 1, 'warm', {tilt: [[0, 4]]})} t={t} uid="w2" /><P c={mother} act={still(1190, -1, 'warm', {near: [[0, 'heart']], tilt: [[0, 5]]})} t={t} uid="w3" /><P c={ibrahimNew} act={keeper} t={t} uid="w1" /><Shop front /></Layer></View>{NOON}</AbsoluteFill>
);

// 23 ── The end ───────────────────────────────────────────────────────────────
const END = {emotion: [[0, 'neutral']], x: [[93, 900, 60], [96.5, 1010, 50]]};
const ex = (t) => solve('-', ibrahim, END, t, G).loco.x;
const endAct = (d, more) => ({x: END.x.map(([a, x, v]) => [a, x + d, v]), emotion: [[0, 'warm']], near: [[0, 'relax']], far: [[0, 'relax']], look: [[0, [0.5, 0]]], ...more});
export const Ending = ({t}) => (
  <AbsoluteFill><View t={t} x={[[93.2, 950]]} y={[[93.2, 480], [95.9, 330]]} zoom={[[93.2, 1.25], [95.9, 1.02]]}><Dawn t={t} rise={0.7} /><Layer><g style={{filter: 'brightness(.55)'}}><P c={father} act={endAct(-180, {far: [[0, {reach: (u) => [ex(u) - 92, 700]}]]})} t={t} uid="x2" /><P c={mother} act={endAct(180, {near: [[0, {reach: (u) => [ex(u) + 92, 700]}]]})} t={t} uid="x3" /><P c={ibrahimNew} act={endAct(0, {near: [[0, {reach: (u) => [ex(u) - 92, 700]}]], far: [[0, {reach: (u) => [ex(u) + 92, 700]}]]})} t={t} uid="x1" /></g></Layer></View>
    <AbsoluteFill style={{alignItems: 'center', top: 330, height: 260, opacity: smooth(94.2, 94.8, t), transform: `scale(${lerp(0.94, 1, smooth(94.2, 95.6, t))})`}}><div style={{fontFamily: 'Tiro Bangla', fontSize: 190, lineHeight: 1.3, color: '#fff', WebkitTextStroke: '4px #fff', textShadow: '0 6px 34px rgba(60,20,30,.65)'}}>সমাপ্ত</div></AbsoluteFill></AbsoluteFill>
);

// 24 ── The question ──────────────────────────────────────────────────────────
const blind = still(0, 1, 'warm', {tilt: [[0, 4]]});
const hush = still(0, 1, 'hurt', {near: [[0, 'crossed']], look: [[0, [0.3, 0.6]]], tilt: [[0, 6]]});
const ponder = still(0, 1, [[0, 'hurt'], [97.6, 'guilty', 0.6]], {near: [[0, 'relax'], [96.8, 'neck', 0.7]], look: [[0, [0.5, 0.4]], [97.6, [-0.5, 0.2], 0.5], [98.6, [0.6, -0.3], 0.5]], tilt: [[0, 4], [97.6, 10, 0.8], [98.6, -3, 0.7]]});
const Choice = ({x, k, on, n, label, tone, children}) => k > 0 && (
  <g transform={`translate(${x} 480) scale(${k * (on ? 1.04 : 1)})`} opacity={on === false ? 0.6 : 1}><rect x={-240} y={-330} width={480} height={700} rx={36} fill={tone} stroke={on ? '#f0b93a' : '#fff4dc'} strokeWidth={on ? 13 : 8} /><clipPath id={`ch${n}`}><rect x={-232} y={-322} width={464} height={530} rx={28} /></clipPath><g clipPath={`url(#ch${n})`}><Glow id={`cg${n}`} x={0} y={-60} r={300} color="#fff0c8" opacity={0.6} /><g transform="translate(-14 -610) scale(1.75)">{children}</g></g><rect x={-240} y={206} width={480} height={164} rx={34} fill="#12303e" stroke={on ? '#f0b93a' : '#fff4dc'} strokeWidth={on ? 13 : 8} /><text y={312} textAnchor="middle" fontFamily="Tiro Bangla" fontSize={71} fill="#fff" stroke="#fff" strokeWidth={2}>{label}</text></g>
);
export const Question = ({t}) => {
  const typed = t > 103.5;
  return (
    <AbsoluteFill><Blurred px={9} dim={0.42}><View t={t} x={[[0, 960]]} y={[[0, 420]]} zoom={[[0, 1.1]]}><Dawn t={95} rise={0.7} /></View></Blurred>
      <Flat2D><g transform={`translate(960 20) scale(${pop(t, 96.6, 0.45)})`} fontFamily="Tiro Bangla" textAnchor="middle" fill="#fff" stroke="#fff" strokeWidth={3}><text y={-150} fontSize={104}>ইব্রাহিমের</text><text y={-12} fontSize={122} fill="#f0b93a" stroke="#f0b93a">সবচেয়ে বড় ভুল?</text></g>
        {t < 99.75 && <g transform={`translate(960 520) scale(${pop(t, 96.2, 0.45) * (1 - smooth(99.45, 99.7, t))})`}><circle r={372} fill="#2f6a78" stroke="#f0b93a" strokeWidth={12} /><clipPath id="pq"><circle r={364} /></clipPath><g clipPath="url(#pq)"><Glow id="pg" x={0} y={-60} r={400} color="#fff0c8" opacity={0.6} /><g transform="translate(-20 -640) scale(1.85)"><P c={ibrahim} act={ponder} t={t} uid="y0" /></g></g>{[-1, 1].map((d) => <text key={d} x={d * 400} y={-190 + Math.sin(t * 3 + d) * 16} textAnchor="middle" fontFamily="Tiro Bangla" fontSize={190} fill="#f0b93a" stroke="#f0b93a" strokeWidth={4} transform={`rotate(${d * 9} ${d * 400} -190)`}>?</text>)}</g>}
        <g transform="translate(0 40)"><Choice x={702} k={pop(t, 99.65)} on={t < 101.25 || t > 103.3 ? (t < 101.25 ? true : null) : false} n={1} label="অন্ধ বিশ্বাস" tone="#a8503a"><P c={ibrahim} act={blind} t={t} uid="y1" /><g transform="translate(0 -56)"><path d="M-54 318Q8 334 76 312L78 346Q8 370 -52 352Z" fill="#fff4dc" stroke="#22161a" strokeWidth={4} /><path d="M-52 330L-92 318L-88 344L-52 348L-86 372L-72 382L-44 352Z" fill="#fff4dc" stroke="#22161a" strokeWidth={4} strokeLinejoin="round" /></g></Choice>
        <Choice x={1218} k={pop(t, 101.25)} on={t < 103.3 ? true : null} n={2} label="চুপ থাকা" tone="#2f6a78"><P c={ibrahim} act={hush} t={t} uid="y2" /><g transform="translate(30 330) rotate(5)" stroke="#22161a" strokeWidth={3.5} fill="#fff4dc"><path d="M-36 -17L38 5L34 19L-40 -3Z" /><path d="M-38 8L36 -16L40 -2L-34 22Z" /></g></Choice></g>
        <g transform={`translate(960 1010) scale(${pop(t, 103.4)})`} fontFamily="Hind Siliguri" fontWeight={600}><rect x={-450} y={-64} width={900} height={128} rx={64} fill="#fff" /><circle cx={-386} r={42} fill="#5f7050" /><text x={-320} y={20} fontSize={56} fill={typed ? '#8d93a3' : '#fff'}>আপনার মতামত লিখুন…</text><circle cx={384} r={50} fill="#c8102e" /><path d="M362 -24L414 0L362 24V6L394 0L362 -6Z" fill="#fff" /></g></Flat2D></AbsoluteFill>
  );
};

/** Everything scripts/check.mjs verifies: [name, cast id, act, from, to]. */
export const ACTS = [['farm', 'ibrahim', back, 0, 3.7], ['pull', 'ibrahim', pull, 3.4, 8.5], ['silence', 'leader', stunned, 10, 11.8], ['weep', 'ibrahim', weep, 11.6, 15.5], ['goback', 'ibrahim', goBack, 15.4, 18.3], ['chess', 'ibrahim', push, 18.1, 22.3], ['smug', 'wife', smug, 25.3, 29.2], ['smug', 'ibrahim', calm, 25.3, 29.2], ['elders', 'father', E1, 29.1, 32.6], ['elders', 'father', E3, 29.1, 32.6], ['elders', 'wife', startled, 29.1, 32.6], ['family', 'leader', brought, 32.5, 34.5], ['family', 'wife', furious, 32.5, 34.5], ['proofs', 'ibrahim', holdFile, 34.4, 35.9], ['answer', 'leader', shout, 39.5, 50], ['answer', 'ibrahim', answer, 39.5, 50], ['innocent', 'wife', innocent, 49.7, 53.4], ['voice', 'wife', exposed, 55.95, 58], ['truth', 'ibrahim', truth, 57.9, 60.5], ['bury', 'ibrahim', bury, 60.4, 65.2], ['light', 'ibrahim', lamp, 65, 69], ['nofight', 'leader', provoke, 68.9, 71.2], ['nofight', 'ibrahim', peace, 68.9, 71.2], ['legal', 'ibrahim', give, 71, 73.8], ['leave', 'ibrahim', lead, 73.6, 76.4], ['leave', 'father', papa, 73.6, 76.4], ['leave', 'mother', mama, 73.6, 76.4], ['farewell', 'ibrahim', farewell, 76.1, 86.6], ['farewell', 'wife', regret, 76.1, 86.6], ['stay', 'ibrahim', stay, 86.1, 91.1], ['shop', 'ibrahim', keeper, 90.8, 93.4]];
export const STEPS = [[back, 0.1, 3.5], [goBack, 15.5, 18.1], [E1, 29.2, 31.8], [E3, 29.2, 32.0], [brought, 32.6, 33.9], [lead, 73.7, 76.3], [papa, 73.7, 76.3], [stay, 88.9, 90.9]].flatMap(([a, from, to]) => footContacts(a.x, 1.02).filter((c) => c.t > from && c.t < to));
