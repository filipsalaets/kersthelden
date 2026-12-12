/* ===== game/audio.js =====
   Sound effects and the music-box carols; caption bar.
   Part of the game bundle: index.html joins all game/ files, in the order listed there, into ONE script
   (so every file shares the same variables). Don't load these files on their own. */
/* ================= audio: layered effects + soft music-box carols ================= */
let AC=null,FX=null,MU=null,NZ=null;
function audio(){if(AC)return AC;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();AC=ac}catch(e){return null}
  const comp=AC.createDynamicsCompressor();comp.connect(AC.destination);const MB=AC.createGain();MB.gain.value=.9;MB.connect(comp);
  FX=AC.createGain();FX.gain.value=.5;FX.connect(MB);MU=AC.createGain();MU.gain.value=0;MU.connect(MB);
  NZ=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=NZ.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return AC}
function env(g,t,vol,dur,att){g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+(att||.005));g.gain.exponentialRampToValueAtTime(.0001,t+dur)}
function tone(type,f0,f1,dur,vol,dl,out){const t=AC.currentTime+(dl||0),o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);
  if(f1!==f0)o.frequency.exponentialRampToValueAtTime(f1,t+dur);env(g,t,vol,dur);o.connect(g);g.connect(out||FX);o.start(t);o.stop(t+dur+.05)}
function noise(dur,vol,ft,f0,f1,q,dl){const t=AC.currentTime+(dl||0),s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=NZ;
  f.type=ft;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur);f.Q.value=q||1;env(g,t,vol,dur,.004);s.connect(f);f.connect(g);g.connect(FX);s.start(t,Math.random()*.5);s.stop(t+dur+.05)}
function bell(f,vol,dl,len){[[1,1],[2.76,.35],[5.4,.15]].forEach(([m,a])=>tone('sine',f*m,f*m,len/m*1.4,vol*a,dl))}
function jingle(dl){for(let i=0;i<6;i++)bell(2600+Math.random()*1800,.06,(dl||0)+i*.03+Math.random()*.02,.18)}
/* ---- sample bank ----
   Real audio files are used when they exist; the synthesized sounds below are the fallback.
   Sound effects: audio/sfx/<name>.mp3 (steps have 3 variants: snow_0..2, wood_0..2, ice_0..2).
   Music (optional): audio/music/<l1|l2|l3|omi|vake|boss|ending>.mp3 + loops.json (loop start/end in seconds) - a file there replaces the music-box carol.
   To swap a sound, drop a new file in with the same name. See audio/README.md. */
const SB={},MS={},SG={snow:.3,wood:.35,ice:.35,crunch:.6,click:.5,tv:.4,pff:.8,hitdad:.85,hitrobin:.85,hitconner:.85,vakeknees:.8,vakesnore:1,omihit:.8,wizard:1.5,snowman:1,appear:.9,turkey:.6,cookie:.8,present:.9,hitvake:.85,runsnow:.5,runice:.5,pff:.7,win:.8,look:.85};
const NOVARY={sw:1,present:1,win:1,sparkle:1}; /* these always play at exactly the same pitch */
const MG={omi:1.6,vake:1.6,boss:1.6,intro:1}; /* per-track loudness boost: the boss fights are a bit louder than the levels */
const SFX_FILES={jump:1,hit:1,splat:1,bonk:1,boom:1,ding:1,sw:1,coin:1,win:1,pew:1,throw:1,swoosh:1,click:1,gate:1,look:1,tv:1,door:1,pff:1,crash:1,crunch:1,hitdad:1,hitrobin:1,hitconner:1,sparkle:1,candy:1,jar:1,snowman:1,wizard:1,vakeknees:1,vakesnore:1,omihit:1,present:1,hitvake:1,defeat:1,appear:1,runsnow:1,runice:1,turkey:1,cookie:3,snow:3,wood:3,ice:3};
const MUSIC_FILES=['l1','l2','l3','boss','omi','vake','ending','intro','menu'];
const MUSIC_VOL=.55; /* how loud the music is next to the effects: lower = quieter music */
const MSTATE={};let MLOOPS={};
let sbStarted=false;
function loadBuf(url){return fetch(url,{cache:'no-cache'}).then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(b=>new Promise((ok,no)=>AC.decodeAudioData(b,ok,no)))}
function loadSamples(){if(sbStarted||!AC)return;sbStarted=true;
  Object.entries(SFX_FILES).forEach(([k,n])=>{for(let i=0;i<n;i++)loadBuf('audio/sfx/'+(n>1?k+'_'+i:k)+'.mp3').then(buf=>{(SB[k]=SB[k]||[]).push(buf)}).catch(()=>{})});
  /* music: loops.json says where each track repeats; a track that fails to load falls back to the carol */
  MUSIC_FILES.forEach(k=>{MSTATE[k]='loading'});
  fetch('audio/music/loops.json',{cache:'no-cache'}).then(r=>r.ok?r.json():{}).catch(()=>({})).then(j=>{MLOOPS=j||{};
    MUSIC_FILES.forEach(k=>loadBuf('audio/music/'+k+'.mp3').then(buf=>{MS[k]=buf;MSTATE[k]='ok'}).catch(()=>{MSTATE[k]='fail'}))})}
