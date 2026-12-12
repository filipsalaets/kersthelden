/* ===== game/level2-logic.js =====
   Level 2 per-frame logic (moving train, trampoline, jar, etc.).
   Part of the game bundle: index.html joins all game/ files, in the order listed there, into ONE script
   (so every file shares the same variables). Don't load these files on their own. */
/* ---------- Level 2: kitchen and playroom ---------- */

/* level 2: per-frame logic */
function preMoveL2(){for(const m of L.solids)if(m.k==='mover'){const nx=m.x+m.dir*m.sp;if(nx<m.x1||nx>m.x2)m.dir*=-1;m.dx=m.dir*m.sp;m.x+=m.dx}
  for(const t of L.solids)if(t.k==='tramp'&&t.boing>0)t.boing--}
function updateL2(){const s=STATS[P.hero],b=box();
  for(const g of L.gifts)if(!g.got&&overlap(b,g)){g.got=true;snd('present');burst(g.x+5,g.y+5,'#ffd93d',16);
    const n=L.gifts.filter(x=>x.got).length;float(g.x-26,g.y-6,'GEHEIM CADEAU! '+n+'/3','#ffd93d')}
  for(const p of L.plush)if(!p.hugged&&overlap(b,{x:p.x-6,y:GY-16,w:12,h:16})){p.hugged=true;P.hearts=Math.min(3,P.hearts+1);snd('coin');
    for(let i=0;i<6;i++)L.parts.push({x:p.x,y:GY-14,vx:(Math.random()-.5)*.8,vy:-.6-Math.random()*.6,a:40,col:'#ff5fa2',gr:0});float(p.x-14,GY-26,'KNUFFEL!','#ff5fa2');say(null,null,p.txt,2600)}
  if(L.cat.meow>0)L.cat.meow--;if(!L.cat.meow&&overlap(b,{x:L.cat.x-7,y:GY-8,w:14,h:8})){L.cat.meow=150;float(L.cat.x-10,GY-20,'MIAUW!','#ff9a3c');snd('click')}
  if(L.jar>0&&L.jar<26){L.jar++;if(L.jar===26){L.solids.find(o=>o.k==='jar').gone=false;P.shake=7;snd('crash');burst(583,GY-2,'#c98a4a',12);float(560,70,'BONK!','#ffd93d')}}
  if(!L.arena){const mid=P.x+s.w/2;if(mid>ARENA-16&&P.onG)enterVake()}
  else updateVake();
  if(L.puddles){L.puddles=L.puddles.filter(p=>--p.t>0);const fb={x:P.x,y:P.y+s.h-2,w:s.w,h:3};for(const p of L.puddles)if(P.onG&&!(P.stuck>0)&&overlap(fb,{x:p.x-6,y:p.y-2,w:12,h:3})){stick();p.t=Math.min(p.t,1)}}}

/* level 2: drawing */
const SPROUT=["..ooooo..",".oGgGgGo.","oGgGGGgGo","oGeGGeGGo","oGgGGGgGo","oGGmmmGGo",".oGgGgGo.","..ooooo.."];
const SOLDIER=["..ooo...",".oRRRo..",".oKKKo..",".oSSSo..",".oeSeo..","..oSo...",".oRRRo..","oRRWRRo.","oRRWRRo.",".oRRRo..",".oBBBo..",".oBoBo..",".oBoBo..",".ooooo.."];
const PANCAKE=["..oooooooo..",".oYYYYYYYYo.","oYYeYYYYeYYo","oYbbbbbbbbYo",".oooooooooo."];

