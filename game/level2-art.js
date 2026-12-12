/* ===== game/level2-art.js =====
   Level 2 in the flat style: minions, Vake, kitchen/playroom objects.
   Part of the game bundle: index.html joins all game/ files, in the order listed there, into ONE script
   (so every file shares the same variables). Don't load these files on their own. */
/* ================= LEVEL 2 in the flat style: cosy evening house ================= */
function stick(){if(P.stuck>0)return;P.stuck=110;P.vx=0;snd('splat');float(P.x-10,P.y-6,'PLAKKERIG!','#e0a050');
  say(P.hero,'mad',T('gen.syrup'),1800)}

/* minions */
function pancakeStack(x,feet,dir,t,air,charge){G.save();G.translate(x,feet+.3);const sq=air?1.08:(charge?1+.06*Math.sin(t*.8):1);G.scale(dir*.22/sq*1.0,.22*sq);G.translate(-465,-249);
  fE(465,252,32,5,'rgba(40,20,10,.18)');
  [[240,31],[228,30],[216,29]].forEach(([y,r],i)=>{fE(465,y+3,r,8,'#c98f42');fE(465,y,r,8,i===2?'#e8bd76':'#e3b468')});
  fP('M444 214 Q465 205 486 214 Q487 222 482 224 Q480 230 477 224 Q470 222 464 225 Q461 233 458 225 Q450 224 446 222 Z','#7a3e12');
  fR(459,206,13,7,2,'#f6e08a');
  fC(456,232,3.5,'#fff');fC(474,232,3.5,'#fff');fC(457,233,1.8,'#2b2b2b');fC(473,233,1.8,'#2b2b2b');
  sP('M450 227 L459 230 M480 227 L471 230','#7a3e12',2);
  if(charge){fE(465,241,4,3,'#7a3e12')}else sP('M459 241 Q465 237 471 241','#7a3e12',1.5);G.restore()}
function syrupBlob(b){const a=Math.atan2(b.vy,b.vx);G.save();G.translate(b.x,b.y);G.rotate(a);fE(-1.2,0,3.4,2.2,'#9a5a20');fE(.4,-.6,1.4,.8,'rgba(255,220,150,.6)');G.restore()}
function drawEnemy2(e){if(drawEnemyX(e))return;if(e.type==='pancake')pancakeStack(e.x+e.w/2,e.y+e.h,e.dir,e.t||0,e.vy!==0,(e.cool||0)<14&&(e.cool||0)>0);
  if(e.type==='robo'){fE(e.x+e.w/2,e.y+e.h,8,1.6,'rgba(40,40,110,.18)');big15(e.x+e.w/2,e.y+e.h,()=>robot(e.x+e.w/2,e.y+e.h,e.dir,e.t||0,false))}}

