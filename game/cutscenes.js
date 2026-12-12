/* ===== game/cutscenes.js =====
   Intro and outro cutscenes: shots, timing, narrator captions, music.
   Part of the game bundle: index.html joins all game/ files, in the order listed there, into ONE script
   (so every file shares the same variables). Don't load these files on their own. */
/* ================= CUTSCENES: intro (before level 1) and outro (after the Gremlin) =================
   Lines live in TXT like all other dialogue ('intro.1' ... 'outro.7').
   Space / Enter / → / tap = next shot · Esc or the button = skip. */
Object.assign(TXT,{
 'intro.1':{who:'verteller',when:'Intro shot 1: dorp in de sneeuw',lines:['Het was kerstavond, en alles was perfect… of toch bijna.']},
 'intro.2':{who:'verteller',when:'Intro shot 2: Omi en Vake in de woonkamer',lines:['Want er sloop iets door de sneeuw. Iets groens. Iets wolligs. Iets met… wormen in zijn oren!']},
 'intro.3':{who:'gremlin',when:'Intro shot 3: de toverspreuk',lines:['Van mij! Heel Kerstmis is van MIJ! (knabbel)']},
 'intro.4':{who:'verteller',when:'Intro shot 3: de toverspreuk',lines:['Met één gemene toverspreuk keerde hij Omi en Vake… en het hele huis… tegen Kerstmis!']},
 'intro.5':{who:'verteller',when:'Intro shot 4: de helden op het pad',lines:['Er zijn maar drie helden die hem kunnen stoppen.']},
 'intro.6':{who:'papa',when:'Intro shot 4: de helden op het pad',lines:['Oké, team. Wie is er klaar om Kerstmis te redden?']},
 'intro.7':{who:'robin & conner',when:'Intro shot 5: heldenmoment',lines:['WIJ!!']},
 'outro.1':{who:'verteller',when:'Outro shot 1: de betovering breekt',lines:['De betovering was verbroken! En de Gremlin… die zag er eigenlijk helemaal niet meer zo gemeen uit.']},
 'outro.2':{who:'omi',when:'Outro shot 2: Omi en Vake worden wakker',lines:['Waarom hangt er siroop aan het plafond?']},
 'outro.3':{who:'vake',when:'Outro shot 2: Omi en Vake worden wakker',lines:['Al die fleskes op de grond! Moet ik die oprapen met mijn zere knie?']},
 'outro.4':{who:'verteller',when:'Outro shot 3: knuffel en koekje',lines:['Wat bleek? De Gremlin was nog nooit uitgenodigd voor Kerstmis.']},
 'outro.5':{who:'conner',when:'Outro shot 3: knuffel en koekje',lines:['Je mag bij ons komen. Maar geen toverspreuken meer!']},
 'outro.6':{who:'verteller',when:'Outro shot 4: kerstdiner',lines:['En zo werd Kerstmis gered, dankzij drie superdappere helden.']},
 'outro.7':{who:'allen',when:'Outro shot 4: kerstdiner',lines:['Zalig kerstfeest!']},
 'credits.1':{who:'-',when:'Aftiteling, grote tekst',lines:['Zalig kerstfeest!']},
 'credits.2':{who:'-',when:'Aftiteling, namen',lines:['Papa, Robin & Conner']}});

let CUT=null;const bSkip=document.getElementById('bSkip');
/* --- helpers --- */
const ease=k=>k<0?0:k>1?1:1-Math.pow(1-k,3);
/* 3D backdrops: when the 3D layer is on, a shot's bg3d picks a 3D world or room and the flat background is skipped.
   CUT.b3 is that choice for the current frame (null = plain 2D). shade(x,w) asks for a soft 3D shadow on the floor. */
