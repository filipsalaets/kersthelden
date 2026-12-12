/* ===== game/extras.js =====
   Round 4: mini-bosses (turkey, attic wizard), the jumping snowman, boss contact damage + safe-zone walls,
   new enemies (hat goombas, croquette fryers, falling spiders), falling icicles, and crumbling / sinking platforms.
   Part of the game bundle: index.html joins all game/ files, in the order listed there, into ONE script
   (so every file shares the same variables). Don't load these files on their own.
   Where to tweak: the placement of everything lives in game/levels.js (look for minis:, hz:, 'crumble', 'sink', 'goomba', 'fryer', 'spider'). */

const clampN=(v,a,b)=>Math.max(a,Math.min(b,v));

/* ---------- called every frame from update() ---------- */
function updExtra(){
  const s=STATS[P.hero];
  /* Omi and Vake: contact damage, and a wall so nobody can hide behind them */
  if(L.arena&&(LVL===1||LVL===2)){
    const ob=LVL===1?L.omi:L.vake;
    if(!L.bwall){L.bwall={x:ob.x-6,y:-200,w:30,h:400,k:'inv'};L.solids.push(L.bwall)}
    L.bwall.gone=!!ob.free;
    if(!ob.free&&ob.phase!=='intro'&&overlap(box(),bossBox()))hurt(LVL===2&&ob.mode==='hop'?ob.bx:ob.x)}
  /* the snowman patrols and jumps */
  const sm=L.snowman;if(sm.alive&&!L.arena){
    if(sm.x0===undefined){sm.x0=sm.x;sm.dir=-1;sm.jy=0;sm.vy=0;sm.jt=0;sm.air=false}
    if(!sm.active){if(P.x>2250){sm.active=true;sm.cool=70;sm.jt=0}else{sm.dir=-1}}
    if(sm.active){loopSnd('snowman');
    const hpf=Math.max(0,3-sm.hp),hm=heroMid(); /* 4 hearts now: the first hit doesn't make him tougher yet */
    if(!sm.air){sm.x+=sm.dir*(.45+hpf*.2);if(sm.x<sm.x0-45)sm.dir=1;if(sm.x>sm.x0+25)sm.dir=-1;
      if(++sm.jt>95-hpf*18&&Math.abs(hm-sm.x)<170){sm.air=true;sm.vy=3.5;sm.jt=0;sm.dir=Math.sign(hm-sm.x)||-1;snd('jump')}}
    else{sm.x=clampN(sm.x+sm.dir*1.15,sm.x0-50,sm.x0+25);sm.vy-=GR*.9;sm.jy+=sm.vy;
      if(sm.jy<=0){sm.jy=0;sm.air=false;sm.vy=0;P.shake=Math.max(P.shake,3);burst(sm.x,GY-1,'#ffffff',8);snd('bonk')}}}}
  /* mini-bosses */
  for(const m of L.minis||[]){if(!m.alive)continue;
    if(m.type==='turkey')updTurkey(m);else if(m.type==='wizard')updWizard(m);
    if(miniLive(m)&&overlap(box(),miniBox(m)))hurt(m.x)}
  /* dust balls that left the screen just vanish */
  L.eshots=L.eshots.filter(b=>!(b.t==='dust'&&(b.x<camX-30||b.x>camX+VW+30||b.y<-30)));
  /* crumbling and sinking platforms */
  for(const so of L.solids){
    if(so.k==='crumble'){
      const stand=!so.gone&&P.onG&&overlap({x:P.x,y:P.y+s.h-2,w:s.w,h:4},{x:so.x,y:so.y-1,w:so.w,h:3});
      if(so.st===0&&stand){so.st=1;so.t=0;snd('crunch')}
      else if(so.st===1){so.t++;if(so.t>40){so.st=2;so.t=0;so.gone=true;burst(so.x+so.w/2,so.y+2,LVL===2?'#ff9a3c':'#bfe6ff',12);snd('ice')}}
      else if(so.st===2){so.t++;if(so.t>280){so.st=0;so.gone=false;burst(so.x+so.w/2,so.y+2,'#ffffff',6)}}}
    if(so.k==='sink'){
      if(so.y0===undefined)so.y0=so.y;
      const stand=P.onG&&overlap({x:P.x,y:P.y+s.h-2,w:s.w,h:4},{x:so.x,y:so.y-1,w:so.w,h:3});
      if(stand)so.y=Math.min(so.y0+30,so.y+.3);else so.y=Math.max(so.y0,so.y-.14)}}
  /* falling icicles (or Christmas baubles indoors) */
  for(const h of L.hz||[]){
    if(Math.abs(h.x-heroMid())>230)continue;
    h.t++;
    if(h.st===0){if(h.t>=h.period){h.st=1;h.t=0;h.vy=0;snd('click')}}
    else if(h.st===1){h.vy+=.13;h.fy+=h.vy;
      if(overlap(box(),{x:h.x-2,y:h.fy,w:5,h:10})){hurt(h.x);h.st=2;h.t=0;burst(h.x,h.fy+8,'#bfe6ff',8);continue}
      if(h.fy+10>=h.floor){h.st=2;h.t=0;burst(h.x,h.floor-2,LVL===2?'#e8322e':'#bfe6ff',10);snd('ice')}}
    else if(h.st===2){if(h.t>55){h.st=0;h.t=0;h.fy=h.topY;h.vy=0}}}}

