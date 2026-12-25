// Insert shot: the messages on his phone. Built in HTML so Bengali text wraps like a real chat.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ApartmentBack} from '../backgrounds/Apartment.jsx';
import {CAST} from '../characters/cast.js';
import {Camera} from '../engine/Camera.jsx';
import {clamp, easeBack, lerp, smooth, wobble} from '../engine/math.js';

const CONTACT = 'তানিয়া';
export const MESSAGES = [
  {at: 0, text: 'কাল আবার দেখা হবে তো?'},
  {at: 11.05, text: 'তোমাকে খুব মিস করছি', heart: true},
  {at: 11.75, text: 'তোমার বউ কিছু জানে না তো?'},
];
const Heart = () => <svg width={44} height={40} viewBox="-22 -20 44 40" style={{marginLeft: 12, verticalAlign: -6}}><path d="M0 17C-28 -3 -17 -20 -7 -17Q-2 -16 0 -9Q2 -16 7 -17C17 -20 28 -3 0 17Z" fill="#e0344f" /></svg>;

const Finger = ({d, c}) => <g><path d={d} stroke={c.ink} strokeWidth={82} strokeLinecap="round" fill="none" /><path d={d} stroke={c.skin} strokeWidth={72} strokeLinecap="round" fill="none" /></g>;

export const PhoneInsert = ({t}) => {
  const c = CAST.nila;
  const u = t - 10.3;
  const buzz = MESSAGES.reduce((m, q) => m + (q.at && t > q.at && t < q.at + 0.35 ? Math.sin(t * 150) * 5 * (1 - (t - q.at) / 0.35) : 0), 0);
  return (
    <AbsoluteFill style={{background: '#10131f'}}>
      <AbsoluteFill style={{filter: 'blur(14px) brightness(.55)'}}><Camera cam={{x: 820 + u * 14, y: 470, zoom: 1.7, rot: 0}}><ApartmentBack t={t} /></Camera></AbsoluteFill>
      <AbsoluteFill style={{transform: `translate(${buzz + wobble(t * 1.5, 2) * 7}px, ${wobble(t * 1.2, 5) * 7}px) rotate(${-5 + wobble(t, 3) * 0.8}deg) scale(${lerp(0.98, 1.12, clamp(u / 2.6))})`}}>
        <svg viewBox="0 0 1920 1080" style={{position: 'absolute', overflow: 'visible'}}>
          {/* Palm behind the phone */}
          <path d="M620 1500C600 1150 560 960 640 760C700 640 1180 640 1290 760C1400 900 1360 1150 1330 1500Z" fill={c.skinDark} stroke={c.ink} strokeWidth={9} />
          <radialGradient id="p-glow"><stop offset="0.4" stopColor="#bcd6ff" stopOpacity={0.4} /><stop offset="1" stopColor="#bcd6ff" stopOpacity={0} /></radialGradient><ellipse cx={960} cy={530} rx={840} ry={760} fill="url(#p-glow)" />
          <rect x={640} y={40} width={640} height={1180} rx={74} fill="#0b0d14" stroke="#596079" strokeWidth={7} />
        </svg>
        <div style={{position: 'absolute', left: 664, top: 64, width: 592, height: 1130, borderRadius: 54, overflow: 'hidden', background: 'linear-gradient(#eef2fa,#dbe3f3)', fontFamily: 'Hind Siliguri', fontWeight: 600}}>
          <div style={{height: 142, background: '#33466e', display: 'flex', alignItems: 'center', gap: 22, padding: '14px 30px 0', color: '#fff', fontSize: 50}}>
            <div style={{width: 82, height: 82, borderRadius: 99, background: '#c65f7c', display: 'grid', placeItems: 'center', fontSize: 46, lineHeight: 1}}>তা</div>{CONTACT}
          </div>
          <div style={{padding: '34px 26px', display: 'flex', flexDirection: 'column', gap: 24, alignItems: 'flex-start'}}>
            {MESSAGES.map((m) => {
              const k = m.at ? clamp((t - m.at) / 0.35) : 1;
              return k > 0 ? <div key={m.text} style={{background: '#fff', color: '#20253a', fontSize: 43, lineHeight: 1.4, padding: '18px 26px', borderRadius: '34px 34px 34px 8px', boxShadow: '0 5px 14px rgba(30,40,80,.18)', maxWidth: 540, transform: `scale(${easeBack(k)})`, transformOrigin: '0 100%', opacity: smooth(0, 0.4, k)}}>{m.text}{m.heart && <Heart />}</div> : null;
            })}
          </div>
        </div>
        <svg viewBox="0 0 1920 1080" style={{position: 'absolute', overflow: 'visible'}}>
          <path d="M740 70H900L700 700L668 700V120Z" fill="#fff" opacity={0.05} />
          {[660, 772, 880].map((y, i) => <Finger key={y} c={c} d={`M${1372 - i * 8} ${y + 46}Q${1330} ${y + 4} ${1268 + i * 5} ${y}`} />)}
          <Finger c={c} d={`M560 1130Q560 960 ${642 + wobble(t * 2, 8) * 4} 850`} />
          <path d={`M${628 + wobble(t * 2, 8) * 4} 868q-4 -44 32 -54q22 26 -2 62z`} fill={c.lip} stroke={c.ink} strokeWidth={4} />
          {[660, 772, 880].map((y, i) => <path key={y} d={`M${1262 + i * 5} ${y - 22}q-34 4 -34 24q4 20 36 18z`} fill={c.lip} stroke={c.ink} strokeWidth={4} />)}
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
