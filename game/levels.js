/* ===== game/levels.js =====
   Level layouts: signs, platforms, enemies, bells, checkpoints, bosses. Loaded FIRST in the game bundle.
   Part of the game bundle: index.html joins all game/ files, in the order listed there, into ONE script
   (so every file shares the same variables). Don't load these files on their own. */
/* How a level is laid out (world units; the screen is 256 wide x 144 high):
   - GY = 118 is the ground line. y grows downward, so y:GY-20 is 20 units above the ground.
   - The walkable level runs from x=0 to ARENA (1900); the boss room is ARENA..ARENA+256.
   - solids: {x,y,w,h,k}. k = ground/floor (walkable), crate/ice/tblock (breakable, grp links them), log/shelf/mover/tramp (one-way, jump through from below),
     bridge (appears when its bell is hit), inv (invisible wall), stump, pillar, rock, door, wardrobe, chimney, counter, box ...
   - enemies: ginger, sock (rogue present), bauble, pancake, robo. min/max = patrol range.
   - spikes (or lava in level 2), checks = checkpoint x positions, bells = targets that open a gate/bridge/jar, plush = hug for a heart.
   - signs: text bubbles at x. gifts: hidden presents (level 2).
   NOTE: the 3D scenery behind the walkable part is built in 3d/2-rooms.js and 3d/1-world.js and is keyed on these
   x-ranges (e.g. level 2 kitchen x<1054, level 3 attic x<800). Making a level longer means updating both. */

/* ---------- Level 1: the snowy forest ---------- */
const SIGNS1=[
  {x:44,txt:'← → om te lopen, SPATIE om te springen, X om aan te vallen. Robin: houd X ingedrukt om te mikken.'},
  {x:272,txt:'Te hoog! Wissel met TAB of 1-2-3. Conner kan dubbel springen.'},
  {x:500,txt:'Kratten in de weg? Papa\'s bezem: tijd voor een GROTE KUIS!'},
  {x:678,txt:'De bel opent de poort! Robin: houd X ingedrukt, mik hoger met ↑ en laat los.'},
  {x:832,txt:'Te krap ... Conner en Schnappie passen er wel door!'},
  {x:986,txt:'Pas op voor de stekels! Spring van boomstronk naar boomstronk.'},
  {x:1276,txt:'Boze cadeautjes met tanden en klauwen! Pas op, ze springen en bijten.'},
  {x:1384,txt:'Een muur van ijs! Papa\'s bezem veegt hem weg.'},
  {x:1524,txt:'Te ver om te springen... Robin, wat doet die bel daar?'},
  {x:1800,txt:'Kobolden met kerstmutsen! Pas op voor hun ijspegels.'},
  {x:1880,txt:'IJspegels! Wacht tot ze gevallen zijn en loop dan door.'},
  {x:2004,txt:'Brokkelplanken! Blijf niet te lang staan en let op de ijspegels.'},
  {x:2108,txt:'Deze schotsen zakken weg... spring snel verder!'},
  {x:2262,txt:'Een boze sneeuwman bewaakt Omi\'s huis! Hij springt rond. Raak hem drie keer.'}];
