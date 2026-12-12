/* ===== 3d/2-rooms.js =====
   The 3D rooms: Omi's living room, Vake's room, the Gremlin's ice cave, level 2 kitchen/playroom, level 3 attic.
   Part of the 3D bundle: index.html joins the 3d/ files in order into ONE script, wrapped in
   window.K3D=(function(){ ... })(); so they share variables. Don't load them on their own. */
/* ---------- Omi's living room (Level 1 boss room) as a real 3D room ---------- */
let room1=null,ROOMS={};
function canvasTex(w,h,fn,rep){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');fn(g,w,h);const t=new T.CanvasTexture(c);
  if(rep){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rep[0],rep[1])}t.anisotropy=R?R.capabilities.getMaxAnisotropy():1;t.userData={g,c};return t}
function buildRoom1(X0){
  const g=new T.Group(),RMC={},rm=o=>{const k=Object.keys(o).map(n=>n+':'+(o[n]&&o[n].isTexture?o[n].uuid:String(o[n]))).join('|');return RMC[k]||(RMC[k]=phong(Object.assign({fog:false},o)))},RZ=-62,FY=26;
  const add=(geo,mat,x,y,z,sx,sy,sz)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);if(sx)m.scale.set(sx,sy,sz);g.add(m);return m};
  const C=X0+128;
  /* wallpaper, wainscot, floor planks, ceiling */
  const wall=canvasTex(128,256,(c,w,h)=>{c.fillStyle='#5b3a4a';c.fillRect(0,0,w,h);for(let x=0;x<w;x+=32){c.fillStyle='rgba(255,255,255,.045)';c.fillRect(x+8,0,10,h)}
    c.fillStyle='rgba(255,214,150,.07)';for(let y=12;y<h;y+=40)for(let x=0;x<w;x+=32){c.beginPath();c.arc(x+(y/40%2?16:0)+4,y,3.4,0,7);c.fill()}},[6,1]);
  add(new T.PlaneGeometry(560,190),rm({map:wall,flatShading:false}),C,FY+95,RZ);
  add(GEO.box,rm({color:'#4a2e3a'}),C,FY,RZ+1.5,560,30,3);                 /* wainscot */
  add(GEO.box,rm({color:'#7a5466'}),C,FY+30,RZ+2.2,560,2.4,4.5);            /* chair rail */
  add(GEO.box,rm({color:'#3a2430'}),C,FY,RZ+3,560,4,3);                     /* skirting */
  const plank=canvasTex(256,256,(c,w,h)=>{c.fillStyle='#8a5a3a';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=32){c.fillStyle='#7a4b30';c.fillRect(0,y,w,2.5);
      const o=(y/32%2)*90;for(let x=o;x<w+90;x+=180){c.fillRect(x%w,y,2.5,32)}c.fillStyle='rgba(255,220,170,.05)';c.fillRect(0,y+6,w,8)}},[14,6]);
  const floor=add(new T.PlaneGeometry(700,170).rotateX(-Math.PI/2),rm({map:plank,flatShading:false,shininess:24,specular:'#3a2418'}),C,FY,(RZ+108)/2);
  add(new T.PlaneGeometry(700,90).rotateX(Math.PI/2),rm({color:'#3d2633'}),C,168,RZ+45);
  add(GEO.box,rm({color:'#2e1c26'}),C,160,RZ+3,560,10,6);                    /* cornice */
  /* garland along the top of the wall, with little lights */
  const glows=[],LC=['#ff4d4d','#ffd93d','#5aa0ff','#ff5fa2','#4cc76a'];
  for(let x=X0-120;x<X0+380;x+=2.5){const t=((x-X0+120)%48)/48,y=150-12*4*t*(1-t);const b=add(GEO.box,rm({color:'#2f7a4a'}),x,y,RZ+4,3.2,2.4,2.4);
    if(Math.round(x*2)%15===0)glows.push({x,y:y-1,z:RZ+6,s:9,c:LC[(Math.round(x)/7|0)%5],k:.8})}
  /* window with night outside, falling snow, curtains */
  const WX=X0+44,WY=104;
  const win=canvasTex(160,144,()=>{});const wg=win.userData.g;
  const winFl=[...Array(60)].map((_,i)=>({x:Math.random()*160,y:Math.random()*144,v:.3+Math.random()*.8,r:.8+Math.random()*1.6,p:Math.random()*6}));
  function drawWin(t){const c=wg;const gr=c.createLinearGradient(0,0,0,144);gr.addColorStop(0,'#141a44');gr.addColorStop(.7,'#2a3270');gr.addColorStop(1,'#4a4a8a');c.fillStyle=gr;c.fillRect(0,0,160,144);
    c.fillStyle='rgba(255,244,228,.25)';c.beginPath();c.arc(118,34,22,0,7);c.fill();c.fillStyle='#fff4e4';c.beginPath();c.arc(118,34,12,0,7);c.fill();
    c.fillStyle='#2b2f66';c.beginPath();c.moveTo(0,124);for(let x=0;x<=160;x+=10)c.lineTo(x,116-10*Math.sin(x*.05)-((x*7)%13));c.lineTo(160,144);c.lineTo(0,144);c.fill();
    c.fillStyle='#1d2152';for(const tx of [20,52,96,140]){c.beginPath();c.moveTo(tx,96);c.lineTo(tx+9,122);c.lineTo(tx-9,122);c.fill()}
    c.fillStyle='#dfe4f7';c.fillRect(0,128,160,16);
    c.fillStyle='#fff';for(const f of winFl){f.y+=f.v;if(f.y>146){f.y=-3;f.x=Math.random()*160}c.globalAlpha=.55+f.r*.25;c.beginPath();c.arc(f.x+Math.sin(t*1.3+f.p)*3,f.y,f.r,0,7);c.fill()}c.globalAlpha=1;win.needsUpdate=true}
  add(new T.PlaneGeometry(40,36),new T.MeshBasicMaterial({map:win,fog:false}),WX,WY,RZ+.6);
  const cream=rm({color:'#e8dcc8'});
  add(GEO.box,cream,WX,WY-20,RZ+1,46,3,4);add(GEO.box,cream,WX,WY+17.5,RZ+1,46,3,4);add(GEO.box,cream,WX-21.5,WY-20,RZ+1,3,40,4);add(GEO.box,cream,WX+21.5,WY-20,RZ+1,3,40,4);
  add(GEO.box,cream,WX,WY-18,RZ+1,2,36,2.4);add(GEO.box,cream,WX,WY-1,RZ+1,40,2,2.4);add(GEO.box,cream,WX,WY-22.5,RZ+4,52,2.6,9);   /* sill */
  const curt=rm({color:'#a8394e'});add(GEO.box,curt,WX-28,WY-26,RZ+5,9,50,3);add(GEO.box,curt,WX+28,WY-26,RZ+5,9,50,3);add(GEO.box,rm({color:'#6b4426'}),WX,WY+27,RZ+6,72,2,2);
  const wl=new T.PointLight('#8fa8ff',.35,140,2);wl.position.set(WX,WY,RZ+30);g.add(wl);
  /* framed portrait of Omi and Vake */
  const pic=canvasTex(96,80,(c)=>{c.fillStyle='#e8dcc8';c.fillRect(0,0,96,80);c.fillStyle='#c8b8e0';c.fillRect(6,6,84,68);
    [[34,'#e8e8f0','#efb39b'],[62,'#bdbdc8','#e6a88e']].forEach(([x,hair,skin])=>{c.fillStyle='#8a6d4a';c.fillRect(x-12,52,24,22);c.fillStyle=hair;c.beginPath();c.arc(x,34,14,0,7);c.fill();
      c.fillStyle=skin;c.beginPath();c.arc(x,38,10,0,7);c.fill();c.fillStyle='#2a1b2f';c.fillRect(x-5,36,2.4,2.4);c.fillRect(x+3,36,2.4,2.4);c.fillRect(x-3,43,6,1.4)})});
  add(GEO.box,rm({color:'#f4cf5a'}),X0+104,118,RZ+.8,24,20,2);add(new T.PlaneGeometry(20,16.5),rm({map:pic,flatShading:false}),X0+104,128,RZ+2);
  /* fireplace with a real flickering fire */
  const FX=X0+100,stone=rm({color:'#8a8fa3'});
  add(GEO.box,stone,FX-23,FY,RZ+7,14,44,14);add(GEO.box,stone,FX+23,FY,RZ+7,14,44,14);add(GEO.box,stone,FX,FY+28,RZ+7,32,16,14);add(GEO.box,rm({color:'#1a1020'}),FX,FY,RZ+1.5,32,28,3);add(GEO.box,rm({color:'#2a1a22'}),FX,FY,RZ+7,32,1,14);add(GEO.box,rm({color:'#6c7396'}),FX,FY,RZ+16,66,1.6,6);
  add(GEO.box,rm({color:'#7a4b2a'}),FX,FY+44,RZ+8,70,5,19);add(GEO.box,rm({color:'#5c3820'}),FX,FY,RZ+14.5,36,2,4);
  const flames=[];for(let i=0;i<6;i++){const f=add(new T.ConeGeometry(2.6,10,6),new T.MeshBasicMaterial({color:i%2?'#ff9a3c':'#ffd93d',fog:false}),FX-10+i*4,FY+6,RZ+9+((i*3)%4));flames.push(f)}
  add(new T.CylinderGeometry(1.4,1.4,24,6).rotateZ(Math.PI/2),rm({color:'#5c3820'}),FX,FY+2,RZ+11);
  glows.push({x:FX,y:FY+9,z:RZ+14,s:60,c:'#ff8a3a',k:.85});
  const fire=new T.PointLight('#ff9a4a',2.3,260,1.3);fire.position.set(FX,FY+14,RZ+28);g.add(fire);
  [['#e8322e',-20],['#3d8bff',0],['#4cc76a',20]].forEach(([c,dx])=>{const m=rm({color:c});add(GEO.box,m,FX+dx,FY+31,RZ+16.5,5,10,2);add(GEO.box,m,FX+dx+2,FY+31,RZ+16.5,8,4,2);add(GEO.box,rm({color:'#ffffff'}),FX+dx,FY+40,RZ+16.8,5.6,2,2.2)});
  /* candles and a clock on the mantel */
  [FX-30,FX+30].forEach(x=>{add(new T.CylinderGeometry(1.2,1.2,7,8),rm({color:'#f2efe6'}),x,FY+52.5,RZ+10);glows.push({x,y:FY+58,z:RZ+11,s:12,c:'#ffd27a',k:.9})});
  /* TV on a cabinet, screen shows the cycling race */
  const TVX=X0+164,TZ=RZ+18;
  add(GEO.box,rm({color:'#7a4b2a'}),TVX,FY,TZ,40,20,18);add(GEO.box,rm({color:'#8e5c35'}),TVX,FY+20,TZ,42,1.6,19);
  add(GEO.box,rm({color:'#5c3820'}),TVX-10,FY+4,TZ+9.2,16,11,.6);add(GEO.box,rm({color:'#5c3820'}),TVX+10,FY+4,TZ+9.2,16,11,.6);
  add(GEO.box,rm({color:'#2a2a3a'}),TVX,FY+22,TZ,34,25,9);add(GEO.box,rm({color:'#2a2a3a'}),TVX,FY+21.6,TZ,10,1.4,6);
  const ant=rm({color:'#2a2a3a'});const a1=add(new T.CylinderGeometry(.35,.35,12,4),ant,TVX-3,FY+52,TZ-1);a1.rotation.z=.45;const a2=add(new T.CylinderGeometry(.35,.35,12,4),ant,TVX+3,FY+52,TZ-1);a2.rotation.z=-.45;
  const tv=canvasTex(88,60,()=>{});const tg=tv.userData.g;
  function drawTV(t,onTv,fin){const c=tg;c.setTransform(4,0,0,4,0,0);if(!onTv){c.fillStyle='#22243a';c.fillRect(0,0,22,15);tv.needsUpdate=true;return}
    c.fillStyle='#8fd3ff';c.fillRect(0,0,22,15);c.fillStyle='#4cc76a';c.fillRect(0,7,22,4);c.fillStyle='#9a9aa6';c.fillRect(0,11,22,4);
    for(let i=0;i<4;i++){const x=1+((t*.6+i*6)%20);c.fillStyle=['#ff4d4d','#ffd93d','#3d8bff','#ffffff'][i];c.beginPath();c.arc(x,9.5+(i%2),1.2,0,7);c.fill();
      c.fillStyle='#2a1b2f';c.beginPath();c.arc(x+.5,11.5+(i%2),.7,0,7);c.fill()}
    if(fin&&t%10<6){c.fillStyle='#fff';c.fillRect(16.6,0,.8,15)}tv.needsUpdate=true}
  const scrM=new T.MeshBasicMaterial({map:tv,fog:false,toneMapped:false});add(new T.PlaneGeometry(28,19),scrM,TVX,FY+34.5,TZ+4.6);
  const tvl=new T.PointLight('#8fd3ff',0,110,2);tvl.position.set(TVX,FY+34,TZ+24);g.add(tvl);
  /* Christmas tree with twinkling lights and a star */
  const TX0=X0+236,TZT=-24,treeG=[];
  add(GEO.box,rm({color:'#a8394e'}),TX0,FY,TZT,12,8,12);add(new T.CylinderGeometry(1.6,1.6,6,6),rm({color:'#6b4426'}),TX0,FY+10,TZT);
  [[FY+12,20,22],[FY+26,16,20],[FY+39,12,17],[FY+50,7,12]].forEach(([y,r,h])=>{add(new T.ConeGeometry(r,h,9),rm({color:'#2f7a4a'}),TX0,y+h/2,TZT)});
  const rT=mkRnd(41);for(let i=0;i<34;i++){const yy=FY+14+rT()*44,rr=Math.max(2,20*(1-(yy-FY-12)/50))*.95,a=rT()*Math.PI*1.4-Math.PI*.7+Math.PI/2;
    const x=TX0+Math.cos(a)*rr,z=TZT+Math.sin(a)*rr;glows.push({x,y:yy,z:z+.5,s:8,c:LC[i%5],k:1});add(new T.SphereGeometry(.9,6,4),new T.MeshBasicMaterial({color:LC[i%5]}),x,yy,z)}
  add(new T.OctahedronGeometry(3.2),new T.MeshBasicMaterial({color:'#ffd93d'}),TX0,FY+66,TZT).scale.set(1,1.2,.5);glows.push({x:TX0,y:FY+66,z:TZT+2,s:40,c:'#ffd93d',k:.7});
  [[-12,6,'#3d8bff'],[10,4,'#ff5fa2'],[-2,11,'#4cc76a']].forEach(([dx,dz,c])=>{add(GEO.box,rm({color:c}),TX0+dx,FY,TZT+dz,8,6,7);add(GEO.box,rm({color:'#ffd93d'}),TX0+dx,FY,TZT+dz,1.6,6.2,7.2)});
  const tl=new T.PointLight('#ffcf8a',.6,90,2);tl.position.set(TX0,FY+40,TZT+20);g.add(tl);
  /* hanging lamp */
  add(new T.CylinderGeometry(.3,.3,30,4),rm({color:'#3a3045'}),C-6,153,-22);add(new T.ConeGeometry(8,7,12,1,true),rm({color:'#3a3045',side:T.DoubleSide}),C-6,135,-22);
  glows.push({x:C-6,y:131,z:-22,s:50,c:'#ffe2a0',k:.6});
  const lamp=new T.PointLight('#ffe0b0',.9,300,1.2);lamp.position.set(C-6,128,-10);g.add(lamp);
  /* rug under Omi's sofa, and soft shadows under the characters */
  add(new T.CircleGeometry(1,40).rotateX(-Math.PI/2),rm({color:'#7a2e4a',flatShading:false}),X0+198,FY+.15,-10,64,1,20);
  add(new T.CircleGeometry(1,40).rotateX(-Math.PI/2),rm({color:'#8e3a58',flatShading:false}),X0+198,FY+.25,-10,54,1,15);
  const shM=new T.MeshBasicMaterial({color:'#1a0a14',transparent:true,opacity:.38,depthWrite:false,fog:false});
  const sh=[0,1,2].map(()=>{const m=add(new T.CircleGeometry(1,24).rotateX(-Math.PI/2),shM,0,FY+.4,-1.5);m.renderOrder=1;return m});
  g.add(glowPts(glows));
  const dust=snowLayer(90,-50,120,.5,1.3,61,{fall:-.5,rx:320,ry:150,y0:20,sway:5,op:.5,add:true,max:20,color:'#ffcf9a'});dust.renderOrder=3;g.add(dust);
  let last=0;
  return {g,lights:[fire,tvl,tl,lamp,wl],hemi:['#9a7a96','#3a2028',.68],update(s,dt){const t=s.P?s.P.t:0,L=s.L,now=U.uTime.value;
    if(now-last>1/30){last=now;drawWin(now);drawTV(t,!!L.tv,L.omi&&L.omi.phase==='allez')}
    const fl=.75+.25*Math.sin(now*9.1)*Math.sin(now*5.3+1)+.08*Math.sin(now*23);fire.intensity=2.3*fl;
    flames.forEach((f,i)=>{const k=.7+.45*Math.abs(Math.sin(now*(6+i)+i*1.7));f.scale.set(1,k,1);f.position.y=FY+5*k+1});
    tvl.intensity=L.tv?(.6+.25*Math.sin(now*7)):0;
    /* shadows: hero, Omi, the present */
    sh[0].visible=false;
    if(L.omi){sh[1].visible=true;sh[1].position.x=L.omi.x;sh[1].scale.set(30,1,5)}else sh[1].visible=false;
    if(L.present&&L.present.alive){sh[2].visible=true;sh[2].position.x=L.present.x+6;sh[2].scale.set(8,1,2.6)}else sh[2].visible=false}}}