/* Vake */
function figVakeFull(o){const S=o.red?'#f29a84':'#efb39b';
  if(o.sit){fR(559,262,10,34,3,'#555b66');fR(572,262,10,34,3,'#4b515c');fE(564,264,7,6,'#5d6470');fE(577,264,7,6,'#555b66');
    fE(564,298,8,3.5,'#3b2a22');fE(577,298,8,3.5,'#3b2a22');G.translate(0,34)}
  else{const sw=o.legs||0;rot(565,234,sw,()=>{fR(561,232,8,64,3,'#555b66');fE(564,298,8,3.5,'#3b2a22')});
    rot(576,234,-sw,()=>{fR(572,232,8,64,3,'#4b515c');fE(577,298,8,3.5,'#3b2a22')})}
  rot(544,178,o.aL||0,()=>{fR(539,176,10,50,5,'#7d6242');fC(544,228,5,S)});
  fP('M548 178 Q544 214 552 236 H589 Q597 214 593 178 Q584 170 570 170 Q556 170 548 178 Z','#8a6d4a');
  fP('M561 172 Q556 205 562 236 H579 Q585 205 580 172 Q570 169 561 172 Z',pat(hatCv));sP('M564 172 L570 182 L576 172','#b3c8de',1.5);
  fP('M571 172 Q590 175 592 200 Q594 222 589 236 H571 Z','rgba(11,35,64,.1)');
  rot(597,178,o.aR||0,()=>{fR(592,176,10,50,5,'#8a6d4a');fC(597,228,5,S);if(o.cap){fR(592,228,10,20,4,'#7a4b1a');fR(595,221,4,9,1.5,'#7a4b1a');fR(592,234,10,6,0,'#f4e6c8')}});
  fR(566,164,9,8,0,'#e5a48c');fC(570,150,18,S);fP('M571 132 Q588 136 588 151 Q586 166 571 168 Z','rgba(200,120,100,.3)');
  fP('M552 152 Q551 140 556 136 Q556 146 557 152 Z','#b8b8b8');fP('M588 152 Q589 140 584 136 Q584 146 583 152 Z','#b8b8b8');
  fC(558,157,4,o.red?'rgba(224,60,50,.55)':'rgba(224,97,79,.4)');fC(582,157,4,o.red?'rgba(224,60,50,.55)':'rgba(224,97,79,.4)');
  G.fillStyle='#b8b8b8';G.fill(P2('M563 157 Q570 154 577 157 Q580 163 576 167 Q570 171 564 167 Q560 163 563 157 Z M566 159.5 Q570 165 574 159.5 Q570 161.5 566 159.5 Z'),'evenodd');
  face(o,[564,148],[576,148],1.6,[570,161],3,'#9a9a9a',true)}
function armchair(){fR(516,160,108,112,24,'#8a3a2e');[[548,190],[570,186],[592,190],[559,214],[581,214]].forEach(([a,b])=>fC(a,b,2,'#6e2c22'));
  fR(500,212,26,74,12,'#9e4636');fR(614,212,26,74,12,'#9e4636');fR(500,212,26,10,6,'#b2523f');fR(614,212,26,10,6,'#b2523f');
  fR(520,258,100,24,8,'#a64a3a');fR(518,276,104,20,6,'#7a3228');fR(526,294,9,8,2,'#3e1a14');fR(605,294,9,8,2,'#3e1a14')}
function drawVake(){const v=L.vake;if(!L.arena&&camX<ARENA-VW)return;const fl=v.hit>0&&v.hit%6<3&&v.phase==='sleep';
  const sleep=v.phase==='sleep'&&!v.free;const ex=v.free?'happy':(sleep?'sleep':(v.angry>0?'mad':'spell'));
  if(!v.free){G.globalAlpha=.15+.06*Math.sin(P.t*.1);fE(v.mode==='hop'?v.bx:v.x,(v.mode==='hop'?v.by:GY)-24,26,26,'#9b5cff');G.globalAlpha=1}
  const K=.22;G.save();G.translate(v.x,GY);G.scale(K,K);G.translate(-570,-300);armchair();G.restore();
  const o={ex,blink:sleep||P.t%200<6,red:v.angry>0,aL:0,aR:0};
  if(v.mode==='hop'){const k=Math.min(1,v.ht/v.hd);fE(v.tx,GY,9*(.6+.4*k),1.6,'rgba(42,27,47,.3)');o.aL=2.4;o.aR=-2.4;o.legs=Math.sin(k*Math.PI)*.3;
    G.save();G.translate(v.bx,v.by);G.scale(K,K);G.translate(-570,-300);figVakeFull(o);G.restore()}
  else{o.sit=true;
    if(v.phase==='caps'&&v.t>0&&v.t<250){const m=v.t%60;if(m>=4&&m<16){o.aR=(m-4)/12*.9;o.cap=true}else if(m>=16&&m<24)o.aR=.9-(m-16)/8*3.1}
    if(v.phase==='knees'){o.aL=-.35+Math.sin(P.t*.4)*.12;o.aR=.35-Math.sin(P.t*.4)*.12}
    if(v.free){o.aL=2.5;o.aR=-2.5+Math.sin(P.t*.2)*.2}
    G.save();G.translate(v.x,GY+(sleep?1:0));G.scale(K,K);G.translate(-570,-300);figVakeFull(o);G.restore()}
  if(fl){G.globalAlpha=.45;fE(v.x,GY-24,10,13,'#fff');G.globalAlpha=1}
  if(!v.free){const hx=v.mode==='hop'?v.bx:v.x,hy=v.mode==='hop'?v.by-44:GY-40;for(let i=0;i<v.hp;i++)heart(hx-9+i*6,hy,.85,v.phase==='sleep'?'#ff4d4d':'#9b5cff')}}

