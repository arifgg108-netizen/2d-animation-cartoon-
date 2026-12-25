// Brings a finished MP4 to online-video loudness (−15 LUFS, peaks under −1.5 dB). The picture is not re-encoded.
//   node scripts/loudness.mjs out/ep01.mp4
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import {ROOT} from './lib.mjs';

const file = process.argv[2];
const tmp = file.replace(/\.mp4$/, '.loud.mp4');
execFileSync('npx', ['remotion', 'ffmpeg', '-y', '-loglevel', 'error', '-i', file, '-c:v', 'copy', '-af', 'loudnorm=I=-15:TP=-1.5:LRA=11', '-ar', '48000', '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', tmp], {cwd: ROOT, stdio: 'inherit'});
fs.renameSync(tmp, file);
console.log(`✓ ${file}`);
