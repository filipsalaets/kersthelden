/* ===== 3d/1-world.js =====
   Overview, helpers, shaders, outdoor world (terrain, forest, cabins, rooftop town), 3D ground ledges.
   Part of the 3D bundle: index.html joins the 3d/ files in order into ONE script, wrapped in
   window.K3D=(function(){ ... })(); so they share variables. Don't load them on their own. */
/* ================= Kersthelden 3D: three.js 2.5D layer =================
   The original game keeps running unchanged on its 2D canvas (256x144 world units, drawn at 4x).
   That canvas becomes a texture on a plane at z=0 that exactly fills the camera view.
   Behind it (z<0) a real 3D world: snowy terrain, low-poly forest, mountains, a rooftop town,
   with real perspective parallax, fog, moonlight and a light that follows the hero.
   In front of it (z>0): falling snow and drifting light motes, plus foreground snow drifts.
   If three.js or WebGL is missing, window.K3D is null and the game runs in plain 2D. */
'use strict';
if(typeof THREE==='undefined')return null;
const T=THREE,VW=256,FOV=45,D=72/Math.tan(FOV*Math.PI/360),GYW=144-118;
let R=null,scene,camera,plane,ptex,cvG,scr,glc,on=false,enabled=true,box='',lastL=null,lastLvl=0,menuT=0,lastNow=0,mode='game';
let PLU,hudTex,hudPlane,shadowM,SHP=[],hemi,dirL,root,world1,world3,slabG,skyG,snowB,snowF,snowE,motes,heroLight,moon;
const U={uTime:{value:0},uCamX:{value:0},uScale:{value:600}};

/* ---------- small helpers ---------- */
function hash(i,j){let h=(i*374761393+j*668265263)|0;h=Math.imul(h^(h>>>13),1274126177);return ((h^(h>>>16))>>>0)/4294967295}
function vnoise(x,y){const i=Math.floor(x),j=Math.floor(y),fx=x-i,fy=y-j,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy);
  const a=hash(i,j),b=hash(i+1,j),c=hash(i,j+1),d=hash(i+1,j+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}
function fbm(x,y,o){let s=0,a=.5,f=1;for(let k=0;k<(o||4);k++){s+=a*vnoise(x*f,y*f);f*=2.03;a*=.5}return s}
function sstep(a,b,x){x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)}
function mkRnd(s){s=s%2147483647;if(s<=0)s+=2147483646;return ()=>{s=s*16807%2147483647;return (s-1)/2147483646}}
const col=c=>new T.Color(c);
function radTex(stops,size){const c=document.createElement('canvas');c.width=c.height=size||64;const g=c.getContext('2d'),r=c.width/2;
  const gr=g.createRadialGradient(r,r,0,r,r,r);stops.forEach(([p,cl])=>gr.addColorStop(p,cl));g.fillStyle=gr;g.fillRect(0,0,c.width,c.width);return new T.CanvasTexture(c)}
function paint(geo,c){geo=geo.index?geo.toNonIndexed():geo;const n=geo.attributes.position.count,a=new Float32Array(n*3);
  for(let i=0;i<n;i++){a[i*3]=c.r;a[i*3+1]=c.g;a[i*3+2]=c.b}geo.setAttribute('color',new T.BufferAttribute(a,3));if(geo.attributes.uv)geo.deleteAttribute('uv');return geo}
function merge(list){let n=0;list.forEach(g=>n+=g.attributes.position.count);const out=new T.BufferGeometry();
  ['position','normal','color'].forEach(k=>{const a=new Float32Array(n*3);let o=0;list.forEach(g=>{a.set(g.attributes[k].array,o);o+=g.attributes[k].array.length});out.setAttribute(k,new T.BufferAttribute(a,3))});return out}