function drawWave(b){G.save();G.translate(b.x,GY);fP('M-4 0 Q-3 -5 0 -5.5 Q3 -5 4 0 Z','rgba(223,232,255,.85)');fP('M-2.5 0 Q-2 -3 0 -3.4 Q2 -3 2.5 0 Z','#fff');G.restore()}

/* level objects */
function drawL2Solid(s){const x=s.x,y=s.y,w=s.w,h=s.h;
  if(s.k==='floor'){const kit=x<1054,a=Math.max(x,Math.floor(camX/8)*8-8),e=Math.min(x+w,camX+VW+8);
    if(kit){fR(a,y,e-a,h,0,'#d8cdbb');for(let i=Math.floor(a/8)*8;i<e;i+=8)for(let j=y;j<y+h;j+=8)if(((i/8|0)+((j-y)/8|0))%2)fR(i,j,8,8,0,'#4a4e6a')}
    else{fR(a,y,e-a,h,0,'#b07338');for(let j=y+5;j<y+h;j+=6)fR(a,j,e-a,.7,0,'#9a6430');for(let i=Math.floor(a/23)*23;i<e;i+=23)fR(i,y,.7,h,0,'#9a6430')}
    fR(a,y,e-a,1.2,0,'rgba(0,0,0,.18)');return}
  if(s.k==='counter'){fR(x,y+3,w,h-3,1,'#5f7f9e');for(let i=x+2;i<x+w-10;i+=20){fR(i,y+7,18,h-9,1.5,'#6f90b0');fR(i+13,y+14,1.6,4,.8,'#f4cf5a')}
    fR(x+w*.62,y+3,w*.38,h-3,0,'rgba(11,35,64,.12)');fR(x-1,y,w+2,4,1.5,'#efe8dc');fR(x-1,y+3,w+2,1,0,'#c9c0b2');return}
  if(s.k==='shelf'){fR(x,y,w,h,1,'#b07338');fR(x,y,w,1.2,.6,'#c8873a');fPl([x+3,y+h,x+5,y+h,x+3,y+h+4],'#7a4b2a');fPl([x+w-3,y+h,x+w-5,y+h,x+w-3,y+h+4],'#7a4b2a');return}
  if(s.k==='door'){const b=y+h,box=(bx,by,bw,bh,lab)=>{fR(bx,by,bw,bh,1,'#b88550');fR(bx,by,bw,2.5,1,'#cc9a66');fR(bx+bw/2-1.5,by,3,bh,0,'#d9c08a');fR(bx+bw*.65,by,bw*.35,bh,0,'rgba(60,30,10,.13)');
      if(lab){G.font='600 3.6px Fredoka, sans-serif';G.fillStyle='#7a4b2a';G.fillText(lab,bx+2,by+bh-3)}};
    fR(x,b,w,GY-b,0,'#3a2412');fR(x,b,w,3,0,'rgba(0,0,0,.35)');G.globalAlpha=.55;fR(x,b,5,GY-b,0,'#7a5232');fR(x+w-5,b,5,GY-b,0,'#7a5232');G.globalAlpha=1;
    [[b-16,[[x-4,26,'KERST'],[x+22,26]]],[b-31,[[x+1,21],[x+22,23,'BOEKEN']]],[b-47,[[x-3,27],[x+24,21]]],[b-62,[[x+3,38,'SPEELGOED']]],[b-78,[[x-1,23],[x+22,23]]],[b-93,[[x+2,40]]]]
      .forEach(([by,row])=>row.forEach(([bx,bw,lab])=>box(bx,by,bw,15,lab)));
    fR(x-6,b-3,w+12,6,1.5,'#c99a62');fR(x-6,b+2.4,w+12,1,0,'rgba(0,0,0,.25)');
    fPl([x-6,b+3,x-2,b+3,x-6,GY-6],'#c99a62');fPl([x+w+6,b+3,x+w+2,b+3,x+w+6,GY-6],'#c99a62');return}
  if(s.k==='block'){const C=['#e85a4c','#f4cf5a','#4f8fe0','#4cb86a','#f07ab0'];for(let j=y;j<y+h;j+=10)for(let i=x;i<x+w;i+=10){const c=C[((i+j)/10|0)%5],bw=Math.min(10,x+w-i),bh=Math.min(10,y+h-j);
    fR(i+.3,j+.3,bw-.6,bh-.6,1.5,c);fR(i+.3,j+.3,bw-.6,2,1,'rgba(255,255,255,.25)')}return}
  if(s.k==='tblock'){const c=['#e85a4c','#f4cf5a','#4f8fe0','#4cb86a'][(y/16|0)%4];fR(x+.3,y+.3,15.4,15.4,2,c);fR(x+.3,y+.3,15.4,3,1.5,'rgba(255,255,255,.25)');
    G.font='600 9px Fredoka, sans-serif';G.fillStyle='rgba(255,255,255,.85)';G.textAlign='center';G.fillText('VKOS'[(y/16|0)%4],x+8,y+11.5);G.textAlign='start';return}
  if(s.k==='box'){fR(x,y,w,h,1.5,'#b88550');fR(x,y,w,4,1,'#cc9a66');fR(x+w/2-2,y,4,h,0,'#d9c08a');fR(x+w*.6,y,w*.4,h,0,'rgba(60,30,10,.12)');
    G.font='600 4.5px Fredoka, sans-serif';G.fillStyle='#7a4b2a';G.fillText('ZWAAR',x+3,y+h-4);return}
  if(s.k==='tramp'){const sq=s.boing>0?2:0;fR(x+2,y+2,2,h,1,'#555b66');fR(x+w-4,y+2,2,h,1,'#555b66');fR(x,y+sq,w,3,1.5,'#e85a4c');fR(x+2,y+sq+.4,w-4,1,.5,'#ffd0c8');return}
  if(s.k==='mover'){const y0=y;fR(x,y0,w,h-1,1.5,'#4f8fe0');fR(x+2,y0+1,7,2,.8,'#f4cf5a');fR(x+w-8,y0-6,6,6,1,'#e85a4c');fR(x+w-6.5,y0-9,3,3,.5,'#555b66');
    fC(x+6,y0+h,2.2,'#2a2a3a');fC(x+w-6,y0+h,2.2,'#2a2a3a');fC(x+6,y0+h,.8,'#9aa0c4');fC(x+w-6,y0+h,.8,'#9aa0c4');
    const k=(P.t%40)/40;G.globalAlpha=.6*(1-k);fC(x+w-5,y0-11-k*8,1.5+k*2,'#fff');G.globalAlpha=1;return}
  if(s.k==='jar'){drawJar(x+11,y+14);return}
  if(s.k==='bridge'){fR(x,y,w,h,1.5,'#c8873a');for(let i=x+6;i<x+w;i+=8)fR(i,y+1,.8,h-2,0,'#9a6430');return}}