/* ---------- mini-bosses: shared bits ---------- */
function miniLive(m){return m.alive&&m.awake!==false}
function miniBox(m){return {x:m.x-m.w/2,y:m.y-(m.jy||0)-m.h,w:m.w,h:m.h}}
function hitMini(m,kind){if(m.hit>0)return;
  m.hp--;m.hit=36;P.shake=5;snd('bonk');float(m.x-6,m.y-m.h-10,'AU!','#ff9a3c');stars(m.x,m.y-m.h/2);
  burst(m.x,m.y-m.h/2,m.type==='turkey'?'#c8873a':'#9b8f88',12);
  if(m.hp<=0){m.alive=false;L.solids.forEach(so=>{if(so.guard)so.gone=true});L.eshots=L.eshots.filter(b=>!['gravy','dust'].includes(b.t));
    for(let i=0;i<30;i++){const a=Math.random()*Math.PI*2,v=.4+Math.random()*1.4;L.parts.push({x:m.x,y:m.y-m.h/2,vx:Math.cos(a)*v,vy:Math.sin(a)*v-.4,a:40,col:m.type==='turkey'?['#c8873a','#f4cf5a','#4cb86a'][i%3]:['#9b8f88','#c9c2bb','#9b5cff'][i%3],gr:.03})}
    snd('defeat');
    say(null,null,m.type==='turkey'?'De kalkoen is verslagen! Ruik je dat? De weg naar Vake is vrij...':'Prrrt! De zolderwizard is verdwenen in een wolk stof. Het raam kan open!',2800)}
  else if(m.type==='turkey')say(null,null,'GOBBEL-GOBBEL! Hij wordt razend!',1200)}
function minisAlive(){return (L.minis||[]).some(m=>m.alive)}

/* ---------- the roast turkey (level 2) ---------- */
function updTurkey(m){
  if(!m.active){if(P.x>m.x0-115){m.active=true;m.t=0;say(null,null,'Een gebraden kalkoen! Hij rent rond en gooit jus. Raak hem vier keer!',3000)}else return}
  if(m.hit>0)m.hit--;m.t++;loopSnd('turkey');
  const hpf=m.max-m.hp,hm=heroMid();
  if(m.vy!==0||m.jy>0){m.vy-=GR*.85;m.jy+=m.vy;if(m.jy<=0){m.jy=0;m.vy=0}}
  if(m.st==='run'){
    m.x+=m.dir*(1.45+hpf*.35);if(m.x<m.x0){m.x=m.x0;m.dir=1}if(m.x>m.x1){m.x=m.x1;m.dir=-1}
    if(m.t%48===0&&Math.random()<.45)m.dir=Math.sign(hm-m.x)||m.dir;
    if(m.jy===0&&m.t%70===35&&Math.random()<.6){m.vy=2.5}
    if(m.t>200-hpf*25){m.st='gravy';m.t=0;m.dir=Math.sign(hm-m.x)||m.dir}}
  else if(m.st==='gravy'){
    if(m.t===34){const n=hpf>=2?2:1;for(let k=0;k<n;k++)lobX('gravy',m.x+m.dir*14,m.y-26,hm+(k?-1:1)*(Math.random()<.5?-1:1)*(18+Math.random()*34),-2.3-k*.25,.07);snd('throw');float(m.x-14,m.y-44,'JUS!','#ffd93d')}
    if(m.t>70){m.st='run';m.t=0}}}
