// Acting and camera for episode 2, staged for a tall frame. Times are seconds of the voice recording.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Glow, Gradient} from '../../backgrounds/parts.jsx';
import {CAST} from '../../characters/cast.js';
import {Character} from '../../characters/Character.jsx';
import {Phone} from '../../characters/props.jsx';
import {Camera, cameraAt, Frame, Layer, Stage} from '../../engine/Camera.jsx';
import {footContacts} from '../../engine/locomotion.js';
import {clamp, easeBack, easeInOut, lerp, range, rng, smooth, wobble} from '../../engine/math.js';
import {solve} from '../../engine/rig.js';
import {Crate, Farm, House, Room, Suitcase} from '../ep01/sets.jsx';
import {Badge, Bag, BigPhone, Car, City, Curtain, Flat, MoneyStream, Padlock, Paper, Proscenium, Scales, Village, Void} from './sets.jsx';

const G = 985;
const OUT = [1080, 1920];
const {ibrahim, wife, leader, father, mother} = CAST;
/** Tall frame that follows the camera; w = stage pixels across. */
const View = ({t, w = 1080, shake = 1, rot = 0, children, ...keys}) => {
  const cam = cameraAt(keys, t, shake);
  return <Frame value={{out: OUT, w, x: cam.x}}><Camera cam={{...cam, rot: cam.rot + rot}}>{children}</Camera></Frame>;
};
/** Fixed drawing area: stage x 420..1500, centre 960. */
const Flat2D = ({children, w = 1080, style}) => <Frame value={{out: OUT, w, x: 960, screen: true}}><Stage style={style}>{children}</Stage></Frame>;
const Blurred = ({px = 11, dim = 0.55, children}) => <AbsoluteFill style={{filter: `blur(${px}px) brightness(${dim})`, transform: 'scale(1.06)'}}>{children}</AbsoluteFill>;
const Tint = ({mode = 'multiply', bg}) => <AbsoluteFill style={{mixBlendMode: mode, background: bg}} />;
const him = (act, t) => solve('ibrahim2', ibrahim, act, t, G);
const her = (act, t) => solve('wife2', wife, act, t, G);
const Him = (p) => <Character cast={ibrahim} groundY={G} {...p} />;
const Her = (p) => <Character cast={wife} groundY={G} {...p} />;
const NIGHT = 'linear-gradient(180deg, #7f8dc4, #a9a4cc 55%, #6f78b4)';

// 1 ── Doubting himself ───────────────────────────────────────────────────────
const doubt = {x: [[0, 760]], emotion: [[0, 'suspicious'], [1.7, 'guilty', 0.6], [3.0, 'hurt', 0.5]], near: [[0, 'relax'], [1.5, 'neck', 0.7]], far: [[0, 'relax']], look: [[0, [0.8, 0]], [1.7, [0.2, 0.8]], [3.0, [-0.3, 0.3]]], tilt: [[0, -2], [1.7, 9, 0.7]], lean: [[0, 0], [1.7, 3]]};
const doubtHer = {x: [[0, 1180]], facing: [[0, 1]], emotion: [[0, 'casual']], far: [[0, 'crossed']], near: [[0, 'relax']], look: [[0, [-0.8, 0]]], tilt: [[0, 4]]};
export const Doubt = ({t}) => (
  <AbsoluteFill><View t={t} x={[[0, 940], [4, 860]]} y={[[0, 500], [4, 440]]} zoom={[[0, 1.25], [4, 1.7]]}><Room t={t} night /><Layer><Her pose={her(doubtHer, t)} uid="a2" /><Him pose={him(doubt, t)} uid="a1" /></Layer></View><Tint bg={NIGHT} /></AbsoluteFill>
);

// 2 ── Morning: her phone ─────────────────────────────────────────────────────
const TablePhone = ({t, on}) => on && <g transform="translate(772 694)"><ellipse rx={120} ry={34} fill="#7fd4ff" opacity={0.25 + 0.2 * Math.sin(t * 9)} /><path d="M-46 -4H46L38 6H-38Z" fill="#10121b" /><path d="M-40 -6H40" stroke="#bfe0ff" strokeWidth={5} /></g>;
const morning = {x: [[3.4, 340], [5.4, 640], [6.0, 668]], emotion: [[0, 'neutral'], [5.0, 'suspicious', 0.4], [6.9, 'hurt', 0.4]], far: [[0, 'relax'], [5.5, {reach: [775, 672]}, 0.45], [6.4, 'hold', 0.4]], near: [[0, 'relax']], look: [[0, [0.6, 0.5]], [6.4, [0.6, 0.35]]], tilt: [[0, 2], [5.3, 10, 0.5], [6.5, 5, 0.4]], lean: [[0, 0], [5.4, 13, 0.45], [6.3, 0, 0.4]]};
export const Morning = ({t}) => {
  const p = him(morning, t);
  return <AbsoluteFill><View t={t} x={[[3.8, 620], [6.0, 740], [7.5, 740]]} y={[[3.8, 520], [6.0, 520], [7.5, 430]]} zoom={[[3.8, 1.1], [6.0, 1.45], [7.5, 2.0]]}><Room t={t} day table={<TablePhone t={t} on={t < 6.05} />} /><Layer><Him pose={p} uid="b1" between={t >= 6.05 && <Phone arm={p.armFar} pose={p} at={p.handFar} />} /></Layer></View><Tint mode="soft-light" bg="rgba(255,225,150,.35)" /></AbsoluteFill>;
};

// 3 ── Where the money went ───────────────────────────────────────────────────
const Row = ({y, k, out, name, sub}) => k > 0 && (
  <g transform={`translate(${(1 - k) * 640} ${y})`}><rect x={30} width={560} height={138} rx={24} fill="#fff" stroke="#d5dce8" strokeWidth={3} /><circle cx={98} cy={69} r={41} fill={out ? '#fde2e2' : '#dff3e3'} /><path d={out ? 'M98 91V49M80 66L98 47L116 66' : 'M98 47V89M80 72L98 91L116 72'} stroke={out ? '#c8102e' : '#1f7a3c'} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /><text x={160} y={62} fontSize={39} fill="#1a2438">{name}</text><text x={160} y={106} fontSize={29} fill={out ? '#c8102e' : '#1f7a3c'}>{sub}</text></g>
);
export const Statement = ({t}) => {
  const k = (at) => easeBack(clamp((t - at) / 0.35));
  return (
    <AbsoluteFill><Blurred><View t={t} x={[[0, 740]]} y={[[0, 430]]} zoom={[[0, 1.9]]}><Room t={t} day table={null} /></View></Blurred>
      <Flat2D><BigPhone r={wobble(t * 0.8, 3) * 1.2} y={480} s={lerp(0.92, 1.0, clamp((t - 7.4) / 5.4))}>
        <rect width={620} height={150} fill="#12303e" /><text x={310} y={94} textAnchor="middle" fontSize={52} fill="#fff">লেনদেন · ২ বছর</text>
        <Row y={180} k={k(8.6)} name="ইব্রাহিম · সৌদি" sub="টাকা জমা হয়েছে" /><Row y={338} k={k(9.4)} name="ইব্রাহিম · সৌদি" sub="টাকা জমা হয়েছে" /><Row y={516} k={k(10.7)} out name="ফ্ল্যাটের কিস্তি" sub="টাকা চলে গেছে" /><Row y={674} k={k(11.2)} out name="ফ্ল্যাটের কিস্তি" sub="টাকা চলে গেছে" /><Row y={832} k={k(11.85)} out name="অচেনা নম্বর" sub="টাকা চলে গেছে" />
        {t > 11.85 && <rect x={24} y={510} width={572} height={468} rx={30} fill="none" stroke="#c8102e" strokeWidth={8} opacity={0.5 + 0.5 * Math.sin(t * 8)} />}
      </BigPhone><MoneyStream t={t} from={9.6} to={12.4} a={[1190, 560]} b={[1580, 60]} lift={120} /></Flat2D></AbsoluteFill>
  );
};

