/* ===== game/menu.js =====
   Main menu "Kersthelden", chapter select, pause menu.
   Part of the game bundle: index.html joins all game/ files, in the order listed there, into ONE script
   (so every file shares the same variables). Don't load these files on their own. */
/* ---------- main menu, chapter select and pause ---------- */
window.__PAUSED=false;
const ovPause=document.getElementById('ovPause'),mMain=document.getElementById('mMain'),mChap=document.getElementById('mChap');
const mSplash=document.getElementById('mSplash');
function showMain(){mSplash.hidden=true;mChap.hidden=true;mMain.hidden=false}
function showChap(){mMain.hidden=true;mChap.hidden=false;document.getElementById('bCh1').focus()}
document.getElementById('bChapters').onclick=showChap;
/* the big Start button: the first click also unlocks the browser's sound, so the menu music can begin */
function splashGo(){audio();if(AC&&AC.state==='suspended')AC.resume();showMain();document.getElementById('bStart').focus()}
document.getElementById('bSplash').onclick=splashGo;
/* show the splash only once the Christmas font has loaded (or after 1.5 s), so the button doesn't visibly change font */
{const show=()=>mSplash.classList.add('ready');let f;try{f=Promise.race([Promise.all([document.fonts.load('700 48px "Mountains of Christmas"'),document.fonts.load('600 16px Fredoka')]),new Promise(r=>setTimeout(r,1500))])}catch(e){f=Promise.resolve()}f.then(show,show)}
addEventListener('keydown',e=>{if(mSplash.hidden||ovStart.hidden)return;if(['Shift','Control','Alt','Meta','Tab'].includes(e.key))return;e.preventDefault();e.stopImmediatePropagation();splashGo()},true);
document.getElementById('bBack').onclick=()=>{showMain();document.getElementById('bChapters').focus()};
document.getElementById('bCh1').onclick=()=>{showMain();_start(1)};
document.getElementById('bStart2').onclick=()=>{showMain();start(2)};
document.getElementById('bStart3').onclick=()=>{showMain();start(3)};
const _upd3=update;update=function(f){if(window.__PAUSED)return;_upd3(f)};
function canPause(){return started&&!won&&!CUT&&!!P}
function pause(){if(window.__PAUSED||!canPause())return;window.__PAUSED=true;for(const k in keys)keys[k]=false;if(P){P.vx=0;P.aim=false}ovPause.hidden=false;snd('click');document.getElementById('bResume').focus()}
function resume(){if(!window.__PAUSED)return;window.__PAUSED=false;ovPause.hidden=true;cv.focus()}
function toMenu(){window.__PAUSED=false;ovPause.hidden=true;ovWin.hidden=true;started=false;won=false;LVL=1;buildLevel();showDlg(null);setTitle();showMain();ovStart.hidden=false;document.getElementById('bStart').focus()}
document.getElementById('bResume').onclick=resume;
document.getElementById('bMenu').onclick=toMenu;
addEventListener('keydown',e=>{if(CUT)return;const k=e.key;
  if(!started&&!mChap.hidden&&!ovStart.hidden&&(k==='Escape'||k==='Backspace')){e.preventDefault();showMain();return}
  if(window.__PAUSED){if(k==='m'||k==='M'||k==='b'||k==='B')return;
    if((k==='Escape'||k==='p'||k==='P')&&!e.repeat)resume();
    if(e.target.tagName!=='BUTTON'||(k!==' '&&k!=='Enter'))e.preventDefault();
    e.stopImmediatePropagation();return}
  if((k==='Escape'||k==='p'||k==='P')&&canPause()&&!e.repeat){e.preventDefault();e.stopImmediatePropagation();pause()}},true);
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});

/* menu background: night sky, moon, soft hills, falling snow */
(function(){const c=document.getElementById('mBg'),g=c.getContext('2d');let W=0,H=0,flakes=[],stars=[],t=0;
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function size(){const r=c.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);const w=Math.max(1,Math.round(r.width*d)),h=Math.max(1,Math.round(r.height*d));
    if(w===W&&h===H)return;W=c.width=w;H=c.height=h;
    flakes=[];const n=Math.round(W*H/9000);for(let i=0;i<n;i++){const z=Math.random();flakes.push({x:Math.random()*W,y:Math.random()*H,z,r:(.6+z*2.2)*d,s:(.25+z*.9)*d,p:Math.random()*7})}
    stars=[];for(let i=0;i<70;i++)stars.push({x:Math.random()*W,y:Math.random()*H*.55,r:(Math.random()*.9+.3)*d,p:Math.random()*7})}
  function hill(base,amp,freq,ph,col){g.fillStyle=col;g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=8)g.lineTo(x,base+Math.sin(x*freq+ph)*amp+Math.sin(x*freq*2.3+ph*1.7)*amp*.35);g.lineTo(W,H);g.fill()}
  function trees(base,amp,freq,ph,col,h,step,seed){g.fillStyle=col;for(let x=seed;x<W;x+=step){const y=base+Math.sin(x*freq+ph)*amp+Math.sin(x*freq*2.3+ph*1.7)*amp*.35,s=h*(.7+((x*7919)%13)/26);
    g.beginPath();g.moveTo(x,y-s);g.lineTo(x-s*.32,y+2);g.lineTo(x+s*.32,y+2);g.fill()}}
  function frame(){requestAnimationFrame(frame);if(ovStart.hidden)return;size();t+=still?0:1;
    const sky=g.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#090b26');sky.addColorStop(.6,'#1a1f4d');sky.addColorStop(1,'#2a3168');g.fillStyle=sky;g.fillRect(0,0,W,H);
    for(const s of stars){g.globalAlpha=.35+.35*Math.sin(t*.03+s.p);g.fillStyle='#fff';g.beginPath();g.arc(s.x,s.y,s.r,0,7);g.fill()}g.globalAlpha=1;
    const mx=W*.8,my=H*.2,mr=H*.075,gl=g.createRadialGradient(mx,my,mr*.8,mx,my,mr*5);gl.addColorStop(0,'rgba(255,240,200,.28)');gl.addColorStop(1,'rgba(255,240,200,0)');
    g.fillStyle=gl;g.fillRect(0,0,W,H);g.fillStyle='#fff4d6';g.beginPath();g.arc(mx,my,mr,0,7);g.fill();
    g.fillStyle='rgba(220,205,170,.35)';[[-.3,-.2,.22],[.35,.15,.16],[-.05,.4,.12]].forEach(([a,b,r])=>{g.beginPath();g.arc(mx+a*mr,my+b*mr,r*mr,0,7);g.fill()});
    hill(H*.72,H*.04,.004,1,'#262d63');trees(H*.72,H*.04,.004,1,'#1d2352',H*.07,W/22,10);
    hill(H*.82,H*.035,.006,3,'#353e7c');trees(H*.82,H*.035,.006,3,'#283063',H*.09,W/13,W/30);
    hill(H*.92,H*.025,.005,5,'#c9d2f2');
    for(const f of flakes){f.y+=f.s*(still?0:1);f.x+=Math.sin(t*.012+f.p)*.3*f.z;if(f.y>H+4){f.y=-4;f.x=Math.random()*W}if(f.x<-4)f.x=W+4;if(f.x>W+4)f.x=-4;
      g.globalAlpha=.35+f.z*.55;g.fillStyle='#fff';g.beginPath();g.arc(f.x,f.y,f.r,0,7);g.fill()}g.globalAlpha=1}
  requestAnimationFrame(frame)})();
