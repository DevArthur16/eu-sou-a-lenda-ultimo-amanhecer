# Cronograma de desenvolvimento

**Projeto:** Eu Sou a Lenda: Último Amanhecer  
**Data-base:** 5 de dezembro de 2026  
**Fuso:** America/Manaus (UTC−4)

Este é o planejamento da execução. As barras representam estimativas de início e término, incluindo trabalho paralelo; não afirmam que essas horas já foram trabalhadas. A evidência de execução é o histórico Git, os resultados de validação e o campo `evidence` de cada tarefa. A publicação depende da autenticação e das permissões do GitHub.

A fonte editável é [tarefas.json](tarefas.json). A versão [tarefas.csv](tarefas.csv) pode ser aberta em uma planilha. O script [github-publish.mjs](../scripts/github-publish.mjs) cria issues e campos no GitHub Projects a partir do JSON. O CSV não pressupõe importação nativa pelo Projects.

## Situação documentada da execução

| Estado | Tarefas | Quantidade |
| --- | --- | --- |
| Concluídas | T01–T32 | 32 |
| Em andamento | T37 | 1 |
| Bloqueadas por acesso ao GitHub | T33–T36 | 4 |
| Pendentes | — | 0 |

**Conclusão documentada: 32 de 37 tarefas (86%, arredondado).** Implementação, QA visual, documentação, build e pacote foram concluídos dentro dos limites de `docs/validacao.md`. A entrega da prévia jogável está em andamento; as quatro etapas do GitHub aguardam autenticação.

A sessão confirmou 24 testes aprovados. `tests/campaign.test.ts` concluiu a campanha em modo Sobrevivência, com entradas normais, sem teleporte, manipulação do relógio, injeção de recursos, remoção de inimigos ou invulnerabilidade. O resultado foi **595,9 segundos simulados, 41 eliminações e saúde mínima 54**. Isso comprova a estratégia testada na simulação; não é uma medição de horas de trabalho nem uma afirmação de partida manual completa.

O GitHub está conectado à conta **DevArthur16**, mas a integração disponível não cria repositórios, Pages ou Projects. A CLI está sem autenticação e a tentativa de criação pelo navegador chegou à tela de login. Por isso, as tarefas de publicação continuam bloqueadas; a presença de scripts e workflows não equivale a uma publicação realizada.

As posições e durações das barras abaixo continuam sendo a **linha-base planejada**. Seus marcadores indicam o andamento documentado: `done` = concluída, `active` = em andamento e `crit` = bloqueada. Não foram acrescentados horários reais de início ou término.

## Diagrama de Gantt

