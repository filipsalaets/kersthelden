/* ===== game/gremlin-fight-tweaks.js =====
   Later tweaks: rockets, plush toys, the 3-hero Gremlin fight, respawn, lava, aiming.
   Part of the game bundle: index.html joins all game/ files, in the order listed there, into ONE script
   (so every file shares the same variables). Don't load these files on their own. */
/* ================= round 2 tweaks: rockets, plush everywhere, new Gremlin fight ================= */
ONEWAY.push('iceledge');
function updEnemy2(e){
  if(updEnemyX(e))return;
  if(e.type==='robo'){e.x+=e.dir*.4;if(e.x<e.min||e.x+e.w>e.max){e.dir*=-1;e.x=Math.max(e.min,Math.min(e.max-e.w,e.x))}
    e.cool=(e.cool===undefined?60:e.cool)-1;if(e.fire>0)e.fire--;const d=heroMid()-(e.x+e.w/2);
    if(!L.arena&&Math.abs(d)<100){e.dir=Math.sign(d)||e.dir;if(e.cool<=0){L.eshots.push({t:'rocket',x:e.x+e.w/2+e.dir*6,y:GY-5,vx:e.dir*1.5,vy:0,g:0,life:44});snd('pew');e.cool=140;e.fire=12}}}
  if(e.type==='pancake'){e.vy+=.15;e.y+=e.vy;const fl=e.g-e.h;
    if(e.y>=fl){e.y=fl;e.vy=0;if(e.t%70===0)e.vy=-3}else{e.x+=e.dir*.7;if(e.x<e.min||e.x+e.w>e.max)e.dir*=-1}
    e.cool=(e.cool||0)-1;
    if(e.cool<=0&&e.vy===0&&!L.arena){const d=heroMid()-(e.x+e.w/2);
      if(Math.abs(d)<120){lob('syrup',e.x+e.w/2,e.y-1,heroMid()+(Math.random()-.5)*10,-2.2,.08);snd('pew');e.cool=150;e.dir=Math.sign(d)||1}else e.cool=30}}}

