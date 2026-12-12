/* ===== game/core.js =====
   Engine: constants, hero stats, collisions, sound triggers, dialogue box, attacks, input, physics/update, game flow.
   Part of the game bundle: index.html joins all game/ files, in the order listed there, into ONE script
   (so every file shares the same variables). Don't load these files on their own. */
/* ---------- game ---------- */
const VW=256,VH=144,GR=0.2,GY=118;let HOUSE=2440,WORLD=2756,ARENA=2500,LVL=1;const ONEWAY=['log','shelf','mover','tramp','crumble','sink'];
const cv=document.getElementById('game'),cx=cv.getContext('2d');cx.imageSmoothingEnabled=false;
const STATS={dad:{ox:8,w:12,h:35,speed:1.1,jump:3.1},robin:{ox:9,w:11,h:30,speed:1.35,jump:3.5,dbl:true},conner:{ox:8,w:10,h:26,speed:1.35,jump:3.2,dbl:true}};
const ORDER=['dad','robin','conner'];
function px(x,y,w,h,c){cx.fillStyle=c;cx.fillRect(Math.round(x),Math.round(y),w,h)}
function pattern(rows,map,x,y){rows.forEach((r,j)=>{for(let i=0;i<r.length;i++){const c=map[r[i]];if(c)px(x+i,y+j,1,1,c)}})}
function overlap(a,b){return a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y}

/* level */
let L,P,camX=0,started=false,won=false;
let SIGNS=SIGNS1;
const solids=()=>L.solids.filter(s=>!s.gone&&!ONEWAY.includes(s.k));
const collides=b=>solids().some(s=>overlap(b,s));
function box(){const s=STATS[P.hero];return {x:P.x,y:P.y,w:s.w,h:s.h}}

/* sound */
let ac=null,muted=false;

/* dialogue box */
const dlg=document.getElementById('dlg'),dP=document.getElementById('dP'),dT=document.getElementById('dT');let msg=null,shown='';
function say(hero,ex,txt,ms){msg={hero,ex,txt,until:P.t+ms*1.5/16.7}}

/* actions */
function spriteX(){const s=STATS[P.hero],H=HEROES[P.hero];return P.dir>0?P.x-s.ox:P.x-(H.w-s.ox-s.w)}
function spriteY(){const s=STATS[P.hero];return P.y+s.h-HEROES[P.hero].feet-1}

const ANG=[12,28,45,60,75],TSPD=4.2;
function tomatoV(){const a=ANG[P.ang]*Math.PI/180;return {vx:Math.cos(a)*TSPD*P.dir,vy:-Math.sin(a)*TSPD}}
function throwTomato(){const hp=handPos(),v=tomatoV();P.straight=false;L.shots.push({t:'tomato',x:hp.x,y:hp.y,vx:v.vx,vy:v.vy,g:.12});snd('throw');P.atk=14;P.cool=16}
/* Robin: a quick tap of X throws a snowball straight ahead at hand height */
function throwStraight(){const hp=handPos();P.straight=true;L.shots.push({t:'tomato',x:hp.x,y:P.y+STATS.robin.h-14,vx:4.6*P.dir,vy:0,g:0});snd('throw');P.atk=10;P.cool=14}
function panAngle(){const f=18-P.pan;if(f<4)return -2.0-f*.15;if(f<9){const k=(f-4)/5;return -2.45+k*k*3.45}return 1.0}

function stars(x,y){for(let i=0;i<8;i++){const a=i/8*Math.PI*2;L.parts.push({x,y,vx:Math.cos(a)*1.4,vy:Math.sin(a)*1.4,a:16,col:i%2?'#ffd93d':'#ffffff',gr:0})}}
const smBox=sm=>({x:sm.x-10,y:GY-44-(sm.jy||0),w:21,h:44});
function jump(){if(P.stuck>0){P.stuck-=12;snd('pff');return}const s=STATS[P.hero];
  if(P.onG||(P.air<6&&P.jumps===0)){P.vy=-s.jump;P.onG=false;P.jumps=1;snd('jump')}
  else if(s.dbl&&P.jumps<2){P.vy=-s.jump;P.jumps=2;snd('jump');burst(P.x+5,P.y+s.h,'#ffffff',6)}}