// 4 ── The betrayal you can see, and the one behind it ────────────────────────
const maskHim = {x: [[13, 700]], emotion: [[0, 'hurt'], [16, 'suspicious']], near: [[0, 'relax']], far: [[0, 'relax'], [13.8, 'plead', 0.6], [16.3, 'relax', 0.5]], look: [[0, [0.8, 0]], [16.3, [0.8, -0.5]]], tilt: [[0, 3], [16.3, -7, 0.5]]};
const maskHer = {x: [[13, 1130]], facing: [[0, -1]], emotion: [[0, 'warm'], [16.2, 'bitter', 0.5]], far: [[0, 'relax'], [13.8, 'heart', 0.6]], near: [[0, 'behind']], look: [[0, [0.7, 0]]], tilt: [[0, 5], [16.2, -3]]};
const shadowMan = {x: [[13, 1190]], facing: [[0, -1]], emotion: [[0, 'casual']], far: [[0, 'showPhone']], near: [[0, 'pocket']], look: [[0, [0.6, 0]]], scale: 1.42, tilt: [[0, 6]]};
export const Behind = ({t}) => {
  const up = smooth(15.3, 16.6, t);
  return (
    <View t={t} x={[[13, 920], [18.2, 940]]} y={[[13, 520], [18.2, 470]]} zoom={[[13, 1.45], [15.2, 1.45], [18.2, 1.12]]}><Void>
      <Layer depth={0.9}><Glow id="mk" x={1150} y={420} r={640} color="#ff5a4a" opacity={0.75 * up} /><g opacity={up} style={{filter: 'brightness(0)'}}><Character cast={leader} pose={solve('-', leader, shadowMan, t, G)} groundY={G} uid="c3" /></g></Layer>
      <Layer><path d="M700 -400H820L1010 985H430Z" fill="#fff3cf" opacity={0.1 * (1 - up)} /><Her pose={her(maskHer, t)} uid="c2" /><Him pose={him(maskHim, t)} uid="c1" /></Layer></Void></View>
  );
};

// 5 ── Built with his sweat ───────────────────────────────────────────────────
const sweat = {x: [[17.6, 420, 100], [20.6, 700], [21, 715]], emotion: [[0, 'guilty'], [20.4, 'broken', 0.4], [21.6, 'hurt', 0.4]], near: [[0, 'carry']], far: [[0, 'carry']], look: [[0, [0.6, 0.4]], [21.4, [0.7, -0.6]]], tilt: [[0, 7], [21.4, -5, 0.5]], lean: [[0, 7], [21.2, 1]]};
export const Sweat = ({t}) => {
  const p = him(sweat, t);
  const [cx, cy] = [(p.handNear[0] + p.handFar[0]) / 2 + 6, (p.handNear[1] + p.handFar[1]) / 2 + 22];
  return (
    <AbsoluteFill><View t={t} w={1240} x={[[18, 720], [21, 960], [23.2, 980]]} y={[[18, 520], [23.2, 500]]} zoom={[[18, 1.35], [20.4, 1.1], [23.2, 1.12]]}><Farm t={t} /><Layer>
      <Glow id="sw" x={1230} y={560} r={560} color="#fff6d0" opacity={0.7 * smooth(19.8, 20.6, t)} /><Flat x={1250} y={905} floors={clamp((t - 20.2) / 2.1) * 7.5} s={0.92} />
      <Him pose={p} uid="e1" scarf between={<Crate x={cx} y={cy} s={1.1} />} />
      {range(6).map((i) => { const u = (t * 0.9 + i * 0.17) % 1; return <path key={i} transform={`translate(${p.loco.x + ((i * 23) % 70) - 20} ${G - 700 + u * 150})`} d="M0 -9C6 0 6 9 0 9C-6 9 -6 0 0 -9Z" fill="#e6f5ff" stroke="#6fa8cc" strokeWidth={1.5} opacity={(1 - u) * 0.95} />; })}
      <MoneyStream t={t} from={20.1} to={22.6} a={[820, 560]} b={[1240, 420]} lift={300} />
    </Layer></View><Tint mode="soft-light" bg="rgba(255,190,80,.4)" /></AbsoluteFill>
  );
};

// 6 ── Three curtains ─────────────────────────────────────────────────────────
const watch = {x: [[23, 640]], emotion: [[0, 'suspicious'], [24.4, 'shocked', 0.4], [25.6, 'suspicious', 0.5], [27.9, 'shocked', 0.3]], near: [[0, 'relax']], far: [[0, 'relax'], [27.9, 'stop', 0.35]], look: [[0, [0.8, -0.2]]], tilt: [[0, -3], [27.9, -7, 0.3]], lean: [[0, 0], [27.9, -5, 0.3]]};
export const Curtains = ({t}) => {
  const op = [24.35, 24.95, 25.55].map((a, i) => (i === 2 ? 0.18 : 0.9) * smooth(a, a + 0.8, t));
  return (
    <View t={t} w={1300} x={[[23.2, 960], [26.7, 980], [28.4, 1040], [30, 1045]]} y={[[23.2, 560], [26.7, 540], [30, 480]]} zoom={[[23.2, 1.0], [26.7, 1.05], [28.4, 1.2], [30, 1.28]]}><Void>
      <Layer depth={0.95}>{[840, 1110, 1380].map((x, i) => <Curtain key={x} x={x} n={'১২৩'[i]} open={op[i]} glow={i === 2 ? 1.6 : 1} t={t} shake={i === 2 && t > 26.8 ? 1 : 0} />)}</Layer>
      <Layer><Him pose={him(watch, t)} uid="g1" /></Layer></Void></View>
  );
};

