import { WORLD, HOME, DOOR, DOG, RUTH, LOOT, BUILDINGS, atHome, nearHome, distance, blocked, move, lineClear, findPath, clamp, type Point, type Resource, type Loot } from './world';

export type Difficulty = 'story'|'survival';
export type Ending = 'understanding'|'legend'|'fall';
export interface Player extends Point {health:number;stamina:number;hunger:number;angle:number;weapon:'stake'|'pistol';cooldown:number;invulnerable:number;moving:boolean;dodge:number}
export interface Enemy extends Point {id:number;kind:'vampire'|'feral';health:number;angle:number;stun:number;hit:number;attack:number;path:Point[];repath:number;sleeping:boolean}
export interface Particle extends Point {vx:number;vy:number;life:number;max:number;color:string;size:number}
export interface Bullet extends Point {vx:number;vy:number;life:number}
export interface GameEvent {type:'toast'|'sound'|'chapter'|'workshop'|'ruth'|'save'|'ending'|'diary';text?:string;detail?:string}
export interface GameState {
  version:1; difficulty:Difficulty; seed:number; rng:number; day:number;hour:number;elapsed:number;player:Player;
  inventory:Record<Resource,number>;barricade:number;generator:number;garlic:number;research:number;book:boolean;upgrade:boolean;
  kills:number;shots:number;lootTaken:string[];visited:string[];diary:string[];dogTrust:number;dogFedDay:number;ruthMet:boolean;
  enemies:Enemy[];particles:Particle[];bullets:Bullet[];events:GameEvent[];dropped:Loot[];
  spawnTimer:number;nextId:number;search:{id:string;progress:number}|null;noise:number;flash:number;shake:number;attackArc:number;
  ending:Ending|null;nightCount:number;stats:{supplies:number;damage:number;repairs:number};
}
export interface Input {mx:number;my:number;aim:number;sprint:boolean;attack:boolean;interact:boolean;swap:boolean;heal:boolean;eat:boolean;dodge:boolean}
export const EMPTY_INPUT:Input={mx:0,my:0,aim:0,sprint:false,attack:false,interact:false,swap:false,heal:false,eat:false,dodge:false};
export const RESOURCE_NAMES:Record<Resource,string>={wood:'madeira',food:'alimento',medicine:'medicamento',fuel:'combustível',garlic:'alho',sample:'amostra',ammo:'munição'};
export const SAVE_KEY='ultimo-amanhecer-save-v1';
const rand=(s:GameState)=>{s.rng=(Math.imul(s.rng,1664525)+1013904223)>>>0;return s.rng/4294967296;};
export const isNight=(s:Pick<GameState,'hour'>)=>s.hour>=18||s.hour<6;
export const nightAmount=(s:Pick<GameState,'hour'>)=>s.hour>=18?clamp((s.hour-18)/1.5,.1,1):s.hour<6?clamp((6-s.hour)/1.5,0,1):s.hour>16?((s.hour-16)/2)*.16:0;
export const clockText=(hour:number)=>`${String(Math.floor(hour)%24).padStart(2,'0')}:${String(Math.floor((hour%1)*60)).padStart(2,'0')}`;
export const emit=(s:GameState,type:GameEvent['type'],text?:string,detail?:string)=>s.events.push({type,text,detail});
export function addDiary(s:GameState,id:string):void {if(!s.diary.includes(id)){s.diary.push(id);emit(s,'diary',id);}}

