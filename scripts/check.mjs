// Motion QA: solves every frame and reports sliding feet and popping limbs.
import path from 'node:path';
import {createRequire} from 'node:module';
import fs from 'node:fs';
import {ROOT} from './lib.mjs';

const require = createRequire(import.meta.url);
const esbuild = require('esbuild');
const tmp = path.join(ROOT, 'node_modules/.cache/check.mjs');
await esbuild.build({
  stdin: {
    contents: `export {solve} from './engine/rig.js'; export {CAST} from './characters/cast.js';
      export {ACTS as ACTS11} from './episodes/s4ep01/shots.jsx'; export {PEOPLE7} from './episodes/s4ep01/film.js'; export * as apartment from './scenes/Apartment.jsx'; export * as balcony from './scenes/Balcony.jsx'; export * as street from './scenes/Street.jsx'; export {ACTS} from './episodes/ep01/shots.jsx'; export {ACTS as ACTS2} from './episodes/ep02/shots.jsx'; export {ACTS as ACTS3} from './episodes/ep03/shots.jsx'; export {ACTS as ACTS4} from './episodes/s2ep01/shots.jsx'; export {PEOPLE} from './episodes/s2ep01/people.js'; export {ACTS as ACTS5} from './episodes/s2ep02/shots.jsx'; export {PEOPLE2} from './episodes/s2ep02/people.js'; export {ACTS as ACTS6} from './episodes/s2ep03/shots.jsx'; export {PEOPLE3} from './episodes/s2ep03/people.js'; export {ACTS as ACTS7} from './episodes/s3ep01/shots.jsx'; export {PEOPLE4} from './episodes/s3ep01/film.js'; export {ACTS as ACTS8} from './episodes/s3ep02/shots.jsx'; export {PEOPLE5} from './episodes/s3ep02/film.js'; export {ACTS as ACTS9} from './episodes/s3ep03/shots.jsx'; export {PEOPLE6} from './episodes/s3ep03/film.js'; export {ACTS as ACTS10} from './episodes/s3ep04/shots.jsx';`,
    resolveDir: path.join(ROOT, 'src'),
  },
  bundle: true, format: 'esm', platform: 'node', outfile: tmp, jsx: 'automatic', external: ['react', 'react/jsx-runtime', 'remotion'], logLevel: 'error',
});
const m = await import(tmp);
fs.rmSync(tmp);
const {SCENES, VIDEO} = await import('../src/story/demo.js');

let bad = 0;
const jobs = SCENES.filter((q) => m[q.id]).flatMap((s) => ['nila', 'abir'].map((who) => [s.id, who, m[s.id][who], s.from, s.to]));
for (const [name, who, act, from, to] of [...jobs, ...m.ACTS, ...m.ACTS2, ...m.ACTS3, ...m.ACTS4, ...m.ACTS5, ...m.ACTS6, ...m.ACTS7, ...m.ACTS8, ...m.ACTS9, ...m.ACTS10, ...m.ACTS11]) {
  {
    let prev = null;
    let slip = [0, 0];
    let pop = [0, 0];
    const nan = [];
    for (let f = Math.round(from * VIDEO.fps); f < to * VIDEO.fps; f++) {
      const t = f / VIDEO.fps;
      const p = m.solve(who, m.CAST[who] ?? m.PEOPLE[who] ?? m.PEOPLE2[who] ?? m.PEOPLE3[who] ?? m.PEOPLE4[who] ?? m.PEOPLE5[who] ?? m.PEOPLE6[who] ?? m.PEOPLE7[who], act, t, 916);
      const feet = ['near', 'far'].map((k) => ({x: p.loco.x + p[k === 'near' ? 'legNear' : 'legFar'].ankle[0] * p.scale * Math.sign(p.face), down: p.loco[k].y === 0 && p.loco[k].lift < 6 && !p.jump}));
      const hands = [p.armNear.wrist, p.armFar.wrist];
      if ([...hands.flat(), ...p.legNear.knee, ...p.legFar.knee, p.mouth.h].some((v) => !Number.isFinite(v))) nan.push(t);
      // A path that starts at speed does so off camera; ignore its first moments.
      const entering = Math.abs(t - act.x[0][0]) < 0.12;
      if (prev && !entering && Math.sign(prev.face) === Math.sign(p.face)) {
        feet.forEach((q, i) => { if (q.down && prev.feet[i].down) { const d = Math.abs(q.x - prev.feet[i].x); if (d > slip[0]) slip = [d, t]; } });
        hands.forEach((h, i) => { const d = Math.hypot(h[0] - prev.hands[i][0], h[1] - prev.hands[i][1]); if (d > pop[0]) pop = [d, t]; });
      }
      prev = {feet, hands, face: p.face};
    }
    const ok = slip[0] < 8 && pop[0] < 110 && !nan.length;
    if (!ok) bad++;
    console.log(ok ? '✓' : '⚠', name.padEnd(9), who.padEnd(7), `foot slip ≤ ${slip[0].toFixed(1)}px/frame at ${slip[1].toFixed(2)}s · fastest hand ${pop[0].toFixed(0)}px/frame at ${pop[1].toFixed(2)}s`, nan.length ? `INVALID at ${nan}` : '');
  }
}
process.exit(bad ? 1 : 0);