function drawJar(cx0,cy0){fR(cx0-10,cy0-10,20,23,4,'rgba(207,232,245,.85)');fR(cx0-8,cy0-13.5,16,4,1.5,'#c8873a');
  for(const [a,b] of [[-5,0],[2,-2],[-2,5],[4,4]]){fC(cx0+a,cy0+b,2.2,'#c98a4a');fC(cx0+a+.5,cy0+b,.6,'#4a2a1a')}fR(cx0-8,cy0-8,1.6,14,.8,'rgba(255,255,255,.7)')}
function drawTarget2(b){const sw=b.swing>0?Math.sin(b.swing*.5)*2:0;
  if(b.style==='jar'){if(!b.hit)drawJar(b.x+sw,b.y-2);else if(L.jar<26){const y=36+(L.jar*L.jar)*.09;drawJar(b.x+7,Math.min(104,y))}}
  if(b.style==='button'){fR(b.x-10,b.y+6,20,GY-b.y-6,1,'#9aa0c4');fR(b.x+1,b.y+6,9,GY-b.y-6,0,'rgba(20,20,60,.12)');for(let j=b.y+12;j<GY;j+=8)fR(b.x-10,j,20,.7,0,'#7c83a8');
    for(let i=-10;i<10;i+=6)fR(b.x+i,b.y+2,4,4.5,.8,'#9aa0c4');fR(b.x-3,b.y+30,6,10,[3,3,0,0],'#3a3f5c');
    G.save();G.translate(b.x,b.y);fP('M-5 2 Q-5 -3.5 0 -3.8 Q5 -3.5 5 2 Z',b.hit?'#8a3a3a':'#e8322e');fP('M-3 1 Q-3 -2 -.5 -2.6 Q-1.6 -1 -1.6 1 Z','rgba(255,255,255,.4)');fR(-6,1.5,12,1.6,.8,'#555b66');G.restore();
    sL([b.x+6,b.y-14,b.x+6,b.y-2],'#555b66',.8);fPl([b.x+6.4,b.y-14,b.x+13,b.y-12,b.x+6.4,b.y-10],'#f4cf5a');
    if(!b.hit){glowAt(b.x,b.y-1,9,.2+.08*Math.sin(P.t*.12),'255,90,90')}}}

