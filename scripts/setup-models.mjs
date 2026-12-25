// Downloads the offline Bengali TTS voices and the speech recogniser used for lip-sync (~480 MB, once).
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {ASR_MODEL, ROOT, TTS_MODELS} from './lib.mjs';

fs.mkdirSync(path.join(ROOT, 'models'), {recursive: true});
for (const m of [...Object.values(TTS_MODELS), ASR_MODEL]) {
  if (fs.existsSync(m.dir)) {
    console.log('✓ already installed', path.basename(m.dir));
    continue;
  }
  const archive = `${m.dir}.tar.bz2`;
  console.log('↓', m.url);
  execFileSync('curl', ['-fL', '--retry', '3', '-o', archive, m.url], {stdio: 'inherit'});
  execFileSync('tar', ['xjf', archive, '-C', path.join(ROOT, 'models')]);
  fs.rmSync(archive);
}
