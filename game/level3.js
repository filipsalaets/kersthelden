/* ===== game/level3.js =====
   Level 3 gameplay and art: attic, rooftop chase, the Gremlin and his ice cave.
   Part of the game bundle: index.html joins all game/ files, in the order listed there, into ONE script
   (so every file shares the same variables). Don't load these files on their own. */
/* ================= LEVEL 3: attic, rooftop chase, the Gremlin's ice cave ================= */
let HITK='';
LINES.grem={spell:'Hihihi! Alle cadeautjes en koekjes zijn van MIJ!',mad:'MIJN KOEKJE! Buhuu!',happy:'Sorry... ik wilde gewoon ook een koekje en een cadeautje. Mag ik meevieren?'};

/* Gremlin logic */
const GK=.2;
function gremFace(){const g=L.grem;return (P.x+5)<g.x?1:-1}
function nosePos(){const g=L.grem,sx=gremFace();return {x:g.x+(318-300)*GK*sx,y:GY+(142-340)*GK}}

function gPhase(p){L.grem.phase=p;L.grem.t=0}

function freeGrem(){const g=L.grem;g.free=true;g.t=0;L.eshots=[];P.shake=12;snd('win');L.gck=null;
  for(let i=0;i<60;i++){const a=Math.random()*Math.PI*2,v=.5+Math.random()*2;L.parts.push({x:g.x,y:GY-36,vx:Math.cos(a)*v,vy:Math.sin(a)*v,a:50,col:['#ffd93d','#7cb555','#ffffff','#ff5fa2'][i%4],gr:0})}
  say('grem','happy',LINES.grem.happy,3600);setTimeout(()=>{if(LVL===3&&L.grem.free)say('dad','happy',T('grem.end'),3200)},3800);L.present.alive=true}
function enterGrem(){L.arena=true;const s=STATS[P.hero];P.x=ARENA+14;P.y=GY-s.h;P.vx=P.vy=0;P.dir=1;P.aim=false;
  L.checks.push(ARENA+14);P.check=L.checks.length-1;camX=ARENA;snd('door');gPhase('intro');L.chase.gone=true}

