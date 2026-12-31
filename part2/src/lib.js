// Drawing kit: maths, cartoon characters, props. All art is drawn in code.
const W=1080,H=1920,INK='#2b1a26';let c;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k;
const S=(t,a,b)=>{const k=cl((t-a)/(b-a));return k*k*(3-2*k)};
const back=(t,a,b)=>{const k=cl((t-a)/(b-a))-1;return 1+2.7*k*k*k+1.7*k*k};
const R=n=>{const x=Math.sin(n*127.1+31.7)*43758.5453;return x-Math.floor(x)};
const env=t=>{const i=t*30,a=Math.floor(i);return lerp(ENV[a]||0,ENV[a+1]||0,i-a)};
const G=(x0,y0,x1,y1,...s)=>{const g=c.createLinearGradient(x0,y0,x1,y1);s.forEach((q,i)=>g.addColorStop(i/(s.length-1),q));return g};
const RG=(x,y,r,...s)=>{const g=c.createRadialGradient(x,y,0,x,y,r);s.forEach((q,i)=>g.addColorStop(i/(s.length-1),q));return g};
function at(x,y,s,r,f){c.save();c.translate(x,y);r&&c.rotate(r);Array.isArray(s)?c.scale(...s):c.scale(s,s);f();c.restore()}
// path helper: SVG path string → fill + ink outline
function P(d,fill,lw=6,ink=INK){const p=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(p)}if(lw){c.lineWidth=lw;c.strokeStyle=ink;c.lineJoin=c.lineCap='round';c.stroke(p)}return p}
function clipP(p,f){c.save();c.clip(p);f();c.restore()}
function B(x,y,w,h,r,fill,lw=6,ink=INK){c.beginPath();c.roundRect(x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill()}if(lw){c.lineWidth=lw;c.strokeStyle=ink;c.stroke()}}
function O(x,y,rx,ry,fill,lw=6,ink=INK,a=0,b=7){c.beginPath();c.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),0,a,Math.min(b,a+Math.PI*2));if(fill){c.fillStyle=fill;c.fill()}if(lw){c.lineWidth=lw;c.strokeStyle=ink;c.stroke()}}
function L(pts,w,col,o=0){c.lineCap=c.lineJoin='round';const go=()=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke()};if(o){c.lineWidth=w+o*2;c.strokeStyle=INK;go()}c.lineWidth=w;c.strokeStyle=col;go()}
const F=(sz,w=800)=>`${w} ${sz}px BB, BL, sans-serif`;
function TX(s,x,y,sz,col='#fff',o={}){c.font=F(sz,o.w||800);c.textAlign=o.al||'center';c.textBaseline='middle';if(o.st){c.lineWidth=o.sw||14;c.lineJoin='round';c.strokeStyle=o.st;c.strokeText(s,x,y)}c.fillStyle=col;c.fillText(s,x,y)}
const alpha=(a,f)=>{c.save();c.globalAlpha*=cl(a);f();c.restore()};
const blend=(m,f)=>{c.save();c.globalCompositeOperation=m;f();c.restore()};
const cache={};
function bg(key,f){if(!cache[key]){const k=1.3,o=new OffscreenCanvas(W*k+520,H*k+520),sv=c;c=o.getContext('2d');c.scale(k,k);c.translate(200,200);f();c=sv;cache[key]=o}c.drawImage(cache[key],-200,-200,cache[key].width/1.3,cache[key].height/1.3)}
function cam(x,y,z,f,r=0){c.save();c.translate(W/2,H/2);c.scale(z,z);c.rotate(r);c.translate(-x,-y);f();c.restore()}

const WHO={
 imran:{skin:'#c98a5e',sh:'#a96a45',hair:'#241a20',top:'#3f6fb0',td:'#2f568e',pant:'#3a3550',m:1},
 nadia:{skin:'#dba077',sh:'#bb7c57',hair:'#2a1720',top:'#a8243f',td:'#7d1730',sl:'#d79a2b'},
 meghla:{skin:'#e3ad83',sh:'#c48a62',hair:'#3a2028',top:'#1f9a94',td:'#14706e'},
 dokan:{skin:'#a76b45',sh:'#865033',hair:'#eee6dc',top:'#e9dfc8',td:'#c9bb9c',pant:'#4d7a55',m:1,old:1}};