// 7 ── A performance of tears ─────────────────────────────────────────────────
const cry = {x: [[30, 1110]], facing: [[0, -1]], emotion: [[0, 'crying'], [33.15, 'bitter', 0.25], [33.95, 'crying', 0.25]], near: [[0, 'wipeTear'], [31.4, 'heart', 0.5], [32.4, 'wipeTear', 0.4]], far: [[0, 'plead'], [32.2, 'relax', 0.5]], look: [[0, [0.5, 0.6]], [33.1, [-0.9, -0.1], 0.2], [33.95, [0.5, 0.6], 0.2]], tilt: [[0, 9], [31.4, 3, 0.5], [32.4, 11, 0.4]], lean: [[0, 3]]};
const cryHim = {x: [[30, 640]], emotion: [[0, 'hurt']], near: [[0, 'relax']], far: [[0, 'slump']], look: [[0, [0.8, 0]]], tilt: [[0, 6]]};
export const Drama = ({t}) => {
  const k = smooth(31.6, 32.7, t);
  return (
    <AbsoluteFill><View t={t} x={[[30, 900], [32.4, 1040], [34.4, 1080]]} y={[[30, 510], [34.4, 440]]} zoom={[[30, 1.25], [32.4, 1.5], [34.4, 1.9]]}><Room t={t} night /><Layer><Him pose={him(cryHim, t)} uid="h1" /><Her pose={her(cry, t)} uid="h2" /></Layer></View>
      <Tint bg={`radial-gradient(ellipse 46% 40% at ${lerp(66, 52, k)}% 44%, #fff2cf, ${k > 0.5 ? '#39406f' : '#6a74aa'} 100%)`} />
      <Flat2D><Proscenium k={k} cx={960} half={540} /></Flat2D></AbsoluteFill>
  );
};

// 8 ── Her story: “the neighbour brought medicine” ────────────────────────────
const bhai = {x: [[34, 640, 200], [35.5, 960], [35.9, 985]], emotion: [[0, 'warm']], far: [[0, 'relax'], [35.8, {reach: [1115, 640]}, 0.5]], near: [[0, 'relax']], look: [[0, [0.7, 0]]], tilt: [[0, 3]]};
const patient = {x: [[34, 1265]], facing: [[0, -1]], emotion: [[0, 'guilty'], [36.2, 'warm', 0.5]], far: [[0, 'relax'], [36.0, {reach: [1125, 640]}, 0.5]], near: [[0, 'heart']], look: [[0, [0.6, 0]]], tilt: [[0, 8]]};
export const Excuse = ({t}) => {
  const b = solve('-', leader, bhai, t, G);
  return (
    <AbsoluteFill><View t={t} w={1080} x={[[34.3, 1060], [37.5, 1100]]} y={[[34.3, 500], [37.5, 470]]} zoom={[[34.3, 1.2], [37.5, 1.42]]}><House t={t} mode="memory" open={1} /><Layer><Her pose={her(patient, t)} uid="i2" /><Character cast={leader} pose={b} groundY={G} uid="i1" between={<g transform={`translate(${b.handFar[0] + 4} ${b.handFar[1] + 34})`}><path d="M-38 -34H38L32 40H-32Z" fill="#fff" stroke="#22161a" strokeWidth={4} /><path d="M-7 -20H7V-4H23V10H7V26H-7V10H-23V-4H-7Z" fill="#c8102e" /></g>} /></Layer></View>
      <Tint mode="normal" bg="radial-gradient(ellipse at 50% 45%, transparent 36%, rgba(255,240,210,.94) 82%)" />
      <Flat2D>{/* question mark: is it true? */}<g opacity={smooth(36.4, 36.8, t)} transform={`translate(960 -190) rotate(${Math.sin(t * 5) * 7})`}><circle r={92} fill="#fff" stroke="#22161a" strokeWidth={7} /><text y={50} textAnchor="middle" fontFamily="Tiro Bangla" fontSize={150} fill="#c8102e" stroke="#c8102e" strokeWidth={4}>?</text></g></Flat2D></AbsoluteFill>
  );
};

// 9 ── Too tired to doubt ─────────────────────────────────────────────────────
const tired = {x: [[37, 900]], emotion: [[0, 'broken'], [38.5, 'guilty', 0.6], [39.6, 'casual', 0.7]], near: [[0, 'wipeBrow'], [38.7, 'slump', 0.8]], far: [[0, 'slump']], look: [[0, [0.3, 0.9]], [39.2, [0.7, 0.1]]], tilt: [[0, 13], [39.2, 2, 0.8], [40.2, 9, 0.3], [40.6, 2, 0.4]], lean: [[0, 6], [39, 1, 0.8]]};
export const Tired = ({t}) => (
  <AbsoluteFill><View t={t} x={[[37.5, 940]]} y={[[37.5, 480], [41.2, 420]]} zoom={[[37.5, 1.45], [41.2, 1.95]]}><Room t={t} night /><Layer><Suitcase x={730} y={990} s={0.95} /><Him pose={him(tired, t)} uid="j1" /></Layer></View><Tint bg={NIGHT} /></AbsoluteFill>
);

