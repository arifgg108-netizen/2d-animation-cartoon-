// node render.js            → full video;   node render.js sheet 1.2,5,9 out.jpg → contact sheet
const {chromium}=require('playwright'),{execFileSync:x,spawn}=require('child_process'),fs=require('fs'),path=require('path'),os=require('os');
const D=__dirname,FPS=30,DUR=74.2,OUT=path.join(D,'out');
const pcm=x('ffmpeg',['-v','error','-i',D+'/voice.mp3','-ar','15360','-ac','1','-f','s16le','-'],{maxBuffer:1e9}),env=[];
for(let i=0;(i+1)*1024<=pcm.length;i++){let s=0;for(let j=0;j<512;j++)s+=pcm.readInt16LE(i*1024+j*2)**2;env.push(+Math.min(1,Math.sqrt(s/512)/6500).toFixed(3))}
(async()=>{const [mode,ts,file]=process.argv.slice(2),b=await chromium.launch({args:['--allow-file-access-from-files']});
 const page=async()=>{const p=await b.newPage();p.on('pageerror',e=>{console.error(e.message);process.exit(1)});await p.goto('file://'+D+'/src/index.html');await p.evaluate(e=>{ENV=e;return ready()},env);return p};
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'fr-'));
 if(mode=='sheet'){const p=await page(),a=ts.split(',');for(let i=0;i<a.length;i++)fs.writeFileSync(`${tmp}/${String(i).padStart(4,0)}.jpg`,Buffer.from(await p.evaluate(t=>shot(t),+a[i]),'base64'));await b.close();x('ffmpeg',['-v','error','-y','-i',tmp+'/%04d.jpg','-vf',`scale=400:-1,tile=5x${Math.ceil(a.length/5)}`,'-frames:v','1',file]);return}
 const N=Math.round(DUR*FPS),K=os.cpus().length,t0=Date.now();fs.mkdirSync(OUT,{recursive:true});
 await Promise.all([...Array(K)].map(async(_,k)=>{const p=await page(),a=Math.floor(N*k/K),z=Math.floor(N*(k+1)/K);
  const f=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',FPS,'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p',`${tmp}/${k}.mp4`],{stdio:['pipe','inherit','inherit']});
  for(let i=a;i<z;i++){const d=Buffer.from(await p.evaluate(t=>shot(t),i/FPS),'base64');if(!f.stdin.write(d))await new Promise(r=>f.stdin.once('drain',r))}f.stdin.end();await new Promise(r=>f.on('close',r))}));
 await b.close();fs.writeFileSync(tmp+'/l.txt',[...Array(K)].map((_,k)=>`file '${tmp}/${k}.mp4'`).join('\n'));
 x('ffmpeg',['-v','error','-y','-f','concat','-safe','0','-i',tmp+'/l.txt','-c','copy',OUT+'/video.mp4']);console.log('frames',N,(Date.now()-t0)/1000+'s')})();