/* ---------- shared room helpers ---------- */
function roomKit(){const g=new T.Group(),RMC={};
  const rm=o=>{const k=Object.keys(o).map(n=>n+':'+(o[n]&&o[n].isTexture?o[n].uuid:String(o[n]))).join('|');return RMC[k]||(RMC[k]=phong(Object.assign({fog:false},o)))};
  const add=(geo,mat,x,y,z,sx,sy,sz)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);if(sx)m.scale.set(sx,sy,sz);g.add(m);return m};
  return {g,rm,add}}
function roomWindow(K,WX,WY,RZ,frame,curtain){const {rm,add,g}=K;
  const win=canvasTex(160,144,()=>{});const wg=win.userData.g;
  const fl=[...Array(60)].map(()=>({x:Math.random()*160,y:Math.random()*144,v:.3+Math.random()*.8,r:.8+Math.random()*1.6,p:Math.random()*6}));
  add(new T.PlaneGeometry(40,36),new T.MeshBasicMaterial({map:win,fog:false}),WX,WY,RZ+.6);
  const fr=rm({color:frame});
  add(GEO.box,fr,WX,WY-20,RZ+1,46,3,4);add(GEO.box,fr,WX,WY+17.5,RZ+1,46,3,4);add(GEO.box,fr,WX-21.5,WY-20,RZ+1,3,40,4);add(GEO.box,fr,WX+21.5,WY-20,RZ+1,3,40,4);
  add(GEO.box,fr,WX,WY-18,RZ+1,2,36,2.4);add(GEO.box,fr,WX,WY-1,RZ+1,40,2,2.4);add(GEO.box,fr,WX,WY-22.5,RZ+4,52,2.6,9);
  if(curtain){const c=rm({color:curtain});add(GEO.box,c,WX-28,WY-26,RZ+5,9,50,3);add(GEO.box,c,WX+28,WY-26,RZ+5,9,50,3);add(GEO.box,rm({color:'#6b4426'}),WX,WY+27,RZ+6,72,2,2)}
  const wl=new T.PointLight('#8fa8ff',.35,140,2);wl.position.set(WX,WY,RZ+30);g.add(wl);
  return {light:wl,draw(t){const c=wg,gr=c.createLinearGradient(0,0,0,144);gr.addColorStop(0,'#141a44');gr.addColorStop(.7,'#2a3270');gr.addColorStop(1,'#4a4a8a');c.fillStyle=gr;c.fillRect(0,0,160,144);
    c.fillStyle='rgba(255,244,228,.25)';c.beginPath();c.arc(40,30,20,0,7);c.fill();c.fillStyle='#fff4e4';c.beginPath();c.arc(40,30,11,0,7);c.fill();
    c.fillStyle='#2b2f66';c.beginPath();c.moveTo(0,124);for(let x=0;x<=160;x+=10)c.lineTo(x,112-8*Math.sin(x*.06+1)-((x*5)%11));c.lineTo(160,144);c.lineTo(0,144);c.fill();
    c.fillStyle='#ffd88a';[[30,104],[112,100],[126,100]].forEach(([x,y])=>c.fillRect(x,y,4,4));
    c.fillStyle='#dfe4f7';c.fillRect(0,128,160,16);
    c.fillStyle='#fff';for(const f of fl){f.y+=f.v;if(f.y>146){f.y=-3;f.x=Math.random()*160}c.globalAlpha=.55+f.r*.25;c.beginPath();c.arc(f.x+Math.sin(t*1.3+f.p)*3,f.y,f.r,0,7);c.fill()}c.globalAlpha=1;win.needsUpdate=true}}}