function attack(){if(P.cool>0)return;const hp=handPos();
  if(P.hero==='dad'){P.pan=18;P.panHit=false;P.cool=24}
  if(P.hero==='robin'){P.xHeld=1;return}
  if(P.hero==='conner'){P.atk=14;P.cool=20;L.shots.push({t:'dart',x:hp.x,y:hp.y+3,vx:3.6*P.dir,vy:-.1,g:.01});snd('pew')}}
function release(){if(P.aim){P.aim=false;P.xHeld=0;throwTomato()}else if(P.xHeld>0&&P.hero==='robin'){P.xHeld=0;throwStraight()}}
function trySwitch(k){if(k===P.hero||won)return;const o=STATS[P.hero],n=STATS[k];
  const mid=P.x+o.w/2,feet=P.y+o.h;let nb=null;
  for(const dx of [0,-1,1,-2,2,-3,3,-4,4,-5,5,-6,6,-8,8]){const t={x:Math.round(mid-n.w/2)+dx,y:feet-n.h,w:n.w,h:n.h};if(!collides(t)&&t.x>=0&&t.x+t.w<=WORLD){nb=t;break}}
  if(!nb){say(null,null,T('gen.tight'),1400);snd('hit');return}
  P.hero=k;P.x=nb.x;P.y=nb.y;P.pan=0;P.atk=0;P.aim=false;
  for(let i=0;i<14;i++){const a=i/14*Math.PI*2;L.parts.push({x:mid,y:feet-n.h/2,vx:Math.cos(a)*.9,vy:Math.sin(a)*.9,a:22,col:i%2?'#ffd93d':'#ffffff',gr:0})}
  snd('sw');say(k,L.arena&&!bossFree()?'fight':'happy',L.arena&&!bossFree()?LINES[k].fight:LINES[k].happy,1800)}
function cycle(d){trySwitch(ORDER[(ORDER.indexOf(P.hero)+d+3)%3])}
function burst(x,y,col,n){for(let i=0;i<n;i++)L.parts.push({x,y,vx:(Math.random()-.5)*2,vy:-Math.random()*1.8,a:24+Math.random()*10|0,col,gr:.1})}
function float(x,y,txt,col){L.texts.push({x,y,txt,col,a:45})}
function hurt(srcX){if(P.inv>0)return;P.hearts--;const soft=(LVL===3)||L.spikes.some(sp=>P.x>sp.x-60&&P.x<sp.x+sp.w+60);P.inv=soft?130:90;P.kb=soft?4:12;P.kbDir=P.x+5<srcX?-1:1;P.vy=soft?-1.5:-2.2;snd('hit');
  if(P.hearts<=0){respawn();return}say(P.hero,'mad',LINES[P.hero].mad,1600)}

function ringBell(b){if(b.hit)return;b.hit=true;b.swing=60;if(b.style==='jar')snd('crunch');else{snd('ding');setTimeout(()=>snd('gate'),250)} /* the kitchen jar is hit, not a bell: no ding and no gate */
  P.shake=8;float(b.x-10,b.y-10,b.style==='jar'?'KRAK!':'DING!','#ffd93d');
  if(b.act==='gate'){L.gate=1;say('robin','fight',T('l1.gate'),2000)}
  if(b.act==='bridge'){L.bridge=1;say('robin','fight',LVL===2?T('l2.bridge'):T('gen.bridge'),2000)}
  if(b.act==='jar'){L.jar=1;say('robin','fight',T('l2.jar'),2000)}}
function spikeHit(){P.vy=-3.6;P.onG=false;P.jumps=1;if(P.inv>0)return;P.hearts--;P.inv=90;snd('hit');float(P.x-4,P.y-6,'AU!','#ff9a3c');
  if(P.hearts<=0){respawn();return}say(P.hero,'mad',LINES[P.hero].mad,1600)}
