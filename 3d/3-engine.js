/* ===== 3d/3-engine.js =====
   3D effects, coordinate mapping, setup, the per-frame render (lights, shadows) and the public K3D interface.
   Part of the 3D bundle: index.html joins the 3d/ files in order into ONE script, wrapped in
   window.K3D=(function(){ ... })(); so they share variables. Don't load them on their own. */
/* ---------- 3D effects: snow bursts, spark bursts, dart trails, the big "freed!" fountain ---------- */
const OC={a:new T.Color('#c9c4ff'),b:new T.Color('#4a3a6a')}; /* outdoor light colours */
const FXV=`attribute float aSize;attribute float aAlpha;attribute vec3 aColor;uniform float uScale;varying vec3 vC;varying float vA;
void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=min(90.,aSize*uScale/-mv.z);vC=aColor;vA=aAlpha;gl_Position=projectionMatrix*mv;}`;
const FXF=`uniform sampler2D uTex;varying vec3 vC;varying float vA;void main(){float a=texture2D(uTex,gl_PointCoord).a*vA;if(a<.01)discard;gl_FragColor=vec4(vC,a);}`;
function fxSystem(n,additive){const geo=new T.BufferGeometry(),P=new Float32Array(n*3),S=new Float32Array(n),A=new Float32Array(n),C=new Float32Array(n*3);
  geo.setAttribute('position',new T.BufferAttribute(P,3));geo.setAttribute('aSize',new T.BufferAttribute(S,1));geo.setAttribute('aAlpha',new T.BufferAttribute(A,1));geo.setAttribute('aColor',new T.BufferAttribute(C,3));
  const m=new T.ShaderMaterial({uniforms:{uScale:U.uScale,uTex:{value:additive?TX.glow:TX.flake}},vertexShader:FXV,fragmentShader:FXF,transparent:true,depthWrite:false,blending:additive?T.AdditiveBlending:T.NormalBlending});
  const pts=new T.Points(geo,m);pts.frustumCulled=false;pts.renderOrder=4;
  const v=new Float32Array(n*3),life=new Float32Array(n),max=new Float32Array(n),g=new Float32Array(n),s0=new Float32Array(n),grow=new Float32Array(n);let next=0,live=0;
  const tmp=new T.Color();
  return {pts,spawn(x,y,z,vx,vy,vz,lf,size,color,grav,gr){const i=next;next=(next+1)%n;P[i*3]=x;P[i*3+1]=y;P[i*3+2]=z;v[i*3]=vx*20;v[i*3+1]=vy*20;v[i*3+2]=vz*20;
      life[i]=lf;max[i]=lf;g[i]=(grav||0)*15;s0[i]=size;grow[i]=gr||0;tmp.set(color);C[i*3]=tmp.r;C[i*3+1]=tmp.g;C[i*3+2]=tmp.b;live=Math.max(live,1)},
    update(dt){let any=false;for(let i=0;i<n;i++){if(life[i]<=0){if(A[i]){A[i]=0;any=true}continue}any=true;life[i]-=dt;
      P[i*3]+=v[i*3]*dt;P[i*3+1]+=v[i*3+1]*dt;P[i*3+2]+=v[i*3+2]*dt;v[i*3+1]-=g[i]*dt;v[i*3]*=Math.pow(.4,dt);v[i*3+2]*=Math.pow(.4,dt);
      const k=Math.max(0,life[i]/max[i]);A[i]=Math.min(1,k*2.2);S[i]=s0[i]*(1+grow[i]*(1-k))}
      if(any){geo.attributes.position.needsUpdate=geo.attributes.aSize.needsUpdate=geo.attributes.aAlpha.needsUpdate=geo.attributes.aColor.needsUpdate=true}}}}