// 10 ── Noon: the bank message and the hidden folder ──────────────────────────
const lovers1 = {x: [[0, 900]], emotion: [[0, 'warm']], far: [[0, 'relax']], near: [[0, 'relax']], look: [[0, [0.6, 0]]], tilt: [[0, 5]]};
const lovers2 = {x: [[0, 1050]], facing: [[0, -1]], emotion: [[0, 'warm']], far: [[0, 'relax']], near: [[0, 'relax']], look: [[0, [0.6, 0]]], tilt: [[0, 7]]};
export const Folder = ({t}) => {
  const msg = easeBack(clamp((t - 42.8) / 0.4));
  const gallery = smooth(43.7, 44.0, t);
  const open = easeInOut(clamp((t - 45.3) / 0.45));
  const crack = smooth(45.95, 46.5, t);
  const hit = t > 45.95 ? Math.exp(-(t - 45.95) * 6) * Math.sin(t * 90) * 13 : 0;
  return (
    <AbsoluteFill><Blurred><View t={t} x={[[0, 1050]]} y={[[0, 430]]} zoom={[[0, 1.9]]}><Room t={t} day table={null} /></View></Blurred>
      <Flat2D><BigPhone x={960 + hit} y={480} r={wobble(t * 0.8, 6) * 1.2} s={lerp(0.93, 1.02, clamp((t - 41.2) / 5))} bg="#1b2740" crack={crack}>
        <text x={310} y={300} textAnchor="middle" fontSize={150} fill="#fff" opacity={1 - gallery}>দুপুর</text><circle cx={310} cy={470} r={64} fill="#ffcf5a" opacity={1 - gallery} />
        <g opacity={gallery}><rect width={620} height={1160} fill="#eef2f8" /><text x={40} y={92} fontSize={56} fill="#1a2438">গ্যালারি</text>{range(6).map((i) => <g key={i} transform={`translate(${30 + (i % 3) * 190} ${130 + Math.floor(i / 3) * 190})`}><rect width={176} height={176} rx={16} fill={['#a8d3e8', '#f2c79a', '#b7dba6', '#e6b3b9', '#c9bfe6', '#f3e0a2'][i]} /><path d="M0 140L56 74L98 118L128 92L176 146V160Q176 176 160 176H16Q0 176 0 160Z" fill="#fff" opacity={0.55} /></g>)}
          <g transform={`translate(${t > 44.3 && t < 45.3 ? Math.sin(t * 55) * 5 : 0} 0)`}><path d="M40 560H230L262 600H580V1090H40Z" fill="#3a4258" stroke="#1a2030" strokeWidth={6} /><text x={310} y={1060} textAnchor="middle" fontSize={50} fill="#fff">লুকানো ফোল্ডার</text><g opacity={1 - open}><Padlock x={310} y={790} s={2.1} /></g></g>
          {open > 0 && <g transform={`translate(310 ${lerp(820, 610, open)}) scale(${lerp(0.3, 1, open)}) rotate(-3)`}><rect x={-256} y={-300} width={512} height={600} fill="#fff" stroke="#1a2030" strokeWidth={5} /><clipPath id="ph"><rect x={-232} y={-276} width={464} height={480} /></clipPath><g clipPath="url(#ph)"><rect x={-232} y={-276} width={464} height={480} fill="#f2a06a" /><circle cx={120} cy={-150} r={52} fill="#fff0c0" /><g transform="translate(-975 -520) scale(1)"><Character cast={wife} pose={solve('-', wife, lovers2, t, 1160)} groundY={1160} uid="l2" /><Character cast={leader} pose={solve('-', leader, lovers1, t, 1210)} groundY={1210} uid="l1" /></g></g></g>}
        </g>
        {msg > 0 && <g transform={`translate(0 ${lerp(-190, 0, msg)})`} opacity={1 - smooth(45.2, 45.5, t)}><rect x={18} y={20} width={584} height={164} rx={28} fill="#fff" stroke="#c8102e" strokeWidth={5} /><circle cx={92} cy={102} r={44} fill="#1f7a5c" /><text x={92} y={121} textAnchor="middle" fontSize={54} fill="#fff">৳</text><text x={158} y={84} fontSize={38} fill="#1a2438">ব্যাংক মেসেজ</text><text x={158} y={138} fontSize={33} fill="#c8102e">কিস্তি কেটে নেওয়া হয়েছে</text></g>}
      </BigPhone></Flat2D></AbsoluteFill>
  );
};

// 11 ── One: the flat ─────────────────────────────────────────────────────────
const owner = {x: [[46, 720]], emotion: [[0, 'casual'], [49.6, 'warm', 0.4]], near: [[0, 'relax'], [49.3, 'crossed', 0.5]], far: [[0, 'relax'], [48.6, 'showPhone', 0.5]], look: [[0, [0.6, -0.5]], [50, [0.5, 0]]], tilt: [[0, -6], [50, 4]]};
export const FlatShot = ({t}) => {
  const p = her(owner, t);
  return (
    <AbsoluteFill><View t={t} w={1080} x={[[47, 960], [51.4, 950]]} y={[[47, 420], [49.6, 340], [51.4, 330]]} zoom={[[47, 1.0], [51.4, 1.08]]}><City t={t}><Flat x={1100} y={880} floors={clamp((t - 47.5) / 2) * 7.5} s={1.0} sign={easeBack(clamp((t - 49.0) / 0.4))} /><Her pose={p} uid="n1" between={t > 48.7 && <g transform={`translate(${p.handFar[0] + 8} ${p.handFar[1] - 8}) rotate(20)`}><circle r={17} fill="none" stroke="#e0b04e" strokeWidth={8} /><path d="M0 17V66M0 48H18M0 62H18" stroke="#e0b04e" strokeWidth={8} /></g>} /></City></View>
      <Flat2D><MoneyStream t={t} from={47.8} to={51} a={[440, 200]} b={[1090, 420]} lift={230} /><Badge x={540} y={-270} n="১" t={t} at={47.1} /></Flat2D></AbsoluteFill>
  );
};

// 12 ── Two: not a brother ────────────────────────────────────────────────────
const reveal = {x: [[51, 900]], emotion: [[0, 'neutral'], [53.2, 'casual', 0.5]], near: [[0, 'pocket']], far: [[0, 'relax'], [53.3, 'hold', 0.5]], look: [[0, [0.4, 0]]], tilt: [[0, 6], [53, -3, 0.6]]};
export const Reveal = ({t}) => {
  const lit = smooth(52.9, 53.5, t);
  return (
    <AbsoluteFill><View t={t} x={[[51.3, 940], [54.6, 925]]} y={[[51.3, 500], [54.6, 395]]} zoom={[[51.3, 1.2], [54.6, 1.95]]}><House t={t} mode="night" /><Layer><Glow id="rv" x={960} y={380} r={520} color="#ffd38a" opacity={0.75 * lit} /><g style={{filter: `brightness(${lerp(0.06, 0.95, lit)})`}}><Character cast={leader} pose={solve('-', leader, reveal, t, G)} groundY={G} uid="o1" /></g></Layer></View>
      <Tint bg="#c8d0f0" /><Flat2D><Badge x={540} y={-270} n="২" t={t} at={51.45} /></Flat2D></AbsoluteFill>
  );
};

// 13 ── His influence, and her visits ─────────────────────────────────────────
const boss = {x: [[54, 700]], emotion: [[0, 'casual'], [57.8, 'warm', 0.5]], near: [[0, 'pocket']], far: [[0, 'relax'], [55.2, 'accuse', 0.5], [56.4, 'relax', 0.5]], look: [[0, [0.7, 0]]], tilt: [[0, -5], [57.8, 3]]};
const visit = {x: [[56.6, 1330], [58.5, 1040], [59, 1025]], facing: [[0, -1]], emotion: [[0, 'warm']], near: [[0, 'relax']], far: [[0, 'relax'], [58.6, 'heart', 0.5]], look: [[0, [0.7, 0]]], tilt: [[0, 5]]};
export const Influence = ({t}) => (
  <AbsoluteFill><View t={t} w={1160} x={[[54.6, 780], [56.8, 880], [59.4, 890]]} y={[[54.6, 500], [59.4, 500]]} zoom={[[54.6, 1.25], [56.8, 1.1], [59.4, 1.3]]}><House t={t} open={t > 56.2 ? 1 : 0} /><Layer><Car x={620} y={925} s={0.95} t={0} />{t > 56.6 && <Her pose={her(visit, t)} uid="q2" />}<Character cast={leader} pose={solve('-', leader, boss, t, G)} groundY={G} uid="q1" /></Layer></View><Tint mode="soft-light" bg="linear-gradient(170deg, rgba(120,60,150,.35), rgba(255,150,70,.45))" /></AbsoluteFill>
);