/* ---- looping music player ----
   Plays the track from the start once, then keeps crossfading from the loop end (e) back to the loop start (s) from loops.json.
   Scheduled on the audio clock, so the loop is gapless whatever the MP3 decoder does at the file edges. */
function musicPlay(key,dest){const buf=MS[key],lp=MLOOPS[key]||{},xf=lp.xf||.15,e=Math.min(lp.e||buf.duration-.3,buf.duration-.02),s=Math.min(Math.max(lp.s||xf+.05,xf+.02),e-1);
  const pl={key,buf,dest,s,e,xf,vol:MG[key]||1,segs:[],next:null,live:true,t:AC.currentTime+.05};musicSched(pl);return pl}
function musicSched(pl){if(!pl.live)return;const A=AC;
  if(pl.next!==null&&pl.next<A.currentTime){pl.next=A.currentTime+.05;pl.late=true}
  while(pl.next===null||pl.next-A.currentTime<3){
    const first=pl.next===null,start=first?pl.t:pl.next,off=first?0:pl.s-pl.xf,end=start+pl.e-off,fin=first?.8:(pl.late?.5:pl.xf);pl.late=false;
    const src=A.createBufferSource(),g=A.createGain();src.buffer=pl.buf;src.connect(g);g.connect(pl.dest);
    g.gain.setValueAtTime(0,start);g.gain.linearRampToValueAtTime(pl.vol,start+fin);g.gain.setValueAtTime(pl.vol,end-pl.xf);g.gain.linearRampToValueAtTime(0,end);
    src.start(start,off);src.stop(end+.05);pl.segs.push({src,g,end});pl.next=end-pl.xf;
    pl.segs=pl.segs.filter(x=>x.end>A.currentTime-1)}}
function musicStop(pl,fade){if(!pl)return;pl.live=false;const t=AC.currentTime,f=fade||.4;
  pl.segs.forEach(x=>{try{x.g.gain.cancelScheduledValues(t);x.g.gain.setValueAtTime(x.g.gain.value,t);x.g.gain.linearRampToValueAtTime(0,t+f);x.src.stop(t+f+.05)}catch(e){}})}
function playSample(t){const a=SB[t];if(!a||!a.length)return false;const s=AC.createBufferSource(),g=AC.createGain();
  s.buffer=a[Math.random()*a.length|0];s.playbackRate.value=NOVARY[t]?1:.95+Math.random()*.1;g.gain.value=SG[t]||.9;s.connect(g);g.connect(FX);s.start();return true}