function drawTurkey(m){
  const f=m.dir,t=m.t,x=m.x,y=m.y-(m.jy||0);
  fE(m.x,GY+.5,14,1.8,'rgba(40,40,110,.2)');
  G.save();G.translate(x+(m.hit>0?Math.sin(m.hit*1.7)*Math.min(1.6,m.hit/8):0),y);G.scale(f,1); /* hit = quick wobble, not a see-through blink */
  const run=m.st==='run',fl=run?Math.sin(t*.9):Math.sin(t*.2)*.3,leg=run?Math.sin(t*.7)*3:0;
  /* tail feathers (behind) */
  [[-.9,'#8f4a1a'],[-.45,'#a85a20'],[0,'#c8873a'],[.45,'#a85a20']].forEach(([a,c])=>{G.save();G.translate(-9,-17);G.rotate(-1.1+a);fE(-9,0,9,3.2,c);G.restore()});
  /* drumsticks */
  fR(-5+leg,-9,3.6,9,1.6,'#c88a4a');fR(2-leg,-9,3.6,9,1.6,'#c88a4a');fE(-3.2+leg,0,3,1.1,'#f2efe6');fE(3.8-leg,0,3,1.1,'#f2efe6');fC(-3.2+leg+.8,-.2,1,'#f2efe6');
  /* body */
  fE(0,-17,13,10,'#a85a1c');fE(1,-19,10.5,6.8,'#d98a3a');fE(2,-21,6,2.8,'rgba(255,230,170,.55)');
  [[-6,-14],[0,-12],[6,-14]].forEach(([a,b])=>fC(a,b,1.1,'#7a3a12'));
  /* parsley garnish */
  fC(-8,-25,2,'#4cb86a');fC(-5.4,-26.5,1.7,'#3d9a58');fC(-10.5,-23.5,1.6,'#4cb86a');
  /* wings flapping */
  G.save();G.translate(-1,-20);G.rotate(-.5-Math.abs(fl)*.9);fE(-5,0,8,3.3,'#8f4a1a');fE(-5,-.8,6,1.6,'#b8702a');G.restore();
  /* neck + head */
  fR(8,-29,4.4,12,2,'#d9a066');fC(11.4,-30,4.6,'#d9a066');fC(10.2,-33.5,1.7,'#4cb86a');
  fPl([14.5,-31,19.5,-29.4,14.5,-28],'#f4b840');fE(14,-27,1.4,3,'#d1202a');
  fC(12.6,-31.6,1.5,'#ffffff');fC(13,-31.4,.75,'#222');sL([10.6,-34.2,14.6,-32.6],'#5a2a0a',1);
  /* gravy boat in hand while charging gravy */
  if(m.st==='gravy'){const wind=m.t<34;G.save();G.translate(15,-16);G.rotate(wind?-.2:.7);fR(-4,-2,8,4,1.6,'#cfd3e6');fPl([4,-2,7,-3,4,0],'#cfd3e6');fE(0,-2,3.2,.8,'#6b3a18');G.restore()}
  G.restore();
  for(let i=0;i<m.hp;i++)heart(m.x-(m.max-1)*3+i*6,y-42,.9,'#ff4d4d')}

