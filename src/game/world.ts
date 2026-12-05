/** Mapa original. Todas as coordenadas são em unidades de mundo. */
export interface Point { x: number; y: number }
export interface Rect extends Point { w: number; h: number }
export interface Building extends Rect { id: string; kind: string; name: string; variant: number }
export type Resource = 'wood' | 'food' | 'medicine' | 'fuel' | 'garlic' | 'sample' | 'ammo';
export interface Loot extends Point { id: string; kind: Resource | 'book'; amount: number; label: string }
export const WORLD = { w: 2560, h: 2048 };
export const HOME: Building = { id:'home', x:440, y:630, w:330, h:260, kind:'shelter', name:'CASA DE NEVILLE', variant:0 };
export const DOOR = { x: 605, y: 906 };
export const WORKBENCH = { x: 504, y: 708 };
export const DOG = { x: 815, y: 1395 };
export const RUTH = { x: 1050, y: 900 };
export const BUILDINGS: Building[] = [
  HOME,
  {id:'h1',x:90,y:160,w:265,h:225,kind:'house',name:'CASA VAZIA',variant:1},
  {id:'h2',x:470,y:150,w:280,h:230,kind:'house',name:'CASA DE CORTMAN',variant:2},
  {id:'h3',x:850,y:210,w:220,h:210,kind:'house',name:'RESIDÊNCIA',variant:3},
  {id:'library',x:1460,y:175,w:400,h:290,kind:'library',name:'BIBLIOTECA',variant:0},
  {id:'clinic',x:2030,y:210,w:340,h:255,kind:'clinic',name:'CLÍNICA',variant:1},
  {id:'h4',x:100,y:650,w:250,h:225,kind:'house',name:'RESIDÊNCIA',variant:2},
  {id:'h5',x:850,y:660,w:230,h:215,kind:'house',name:'RESIDÊNCIA',variant:3},
  {id:'store',x:1475,y:690,w:350,h:200,kind:'store',name:'MERCADO',variant:1},
  {id:'gas',x:2060,y:700,w:300,h:190,kind:'garage',name:'POSTO DE COMBUSTÍVEL',variant:0},
  {id:'h6',x:120,y:1330,w:270,h:240,kind:'house',name:'RESIDÊNCIA',variant:0},
  {id:'garden',x:500,y:1390,w:240,h:180,kind:'house',name:'ESTUFA',variant:1},
  {id:'garage',x:900,y:1310,w:180,h:260,kind:'garage',name:'OFICINA',variant:2},
  {id:'lab',x:1480,y:1320,w:360,h:265,kind:'lab',name:'LABORATÓRIO',variant:1},
  {id:'h7',x:2060,y:1350,w:280,h:235,kind:'house',name:'RESIDÊNCIA',variant:2},
  {id:'h8',x:160,y:1800,w:310,h:180,kind:'house',name:'RESIDÊNCIA',variant:3},
  {id:'h9',x:660,y:1780,w:310,h:200,kind:'house',name:'RESIDÊNCIA',variant:2},
  {id:'h10',x:1500,y:1810,w:290,h:175,kind:'house',name:'RESIDÊNCIA',variant:0},
  {id:'h11',x:2050,y:1790,w:300,h:190,kind:'house',name:'RESIDÊNCIA',variant:1},
];
export const ROADS: Rect[] = [
  {x:0,y:980,w:2560,h:190}, {x:1150,y:0,w:190,h:2048},
  {x:0,y:495,w:2560,h:100},{x:0,y:1650,w:2560,h:100}
];
export const LOOT: Loot[] = [
  {id:'wood-home',x:795,y:930,kind:'wood',amount:5,label:'Tábuas na calçada'},
  {id:'food-home',x:382,y:940,kind:'food',amount:2,label:'Despensa abandonada'},
  {id:'fuel-home',x:918,y:920,kind:'fuel',amount:2,label:'Galão de gasolina'},
  {id:'garlic-home',x:410,y:600,kind:'garlic',amount:3,label:'Canteiro de alho'},
  {id:'wood-h1',x:230,y:425,kind:'wood',amount:5,label:'Madeira aproveitável'},
  {id:'ammo-h2',x:610,y:425,kind:'ammo',amount:9,label:'Caixa de munição'},
  {id:'medicine-h3',x:970,y:460,kind:'medicine',amount:2,label:'Primeiros socorros'},
  {id:'book-library',x:1660,y:500,kind:'book',amount:1,label:'Manual de bacteriologia'},
  {id:'sample-library',x:1900,y:425,kind:'sample',amount:2,label:'Lâminas catalogadas'},
  {id:'sample-clinic',x:2200,y:505,kind:'sample',amount:3,label:'Amostras da clínica'},
  {id:'med-clinic',x:2410,y:470,kind:'medicine',amount:3,label:'Armário de remédios'},
  {id:'food-market',x:1650,y:938,kind:'food',amount:5,label:'Mantimentos do mercado'},
  {id:'food-market2',x:1880,y:850,kind:'food',amount:3,label:'Alimentos enlatados'},
  {id:'fuel-gas',x:2200,y:935,kind:'fuel',amount:5,label:'Reserva do posto'},
  {id:'ammo-gas',x:2410,y:850,kind:'ammo',amount:12,label:'Munição esquecida'},
  {id:'wood-south',x:250,y:1610,kind:'wood',amount:6,label:'Tábuas do quintal'},
  {id:'garlic-garden',x:620,y:1610,kind:'garlic',amount:5,label:'Colheita de alho'},
  {id:'food-dog',x:810,y:1530,kind:'food',amount:2,label:'Latas de carne'},
  {id:'wood-garage',x:990,y:1610,kind:'wood',amount:7,label:'Madeira da oficina'},
  {id:'sample-lab',x:1670,y:1620,kind:'sample',amount:3,label:'Culturas do laboratório'},
  {id:'fuel-lab',x:1890,y:1540,kind:'fuel',amount:3,label:'Combustível técnico'},
  {id:'sample-h7',x:2200,y:1620,kind:'sample',amount:2,label:'Amostra preservada'},
  {id:'food-h8',x:520,y:1845,kind:'food',amount:3,label:'Despensa dos fundos'},
  {id:'medicine-h9',x:1010,y:1850,kind:'medicine',amount:2,label:'Maleta médica'},
  {id:'wood-h10',x:1820,y:1850,kind:'wood',amount:6,label:'Cerca desmontada'},
  {id:'ammo-h11',x:2400,y:1830,kind:'ammo',amount:14,label:'Estojo de cartuchos'},
];
export const CARS = [
  {x:890,y:1100,a:.12,c:'#7b806d'}, {x:1450,y:1020,a:3.22,c:'#9a8066'},
  {x:1230,y:710,a:1.7,c:'#767b7b'}, {x:1265,y:1440,a:1.5,c:'#856b57'},
  {x:2200,y:1115,a:3.4,c:'#6a7d77'}, {x:430,y:1048,a:3.1,c:'#7b5147'},
  {x:1040,y:530,a:.1,c:'#676f76'}, {x:1800,y:1720,a:3.1,c:'#8d8a73'},
  {x:300,y:1680,a:.23,c:'#778073'}, {x:2230,y:550,a:3.15,c:'#7f7468'}
];
export const WALLS: Rect[] = BUILDINGS.flatMap(b => b.id === 'home' ? [
  {x:b.x,y:b.y,w:b.w,h:18}, {x:b.x,y:b.y,w:18,h:b.h},
  {x:b.x+b.w-18,y:b.y,w:18,h:b.h}, {x:b.x,y:b.y+b.h-18,w:132,h:18},
  {x:b.x+198,y:b.y+b.h-18,w:b.w-198,h:18}
] : [{x:b.x+4,y:b.y+4,w:b.w-8,h:b.h-8}]);
export const CAR_BOXES: Rect[] = CARS.map(c => ({x:c.x-(Math.abs(Math.cos(c.a))>.7?44:22),y:c.y-(Math.abs(Math.cos(c.a))>.7?22:44),w:Math.abs(Math.cos(c.a))>.7?88:44,h:Math.abs(Math.cos(c.a))>.7?44:88}));
export const OBSTACLES = [...WALLS,...CAR_BOXES];
export const distance = (a:Point,b:Point) => Math.hypot(a.x-b.x,a.y-b.y);
export const clamp = (n:number,min:number,max:number) => Math.max(min,Math.min(max,n));
export function inside(p:Point,r:Rect,pad=0):boolean {return p.x>r.x-pad&&p.x<r.x+r.w+pad&&p.y>r.y-pad&&p.y<r.y+r.h+pad;}
export function atHome(p:Point):boolean {return inside(p,HOME,-18);}
export function nearHome(p:Point):boolean {return distance(p,DOOR)<260||atHome(p);}
export function blocked(x:number,y:number,radius=15):boolean {
  if(x<radius+20||y<radius+20||x>WORLD.w-radius-20||y>WORLD.h-radius-20)return true;
  return OBSTACLES.some(r=>x+radius>r.x&&x-radius<r.x+r.w&&y+radius>r.y&&y-radius<r.y+r.h);
}
export function move(p:Point,dx:number,dy:number,radius=15):void {
  // Substeps stop a long frame from tunnelling through a wall.
  const steps=Math.max(1,Math.ceil(Math.hypot(dx,dy)/8));
  for(let i=0;i<steps;i++) {if(!blocked(p.x+dx/steps,p.y,radius))p.x+=dx/steps;if(!blocked(p.x,p.y+dy/steps,radius))p.y+=dy/steps;}
}
export function lineClear(a:Point,b:Point):boolean {
  const n=Math.ceil(distance(a,b)/18);for(let i=1;i<n;i++){if(blocked(a.x+(b.x-a.x)*i/n,a.y+(b.y-a.y)*i/n,3))return false;}return true;
}
const CELL=40,COLS=Math.ceil(WORLD.w/CELL),ROWS=Math.ceil(WORLD.h/CELL);
const nav = new Uint8Array(COLS*ROWS);
for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++)nav[y*COLS+x]=blocked(x*CELL+CELL/2,y*CELL+CELL/2,16)?1:0;
/** A* sobre grid fixo. Rotas são recalculadas em intervalos pelo modelo. */
export function findPath(from:Point,to:Point):Point[] {
  const sx=clamp(Math.floor(from.x/CELL),0,COLS-1),sy=clamp(Math.floor(from.y/CELL),0,ROWS-1);
  const gx=clamp(Math.floor(to.x/CELL),0,COLS-1),gy=clamp(Math.floor(to.y/CELL),0,ROWS-1);
  const start=sy*COLS+sx, goal=gy*COLS+gx;
  const open=[start],cost=new Map<number,number>([[start,0]]),parent=new Map<number,number>(),closed=new Set<number>();
  const heuristic=(i:number)=>Math.abs(i%COLS-gx)+Math.abs(Math.floor(i/COLS)-gy);
  let nearest=start;
  for(let count=0;open.length&&count<2400;count++){
    open.sort((a,b)=>(cost.get(a)!+heuristic(a))-(cost.get(b)!+heuristic(b)));
    const current=open.shift()!;if(closed.has(current))continue;closed.add(current);
    if(heuristic(current)<heuristic(nearest))nearest=current;
    if(current===goal){nearest=goal;break;}
    const cx=current%COLS,cy=Math.floor(current/COLS);
    for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
      const nx=cx+dx,ny=cy+dy,ni=ny*COLS+nx;
      if(nx<0||ny<0||nx>=COLS||ny>=ROWS||(nav[ni]&&ni!==goal)||closed.has(ni))continue;
      const g=cost.get(current)!+1;
      if(g<(cost.get(ni)??Infinity)){cost.set(ni,g);parent.set(ni,current);open.push(ni);}
    }
  }
  const path:Point[]=[];let k=nearest;
  while(k!==start&&parent.has(k)){path.unshift({x:(k%COLS)*CELL+CELL/2,y:Math.floor(k/COLS)*CELL+CELL/2});k=parent.get(k)!;}
  return path;
}
export function random(seed:number):()=>number {let n=seed>>>0;return()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296;};}
export const TREES:(Point & {scale:number;seed:number})[]=[];
const treeRandom=random(19061976);
for(let i=0;i<190;i++){
  const p={x:40+treeRandom()*(WORLD.w-80),y:40+treeRandom()*(WORLD.h-80),scale:.65+treeRandom()*.65,seed:i*97};
  if(!BUILDINGS.some(b=>inside(p,b,30))&&!ROADS.some(b=>inside(p,b,15))&&!LOOT.some(l=>distance(p,l)<65)&&distance(p,DOOR)>100)TREES.push(p);
}
