# Arquitetura do jogo

**Eu Sou a Lenda: Último Amanhecer** é uma aplicação estática em TypeScript. O site de apresentação, a campanha e o cronograma são entregues como arquivos que podem ser hospedados no GitHub Pages. A simulação acontece no navegador; não existe servidor de partidas, conta de jogador ou sincronização de progresso entre dispositivos.

Esta documentação descreve os módulos implementados no código-fonte. Os resultados de testes, o estado da publicação e as evidências de conclusão devem ser consultados separadamente em [avaliação](avaliacao.md), [tarefas](tarefas.json) e no histórico Git.

## Visão dos componentes

| Módulo | Responsabilidade |
| --- | --- |
| [`src/main.ts`](../src/main.ts) | Inicializa o site, faz importação dinâmica do runtime ao jogar, evita inicializações simultâneas e apresenta recuperação de erro de carregamento. |
| [`src/ui/landing.ts`](../src/ui/landing.ts) | Apresentação, controles, contexto literário, links do projeto e botões de início/continuação. |
| [`src/game/runtime.ts`](../src/game/runtime.ts) | Integra Excalibur, entrada, simulação, interface, modais, eventos, áudio e armazenamento local. |
| [`src/game/model.ts`](../src/game/model.ts) | Define o estado e as regras: recursos, combate, relógio, inimigos, oficina, investigação, cão, Ruth e desfechos. |
| [`src/game/world.ts`](../src/game/world.ts) | Define mapa, coordenadas, loot, obstáculos, colisão, linha de visão, A* e geração determinística de vegetação. |
| [`src/game/renderer.ts`](../src/game/renderer.ts) | Desenha mundo, câmera, iluminação, efeitos, objetivos e mapas a partir do estado. |
| [`src/art/painter.ts`](../src/art/painter.ts) | Primitivas de arte original: solo, construções, árvores, carros, pessoas, cão, itens e atmosfera. |
| [`src/game/audio.ts`](../src/game/audio.ts) | Sintetiza efeitos e ambiência com Web Audio; gerencia volume, silêncio e encerramento. |
| [`src/game/story.ts`](../src/game/story.ts) | Mantém textos originais do diário, referências literárias e textos dos desfechos. |
| [`scripts/render-schedule.mjs`](../scripts/render-schedule.mjs) | Gera o Gantt estático e autocontido a partir das tarefas. |
| [`scripts/github-publish.mjs`](../scripts/github-publish.mjs) | Publica commits e configura Pages/Projects quando houver uma sessão GitHub CLI autorizada. |

```mermaid
flowchart TD
    Main["main.ts"] --> Site["Site de apresentação"]
    Site --> Runtime["GameRuntime"]
    Runtime <--> Engine["Excalibur Engine e Scene"]
    Runtime -->|"Entrada e tempo"| Model["Modelo da campanha"]
    Model -->|"Estado e eventos"| Runtime
    Model --> World["Mapa e navegação"]
    Engine -->|"Canvas do Actor"| Renderer["WorldRenderer"]
    Runtime -->|"Estado atual"| Renderer
    Renderer --> Art["Arte original"]
    Runtime --> UI["Interface e armazenamento local"]
    Runtime --> Audio["Soundscape"]
```

## Uso do Excalibur

O runtime cria um `ex.Engine` com resolução lógica de **1280 × 720**, limite de 60 FPS e um `SurvivalScene`. A cena possui um `ex.Actor` no plano de coordenadas da tela, com um gráfico `ex.Canvas` de redesenho contínuo. O contexto Canvas 2D do Excalibur garante compatibilidade com dispositivos sem WebGL. O callback da cena chama o runtime a cada atualização; o gráfico delega o desenho ao `WorldRenderer`.

O Excalibur fornece o ciclo de vida, a cena, o ator de apresentação e o contexto de desenho. Os inimigos e os recursos são estruturas do modelo, desenhadas pelo renderer; não são anunciados como dezenas de atores físicos independentes do motor. Colisão e navegação são regras próprias em `world.ts`. Essa escolha mantém a simulação testável no Node, sem exigir DOM, WebGL ou áudio para testar recursos e progressão.

A resolução lógica é estável. O CSS dimensiona o canvas na interface, e as coordenadas do ponteiro são convertidas do retângulo exibido para o espaço lógico antes de serem convertidas para o mundo. O mapa tem **2560 × 2048 unidades**. O renderer controla uma câmera independente que acompanha Neville e respeita os limites desse mapa. Terreno, vias, construções estáticas, carros e árvores são desenhados em caches reutilizados; personagens, abrigo, luz e efeitos permanecem dinâmicos.

## Estado, entrada e eventos

`GameState` é a fonte de verdade da campanha. Ele contém os atributos do jogador, inventário, defesas, investigação, dia e horário, personagens, inimigos, itens coletados, registros do diário, efeitos transitórios e estatísticas. As operações de renderização leem esse estado; não calculam a vitória nem debitam recursos.