function roomTree(K,x,z,FY,glows){const {rm,add,g}=K,LC=['#ff4d4d','#ffd93d','#5aa0ff','#ff5fa2','#4cc76a'];
  add(GEO.box,rm({color:'#a8394e'}),x,FY,z,12,8,12);add(new T.CylinderGeometry(1.6,1.6,6,6),rm({color:'#6b4426'}),x,FY+10,z);
  [[FY+12,20,22],[FY+26,16,20],[FY+39,12,17],[FY+50,7,12]].forEach(([y,r,h])=>add(new T.ConeGeometry(r,h,9),rm({color:'#2f7a4a'}),x,y+h/2,z));
  const r=mkRnd(Math.round(x));for(let i=0;i<30;i++){const yy=FY+14+r()*44,rr=Math.max(2,20*(1-(yy-FY-12)/50))*.95,a=r()*Math.PI*1.4-Math.PI*.7+Math.PI/2;
    const px=x+Math.cos(a)*rr,pz=z+Math.sin(a)*rr;glows.push({x:px,y:yy,z:pz+.5,s:8,c:LC[i%5],k:1});add(new T.SphereGeometry(.9,6,4),new T.MeshBasicMaterial({color:LC[i%5]}),px,yy,pz)}
  add(new T.OctahedronGeometry(3.2),new T.MeshBasicMaterial({color:'#ffd93d'}),x,FY+66,z).scale.set(1,1.2,.5);glows.push({x,y:FY+66,z:z+2,s:40,c:'#ffd93d',k:.7});
  const tl=new T.PointLight('#ffcf8a',.6,90,2);tl.position.set(x,FY+40,z+20);g.add(tl);return tl}
function roomGarland(K,x0,x1,y,z,glows){const {rm,add}=K,LC=['#ff4d4d','#ffd93d','#5aa0ff','#ff5fa2','#4cc76a'],m=rm({color:'#2f7a4a'});
  for(let x=x0;x<x1;x+=2.5){const t=((x-x0)%48)/48,yy=y-12*4*t*(1-t);add(GEO.box,m,x,yy,z,3.2,2.4,2.4);if(Math.round(x*2)%15===0)glows.push({x,y:yy-1,z:z+2,s:9,c:LC[(Math.round(x)/7|0)%5],k:.8})}}
function roomShadows(K,n,FY){const m=new T.MeshBasicMaterial({color:'#0a0614',transparent:true,opacity:.38,depthWrite:false,fog:false});
  return [...Array(n)].map(()=>{const s=K.add(new T.CircleGeometry(1,24).rotateX(-Math.PI/2),m,0,FY+.4,-1.5);s.renderOrder=1;s.visible=false;return s})}
function heroShadow(sh,s){sh.visible=false;return;const hs=s.hero,P=s.P;if(P&&hs){const air=Math.max(0,118-(P.y+hs.h)),k=Math.max(.35,1-air/60);sh.visible=true;sh.position.x=P.x+hs.w/2;sh.scale.set(hs.w*.75*k,1,3.4*k)}else sh.visible=false}