function heart(x,y,s,col='#ff4d6d',lw=6){at(x,y,s,0,()=>P('M0 34C-60 -6 -38 -46 -14 -38C-5 -35 0 -26 0 -20C0 -26 5 -35 14 -38C38 -46 60 -6 0 34Z',col,lw))}

// f: {turn,open,lx,ly,brow(+angry -sad),by,mouth(0..1),smile(-1..1),tear,blush,tilt,closed}
function head(w,f,t){const q=WHO[w],u=(f.turn||0),tx=u*24,fem=!q.m;
 const bl=((t+q.skin.charCodeAt(1)*.37)%3.1)<.13?.08:1,op=f.closed?0:(f.open??1)*bl;
 c.save();c.rotate(f.tilt||0);
 if(q.m||1){for(const s of[-1,1]){O(s*79-u*9,12,14,22,q.skin,5);if(fem)O(s*80-u*9,42,6,9,'#f4c542',3)}}
 const face=P('M-79 -20C-82 -108 82 -108 79 -20C80 38 46 94 0 97C-46 94 -80 38 -79 -20Z',q.skin,0);
 clipP(face,()=>{P(`M${48+tx*.6} -120C${70+tx*.4} -20 ${66+tx*.4} 60 ${10+tx} 110L120 110L120 -120Z`,q.sh+'88',0);
  for(const s of[-1,1])O(tx+s*48,42,20,13,`rgba(240,80,80,${.16+(f.blush||0)*.35})`,0);
  if(w=='imran'){P(`M-90 -5C-68 22 -62 40 ${-34+tx} 46C${-20+tx} 34 ${20+tx} 34 ${34+tx} 46C62 40 68 22 90 -5L90 120L-90 120Z`,'#3a2428aa',0)}});
 c.lineWidth=6;c.strokeStyle=INK;c.stroke(face);
 if(q.old){P(`M-80 4C-66 30 -58 44 ${-36+tx} 44C${-18+tx} 32 ${18+tx} 32 ${36+tx} 44C58 44 66 30 80 4C92 70 52 146 ${tx*.5} 152C-52 146 -92 70 -80 4Z`,'#f1ebe2',5);
  c.lineWidth=3;c.strokeStyle='#cfc5b8';for(const x of[-34,-12,12,34]){c.beginPath();c.moveTo(x+tx,92);c.quadraticCurveTo(x*.9+tx,115,x*.6+tx*.6,132);c.stroke()}}
 // eyes
 for(const s of[-1,1]){const ex=tx+s*33*(1-(s*u>0?.16*Math.abs(u):0)),ey=4,ry=19*op,rx=16*(s*u>0?1-.14*Math.abs(u):1);
  if(op<.2){c.lineWidth=6;c.strokeStyle=INK;c.beginPath();c.moveTo(ex-rx,ey+2);c.quadraticCurveTo(ex,ey+13,ex+rx,ey+2);c.stroke()}
  else{c.beginPath();c.ellipse(ex,ey,rx,ry,0,0,7);c.fillStyle='#fffaf2';c.fill();c.save();c.clip();
   const ix=ex+(f.lx||0)*7,iy=ey+(f.ly||0)*8,ir=(f.open||1)>1.2?8:10.5;O(ix,iy,ir,ir+1,'#3b2016',0);O(ix,iy,ir*.5,ir*.5,'#0f0709',0);O(ix-3,iy-4,3.4,3.4,'#fff',0);
   if(f.tear)O(ex,ey+ry-2,rx,6,'#bfe6ffcc',0);c.restore();
   c.lineWidth=7;c.strokeStyle=INK;c.beginPath();c.ellipse(ex,ey,rx+1,ry,0,Math.PI*1.04,Math.PI*1.96);c.stroke();c.lineWidth=2.5;c.beginPath();c.ellipse(ex,ey,rx,ry,0,.4,2.7);c.stroke();
   if(fem){c.lineWidth=5;c.beginPath();c.moveTo(ex+s*rx,ey-ry*.4);c.lineTo(ex+s*(rx+9),ey-ry*.4-8);c.stroke()}}
  const br=f.brow||0,by=-32-(f.by||0)*12-(op>1.1?6:0);c.lineWidth=q.m?11:6.5;c.strokeStyle=q.old?'#e9e1d6':q.hair;
  if(q.old){c.save();c.lineWidth=15;c.strokeStyle=INK}for(let k=q.old?0:1;k<2;k++){if(k&&q.old){c.restore();c.lineWidth=9}c.beginPath();c.moveTo(ex-s*17,by+br*11);c.quadraticCurveTo(ex+s*2,by-9-Math.abs(br)*2,ex+s*21,by+3-br*7);c.stroke()}
  if(f.tear>0){const k=(t*.55+(s>0?.45:0))%1;O(ex+s*4,ey+16+k*60,5.5,8,'#a8dcff',2.5,'#4b86b5')}}
 if(q.old){for(const s of[-1,1])O(tx+s*34,6,27,25,'#ffffff18',5,'#4a3a30');L([[tx-7,4],[tx+7,4]],5,'#4a3a30')}
 // nose, mouth
 c.lineWidth=5;c.strokeStyle=q.sh;c.beginPath();const d=u<0?-1:1;c.moveTo(tx*1.35+d*2,14);c.quadraticCurveTo(tx*1.35+d*15,34,tx*1.35-d*3,35);c.stroke();
 if(w=='nadia')O(tx*1.35+d*9,32,3.2,3.2,'#ffe07a',1.5);
 const mo=f.mouth||0,sm=f.smile||0,mx=tx*1.1,my=62;
 if(mo>.08){const mw=20+mo*5,mh=6+mo*17,p=P(`M${mx-mw} ${my-sm*5}Q${mx} ${my-6} ${mx+mw} ${my-sm*5}Q${mx+mw*.8} ${my+mh} ${mx} ${my+mh}Q${mx-mw*.8} ${my+mh} ${mx-mw} ${my-sm*5}Z`,'#5c1420',0);clipP(p,()=>{O(mx,my+mh+3,mw*.6,mh*.5,'#e0616b',0);B(mx-mw,my-10,mw*2,9+mo*3,0,'#fff',0)});c.lineWidth=fem?6:5;c.strokeStyle=fem?'#8c2338':INK;c.stroke(p)}
 else{c.lineWidth=fem?7:6;c.strokeStyle=fem?'#a02a40':INK;c.beginPath();c.moveTo(mx-20,my-sm*7);c.quadraticCurveTo(mx,my+sm*13,mx+20,my-sm*7);c.stroke()}
 // hair
 if(w=='imran'){P('M-84 6C-104 -78 -66 -132 0 -128C30 -146 102 -112 84 6C78 -18 76 -40 62 -58C30 -40 -14 -44 -44 -70C-58 -48 -76 -26 -84 6Z',q.hair,5);c.lineWidth=4;c.strokeStyle='#54404a';for(const k of[0,1,2]){c.beginPath();c.moveTo(-36+k*26,-84+k*6);c.quadraticCurveTo(0+k*22,-116+k*4,46+k*10,-94+k*12);c.stroke()}}
 if(w=='nadia'){P(`M-86 34C-106 -70 -62 -124 0 -122C62 -124 106 -70 86 34C82 -14 64 -58 ${tx*.8} -84C-64 -58 -82 -14 -86 34Z`,q.hair,5);c.lineWidth=3.5;c.strokeStyle='#6a3a48';for(const s of[-1,1])for(const k of[0,1]){c.beginPath();c.moveTo(tx*.8+s*14,-98+k*8);c.quadraticCurveTo(s*(58-k*8),-86+k*14,s*(80-k*5),-24+k*10);c.stroke()}}
 if(w=='meghla'){P('M-88 46C-108 -70 -62 -130 6 -126C72 -128 106 -70 88 46C86 0 78 -40 58 -60C20 -34 -30 -36 -50 -74C-62 -40 -82 -10 -88 46Z',q.hair,5);c.lineWidth=4;c.strokeStyle='#7a4a50';for(const k of[0,1,2]){c.beginPath();c.moveTo(-38+k*8,-86-k*8);c.quadraticCurveTo(20,-66-k*18,66,-66-k*6);c.stroke()}}
 if(q.old){P('M-80 -36C-70 -56 70 -56 80 -36L74 -88C40 -122 -40 -122 -74 -88Z','#f7f3ea',5);c.lineWidth=3;c.strokeStyle='#cbbfa8';for(let x=-60;x<=60;x+=15){c.beginPath();c.moveTo(x,-54);c.lineTo(x*.85,-100);c.stroke()}}
 c.restore()}