const in3D=()=>!!(CUT&&CUT.b3);
function shade(x,w){if(CUT&&CUT.b3&&feetOnFloor)CUT.b3.sh.push([x,w])}
let feetOnFloor=true;
const CUTG={solids:[{x:-600,y:GY,w:4000,h:40,k:'ground'}]};          /* one long flat snowy path for outdoor shots */
const ROOM1=(omiX,tv)=>({omi:omiX==null?null:{x:ARENA+omiX,phase:'x'},tv:!!tv});
const R1A=ROOM1(186,true),R1B=ROOM1(186,false),R1C=ROOM1(null,false),R1D=ROOM1(50,false),R3={};
function hero(n,x,feet,dir,o){if(feet>GY-2)shade(x,n==='dad'?15:12);figAt(n,x,feet,dir,Object.assign({ph:0,sp:0,air:false,t:CUT?CUT.f:0,ex:null,blink:false,arm:null},o||{}))}
function omiSofa(x,dir,o){G.save();G.translate(x,GY);G.scale(dir*.23,.23);G.translate(-440,-300);figOmi(Object.assign({ex:null,blink:false,arm:-.9,crab:false,sofa:true},o));G.restore()}
function omiSeat(x,o){G.save();G.translate(x,GY);G.scale(.23,.23);G.translate(-440,-300);figOmi(Object.assign({ex:null,blink:false,arm:-.9,crab:false,sofa:false},o));G.restore()}
function vakeChair(x,o,chair){shade(x,chair===false?14:30);const K=.22;G.save();G.translate(x,GY);G.scale(K,K);G.translate(-570,-300);if(chair!==false)armchair();figVakeFull(Object.assign({sit:true,ex:null,blink:false,aL:0,aR:0},o));G.restore()}
function txt(s,x,y,size,col,stroke,alpha,sc){G.save();G.globalAlpha=alpha==null?1:alpha;G.translate(x,y);if(sc)G.scale(sc,sc);G.font='600 '+size+'px Fredoka, "Baloo 2", sans-serif';G.textAlign='center';G.textBaseline='middle';
  if(stroke){G.lineJoin='round';G.lineWidth=size*.18;G.strokeStyle=stroke;G.strokeText(s,0,0)}G.fillStyle=col;G.fillText(s,0,0);G.restore()}
function star(x,y,r,col,a){G.save();G.globalAlpha=a==null?1:a;fP2(x,y,r,col);G.restore()}
function fP2(x,y,r,col){G.fillStyle=col;G.beginPath();G.moveTo(x,y-r);G.quadraticCurveTo(x,y,x+r,y);G.quadraticCurveTo(x,y,x,y+r);G.quadraticCurveTo(x,y,x-r,y);G.quadraticCurveTo(x,y,x,y-r);G.fill()}
function snowfall(f,n){if(CUT&&CUT.b3&&CUT.b3.world)return;for(let i=0;i<(n||80);i++){const fl=flakes2[i];const y=(fl.y+f*fl.v)%(VH+4)-2,x=(fl.x+Math.sin(fl.d+f*.02)*2+VW)%VW;G.globalAlpha=.5+fl.r*.6;fC(x,y,fl.r,'#fff');G.globalAlpha=1}}
function ground(){if(in3D())return;snowBlock(-4,GY,VW+8,VH-GY)}
function bottle(x,y,a){G.save();G.translate(x,y);G.rotate(a);fR(-2.6,-10,5.2,10,1.6,'#7a4b1a');fR(-1.1,-14,2.2,5,.7,'#7a4b1a');fR(-1.3,-15,2.6,1.6,.5,'#f4cf5a');fR(-2.6,-7,5.2,3,0,'#f4e6c8');fR(-1.8,-9,1,7,.4,'rgba(255,255,255,.25)');G.restore()}
function crown(x,y,w){const h=w*.55;fPl([x-w/2,y,x-w/2,y-h,x-w/4,y-h*.45,x,y-h*1.05,x+w/4,y-h*.45,x+w/2,y-h,x+w/2,y],'#ffd93d');fC(x,y-h*1.05,.9,'#e8322e')}
function sparks(list,f){list.forEach(p=>{const age=f-p.b;if(age<0||age>p.life)return;const k=age/p.life;star(p.x+p.vx*age,p.y+p.vy*age+p.g*age*age,p.r*(1-k*.6),p.c,1-k)})}
function mkSparks(n,x,y,spd,cols,b0,spread,life,g){const a=[];for(let i=0;i<n;i++){const an=Math.random()*Math.PI*2,v=spd*(.3+Math.random());a.push({x,y,vx:Math.cos(an)*v,vy:Math.sin(an)*v*(spread||1),r:.8+Math.random()*1.6,c:cols[i%cols.length],b:b0+Math.random()*(life*.8),life,g:g||0})}return a}
/* fake level state so the shared room/house art can be reused in any level */
function withRoom(fn){const real=L;L={omi:{x:ARENA+186,phase:'x'},tv:true,snowman:{alive:true},plush:[]};try{fn()}finally{L=real}}
function room(){if(in3D())return;G.save();G.translate(-ARENA,0);drawArena();G.restore()}

