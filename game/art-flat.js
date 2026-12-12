/* ===== game/art-flat.js =====
   The polished flat (Alto-like) art: faces, heroes, grandparents, minions, backgrounds, level objects, HUD, frame.
   Part of the game bundle: index.html joins all game/ files, in the order listed there, into ONE script
   (so every file shares the same variables). Don't load these files on their own. */
/* ================= POLISHED FLAT STYLE (Alto-like rebuild) =================
   Everything below overrides the pixel drawing routines for Level 1 and the
   heroes. Game logic above is unchanged. World units stay 256x144; the canvas
   is rendered at 4x so shapes are smooth. */
const SC=4;cv.width=VW*SC;cv.height=VH*SC;cx.imageSmoothingEnabled=false;
let G=cx;const PC={};
function P2(d){return PC[d]||(PC[d]=new Path2D(d))}
function fP(d,c){G.fillStyle=c;G.fill(P2(d))}
function sP(d,c,w){G.strokeStyle=c;G.lineWidth=w;G.lineCap='round';G.lineJoin='round';G.stroke(P2(d))}
function fE(x,y,rx,ry,c,r){G.fillStyle=c;G.beginPath();G.ellipse(x,y,rx,ry,r||0,0,6.2832);G.fill()}
function fC(x,y,r,c){fE(x,y,r,r,c)}
function fR(x,y,w,h,r,c){G.fillStyle=c;G.beginPath();G.roundRect(x,y,w,h,r);G.fill()}
function fPl(a,c){G.fillStyle=c;G.beginPath();G.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)G.lineTo(a[i],a[i+1]);G.closePath();G.fill()}
function sL(a,c,w){G.strokeStyle=c;G.lineWidth=w;G.lineCap='round';G.lineJoin='round';G.beginPath();G.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)G.lineTo(a[i],a[i+1]);G.stroke()}
function rot(x0,y0,a,fn){G.save();G.translate(x0,y0);G.rotate(a);G.translate(-x0,-y0);fn();G.restore()}
function shadeIn(rx,ry,rw,rh,rr,x,y,w,h,c){G.save();G.beginPath();G.roundRect(rx,ry,rw,rh,rr);G.clip();G.fillStyle=c||'rgba(11,35,64,.13)';G.fillRect(x,y,w,h);G.restore()}
function glowAt(x,y,r,a,col){const g=G.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${col||'255,200,110'},${a})`);g.addColorStop(1,`rgba(${col||'255,200,110'},0)`);G.fillStyle=g;G.fillRect(x-r,y-r,r*2,r*2)}
function heart(x,y,s,c){G.save();G.translate(x,y);G.scale(s,s);fP('M0 2.2 C-3.2 -0.4 -2.6 -3.4 -0.9 -3.2 C-0.3 -3.1 0 -2.6 0 -2.3 C0 -2.6 0.3 -3.1 0.9 -3.2 C2.6 -3.4 3.2 -0.4 0 2.2 Z',c);G.restore()}
const stCv=document.createElement('canvas');stCv.width=stCv.height=8;{const b=stCv.getContext('2d');b.fillStyle='#a9d3ee';b.fillRect(0,0,8,4);b.fillStyle='#9b2f35';b.fillRect(0,4,8,4)}
const hatCv=document.createElement('canvas');hatCv.width=hatCv.height=10;{const b=hatCv.getContext('2d');b.fillStyle='#d6e5f3';b.fillRect(0,0,10,10);b.fillStyle='#c9302c';b.beginPath();b.moveTo(2,7.5);b.lineTo(5,2);b.lineTo(8,7.5);b.fill();b.fillStyle='#fff';b.fillRect(1.5,7,7,1.6);b.beginPath();b.arc(5,2,1.1,0,7);b.fill()}
function pat(c){const k=c===stCv?'_st':'_hat';return G[k]||(G[k]=G.createPattern(c,'repeat'))}

/* ---------- faces ---------- */
const DK='#3a2a2a',MC='#9a5a4a';
function face(o,L,R,r,m,w,bc,always){const ex=o.ex;
  [L,R].forEach(p=>{if(ex==='glow'){G.save();G.globalCompositeOperation='lighter';glowAt(p[0],p[1],r*7,.6,'255,190,70');G.restore();fC(p[0],p[1],r*1.35,'#ffd25a');fC(p[0],p[1],r*.65,'#fff8d0')}else if(ex==='spell'){fC(p[0],p[1],r*1.25,'#9b5cff');fC(p[0]-r*.35,p[1]-r*.35,r*.45,'#fff')}
    else if(o.blink)sL([p[0]-r,p[1],p[0]+r,p[1]],DK,r*.7);else fC(p[0],p[1],r,DK)});
  if(bc){const s=r*1.9;[[L,1],[R,-1]].forEach(([p,g])=>{const x=p[0],y=p[1];
    if(ex==='mad')sL([x-g*s*1.4,y-s*2.1,x+g*s*.9,y-s*1.3],bc,r*.8);
    else if(ex==='fight'||ex==='spell'||ex==='glow')sL([x-g*s*1.4,y-s*1.95,x+g*s*.9,y-s*1.5],bc,r*.8);
    else if(ex==='happy'){G.strokeStyle=bc;G.lineWidth=r*.7;G.lineCap='round';G.beginPath();G.moveTo(x-s*1.2,y-s*1.5);G.quadraticCurveTo(x,y-s*2.4,x+s*1.2,y-s*1.5);G.stroke()}
    else if(always)sL([x-g*s*1.4,y-s*1.75,x+g*s*1.2,y-s*1.85],bc,r*.75)})}
  const mx=m[0],my=m[1];G.lineCap='round';
  if(ex==='happy'||ex==='glow'){G.fillStyle='#a8394e';G.beginPath();G.moveTo(mx-w,my-.5);G.quadraticCurveTo(mx,my+w*1.5,mx+w,my-.5);G.closePath();G.fill();G.fillStyle='#fff';G.fillRect(mx-w*.65,my-.55,w*1.3,w*.22)}
  else{G.strokeStyle=MC;G.lineWidth=Math.max(1,w*.3);G.beginPath();
    if(ex==='mad'){G.moveTo(mx-w*.8,my+1);G.quadraticCurveTo(mx,my-w*.5,mx+w*.8,my+1)}
    else if(ex==='fight'){G.moveTo(mx-w*.8,my+.2);G.lineTo(mx+w*.8,my-.5)}
    else if(ex==='sleep'){G.moveTo(mx+w*.35,my+.5);G.arc(mx,my+.5,w*.35,0,6.3)}
    else if(ex==='spell'){G.moveTo(mx-w,my);for(let i=1;i<=4;i++)G.lineTo(mx-w+i*w/2,my+(i%2?-.8:.8))}
    else{G.moveTo(mx-w*.75,my);G.quadraticCurveTo(mx,my+w*.6,mx+w*.75,my)}
    G.stroke()}}
function pose(o){const sw=Math.sin(o.ph)*.42*o.sp,a=o.air;
  return {lA:a?.28:sw,lB:a?-.36:-sw,aA:a?.55:-sw*.8,aB:a?-.45:sw*.8,bob:a?0:-Math.abs(Math.sin(o.ph))*3*o.sp}}

/* ---------- props ---------- */
function bunny(x,y,s,sp,t){G.save();G.translate(x,y);G.scale(s,s);const fl=Math.sin((t||0)*.18)*.22*Math.min(1,sp);
  rot(-4,-12,-.21-fl,()=>{fE(-4,-20,3.2,10,'#9a9aa2');fE(-4,-20,1.4,7,'#f2a9c2')});
  rot(4,-12,.24+fl,()=>{fE(4,-20,3.2,10,'#9a9aa2');fE(4,-20,1.4,7,'#f2a9c2')});
  fE(0,9,9,11,'#9a9aa2');fE(0,11,5,7,'#f2a9c2');fC(0,-7,8,'#a6a6ae');fC(-3,-8,1.2,'#2b2b2b');fC(3,-8,1.2,'#2b2b2b');fC(0,-5,1.2,'#e88aa9');G.restore()}
function racc(x,y,s){G.save();G.translate(x,y);G.scale(s,s);fC(-7,-6,3,'#8a8a8a');fC(7,-6,3,'#8a8a8a');fE(0,0,10,8,'#9c9c9c');fE(0,-1,9,3,'#3a3a3a');
  fC(-4,-1,1.3,'#fff');fC(4,-1,1.3,'#fff');fE(0,4,4,3,'#f2f2f2');fC(0,3,1.2,'#222');G.restore()}

/* ---------- heroes (drawn in their design coordinates) ---------- */
function figDad(o){const q=pose(o);G.translate(0,q.bob);
  rot(83,216,q.lA,()=>{fR(77,214,12,82,3,'#4d6f9e');fE(82,298,9,4,'#3b2a22')});
  rot(97,216,q.lB,()=>{fR(91,214,12,82,3,'#43628c');fE(98,298,9,4,'#3b2a22')});
  rot(70,152,q.aA,()=>{fR(65,150,10,62,5,'#1b2750');fC(70,214,5,'#e8c0a2')});
  fR(73,145,34,74,9,'#22305a');
  fC(83,168,3,'#fff');fC(97,168,3,'#fff');fE(90,176,9,8,'#fff');fE(90,179,3.5,2.5,'#e8e8e8');fC(90,178,1.3,'#222');fC(86.5,174,1,'#222');fC(93.5,174,1,'#222');
  fR(80,183,20,5,2,'#c9302c');fR(93,186,5,10,2,'#c9302c');fE(90,200,11,9,'#fff');
  shadeIn(73,145,34,74,9,90,145,17,74);
  rot(110,152,o.arm!=null?o.arm:q.aB,()=>{fR(105,150,10,62,5,'#22305a');fC(110,214,5,'#f3cfb3')});
  fR(86,138,8,9,0,'#e9bfa0');fE(90,126,14,17,'#f3cfb3');fP('M91 109 Q104 113 104 127 Q102 139 91 143 Z','rgba(205,150,115,.35)');
  fP('M76 124 L75 112 L80 115 L82 105 L87 112 L90 102 L94 111 L99 104 L100 114 L105 110 L104 124 Q99 115 90 115 Q81 115 76 124 Z','#4a3222');
  fE(76.5,125,2.3,5,'#a3a3a3');fE(103.5,125,2.3,5,'#a3a3a3');
  face(o,[85,128],[95,128],1.6,[90,136.5],4,'#4a3222',true)}
function figRobin(o){const q=pose(o);G.translate(0,q.bob);
  rot(195,240,q.lA,()=>{fR(190,238,10,58,3,'#e8833a');fE(195,298,7,3.5,'#f4e6d8')});
  rot(207,240,q.lB,()=>{fR(202,238,10,58,3,'#d9772f');fE(207,298,7,3.5,'#f4e6d8')});
  rot(187,167,Math.sin((o.t||0)*.12)*.08+o.sp*.35+(o.air?.25:0),()=>fP('M186 168 Q168 176 174 200 Q178 214 184 220 Q180 200 188 184 Z','#e8c25a'));
  rot(182.5,200,q.aA,()=>{fR(178,198,9,40,4,'#d9772f');fC(182.5,240,4.5,'#e8c0a2')});
  fR(186,194,30,50,8,'#e8833a');
  fPl([191,210,195,201,199,210],'#e8833a');fPl([209,210,213,201,217,210],'#e8833a');fPl([193,204,195,201,197,204],'#3a2a2a');fPl([211,204,213,201,215,204],'#3a2a2a');
  fP('M190 210 Q201 205 212 210 L218 210 Q214 228 201 234 Q188 228 184 210 Z','#f1934a');
  fP('M190 218 Q196 230 201 234 Q206 230 212 218 Q206 224 201 224 Q196 224 190 218 Z','#fff');
  sP('M193 216 Q195.5 218 198 216 M204 216 Q206.5 218 209 216','#3a2a2a',1);fC(201,225,1.4,'#3a2a2a');
  shadeIn(186,194,30,50,8,201,194,15,50);
  rot(219.5,200,o.arm!=null?o.arm:q.aB,()=>{fR(215,198,9,40,4,'#e8833a');fC(219.5,240,4.5,'#f3cfb3');if(o.tomato){fC(219.5,245,5,'#ffffff');fC(221,246.5,3,'#d6e8f7');fC(218,243,1.4,'#fff')}});
  fR(196,186,8,9,0,'#e9bfa0');fE(200,172,14,16,'#f3cfb3');fP('M201 156 Q214 160 214 173 Q212 184 201 188 Z','rgba(205,150,115,.35)');
  fP('M186 172 Q184 154 200 153 Q216 154 215 170 Q210 160 198 160 Q192 161 188 168 Z','#e8c25a');fC(187,166,2.6,'#d0457f');
  face(o,[194.5,174],[205.5,174],1.5,[200,183],3.6,'#c9a03a',false);
  G.strokeStyle='#a2306e';G.lineWidth=1.5;G.beginPath();G.roundRect(190,170.5,9,7,2.5);G.roundRect(201,170.5,9,7,2.5);G.stroke();sL([199,173,201,173],'#a2306e',1.3);
  sP('M192 181 Q192.5 183 191.5 184 M208 181 Q207.5 183 208.5 184','#c98d72',1);
  fC(190,180,2.4,'rgba(240,138,160,.3)');fC(210,180,2.4,'rgba(240,138,160,.3)')}
function connerArm(){fR(97,150,9,46,4,pat(stCv));fC(101.5,198,4.5,'#f3cfb3')}
function figConner(o){const q=pose(o);G.translate(0,q.bob);const S=pat(stCv),fire=o.arm!=null;
  rot(114,207,q.lA,()=>{fR(109,205,10,66,3,S);fE(113,272,7,3.5,'#2f3e5c')});
  rot(126,207,q.lB,()=>{fR(121,205,10,66,3,S);fE(127,272,7,3.5,'#2f3e5c')});
  if(!fire)rot(101.5,152,q.aA,connerArm);
  fR(105,146,30,62,8,S);racc(120,170,.85);shadeIn(105,146,30,62,8,122,146,13,62);
  fR(134,150,9,34,4,S);bunny(149,186,.95,o.sp+(o.air?1:0),o.t);fC(141,188,4.5,'#f3cfb3');
  if(fire)rot(101.5,152,o.arm,()=>{connerArm();fR(95.5,192,12,13,3,'#ff9a3c');fR(97.5,203,8,5,2,'#3d8bff')});
  fR(116,139,8,9,0,'#e9bfa0');fE(120,127,15,17,'#f3cfb3');fP('M121 110 Q135 114 135 128 Q133 140 121 144 Z','rgba(205,150,115,.35)');
  fP('M104 128 Q102 106 120 105 Q139 106 136 128 Q134 118 129 119 Q125 122 119 119 Q112 123 107 119 Z','#e8c25a');
  fP('M122 106 Q138 108 136 128 Q134 118 129 119 Q126 121 123 120 Z','#cfa63f');
  face(o,[114.5,130],[125.5,130],1.7,[120,137.5],3.2,'#c9a03a',false);
  fC(111,135,2.6,'rgba(240,138,160,.35)');fC(129,135,2.6,'rgba(240,138,160,.35)')}

/* ---------- grandparents ---------- */
function figOmi(o){
  if(o.sofa){fR(350,140,180,100,20,'#3e6b52');sL([395,152,395,224],'#335a45',2.5);sL([485,152,485,224],'#335a45',2.5);
    fR(345,224,190,46,10,'#35604a');fR(345,224,190,8,4,'#4a7a60');fR(362,266,10,34,2,'#23382c');fR(508,266,10,34,2,'#23382c')}
  fR(426,218,40,16,7,'#7d818b');fR(455,226,10,70,3,'#7d818b');fE(461,298,9,4,'#5a3b4b');
  rot(422.5,179,.15,()=>{fR(418,175,9,46,4,'#6c5c8b');fC(422.5,222,4.5,'#e8c0a2')});
  fR(425,168,30,66,9,'#7b6a9c');fR(433,168,14,8,3,'#8e7eae');[[431,186],[440,194],[433,204],[446,183],[447,210],[437,218]].forEach(([a,b])=>fC(a,b,1.2,'#8e7eae'));
  shadeIn(425,168,30,66,9,441,168,14,66);
  fR(430,222,44,17,8,'#8b8f99');fR(462,228,10,68,3,'#8b8f99');fE(469,298,9,4,'#6b4a5a');
  rot(453.5,178,o.arm,()=>{fR(449,174,9,44,4,'#7b6a9c');fC(453.5,220,4.5,'#f3cfb3');
    if(o.crab){G.save();G.translate(453.5,222);G.rotate(.35);fR(-2.6,-2,5.2,18,2,'#f4f1ea');fR(-2.6,-2,5.2,6,2,'#e0533f');G.restore()}});
  fR(436,160,8,10,0,'#e9bfa0');fE(440,146,12.5,16,'#f3cfb3');fP('M441 130 Q453 134 452 147 Q450 158 441 162 Z','rgba(205,150,115,.35)');
  fP('M426 156 Q422 130 440 128 Q458 130 455 156 Q454 159 451 159 L451 144 Q446 137 431 141 L430 159 Q427 159 426 156 Z','#a0522d');
  fP('M430 141 Q440 134 451 140 Q446 136 438 136 Z','#8a4424');
  face(o,[434.5,147.5],[445.5,147.5],1.3,[440,157.5],3.4,'#7a3a20',false);
  G.strokeStyle='#2b2b2b';G.lineWidth=1.2;G.strokeRect(430.5,145,8,5);G.strokeRect(441.5,145,8,5);sL([438.5,147,441.5,147],'#2b2b2b',1);
  sP('M429 151 L427.5 152.5 M451 151 L452.5 152.5 M433 156 Q432 158 433 160 M447 156 Q448 158 447 160','#c98d72',.9)}
function figVake(o){fR(539,176,10,50,5,'#7d6242');fR(592,176,10,50,5,'#8a6d4a');
  fP('M548 178 Q544 214 552 236 H589 Q597 214 593 178 Q584 170 570 170 Q556 170 548 178 Z','#8a6d4a');
  fP('M561 172 Q556 205 562 236 H579 Q585 205 580 172 Q570 169 561 172 Z',pat(hatCv));sP('M564 172 L570 182 L576 172','#b3c8de',1.5);
  fR(566,164,9,8,0,'#e5a48c');fC(570,150,18,'#efb39b');fP('M571 132 Q588 136 588 151 Q586 166 571 168 Z','rgba(200,120,100,.3)');
  fP('M552 152 Q551 140 556 136 Q556 146 557 152 Z','#b8b8b8');fP('M588 152 Q589 140 584 136 Q584 146 583 152 Z','#b8b8b8');
  fC(558,157,4,'rgba(224,97,79,.4)');fC(582,157,4,'rgba(224,97,79,.4)');
  G.fillStyle='#b8b8b8';G.fill(P2('M563 157 Q570 154 577 157 Q580 163 576 167 Q570 171 564 167 Q560 163 563 157 Z M566 159.5 Q570 165 574 159.5 Q570 161.5 566 159.5 Z'),'evenodd');
  face(o,[564,148],[576,148],1.6,[570,161],3,'#9a9a9a',true)}

const FIG={dad:{f:figDad,cx:90,fy:300,k:.19},robin:{f:figRobin,cx:200,fy:300,k:.19},conner:{f:figConner,cx:120,fy:272,k:.152},
  omi:{f:figOmi,cx:440,fy:300,k:.25},vake:{f:figVakeFull,cx:570,fy:300,k:.26}};
const FACE={dad:[90,127,2.2],robin:[200,173,2.25],conner:[120,128,2.1],omi:[440,149,2.15],vake:[570,152,1.95]};
function figAt(n,x,feet,dir,o){const F=FIG[n];G.save();G.translate(x,feet);G.scale(dir*F.k,F.k);G.translate(-F.cx,-F.fy);F.f(o);G.restore()}

/* ---------- portraits (dialogue + HUD) ---------- */
const pc2={};
function portrait(hero,ex){if(!FIG[hero])return portraitPx(hero,ex);const key=hero+'|'+ex;if(pc2[key])return pc2[key];
  const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),f=FACE[hero],old=G;G=g;
  g.setTransform(f[2],0,0,f[2],64-f[0]*f[2],70-f[1]*f[2]);
  FIG[hero].f({ph:0,sp:0,air:false,t:0,ex:['happy','mad','fight','spell'].includes(ex)?ex:null,blink:false,arm:hero==='omi'?-.9:null,crab:false,sofa:false});
  G=old;return pc2[key]=c}

/* ---------- hero in the world ---------- */
const HAND={dad:[3.8,28],robin:[4.5,23],conner:[7,14]};
function handPos(){const s=STATS[P.hero],h=HAND[P.hero];return {x:P.x+s.w/2+P.dir*h[0],y:P.y+s.h-h[1]}}
function panPos(){const s=STATS[P.hero],d=P.dir,th=panAngle(),pvx=P.x+s.w/2+d*3.8,pvy=P.y+s.h-28;return {x:pvx+Math.cos(th)*19*d,y:pvy+Math.sin(th)*19,pvx,pvy}}
let walkPh=0,lastPT=-1;
function drawHero(){const s=STATS[P.hero],mx=P.x+s.w/2,fy=P.y+s.h;
  if(P.t!==lastPT){lastPT=P.t;if(P.onG&&P.vx&&!won){const b0=Math.floor(walkPh/Math.PI);walkPh+=.3;const cross=Math.floor(walkPh/Math.PI)!==b0;if(!stepLoop()&&cross)stepSnd()}}
  const gt=P.onG?fy:groundTop(mx);if(gt>=fy-1){const k=P.onG?1:Math.max(.3,1-(gt-fy)/60);fE(mx,gt,6*k,1.4*k,'rgba(40,40,110,.2)')}
  if(P.inv>0&&P.inv%6<3&&!won)return;
  const o={ph:walkPh,sp:P.onG&&!won?Math.min(1,Math.abs(P.vx)/1.1):0,air:!P.onG,t:P.t,ex:P.inv>40?'mad':null,blink:P.t%210<7,arm:null,tomato:false};
  if(P.hero==='robin'&&(P.aim||P.atk>0)){o.arm=-(P.straight&&!P.aim?-8:ANG[P.ang])*Math.PI/180-Math.PI/2;o.tomato=P.aim}
  if(P.hero==='conner'&&P.atk>0)o.arm=-Math.PI/2+.55;
  if(P.hero==='dad'&&P.pan>0)o.arm=panAngle()-Math.PI/2;
  const behind=P.pan>0&&panAngle()<-1.75;if(behind)drawPan();
  figAt(P.hero,mx,fy+.4,P.dir,o);
  if(P.stuck>0){fE(mx,fy-.5,7,2.2,'#9a5a20');fE(mx-2,fy-1.2,2.5,.6,'rgba(255,220,150,.5)');for(let i=-1;i<=1;i++)fE(mx+i*3,fy-2.5-((P.t/8+i+3)%3),1,1.6,'#9a5a20')}
  if(P.pan>0&&!behind)drawPan();if(P.aim)drawAim()}
function drawPan(){const pp=panPos(),d=P.dir,th=panAngle(),f=18-P.pan;G.save();G.translate(pp.pvx,pp.pvy);G.scale(d,1);
  if(f>=4&&f<=10){G.strokeStyle=f<8?'rgba(255,255,255,.7)':'rgba(201,214,245,.5)';G.lineWidth=3;G.lineCap='round';G.beginPath();G.arc(0,0,19,-2.45,th);G.stroke()}
  G.rotate(th);sL([4,0,15,0],'#9a6a3a',1.4);fPl([15,-1.3,15,1.3,23,4.6,23,-4.6],'#e3c26a');
  sL([17,0,23,0],'#c49a45',.6);sL([16.5,-.8,23,-2.6],'#c49a45',.6);sL([16.5,.8,23,2.6],'#c49a45',.6);fR(14.2,-1.8,1.8,3.6,.6,'#c9302c');G.restore()}

/* ---------- minions ---------- */
/* gingerbread men and walking robots are drawn 50% bigger than the art's base size */
function big15(x,feet,fn){G.save();G.translate(x,feet);G.scale(1.5,1.5);G.translate(-x,-feet);fn();G.restore()}
function ginger(x,feet,dir,t){const w=Math.sin(t*.25);G.save();G.translate(x,feet+.3);G.scale(dir*.155,.155);G.translate(-215,-250);
  fE(215,252,24,5,'rgba(40,40,110,.18)');
  rot(220,218,-.17-w*.35,()=>{fR(215,216,11,34,5.5,'#a8682f');sP('M216 242 l2.2 3 l2.2 -3 l2.2 3','#fff',1.4)});
  rot(210,218,.17+w*.35,()=>{fR(205,216,11,34,5.5,'#b8733a');sP('M206 242 l2.2 3 l2.2 -3 l2.2 3','#fff',1.4)});
  rot(206,198,-.52+w*.3,()=>{fR(186,193,22,10,5,'#b8733a');sP('M190 194.5 l2.5 3.5 l2.5 -3.5 l2.5 3.5','#fff',1.4)});
  rot(224,198,.52-w*.3,()=>{fR(223,193,22,10,5,'#a8682f');sP('M233 194.5 l2.5 3.5 l2.5 -3.5 l2.5 3.5','#fff',1.4)});
  fR(202,188,27,36,10,'#b8733a');fC(215,176,14,'#b8733a');fP('M216 162 Q229 165 229 176 Q228 188 216 190 Z','rgba(110,60,25,.25)');
  shadeIn(202,188,27,36,10,216,188,13,36,'rgba(110,60,25,.2)');
  fC(215,198,2.8,'#d9363a');fC(215,208,2.8,'#3a9a52');fC(215,217,2.8,'#d9363a');
  fC(209.5,175,2,'#3a2010');fC(220.5,175,2,'#3a2010');sP('M205 168 L212 172 M225 168 L218 172','#fff',2);
  sP('M208 183 l2.3 -2.5 l2.3 2.5 l2.3 -2.5 l2.3 2.5 l2.3 -2.5 l2.3 2.5','#fff',1.4);G.restore()}
function present(x,feet,dir,t,air){const a=air?-.6:-(.06+.24*(Math.sin(t*.35)>.3?1:0));G.save();G.translate(x,feet+.3);G.scale(dir*.16,.16);G.translate(-340,-252);
  fE(340,253,30,5,'rgba(40,40,110,.18)');
  ['317,245 314,253 321,248','324,245 323,253 328,247','356,245 357,253 352,247','363,245 366,253 359,248'].forEach(p=>fPl(p.split(/[ ,]/).map(Number),'#f2efe6'));
  fPl([315,200,366,200,312+55*Math.cos(a),200+55*Math.sin(a)],'#3a0f14');
  fR(315,200,50,46,2,'#c9302c');fR(341,200,24,46,0,'rgba(11,35,64,.12)');fR(336,200,8,46,0,'#2f8a4a');
  ['318,200 322,192 326,200','328,200 332,191 336,200','344,200 348,190 352,200','354,200 358,189 362,200'].forEach(p=>fPl(p.split(/[ ,]/).map(Number),'#fff'));
  rot(312,200,a,()=>{fR(311,188,58,12,2,'#d8443a');fR(336,188,8,12,0,'#2f8a4a');
    ['318,200 322,207 326,200','330,200 334,208 338,200','346,200 350,208 354,200','358,200 362,207 366,200'].forEach(p=>fPl(p.split(/[ ,]/).map(Number),'#fff'));
    fE(333,183,7,4.5,'#2f8a4a');fE(347,183,7,4.5,'#2f8a4a');fC(340,186,3,'#256f3b')});
  fC(327,220,5,'#f6d34a');fC(353,220,5,'#f6d34a');fC(328,221,2.2,'#2b2b2b');fC(352,221,2.2,'#2b2b2b');sP('M320 211 L332 215 M360 211 L348 215','#3a0f14',2.4);G.restore()}
function robot(x,feet,dir,t,fly){if(fly===undefined)fly=true;G.save();G.translate(x,feet);G.scale(dir*.14,.14);G.translate(-590,-252);
  const sw=fly?Math.sin(t*.12)*.15:Math.sin(t*.25)*.4;
  rot(582,228,sw,()=>{fR(577,228,10,20,1,'#6e7a87');fR(573,245,17,6,2,'#4d5763')});
  rot(598,228,-sw,()=>{fR(593,228,10,20,1,'#6e7a87');fR(590,245,17,6,2,'#4d5763')});
  fR(612,203,10,5,0,'#c9a03a');fC(626,200,5,'#e0b84a');fC(626,211,5,'#e0b84a');
  fR(558,198,12,7,3,'#8a96a3');sL([556,201,550,196],'#4d5763',2.5);sL([556,205,550,210],'#4d5763',2.5);fR(610,215,12,7,3,'#8a96a3');
  fR(570,194,40,36,4,'#8a96a3');fR(590,194,20,36,0,'rgba(11,35,64,.12)');fR(578,202,24,12,2,'#4d5763');
  fC(584,208,2,'#f6d34a');fC(590,208,2,t%30<15?'#5fd07a':'#2d6b3d');fC(596,208,2,'#e0262b');
  fR(586,188,8,7,0,'#6e7a87');sL([590,164,590,150],'#4d5763',2);
  if(fly){fE(590,148,15*Math.abs(Math.cos(t*.5))+1.5,2.4,'#e0262b');fC(590,148.5,2.5,'#4d5763')}else fC(590,149,3.6,t%40<20?'#e0262b':'#9b1e22');
  fR(574,163,32,26,4,'#9ba7b3');fR(590,163,16,26,0,'rgba(11,35,64,.1)');
  fC(582,174,7,'rgba(224,38,43,.25)');fC(598,174,7,'rgba(224,38,43,.25)');
  fC(582,174,4.5,'#e0262b');fC(598,174,4.5,'#e0262b');fC(582,174,1.6,'#ffb3b3');fC(598,174,1.6,'#ffb3b3');
  sP('M577 168 L586 171 M603 168 L594 171','#4d5763',2);sP('M581 183 H599 M584 181 V185 M588 181 V185 M592 181 V185 M596 181 V185','#4d5763',1.3);G.restore()}
function drawEnemy(e){if(!['ginger','sock','bauble'].includes(e.type)){drawEnemy2(e);return}
  if(e.type==='ginger')big15(e.x+e.w/2,e.y+e.h,()=>ginger(e.x+e.w/2,e.y+e.h,e.dir,e.t||0));
  if(e.type==='sock')present(e.x+e.w/2,e.y+e.h,e.dir,e.t||0,e.y<e.g-e.h-.5);
  if(e.type==='bauble'){fE(e.x+e.w/2,GY,5,1.2,'rgba(40,40,110,.15)');robot(e.x+e.w/2,e.y+e.h,e.dir,e.t||0)}}
function drawSnowman(s){const w=s.hit>0?Math.sin(s.hit)*1.5:0,fl=s.hit>0&&s.hit%6<3,f=(P.x+5)>s.x?1:-1,th=s.cool<16;
  G.save();G.translate(s.x+w,GY+.3-(s.jy||0));G.scale(f*.4,.4);G.translate(-90,-250);if(fl)G.globalAlpha=.55;
  fE(90,252,28,4.5,'rgba(40,40,110,.18)');
  sP('M76 192 L58 176 M62 180 L56 182 M62 180 L60 173','#6b4a2b',2.5);
  sP(th?'M104 190 L116 164 M113 170 L120 166 M113 170 L109 163':'M104 192 L122 174 M118 178 L125 176 M118 178 L117 171','#6b4a2b',2.5);
  fC(90,228,22,'#d3e2ea');fC(88,227,20,'#f7fbfd');fC(90,194,16,'#d3e2ea');fC(88.5,193,14.5,'#f7fbfd');fC(90,165,12.5,'#d3e2ea');fC(89,164.5,11.3,'#f7fbfd');
  fR(74,176,32,6,3,'#c9302c');fR(96,178,6,16,3,'#a8262a');
  fC(89,188,1.8,'#2b2b2b');fC(89,197,1.8,'#2b2b2b');fC(89,219,2,'#2b2b2b');
  rot(90,152,-.24,()=>{fR(78,150,24,4,1,'#2b2b2b');fR(82,137,16,14,1,'#2b2b2b');fR(82,146,16,3,0,'#9b2f35')});
  fC(85,163,2,'#c9302c');fC(94,163,2,'#c9302c');sP('M80 158 L88 161 M99 158 L91 161','#2b2b2b',2);fPl([89,166,103,169,89,170],'#e8833a');
  [[83,174],[86,172.5],[90,172],[94,172.5],[97,174]].forEach(([a,b])=>fC(a,b,1.1,'#2b2b2b'));
  if(th)fC(117,163,5,'#f7fbfd');
  G.restore();G.globalAlpha=1;
  for(let i=0;i<s.hp;i++)heart(s.x-9+i*6,GY-53,.85,'#ff4d4d')}

/* ---------- world: background ---------- */
const WF=VH/540,WVW=VW/WF;
const wr=(i,s)=>{const v=Math.sin(i*12.9898+s*78.233)*43758.5453;return v-Math.floor(v)};
const WL=[
 {f:.08,base:300,amp:[[46,.004,0],[22,.011,2],[10,.03,1]],col:'#7d77b4',cap:'#d9d5f2',trees:0},
 {f:.2, base:350,amp:[[24,.006,1],[10,.017,3]],col:'#5f5a9a',cap:'#bfbbe6',trees:{s:46,sz:[22,40],p:.75}},
 {f:.38,base:385,amp:[[18,.005,4],[8,.019,0]],col:'#47437f',cap:'#a9a4d8',trees:{s:70,sz:[30,52],p:.55},houses:{s:430}},
 {f:.65,base:420,amp:[[14,.008,2],[6,.024,5]],col:'#33306a',cap:'#9792c9',trees:{s:90,sz:[50,80],p:.6}}];
const whill=(l,x)=>l.base+l.amp.reduce((a,[A,F,Ph])=>a+A*Math.sin(x*F+Ph),0);
function wTree(x,y,h,col,cap){const w=h*.42;G.fillStyle=col;
  for(let k=0;k<3;k++){const ty=y-h*(.25+k*.25),tw=w*(1-k*.22);
    G.beginPath();G.moveTo(x,ty-h*.38);G.lineTo(x+tw,ty+h*.06);G.lineTo(x-tw,ty+h*.06);G.fill();
    G.fillStyle=cap;G.beginPath();G.moveTo(x,ty-h*.38);G.lineTo(x+tw*.45,ty-h*.17);G.quadraticCurveTo(x,ty-h*.12,x-tw*.45,ty-h*.17);G.fill();G.fillStyle=col}
  G.fillRect(x-h*.04,y-h*.2,h*.08,h*.2)}
function wHouse(x,y,w,col,cap,seed,t){const h=w*.62;G.fillStyle=col;G.fillRect(x-w/2,y-h,w,h+10);
  G.beginPath();G.moveTo(x-w/2-8,y-h);G.lineTo(x,y-h-w*.45);G.lineTo(x+w/2+8,y-h);G.fill();
  G.fillStyle=cap;G.beginPath();G.moveTo(x-w/2-10,y-h+2);G.lineTo(x,y-h-w*.47);G.lineTo(x+w/2+10,y-h+2);G.lineTo(x+w/2+4,y-h+8);G.lineTo(x,y-h-w*.36);G.lineTo(x-w/2-4,y-h+8);G.fill();
  const fl=.85+.15*Math.sin(t*3+seed*9);G.globalCompositeOperation='lighter';
  [[-.22,-.55],[.22,-.55]].forEach(([dx,dy])=>glowAt(x+dx*w,y+dy*h,w*.42,.35*fl));G.globalCompositeOperation='source-over';
  G.fillStyle='#ffd88a';[[-.22,-.55],[.22,-.55]].forEach(([dx,dy])=>G.fillRect(x+dx*w-6,y+dy*h-7,12,14))}
function wLayer(l,cam,t){const off=cam*l.f;G.fillStyle=l.col;G.beginPath();G.moveTo(0,540);
  for(let sx=0;sx<=WVW+8;sx+=8)G.lineTo(sx,whill(l,sx+off));G.lineTo(WVW+8,540);G.fill();
  if(l===WL[0]){G.fillStyle=l.cap;G.globalAlpha=.55;G.beginPath();G.moveTo(0,540);
    for(let sx=0;sx<=WVW+8;sx+=8)G.lineTo(sx,whill(l,sx+off)+6);for(let sx=WVW+8;sx>=0;sx-=8){const y=whill(l,sx+off);G.lineTo(sx,Math.min(y+22,Math.max(y,290)))}
    G.fill();G.globalAlpha=1}
  if(l.houses){const s=l.houses.s;for(let i=Math.floor((off-200)/s);i<=(off+WVW+200)/s;i++){if(wr(i,7)<.25)continue;const wx=i*s+wr(i,3)*120;wHouse(wx-off,whill(l,wx)+6,52+wr(i,5)*18,l.col,l.cap,i,t)}}
  if(l.trees){const {s,sz,p}=l.trees;for(let i=Math.floor((off-100)/s);i<=(off+WVW+100)/s;i++){if(wr(i,l.f*10)>p)continue;
    const wx=i*s+wr(i,2)*s*.8,h=sz[0]+wr(i,4)*(sz[1]-sz[0]);wTree(wx-off,whill(l,wx)+4,h,l.col,l.cap)}}}
function wFog(y,h,a){const g=G.createLinearGradient(0,y-h,0,y+h);g.addColorStop(0,'rgba(236,170,170,0)');g.addColorStop(.5,`rgba(236,170,170,${a})`);g.addColorStop(1,'rgba(236,170,170,0)');G.fillStyle=g;G.fillRect(0,y-h,WVW,h*2)}
const wStars=[...Array(70)].map((_,i)=>({x:wr(i,1),y:wr(i,2)*.45,r:.6+wr(i,3)*1.3,p:wr(i,4)*6}));
let skyCv=null;
function wSky(t){if(!skyCv){skyCv=document.createElement('canvas');skyCv.width=VW*SC;skyCv.height=VH*SC;const g=skyCv.getContext('2d');
    const gr=g.createLinearGradient(0,0,0,skyCv.height*.75/1);gr.addColorStop(0,'#1c1f55');gr.addColorStop(.45,'#4b3f86');gr.addColorStop(.8,'#c47f9a');gr.addColorStop(1,'#f0b4a0');g.fillStyle=gr;g.fillRect(0,0,skyCv.width,skyCv.height);
    const mx=skyCv.width*.78,my=110*WF*SC,mg=g.createRadialGradient(mx,my,10,mx,my,120*WF*SC);mg.addColorStop(0,'rgba(255,240,220,.45)');mg.addColorStop(1,'rgba(255,240,220,0)');
    g.fillStyle=mg;g.fillRect(0,0,skyCv.width,skyCv.height);g.fillStyle='#fff4e4';g.beginPath();g.arc(mx,my,30*WF*SC,0,7);g.fill()}
  G.drawImage(skyCv,0,0,WVW,540);
  wStars.forEach(s=>{G.globalAlpha=.4+.4*Math.sin(t*1.5+s.p);fC(s.x*WVW,s.y*540,s.r,'#fff')});G.globalAlpha=1}
function drawBackdrop(cam){const t=P.t/60;G.save();G.scale(WF,WF);const c=cam/WF;wSky(t);
  WL.forEach((l,i)=>{wLayer(l,c,t);if(i===1)wFog(345,40,.28);if(i===2)wFog(392,34,.22)});G.restore()}

/* ---------- world: level objects ---------- */
function snowBlock(x,y,w,h){const raised=y<GY;fR(x,y,w,h,raised?3:0,'#dfe4f7');fR(x,y+9,w,h-9,0,'#d2d8f2');fR(x,y+20,w,Math.max(0,h-20),0,'#c3cae9');
  if(raised){fR(x,y+3,1.6,h-3,0,'rgba(90,100,170,.18)');fR(x+w-1.6,y+3,1.6,h-3,0,'rgba(90,100,170,.25)')}
  fR(x-.3,y-1.2,w+.6,3.8,1.8,'#ffffff');for(let i=x+6;i<x+w-3;i+=17)fC(i,y+6+((i*7)%9),.55,'#ffffff')}
function drawSolid(s){if(drawSolidX(s))return;if(LVL===2){drawL2Solid(s);return}if(LVL===3&&drawL3Solid(s))return;const x=s.x,y=s.y,w=s.w,h=s.h;
  if(s.k==='ground')snowBlock(x,y,w,h);
  if(s.k==='log'){fR(x,y,w,h,2.5,'#7a4b2a');fR(x,y+h*.55,w,h*.45,1.5,'#5c3820');fE(x+1.6,y+h/2,1.6,h/2,'#c49060');fE(x+1.6,y+h/2,.7,h/4,'#9a6a3a');fR(x+1,y-1.4,w-2,2.2,1.1,'#fff')}
  if(s.k==='crate'){fR(x,y,16,16,1.5,'#9a6633');fR(x+1.1,y+1.1,13.8,13.8,1,'#c48a48');sL([x+2.5,y+2.5,x+13.5,y+13.5],'#9a6633',1.4);sL([x+13.5,y+2.5,x+2.5,y+13.5],'#9a6633',1.4);
    fR(x+8,y+1.1,6.9,13.8,0,'rgba(60,30,10,.12)');if(!L.solids.some(o=>o.k==='crate'&&!o.gone&&o.x===x&&o.y===y-16))fR(x+.5,y-1.2,15,2.4,1.2,'#fff')}
  if(s.k==='pillar'){fR(x,y,w,h,0,'#6c7396');for(let j=y+h-58;j<y+h;j+=8)fR(x,j,w,1,0,'#5d6488');fR(x+w*.55,y,w*.45,h,0,'rgba(20,20,60,.15)');fR(x-1,y+h-3,w+2,3,1,'#59607f');
    for(let i=x;i<x+w-1;i+=4)fPl([i,y+h,i+3,y+h,i+1.5,y+h+3+(i%3)],'#e8f0ff')}
  if(s.k==='stump'){fR(x,y,w,h,1.5,'#7a4b2a');fR(x+w*.6,y,w*.4,h,0,'#6a4024');for(let j=y+7;j<y+h;j+=8)fR(x+3,j,1,3,0,'#5c3820');
    fE(x+w/2,y+1.5,w/2,2,'#c49060');fE(x+w/2,y+1.5,w/4,1,'#9a6a3a');fE(x+w/2-1,y,w/2-1.5,1.2,'#fff')}
  if(s.k==='ice'){fR(x+.3,y+.3,15.4,15.4,2,'#9fd3f0');fR(x+.3,y+.3,15.4,5,2,'#cbeafb');sL([x+3.5,y+6.5,x+3.5,y+12],'#e8f8ff',1.2);sL([x+10,y+8,x+12,y+12],'#7ab6db',1)}
  if(s.k==='bridge'){fR(x,y,w,h,1.5,'#7a4b2a');for(let i=x+6;i<x+w;i+=8)fR(i,y+1,.8,h-2,0,'#5c3820');fR(x+1,y-1,w-2,1.8,.9,'#fff')}
  if(s.k==='rock'){fR(x,y,w,h,6,'#5d6890');fR(x+w*.6,y,w*.4,h,6,'rgba(20,20,60,.15)');
    for(let i=0;i<9;i++)fE(x+8+(i*29)%(w-16),y+205+(i*37)%75,4,2,'#4f5a80');
    for(let i=x+3;i<x+w-4;i+=6)fPl([i,y+h-1,i+3.4,y+h-1,i+1.7,y+h+3+((i*3)%4)],'#e8f0ff')}}
function drawBars(){const s=L.solids.find(o=>o.k==='bars');const off=L.gate*1.0,x0=756,y0=s.y-off;
  G.save();G.beginPath();G.rect(x0-2,58,22,GY-58);G.clip();
  for(let i=0;i<5;i++){const bx=x0+1+i*3;fR(bx,y0,2,s.h,1,'#8a90b4');fR(bx,y0,.8,s.h,0,'#b8bedb');fPl([bx-.4,y0+s.h-5,bx+2.4,y0+s.h-5,bx+1,y0+s.h],'#f4cf5a')}
  fR(x0,y0+10,16,2,1,'#6c7396');fR(x0,y0+36,16,2,1,'#6c7396');fC(x0+8,y0+24,4.5,'#f4cf5a');fC(x0+8,y0+23.3,1.3,'#7a5418');fR(x0+7.5,y0+23.5,1,2.5,0,'#7a5418');G.restore()}
function drawBell(b){if(b.style){drawTarget2(b);return}const post=b.x+9;
  fR(post,b.y-10,2,GY-b.y+10,.6,'#6b4426');fR(b.x-1,b.y-11.5,12,2.4,1,'#7a4b2a');fR(b.x-1.5,b.y-12.6,13,1.4,.7,'#fff');
  if(b.rope){G.strokeStyle=b.hit?'#f4cf5a':'#c9b38a';G.lineWidth=.7;G.setLineDash([1.2,1]);G.beginPath();G.moveTo(post+1,b.y-10);G.quadraticCurveTo((post+b.rope)/2,(b.y-10+58)/2+8,b.rope,58);G.stroke();G.setLineDash([])}
  const sw=b.swing>0?Math.sin(b.swing*.5)*.35:0;
  rot(b.x,b.y-9.5,sw,()=>{sL([b.x,b.y-9.5,b.x,b.y-6],'#c9b38a',.8);G.save();G.translate(b.x,b.y);
    if(!b.hit)glowAt(0,0,10,.18+.08*Math.sin(P.t*.1),'255,220,120');
    fP('M-5.5 3 Q-5.5 -6 0 -6.5 Q5.5 -6 5.5 3 L6.5 4.4 L-6.5 4.4 Z',b.hit?'#fff3a8':'#f4cf5a');fP('M-3.6 2 Q-3.7 -4 -1 -5 Q-2.1 -1 -1.9 2 Z','rgba(255,255,255,.5)');
    fR(-6.5,3.4,13,1.2,.6,'#c99434');fC(0,5.5,1.4,'#c99434');G.restore()});
  if(!b.hit){const ph=P.t%50;if(ph<16){const a=Math.floor(P.t/50)*2.4,sx=b.x+Math.cos(a)*10,sy=b.y+Math.sin(a)*8,r=(ph<8?ph:16-ph)*.28;
    fPl([sx,sy-r*1.6,sx+r*.4,sy-r*.4,sx+r*1.6,sy,sx+r*.4,sy+r*.4,sx,sy+r*1.6,sx-r*.4,sy+r*.4,sx-r*1.6,sy,sx-r*.4,sy-r*.4],'#fff')}}}
function drawSign(sg){const g=groundTop(sg.x);fR(sg.x-1,g-10,2,10,.5,'#5c3820');fR(sg.x-7,g-17,14,8,1.6,'#b07a3c');fR(sg.x-7,g-12.5,14,3.5,0,'rgba(60,30,10,.15)');
  sL([sg.x-4,g-14.3,sg.x+4,g-14.3],'#6b4426',.7);sL([sg.x-4,g-12,sg.x+2,g-12],'#6b4426',.7);if(LVL===1)fR(sg.x-7.4,g-17.8,14.8,1.9,.9,'#fff')}
function drawCane(x,i){const on=i<=P.check;G.save();G.translate(x+1,groundTop(x+1));G.lineCap='round';G.lineWidth=2.1;G.strokeStyle='#fff';const d=P2('M0 0 L0 -11 Q0 -15 3 -15 Q6 -15 6 -12');G.stroke(d);
  G.setLineDash([1.5,1.6]);G.strokeStyle=on?'#e8322e':'#9aa0c4';G.stroke(d);G.setLineDash([]);if(on)glowAt(3,-10,8,.15+.05*Math.sin(P.t*.08+i),'255,120,120');G.restore()}
function drawSpikes(){if(LVL===2){drawLava();return}for(const sp of L.spikes)for(let i=sp.x;i<sp.x+sp.w-4;i+=6){fPl([i,GY,i+2.7,GY-6.5,i+5.4,GY],'#cfe3f5');fPl([i+2.7,GY-6.5,i+5.4,GY,i+2.7,GY],'#a7c4e2');fPl([i+2.7,GY-6.5,i+3.4,GY-4.6,i+2,GY-4.6],'#fff')}}
function drawPit(){fR(1600,GY,80,VH-GY,0,'#1d2550');fR(1600,GY+14,80,VH-GY-14,0,'#2f5fa8');
  for(let i=1603;i<1676;i+=9){const o=Math.sin(P.t*.05+i)*1.5;sL([i+o,GY+15,i+o+4,GY+15],'#9fd3f0',.8)}fR(1598.5,GY-1,3,VH,1.5,'#c3cae9');fR(1678.5,GY-1,3,VH,1.5,'#c3cae9')}
function drawFallingBridge(){if(L.bridge>0&&L.bridge<30){const br=L.solids.find(o=>o.k==='bridge'),y=GY-(30-L.bridge)*3;fR(br.x,y,br.w,6,1.5,LVL===2?'#c8873a':'#7a4b2a')}}
function drawCrab(b){G.save();G.translate(b.x,b.y);G.rotate(P.t*.25);fR(-5,-1.6,10,3.2,1.4,'#f4f1ea');fR(-5,-1.6,10,1.3,.6,'#e0533f');G.restore()}
function drawShot(t){if(t.t==='tomato'){fC(t.x,t.y,2.8,'rgba(42,27,47,.35)');fC(t.x,t.y,2.4,'#ffffff');fC(t.x+.6,t.y+.7,1.4,'#d6e8f7');fC(t.x-.7,t.y-.8,.7,'#ffffff')}
  if(t.t==='dart'){G.save();G.translate(t.x,t.y);G.rotate(Math.atan2(t.vy,t.vx));fR(-3,-.9,5.5,1.8,.9,'#ff9a3c');fR(2,-1.1,2,2.2,1,'#3d8bff');G.restore()}}
function drawPresent(p){const b=Math.sin(P.t*.1)*.8,x=p.x,y=p.y+b;glowAt(x+6,y+5,14,.25+.1*Math.sin(P.t*.08));
  fR(x,y+2,12,8,1,'#d8443a');fR(x+6,y+2,6,8,0,'rgba(11,35,64,.12)');fR(x+5,y+2,2,8,0,'#f4cf5a');fR(x-.5,y,13,2.6,1,'#e85a4c');fR(x+5,y,2,2.6,0,'#f4cf5a');
  fE(x+4,y-.8,2,1.3,'#f4cf5a',-.4);fE(x+8,y-.8,2,1.3,'#f4cf5a',.4)}
function drawDrops(){L.drops.forEach(d=>{if(d.warn>0){if(d.warn%8<5)fE(d.x,GY,4.5,1.2,'rgba(42,27,47,.45)');return}
  const x=d.x,y=d.y;fE(x,GY,3,.8,'rgba(42,27,47,.25)');
  if(d.k==='cookie'){fC(x,y,3.4,'#c98a4a');fC(x-1,y-1,.7,'#4a2a1a');fC(x+1.2,y+.9,.7,'#4a2a1a');fC(x+1,y-1.6,.6,'#4a2a1a')}
  if(d.k==='crab'){fR(x-5,y-1.6,10,3.2,1.4,'#f4f1ea');fR(x-5,y-1.6,10,1.3,.6,'#e0533f')}
  if(d.k==='crisp'){fE(x,y,4,2.6,'#ffd93d',.2);fE(x+.5,y+.3,2,1,'#e0a830',.2)}})}

/* house at the end of the forest */
function drawHouse(){const x=HOUSE,top=74,t=P.t;
  for(let i=0;i<4;i++){const k=((t*.3+i*30)%120)/120;G.globalAlpha=.35*(1-k);fC(x+44+Math.sin(k*6+i)*3,top-26-k*30,2+k*4,'#e8e8f4')}G.globalAlpha=1;
  fR(x+40,top-26,8,18,0,'#7a3a33');fR(x+39,top-27.5,10,2.5,1,'#fff');
  fPl([x-4,top+1,x+29,top-19,x+62,top+1],'#5b2e3a');fPl([x-5,top+1,x+29,top-20.5,x+63,top+1,x+58,top+3,x+29,top-15,x,top+3],'#f4f6ff');
  fR(x,top+1,58,GY-top-1,0,'#a85a45');fR(x+40,top+1,18,GY-top-1,0,'rgba(60,20,30,.18)');
  for(let j=top+6;j<GY;j+=6)for(let i=x+2+((j/6|0)%2)*5;i<x+56;i+=10)fR(i,j,6,.8,0,'rgba(90,30,30,.25)');
  G.globalCompositeOperation='lighter';glowAt(x+13,top+13,17,.35+.05*Math.sin(t*.07));G.globalCompositeOperation='source-over';
  fR(x+6,top+8,14,11,1,'#ffd88a');sL([x+13,top+8,x+13,top+19],'#7a3a33',1);sL([x+6,top+13.5,x+20,top+13.5],'#7a3a33',1);fR(x+5,top+18.5,16,1.8,.8,'#fff');
  const open=!L.snowman.alive,dx=DOOR.x,dy=GY-26;
  if(open){G.globalCompositeOperation='lighter';glowAt(dx+8,dy+14,26,.45);G.globalCompositeOperation='source-over';fR(dx,dy,DOOR.w,26,2,'#ffd27a');fR(dx+3,dy+5,DOOR.w-6,21,1.5,'#fff0c4');
    const by=dy-10+Math.sin(t*.15)*1.5;fPl([dx+4,by,dx+12,by,dx+8,by+4],'#ffd93d')}
  else{fR(dx,dy,DOOR.w,26,2,'#6b3f22');fR(dx+2,dy+3,DOOR.w-4,9,1,'#7d4a28');fR(dx+2,dy+14,DOOR.w-4,10,1,'#7d4a28');fC(dx+DOOR.w-3.5,dy+15,1,'#ffd93d')}
  G.strokeStyle='#2f7a4a';G.lineWidth=2;G.beginPath();G.arc(dx+8,dy+6,3.2,0,7);G.stroke();fE(dx+6.5,dy+9.5,1.3,.8,'#e8322e');fE(dx+9.5,dy+9.5,1.3,.8,'#e8322e');
  for(let i=x-6;i<x+64;i+=7)fE(i,GY+.5,5,2,'#fff')}

/* Omi's living room */
function drawArena(){const x0=ARENA,t=P.t;
  fR(x0,0,VW,GY,0,'#5b3a4a');for(let i=x0+4;i<x0+VW;i+=10)fR(i,6,3,86,0,'rgba(255,255,255,.035)');
  fR(x0,0,VW,6,0,'#3d2633');fR(x0,92,VW,26,0,'#4a2e3a');fR(x0,91,VW,2,0,'#7a5466');
  fR(x0,GY,VW,VH-GY,0,'#8a5a3a');for(let j=GY+5;j<VH;j+=6)fR(x0,j,VW,.7,0,'#7a4b30');for(let i=x0+7;i<x0+VW;i+=23)fR(i,GY,.7,VH-GY,0,'#7a4b30');
  fE(L.omi.x,GY+7,62,6,'#7a2e4a');fE(L.omi.x,GY+7,54,4.5,'#8e3a58');
  const wx=x0+18,wy=28;fR(wx-6,wy-4,7,36,2,'#a8394e');fR(wx+27,wy-4,7,36,2,'#a8394e');
  fR(wx-2,wy-2,32,30,2,'#e8dcc8');fR(wx,wy,28,26,1,'#1b2350');fC(wx+21,wy+7,3,'#fff4e4');
  for(let i=0;i<10;i++)fC(wx+1+((i*7+t*.2*(1+i%3))%26),wy+1+((i*11+t*.4)%24),.55,'#fff');
  fR(wx+13,wy,2,26,0,'#e8dcc8');fR(wx,wy+12,28,2,0,'#e8dcc8');fR(wx-4,wy+26,36,3,1,'#e8dcc8');
  const fx=x0+74,fy=36;fR(fx,fy,14,12,1,'#f4cf5a');fR(fx+1.2,fy+1.2,11.6,9.6,.5,'#e8dcc8');fC(fx+7,fy+6,2.8,'#efb39b');fE(fx+7,fy+8,2,1.4,'#b8b8b8');fR(fx+3,fy+9.5,8,1.7,.5,'#8a6d4a');
  const fx2=x0+30;fR(fx2,84,42,34,1,'#8a8fa3');for(let j=88;j<118;j+=5)for(let i=fx2+2+((j/5|0)%2)*4;i<fx2+40;i+=9)fR(i,j,6,.7,0,'#6c7396');
  fR(fx2-3,80,48,4.5,1,'#7a4b2a');fR(fx2+9,94,24,24,[6,6,0,0],'#1a1020');
  G.globalCompositeOperation='lighter';glowAt(fx2+21,110,22,.3+.06*Math.sin(t*.2));G.globalCompositeOperation='source-over';
  for(let i=0;i<5;i++){const fh=6+((i*7+(t>>2))%5);fE(fx2+13+i*4,117-fh/2,2.3,fh/2,i%2?'#ff9a3c':'#ffd93d')}fR(fx2+11,116,20,2,1,'#5c3820');
  [[fx2+4,'#e8322e'],[fx2+18,'#3d8bff'],[fx2+32,'#4cc76a']].forEach(([x,c])=>{fR(x,84,5,8,1,c);fR(x,89,8,4,2,c);fR(x-.3,84,5.6,2,.8,'#fff')});
  const tx=x0+238;fR(tx-2,GY-8,4,8,0,'#6b4426');
  [[GY-58,7,16],[GY-46,10,18],[GY-32,13,22]].forEach(([y,w,h])=>{fPl([tx,y,tx+w,y+h,tx-w,y+h],'#2f7a4a');fPl([tx,y,tx+w,y+h,tx,y+h],'#245f39');fPl([tx-w+1,y+h,tx+w-1,y+h,tx+w-3,y+h-2,tx-w+3,y+h-2],'rgba(255,255,255,.12)')});
  const LC=['#ff4d4d','#ffd93d','#3d8bff','#ff5fa2','#4cc76a'];
  [[0,-52],[-3,-44],[4,-40],[-6,-32],[5,-28],[-8,-20],[8,-18],[0,-24],[-2,-36],[10,-12],[-10,-12]].forEach(([dx,dy],i)=>fC(tx+dx,GY+dy,.9,LC[(i+Math.floor(t/20))%5]));
  G.save();G.translate(tx,GY-60);fP('M0 -3 L.9 -.9 L3 -.9 L1.3 .5 L2 2.6 L0 1.3 L-2 2.6 L-1.3 .5 L-3 -.9 L-.9 -.9 Z','#ffd93d');G.restore();
  const vx=x0+112;fR(vx-4,98,36,20,2,'#7a4b2a');fR(vx-4,98,36,2,1,'#8e5c35');sL([vx-1,108,vx+29,108],'#5c3820',.8);
  sL([vx+12,76,vx+8,69],'#2a2a3a',.8);sL([vx+16,76,vx+20,68],'#2a2a3a',.8);fR(vx,76,28,22,2.5,'#2a2a3a');
  if(L.tv){const fin=L.omi.phase==='allez';fR(vx+3,79,22,15,1,'#8fd3ff');fR(vx+3,86,22,4,0,'#4cc76a');fR(vx+3,90,22,4,[0,0,1,1],'#9a9aa6');
    for(let i=0;i<4;i++){const cxp=vx+4+((t*.6+i*6)%20);fC(cxp,88.5+(i%2),1.2,['#ff4d4d','#ffd93d','#3d8bff','#ffffff'][i]);fC(cxp+.5,90.5+(i%2),.7,'#2a1b2f')}
    if(fin&&t%10<6){sL([vx+20,79,vx+20,94],'#fff',.8)}
    G.globalCompositeOperation='lighter';glowAt(vx+14,86,20,.18);G.globalCompositeOperation='source-over'}
  else fR(vx+3,79,22,15,1,'#22243a')}
function drawOmiBoss(){const o=L.omi;if(!L.arena&&camX<ARENA-VW)return;const fl=o.hit>0&&o.hit%6<3&&o.phase==='allez';
  const look=o.free?-1:(o.phase==='allez'?-1:((P.x+5)<o.x?-1:1));let arm=-.9,crab=false;
  const ex=o.free?'happy':(o.phase==='allez'?'happy':'spell');
  if(!o.free){if(o.phase==='throw'&&o.t>0&&o.t<250){const m=o.t%66;if(m>=6&&m<20){arm=-.9+(m-6)/14*1.7;crab=true}else if(m>=20&&m<30)arm=.8-(m-20)/10*2.8;else if(m>=30&&m<40)arm=-2+(m-30)/10*1.1}
    if(o.phase==='allez'){arm=-2.6+Math.sin(P.t*.3)*.25;crab=true}
    if(o.phase==='snacks')arm=-2.3+Math.sin(P.t*.25)*.4;
    G.globalAlpha=.16+.06*Math.sin(P.t*.1);fE(o.x,GY-24,28,26,'#9b5cff');G.globalAlpha=1}
  else{arm=-1.5;crab=true}
  G.save();G.translate(o.x,GY);G.scale(look*.23,.23);G.translate(-440,-300);figOmi({ex,blink:P.t%180<6,arm,crab,sofa:true});G.restore();
  if(fl){G.globalAlpha=.45;fE(o.x,GY-30,10,15,'#fff');G.globalAlpha=1}
  if(!o.free)for(let i=0;i<o.hp;i++)heart(o.x-9+i*6,GY-49,.85,o.phase==='allez'?'#ff4d4d':'#9b5cff')}

/* ---------- HUD ---------- */
function drawHUD(){for(let k=0;k<3;k++)heart(9+k*9,10,1.3,k<P.hearts?'#ff4d4d':'rgba(255,255,255,.22)');
  if(LVL===2){const n=L.gifts.filter(g=>g.got).length;fR(36,5.5,8,7,1,'#9b5cff');fR(39.3,5.5,1.4,7,0,'#ffd93d');G.font='600 7px Fredoka, sans-serif';G.fillStyle='#fff';G.fillText(n+'/3',47,12)}
  ORDER.forEach((k,i)=>{const x=VW-58+i*19,y=3,on=k===P.hero;fC(x+8.5,y+8.5,8.6,on?'#f4cf5a':'rgba(20,24,60,.55)');fC(x+8.5,y+8.5,7.4,'#2b3160');
    G.save();G.beginPath();G.arc(x+8.5,y+8.5,7.4,0,7);G.clip();G.imageSmoothingEnabled=true;G.drawImage(portrait(k,'happy'),x+1.1,y+1.1,14.8,14.8);G.imageSmoothingEnabled=false;G.restore()})}

/* ---------- frame ---------- */
const flakes2=[...Array(80)].map((_,i)=>({x:wr(i,11)*VW,y:wr(i,12)*VH,v:.15+wr(i,13)*.45,d:wr(i,14)*6,r:.35+wr(i,15)*.6}));
function draw(){const cam=Math.round(camX*SC)/SC;G=cx;cx.setTransform(SC,0,0,SC,0,0);
  if((LVL===1||LVL===3)&&!L.arena)drawBackdrop(cam);else{cx.fillStyle='#000';cx.fillRect(0,0,VW,VH)}
  const sh=P.shake>0?P.shake*.25:0;cx.save();cx.translate(-cam+(Math.random()-.5)*sh,(Math.random()-.5)*sh);
  if(LVL===1){drawBars();drawPit()}else if(LVL===3)drawL3Back(cam);else drawL2Back(cam);L.solids.filter(s=>!s.gone&&s.k!=='bars'&&s.k!=='inv').forEach(drawSolid);drawFallingBridge();drawSpikes();
  if(LVL===1){drawHouse();drawArena()}else if(LVL===2)drawL2Front();if(LVL!==2)L.plush.forEach(drawPlush);
  SIGNS.forEach(drawSign);L.checks.forEach(drawCane);L.bells.forEach(drawBell);
  for(const e of L.enemies)if(e.alive)drawEnemy(e);
  if(L.snowman.alive)drawSnowman(L.snowman);if(LVL===1)drawOmiBoss();else if(LVL===3){drawL3Front();drawGrem()}else drawVake();if(L.present.alive&&bossFree())drawPresent(L.present);drawDrops();
  drawExtra();drawHero();L.shots.forEach(drawShot);
  L.eshots.forEach(b=>{if(b.lx!==undefined&&P.t%10<7)fE((b.za+b.zb)/2,GY,(b.zb-b.za)/2,1.3,'rgba(42,27,47,.35)');
    if(drawEshotX(b))return;if(b.t==='crab'){drawCrab(b);return}if(b.t==='cap'){drawCap(b);return}if(b.t==='wave'){drawWave(b);return}if(b.t==='syrup'){syrupBlob(b);return}if(b.t==='rocket'){drawRocket(b);return}if(b.t==='cookie'){fC(b.x,b.y,2.6,'#c98a4a');fC(b.x-.8,b.y-.5,.6,'#4a2a1a');fC(b.x+.9,b.y+.6,.6,'#4a2a1a');return}fC(b.x,b.y,2.4,'#dfe8f6');fC(b.x-.4,b.y-.4,2,'#ffffff')});
  L.parts.forEach(p=>fC(p.x,p.y,.65,p.col));
  cx.font='600 7px Fredoka, "Baloo 2", sans-serif';cx.lineJoin='round';cx.lineWidth=2;cx.strokeStyle='#2a1b2f';
  L.texts.forEach(t=>{cx.strokeText(t.txt,t.x,t.y);cx.fillStyle=t.col;cx.fillText(t.txt,t.x,t.y)});
  cx.restore();
  if(!window.__K3DON&&!L.arena&&(LVL===1||(LVL===3&&camX>560)))flakes2.forEach(f=>{if(started&&!won){f.y+=f.v;f.d+=.02}if(f.y>VH){f.y=-2;f.x=Math.random()*VW}G.globalAlpha=.5+f.r*.6;fC(f.x+Math.sin(f.d)*2,f.y,f.r,'#ffffff');G.globalAlpha=1});
  drawHUD()}