function hand(x,y,a,q,kind){at(x,y,1,a,()=>{ // palm + fingers along +x
 if(kind=='stop'){for(const k of[-1.5,-.5,.5,1.5])L([[8,k*12],[48-Math.abs(k)*6,k*15]],13,q.skin,4);L([[0,20],[18,40]],14,q.skin,4);O(6,0,25,27,q.skin,5);O(10,0,18,22,q.skin,0)}
 else if(kind=='point'){L([[0,-8],[46,-9]],13,q.skin,4);O(4,0,23,21,q.skin,5);c.lineWidth=3.5;c.strokeStyle=q.sh;for(const k of[3,12]){c.beginPath();c.moveTo(14,k-3);c.lineTo(26,k-3);c.stroke()}}
 else{L([[2,-12],[22,-22]],13,q.skin,4);O(6,0,25,21,q.skin,5);c.lineWidth=3.5;c.strokeStyle=q.sh;for(const k of[-6,3,11]){c.beginPath();c.moveTo(18,k);c.lineTo(29,k);c.stroke()}}})}
// two-bone arm; T=[hand x, hand y, (unused), hand kind]. The elbow always picks the natural side: down and outward.
function arm(q,sx,sy,T,item){let[hx,hy,b=1,kind]=T;const a=138,e=132;let dx=hx-sx,dy=hy-sy,d=Math.hypot(dx,dy);if(d>a+e-3){const k=(a+e-3)/d;dx*=k;dy*=k;d=a+e-3;hx=sx+dx;hy=sy+dy}
 const m=(a*a-e*e+d*d)/(2*d),hh=Math.sqrt(Math.max(0,a*a-m*m)),sd=Math.sign(sx),sc=k=>(dx*k*hh/d)+.7*sd*(-dy*k*hh/d),h=hh*(sc(1)>sc(-1)?1:-1),ex=sx+dx*m/d-dy*h/d,ey=sy+dy*m/d+dx*h/d,an=Math.atan2(hy-ey,hx-ex);
 const w1=q.m?50:40;L([[sx,sy],[ex,ey],[hx,hy]],w1-10,q.skin,6);
 const k=q.m?(q.old?.05:.62):.05,px=lerp(ex,hx,k),py=lerp(ey,hy,k),col=q.sl||q.top;c.lineCap='butt';
 L([[sx,sy],[ex,ey],[px,py]],w1,col,5);L([[sx+4,sy+6],[ex+3,ey+5]],w1*.35,'#0000001c');
 if(q.sl)L([[px,py],[lerp(ex,hx,.1),lerp(ey,hy,.1)]],w1+2,'#7d1730');
 if(!q.m&&q.sl)for(const z of[.72,.8]){const gx=lerp(ex,hx,z),gy=lerp(ey,hy,z),nx=-Math.sin(an)*17,ny=Math.cos(an)*17;L([[gx-nx,gy-ny],[gx+nx,gy+ny]],6,'#ffd34d',2)}
 item&&item[0]=='<'&&at(hx,hy,1,0,()=>ITEM[item.slice(1)]());
 hand(hx,hy,an,q,kind);item&&item[0]!='<'&&at(hx,hy,1,0,()=>ITEM[item]())}