let fxN,fxA;
const rr=(a,b)=>a+Math.random()*(b-a);
/* game coordinates in, 3D world out: x stays, y is flipped, z just in front of the game layer */
const FX={
  snow(x,y,n){const Y=144-y;for(let i=0;i<(n||16);i++){const a=Math.random()*Math.PI*2,sp=rr(.4,1.6);fxN.spawn(x,Y,rr(1,6),Math.cos(a)*sp*.9,Math.abs(Math.sin(a))*sp+.3,rr(-.4,1.4),rr(.5,.9),rr(1,2.2),'#ffffff',3.2)}
    fxA.spawn(x,Y,3,0,0,0,.22,7,'#8fb4e8',0,1)},
  burst(x,y,col,n){const Y=144-y;for(let i=0;i<Math.min(14,n||8);i++){const a=Math.random()*Math.PI*2,sp=rr(.5,1.8);fxA.spawn(x,Y,rr(1,5),Math.cos(a)*sp,Math.sin(a)*sp+.6,rr(-.3,2),rr(.35,.7),rr(2.4,4),col,2.2)}},
  trail(x,y,col,k){fxA.spawn(x+rr(-.5,.5),144-y+rr(-.5,.5),2,0,rr(0,.15),0,.3,(k||1)*3,col,0,.5)},
  flake(x,y){fxN.spawn(x,144-y,2,rr(-.1,.1),rr(-.1,.1),0,.35,1,'#ffffff',.5)},
  freed(x,y){const Y=144-y,CC=['#ffd93d','#ff5fa2','#5aa0ff','#4cc76a','#ffffff','#ff9a3c'];
    fxA.spawn(x,Y,6,0,0,0,.7,46,'#b89040',0,1.2);fxA.spawn(x,Y,6,0,0,0,1.1,24,'#c8a030',0,1.6);
    for(let i=0;i<60;i++){const a=rr(-.6,.6)+Math.PI/2,sp=rr(1.3,2.7);fxA.spawn(x+rr(-4,4),Y,rr(1,8),Math.cos(a)*sp*1.4,Math.sin(a)*sp,rr(-1,2.4),rr(1.2,2.2),rr(2.6,4.4),'#ffd93d',2.6)}
    for(let i=0;i<60;i++){const a=rr(-.9,.9)+Math.PI/2,sp=rr(1.1,2.4);fxN.spawn(x+rr(-6,6),Y,rr(1,10),Math.cos(a)*sp*1.6,Math.sin(a)*sp,rr(-1,2.6),rr(1.6,2.8),rr(1.6,2.6),CC[i%CC.length],2)}}};