function drawPlush(p){const x=p.x,y=GY-(p.hugged&&P.t%40<20?1:0);fE(x,GY,5,1,'rgba(0,0,0,.15)');
  if(!p.hugged){glowAt(x,y-5,10,.12+.05*Math.sin(P.t*.08+x),'255,150,200')}
  if(p.k==='teddy'){fC(x-3.5,y-9,1.8,'#a0805a');fC(x+3.5,y-9,1.8,'#a0805a');fE(x,y-3.5,4.5,3.8,'#a0805a');fC(x,y-7.5,3.6,'#b08e66');fE(x,y-6.6,1.6,1.1,'#e8d0b0');fC(x,y-7,.6,'#3a2a2a');fC(x-1.3,y-8.4,.5,'#3a2a2a');fC(x+1.3,y-8.4,.5,'#3a2a2a');fE(x,y-3,2,2,'#c8a888')}
  if(p.k==='unicorn'){fE(x,y-3.5,5,3.4,'#fff');fC(x+3.5,y-7,2.8,'#fff');fPl([x+4,y-9.5,x+5.6,y-14,x+5.4,y-9.2],'#f4cf5a');fE(x+1.5,y-8.5,1.6,2.6,'#f07ab0');fE(x-4.5,y-4,1.5,2.5,'#9b5cff');
    fC(x+4.5,y-7.3,.5,'#3a2a2a');[-3,-1,1,3].forEach(d=>fR(x+d-.6,y-1.5,1.2,1.5,.5,'#fff'))}
  if(p.k==='burger'){fE(x,y-7,4.8,2.8,'#e0a050');fR(x-5,y-5.5,10,1.4,.7,'#4cb86a');fR(x-5,y-4.4,10,1.8,.8,'#7a3a20');fR(x-4.8,y-2.8,9.6,2.2,1,'#e0a050');fC(x-1.5,y-7.5,.5,'#3a2a2a');fC(x+1.5,y-7.5,.5,'#3a2a2a')}
  if(p.k==='hotdog'){fR(x-5.5,y-5,11,4,2,'#e0a050');fR(x-6,y-6,12,2.6,1.3,'#c8463a');sL([x-4,y-6.5,x-2,y-5.5,x,y-6.5,x+2,y-5.5,x+4,y-6.5],'#f4cf5a',.6);fC(x-1.5,y-3,.5,'#3a2a2a');fC(x+1.5,y-3,.5,'#3a2a2a')}
  if(p.k==='maya'){fE(x,y-3.4,4.6,3.4,'#e8893a');fC(x,y-7.6,3.4,'#e8893a');fPl([x-3.2,y-9,x-2.6,y-12.4,x-.8,y-10],'#e8893a');fPl([x+3.2,y-9,x+2.6,y-12.4,x+.8,y-10],'#e8893a');
    sL([x+4,y-2,x+6.5,y-4.5,x+6,y-7],'#e8893a',1.2);sL([x-2,y-6,x-2,y-5],'#c8641e',.5);fC(x-1.2,y-7.8,.55,'#3a2a2a');fC(x+1.2,y-7.8,.55,'#3a2a2a');fC(x,y-6.8,.45,'#f07ab0');fE(x,y-2.8,2.2,1.8,'#fff3e6')}
  if(p.k==='penguin'){fE(x,y-4.5,4.2,4.8,'#2b3150');fE(x,y-4,2.8,3.8,'#fff');fC(x,y-9.5,3,'#2b3150');fE(x,y-9,1.9,1.6,'#fff');fPl([x-.8,y-8.6,x+.8,y-8.6,x,y-7.4],'#f4a23a');
    fC(x-.8,y-9.6,.45,'#2b2b2b');fC(x+.8,y-9.6,.45,'#2b2b2b');fE(x-1.6,y-.2,1.4,.6,'#f4a23a');fE(x+1.6,y-.2,1.4,.6,'#f4a23a');fR(x-3.2,y-7.3,6.4,1.3,.6,'#e8322e')}
  if(p.hugged&&P.t%60<30)heart(x,y-16,.7,'#ff5fa2')}

/* Gremlin fight v2: Conner's targets → cookie jar → Robin knocks it down → Dad while he cries */
const TG=[[[34,-11],[100,-11],[78,-45],[130,-73],[150,-24]],[[22,-45],[120,-11],[62,-73],[160,-45],[90,-24]],[[140,-11],[44,-24],[150,-73],[24,-73],[112,-45]]];
function setTargets(r){L.tg=TG[Math.min(r,2)].map(([x,y])=>({x:ARENA+x,y:GY+y,hit:false,pop:0}))}
function gremBox(){const g=L.grem,h=g.phase==='cry'?44:62;return {x:g.x-18,y:GY-h,w:36,h}}
function showJar(){const j=L.gjar;j.st='on';j.y=GY-84;j.vy=0;burst(j.x,j.y,'#ffffff',12);snd('jar');float(j.x-24,j.y-18,'KOEKJESPOT!','#ffd93d');
  if(!L.grem.told.jar){L.grem.told.jar=1;say('robin','fight',T('grem.jar'),3000)}}
function updJar(){const j=L.gjar;if(j.st==='fall'){j.vy+=.15;j.y+=j.vy;if(j.y>=GY-8){j.st='broke';j.t=0;j.y=GY-8;P.shake=8;snd('crash');burst(j.x,GY-6,'#c98a4a',18);burst(j.x,GY-6,'#cfe8f5',12);float(j.x-14,GY-28,'KRAK!','#ffd93d');gPhase('cry')}}
  if(j.st==='broke'&&++j.t>300)j.st='off'}