/* triangular prism: ridge along x, base on y=0, width 1 (x), depth 1 (z), height 1 */
function prism(){const g=new T.BufferGeometry();const v=[],P=[[-.5,0,.5],[.5,0,.5],[.5,1,0],[-.5,1,0],[-.5,0,-.5],[.5,0,-.5]];
  const q=(a,b,c,d)=>{v.push(...P[a],...P[b],...P[c],...P[a],...P[c],...P[d])};q(0,1,2,3);q(5,4,3,2);
  v.push(...P[1],...P[5],...P[2],...P[4],...P[0],...P[3]);g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();return g}
const phong=(o)=>new T.MeshPhongMaterial(Object.assign({flatShading:true,shininess:0,specular:0x000000},o||{}));

/* ---------- shaders for snow, motes, glows and smoke (all moved on the GPU) ---------- */
const PV=`attribute float aSize;attribute float aPhase;uniform float uTime,uCamX,uScale,uFall,uRX,uRY,uY0,uSway,uMax;varying float vA;varying float vX;
void main(){vec3 p=position;float sp=.6+.8*fract(aPhase*7.13);
  float y=p.y-uTime*uFall*sp+sin(uTime*.7+aPhase*9.)*uSway*.4;y=uY0+mod(y-uY0,uRY);
  float x=p.x+sin(uTime*.9*sp+aPhase*6.28)*uSway;x=uCamX+mod(x-uCamX+uRX*.5,uRX)-uRX*.5;
  vX=uCamX+(x-uCamX)*${D.toFixed(3)}/(${D.toFixed(3)}-p.z);vec4 mv=modelViewMatrix*vec4(x,y,p.z,1.);float d=-mv.z;
  gl_PointSize=min(uMax,aSize*uScale/d);vA=smoothstep(6.,45.,d)*clamp(1.-(d-500.)/1500.,0.,1.)*(.55+.45*fract(aPhase*3.7));
  gl_Position=projectionMatrix*mv;}`;
const PF=`uniform sampler2D uTex;uniform vec3 uColor;uniform float uOpacity;varying float vA;
void main(){float a=texture2D(uTex,gl_PointCoord).a*uOpacity*vA;if(a<.01)discard;gl_FragColor=vec4(uColor,a);}`;
/* snow version: flakes left of uClipX are dropped (used so level 3 snow only falls outside the attic) */
const PF2=`uniform sampler2D uTex;uniform vec3 uColor;uniform float uOpacity;uniform float uClipX;varying float vA;varying float vX;
void main(){float k=smoothstep(uClipX-40.,uClipX+6.,vX);float a=texture2D(uTex,gl_PointCoord).a*uOpacity*vA*k;if(a<.01)discard;gl_FragColor=vec4(uColor,a);}`;
const GV=`attribute float aSize;attribute float aPhase;attribute vec3 aColor;uniform float uTime,uScale;varying vec3 vC;varying float vA;
void main(){vec4 mv=modelViewMatrix*vec4(position,1.);float d=-mv.z;gl_PointSize=min(160.,aSize*uScale/d);
  vC=aColor;vA=(.82+.18*sin(uTime*2.3+aPhase*20.))*clamp(1.-d/4200.,0.,1.);gl_Position=projectionMatrix*mv;}`;
const GF=`uniform sampler2D uTex;varying vec3 vC;varying float vA;void main(){float a=texture2D(uTex,gl_PointCoord).a*vA;if(a<.004)discard;gl_FragColor=vec4(vC*a,a);}`;
const SV=`attribute float aSize;attribute float aPhase;uniform float uTime,uScale;varying float vA;
void main(){float l=fract(uTime*.09+aPhase);vec3 p=position+vec3(l*14.+sin(uTime*.8+aPhase*30.)*2.5,l*46.,0.);
  vec4 mv=modelViewMatrix*vec4(p,1.);float d=-mv.z;gl_PointSize=min(200.,aSize*(.5+l*1.6)*uScale/d);
  vA=(1.-l)*smoothstep(0.,.12,l)*.42*clamp(1.-d/3500.,0.,1.);gl_Position=projectionMatrix*mv;}`;
