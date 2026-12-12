/* ===== game/dialogue.js =====
   ALL in-game text in one place (signs, boss lines, messages).
   Part of the game bundle: index.html joins all game/ files, in the order listed there, into ONE script
   (so every file shares the same variables). Don't load these files on their own. */
/* ================= ALL DIALOGUE IN ONE PLACE =================
   Each entry: who speaks, when it appears, and one or more lines.
   With several lines the game picks one at random (never the same twice in a row). */
const TXT={
 'gen.tight':{who:'-',when:'Wisselen naar een held die niet past',lines:["Dan gaat uw koppeke tegen het plafond botsen!"]},
 'gen.respawn':{who:'-',when:'Alle hartjes kwijt, terug naar het zuurstokje',lines:['Oei! Terug naar het laatste zuurstokje. Je hartjes zijn weer vol.']},
 'gen.restart':{who:'-',when:'Level opnieuw starten (R)',lines:["Hupsakee! Daar gaan we."]},
 'gen.bridge':{who:'robin',when:'Robin raakt de bel die een brug laat zakken',lines:["Yesss! Daar komt een brug!"]},
 'gen.syrup':{who:'held',when:'Geraakt door siroop van een pannenkoek',lines:["Jakkes, plaksiroop! Wiebel met ← → om los te komen!"]},
 'robin.happy':{who:'robin',when:'Je wisselt naar Robin',lines:["Wij zijn de kadootjesredders!!"]},
 'robin.fight':{who:'robin',when:'Je wisselt naar Robin tijdens een eindbaas',lines:["Pas op, slechterikken. Hier komt Mega-Robin!!"]},
 'robin.mad':{who:'robin',when:'Robin wordt geraakt',lines:['Waarom is dit zo MOEILIJK?!','Au! Dat deed pijn!','Hé, niet eerlijk!']},
 'dad.happy':{who:'papa',when:'Je wisselt naar papa',lines:['Komaan he mannekes!']},
 'dad.fight':{who:'papa',when:'Je wisselt naar papa tijdens een eindbaas',lines:['Wie wil er een half pakje slaag?!']},
 'dad.mad':{who:'papa',when:'Papa wordt geraakt',lines:["Tijd voor een GROTE KUIS hier!", "Doe nu eens wa kalm seg!!", "Hey, 't is goe geweest hé!"]},
 'conner.happy':{who:'conner',when:'Je wisselt naar Conner',lines:['Dit is een makkie, toch?']},
 'conner.fight':{who:'conner',when:'Je wisselt naar Conner tijdens een eindbaas',lines:['Schnappie en ik gaan jullie vloeren!!']},
 'conner.mad':{who:'conner',when:'Conner wordt geraakt',lines:["Heeeeey, dat is NIET eerlijk!", "Schnappie, help!", "Auch."]},
 'l1.start':{who:'papa',when:'Start van level 1',lines:["Komaan he mannekes! We moeten Omi en Vake vinden!"]},
 'l1.gate':{who:'robin',when:'Robin raakt de bel van de poort',lines:['Raak! De poort gaat open.']},
 'l1.snowman':{who:'-',when:'De sneeuwman is verslagen',lines:["De sneeuwman is sneeuwprut geworden! De deur van Omi's huis gaat open..."]},
 'omi.intro':{who:'papa',when:'Begin van het gevecht met Omi',lines:["Oei, ons Omi is betoverd ... misschien helpt een knuffeltje?"]},
 'omi.spell':{who:'omi',when:'Omi, betoverd, bij de start van het gevecht',lines:["Hey! Niet voor de TV gaan staan hé!!"]},
 'omi.taunt':{who:'omi',when:'Omi tussendoor tijdens het gevecht (willekeurig)',lines:["Iemand nog een krabstickje?", "Waar zit Wout Van Aert nu?", "Toch ni die stomme Van Der Poel hé ...", "Zet die TV eens wa harder, ik hoor niks"]},
 'omi.allez1':{who:'-',when:'Omi kijkt de eerste keer naar de koers (kans om te raken)',lines:["Omi is afgeleid ... Nu kan je haar raken!"]},
 'omi.allez2':{who:'-',when:'Omi kijkt weer naar de koers',lines:['ALLEZ ALLEZ! Omi let niet op. NU!']},
 'omi.mad':{who:'omi',when:'Omi wordt geraakt',lines:["Hé! Da wordt een blauw plek se ..."]},
 'omi.happy':{who:'omi',when:'Omi is bevrijd',lines:["Oei, ik was een poozeke aan het doen ... Willen jullie een krabstickje?"]},
 'win1.title':{who:'-',when:'Winscherm level 1, titel',lines:['Joepie! Omi is bevrijd!']},
 'win1.text':{who:'-',when:'Winscherm level 1, tekst',lines:['De cadeautjes liggen weer onder de boom. Op naar Vake...']},
 'l2.start':{who:'papa',when:'Start van level 2',lines:["Omi is gered! Maar nu ons Vake ... Hij zit verderop in zijn zetel."]},
 'l2.jar':{who:'robin',when:'Robin gooit de koekjespot van de plank (keuken)',lines:["Baf! De koekjespot valt naar beneden!"]},
 'l2.bridge':{who:'robin',when:'Robin raakt de knop van het speelgoedkasteel',lines:["Patat! De ophaalbrug zakt!"]},
 'vake.intro':{who:'papa',when:'Begin van het gevecht met Vake',lines:["Oei, ons Vake is betoverd ... zijn kopje ziet extra rood!"]},
 'vake.spell':{who:'vake',when:'Vake, betoverd, bij de start van het gevecht',lines:["Hey KABIBASSEN!! Wat doen jullie hier?!"]},
 'vake.taunt':{who:'vake',when:'Vake tussendoor tijdens het gevecht (willekeurig)',lines:["Hier, iets om te drinken!!", "Gelle se worstebroodjes!!", "Godver ... een euro in het vloekpotteke!!", "Wacht maar mannekes ..."]},
 'vake.sleep1':{who:'-',when:'Vake valt de eerste keer in slaap (kans om te raken)',lines:["Vake snurkt .. Nu kan je hem raken!"]},
 'vake.sleep2':{who:'-',when:'Vake slaapt weer',lines:['Vake slaapt weer... NU!']},
 'vake.mad':{who:'vake',when:'Vake wordt wakker geslagen',lines:['Godver-BLIEP! Wie maakt mij wakker?!']},
 'vake.happy':{who:'vake',when:'Vake is bevrijd',lines:["Allee mannekes, wat een rare droom... een Duveltje zou wel smaken nu."]},
 'win2.title':{who:'-',when:'Winscherm level 2, titel',lines:["Joepie! Vake is terug de oude! Behalve zijn knieën."]},
 'win2.text':{who:'-',when:'Winscherm level 2, tekst ({n} = aantal gevonden geheime cadeautjes)',lines:['Geheime cadeautjes gevonden: {n} van de 3. Maar wie heeft Omi en Vake betoverd? Volg de koekkruimels...']},
 'l3.start':{who:'papa',when:'Start van level 3',lines:["Omi en Vake zijn gered! Maar wie heeft hen betoverd? De zoektocht start op zolder..."]},
 'l3.chase':{who:'-',when:'De Gremlin verschijnt op de daken',lines:['Daar loopt hij! De Kerst-Gremlin, met al onze cadeautjes! Achter hem aan!']},
 'grem.spell':{who:'gremlin',when:'Begin van het gevecht in de ijsgrot',lines:['Hihihi! Alle cadeautjes en koekjes zijn van MIJ!']},
 'grem.intro':{who:'papa',when:'Uitleg aan het begin van het Gremlin-gevecht',lines:["Zolang hij koekjes heeft, is hij te sterk! Conner: raak eerst de 5 sterren met je pijltjes."]},
 'grem.taunt':{who:'gremlin',when:'Gremlin tussendoor tijdens het gevecht (willekeurig)',lines:["Hihihi! Mis!", "Sewes een KOEK op uw gezicht!!", "Smik smak, alles voor mij!!", "Nom nom nom... wil je proeven? Te laat!"]},
 'grem.jar':{who:'robin',when:'De koekjespot verschijnt na 5 sterren',lines:["Daar is zijn koekjespot! Ik gooi hem van de plank!"]},
 'grem.cry':{who:'robin',when:'De koekjespot is gebroken, de Gremlin huilt',lines:['KRAK! Hij huilt om zijn koekjes... Papa, NU met de bezem!']},
 'grem.broomhint':{who:'papa',when:'Iemand anders dan papa raakt de huilende Gremlin',lines:['Hij huilt om zijn koekjes! Alleen papa\'s bezem raakt hem nu. Wissel naar papa!']},
 'grem.dartwrong':{who:'conner',when:'Conner schiet op de Gremlin zelf',lines:["Hij is te sterk! Ik moet de sterren raken."]},
 'grem.tomatowrong':{who:'robin',when:'Robin gooit op de Gremlin in plaats van op de pot',lines:['Niet op de Gremlin... op de koekjespot!']},
 'grem.strong':{who:'papa',when:'Papa slaat de Gremlin terwijl hij nog koekjes heeft',lines:['Pff! Zolang hij koekjes heeft, is hij te sterk.']},
 'grem.hit1':{who:'gremlin',when:'Gremlin geraakt, ronde 1',lines:['Au! Wacht maar... ik heb nog meer koekjes!']},
 'grem.hit2':{who:'gremlin',when:'Gremlin geraakt, ronde 2',lines:["AUW! Mijn allerlaatste potteke koekjes!"]},
 'grem.round2':{who:'conner',when:'Start ronde 2',lines:['Nieuwe sterren! Ik ga ze allemaal raken.']},
 'grem.round3':{who:'conner',when:'Start ronde 3',lines:['Laatste ronde! Nog 5 sterren!']},
 'grem.mad':{who:'gremlin',when:'(reserve) Gremlin boos',lines:['MIJN KOEKJE! Buhuu!']},
 'grem.happy':{who:'gremlin',when:'Gremlin is verslagen en wordt lief',lines:['Sorry... ik wilde gewoon ook een koekje en een cadeautje. Mag ik meevieren?']},
 'grem.end':{who:'papa',when:'Antwoord van papa aan de Gremlin',lines:['Natuurlijk! Bij Omi en Vake is er genoeg voor iedereen. Pak het cadeau!']},
 'win3.title':{who:'-',when:'Eindscherm, titel',lines:['KERSTMIS IS GERED!']},
 'win3.text':{who:'-',when:'Eindscherm, tekst',lines:['De Kerst-Gremlin is weer lief, Omi en Vake zijn vrij en alle cadeautjes liggen onder de boom. Vrolijk kerstfeest!']},
 'plush.teddy':{who:'knuffel',when:'Teddy knuffelen (level 1)',lines:['Teddy: "Een knuffel! Spring straks van boomstronk naar boomstronk."']},
 'plush.maya':{who:'knuffel',when:'Knuffel-Maya knuffelen (level 1)',lines:['Knuffel-Maya: "Miauw! Na de brug wacht een boze sneeuwman. Raak hem drie keer!"']},
 'plush.hotdog':{who:'knuffel',when:'Hotdog knuffelen (level 2)',lines:['Hotdog: "Knuffel! De vloer verderop is lava. Wacht op het treintje!"']},
 'plush.burger':{who:'knuffel',when:'Hamburger knuffelen (level 2)',lines:['Hamburger: "Knuffel! Spring hoog op de trampoline, dan kom je over de muur."']},
 'plush.penguin':{who:'knuffel',when:'Pinguin knuffelen (level 3)',lines:['Pinguin: "Knuffel! Pas op voor de robots. Over hun raketjes kan je springen!"']},
 'plush.unicorn':{who:'knuffel',when:'Eenhoorn knuffelen (level 3)',lines:['Eenhoorn: "Knuffel! Met volle hartjes naar de ijsgrot. Samen zijn jullie sterker dan de Gremlin!"']}};