```mermaid
gantt
    title Último Amanhecer — planejamento de 05/12/2026
    dateFormat YYYY-MM-DD HH:mm
    axisFormat %H:%M
    todayMarker off
    section Pesquisa
    T01 Ler integralmente o romance anexado :done, t01, 2026-12-05 17:15, 30m
    T02 Definir a adaptação e o escopo da campanha :done, t02, 2026-12-05 17:45, 15m
    section Planejamento
    T03 Criar cronograma, tarefas e critérios de aceite :done, t03, 2026-12-05 17:15, 30m
    section Engenharia
    T04 Iniciar repositório e política de commits :done, t04, 2026-12-05 17:15, 10m
    T05 Preparar Excalibur, TypeScript e build :done, t05, 2026-12-05 17:25, 20m
    section Arte
    T06 Definir identidade visual e paleta :done, t06, 2026-12-05 18:00, 10m
    T07 Desenhar cenário, edifícios e vegetação :done, t07, 2026-12-05 18:10, 35m
    T08 Desenhar personagens, recursos e efeitos :done, t08, 2026-12-05 18:10, 35m
    T09 Desenhar capa e ícone do site :done, t09, 2026-12-05 18:10, 25m
    section Jogo
    T10 Implementar estado de jogo e campanha :done, t10, 2026-12-05 18:00, 20m
    T11 Construir mapa, câmera e colisões :done, t11, 2026-12-05 18:20, 25m
    T12 Implementar movimento e interação :done, t12, 2026-12-05 18:45, 15m
    T13 Implementar coleta e inventário :done, t13, 2026-12-05 19:00, 20m
    T14 Implementar combate e dano :done, t14, 2026-12-05 19:00, 25m
    T15 Implementar IA e pressão inimiga :done, t15, 2026-12-05 19:25, 25m
    T16 Implementar relógio, dia e noite :done, t16, 2026-12-05 18:45, 20m
    T17 Implementar abrigo, oficina e defesa :done, t17, 2026-12-05 19:20, 30m
    section Narrativa
    T18 Implementar pesquisa e diário :done, t18, 2026-12-05 19:20, 25m
    T19 Implementar Ruth, escolhas e desfechos :done, t19, 2026-12-05 19:45, 25m
    section Jogo
    T20 Integrar arte, animações e atmosfera :done, t20, 2026-12-05 19:50, 25m
    section Interface
    T21 Criar efeitos sonoros e controles de áudio :done, t21, 2026-12-05 19:50, 20m
    T22 Implementar HUD, tutorial e pausa :done, t22, 2026-12-05 20:10, 25m
    T23 Implementar salvamento local e retomada :done, t23, 2026-12-05 20:10, 20m
    T24 Adaptar controles de toque e acessibilidade :done, t24, 2026-12-05 20:35, 20m
    section Site
    T25 Construir site de apresentação e acesso ao jogo :done, t25, 2026-12-05 18:45, 45m
    T26 Integrar cronograma e documentação ao site :done, t26, 2026-12-05 19:30, 20m
    section Qualidade
    T27 Escrever testes de regras e progressão :done, t27, 2026-12-05 20:30, 30m
    T28 Validar jogo no navegador e responsividade :done, t28, 2026-12-05 20:55, 25m
    T29 Corrigir falhas e equilibrar a campanha :done, t29, 2026-12-05 21:20, 25m
    section Entrega
    T30 Consolidar documentação e evidências :done, t30, 2026-12-05 21:45, 15m
    T31 Executar build final e empacotar entrega :done, t31, 2026-12-05 22:00, 15m
    T32 Conferir commits e rastreabilidade :done, t32, 2026-12-05 22:15, 10m
    section Publicação
    T33 Autenticar GitHub e publicar o repositório :crit, t33, 2026-12-05 22:25, 10m
    T34 Publicar e verificar GitHub Pages :crit, t34, 2026-12-05 22:35, 15m
    T35 Criar GitHub Projects e popular tarefas :crit, t35, 2026-12-05 22:35, 20m
    T36 Configurar Roadmap e conferir Gantt :crit, t36, 2026-12-05 22:55, 10m
    section Entrega
    T37 Entregar links, código e instruções :active, t37, 2026-12-05 23:05, 10m
```

## Dependências e critérios de aceite