/* ---------- Vake's room (Level 2 boss room) ---------- */
function buildRoom2(X0){const K=roomKit(),{g,rm,add}=K,RZ=-62,FY=26,C=X0+128,glows=[];
  const wall=canvasTex(128,256,(c,w,h)=>{c.fillStyle='#566948';c.fillRect(0,0,w,h);for(let x=0;x<w;x+=28){c.fillStyle='rgba(255,255,255,.05)';c.fillRect(x+4,0,6,h)}
    c.fillStyle='rgba(255,240,200,.06)';for(let y=10;y<h;y+=30)for(let x=14;x<w;x+=28){c.beginPath();c.moveTo(x,y-4);c.lineTo(x+3,y);c.lineTo(x,y+4);c.lineTo(x-3,y);c.fill()}},[6,1]);
  add(new T.PlaneGeometry(560,190),rm({map:wall,flatShading:false}),C,FY+95,RZ);
  const wood=canvasTex(128,64,(c,w,h)=>{c.fillStyle='#7a4b2a';c.fillRect(0,0,w,h);c.fillStyle='#5c3820';for(let x=0;x<w;x+=18)c.fillRect(x,0,1.6,h);c.fillStyle='rgba(255,220,170,.06)';for(let x=4;x<w;x+=18)c.fillRect(x,0,5,h)},[18,1]);
  add(new T.PlaneGeometry(560,40),rm({map:wood,flatShading:false}),C,FY+20,RZ+1);
  add(GEO.box,rm({color:'#9a6a3a'}),C,FY+40,RZ+1.5,560,2.6,4);add(GEO.box,rm({color:'#4a2e18'}),C,FY,RZ+2,560,3.5,3);
  const plank=canvasTex(256,256,(c,w,h)=>{c.fillStyle='#b07338';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=32){c.fillStyle='#9a6430';c.fillRect(0,y,w,2.5);
      const o=(y/32%2)*90;for(let x=o;x<w+90;x+=180)c.fillRect(x%w,y,2.5,32);c.fillStyle='rgba(255,230,180,.06)';c.fillRect(0,y+6,w,8)}},[14,6]);
  add(new T.PlaneGeometry(700,170).rotateX(-Math.PI/2),rm({map:plank,flatShading:false,shininess:24,specular:'#3a2418'}),C,FY,(RZ+108)/2);
  add(new T.PlaneGeometry(700,90).rotateX(Math.PI/2),rm({color:'#33392a'}),C,168,RZ+45);add(GEO.box,rm({color:'#2a2e22'}),C,160,RZ+3,560,10,6);
  roomGarland(K,X0-120,X0+380,150,RZ+4,glows);
  const W=roomWindow(K,X0+40,106,RZ,'#e8dcc8','#c99434');
  /* radiator under the window */
  for(let i=0;i<9;i++)add(GEO.box,rm({color:'#d9dce6'}),X0+24+i*4,FY+6,RZ+5,2.6,20,4);add(GEO.box,rm({color:'#c4c8d6'}),X0+40,FY+4,RZ+5,38,1.4,3);
  /* wall clock with a ticking second hand */
  const CX=X0+94,CY=134,CZ=RZ+1.5;
  add(new T.CylinderGeometry(10,10,2.4,28).rotateX(Math.PI/2),rm({color:'#c8873a'}),CX,CY,CZ);
  add(new T.CircleGeometry(8.6,28),rm({color:'#f2f2f7',flatShading:false}),CX,CY,CZ+1.3);
  for(let i=0;i<12;i++){const a=i/12*Math.PI*2;add(GEO.box,rm({color:'#2a2a3a'}),CX+Math.sin(a)*7.2,CY+Math.cos(a)*7.2-.5,CZ+1.4,.7,1,.3)}
  const hand=(len,w,c)=>{const p=new T.Group();p.position.set(CX,CY,CZ+1.6);const m=new T.Mesh(GEO.box,rm({color:c}));m.scale.set(w,len,.3);p.add(m);g.add(p);return p};
  const hH=hand(4.4,1,'#2a2a3a'),hM=hand(6.4,.7,'#2a2a3a'),hS=hand(7,.3,'#e0533f');
  /* bookcase */
  const BX=X0+132,bw=rm({color:'#6b4426'});add(GEO.box,bw,BX-19,FY,RZ+7,2.4,78,12);add(GEO.box,bw,BX+19,FY,RZ+7,2.4,78,12);add(GEO.box,bw,BX,FY+75.6,RZ+7,40,2.4,12);add(GEO.box,bw,BX,FY,RZ+7,40,3,12);add(GEO.box,rm({color:'#3e2716'}),BX,FY,RZ+1.6,36,78,1.2);
  const BC=['#a8394e','#3d6b9a','#e0a050','#4f7a4a','#7a4b8a','#d9c8a0','#c8463a'],rb=mkRnd(17);
  for(let sh=0;sh<4;sh++){const y=FY+3+sh*18;add(GEO.box,rm({color:'#6b4426'}),BX,y,RZ+9,36,1.6,10);
    let x=BX-17;while(x<BX+15){const w=1.6+rb()*2.2,h=9+rb()*6;add(GEO.box,rm({color:BC[(rb()*BC.length)|0]}),x+w/2,y+1.6,RZ+9.5,w,h,7);x+=w+.3;if(rb()<.08)x+=4}}
  /* picture of a bike race (Vake's favourite) */
  const pic=canvasTex(96,72,(c)=>{c.fillStyle='#e8dcc8';c.fillRect(0,0,96,72);c.fillStyle='#9fd3f0';c.fillRect(6,6,84,60);c.fillStyle='#7aa86a';c.beginPath();c.moveTo(6,50);c.lineTo(36,22);c.lineTo(60,44);c.lineTo(78,30);c.lineTo(90,40);c.lineTo(90,66);c.lineTo(6,66);c.fill();
    c.strokeStyle='#2a2a3a';c.lineWidth=2.4;[[38,56],[56,56]].forEach(([x,y])=>{c.beginPath();c.arc(x,y,6,0,7);c.stroke()});c.beginPath();c.moveTo(38,56);c.lineTo(46,46);c.lineTo(56,56);c.moveTo(46,46);c.lineTo(52,44);c.stroke();
    c.fillStyle='#ffd93d';c.beginPath();c.arc(48,38,4,0,7);c.fill();c.fillStyle='#e8322e';c.fillRect(44,40,8,7)});
  add(GEO.box,rm({color:'#3a2a1a'}),X0+176,124,RZ+.8,26,20,2);add(new T.PlaneGeometry(22,17),rm({map:pic,flatShading:false}),X0+176,134,RZ+2);
  /* side table with a glass of water and the newspaper, crate of bottles */
  const STX=X0+158,STZ=-30;add(new T.CylinderGeometry(9,9,1.6,20),rm({color:'#9a6a3a'}),STX,FY+21,STZ);add(new T.CylinderGeometry(1.2,1.6,21,8),rm({color:'#7a4b2a'}),STX,FY+10.5,STZ);
  add(new T.CylinderGeometry(6,6,1,16),rm({color:'#7a4b2a'}),STX,FY+.5,STZ);
  add(new T.CylinderGeometry(1.8,1.5,6,12),new T.MeshPhongMaterial({color:'#cfeaff',transparent:true,opacity:.55,shininess:90,fog:false}),STX-3,FY+25,STZ+2);
  add(GEO.box,rm({color:'#efefe6'}),STX+3,FY+21.8,STZ,9,.8,6);
  const CRX=X0+136,CRZ=-12;add(GEO.box,rm({color:'#c8873a'}),CRX,FY,CRZ,22,9,14);add(GEO.box,rm({color:'#9a6430'}),CRX,FY+6,CRZ+7.1,18,1.6,.4);
  for(let i=0;i<4;i++)for(let j=0;j<2;j++){add(new T.CylinderGeometry(1.6,1.6,7,8),rm({color:'#6a3f14',shininess:60,specular:'#aa8866'}),CRX-7.5+i*5,FY+8,CRZ-3+j*6);
    add(new T.CylinderGeometry(.75,1.5,2.2,8),rm({color:'#6a3f14'}),CRX-7.5+i*5,FY+12.6,CRZ-3+j*6);add(new T.CylinderGeometry(.85,.85,.7,8),rm({color:'#f4cf5a'}),CRX-7.5+i*5,FY+14,CRZ-3+j*6)}
  /* reading lamp next to the armchair */
  const LX=X0+222,LZ=-40;add(new T.CylinderGeometry(.6,.6,52,6),rm({color:'#3a3045'}),LX,FY+26,LZ);add(new T.CylinderGeometry(5,5,1.2,14),rm({color:'#3a3045'}),LX,FY+.6,LZ);
  add(new T.CylinderGeometry(5,8.5,8,14,1,true),rm({color:'#e8c890',side:T.DoubleSide}),LX,FY+54,LZ);glows.push({x:LX,y:FY+50,z:LZ+3,s:44,c:'#ffd9a0',k:.75});
  const lamp=new T.PointLight('#ffd9a0',1.4,260,1.3);lamp.position.set(LX-6,FY+48,LZ+16);g.add(lamp);
  const ceil=new T.PointLight('#ffe8c8',.45,320,1.2);ceil.position.set(C,140,-10);g.add(ceil);
  const tl=roomTree(K,X0+244,-24,FY,glows);
  /* rug under the armchair */
  add(new T.CircleGeometry(1,40).rotateX(-Math.PI/2),rm({color:'#3d5a7a',flatShading:false}),X0+190,FY+.15,-10,52,1,18);
  add(new T.CircleGeometry(1,40).rotateX(-Math.PI/2),rm({color:'#4f7096',flatShading:false}),X0+190,FY+.25,-10,44,1,14);
  const sh=roomShadows(K,4,FY);g.add(glowPts(glows));
  const dust=snowLayer(80,-50,120,.5,1.3,62,{fall:-.5,rx:320,ry:150,y0:20,sway:5,op:.45,add:true,max:20,color:'#ffe2a8'});dust.renderOrder=3;g.add(dust);
  let last=0;
  return {g,lights:[lamp,ceil,tl,W.light],hemi:['#a0a07a','#3a2a1a',.62],update(s){const now=U.uTime.value,L=s.L;
    if(now-last>1/30){last=now;W.draw(now)}
    const d=new Date(),sec=d.getSeconds(),min=d.getMinutes()+sec/60,hr=(d.getHours()%12)+min/60;
    hS.rotation.z=-sec/60*Math.PI*2;hM.rotation.z=-min/60*Math.PI*2;hH.rotation.z=-hr/12*Math.PI*2;
    [hH,hM,hS].forEach((h,i)=>{h.children[0].position.y=[2.2,3.2,3.5][i]});
    heroShadow(sh[0],s);const v=L.vake;
    if(v){sh[1].visible=true;sh[1].position.x=v.x;sh[1].scale.set(30,1,5);
      if(v.mode==='hop'){const air=Math.max(0,118-v.by),k=Math.max(.35,1-air/70);sh[2].visible=true;sh[2].position.x=v.bx;sh[2].scale.set(14*k,1,3.4*k)}else sh[2].visible=false}
    if(L.present&&L.present.alive){sh[3].visible=true;sh[3].position.x=L.present.x+6;sh[3].scale.set(8,1,2.6)}else sh[3].visible=false}}}