const LASTSND={},COOL={win:2500,present:700,coin:70,defeat:80}; /* minimum gap in ms, so a sound can't pile up on itself */
const SILENT={tv:1}; /* sounds switched off on purpose */
function snd(t){if(muted||SILENT[t])return;const A=audio();if(!A)return;if(COOL[t]){const n=performance.now();if(n-(LASTSND[t]||-1e9)<COOL[t])return;LASTSND[t]=n}if(A.state==='suspended')A.resume();loadSamples();
  if(t==='hit'&&typeof P!=='undefined'&&SB['hit'+P.hero])t='hit'+P.hero; /* each hero has their own ouch */
  if(playSample(t))return;
  switch(t){
    case 'jump':tone('sine',260,560,.16,.3);noise(.1,.05,'highpass',2500,4500,1);break;
    case 'hit':tone('sine',220,70,.3,.55);noise(.18,.3,'lowpass',1400,300,1);tone('triangle',540,330,.18,.18,.02);break;
    case 'splat':noise(.28,.45,'lowpass',900,180,5);tone('sine',320,90,.24,.3);break;
    case 'bonk':tone('sine',150,55,.26,.65);noise(.08,.22,'bandpass',900,400,2);break;
    case 'boom':noise(.5,.5,'lowpass',2400,120,1);tone('sine',110,38,.42,.55);break;
    case 'ding':case 'sparkle':case 'jar':bell(1318,.3,0,1.2);bell(1976,.12,.06,1);jingle(.05);break;
    case 'sw':[784,988,1175].forEach((f,i)=>bell(f,.16,i*.045,.4));break;
    case 'coin':bell(988,.22,0,.5);bell(1319,.25,.08,.7);break;
    case 'candy':bell(1175,.22,0,.5);bell(1568,.22,.08,.6);bell(2093,.2,.16,.7);break;
    case 'win':[523,659,784,1047].forEach((f,i)=>bell(f,.26,i*.12,1.2));jingle(.5);bell(1568,.22,.62,1.6);break;
    case 'pew':noise(.26,.28,'bandpass',3200,700,3);tone('sawtooth',900,300,.14,.06);break;
    case 'throw':noise(.18,.28,'bandpass',600,1900,2);break;
    case 'swoosh':noise(.22,.38,'bandpass',2400,480,1.5);break;
    case 'click':tone('square',1800,1800,.025,.1);break;
    case 'gate':noise(.6,.28,'lowpass',320,110,1);tone('sawtooth',70,92,.5,.12);break;
    case 'look':tone('triangle',523,523,.14,.3);tone('triangle',392,370,.26,.3,.16);break;
    case 'tv':tone('square',660,660,.06,.1);tone('square',990,990,.08,.1,.07);break;
    case 'door':tone('sawtooth',190,120,.3,.06);noise(.06,.3,'lowpass',700,300,2,.22);noise(.06,.3,'lowpass',700,300,2,.38);break;
    case 'pff':noise(.15,.22,'lowpass',800,240,1);break;
    case 'crash':for(let i=0;i<6;i++)bell(2000+Math.random()*2600,.08,i*.025,.28);noise(.35,.28,'highpass',3000,6000,1);break;
    case 'crunch':noise(.08,.32,'bandpass',2600,1400,1.2);noise(.06,.22,'bandpass',1800,900,1.2,.05);break;
    case 'snow':noise(.07,.1,'bandpass',1900,1100,.9);break;
    case 'wood':tone('sine',190,120,.05,.1);noise(.03,.06,'lowpass',900,400,1);break;
    case 'ice':tone('sine',1700,1500,.04,.04);noise(.05,.06,'highpass',3000,4000,1);break}}
/* looping sound that plays only while the game keeps asking for it (e.g. the wizard): call loopSnd('wizard') every frame */
const LP={};
function loopSnd(k){if(muted)return;const A=audio();if(!A||!SB[k])return;let l=LP[k];
  if(!l){const s=A.createBufferSource(),g=A.createGain();s.buffer=SB[k][0];s.loop=true;g.gain.value=SG[k]||.9;s.connect(g);g.connect(FX);s.start();l=LP[k]={s,g}}
  l.ts=performance.now()}
setInterval(()=>{const n=performance.now();for(const k in LP)if(n-LP[k].ts>250){try{LP[k].g.gain.setTargetAtTime(0,AC.currentTime,.03);LP[k].s.stop(AC.currentTime+.15)}catch(e){}delete LP[k]}},120);
/* running on snow and ice: a looping excerpt of a real running recording plays for as long as the hero walks (returns true when it handled the step) */
function stepLoop(){const s=LVL===3?(L.arena?'ice':P.x<800?'wood':'snow'):(LVL===2||(LVL===1&&L.arena))?'wood':'snow';const k=s==='snow'?'runsnow':s==='ice'?'runice':null;if(k&&SB[k]){loopSnd(k);return true}return false}
function stepSnd(){const s=LVL===2||(LVL===1&&L.arena)?'wood':LVL===3?(L.arena?'ice':P.x<800?'wood':'snow'):'snow';snd(s)}

