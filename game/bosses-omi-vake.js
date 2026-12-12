/* ===== game/bosses-omi-vake.js =====
   Boss logic for Omi (level 1) and Vake (level 2).
   Part of the game bundle: index.html joins all game/ files, in the order listed there, into ONE script
   (so every file shares the same variables). Don't load these files on their own. */
/* ---------- Omi's house, living room and boss fight ---------- */
const DOOR={get x(){return HOUSE+24},w:16};
function omiBox(){const o=L.omi;return {x:o.x-14,y:GY-46,w:28,h:36}}
function setPhase(ph){L.omi.phase=ph;L.omi.t=0}
function hitOmi(){const o=L.omi;if(o.free)return;
  if(o.phase!=='allez'){if(o.hit<=0){float(o.x-8,GY-56,'PFF!','#cfd3e6');snd('pff');o.hit=10}return}
  if(o.hit>0)return;o.hp--;o.hit=30;P.shake=5;snd('bonk');snd('omihit');float(o.x-6,GY-56,'AU!','#ff9a3c');burst(o.x,GY-34,OC.purple,10);
  if(o.hp<=0){freeOmi();return}say('omi','mad',LINES.omi.mad,1500);setPhase('throw');o.t=-50}
function freeOmi(){const o=L.omi;o.free=true;o.t=0;L.eshots=[];L.drops=[];P.shake=10;snd('win');
  for(let i=0;i<40;i++){const a=Math.random()*Math.PI*2,v=.5+Math.random()*1.5;L.parts.push({x:o.x,y:GY-34,vx:Math.cos(a)*v,vy:Math.sin(a)*v,a:40,col:i%3?OC.purple:'#e9c8ff',gr:0})}
  say('omi','happy',LINES.omi.happy,3800);L.present.alive=true}
function enterHouse(){L.arena=true;L.tv=true;const s=STATS[P.hero];P.x=ARENA+14;P.y=GY-s.h;P.vx=P.vy=0;P.dir=1;P.aim=false;
  L.checks.push(ARENA+14);P.check=L.checks.length-1;camX=ARENA;snd('door');setPhase('intro')}
function updateDoorAndBoss(){const s=STATS[P.hero],o=L.omi;
  if(!L.arena){if(!L.snowman.alive){const mid=P.x+s.w/2;if(mid>DOOR.x&&P.onG)enterHouse()}return}
  if(o.hit>0)o.hit--;o.t++;
  if(o.free)return;
  if(P.t%9===0)L.parts.push({x:o.x-9+Math.random()*18,y:GY-48+Math.random()*6,vx:(Math.random()-.5)*.2,vy:-.35,a:34,col:Math.random()<.6?OC.purple:'#e9c8ff',gr:0});
  if(o.phase==='intro'){if(o.t===1)say('omi','spell',LINES.omi.spell,2600);
    if(o.t===200)say('dad','fight',T('omi.intro'),2800);if(o.t>=420)setPhase('throw')}
  else if(o.phase==='throw'){if(o.t>0&&o.t%66===20&&o.t<250){const hi=(o.t/66|0)%2;lob('crab',o.x-16,GY-36,o.x-16-[45,85,125,165][(o.t/66|0)%4],hi?-2.3:-1.9,.06);snd('throw')}
    if(o.t>=280)setPhase('snacks')}
  else if(o.phase==='snacks'){if(o.t===1)float(o.x-22,GY-60,'SNACKTIJD!','#ffd93d');
    if(o.t%28===8&&o.t<180){const px0=P.x+s.w/2;const x=Math.max(ARENA+8,Math.min(o.x-16,(o.t%56===8?px0:ARENA+10+Math.random()*150)));L.drops.push({x,y:-8,vy:0,warn:60,k:['cookie','crab','crisp'][Math.random()*3|0]})}
    if(o.t>=300)setPhase('allez')}
  else if(o.phase==='allez'){if(o.t===1){snd('tv');float(o.x-24,GY-60,'ALLEZ ALLEZ!','#ffd93d');say(null,null,o.tvCount++?T('omi.allez2'):T('omi.allez1'),2400)}
    if(o.t%50===0)float(o.x-24,GY-60,'ALLEZ ALLEZ!','#ffd93d');if(o.t>=220)setPhase('throw')}
  L.drops=L.drops.filter(d=>{if(d.warn>0){d.warn--;return true}d.vy=Math.min(d.vy+.06,1.6);d.y+=d.vy;
    if(overlap({x:d.x-3,y:d.y-3,w:7,h:6},box())){hurt(d.x);burst(d.x,d.y,'#c98a4a',6);return false}
    if(d.y>=GY-3){burst(d.x,GY-2,d.k==='crab'?'#ff6b6b':d.k==='crisp'?'#ffd93d':'#c98a4a',7);snd('cookie');return false}return true})}

