/* ===== game/hook-3d.js =====
   Connects the game to the 3D layer (3d/ files); debug jump links (#dbg-level-x).
   Part of the game bundle: index.html joins all game/ files, in the order listed there, into ONE script
   (so every file shares the same variables). Don't load these files on their own. */
/* ---------- three.js 2.5D layer: hook ---------- */
(function(){
  const K=window.K3D,b3=document.getElementById('b3D');
  if(!K||!K.init(cv,document.getElementById('screen'))){if(b3)b3.hidden=true;return}
  const sync=()=>{window.__K3DON=K.on();if(b3){b3.textContent=K.on()?'3D uit':'3D aan';b3.setAttribute('aria-pressed',K.on())}};sync();
  const toggle=()=>{K.setEnabled(!K.enabled());sync();cv.focus()};
  if(b3)b3.onclick=toggle;
  const _bd=drawBackdrop;
  drawBackdrop=function(cam){if(CUT||!K.on())return _bd(cam);cx.clearRect(0,0,VW,VH)};
  /* Omi's living room is built in 3D: the 2D room picture is left out (cutscenes keep it) */
  const _da=drawArena;
  drawArena=function(){if(CUT||!K.on()||!L.arena)return _da();cx.clearRect(ARENA-8,-20,VW+16,VH+40)};
  const room3D=()=>!CUT&&K.on()&&L&&L.arena;
  const _l2b=drawL2Back;drawL2Back=function(cam){if(!CUT&&K.on()&&L){if(L.arena){cx.clearRect(ARENA-8,-20,VW+16,VH+40);return}
    cx.clearRect(cam-8,-20,VW+16,VH+40);fR(cam-8,GY,VW+16,VH-GY,0,'#2e1c12');return}return _l2b(cam)};
  const _l2s=drawL2Solid;drawL2Solid=function(s){if(room3D()&&s.k==='floor')return;return _l2s(s)};
  const _l3b=drawL3Back;drawL3Back=function(cam){if(room3D()){cx.clearRect(ARENA-8,-20,VW+16,VH+40);return}
    if(!CUT&&K.on()&&L){const a=Math.max(0,cam),b2=cam+VW,t=P.t;if(a<820)cx.clearRect(cam-8,-20,Math.min(810,b2+8)-cam+8,VH+40);
    if(b2>800){fR(Math.max(800,a),GY+8,b2-Math.max(800,a),VH,0,'#1c1d44')}
  if(b2>ARENA-100&&a<ARENA){const A=ARENA;fPl([A-64,GY,A-50,60,A-28,30,A,10,A,GY],'#5a6a88');fPl([A-28,30,A,10,A,40],'#8a9bb8');fPl([A-50,60,A-38,46,A-32,56],'#e8f0ff');
    G.globalCompositeOperation='lighter';glowAt(ARENA-8,GY-16,30,.35+.08*Math.sin(t*.06),'120,200,255');G.globalCompositeOperation='source-over';
    fE(ARENA-6,GY-14,12,16,'#14243c')}
  
    return}return _l3b(cam)};
  const _l3s=drawL3Solid;drawL3Solid=function(s){if(room3D()&&s.k==='floor')return true;return _l3s(s)};
  /* HUD on its own canvas so the 3D lighting does not tint it */
  const hud=document.createElement('canvas');hud.width=cv.width;hud.height=cv.height;const hx=hud.getContext('2d');K.setHud(hud);
  const _hud=drawHUD;drawHUD=function(){if(CUT||!K.on())return _hud();hx.setTransform(1,0,0,1,0,0);hx.clearRect(0,0,hud.width,hud.height);hx.setTransform(SC,0,0,SC,0,0);
    const old=G;G=hx;try{_hud()}finally{G=old}};
  const GK=['ground','stump','floor','counter','block','box','shelf','log','mover','tramp','crate','ice','tblock','iceledge','chimney','bridge'];
  const gtop=(x,feet)=>{let t=null;for(const s of L.solids){if(s.gone||!GK.includes(s.k)||x<s.x||x>=s.x+s.w||s.y<feet-3)continue;if(t===null||s.y<t)t=s.y}return t};
  /* 3D effects hooked to game events */
  const _burst=burst;burst=function(x,y,col,n){_burst(x,y,col,n);if(K.on()&&!CUT)try{K.fx.burst(x,y,col,n)}catch(_){}};
  const freedFx=(x,y)=>{if(K.on())try{K.fx.freed(x,y)}catch(_){}};
  const _fo=freeOmi;freeOmi=function(){_fo();freedFx(L.omi.x,GY-30)};
  const _fv=freeVake;freeVake=function(){_fv();freedFx(L.vake.x,GY-30)};
  const _fg=freeGrem;freeGrem=function(){_fg();freedFx(L.grem.x,GY-34)};
  let lastShots=new Map(),fxT=0;
  function shotFx(){if(!L||!L.shots)return;const now=new Map();fxT++;
    for(const s of L.shots){now.set(s,{x:s.x,y:s.y,t:s.t});if(s.t==='dart')K.fx.trail(s.x-(s.vx||0)*.5,s.y,'#ff9a3c',1);else if(s.t==='tomato'&&fxT%2===0)K.fx.flake(s.x,s.y)}
    for(const [s,p] of lastShots)if(!now.has(s)&&p.x>camX-4&&p.x<camX+VW+4&&p.y<VH){if(p.t==='tomato')K.fx.snow(p.x,p.y,16);else if(p.t==='dart')K.fx.burst(p.x,p.y,'#ff9a3c',5)}
    lastShots=now}
  const _dw=draw;
  draw=function(){_dw();if(!K.on())return;
    const menu=!started&&!CUT&&!ovStart.hidden;
    if(!menu&&!CUT&&started&&!window.__PAUSED)try{shotFx()}catch(_){}
    try{K.frame({mode:CUT?'cut':(menu?'menu':'game'),lvl:LVL,camX,arena:!!(L&&L.arena),L,P,hero:P&&STATS[P.hero],gtop,cut3d:CUT?CUT.b3:null})}
    catch(e){console.warn('3D uitgeschakeld',e);if(/^#dbg/.test(location.hash)){const h=document.querySelector('.eyebrow');if(h)h.textContent='3D FRAME ERROR: '+e.message+' | '+(e.stack||'').split('\n').slice(0,3).join(' | ')}K.setEnabled(false,true);sync()}};
  /* test route: #dbg-<level>-<x> jumps straight to a spot (used while building the 3D version) */
  function dbg(){const m=/^#dbg(?:fx)?-(\d)-(\d+)$/.exec(location.hash||'');if(!m)return;
    showMain();_start(+m[1]);const x=+m[2];P.x=x;P.y=10;camX=Math.max(0,Math.min(ARENA-2-VW,x-100));if(x>=ARENA)({1:enterHouse,2:enterVake,3:enterGrem})[LVL]()}
  addEventListener('hashchange',dbg);setTimeout(dbg,400);
  setInterval(()=>{if(/^#dbg/.test(location.hash)&&window.__PAUSED)resume()},250);
  window.__K3DG={get camX(){return camX},set camX(v){camX=v},get P(){return P},get L(){return L},get LVL(){return LVL},start:lv=>{showMain();_start(lv)}};
})();