/* ---------- the Gremlin's ice cave (Level 3 boss room) ---------- */
function buildRoom3(X0){const K=roomKit(),{g,rm,add}=K,RZ=-70,FY=26,C=X0+128,glows=[];
  /* rocky ice wall: a bumpy, faceted surface */
  const wg=new T.PlaneGeometry(640,240,64,24),p=wg.attributes.position,cc=new Float32Array(p.count*3),A=col('#18304f'),B=col('#30587e'),tmp=new T.Color();
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);const n=fbm(x*.03+3,y*.03,3);p.setZ(i,(n-.5)*26+Math.max(0,(-y-60))*.0);
    tmp.copy(A).lerp(B,Math.min(1,n*.9+(y+120)/400));cc.set([tmp.r,tmp.g,tmp.b],i*3)}
  wg.setAttribute('color',new T.BufferAttribute(cc,3));wg.computeVertexNormals();
  add(wg,phong({vertexColors:true,fog:false,shininess:40,specular:'#3a5a80'}),C,FY+100,RZ);
  /* ceiling and icicles */
  const cg=new T.PlaneGeometry(700,110,40,10).rotateX(Math.PI/2),cp=cg.attributes.position;for(let i=0;i<cp.count;i++)cp.setY(i,-fbm(cp.getX(i)*.03,cp.getZ(i)*.03,3)*18);cg.computeVertexNormals();
  add(cg,rm({color:'#24466e'}),C,170,RZ+50);
  const ice=rm({color:'#bfe6fb',shininess:80,specular:'#ffffff'}),ri=mkRnd(88);
  for(let i=0;i<46;i++){const x=X0-60+ri()*380,z=RZ+6+ri()*62,l=8+Math.pow(ri(),1.5)*30,r=1.6+ri()*2.6;add(new T.ConeGeometry(r,l,6).rotateX(Math.PI),ice,x,160-l/2+4,z)}
  /* ice floor, a bit shiny, with cracks */
  const fl=canvasTex(256,256,(c,w,h)=>{c.fillStyle='#a9cfe6';c.fillRect(0,0,w,h);c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=1.2;const r=mkRnd(5);
    for(let i=0;i<14;i++){let x=r()*w,y=r()*h;c.beginPath();c.moveTo(x,y);for(let k=0;k<4;k++){x+=(r()-.5)*60;y+=(r()-.5)*30;c.lineTo(x,y)}c.stroke()}
    c.fillStyle='rgba(255,255,255,.18)';for(let i=0;i<30;i++)c.fillRect(r()*w,r()*h,20+r()*30,2)},[8,4]);
  add(new T.PlaneGeometry(700,180).rotateX(-Math.PI/2),rm({map:fl,flatShading:false,shininess:30,specular:'#4a6a8a'}),C,FY,(RZ+110)/2);
  /* ice rocks and stalagmites along the back */
  for(let i=0;i<14;i++){const x=X0-70+i*30+ri()*16,z=RZ+6+ri()*12,s=6+ri()*9;const m=add(new T.IcosahedronGeometry(1,0),rm({color:'#2a4a6e'}),x,FY+s*.3,z,s*1.4,s,s);m.rotation.set(ri(),ri()*3,ri())}
  for(let i=0;i<10;i++){const x=X0-40+ri()*340,z=RZ+12+ri()*20,l=10+ri()*22;add(new T.ConeGeometry(2.4+ri()*2,l,6),ice,x,FY+l/2,z)}
  /* glowing crystal clusters */
  const crys=new T.MeshBasicMaterial({color:'#8ee8ff'}),crys2=new T.MeshBasicMaterial({color:'#c8f6ff'}),lights=[];
  [[X0+22,RZ+34,1],[X0+118,RZ+30,1.3],[X0+196,RZ+34,1.1],[X0+64,-26,.8]].forEach(([x,z,s],j)=>{
    for(let k=0;k<5;k++){const h=(10+ri()*12)*s,m=add(new T.OctahedronGeometry(1,0),k%2?crys:crys2,x+(ri()-.5)*12*s,FY+h*.45,z+(ri()-.5)*6,2.2*s,h,2.2*s);m.rotation.set((ri()-.5)*.6,ri()*3,(ri()-.5)*.6)}
    glows.push({x,y:FY+14*s,z:z+6,s:70*s,c:'#6ad8ff',k:.55});
    if(j<3){const l=new T.PointLight('#7ad8ff',.9,200,1.5);l.position.set(x,FY+20,z+14);g.add(l);lights.push(l)}});
  /* the Gremlin's loot: presents and a big cookie jar */
  [[X0+206,0,'#e85a4c'],[X0+222,0,'#4f8fe0'],[X0+238,0,'#9b5cff'],[X0+214,1,'#f4cf5a'],[X0+230,1,'#4cb86a'],[X0+222,2,'#ff8ad0']].forEach(([x,row,c])=>{
    const y=FY+row*10,z=-34+((x*7)%5);add(GEO.box,rm({color:c}),x,y,z,11,10,10);add(GEO.box,rm({color:'#ffffff'}),x,y,z,2,10.2,10.2)});
  const JX=X0+250,JZ=-40;add(new T.CylinderGeometry(8,8,18,18),new T.MeshPhongMaterial({color:'#d8f0fb',transparent:true,opacity:.45,shininess:100,fog:false,depthWrite:false}),JX,FY+9,JZ).renderOrder=1;
  add(new T.CylinderGeometry(7,7,3,18),rm({color:'#c8873a'}),JX,FY+19.5,JZ);
  for(let i=0;i<9;i++){const m=add(new T.CylinderGeometry(3,3,1,12),rm({color:'#c98a4a'}),JX+(ri()-.5)*8,FY+1+i*1.6,JZ+(ri()-.5)*6);m.rotation.set((ri()-.5)*1.2,0,(ri()-.5)*1.2)}
  glows.push({x:JX,y:FY+14,z:JZ+10,s:40,c:'#ffd27a',k:.35});
  /* cold mist hugging the floor */
  for(let i=0;i<12;i++)glows.push({x:X0-40+i*30,y:FY+3,z:RZ+20+ri()*60,s:90,c:'#5a8ab8',k:.18});
  const sh=roomShadows(K,3,FY);g.add(glowPts(glows));
  const dust=snowLayer(110,-60,120,.5,1.4,63,{fall:1.2,rx:320,ry:160,y0:16,sway:4,op:.6,add:true,max:20,color:'#bff0ff'});dust.renderOrder=3;g.add(dust);
  return {g,lights,hemi:['#6a8ac0','#0e1a30',.7],update(s){const now=U.uTime.value,L=s.L;
    lights.forEach((l,i)=>l.intensity=.9+.2*Math.sin(now*1.3+i*2));
    heroShadow(sh[0],s);const gr=L.grem;if(gr){sh[1].visible=true;sh[1].position.x=gr.x;sh[1].scale.set(26,1,5)}else sh[1].visible=false;
    if(L.present&&L.present.alive){sh[2].visible=true;sh[2].position.x=L.present.x+6;sh[2].scale.set(8,1,2.6)}else sh[2].visible=false}}}