const ITEM={phone(){at(18,-34,1,.18,()=>{B(-30,-60,60,112,10,'#1b1d2c',5);B(-24,-52,48,94,5,'#8fd3ff',0)})},phoneback(){at(14,-34,1,.12,()=>{B(-32,-62,64,116,11,'#1b1d2c',5);O(-14,-44,8,8,'#4b5070',2);})},
 cup(){cup(24,-6,.62,0)},photo(){at(12,-66,1,-.08,()=>{B(-58,-72,116,136,6,'#f6efe0',5);B(-46,-60,92,96,2,'#cdbf9f',0);TX('ছবি',0,-12,34,'#a08f6c')})},kettle(){kettle(20,20,.62)}};
function cup(x,y,s,steam,t=0,fill=1){at(x,y,s,0,()=>{O(0,44,74,15,'#efe6d8',5);P('M44 -28C86 -34 82 22 34 20',null,18);P('M44 -28C86 -34 82 22 34 20',null,8,'#fff7ea');P('M-50 -40C-48 20 -30 42 0 42C30 42 48 20 50 -40Z','#fff7ea',6);P('M-47 -12C-20 -2 20 -2 47 -12L44 4C20 14 -20 14 -44 4Z','#c8364b',0);O(0,-40,50,13,'#e9dcc8',5);if(fill>0)O(0,-38+(1-fill)*4,42*lerp(.7,1,fill),9*lerp(.6,1,fill),'#b5652a',0);
 if(steam>0)for(const k of[-1,0,1]){c.beginPath();for(let i=0;i<=14;i++){const yy=-58-i*8,xx=k*20+Math.sin(i*.5-t*4+k*2)*(4+i*.8);i?c.lineTo(xx,yy):c.moveTo(xx,yy)}c.lineWidth=9;c.lineCap='round';c.strokeStyle=G(0,-58,0,-172,`rgba(255,255,255,${.75*steam})`,'rgba(255,255,255,0)');c.stroke()}})}