const STUMPS=[[1012,100,14],[1040,94,12],[1068,100,12],[1096,90,14],[1126,96,12],[1154,104,14],[1182,96,12],[1212,100,14],[1240,104,12]];
function buildLevel(){if(LVL===3){buildLevel3();return}if(LVL===2){buildLevel2();return}WORLD=2756;ARENA=2500;HOUSE=ARENA-60;SIGNS=SIGNS1;
  L={gifts:[],plush:[{x:960,k:'teddy',txt:'Teddy: "Een knuffel! Spring straks van boomstronk naar boomstronk."',hugged:false},{x:1480,k:'maya',txt:'Knuffel-Maya: "Miauw! Na de brug wacht een boze sneeuwman. Raak hem drie keer!"',hugged:false}],solids:[
    {x:0,y:GY,w:330,h:40,k:'ground'},{x:330,y:78,w:310,h:80,k:'ground'},{x:640,y:GY,w:960,h:40,k:'ground'},{x:1680,y:GY,w:1076,h:40,k:'ground'},
    {x:ARENA-2,y:-200,w:4,h:400,k:'inv'},{x:ARENA+252,y:-200,w:4,h:400,k:'inv'},
    ...STUMPS.map(([x,y,w])=>({x,y,w,h:GY-y,k:'stump'})),
    ...[0,1,2,3].map(i=>({x:1400,y:GY-16*(i+1),w:16,h:16,k:'ice',grp:2})),
    {x:1598,y:GY,w:84,h:6,k:'bridge',gone:true},
    {x:178,y:98,w:30,h:6,k:'log'},
    ...[0,1,2,3].map(i=>({x:548,y:78-16*(i+1),w:16,h:16,k:'crate',grp:1})),
    {x:756,y:-200,w:16,h:258,k:'pillar'},{x:758,y:58,w:12,h:60,k:'bars'},
    {x:860,y:-200,w:80,h:290,k:'rock'},
    ...[2030,2068].map((x,i)=>({x,y:i%2?96:100,w:28,h:6,k:'crumble',st:0,t:0})),
    ...[2118,2160,2202].map((x,i)=>({x,y:i===1?94:98,w:30,h:6,k:'sink',y0:i===1?94:98}))],
   enemies:[
     ...[[230,120,320,GY],[450,400,530,78],[690,650,745,GY],[1450,1424,1530,GY]].map(([x,min,max,g])=>({type:'ginger',x,min,max,y:g-20,w:14,h:20,dir:-1,alive:true})),
     ...[[1300,1272,1380],[1350,1300,1392]].map(([x,min,max],i)=>({type:'sock',x,min,max,g:GY,y:GY-10,w:8,h:10,dir:i?1:-1,vy:0,t:i*25,alive:true})),
     {type:'bauble',x:1110,min:1080,max:1160,baseY:60,y:60,w:12,h:14,dir:1,t:0,alive:true},
     ...[[1730,1692,1790],[1850,1805,1900],[1965,1915,2012]].map(([x,min,max],i)=>({type:'goomba',x,min,max,y:GY-14,w:14,h:14,dir:-1,cool:70+i*30,alive:true}))],
   hz:[[1850,34,0],[1895,34,45],[1940,34,90],[2068,28,20],[2160,24,50]].map(([x,top,off])=>({type:'icicle',x,topY:top,fy:top,vy:0,st:0,t:off,period:150,floor:GY})),
   spikes:[{x:1004,w:250},{x:2020,w:220}],
   checks:[20,610,900,1560,1720,2000,2255],
   bells:[{x:720,y:50,hit:false,swing:0,act:'gate',rope:764},{x:1570,y:52,hit:false,swing:0,act:'bridge'}],gate:0,bridge:0,
   snowman:{x:2390,hp:4,alive:true,cool:70,hit:0,active:false},present:{x:ARENA+238,y:GY-10,w:12,h:10,alive:false},
   arena:false,tv:false,omi:{x:ARENA+198,hp:4,phase:'intro',t:0,hit:0,free:false,tvCount:0},drops:[],
   shots:[],eshots:[],parts:[],texts:[]};
  P={hero:'robin',x:30,y:GY-30,vx:0,vy:0,dir:1,onG:false,air:0,jumps:0,atk:0,cool:0,pan:0,panHit:false,aim:false,ang:0,freeze:0,shake:0,inv:0,kb:0,kbDir:0,hearts:3,check:0,t:0};
  camX=0;won=false;msg=null}