| ID | Entrega | Estado | Dependências | Aceite |
| --- | --- | --- | --- | --- |
| T01 | Ler integralmente o romance anexado | Concluída | — | Ler os 21 capítulos e registrar as quatro partes do PDF de 148 páginas. Referenciar páginas do PDF nas notas de adaptação sem redistribuir o livro. |
| T02 | Definir a adaptação e o escopo da campanha | Concluída | T01 | Relacionar mecânicas a Neville, à pesquisa, ao abrigo, a Ruth e à inversão do monstro. Distinguir alterações de gameplay e acontecimentos do romance. |
| T03 | Criar cronograma, tarefas e critérios de aceite | Concluída | — | Entregar JSON, CSV e Gantt com todas as etapas e dependências. Separar planejamento, evidências de execução e bloqueios externos. |
| T04 | Iniciar repositório e política de commits | Concluída | — | Configurar branch main, .gitignore e identidade de autoria transparente. Registrar commits incrementais de etapas efetivamente implementadas. |
| T05 | Preparar Excalibur, TypeScript e build | Concluída | T04 | Fixar dependências e incluir lockfile reproduzível. Disponibilizar comandos dev, typecheck, test e build. |
| T06 | Definir identidade visual e paleta | Concluída | T02 | Estabelecer direção visual coerente com subúrbio abandonado e ameaça noturna. Usar apenas arte original desenhada ou assets identificados de itch.io. |
| T07 | Desenhar cenário, edifícios e vegetação | Concluída | T06 | Desenhar ruas, casas, carros, árvores e detalhes de decadência. Documentar origem e arquivo-fonte de cada categoria de asset. |
| T08 | Desenhar personagens, recursos e efeitos | Concluída | T06 | Representar Neville, vampiros e personagens necessários à campanha. Distinguir recursos e estados de interação visualmente. |
| T09 | Desenhar capa e ícone do site | Concluída | T06 | Entregar ilustração original de abertura e favicon. Manter legibilidade dos textos sobre a composição visual. |
| T10 | Implementar estado de jogo e campanha | Concluída | T02, T05 | Centralizar regras, inventário e progressão em estado consistente. Definir estados de menu, jogo, pausa, derrota e conclusão. |
| T11 | Construir mapa, câmera e colisões | Concluída | T10 | Explorar um mapa com marcos reconhecíveis e abrigo localizável. Impedir atravessar obstáculos sólidos e sair dos limites. |
| T12 | Implementar movimento e interação | Concluída | T11 | Mover, correr e interagir por controles documentados. Respeitar distância de interação e impedir entrada de jogo durante menus. |
| T13 | Implementar coleta e inventário | Concluída | T12 | Coletar recursos com retorno visual e uso posterior. Evitar duplicação de loot e recursos negativos. |
| T14 | Implementar combate e dano | Concluída | T12 | Oferecer ataque com alcance, intervalo e retorno visual. Aplicar dano, proteção temporária e derrota de maneira consistente. |
| T15 | Implementar IA e pressão inimiga | Concluída | T14 | Inimigos perseguem, atacam e respeitam obstáculos relevantes. Controlar população e dificuldade para preservar desempenho e legibilidade. |
| T16 | Implementar relógio, dia e noite | Concluída | T11 | Exibir horário e sinalizar a transição para o anoitecer. Alterar iluminação, risco e progressão conforme o período. |
| T17 | Implementar abrigo, oficina e defesa | Concluída | T13, T16 | Permitir reparar ou reforçar defesas consumindo os recursos corretos. Expor o efeito do gerador e da preparação na sobrevivência. |
| T18 | Implementar pesquisa e diário | Concluída | T13 | Transformar amostras e investigação em progressão verificável. Apresentar registros autorais com relação clara ao romance. |
| T19 | Implementar Ruth, escolhas e desfechos | Concluída | T18 | Integrar o encontro narrativo à campanha e à investigação. Entregar desfechos coerentes e explicar liberdades da adaptação. |
| T20 | Integrar arte, animações e atmosfera | Concluída | T07, T08, T15, T16 | Integrar assets ao mapa e distinguir ameaça, abrigo e itens. Produzir feedback de movimento, ataque, coleta e mudança de período. |
| T21 | Criar efeitos sonoros e controles de áudio | Concluída | T14 | Produzir sons originais e permitir silenciar a experiência. Iniciar áudio somente após interação do usuário. |
| T22 | Implementar HUD, tutorial e pausa | Concluída | T17, T18, T19 | Expor saúde, tempo, recursos e objetivo atual com boa legibilidade. Explicar controles e permitir pausar ou reiniciar a campanha. |
| T23 | Implementar salvamento local e retomada | Concluída | T10, T19 | Salvar progresso relevante e permitir continuar uma partida válida. Tratar dados ausentes, incompatíveis ou corrompidos sem travar o jogo. |
| T24 | Adaptar controles de toque e acessibilidade | Concluída | T22 | Entregar controles de toque ou informar limites reais de suporte. Permitir navegação dos menus por teclado, contraste e redução de efeitos. |
| T25 | Construir site de apresentação e acesso ao jogo | Concluída | T05, T09 | Apresentar proposta, controles, créditos e relação com o livro. Abrir o jogo no navegador e adaptar layout para telas menores. |
| T26 | Integrar cronograma e documentação ao site | Concluída | T03, T25 | Disponibilizar cronograma e arquivos de documentação acessíveis. Mostrar estado real das etapas e links remotos apenas quando existentes. |
| T27 | Escrever testes de regras e progressão | Concluída | T13, T14, T16, T17, T19, T23 | Verificar invariantes de recursos, ciclo, vitória, derrota e persistência. Incluir casos de borda que possam comprometer a campanha. |
| T28 | Validar jogo no navegador e responsividade | Concluída | T20, T21, T24, T25 | Jogar os fluxos disponíveis, conferir console e inspecionar a tela. Verificar inicialização, controles, pausa, reinício e layout estreito. |
| T29 | Corrigir falhas e equilibrar a campanha | Concluída | T27, T28 | Resolver falhas observadas em navegação, combate e progressão. Confirmar que a campanha é compreensível, alcançável e reiniciável. |
| T30 | Consolidar documentação e evidências | Concluída | T29 | Documentar execução, arquitetura, comandos, assets e limitações. Atualizar status das tarefas somente com evidências verificadas. |
| T31 | Executar build final e empacotar entrega | Concluída | T30 | Executar typecheck, testes e build finais do mesmo código entregue. Gerar pacote utilizável sem incluir PDF, credenciais ou dependências temporárias. |
| T32 | Conferir commits e rastreabilidade | Concluída | T31 | Revisar histórico real e associar etapas às alterações. Preservar autoria e datas reais sem recriar evolução fictícia. |
| T33 | Autenticar GitHub e publicar o repositório | Bloqueada | T32 | Validar conta, proprietário e nome do repositório. Enviar commits sem sobrescrever trabalho remoto; depende de autenticação disponível. |
| T34 | Publicar e verificar GitHub Pages | Bloqueada | T33 | Habilitar Pages com GitHub Actions e executar workflow. Confirmar deploy bem-sucedido e acesso pelo endereço real do site. |
| T35 | Criar GitHub Projects e popular tarefas | Bloqueada | T03, T33 | Criar ou reutilizar projeto com issues, datas, status e dependências descritas. Vincular o projeto ao repositório e preservar itens existentes. |
| T36 | Configurar Roadmap e conferir Gantt | Bloqueada | T35 | Selecionar layout Roadmap e campos Start date e Target date. Conferir cronograma por datas; manter Gantt por horas na documentação. |
| T37 | Entregar links, código e instruções | Em andamento | T34, T36 | Fornecer jogo, site, repositório e projeto quando realmente disponíveis. Informar separadamente qualquer etapa ainda bloqueada e como retomá-la. |