function kettle(x,y,s,r=0){at(x,y,s,r,()=>{P('M-60 -20C-120 -30 -128 -70 -140 -92L-118 -98C-104 -64 -90 -54 -50 -50Z','#9aa3ad',6);P('M-66 -66C-70 -150 70 -150 66 -66',null,16);P('M-66 -66C-70 -150 70 -150 66 -66',null,6,'#4a4048');P('M-70 50C-90 -20 -56 -74 0 -74C56 -74 90 -20 70 50Z','#b9c1c9',6);P('M-52 36C-66 -10 -44 -52 -16 -58',null,9,'#e9eef2');P('M-34 -72C-30 -92 30 -92 34 -72Z','#9aa3ad',6);O(0,-94,9,9,'#4a4048',5)})}

// Character. origin = hips. o:{x,y,s,flip,la,ra,li,ri,f,legs,ph,lean,breathe,back}
function man(w,o,t){const q=WHO[w],sh=q.m?90:74,br=Math.sin(t*2.1+sh)*2.5;
 at(o.x,o.y,[o.flip?-o.s:o.s,o.s],o.lean||0,()=>{
 const la=o.la||[-sh-16,24,1],ra=o.ra||[sh+16,24,-1];
 if(w=='meghla')P(`M-92 -400C-124 -300 -118 -200 -96 -150C-40 -130 40 -130 96 -150C118 -200 124 -300 92 -400Z`,q.hair,6);
 if(w=='nadia'){O(0,-336,66,54,q.hair,6)}
 if(o.legs=='walk'||o.legs=='stand'){const p=o.legs=='walk'?Math.sin(o.ph):0;
  if(q.m&&!q.old)for(const s of[-1,1]){const k=p*s*70,fx=s*34+k,up=o.legs=='walk'?Math.max(0,Math.cos(o.ph)*s)*30:0;L([[s*32,0],[s*34+k*.6+10,160-up*.5],[fx,318-up]],62,q.pant,6);P(`M${fx-34} ${352-up}C${fx-36} ${312-up} ${fx+10} ${308-up} ${fx+28} ${326-up}C${fx+62} ${332-up} ${fx+64} ${352-up} ${fx+60} ${354-up}Z`,'#4a2b22',6)}
  else{for(const s of[-1,1]){const fx=s*28+p*s*44;O(fx+8,346,34,13,q.skin,5)}const sw=p*16;P(`M-66 -20C-90 120 ${-112+sw} 260 ${-104+sw} 338C-40 352 40 352 ${104+sw} 338C${112+sw} 260 90 120 66 -20Z`,q.pant||q.top,6);if(w=='nadia'){for(const y of[318,302])L([[-104+sw,y],[0,y+10],[104+sw,y]],y>310?14:4,'#e9b23c');c.lineWidth=4;c.strokeStyle=q.td;for(const x of[-46,-16,16,46]){c.beginPath();c.moveTo(x*.6,20);c.quadraticCurveTo(x,160,x*1.5+sw,294);c.stroke()}}}}
 c.save();c.translate(0,br*.5);
 const bk=o.back;if(bk){arm(q,-sh+12,-226,la,o.li);arm(q,sh-12,-226,ra,o.ri)}
 // torso
 const T=q.m?'M-32 -272C-78 -262 -100 -246 -104 -210C-98 -130 -84 -60 -80 16C-30 26 30 26 80 16C84 -60 98 -130 104 -210C100 -246 78 -262 32 -272Z':'M-28 -268C-66 -258 -84 -244 -88 -212C-84 -150 -60 -110 -60 -80C-62 -40 -74 -10 -76 20C-30 30 30 30 76 20C74 -10 62 -40 60 -80C60 -110 84 -150 88 -212C84 -244 66 -258 28 -268Z';
 const p=P(T,q.sl?'#d79a2b':q.top,0);clipP(p,()=>{P('M40 -290L120 -290L120 40L30 40C60 -60 62 -160 40 -290Z','#0000001f',0);
  if(w=='imran'){L([[0,-250],[0,30]],5,q.td);for(const y of[-190,-130,-70,-10])O(0,y,5,5,'#e8eefc',2);P('M28 -196L70 -196L70 -150L49 -140L28 -150Z',q.td,4)}
  if(w=='nadia'){P('M-110 -290L40 -290C20 -180 60 -90 110 -40L110 60L-110 60Z',q.top,0);P('M34 -290C16 -180 56 -90 110 -44',null,20,'#e9b23c');P('M22 -290C2 -180 40 -80 110 -22',null,4,'#ffe07a');for(let i=0;i<14;i++)O(-80+R(i)*110,-230+R(i+9)*230,4.5,4.5,'#e9b23c',0);c.lineWidth=4;c.strokeStyle=q.td;for(const k of[0,1,2]){c.beginPath();c.moveTo(-60+k*22,-262);c.quadraticCurveTo(-30+k*18,-120,30+k*20,20);c.stroke()}}
  if(w=='meghla'){for(let i=0;i<3;i++)L([[-14+i*14,-196],[-14+i*14,-70]],3,'#7fe0d2');P('M-100 -290C-60 -200 -58 -60 -76 40L-34 40C-22 -60 -30 -200 -30 -290Z','#f2b84b',4);P('M100 -290C60 -200 58 -60 76 40L34 40C22 -60 30 -200 30 -290Z','#f2b84b',4)}
  if(w=='dokan'){L([[0,-250],[0,30]],4,q.td);P('M-104 -290L-34 -290C-30 -180 -34 -80 -30 10L-88 10C-84 -90 -80 -180 -104 -290Z','#c8433a',5);for(let y=-250;y<10;y+=26)L([[-100,y],[-28,y]],5,'#ffffff77');for(const x of[-78,-54])L([[x-6,-270],[x+6,10]],5,'#ffffff55')}});
 c.lineWidth=6;c.strokeStyle=INK;c.stroke(p);
 P('M-27 -306L-27 -264C-14 -246 14 -246 27 -264L27 -306Z',q.skin,5);P('M-26 -300C-10 -276 14 -276 26 -296L26 -286C10 -268 -10 -268 -26 -288Z',q.sh,0);
 if(w=='imran')for(const s of[-1,1])P(`M${s*30} -284L${s*4} -244L${s*44} -226L${s*58} -266Z`,'#5686c8',5);
 if(w=='nadia'){O(0,-262,30,20,null,4,'#f4c542',.3,2.84);O(0,-240,6,7,'#f4c542',2.5)}
 at((o.f.turn||0)*6,-382+br*.6,1,0,()=>head(w,o.f,t));
 if(w=='meghla')for(const s of[-1,1])P(`M${s*70} -372C${s*104} -320 ${s*108} -230 ${s*84} -168C${s*66} -200 ${s*74} -280 ${s*70} -372Z`,q.hair,5);
 if(!bk){o.la!==0&&arm(q,-sh+12,-226,la,o.li);o.ra!==0&&arm(q,sh-12,-226,ra,o.ri)}
 c.restore()})}