function garland(a,b,y,seed){G.strokeStyle='#2f7a4a';G.lineWidth=1.6;G.beginPath();for(let x=Math.floor(a/40)*40;x<b;x+=40){G.moveTo(x,y);G.quadraticCurveTo(x+20,y+7,x+40,y)}G.stroke();
  for(let x=Math.floor(a/10)*10;x<b;x+=10){const t=(x-Math.floor(x/40)*40)/40,yy=y+28*t*(1-t)*0.5;fC(x,yy+1,.9,['#ff6a5a','#ffd93d','#6aa8ff','#ff8ad0'][((x/10|0)+Math.floor(P.t/24)+seed)%4])}}
function lamp(x,y,len){sL([x,0,x,y],'#3a3045',.6);fPl([x-5,y+4,x+5,y+4,x+3,y,x-3,y],'#3a3045');G.globalCompositeOperation='lighter';glowAt(x,y+12,30,.22);G.globalCompositeOperation='source-over';fE(x,y+4.4,2.5,1,'#ffe2a0')}
function drawL2Back(cam){const a=Math.max(0,cam),b2=cam+VW,t=P.t;
  if(a<1054){const e=Math.min(1054,b2);fR(a,0,e-a,GY,0,'#d9c7ae');for(let j=48;j<GY;j+=8)fR(a,j,e-a,.5,0,'rgba(120,90,60,.15)');for(let i=Math.floor(a/8)*8;i<e;i+=8)fR(i,48,.5,GY-48,0,'rgba(120,90,60,.15)');
    fR(a,0,e-a,4,0,'#a8896a');
    for(let i=0;i<1054;i+=110){if(i+100<a||i>e)continue;fR(i+10,6,90,26,1.5,'#4f6f8e');fR(i+11,7,43,24,1,'#5f7f9e');fR(i+56,7,43,24,1,'#5f7f9e');fC(i+50,20,1.2,'#f4cf5a');fC(i+60,20,1.2,'#f4cf5a')}
    garland(a,e,33,0);
    const wx=330;if(wx<e&&wx+50>a){fR(wx-2,38,54,38,2,'#efe8dc');fR(wx,40,50,34,1,'#1b2350');fC(wx+38,49,4,'#fff4e4');fR(wx,64,50,10,0,'#2a3070');
      for(let i=0;i<8;i++)fC(wx+2+((i*13+t*.3)%46),42+((i*7+t*.5)%30),.6,'#fff');fR(wx+24,40,2,34,0,'#efe8dc');fR(wx-4,73,58,3,1,'#efe8dc')}
    const fx=440;if(fx<e&&fx+30>a){fR(fx,46,30,72,3,'#eef0f4');fR(fx+18,46,12,72,0,'rgba(11,35,64,.08)');sL([fx,74,fx+30,74],'#b8bdd0',.8);fR(fx+24,56,1.8,10,.9,'#9aa0c4');fR(fx+24,80,1.8,14,.9,'#9aa0c4');
      fR(fx+5,52,6,6,1,'#e8322e');fC(fx+16,56,2.5,'#4cb86a');fR(fx+6,84,8,5,1,'#f4cf5a')}
    [180,690,940].forEach(x=>{if(x>a-30&&x<e+30)lamp(x,54)});
    const c=L.cat.x;if(c>a-20&&c<e+20){const aw=L.cat.meow>0;fE(c+1,GY-.5,9,1.2,'rgba(0,0,0,.15)');fE(c,GY-4,8,4.5,'#e8893a');fC(c-6,GY-6,3.8,'#e8893a');
      fPl([c-9,GY-8,c-8,GY-12,c-6,GY-9],'#e8893a');fPl([c-5,GY-9,c-3.5,GY-12.5,c-2.5,GY-8],'#e8893a');sL([c+6,GY-3,c+10,GY-6,c+9,GY-8],'#e8893a',1.6);
      for(let i=-3;i<6;i+=3)sL([c+i,GY-8,c+i+1,GY-5],'#c8641e',.7);
      if(aw){fC(c-7.5,GY-6.5,.8,'#4cb86a');fC(c-4.5,GY-6.5,.8,'#4cb86a')}else{sL([c-8.3,GY-6.5,c-6.8,GY-6.5],'#3a2a2a',.5);sL([c-5.2,GY-6.5,c-3.7,GY-6.5],'#3a2a2a',.5)}
      if(!aw&&t%80<50){G.font='600 4px Fredoka, sans-serif';G.fillStyle='rgba(255,255,255,.8)';G.fillText('z',c-2,GY-12-(t%80)/12)}}}
  fR(a,GY,b2-a,VH-GY,0,'#2e1c12');
  if(b2>1054){const s0=Math.max(1054,a);fR(s0,0,b2-s0,GY,0,'#c9773a');for(let i=Math.floor(s0/16)*16;i<b2;i+=16)fR(i,0,8,107,0,'rgba(255,220,160,.08)');
    fR(s0,107,b2-s0,11,0,'#b8652a');fR(s0,106,b2-s0,1.5,0,'#e0a060');for(let i=Math.floor(s0/24)*24;i<b2;i+=24)fR(i,108,.8,10,0,'#9a5422');garland(s0,b2,8,2);
    for(const [x,y,c] of [[1120,30,'#4f8fe0'],[1440,24,'#4cb86a'],[1620,34,'#f07ab0'],[1960,30,'#f4cf5a']]){if(x>b2||x+24<a)continue;fR(x,y,22,26,1,'#fff3d6');
      G.save();G.translate(x+11,y+13);fP('M0 -5 L1.5 -1.5 L5 -1.5 L2.2 .8 L3.2 4.5 L0 2.3 L-3.2 4.5 L-2.2 .8 L-5 -1.5 L-1.5 -1.5 Z',c);G.restore()}
    [1250,1560,1760].forEach(x=>{if(x>a-30&&x<b2+30)lamp(x,46)});
    for(const [x,w] of [[1060,110],[1430,80],[1820,70]])if(x<b2&&x+w>a)fE(x+w/2,GY+.5,w/2,1.6,'#4f8fe0')}
  if(b2>ARENA){const x0=ARENA;fR(x0,0,VW,GY,0,'#566948');for(let i=x0+6;i<x0+VW;i+=14)fR(i,0,2,78,0,'rgba(255,255,255,.05)');
    fR(x0,78,VW,40,0,'#7a4b2a');for(let i=x0;i<x0+VW;i+=18)fR(i,78,.7,40,0,'#5c3820');fR(x0,78,VW,2.5,0,'#9a6a3a');
    fR(x0+16,20,42,40,2,'#e8dcc8');fR(x0+19,23,36,34,1,'#1b2350');fC(x0+46,31,3.5,'#fff4e4');for(let i=0;i<8;i++)fC(x0+21+((i*9+t*.25)%32),24+((i*5+t*.45)%31),.6,'#fff');
    fR(x0+36,23,2,34,0,'#e8dcc8');fR(x0+14,56,46,3,1,'#e8dcc8');
    fC(x0+88,32,9,'#c8873a');fC(x0+88,32,7.6,'#f2f2f7');sL([x0+88,32,x0+88,27],'#2a2a3a',.9);sL([x0+88,32,x0+91.5,32],'#2a2a3a',.9);
    fR(x0+110,92,26,3,1,'#9a6a3a');fR(x0+113,95,2,23,0,'#7a4b2a');fR(x0+131,95,2,23,0,'#7a4b2a');fR(x0+118,83,6,9,1.5,'rgba(191,230,255,.7)');
    fR(x0+144,104,26,14,1,'#c8873a');for(let i=0;i<4;i++){fR(x0+147+i*6,94,3.5,12,1,'#7a4b1a');fR(x0+147.5+i*6,93,2.5,2,.5,'#cfd3e6')}
    G.globalCompositeOperation='lighter';glowAt(L.vake.x,40,60,.12);G.globalCompositeOperation='source-over';
    const tx=x0+238;fR(tx-2,GY-8,4,8,0,'#6b4426');
    [[GY-58,7,16],[GY-46,10,18],[GY-32,13,22]].forEach(([y,w,h])=>{fPl([tx,y,tx+w,y+h,tx-w,y+h],'#2f7a4a');fPl([tx,y,tx+w,y+h,tx,y+h],'#245f39')});
    [[0,-52],[-3,-44],[4,-40],[-6,-32],[5,-28],[-8,-20],[8,-18],[0,-24],[-2,-36],[10,-12],[-10,-12]].forEach(([dx,dy],i)=>fC(tx+dx,GY+dy,.9,['#ff4d4d','#ffd93d','#3d8bff','#ff5fa2'][(i+Math.floor(t/20))%4]));
    G.save();G.translate(tx,GY-60);fP('M0 -3 L.9 -.9 L3 -.9 L1.3 .5 L2 2.6 L0 1.3 L-2 2.6 L-1.3 .5 L-3 -.9 L-.9 -.9 Z','#ffd93d');G.restore()}}
