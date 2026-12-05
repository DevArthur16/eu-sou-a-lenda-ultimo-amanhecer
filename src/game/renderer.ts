import { drawGround,drawBuilding,drawTree,drawCar,drawHuman,drawDog,drawLoot,drawLamp,drawVignette } from '../art/painter';
import { WORLD,BUILDINGS,ROADS,TREES,CARS,HOME,DOOR,DOG,RUTH,LOOT,atHome,distance,clamp,random,type Point } from './world';
import { isNight,nightAmount,nearestInteraction,objectivePoint,type GameState } from './model';

export const VIEW={w:1280,h:720};
export class WorldRenderer {
  camera={x:605,y:900};reduceMotion=false;
  private ground=document.createElement('canvas');
  private light=document.createElement('canvas');
  private treeImages=new Map<number,HTMLCanvasElement>();
  constructor(){
    this.ground.width=WORLD.w;this.ground.height=WORLD.h;this.light.width=VIEW.w;this.light.height=VIEW.h;
    const c=this.ground.getContext('2d')!;drawGround(c,WORLD.w,WORLD.h,1976);
    for(const r of ROADS){
      c.fillStyle='#787d72';c.fillRect(r.x-17,r.y-17,r.w+34,r.h+34);
      c.fillStyle='#444e4d';c.fillRect(r.x-5,r.y-5,r.w+10,r.h+10);
      c.fillStyle='#353f40';c.fillRect(r.x,r.y,r.w,r.h);
      c.strokeStyle='rgba(185,179,143,.35)';c.lineWidth=3;c.setLineDash([30,36]);c.beginPath();
      if(r.w>r.h){c.moveTo(r.x,r.y+r.h/2);c.lineTo(r.x+r.w,r.y+r.h/2);}else{c.moveTo(r.x+r.w/2,r.y);c.lineTo(r.x+r.w/2,r.y+r.h);}c.stroke();c.setLineDash([]);
      c.strokeStyle='rgba(210,215,190,.04)';c.lineWidth=1;for(let j=0;j<r.w;j+=46){c.beginPath();c.moveTo(r.x+j,r.y-16);c.lineTo(r.x+j,r.y-5);c.stroke();}
    }
    const rng=random(83);
    for(let i=0;i<600;i++){
      const x=rng()*WORLD.w,y=rng()*WORLD.h;
      if(!ROADS.some(r=>x>r.x&&x<r.x+r.w&&y>r.y&&y<r.y+r.h))continue;
      c.strokeStyle='rgba(14,24,25,.3)';c.lineWidth=rng()*2+.4;c.beginPath();c.moveTo(x,y);c.lineTo(x+10+rng()*18,y+rng()*15);c.lineTo(x+18+rng()*27,y-12+rng()*22);c.stroke();
      if(i%7===0){c.fillStyle='rgba(191,181,143,.3)';c.save();c.translate(x,y);c.rotate(rng()*3);c.fillRect(0,0,7,10);c.restore();}
    }
    // Concrete walks and overgrown yards ground the buildings in the neighborhood.
    for(const b of BUILDINGS){
      c.fillStyle='#777e6a';c.fillRect(b.x-14,b.y-12,b.w+28,b.h+26);
      c.fillStyle='#929280';c.fillRect(b.x+b.w/2-19,b.y+b.h,38,Math.max(28,(b.y<950?980:b.y<1600?1650:2048)-(b.y+b.h)));
      c.strokeStyle='#555f4e';c.lineWidth=5;c.strokeRect(b.x-33,b.y-28,b.w+66,b.h+54);
      c.fillStyle='#666f55';for(let n=0;n<12;n++){const x=b.x-25+rng()*(b.w+50),y=b.y-25+rng()*20;c.fillRect(x,y,8+rng()*12,4+rng()*6);}
    }
    c.save();c.translate(1230,1210);c.rotate(-Math.PI/2);c.font='600 19px monospace';c.fillStyle='rgba(198,204,183,.16)';c.textAlign='center';c.fillText('CIMARRON STREET',0,0);c.restore();
    c.font='600 14px monospace';c.fillStyle='rgba(197,197,166,.25)';c.fillText('LOS ANGELES · 1976',80,1130);
    // Original crosswalks.
    c.fillStyle='rgba(202,202,171,.23)';for(let i=0;i<7;i++){c.fillRect(1135,985+i*27,23,13);c.fillRect(1345,985+i*27,23,13);}
    // Static architecture is painted once; only the home roof changes on entry.
    for(const b of BUILDINGS)if(b.id!=='home')drawBuilding(c,b,0,1);
    for(const car of CARS)drawCar(c,car.x,car.y,car.a,car.c);
    for(const tree of TREES){const sprite=document.createElement('canvas');sprite.width=240;sprite.height=240;drawTree(sprite.getContext('2d')!,120,120,tree.scale,tree.seed);this.treeImages.set(tree.seed,sprite);}
  }
  screenToWorld(x:number,y:number):Point{return{x:x+this.camera.x-VIEW.w/2,y:y+this.camera.y-VIEW.h/2};}
  update(s:GameState,dt:number){
    const tx=clamp(s.player.x+Math.cos(s.player.angle)*45,VIEW.w/2,WORLD.w-VIEW.w/2),ty=clamp(s.player.y+Math.sin(s.player.angle)*30,VIEW.h/2,WORLD.h-VIEW.h/2);
    const t=this.reduceMotion?1:1-Math.exp(-dt*5);this.camera.x+=(tx-this.camera.x)*t;this.camera.y+=(ty-this.camera.y)*t;
  }
  reset(s:GameState){this.camera.x=clamp(s.player.x,VIEW.w/2,WORLD.w-VIEW.w/2);this.camera.y=clamp(s.player.y-35,VIEW.h/2,WORLD.h-VIEW.h/2);}
  draw(c:CanvasRenderingContext2D,s:GameState){
    const w=VIEW.w,h=VIEW.h,time=s.elapsed,night=nightAmount(s);
    c.clearRect(0,0,w,h);c.save();
    const shake=this.reduceMotion?0:s.shake;
    c.translate(w/2-this.camera.x+Math.sin(time*73)*shake,h/2-this.camera.y+Math.cos(time*81)*shake*.6);
    const left=this.camera.x-w/2,top=this.camera.y-h/2;
    c.drawImage(this.ground,Math.max(0,left),Math.max(0,top),w,h,Math.max(0,left),Math.max(0,top),w,h);
    // Home garden, water tank, generator and original defensive details.
    c.fillStyle='#3d4b37';c.fillRect(HOME.x-70,HOME.y+25,40,160);
    for(let i=0;i<8;i++){c.fillStyle=i%2?'#71805b':'#586a4e';c.fillRect(HOME.x-64,HOME.y+35+i*18,28,9);}
    c.fillStyle='#818a82';c.beginPath();c.ellipse(804,702,23,32,0,0,Math.PI*2);c.fill();c.strokeStyle='#acb0a0';c.lineWidth=3;c.stroke();
    c.fillStyle='#6d745f';c.fillRect(789,818,36,30);c.fillStyle=s.generator>0?'#edc879':'#38403b';c.fillRect(798,826,7,4);
    for(const b of BUILDINGS){if(b.id!=='home'||b.x>left+w+100||b.x+b.w<left-100||b.y>top+h+100||b.y+b.h<top-100)continue;
      if(b.id==='home'&&atHome(s.player)){this.homeInterior(c,s);drawBuilding(c,b,time,.10);}else drawBuilding(c,b,time,1);
    }
    c.save();c.translate(DOOR.x,DOOR.y-10);c.fillStyle='#8e7754';
    const boards=Math.ceil(s.barricade/36);for(let i=0;i<boards;i++){c.save();c.translate(-30,-18+i*7);c.rotate(i%2?.13:-.1);c.fillRect(0,0,60,5);c.fillStyle='#34392e';c.fillRect(4,1,2,2);c.fillRect(54,1,2,2);c.fillStyle='#8e7754';c.restore();}c.restore();
    if(s.garlic>0){c.strokeStyle='#acb991';c.lineWidth=2;c.beginPath();c.arc(DOOR.x,DOOR.y-14,37,0,Math.PI);c.stroke();for(let a=0;a<7;a++){const t=a/6*Math.PI;c.fillStyle='#c5c5a7';c.beginPath();c.ellipse(DOOR.x+Math.cos(t)*37,DOOR.y-10+Math.sin(t)*14,4,6,0,0,7);c.fill();}}
    for(const l of [...LOOT,...s.dropped])if(!s.lootTaken.includes(l.id)&&distance(l,this.camera)<850){
      drawLoot(c,l.x,l.y,l.kind,time);
      if(distance(l,s.player)<185){c.fillStyle='#dbc391';c.font='10px system-ui';c.textAlign='center';c.fillText(l.kind==='book'?'MANUAL':l.kind==='sample'?'AMOSTRAS':l.kind==='wood'?'MADEIRA':l.kind==='food'?'ALIMENTOS':l.kind==='fuel'?'COMBUSTÍVEL':l.kind==='garlic'?'ALHO':l.kind==='ammo'?'MUNIÇÃO':'REMÉDIOS',l.x,l.y+29);}
    }
    if(distance(DOG,this.camera)<900){drawDog(c,DOG.x+Math.sin(time*.3)*4,DOG.y,Math.atan2(s.player.y-DOG.y,s.player.x-DOG.x),time,false);
      if(s.dogTrust>0){c.fillStyle='#d7bc82';c.font='12px serif';c.textAlign='center';c.fillText('♡'.repeat(s.dogTrust),DOG.x,DOG.y-23);}}
    if(s.day>=3&&!s.ruthMet){drawHuman(c,RUTH.x,RUTH.y,Math.atan2(s.player.y-RUTH.y,s.player.x-RUTH.x),'ruth',time,false);
      this.marker(c,RUTH,'?',time,'#dfbf7d');}
    const figures=[...s.enemies.map(e=>({y:e.y,draw:()=>{
      if(distance(e,this.camera)>900)return;
      drawHuman(c,e.x,e.y,e.angle,e.kind,time,!e.sleeping&&e.stun<=0,e.hit>0);
      if(e.sleeping){c.fillStyle='#9eae9c';c.font='11px monospace';c.textAlign='center';c.fillText('z',e.x+14,e.y-20);}
      if(e.health<65&&!e.sleeping){c.fillStyle='#232d29';c.fillRect(e.x-15,e.y-31,30,3);c.fillStyle='#ba7560';c.fillRect(e.x-15,e.y-31,30*e.health/90,3);}
    }})),{y:s.player.y,draw:()=>{
      const p=s.player;c.save();if(p.invulnerable>.3&&Math.floor(time*12)%2)c.globalAlpha=.65;
      c.strokeStyle='rgba(226,199,142,.25)';c.lineWidth=1;c.beginPath();c.ellipse(p.x,p.y+7,24,17,0,0,7);c.stroke();
      drawHuman(c,p.x,p.y,p.angle,'player',time,p.moving,s.flash>0);
      c.save();c.translate(p.x,p.y);c.rotate(p.angle);c.fillStyle=p.weapon==='stake'?'#c8ac7c':'#a0aaa2';c.fillRect(10,8,p.weapon==='stake'?24:19,p.weapon==='stake'?4:6);c.restore();c.restore();
    }}].sort((a,b)=>a.y-b.y);for(const f of figures)f.draw();
    for(const b of s.bullets){c.strokeStyle='#fbe3a1';c.lineWidth=2;c.beginPath();c.moveTo(b.x-b.vx*.018,b.y-b.vy*.018);c.lineTo(b.x,b.y);c.stroke();}
    if(s.attackArc>0){const p=s.player;c.save();c.translate(p.x,p.y);c.rotate(p.angle);c.strokeStyle=`rgba(247,219,165,${s.attackArc*.75})`;c.lineWidth=3;c.beginPath();c.arc(0,0,69,-.9,.9);c.stroke();c.restore();}
    for(const t of TREES)if(distance(t,this.camera)<850){c.save();if(distance(t,s.player)<60)c.globalAlpha=.35;c.drawImage(this.treeImages.get(t.seed)!,t.x-120,t.y-120);c.restore();}
    for(const x of [370,1430,2040])drawLamp(c,x,1200,time);
    for(const v of s.particles){c.fillStyle=v.color;c.globalAlpha=clamp(v.life/v.max,0,1);c.fillRect(v.x,v.y,v.size,v.size);}c.globalAlpha=1;
    this.worldLabels(c,s);
    const interaction=nearestInteraction(s);
    if(interaction){this.marker(c,interaction.point,'E',time,'#ecd3a2');if(s.search){c.strokeStyle='#e8c07b';c.lineWidth=3;c.beginPath();c.arc(interaction.point.x,interaction.point.y-48,18,-Math.PI/2,-Math.PI/2+s.search.progress*Math.PI*2);c.stroke();}}
    c.restore();
    if(night>0.01)this.lighting(c,s,night);
    if(s.hour>16&&s.hour<19){c.fillStyle=`rgba(187,100,47,${.04+Math.sin((s.hour-16)/3*Math.PI)*.06})`;c.fillRect(0,0,w,h);}
    drawVignette(c,w,h,night);
    // Slow atmospheric dust. Disabled alongside camera shake by reduced motion.
    if(!this.reduceMotion){c.fillStyle='rgba(225,221,178,.16)';for(let i=0;i<32;i++){const x=(i*173+time*(4+i%4))%w,y=(i*91+Math.sin(time*.2+i)*12)%h;c.fillRect(x,y,1.5,1.5);}}
    if(s.flash>0){c.fillStyle=`rgba(145,38,25,${s.flash*.55})`;c.fillRect(0,0,w,h);}
    this.waypoint(c,s);
  }
  private marker(c:CanvasRenderingContext2D,p:Point,text:string,time:number,color:string){
    c.save();c.translate(p.x,p.y-48+(this.reduceMotion?0:Math.sin(time*3)*2));c.fillStyle='#172522';c.strokeStyle=color;c.lineWidth=1;c.beginPath();c.roundRect(-13,-13,26,26,5);c.fill();c.stroke();c.fillStyle=color;c.font='600 13px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText(text,0,0);c.restore();
  }
  private homeInterior(c:CanvasRenderingContext2D,s:GameState){
    c.fillStyle='#766c52';c.fillRect(HOME.x,HOME.y,HOME.w,HOME.h);c.strokeStyle='#625b47';c.lineWidth=2;
    for(let y=HOME.y;y<HOME.y+HOME.h;y+=17){c.beginPath();c.moveTo(HOME.x,y);c.lineTo(HOME.x+HOME.w,y);c.stroke();}
    c.fillStyle='#29413c';c.fillRect(550,722,120,108);c.strokeStyle='#8e8d65';c.strokeRect(557,729,106,94);
    c.fillStyle='#997a50';c.fillRect(474,660,88,42);c.fillStyle='#c2b494';c.fillRect(480,668,25,19);c.fillStyle='#3a4b47';c.fillRect(522,667,24,18);
    c.fillStyle='#787a68';c.fillRect(680,660,55,95);c.fillStyle='#c4bba0';c.fillRect(685,667,45,22);c.fillStyle='#505b4e';c.fillRect(684,699,47,47);
    c.fillStyle='#614b38';c.fillRect(478,816,52,35);c.fillStyle='#aa8b58';c.fillRect(485,810,38,34);
    c.fillStyle='#c4ba93';c.font='10px monospace';c.textAlign='center';c.fillText('BANCADA',515,722);c.fillText('REPOUSO',708,774);
    if(s.generator>0){const g=c.createRadialGradient(590,765,4,590,765,180);g.addColorStop(0,'rgba(238,191,102,.10)');g.addColorStop(1,'rgba(238,191,102,0)');c.fillStyle=g;c.fillRect(HOME.x,HOME.y,HOME.w,HOME.h);}
  }
  private worldLabels(c:CanvasRenderingContext2D,s:GameState){
    c.textAlign='center';
    for(const b of BUILDINGS){if(!['shelter','library','clinic','store','lab','garage'].includes(b.kind)||distance({x:b.x+b.w/2,y:b.y+b.h},this.camera)>850)continue;
      const x=b.x+b.w/2,y=b.y-40;
      c.font='600 10px system-ui';c.fillStyle=b.id==='home'?'#e1c58e':'#bdc8b8';c.shadowColor='#12201e';c.shadowBlur=5;c.fillText(b.name,x,y);c.shadowBlur=0;
      if(b.id==='home'){c.fillStyle='#1f2c27';c.fillRect(x-45,y+8,90,4);c.fillStyle=s.barricade<40?'#ce8062':'#bdc28e';c.fillRect(x-45,y+8,90*s.barricade/180,4);}
    }
  }
  private lighting(c:CanvasRenderingContext2D,s:GameState,n:number){
    const lc=this.light.getContext('2d')!,w=VIEW.w,h=VIEW.h;
    lc.clearRect(0,0,w,h);lc.globalCompositeOperation='source-over';lc.fillStyle=`rgba(6,15,24,${n*.76})`;lc.fillRect(0,0,w,h);
    const light=(p:Point,r:number,strength:number)=>{
      const x=p.x-this.camera.x+w/2,y=p.y-this.camera.y+h/2,g=lc.createRadialGradient(x,y,10,x,y,r);g.addColorStop(0,`rgba(0,0,0,${strength})`);g.addColorStop(.3,`rgba(0,0,0,${strength*.8})`);g.addColorStop(1,'rgba(0,0,0,0)');lc.globalCompositeOperation='destination-out';lc.fillStyle=g;lc.fillRect(x-r,y-r,r*2,r*2);
    };
    light(s.player,160,.78);
    const ahead={x:s.player.x+Math.cos(s.player.angle)*125,y:s.player.y+Math.sin(s.player.angle)*125};light(ahead,150,.68);
    if(s.generator>0)light({x:605,y:785},250,.85);
    lc.globalCompositeOperation='source-over';c.drawImage(this.light,0,0);
    if(s.generator>0){const x=605-this.camera.x+w/2,y=785-this.camera.y+h/2,g=c.createRadialGradient(x,y,0,x,y,180);g.addColorStop(0,'rgba(243,186,92,.09)');g.addColorStop(1,'rgba(243,186,92,0)');c.fillStyle=g;c.fillRect(x-180,y-180,360,360);}
  }
  private waypoint(c:CanvasRenderingContext2D,s:GameState){
    const p=objectivePoint(s),x=p.x-this.camera.x+VIEW.w/2,y=p.y-this.camera.y+VIEW.h/2;
    if(x>70&&x<VIEW.w-70&&y>145&&y<VIEW.h-135)return;
    const sx=clamp(x,46,VIEW.w-46),sy=clamp(y,160,VIEW.h-145),a=Math.atan2(y-VIEW.h/2,x-VIEW.w/2);
    c.save();c.translate(sx,sy);c.fillStyle='#e1bf7b';c.rotate(a);c.beginPath();c.moveTo(11,0);c.lineTo(-6,-7);c.lineTo(-3,0);c.lineTo(-6,7);c.closePath();c.fill();c.restore();
    c.font='11px system-ui';c.textAlign='center';c.fillStyle='#e4d0a7';c.fillText(`${Math.round(distance(s.player,p)/10)} m`,sx,sy+23);
  }
  drawMap(c:CanvasRenderingContext2D,s:GameState,width:number,height:number,full=false){
    const scale=Math.min(width/WORLD.w,height/WORLD.h);c.clearRect(0,0,width,height);c.save();c.scale(scale,scale);
    c.fillStyle='#23352f';c.fillRect(0,0,WORLD.w,WORLD.h);c.fillStyle='#4b5a51';for(const r of ROADS)c.fillRect(r.x,r.y,r.w,r.h);
    for(const b of BUILDINGS){c.fillStyle=b.id==='home'?'#d1b77e':s.visited.includes(b.id)?'#8b9982':'#667568';c.fillRect(b.x,b.y,b.w,b.h);
      if(full&&['shelter','library','clinic','store','lab','garage'].includes(b.kind)){c.fillStyle='#e0dfc8';c.font=`${Math.round(12/scale)}px system-ui`;c.textAlign='center';c.fillText(b.name,b.x+b.w/2,b.y-22);}}
    if(full){for(const l of LOOT){if(s.lootTaken.includes(l.id))continue;c.fillStyle=l.kind==='sample'?'#9ec2b5':l.kind==='book'?'#e9c576':'#a8a88a';c.beginPath();c.arc(l.x,l.y,9,0,7);c.fill();}}
    const o=objectivePoint(s);c.strokeStyle='#eccb82';c.lineWidth=2/scale;c.beginPath();c.arc(o.x,o.y,28,0,7);c.stroke();
    if(s.day>=3){c.fillStyle='#e7c4a7';c.beginPath();c.arc(RUTH.x,RUTH.y,15,0,7);c.fill();}
    if(isNight(s)){for(const e of s.enemies)if(distance(e,s.player)<450){c.fillStyle='#ba7f68';c.beginPath();c.arc(e.x,e.y,9,0,7);c.fill();}}
    c.save();c.translate(s.player.x,s.player.y);c.rotate(s.player.angle);c.fillStyle='#f8e1ae';c.beginPath();c.moveTo(25,0);c.lineTo(-15,-15);c.lineTo(-9,0);c.lineTo(-15,15);c.closePath();c.fill();c.restore();c.restore();
  }
}