/* ---------- the attic wizard (level 3) ---------- */
function updWizard(m){
  /* 4 hearts now; keep the old difficulty range */
  if(!m.awake){if(P.x>m.x0-60){m.awake=true;say(null,null,'Hihihi! Wie stoort mijn zolderstof? Mijn stofballen krijgen jullie nooit te pakken!',3000)}return}
  if(m.hit>0)m.hit--;m.t++;loopSnd('wizard');
  const hpf=Math.min(2,m.max-m.hp),hm=heroMid();
  const tx=clampN(hm+(m.x>hm?1:-1)*75,m.x0,m.x1);
  m.x+=(tx-m.x)*.018+Math.sin(m.t*.031)*.35;m.x=clampN(m.x,m.x0,m.x1);
  m.y=GY-30-(Math.sin(m.t*.045+1)+1)*16;
  m.dir=hm<m.x?-1:1;
  if(--m.cool<=0){
    const sx=m.x+m.dir*10,sy=m.y-m.h+8,tx2=hm,ty2=P.y+STATS[P.hero].h*.5,dx=tx2-sx,dy=ty2-sy,d=Math.hypot(dx,dy)||1,v=1.05+hpf*.25;
    L.eshots.push({t:'dust',x:sx,y:sy,vx:dx/d*v,vy:dy/d*v,g:0});snd('throw');m.cool=125-hpf*20}}
function drawWizard(m){
  if(!m.awake)return;
  const f=m.dir,t=m.t,x=m.x,y=m.y;
  fE(m.x,GY+.5,10,1.6,'rgba(10,10,30,.25)');
  G.save();G.translate(x+(m.hit>0?Math.sin(m.hit*1.7)*Math.min(1.6,m.hit/8):0),y);G.scale(f,1); /* hit = quick wobble, not a see-through blink */
  /* swirl of dust instead of legs */
  for(let i=0;i<5;i++){const a=t*.12+i*1.3,r=3+i*1.2;fC(Math.cos(a)*r*.9,-1+i*1.1+Math.sin(a)*.6,3.2-i*.4,i%2?'rgba(160,150,140,.8)':'rgba(190,182,174,.8)')}
  /* robe */
  fPl([-8,-4,8,-4,5,-19,-5,-19],'#5a3a9a');fPl([-8,-4,-2,-4,-3,-19,-5,-19],'#4a2c84');
  fR(-5.5,-12,11,1.6,.8,'#ffd93d');
  /* arms + staff */
  fR(5,-17,6,2.4,1.2,'#5a3a9a');fR(10,-18,2.6,2.6,1.3,'#efb39b');
  sL([11.5,-3,11.5,-27],'#6b4a2b',1.4);
  const orbR=m.cool<30?2+(30-m.cool)/30*2.4:2;
  G.globalCompositeOperation='lighter';glowAt(11.5,-28,orbR*3.4,.35+.12*Math.sin(t*.2),'255,200,120');G.globalCompositeOperation='source-over';
  fC(11.5,-28,orbR,m.cool<30?'#9a8f88':'#ffe27a');if(m.cool<30)fC(11,-28.4,orbR*.55,'#c9c2bb');
  /* head, beard, hat */
  fC(0,-22,5,'#efb39b');fE(0,-17.6,5,4.8,'#f2f2f7');fE(0,-16.2,3.2,3.6,'#e4e4ee');
  fC(1.8,-23,1.1,'#ffe27a');fC(-1.8,-23,1.1,'#ffe27a');fC(2,-23,.5,'#2a1b2f');fC(-1.6,-23,.5,'#2a1b2f');
  sL([-3.4,-25,-.6,-24.2],'#d8d8e4',1.2);sL([3.4,-25,.6,-24.2],'#d8d8e4',1.2);
  fPl([-7.5,-26,7.5,-26,3,-41,-1,-44],'#5a3a9a');fR(-8,-27.4,16,2.6,1.2,'#3a2470');
  [[-2,-33],[2.6,-37],[1,-30]].forEach(([a,b],i)=>star5(a,b,1.5,'#ffd93d'));
  G.restore();
  for(let i=0;i<m.hp;i++)heart(m.x-(m.max-1)*3+i*6,y-m.h-14,.9,'#ff4d4d')}