[[SIGNS1,1],[SIGNS2,2],[SIGNS3,3]].forEach(([arr,lv])=>arr.forEach((sg,i)=>{const id='sign'+lv+'.'+(i+1);TXT[id]={who:'bordje',when:'Bordje '+(i+1)+' in level '+lv,lines:[sg.txt]};
  Object.defineProperty(sg,'txt',{get:()=>TXT[id].lines[0],configurable:true})}));
function T(id){const e=TXT[id];if(!e)return id;const a=e.lines.filter(Boolean);if(a.length<2)return a[0]||'';let i;do{i=Math.floor(Math.random()*a.length)}while(i===e.last);e.last=i;return a[i]}
['robin','dad','conner','omi','vake','grem'].forEach(h=>['happy','mad','fight','spell'].forEach(k=>{if(TXT[h+'.'+k]&&LINES[h])Object.defineProperty(LINES[h],k,{get:()=>T(h+'.'+k),configurable:true,enumerable:true})}));
function updPlush(){const b=box();for(const p of L.plush)if(!p.hugged&&overlap(b,{x:p.x-6,y:GY-16,w:12,h:16})){p.hugged=true;P.hearts=Math.min(3,P.hearts+1);snd('coin');
  for(let i=0;i<6;i++)L.parts.push({x:p.x,y:GY-14,vx:(Math.random()-.5)*.8,vy:-.6-Math.random()*.6,a:40,col:'#ff5fa2',gr:0});float(p.x-14,GY-26,'KNUFFEL!','#ff5fa2');say(null,null,T('plush.'+p.k),2800)}}
function win(){won=true;P.vx=0;P.aim=false;P.atk=0;snd('present');ovWin.hidden=false;showDlg(null);
  const t=document.getElementById('winT'),p=document.getElementById('winP'),nx=document.getElementById('bNext');
  t.textContent=T('win'+LVL+'.title');p.textContent=T('win'+LVL+'.text').replace('{n}',LVL===2?L.gifts.filter(g=>g.got).length:'');
  nx.hidden=LVL===3;if(LVL<3)nx.textContent='Naar level '+(LVL+1)+' (N)'}
function bossTaunts(){if(!L.arena||bossFree()||won)return;L.tauntT=(L.tauntT||0)+1;if(L.tauntT<520)return;if(msg&&P.t<msg.until)return;
  let who=null,ok=false;if(LVL===1){who='omi';ok=L.omi.phase==='throw'}else if(LVL===2){who='vake';ok=L.vake.phase==='caps'}else{who='grem';ok=L.grem.phase==='targets'||L.grem.phase==='jar'}
  if(ok){L.tauntT=0;say(who,'spell',T(who+'.taunt'),2200)}}