/* drawing: house front at the end of the forest */

/* drawing: living room (fills the arena screen) */

/* drawing: Omi in her sofa */

function drawLook(b){pattern(["..ooooo..",".oPPPPPo.","oPwePwePo","oPPPPPPPo",".oPPPPPo.","..ooooo.."],{o:'#2a1b2f',P:OC.purple,w:'#ffffff',e:'#2a1b2f'},Math.round(b.x)-4,Math.round(b.y)-3);
  px(b.x-3,b.y-4,3,1,'#2a1b2f');px(b.x+1,b.y-4,3,1,'#2a1b2f')}

/* ---------- Vake: portrait ---------- */
const VC={grey:'#b8b8c4',greyD:'#8f8f9c',card:'#7a5a3a',cardD:'#5c4229',shirt:'#5a7fb0',red:'#f08a74',chair:'#8a3a2e',chairD:'#5e2620',beer:'#7a4b1a'};
QP.push(...Object.values(VC).map(hex),hex('#ffe0c0'));
function drawVakeP(c,ex){
  // cardigan over a blue shirt
  c.fillStyle=VC.card;c.beginPath();c.moveTo(1,64);c.quadraticCurveTo(3,48,20,46);c.lineTo(46,46);c.quadraticCurveTo(63,48,65,64);c.closePath();c.fill();
  poly(c,[[26,48],[33,58],[40,48]],VC.shirt);line(c,[[29,50],[33,56],[37,50]],'#3f5f8f',0.8);
  [[30,59],[30,63]].forEach(([x,y])=>ell(c,x,y,1,1,VC.cardD));line(c,[[33,58],[33,64]],VC.cardD,1);
  rect(c,24,42,18,8,PAL.S);
  // head: bald on top, grey on the sides and back
  const skin=ex==='mad'?VC.red:PAL.s;
  ell(c,18,35,2.8,3.8,skin);ell(c,48,35,2.8,3.8,skin);
  ell(c,33,31,14,14,skin);ell(c,33,38,16,11.5,skin);ell(c,33,47,12,5,skin);ell(c,28,21,5,2.2,ex==='mad'?'#ffb0a0':'#ffe0c0');
  ell(c,19.5,30,2.6,6,VC.grey);ell(c,46.5,30,2.6,6,VC.grey);ell(c,20,26,1.6,3,VC.greyD);ell(c,46,26,1.6,3,VC.greyD);
  ell(c,23.5,40,3.5,2.6,ex==='mad'?'#e0604a':'#f2b0a0');ell(c,43.5,40,3.5,2.6,ex==='mad'?'#e0604a':'#f2b0a0');
  // nose
  ell(c,34,37.5,2.6,2.2,ex==='mad'?'#d86a58':PAL.S);
  // ring beard: moustache + chin around the mouth
  ell(c,33.5,46,10,7.5,VC.grey);ell(c,33.5,45.4,5.4,3.3,skin);ell(c,33.5,41.8,6.5,2,VC.grey);line(c,[[25,52.5],[33.5,54],[42,52.5]],PAL.S,0.9);
  // eyes
  const L=[28,31.5],R=[39,31.5];
  if(ex==='spell'){[L,R].forEach(p=>{ell(c,p[0],p[1],1.9,1.9,OC.purple);rect(c,p[0]-0.5,p[1]-0.5,1,1,'#ffffff')});
    [[9,20],[56,16],[54,42],[10,42]].forEach(([x,y],i)=>{ell(c,x,y,1.4,2.4,OC.purple,i*.4);ell(c,x+1,y-3,0.8,1.2,'#e9c8ff')})}
  if(ex==='mad'){[L,R].forEach(p=>rect(c,p[0]-1.3,p[1]-0.7,2.6,2.2,PAL.e))}
  if(ex==='happy'){line(c,[[26,32],[28,30.5],[30,32]],PAL.e,1.3);line(c,[[37,32],[39,30.5],[41,32]],PAL.e,1.3)}
  // bushy grey brows
  if(ex==='spell'){line(c,[[24.5,27.5],[31,28]],VC.greyD,2);line(c,[[36,28],[42.5,27.5]],VC.greyD,2)}
  if(ex==='mad'){line(c,[[24.5,25.5],[31,28.5]],VC.greyD,2.3);line(c,[[36,28.5],[42.5,25.5]],VC.greyD,2.3)}
  if(ex==='happy'){line(c,[[24.5,27],[28,26],[31,27]],VC.greyD,2);line(c,[[36,27],[39,26],[42.5,27]],VC.greyD,2)}
  // mouth inside the beard
  if(ex==='spell')line(c,[[31,45.5],[36,45.5]],PAL.m,1.2);
  if(ex==='mad'){ell(c,33.5,45.3,3.2,2.2,PAL.m);rect(c,31,43.6,5,0.9,'#ffffff')}
  if(ex==='happy'){c.fillStyle=PAL.m;c.beginPath();c.moveTo(30,44.5);c.quadraticCurveTo(33.5,49,37,44.5);c.closePath();c.fill();rect(c,30.8,44.4,5.4,0.9,'#ffffff')}
}
DRAW.vake=drawVakeP;
LINES.vake={spell:'Wie stoort er mij in mijn zetel?!',mad:'Godver-BLIEP! Wie maakt mij wakker?!',happy:'Allee mannekes, wat een rare droom... Kom, we gaan de cadeautjes openen!'};