function lob(t,sx,sy,tx,vy,g){const dy=(GY-4)-sy,T=(-vy+Math.sqrt(vy*vy+2*g*dy))/g;tx=Math.max(camX+6,Math.min(camX+VW-6,tx));const vx=(tx-sx)/T;
  const dh=(GY-38)-sy,Th=(-vy+Math.sqrt(Math.max(0,vy*vy+2*g*dh)))/g,hx=sx+vx*Th;
  L.eshots.push({t,x:sx,y:sy,vx,vy,g,lx:tx,za:Math.min(tx,hx)-5,zb:Math.max(tx,hx)+5})}
function heroMid(){return P.x+STATS[P.hero].w/2}
function bossOn(){return L.arena&&!bossFree()}
function bossBox(){return LVL===1?omiBox():LVL===3?gremBox():vakeBox()}
function hitBoss(){if(LVL===1)hitOmi();else if(LVL===3)hitGrem();else hitVake()}
function bossFree(){return LVL===1?L.omi.free:LVL===3?L.grem.free:L.vake.free}
function bossT(){return LVL===1?L.omi.t:LVL===3?L.grem.t:L.vake.t}
function groundTop(x){let t=GY;for(const so of L.solids)if(['ground','stump','floor','counter','block','box'].includes(so.k)&&!so.gone&&x>=so.x&&x<so.x+so.w&&so.y<t)t=so.y;return t}
function hitSnowman(){const s=L.snowman;if(!s.alive||s.hit>0)return;s.hp--;s.hit=24;snd('bonk');float(s.x-6,GY-56,'AU!','#ff9a3c');
  if(s.hp<=0){s.alive=false;burst(s.x,GY-20,'#ffffff',30);snd('defeat');say(null,null,T('l1.snowman'),2600)}}
function killEnemy(e){e.alive=false;burst(e.x+4,e.y+6,({ginger:'#b8682a',sock:'#ffffff',bauble:'#e8322e',sprout:'#4c9a3c',soldier:'#d23a3a',pancake:'#e8b25a',ball:'#3d8bff'}[e.type]||'#ffffff'),12);float(e.x-4,e.y-4,'POEF!','#ffd93d');snd('defeat')}

/* input */
const keys={};
addEventListener('keydown',e=>{if(e.target.tagName==='BUTTON'&&(e.key===' '||e.key==='Enter'))return;const k=e.key;
  if(!started){if(k==='Enter'||k===' '){start(1);e.preventDefault()}if(k==='2'){start(2)}if(k==='3'){start(3)}return}
  if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' ','Tab'].includes(k))e.preventDefault();
  keys[k]=true;if(e.repeat)return;
  if(k==='r'||k==='R'){restart();return}if(won&&(k==='n'||k==='N')&&LVL<3){start(LVL+1);return}if(k==='m'||k==='M'){muted=!muted;sndBtn();return}if(won)return;
  if(P.aim){if(k==='ArrowUp'||k==='w'||k==='W'){P.ang=Math.min(ANG.length-1,P.ang+1);snd('click')}if(k==='ArrowDown'||k==='s'||k==='S'){P.ang=Math.max(0,P.ang-1);snd('click')}return}
  if(k===' '||k==='ArrowUp'||k==='w'||k==='W')jump();
  if(k==='x'||k==='X'||k==='z'||k==='Z')attack();
  if(k==='Tab')cycle(e.shiftKey?-1:1);
  if(k==='1')trySwitch('dad');if(k==='2')trySwitch('robin');if(k==='3')trySwitch('conner')});
addEventListener('keyup',e=>{keys[e.key]=false;if(started&&!won&&P&&'xXzZ'.includes(e.key)&&e.key.length===1)release();if((e.key===' '||e.key==='ArrowUp'||e.key==='w')&&P&&P.vy<-1.4)P.vy=-1.4});
addEventListener('blur',()=>{for(const k in keys)keys[k]=false;if(P)P.aim=false});