// 14 ── Three: his parents, kept away ─────────────────────────────────────────
const baba = {x: [[60.0, 1010], [62.9, 610], [64.0, 560]], facing: [[0, -1], [64.3, 1]], emotion: [[0, 'hurt']], near: [[0, 'bag']], far: [[0, 'relax'], [64.6, 'plead', 0.6]], look: [[0, [0.3, 0.7]], [64.4, [0.8, 0]]], tilt: [[0, 9], [64.4, 2]], lean: [[0, 5]]};
const ma = {x: [[60.0, 1130], [63.0, 760], [64.0, 725]], facing: [[0, -1], [64.1, 1]], emotion: [[0, 'crying']], near: [[0, 'relax'], [61, 'wipeTear', 0.6]], far: [[0, 'relax']], look: [[0, [0.4, 0.6]], [64.2, [0.8, 0]]], tilt: [[0, 10], [64.2, 5]], lean: [[0, 6]]};
const guard = {x: [[59, 1330]], facing: [[0, -1]], emotion: [[0, 'bitter']], near: [[0, 'relax']], far: [[0, 'stop'], [61.3, 'crossed', 0.6]], look: [[0, [0.8, 0]]], tilt: [[0, -5]]};
export const Parents = ({t}) => {
  const shut = smooth(62.9, 63.5, t);
  return (
    <AbsoluteFill><View t={t} w={1240} x={[[59.4, 1100], [62.6, 960], [64.2, 990], [66, 1000]]} y={[[59.4, 510], [66, 520]]} zoom={[[59.4, 1.25], [62.6, 1.1], [66, 1.12]]}><House t={t} open={1 - shut} /><Layer>{t < 63.0 && <Her pose={her(guard, t)} uid="r3" />}<Padlock x={1395} y={650} s={1.7 * easeBack(clamp((t - 63.55) / 0.35))} /><Character cast={mother} pose={solve('-', mother, ma, t, G)} groundY={G} uid="r2" /><Character cast={father} pose={solve('-', father, baba, t, G)} groundY={G} uid="r1" /></Layer></View>
      <Tint bg="linear-gradient(180deg, #b9b4dd, #e6c9c4)" /><Flat2D><Badge x={540} y={-270} n="৩" t={t} at={59.5} /></Flat2D></AbsoluteFill>
  );
};

// 15 ── The lesson: a cracked picture ─────────────────────────────────────────
const pic1 = {x: [[0, 900]], emotion: [[0, 'warm']], far: [[0, 'relax']], near: [[0, 'relax']], look: [[0, [0.6, 0]]], tilt: [[0, 5]]};
const pic2 = {x: [[0, 1040]], facing: [[0, -1]], emotion: [[0, 'warm']], far: [[0, 'relax']], near: [[0, 'relax']], look: [[0, [0.6, 0]]], tilt: [[0, 6]]};
export const Picture = ({t}) => {
  const c = smooth(67.35, 67.75, t);
  const j = t > 67.35 ? Math.exp(-(t - 67.35) * 6) * Math.sin(t * 90) * 12 : 0;
  return (
    <Flat2D><Gradient id="pc" stops={[[0, '#0c0a18'], [0.6, '#2a1530'], [1, '#160a16']]} /><path d="M-200 -900H2200V2000H-200Z" fill="url(#pc)" /><Glow id="pcg" x={960} y={420} r={760} color="#ffcf85" opacity={0.4} />
      <g transform={`translate(${960 + j} 430) rotate(${lerp(-1, 5, c)}) scale(${lerp(0.96, 1.06, clamp((t - 66) / 3))})`}><path d="M-370 -450H370V450H-370Z" fill="#a8763c" stroke="#2a1408" strokeWidth={8} /><path d="M-330 -410H330V410H-330Z" fill="#d8a85a" /><clipPath id="pcc"><path d="M-300 -380H300V380H-300Z" /></clipPath>
        <g clipPath="url(#pcc)"><path d="M-300 -380H300V380H-300Z" fill="#8cbfae" /><g transform="translate(-1358 -640) scale(1.4)"><Character cast={wife} pose={solve('-', wife, pic2, t, 1040)} groundY={1040} uid="s2" /><Character cast={ibrahim} pose={solve('-', ibrahim, pic1, t, 1050)} groundY={1050} uid="s1" /></g><path d="M-300 -380H-60L-300 120Z" fill="#fff" opacity={0.18} />
          {c > 0 && <path pathLength={1} strokeDasharray={`${c} 1`} d="M20 -380L-24 -230L30 -120L-30 0L26 130L-20 250L14 380M30 -120L160 -190L300 -170M-30 0L-170 60L-300 30M26 130L170 220L300 210" stroke="#fff" strokeWidth={9} fill="none" strokeLinejoin="round" />}</g></g>
      {c > 0 && range(18).map((i) => { const r = rng(i + 4); const u = clamp((t - 67.4) / 1.5); return <path key={i} transform={`translate(${960 + (r() - 0.5) * 300 + (r() - 0.5) * 700 * u} ${430 - 200 * u * r() + 900 * u * u}) rotate(${u * 400 * (r() - 0.5)})`} d="M-14 -10L16 -4L2 18Z" fill="#dff0ff" opacity={1 - u} />; })}</Flat2D>
  );
};

// 16 ── Selling a family's honour ─────────────────────────────────────────────
const seller = {x: [[68, 1250]], facing: [[0, -1]], emotion: [[0, 'casual'], [71.6, 'bitter', 0.5]], near: [[0, 'relax']], far: [[0, {reach: [1165, 560]}], [70.4, 'relax', 0.4], [70.9, {reach: [1165, 560]}, 0.4], [71.9, 'crossed', 0.5]], look: [[0, [0.7, 0.2]]], tilt: [[0, 6]]};
export const ScalesShot = ({t}) => (
  <View t={t} w={1080} x={[[69, 885], [73.4, 890]]} y={[[69, 520], [73.4, 490]]} zoom={[[69, 1.08], [73.4, 1.13]]}><Void top="#0b0b1a" mid="#2b1a34" low="#5a2a2e"><Layer><Glow id="scg" x={860} y={480} r={640} color="#ffcf85" opacity={0.4} /><Her pose={her(seller, t)} uid="t2" /><Scales x={820} y={372} tilt={lerp(-0.75, 1, smooth(70.3, 72.3, t)) + wobble(t * 3, 2) * 0.05} notes={(t - 69.4) * 2.7} /></Layer></Void></View>
);