/* --- narrator icon + subtitles in the caption bar --- */
function narratorIcon(c){c.clearRect(0,0,128,128);c.fillStyle='#2b3160';c.beginPath();c.arc(64,64,62,0,7);c.fill();
  c.fillStyle='#f4cf5a';c.beginPath();c.moveTo(64,22);c.quadraticCurveTo(64,64,106,64);c.quadraticCurveTo(64,64,64,106);c.quadraticCurveTo(64,64,22,64);c.quadraticCurveTo(64,64,64,22);c.fill();
  c.fillStyle='#fff8d0';c.beginPath();c.arc(64,64,7,0,7);c.fill()}
function sub(who,ex,id){const s=T(id);dlg.hidden=false;dlg.classList.remove('empty');dT.textContent=s;const c=dP.getContext('2d');dP.hidden=false;c.clearRect(0,0,128,128);
  if(who==='both'){c.save();c.drawImage(portrait('robin',ex),-14,10,96,96);c.drawImage(portrait('conner',ex),46,22,96,96);c.restore()}
  else if(who&&FIG[who])c.drawImage(portrait(who,ex),0,0);else narratorIcon(c);shown='__cut'}

/* --- cutscene music (own bus, same music-box sound as the game) --- */
let CMU=null,cPl=null;const cm={want:null,cur:null,pos:0,time:0,beat:0};
function cbox(f,t,d){[[1,.05],[2,.012],[3,.004]].forEach(([m,v])=>{const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=f*m;
  const len=Math.min(1.6,d+.7);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+len/m);o.connect(g);g.connect(CMU);o.start(t);o.stop(t+len+.05)})}
function cbass(f,t,d){const o=AC.createOscillator(),g=AC.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.022,t+.03);
  g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(CMU);o.start(t);o.stop(t+d+.05)}
function cMusicTick(){if(!AC||!FX)return;if(!CMU){CMU=AC.createGain();CMU.gain.value=0;CMU.connect(FX)}
  if(cPl)musicSched(cPl);
  const on=musicOn&&!muted&&!!cm.want&&!!CUT;CMU.gain.setTargetAtTime(on?MUSIC_VOL*2:0,AC.currentTime,.3);if(!on){cm.cur=null;if(cPl){musicStop(cPl,.3);cPl=null}return}
  loadSamples();
  if(MSTATE[cm.want]==='loading')return;
  if(MS[cm.want]){if(!cPl||cPl.key!==cm.want){musicStop(cPl,.5);cPl=musicPlay(cm.want,CMU)}cm.cur=cm.want;return}
  if(cPl){musicStop(cPl,.3);cPl=null}
  if(cm.want!==cm.cur){cm.cur=cm.want;cm.pos=0;cm.beat=0;cm.time=AC.currentTime+.15}
  const Tn=TUNES[cm.cur]||TUNES.l1,spb=60/Tn.bpm*(cm.cur==='l3'?1.25:1);
  while(cm.time<AC.currentTime+.4){const [f,d]=Tn.notes[cm.pos];if(f){cbox(f,cm.time,d*spb);if(Math.abs(cm.beat%Tn.bar)<.01){let b=f;while(b>130)b/=2;cbass(b,cm.time,spb*Tn.bar*.9)}}
    cm.time+=d*spb;cm.beat+=d;cm.pos++;if(cm.pos>=Tn.notes.length){cm.pos=0;cm.beat=0;cm.time+=spb*Tn.bar}}}