/* ---------- Level 2: kitchen and playroom ---------- */
const SIGNS2=[
  {x:40,txt:'Vake is betoverd! Hij zit verderop in zijn zetel. Zoek onderweg de 3 geheime cadeautjes!'},
  {x:126,txt:'Spring op het aanrecht... zie je daar iets glimmen, hoog op de plank?'},
  {x:470,txt:'Die koekjespot staat wiebelig op de plank... Robin, mik eens hoog!'},
  {x:784,txt:'Die doos is te zwaar. Alleen papa kan hem duwen!'},
  {x:994,txt:'Een tunnel van kartonnen dozen! Alleen Conner en Schnappie passen erdoor.'},
  {x:1160,txt:'De vloer is LAVA! Spring op het treintje.'},
  {x:1468,txt:'Boing! Spring op de trampoline.'},
  {x:1650,txt:'Een speelgoedkasteel! Raak de rode knop op de toren.'},
  {x:1822,txt:'Een muur van blokken... papa?'},
  {x:1890,txt:'Het speelkamerfeest gaat verder! Pas op voor de lava.'},
  {x:1996,txt:'Brokkelplanken! Blijf niet te lang staan.'},
  {x:2112,txt:'Deze blokken zakken weg... spring snel verder!'},
  {x:2272,txt:'Een gebraden kalkoen bewaakt Vake! Hij rent rond en gooit jus.'}];
function buildLevel2(){WORLD=2756;ARENA=2500;SIGNS=SIGNS2;
  L={solids:[
    {x:0,y:GY,w:1054,h:40,k:'floor'},{x:1054,y:GY,w:676,h:40,k:'floor'},{x:1810,y:GY,w:946,h:40,k:'floor'},
    {x:ARENA-2,y:-200,w:4,h:400,k:'inv'},{x:ARENA+252,y:-200,w:4,h:400,k:'inv'},
    {x:140,y:96,w:80,h:22,k:'counter'},{x:196,y:70,w:44,h:4,k:'shelf'},{x:250,y:48,w:40,h:4,k:'shelf'},
    {x:556,y:44,w:40,h:4,k:'shelf'},{x:600,y:62,w:160,h:56,k:'counter'},
    {x:572,y:90,w:22,h:28,k:'jar',gone:true},
    {x:800,y:90,w:28,h:28,k:'box'},{x:900,y:62,w:80,h:56,k:'counter'},
    {x:1016,y:-200,w:44,h:290,k:'door'},
    {x:1186,y:100,w:30,h:6,k:'mover',x1:1186,x2:1394,sp:.6,dir:1,dx:0},
    {x:1296,y:60,w:22,h:4,k:'shelf'},
    {x:1500,y:112,w:20,h:6,k:'tramp'},{x:1520,y:36,w:20,h:82,k:'block'},{x:1556,y:28,w:30,h:4,k:'shelf'},
    {x:1728,y:GY,w:84,h:6,k:'bridge',gone:true},
    ...[0,1,2,3].map(i=>({x:1840,y:GY-16*(i+1),w:16,h:16,k:'tblock',grp:3})),
    ...[2030,2072].map((x,i)=>({x,y:i%2?96:100,w:28,h:6,k:'crumble',st:0,t:0})),
    ...[2128,2170,2212].map((x,i)=>({x,y:i===1?94:98,w:30,h:6,k:'sink',y0:i===1?94:98})),
    {x:ARENA-22,y:-200,w:4,h:400,k:'inv',guard:true}],
   enemies:[
     ...[[300,280,420,GY],[680,620,750,62],[470,440,540,GY],[995,982,1036,GY]].map(([x,min,max,g],i)=>({type:'pancake',x,min,max,g,y:g-10,w:14,h:10,dir:i%2?1:-1,vy:0,t:i*30,cool:60+i*40,alive:true})),
     ...[[1600,1570,1690],[1120,1062,1170]].map(([x,min,max])=>({type:'robo',x,min,max,y:GY-21,w:16,h:21,dir:-1,t:0,alive:true})),
     {type:'bauble',x:1650,min:1610,max:1700,baseY:66,y:66,w:12,h:14,dir:1,t:0,alive:true},
     {type:'pancake',x:1920,min:1870,max:1990,g:GY,y:GY-10,w:14,h:10,dir:-1,vy:0,t:10,cool:80,alive:true},
     {type:'fryer',x:585,y:GY-16,w:16,h:16,cool:90,dir:-1,alive:true},{type:'fryer',x:172,y:96-16,w:16,h:16,cool:60,dir:1,alive:true}],
   hz:[[2050,30,20],[2088,30,80],[2185,30,40]].map(([x,top,off])=>({type:'icicle',x,topY:top,fy:top,vy:0,st:0,t:off,period:150,floor:GY})),
   spikes:[{x:1180,w:240},{x:2010,w:250}],
   checks:[20,560,1078,1640,1820,1990,2268],
   bells:[{x:576,y:36,hit:false,swing:0,act:'jar',style:'jar'},{x:1716,y:50,hit:false,swing:0,act:'bridge',style:'button'}],gate:0,bridge:0,jar:0,
   snowman:{alive:false,x:-999,hp:0,hit:0,cool:0},present:{x:ARENA+238,y:GY-10,w:12,h:10,alive:false},
   minis:[{type:'turkey',x:2430,y:GY,w:30,h:30,hp:4,max:4,alive:true,hit:0,t:0,st:'run',dir:-1,x0:2385,x1:2462,jy:0,vy:0,guard:true}],
   gifts:[],
   plush:[{x:1110,k:'hotdog',txt:'Hotdog: "Knuffel! De vloer verderop is lava. Wacht op het treintje!"'},
     {x:1446,k:'burger',txt:'Hamburger: "Knuffel! Spring hoog op de trampoline, dan kom je over de muur."'}].map(p=>({...p,hugged:false})),
   cat:{x:-9999,meow:0},
   arena:false,tv:false,omi:{free:false,t:0},vake:{x:ARENA+190,hp:4,phase:'intro',t:0,hit:0,free:false,mode:'chair',bx:0,by:GY,naps:0,angry:0},drops:[],
   shots:[],eshots:[],parts:[],texts:[]};
  L.gifts=[[264,36],[1302,48],[1566,16]].map(([x,y])=>({x,y,w:10,h:10,got:false}));
  P={hero:'robin',x:30,y:GY-30,vx:0,vy:0,dir:1,onG:false,air:0,jumps:0,atk:0,cool:0,pan:0,panHit:false,aim:false,ang:0,freeze:0,shake:0,inv:0,kb:0,kbDir:0,hearts:3,check:0,t:0};
  camX=0;won=false;msg=null}