function ptsMat(vs,fs,extra,blend){return new T.ShaderMaterial({uniforms:Object.assign({},U,extra),vertexShader:vs,fragmentShader:fs,transparent:true,depthWrite:false,
  blending:blend||T.NormalBlending})}
function flakes(n,x0,x1,y0,y1,z0,z1,s0,s1,seed){const r=mkRnd(seed),p=new Float32Array(n*3),sz=new Float32Array(n),ph=new Float32Array(n);
  for(let i=0;i<n;i++){p[i*3]=x0+r()*(x1-x0);p[i*3+1]=y0+r()*(y1-y0);p[i*3+2]=z0+r()*(z1-z0);sz[i]=s0+Math.pow(r(),2)*(s1-s0);ph[i]=r()}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('aSize',new T.BufferAttribute(sz,1));g.setAttribute('aPhase',new T.BufferAttribute(ph,1));return g}
function snowLayer(n,z0,z1,s0,s1,seed,o){o=o||{};const m=ptsMat(PV,PF2,{uClipX:{value:-1e5},uTex:{value:TX.flake},uColor:{value:col(o.color||'#ffffff')},uOpacity:{value:o.op||.9},
  uFall:{value:o.fall==null?9:o.fall},uRX:{value:o.rx||520},uRY:{value:o.ry||230},uY0:{value:o.y0==null?-50:o.y0},uSway:{value:o.sway||3},uMax:{value:o.max||40}},o.add?T.AdditiveBlending:0);
  const pts=new T.Points(flakes(n,-(o.rx||520)/2,(o.rx||520)/2,o.y0==null?-50:o.y0,(o.y0==null?-50:o.y0)+(o.ry||230),z0,z1,s0,s1,seed),m);pts.frustumCulled=false;return pts}
/* static glows: windows, lamps */
function glowPts(list){const n=list.length,p=new Float32Array(n*3),sz=new Float32Array(n),ph=new Float32Array(n),c=new Float32Array(n*3);
  list.forEach((g,i)=>{p.set([g.x,g.y,g.z],i*3);sz[i]=g.s;ph[i]=g.p||Math.random();const cc=col(g.c||'#ffc46b').multiplyScalar(g.k||1);c.set([cc.r,cc.g,cc.b],i*3)});
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(p,3));geo.setAttribute('aSize',new T.BufferAttribute(sz,1));
  geo.setAttribute('aPhase',new T.BufferAttribute(ph,1));geo.setAttribute('aColor',new T.BufferAttribute(c,3));
  const m=ptsMat(GV,GF,{uTex:{value:TX.glow}});m.blending=T.CustomBlending;m.blendSrc=T.OneFactor;m.blendDst=T.OneFactor;
  const o=new T.Points(geo,m);o.frustumCulled=false;o.renderOrder=1;return o}
function smokePts(list){const n=list.length*6,p=new Float32Array(n*3),sz=new Float32Array(n),ph=new Float32Array(n);
  list.forEach((s,i)=>{for(let k=0;k<6;k++){const j=i*6+k;p.set([s.x,s.y,s.z],j*3);sz[j]=s.s||9;ph[j]=k/6+(i*.137)%1}});
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(p,3));geo.setAttribute('aSize',new T.BufferAttribute(sz,1));geo.setAttribute('aPhase',new T.BufferAttribute(ph,1));
  const m=ptsMat(SV,PF.replace('uniform vec3 uColor;uniform float uOpacity;','').replace('uOpacity*vA','vA').replace('vec4(uColor,a)','vec4(.91,.9,.97,a)'),{uTex:{value:TX.flake}});
  const o=new T.Points(geo,m);o.frustumCulled=false;o.renderOrder=1;return o}