/* --- the shots: dur in seconds; ev = [second, action]; draw(f = frames into shot, s = seconds) --- */
const SHOTS={
 intro:[
  {dur:5.5,music:'intro',ev:[[.6,()=>sub(null,null,'intro.1')]],
   /* slow push-in on Omi's house in the 3D forest (camera keeps the house at the same spot as the flat zoom) */
   bg3d(f,s){const z=1+ease(s/5.5)*.12;return {world:1,L:CUTG,camX:HOUSE+29-150+150-22/z-128,camY:48+24/z,zoom:z}},
   draw(f,s){const z=1+ease(s/5.5)*.12;G.save();G.translate(150,96);G.scale(z,z);G.translate(-150,-96);
     if(!in3D())drawBackdrop(40+s*6);ground();G.save();G.translate(150-HOUSE-29,0);withRoomless(()=>drawHouse());G.restore();
     if(!in3D())[[20,1.2],[60,.9],[236,1.1]].forEach(([x,k])=>{G.save();G.translate(x,GY+2);G.scale(k,k);wTree(0,0,30,'#2c2a5e','#9792c9');G.restore()});G.restore();snowfall(f)}},
  {dur:7,music:'intro',ev:[[.4,()=>sub(null,null,'intro.2')],[2.4,()=>snd('look')]],
   bg3d:{room:1,L:R1A,camX:ARENA},
   draw(f,s){withRoom(()=>{room();
     const pk=ease((s-2.2)/1.4);G.save();G.beginPath();if(in3D())G.rect(52,36,28,25);else G.rect(18,28,28,26);G.clip();
     if(in3D())gremAt(40+pk*22,70,1,{t:f,ex:null},.085);else gremAt(4+pk*20,62,1,{t:f,ex:null},.075);G.restore();
     vakeChair(64,{ex:'sleep',blink:true});omiSofa(186,-1,{blink:f%180<6,arm:-1.6+Math.sin(f*.08)*.25,crab:true})});
     for(let i=0;i<3;i++){const k=((f/70)+i/3)%1;txt('z',72+k*10+i*2,80-k*22,4+k*4,'#e9e4ff','#2a1b2f',1-k)}}},
  {dur:7.5,music:'intro',ev:[[.2,()=>{sub('grem','spell','intro.3')}],[2.9,()=>{sub(null,null,'intro.4');snd('appear');CUT.shake=14}]],
   init(){this.sp=mkSparks(140,106,100,.9,['#9b5cff','#c8a6ff','#e9c8ff','#ffffff'],170,.8,70)},
   bg3d(){return {room:1,L:R1A,camX:ARENA,shake:CUT.shake}},
   draw(f,s){const m=ease((s-2.9)/.6);withRoom(()=>{room();shade(128,26);
     G.fillStyle=`rgba(45,15,80,${.15+m*.35})`;G.fillRect(0,0,VW,VH);
     vakeChair(64,{ex:m>.5?'spell':'sleep',blink:m<=.5,red:m>.5,aL:m>.5?2.3+Math.sin(f*.2)*.2:0,aR:m>.5?-2.3-Math.sin(f*.2)*.2:0});
     omiSofa(186,-1,{ex:m>.5?'spell':null,arm:m>.5?-2.4+Math.sin(f*.3)*.3:-.9});
     if(m>0){G.globalAlpha=.2*m;fE(64,GY-26,24,26,'#9b5cff');fE(186,GY-26,26,26,'#9b5cff');G.globalAlpha=1}
     G.save();G.globalCompositeOperation='lighter';glowAt(128,80,60,.25+.25*m,'155,92,255');G.restore();
     const wave=s<2.9?Math.sin(f*.12)*.25:-1.4+Math.sin(f*.5)*.5;gremAt(128,GY+.4,1,{t:f,ex:null,cookie:true,glow:true,armR:wave},.2);
     sparks(this.sp,f);
     const mins=[[22,3.3,(x)=>ginger(x,GY,1,f)],[44,3.6,(x)=>present(x,GY,1,f)],[214,3.9,(x)=>pancakeStack(x,GY,-1,f)],[238,4.2,(x)=>robot(x,GY,-1,f,false)]];
     mins.forEach(([x,t0,fn])=>{const k=ease((s-t0)/.35);if(k<=0)return;G.save();G.translate(x,GY);G.scale(k,k);G.translate(-x,-GY);fn(x);G.restore()})})}},
  {dur:6.5,music:'intro',ev:[[.3,()=>sub(null,null,'intro.5')],[3.1,()=>sub('dad','happy','intro.6')]],
   bg3d(f,s){return {world:1,L:CUTG,camX:150+s*4}},
   draw(f,s){if(!in3D())drawBackdrop(260+s*4);ground();
     G.save();G.translate(204,GY+1);G.scale(.5,.5);G.translate(-HOUSE-29,-GY);withRoomless(()=>drawHouse());G.restore();
     G.save();G.globalCompositeOperation='lighter';glowAt(204,GY-14,28,.35+.1*Math.sin(f*.1),'155,92,255');G.restore();
     for(let i=0;i<5;i++)star(196+((i*17+f*.3)%20),GY-40-((f*.4+i*13)%26),1.2,'#c8a6ff',.8);
     const k=Math.min(1,s/2.6),walk=s<2.6;
     [['dad',-30,96],['robin',-55,122],['conner',-78,146]].forEach(([n,a,b])=>{const x=a+(b-a)*ease(k);hero(n,x,GY+.4,1,{ph:f*.22,sp:walk?1:0,ex:n==='dad'&&s>3.1?'happy':null,blink:f%200<6})});snowfall(f,50)}},
  {dur:6,music:'intro',ev:[[.5,()=>{sub('both','fight','intro.7');CUT.shake=12}]],
   init(){this.sp=mkSparks(160,128,100,1.6,['#ffd93d','#ff9a3b','#fff1b8','#ffffff'],30,.7,90,-.004)},
   draw(f,s){const b=ease((s-.5)/.35);fR(0,0,VW,VH,0,'#2a1630');
     if(b>0){G.save();G.translate(128,104);G.rotate(f*.004);G.scale(b,b);for(let i=0;i<24;i++){const a1=i*Math.PI/12,a2=a1+Math.PI/24;G.globalAlpha=.55;fPl([0,0,Math.cos(a1)*300,Math.sin(a1)*300,Math.cos(a2)*300,Math.sin(a2)*300],i%2?'#ffae3b':'#ff7a1a')}G.restore();G.globalAlpha=1;
       G.save();G.globalCompositeOperation='lighter';glowAt(128,98,110,.55*b,'255,190,80');glowAt(128,98,50,.6*b,'255,240,190');G.restore()}
     sparks(this.sp,f);
     fPl([0,124,60,114,128,116,196,113,256,120,256,144,0,144],'#1a0f22');G.globalAlpha=.85*b;sL([0,124,60,114,128,116,196,113,256,120],'#ff9a3b',1.4);G.globalAlpha=1;
     const on=s>.5,hop=on?Math.abs(Math.sin(f*.12))*3:0;G.save();G.translate(128,GY+4);G.scale(1.7,1.7);G.translate(-128,-GY);
     hero('robin',104,GY,1,{ex:on?'glow':null,arm:on?-2.35:null});
     hero('conner',153,GY-hop/1.7,-1,{ex:on?'glow':null,air:hop>1});
     hero('dad',128,GY,1,{ex:on?'glow':'happy',arm:on?-2.75:null});G.restore();
     if(s>.5&&s<1.9){const k=ease((s-.5)/.25);txt(T('intro.7'),128,30,24,'#fff4c2','#c2410c',s>1.6?1-(s-1.6)/.3:1,.6+.4*k)}
     if(s>1.7){const k=ease((s-1.7)/.4);txt('DE KERSTHELDEN',128,26,19,'#fff4c2','#c2410c',k,.7+.3*k)}}}],
 outro:[
  {dur:6.5,music:'ending',ev:[[.4,()=>sub(null,null,'outro.1')]],
   init(){this.sp=mkSparks(70,150,80,1.2,['#9b5cff','#c8a6ff','#e9c8ff'],0,.9,80,.01)},
   bg3d:{room:3,L:R3,camX:ARENA},
   draw(f,s){if(!in3D()){G.save();G.translate(-ARENA,0);drawL3Back(ARENA);G.restore();fR(0,GY,VW,VH-GY,0,'#a9cfe6');fR(0,GY,VW,3,0,'#e3f3fb')}shade(158,26);
     sparks(this.sp,f);
     [['dad',46],['robin',70],['conner',92]].forEach(([n,x])=>hero(n,x,GY+.4,1,{blink:f%220<6}));
     gremAt(158,GY+.4,-1,{t:f,cry:true,sit:true},.2);
     for(let i=0;i<7;i++)fC(126+i*9+((i*5)%4),GY-.8,1.1,'#d9a560')}},
  {dur:7.5,music:'ending',bg3d:{room:1,L:R1B,camX:ARENA},ev:[[.3,()=>sub('omi',null,'outro.2')],[3.3,()=>sub('vake',null,'outro.3')]],
   draw(f,s){withRoom(()=>{room();
     [[70,10],[104,16],[150,8],[176,13],[222,11]].forEach(([x,l],i)=>{const d=l+Math.sin(f*.05+i)*1.5;fP(`M${x-4} 0 L${x+4} 0 L${x+1.6} ${d} Q${x} ${d+4} ${x-1.6} ${d} Z`,'#8a4a14');const k=((f*.6+i*37)%90)/90;if(k<.85)fE(x,d+3+k*(GY-d-6),1,1.5,'#8a4a14')});fR(56,0,180,2.4,0,'#8a4a14');
     vakeChair(64,{ex:null,blink:f%160<6,aR:s>3.3?-2.6+Math.sin(f*.2)*.15:0});omiSofa(186,-1,{blink:f%140<6,arm:-2.5});
     [[84,GY-1.5,1.45],[100,GY-1.2,-1.6],[142,GY-1.4,1.7],[226,GY-1.3,-1.5]].forEach(([x,y,a])=>bottle(x,y,a));fE(120,GY-.6,8,1.4,'#e0a96d');fE(121,GY-1,4,.8,'#8a4a14');
     txt('?',64,GY-48+Math.sin(f*.1)*1.5,10,'#fff','#2a1b2f',ease(s/.4));txt('?',186,GY-50+Math.sin(f*.1+1)*1.5,10,'#fff','#2a1b2f',ease((s-.3)/.4))})}},
  {dur:7.5,music:'ending',bg3d:{room:1,L:R1C,camX:ARENA},ev:[[.3,()=>sub(null,null,'outro.4')],[3.8,()=>{sub('conner','happy','outro.5')}]],
   draw(f,s){withRoom(()=>{room();const k=s>3.8;
     hero('dad',66,GY+.4,1,{ex:'happy',blink:f%200<6});
     const ra=-1.3;hero('robin',100,GY+.4,1,{ex:'happy',arm:ra});const hx=100+(219.5-40*Math.sin(ra)-200)*.19,hy=GY+(200+40*Math.cos(ra)-300)*.19;fC(hx,hy,2.8,'#d9a560');[[-1,-1],[1,.5],[.2,1.4]].forEach(([a,b])=>fC(hx+a,hy+b,.5,'#5a3418'));
     hero('conner',130,GY+.4,1,{ex:k?'happy':null});
     shade(170,22);gremAt(170,GY+.4,-1,{t:f,ex:s>1.5?'happy':null,cry:s<=1.5,armR:-.6+Math.sin(f*.1)*.2},.17);
     if(s>1.5)for(let i=0;i<4;i++){const q=((f/90)+i/4)%1;G.globalAlpha=1-q;heart(150+Math.sin(q*6+i)*6,GY-30-q*24,.9,'#ff5fa2');G.globalAlpha=1}})}},
  {dur:7,music:'ending',bg3d:{room:1,L:R1D,camX:ARENA},ev:[[.3,()=>sub(null,null,'outro.6')],[4.2,()=>{sub(null,null,'outro.7');snd('win')}]],
   draw(f,s){withRoom(()=>{G.save();G.translate(VW,0);G.scale(-1,1);room();G.restore();shade(170,20);shade(229,58);
     const cheer=s>4.2,sw=Math.sin(f*.12),up=cheer?1:0;
     omiSofa(50,1,{ex:'happy',blink:f%170<6,arm:cheer?-2.5+sw*.15:-1.1+sw*.15});
     vakeChair(88,{sit:false,ex:'happy',blink:f%190<6,aL:cheer?2.4-sw*.15:.25+sw*.1,aR:cheer?-2.4+sw*.15:-.25-sw*.1},false);
     hero('dad',110,GY+.4,1,{ex:'happy',arm:cheer?-2.7+sw*.15:-.3+sw*.15});
     hero('robin',129,GY+.4,1,{ex:'happy',arm:cheer?-2.6+sw*.15:-.3+sw*.15});
     feetOnFloor=!cheer;hero('conner',146,GY+.4-(cheer?Math.abs(Math.sin(f*.12))*2:0),1,{ex:'happy'});feetOnFloor=true;
     gremAt(170,GY+.4,-1,{t:f,ex:'happy',armR:cheer?-2.3+sw*.15:-.5+sw*.15},.15);crown(171,GY+.4-(340-62)*.15,13);
     const tx=200,ty=GY-18;
     fR(tx+6,ty+3,3.5,GY-ty-3,1,'#5c3820');fR(tx+50,ty+3,3.5,GY-ty-3,1,'#4a2e18');fR(tx+6,GY-1,3.5,1.2,.5,'#3a2414');
     fR(tx,ty,VW-tx+4,4,1,'#7a4b2a');fR(tx-1,ty-1.5,VW-tx+6,3,1,'#f7f3ea');fR(tx-1,ty+1,VW-tx+6,6,0,'#f1ebdd');
     for(let x=tx-1;x<VW;x+=9)fP(`M${x} ${ty+7} Q${x+4.5} ${ty+10} ${x+9} ${ty+7} Z`,'#f1ebdd');
     fE(tx+22,ty-1.5,13,2.4,'#ffffff');fE(tx+22,ty-5,9,5,'#c97a3a');fE(tx+19,ty-7.5,3.5,1.5,'#e09a5a');fR(tx+29,ty-9,1.4,5,.5,'#f4e6c8');fC(tx+29.7,ty-9.4,1,'#f4e6c8');
     fR(tx+44,ty-13,2.4,12,.8,'#fff8e1');fE(tx+45.2,ty-15.5,1.3,2.4+Math.sin(f*.3)*.3,'#ffb43b');G.save();G.globalCompositeOperation='lighter';glowAt(tx+45,ty-15,16,.35);G.restore();
     fE(tx+5,ty-1.2,5,1.4,'#ffffff');
     if(cheer)for(let i=0;i<20;i++){const q=((f*.01)+i*.05)%1;star(8+i*12.5,10+q*90,1.4,['#ffd93d','#ff5fa2','#4cc76a','#3d8bff'][i%4],1-q)}})}},
  {dur:6.5,music:'ending',bg3d(f,s){return {world:1,L:CUTG,camX:520+s*3}},ev:[[.1,()=>{dlg.classList.add('empty');dT.textContent='';dP.getContext('2d').clearRect(0,0,128,128);shown='__cut'}]],
   draw(f,s){if(!in3D())drawBackdrop(500);ground();
     txt(T('credits.1'),128,30,20,'#ffd93d','#2a1b2f',ease(s/.6),.8+.2*ease(s/.6));
     txt('MET IN DE HOOFDROL',128,50,5.5,'#fff4c2','#2a1b2f',ease((s-.8)/.5));txt(T('credits.2'),128,61,11,'#ffffff','#2a1b2f',ease((s-1)/.5));
     const w=Math.sin(f*.15);hero('robin',104,GY+.4,1,{ex:'happy',arm:-2.4+w*.3});hero('dad',128,GY+.4,1,{ex:'happy',arm:-2.6-w*.3});hero('conner',152,GY+.4-Math.abs(Math.sin(f*.12))*2,-1,{ex:'happy'});
     snowfall(f)}}]};