/* ---------- Level 3: attic, rooftops, ice cave ---------- */
const SIGNS3=[
  {x:40,txt:'De zolder van Omi en Vake! Overal koekkruimels... de Kerst-Gremlin is hier geweest.'},
  {x:190,txt:'Een berg oude dozen... papa, tijd voor een GROTE KUIS!'},
  {x:480,txt:'Die oude kast is te zwaar. Wie past eronder?'},
  {x:596,txt:'Wat zweeft daar boven de dozen? Een zolderwizard! Spring hoog of mik slim.'},
  {x:770,txt:'Het raam staat open... Naar buiten, op de daken!'},
  {x:1262,txt:'Spring van dak naar dak. Niet naar beneden kijken!'},
  {x:1396,txt:'Te ver om te springen! Robin, zie je die bel?'},
  {x:1580,txt:'Een muur van ijs! Papa?'},
  {x:1905,txt:'Brokkelplanken en ijspegels! Zet je sprongen op het juiste moment in.'},
  {x:2126,txt:'Deze schotsen zakken weg... spring snel verder!'},
  {x:2440,txt:'De ijsgrot van de Kerst-Gremlin... Zijn alle helden klaar?'}];
function buildLevel3(){WORLD=2756;ARENA=2500;SIGNS=SIGNS3;
  L={gifts:[],plush:[{x:600,k:'penguin',txt:'Pinguin: "Knuffel! Pas op voor de robots. Over hun raketjes kan je springen!"',hugged:false},{x:2380,k:'unicorn',txt:'Eenhoorn: "Knuffel! Met volle hartjes naar de ijsgrot. Samen zijn jullie sterker dan de Gremlin!"',hugged:false}],solids:[
    {x:0,y:GY,w:800,h:40,k:'floor',st:'attic'},
    {x:800,y:GY,w:200,h:40,k:'floor',st:'roof'},{x:1030,y:GY,w:220,h:40,k:'floor',st:'roof'},{x:1280,y:GY,w:170,h:40,k:'floor',st:'roof'},
    {x:1534,y:GY,w:966,h:40,k:'floor',st:'roof'},{x:ARENA,y:GY,w:256,h:40,k:'floor',st:'cave'},
    {x:ARENA-2,y:-200,w:4,h:400,k:'inv'},{x:ARENA+252,y:-200,w:4,h:400,k:'inv'},
    ...[0,1,2,3].map(i=>({x:230,y:GY-16*(i+1),w:16,h:16,k:'crate',grp:1})),
    {x:96,y:88,w:44,h:4,k:'shelf'},{x:320,y:84,w:50,h:4,k:'shelf'},{x:640,y:80,w:50,h:4,k:'shelf'},
    {x:520,y:-200,w:60,h:290,k:'wardrobe'},
    {x:1120,y:GY-30,w:16,h:30,k:'chimney'},
    {x:1448,y:GY,w:88,h:6,k:'bridge',gone:true},
    ...[0,1,2,3].map(i=>({x:1620,y:GY-16*(i+1),w:16,h:16,k:'ice',grp:2})),
    {x:ARENA+58,y:GY-34,w:38,h:5,k:'iceledge'},{x:ARENA+108,y:GY-62,w:44,h:5,k:'iceledge'},
    {x:786,y:-200,w:4,h:400,k:'inv',guard:true},
    ...[1970,2008,2046,2084].map((x,i)=>({x,y:i%2?96:100,w:28,h:6,k:'crumble',st:0,t:0})),
    ...[2128,2170,2212].map((x,i)=>({x,y:i===1?94:98,w:30,h:6,k:'sink',y0:i===1?94:98}))],
   enemies:[
     ...[[120,60,200],[400,340,500],[1300,1285,1328],[1560,1540,1612]].map(([x,min,max])=>({type:'ginger',x,min,max,y:GY-20,w:14,h:20,dir:-1,alive:true})),
     ...[[1060,1040,1112],[1730,1706,1800],[1780,1730,1830]].map(([x,min,max],i)=>({type:'sock',x,min,max,g:GY,y:GY-10,w:8,h:10,dir:i%2?1:-1,vy:0,t:i*25,alive:true})),
     ...[[170,150,190],[300,280,330],[410,390,440],[480,455,500]].map(([x,min,max],i)=>({type:'spider',x,min,max,y:4,w:14,h:18,ay:0,st:'hang',vy:0,t:i*17,dir:1,alive:true})),
     {type:'sock',x:2340,min:2300,max:2390,g:GY,y:GY-10,w:8,h:10,dir:-1,vy:0,t:20,alive:true},
     {type:'bauble',x:1340,min:1312,max:1400,baseY:66,y:66,w:12,h:14,dir:-1,t:30,alive:true}],
   hz:[],
   spikes:[{x:1332,w:40},{x:1960,w:290}],
   checks:[20,450,840,1290,1560,1900,2290],
   bells:[{x:1428,y:52,hit:false,swing:0,act:'bridge'}],gate:0,bridge:0,
   snowman:{alive:false,x:-999,hp:0,hit:0,cool:0},present:{x:ARENA+232,y:GY-10,w:12,h:10,alive:false},
   minis:[{type:'wizard',x:700,y:GY-40,w:18,h:30,hp:4,max:4,alive:true,awake:false,hit:0,t:0,cool:80,x0:610,x1:765,guard:true}],
   arena:false,tv:false,omi:{free:false,t:0},vake:{free:false,t:0},drops:[],
   grem:{x:ARENA+192,hp:3,phase:'intro',t:0,hit:0,free:false,round:0,told:{},n:0,throwT:0},gck:null,tg:[],gjar:{st:'off',x:ARENA+150,y:GY-84,vy:0,t:0},
   chase:{on:false,gone:false,x:0,t:0,run:false},
   shots:[],eshots:[],parts:[],texts:[]};
  P={hero:'robin',x:30,y:GY-30,vx:0,vy:0,dir:1,onG:false,air:0,jumps:0,atk:0,cool:0,pan:0,panHit:false,aim:false,ang:0,freeze:0,shake:0,inv:0,kb:0,kbDir:0,hearts:3,check:0,t:0};
  camX=0;won=false;msg=null}
