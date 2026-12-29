import React from 'react';
import {AbsoluteFill} from 'remotion';
import {clamp, easeBack, easeInOut} from './math.js';

const MAX = 30; // letters on screen at once

/** Splits caption lines into short phrases that fit one bold line, preferring to break at punctuation. */
export const phrases = (lines, max = MAX) => lines.flatMap((line) => {
  const groups = [[]];
  let n = 0;
  const total = line.text.length;
  const target = total / Math.ceil(total / max);
  line.words.forEach(([text, t], i) => {
    const pause = i > 0 && /[,;।!?—]$/.test(line.words[i - 1][0]) && n > 9;
    if (groups.at(-1).length && (n + text.length > max || n >= target || pause)) { groups.push([]); n = 0; }
    groups.at(-1).push({text, t});
    n += text.length + 1;
  });
  // Never leave a single short word alone on screen.
  for (let g = groups.length - 1; g > 0; g--) {
    if (groups[g].length === 1 && groups[g][0].text.length < 8) { groups[g - 1].push(...groups[g]); groups.splice(g, 1); }
  }
  return groups.map((words, g) => ({words, start: words[0].t, end: groups[g + 1]?.[0].t ?? line.end}));
});

/**
 * Bold karaoke captions: the spoken word sits on a coloured tag and pops,
 * and `accent` words stay coloured for emphasis.
 */
export const Captions = ({items, t, accent = /$^/, bottom = 64, size = 98}) => {
  const p = items.find((q) => t >= q.start - 0.04 && t < q.end);
  if (!p) return null;
  const now = p.words.findLastIndex((w) => t >= w.t - 0.04);
  const enter = clamp((t - p.start + 0.04) / 0.2);
  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: bottom}}>
      <div style={{display: 'flex', alignItems: 'center', whiteSpace: 'nowrap', fontFamily: 'Baloo Da 2', fontWeight: 800, fontSize: size, lineHeight: 1.32, transform: `translateY(${(1 - easeBack(enter)) * 26}px) scale(${0.9 + 0.1 * easeBack(enter)})`, opacity: clamp(enter * 2)}}>
        {p.words.map((w, i) => {
          const pop = i === now ? easeBack(clamp((t - w.t + 0.04) / 0.16)) : 0;
          const on = pop > 0.93; // the text changes colour only once its tag is fully behind it
          const hot = accent.test(w.text);
          return (
            <span key={i} style={{position: 'relative', padding: '0 15px', transform: `scale(${1 + pop * 0.07})`, zIndex: on ? 2 : 1}}>
              <span style={{position: 'absolute', inset: '6px 0 14px', borderRadius: 16, background: hot ? 'linear-gradient(180deg,#ff4d5e,#c8102e)' : 'linear-gradient(180deg,#ffe14a,#ffb300)', boxShadow: '0 8px 0 rgba(0,0,0,.55)', transform: `rotate(-1.6deg) scale(${pop}, ${0.6 + pop * 0.4})`, opacity: pop}} />
              <span style={{position: 'relative', color: on ? (hot ? '#fff' : '#1a0d08') : hot ? '#ff5a66' : '#fff', WebkitTextStroke: on ? '0px' : '16px #0a0710', paintOrder: 'stroke fill', filter: on ? 'none' : 'drop-shadow(0 7px 0 rgba(0,0,0,.6))'}}>{w.text}</span>
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/** Quiet cinematic captions: Tiro Bangla in one colour, slightly emboldened, on a soft dark shadow. */
export const CinemaCaptions = ({items, t, y = 1485, size = 82, width = 920, color = '#00E5FF'}) => {
  const p = items.find((q) => t >= q.start - 0.04 && t < q.end);
  if (!p) return null;
  const opacity = easeInOut(clamp((t - p.start + 0.04) / 0.14));
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center', transform: 'translateY(-50%)'}}>
      <div style={{maxWidth: width, textAlign: 'center', textWrap: 'balance', fontFamily: 'Tiro Bangla', fontSize: size, lineHeight: 1.36, color, WebkitTextStroke: `${size * 0.024}px ${color}`, textShadow: '0 3px 4px rgba(0,0,0,.85), 0 4px 18px rgba(0,0,0,.75), 0 0 46px rgba(0,0,0,.55)', opacity}}>
        {p.words.map((w) => w.text).join(' ')}
      </div>
    </div>
  );
};

/** One line in a dark teal box with a single yellow key word, low on the screen. */
export const BoxCaptions = ({items, t, accent = /$^/, y = 1610, size = 53, font = 'Noto Sans Bengali', weight = 500}) => {
  const p = items.find((q) => t >= q.start - 0.04 && t < q.end);
  if (!p) return null;
  const opacity = easeInOut(clamp((t - p.start + 0.04) / 0.12));
  const key = p.words.findIndex((w) => accent.test(w.text));
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center', transform: 'translateY(-50%)'}}>
      <div style={{padding: '19px 38px 17px', borderRadius: 20, background: '#12303e', boxShadow: '0 6px 18px rgba(0,0,0,.35)', whiteSpace: 'nowrap', fontFamily: font, fontWeight: weight, fontSize: size, lineHeight: 1.36, color: '#f6f5f0', opacity}}>
        {p.words.map((w, i) => <span key={i} style={{color: i === key ? '#f0b93a' : undefined}}>{w.text}{i < p.words.length - 1 ? ' ' : ''}</span>)}
      </div>
    </div>
  );
};