function drawL2Front(){
  for(const g of L.gifts)if(!g.got){const b=Math.sin(P.t*.12+g.x)*.8,x=g.x,y=g.y+b;glowAt(x+5,y+5,11,.25+.1*Math.sin(P.t*.1+x),'200,160,255');
    fR(x,y+2,10,8,1,'#9b5cff');fR(x+5,y+2,5,8,0,'rgba(11,35,64,.15)');fR(x+4,y+2,2,8,0,'#f4cf5a');fR(x-.5,y,11,2.6,1,'#ad74ff');fR(x+4,y,2,2.6,0,'#f4cf5a');
    fE(x+3.3,y-.7,1.8,1.1,'#f4cf5a',-.4);fE(x+6.7,y-.7,1.8,1.1,'#f4cf5a',.4);
    if(P.t%40<12){const r=(P.t%40<6?P.t%40:12-P.t%40)*.25;fPl([x+10,y-2-r*1.6,x+10+r*.4,y-2,x+10+r*1.6,y-2,x+10+r*.4,y-2+r*.4,x+10,y-2+r*1.6,x+10-r*.4,y-2,x+10-r*1.6,y-2,x+10-r*.4,y-2-r*.4],'#fff')}}
  if(L.puddles)L.puddles.forEach(p=>{G.globalAlpha=Math.min(1,p.t/60);fE(p.x,p.y,6.5,1.7,'#9a5a20');fE(p.x-1.5,p.y-.4,2.4,.6,'rgba(255,220,150,.5)');G.globalAlpha=1});
  for(const p of L.plush)drawPlush(p)}