## Commits reais conferidos

| Commit | Alteração registrada |
| --- | --- |
| `6e94497` | chore: inicia projeto Excalibur e registra escopo de adaptacao |
| `701e8a5` | docs: analisa os 21 capitulos e planeja 37 entregas rastreaveis |
| `ef2ec8f` | art: desenha bairro personagens e ilustracao original em Canvas e SVG |
| `4cfefb7` | feat: implementa sobrevivencia pesquisa combate e finais com 23 testes |
| `ed905a1` | feat: integra jogo Excalibur site editorial audio e cronograma interativo |
| `81e1c72` | fix: estabiliza renderizacao controles e HUD e valida campanha completa |
| `09ffef2` | docs: entrega guia licencas evidencias e downloads com historico Git |

O histórico preserva autores e datas reais. A página de entrega gera a lista completa a partir do HEAD de cada build, incluindo o fechamento documental posterior.

## Evidências por tarefa

### T01 — Ler integralmente o romance anexado

**Estado:** Concluída.

- Commit 701e8a5: docs/adaptacao-literaria.md registra leitura dos 21 capítulos, quatro partes e 148 páginas do PDF, com referências de páginas e distinção entre romance e adaptação.

### T02 — Definir a adaptação e o escopo da campanha

**Estado:** Concluída.

- Commits 6e94497 e 701e8a5: docs/visao.md e docs/adaptacao-literaria.md definem escopo e liberdades da adaptação.
- Commit 4cfefb7: src/game/story.ts reúne textos autorais, fontes literárias e desfechos alternativos.

### T03 — Criar cronograma, tarefas e critérios de aceite

**Estado:** Concluída.

- Commit 701e8a5: docs/tarefas.json, docs/tarefas.csv e docs/cronograma.md entregam 37 tarefas com dependências, planejamento e critérios de aceite.
- Validação local confirmou IDs únicos, ausência de ciclos e coerência das dependências com a linha-base.

### T04 — Iniciar repositório e política de commits

**Estado:** Concluída.

- Commits incrementais reais preservados desde 6e94497; git log e o bundle registram estrutura, livro/plano, arte, regras, integração, correções e documentação com autoria e datas originais.