/* ---------- Level 2 corridor: kitchen (x<1054) and playroom, rebuilt in 3D behind the 2D platforms ---------- */
function buildCorr2(){const K=roomKit(),{g,rm,add}=K,RZ=-62,FY=26,glows=[],smoke=[],SRC=[];
  const KX0=-200,KX1=1054,PX1=2700;
  /* back walls */
  const kw=canvasTex(128,256,(c,w,h)=>{c.fillStyle='#d9c7ae';c.fillRect(0,0,w,h);c.fillStyle='rgba(120,90,60,.07)';for(let x=0;x<w;x+=32)c.fillRect(x,0,2,h)},[(KX1-KX0)/60,1]);
  add(new T.PlaneGeometry(KX1-KX0,190),rm({map:kw,flatShading:false}),(KX0+KX1)/2,FY+95,RZ);
  const pw=canvasTex(128,256,(c,w,h)=>{c.fillStyle='#c9773a';c.fillRect(0,0,w,h);for(let x=0;x<w;x+=32){c.fillStyle='rgba(255,220,160,.09)';c.fillRect(x,0,16,h)}},[(PX1-KX1)/60,1]);
  add(new T.PlaneGeometry(PX1-KX1,190),rm({map:pw,flatShading:false}),(KX1+PX1)/2,FY+95,RZ);
  add(GEO.box,rm({color:'#b8652a'}),(KX1+PX1)/2,FY,RZ+1.5,PX1-KX1,12,3);add(GEO.box,rm({color:'#e0a060'}),(KX1+PX1)/2,FY+12,RZ+2,PX1-KX1,1.6,4);
  /* ceilings */
  add(new T.PlaneGeometry(KX1-KX0,90).rotateX(Math.PI/2),rm({color:'#8a7058'}),(KX0+KX1)/2,168,RZ+45);add(GEO.box,rm({color:'#a8896a'}),(KX0+KX1)/2,160,RZ+3,KX1-KX0,9,6);
  add(new T.PlaneGeometry(PX1-KX1,90).rotateX(Math.PI/2),rm({color:'#7a3f1c'}),(KX1+PX1)/2,168,RZ+45);
  /* the doorway between kitchen and playroom: a wall coming forward above the door column */
  add(GEO.box,rm({color:'#a8896a'}),1038,144-90,RZ/2,44,130,-RZ-1);
  roomGarland(K,KX0,1010,148,RZ+4,glows);roomGarland(K,1064,PX1,148,RZ+4,glows);
  /* floors: kitchen tiles and playroom planks, going back to the wall (gaps stay open for the lava and the bridge) */
  const tile=canvasTex(64,64,(c)=>{c.fillStyle='#d8cdbb';c.fillRect(0,0,64,64);c.fillStyle='#4a4e6a';c.fillRect(32,0,32,32);c.fillRect(0,32,32,32)},[1,1]);
  const plank=canvasTex(256,64,(c,w,h)=>{c.fillStyle='#b07338';c.fillRect(0,0,w,h);c.fillStyle='#9a6430';c.fillRect(0,0,w,2);c.fillRect(0,32,w,2);for(let x=0;x<w;x+=92){c.fillRect(x,0,2,32);c.fillRect((x+46)%w,32,2,32)}},[1,1]);
  const slab=(x0,x1,tex,sx,sz)=>{const t=tex.clone();t.needsUpdate=true;t.repeat.set((x1-x0)/sx,-RZ/sz);const m=add(new T.PlaneGeometry(x1-x0,-RZ).rotateX(-Math.PI/2),rm({map:t,flatShading:false,shininess:20,specular:'#2a2018'}),(x0+x1)/2,FY,RZ/2-.6)};
  slab(KX0,1054,tile,16,16);slab(1054,1180,plank,92,32);slab(1420,1730,plank,92,32);slab(1810,PX1,plank,92,32);
  add(GEO.box,rm({color:'#1a0f0a'}),1770,-60,RZ/2,80,84,-RZ);                       /* the gap under the bridge */
  /* lava pool, glowing and bubbling, reaching back to the wall */
  const lava=canvasTex(128,64,()=>{});const lg=lava.userData.g;lava.wrapS=T.RepeatWrapping;lava.repeat.set(3,1);
  const drawLava=t=>{lg.fillStyle='#d8471f';lg.fillRect(0,0,128,64);for(let i=0;i<14;i++){const x=(i*37+t*9*(1+i%3))%140-6,y=(i*23)%64;lg.fillStyle=i%2?'#ff7a2a':'#ffb04a';lg.beginPath();lg.ellipse(x,y,9+(i%4)*3,3+(i%3),0,0,7);lg.fill()}lava.needsUpdate=true};
  add(new T.PlaneGeometry(240,-RZ).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:lava,fog:false}),1300,FY-1.5,RZ/2-.6);
  for(let x=1190;x<1420;x+=26)glows.push({x,y:FY+2,z:RZ*.5+((x*13)%30)-15,s:46,c:'#ff6a1a',k:.55});
  SRC.push({x:1300,y:FY+10,z:-20,c:'#ff7a2a',i:.8,d:170});
  /* kitchen: base cabinets, countertop, tiled backsplash, upper cabinets, window, fridge, stove, sink */
  const cab=rm({color:'#5f7f9e'}),cabD=rm({color:'#6f90b0'}),top=rm({color:'#efe8dc'}),knob=rm({color:'#f4cf5a'});
  const splash=canvasTex(64,64,(c)=>{c.fillStyle='#eef0f4';c.fillRect(0,0,64,64);c.strokeStyle='#c8ccd8';c.lineWidth=2;for(let i=0;i<=64;i+=16){c.beginPath();c.moveTo(i,0);c.lineTo(i,64);c.moveTo(0,i);c.lineTo(64,i);c.stroke()}},[(KX1-KX0)/16,2]);
  add(new T.PlaneGeometry(KX1-KX0-40,32),rm({map:splash,flatShading:false}),(KX0+KX1-40)/2,FY+40,RZ+.4);
  const skip=x=>(x>418&&x<478)||(x>1000);
  for(let x=KX0+10;x<KX1-30;x+=24){if(skip(x+12))continue;add(GEO.box,cab,x+12,FY,RZ+7,23.4,22,14);add(GEO.box,cabD,x+12,FY+3,RZ+14.2,20,16,.6);add(GEO.box,knob,x+18,FY+15,RZ+14.7,1.4,2.6,.6);
    add(GEO.box,top,x+12,FY+22,RZ+7.8,24,2.4,15.6)}
  for(let x=KX0+10;x<KX1-30;x+=26){const c=x+13;if(c>300&&c<410||skip(c))continue;add(GEO.box,cab,c,FY+82,RZ+5,25,26,10);add(GEO.box,cabD,c,FY+84,RZ+10.2,21.5,22,.6);add(GEO.box,knob,c+8,FY+92,RZ+10.6,1.2,2.4,.6)}
  const W=roomWindow(K,355,FY+78,RZ,'#efe8dc',null);
  /* sink under the window */
  add(GEO.box,rm({color:'#b8bccb',shininess:80,specular:'#ffffff'}),355,FY+20.5,RZ+8,26,2.2,10);add(new T.CylinderGeometry(.8,.8,8,6),rm({color:'#c8ccd8'}),355,FY+27,RZ+3.5);
  add(GEO.box,rm({color:'#c8ccd8'}),355,FY+30.5,RZ+5.5,1.6,1.6,5);
  /* fridge */
  add(GEO.box,rm({color:'#eef0f4',shininess:30,specular:'#555'}),448,FY,RZ+9,30,86,18);add(GEO.box,rm({color:'#d6d9e2'}),448,FY+56,RZ+18.1,30,.8,.4);
  add(GEO.box,rm({color:'#9aa0c4'}),459,FY+36,RZ+18.4,1.6,14,1);add(GEO.box,rm({color:'#9aa0c4'}),459,FY+62,RZ+18.4,1.6,10,1);
  [['#e8322e',440,FY+70],['#4cb86a',446,FY+64],['#f4cf5a',438,FY+44]].forEach(([c,x,y])=>add(GEO.box,rm({color:c}),x,y,RZ+18.5,4,4,1));
  add(GEO.box,rm({color:'#fff8e8'}),452,FY+40,RZ+18.3,8,10,.4);
  /* stove with a simmering pot */
  const SX=620;add(GEO.box,rm({color:'#2a2a3a'}),SX,FY+22.2,RZ+7.8,22,1,15);add(GEO.box,rm({color:'#3a3a4a'}),SX,FY+4,RZ+14.3,18,12,.6);
  add(new T.CylinderGeometry(6,5.5,8,16),rm({color:'#c8463a',shininess:50,specular:'#aa6655'}),SX-2,FY+27,RZ+8);add(new T.CylinderGeometry(6.4,6.4,1,16),rm({color:'#a8382e'}),SX-2,FY+31.5,RZ+8);
  smoke.push({x:SX-2,y:FY+33,z:RZ+9,s:7});
  /* toaster, kettle, fruit bowl */
  add(GEO.box,rm({color:'#c8ccd8',shininess:60,specular:'#fff'}),770,FY+23.4,RZ+7,10,7,6);add(new T.CylinderGeometry(3.6,4.2,8,12),rm({color:'#e85a4c'}),820,FY+27.4,RZ+7);
  add(new T.SphereGeometry(5,12,6,0,Math.PI*2,Math.PI/2,Math.PI/2),rm({color:'#f2f2f7',side:T.DoubleSide}),900,FY+28.5,RZ+7);
  [['#ff9a3c',-1.6,0],['#4cc76a',1.8,.6],['#e8322e',.2,-1.2]].forEach(([c,dx,dz])=>add(new T.SphereGeometry(1.9,8,6),rm({color:c}),900+dx,FY+26.5,RZ+7+dz));
  /* hanging pendant lamps */
  const pend=(x,c)=>{add(new T.CylinderGeometry(.3,.3,26,4),rm({color:'#3a3045'}),x,157,-24);add(new T.ConeGeometry(7,6,12,1,true),rm({color:c,side:T.DoubleSide}),x,141,-24);
    glows.push({x,y:137,z:-24,s:46,c:'#ffe2a0',k:.6});SRC.push({x,y:132,z:-12,c:'#ffe0b0',i:.9,d:220})};
  [180,690,940].forEach(x=>pend(x,'#3a3045'));[1250,1560,1760,2000,2240,2480].forEach(x=>pend(x,'#2f5a8a'));
  /* playroom: star posters, toy shelf, rocking horse, toy chest, rugs */
  [[1120,'#4f8fe0'],[1460,'#4cb86a'],[1620,'#f07ab0'],[1880,'#f4cf5a'],[2100,'#9b5cff'],[2380,'#e85a4c']].forEach(([x,c])=>{const pt=canvasTex(64,76,(cc)=>{cc.fillStyle='#fff3d6';cc.fillRect(0,0,64,76);cc.fillStyle=c;cc.beginPath();
      for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?11:26;cc.lineTo(32+Math.cos(a)*r,38+Math.sin(a)*r)}cc.fill()});add(new T.PlaneGeometry(22,26),rm({map:pt,flatShading:false}),x,FY+96,RZ+.5)});
  const TSX=1100,sw=rm({color:'#e0a050'});add(GEO.box,sw,TSX-21,FY,RZ+7,2.4,30,12);add(GEO.box,sw,TSX+21,FY,RZ+7,2.4,30,12);add(GEO.box,sw,TSX,FY+28.4,RZ+7,44,2,12);add(GEO.box,sw,TSX,FY,RZ+7,44,1.6,12);add(GEO.box,rm({color:'#a86a30'}),TSX,FY,RZ+1.6,40,30,1);
  add(GEO.box,rm({color:'#e0a050'}),TSX,FY+14,RZ+8,40,1.6,10);
  [['#e85a4c',-14,0],['#4f8fe0',-4,0],['#4cb86a',8,0],['#f4cf5a',-10,1],['#9b5cff',6,1]].forEach(([c,dx,row])=>{if(row)add(new T.SphereGeometry(4,12,8),rm({color:c}),TSX+dx,FY+19.6,RZ+8);else add(GEO.box,rm({color:c}),TSX+dx,FY+2,RZ+8,8,8,8)});
  /* rocking horse */
  const HX=1480,HZ=-30,horse=rm({color:'#f2f2f7'}),mane=rm({color:'#e85a4c'}),rock=rm({color:'#c8873a'});
  const rk=add(new T.TorusGeometry(16,1.2,6,24,Math.PI*.6),rock,HX,FY+16,HZ);rk.rotation.z=Math.PI*1.2;
  add(GEO.box,horse,HX,FY+12,HZ,22,9,8);add(GEO.box,horse,HX+11,FY+18,HZ,6,10,6);add(GEO.box,horse,HX+15,FY+24,HZ,10,6,6);add(GEO.box,mane,HX+9,FY+22,HZ,3,8,6.4);
  [[-8,-2.4],[8,-2.4],[-8,2.4],[8,2.4]].forEach(([dx,dz])=>add(GEO.box,horse,HX+dx,FY+4,HZ+dz,2.4,9,2.4));add(GEO.box,rm({color:'#4f8fe0'}),HX-1,FY+21,HZ,8,1.4,8.4);
  /* toy chest with balls */
  const CX=1660;add(GEO.box,rm({color:'#4f8fe0'}),CX,FY,-38,30,16,16);add(GEO.box,rm({color:'#f4cf5a'}),CX,FY+15,-38,31,2,17);
  [['#e85a4c',-8],['#4cb86a',2],['#f07ab0',10]].forEach(([c,dx])=>add(new T.SphereGeometry(4.2,12,8),rm({color:c}),CX+dx,FY+20,-38));
  [[1060,110,'#4f8fe0'],[1430,80,'#4f8fe0'],[1820,70,'#4f8fe0'],[2300,120,'#f4cf5a']].forEach(([x,w,c])=>{add(new T.CircleGeometry(1,40).rotateX(-Math.PI/2),rm({color:c,flatShading:false}),x+w/2,FY+.15,-26,w/2,1,16);
    add(new T.CircleGeometry(1,40).rotateX(-Math.PI/2),rm({color:'#6aa8ff',flatShading:false}),x+w/2,FY+.25,-26,w/2-6,1,12)});
  g.add(glowPts(glows));g.add(smokePts(smoke));
  const dust=snowLayer(110,-50,120,.5,1.3,64,{fall:-.5,rx:320,ry:150,y0:20,sway:5,op:.45,add:true,max:20,color:'#ffe2a8'});dust.renderOrder=3;g.add(dust);
  /* three lights follow the camera to the nearest lamps (cheaper than lighting every lamp) */
  const pool=[0,1,2].map(()=>{const l=new T.PointLight('#ffe0b0',0,200,1.3);g.add(l);return l});pool.forEach(l=>l.userData.base=0);
  let last=0;
  return {g,lights:[...pool,W.light],hemi:['#e8d4b8','#5a3e28',.92],update(s){const now=U.uTime.value,cx=s.camX+128;
    if(now-last>1/25){last=now;W.draw(now);drawLava(now)}
    SRC.slice().sort((a,b)=>Math.abs(a.x-cx)-Math.abs(b.x-cx)).slice(0,3).forEach((src,i)=>{const l=pool[i];l.position.set(src.x,src.y,src.z);l.color.set(src.c);l.distance=src.d;
      l.intensity=src.i*(src.c==='#ff7a2a'?.85+.15*Math.sin(now*4):1)})}}}