/* ---------- reusable geometry ---------- */
let TX={},GEO={},MAT={};
function makeShared(){
  TX.flake=radTex([[0,'rgba(255,255,255,1)'],[.42,'rgba(255,255,255,.85)'],[1,'rgba(255,255,255,0)']]);
  TX.glow=radTex([[0,'rgba(255,255,255,1)'],[.18,'rgba(255,255,255,.55)'],[.5,'rgba(255,255,255,.14)'],[1,'rgba(255,255,255,0)']],128);
  TX.moon=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');
    let gr=g.createRadialGradient(128,128,20,128,128,128);gr.addColorStop(0,'rgba(255,240,220,.55)');gr.addColorStop(.35,'rgba(255,230,215,.18)');gr.addColorStop(1,'rgba(255,230,215,0)');
    g.fillStyle=gr;g.fillRect(0,0,256,256);g.fillStyle='#fff4e4';g.beginPath();g.arc(128,128,30,0,7);g.fill();
    g.fillStyle='rgba(220,200,200,.35)';[[118,120,7],[136,136,5],[132,114,4]].forEach(([x,y,r])=>{g.beginPath();g.arc(x,y,r,0,7);g.fill()});return new T.CanvasTexture(c)})();
  TX.sky=(()=>{const c=document.createElement('canvas');c.width=4;c.height=512;const g=c.getContext('2d'),gr=g.createLinearGradient(0,0,0,512);
    [[0,'#1a1d52'],[.18,'#2c2b6c'],[.3,'#4b3f86'],[.4,'#8a5f9c'],[.47,'#c98fa6'],[.56,'#e8aca2'],[1,'#f0b4a0']].forEach(([p,cl])=>gr.addColorStop(p,cl));
    g.fillStyle=gr;g.fillRect(0,0,4,512);return new T.CanvasTexture(c)})();
  /* tree: unit height, base at y=0 */
  const fol=col('#3a3672'),snow=col('#eef0ff'),trunk=col('#3b2b40'),parts=[];
  parts.push(paint(new T.CylinderGeometry(.035,.05,.2,5,1,true).translate(0,.1,0),trunk));
  for(let k=0;k<3;k++){const h=.44-k*.05,r=.34*(1-k*.22),y0=.15+k*.235,ch=h*.4,cr=r*.4*1.1;
    parts.push(paint(new T.ConeGeometry(r,h,7,1,true).translate(0,y0+h/2,0),fol));
    parts.push(paint(new T.ConeGeometry(cr,ch,7,1,true).translate(0,y0+h+.006-ch/2,0),snow))}
  GEO.tree=merge(parts);
  GEO.box=new T.BoxGeometry(1,1,1).translate(0,.5,0);GEO.prism=prism();GEO.quad=new T.PlaneGeometry(1,1);
  MAT.tree=phong({vertexColors:true});MAT.inst=phong({color:0xffffff});MAT.snow=phong({color:'#e6e8fa'});
  MAT.win=new T.MeshBasicMaterial({color:0xffffff});MAT.slabTop=phong({color:'#eef1ff'});MAT.slabSide=phong({color:'#b9c0e2'});
  MAT.roofSide=phong({color:'#6b3540'});MAT.roofTile=phong({color:'#d6d9f0'});MAT.river=new T.MeshPhongMaterial({color:'#2f5fa8',shininess:60,specular:'#6a8ad0',flatShading:true});
  MAT.mound=phong({color:'#a4a9d6',fog:false});MAT.bush=phong({vertexColors:true,color:'#77729e',fog:false})}

/* ---------- terrain ---------- */
function terrain(x0,x1,z0,z1,nx,nz,hf,cf){const g=new T.PlaneGeometry(x1-x0,z0-z1,nx,nz);g.rotateX(-Math.PI/2);g.translate((x0+x1)/2,0,(z0+z1)/2);
  const p=g.attributes.position,c=new Float32Array(p.count*3),tmp=new T.Color();
  for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),y=hf(x,-z);p.setY(i,y);cf(x,-z,y,tmp);c.set([tmp.r,tmp.g,tmp.b],i*3)}
  g.setAttribute('color',new T.BufferAttribute(c,3));g.computeVertexNormals();
  const m=new T.Mesh(g,phong({vertexColors:true}));return m}