/* ---------- new enemies (called from updEnemy2 / drawEnemy2) ---------- */
function lobX(t,sx,sy,tx,vy,g){lob(t,sx,sy,tx,vy,g);const b=L.eshots[L.eshots.length-1];if(b){b.lx=undefined}}
function updEnemyX(e){
  if(e.type==='goomba'){
    e.x+=e.dir*.5;if(e.x<e.min||e.x+e.w>e.max)e.dir*=-1;
    e.cool=(e.cool===undefined?80:e.cool)-1;if(e.throwT>0)e.throwT--;
    const d=heroMid()-(e.x+e.w/2);
    if(!L.arena&&Math.abs(d)<130&&Math.abs(d)>22&&e.cool<=0){e.dir=Math.sign(d)||e.dir;
      lobX('icicle',e.x+e.w/2,e.y,heroMid()+(Math.random()-.5)*16,-2.1,.08);snd('throw');e.cool=150;e.throwT=14}
    return true}
  if(e.type==='fryer'){
    e.cool=(e.cool===undefined?70:e.cool)-1;if(e.fire>0)e.fire--;
    const d=heroMid()-(e.x+e.w/2);e.dir=d<0?-1:1;
    if(!L.arena&&Math.abs(d)<135&&Math.abs(d)>16&&e.cool<=0){
      lobX('croq',e.x+e.w/2,e.y,heroMid()+(Math.random()-.5)*44,-2.5,.08);snd('pew');e.cool=165;e.fire=16}
    return true}
  if(e.type==='spider'){
    const cxs=e.x+e.w/2,d=heroMid()-cxs;
    if(e.st==='hang'){e.y=5+Math.sin(e.t*.07)*2;e.tw=0;
      if(Math.abs(d)<72){e.st='drop';e.vy=0;e.ax=e.x;e.k=0;snd('click')}}
    else if(e.st==='drop'){e.k=(e.k||0)+1;e.vy=Math.min(e.vy+.12,2.3);e.y+=e.vy;e.x=e.ax+Math.sin(e.k*.15)*Math.min(15,e.k*.45); /* swings down on its thread like a pendulum */
      const ft=groundTop(e.x+e.w/2)-e.h;
      if(e.y>=ft){e.y=ft;e.st='crawl';e.pause=60;burst(cxs,e.y+e.h,'#c9a77a',5);snd('pff')}}
    else if(e.st==='crawl'){const sp=Math.sign(d)||1;e.dir=sp;if(e.pause>0)e.pause--;else if(Math.abs(d)>6)e.x+=sp*.55;e.x=clampN(e.x,e.min-30,e.max+30)}
    return true}
  return false}
function drawEnemyX(e){
  if(e.type==='goomba'){drawGoomba(e);return true}
  if(e.type==='fryer'){drawFryer(e);return true}
  if(e.type==='spider'){drawSpider(e);return true}
  return false}
function drawGoomba(e){
  const x=e.x+e.w/2,b=e.y+e.h,t=e.t||0,wk=Math.sin(t*.35)*1.6,d=e.dir;
  fE(x,GY+.4,7,1.3,'rgba(40,40,110,.2)');
  /* feet */
  fE(x-3.2+wk,b-.8,3,1.5,'#3a2418');fE(x+3.2-wk,b-.8,3,1.5,'#3a2418');
  /* body */
  fE(x,b-6,7.2,6,'#8a5a2b');fE(x,b-5,6,4.5,'#b07a3c');fE(x,b-3.4,4.6,2.6,'#e8c898');
  /* santa hat */
  fPl([x-6,b-10,x+6,b-10,x+d*8,b-17],'#d1202a');fR(x-7,b-11.6,14,3,1.4,'#ffffff');fC(x+d*8,b-17,1.9,'#ffffff');
  /* angry face */
  fC(x-2.6,b-7,1.7,'#ffffff');fC(x+2.6,b-7,1.7,'#ffffff');fC(x-2.6+d*.6,b-6.8,.8,'#222');fC(x+2.6+d*.6,b-6.8,.8,'#222');
  sL([x-4.6,b-9.4,x-1.2,b-8],'#3a2418',1);sL([x+4.6,b-9.4,x+1.2,b-8],'#3a2418',1);
  fPl([x-1.5,b-3.4,x-.4,b-1.8,x+.7,b-3.4],'#ffffff');
  /* throwing arm with icicle */
  if(e.throwT>0){fR(x+d*5,b-11,2.4,6,1.2,'#8a5a2b');fPl([x+d*6.2-1.4,b-12,x+d*6.2+1.4,b-12,x+d*6.2,b-19],'#bfe6ff')}}