### T05 — Preparar Excalibur, TypeScript e build

**Estado:** Concluída.

- Commit 6e94497: package.json, tsconfig.json e vite.config.ts preparam Excalibur, TypeScript e Vite.
- Commit 701e8a5: package-lock.json fixa a instalação reproduzível; package.json contém dev, typecheck, test e build.

### T06 — Definir identidade visual e paleta

**Estado:** Concluída.

- Commit ef2ec8f: docs/assets.md e src/art/painter.ts registram arte original, paleta e categorias desenhadas para o projeto.

### T07 — Desenhar cenário, edifícios e vegetação

**Estado:** Concluída.

- Commit ef2ec8f: src/art/painter.ts desenha solo, edifícios, árvores, carros e detalhes do bairro.
- Commit ed905a1: src/game/renderer.ts integra cenário, iluminação e detalhes do abrigo.

### T08 — Desenhar personagens, recursos e efeitos

**Estado:** Concluída.

- Commit ef2ec8f: src/art/painter.ts desenha Neville, vampiros, Ruth, cão e recursos.
- Commit ed905a1: renderer e runtime integram efeitos e indicações de interação.

### T09 — Desenhar capa e ícone do site

**Estado:** Concluída.

- Commit ef2ec8f: public/art/hero-scene.svg e public/art/favicon.svg contêm ilustrações originais.
- Commit ed905a1: src/ui/landing.ts integra a capa ao site.

### T10 — Implementar estado de jogo e campanha

**Estado:** Concluída.

- Commit 4cfefb7: src/game/model.ts implementa GameState, createGame, step, dificuldade, progressão e desfechos.
- Commit ed905a1: src/game/runtime.ts integra início, pausa, retomada, derrota e conclusão.

### T11 — Construir mapa, câmera e colisões

**Estado:** Concluída.

- Commit 4cfefb7: src/game/world.ts define mapa, obstáculos, colisões e navegação A*.
- Commit ed905a1: src/game/renderer.ts implementa câmera, mapa e minimapa; tests/model.test.ts verifica rotas e limites.

### T12 — Implementar movimento e interação

**Estado:** Concluída.

- Commit ed905a1: src/game/runtime.ts normaliza teclado, mouse e toque, e interrompe a simulação em modais.
- Commit 4cfefb7: nearestInteraction e move verificam proximidade e colisão.

### T13 — Implementar coleta e inventário

**Estado:** Concluída.

- Commit 4cfefb7: src/game/model.ts implementa busca, coleta, inventário e lootTaken.
- tests/model.test.ts verifica coleta única, cancelamento por distância e preservação após salvar.

### T14 — Implementar combate e dano

**Estado:** Concluída.

- Commit 4cfefb7: src/game/model.ts implementa estaca, pistola, custo, intervalo, linha de visão, dano e invulnerabilidade temporária.
- tests/model.test.ts cobre alcance/direção, paredes, munição e redução de dano.

### T15 — Implementar IA e pressão inimiga

**Estado:** Concluída.

- Commit 4cfefb7: modelo e world.ts implementam perseguição, cerco, navegação, separação e limite de 28 inimigos.
- tests/campaign.test.ts verifica a campanha com IA ativa, sem remover inimigos ou conceder invulnerabilidade.

### T16 — Implementar relógio, dia e noite

**Estado:** Concluída.

- Commit 4cfefb7: isNight e step implementam noite às 18h e contagem do dia no amanhecer às 6h.
- Commit ed905a1: HUD e renderer apresentam relógio, transições e iluminação; testes cobrem meia-noite, anoitecer e amanhecer.

### T17 — Implementar abrigo, oficina e defesa

**Estado:** Concluída.

- Commit 4cfefb7: craft implementa reparos, gerador, alho, pesquisa, melhoria e descanso com verificação de custos e proximidade.
- Commit ed905a1: runtime implementa a interface da bancada; testes verificam recursos e preservação das transições.

### T18 — Implementar pesquisa e diário

**Estado:** Concluída.

- Commit 4cfefb7: pesquisa exige manual e reagentes; story.ts contém diário autoral com fontes por capítulo/página.
- Commit ed905a1: runtime implementa o diário e as notificações de descoberta.