/* ---------- setup ---------- */
function init(cv,screen){
  try{
    cvG=cv;scr=screen;glc=document.createElement('canvas');glc.id='g3d';glc.setAttribute('aria-hidden','true');
    R=new T.WebGLRenderer({canvas:glc,antialias:true,alpha:false,powerPreference:'high-performance'});
    if(!R.getContext())return false;
    R.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));
    makeShared();
    scene=new T.Scene();scene.background=TX.sky;scene.fog=new T.Fog('#c98fa6',90,2700);
    camera=new T.PerspectiveCamera(FOV,16/9,1,9000);
    scene.add(new T.HemisphereLight('#c9c4ff','#4a3a6a',1.15));
    const dl=new T.DirectionalLight('#ffe6dc',.55);dl.position.set(.7,1,.55);scene.add(dl);
    heroLight=new T.PointLight('#ffd49a',.4,60,2);scene.add(heroLight);
    root=new T.Group();scene.add(root);
    world1=buildWorld1();world3=buildWorld3();slabG=new T.Group();skyG=buildSky();
    root.add(world1,world3,slabG);scene.add(skyG);
    room1=buildRoom1(2500);ROOMS={1:room1,2:buildRoom2(2500),3:buildRoom3(2500)};ROOMS.c2=buildCorr2();ROOMS.a3=buildAttic3();for(const n in ROOMS){ROOMS[n].g.visible=false;scene.add(ROOMS[n].g)}
    Object.assign(ROOMS[1],{amb:['#ffeadf',.93]});Object.assign(ROOMS[2],{amb:['#fff3e4',.95]});Object.assign(ROOMS[3],{amb:['#cfe0ff',.9],rim:['#6ad8ff',.25]});
    Object.assign(ROOMS.c2,{amb:['#fff6ec',.98]});Object.assign(ROOMS.a3,{amb:['#ffe8d0',.88]});hemi=scene.children.find(o=>o.isHemisphereLight);dirL=dl;
    snowB=snowLayer(1700,-620,-4,.9,2.4,21,{fall:8,rx:1240,ry:540,y0:-200});snowB.renderOrder=1;
    snowF=snowLayer(240,4,150,.6,1.6,22,{fall:10,rx:320,ry:190,y0:-20,max:28,op:.85});snowF.renderOrder=3;snowE=snowLayer(300,4,150,.7,1.7,23,{fall:10,rx:330,ry:190,y0:-20,max:30,op:.9});snowE.renderOrder=3;
    motes=snowLayer(110,8,140,.5,1.4,23,{fall:-.6,rx:320,ry:180,y0:-10,sway:6,op:.55,add:true,max:22,color:'#ffd9a0'});motes.renderOrder=3;
    scene.add(snowB,snowF,snowE,motes);
    ptex=new T.CanvasTexture(cv);ptex.minFilter=T.LinearFilter;ptex.magFilter=T.LinearFilter;ptex.generateMipmaps=false;
    PLU={map:{value:ptex},uOn:{value:0},uAmb:{value:new T.Color(1,1,1)},uLP:{value:[0,1,2,3].map(()=>new T.Vector3(0,0,-9999))},uLC:{value:[0,1,2,3].map(()=>new T.Color(0,0,0))},
      uLD:{value:[1,1,1,1]},uRimDir:{value:new T.Vector2(.55,.83)},uRimC:{value:new T.Color(0,0,0)},uTexel:{value:new T.Vector2(1/cv.width,1/cv.height)}};
    plane=new T.Mesh(new T.PlaneGeometry(VW,144),new T.ShaderMaterial({uniforms:PLU,transparent:true,depthWrite:false,
      vertexShader:'varying vec2 vUv;varying vec3 vW;void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
      fragmentShader:`uniform sampler2D map;uniform float uOn;uniform vec3 uAmb;uniform vec3 uLP[4];uniform vec3 uLC[4];uniform float uLD[4];uniform vec2 uRimDir;uniform vec3 uRimC;uniform vec2 uTexel;
        varying vec2 vUv;varying vec3 vW;
        void main(){vec4 t=texture2D(map,vUv);if(t.a<.004)discard;if(uOn<.5){gl_FragColor=t;return;}
          vec3 li=uAmb;float best=0.;vec2 bd=uRimDir;vec3 bc=uRimC;
          for(int i=0;i<4;i++){vec3 d=uLP[i]-vW;float a=pow(clamp(1.-length(d)/uLD[i],0.,1.),2.);vec3 c=uLC[i]*a;li+=c*.26;float s=c.r+c.g+c.b;
            if(s>best){best=s;bd=normalize(d.xy+vec2(.0001));bc=uRimC+c*.3;}}
          float an=(texture2D(map,vUv+bd*uTexel*2.).a+texture2D(map,vUv+bd*uTexel*4.).a+texture2D(map,vUv+bd*uTexel*7.).a+texture2D(map,vUv+bd*uTexel*10.).a)*.25;float rim=t.a*(1.-an)*.55;
          gl_FragColor=vec4(t.rgb*min(li,vec3(1.25))+rim*bc*t.rgb*1.6,t.a);}`}));plane.renderOrder=2;scene.add(plane);
    hudTex=null;hudPlane=new T.Mesh(new T.PlaneGeometry(VW,144),new T.MeshBasicMaterial({transparent:true,depthWrite:false,depthTest:false,fog:false,toneMapped:false}));hudPlane.renderOrder=6;hudPlane.visible=false;scene.add(hudPlane);
    shadowM=new T.MeshBasicMaterial({color:'#0a0614',transparent:true,opacity:.34,depthWrite:false,fog:false});
    fxN=fxSystem(500,false);fxA=fxSystem(700,true);scene.add(fxN.pts,fxA.pts);
    SHP=[...Array(16)].map(()=>{const m=new T.Mesh(new T.CircleGeometry(1,24).rotateX(-Math.PI/2),shadowM);m.renderOrder=1;m.visible=false;scene.add(m);return m});
    const st=document.createElement('style');st.textContent=`#g3d{position:absolute;pointer-events:none;display:block;left:0;top:0}
      .k3d #game{opacity:0}.k3d #mBg{display:none}.k3d .overlay.menu{background:radial-gradient(ellipse at 50% 45%,rgba(13,16,48,.05) 30%,rgba(13,16,48,.55) 100%)}`;
    document.head.appendChild(st);
    cv.insertAdjacentElement('afterend',glc);
    glc.addEventListener('webglcontextlost',e=>{e.preventDefault();setEnabled(false,true)});
    try{enabled=localStorage.getItem('k3d')!=='off'}catch(_){}
    setEnabled(enabled);
    return true}
  catch(e){console.warn('3D niet beschikbaar',e);if(/^#dbg/.test(location.hash)){const h=document.querySelector('.eyebrow');if(h)h.textContent='3D ERROR: '+e.message+' '+(e.stack||'').split('\n').slice(0,3).join(' | ')}if(glc&&glc.parentNode)glc.remove();return false}}
function setEnabled(v,nosave){enabled=!!v;on=enabled&&!!R;scr.classList.toggle('k3d',on);glc.style.display=on?'block':'none';box='';
  if(!nosave)try{localStorage.setItem('k3d',enabled?'on':'off')}catch(_){}}

function syncSize(full){const el=full?scr:cvG,l=full?0:cvG.offsetLeft,t=full?0:cvG.offsetTop,w=Math.max(2,full?scr.clientWidth:cvG.offsetWidth),h=Math.max(2,full?scr.clientHeight:cvG.offsetHeight);
  const k=l+','+t+','+w+','+h;if(k===box)return;box=k;glc.style.left=l+'px';glc.style.top=t+'px';glc.style.width=w+'px';glc.style.height=h+'px';
  R.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();
  const b=R.getDrawingBufferSize(new T.Vector2());U.uScale.value=b.y/(2*Math.tan(FOV*Math.PI/360))}

/* s: {mode:'game'|'menu'|'cut', lvl, camX, arena, L, P, hero, cut3d}
   cut3d (cutscenes only): {world:1|3, room:1|2|3|'c2'|'a3', camX, camY, zoom, L, shake, sh:[[x,width],...]}.
   Without cut3d a cutscene shot is plain 2D. */
function frame(s){if(!on)return;
  const now=performance.now(),dt=Math.min(.1,lastNow?(now-lastNow)/1000:.016);lastNow=now;U.uTime.value+=dt;
  const menu=s.mode==='menu',cut=s.mode==='cut';syncSize(menu);
  const c3=cut?(s.cut3d||null):null;
  let w=null;if(menu)w=world1;else if(c3)w=c3.world===1?world1:c3.world===3?world3:null;else if(!cut&&!s.arena){if(s.lvl===1)w=world1;else if(s.lvl===3&&s.camX+VW>788)w=world3}
  world1.visible=w===world1;world3.visible=w===world3;skyG.visible=snowB.visible=snowF.visible=!!w;{const clip=(w===world3&&!c3)?800:-1e5;snowF.material.uniforms.uClipX.value=clip;snowB.material.uniforms.uClipX.value=clip;snowE.material.uniforms.uClipX.value=clip;const ex=(w===world3&&!c3)?Math.max(0,Math.min(1,(1020-s.camX)/160)):0;snowE.visible=ex>0;snowE.material.uniforms.uOpacity.value=.9*ex}slabG.visible=!!w&&!menu;
  const room=menu?null:cut?(c3&&c3.room?ROOMS[c3.room]:null):(s.arena?ROOMS[s.lvl]:(s.lvl===2?ROOMS.c2:(s.lvl===3&&s.camX<848?ROOMS.a3:null))),inRoom=!!room;
  for(const n in ROOMS){const r=ROOMS[n],act=r===room;r.g.visible=act;r.lights.forEach(l=>{if(l.userData.base==null)l.userData.base=l.intensity;l.visible=act;if(act&&l.userData.base>0)l.intensity=l.userData.base})}
  if(room){room.update(c3?Object.assign({},s,{L:c3.L||{},camX:c3.camX}):s,dt);hemi.color.set(room.hemi[0]);hemi.groundColor.set(room.hemi[1]);hemi.intensity=room.hemi[2];dirL.intensity=0;
    /* leaving the attic: the outdoor light fades in while the hero steps out past the end of the attic (x 790 to 820) */
    if(room===ROOMS.a3&&w===world3){const t=Math.max(0,Math.min(1,((s.P?s.P.x:0)-790)/30)),e=t*t*(3-2*t);hemi.color.lerp(OC.a,e);hemi.groundColor.lerp(OC.b,e);hemi.intensity+=(1.15-hemi.intensity)*e;dirL.intensity=.55*e}}
  else{hemi.intensity=1.15;hemi.color.set('#c9c4ff');hemi.groundColor.set('#4a3a6a');dirL.intensity=.55}
  motes.visible=!w&&!cut&&!menu&&!inRoom;
  if(motes.visible){const c=s.lvl===2?'#ffd9a0':(s.lvl===3&&(s.arena||s.camX>1700))?'#a8ecff':'#ffe2b0';motes.material.uniforms.uColor.value.set(c)}
  const sL=c3?(c3.L||null):s.L;
  if(sL!==lastL||s.lvl!==lastLvl){lastL=sL;lastLvl=s.lvl;rebuildSlabs(sL,s.lvl)}
  let cx,cy=72,zz=1;
  if(menu){menuT+=dt;cx=950+Math.sin(menuT*.035)*760;cy=64+Math.sin(menuT*.05)*6;camera.rotation.set(-.02,0,0)}
  else if(c3){cx=c3.camX+VW/2;cy=c3.camY||72;zz=c3.zoom||1;camera.rotation.set(0,0,0)}
  else{cx=s.camX+VW/2;camera.rotation.set(0,0,0)}
  /* zoom = move the camera closer; the flat game layer stays exactly in view (it zooms itself) */
  camera.position.set(cx,cy,D/zz);U.uCamX.value=cx;
  plane.visible=!menu;plane.position.set(cx,menu?72:cy,0);plane.scale.set(1/zz,1/zz,1);if(!menu)ptex.needsUpdate=true;
  skyG.position.set(cx-cx*.04,menu?-30:0,0);
  const sh=c3?(c3.shake||0)*.25:(!menu&&s.P&&s.P.shake>0)?s.P.shake*.25:0;root.position.set((Math.random()-.5)*sh,(Math.random()-.5)*sh,0);
  if((w||inRoom)&&!menu&&!cut&&s.P&&s.hero){heroLight.visible=true;heroLight.position.set(s.P.x+s.hero.w/2,144-(s.P.y+s.hero.h*.5),10)}else heroLight.visible=false;
  const fxOn=!menu&&!cut;fxN.pts.visible=fxA.pts.visible=fxOn;if(fxOn){fxN.update(dt);fxA.update(dt)}
  /* light the flat game layer from the lights around it */
  const lit=!menu&&(!cut||!!c3);PLU.uOn.value=lit?1:0;
  if(lit){const cand=[];if(room)room.lights.forEach(l=>{if(l.visible&&l.intensity>0)cand.push(l)});
    cand.sort((a,b)=>{const da=Math.abs(a.position.x-cx),db=Math.abs(b.position.x-cx);return da-db});
    for(let i=0;i<4;i++){const l=cand[i];if(l){PLU.uLP.value[i].copy(l.position);PLU.uLC.value[i].copy(l.color).multiplyScalar(Math.min(1.6,l.intensity));PLU.uLD.value[i]=l.distance||200}else{PLU.uLP.value[i].set(0,0,-9999);PLU.uLC.value[i].setRGB(0,0,0);PLU.uLD.value[i]=1}}
    if(room){PLU.uAmb.value.set(room.amb[0]).multiplyScalar(room.amb[1]);if(room.rim){PLU.uRimC.value.set(room.rim[0]).multiplyScalar(room.rim[1]);PLU.uRimDir.value.set(.3,.95)}else PLU.uRimC.value.setRGB(0,0,0)}
    else if(w){PLU.uAmb.value.set('#e6e4ff').multiplyScalar(.95);PLU.uRimC.value.set('#c8d4ff').multiplyScalar(.3);PLU.uRimDir.value.set(.55,.83)}
    else{PLU.uAmb.value.setRGB(1,1,1);PLU.uRimC.value.setRGB(0,0,0)}}
  if(hudTex){hudPlane.visible=!menu&&!cut;hudPlane.position.set(cx,72,.5);if(hudPlane.visible)hudTex.needsUpdate=true}
  /* soft shadows under the hero and the enemies */
  const GT=c3?(()=>118):s.gtop;
  let n=0;const put=(x,w,feet)=>{if(n>=SHP.length||!GT)return;const gt=GT(x,feet);if(gt==null)return;const k=Math.max(.3,1-(gt-feet)/60),m=SHP[n++];
    m.visible=true;m.position.set(x,144-gt+.35,-1.6);m.scale.set(w*.62*k,1,3.2*k)};
  if(c3){if(c3.sh)for(const [x,sw] of c3.sh)put(x+c3.camX,sw,118)}
  else if(lit&&(w||inRoom)&&s.P&&s.hero){put(s.P.x+s.hero.w/2,s.hero.w,s.P.y+s.hero.h);
    if(s.L&&s.L.enemies)for(const e of s.L.enemies)if(e.alive&&e.x>s.camX-30&&e.x<s.camX+VW+30)put(e.x+e.w/2,Math.max(10,e.w),e.y+e.h);
    if(s.L&&s.L.plush)for(const p of s.L.plush)if(p.x>s.camX-20&&p.x<s.camX+VW+20)put(p.x,12,118)}
  for(let i=n;i<SHP.length;i++)SHP[i].visible=false;
  R.render(scene,camera)}
function setHud(c){hudTex=new T.CanvasTexture(c);hudTex.minFilter=T.LinearFilter;hudTex.generateMipmaps=false;hudPlane.material.map=hudTex;hudPlane.material.needsUpdate=true}

return {init,frame,setHud,fx:FX,on:()=>on,enabled:()=>enabled,setEnabled};