export function createGame(difficulty:Difficulty='survival',seed=1976):GameState {
  const s:GameState={version:1,difficulty,seed,rng:seed,day:1,hour:9,elapsed:0,
    player:{x:605,y:947,health:100,stamina:100,hunger:100,angle:0,weapon:'stake',cooldown:0,invulnerable:0,moving:false,dodge:0},
    inventory:{wood:3,food:2,medicine:1,fuel:1,garlic:1,sample:0,ammo:12},
    barricade:100,generator:55,garlic:25,research:0,book:false,upgrade:false,kills:0,shots:0,lootTaken:[],visited:[],diary:['routine'],
    dogTrust:0,dogFedDay:0,ruthMet:false,enemies:[],particles:[],bullets:[],events:[],dropped:[],spawnTimer:12,nextId:1,search:null,noise:0,flash:0,shake:0,attackArc:0,ending:null,nightCount:0,stats:{supplies:0,damage:0,repairs:0}};
  for(const p of [{x:980,y:430},{x:1900,y:600},{x:2400,y:1200},{x:1960,y:1450},{x:440,y:1600},{x:900,y:1750},{x:1400,y:400},{x:2100,y:1710}])spawnEnemy(s,p,true);
  return s;
}
function spawnEnemy(s:GameState,p?:Point,sleeping=false):void {
  if(s.enemies.length>=28)return;
  let spot=p;
  if(!spot){for(let i=0;i<20;i++){const a=rand(s)*Math.PI*2,r=480+rand(s)*180;const v={x:clamp(s.player.x+Math.cos(a)*r,65,WORLD.w-65),y:clamp(s.player.y+Math.sin(a)*r,65,WORLD.h-65)};if(!blocked(v.x,v.y,20)&&!atHome(v)){spot=v;break;}}}
  if(!spot)return;
  const kind=rand(s)<.2+s.day*.04?'feral':'vampire';
  s.enemies.push({...spot,id:s.nextId++,kind,health:kind==='feral'?65:90,angle:0,stun:0,hit:0,attack:0,path:[],repath:rand(s)*2,sleeping});
}
export function nearestInteraction(s:GameState):{kind:'loot'|'home'|'dog'|'ruth';point:Point;label:string;item?:Loot}|null {
  const p=s.player;
  if(s.day>=3&&!s.ruthMet&&distance(p,RUTH)<95)return{kind:'ruth',point:RUTH,label:'Conversar com a desconhecida'};
  if(distance(p,DOG)<90&&s.dogFedDay!==s.day&&s.dogTrust<3)return{kind:'dog',point:DOG,label:'Deixar comida para o cão'};
  const item=[...LOOT,...s.dropped].filter(l=>!s.lootTaken.includes(l.id)).sort((a,b)=>distance(p,a)-distance(p,b))[0];
  if(item&&distance(p,item)<85)return{kind:'loot',point:item,label:item.label,item};
  if(atHome(p)||distance(p,DOOR)<82)return{kind:'home',point:DOOR,label:'Abrigo · reparar, pesquisar e preparar'};
  return null;
}
function particles(s:GameState,p:Point,color:string,n:number,force=65):void {
  for(let i=0;i<n;i++){const a=rand(s)*Math.PI*2,speed=10+rand(s)*force,life=.3+rand(s)*.5;s.particles.push({...p,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,life,max:life,color,size:1.5+rand(s)*2});}
}
function damageEnemy(s:GameState,e:Enemy,damage:number,gun=false):void {
  e.health-=damage;e.hit=.18;e.stun=gun?.65:.32;
  const a=Math.atan2(e.y-s.player.y,e.x-s.player.x);move(e,Math.cos(a)*(gun?28:15),Math.sin(a)*(gun?28:15),16);
  particles(s,e,gun?'#b4aa8b':'#a25242',7);s.shake=Math.max(s.shake,gun?3:2);
  if(e.health<=0){s.kills++;particles(s,e,'#59695c',16,90);emit(s,'sound','kill');
    if(rand(s)<.5)s.dropped.push({id:`drop-${e.id}`,x:e.x,y:e.y,kind:rand(s)<.7?'sample':'ammo',amount:1,label:'Material recuperável'});
  }
}
function damagePlayer(s:GameState,damage:number):void {
  if(s.player.invulnerable>0)return;
  const actual=damage*(s.difficulty==='story'?.5:1);
  s.player.health=Math.max(0,s.player.health-actual);s.player.invulnerable=.85;s.stats.damage+=actual;s.flash=.28;s.shake=8;
  emit(s,'sound','hurt');particles(s,s.player,'#b75d42',10);
  if(s.player.health<=0)finish(s,'fall');
}
export function finish(s:GameState,ending:Ending):void {s.ending=ending;if(ending!=='fall')addDiary(s,'legend');emit(s,'ending',ending);emit(s,'save');}
export function chooseRuth(s:GameState,choice:'listen'|'resist'):void {
  s.ruthMet=true;addDiary(s,'ruth');
  finish(s,choice==='listen'&&s.research>=3?'understanding':'legend');
}
export function useFood(s:GameState):boolean {
  if(s.inventory.food<1){emit(s,'toast','Sem alimentos. Procure o mercado.');return false;}
  if(s.player.hunger>=95){emit(s,'toast','Você ainda está alimentado.');return false;}
  s.inventory.food--;s.player.hunger=clamp(s.player.hunger+45,0,100);s.player.health=clamp(s.player.health+8,0,100);emit(s,'toast','Alimento consumido. Alimentação e saúde recuperadas.');emit(s,'sound','craft');return true;
}
export function useMedicine(s:GameState):boolean {
  if(s.inventory.medicine<1){emit(s,'toast','Sem medicamentos. Procure a clínica.');return false;}
  if(s.player.health>=98){emit(s,'toast','Nenhum ferimento precisa de tratamento.');return false;}
  s.inventory.medicine--;s.player.health=clamp(s.player.health+45,0,100);emit(s,'toast','Ferimentos tratados. +45 de saúde.');emit(s,'sound','craft');return true;
}
export type CraftAction='repair'|'fuel'|'garlic'|'research'|'upgrade'|'rest'|'food'|'medicine';
export function craft(s:GameState,action:CraftAction):boolean {
  if(!nearHome(s.player)){emit(s,'toast','Volte ao abrigo para usar a bancada.');return false;}
  const need=(r:Resource,n:number)=>{if(s.inventory[r]<n){emit(s,'toast',`Você precisa de ${n} ${RESOURCE_NAMES[r]}.`);return false;}return true;};
  if(action==='food')return useFood(s);if(action==='medicine')return useMedicine(s);
  if(action==='repair'){
    if(s.barricade>=179){emit(s,'toast','As barricadas estão inteiras.');return false;}if(!need('wood',3))return false;
    s.inventory.wood-=3;s.barricade=Math.min(180,s.barricade+80);s.stats.repairs++;emit(s,'toast','Barricadas reforçadas. +80 de resistência.');
  }else if(action==='fuel'){
    if(s.generator>=95){emit(s,'toast','O tanque já está cheio.');return false;}if(!need('fuel',1))return false;
    s.inventory.fuel--;s.generator=Math.min(100,s.generator+45);emit(s,'toast','Gerador abastecido. A luz mantém a casa habitável.');
  }else if(action==='garlic'){
    if(s.garlic>=95){emit(s,'toast','As guirlandas ainda estão frescas.');return false;}if(!need('garlic',1))return false;
    s.inventory.garlic--;s.garlic=Math.min(100,s.garlic+55);emit(s,'toast','Alho renovado. O cerco fica menos intenso.');addDiary(s,'garlic');
  }else if(action==='research'){
    if(s.research>=3){emit(s,'toast','Pesquisa concluída. Falta escutar quem vive lá fora.');return false;}
    if(!s.book){emit(s,'toast','Encontre o manual de bacteriologia na biblioteca.');return false;}
    if(!need('sample',2)||!need('fuel',1))return false;
    s.inventory.sample-=2;s.inventory.fuel--;s.research++;
    addDiary(s,['bacillus','weapons','living'][s.research-1]);
    emit(s,'toast',`Pesquisa ${s.research}/3: ${['um agente biológico','o efeito do ar','vivos e reanimados'][s.research-1]}.`);
  }else if(action==='upgrade'){
    if(s.upgrade){emit(s,'toast','A estaca já está reforçada.');return false;}if(!need('wood',4))return false;
    s.inventory.wood-=4;s.upgrade=true;emit(s,'toast','Estaca reforçada. Golpes mais eficazes.');
  }else if(action==='rest'){
    if(isNight(s)||s.hour>=17){emit(s,'toast','A noite está próxima. Não é hora de dormir.');return false;}
    if(!need('food',1))return false;s.inventory.food--;s.player.health=Math.min(100,s.player.health+35);s.player.hunger=Math.min(100,s.player.hunger+30);s.player.stamina=100;
    // Explicit time cost never skips the night boundary.
    s.hour+=1;emit(s,'toast','Uma hora de descanso. +35 de saúde.');
  }
  emit(s,'sound','craft');emit(s,'save');return true;
}
function interact(s:GameState):void {
  const target=nearestInteraction(s);if(!target)return;
  if(target.kind==='home'){emit(s,'workshop');return;}
  if(target.kind==='ruth'){emit(s,'ruth');return;}
  if(target.kind==='dog'){
    if(s.inventory.food<1){emit(s,'toast','O cão está com fome. Você precisa de um alimento.');return;}
    s.inventory.food--;s.dogFedDay=s.day;s.dogTrust++;addDiary(s,'dog');emit(s,'sound','dog');
    emit(s,'toast',s.dogTrust===1?'Ele espera você se afastar. Confiança leva tempo.':s.dogTrust===2?'Hoje, ele aceita chegar um pouco mais perto.':'Por um instante, o mundo parece menos vazio.');return;
  }
  if(target.item)s.search={id:target.item.id,progress:0};
}
function collect(s:GameState,l:Loot):void {
  if(s.lootTaken.includes(l.id))return;
  s.lootTaken.push(l.id);s.stats.supplies+=l.amount;
  if(l.kind==='book'){s.book=true;addDiary(s,'library');addDiary(s,'microscope');emit(s,'toast','Manual encontrado. A pesquisa no abrigo está disponível.');}
  else{s.inventory[l.kind]+=l.amount;emit(s,'toast',`+${l.amount} ${RESOURCE_NAMES[l.kind]} · ${l.label}`);}
  emit(s,'sound','loot');particles(s,l,'#dfbd76',12,55);emit(s,'save');
}
export function objective(s:GameState):{title:string;detail:string} {
  if(isNight(s))return{title:'Sobreviva até o amanhecer',detail:nearHome(s.player)?'Repare as barricadas e conserve seus recursos.':'Volte ao abrigo. As ruas não são mais suas.'};
  if(!s.lootTaken.includes('wood-home'))return{title:'Prepare o primeiro abrigo',detail:'Recolha as tábuas junto à casa. Use E para vasculhar.'};
  if(!s.book)return{title:'Encontre o manual na biblioteca',detail:'A nordeste, além da Rua Cimarron. M abre o mapa.'};
  if(s.research<3)return{title:`Investigue o bacilo · ${s.research}/3`,detail:'Recolha amostras e combustível. Pesquise na bancada do abrigo.'};
  if(s.day<3)return{title:'Aguarde o terceiro amanhecer',detail:'Mantenha o abrigo de pé. Há algo além da sobrevivência.'};
  return{title:'Há alguém sob a luz do sol',detail:'Encontre a mulher a leste da casa. Talvez ela tenha respostas.'};
}
export function objectivePoint(s:GameState):Point {
  if(isNight(s))return DOOR;if(!s.lootTaken.includes('wood-home'))return LOOT[0];
  if(!s.book)return LOOT.find(l=>l.kind==='book')!;
  if(s.research<3){if(s.inventory.sample>=2&&s.inventory.fuel>=1)return DOOR;
    return LOOT.filter(l=>l.kind===(s.inventory.sample<2?'sample':'fuel')&&!s.lootTaken.includes(l.id)).sort((a,b)=>distance(s.player,a)-distance(s.player,b))[0]??DOOR;}
  return s.day>=3?RUTH:DOOR;
}
export function step(s:GameState,input:Input,rawDt:number):void {
  if(s.ending)return;
  const dt=clamp(rawDt,0,.05),p=s.player,wasNight=isNight(s);s.elapsed+=dt;
  p.cooldown=Math.max(0,p.cooldown-dt);p.invulnerable=Math.max(0,p.invulnerable-dt);p.dodge=Math.max(0,p.dodge-dt);
  s.flash=Math.max(0,s.flash-dt);s.shake=Math.max(0,s.shake-dt*20);s.attackArc=Math.max(0,s.attackArc-dt*5);s.noise=Math.max(0,s.noise-dt);
  // Day lasts 4 minutes. Nights are shorter, yet dangerous. Story grants longer days.
  s.hour+=dt*(wasNight?.14:s.difficulty==='story'?.038:.05);
  if(s.hour>=24)s.hour-=24;
  const nowNight=isNight(s);
  if(!wasNight&&nowNight){s.nightCount++;emit(s,'chapter','A NOITE CHEGOU',`Dia ${s.day} · Volte para casa.`);emit(s,'sound','night');addDiary(s,'light');for(let i=0;i<5+s.day;i++)spawnEnemy(s);s.spawnTimer=7;}
  if(wasNight&&!nowNight){s.day++;emit(s,'chapter',`O ${s.day}º AMANHECER`,s.day===3?'Uma mulher caminha sob o sol.':'Você ainda está aqui.');emit(s,'sound','dawn');emit(s,'save');
    p.health=Math.min(100,p.health+12);for(const e of s.enemies)e.sleeping=true;
    if(s.day===3)emit(s,'toast','Uma desconhecida espera a leste da casa. Encontre-a antes da próxima noite.');if(s.day>3)finish(s,'legend');
  }
  if(s.ending)return;
  if(input.swap){p.weapon=p.weapon==='stake'?'pistol':'stake';emit(s,'sound','swap');}
  if(input.heal)useMedicine(s);if(input.eat)useFood(s);
  let mx=input.mx,my=input.my;const length=Math.hypot(mx,my);if(length>1){mx/=length;my/=length;}
  p.moving=Math.hypot(mx,my)>.1;p.angle=input.aim;
  if(input.dodge&&p.stamina>=25&&p.dodge<=0){p.dodge=.22;p.invulnerable=.3;p.stamina-=25;emit(s,'sound','dash');}
  const sprint=input.sprint&&p.stamina>2&&p.moving;
  const speed=(p.dodge>0?440:sprint?225:148)*(p.hunger<15?.8:1);
  move(p,mx*speed*dt,my*speed*dt,14);
  p.stamina=clamp(p.stamina+(sprint?-23:17)*dt,0,100);
  p.hunger=clamp(p.hunger-(sprint?.09:.045)*dt,0,100);
  if(p.hunger<=0)damagePlayer(s,1.5);
  if(input.interact)interact(s);
  if(s.search){const item=[...LOOT,...s.dropped].find(l=>l.id===s.search!.id);if(!item||distance(p,item)>100)s.search=null;else{s.search.progress+=dt/0.7;if(s.search.progress>=1){collect(s,item);s.search=null;}}}
  if(input.attack&&p.cooldown<=0){
    if(p.weapon==='stake'){
      if(p.stamina>=8){p.stamina-=8;p.cooldown=.46;s.attackArc=1;emit(s,'sound','swing');
        for(const e of s.enemies){const d=distance(p,e),angle=Math.atan2(e.y-p.y,e.x-p.x),diff=Math.atan2(Math.sin(angle-p.angle),Math.cos(angle-p.angle));
          if(d<83&&Math.abs(diff)<1.05&&lineClear(p,e))damageEnemy(s,e,s.upgrade?65:48);
        }
      }
    }else if(s.inventory.ammo>0){s.inventory.ammo--;s.shots++;p.cooldown=.36;s.noise=4;s.shake=4;emit(s,'sound','shot');
      s.bullets.push({x:p.x+Math.cos(p.angle)*24,y:p.y+Math.sin(p.angle)*24,vx:Math.cos(p.angle)*930,vy:Math.sin(p.angle)*930,life:.7});
      particles(s,{x:p.x+Math.cos(p.angle)*30,y:p.y+Math.sin(p.angle)*30},'#ffd98a',7,90);
    }else{p.cooldown=.5;emit(s,'sound','empty');emit(s,'toast','Sem munição. Use Q para equipar a estaca.');}
  }
  for(const b of s.bullets){const prev={x:b.x,y:b.y};b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt;if(blocked(b.x,b.y,2)||!lineClear(prev,b)){b.life=0;continue;}
    for(const e of s.enemies){if(e.health<=0)continue;const dx=b.x-prev.x,dy=b.y-prev.y,len=dx*dx+dy*dy,t=clamp(((e.x-prev.x)*dx+(e.y-prev.y)*dy)/(len||1),0,1);
      if(distance(e,{x:prev.x+dx*t,y:prev.y+dy*t})<21){damageEnemy(s,e,23,true);b.life=0;break;}}
  }
  s.bullets=s.bullets.filter(b=>b.life>0);
  if(nowNight){s.spawnTimer-=dt;if(s.spawnTimer<=0){spawnEnemy(s);s.spawnTimer=Math.max(4,10-s.day*1.5);}
    s.generator=Math.max(0,s.generator-dt*.27);s.garlic=Math.max(0,s.garlic-dt*.35);
  }
  for(const e of s.enemies){
    if(e.health<=0)continue;e.hit=Math.max(0,e.hit-dt);e.stun=Math.max(0,e.stun-dt);e.attack=Math.max(0,e.attack-dt);e.repath-=dt;
    const dp=distance(e,p),dh=distance(e,DOOR);
    if(!nowNight&&e.sleeping){if(dp<95||s.noise>0&&dp<500)e.sleeping=false;else continue;}
    if(nowNight)e.sleeping=false;
    if(!nowNight){e.health-=dt*2;if(dp>600){e.sleeping=true;continue;}}
    else if(e.health<90&&e.kind==='vampire')e.health=Math.min(90,e.health+dt*1.6);
    if(e.stun>0)continue;
    const shelterTarget=(atHome(p)||dp>470)&&nowNight;
    const target=shelterTarget?DOOR:p;
    if(shelterTarget&&dh<61&&s.barricade>0){
      const defense=(s.garlic>0?.23:1)*(s.generator>0?.65:1);
      s.barricade=Math.max(0,s.barricade-dt*(1.9+s.day*.3)*defense*(s.difficulty==='story'?.65:1));
      e.angle=Math.atan2(DOOR.y-e.y,DOOR.x-e.x);
      if(s.barricade<=0){emit(s,'chapter','AS TÁBUAS CEDERAM','Repare a entrada ou saia da casa.');emit(s,'sound','break');}
      continue;
    }
    const actualTarget=shelterTarget&&s.barricade<=0?p:target;
    let next=actualTarget;
    if(!lineClear(e,actualTarget)){
      if(e.repath<=0){e.path=findPath(e,actualTarget);e.repath=1.5+rand(s);}
      while(e.path.length&&distance(e,e.path[0])<18)e.path.shift();if(e.path[0])next=e.path[0];
    }else e.path=[];
    let dx=next.x-e.x,dy=next.y-e.y,dd=Math.hypot(dx,dy)||1;
    // Separation avoids an unreadable stack of bodies at doors.
    for(const other of s.enemies){if(e.id===other.id)continue;const d=distance(e,other);if(d>0&&d<29){dx+=(e.x-other.x)/d*20;dy+=(e.y-other.y)/d*20;}}
    dd=Math.hypot(dx,dy)||1;e.angle=Math.atan2(dy,dx);
    const speed=(e.kind==='feral'?89:61)+s.day*3;
    const slowed=dh<175&&s.garlic>0?.64:1;
    move(e,dx/dd*speed*slowed*(nowNight?1:.48)*dt,dy/dd*speed*slowed*(nowNight?1:.48)*dt,16);
    if(dp<36&&e.attack<=0&&lineClear(e,p)){
      // Barricades protect the threshold even if a pursuing creature reaches it.
      if(!(atHome(p)&&!atHome(e)&&s.barricade>0)){damagePlayer(s,e.kind==='feral'?13:10);e.attack=1.15;}
    }
  }
  s.enemies=s.enemies.filter(e=>e.health>0);
  for(const v of s.particles){v.x+=v.vx*dt;v.y+=v.vy*dt;v.vx*=.96;v.vy*=.96;v.life-=dt;}s.particles=s.particles.filter(v=>v.life>0).slice(-220);
  for(const b of BUILDINGS)if(distance(p,{x:b.x+b.w/2,y:b.y+b.h})<120&&!s.visited.includes(b.id))s.visited.push(b.id);
}