/* ---------- Level 3 attic (x 0..800), rebuilt in 3D behind the 2D platforms ---------- */
function buildAttic3(){const K=roomKit(),{g,rm,add}=K,RZ=-62,FY=26,X1=796,glows=[],SRC=[];
  const planks=canvasTex(128,256,(c,w,h)=>{c.fillStyle='#4a3326';c.fillRect(0,0,w,h);for(let x=0;x<w;x+=16){c.fillStyle='#3d2a1f';c.fillRect(x,0,2,h);c.fillStyle='rgba(255,220,170,.035)';c.fillRect(x+4,0,6,h)}
    c.fillStyle='rgba(20,10,5,.25)';for(let i=0;i<20;i++){c.beginPath();c.arc((i*53)%w,(i*97)%h,1.3,0,7);c.fill()}},[14,1]);
  add(new T.PlaneGeometry(X1+220,190),rm({map:planks,flatShading:false}),(X1-220)/2,FY+95,RZ);
  add(new T.PlaneGeometry(X1+220,90).rotateX(Math.PI/2),rm({color:'#2a1c14'}),(X1-220)/2,172,RZ+45);
  /* end wall of the attic, where you step out onto the roofs */
  add(new T.PlaneGeometry(-RZ,200).rotateY(-Math.PI/2),rm({color:'#3d2a1f'}),X1+6,FY-40,RZ/2);
  /* floor */
  const fl=canvasTex(256,64,(c,w,h)=>{c.fillStyle='#6b4a33';c.fillRect(0,0,w,h);c.fillStyle='#563a28';c.fillRect(0,0,w,2);c.fillRect(0,32,w,2);for(let x=0;x<w;x+=120){c.fillRect(x,0,2,32);c.fillRect((x+60)%w,32,2,32)}},[1,1]);
  fl.repeat.set((X1+220)/120,-RZ/32);add(new T.PlaneGeometry(X1+220,-RZ).rotateX(-Math.PI/2),rm({map:fl,flatShading:false}),(X1-220)/2,FY,RZ/2-.6);
  /* roof trusses: A-frames in front of the wall, with purlins running along the attic */
  const beam=rm({color:'#5c3f2c'}),beamD=rm({color:'#3a271c'});
  const bar=(x0,y0,x1,y1,z,w,m)=>{const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy),b=new T.Mesh(GEO.box,m||beam);b.geometry=GEO.box;
    const p=new T.Group();p.position.set(x0,y0,z);p.rotation.z=Math.atan2(dy,dx)-Math.PI/2;b.scale.set(w,L,w);p.add(b);g.add(p)};
  for(let x=-160;x<X1;x+=160){const z=-34;bar(x,FY+40,x+80,172,z,5);bar(x+160,FY+40,x+80,172,z,5);bar(x+10,FY+56,x+150,FY+56,z,4.4,beamD);bar(x+80,FY+56,x+80,170,z,3.6,beamD);
    add(GEO.box,beam,x,FY,z,6,40,6)}
  [[FY+104,-34],[FY+132,-34],[FY+150,-48]].forEach(([y,z])=>add(GEO.box,beamD,(X1-220)/2,y,z,X1+220,4,4.4));
  /* round window with a moonbeam */
  const WX=342,WY=FY+92;const win=canvasTex(96,96,(c)=>{const gr=c.createLinearGradient(0,0,0,96);gr.addColorStop(0,'#141a44');gr.addColorStop(1,'#2a3270');c.fillStyle=gr;c.fillRect(0,0,96,96);
    c.fillStyle='rgba(255,244,228,.3)';c.beginPath();c.arc(60,34,18,0,7);c.fill();c.fillStyle='#fff4e4';c.beginPath();c.arc(60,34,9,0,7);c.fill();c.fillStyle='#fff';[[20,20],[30,60],[70,70],[80,50],[14,74]].forEach(([x,y])=>c.fillRect(x,y,2,2))});
  add(new T.CircleGeometry(12,28),new T.MeshBasicMaterial({map:win}),WX,WY,RZ+.6);
  const ring=add(new T.TorusGeometry(13,2.2,8,28),beam,WX,WY,RZ+1);add(GEO.box,beam,WX,WY-12,RZ+1.6,1.8,24,2);add(GEO.box,beam,WX-12,WY,RZ+1.6,24,1.8,2).position.y=WY-.9;
  const bt=canvasTex(4,64,(c)=>{const gr=c.createLinearGradient(0,0,0,64);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.5,'rgba(255,255,255,.45)');gr.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=gr;c.fillRect(0,0,4,64)});
  const beamM=new T.MeshBasicMaterial({color:'#9fb4ff',map:bt,transparent:true,opacity:.05,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide});
  const bm=new T.Mesh(new T.CylinderGeometry(11,26,110,20,1,true),beamM);bm.position.set(WX+12,WY-50,RZ+30);bm.rotation.set(.62,0,.32);bm.renderOrder=2;g.add(bm);
  const moon=new T.PointLight('#9fb4ff',.5,160,1.4);moon.position.set(WX+18,FY+20,RZ+40);g.add(moon);
  /* bare-bulb lamps */
  [150,450,710].forEach(x=>{add(new T.CylinderGeometry(.3,.3,30,4),rm({color:'#2a2020'}),x,157,-30);add(new T.SphereGeometry(2.2,10,8),new T.MeshBasicMaterial({color:'#fff1c4'}),x,141,-30);
    glows.push({x,y:141,z:-29,s:54,c:'#ffd27a',k:.7});SRC.push({x,y:136,z:-20})});
  /* attic junk: box piles, a trunk, an old sled, a box of baubles, a cobweb or two */
  const cardboard=rm({color:'#a8794a'}),tape=rm({color:'#d9c08a'});
  const boxAt=(x,y,z,w,h,d)=>{add(GEO.box,cardboard,x,y,z,w,h,d);add(GEO.box,tape,x,y+h-.4,z,w+.2,.8,2.4);add(GEO.box,tape,x,y,z+d/2+.05,2.4,h,.2)};
  [[60,0],[300,1],[620,2]].forEach(([x,k])=>{boxAt(x,FY,RZ+12,26,18,16);boxAt(x+4,FY+18,RZ+12,20,14,14);if(k!==1)boxAt(x+22,FY,RZ+14,16,12,12)});
  const TRX=196;add(GEO.box,rm({color:'#6b3a2a'}),TRX,FY,RZ+12,34,16,18);add(new T.CylinderGeometry(9,9,34,12,1,false,0,Math.PI).rotateZ(Math.PI/2),rm({color:'#7a4430'}),TRX,FY+16,RZ+12).scale.set(1,1,1);
  [[-14],[0],[14]].forEach(([dx])=>add(GEO.box,rm({color:'#c9a24a'}),TRX+dx,FY,RZ+12,1.6,25.2,18.4));
  const sled=new T.Group();sled.position.set(420,FY,RZ+6);sled.rotation.z=-1.2;g.add(sled);
  [[-6],[6]].forEach(([dz])=>{const r=new T.Mesh(GEO.box,rm({color:'#a8394e'}));r.scale.set(44,2,1.6);r.position.set(0,0,dz);sled.add(r)});
  for(let i=-16;i<=16;i+=8){const s=new T.Mesh(GEO.box,rm({color:'#c8873a'}));s.scale.set(5,1.6,15);s.position.set(i,4,0);sled.add(s)}
  const BBX=700;add(GEO.box,rm({color:'#e0533f'}),BBX,FY,RZ+16,22,10,14);add(GEO.box,rm({color:'#ffffff'}),BBX,FY+9.6,RZ+16,22.2,1,14.2);
  const LC=['#ff4d4d','#ffd93d','#5aa0ff','#ff5fa2','#4cc76a','#c0c0d0'];for(let i=0;i<7;i++)add(new T.SphereGeometry(3,12,8),rm({color:LC[i%6],shininess:90,specular:'#ffffff'}),BBX-8+(i%4)*5.4,FY+12.5+(i>3?2.4:0),RZ+12+(i>3?6:0));
  const web=canvasTex(64,64,(c)=>{c.strokeStyle='rgba(225,225,235,.55)';c.lineWidth=1;for(let a=0;a<=6;a++){c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(a/6*Math.PI/2)*64,Math.sin(a/6*Math.PI/2)*64);c.stroke()}
    for(let r=10;r<64;r+=10){c.beginPath();for(let a=0;a<=6;a++){const aa=a/6*Math.PI/2;const rr=r*(a%2?.93:1);a?c.lineTo(Math.cos(aa)*rr,Math.sin(aa)*rr):c.moveTo(Math.cos(aa)*rr,Math.sin(aa)*rr)}c.stroke()}});
  [[-10,166,1],[486,168,-1]].forEach(([x,y,f])=>{const m=add(new T.PlaneGeometry(22,22),new T.MeshBasicMaterial({map:web,transparent:true,depthWrite:false,side:T.DoubleSide}),x,y-11,-33);m.scale.x=f;m.rotation.z=Math.PI})
  g.add(glowPts(glows));
  const dust=snowLayer(140,-55,120,.5,1.3,65,{fall:-.35,rx:320,ry:150,y0:20,sway:6,op:.55,add:true,max:20,color:'#ffe8c0'});dust.renderOrder=3;g.add(dust);
  const pool=[0,1].map(()=>{const l=new T.PointLight('#ffd49a',0,210,1.3);g.add(l);l.userData.base=0;return l});
  return {g,lights:[...pool,moon],hemi:['#a08870','#2a1810',.62],update(s){const cx=s.camX+128,now=U.uTime.value;
    SRC.slice().sort((a,b)=>Math.abs(a.x-cx)-Math.abs(b.x-cx)).slice(0,2).forEach((src,i)=>{pool[i].position.set(src.x,src.y,src.z);pool[i].intensity=1.1+.05*Math.sin(now*13+i)});
    beamM.opacity=.05+.012*Math.sin(now*.7)}}}
