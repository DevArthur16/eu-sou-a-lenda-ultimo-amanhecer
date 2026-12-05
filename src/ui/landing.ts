import './landing.css';

const sunMark = `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M6 27h28M10 31h20M14 35h12" stroke="currentColor" stroke-width="1.4"/><path d="M11 26a9 9 0 0 1 18 0" stroke="currentColor" stroke-width="1.5"/><path d="M20 4v7M5 12l5 5M35 12l-5 5M1 24h7M32 24h7" stroke="currentColor" stroke-width="1.3"/><path d="m9 4 3 6m19-6-3 6" stroke="currentColor" stroke-width=".8" opacity=".5"/></svg>`;

const icons = {
  sun: `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><circle cx="20" cy="20" r="8" stroke="currentColor" stroke-width="1.5"/><path d="M20 3v5m0 24v5M3 20h5m24 0h5M8 8l4 4m16 16 4 4M8 32l4-4m16-16 4-4" stroke="currentColor" stroke-width="1.5"/></svg>`,
  moon: `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M29 6A15 15 0 1 0 34 29 15 15 0 0 1 29 6Z" stroke="currentColor" stroke-width="1.5"/><path d="m32 8 .7 3.3L36 12l-3.3.7L32 16l-.7-3.3L28 12l3.3-.7L32 8Z" fill="currentColor"/></svg>`,
  science: `<svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="m17 7 7-3 8 17-7 3L17 7ZM13 9l5-2m8 17 2 5M8 35h26M14 30v5m-4-20c-8 12 1 18 12 16m-2-5h13M22 5l1-3" stroke="currentColor" stroke-width="1.5"/><circle cx="10" cy="15" r="3" stroke="currentColor" stroke-width="1.5"/></svg>`,
  speaker: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m10 5-5 4H2v6h3l5 4V5Zm4 3a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>`,
  fullscreen: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5" stroke="currentColor" stroke-width="1.5"/></svg>`,
  play: `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 3.5 16 10 5 16.5Z" fill="currentColor"/></svg>`,
};

function neighborhoodDrawing(): string {
  return `<svg class="lp-map-art" viewBox="0 0 720 410" fill="none" role="img" aria-label="Ilustração original de um bairro visto de cima, com abrigo, ruas e biblioteca">
    <defs><pattern id="lp-map-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0v24" stroke="#8b9c88" stroke-opacity=".07"/></pattern><radialGradient id="lp-map-light"><stop stop-color="#d7bd7d" stop-opacity=".12"/><stop offset="1" stop-color="#d7bd7d" stop-opacity="0"/></radialGradient></defs>
    <rect width="720" height="410" fill="#131e20"/><rect width="720" height="410" fill="url(#lp-map-grid)"/><ellipse cx="320" cy="215" rx="280" ry="230" fill="url(#lp-map-light)"/>
    <path d="M0 211h720M334 0v410" stroke="#283435" stroke-width="48"/><path d="M0 211h720M334 0v410" stroke="#788174" stroke-opacity=".24" stroke-width="1" stroke-dasharray="12 16"/>
    <path d="M0 176h720M0 246h720M299 0v410M369 0v410" stroke="#667364" stroke-opacity=".34"/>
    <g stroke="#677968" stroke-width="1.5"><path d="M60 54h143v89H60z" fill="#263c35"/><path d="m60 54 71 22 72-22M131 76v67"/><path d="M402 38h104v110H402z" fill="#203733"/><path d="m402 38 52 21 52-21M454 59v89"/><path d="M539 61h126v88H539z" fill="#29372e"/><path d="m539 61 63 27 63-27M602 88v61"/><path d="M78 284h101v81H78z" fill="#29382f"/><path d="m78 284 51 20 50-20M129 304v61"/><path d="M406 288h249v83H406z" fill="#293d38"/><path d="m406 288 124 20 125-20M530 308v63"/></g>
    <g fill="#365045" stroke="#60775c" stroke-width="1"><circle cx="37" cy="92" r="14"/><circle cx="227" cy="71" r="17"/><circle cx="245" cy="137" r="13"/><circle cx="67" cy="385" r="18"/><circle cx="228" cy="314" r="17"/><circle cx="685" cy="315" r="16"/><circle cx="565" cy="30" r="11"/></g>
    <g stroke="#dbb671" stroke-width="1.6"><path d="M222 115h52v41h-52z" fill="#5c5340"/><path d="m217 117 31-22 31 22" fill="#706245"/><path d="M244 139h9v17"/><path d="M217 165h62M218 169h60" stroke-opacity=".4"/></g>
    <circle cx="248" cy="133" r="45" stroke="#dfb268" stroke-opacity=".2" stroke-dasharray="3 5"/>
    <path d="M248 183v28h86v77h57" stroke="#dfb268" stroke-opacity=".58" stroke-dasharray="5 6"/><circle cx="248" cy="183" r="3" fill="#dfb268"/><circle cx="391" cy="288" r="3" fill="#dfb268"/>
    <g fill="#cad3bb" font-family="system-ui,sans-serif" font-size="12" letter-spacing="2"><text x="216" y="84" fill="#e4c086">ABRIGO</text><text x="458" y="393">BIBLIOTECA</text><text x="43" y="197" font-size="10" opacity=".5">CIMARRON STREET</text></g>
    <path d="m674 35 0 24m-6-17 6-7 6 7" stroke="#b5bd9d" stroke-width="1"/><text x="669" y="25" font-family="Georgia,serif" font-size="12" fill="#b5bd9d">N</text>
    <path d="M27 354v28h28M665 354v28h28M27 28h28M27 28v28" stroke="#a8ae85" stroke-opacity=".3"/>
  </svg>`;
}