/* update */
function moveHero(){const s=STATS[P.hero];let b;
  if(P.onMover&&P.onG)P.x+=P.onMover.dx||0;P.onMover=null;
  P.x+=P.vx;b=box();for(const so of solids())if(overlap(b,so)){
    if(so.k==='box'&&P.hero==='dad'&&P.onG&&P.vx>0){const nb={x:so.x+P.vx,y:so.y,w:so.w,h:so.h};if(!L.solids.some(o=>o!==so&&!o.gone&&!ONEWAY.includes(o.k)&&overlap(nb,o))){so.x+=P.vx;if(P.t%14===0)snd('pff');continue}}
    P.x=P.vx>0?so.x-s.w:so.x+so.w;b=box()}
  P.x=Math.max(0,Math.min(WORLD-s.w,P.x));
  const prevFeet=P.y+s.h;P.vy=Math.min(P.vy+GR,4.5);P.y+=P.vy;P.onG=false;b=box();
  for(const lg of L.solids)if(ONEWAY.includes(lg.k)&&!lg.gone&&P.vy>=0&&prevFeet<=lg.y+1&&overlap(b,lg)){P.y=lg.y-s.h;P.vy=0;P.onG=true;P.jumps=0;if(lg.k==='mover')P.onMover=lg;if(lg.k==='tramp'){P.vy=-5.8;P.onG=false;P.jumps=1;lg.boing=10;snd('jump')}b=box()}
  for(const so of solids())if(overlap(b,so)){if(P.vy>0){P.y=so.y-s.h;if(so.k==='tramp'){P.vy=-5.8;P.jumps=1;so.boing=10;snd('jump');b=box();continue}P.onG=true;P.jumps=0}else P.y=so.y+so.h;P.vy=0;b=box()}
  P.air=P.onG?0:P.air+1;if(P.y>VH+30)respawn()}