### T19 — Implementar Ruth, escolhas e desfechos

**Estado:** Concluída.

- Commit 4cfefb7: chooseRuth e ENDINGS implementam compreensão, lenda e derrota, distinguindo adaptação e romance.
- tests/model.test.ts verifica exigência de pesquisa e escolha; tests/campaign.test.ts chega a Ruth por deslocamento normal.

### T20 — Integrar arte, animações e atmosfera

**Estado:** Concluída.

- Commits ef2ec8f e ed905a1: painter, renderer e runtime integram arte original, personagens, partículas, ataque, iluminação e câmera.

### T21 — Criar efeitos sonoros e controles de áudio

**Estado:** Concluída.

- Commit ed905a1: src/game/audio.ts sintetiza efeitos e ambiência com Web Audio, sem samples externos.
- src/game/runtime.ts oferece volume/silêncio, início após interação e descarte do áudio ao sair.

### T22 — Implementar HUD, tutorial e pausa

**Estado:** Concluída.

- Commit ed905a1: runtime e src/ui/game.css implementam HUD, inventário, objetivo, tutorial, modais e pausa.
- A implementação está concluída; o refinamento visual do HUD em telas baixas permanece nas tarefas T28–T29.

### T23 — Implementar salvamento local e retomada

**Estado:** Concluída.

- Commit 4cfefb7: serialize e loadSave implementam save versionado e validação; tests/model.test.ts cobre retomada e dados corrompidos.
- Commit ed905a1: runtime integra localStorage, salvamento periódico e continuação.

### T24 — Adaptar controles de toque e acessibilidade

**Estado:** Concluída.

- Commit ed905a1: runtime e estilos implementam controles de toque, foco nos modais, rótulos acessíveis e redução de movimento.
- Responsividade observada durante a QA da sessão; a validação e o refinamento final continuam em T28–T29.

### T25 — Construir site de apresentação e acesso ao jogo

**Estado:** Concluída.

- Commit ed905a1: src/ui/landing.ts, landing.css, main.ts e index.html implementam apresentação, controles, créditos e abertura do jogo por importação dinâmica.

### T26 — Integrar cronograma e documentação ao site

**Estado:** Concluída.

- Commit ed905a1: scripts/render-schedule.mjs e public/cronograma.html implementam Gantt interativo com as 37 tarefas e status derivados do JSON.
- src/ui/landing.ts contém o acesso ao cronograma; scripts/prepare-public.mjs prepara documentação para o site.

### T27 — Escrever testes de regras e progressão

**Estado:** Concluída.

- Commit 4cfefb7: tests/model.test.ts reúne 23 testes de regras, progressão, navegação, combate e persistência.
- tests/campaign.test.ts acrescenta o 24º teste: campanha completa em Sobrevivência por entradas normais, sem teleporte, alteração do relógio, injeção de recursos ou exclusão de inimigos.
- Execução verificada na sessão: 24 testes aprovados; campanha de 595,9 segundos simulados, 41 eliminações e saúde mínima 54. Esses segundos pertencem à simulação automatizada, não ao tempo real de desenvolvimento nem a uma partida manual.

### T28 — Validar jogo no navegador e responsividade

**Estado:** Concluída.

- QA no navegador: site em 390×844 e 844×390; jogo com mapa, diário, oficina, retomada, pistola e passagem às 18:00. HUD compacto reinspecionado sem sobreposição. Limite: toque em aparelho físico não testado. Ver docs/validacao.md e commit 81e1c72.

### T29 — Corrigir falhas e equilibrar a campanha

**Estado:** Concluída.

- Commit 81e1c72: renderização Canvas 2D corrigida, cenário estático em cache, subpassos de simulação, coordenadas de mira e HUD compacto. Os 24 testes passaram; campanha legítima alcançou Compreensão em 595,9 segundos simulados.

### T30 — Consolidar documentação e evidências

**Estado:** Concluída.

- README.md, LICENSE, THIRD_PARTY_NOTICES.md e docs/validacao.md consolidam execução, autoria, 24 testes e limites da avaliação; notas literárias e guia atualizados.

### T31 — Executar build final e empacotar entrega

**Estado:** Concluída.