O runtime agrega teclado, mouse e controles de toque no contrato `Input`. Esse objeto informa direção, mira, corrida, ataque, interação, troca de arma, alimentação, medicamento e esquiva. A função `step(state, input, delta)` aplica as regras e produz uma fila de eventos.

Cada passo da simulação é limitado a **0,05 segundo**. O runtime subdivide o tempo de cada frame em passos desse tamanho, até um limite de recuperação de **0,25 segundo**, para preservar o ritmo em dispositivos mais lentos. Entradas pontuais são aplicadas apenas no primeiro passo. Não há avanço retroativo de tempo ao voltar a uma aba: ao perder foco ou ficar oculta, a interface pausa a partida. Enquanto um modal de pausa, mapa, diário, oficina ou diálogo estiver aberto, o runtime deixa de chamar a simulação.

Eventos como `toast`, `sound`, `chapter`, `workshop`, `ruth`, `save`, `ending` e `diary` comunicam consequências ao runtime. A fila é consumida e esvaziada, separando a regra que aconteceu da maneira como ela aparece na tela ou no som. Isso também permite verificar a regra sem executar seus efeitos de interface.

## Mapa, colisão e navegação

O bairro é definido por dados: construções, vias, carros, itens e posições narrativas. As construções comuns são obstáculos sólidos; o abrigo possui paredes separadas e uma passagem transitável. A casa tem interior desenhado e redução de opacidade do telhado quando Neville está dentro. A versão não implementa interiores navegáveis para todos os prédios do mapa.

`move` divide deslocamentos longos em passos de até aproximadamente oito unidades, testando os eixos separadamente. Assim, um personagem pode deslizar ao longo de uma parede sem atravessá-la. Os carros usam caixas aproximadas alinhadas aos eixos; não se utiliza uma simulação física de carro rotacionado. Os limites externos também são obstáculos.

`lineClear` amostra o segmento entre dois pontos e consulta os obstáculos. Ataques e projéteis usam essa informação para não alcançar alvos por trás de paredes. A trajetória de uma bala também é verificada entre a posição anterior e a nova posição, reduzindo a chance de atravessar um alvo entre frames.

A IA usa A* sobre uma malha fixa de células de 40 unidades quando não há trajeto direto livre. A busca possui limite de expansão e os caminhos são recalculados em intervalos, em vez de executar uma busca completa em cada frame. Uma força simples de separação reduz o empilhamento de inimigos. A quantidade simultânea é limitada a **28**.

## Ciclo de sobrevivência e economia

O dia da campanha aumenta no amanhecer, às 06:00, e não à meia-noite. A noite começa às 18:00. O modelo diferencia os modos `story` e `survival`; o primeiro oferece mais tempo diurno e reduz o dano recebido.

Os sete recursos do inventário são madeira, alimento, medicamento, combustível, alho, amostra e munição. Cada ponto de coleta tem um identificador estável. `lootTaken` impede que o mesmo recurso seja recebido novamente, inclusive após salvar e retomar. A busca tem um pequeno tempo de execução e é cancelada se Neville se afastar.

As operações da oficina exigem proximidade do abrigo e verificam o custo completo antes de debitar itens. As ações implementadas são reforçar barricadas, abastecer o gerador, renovar alho, pesquisar, melhorar a estaca, descansar, alimentar-se e usar medicamento. Limites máximos impedem gastar recursos em operações sem efeito útil.

A investigação tem três etapas e exige o manual encontrado na biblioteca. Cada etapa consome duas amostras e um combustível. Concluir a investigação não termina a história automaticamente: o encontro e a escolha narrativa são condições distintas.

À noite, o modelo cria novas ameaças, reduz o combustível e a eficácia do alho, e aplica pressão à entrada do abrigo. As barricadas protegem o limiar enquanto mantêm resistência. A iluminação do gerador não é descrita como uma cura nem como uma arma de raios ultravioleta; seu efeito defensivo é uma abstração da campanha.

## Combate, personagens e narrativa

A estaca verifica alcance, direção da mira, intervalo e linha de visão. Ela consome fôlego. A pistola consome cartuchos, produz projéteis e gera ruído que altera a resposta dos inimigos. Dano ao jogador cria um intervalo temporário de invulnerabilidade, evitando receber dano em todo frame enquanto houver contato.

O encontro com o cão é uma interação de confiança, limitada a uma alimentação por dia. Ele não é um companheiro de combate. Ruth aparece a partir do terceiro dia. A função de decisão considera a escolha de escutar e o nível de pesquisa para selecionar o desfecho de compreensão; resistência, falta de compreensão e esgotamento do período da campanha levam ao desfecho de lenda. Saúde esgotada produz derrota.

`story.ts` mantém os textos separados da implementação. Cada entrada do diário declara sua inspiração com capítulos e páginas do PDF fornecido e identifica o texto como criação desta adaptação. A campanha condensa os acontecimentos em três dias e oferece finais alternativos. Não promete reproduzir a cronologia integral ou o desfecho literal do romance; veja [adaptação literária](adaptacao-literaria.md).

## Desenho e desempenho