function withRoomless(fn){const real=L;L=Object.assign({},real,{snowman:{alive:true}});try{fn()}finally{L=real}}

/* --- engine --- */
function playCut(id,done){audio();if(AC&&AC.state==='suspended')AC.resume();CUT={id,i:-1,f:0,done,shake:0};ovStart.hidden=true;ovWin.hidden=true;if(bSkip)bSkip.hidden=false;nextShot();cv.focus()}
/* the fade to/from black is a plain black layer above everything (the 3D floor stands in front of the 2D picture, so a black rectangle drawn in 2D left a strip of the old scene visible) */
let cutFadeEl=null;
function cutFade(a){if(!cutFadeEl){cutFadeEl=document.createElement('div');cutFadeEl.style.cssText='position:absolute;background:#000;pointer-events:none;z-index:3;opacity:0';cv.parentNode.appendChild(cutFadeEl)}
  const e=cutFadeEl;e.style.left=cv.offsetLeft+'px';e.style.top=cv.offsetTop+'px';e.style.width=cv.offsetWidth+'px';e.style.height=cv.offsetHeight+'px';e.style.opacity=a>0.004?a.toFixed(3):'0'}
function clearSub(){dlg.classList.add('empty');dT.textContent=''}
function nextShot(){const list=SHOTS[CUT.id];CUT.i++;CUT.f=0;CUT.fired=0;CUT.cl=0;clearSub();if(CUT.i>=list.length){endCut();return}const sh=list[CUT.i];if(sh.init)sh.init();cm.want=sh.music;CUT.fade=1}
function endCut(){const d=CUT.done;CUT=null;cutFade(0);cm.want=null;if(cPl){musicStop(cPl,.4);cPl=null}if(CMU)CMU.gain.setTargetAtTime(0,AC.currentTime,.15);if(bSkip)bSkip.hidden=true;shown='__x';showDlg(null);if(d)d()}
function skipCut(){if(!CUT)return;snd('click');endCut()}
function cutUpdate(){P.t++;const sh=SHOTS[CUT.id][CUT.i];if(CUT.hold!=null&&CUT.f>=CUT.hold*60)return;CUT.f++;const s=CUT.f/60;if(CUT.shake>0)CUT.shake--;
  const ev=sh.ev.slice().sort((a,b)=>a[0]-b[0]);while(CUT&&CUT.fired<ev.length&&s>=ev[CUT.fired][0]){ev[CUT.fired][1]();CUT.fired++}
  if(CUT.f%5===0)cMusicTick();if(!CUT.cl&&sh.dur-s<.35){CUT.cl=1;clearSub()}if(s>=sh.dur)nextShot()}