function update(force){if(window.__pause&&!force)return;P.t++;if(!started||won)return;const s=STATS[P.hero];if(P.shake>0)P.shake--;if(P.freeze>0){P.freeze--;return}
  if(P.kb>0){P.kb--;P.vx=P.kbDir*1.8}else{const ix=(keys.ArrowRight||keys.d||keys.D?1:0)-(keys.ArrowLeft||keys.a||keys.A?1:0);P.vx=(P.aim||P.stuck>0)?0:ix*s.speed;if(P.stuck>0)P.stuck-=ix?3:1;if(ix&&!P.aim)P.dir=ix;if(P.aim&&ix)P.dir=ix}
  if(LVL>=2)preMoveL2();
  moveHero();
  {const fb={x:P.x+1,y:P.y+s.h-3,w:s.w-2,h:3};for(const sp of L.spikes)if(overlap(fb,{x:sp.x,y:GY-4,w:sp.w,h:4}))spikeHit()}
  ['atk','cool','inv'].forEach(k=>{if(P[k]>0)P[k]--});
  if(P.pan>0){P.pan--;if(P.pan===13)snd('swoosh');const th=panAngle();if(P.pan<=13&&P.pan>=8){const pp=panPos();L.parts.push({x:pp.x,y:pp.y,vx:(Math.random()-.5)*.6,vy:-Math.random()*.5,a:18,col:Math.random()<.5?'#dfe8ff':'#a9afd8',gr:0})}
    if(P.pan<=12&&th>-0.6&&th<1.0){const hb={x:P.dir>0?P.x+s.w-2:P.x-20,y:P.y,w:22,h:30};let hit=false;
      for(const c of solids())if((c.k==='crate'||c.k==='ice'||c.k==='tblock')&&overlap(hb,c)){L.solids.filter(o=>o.grp===c.grp).forEach(o=>{o.gone=true;burst(o.x+8,o.y+8,c.k==='ice'?'#bfe6ff':'#b07a3c',10)});float(c.x-4,c.y-6,c.k==='ice'?'KRAK!':'BONK!','#ffd93d');hit=true;break}
      for(const e of L.enemies)if(e.alive&&overlap(hb,e)){killEnemy(e);hit=true}
      const sm=L.snowman;if(!P.panHit&&sm.alive&&overlap(hb,smBox(sm))){P.panHit=true;hitSnowman();hit=true}
      for(const m of L.minis||[])if(!P.panHit&&miniLive(m)&&overlap(hb,miniBox(m))){P.panHit=true;hitMini(m,'broom');hit=true}
      if(!P.panHit&&bossOn()&&overlap(hb,bossBox())){P.panHit=true;HITK='broom';hitBoss();hit=true}
      if(hit&&!P.panHit2){P.panHit2=true;P.freeze=4;P.shake=6;snd('bonk');const pp=panPos();stars(pp.x,pp.y)}}
    if(P.pan===0)P.panHit2=false}
  // player shots
  L.shots=L.shots.filter(sh=>{sh.x+=sh.vx;sh.y+=sh.vy;sh.vy+=sh.g;const b={x:sh.x-2,y:sh.y-2,w:4,h:4};if(LVL===3&&L.arena&&shotL3(sh))return false;
    for(const bl of L.bells)if(sh.t==='tomato'&&!bl.hit&&Math.hypot(sh.x-bl.x,sh.y-bl.y)<11){ringBell(bl);burst(sh.x,sh.y,'#e8f6ff',8);return false}
    for(const e of L.enemies)if(e.alive&&overlap(b,e)){killEnemy(e);return false}
    if(bossOn()&&overlap(b,bossBox())){HITK=sh.t;hitBoss();burst(sh.x,sh.y,sh.t==='tomato'?'#e8f6ff':'#ff9a3c',8);return false}
    const sm=L.snowman;if(sm.alive&&overlap(b,smBox(sm))){hitSnowman();burst(sh.x,sh.y,sh.t==='tomato'?'#e8f6ff':'#ff9a3c',8);return false}
    for(const m of L.minis||[])if(miniLive(m)&&overlap(b,miniBox(m))){hitMini(m,sh.t);burst(sh.x,sh.y,sh.t==='tomato'?'#e8f6ff':'#ff9a3c',8);return false}
    if(collides(b)||sh.y>VH+10||sh.x<camX-20||sh.x>camX+VW+20){burst(sh.x,sh.y,sh.t==='tomato'?'#e8f6ff':'#ff9a3c',6);if(sh.t==='tomato')snd('crunch');return false}
    return true});
  // enemies
  for(const e of L.enemies){if(!e.alive)continue;e.t=(e.t||0)+1;
    if(e.type==='ginger'){e.x+=e.dir*.35;if(e.x<e.min||e.x+e.w>e.max)e.dir*=-1}
    if(e.type==='sock'){e.vy+=.15;e.y+=e.vy;const fl=e.g-e.h;if(e.y>=fl){e.y=fl;e.vy=0;if(e.t%60===0)e.vy=-2.9}else{e.x+=e.dir*.8;if(e.x<e.min||e.x+e.w>e.max)e.dir*=-1}}
    if(!['ginger','sock','bauble'].includes(e.type))updEnemy2(e);
    if(e.type==='bauble'){e.x+=e.dir*.4;if(e.x<e.min||e.x+e.w>e.max)e.dir*=-1;e.y=e.baseY+Math.sin(e.t*.05)*14;e.cool=(e.cool===undefined?90:e.cool)-1;{const d=heroMid()-(e.x+e.w/2);if(!L.arena&&Math.abs(d)<110&&Math.abs(d)>14&&e.cool<=0){L.eshots.push({t:'rocket',x:e.x+e.w/2,y:e.y+e.h-2,vx:Math.sign(d)*1.3,vy:1.05,g:0,life:80});snd('pew');e.cool=170}}}
    if(overlap(box(),e))hurt(e.x+4)}
  // snowman
  const sm=L.snowman;if(sm.alive){if(sm.hit>0)sm.hit--;const d=(P.x+5)-sm.x;
    if(sm.active!==false&&Math.abs(d)<170&&--sm.cool<=0){sm.cool=110;const dir=Math.sign(d)||-1;sm.n=(sm.n||0)+1;lob('snow',sm.x+dir*10,GY-32,sm.x+dir*[30,65,100][sm.n%3],-2,.06)}
    if(overlap(box(),smBox(sm)))hurt(sm.x)}
  updExtra();
  L.eshots=L.eshots.filter(b=>{b.x+=b.vx;b.y+=b.vy;b.vy+=b.g;if(LVL===3&&L.arena&&b.t==='cookie'&&L.solids.some(q=>q.k==='iceledge'&&overlap({x:b.x-2,y:b.y-2,w:4,h:4},q))){burst(b.x,b.y,'#c98a4a',7);snd('crunch');return false}if(b.life!==undefined&&--b.life<=0){burst(b.x,b.y,'#ff9a3c',10);burst(b.x,b.y,'#ffd93d',6);snd('boom');return false}const bb=b.t==='crab'?{x:b.x-3,y:b.y-3,w:6,h:6}:b.t==='wave'?{x:b.x-3,y:GY-5,w:6,h:4}:{x:b.x-2,y:b.y-2,w:4,h:4};
    if(overlap(bb,box())){if(b.t==='syrup'){stick();return false}hurt(b.x);burst(b.x,b.y,'#ffffff',6);return false}
    if(b.t==='syrup'&&(collides(bb)||b.y>=GY-1)){(L.puddles=L.puddles||[]).push({x:b.x,y:Math.min(b.y+1,GY),t:360});snd('splat');return false}if(collides(bb)||b.y>VH){if(b.t==='cap')snd('crash');burst(b.x,b.y,b.t==='crab'?'#ff6b6b':'#ffffff',5);return false}return true});
  if(LVL!==2)updPlush();bossTaunts();if(LVL===3)updateL3();else if(LVL===2)updateL2();else updateDoorAndBoss();
  // gate + bell
  if(L.gate>0&&L.gate<60){L.gate++;if(L.gate%6===0)P.shake=Math.max(P.shake,2);if(L.gate===24)L.solids.find(o=>o.k==='bars').gone=true}
  L.bells.forEach(b=>{if(b.swing>0)b.swing--});
  if(L.bridge>0&&L.bridge<30){L.bridge++;if(L.bridge===30){const br=L.solids.find(o=>o.k==='bridge');br.gone=false;P.shake=8;snd('bonk');burst(br.x+br.w/2,GY,'#ffffff',16)}}
  // checkpoints
  L.checks.forEach((x,i)=>{if(i>P.check&&P.x>=x){P.check=i;snd('candy');float(x-14,GY-40,'ZUURSTOKJE!','#ffffff')}});
  // present
  if(L.present.alive&&bossFree()&&bossT()>120&&overlap(box(),L.present))win();
  L.parts=L.parts.filter(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=p.gr;return --p.a>0});
  L.texts=L.texts.filter(t=>{t.y-=.3;return --t.a>0});
  // messages: timed first, then nearby sign
  if(msg&&P.t>msg.until)msg=null;
  const near=SIGNS.find(sg=>Math.abs(P.x+s.w/2-sg.x)<26);
  dlg.classList.toggle('top',L.arena||(P.y+s.h)/VH>0.56);dlg.classList.toggle('high',!!L.arena);showDlg(msg||(near?{txt:near.txt}:null));
  // camera
  if(L.arena){camX=ARENA}else{const target=P.x+s.w/2-VW*.42+P.dir*20;camX+=(target-camX)*.08;camX=Math.max(0,Math.min(ARENA-2-VW,camX))}}

