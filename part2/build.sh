#!/bin/bash
# Rebuild everything: ./build.sh  (needs node+playwright, ffmpeg, python3+numpy)
set -e; cd "$(dirname "$0")"
node -e 'const C=eval(require("fs").readFileSync("src/cues.js","utf8")+";CUES"),f=t=>{const m=Math.round(t*1000);return new Date(m).toISOString().slice(11,23).replace(".",",")};require("fs").writeFileSync("part2.srt",C.map((q,i)=>`${i+1}\n${f(q[0])} --> ${f(q[1])}\n${q[2]}\n`).join("\n"))'
python3 audio.py & node render.js & wait %1; wait %2
M="ffmpeg -v error -y -i out/video.mp4"
$M -i out/mix.wav -map 0:v -map 1:a -c:v libx264 -preset medium -crf 19 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart part2.mp4
ffmpeg -v error -y -i part2.mp4 -i voice.mp3 -map 0:v -map 1:a -c:v copy -c:a aac -b:a 160k -movflags +faststart part2_voice_only.mp4