function microscopeDrawing(): string {
  return `<svg class="lp-science-art" viewBox="0 0 500 410" fill="none" role="img" aria-label="Ilustração original de um campo microscópico e anotações de pesquisa">
    <defs><radialGradient id="lp-micro-glow"><stop stop-color="#8c9c6e" stop-opacity=".14"/><stop offset="1" stop-color="#8c9c6e" stop-opacity="0"/></radialGradient></defs>
    <rect width="500" height="410" fill="#172022"/><circle cx="254" cy="205" r="160" fill="url(#lp-micro-glow)"/>
    <circle cx="254" cy="205" r="135" stroke="#8c9c6e" stroke-opacity=".2"/><circle cx="254" cy="205" r="143" stroke="#8c9c6e" stroke-opacity=".1" stroke-dasharray="2 8"/>
    <g stroke="#a4b496" stroke-width="2" opacity=".8"><rect x="202" y="142" width="21" height="57" rx="11" transform="rotate(-31 202 142)"/><rect x="271" y="188" width="18" height="66" rx="9" transform="rotate(32 271 188)"/><rect x="187" y="238" width="19" height="44" rx="9" transform="rotate(-54 187 238)"/><rect x="307" y="119" width="16" height="39" rx="8" transform="rotate(62 307 119)"/></g>
    <g fill="#c6d1b1" opacity=".6"><circle cx="227" cy="168" r="2"/><circle cx="231" cy="175" r="2"/><circle cx="260" cy="226" r="2"/><circle cx="265" cy="217" r="2"/><circle cx="214" cy="251" r="2"/><circle cx="228" cy="258" r="1.5"/><circle cx="293" cy="136" r="2"/></g>
    <g stroke="#889b7b" stroke-width=".8" opacity=".65"><path d="M208 137q-18-4-12-17m39 63q16 3 11 14m20 2q-16-15-10-21m-10 64q-13 8-11 19m-49-7q-22 5-19-9m64 20q13-3 21 11m59-153q18-8 24 4"/><path d="M137 205h-20m274 0h-20M254 68v18m0 238v18"/></g>
    <g stroke="#d2af6e" stroke-width=".8" opacity=".8"><path d="M227 174 160 104H68M276 223l71 70h83"/><circle cx="227" cy="174" r="4"/><circle cx="276" cy="223" r="4"/></g>
    <g fill="#b5bba5" font-family="Georgia,serif" font-style="italic" font-size="15"><text x="43" y="91">Uma causa.</text><text x="339" y="319">Novas perguntas.</text></g>
    <text x="35" y="375" fill="#91a28b" font-size="11" letter-spacing="3" font-family="system-ui,sans-serif">OBSERVAR · QUESTIONAR · COMPREENDER</text>
  </svg>`;
}