// 17 ── Carrying it alone ─────────────────────────────────────────────────────
const alone = {x: [[72.8, 780, 60], [76.8, 1020, 50]], emotion: [[0, 'broken'], [74.2, 'hurt', 0.5]], near: [[0, 'carry']], far: [[0, 'carry']], look: [[0, [0.5, 0.6]]], tilt: [[0, 10]], lean: [[0, 9]]};
const leaving = {x: [[72.8, 620, -100], [76.8, 180, -120]], facing: [[0, -1]], emotion: [[0, 'casual']], near: [[0, 'relax']], far: [[0, 'relax']], look: [[0, [0.7, 0]]], tilt: [[0, -3]]};
export const Alone = ({t}) => {
  const p = him(alone, t);
  const [cx, cy] = [(p.handNear[0] + p.handFar[0]) / 2 + 6, (p.handNear[1] + p.handFar[1]) / 2 + 22];
  return (
    <AbsoluteFill><View t={t} w={1080} x={[[73.2, 840], [76.6, 850]]} y={[[73.2, 500]]} zoom={[[73.2, 1.12], [76.6, 1.22]]}><Farm t={t} mode="dusk" /><Layer><g opacity={1 - smooth(75, 76.4, t) * 0.75}><Her pose={her(leaving, t)} uid="u2" /></g><Him pose={p} uid="u1" between={[0, 1, 2].map((i) => <Crate key={i} x={cx + i * 3} y={cy - i * 62} s={1.1} />)} /></Layer></View><Tint mode="soft-light" bg="linear-gradient(170deg, rgba(120,60,150,.35), rgba(255,150,70,.45))" /></AbsoluteFill>
  );
};

// 18–20 ── Packing the proof; caught; her anger ───────────────────────────────
const DROPS = [76.9, 77.55, 78.2, 78.85, 79.5];
const packHim = {
  x: [[76, 560]], emotion: [[0, 'neutral'], [80.6, 'suspicious', 0.4], [85.9, 'hurt', 0.5]],
  near: [[0, 'relax']], far: [[0, {reach: [640, 560]}], ...DROPS.flatMap((d) => [[d, {reach: [745, 600]}, 0.28], [d + 0.33, {reach: [655, 540]}, 0.28]]), [80.2, 'relax', 0.5]],
  look: [[0, [0.6, 0.7]], [80.7, [0.8, 0], 0.3]], tilt: [[0, 9], [80.7, -2, 0.3]], lean: [[0, 7], [80.5, 0, 0.4]],
};
const angerHer = {
  x: [[79.6, 1420], [81.0, 1210], [81.4, 1190]], facing: [[0, -1]],
  emotion: [[0, 'casual'], [81.2, 'shocked', 0.2], [82.7, 'angry', 0.35], [86.05, 'angry'], [87.3, 'bitter', 0.4]],
  far: [[0, 'relax'], [81.2, 'stop', 0.25], [82.8, 'accuse', 0.35], [84.5, 'explain', 0.3], [85.3, 'accuse', 0.3], [86.1, 'shrug', 0.3]], near: [[0, 'relax'], [81.2, 'heart', 0.25], [82.8, 'relax', 0.4], [86.1, 'shrug', 0.35]],
  look: [[0, [0.7, 0]], [81.2, [0.7, 0.5]], [82.8, [0.8, 0]]], tilt: [[0, 3], [81.2, -7, 0.2], [82.8, 5, 0.3], [84.5, -4, 0.3], [85.4, 5, 0.3], [86.2, -6, 0.3]], lean: [[0, 0], [81.2, -5, 0.2], [82.8, 6, 0.3], [86.1, 2, 0.4]],
};
const cuts = (list) => { const o = {x: [], y: [], zoom: []}; list.forEach(([a, b, p, q]) => ['x', 'y', 'zoom'].forEach((k, i) => o[k].push([a, p[i]], [b - 0.001, q[i]]))); return o; };
const fightCam = cuts([[76.3, 80.1, [690, 500, 1.4], [700, 480, 1.65]], [80.1, 81.15, [880, 510, 1.08], [880, 510, 1.1]], [81.15, 82.75, [1170, 420, 1.8], [1170, 400, 2.05]], [82.75, 84.45, [880, 505, 1.1], [880, 500, 1.15]], [84.45, 86.05, [1130, 410, 1.8], [1125, 405, 1.95]], [86.05, 87.9, [1160, 400, 1.75], [1160, 395, 1.95]]]);
export const Fight = ({t}) => {
  const n = DROPS.filter((d) => t > d + 0.14).length;
  const p = him(packHim, t);
  const next = DROPS.find((d) => t < d + 0.14);
  const table = <g>{range(Math.max(0, 4 - n)).map((i) => <Paper key={i} x={862 + i * 5} y={694 - i * 7} r={84 + i * 5} s={0.5} kind={i % 3} />)}<Bag x={745} y={700} s={0.66} puff={DROPS.some((d) => t > d + 0.14 && t < d + 0.3) ? 1 : 0} /></g>;
  return (
    <AbsoluteFill><View t={t} {...fightCam} shake={0.8}><Room t={t} day table={table} /><Layer>{t > 79.7 && <Her pose={her(angerHer, t)} uid="w2" />}<Him pose={p} uid="w1" between={t < 80 && next && <Paper x={p.handFar[0] + 12} y={p.handFar[1] + 4} r={-14} s={0.8} kind={n % 3} />} />{range(n).map((i) => { const u = (t - DROPS[i] - 0.14) / 0.22; return u < 1 && <Paper key={i} x={757} y={lerp(604, 640, u)} r={-14} s={0.8 * (1 - u * 0.4)} kind={i % 3} />; })}</Layer></View><Tint mode="soft-light" bg="rgba(255,215,140,.28)" /></AbsoluteFill>
  );
};

// 21 ── No more hurt in his eyes ──────────────────────────────────────────────
const eyes = {x: [[87, 900]], emotion: [[0, 'hurt'], [88.9, 'broken', 0.35], [89.7, 'neutral', 0.4], [90.4, 'suspicious', 0.8]], near: [[0, 'relax']], far: [[0, 'relax']], look: [[0, [0.6, 0.3]], [89.7, [0.5, -0.05], 0.3]], tilt: [[0, 8], [89.7, -1, 0.7]]};
export const Eyes = ({t}) => {
  const cold = smooth(89.2, 90.6, t);
  return <AbsoluteFill><View t={t} x={[[87.8, 915], [91.6, 918]]} y={[[87.8, 390], [91.6, 345]]} zoom={[[87.8, 2.1], [91.6, 3.7]]}><Room t={t} day={cold < 0.5} night={cold >= 0.5} table={null} /><Layer><Him pose={him(eyes, t)} uid="x1" /></Layer></View><Tint bg={`rgba(95,125,200,${0.62 * cold})`} /><Tint mode="normal" bg={`radial-gradient(ellipse at 50% 42%, transparent 40%, rgba(4,8,26,${0.75 * cold}) 100%)`} /></AbsoluteFill>;
};