/* backgrounds */
let seed=7;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
function layer(w,trees,col,snow,base,hmin,hvar){const c=document.createElement('canvas');c.width=w;c.height=VH;const b=c.getContext('2d');
  for(let i=0;i<trees;i++){const x=Math.floor(rnd()*w),h=hmin+Math.floor(rnd()*hvar);
    for(let y=0;y<h;y++){const ww=Math.floor((y%10+y*0.45)/1.4)+1;b.fillStyle=(y%10<2&&y>3)?snow:col;b.fillRect(x-ww,base-h+y,ww*2+1,1)}
    b.fillStyle='#3b2a2a';b.fillRect(x-1,base,3,4)}return c}
const sky=document.createElement('canvas');sky.width=VW;sky.height=VH;(function(){const b=sky.getContext('2d');
  ['#141a3a','#1b2350','#243066','#2e3d7a','#3a4c8a','#3a4c8a','#3a4c8a','#3a4c8a'].forEach((c,i)=>{b.fillStyle=c;b.fillRect(0,i*18,VW,18)});
  b.fillStyle='#fff8d6';for(let i=0;i<40;i++)b.fillRect(Math.floor(rnd()*VW),Math.floor(rnd()*72),1,1);
  b.fillStyle='#fff3c4';b.beginPath();b.arc(214,24,9,0,7);b.fill();b.fillStyle='#1b2350';b.beginPath();b.arc(219,20,8,0,7);b.fill()})();
