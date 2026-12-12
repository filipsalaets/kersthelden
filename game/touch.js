/* ===== game/touch.js =====
   On-screen touch controls for tablet and phone.
   Part of the game bundle: index.html joins all game/ files, in the order listed there, into ONE script
   (so every file shares the same variables). Don't load these files on their own. */
/* ---------- touch controls (tablet / phone) ---------- */
(function(){
  const scr=document.getElementById('screen');
  const coarse=matchMedia('(any-pointer:coarse)').matches||('ontouchstart' in window)||navigator.maxTouchPoints>0;
  if(!coarse)return;
  const st=document.createElement('style');
  st.textContent=`
  .screen{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:manipulation}
  #tc{position:absolute;z-index:4;pointer-events:none;line-height:1;touch-action:none}
  #tc .tb{position:absolute;pointer-events:auto;touch-action:none;display:flex;align-items:center;justify-content:center;
    border-radius:50%;background:rgba(255,255,255,.16);border:2px solid rgba(255,255,255,.45);color:#fff;
    font-family:var(--display);font-weight:600;-webkit-tap-highlight-color:transparent;box-sizing:border-box}
  #tc .tb.on{background:rgba(244,207,90,.45);border-color:#f4cf5a}
  #tc .pad{position:absolute;pointer-events:auto;touch-action:none;left:calc(var(--u)*3);bottom:calc(var(--u)*4);
    width:calc(var(--u)*50);height:calc(var(--u)*26)}
  #tc .pad .tb{pointer-events:none;width:calc(var(--u)*23);height:calc(var(--u)*23);bottom:0;font-size:calc(var(--u)*10)}
  #tc .hero{position:absolute;pointer-events:auto;touch-action:none;background:transparent;border:0;padding:0;border-radius:50%}
  #tc .tip{position:absolute;left:50%;top:calc(var(--u)*18);transform:translateX(-50%);pointer-events:none;
    font:600 calc(var(--u)*4.2)/1.2 var(--display);color:#fff;background:rgba(21,24,50,.7);padding:.3em .8em;border-radius:1em;white-space:nowrap;transition:opacity .6s}
  .tch-only{display:contents}`;
  document.head.appendChild(st);

  const tc=document.createElement('div');tc.id='tc';tc.hidden=true;
  tc.innerHTML=`
    <div class="pad" id="tPad"><div class="tb" id="tL" style="left:0">◀</div><div class="tb" id="tR" style="left:calc(var(--u)*27)">▶</div></div>
    <div class="tb" id="tJ" style="right:calc(var(--u)*3);bottom:calc(var(--u)*4);width:calc(var(--u)*27);height:calc(var(--u)*27);font-size:calc(var(--u)*7)">Spring</div>
    <div class="tb" id="tX" style="right:calc(var(--u)*33);bottom:calc(var(--u)*13);width:calc(var(--u)*22);height:calc(var(--u)*22);font-size:calc(var(--u)*10)">🧹</div>
    <div class="tb" id="tUp" hidden style="right:calc(var(--u)*57);bottom:calc(var(--u)*26);width:calc(var(--u)*15);height:calc(var(--u)*15);font-size:calc(var(--u)*7)">▲</div>
    <div class="tb" id="tDn" hidden style="right:calc(var(--u)*57);bottom:calc(var(--u)*8);width:calc(var(--u)*15);height:calc(var(--u)*15);font-size:calc(var(--u)*7)">▼</div>
    <button id="bPause" aria-label="Pauze">❚❚</button>
    <div class="tip" id="tTip">Tik op een gezichtje rechtsboven om van held te wisselen</div>`;
  scr.appendChild(tc);

  /* invisible tap zones over the three hero faces in the HUD (top right of the game) */
  ORDER.forEach((k,i)=>{const b=document.createElement('button');b.className='hero';b.setAttribute('aria-label','Wissel naar '+k);
    const x=VW-58+i*19-1.5;b.style.cssText=`left:${x/VW*100}%;top:0;width:${20/VW*100}%;height:${24/VH*100}%`;
    b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();send('keydown',String(i+1));send('keyup',String(i+1))});
    tc.appendChild(b)});

  function send(type,key){dispatchEvent(new KeyboardEvent(type,{key,bubbles:true}))}
  const held={};function down(key){if(held[key])return;held[key]=true;keys[key]=true;send('keydown',key)}
  function up(key){if(!held[key])return;held[key]=false;keys[key]=false;send('keyup',key)}

  /* simple hold buttons */
  function hold(el,key,cb){const ids=new Set();
    el.addEventListener('pointerdown',e=>{e.preventDefault();try{el.setPointerCapture(e.pointerId)}catch(_){};ids.add(e.pointerId);el.classList.add('on');down(key);cb&&cb()});
    const end=e=>{if(!ids.delete(e.pointerId))return;if(!ids.size){el.classList.remove('on');up(key)}};
    el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);el.addEventListener('lostpointercapture',end)}
  hold(document.getElementById('tJ'),' ');
  document.getElementById('bPause').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();pause()});
  hold(document.getElementById('tX'),'x');
  hold(document.getElementById('tUp'),'ArrowUp');
  hold(document.getElementById('tDn'),'ArrowDown');

  /* left/right pad: slide your thumb between the two arrows */
  const pad=document.getElementById('tPad'),tL=document.getElementById('tL'),tR=document.getElementById('tR');let padId=null;
  function padAt(e){const r=pad.getBoundingClientRect(),right=e.clientX>r.left+r.width/2;
    if(right){up('ArrowLeft');down('ArrowRight')}else{up('ArrowRight');down('ArrowLeft')}
    tL.classList.toggle('on',!right);tR.classList.toggle('on',right)}
  function padEnd(e){if(e.pointerId!==padId)return;padId=null;up('ArrowLeft');up('ArrowRight');tL.classList.remove('on');tR.classList.remove('on')}
  pad.addEventListener('pointerdown',e=>{e.preventDefault();if(padId!==null)return;padId=e.pointerId;try{pad.setPointerCapture(e.pointerId)}catch(_){};padAt(e)});
  pad.addEventListener('pointermove',e=>{if(e.pointerId===padId)padAt(e)});
  pad.addEventListener('pointerup',padEnd);pad.addEventListener('pointercancel',padEnd);pad.addEventListener('lostpointercapture',padEnd);
  tc.addEventListener('contextmenu',e=>e.preventDefault());

  /* keep the layer exactly over the game picture, and show it only while playing */
  const tX=document.getElementById('tX'),tUp=document.getElementById('tUp'),tDn=document.getElementById('tDn'),tTip=document.getElementById('tTip');
  const ICON={dad:'🧹',robin:'❄️',conner:'🎯'};let lastBox='',lastHero='',tipT=0;
  function releaseAll(){for(const k in held)up(k);tc.querySelectorAll('.on').forEach(n=>n.classList.remove('on'));padId=null}
  function tick(){
    const show=started&&!won&&!CUT&&P&&!window.__PAUSED;
    if(tc.hidden===!!show){tc.hidden=!show;if(!show)releaseAll();else tipT=performance.now()}
    if(show){
      const box=cv.offsetLeft+','+cv.offsetTop+','+cv.offsetWidth+','+cv.offsetHeight;
      if(box!==lastBox){lastBox=box;tc.style.left=cv.offsetLeft+'px';tc.style.top=cv.offsetTop+'px';tc.style.width=cv.offsetWidth+'px';tc.style.height=cv.offsetHeight+'px';tc.style.setProperty('--u',(cv.offsetHeight/100)+'px')}
      if(P.hero!==lastHero){lastHero=P.hero;tX.textContent=ICON[P.hero]||'X'}
      const aim=!!P.aim;if(tUp.hidden===aim){tUp.hidden=tDn.hidden=!aim}
      tTip.style.opacity=performance.now()-tipT<6000?1:0}
    requestAnimationFrame(tick)}
  requestAnimationFrame(tick);

  /* held upright on a touch device: pause (the "turn your device" screen covers the game) and try to lock landscape */
  const upright=matchMedia('(orientation:portrait) and (pointer:coarse)');
  const onTurn=()=>{if(upright.matches)try{pause()}catch(_){}};
  upright.addEventListener?upright.addEventListener('change',onTurn):upright.addListener(onTurn);
  document.addEventListener('pointerdown',()=>{try{screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{})}catch(_){}},{once:true});

  /* full screen: iPad Safari needs the webkit name; try to lock landscape where allowed */
  document.getElementById('bFull').onclick=()=>{const el=scr;
    const fs=el.requestFullscreen||el.webkitRequestFullscreen;
    try{const r=fs&&fs.call(el);const lock=()=>{try{screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{})}catch(_){}};
      if(r&&r.then)r.then(lock).catch(()=>{});else lock()}catch(_){}};
  if(!scr.requestFullscreen&&!scr.webkitRequestFullscreen)document.getElementById('bFull').hidden=true;
  document.addEventListener('webkitfullscreenchange',()=>{scr.classList.toggle('wfs',!!document.webkitFullscreenElement)});
  const st2=document.createElement('style');st2.textContent=`.screen.wfs{border:0;border-radius:0;align-items:center;justify-content:center;width:100%;height:100%}
  .screen.wfs #game{flex:1 1 0;min-height:0;width:auto;height:auto;max-width:100%}.screen.wfs .dlg{width:100%;flex:none}`;document.head.appendChild(st2);

  /* touch hint in the controls card */
  const keysCard=document.querySelector('.keys');if(keysCard){const s=document.createElement('span');s.innerHTML='<kbd>Tablet</kbd>';const t=document.createElement('span');
    t.textContent='◀ ▶ lopen (je duim mag schuiven), Spring-knop, aanvalsknop (Robin: ingedrukt houden en mikken met ▲ ▼), tik op een gezichtje rechtsboven om te wisselen. Tip: draai de tablet liggend en kies Volledig scherm.';
    keysCard.prepend(s,t)}
})();