/** Schema validation keeps a damaged or older save from breaking the game. */
export function loadSave(raw:string|null):GameState|null {
  if(!raw)return null;
  try{
    const a=JSON.parse(raw) as Partial<GameState>;
    const record=(v:unknown):v is Record<string,unknown>=>v!==null&&typeof v==='object'&&!Array.isArray(v);
    const number=(v:unknown,min=-Infinity,max=Infinity):v is number=>typeof v==='number'&&Number.isFinite(v)&&v>=min&&v<=max;
    const integer=(v:unknown,min=0,max=Number.MAX_SAFE_INTEGER):v is number=>number(v,min,max)&&Number.isSafeInteger(v);
    const strings=(v:unknown):v is string[]=>Array.isArray(v)&&v.every(x=>typeof x==='string'&&x.length>0);
    if(!record(a)||a.version!==1||!record(a.player)||!record(a.inventory)||!record(a.stats))return null;
    if(a.difficulty!=='story'&&a.difficulty!=='survival')return null;
    if(!integer(a.day,1,4)||!number(a.hour,0,24)||a.hour===24||!number(a.elapsed,0)||!integer(a.seed,Number.MIN_SAFE_INTEGER)||!integer(a.rng,0,0xffffffff))return null;
    if(!integer(a.research,0,3)||!number(a.barricade,0,180)||!number(a.generator,0,100)||!number(a.garlic,0,100))return null;
    if(!integer(a.kills)||!integer(a.shots)||!integer(a.nextId,1)||!integer(a.nightCount)||!integer(a.dogTrust,0,3)||!integer(a.dogFedDay,0,4))return null;
    if([a.book,a.upgrade,a.ruthMet].some(v=>typeof v!=='boolean'))return null;
    if(a.ending!==null&&a.ending!=='understanding'&&a.ending!=='legend'&&a.ending!=='fall')return null;
    if(!number(a.spawnTimer,0)||!number(a.noise,0)||!number(a.attackArc,0,1))return null;
    if(!integer(a.stats.supplies)||!integer(a.stats.repairs)||!number(a.stats.damage,0))return null;
    const p=a.player;
    if(!number(p.x,0,WORLD.w)||!number(p.y,0,WORLD.h)||!number(p.health,0,100)||!number(p.stamina,0,100)||!number(p.hunger,0,100))return null;
    if(!number(p.angle)||!number(p.cooldown,0)||!number(p.invulnerable,0)||!number(p.dodge,0)||typeof p.moving!=='boolean'||(p.weapon!=='stake'&&p.weapon!=='pistol'))return null;
    if(Object.keys(RESOURCE_NAMES).some(k=>!integer(a.inventory![k as Resource])))return null;
    if(!strings(a.lootTaken)||!strings(a.diary)||!strings(a.visited)||!Array.isArray(a.enemies)||!Array.isArray(a.dropped))return null;
    // Transient paths/particles are rebuilt, but all actor values used by the next
    // simulation tick must be valid. A partial actor would otherwise spread NaN.
    if(a.enemies.some(e=>!record(e)||!integer(e.id,1)||(e.kind!=='vampire'&&e.kind!=='feral')||
      !number(e.x,0,WORLD.w)||!number(e.y,0,WORLD.h)||!number(e.health,-1000,100)||!number(e.angle)||
      !number(e.stun,0)||!number(e.hit,0)||!number(e.attack,0)||!number(e.repath)||typeof e.sleeping!=='boolean'))return null;
    if(new Set(a.enemies.map(e=>e.id)).size!==a.enemies.length)return null;
    const kinds=[...Object.keys(RESOURCE_NAMES),'book'];
    if(a.dropped.some(l=>!record(l)||typeof l.id!=='string'||!l.id||typeof l.label!=='string'||
      !kinds.includes(l.kind)||!number(l.x,0,WORLD.w)||!number(l.y,0,WORLD.h)||!integer(l.amount,1)))return null;
    const base=createGame(a.difficulty,a.seed);
    const s={...base,...a,player:{...p,invulnerable:1,cooldown:0},events:[],particles:[],bullets:[],search:null,flash:0,shake:0} as GameState;
    s.enemies=s.enemies.filter(e=>e.health>0).map(e=>({...e,path:[],repath:0}));
    return s;
  }catch{return null;}
}
export function serialize(s:GameState):string {return JSON.stringify({...s,events:[],particles:[],bullets:[],search:null,enemies:s.enemies.map(e=>({...e,path:[]}))});}