/* ---------- Vake: boss fight ---------- */
function vakeBox(){const v=L.vake;if(v.mode==='hop')return {x:v.bx-10,y:v.by-38,w:20,h:38};return {x:v.x-11,y:GY-36,w:22,h:30}}
function vPhase(ph){L.vake.phase=ph;L.vake.t=0}
function hitVake(){const v=L.vake;if(v.free)return;
  if(v.phase!=='sleep'){if(v.hit<=0){float(v.x-12,GY-60,v.mode==='hop'?'BOING!':'PFF!','#cfd3e6');snd('pff');v.hit=10}return}
  if(v.hit>0)return;v.hp--;v.hit=30;v.angry=420;P.shake=6;snd('bonk');snd('hitvake');float(v.x-6,GY-60,'AU!','#ff9a3c');burst(v.x,GY-38,OC.purple,10);
  if(v.hp<=0){freeVake();return}say('vake','mad',LINES.vake.mad,1600);vPhase('caps');v.t=-50}
function freeVake(){const v=L.vake;v.free=true;v.t=0;v.mode='chair';L.eshots=[];P.shake=10;snd('win');
  for(let i=0;i<40;i++){const a=Math.random()*Math.PI*2,sp=.5+Math.random()*1.5;L.parts.push({x:v.x,y:GY-38,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,a:40,col:i%3?OC.purple:'#e9c8ff',gr:0})}
  say('vake','happy',LINES.vake.happy,3800);L.present.alive=true}
function enterVake(){L.arena=true;const s=STATS[P.hero];P.x=ARENA+14;P.y=GY-s.h;P.vx=P.vy=0;P.dir=1;P.aim=false;
  L.checks.push(ARENA+14);P.check=L.checks.length-1;camX=ARENA;snd('door');vPhase('intro')}
function updateVake(){const v=L.vake,s=STATS[P.hero];if(v.hit>0)v.hit--;if(v.angry>0)v.angry--;v.t++;if(v.free)return;
  if(P.t%9===0&&v.phase!=='sleep')L.parts.push({x:(v.mode==='hop'?v.bx:v.x)-9+Math.random()*18,y:GY-52+Math.random()*6,vx:(Math.random()-.5)*.2,vy:-.35,a:34,col:Math.random()<.6?OC.purple:'#e9c8ff',gr:0});
  if(v.phase==='intro'){if(v.t===1)say('vake','spell',LINES.vake.spell,2600);
    if(v.t===200)say('dad','fight',T('vake.intro'),2800);if(v.t>=420)vPhase('caps')}
  else if(v.phase==='caps'){if(v.t>0&&v.t%60===16&&v.t<250){const sx=v.x-12,sy=GY-38,hi=(v.t/60|0)%2;
      lob('cap',sx,sy,sx-[40,80,120,160][(v.t/60|0)%4],hi?-2.3:-1.9,.06);snd('pew');if(hi)float(sx-8,sy-10,'PLOP!','#ffd93d')}
    if(v.t>=280){vPhase('bounce');v.hop=0;v.mode='hop';v.bx=v.x;v.by=GY;startHop(v)}}
  else if(v.phase==='bounce'){const k=Math.min(1,v.ht/v.hd);v.ht++;v.bx=v.sx+(v.tx-v.sx)*k;v.by=GY-Math.sin(k*Math.PI)*46;
    if(v.ht>=v.hd){v.by=GY;P.shake=7;snd('bonk');burst(v.bx,GY-1,'#ffffff',10);
      if(v.hop<3){[-1,1].forEach(d=>L.eshots.push({t:'wave',x:v.bx+d*12,y:GY-3,vx:d*2.1,vy:0,g:0}));float(v.bx-14,GY-54,'BOEM!','#ffd93d')}
      v.hop++;if(v.hop<=3)startHop(v);else{v.mode='chair';vPhase('knees');snd('vakeknees');float(v.x-30,GY-62,'OEI, MIJN KNIEËN!','#ff9a3c')}}}
  else if(v.phase==='knees'){if(v.t>=100)vPhase('sleep')}
  else if(v.phase==='sleep'){if(v.t%150===1)snd('vakesnore');if(v.t===1){say(null,null,v.naps++?T('vake.sleep2'):T('vake.sleep1'),2400)}
    if(v.t%45===10){float(v.x+8,GY-58,'Z','#ffffff')}if(v.t>=410){float(v.x-20,GY-62,'*GAAP*','#ffffff');vPhase('caps')}}}
