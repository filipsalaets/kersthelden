/* ===== game/art-pixel.js =====
   Original pixel-art palette, sprites and dialogue portraits (portraits still used in dialogue).
   Part of the game bundle: index.html joins all game/ files, in the order listed there, into ONE script
   (so every file shares the same variables). Don't load these files on their own. */
/* ---------- palette ---------- */
const PAL={o:'#2a1b2f',h:'#f4cf5a',H:'#c99434',l:'#fff3a8',c:'#ff5fa2',s:'#f7c9a3',S:'#dc9f7c',p:'#f29a9a',m:'#a8394e',
g:'#f04fa6',w:'#ffffff',e:'#2a1b2f',R:'#ff4d4d',O:'#ff9a3c',Y:'#ffd93d',G:'#4cc76a',B:'#3d8bff',P:'#9b5cff',j:'#4a74c4',J:'#34558f',n:'#f2f2f7',k:'#ff5fa2',W:'#f7f7fb',V:'#cfd3e6',
d:'#4a3426',D:'#33241a',a:'#8f8f9c',A:'#bdbdc8',N:'#2b3f73',M:'#223259',b:'#6b4a33',q:'#4f5266',
Z:'#3fa35b',z:'#2b7a42',X:'#a8e06a',T:'#8a8fa3',t:'#6a6f82',u:'#3d8bff',U:'#c9c9d6',F:'#ff8fc0',L:'#6b4d38'};
function hex(h){return [parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]}
function variant(base,mods){const a=base.slice();for(const k in mods)a[k]=mods[k];return a}
function bob(rows,n){const a=rows.slice();for(let r=n;r>=1;r--)a[r]=a[r-1];return a}

/* ---------- Robin: 24x32 ---------- */
const ROBIN=[
"","..........oooooo","........oohhhhhhoo",".......ohhhhllhhhho","......ohhhhhhhllhhho","....occhhhhhhhhhhhhho",
"..ohcchhhhhhhhhhhhhho",".ohhHhhhhhhhhhhssssso",".ohHhhohhhhhhsssggsso",".ohHhhohhhhhSgggwegso",".ohHhhohhhhhSsssggsso",
".oHhhhohhhhhssssspsso","..oHho.ohhhhssssssmso","..oho...oohhssssssoo","...o.........osso","..........ooooooooo",
"..........oWWWWWWWoWo","..........oWWRRRWWooso","..........oWRYYYRWo.oso","..........oRYBBBYRo.oso","..........oRYBWBYRosso",
"..........oVVVVVVVooo","..........oJJJJJJJo","..........ojjjjjjjo",".........ojjjo.ojjjo","........ojjjo...ojjjo",
"........ojJjo...ojJjo","........ojjjo...ojjjo","........ojjjo...ojjjo","........onnko...onnnko","........ooooo...oooooo",""];
const R_NEU={24:"..........ojjjojjjo",25:"..........ojjjojjjo",26:"..........ojJjojJjo",27:"..........ojjjojjjo",28:"..........ojjjojjjo",29:"..........onnkoonnnko",30:"..........oooo.oooooo"};
const R_STR={23:"..........ojjjjjjjo",24:".........ojjjo.ojjjo",25:"........ojjjo...ojjjo",26:"........ojJjo...ojJjo",27:".......ojjjo.....ojjjo",28:".......ojjjo.....ojjjo",29:".......onnko.....onnnko",30:".......ooooo.....oooooo"};
const R_THR={15:"..........ooooooooooooo",16:"..........oWWWWWWWWWWsso",17:"..........oWWRRRWWooooo",18:"..........oWRYYYRWo",19:"..........oRYBBBYRo",20:"..........oRYBWBYRo",21:"..........oVVVVVVVo"};

