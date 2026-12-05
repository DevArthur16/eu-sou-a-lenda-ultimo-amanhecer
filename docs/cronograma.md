# Cronograma de desenvolvimento

**Projeto:** Eu Sou a Lenda: Último Amanhecer  
**Data-base:** 5 de dezembro de 2026  
**Fuso:** America/Manaus (UTC−4)

Este é o planejamento da execução. As barras representam estimativas de início e término, incluindo trabalho paralelo; não afirmam que essas horas já foram trabalhadas. A evidência de execução é o histórico Git, os resultados de validação e o campo `evidence` de cada tarefa. A publicação depende da autenticação e das permissões do GitHub.

A fonte editável é [tarefas.json](tarefas.json). A versão [tarefas.csv](tarefas.csv) pode ser aberta em uma planilha. O script [github-publish.mjs](../scripts/github-publish.mjs) cria issues e campos no GitHub Projects a partir do JSON. O CSV não pressupõe importação nativa pelo Projects.

## Diagrama de Gantt

```mermaid
gantt
    title Último Amanhecer — planejamento de 05/12/2026
    dateFormat YYYY-MM-DD HH:mm
    axisFormat %H:%M
    todayMarker off
    section Pesquisa
    T01 Ler integralmente o romance anexado :t01, 2026-12-05 17:15, 30m
    T02 Definir a adaptação e o escopo da campanha :t02, 2026-12-05 17:45, 15m
    section Planejamento
    T03 Criar cronograma, tarefas e critérios de aceite :t03, 2026-12-05 17:15, 30m
    section Engenharia
    T04 Iniciar repositório e política de commits :t04, 2026-12-05 17:15, 10m
    T05 Preparar Excalibur, TypeScript e build :t05, 2026-12-05 17:25, 20m
    section Arte
    T06 Definir identidade visual e paleta :t06, 2026-12-05 18:00, 10m
    T07 Desenhar cenário, edifícios e vegetação :t07, 2026-12-05 18:10, 35m
    T08 Desenhar personagens, recursos e efeitos :t08, 2026-12-05 18:10, 35m
    T09 Desenhar capa e ícone do site :t09, 2026-12-05 18:10, 25m
    section Jogo
    T10 Implementar estado de jogo e campanha :t10, 2026-12-05 18:00, 20m
    T11 Construir mapa, câmera e colisões :t11, 2026-12-05 18:20, 25m
    T12 Implementar movimento e interação :t12, 2026-12-05 18:45, 15m
    T13 Implementar coleta e inventário :t13, 2026-12-05 19:00, 20m
    T14 Implementar combate e dano :t14, 2026-12-05 19:00, 25m
    T15 Implementar IA e pressão inimiga :t15, 2026-12-05 19:25, 25m
    T16 Implementar relógio, dia e noite :t16, 2026-12-05 18:45, 20m
    T17 Implementar abrigo, oficina e defesa :t17, 2026-12-05 19:20, 30m
    section Narrativa
    T18 Implementar pesquisa e diário :t18, 2026-12-05 19:20, 25m
    T19 Implementar Ruth, escolhas e desfechos :t19, 2026-12-05 19:45, 25m
    section Jogo
    T20 Integrar arte, animações e atmosfera :t20, 2026-12-05 19:50, 25m
    section Interface
    T21 Criar efeitos sonoros e controles de áudio :t21, 2026-12-05 19:50, 20m
    T22 Implementar HUD, tutorial e pausa :t22, 2026-12-05 20:10, 25m
    T23 Implementar salvamento local e retomada :t23, 2026-12-05 20:10, 20m
    T24 Adaptar controles de toque e acessibilidade :t24, 2026-12-05 20:35, 20m
    section Site
    T25 Construir site de apresentação e acesso ao jogo :t25, 2026-12-05 18:45, 45m
    T26 Integrar cronograma e documentação ao site :t26, 2026-12-05 19:30, 20m
    section Qualidade
    T27 Escrever testes de regras e progressão :t27, 2026-12-05 20:30, 30m
    T28 Validar jogo no navegador e responsividade :t28, 2026-12-05 20:55, 25m
    T29 Corrigir falhas e equilibrar a campanha :t29, 2026-12-05 21:20, 25m
    section Entrega
    T30 Consolidar documentação e evidências :t30, 2026-12-05 21:45, 15m
    T31 Executar build final e empacotar entrega :t31, 2026-12-05 22:00, 15m
    T32 Conferir commits e rastreabilidade :t32, 2026-12-05 22:15, 10m
    section Publicação
    T33 Autenticar GitHub e publicar o repositório :t33, 2026-12-05 22:25, 10m
    T34 Publicar e verificar GitHub Pages :t34, 2026-12-05 22:35, 15m
    T35 Criar GitHub Projects e popular tarefas :t35, 2026-12-05 22:35, 20m
    T36 Configurar Roadmap e conferir Gantt :t36, 2026-12-05 22:55, 10m
    section Entrega
    T37 Entregar links, código e instruções :t37, 2026-12-05 23:05, 10m
```