function drawSolid2(s){const x=s.x,y=s.y,w=s.w,h=s.h;
  if(s.k==='floor'){const kit=x<1054;for(let i=Math.max(x,Math.floor(camX/8)*8);i<Math.min(x+w,camX+VW+8);i+=8)for(let j=y;j<y+h;j+=8){
      px(i,j,8,8,kit?((((i/8)|0)+(((j-y)/8)|0))%2?'#e8e8f0':'#3a3f5c'):(j===y?'#c8873a':(((i/8|0)%3)?'#b07338':'#9a6430')))}
    px(x,y,w,1,'#2a1b2f');return true}
  if(s.k==='counter'){px(x,y,w,h,'#2a1b2f');px(x+1,y+3,w-2,h-3,'#6a8fb8');px(x,y,w,4,'#e8e8f0');px(x,y+3,w,1,'#a9afd8');
    for(let i=x+2;i<x+w-10;i+=20){px(i,y+7,18,h-9,'#2a1b2f');px(i+1,y+8,16,h-11,'#7fa3cc');px(i+13,y+14,2,4,'#ffd93d')}return true}
  if(s.k==='shelf'){px(x,y,w,h,'#2a1b2f');px(x+1,y,w-2,h-1,'#c8873a');px(x+2,y+h,1,4,'#2a1b2f');px(x+w-3,y+h,1,4,'#2a1b2f');return true}
  if(s.k==='door'){px(x,y,w,h,'#2a1b2f');px(x+1,y,w-2,h-1,'#b07338');for(let j=0;j<h;j+=18)px(x+2,y+j+4,w-4,10,'#c8873a');px(x+w-4,y+h-40,2,4,'#ffd93d');
    px(x,y+h,w,1,'#2a1b2f');px(x+2,y+h-2,w-4,2,'#5c3820');return true}
  if(s.k==='block'){const C=['#ff4d4d','#ffd93d','#3d8bff','#4cc76a','#ff5fa2'];for(let j=y;j<y+h;j+=10)for(let i=x;i<x+w;i+=10){const c=C[((i+j)/10|0)%5];px(i,j,Math.min(10,x+w-i),Math.min(10,y+h-j),'#2a1b2f');px(i+1,j+1,Math.min(8,x+w-i-2),Math.min(8,y+h-j-2),c)}return true}
  if(s.k==='tblock'){const c=['#ff4d4d','#ffd93d','#3d8bff','#4cc76a'][(y/16|0)%4];px(x,y,16,16,'#2a1b2f');px(x+1,y+1,14,14,c);px(x+4,y+4,8,8,'#ffffff');
    pattern(["oooo","o..o","oooo","o..o"],{o:c},x+6,y+6);return true}
  if(s.k==='box'){px(x,y,w,h,'#2a1b2f');px(x+1,y+1,w-2,h-2,'#a07040');px(x+1,y+1,w-2,3,'#c8956a');px(x+w/2-1,y+1,2,h-2,'#d9b25a');px(x+4,y+h/2,w-8,1,'#7a5030');return true}
  if(s.k==='tramp'){const sq=s.boing>0?2:0;px(x+2,y+2,2,h-2,'#2a1b2f');px(x+w-4,y+2,2,h-2,'#2a1b2f');px(x,y+sq,w,3,'#2a1b2f');px(x+1,y+sq,w-2,2,'#ff4d4d');px(x+5,y+3,w-10,1,'#9aa0c4');return true}
  if(s.k==='mover'){px(x,y,w,h,'#2a1b2f');px(x+1,y+1,w-2,h-3,'#3d8bff');px(x+2,y+1,6,2,'#ffd93d');disc(x+6,y+h,2,'#2a1b2f');disc(x+w-6,y+h,2,'#2a1b2f');px(x+w-6,y-5,4,5,'#2a1b2f');px(x+w-5,y-4,2,4,'#ff4d4d');
    if(P.t%30<15)px(x+w-5,y-8,2,2,'#dfe8ff');return true}
  if(s.k==='jar'){drawJar(x+11,y+14);return true}
  if(s.k==='bridge'){px(x,y,w,h,'#2a1b2f');px(x+1,y+1,w-2,h-2,'#c8873a');for(let i=x+6;i<x+w;i+=8)px(i,y+1,1,h-2,'#9a6430');return true}
  return false}
