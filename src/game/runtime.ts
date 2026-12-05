import * as ex from 'excalibur';
import { createGame,step,EMPTY_INPUT,loadSave,serialize,SAVE_KEY,craft,chooseRuth,isNight,clockText,objective,nearestInteraction,RESOURCE_NAMES,type GameState,type Difficulty,type CraftAction } from './model';
import { nearHome,distance,DOOR,type Resource } from './world';
import { WorldRenderer,VIEW } from './renderer';
import { Soundscape } from './audio';
import { DIARY_ENTRIES,ENDINGS } from './story';
import '../ui/game.css';

const icons:Record<string,string>={
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',
  moon:'<path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z"/>',
  home:'<path d="m3 10 9-7 9 7M5 9v12h14V9M9 21v-8h6v8"/>',
  journal:'<path d="M4 4h12a3 3 0 0 1 3 3v14H7a3 3 0 0 1-3-3V4Zm0 13a3 3 0 0 1 3-3h12M8 7h7m-7 3h5"/>',
  map:'<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2V5Zm6-2v16m6-14v16"/>',
  pause:'<path d="M8 4v16M16 4v16" stroke-width="3"/>',
  sound:'<path d="m11 4-6 5H2v6h3l6 5V4Zm4 4a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
  mute:'<path d="m11 4-6 5H2v6h3l6 5V4Zm5 5 6 6m0-6-6 6"/>',
  full:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>',
  wood:'<path d="m3 16 14-12 5 5L8 21l-5-5Zm3 0L18 6M9 19 21 8M2 7l4-4 7 5"/>',
  food:'<path d="M6 4h12v16H6V4Zm0 3h12M6 17h12"/><ellipse cx="12" cy="12" rx="3" ry="2"/>',
  medicine:'<path d="M5 7h14v14H5V7Zm3 0V3h8v4m-4 4v6m-3-3h6"/>',
  fuel:'<path d="M5 7h13v14H5V7Zm3 0V3h6v4m4 4 3 2v6m-13-8h7"/>',
  garlic:'<path d="M12 3v5C3 4 2 21 12 21S21 5 12 8M12 8c-5 7-3 13 0 13s5-6 0-13Z"/>',
  sample:'<path d="M8 3h8m-6 0v8l-6 9h16l-6-9V3M8 16h8"/><circle cx="12" cy="13" r="1"/>',
  ammo:'<path d="M5 9h5v12H5V9l2.5-6L10 9m4 0h5v12h-5V9l2.5-6L19 9M5 18h5m4 0h5"/>',
  heart:'<path d="M12 21 3 12C-2 4 8-1 12 6c4-7 14-2 9 6l-9 9Z"/>',
  bolt:'<path d="m14 2-9 12h7l-2 8 9-13h-7l2-7Z"/>',
  stake:'<path d="m5 21 6-3L21 3 15 6 5 21Zm3-5 5 3"/>',
  pistol:'<path d="M3 5h18v5H11v3H8L6 21H2l4-11H3V5Zm9 5v5H8"/>',
};
function icon(name:string){return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]??icons.sample}</svg>`;}
const escape=(text:string)=>text.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));

export class GameRuntime {
  state:GameState;renderer:WorldRenderer;audio=new Soundscape();engine!:ex.Engine;paused=true;
  private root:HTMLElement;private onExit:()=>void;private continuing:boolean;
  private held=new Set<string>();private pressed=new Set<string>();private attackHeld=false;private touchMove={x:0,y:0};private touchSprint=false;
  private aim=0;private pointerSeen=false;private modalType='intro';private controller=new AbortController();private uiTime=0;private saveTimer=0;private stepTimer=0;
  private toastTimer:ReturnType<typeof setTimeout>|null=null;private chapterTimer:ReturnType<typeof setTimeout>|null=null;
  private modal!:HTMLElement;private previousFocus:HTMLElement|null=null;private disposed=false;
  constructor(root:HTMLElement,onExit:()=>void,continuing:boolean){
    this.root=root;this.onExit=onExit;this.continuing=continuing;
    let saved=null;try{saved=loadSave(localStorage.getItem(SAVE_KEY));}catch{/* storage may be disabled */}
    this.state=continuing&&saved&&!saved.ending?saved:createGame();this.continuing=continuing&&!!saved&&!saved.ending;
    this.renderer=new WorldRenderer();this.renderer.reset(this.state);
    try{const settings=JSON.parse(localStorage.getItem('ultimo-amanhecer-settings-v1')??'{}');this.audio.volume=typeof settings.volume==='number'?Math.min(1,Math.max(0,settings.volume)):.35;this.audio.muted=!!settings.muted;this.renderer.reduceMotion=typeof settings.reduced==='boolean'?settings.reduced:matchMedia('(prefers-reduced-motion: reduce)').matches;}catch{}
  }
  async start(){
    this.root.innerHTML=`<main class="game-shell" aria-label="Último Amanhecer, jogo de sobrevivência">
      <div class="game-viewport"><canvas id="world-canvas" aria-label="Bairro de Los Angeles visto de cima. Mova Neville com WASD ou setas; E interage." tabindex="0"></canvas></div>
      <div class="game-grain" aria-hidden="true"></div>
      <header class="game-top"><div class="game-wordmark">${icon('home')}<div><span>EU SOU A LENDA</span><strong>ÚLTIMO AMANHECER</strong></div></div>
        <div class="game-time"><span id="phase-icon">${icon('sun')}</span><div><span id="day-text">DIA 01</span><strong id="clock-text">09:00</strong></div><div class="sun-track"><i id="sun-progress"></i></div><small id="sun-label">LUZ DO DIA</small></div>
        <nav class="game-tools" aria-label="Ferramentas do jogo"><button data-action="sound" aria-label="Alternar som" title="Som">${icon('sound')}</button><button data-action="journal" aria-label="Abrir diário (J)" title="Diário · J">${icon('journal')}</button><button data-action="map" aria-label="Abrir mapa (M)" title="Mapa · M">${icon('map')}</button><button data-action="fullscreen" aria-label="Tela cheia" title="Tela cheia">${icon('full')}</button><button data-action="pause" aria-label="Pausar jogo (Esc)" title="Pausar · Esc">${icon('pause')}</button></nav>
      </header>
      <aside class="game-objective"><span class="tiny-label">CADERNO DE SOBREVIVÊNCIA</span><h2 id="objective-title"></h2><p id="objective-detail"></p><div class="research-dots" aria-label="Progresso da pesquisa"><i></i><i></i><i></i><span id="research-text">PESQUISA 0 / 3</span></div></aside>
      <button class="mini-map" data-action="map" aria-label="Abrir mapa completo"><span>CIMARRON STREET</span><canvas id="mini-map" width="180" height="144"></canvas><span class="map-caption">N<span>MAPA <kbd>M</kbd></span></span></button>
      <div id="chapter-banner" class="chapter-banner" aria-live="polite"></div>
      <div id="toast" class="game-toast" role="status"></div>
      <div id="interact-prompt" class="interact-prompt"></div>
      <footer class="game-bottom"><div class="vitals"><div class="vital health">${icon('heart')}<div><span>SAÚDE <b id="health-text">100</b></span><div class="vital-track"><i id="health-bar"></i></div></div></div><div class="vital stamina">${icon('bolt')}<div><span>FÔLEGO <b id="stamina-text">100</b></span><div class="vital-track"><i id="stamina-bar"></i></div></div></div><span class="hunger-line">ALIMENTAÇÃO <b id="hunger-text">100%</b> <kbd>F</kbd></span></div>
        <div class="inventory" aria-label="Inventário">${(['wood','food','medicine','fuel','garlic','sample','ammo'] as Resource[]).map(r=>{const use=r==='food'||r==='medicine';return`<${use?'button':'div'} ${use?`data-action="use-${r}" aria-label="${r==='food'?'Consumir alimento (F)':'Usar medicamento (R)'}"`:''} title="${RESOURCE_NAMES[r]}">${icon(r)}<strong id="inv-${r}">0</strong><span>${RESOURCE_NAMES[r]}</span></${use?'button':'div'}>`;}).join('')}</div>
        <button class="weapon-card" data-action="swap" aria-label="Alternar arma (Q)"><span id="weapon-icon">${icon('stake')}</span><span><small>EQUIPADO</small><strong id="weapon-name">ESTACA</strong><small id="weapon-detail">SILENCIOSA · CORPO A CORPO</small></span><kbd>Q</kbd></button>
      </footer>
      <div class="game-hints"><span><kbd>W A S D</kbd> mover</span><span><kbd>SHIFT</kbd> correr</span><span><kbd>ESPAÇO</kbd> atacar</span><span><kbd>E</kbd> interagir</span><span><kbd>R</kbd> remédio</span><span id="saved-indicator">SALVO NESTE NAVEGADOR</span></div>
      <div class="touch-controls"><div class="touch-stick" aria-label="Arraste para mover Neville"><i></i></div><div class="touch-buttons"><button data-touch="sprint" aria-label="Alternar corrida">${icon('bolt')}</button><button data-touch="interact" aria-label="Interagir">E</button><button data-touch="attack" aria-label="Atacar">${icon('stake')}</button></div></div>
      <div id="game-modal" class="game-modal" hidden></div>
    </main>`;
    this.modal=this.root.querySelector('#game-modal')!;
    this.engine=new ex.Engine({canvasElementId:'world-canvas',width:VIEW.w,height:VIEW.h,displayMode:ex.DisplayMode.Fixed,backgroundColor:ex.Color.fromHex('#17231e'),suppressPlayButton:true,suppressConsoleBootMessage:true,antialiasing:true,pixelRatio:1,maxFps:60});
    this.engine.useCanvas2DFallback();
    const owner=this;
    class SurvivalScene extends ex.Scene {
      onInitialize(){this.backgroundColor=ex.Color.fromHex('#17231e');const display=new ex.Actor({x:0,y:0,anchor:ex.vec(0,0),coordPlane:ex.CoordPlane.Screen});display.graphics.forceOnScreen=true;display.graphics.use(new ex.Canvas({width:VIEW.w,height:VIEW.h,cache:false,draw:c=>owner.renderer.draw(c,owner.state)}));this.add(display);}
      onPreUpdate(_engine:ex.Engine,delta:number){owner.update(delta/1000);}
    }
    this.engine.add('survival',new SurvivalScene());
    this.bindInput();await this.engine.start();await this.engine.goToScene('survival');this.updateUI();
    if(this.continuing)this.showPause('Sua jornada continua.');else this.showIntro();
  }
  private $(id:string){return this.root.querySelector<HTMLElement>(id)!;}
  private bindInput(){
    const signal=this.controller.signal,canvas=this.$('#world-canvas') as HTMLCanvasElement;
    window.addEventListener('keydown',e=>{
      if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space','Tab'].includes(e.code)&&(!this.paused||e.code!=='Tab'))e.preventDefault();
      if(e.code==='Escape'){e.preventDefault();if(this.modalType==='intro'||this.modalType==='ending')return;this.paused?this.resume():this.showPause();return;}
      if(this.paused){if(e.code==='Tab')this.trapFocus(e);return;}
      if(e.repeat)return;this.held.add(e.code);this.pressed.add(e.code);
      if(e.code==='KeyJ')this.showJournal();if(e.code==='KeyM')this.showMap();
    },{signal});
    window.addEventListener('keyup',e=>this.held.delete(e.code),{signal});
    window.addEventListener('blur',()=>{this.clearInput();if(!this.paused&&!this.state.ending)this.showPause('O jogo foi pausado ao sair da janela.');},{signal});
    document.addEventListener('visibilitychange',()=>{if(document.hidden&&!this.paused&&!this.state.ending)this.showPause('O jogo foi pausado.');},{signal});
    canvas.addEventListener('pointermove',e=>{const r=canvas.getBoundingClientRect(),fit=getComputedStyle(canvas).objectFit,scale=fit==='contain'?Math.min(r.width/VIEW.w,r.height/VIEW.h):Math.max(r.width/VIEW.w,r.height/VIEW.h),ox=(r.width-VIEW.w*scale)/2,oy=(r.height-VIEW.h*scale)/2,p=this.renderer.screenToWorld((e.clientX-r.left-ox)/scale,(e.clientY-r.top-oy)/scale);this.aim=Math.atan2(p.y-this.state.player.y,p.x-this.state.player.x);this.pointerSeen=true;},{signal});
    canvas.addEventListener('pointerdown',e=>{if(e.button===0&&!this.paused){this.attackHeld=true;canvas.focus();void this.audio.start();}},{signal});
    window.addEventListener('pointerup',()=>this.attackHeld=false,{signal});
    canvas.addEventListener('contextmenu',e=>e.preventDefault(),{signal});
    this.root.addEventListener('click',e=>{
      const el=(e.target as HTMLElement).closest<HTMLElement>('[data-action]');if(!el)return;
      const a=el.dataset.action;
      if(a==='pause')this.showPause();if(a==='resume')this.resume();if(a==='journal')this.showJournal();if(a==='map')this.showMap();
      if(a==='sound'){this.audio.setMuted(!this.audio.muted);this.saveSettings();if(this.modalType==='pause')this.showPause();this.updateUI();}
      if(a==='fullscreen'){const shell=this.$('.game-shell');if(!document.fullscreenElement)void shell.requestFullscreen().catch(()=>this.toast('Tela cheia não está disponível neste navegador.'));else void document.exitFullscreen();}
      if(a==='swap'&&!this.paused)this.pressed.add('KeyQ');
      if(a==='use-food'&&!this.paused)this.pressed.add('KeyF');
      if(a==='use-medicine'&&!this.paused)this.pressed.add('KeyR');
      if(a==='home')this.showWorkshop();
      if(a==='exit'){if(this.modalType!=='intro')this.save();this.dispose();this.onExit();}
      if(a==='begin'){const chosen=this.root.querySelector<HTMLInputElement>('input[name="difficulty"]:checked')?.value as Difficulty;this.state=createGame(chosen||'survival');this.renderer.reset(this.state);this.resume();this.save();this.chapter('LOS ANGELES, 1976','O primeiro dia do resto da sua vida.');}
      if(a==='restart'){this.state=createGame(this.state.difficulty);this.renderer.reset(this.state);this.showIntro();}
      if(a==='listen'){chooseRuth(this.state,'listen');this.handleEvents();}
      if(a==='resist'){chooseRuth(this.state,'resist');this.handleEvents();}
      if(a==='wait'){if(nearHome(this.state.player)&&!isNight(this.state)&&this.state.hour<17.95){this.state.hour=17.9999;this.state.player.x=DOOR.x;this.state.player.y=850;this.renderer.reset(this.state);this.resume();this.toast('O sol já toca os telhados. Prepare-se.');}}
      const recipe=el.dataset.craft as CraftAction|undefined;if(recipe){craft(this.state,recipe);this.handleEvents();this.showWorkshop();this.updateUI();}
    },{signal});
    this.root.addEventListener('input',e=>{const t=e.target as HTMLInputElement;if(t.id==='volume-setting'){this.audio.setVolume(Number(t.value)/100);void this.audio.start();this.saveSettings();}if(t.id==='motion-setting'){this.renderer.reduceMotion=t.checked;this.saveSettings();}},{signal});
    const stick=this.$('.touch-stick'),knob=stick.querySelector<HTMLElement>('i')!;let touchId:number|null=null;
    const moveStick=(e:PointerEvent)=>{const r=stick.getBoundingClientRect(),dx=(e.clientX-r.left-r.width/2)/45,dy=(e.clientY-r.top-r.height/2)/45,len=Math.max(1,Math.hypot(dx,dy));this.touchMove={x:dx/len,y:dy/len};knob.style.transform=`translate(${this.touchMove.x*35}px,${this.touchMove.y*35}px)`;this.pointerSeen=false;};
    stick.addEventListener('pointerdown',e=>{touchId=e.pointerId;stick.setPointerCapture(e.pointerId);moveStick(e);},{signal});
    stick.addEventListener('pointermove',e=>{if(e.pointerId===touchId)moveStick(e);},{signal});
    for(const event of ['pointerup','pointercancel','lostpointercapture'])stick.addEventListener(event,()=>{touchId=null;this.touchMove={x:0,y:0};knob.style.transform='';},{signal});
    this.root.querySelectorAll<HTMLButtonElement>('[data-touch]').forEach(b=>{
      b.addEventListener('pointerdown',e=>{e.preventDefault();if(this.paused)return;b.setPointerCapture(e.pointerId);if(b.dataset.touch==='attack')this.attackHeld=true;if(b.dataset.touch==='interact')this.pressed.add('KeyE');if(b.dataset.touch==='sprint'){this.touchSprint=!this.touchSprint;b.classList.toggle('active',this.touchSprint);}},{signal});
      b.addEventListener('pointerup',()=>{if(b.dataset.touch==='attack')this.attackHeld=false;},{signal});b.addEventListener('pointercancel',()=>this.attackHeld=false,{signal});
    });
  }
  private clearInput(){this.held.clear();this.pressed.clear();this.attackHeld=false;this.touchMove={x:0,y:0};}
  private update(dt:number){
    if(this.disposed)return;
    if(!this.paused&&!this.state.ending){
      const has=(...keys:string[])=>keys.some(k=>this.held.has(k));const pressed=(k:string)=>this.pressed.has(k);
      const mx=(has('KeyD','ArrowRight')?1:0)-(has('KeyA','ArrowLeft')?1:0)+this.touchMove.x,my=(has('KeyS','ArrowDown')?1:0)-(has('KeyW','ArrowUp')?1:0)+this.touchMove.y;
      if(!this.pointerSeen){const enemy=this.state.enemies.filter(e=>distance(e,this.state.player)<220).sort((a,b)=>distance(a,this.state.player)-distance(b,this.state.player))[0];if(enemy&&this.attackHeld)this.aim=Math.atan2(enemy.y-this.state.player.y,enemy.x-this.state.player.x);else if(Math.hypot(mx,my)>.1)this.aim=Math.atan2(my,mx);}
      const frameInput={...EMPTY_INPUT,mx,my,aim:this.aim,sprint:has('ShiftLeft','ShiftRight')||this.touchSprint,attack:this.attackHeld||has('Space'),interact:pressed('KeyE'),swap:pressed('KeyQ'),heal:pressed('KeyR'),eat:pressed('KeyF'),dodge:pressed('AltLeft')};
      // Fixed-size physics substeps preserve real elapsed time on slower devices.
      let remaining=Math.min(dt,.25),first=true;
      while(remaining>0&&!this.paused&&!this.state.ending){const slice=Math.min(.05,remaining);step(this.state,first?frameInput:{...frameInput,interact:false,swap:false,heal:false,eat:false,dodge:false},slice);remaining-=slice;first=false;this.handleEvents();}
      this.pressed.clear();this.renderer.update(this.state,Math.min(.25,dt));
      this.saveTimer+=dt;if(this.saveTimer>12){this.saveTimer=0;this.save();}
      this.stepTimer+=dt;if(this.state.player.moving&&this.stepTimer>.33){this.stepTimer=0;this.audio.play('step');}
    }
    this.audio.ambience(isNight(this.state),this.paused);this.uiTime+=dt;if(this.uiTime>.1){this.uiTime=0;this.updateUI();}
  }
  private handleEvents(){
    const events=this.state.events.splice(0);
    for(const e of events){if(e.type==='toast')this.toast(e.text!);if(e.type==='sound')this.audio.play(e.text!);if(e.type==='chapter')this.chapter(e.text!,e.detail!);if(e.type==='workshop')this.showWorkshop();if(e.type==='ruth')this.showRuth();if(e.type==='save')this.save();if(e.type==='ending')this.showEnding();if(e.type==='diary'){const entry=DIARY_ENTRIES.find(d=>d.id===e.text);if(entry)this.toast(`Nova anotação: ${entry.title} · J`);}}
  }
  private updateUI(){
    const s=this.state,p=s.player,night=isNight(s),o=objective(s);
    const text=(id:string,value:string)=>{const el=this.$(id);if(el.textContent!==value)el.textContent=value;};
    text('#day-text',`DIA ${String(s.day).padStart(2,'0')}`);text('#clock-text',clockText(s.hour));text('#sun-label',night?'ATÉ O AMANHECER':'LUZ DO DIA');
    this.$('#phase-icon').innerHTML=icon(night?'moon':'sun');this.$('#sun-progress').style.width=`${night?((s.hour>=18?s.hour-18:s.hour+6)/12)*100:((s.hour-6)/12)*100}%`;
    text('#objective-title',o.title);text('#objective-detail',o.detail);text('#research-text',`PESQUISA ${s.research} / 3`);this.root.querySelectorAll('.research-dots i').forEach((i,n)=>i.classList.toggle('complete',n<s.research));
    for(const [key,value] of [['health',p.health],['stamina',p.stamina]] as const){text(`#${key}-text`,String(Math.ceil(value)));this.$(`#${key}-bar`).style.width=`${value}%`;}
    text('#hunger-text',`${Math.ceil(p.hunger)}%`);for(const r of Object.keys(RESOURCE_NAMES) as Resource[])text(`#inv-${r}`,String(s.inventory[r]));
    this.$('#weapon-icon').innerHTML=icon(p.weapon);text('#weapon-name',p.weapon==='stake'?(s.upgrade?'ESTACA REFORÇADA':'ESTACA'):'PISTOLA');text('#weapon-detail',p.weapon==='stake'?'SILENCIOSA · CORPO A CORPO':`${s.inventory.ammo} CARTUCHOS · ATRAI INIMIGOS`);
    this.root.querySelector('[data-action="sound"]')!.innerHTML=icon(this.audio.muted?'mute':'sound');
    const target=nearestInteraction(s),prompt=this.$('#interact-prompt');prompt.hidden=!target||this.paused;
    if(target)prompt.innerHTML=`<kbd>E</kbd><span>${escape(s.search?'Vasculhando…':target.label)}</span>`;
    const map=this.$('#mini-map') as HTMLCanvasElement;this.renderer.drawMap(map.getContext('2d')!,s,map.width,map.height);
    if(this.modalType==='map'){const large=this.root.querySelector<HTMLCanvasElement>('#full-map');if(large)this.renderer.drawMap(large.getContext('2d')!,s,large.width,large.height,true);}
    const shell=this.$('.game-shell');shell.dataset.day=String(s.day);shell.dataset.phase=night?'night':'day';shell.dataset.paused=String(this.paused);shell.dataset.research=String(s.research);shell.dataset.health=String(Math.ceil(p.health));
  }
  private showModal(type:string,html:string,wide=false){
    this.previousFocus=document.activeElement as HTMLElement;this.paused=true;this.modalType=type;this.clearInput();this.modal.hidden=false;
    this.modal.innerHTML=`<section class="modal-panel ${wide?'modal-wide':''}" role="dialog" aria-modal="true" aria-labelledby="modal-title">${html}</section>`;
    requestAnimationFrame(()=>this.modal.querySelector<HTMLElement>('button,input,a')?.focus());this.updateUI();
  }
  private resume(){if(this.state.ending)return;this.paused=false;this.modalType='';this.modal.hidden=true;this.modal.innerHTML='';this.clearInput();void this.audio.start().catch(()=>{});this.$('#world-canvas').focus();this.updateUI();}
  private trapFocus(e:KeyboardEvent){const nodes=[...this.modal.querySelectorAll<HTMLElement>('button:not(:disabled),a[href],input,summary,[tabindex="0"]')];if(!nodes.length)return;const first=nodes[0],last=nodes[nodes.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}
  private showIntro(){
    this.showModal('intro',`<span class="tiny-label">UMA ADAPTAÇÃO LIVRE DO ROMANCE DE RICHARD MATHESON</span><h1 id="modal-title">O último homem.<br><em>Ainda não é o fim.</em></h1><p class="modal-lead">Você é Robert Neville. Explore enquanto há luz. Prepare sua casa para o cerco. Investigue o que existe por trás do medo.</p>
      <div class="intro-pillars"><div>${icon('sun')}<strong>Durante o dia</strong><span>Recolha suprimentos e encontre o manual na biblioteca.</span></div><div>${icon('home')}<strong>Antes da noite</strong><span>Reforce a casa. Renove o alho. Abasteça o gerador.</span></div><div>${icon('sample')}<strong>A cada descoberta</strong><span>Pesquise três etapas e encontre Ruth no terceiro dia.</span></div></div>
      <fieldset class="difficulty"><legend>ESCOLHA SUA JORNADA</legend><label><input type="radio" name="difficulty" value="story"><span><strong>História</strong><small>Mais tempo. Menos dano. Espaço para descobrir.</small></span></label><label><input type="radio" name="difficulty" value="survival" checked><span><strong>Sobrevivência</strong><small>Recursos contados. Cada volta para casa importa.</small></span></label></fieldset>
      <div class="intro-controls"><span><kbd>W A S D</kbd> mover</span><span><kbd>MOUSE</kbd> mirar</span><span><kbd>CLICK / ESPAÇO</kbd> atacar</span><span><kbd>E</kbd> interagir</span><span><kbd>Q</kbd> trocar arma</span></div>
      <div class="modal-actions"><button class="primary" data-action="begin">Começar meu primeiro dia</button><button class="subtle" data-action="exit">Voltar ao site</button></div><p class="modal-footnote">Campanha de aproximadamente 10–18 minutos. Progresso salvo neste navegador. Use fones para ouvir a noite. No celular, prefira a tela na horizontal.</p>`,true);
  }
  private showPause(message='O mundo pode esperar um instante.'){
    this.showModal('pause',`<span class="tiny-label">DIA ${this.state.day} · ${clockText(this.state.hour)}</span><h1 id="modal-title">Um pouco de silêncio.</h1><p class="modal-lead">${escape(message)}</p><div class="pause-buttons"><button class="primary" data-action="resume">Continuar jornada</button><button data-action="map">Mapa do bairro</button><button data-action="journal">Caderno de Neville</button>${nearHome(this.state.player)?'<button data-action="home">Preparar o abrigo</button>':''}</div>
      <div class="settings"><label for="volume-setting">Volume <span>${this.audio.muted?'SOM DESLIGADO':'ÁUDIO ORIGINAL'}</span></label><input id="volume-setting" type="range" min="0" max="100" value="${Math.round(this.audio.volume*100)}"><label class="check-setting"><input type="checkbox" id="motion-setting" ${this.renderer.reduceMotion?'checked':''}>Reduzir movimento e tremor de câmera</label><button class="subtle" data-action="sound">${this.audio.muted?'Ativar':'Desativar'} som</button></div><button class="subtle exit-button" data-action="exit">Salvar e voltar ao site</button><p class="modal-footnote">J diário · M mapa · Q arma · Shift correr · R medicamento · F alimento</p>`);
  }
  private showWorkshop(){
    if(!nearHome(this.state.player)){this.toast('A bancada está na sua casa. Siga o marcador do abrigo.');return;}
    const s=this.state;
    const button=(action:CraftAction,title:string,desc:string,cost:string,disabled=false)=>`<button class="recipe" data-action="craft" data-craft="${action}" ${disabled?'disabled':''}>${icon(action==='repair'?'wood':action==='research'?'sample':action==='upgrade'?'stake':action==='rest'?'moon':action)}<span><strong>${title}</strong><small>${desc}</small><b>${cost}</b></span></button>`;
    this.showModal('workshop',`<div class="modal-title-row"><div><span class="tiny-label">CASA DE ROBERT NEVILLE</span><h1 id="modal-title">O que nos mantém vivos.</h1></div><button class="modal-close" data-action="resume" aria-label="Fechar abrigo">×</button></div>
      <div class="shelter-stats"><div><span>BARRICADAS</span><strong>${Math.ceil(s.barricade)}<small>/180</small></strong><i style="--fill:${s.barricade/180*100}%"></i></div><div><span>GERADOR</span><strong>${Math.ceil(s.generator)}<small>%</small></strong><i style="--fill:${s.generator}%"></i></div><div><span>ALHO FRESCO</span><strong>${Math.ceil(s.garlic)}<small>%</small></strong><i style="--fill:${s.garlic}%"></i></div></div>
      <div class="workshop-grid"><section><h2>Preparar & sobreviver</h2><div class="recipes">
      ${button('repair','Reforçar barricadas','Recupera 80 de resistência.','3 madeiras',s.inventory.wood<3||s.barricade>=179)}
      ${button('fuel','Abastecer gerador','Mantém a luz. Reduz a pressão do cerco.','1 combustível',s.inventory.fuel<1||s.generator>=95)}
      ${button('garlic','Renovar guirlandas','Repele e desacelera os invasores.','1 alho',s.inventory.garlic<1||s.garlic>=95)}
      ${button('upgrade',s.upgrade?'Estaca reforçada':'Reforçar estaca',s.upgrade?'Melhoria concluída.':'Mais dano em cada golpe.','4 madeiras',s.inventory.wood<4||s.upgrade)}
      ${button('medicine','Tratar ferimentos','Recupera 45 de saúde.','1 medicamento',s.inventory.medicine<1||s.player.health>=98)}
      ${button('food','Fazer uma refeição','Recupera alimentação e 8 de saúde.','1 alimento',s.inventory.food<1||s.player.hunger>=95)}
      </div></section><section class="research-panel"><span class="tiny-label">BANCADA DE INVESTIGAÇÃO</span><h2>O medo tem uma causa.</h2><p>${!s.book?'Um manual de bacteriologia ainda espera na biblioteca. Encontre-o para começar.':s.research===0?'As amostras estão sob as lentes. O que faz um homem se tornar aquilo?':s.research===1?'Há um bacilo no sangue. Agora, observe por que as armas produzem efeitos diferentes.':s.research===2?'Nem todos os infectados estão mortos. O que isso muda?':'Há uma sociedade do lado de fora. Talvez sobreviver também seja aprender a escutar.'}</p><ol class="research-steps">${['Identificar o bacilo','Distinguir os reanimados','Reconhecer os vivos'].map((t,i)=>`<li class="${i<s.research?'done':''}"><span>${i<s.research?'✓':i+1}</span>${t}</li>`).join('')}</ol>
      ${button('research',s.research>=3?'Pesquisa concluída':'Investigar amostras','Uma nova anotação no diário.','2 amostras + 1 combustível',!s.book||s.inventory.sample<2||s.inventory.fuel<1||s.research>=3)}
      ${!isNight(s)&&s.hour<17?button('rest','Descansar por uma hora','Recupera 35 de saúde. O relógio avança.','1 alimento',s.inventory.food<1):''}
      ${!isNight(s)&&s.hour<17.95?'<button class="subtle wait-button" data-action="wait">Tudo pronto. Aguardar o anoitecer.</button>':''}
      </section></div><div class="modal-actions"><button class="primary" data-action="resume">Voltar à sobrevivência</button><span class="modal-footnote">O tempo fica pausado enquanto você prepara o abrigo.</span></div>`,true);
  }
  private showMap(){this.showModal('map',`<div class="modal-title-row"><div><span class="tiny-label">LOS ANGELES · SETOR CIMARRON</span><h1 id="modal-title">O mundo lá fora.</h1></div><button class="modal-close" data-action="resume" aria-label="Fechar mapa">×</button></div><div class="large-map-wrap"><canvas id="full-map" width="960" height="768" aria-label="Mapa do bairro com biblioteca ao nordeste, clínica a leste, mercado e laboratório ao sul"></canvas></div><div class="map-legend"><span><i class="legend-player"></i>Você</span><span><i class="legend-objective"></i>Objetivo</span><span><i></i>Suprimentos</span><span><i class="legend-danger"></i>Ameaças próximas</span></div><p class="modal-footnote">A biblioteca está a nordeste da casa. A clínica e o laboratório guardam amostras. O mercado tem alimentos; o posto, combustível.</p><button class="primary" data-action="resume">Voltar ao bairro</button>`,true);this.updateUI();}
  private showJournal(){
    const entries=DIARY_ENTRIES.filter(e=>this.state.diary.includes(e.id));
    this.showModal('journal',`<div class="modal-title-row"><div><span class="tiny-label">ANOTAÇÕES DE ROBERT NEVILLE</span><h1 id="modal-title">Para não esquecer quem sou.</h1></div><button class="modal-close" data-action="resume" aria-label="Fechar diário">×</button></div><div class="diary-entries">${entries.map(e=>`<article><span class="diary-mark">${icon(e.id==='dog'?'heart':e.id==='routine'?'home':'sample')}</span><div><h2>${escape(e.title)}</h2><p>${escape(e.body)}</p></div></article>`).join('')}</div><p class="modal-footnote">Textos originais desta adaptação. As descobertas ampliam o diário. ${entries.length} / ${DIARY_ENTRIES.length} anotações disponíveis.</p><button class="primary" data-action="resume">Fechar o caderno</button>`,true);
  }
  private showRuth(){
    this.showModal('ruth',`<span class="tiny-label">O TERCEIRO DIA · UMA DESCONHECIDA SOB O SOL</span><h1 id="modal-title">“Você também tem medo?”</h1><p class="modal-lead">A mulher se chama Ruth. Ela observa suas armas antes de olhar para você.</p><blockquote>Há pessoas lá fora, Robert. Pessoas que aprenderam a viver com a infecção. Para elas, o homem que caminha durante o dia é a ameaça.</blockquote><p>${this.state.research>=3?'Suas anotações já mostraram a diferença entre os mortos reanimados e os infectados vivos. Agora, essa diferença tem um rosto.':'Sua pesquisa ainda não está completa. As palavras dela abrem perguntas que você ainda não sabe responder.'}</p><div class="choice-buttons"><button class="primary" data-action="listen" ${this.state.research<3?'disabled':''}>Baixar a arma e escutar${this.state.research<3?' · requer pesquisa 3/3':''}</button><button data-action="resist">Defender minhas certezas</button><button class="subtle" data-action="resume">Preciso de mais tempo</button></div><p class="modal-footnote">Diálogo e escolhas originais. Os desfechos são releituras do romance.</p>`);
  }
  private showEnding(){
    const id=this.state.ending!;const ending=ENDINGS[id];this.save();
    this.showModal('ending',`<span class="tiny-label">${id==='fall'?'A JORNADA TERMINOU':'UMA RELEITURA DO ROMANCE'}</span><h1 id="modal-title">${escape(ending.title)}</h1><div class="ending-line"></div><p class="ending-body">${escape(ending.body)}</p><div class="ending-stats"><div><strong>${this.state.nightCount}</strong><span>noites enfrentadas</span></div><div><strong>${this.state.research}/3</strong><span>descobertas</span></div><div><strong>${this.state.stats.supplies}</strong><span>suprimentos</span></div></div><details class="literary-ending"><summary>O final do livro e esta adaptação</summary><p>No romance, Neville compreende que se tornou o terror de uma nova sociedade. A mudança de perspectiva dá sentido ao título. Esta campanha cria escolhas e destinos alternativos para transformar esse tema em uma experiência interativa; seus finais não reproduzem o desfecho de Matheson.</p></details><div class="modal-actions"><button class="primary" data-action="restart">Uma nova jornada</button><button data-action="exit">Voltar ao site</button></div>`,true);
  }
  private toast(message:string){if(this.toastTimer)clearTimeout(this.toastTimer);const t=this.$('#toast');t.textContent=message;t.classList.add('visible');this.toastTimer=setTimeout(()=>t.classList.remove('visible'),4500);}
  private chapter(title:string,detail:string){if(this.chapterTimer)clearTimeout(this.chapterTimer);const el=this.$('#chapter-banner');el.innerHTML=`<span>${escape(detail)}</span><strong>${escape(title)}</strong>`;el.classList.add('visible');this.chapterTimer=setTimeout(()=>el.classList.remove('visible'),4200);}
  private save(){try{localStorage.setItem(SAVE_KEY,serialize(this.state));const indicator=this.root.querySelector('#saved-indicator');if(indicator)indicator.textContent='SALVO NESTE NAVEGADOR';}catch{const indicator=this.root.querySelector('#saved-indicator');if(indicator)indicator.textContent='SALVAMENTO INDISPONÍVEL';}}
  private saveSettings(){try{localStorage.setItem('ultimo-amanhecer-settings-v1',JSON.stringify({volume:this.audio.volume,muted:this.audio.muted,reduced:this.renderer.reduceMotion}));}catch{}}
  private dispose(){this.disposed=true;this.controller.abort();this.engine.dispose();this.audio.dispose();if(this.toastTimer)clearTimeout(this.toastTimer);if(this.chapterTimer)clearTimeout(this.chapterTimer);if(document.fullscreenElement)void document.exitFullscreen();}
}