/* ---------- Dad: 26x38 ---------- */
const DAD=[
"","........oo.oo.oo","........oddoddoddo","........odLdddLdddo","........oddddddddddo","........oaAdddssssso",
"........oaAdsssDDsso","........oaASssssesso","........oaASsssssssso","........odAsssssssso","........odsssssmmmso",
".........osssssssso","..........ooSsssoo","........oooooooooooo","........oNNNNNNNNNNoNo","........oNNNNNNNNNNoNo",
"........oNNNNNNNNNNoso","........oNNNWNWNWNNoso","........oNNNWWWWWNNoso","........oNNNNNNNNNNoso","........oNNNNNNNNNNoso",
"........oNNNNNNNNNNoSo","........oMMMMMMMMMMooo","........obbbbbbbbbbo","........ojjjjjjjjjjo","........ojjjjoojjjjo",
".......ojjjjo..ojjjjo",".......ojjjjo..ojjjjo",".......ojjJjo..ojjJjo",".......ojjjjo..ojjjjo","......ojjjjo....ojjjjo",
"......ojjjjo....ojjjjo","......ojjJjo....ojjJjo","......ojjjjo....ojjjjo","......oqqqqo....oqqqqqo","......oooooo....ooooooo","",""];
const D_NEU={26:"........ojjjjoojjjjo",27:"........ojjjjoojjjjo",28:"........ojjJjoojjJjo",29:"........ojjjjoojjjjo",30:"........ojjjjoojjjjo",31:"........ojjjjoojjjjo",
32:"........ojjJjoojjJjo",33:"........ojjjjoojjjjo",34:"........oqqqqooqqqqqo",35:"........ooooooooooooo"};
const D_STR={26:".......ojjjjo..ojjjjo",27:"......ojjjjo....ojjjjo",28:"......ojjJjo....ojjJjo",29:".....ojjjjo......ojjjjo",30:".....ojjjjo......ojjjjo",
31:"....ojjjjo........ojjjjo",32:"....ojjJjo........ojjJjo",33:"....ojjjjo........ojjjjo",34:"....oqqqqo........oqqqqqo",35:"....oooooo........ooooooo"};
const D_THR={13:"........oooooooooooooooo",14:"........oNNNNNNNNNNNNNsso",15:"........oNNNNNNNNNNoooooo",16:"........oNNNNNNNNNNo",17:"........oNNNWNWNWNNo",
18:"........oNNNWWWWWNNo",19:"........oNNNNNNNNNNo",20:"........oNNNNNNNNNNo",21:"........oNNNNNNNNNNo",22:"........oMMMMMMMMMMo"};

/* ---------- Conner: 26x28 ---------- */
const CON=[
"",".........oooooo","........ohhhhhhoo",".......ohhhlllhhho","......ohhhhhhhhhhho","......ohhhhhhhhhhhho",
"......ohhhhhhsssssso","......ohhhhSssssesso","......ohhhSssssssssso","......oohhsssssspsso",".......ooSsssssmmso",
".........oossssssoo","........oooooooooo","........oZZZZZZZZoZo","........oZZZZXXZZoZo","........oZXXXXXZZoso",
"........oZXZXZZZZoso","........oZZZZZZZZoso","........ozzzzzzzzoSo","........oTTTTTTTTooo","........oTTTTTTTTo",
".......oTTTToTTTTo","......oTTTTo.oTTTTo","......oTtTTo.oTtTTo","......otttto.otttto","......ouuuo..ouuuuo","......ooooo..oooooo",""];
const C_NEU={21:"........oTTTToTTTo",22:"........oTTTToTTTo",23:"........oTtTToTtTo",24:"........ottttottto",25:"........ouuuoouuuuo",26:"........ooooooooooo"};
const C_STR={21:".......oTTTToTTTTo",22:"......oTTTTo..oTTTTo",23:".....oTtTTo....oTtTTo",24:".....otttto....otttto",25:".....ouuuo.....ouuuuo",26:".....ooooo.....oooooo"};
const C_THR={12:"........oooooooooooooooo",13:"........oZZZZZZZZZZsBBBBo",14:"........oZZZZXXZZooOOooo"};
const BUNNY=[".oo.oo..","oUFooFUo","oUFooFUo","oUFooFUo",".oUUUUo.","oUUUUUUo","oUeUUeUo","oUUFFUUo",".oUUUUo.","oUUUUUUo","oUFFFFUo",".oUUUUo.","..oooo.."];