function shotL3(sh){if(sh.t==='dart')for(const t of L.tg)if(!t.hit&&Math.hypot(sh.x-t.x,sh.y-t.y)<8.5){t.hit=true;t.pop=24;snd('coin');const n=L.tg.filter(q=>q.hit).length;float(t.x-6,t.y-8,n+'/5','#ffd93d');burst(t.x,t.y,'#ffd93d',8);return true}
  const j=L.gjar;if(sh.t==='tomato'&&j.st==='on'&&Math.hypot(sh.x-j.x,sh.y-j.y)<10){j.st='fall';j.vy=-.8;snd('bonk');burst(sh.x,sh.y,'#e8f6ff',8);return true}
  return false}
function hitGrem(){const g=L.grem;if(g.free||g.hit>0)return;const k=HITK;
  if(g.phase==='cry'&&k==='broom'){g.hp--;g.hit=40;P.shake=8;snd('bonk');float(g.x-6,GY-60,'AU!','#ff9a3c');burst(g.x,GY-30,'#7cb555',14);
    if(g.hp<=0){freeGrem();return}g.round++;say('grem','mad',g.hp<=1?T('grem.hit2'):T('grem.hit1'),2200);gPhase('refill');return}
  g.hit=12;snd('pff');float(g.x-8,GY-66,'PFF!','#cfd3e6');
  if(g.phase==='cry'){if(!g.told.broom){g.told.broom=1;say('dad','fight',T('grem.broomhint'),2600)}}
  else if(k==='dart'&&!g.told.dart){g.told.dart=1;say('conner','fight',T('grem.dartwrong'),2200)}
  else if(k==='tomato'&&g.phase==='jar'&&!g.told.tj){g.told.tj=1;say('robin','fight',T('grem.tomatowrong'),2000)}
  else if(!g.told.str){g.told.str=1;say('dad','fight',T('grem.strong'),2000)}}
function updateGrem(){const g=L.grem;if(g.hit>0)g.hit--;if(g.throwT>0)g.throwT--;g.t++;(L.tg||[]).forEach(t=>{if(t.pop>0)t.pop--});updJar();if(g.free)return;
  const ph=g.phase,r=Math.min(2,g.round);
  if(ph==='intro'){if(g.t===1)say('grem','spell',LINES.grem.spell,2600);
    if(g.t===170)say('dad','fight',T('grem.intro'),3800);
    if(g.t>=360){setTargets(0);gPhase('targets')}}
  if(ph==='targets'||ph==='jar'){const every=ph==='jar'?200:165-r*16;
    if(g.t%every===every-1){g.n=(g.n||0)+1;const dist=[50,95,140][g.n%3];lob('cookie',g.x-16,GY-46,g.x-16-dist,-2-r*.2,.06+r*.014);snd('throw');g.throwT=14}
    if(r>=1&&g.t%(500-r*70)===250){P.shake=7;snd('bonk');[-1,1].forEach(d=>L.eshots.push({t:'wave',x:g.x+d*20,y:GY-3,vx:d*(1.6+r*.3),vy:0,g:0}));float(g.x-14,GY-72,'STAMP!','#ffd93d')}}
  if(ph==='targets'&&L.tg.length&&L.tg.every(t=>t.hit)){showJar();gPhase('jar');P.hearts=Math.min(3,P.hearts+1)}
  if(ph==='cry'){if(g.t===1){float(g.x-26,GY-74,'BUHUUU!','#7fd0ff');if(!g.told.cry){g.told.cry=1;say('robin','fight',T('grem.cry'),2800)}}
    if(g.t%40===0)snd('pff');if(g.t>600){float(g.x-30,GY-74,'NOG EEN POT!','#ffd93d');showJar();gPhase('jar')}}
  if(ph==='refill'){if(g.t===20)float(g.x-30,GY-74,'NOG MEER KOEKJES!','#ffd93d');
    if(g.t>=80){setTargets(g.round);gPhase('targets');say('conner','fight',g.round===1?T('grem.round2'):T('grem.round3'),2400)}}}