// 22 ── One phone call ────────────────────────────────────────────────────────
const callAct = {x: [[91, 780, 90], [92.9, 940], [93.3, 955]], emotion: [[0, 'neutral'], [93.2, 'suspicious', 0.5]], near: [[0, 'relax'], [93.35, {reach: [932, 318]}, 0.55]], far: [[0, 'hold'], [93.3, 'pocket', 0.5]], look: [[0, [0.6, 0.4]], [93.3, [0.7, 0]]], tilt: [[0, 5], [93.3, -4, 0.5]]};
export const CallShot = ({t}) => {
  const p = him(callAct, t);
  const near = t > 93.35;
  return <AbsoluteFill><View t={t} x={[[91.5, 880], [93.4, 970], [95, 975]]} y={[[91.5, 500], [95, 400]]} zoom={[[91.5, 1.2], [93.4, 1.6], [95, 2.0]]}><House t={t} mode="night" /><Layer><Him pose={p} uid="y1" between={near ? <g transform={`translate(${p.handNear[0] + 6} ${p.handNear[1] - 4}) rotate(12)`}><rect x={-22} y={-52} width={44} height={92} rx={8} fill="#10121b" stroke="#454b60" strokeWidth={3} /></g> : <Phone arm={p.armFar} pose={p} at={p.handFar} />} />{near && range(3).map((i) => { const u = ((t - 93.9) * 0.9 + i / 3) % 1; return t > 93.9 && <path key={i} d={`M${880 - u * 90} ${300 - 40 - u * 60}A${60 + u * 90} ${60 + u * 90} 0 0 0 ${880 - u * 90} ${340 + u * 60}`} stroke="#7fd4ff" strokeWidth={7} fill="none" opacity={(1 - u) * 0.9} strokeLinecap="round" />; })}</Layer></View><Tint bg="#a9b8ee" /></AbsoluteFill>;
};

// 23 ── The village stirs ─────────────────────────────────────────────────────
export const Stir = ({t}) => {
  const j = Math.exp(-Math.max(0, t - 96.2) * 1.4) * (t > 96.2 ? 1 : 0);
  return <View t={t} w={1240} x={[[95, 960]]} y={[[95, 440], [98.4, 420]]} zoom={[[95, 1.02], [98.4, 1.16]]} rot={Math.sin(t * 52) * 0.8 * j}><Village t={t} ring={t - 95.2} /></View>;
};

// 24 ── Who did he call? ──────────────────────────────────────────────────────
export const Who = ({t}) => (
  <AbsoluteFill><Blurred dim={0.4}><View t={t} x={[[0, 970]]} y={[[0, 420]]} zoom={[[0, 1.6]]}><House t={t} mode="night" /></View></Blurred>
    <Flat2D><BigPhone y={480} s={lerp(0.96, 1.06, clamp((t - 98.4) / 1.8))} r={Math.sin(t * 40) * 0.5} bg="#101a30">
      <text x={310} y={170} textAnchor="middle" fontSize={50} fill="#a9bbdc">কল যাচ্ছে{'.'.repeat(1 + (Math.floor(t * 4) % 3))}</text>{range(3).map((i) => { const u = (t * 0.8 + i / 3) % 1; return <circle key={i} cx={310} cy={480} r={150 + u * 170} fill="none" stroke="#7fd4ff" strokeWidth={6} opacity={(1 - u) * 0.7} />; })}
      <circle cx={310} cy={480} r={156} fill="#26365e" stroke="#7fd4ff" strokeWidth={6} /><path d="M310 380a56 56 0 1 1 -1 0zM206 590C216 510 262 500 310 500S404 510 414 590Z" fill="#0a1020" /><text x={310} y={552} textAnchor="middle" fontFamily="Tiro Bangla" fontSize={210} fill="#ffd23f" stroke="#ffd23f" strokeWidth={5}>?</text>
      <text x={310} y={770} textAnchor="middle" fontSize={64} fill="#fff">অচেনা নাম</text><circle cx={310} cy={980} r={70} fill="#c8102e" /><path d="M262 992Q310 952 358 992L346 1012L326 998V984Q310 978 294 984V998L274 1012Z" fill="#fff" />
    </BigPhone></Flat2D></AbsoluteFill>
);

// 25 ── He arrives ────────────────────────────────────────────────────────────
const comer = {x: [[100, 880, 130], [102.4, 1180, 60]], emotion: [[0, 'neutral']], near: [[0, 'relax']], far: [[0, 'relax']], look: [[0, [0.6, 0]]], tilt: [[0, 2]]};
export const Arrival = ({t}) => (
  <AbsoluteFill><View t={t} w={1240} x={[[100.2, 960], [102.3, 1080]]} y={[[100.2, 510]]} zoom={[[100.2, 1.05], [102.3, 1.25]]}><House t={t} mode="night" /><Layer><Car x={lerp(330, 600, easeInOut(clamp((t - 100) / 0.7)))} y={930} s={0.95} t={t < 100.7 ? t : 100.7} lights={1} /><g style={{filter: 'brightness(.05)'}}><Character cast={{...father, body: {...father.body, shoulder: 58}, scale: 1.05}} pose={solve('-', {...father, body: {...father.body, shoulder: 58}, scale: 1.05}, comer, t, G)} groundY={G} uid="z1" /></g></Layer></View><Tint bg="#c8d0f0" /></AbsoluteFill>
);