function cutDraw(){const sh=SHOTS[CUT.id][CUT.i];G=cx;cx.setTransform(SC,0,0,SC,0,0);
  const b=window.__K3DON&&sh.bg3d?(typeof sh.bg3d==='function'?sh.bg3d.call(sh,CUT.f,CUT.f/60):sh.bg3d):null;
  CUT.b3=b?Object.assign({},b,{sh:[]}):null;
  if(CUT.b3)cx.clearRect(0,0,VW,VH);else{cx.fillStyle='#000';cx.fillRect(0,0,VW,VH)}
  const sk=CUT.shake*.25;cx.save();cx.translate((Math.random()-.5)*sk,(Math.random()-.5)*sk);sh.draw(CUT.f,CUT.f/60);cx.restore();
  const fd=Math.max(0,1-CUT.f/20),left=sh.dur-CUT.f/60;cutFade(Math.max(fd,left<.3?1-left/.3:0));
  const list=SHOTS[CUT.id];list.forEach((_,i)=>fC(VW/2-(list.length-1)*3+i*6,VH-5,1.2,i===CUT.i?'#f4cf5a':'rgba(255,255,255,.35)'));
  G.save();G.font='500 4.5px Fredoka, sans-serif';G.textAlign='right';G.fillStyle='rgba(255,255,255,.55)';G.restore()}