## Dependências e critérios de aceite

| ID | Entrega | Dependências | Aceite |
| --- | --- | --- | --- |
| T01 | Ler integralmente o romance anexado | — | Ler os 21 capítulos e registrar as quatro partes do PDF de 148 páginas. Referenciar páginas do PDF nas notas de adaptação sem redistribuir o livro. |
| T02 | Definir a adaptação e o escopo da campanha | T01 | Relacionar mecânicas a Neville, à pesquisa, ao abrigo, a Ruth e à inversão do monstro. Distinguir alterações de gameplay e acontecimentos do romance. |
| T03 | Criar cronograma, tarefas e critérios de aceite | — | Entregar JSON, CSV e Gantt com todas as etapas e dependências. Separar planejamento, evidências de execução e bloqueios externos. |
| T04 | Iniciar repositório e política de commits | — | Configurar branch main, .gitignore e identidade de autoria transparente. Registrar commits incrementais de etapas efetivamente implementadas. |
| T05 | Preparar Excalibur, TypeScript e build | T04 | Fixar dependências e incluir lockfile reproduzível. Disponibilizar comandos dev, typecheck, test e build. |
| T06 | Definir identidade visual e paleta | T02 | Estabelecer direção visual coerente com subúrbio abandonado e ameaça noturna. Usar apenas arte original desenhada ou assets identificados de itch.io. |
| T07 | Desenhar cenário, edifícios e vegetação | T06 | Desenhar ruas, casas, carros, árvores e detalhes de decadência. Documentar origem e arquivo-fonte de cada categoria de asset. |
| T08 | Desenhar personagens, recursos e efeitos | T06 | Representar Neville, vampiros e personagens necessários à campanha. Distinguir recursos e estados de interação visualmente. |
| T09 | Desenhar capa e ícone do site | T06 | Entregar ilustração original de abertura e favicon. Manter legibilidade dos textos sobre a composição visual. |
| T10 | Implementar estado de jogo e campanha | T02, T05 | Centralizar regras, inventário e progressão em estado consistente. Definir estados de menu, jogo, pausa, derrota e conclusão. |
| T11 | Construir mapa, câmera e colisões | T10 | Explorar um mapa com marcos reconhecíveis e abrigo localizável. Impedir atravessar obstáculos sólidos e sair dos limites. |
| T12 | Implementar movimento e interação | T11 | Mover, correr e interagir por controles documentados. Respeitar distância de interação e impedir entrada de jogo durante menus. |
| T13 | Implementar coleta e inventário | T12 | Coletar recursos com retorno visual e uso posterior. Evitar duplicação de loot e recursos negativos. |
| T14 | Implementar combate e dano | T12 | Oferecer ataque com alcance, intervalo e retorno visual. Aplicar dano, proteção temporária e derrota de maneira consistente. |
| T15 | Implementar IA e pressão inimiga | T14 | Inimigos perseguem, atacam e respeitam obstáculos relevantes. Controlar população e dificuldade para preservar desempenho e legibilidade. |
| T16 | Implementar relógio, dia e noite | T11 | Exibir horário e sinalizar a transição para o anoitecer. Alterar iluminação, risco e progressão conforme o período. |
| T17 | Implementar abrigo, oficina e defesa | T13, T16 | Permitir reparar ou reforçar defesas consumindo os recursos corretos. Expor o efeito do gerador e da preparação na sobrevivência. |
| T18 | Implementar pesquisa e diário | T13 | Transformar amostras e investigação em progressão verificável. Apresentar registros autorais com relação clara ao romance. |
| T19 | Implementar Ruth, escolhas e desfechos | T18 | Integrar o encontro narrativo à campanha e à investigação. Entregar desfechos coerentes e explicar liberdades da adaptação. |
| T20 | Integrar arte, animações e atmosfera | T07, T08, T15, T16 | Integrar assets ao mapa e distinguir ameaça, abrigo e itens. Produzir feedback de movimento, ataque, coleta e mudança de período. |
| T21 | Criar efeitos sonoros e controles de áudio | T14 | Produzir sons originais e permitir silenciar a experiência. Iniciar áudio somente após interação do usuário. |
| T22 | Implementar HUD, tutorial e pausa | T17, T18, T19 | Expor saúde, tempo, recursos e objetivo atual com boa legibilidade. Explicar controles e permitir pausar ou reiniciar a campanha. |
| T23 | Implementar salvamento local e retomada | T10, T19 | Salvar progresso relevante e permitir continuar uma partida válida. Tratar dados ausentes, incompatíveis ou corrompidos sem travar o jogo. |
| T24 | Adaptar controles de toque e acessibilidade | T22 | Entregar controles de toque ou informar limites reais de suporte. Permitir navegação dos menus por teclado, contraste e redução de efeitos. |
| T25 | Construir site de apresentação e acesso ao jogo | T05, T09 | Apresentar proposta, controles, créditos e relação com o livro. Abrir o jogo no navegador e adaptar layout para telas menores. |
| T26 | Integrar cronograma e documentação ao site | T03, T25 | Disponibilizar cronograma e arquivos de documentação acessíveis. Mostrar estado real das etapas e links remotos apenas quando existentes. |
| T27 | Escrever testes de regras e progressão | T13, T14, T16, T17, T19, T23 | Verificar invariantes de recursos, ciclo, vitória, derrota e persistência. Incluir casos de borda que possam comprometer a campanha. |
| T28 | Validar jogo no navegador e responsividade | T20, T21, T24, T25 | Jogar os fluxos disponíveis, conferir console e inspecionar a tela. Verificar inicialização, controles, pausa, reinício e layout estreito. |
| T29 | Corrigir falhas e equilibrar a campanha | T27, T28 | Resolver falhas observadas em navegação, combate e progressão. Confirmar que a campanha é compreensível, alcançável e reiniciável. |
| T30 | Consolidar documentação e evidências | T29 | Documentar execução, arquitetura, comandos, assets e limitações. Atualizar status das tarefas somente com evidências verificadas. |
| T31 | Executar build final e empacotar entrega | T30 | Executar typecheck, testes e build finais do mesmo código entregue. Gerar pacote utilizável sem incluir PDF, credenciais ou dependências temporárias. |
| T32 | Conferir commits e rastreabilidade | T31 | Revisar histórico real e associar etapas às alterações. Preservar autoria e datas reais sem recriar evolução fictícia. |
| T33 | Autenticar GitHub e publicar o repositório | T32 | Validar conta, proprietário e nome do repositório. Enviar commits sem sobrescrever trabalho remoto; depende de autenticação disponível. |
| T34 | Publicar e verificar GitHub Pages | T33 | Habilitar Pages com GitHub Actions e executar workflow. Confirmar deploy bem-sucedido e acesso pelo endereço real do site. |
| T35 | Criar GitHub Projects e popular tarefas | T03, T33 | Criar ou reutilizar projeto com issues, datas, status e dependências descritas. Vincular o projeto ao repositório e preservar itens existentes. |
| T36 | Configurar Roadmap e conferir Gantt | T35 | Selecionar layout Roadmap e campos Start date e Target date. Conferir cronograma por datas; manter Gantt por horas na documentação. |
| T37 | Entregar links, código e instruções | T34, T36 | Fornecer jogo, site, repositório e projeto quando realmente disponíveis. Informar separadamente qualquer etapa ainda bloqueada e como retomá-la. |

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