function drawFryer(e){
  const x=e.x,y=e.y,t=P.t,hot=e.cool<26||e.fire>0;
  fE(x+8,GY+.4,9,1.4,'rgba(40,40,110,.2)');
  fR(x,y+5,16,11,2.2,'#9ba7b3');fR(x+8,y+5,8,11,1.4,'rgba(11,35,64,.1)');fR(x+1,y+6,14,2,1,'#c8d2dc');
  fR(x+1.5,y+1.5,13,5,1.4,'#4d5763');
  if(hot){G.globalCompositeOperation='lighter';glowAt(x+8,y+3,12,.35+.1*Math.sin(t*.3),'255,150,60');G.globalCompositeOperation='source-over';fE(x+8,y+3,5.2,1.6,'#ffb04a')}
  else fE(x+8,y+3.2,5.2,1.4,'#d98a2a');
  /* basket handle */
  sL([x+13,y+2,x+17.5,y-2],'#4d5763',1.2);fC(x+17.8,y-2.2,1.3,'#d1202a');
  /* face */
  fC(x+5,y+11,1.6,'#ffffff');fC(x+11,y+11,1.6,'#ffffff');fC(x+5+e.dir*.5,y+11.2,.8,'#222');fC(x+11+e.dir*.5,y+11.2,.8,'#222');
  sL([x+3,y+8.6,x+6.4,y+9.8],'#4d5763',1);sL([x+13,y+8.6,x+9.6,y+9.8],'#4d5763',1);
  /* popping croquette + steam */
  if(e.fire>0)fR(x+5,y-3-(16-e.fire)*.4,6,3.2,1.6,'#c8873a');
  for(let i=0;i<2;i++){const k=((t*.8+i*20)%40)/40;G.globalAlpha=(1-k)*.5;fC(x+6+i*4+Math.sin(k*6)*1.2,y-1-k*8,1.2+k*1.4,'#ffffff');G.globalAlpha=1}}
function drawSpider(e){
  const x=e.x+e.w/2,t=e.t||0,bodyY=e.y+6,crawl=e.st==='crawl',len=e.h-6;
  if(!crawl)sL([x,-8,x,bodyY-2],'rgba(255,255,255,.6)',.5);
  const tw=e.tw>0&&e.st==='hang'?Math.sin(t*2)*.6:0;
  G.save();G.translate(x+tw,bodyY);
  const w=crawl?Math.sin(t*.5):Math.sin(t*.2)*.4;
  const paused=crawl&&e.pause>0;
  for(const pass of[0,1])for(const sd of[-1,1])for(let i=0;i<4;i++){const wob=paused?0:(i%2?w:-w)*1.2,kx=sd*(6.5+i*1.2),ky=-4.5+i*.4+wob*.5,fx=sd*(9+i*2),fy=crawl?len-(i%2?-wob:wob)*.8:len*(.55+i*.1)+wob;
    sL([sd*2.5,0,kx,ky,fx,fy],pass?'#2a1b2f':'#b9a6e0',pass?1.1:2.3)}
  fE(0,.5,6.4,5.6,'#b9a6e0');fE(0,.5,5,4.2,'#2a1b2f');fE(-.3,-.8,3.2,2,'#4a3a5a');fC(3,-1.5,2.1,'#2a1b2f');fC(2.2,-2.4,1.1,'#ff3d3d');fC(4,-1.6,1,'#ff3d3d');
  G.restore()}