const SNOW=col('#e3e6f8'),SNOW2=col('#cfd2ee'),ROCK=col('#8e88bd');
function snowCol(x,d,y,out){const n=fbm(x*.02,d*.02,2);out.copy(SNOW).lerp(SNOW2,n*.8);if(y>140&&fbm(x*.008+5,d*.01,3)>.56)out.copy(ROCK)}
function h1(x,d){/* forest valley, rolling hills, mountains far away */
  const near=-8+12*fbm(x*.012,d*.012,3);
  const hills=(fbm(x*.0045+3,d*.0045,4)-.32)*sstep(120,800,d)*150;
  const mtn=sstep(950,2200,d)*(220+620*Math.pow(fbm(x*.0021+9,d*.0028,5),1.4));
  return near+Math.max(-12,hills)+mtn}
function h3(x,d){/* town: flat streets, then hills and mountains */
  const flat=-70+3*fbm(x*.02,d*.02,2);const k=sstep(820,1150,d);
  return flat*(1-k)+k*(h1(x,d)-10)}
function instanced(geo,mat,list,colors){const m=new T.InstancedMesh(geo,mat,list.length),o=new T.Object3D(),c=new T.Color();
  list.forEach((it,i)=>{o.position.set(it.x,it.y,it.z);o.rotation.set(0,it.ry||0,0);o.scale.set(it.sx,it.sy,it.sz);o.updateMatrix();m.setMatrixAt(i,o.matrix);
    if(colors){c.set(it.c||'#ffffff');if(it.k)c.multiplyScalar(it.k);m.setColorAt(i,c)}});
  m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;return m}
function trees(hf,x0,x1,d0,d1,n,seed,filter){const r=mkRnd(seed),L=[];
  for(let i=0;i<n;i++){const x=x0+r()*(x1-x0),d=d0+Math.pow(r(),1.5)*(d1-d0);if(filter&&!filter(x,d))continue;
    if(fbm(x*.006+1,d*.006,3)<.4&&r()<.7)continue;const y=hf(x,d);if(d>1150&&y>70)continue;
    const h=(24+r()*30)*(1+d/1100),w=.85+r()*.35;L.push({x,y:y-1.5,z:-d,sx:h*w,sy:h,sz:h*w,ry:r()*6.28,c:'#ffffff',k:.82+r()*.3})}
  return instanced(GEO.tree,MAT.tree,L,true)}
/* a little cabin: body, snowy roof, two warm windows */
function cabin(x,y,z,w,g,glows,seed){const r=mkRnd(seed),h=w*.62,dz=w*.8;
  const b=new T.Mesh(GEO.box,phong({color:['#4f4478','#5a4a7a','#463f72'][seed%3]}));b.scale.set(w,h,dz);b.position.set(x,y-2,z);g.add(b);
  const rf=new T.Mesh(GEO.prism,MAT.snow);rf.scale.set(w*1.18,w*.46,dz*1.2);rf.position.set(x,y-2+h,z);g.add(rf);
  [[-.22],[.22]].forEach(([dx])=>{const q=new T.Mesh(GEO.quad,new T.MeshBasicMaterial({color:'#ffd88a'}));q.scale.set(w*.16,h*.24,1);q.position.set(x+dx*w,y-2+h*.5,z+dz/2+.3);g.add(q);
    glows.push({x:x+dx*w,y:y-2+h*.5,z:z+dz/2+2,s:w*.9,c:'#ffb45a',k:.55})});
  if(r()<.7){const ch=new T.Mesh(GEO.box,phong({color:'#6e3a3a'}));ch.scale.set(w*.12,w*.35,w*.12);ch.position.set(x+w*.25,y-2+h+w*.1,z-dz*.1);g.add(ch);return {x:x+w*.25,y:y-2+h+w*.45,z:z-dz*.1}}
  return null}