function startHop(v){v.sx=v.bx;v.ht=0;v.hd=54;const s=STATS[P.hero];const hx=P.x+s.w/2,side=v.bx>hx?1:-1;let tx=hx+side*36;if(tx<ARENA+24)tx=hx+40;v.tx=v.hop<3?Math.max(ARENA+24,Math.min(ARENA+170,tx)):v.x}

/* ---------- Vake: drawing ---------- */
function drawVakeBody(x,feet,sleeping,face){const by=feet;
  // legs + slippers
  px(x-8,by-10,6,9,'#2a1b2f');px(x+2,by-10,6,9,'#2a1b2f');px(x-7,by-10,4,8,'#4a74c4');px(x+3,by-10,4,8,'#4a74c4');px(x-9,by-3,7,3,'#5c3820');px(x+2,by-3,7,3,'#5c3820');
  // belly
  disc(x,by-21,13,'#2a1b2f');disc(x,by-21,12,VC.card);px(x-2,by-32,4,20,VC.shirt);px(x-1,by-28,1,1,VC.cardD);px(x-1,by-22,1,1,VC.cardD);
  disc(x-13,by-22,3,'#2a1b2f');disc(x+13,by-22,3,'#2a1b2f');disc(x-13,by-22,2,VC.card);disc(x+13,by-22,2,VC.card);
  drawVakeHead(x,by-39,sleeping,face)}
function drawVakeHead(hx,hy,sleeping,face){const v=L.vake,skin=face||PAL.s;
  disc(hx,hy,8,'#2a1b2f');disc(hx,hy+2,8,'#2a1b2f');disc(hx,hy,7,skin);disc(hx,hy+2,7,skin);px(hx-3,hy-6,4,2,'#ffe0c0');px(hx-6,hy+2,2,1,'#f2b0a0');px(hx+5,hy+2,2,1,'#f2b0a0');
  px(hx-8,hy-2,3,5,VC.grey);px(hx+6,hy-2,3,5,VC.grey);px(hx-8,hy-1,2,2,VC.greyD);
  // ring beard
  px(hx-5,hy+3,11,6,VC.grey);px(hx-2,hy+4,5,2,skin);px(hx-3,hy+2,7,1,VC.grey);
  if(sleeping){px(hx-4,hy-1,3,1,PAL.e);px(hx+2,hy-1,3,1,PAL.e);px(hx-1,hy+4,3,2,PAL.m)}
  else{const ec=v.free?PAL.e:OC.purple;px(hx-3,hy-1,2,2,ec);px(hx+2,hy-1,2,2,ec);px(hx-4,hy-3,3,1,VC.greyD);px(hx+2,hy-3,3,1,VC.greyD);px(hx-1,hy+4,3,1,PAL.m)}
  px(hx,hy+1,2,2,face?'#d86a58':PAL.S)}
function drawChair(x){px(x-24,GY-50,48,46,'#2a1b2f');px(x-23,GY-49,46,44,VC.chair);px(x-19,GY-46,38,26,VC.chairD);
  px(x-27,GY-30,10,26,'#2a1b2f');px(x-26,GY-29,8,24,VC.chair);px(x+17,GY-30,10,26,'#2a1b2f');px(x+18,GY-29,8,24,VC.chair);
  px(x-24,GY-4,4,4,'#2a1b2f');px(x+20,GY-4,4,4,'#2a1b2f');for(let i=x-20;i<x+20;i+=6)px(i,GY-49,1,1,'#ffd27a')}