// 26 ── The proof on the table; the ground under her ──────────────────────────
const proofHim = {x: [[102, 520]], emotion: [[0, 'suspicious']], near: [[0, 'relax']], far: [[0, 'hold'], [103.0, {reach: [748, 660]}, 0.3], [104.4, 'accuse', 0.5], [106, 'relax', 0.5]], look: [[0, [0.8, 0]], [102.9, [0.7, 0.6]], [104.2, [0.8, 0]]], tilt: [[0, -3], [103, 6, 0.3], [104.3, -4]], lean: [[0, 0], [103.0, 12, 0.3], [104.3, 2, 0.4]]};
const proofHer = {x: [[102, 1190]], facing: [[0, -1]], emotion: [[0, 'casual'], [104.25, 'shocked', 0.2], [105.4, 'pleading', 0.5], [106.0, 'shocked', 0.2]], near: [[0, 'crossed'], [104.25, 'heart', 0.25], [105.7, 'call', 0.4]], far: [[0, 'relax'], [104.25, 'stop', 0.25], [105.7, 'call', 0.4]], look: [[0, [0.7, 0]], [104.2, [0.6, 0.7], 0.2], [105.6, [0.2, 1], 0.2]], tilt: [[0, -4], [104.25, 6, 0.25], [105.7, 11, 0.3]], squat: [[0, 0], [105.7, 46, 0.4]]};
export const Proof = ({t}) => {
  const landed = t > 103.2;
  const c = smooth(105.35, 106.3, t);
  const drop = Math.max(0, t - 106.35);
  const p = him(proofHim, t);
  const table = landed && <g transform={`translate(0 ${-14 * Math.exp(-(t - 103.2) * 9)})`}>{[[690, 2, -72], [742, 1, 80], [800, 0, -84], [858, 2, 74]].map(([x, k, r], i) => <Paper key={x} x={x} y={692 - (i % 2) * 6} r={r} s={0.62} kind={k} />)}<Glow id="pf" x={770} y={680} r={190} color="#fff3c4" opacity={0.7} /></g>;
  const j = t > 103.2 ? Math.exp(-(t - 103.2) * 7) * 0.7 : 0;
  return (
    <AbsoluteFill><View t={t} w={1120} rot={Math.sin(t * 70) * (j + (t > 105.4 && t < 106.6 ? 0.35 : 0))} {...cuts([[102, 103.0, [860, 510, 1.06], [860, 515, 1.1]], [103.0, 104.3, [690, 600, 1.75], [695, 605, 1.85]], [104.3, 105.35, [1130, 430, 1.7], [1130, 420, 1.85]], [105.35, 107.4, [890, 600, 1.05], [910, 610, 1.1]]])}><Room t={t} night table={table} /><Layer>
      {c > 0 && <g transform={`translate(1190 ${G}) scale(${c})`}><path d="M-330 0L-210 -22L-90 -6L0 -32L110 -10L230 -26L340 4L220 30L80 26L-40 56L-170 28Z" fill="#05020a" stroke="#ff5a3c" strokeWidth={6} strokeLinejoin="round" /><Glow id="pr" x={0} y={10} r={420} ry={110} color="#ff4a2a" opacity={0.7} /></g>}
      <clipPath id="kc"><path d="M-900 -1900H2900V1012H-900Z" /></clipPath><g clipPath={drop ? 'url(#kc)' : undefined}><g transform={`translate(0 ${drop * drop * 640})`}><Her pose={her(proofHer, t)} uid="k2" light={c ? 0 : 0.3} /></g></g>
      <Him pose={p} uid="k1" between={!landed && [0, 1, 2].map((i) => <Paper key={i} x={p.handFar[0] + 14 + i * 9} y={p.handFar[1] + 2 - i * 6} r={-20 + i * 16} s={0.8} kind={i} />)} /></Layer></View><Tint bg="linear-gradient(180deg, #a9b2dc, #d8c4c4)" /></AbsoluteFill>
  );
};

// 27 ── End card ──────────────────────────────────────────────────────────────
export const Cta = ({t}) => {
  const k = easeBack(clamp((t - 107.35) / 0.45));
  const typed = t > 109.25;
  const sent = easeBack(clamp((t - 109.95) / 0.35));
  return (
    <AbsoluteFill><Blurred px={9} dim={0.4}><Arrival t={102} /></Blurred>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', gap: 50, paddingBottom: 260, transform: `scale(${k})`}}>
        <div style={{fontFamily: 'Tiro Bangla', fontSize: 176, lineHeight: 1.25, color: '#fff', WebkitTextStroke: '4px #fff', textShadow: '0 6px 34px rgba(0,0,0,.75)', whiteSpace: 'nowrap'}}>শেষ পর্ব চান?</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 28, width: 960, height: 150, borderRadius: 80, background: '#fff', padding: '0 24px 0 32px', boxSizing: 'border-box', fontFamily: 'Hind Siliguri', fontWeight: 600, fontSize: 62, color: typed ? '#14161f' : '#8d93a3', boxShadow: '0 14px 0 rgba(0,0,0,.45)'}}>
          <div style={{width: 94, height: 94, borderRadius: 99, background: 'linear-gradient(140deg,#5f7050,#a3242f)', flex: 'none'}} /><div style={{flex: 1}}>{typed ? <span style={{fontSize: 92}}>৩</span> : 'কমেন্ট লিখুন…'}{Math.floor(t * 3) % 2 === 0 && <span style={{color: '#c8102e'}}>|</span>}</div>
          <div style={{width: 112, height: 112, borderRadius: 99, background: typed ? '#c8102e' : '#c9cdd8', display: 'grid', placeItems: 'center', transform: `scale(${1 + 0.18 * Math.sin(sent * Math.PI)})`}}><svg width={62} height={62} viewBox="0 0 24 24"><path d="M2 21L23 12L2 3V10L17 12L2 14Z" fill="#fff" /></svg></div>
        </div>
      </AbsoluteFill></AbsoluteFill>
  );
};

/** Everything scripts/check.mjs verifies: [name, cast id, act, from, to]. */
export const ACTS = [['doubt', 'ibrahim', doubt, 0, 4], ['morning', 'ibrahim', morning, 3.8, 7.5], ['behind', 'ibrahim', maskHim, 13.1, 18.1], ['behind', 'wife', maskHer, 13.1, 18.1], ['sweat', 'ibrahim', sweat, 18, 23.2], ['curtains', 'ibrahim', watch, 23.2, 30], ['drama', 'wife', cry, 30, 34.4], ['excuse', 'leader', bhai, 34.3, 37.5], ['excuse', 'wife', patient, 34.3, 37.5], ['tired', 'ibrahim', tired, 37.4, 41.2], ['flat', 'wife', owner, 46.9, 51.4], ['reveal', 'leader', reveal, 51.3, 54.6], ['influence', 'leader', boss, 54.5, 59.4], ['influence', 'wife', visit, 56.7, 59.4], ['parents', 'father', baba, 59.4, 66], ['parents', 'mother', ma, 59.4, 66], ['parents', 'wife', guard, 59.4, 63], ['scales', 'wife', seller, 68.9, 73.3], ['alone', 'ibrahim', alone, 73.2, 76.5], ['alone', 'wife', leaving, 73.2, 76.5], ['fight', 'ibrahim', packHim, 76.4, 87.8], ['fight', 'wife', angerHer, 79.8, 87.8], ['call', 'ibrahim', callAct, 91.5, 95], ['arrival', 'father', comer, 100.2, 102.2], ['proof', 'ibrahim', proofHim, 102, 107.2], ['proof', 'wife', proofHer, 102, 107.2]];
export const STEPS = [[morning, 3.9, 7], [sweat, 18.1, 21], [bhai, 34.4, 36], [visit, 56.8, 59], [baba, 60, 64], [alone, 73.3, 76.4], [angerHer, 79.8, 81.4], [callAct, 91.5, 93.3], [comer, 100.3, 102.1]].flatMap(([a, from, to]) => footContacts(a.x, 1.02).filter((c) => c.t > from && c.t < to));