function buildWorld1(){const g=new T.Group(),glows=[],smoke=[];
  g.add(terrain(-900,3100,-40,-2900,200,72,h1,snowCol));
  g.add(trees(h1,-900,3100,170,1900,4600,11));
  const r=mkRnd(77);for(let x=-300;x<2900;x+=380+r()*260){const d=260+r()*300,y=h1(x,d);if(y>40)continue;const s=cabin(x,y,-d,26+r()*12,g,glows,Math.abs(x|0)%997+1);if(s)smoke.push(Object.assign(s,{s:10}))}
  if(glows.length)g.add(glowPts(glows));if(smoke.length)g.add(smokePts(smoke));
  /* foreground snow drifts and dark little bushes, in front of the game plane (only the bottom edge) */
  const fg=new T.Group();const rr=mkRnd(5);
  for(let x=-200;x<2600;x+=280+rr()*320){const z=16+rr()*14,w=28+rr()*40;const m=new T.Mesh(new T.SphereGeometry(1,10,5,0,Math.PI*2,0,Math.PI/2),MAT.mound);
    m.scale.set(w,10+rr()*5,10);m.position.set(x,4,z);fg.add(m);
    if(rr()<.45){const b=new T.Mesh(GEO.tree,MAT.bush);const h=13+rr()*6;b.scale.set(h*.9,h,h*.9);b.position.set(x+w*(rr()-.5)*.7,8,z+3);fg.add(b)}}
  g.add(fg);return g}

function buildWorld3(){const g=new T.Group(),glows=[],smoke=[],r=mkRnd(303);
  g.add(terrain(200,3000,-860,-2900,140,50,h3,snowCol));
  const ground=new T.Mesh(new T.PlaneGeometry(2800,900).rotateX(-Math.PI/2),phong({color:'#cdd2ee'}));ground.position.set(1600,-70,-480);g.add(ground);
  g.add(trees(h3,200,3000,880,1900,3000,31));
  const bodies=[],roofs=[],wins=[],chim=[];
  const ROWS=[{d:[96,140],top:[-46,-6]},{d:[190,260],top:[-34,22]},{d:[320,430],top:[-24,42]},{d:[520,700],top:[-6,70]},{d:[740,840],top:[10,90]}];
  const BODY=['#7a3a3a','#4a3f6b','#6b5a8a','#8a5a4a','#3d4a73','#5b3a5a','#7a5a3a'];
  ROWS.forEach((row,ri)=>{let x=520+r()*30;while(x<2350){const w=24+r()*30,dz=22+r()*22,d=row.d[0]+r()*(row.d[1]-row.d[0]);
    const top=row.top[0]+r()*(row.top[1]-row.top[0]),rh=w*(.28+r()*.2),bh=top-rh-(-70);if(bh<14){x+=w+4;continue}
    const cx=x+w/2,z=-d;bodies.push({x:cx,y:-70,z,sx:w,sy:bh,sz:dz,c:BODY[(r()*BODY.length)|0],k:.85+r()*.25});
    roofs.push({x:cx,y:-70+bh,z,sx:w*1.12,sy:rh,sz:dz*1.18,c:'#ffffff',k:1});
    /* windows on the front wall */
    const zf=z+dz/2+.25,lit=.35+r()*.45;for(let wy=-70+bh-7;wy>-70+5;wy-=9)for(let wx=cx-w/2+5;wx<=cx+w/2-5;wx+=7.5){const on=r()<lit;
      wins.push({x:wx,y:wy,z:zf,sx:3.4,sy:4.4,sz:1,c:on?'#ffd88a':'#2e2850',k:1});if(on&&r()<.18)glows.push({x:wx,y:wy,z:zf+1.5,s:16,c:'#ffb45a',k:.5})}
    if(r()<.45){const chx=cx+(r()-.5)*w*.5;chim.push({x:chx,y:-70+bh+rh*.35,z:z-dz*.15,sx:4,sy:rh*.65+6,sz:4,c:'#6e3a3a',k:1});
      if(r()<.45)smoke.push({x:chx,y:-70+bh+rh+8,z:z-dz*.15,s:9})}
    x+=w+2+r()*9}
    if(ri<4)for(let lx=560+r()*40;lx<2350;lx+=55+r()*40)glows.push({x:lx,y:-58,z:-(row.d[1]+12+r()*14),s:22,c:'#ffcf7a',k:.6})});
  g.add(instanced(GEO.box,MAT.inst,bodies,true));g.add(instanced(GEO.prism,MAT.snow,roofs,false));
  g.add(instanced(GEO.quad,MAT.win,wins,true));g.add(instanced(GEO.box,MAT.inst,chim,true));
  g.add(glowPts(glows));g.add(smokePts(smoke));return g}