function frames(base,n,neu,str,thr){return {idle:[base,bob(base,n)],walk:[variant(base,str),bob(variant(base,neu),n),variant(base,str),variant(base,neu)],throw:[variant(base,thr)]}}
const HEROES={
  robin:{name:'Robin',w:24,h:32,fr:frames(ROBIN,15,R_NEU,R_STR,R_THR),hand:[23,16],proj:'tomato',label:'Throw tomato'},
  dad:{name:'Dad',w:26,h:38,fr:frames(DAD,13,D_NEU,D_STR,D_THR),hand:[24,14],proj:'ball',label:'Throw juggling ball'},
  conner:{name:'Conner',w:26,h:28,fr:frames(CON,12,C_NEU,C_STR,C_THR),hand:[25,13],proj:'dart',label:'Fire Nerf dart',
    over:{idle:[16,11],walk:[16,11],throw:[1,10]}}
};
function toCanvas(rows,w,h,flip,over){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');
  const id=x.createImageData(w,h);
  function put(ch,i,y){if(ch==='.'||!PAL[ch]||i<0||i>=w||y<0||y>=h)return;const xx=flip?w-1-i:i;const [r,g,b]=hex(PAL[ch]);const o=(y*w+xx)*4;id.data[o]=r;id.data[o+1]=g;id.data[o+2]=b;id.data[o+3]=255}
  rows.forEach((row,y)=>{for(let i=0;i<row.length;i++)put(row[i],i,y)});
  if(over)BUNNY.forEach((row,y)=>{for(let i=0;i<row.length;i++)put(row[i],over[0]+i,over[1]+y)});
  x.putImageData(id,0,0);return c}
for(const k in HEROES){const H=HEROES[k];H.spr={};
  let feet=0;H.fr.idle[0].forEach((r,i)=>{if(/[^.]/.test(r))feet=i});H.feet=feet;
  for(const m in H.fr){const ov=H.over?H.over[m]:null;H.spr[m]=H.fr[m].map(f=>toCanvas(f,H.w,H.h,false,ov));H.spr[m+'L']=H.fr[m].map(f=>toCanvas(f,H.w,H.h,true,ov))}}