/* music: public-domain carols as a quiet music box */
const NOTE=n=>{const m=n.match(/^([A-G])(#?)(\d)$/);const st={C:0,D:2,E:4,F:5,G:7,A:9,B:11}[m[1]]+(m[2]?1:0);return 440*Math.pow(2,(st+12*(+m[3]+1)-69)/12)};
const tune=s=>s.trim().split(/\s+/).map(x=>{const [n,d]=x.split(':');return [n==='R'?0:NOTE(n),d?+d:1]});
const TUNES={
  l1:{bpm:112,bar:4,notes:tune('E5 E5 E5:2 E5 E5 E5:2 E5 G5 C5:1.5 D5:.5 E5:4 F5 F5 F5:1.5 F5:.5 F5 E5 E5 E5:.5 E5:.5 E5 D5 D5 E5 D5:2 G5:2 E5 E5 E5:2 E5 E5 E5:2 E5 G5 C5:1.5 D5:.5 E5:4 F5 F5 F5:1.5 F5:.5 F5 E5 E5 E5:.5 E5:.5 G5 G5 F5 D5 C5:4')},
  l2:{bpm:108,bar:4,notes:tune('G5:1.5 F5:.5 E5 D5 C5 D5 E5 C5 D5:.5 E5:.5 F5:.5 D5:.5 E5:1.5 D5:.5 C5 B4 C5:2 G5:1.5 F5:.5 E5 D5 C5 D5 E5 C5 D5:.5 E5:.5 F5:.5 D5:.5 E5:1.5 D5:.5 C5 B4 C5:2 D5:1.5 E5:.5 F5 D5 E5:1.5 F5:.5 G5 D5 E5:.5 F5:.5 G5 A5:.5 B5:.5 C6 B5 A5 G5:2 G5:1.5 F5:.5 E5 D5 C5 D5 E5 C5 A5:.5 A5:.5 A5:.5 A5:.5 G5:1.5 F5:.5 E5 D5 C5:2')},
  l3:{bpm:132,bar:3,notes:tune('G4 C5 C5:.5 D5:.5 C5:.5 B4:.5 A4 A4 A4 D5 D5:.5 E5:.5 D5:.5 C5:.5 B4 G4 G4 E5 E5:.5 F5:.5 E5:.5 D5:.5 C5 A4 G4:.5 G4:.5 A4 D5 B4 C5:2 G4 C5 C5 C5 B4:2 B4 C5 B4 A4 G4:2 D5 E5 D5 C5 G5 G4 G4:.5 G4:.5 A4 D5 B4 C5:2')},
  boss:{bpm:120,bar:4,notes:tune('E4 E4 B4 B4 A4 G4 F#4 E4 D4 E4 F#4 G4 A4 B4:2 R E4 E4 B4 B4 A4 G4 F#4 E4 D4 E4 F#4 G4 A4 B4:2 R B4 C5 A4 B4 C5 D5 E5 B4 A4 G4 E4 F#4 G4 A4:2 G4 A4 B4:2 C5 B4 B4 A4 G4 F#4 E4:2 R:2')}};
let musicOn=true;try{musicOn=localStorage.getItem('ch_music')!=='0'}catch(e){}
let curTune=null,mPos=0,mTime=0,mBeat=0,mPl=null;
function mbox(f,t,d){[[1,.05],[2,.012],[3,.004]].forEach(([m,v])=>{const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=f*m;
  const len=Math.min(1.6,d+.7);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+len/m);o.connect(g);g.connect(MU);o.start(t);o.stop(t+len+.05)})}
function mbass(f,t,d){const o=AC.createOscillator(),g=AC.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.022,t+.03);
  g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(MU);o.start(t);o.stop(t+d+.05)}
function musicTick(){if(!AC||!MU)return;/* menu music: while the title screen is showing */
  const inMenu=!started&&!CUT&&typeof ovStart!=='undefined'&&ovStart&&!ovStart.hidden;
  if(mPl&&mPl.key==='menu'&&!inMenu){musicStop(mPl,.4);mPl=null}
  if(cPl&&!CUT){musicStop(cPl,.4);cPl=null}
  const on=musicOn&&!muted&&(started||inMenu)&&!won&&!window.__PAUSED;
  if(mPl)musicSched(mPl);
  MU.gain.setTargetAtTime(on?MUSIC_VOL:0,AC.currentTime,.25);if(!on){curTune=null;return}
  /* boss music during the fight; when the boss is freed: a short silence for the victory fanfare, then the level music again */
  const bossDone=!inMenu&&L.arena&&bossFree();if(bossDone&&bossT()<260){if(mPl){musicStop(mPl,.5);mPl=null}curTune=null;return}
  const want=inMenu?'menu':(L.arena&&!bossFree())?['','omi','vake','boss'][LVL]:['','l1','l2','l3'][LVL];
  loadSamples();
  if(MSTATE[want]==='loading')return; /* the real track is on its way: stay quiet rather than start the carol */
  if(inMenu&&!MS[want])return;
  /* a real music file for this part? loop it; otherwise fall back to the music-box carol */
  if(MS[want]){if(!mPl||mPl.key!==want){musicStop(mPl,.6);mPl=musicPlay(want,MU)}curTune=want;return}
  if(mPl){musicStop(mPl,.4);mPl=null}
  const tw=TUNES[want]?want:'boss';
  if(tw!==curTune){curTune=tw;mPos=0;mBeat=0;mTime=AC.currentTime+.6}
  const T=TUNES[curTune],spb=60/T.bpm;
  while(mTime<AC.currentTime+.5){const [f,d]=T.notes[mPos];if(f){mbox(f,mTime,d*spb);if(Math.abs(mBeat%T.bar)<.01){let b=f;while(b>130)b/=2;mbass(b,mTime,spb*T.bar*.9)}}
    mTime+=d*spb;mBeat+=d;mPos++;if(mPos>=T.notes.length){mPos=0;mBeat=0;mTime+=spb*T.bar}}}
setInterval(musicTick,90);
const bMusic=document.getElementById('bMusic');
function musicBtn(){if(!bMusic)return;bMusic.textContent=musicOn?'Muziek uit (B)':'Muziek aan (B)';bMusic.setAttribute('aria-pressed',musicOn?'false':'true')}
function toggleMusic(){musicOn=!musicOn;try{localStorage.setItem('ch_music',musicOn?'1':'0')}catch(e){}musicBtn();audio()}
if(bMusic)bMusic.onclick=()=>{toggleMusic();cv.focus()};musicBtn();
addEventListener('keydown',e=>{if(e.key==='b'||e.key==='B')toggleMusic()});
window.__G.snd=snd;
addEventListener('pointerdown',()=>{const A=audio();if(A&&A.state==='suspended')A.resume()},{once:false});
addEventListener('keydown',()=>{const A=audio();if(A&&A.state==='suspended')A.resume()},{once:false});

/* captions live in their own bar under the picture */
const HELP='';
function signIcon(c){c.clearRect(0,0,128,128);c.fillStyle='#5c3820';c.fillRect(60,64,8,44);c.fillStyle='#b07a3c';c.beginPath();c.roundRect(26,30,76,40,8);c.fill();
  c.fillStyle='#6b4426';c.fillRect(40,44,48,5);c.fillRect(40,55,34,5)}
function showDlg(m){const key=m?(m.hero||'')+(m.ex||'')+m.txt:'';if(key===shown&&dT.textContent)return;shown=key;dlg.hidden=false;const c=dP.getContext('2d');dP.hidden=false;
  if(!m){dlg.classList.add('empty');dT.textContent=HELP;c.clearRect(0,0,128,128);return}
  dlg.classList.remove('empty');dT.textContent=m.txt;if(m.hero){c.clearRect(0,0,128,128);c.drawImage(portrait(m.hero,m.ex),0,0)}else signIcon(c)}
showDlg(null);