function drawGrem(){if(!L.arena)return;const g=L.grem,sx=gremFace(),t=P.t,ph=g.phase;
  if(!g.free){G.globalAlpha=.12+.05*Math.sin(t*.08);fE(g.x,GY-30,40,36,'#7cb555');G.globalAlpha=1}
  fE(g.x,GY+.5,18,2.2,'rgba(10,30,60,.3)');
  const o={t,ex:g.free?'happy':null,cry:ph==='cry',sit:ph==='cry',cookie:!g.free&&ph!=='cry'&&!(ph==='refill'&&g.t<20),armR:0,tilt:0};
  if(g.throwT>0)o.armR=-1.6+(14-g.throwT)/14*2.2;
  if(g.free)o.armR=-2.4+Math.sin(t*.2)*.2;
  gremAt(g.x+(g.hit>0?Math.sin(g.hit*1.7)*Math.min(1.6,g.hit/8):0),GY+.4,sx,o); /* hit = a quick wobble (it used to blink semi-transparent) */
  if(!g.free)for(let i=0;i<g.hp;i++)heart(g.x-6+i*6,GY-74,.9,ph==='cry'?'#ff4d4d':'#7cb555')}
function drawL3Ledge(s){fR(s.x,s.y,s.w,s.h,2,'rgba(170,220,245,.95)');fR(s.x,s.y,s.w,1.6,1,'#e8f8ff');for(let i=s.x+3;i<s.x+s.w-2;i+=6)fPl([i,s.y+s.h,i+3,s.y+s.h,i+1.5,s.y+s.h+2.6],'#cfeefc')}

/* ================= round 3 tweaks ================= */
function respawn(){P.stuck=0;P.x=L.checks[P.check];P.vx=P.vy=0;P.hearts=3;P.inv=90;P.kb=0;P.aim=false;
  if(L.arena){P.y=GY-STATS[P.hero].h;camX=ARENA;L.eshots=L.eshots.filter(b=>b.t==='wave'?false:Math.abs(b.x-P.x)>40)}else{P.y=10;camX=Math.max(0,P.x-100)}
  if(LVL===3&&!L.arena&&L.chase.on&&!L.chase.gone){L.chase.x=Math.max(P.x+150,960);L.eshots=[]}
  say(null,null,T('gen.respawn'),2400)}
function drawRocket(b){const d=Math.sign(b.vx)||1;G.save();G.translate(b.x,b.y);G.scale(d,1);G.rotate(Math.atan2(b.vy,Math.abs(b.vx)));
  fE(-4.6,0,1.6+Math.random()*1.2,.9,'#ffd93d');fE(-4,0,1,.6,'#ff9a3c');fR(-3.2,-1.3,6,2.6,1.3,'#e0262b');fPl([2.6,-1.3,4.8,0,2.6,1.3],'#cfd3e6');
  fPl([-3,-1.3,-4.4,-2.6,-1.6,-1.3],'#4d5763');fPl([-3,1.3,-4.4,2.6,-1.6,1.3],'#4d5763');fC(.2,-.2,.6,'#fff');G.restore()}
function drawCap(b){G.save();G.translate(b.x,b.y);G.rotate(P.t*.3);fR(-1.8,-3.4,3.6,6.4,1.3,'#7a4b1a');fR(-.9,-5.6,1.8,2.6,.6,'#7a4b1a');fR(-1,-6.4,2,1.1,.4,'#cfd3e6');
  fR(-1.8,-1.2,3.6,2,0,'#f4e6c8');fR(-1.2,-3,.7,4.6,.3,'rgba(255,255,255,.35)');G.restore()}