/* ---------- portraits ---------- */
const QP=Object.values(PAL).concat(['#fde2ef','#7a5418','#6b4d38','#9fd8ff','#e8322e']).map(hex);
function ell(c,x,y,rx,ry,col,rot){c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,rot||0,0,7);c.fill()}
function line(c,pts,col,w){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()}
function poly(c,pts,col){c.fillStyle=col;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()}
function rect(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function eyes(c,ex,L,R,big){
  if(ex==='happy'){[L,R].forEach(p=>{ell(c,p[0],p[1],big?2:1.7,big?2.6:2.3,PAL.e);rect(c,p[0],p[1]-2,1,1,'#fff')})}
  if(ex==='mad'){[L,R].forEach(p=>ell(c,p[0],p[1],1.8,1.5,PAL.e))}
  if(ex==='fight'){[L,R].forEach(p=>{rect(c,p[0]-1.5,p[1]-0.8,3,3.4,PAL.e);rect(c,p[0],p[1]-0.8,1,1,'#fff')})}}

function drawRobin(c,ex){
  ell(c,13,34,7,15,PAL.h,0.35);ell(c,12,36,3,11,PAL.H,0.35);ell(c,15,27,2,8,PAL.l,0.35);
  c.save();c.beginPath();c.moveTo(8,64);c.quadraticCurveTo(10,52,24,51);c.lineTo(44,51);c.quadraticCurveTo(58,52,58,64);c.closePath();c.clip();
  rect(c,0,50,64,14,PAL.W);rect(c,0,50,64,1.6,PAL.V);
  ['R','O','Y','G','B','P'].forEach((k,i)=>{c.strokeStyle=PAL[k];c.lineWidth=1.7;c.beginPath();c.arc(33,66,12.5-i*1.6,Math.PI,0);c.stroke()});c.restore();
  rect(c,28,44,10,8,PAL.S);
  ell(c,33,31,20,20,PAL.h);ell(c,35,37,12.3,14.5,PAL.s);ell(c,23,38,2.6,3.6,PAL.s);ell(c,23,38,1.1,1.8,PAL.S);
  ell(c,20,22,4.5,5.5,PAL.c,-0.3);ell(c,19,21,1.4,1.4,'#fde2ef');
  poly(c,[[14,33],[16,20],[24,12],[34,11],[45,13],[52,20],[53,30],[50,27],[46,24],[42,28],[38,22],[33,27],[29,23],[24,29],[19,34]],PAL.h);
  line(c,[[24,16],[30,13.5],[37,13.5]],PAL.l,1.6);line(c,[[44,17],[48,22]],PAL.H,1.2);
  ell(c,27.5,44,2.2,1.2,PAL.p);ell(c,44.5,44,2.2,1.2,PAL.p);rect(c,37,41,2,1.2,PAL.S);
  eyes(c,ex,[28,36.5],[42,36.5]);
  c.strokeStyle=PAL.g;c.lineWidth=1.8;c.beginPath();c.roundRect(23,32,10,9,2);c.stroke();c.beginPath();c.roundRect(37,32,10,9,2);c.stroke();
  line(c,[[33,35.5],[37,35.5]],PAL.g,1.6);line(c,[[23,35],[19.5,34]],PAL.g,1.6);
  const bc='#7a5418';
  if(ex==='happy'){line(c,[[24.5,29.5],[28,28],[31.5,29]],bc,1.5);line(c,[[38.5,29],[42,28],[45.5,29.5]],bc,1.5)}
  if(ex==='mad'){line(c,[[24.5,27.5],[31.5,30.5]],bc,1.7);line(c,[[38.5,30.5],[45.5,27.5]],bc,1.7)}
  if(ex==='fight'){line(c,[[24.5,29],[31.5,30.5]],bc,1.7);line(c,[[38.5,30.5],[45.5,29]],bc,1.7)}
  if(ex==='happy'){c.fillStyle=PAL.m;c.beginPath();c.moveTo(31,45.5);c.quadraticCurveTo(36,52,41,45.5);c.closePath();c.fill();rect(c,32,45.4,8,1.2,'#fff')}
  if(ex==='mad'){ell(c,36,47.5,4,3.4,PAL.m);ell(c,36,49.3,2.4,1.3,PAL.p);angry(c,54.5,14.5);ell(c,51,36,1.6,2.4,'#9fd8ff')}
  if(ex==='fight'){line(c,[[32,47],[38,46.5],[41,44.5]],PAL.m,1.5)}
  if(ex!=='mad'){rect(c,29,46,1.3,1.6,PAL.S);rect(c,42.2,45.6,1.3,1.6,PAL.S)}}
function angry(c,x,y){c.strokeStyle='#e8322e';c.lineWidth=1.4;[[-2.5,-2.5],[2.5,-2.5],[-2.5,2.5],[2.5,2.5]].forEach(([a,b],i)=>{c.beginPath();c.arc(x+a,y+b,2.2,[0,.5,1.5,1][i]*Math.PI,[.5,1,2,1.5][i]*Math.PI);c.stroke()})}

function drawDad(c,ex){
  c.fillStyle=PAL.N;c.beginPath();c.moveTo(4,64);c.quadraticCurveTo(6,50,22,48.5);c.lineTo(44,48.5);c.quadraticCurveTo(60,50,62,64);c.closePath();c.fill();
  rect(c,27,40,12,9,PAL.S);ell(c,33,49,7.5,2.6,PAL.M);ell(c,33,47.6,5.6,1.8,PAL.S);
  // DAD in block letters, small gold "#1" line above
  const L=(x)=>{rect(c,x,55,1.2,5,'#fff');rect(c,x,55,3,1.2,'#fff');rect(c,x,58.8,3,1.2,'#fff');rect(c,x+2.8,56,1.2,3,'#fff')};
  L(25);rect(c,30,56,1.2,4,'#fff');rect(c,33,56,1.2,4,'#fff');rect(c,31,55,2,1.2,'#fff');rect(c,30,57.4,4,1.1,'#fff');L(36);
  for(let x=26;x<40;x+=2)rect(c,x,52.4,1,1,PAL.Y);
  ell(c,33,24,14.5,11,PAL.d);[[22,18],[27,15.5],[32,14.5],[37,14.5],[42,16]].forEach(([x,y])=>poly(c,[[x-1.5,y+2],[x-4,y-6],[x+5,y+1]],PAL.d));ell(c,20.5,33,2.8,4,PAL.s);ell(c,20.5,33,1.1,2,PAL.S);
  ell(c,34,33,12.5,15,PAL.s);
  poly(c,[[20,28],[21,20],[27,15],[34,14],[42,15],[47,20],[47.5,25],[45,21.5],[41,22],[36,20],[30,21.5],[25,21],[22,26]],PAL.d);
  line(c,[[26,13],[24,10]],PAL.L,1.2);line(c,[[35,12],[33,9]],PAL.L,1.2);line(c,[[40,13.5],[38.5,10.5]],PAL.L,1.2);
  ell(c,21.6,28,1.9,3.8,PAL.A);ell(c,46.8,27.5,1.2,3,PAL.A);
  const bc=PAL.D;
  if(ex==='happy'){line(c,[[25,28],[29,27],[32,28]],bc,2);line(c,[[37,28],[41,27],[44,28]],bc,2)}
  if(ex==='mad'){line(c,[[25,26.5],[32,29]],bc,2);line(c,[[37,29],[44,26.5]],bc,2)}
  if(ex==='fight'){line(c,[[25,28.5],[32,29]],bc,2);line(c,[[37,27],[41,25.5],[44,26.5]],bc,2)}
  eyes(c,ex,[28.5,32.5],[40.5,32.5]);
  line(c,[[36,33],[37.5,37.5],[35,38.5]],PAL.S,1.3);
  ell(c,26,39,2.2,1,PAL.p);ell(c,44,39,2,1,PAL.p);
  if(ex==='happy'){c.fillStyle=PAL.m;c.beginPath();c.moveTo(29,42);c.quadraticCurveTo(35,49,42,41.5);c.closePath();c.fill();rect(c,30,42,11,1.3,'#fff')}
  if(ex==='mad'){ell(c,35.5,43.5,4.2,3.3,PAL.m);rect(c,31.8,40.6,7.4,1.3,'#fff');ell(c,35.5,45.6,2.4,1,PAL.p);ell(c,47,35,1.6,2.4,'#9fd8ff')}
  if(ex==='fight'){line(c,[[30,44],[37,43.5],[41,41.5]],PAL.m,1.5)}}

function drawConner(c,ex){
  c.fillStyle=PAL.Z;c.beginPath();c.moveTo(8,64);c.quadraticCurveTo(10,51,24,50.5);c.lineTo(44,50.5);c.quadraticCurveTo(57,51,58,64);c.closePath();c.fill();
  ell(c,33,51,8,2,PAL.z);
  ell(c,32,58.5,6,3.4,PAL.X);ell(c,38.5,55.5,2.8,2.4,PAL.X);line(c,[[27,58.5],[22.5,61]],PAL.X,2.2);rect(c,29,61,1.6,2.5,PAL.X);rect(c,34,61,1.6,2.5,PAL.X);
  rect(c,39,54.6,1,1,PAL.e);[[28.5,55],[31.5,54.3],[34.5,54.6]].forEach(([x,y])=>poly(c,[[x-1.4,y+1.4],[x,y-1.2],[x+1.4,y+1.4]],PAL.O));
  rect(c,29,45,9,7,PAL.S);
  ell(c,33,27,17,15,PAL.h);ell(c,20,38,2.8,3.6,PAL.s);ell(c,20,38,1.1,1.8,PAL.S);
  ell(c,34,37,13.5,14,PAL.s);
  poly(c,[[18,33],[18,22],[24,15],[34,12],[44,14],[50,21],[50,30],[47.5,26.5],[44,29],[41,24.5],[37,28],[33,23.5],[29,28],[25,25],[21,30]],PAL.h);
  poly(c,[[30,13],[32.5,6.5],[35.5,13]],PAL.h);poly(c,[[36,13.5],[40,8.5],[40.5,14.5]],PAL.h);
  line(c,[[25,17],[31,14.5]],PAL.l,1.5);
  ell(c,27,44,2.6,1.4,PAL.p);ell(c,45,44,2.6,1.4,PAL.p);
  eyes(c,ex,[29,37.5],[41,37.5],true);
  const bc=PAL.H;
  if(ex==='happy'){line(c,[[26,32],[29,31],[32,32]],bc,1.5);line(c,[[38,32],[41,31],[44,32]],bc,1.5)}
  if(ex==='mad'){line(c,[[26,30.5],[32,33]],bc,1.6);line(c,[[38,33],[44,30.5]],bc,1.6)}
  if(ex==='fight'){line(c,[[26,32],[32,33]],bc,1.6);line(c,[[38,33],[44,32]],bc,1.6)}
  rect(c,37,41,2,1.2,PAL.S);
  if(ex==='happy'){c.fillStyle=PAL.m;c.beginPath();c.moveTo(31.5,45);c.quadraticCurveTo(36.5,52,41.5,45);c.closePath();c.fill();rect(c,32.5,45,8,1.1,'#fff')}
  if(ex==='mad'){line(c,[[33,48],[36.5,46.5],[40,48]],PAL.m,1.6);ell(c,25,41.5,1.2,1.8,'#9fd8ff')}
  if(ex==='fight'){line(c,[[32,46],[36.5,48],[41,45.5]],PAL.m,1.6)}
  // bunny
  ell(c,48.5,30,2.8,9,PAL.U,-0.25);ell(c,48.6,31,1.3,6.5,PAL.F,-0.25);
  ell(c,56.5,31,2.8,9,PAL.U,0.3);ell(c,56.4,32,1.3,6.5,PAL.F,0.3);
  ell(c,52.5,47,8,7.5,PAL.U);ell(c,52.5,50,4.5,3,'#ffffff');
  ell(c,49.2,45,1.3,1.7,PAL.e);ell(c,55.8,45,1.3,1.7,PAL.e);rect(c,49.4,44.2,0.8,0.8,'#fff');rect(c,56,44.2,0.8,0.8,'#fff');
  ell(c,52.5,48.3,1.4,1,PAL.F);line(c,[[52.5,49.2],[52.5,50.6]],PAL.t,0.9);
  ell(c,46,53,3,2,PAL.U);ell(c,58.5,53.5,2.6,2,PAL.U)}

const DRAW={robin:drawRobin,dad:drawDad,conner:drawConner};
function outline(src,size,col){const o=document.createElement('canvas');o.width=o.height=size;const c=o.getContext('2d');
  [[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,1],[-1,1],[1,-1]].forEach(([a,b])=>c.drawImage(src,a,b));
  c.globalCompositeOperation='source-in';c.fillStyle=col;c.fillRect(0,0,size,size);c.globalCompositeOperation='source-over';c.drawImage(src,0,0);
  const d=c.getImageData(0,0,size,size),a=d.data;for(let i=3;i<a.length;i+=4)a[i]=a[i]<110?0:255;c.putImageData(d,0,0);return o}
function quantize(cv){const c=cv.getContext('2d'),d=c.getImageData(0,0,64,64),a=d.data;
  for(let i=0;i<a.length;i+=4){if(a[i+3]<110){a[i+3]=0;continue}let best=0,bd=1e9;
    for(let k=0;k<QP.length;k++){const q=QP[k],dd=(a[i]-q[0])**2+(a[i+1]-q[1])**2+(a[i+2]-q[2])**2;if(dd<bd){bd=dd;best=k}}
    a[i]=QP[best][0];a[i+1]=QP[best][1];a[i+2]=QP[best][2];a[i+3]=255}c.putImageData(d,0,0)}
const cache={};
function portraitPx(hero,ex){const key=hero+ex;if(cache[key])return cache[key];
  const raw=document.createElement('canvas');raw.width=raw.height=64;DRAW[hero](raw.getContext('2d'),ex);quantize(raw);
  return cache[key]=outline(raw,64,PAL.o)}
const LINES={
  robin:{happy:'Komaan, we gaan de cadeautjes redden!',mad:'Waarom is dit zo MOEILIJK?!',fight:'Pas op, sneeuwman. Hier komen de sneeuwballen.'},
  dad:{happy:'Komaan he mannekes!',mad:'Tijd voor een GROTE KUIS hier!',fight:'Wie wil er een half pakje slaag?!'},
  conner:{happy:'Dit is een makkie, toch?',mad:'Dat is NIET eerlijk!',fight:'Schnappie en ik gaan jullie vloeren!!'}};

/* ---------- Omi: portrait ---------- */
const OC={rust:'#a5502e',rustD:'#7a3a20',lilac:'#b9a3e3',burg:'#7a2e4a',red:'#d23a3a',redD:'#9e2626',purple:'#b04ad8',sofa:'#3e6b52',sofaD:'#2c4f3c',cream:'#e8dcc8'};
QP.push(...Object.values(OC).map(hex));
function flake(c,x,y,col){rect(c,x-1.5,y-0.5,3,1,col);rect(c,x-0.5,y-1.5,1,3,col)}
function drawOmi(c,ex){
  // pyjama + blanket over the shoulders
  c.fillStyle=OC.lilac;c.beginPath();c.moveTo(8,64);c.quadraticCurveTo(10,51,24,49.5);c.lineTo(42,49.5);c.quadraticCurveTo(56,51,58,64);c.closePath();c.fill();
  [[28,56],[34,59],[38,54],[31,62]].forEach(([x,y])=>rect(c,x,y,1.2,1.2,'#ffffff'));
  rect(c,28,43,10,8,PAL.S);ell(c,33,50,6,2.2,PAL.s);
  poly(c,[[4,64],[7,53],[16,48.5],[25,51],[27,58],[25,64]],OC.red);poly(c,[[41,64],[39,58],[41,51],[50,48.5],[59,53],[62,64]],OC.red);
  [[11,57],[19,53],[17,61],[47,53],[54,58],[48,61]].forEach(([x,y])=>flake(c,x,y,'#ffffff'));
  // short rust curls (back)
  ell(c,33,28,15,13,OC.rust);
  for(let a=Math.PI*1.05;a<=Math.PI*1.95;a+=0.22)ell(c,33+Math.cos(a)*14.5,29+Math.sin(a)*13,3.3,3.3,OC.rust);
  ell(c,19.5,32,3.2,4,OC.rust);ell(c,46.5,32,3,4,OC.rust);
  // face
  ell(c,21.5,36,2.4,3.2,PAL.s);ell(c,33,36,11.5,13,PAL.s);
  // curly fringe
  [[23,24],[27,22],[31,21.5],[35,21.5],[39,22],[43,24]].forEach(([x,y])=>{ell(c,x,y,3,2.8,OC.rust);rect(c,x-0.5,y,1,1,OC.rustD)});
  [[25,19],[33,17.5],[40,19]].forEach(([x,y])=>rect(c,x,y,1.2,1.2,OC.rustD));
  // cheeks, smile lines, nose
  ell(c,25,43,2.4,1.3,PAL.p);ell(c,41,43,2.4,1.3,PAL.p);
  line(c,[[27,44],[28,46.5]],PAL.S,0.9);line(c,[[39,44],[38,46.5]],PAL.S,0.9);rect(c,32.5,39.5,2,1.2,PAL.S);
  // eyes
  const L=[28.5,35.5],R=[37.5,35.5];
  if(ex==='spell'){[L,R].forEach(p=>{ell(c,p[0],p[1],1.9,1.9,OC.purple);rect(c,p[0]-0.5,p[1]-0.5,1,1,'#ffffff')});
    [[10,22],[55,18],[52,40],[12,40]].forEach(([x,y],i)=>{ell(c,x,y,1.4,2.4,OC.purple,i*.4);ell(c,x+1,y-3,0.8,1.2,'#e9c8ff')})}
  if(ex==='mad'){[L,R].forEach(p=>rect(c,p[0]-1.2,p[1]-0.6,2.4,2,PAL.e))}
  if(ex==='happy'){line(c,[[26.5,36],[28.5,34.5],[30.5,36]],PAL.e,1.3);line(c,[[35.5,36],[37.5,34.5],[39.5,36]],PAL.e,1.3)}
  // rectangular glasses
  c.strokeStyle=OC.burg;c.lineWidth=1.5;c.strokeRect(24,32,9,7);c.strokeRect(34,32,9,7);line(c,[[33,34.5],[34,34.5]],OC.burg,1.3);line(c,[[24,34],[21,33]],OC.burg,1.3);
  if(ex==='mad')line(c,[[39,33],[41.5,35.5]],'#ffffff',0.9);
  // brows
  const bc=OC.rustD;
  if(ex==='spell'){line(c,[[25,30],[32,31]],bc,1.5);line(c,[[35,31],[42,30]],bc,1.5)}
  if(ex==='mad'){line(c,[[25,28.5],[32,31]],bc,1.8);line(c,[[35,31],[42,28.5]],bc,1.8)}
  if(ex==='happy'){line(c,[[25,30],[28.5,28.5],[32,29.5]],bc,1.4);line(c,[[35,29.5],[38.5,28.5],[42,30]],bc,1.4)}
  // mouth
  if(ex==='spell')line(c,[[29.5,46.5],[31.5,45.5],[33.5,46.5],[35.5,45.5],[37.5,46.5]],PAL.m,1.2);
  if(ex==='mad')line(c,[[30,46],[37,46]],PAL.m,1.4);
  if(ex==='happy'){c.fillStyle=PAL.m;c.beginPath();c.moveTo(28.5,44.5);c.quadraticCurveTo(33.5,51,38.5,44.5);c.closePath();c.fill();rect(c,29.5,44.4,8,1.1,'#ffffff');
    line(c,[[47,55],[57,46]],'#ffffff',3.2);line(c,[[47.6,54],[56.6,45.2]],OC.red,1.2);ell(c,48,55.5,2.2,1.8,PAL.s)}
}
DRAW.omi=drawOmi;
LINES.omi={spell:'Niemand komt aan mijn zetel! Hmmpf.',mad:'Hé! Ik zit naar de koers te kijken!',happy:'Oei, wat is er gebeurd? Willen jullie een krabstickje?'};