// Big phone in a hand; scr draws inside a 460x940 screen
function phone(x,y,s,r,scr,held=1){at(x,y,s,r,()=>{const q=WHO.imran;
 if(held){P('M-250 620C-300 300 -240 120 -120 60L160 60C280 200 300 420 270 620L330 1300L-330 1300Z',q.skin,8);P('M160 200C280 260 300 460 270 620L330 1300L180 1300C200 900 200 500 160 200Z',q.sh,0);P('M-262 900L290 900L350 1500L-330 1500Z','#3f6fb0',8)}
 O(0,0,0,0,null,0);B(-252,-492,504,984,58,'#14151f',9);B(-230,-470,460,940,40,'#fff',0);
 c.save();c.beginPath();c.roundRect(-230,-470,460,940,40);c.clip();scr();c.restore();B(-60,-456,120,26,13,'#14151f',0);
 P('M-200 -470L-60 -470L-230 -120L-230 -420Z','#ffffff14',0);
 if(held){for(let i=0;i<4;i++)L([[322,-40+i*92],[262,-26+i*92]],62,q.skin,7);for(let i=0;i<4;i++)B(234,-46+i*92,30,38,15,'#e8b492',3);}})}
function thumb(x,y,s){at(x,y,s,0,()=>{L([[-330,330],[-150,130],[0,0]],84,WHO.imran.skin,8);at(0,0,1,-.75,()=>B(-26,-36,52,56,22,'#e8b492',4))})}
function avatar(w,x,y,r,t,f){c.save();c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=w?'#ffd9a8':'#5b6b86';c.fill();c.save();c.clip();if(w)at(x,y+r*2.55,r/115*.98,0,()=>man(w,{x:0,y:95,s:1,la:0,ra:0,f:f||{smile:.8}},t));else at(x,y,r/110,.7,()=>{B(-20,-40,40,130,12,'#d5dbe6',6);P('M-52 -88C-60 -40 -30 -22 0 -22C30 -22 60 -40 52 -88L26 -70L26 -48L-26 -48L-26 -70Z','#d5dbe6',6)});c.restore();c.lineWidth=7;c.strokeStyle='#fff';c.stroke();c.restore()}
function bubble(x,y,w,h,mine,txt,sz=40){B(mine?x-w:x,y,w,h,28,mine?'#dff7c5':'#ffffff',4,'#0002');if(txt)TX(txt,(mine?x-w:x)+w/2,y+h/2+4,sz,'#26303a',{w:600})}
function table(x,y,s=1){at(x,y,s,0,()=>{L([[0,0],[0,330]],36,'#6b3f2a',6);L([[-110,350],[0,310],[110,350]],26,'#6b3f2a',6);O(0,14,270,52,'#6b3f2a',6);O(0,0,270,50,'#a9673c',6);O(-20,-6,215,33,null,4,'#c58452')})}
function chair(x,y,s=1){at(x,y,s,0,()=>{for(const k of[-1,1])L([[k*82,-240],[k*86,20],[k*92,300]],20,'#c8433a',6);B(-90,-250,180,56,24,'#d9503f',6);B(-88,-170,176,40,18,'#d9503f',6);B(-104,0,208,42,18,'#d9503f',6)})}