const back=layer(VW+WORLD*.3|0,26,'#22324f','#5d6f9a',GY-4,32,14),front=layer(VW+WORLD*.6|0,22,'#1d4a3c','#c9d6f5',GY,44,14);
const flakes=[...Array(70)].map(()=>({x:rnd()*VW,y:rnd()*VH,v:.2+rnd()*.5,d:rnd()*6}));

/* drawing */
const GINGER=["..ooooo..",".oKKKKKo.",".oKwKwKo.",".oKKKKKo.",".oKwwwKo.","..oKKKo..","ooKKKKKoo","oKKKRKKKo","ooKKKKKoo",".oKKRKKo.",".oKKoKKo.",".oKo.oKo.",".oo...oo."];
const GMAP={o:'#2a1b2f',K:'#b8682a',w:'#ffffff',R:'#ff4d4d'};
const HEART=[".RR.RR.","RRRRRRR","RRRRRRR",".RRRRR.","..RRR..","...R..."];
function drawSolidPx(s){const x=s.x,y=s.y,w=s.w,h=s.h;
  if(s.k==='ground'){px(x,y,w,h,'#dfe8ff');px(x,y,w,2,'#ffffff');px(x,y+2,1,h,'#9fb0dd');px(x+w-1,y+2,1,h,'#9fb0dd');
    for(let i=x+5;i<x+w-5;i+=13)px(i,y+6+((i*7)%14),5,1,'#b9c6ec')}
  if(s.k==='log'){px(x,y,w,h,'#2a1b2f');px(x+1,y+1,w-2,h-2,'#7a4b2a');px(x+1,y+3,w-2,1,'#5c3820');px(x,y-1,w,2,'#ffffff')}
  if(s.k==='crate'){px(x,y,16,16,'#2a1b2f');px(x+1,y+1,14,14,'#b07a3c');px(x+1,y+5,14,1,'#8a5a2b');px(x+1,y+10,14,1,'#8a5a2b');
    for(let i=0;i<12;i++){px(x+2+i,y+2+i,1,1,'#8a5a2b');px(x+13-i,y+2+i,1,1,'#8a5a2b')}}
  if(s.k==='pillar'){px(x,y,w,h,'#2a1b2f');px(x+1,y,w-2,h-1,'#6c7396');for(let j=y+4;j<y+h;j+=6)px(x+1,j,w-2,1,'#545a7d');px(x,y+h-2,w,2,'#ffffff')}
  if(s.k==='stump'){px(x,y,w,h,'#2a1b2f');px(x+1,y+1,w-2,h-1,'#7a4b2a');for(let j=y+6;j<y+h;j+=7)px(x+3,j,1,3,'#5c3820');px(x+w-4,y+9,1,4,'#5c3820');
    px(x+1,y+1,w-2,3,'#c49060');px(x+3,y+2,w-6,1,'#9a6a3a');px(x,y-1,w,2,'#ffffff')}
  if(s.k==='ice'){px(x,y,16,16,'#2a1b2f');px(x+1,y+1,14,14,'#9fd3f0');px(x+1,y+1,14,4,'#d6f0ff');px(x+2,y+6,2,6,'#e8f8ff');px(x+9,y+7,1,5,'#7ab6db');px(x+10,y+11,3,1,'#7ab6db')}
  if(s.k==='bridge'){px(x,y,w,h,'#2a1b2f');px(x+1,y+1,w-2,h-2,'#7a4b2a');for(let i=x+6;i<x+w;i+=8)px(i,y+1,1,h-2,'#5c3820');px(x,y-1,w,2,'#ffffff')}
  if(LVL===2&&drawSolid2(s))return;
  if(s.k==='rock'){px(x,y,w,h,'#2a1b2f');px(x+1,y,w-2,h-1,'#5d6890');for(let i=0;i<9;i++)px(x+6+(i*29)%(w-14),y+200+(i*37)%80,6,3,'#4b557a');
    for(let i=x+2;i<x+w-4;i+=7){px(i,y+h,3,2,'#ffffff');px(i+1,y+h+2,1,2,'#ffffff')}}}