/* Gremlin drawing (design coordinates: centre 300, ground 340) */
function gremFig(o){const t=o.t||0,cry=o.cry||o.ex==='mad',happy=o.ex==='happy',sit=!!o.sit,wl=o.walk?Math.sin(t*.35)*7:0;
  if(sit){fE(250,328,30,14,'#4f8a31',-.35);fE(350,328,30,14,'#4f8a31',.35)}
  else{fE(270,324-Math.max(0,wl),24,16,'#4f8a31');fE(330,324-Math.max(0,-wl),24,16,'#4f8a31');
    [[252,332-Math.max(0,wl)],[264,336-Math.max(0,wl)]].forEach(([a,b])=>fPl([a,b,a-3,b+9,a+5,b+4],'#f2efe6'));[[342,336-Math.max(0,-wl)],[354,332-Math.max(0,-wl)]].forEach(([a,b])=>fPl([a,b,a+3,b+9,a-5,b+4],'#f2efe6'))}
  G.save();if(sit)G.translate(0,26);
  rot(300,190,o.tilt||0,()=>sP('M276 60 L262 30 M268 44 L250 40 M272 52 L262 62 M324 60 L338 30 M332 44 L350 40 M328 52 L338 62','#8a5a2b',7));
  rot(300,190,o.tilt||0,()=>sP('M264 34 L258 24 M336 34 L342 24','#8a5a2b',5));
  fE(300,245,78,72,'#5c9a3a');[[230,215],[226,245],[232,275],[252,300],[280,314],[320,314],[348,300],[368,275],[374,245],[370,215]].forEach(([a,b])=>fC(a,b,16,'#5c9a3a'));
  fP('M300 175 Q380 180 388 245 Q386 305 300 320 Z','rgba(29,58,16,.15)');fE(300,258,42,44,'#7cb555');
  rot(360,220,o.armR||0,()=>{G.strokeStyle='#5c9a3a';G.lineWidth=24;G.lineCap='round';G.beginPath();G.moveTo(360,220);G.quadraticCurveTo(392,248,386,286);G.stroke();
    fPl([378,292,376,304,384,296],'#f2efe6');fPl([386,294,388,306,392,295],'#f2efe6');fPl([394,290,400,300,398,288],'#f2efe6')});
  rot(240,222,cry?-.9:0,()=>{G.strokeStyle='#5c9a3a';G.lineWidth=24;G.lineCap='round';G.beginPath();G.moveTo(240,222);G.quadraticCurveTo(215,236,206,252);G.stroke();
    if(o.cookie){fC(190,258,25,'#d9a560');fC(196,264,25,'rgba(191,138,72,.35)');[[180,248,3],[196,246,2.5],[186,262,3.2],[200,264,2.6],[178,268,2.2],[192,276,2.6],[205,252,2]].forEach(([a,b,r])=>fC(a,b,r,'#5a3418'))}
    fC(208,256,14,'#5c9a3a');fPl([198,246,190,242,198,250],'#f2efe6');fPl([196,256,187,256,196,260],'#f2efe6');fPl([198,266,190,270,200,268],'#f2efe6')});
  rot(300,190,o.tilt||0,()=>{
    fPl([252,118,196,80,250,140],'#5c9a3a');fPl([244,120,210,92,244,132],'rgba(233,138,160,.6)');fPl([348,118,404,80,350,140],'#4f8a31');fPl([356,120,390,92,356,132],'rgba(233,138,160,.6)');
    fC(300,125,60,'#5c9a3a');[[256,86],[280,70],[300,66],[320,70],[344,86]].forEach(([a,b])=>fC(a,b,14,'#5c9a3a'));fC(244,148,13,'#5c9a3a');fC(356,148,13,'#5c9a3a');
    fP('M300 66 Q362 72 360 128 Q356 176 300 185 Z','rgba(29,58,16,.13)');
    fE(238,124,4.5,6,'#3a1f1f');fE(362,124,4.5,6,'#3a1f1f');const ww=Math.sin(t*.15)*.25;
    rot(239,124,ww,()=>{sP('M239 124 q-14 -2 -18 -14 q-4 -12 -14 -13','#e98aa0',5);fC(207,96,1.3,'#2b2b2b')});
    rot(361,124,-ww,()=>{sP('M361 124 q14 -2 18 -14 q4 -12 14 -13','#e98aa0',5);fC(393,96,1.3,'#2b2b2b')});
    if(cry){sP('M266 116 Q278 108 290 116 M310 116 Q322 108 334 116','#2f5a1c',4);const k=(t*1.5)%34;fE(270,124+k,3.5,5,'rgba(127,208,255,.9)');fE(330,124+(k+17)%34,3.5,5,'rgba(127,208,255,.9)')}
    else{fE(278,115,14,11,'#f6d34a');fE(322,115,14,11,'#f6d34a');fC(281,117,5.5,happy?'#5a3418':'#d1202a');fC(319,117,5.5,happy?'#5a3418':'#d1202a');fC(281,117,2.3,'#2b0a0a');fC(319,117,2.3,'#2b0a0a');
      if(!happy){fPl([260,96,296,108,294,114,258,103],'#2f5a1c');fPl([340,96,304,108,306,114,342,103],'#2f5a1c')}else sP('M262 98 Q278 92 292 98 M308 98 Q322 92 338 98','#2f5a1c',4)}
    if(cry){fE(300,172,24,18,'#2a1a14');fPl([284,158,288,166,292,158],'#fff');fPl([308,158,312,166,316,158],'#fff')}
    else if(happy){fP('M266 156 Q300 190 334 156 Q300 170 266 156 Z','#2a1a14');fPl([290,162,294,170,298,163],'#fff');fPl([302,163,306,170,310,162],'#fff')}
    else{fP('M262 152 Q300 166 338 152 Q300 192 262 152 Z','#2a1a14');['268,154.2 276,156.3 272,160.5','280,157 288,158.6 284,164.5','312,158.6 320,157 316,164.5','324,156.3 332,154.2 328,160.5','290,171.2 298,171.9 294,164','302,171.9 310,171.2 306,164'].forEach(p=>fPl(p.split(/[ ,]/).map(Number),'#fff'))}
    if(o.glow){G.globalCompositeOperation='lighter';glowAt(318,140,34,.35+.15*Math.sin(t*.2),'255,225,120');G.globalCompositeOperation='source-over'}
    fP('M290 132 Q298 146 320 149 L312 132 Z','#c9302c');fE(300,131,15,5.5,'#fff');fC(322,148,4.5,'#fff')});
  G.restore()}
FIG.grem={f:gremFig,cx:300,fy:340,k:GK};FACE.grem=[300,118,.5];
function gremAt(x,feet,sx,o,k){G.save();G.translate(x,feet);G.scale(sx*(k||GK),k||GK);G.translate(-300,-340);gremFig(o);G.restore()}