function buildSky(){const g=new T.Group();
  moon=new T.Sprite(new T.SpriteMaterial({map:TX.moon,fog:false,depthWrite:false,transparent:true}));moon.scale.set(1500,1500,1);moon.position.set(2050,1300,-5000);g.add(moon);
  const n=260,p=new Float32Array(n*3),sz=new Float32Array(n),ph=new Float32Array(n),c=new Float32Array(n*3),r=mkRnd(9);
  for(let i=0;i<n;i++){p.set([(r()-.5)*4600,72+300+Math.pow(r(),1.3)*1900,-5200],i*3);sz[i]=10+r()*22;ph[i]=r();const k=.4+r()*.6;c.set([k,k,k*.95],i*3)}
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(p,3));geo.setAttribute('aSize',new T.BufferAttribute(sz,1));geo.setAttribute('aPhase',new T.BufferAttribute(ph,1));geo.setAttribute('aColor',new T.BufferAttribute(c,3));
  const m=ptsMat(GV.replace('clamp(1.-d/4200.,0.,1.)','1.').replace('sin(uTime*2.3','sin(uTime*1.4'),GF,{uTex:{value:TX.flake}});m.blending=T.AdditiveBlending;
  const st=new T.Points(geo,m);st.frustumCulled=false;st.renderOrder=-1;g.add(st);return g}

/* ---------- 3D depth for the walkable ground: snow ledges and rooftops ---------- */
function clearGroup(g){while(g.children.length){const c=g.children.pop();if(c.geometry&&c.geometry!==GEO.prism&&c.geometry!==GEO.box)c.geometry.dispose()}}
function rebuildSlabs(L,lvl){clearGroup(slabG);if(!L||!L.solids)return;
  for(const o of L.solids){let d=0,side=null;
    if(lvl===1&&o.k==='ground'){d=o.y<110?30:44;side=MAT.slabSide}
    if(lvl===3&&o.k==='floor'&&o.st==='roof'){d=34;side=MAT.roofSide}
    if(!d)continue;const top=144-o.y,bot=-70,h=top-bot;
    const m=new T.Mesh(new T.BoxGeometry(o.w,h,d),[side,side,MAT.slabTop,side,side,side]);m.position.set(o.x+o.w/2,bot+h/2,-d/2-.6);slabG.add(m);
    if(lvl===3){const rf=new T.Mesh(GEO.prism,MAT.roofTile);rf.scale.set(o.w,7,26);rf.position.set(o.x+o.w/2,top-.4,-d-13);slabG.add(rf)}}
  if(lvl===1){const w=new T.Mesh(new T.PlaneGeometry(80,64).rotateX(-Math.PI/2),MAT.river);w.position.set(1640,144-132,-32);slabG.add(w)}}