function ball(x,y,r,fl){disc(x,y,r+1,'#2a1b2f');disc(x,y,r,fl?'#ffd0d0':'#c9d6f5');disc(x-1,y-1,r-1,fl?'#ffe4e4':'#ffffff')}

function disc(x0,y0,r,col){x0=Math.round(x0);y0=Math.round(y0);for(let y=-r;y<=r;y++){const w=Math.floor(Math.sqrt(r*r-y*y)+.3);px(x0-w,y0+y,2*w+1,1,col)}}

const SOCK=["oooooo..","oWWWWo..","oRRRRo..","oWeWeo..","oWWWWo..","oRRRRo..","oWWWWooo","oWWWWWWo","oRRRRRRo",".oooooo."];
const BAUBLE=["...oyo...","..oyyyo..",".ooooooo.","oRlRRRRRo","olRoRoRRo","oRReReRRo","oRRmmmRRo",".oRRRRRo.","..ooooo.."];
function patternFlip(rows,map,x,y,flip){const w=rows[0].length;rows.forEach((r,j)=>{for(let i=0;i<r.length;i++){const c=map[r[i]];if(c)px(x+(flip?w-1-i:i),y+j,1,1,c)}})}

const HEADS={dad:6,robin:5,conner:5};

/* flow */
const ovStart=document.getElementById('ovStart'),ovWin=document.getElementById('ovWin');

function restart(){buildLevel();ovWin.hidden=true;if(started)say(null,null,T('gen.restart'),1500)}
document.getElementById('bStart').onclick=()=>start(1);document.getElementById('bStart2').onclick=()=>start(2);document.getElementById('bAgain').onclick=()=>{restart();cv.focus()};document.getElementById('bNext').onclick=()=>start(LVL+1);
const bSnd=document.getElementById('bSound');function sndBtn(){bSnd.textContent=muted?'Geluid aan (M)':'Geluid uit (M)';bSnd.setAttribute('aria-pressed',muted)}
bSnd.onclick=()=>{muted=!muted;sndBtn();cv.focus()};
document.getElementById('bFull').onclick=()=>{const el=document.getElementById('screen');try{const r=el.requestFullscreen&&el.requestFullscreen();if(r&&r.catch)r.catch(()=>{})}catch(e){}cv.focus()};

buildLevel();
let last=performance.now(),acc=0;
/* safety net: an error in one frame is logged and shown in a small red note, instead of freezing the whole game for good */
let errNote=null,errSeen={};
function logErr(e,where){const m=(e&&e.message||String(e));console.error('Kersthelden fout ('+where+'):',e);
  try{if(!errNote){errNote=document.createElement('div');errNote.style.cssText='position:fixed;left:6px;bottom:6px;z-index:99;max-width:70vw;padding:4px 8px;font:12px monospace;color:#fff;background:rgba(160,20,30,.85);border-radius:4px;pointer-events:none';document.body.appendChild(errNote)}
    errNote.textContent='Fout ('+where+'): '+m+(e&&e.stack?' @ '+String(e.stack).split('\n')[1].trim().slice(-60):'');clearTimeout(errNote._t);errNote._t=setTimeout(()=>{errNote.textContent=''},12000)}catch(x){}}
function loop(now){acc+=Math.min(100,now-last);last=now;
  try{while(acc>=16.67){update();acc-=16.67}}catch(e){acc=0;logErr(e,'update')}
  try{draw()}catch(e){logErr(e,'draw')}
  requestAnimationFrame(loop)}
requestAnimationFrame(loop);
window.__G={get P(){return P},get L(){return L},get LVL(){return LVL},keys,trySwitch,attack,jump,start,update,portrait,get won(){return won}};