export function renderLanding(root: HTMLElement, onPlay: (continueGame: boolean) => void): void {
  const base = import.meta.env.BASE_URL;
  let hasSave = false;
  try {
    hasSave = Boolean(localStorage.getItem('ultimo-amanhecer-save-v1'));
  } catch {
    // The game remains playable when the browser does not permit local storage.
  }

  root.innerHTML = `
    <main class="landing" id="lp-top">
      <a class="lp-skip" href="#lp-experience">Pular para o conteúdo</a>
      <header class="lp-header">
        <a class="lp-brand" href="#lp-top" aria-label="Último Amanhecer, início">${sunMark}<span>ÚLTIMO<br><strong>AMANHECER</strong></span></a>
        <button class="lp-menu-button" type="button" data-menu aria-controls="lp-nav" aria-expanded="false"><span></span><span></span><span class="lp-sr-only">Abrir menu</span></button>
        <nav class="lp-nav" id="lp-nav" aria-label="Navegação principal">
          <a href="#lp-experience">A experiência</a><a href="#lp-controls">Como jogar</a><a href="#lp-project">O projeto</a>
          <button class="lp-nav-play" type="button" data-play="${hasSave ? 'continue' : 'new'}">${hasSave ? 'Continuar' : 'Jogar agora'} ${icons.play}</button>
        </nav>
      </header>

      <section class="lp-hero" aria-labelledby="lp-title">
        <img class="lp-hero-art" src="${base}art/hero-scene.svg" alt="" fetchpriority="high" draggable="false">
        <div class="lp-hero-shade"></div>
        <div class="lp-hero-grain"></div>
        <div class="lp-hero-content lp-container">
          <p class="lp-eyebrow lp-hero-eyebrow"><span class="lp-short-rule"></span> SOBREVIVÊNCIA · SOLIDÃO · ESCOLHAS</p>
          <h1 id="lp-title">EU SOU<br>A <em>LENDA</em><span>ÚLTIMO AMANHECER</span></h1>
          <p class="lp-hero-tagline">O último homem. A última luz.</p>
          <p class="lp-hero-description">Explore uma cidade em silêncio. Proteja o que restou.<br class="lp-desktop-break"> E descubra o que se esconde além do medo.</p>
          <div class="lp-hero-actions">
            <button class="lp-button lp-button-primary" type="button" data-play="${hasSave ? 'continue' : 'new'}">${icons.play}<span>${hasSave ? 'Continuar jornada' : 'Jogar agora'}</span></button>
            ${hasSave ? '<button class="lp-button lp-button-outline" type="button" data-play="new">Nova campanha</button>' : '<a class="lp-text-link" href="#lp-experience">Conheça a experiência <span class="lp-link-line"></span></a>'}
          </div>
          <p class="lp-play-note">Direto no navegador <span>·</span> Em português <span>·</span> Arte original</p>
        </div>
        <div class="lp-hero-coordinate" aria-hidden="true"><span>LOS ANGELES · 1976</span><span>OS REGISTROS DE ROBERT NEVILLE</span></div>
        <div class="lp-hero-bottom lp-container"><p>INSPIRADO NO ROMANCE DE <strong>RICHARD MATHESON</strong></p><a href="#lp-experience" class="lp-scroll-cue"><span class="lp-scroll-line"></span>O DIA ESTÁ ACABANDO</a></div>
      </section>

      <section class="lp-intro lp-container" id="lp-experience" aria-labelledby="lp-intro-title">
        <div class="lp-intro-label"><span class="lp-eyebrow">A EXPERIÊNCIA</span><span class="lp-intro-sun" aria-hidden="true">${sunMark}</span></div>
        <div class="lp-intro-copy"><h2 id="lp-intro-title">Há uma cidade inteira lá fora.<br><em>Mas você precisa voltar.</em></h2><p>Na pele de Robert Neville, cada saída é uma decisão. Procure suprimentos nas ruas vazias, transforme sua casa em um abrigo e investigue a infecção que mudou o mundo. Quando a luz desaparecer, o silêncio também vai embora.</p><p class="lp-intro-footnote">Uma campanha de sobrevivência vista de cima. Três dias. Uma história sobre o que significa continuar humano.</p></div>
      </section>

      <section class="lp-pillars lp-container" aria-label="Três maneiras de sobreviver">
        <article class="lp-pillar"><div class="lp-pillar-icon">${icons.sun}</div><p class="lp-eyebrow">ENQUANTO HÁ LUZ</p><h3>Explore.</h3><p>Busque madeira, alimento e combustível. Descubra rotas pela vizinhança e fique de olho no relógio. Voltar faz parte da expedição.</p><span class="lp-pillar-footer">O tempo é um recurso.</span></article>
        <article class="lp-pillar"><div class="lp-pillar-icon">${icons.moon}</div><p class="lp-eyebrow">DEPOIS DO PÔR DO SOL</p><h3>Resista.</h3><p>Reforce as barricadas, renove o alho e mantenha o gerador. O que você preparou durante o dia define quanto a casa pode suportar.</p><span class="lp-pillar-footer">Cada tábua conta.</span></article>
        <article class="lp-pillar"><div class="lp-pillar-icon">${icons.science}</div><p class="lp-eyebrow">ALÉM DAS CERTEZAS</p><h3>Compreenda.</h3><p>Reúna descobertas, estude o bacilo e preencha seu diário. Há perguntas que uma arma não responde. E pessoas que você ainda não conhece.</p><span class="lp-pillar-footer">Nem tudo é o que parece.</span></article>
      </section>

      <section class="lp-world" aria-labelledby="lp-world-title">
        <div class="lp-container">
          <div class="lp-section-heading"><div><p class="lp-eyebrow">UM MUNDO FEITO À MÃO</p><h2 id="lp-world-title">A beleza do que <em>restou.</em></h2></div><p>Ruas desertas. Janelas fechadas.<br>Uma luz que insiste em continuar acesa.</p></div>
          <figure class="lp-art-panorama"><img src="${base}art/hero-scene.svg" alt="Arte original da vizinhança de Neville, com sua casa iluminada entre árvores e ruas desertas" loading="lazy"><figcaption><span>CIMARRON STREET</span><span>Arte original do projeto</span></figcaption></figure>
          <div class="lp-world-grid">
            <figure class="lp-world-figure">${neighborhoodDrawing()}<figcaption><div><span class="lp-eyebrow">A VIZINHANÇA</span><h3>Conheça seus caminhos.</h3></div><p>Biblioteca, clínica, mercado e garagem. Cada lugar oferece uma razão para sair do abrigo.</p></figcaption></figure>
            <figure class="lp-world-figure lp-world-science">${microscopeDrawing()}<figcaption><div><span class="lp-eyebrow">A INVESTIGAÇÃO</span><h3>Questione suas certezas.</h3></div><p>Seu caderno reúne pistas e descobertas. Compreender a infecção é parte da jornada.</p></figcaption></figure>
          </div>
        </div>
      </section>

      <section class="lp-controls-section lp-container" id="lp-controls" aria-labelledby="lp-controls-title">
        <div class="lp-controls-heading"><p class="lp-eyebrow">ANTES DE SAIR DE CASA</p><h2 id="lp-controls-title">Seu primeiro<br><em>amanhecer.</em></h2><p>Aproxime-se dos objetos para interagir. A indicação na tela mostra o que pode ser feito. Explore, mas reserve tempo para voltar.</p><div class="lp-headphone-note">${icons.speaker}<span>Use fones para sentir a atmosfera.<br>O som é opcional.</span></div></div>
        <div class="lp-control-table" aria-label="Controles por teclado e mouse">
          <div class="lp-control-row"><span>Mover</span><div class="lp-key-group"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd><span class="lp-control-or">ou setas</span></div></div>
          <div class="lp-control-row"><span>Mirar</span><div><span class="lp-control-word">Mouse</span></div></div>
          <div class="lp-control-row"><span>Atacar</span><div><span class="lp-control-word">Clique / espaço</span></div></div>
          <div class="lp-control-row"><span>Trocar estaca / pistola</span><div><kbd>Q</kbd></div></div>
          <div class="lp-control-row"><span>Correr</span><div><kbd class="lp-key-wide">Shift</kbd></div></div>
          <div class="lp-control-row"><span>Interagir / coletar</span><div><kbd>E</kbd></div></div>
          <div class="lp-control-row"><span>Consultar o diário</span><div><kbd>J</kbd></div></div>
          <div class="lp-control-row"><span>Ver o mapa</span><div><kbd>M</kbd></div></div>
          <div class="lp-control-row"><span>Pausar</span><div><kbd class="lp-key-wide">Esc</kbd></div></div>
          <p class="lp-touch-note"><kbd>R</kbd> usa um remédio · <kbd>F</kbd> consome alimento.<br>No celular e no tablet, use os controles de toque na tela.</p>
        </div>
      </section>

      <section class="lp-book-note" aria-labelledby="lp-book-title"><div class="lp-container lp-book-grid"><div class="lp-book-emblem" aria-hidden="true">${sunMark}</div><div><p class="lp-eyebrow">DAS PÁGINAS PARA AS RUAS</p><h2 id="lp-book-title">Uma história sobre sobreviver.<br><em>E sobre enxergar o outro.</em></h2><p>Inspirado no romance <cite>Eu Sou a Lenda</cite>, de Richard Matheson, Último Amanhecer coloca a rotina do abrigo, a pesquisa e a solidão no centro da experiência. O encontro com um cão e a chegada de Ruth abrem espaço para algo além da próxima noite.</p><p class="lp-adaptation-note">Adaptação livre: os acontecimentos são condensados em três dias e as escolhas levam a desfechos criados para o jogo. A experiência contém revelações sobre os temas do livro.</p></div></div></section>

      <section class="lp-faq-section lp-container" aria-labelledby="lp-faq-title"><div><p class="lp-eyebrow">ANTES DE COMEÇAR</p><h2 id="lp-faq-title">Algumas <em>respostas.</em></h2></div><div class="lp-faq-list">
        <details><summary>Preciso instalar alguma coisa?<span aria-hidden="true">+</span></summary><p>Não. O jogo funciona no navegador. Clique em “Jogar agora” para iniciar a campanha. Em computadores, use teclado e mouse; em celulares e tablets, use os controles de toque.</p></details>
        <details><summary>Meu progresso fica salvo?<span aria-hidden="true">+</span></summary><p>O progresso é guardado neste navegador, quando o armazenamento local está disponível. Volte ao site e escolha “Continuar jornada”. Limpar os dados do navegador ou mudar de dispositivo não transfere essa partida.</p></details>
        <details><summary>Preciso ter lido o livro?<span aria-hidden="true">+</span></summary><p>Não é necessário. O diário apresenta o contexto e as descobertas durante a campanha. O jogo revela temas e elementos do romance, mas seus desfechos são uma releitura. Ler a obra amplia a experiência.</p></details>
        <details><summary>Qual modo de jogo devo escolher?<span aria-hidden="true">+</span></summary><p>O modo História oferece mais tempo e reduz o dano recebido, para explorar e acompanhar a narrativa com mais tranquilidade. O modo Sobrevivência traz o desafio padrão de recursos, combate e preparação do abrigo.</p></details>
        <details><summary>Posso jogar sem som ou fazer uma pausa?<span aria-hidden="true">+</span></summary><p>Sim. As informações essenciais também aparecem na tela, e você pode pausar a partida. O jogo oferece controles de áudio e redução de movimento para ajustar a experiência.</p></details>
      </div></section>

      <section class="lp-project lp-container" id="lp-project" aria-labelledby="lp-project-title"><div><p class="lp-eyebrow">O PROJETO</p><h2 id="lp-project-title">Cada detalhe.<br><em>Cada etapa.</em></h2><p>Da leitura do romance às decisões de jogo: acompanhe a adaptação, o planejamento e o desenvolvimento.</p></div><div class="lp-project-details"><div class="lp-project-specs"><div><span>MOTOR</span><strong>Excalibur</strong></div><div><span>PLATAFORMA</span><strong>Navegador</strong></div><div><span>ARTE E ÁUDIO</span><strong>Originais</strong></div><div><span>IDIOMA</span><strong>Português</strong></div></div><div class="lp-project-links"><a href="${base}cronograma.html">Cronograma do projeto<span>Diagrama de Gantt</span></a><a href="https://github.com/DevArthur16/eu-sou-a-lenda-ultimo-amanhecer" target="_blank" rel="noopener noreferrer">Repositório do projeto<span>Código, documentação e commits</span></a></div></div></section>

      <section class="lp-final-cta" aria-labelledby="lp-final-title"><div class="lp-final-horizon" aria-hidden="true"></div><div class="lp-container"><p class="lp-eyebrow">AINDA HÁ LUZ</p><h2 id="lp-final-title">Faça valer<br><em>o próximo amanhecer.</em></h2><button class="lp-button lp-button-primary" type="button" data-play="${hasSave ? 'continue' : 'new'}">${icons.play}<span>${hasSave ? 'Continuar jornada' : 'Começar a jornada'}</span></button><p>Uma casa. Três dias. A sua escolha.</p></div></section>

      <footer class="lp-footer lp-container"><a class="lp-brand" href="#lp-top">${sunMark}<span>ÚLTIMO<br><strong>AMANHECER</strong></span></a><p>Uma adaptação livre de <cite>Eu Sou a Lenda</cite>, de Richard Matheson.<br>Desenvolvido com Excalibur. Arte e áudio originais.</p><a class="lp-footer-top" href="#lp-top">Voltar ao início</a></footer>
    </main>`;

  root.querySelectorAll<HTMLButtonElement>('[data-play]').forEach(button => {
    button.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'auto' });
      onPlay(button.dataset.play === 'continue');
    });
  });

  const menuButton = root.querySelector<HTMLButtonElement>('[data-menu]');
  const nav = root.querySelector<HTMLElement>('#lp-nav');
  menuButton?.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(open));
    nav?.classList.toggle('is-open', open);
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    menuButton?.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
  }));
}