O `WorldRenderer` pré-desenha o solo e a infraestrutura estática em um canvas do tamanho do mundo. Cada quadro utiliza a região correspondente à câmera, evitando reconstruir texturas estáticas continuamente. Construções, árvores e itens distantes são descartados do desenho por verificações de distância ou limites.

As figuras móveis são ordenadas pela coordenada vertical para criar sobreposição coerente. Telhados, carros, vegetação, personagens e objetos são desenhados com as funções autorais de `painter.ts`. Detalhes da fachada, madeira, lâmpadas e interior do abrigo são complementados pelo renderer.

A noite usa um canvas auxiliar com composição de transparência: uma camada escura recebe áreas de luz ao redor do jogador, da direção de sua lanterna e do abrigo abastecido. O renderer acrescenta vinheta, mudança de cor no entardecer, poeira, partículas, arco de ataque e impacto. A opção de redução de movimento desativa tremor e movimento atmosférico e remove a suavização dinâmica da câmera.

O minimapa e o mapa completo são desenhados a partir das mesmas coordenadas do mundo. Ambos indicam Neville e o objetivo; o mapa completo mostra recursos ainda disponíveis. A orientação fora da tela usa a posição do objetivo calculada pelo modelo, evitando uma segunda lógica de progressão na interface.

## Áudio e acessibilidade

`Soundscape` usa osciladores, ruído sintetizado, filtros e envelopes de volume do Web Audio. Não carrega samples ou músicas de terceiros. Existe uma ambiência contínua e efeitos específicos para ações; volume e silêncio são controláveis.

O contexto de áudio é inicializado ou retomado após uma interação do jogador. Ao sair do jogo, o runtime encerra o motor, o contexto de áudio, os timers e os ouvintes registrados com `AbortController`, evitando duplicação de controles e sons ao iniciar outra campanha.

A interface usa HTML para botões, inventário, objetivos, mensagens e modais. Os controles têm nomes acessíveis, mensagens usam regiões de status, e os modais mantêm o foco de teclado. Retomar direciona o foco ao canvas. A opção de redução de movimento considera a preferência do sistema quando não há configuração local persistida.

O controle de toque possui joystick de movimento e botões de ação. Sem uma posição recente do mouse, o runtime usa a direção de movimento e uma assistência de mira próxima para o ataque por toque. Isso não equivale a suporte a gamepad ou a uma configuração completa de remapeamento de teclas.

## Persistência

O save utiliza a chave `ultimo-amanhecer-save-v1` no `localStorage`. Configurações de volume, silêncio e movimento usam uma chave separada. O runtime salva em ações relevantes, em intervalos durante o jogo e ao sair para o site.

`serialize` omite fila de eventos, partículas, projéteis, busca em andamento e rotas calculadas. Esses dados transitórios não devem ser repetidos depois de carregar. `loadSave` valida versão, estrutura, números finitos, limites e valores enumerados usados pela simulação; arquivos ausentes, incompatíveis ou inválidos são recusados. Após a carga, caminhos são reconstruídos e o jogador recebe uma proteção breve.

Erros de acesso ao armazenamento são tratados para manter a partida utilizável. O save pertence ao navegador e à origem do site: outro navegador, outro domínio ou a limpeza de dados não compartilham esse progresso. Não há transmissão de saves para um servidor.

## Cronograma e publicação

`docs/tarefas.json` é a fonte de planejamento. O gerador abaixo incorpora os dados em um HTML sem dependências externas:

```sh
node scripts/render-schedule.mjs
```

Ele deve ser executado antes de `vite build`, para que o Vite copie `public/cronograma.html` atualizado para `dist/`. A página oferece busca, filtros, detalhes, dependências, exportação CSV e porcentagem de conclusão calculada somente pelos estados. Campos opcionais `actual_start` e `actual_end` podem registrar datas ISO 8601 com fuso; a faixa de execução só é desenhada quando ambos são válidos. Estimativas de horas nunca se tornam horas efetivamente trabalhadas por inferência.

O site usa uma base relativa no Vite para funcionar tanto na raiz quanto em um subdiretório do Pages. Os workflows instalam pelo lockfile, verificam tipos, executam os testes e compilam antes de publicar. O script GitHub exige destino explícito, preserva remotes e histórico e distingue configuração do Pages de deploy confirmado. Os detalhes operacionais estão em [publicação](publicacao.md).

## Testes e limites de verificação

[`tests/model.test.ts`](../tests/model.test.ts) usa `node:test` e `assert`, executados por `tsx`. Os cenários cobrem transições do relógio, recursos da pesquisa, acesso à bancada, desfechos, consumíveis, coleta única, cão, colisão, navegação A*, armas, redução de dano e validação de saves. Os testes exercitam o modelo sem depender de um navegador.

A verificação de tipos não comprova a composição visual; os testes de regras não comprovam uma partida manual completa. Layout, entrada real, áudio, menus e o site publicado exigem observação em navegador. O roteiro e o registro de evidências estão em [avaliação](avaliacao.md). A aplicação não contém multiplayer, serviço de contas, backend de saves ou editor de mapas; o escopo é uma campanha local completa e publicável como site estático.