/* level objects */
function drawL3Solid(s){const x=s.x,y=s.y,w=s.w,h=s.h;
  if(s.k==='floor'){const a=Math.max(x,camX-8),e=Math.min(x+w,camX+VW+8);if(e<=a)return true;
    if(s.st==='attic'){fR(a,y,e-a,h,0,'#6b4a33');fR(a,y,e-a,2,0,'#8a6244');for(let j=y+6;j<y+h;j+=6)fR(a,j,e-a,.6,0,'#563a28');for(let i=Math.floor(a/30)*30;i<e;i+=30)fR(i,y+2,.6,h,0,'#563a28')}
    if(s.st==='roof'){fR(a,y+12,e-a,h,0,'#4a3f6b');for(let i=Math.floor(a/26)*26+6;i<e;i+=26){const lit=((i*13)%5)>1;fR(i,y+17,9,8,1,lit?'#ffd88a':'#2e2850');if(lit){G.globalCompositeOperation='lighter';glowAt(i+4.5,y+21,10,.15);G.globalCompositeOperation='source-over'}}
      fR(a,y+2,e-a,11,0,'#7a3a3a');for(let i=Math.floor(a/6)*6;i<e;i+=6){fE(i+3,y+8,3,2.2,'#8e4848')}fR(a,y+12,e-a,1.4,0,'#5b2a2a');
      fR(x-2>a?x-2:a,y-1.3,Math.min(x+w+2,e)-(x-2>a?x-2:a),4,1.8,'#fff');for(let i=Math.floor(a/9)*9;i<e;i+=9)if(i>x&&i<x+w)fE(i+4,y+2.6,2,1.2,'#fff')}
    if(s.st==='cave'){fR(a,y,e-a,h,0,'#a9cfe6');fR(a,y,e-a,4,0,'#e3f3fb');fR(a,y+12,e-a,h,0,'#8cbbd8');for(let i=Math.floor(a/19)*19;i<e;i+=19)fE(i+6,y+7,4,.8,'rgba(255,255,255,.55)')}
    return true}
  if(s.k==='shelf'){fR(x,y,w,h,1,'#7a5236');fR(x,y,w,1.2,.6,'#9a6a46');sL([x+4,y+h,x+4,y+h+30],'#5a3e2a',1.6);sL([x+w-4,y+h,x+w-4,y+h+30],'#5a3e2a',1.6);return true}
  if(s.k==='wardrobe'){const b=y+h;fR(x,b-150,w,150,2,'#6b4426');fR(x+3,b-146,w/2-4,138,1.5,'#7d5230');fR(x+w/2+1,b-146,w/2-4,138,1.5,'#7d5230');
    fR(x+w*.62,b-150,w*.38,150,0,'rgba(20,10,0,.18)');fC(x+w/2-3,b-80,1.4,'#f4cf5a');fC(x+w/2+3,b-80,1.4,'#f4cf5a');fR(x-2,b-4,w+4,4,1.5,'#4a2e18');
    fR(x+2,b,4,6,1,'#4a2e18');fR(x+w-6,b,4,6,1,'#4a2e18');sP('M'+(x+8)+' '+(b-152)+' q6 -6 12 0','rgba(220,220,230,.4)',.5);return true}
  if(s.k==='chimney'){fR(x,y,w,h,0,'#8a4a3a');for(let j=y+4;j<y+h;j+=5)for(let i=x+((j/5|0)%2)*4;i<x+w;i+=8)fR(i,j,6,.6,0,'#6e3a2e');fR(x-1.5,y-2,w+3,3,1,'#6e3a2e');fR(x-2,y-3.4,w+4,2,1,'#fff');
    const k=(P.t*.4%120)/120;G.globalAlpha=.4*(1-k);fC(x+w/2+Math.sin(k*6)*3,y-6-k*26,2+k*5,'#e8e8f4');G.globalAlpha=1;return true}
  if(s.k==='iceledge'){drawL3Ledge(s);return true}
  if(s.k==='iceblk'){fR(x,y,w,h,4,'rgba(159,211,240,.92)');fR(x,y,w,6,3,'#d6f0ff');sL([x+6,y+9,x+6,y+22],'#e8f8ff',1.4);sL([x+w-12,y+12,x+w-8,y+24],'#7ab6db',1);
    for(let i=x+4;i<x+w-3;i+=7)fPl([i,y+h-.5,i+3,y+h-.5,i+1.5,y+h+2.4],'#cfeefc');
    G.globalCompositeOperation='lighter';glowAt(x+w/2,GY-12,22,.16,'130,210,255');G.globalCompositeOperation='source-over';return true}
  return false}
