import { renderLanding } from './ui/landing';
import './styles.css';
const root=document.querySelector<HTMLElement>('#app')!;
let starting=false;
function home(){
  document.body.classList.remove('in-game');starting=false;
  renderLanding(root,async(continuing)=>{
    if(starting)return;starting=true;
    const buttons=root.querySelectorAll<HTMLButtonElement>('[data-play]');buttons.forEach(b=>b.disabled=true);
    try{
      const { GameRuntime }=await import('./game/runtime');
      document.body.classList.add('in-game');
      const runtime=new GameRuntime(root,home,continuing);await runtime.start();
    }catch(error){
      console.error('Falha ao iniciar o jogo',error);starting=false;document.body.classList.remove('in-game');
      root.innerHTML='<main class="launch-error"><h1>Não foi possível abrir o jogo.</h1><p>O navegador não terminou de carregar os arquivos. Recarregue a página para tentar novamente.</p><button id="retry">Tentar novamente</button></main>';
      document.querySelector('#retry')?.addEventListener('click',()=>location.reload());
    }
  });
}
home();