- Build de produção e typecheck aprovados no commit 09ffef2; 24 testes passaram. ZIP de 57 entradas inspecionado sem PDF ou node_modules; compilação da cópia extraída sem .git também passou, usando as dependências já instaladas.
- scripts/prepare-public.mjs gera downloads do código e histórico; git bundle verify confirmou histórico completo e válido.

### T32 — Conferir commits e rastreabilidade

**Estado:** Concluída.

- Histórico incremental conferido: estrutura, análise/plano, arte, modelo, integração, correções e documentação, com datas reais. Commit 81e1c72 registra correções e campanha completa; 09ffef2 registra guia, licenças e pacote.
- A página projeto.html apresenta automaticamente o log e SHA exatos do build; o bundle preserva todos os commits.

### T33 — Autenticar GitHub e publicar o repositório

**Estado:** Bloqueada.

- Conexão GitHub confirmada para DevArthur16, mas a integração disponível não oferece criação de repositório; a CLI gh está sem autenticação.
- A tentativa em https://github.com/new foi redirecionada ao login. Nenhum repositório desta entrega foi publicado no GitHub.

### T34 — Publicar e verificar GitHub Pages

**Estado:** Bloqueada.

- Commit 701e8a5: .github/workflows/pages.yml e scripts/github-publish.mjs estão preparados.
- Bloqueada pela falta de repositório e sessão autorizada para publicação; deploy do GitHub Pages e URL acessível ainda não foram confirmados.

### T35 — Criar GitHub Projects e popular tarefas

**Estado:** Bloqueada.

- As 37 tarefas estão em docs/tarefas.json, e scripts/github-publish.mjs prepara importação de issues, datas, fases e estados.
- A integração conectada não oferece criação de Projects; o navegador exige login. Nenhum GitHub Project foi criado.

### T36 — Configurar Roadmap e conferir Gantt

**Estado:** Bloqueada.

- O Gantt local está implementado em public/cronograma.html, com dependências, filtros e critérios de aceite.
- A view Roadmap no GitHub Projects ainda não foi criada nem configurada, pois o Project remoto está bloqueado por acesso.

### T37 — Entregar links, código e instruções

**Estado:** Em andamento.

- Jogo, Gantt, página de código/documentação e downloads preparados e verificados. Prévia hospedada em preparação; repositório GitHub, Pages e Project dependem de login no navegador.


## Como registrar o andamento

Use `pending`, `in_progress`, `blocked` ou `completed` no JSON. Antes de concluir uma tarefa, registre evidência como caminho de arquivo, hash de commit, resultado de teste ou URL verificada. Um arquivo criado não comprova publicação remota. A execução do script não comprova que um workflow terminou com sucesso.

Os horários planejados não devem ser convertidos em datas de commits. Se a execução real ultrapassar o plano, registre o desvio e altere a previsão das tarefas restantes, preservando o histórico Git.

## GitHub Projects e o cronograma

No GitHub, o layout **Roadmap** apresenta os itens numa linha do tempo com campos de início e fim. Ele usa datas e oferece zoom de mês, trimestre ou ano. Nesta execução de um dia, várias barras aparecerão no mesmo dia; o detalhe em horas está no Gantt acima. As dependências estão no JSON e nos corpos das issues; não se promete cálculo automático de caminho crítico pelo GitHub Projects.

Após a importação pelo script, selecione **New view → Roadmap**, configure **Date fields → Start date / Target date** e salve a visualização. Esse ajuste de apresentação não é anunciado como concluído sem ser verificado no GitHub.

## Referências oficiais

- [Sobre GitHub Projects](https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/about-projects)
- [Configurar o layout Roadmap](https://docs.github.com/en/issues/planning-and-tracking-with-projects/customizing-views-in-your-project/customizing-the-roadmap-layout)
- [Usar a API para gerenciar Projects](https://docs.github.com/en/issues/planning-and-tracking-with-projects/automating-your-project/using-the-api-to-manage-projects)

Fontes consultadas em 5 de dezembro de 2026.

## Fechamento da revisão visual

O commit `81e1c72` corrige a renderização e o HUD; a revisão confirmou mapa, diário, preparação, save, troca de arma e passagem ao anoitecer. Os detalhes e limites estão em `docs/validacao.md`. T28–T30 estão concluídas.