/* hook into the game */
const _update=update,_draw=draw,_start=start,_win=win;
update=function(f){if(CUT){cutUpdate();return}
  if(started&&!won&&P&&P.xHeld>0){if(P.hero!=='robin'){P.xHeld=0}else if(keys.x||keys.X||keys.z||keys.Z){P.xHeld++;if(P.xHeld>12&&P.onG&&!P.aim&&!(P.stuck>0)){P.aim=true;snd('click')}}}
  _update(f)};
draw=function(){if(CUT){cutDraw();return}_draw()};
start=function(lv){if((lv||1)===1&&!started&&!CUT){LVL=1;buildLevel();playCut('intro',()=>_start(1));return}_start(lv)};
win=function(){if(LVL===3&&!CUT){won=true;P.vx=0;P.aim=false;playCut('outro',()=>_win());return}_win()};
addEventListener('keydown',e=>{if(!CUT)return;const k=e.key;
  if(k==='Escape'){skipCut()}else if(k===' '||k==='Enter'||k==='ArrowRight'){if(!e.repeat)nextShot()}else if(k==='m'||k==='M'||k==='b'||k==='B')return;
  e.preventDefault();e.stopImmediatePropagation()},true);
cv.addEventListener('pointerdown',()=>{if(CUT)nextShot()});
if(bSkip)bSkip.onclick=()=>{skipCut()};
const bPI=document.getElementById('bPlayIntro'),bPO=document.getElementById('bPlayOutro');
if(bPI)bPI.onclick=()=>{LVL=1;buildLevel();playCut('intro',()=>{ovStart.hidden=false})};
if(bPO)bPO.onclick=()=>{LVL=3;buildLevel();playCut('outro',()=>{LVL=1;buildLevel();ovStart.hidden=false})};

/* test route: #cut-intro-3 plays the intro from shot 3; #cut-intro-3-45 holds shot 3 still at 4.5 seconds */
function cutDbg(){const m=/^#cut-(intro|outro)-(\d)(?:-(\d+))?$/.exec(location.hash||'');if(!m)return;
  LVL=m[1]==='intro'?1:3;buildLevel();playCut(m[1],()=>{ovStart.hidden=false});CUT.i=+m[2]-2;nextShot();if(m[3])CUT.hold=+m[3]/10}
addEventListener('hashchange',cutDbg);setTimeout(cutDbg,500);