function lavaTop(){return GY+2}
function drawLava(){const T=lavaTop();for(const sp of L.spikes){G.globalCompositeOperation='lighter';glowAt(sp.x+sp.w/2,T,sp.w*.45,.15);G.globalCompositeOperation='source-over';
  fR(sp.x,T,sp.w,VH-T,0,'#d8471f');G.beginPath();G.moveTo(sp.x,T+2);for(let i=0;i<=sp.w;i+=6)G.lineTo(sp.x+i,T-.5-Math.sin(i*.25+P.t*.08)*1.1);G.lineTo(sp.x+sp.w,T+4);G.lineTo(sp.x,T+4);G.fillStyle='#ff7a2a';G.fill();
  for(let i=0;i<6;i++){const k=((P.t*.7+i*40)%120)/120,bx=sp.x+((i*53)%sp.w);G.globalAlpha=1-k;fC(bx,T-k*6,.8+k*1.2,'#ffd93d')}G.globalAlpha=1;
  for(let i=sp.x+5;i<sp.x+sp.w;i+=17)fE(i+((P.t>>3)%4),T+8+(i%7),2.5,.7,'#ffb04a')}}
function star5(x,y,R,c){G.beginPath();for(let i=0;i<10;i++){const r=i%2?R*.45:R,a=-Math.PI/2+i*Math.PI/5;i?G.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r):G.moveTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}G.closePath();G.fillStyle=c;G.fill()}
function drawGck(){if(!L.arena)return;const j=L.gjar,t=P.t;
  fR(j.x-13,GY-71,26,3,1.5,'#cfeefc');fPl([j.x-10,GY-68,j.x-6,GY-68,j.x-8,GY-64],'#cfeefc');fPl([j.x+6,GY-68,j.x+10,GY-68,j.x+8,GY-64],'#cfeefc');
  if(j.st==='on'||j.st==='fall'){if(j.st==='on')glowAt(j.x,j.y,16,.25+.1*Math.sin(t*.12),'255,220,120');G.save();G.translate(j.x,j.y);G.rotate(j.st==='fall'?j.y*.05:0);G.scale(.7,.7);drawJar(0,0);G.restore()}
  if(j.st==='broke'){G.globalAlpha=Math.min(1,(300-j.t)/60);[[-7,-1,.4],[5,0,-.6],[-2,1,1.1],[9,1,.2]].forEach(([dx,dy,a])=>{G.save();G.translate(j.x+dx,GY-2+dy);G.rotate(a);fPl([-2,0,2,-1,1,2],'rgba(207,232,245,.9)');G.restore()});
    [[-4,0],[2,1],[6,-.5],[-9,.5]].forEach(([dx,dy])=>{fC(j.x+dx,GY-2+dy,2,'#c98a4a');fC(j.x+dx+.5,GY-2+dy,.5,'#4a2a1a')});G.globalAlpha=1}
  (L.tg||[]).forEach((q,i)=>{if(!q.hit){const w=Math.sin(t*.08+i)*.08;G.save();G.translate(q.x,q.y);G.rotate(w);glowAt(0,0,9,.22+.08*Math.sin(t*.1+i),'255,90,90');
      star5(0,.4,5.4,'#8e1a1a');star5(0,0,5,'#e8322e');star5(-.6,-.7,2.2,'rgba(255,255,255,.35)');G.restore()}
    else if(q.pop>0){const s=1+(24-q.pop)*.06;G.globalAlpha=q.pop/24;star5(q.x,q.y,5*s,'#ffd93d');G.globalAlpha=1}
    else{G.globalAlpha=.3;star5(q.x,q.y,3.4,'#ffd93d');G.globalAlpha=1}});
  const g=L.grem;if(!g.free&&g.phase==='targets'&&L.tg.length){const n=L.tg.filter(q=>q.hit).length;fR(ARENA+6,VH-15,52,11,5.5,'rgba(20,30,60,.65)');star5(ARENA+13,VH-9.5,3.4,'#e8322e');
    G.font='600 7px Fredoka, sans-serif';G.fillStyle='#fff';G.fillText('Sterren '+n+'/5',ARENA+19,VH-7)}}