function drawEshotX(b){
  if(b.t==='icicle'){G.save();G.translate(b.x,b.y);G.rotate(Math.atan2(b.vy,b.vx||.01)+(b.vx<0?Math.PI:0));
    if(b.vx<0)G.scale(1,-1);fPl([-4,-1.5,4.5,0,-4,1.5],'#bfe6ff');fPl([-4,-1.5,4.5,0,-1,-.3],'#ffffff');G.restore();return true}
  if(b.t==='croq'){G.save();G.translate(b.x,b.y);G.rotate(P.t*.25);fR(-3.2,-2,6.4,4,2,'#c8873a');fR(-2.4,-1.6,3.6,1.2,.6,'#e8b060');fC(1,.6,.5,'#8a5a1c');G.restore();return true}
  if(b.t==='gravy'){G.save();G.translate(b.x,b.y);G.rotate(Math.atan2(b.vy,b.vx));fE(-1,0,3.8,2.5,'#6b3a18');fE(.6,-.7,1.5,.8,'rgba(255,220,160,.6)');fE(-3.6,0,1.4,1,'#6b3a18');G.restore();return true}
  if(b.t==='dust'){const t=P.t;[[0,0,3.4,'#8a7f78'],[-1.6,.8,2.6,'#a39a92'],[1.5,-1,2.4,'#b9b0a8'],[0,1.6,2,'#8a7f78']].forEach(([a,c,r,col],i)=>{const an=t*.15+i*1.7;fC(b.x+a+Math.cos(an)*.6,b.y+c+Math.sin(an)*.6,r,col)});return true}
  return false}

/* ---------- extra drawing (from draw()) ---------- */
function drawExtra(){
  for(const h of L.hz||[]){
    if(h.x<camX-12||h.x>camX+VW+12)continue;
    const shake=h.st===0&&h.t>h.period-38?Math.sin(h.t*2.2)*1:0,x=h.x+shake;
    if(LVL===2){
      fR(h.x-5,h.topY-3,10,3,1.2,'#8a6a3a');sL([x,h.topY,x,h.fy+2],'#6b5a4a',.6);
      if(h.st!==2){fR(x-1.6,h.fy,3.2,2.4,1,'#f4cf5a');fC(x,h.fy+6.4,4.6,'#d8302a');fC(x-1.4,h.fy+5,1.3,'rgba(255,255,255,.55)')}}
    else{
      fR(h.x-6,h.topY-3,12,3.6,1.6,'#e8f6ff');
      if(h.st!==2){fPl([x-2.6,h.fy,x+2.6,h.fy,x,h.fy+10.5],'#bfe6ff');fPl([x-2.6,h.fy,x-.4,h.fy,x-.6,h.fy+8],'#ffffff')}}}
  for(const m of L.minis||[]){if(!m.alive)continue;if(m.type==='turkey')drawTurkey(m);else if(m.type==='wizard')drawWizard(m)}}

function drawSolidX(s){
  if(s.k!=='crumble'&&s.k!=='sink')return false;
  const x=s.x+(s.st===1?(Math.random()-.5)*1.4:0),y=s.y+(s.st===1?Math.random()*.5:0),w=s.w;
  if(LVL===2){
    px(x,y,w,6,'#2a1b2f');px(x+1,y+1,w-2,4,s.k==='sink'?'#3d8bff':'#ff9a3c');px(x+1,y+1,w-2,1,s.k==='sink'?'#8fc0ff':'#ffd93d');
    for(let i=x+5;i<x+w-3;i+=7)px(i,y+2,2,2,'#ffffff')}
  else{
    px(x,y,w,6,'#2a1b2f');px(x+1,y+1,w-2,4,s.k==='sink'?'#8ec6e6':'#b9e2f6');px(x+1,y,w-2,2,'#f2fbff');
    if(s.k==='crumble'&&s.st===1){px(x+w*.3,y+1,1,4,'#2a1b2f');px(x+w*.6,y+2,1,3,'#2a1b2f')}}
  if(s.k==='sink'){px(x+3,y+6,2,2,'rgba(255,255,255,.4)');px(x+w-5,y+7,2,1,'rgba(255,255,255,.3)')}
  return true}

/* test hooks (used by the headless checks, harmless in the game) */
window.__X={hitMini,miniBox,updExtra,enterVake,enterHouse,enterGrem,hurt,get HOUSE(){return HOUSE},get ARENA(){return ARENA},get WORLD(){return WORLD}};