function drawL3Back(cam){const a=Math.max(0,cam),b2=cam+VW,t=P.t;
  if(a<820){const e=Math.min(800,b2);fR(a,0,e-a,GY,0,'#4a3326');for(let i=Math.floor(a/14)*14;i<e;i+=14)fR(i,0,.8,GY,0,'#3d2a1f');
    for(let x=Math.floor(a/160)*160;x<e;x+=160){sL([x,74,x+80,0],'#3a271c',5);sL([x+160,74,x+80,0],'#3a271c',5);fR(x,70,160,5,0,'#5c3f2c')}
    [[60,26,20],[300,30,26],[620,24,22]].forEach(([x,w,h])=>{if(x<e&&x+w>a){fR(x,GY-h,w,h,1.5,'#3d2a1f');fR(x+4,GY-h-12,w-8,12,1.5,'#33231a')}});
    if(330<e&&354>a){fC(342,36,13,'#5c3f2c');fC(342,36,10.5,'#1b2350');fC(346,32,3,'#fff4e4');sL([331.5,36,352.5,36],'#5c3f2c',1.4);sL([342,25.5,342,46.5],'#5c3f2c',1.4);
      G.globalCompositeOperation='lighter';G.save();G.translate(342,36);G.rotate(.5);G.fillStyle='rgba(180,200,255,.06)';G.fillRect(-8,0,16,90);G.restore();G.globalCompositeOperation='source-over'}
    [150,450,710].forEach(x=>{if(x>a-30&&x<e+30)lamp(x,40)});
    sP('M0 0 Q8 4 4 12 M0 0 Q12 2 14 8','rgba(220,220,230,.35)',.4);
    if(b2>780){fR(790,0,12,GY-44,0,'#3d2a1f');fR(788,GY-46,16,3,1,'#5c3f2c');fR(790,GY-44,2,44,0,'#5c3f2c');fR(800,GY-44,2,44,0,'#5c3f2c')}}
  if(b2>800){fR(Math.max(800,a),GY+8,b2-Math.max(800,a),VH,0,'#1c1d44')}
  if(b2>ARENA-100&&a<ARENA){const A=ARENA;fPl([A-64,GY,A-50,60,A-28,30,A,10,A,GY],'#5a6a88');fPl([A-28,30,A,10,A,40],'#8a9bb8');fPl([A-50,60,A-38,46,A-32,56],'#e8f0ff');
    G.globalCompositeOperation='lighter';glowAt(ARENA-8,GY-16,30,.35+.08*Math.sin(t*.06),'120,200,255');G.globalCompositeOperation='source-over';
    fE(ARENA-6,GY-14,12,16,'#14243c')}
  if(b2>ARENA){const x0=ARENA;fR(x0,0,VW,VH,0,'#1f3550');fR(x0,0,VW,50,0,'#2a4668');
    for(let i=0;i<8;i++){const cx0=x0+20+i*31,ch=10+((i*7)%3)*8;fPl([cx0-6,0,cx0+6,0,cx0,ch],'#cfeefc');fPl([cx0,0,cx0+6,0,cx0,ch],'#9fd3f0')}
    fP2back(x0,t);
    [[x0+30,70],[x0+140,60],[x0+214,80]].forEach(([x,y],i)=>{G.globalCompositeOperation='lighter';glowAt(x,y,16,.25+.08*Math.sin(t*.07+i),'110,220,255');G.globalCompositeOperation='source-over';
      fPl([x,y-9,x+4,y,x,y+6,x-4,y],'#8ee8ff');fPl([x,y-9,x+4,y,x,y],'#c8f6ff')});
    [[x0+206,'#e85a4c'],[x0+222,'#4f8fe0'],[x0+238,'#9b5cff'],[x0+214,'#f4cf5a'],[x0+230,'#4cb86a']].forEach(([x,c],i)=>{const y=GY-10-(i>2?10:0);fR(x-5,y,11,10,1,c);fR(x-1,y,2,10,0,'rgba(255,255,255,.6)')});
    fR(x0+238,GY-34,14,14,3,'rgba(207,232,245,.85)');fR(x0+239,GY-37,12,3,1,'#c8873a');[[241,GY-28],[246,GY-25],[244,GY-31]].forEach(([a2,b])=>fC(x0+a2,b,1.6,'#c98a4a'))}}
function fP2back(x0,t){fPl([x0,50,x0+40,70,x0+90,58,x0+150,74,x0+200,56,x0+256,68,x0+256,GY,x0,GY],'#2a4a6e');fPl([x0,80,x0+60,92,x0+120,84,x0+190,96,x0+256,86,x0+256,GY,x0,GY],'#335a80')}

function start(lv){audio();LVL=lv||1;buildLevel();started=true;ovStart.hidden=true;ovWin.hidden=true;cv.focus();setTitle();
  if(LVL===1)say('dad','happy',T('l1.start'),3200);
  else if(LVL===2)say('dad','happy',T('l2.start'),3600);
  else say('dad','happy',T('l3.start'),3600)}
function setTitle(){document.getElementById('lvlTitle').textContent=['','Level 1: het besneeuwde bos','Level 2: de keuken en de speelkamer','Level 3: de zolder, de daken en de ijsgrot'][LVL]}

document.getElementById('bStart3').onclick=()=>start(3);