function drawAim(){const hp=handPos(),v=tomatoV();let x=hp.x,y=hp.y,vx=v.vx,vy=v.vy,ring=null;const jar=LVL===3&&L.arena&&L.gjar.st==='on'?L.gjar:null;
  for(let i=0;i<90;i++){x+=vx;y+=vy;vy+=.12;for(const bl of L.bells)if(!bl.hit&&Math.hypot(x-bl.x,y-bl.y)<11)ring={x:bl.x,y:bl.y-1,r:9};
    if(jar&&Math.hypot(x-jar.x,y-jar.y)<10)ring={x:jar.x,y:jar.y,r:12};
    if(collides({x:x-1,y:y-1,w:2,h:2})||y>VH)break;
    if(i%4===0){const bk=(Math.floor(P.t/6)+i/4)%2;fC(x,y,1.1,'rgba(42,27,47,.55)');fC(x,y,.75,bk?'#ffffff':'#ff7a7a')}}
  sL([x-2.5,y,x+2.5,y],'#fff',.8);sL([x,y-2.5,x,y+2.5],'#fff',.8);
  if(ring){G.strokeStyle='rgba(255,255,255,.9)';G.lineWidth=.9;G.beginPath();G.arc(ring.x,ring.y,ring.r,0,7);G.stroke()}
  const s=STATS[P.hero];for(let i=0;i<ANG.length;i++)fC(P.x+s.w/2-6+i*3,P.y-6,1,i<=P.ang?'#ffd93d':'rgba(255,255,255,.3)')}
function updateL3(){const s=STATS[P.hero];
  if(!L.arena){const c=L.chase;
    if(!c.on&&P.x>780){c.on=true;c.x=Math.max(P.x+170,960);snd('look');say(null,null,T('l3.chase'),2600)}
    if(c.on&&!c.gone){c.t++;const home=P.x>ARENA-260,tgt=home?ARENA+12:Math.min(ARENA-40,P.x+150);c.run=c.x<tgt-2;if(c.run)c.x+=home?1.6:Math.min(2.2,(tgt-c.x)*.05);
      if(home&&!c.bye){c.bye=1;float(c.x-30,GY-62,'KOM MAAR, ALS JE DURFT!','#a8e06a');snd('look')}
      if(c.x>=ARENA+10){c.gone=true;P.shake=4;snd('door')}
      if(!home&&P.x<ARENA-620&&c.t%150===75&&c.x-P.x<230){lob('cookie',c.x-8,GY-40,c.x-8-[45,85,125][(c.t/150|0)%3],-2,.06);snd('throw');float(c.x-18,GY-62,'HIHIHI!','#a8e06a')}}
    if(P.x+s.w/2>ARENA-16&&P.onG&&(c.gone||!c.on))enterGrem()}
  else updateGrem()}
function drawL3Front(){const t=P.t;
  if(camX<800)for(let x=Math.max(40,Math.floor(camX/23)*23);x<Math.min(790,camX+VW);x+=23)fC(x+((x*7)%9),GY-.6,.7,'#c98a4a');
  const c=L.chase;if(!L.arena&&c.on&&!c.gone){const onRoof=L.solids.some(q=>q.k==='floor'&&q.x<=c.x&&c.x<q.x+q.w);const jy=onRoof?0:-14;
    const fade=c.x>ARENA-20?Math.max(0,(ARENA+10-c.x)/30):1;G.globalAlpha=fade;
    fE(c.x,GY+.5,14,1.8,'rgba(10,10,40,.3)');gremAt(c.x,GY+jy+.4,-1,{t,walk:c.run,cookie:true,armR:(c.t%150>=60&&c.t%150<76)?-1.4:0},.17*(.6+.4*fade));
    fR(c.x+8,GY+jy-30,10,9,1,'#e85a4c');fR(c.x+12,GY+jy-30,2,9,0,'#f4cf5a');fR(c.x+4,GY+jy-24,9,8,1,'#4f8fe0');G.globalAlpha=1}
  if(L.arena)drawGck()}
