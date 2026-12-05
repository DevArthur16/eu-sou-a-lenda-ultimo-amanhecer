# Eu Sou a Lenda: Último Amanhecer

**Explore enquanto há luz. Prepare o abrigo. Investigue o que existe por trás do medo.**

Jogo de sobrevivência **topdown**, em português, inspirado no romance *Eu Sou a Lenda*, de Richard Matheson. Você controla Robert Neville em uma campanha curta de três dias, com exploração, recursos limitados, defesa da casa, pesquisa e escolhas narrativas. O site de apresentação e o jogo fazem parte da mesma aplicação estática, construída com **Excalibur, TypeScript e Vite**.

Toda a arte de ambientação, os personagens, os ícones e os efeitos sonoros foram criados originalmente para o projeto, em Canvas, SVG e Web Audio. Nenhum asset de jogo foi baixado de um pacote externo. O PDF estudado não acompanha a distribuição.

## Estado da publicação

[Repositório e commits](https://github.com/DevArthur16/eu-sou-a-lenda-ultimo-amanhecer) · [Project/Roadmap](https://github.com/users/DevArthur16/projects/1/views/1)

O histórico de desenvolvimento está publicado. A identidade registrada dos commits foi normalizada para **DevArthur16**, com conteúdo e datas preservados; veja [o registro técnico](docs/historico.md). **GitHub Pages:** publicado e verificado. **GitHub Project/Roadmap:** configurado e verificado.

As 37 tarefas estão registradas em [docs/github-issues.json](docs/github-issues.json), com datas, critérios e evidências nos corpos das issues. O Gantt por horas está em [docs/cronograma.md](docs/cronograma.md) e em `cronograma.html` no site.

O pedido menciona Google Sites e Google Projects, mas fornece links de GitHub Pages e GitHub Projects; a entrega segue os serviços dos links.

## Jogar

**[Jogar agora — versão pública no GitHub Pages](https://devarthur16.github.io/eu-sou-a-lenda-ultimo-amanhecer/)**

Abra o site e selecione **Jogar agora**. Escolha um modo e comece a campanha. Havendo uma partida válida salva neste navegador, **Continuar jornada** permite retomá-la. Um save de campanha encerrada inicia uma nova jornada.

O primeiro dia começa às **09:00**. A noite chega às **18:00** e termina às **06:00**. Os dias contam no amanhecer. A campanha apresenta sua decisão narrativa a partir do terceiro dia e encerra, no máximo, ao amanhecer seguinte ao terceiro ciclo. A estimativa exibida na abertura é de **10–18 minutos**; pausas, modo, descanso e a opção de aguardar o anoitecer alteram a duração real da sessão. Consulte o [guia sem spoilers](docs/como-jogar.md).

### Modos

| Modo | Efeito real nas regras |
| --- | --- |
| **História** | Mais tempo durante o dia, metade do dano recebido pelo jogador e menor pressão de dano nas barricadas. |
| **Sobrevivência** | Ritmo e dano padrão, exigindo mais cuidado com recursos e tempo de retorno. |

A dificuldade é escolhida ao iniciar a campanha; os recursos, o mapa e a narrativa são os mesmos.

### Controles

| Ação | Teclado e mouse |
| --- | --- |
| Mover | **WASD** ou **setas** |
| Mirar | **Mouse**; sem apontador, a direção acompanha o movimento |
| Atacar com a arma equipada | **Clique esquerdo** ou **Espaço** |
| Alternar estaca e pistola | **Q**, ou botão da arma no HUD |
| Correr | **Shift** |
| Esquiva curta | **Alt esquerdo**, consumindo fôlego |
| Interagir, coletar ou abrir a bancada | **E**, perto do alvo |
| Usar medicamento | **R**, ou clicar/tocar no medicamento do inventário |
| Consumir alimento | **F**, ou clicar/tocar no alimento do inventário |
| Abrir o diário | **J**, ou botão do caderno |
| Abrir o mapa | **M**, ou minimapa/botão do mapa |
| Pausar ou retomar | **Esc**, quando a campanha está em andamento |
| Ajustar áudio e reduzir movimento | Menu de pausa |
| Alternar som ou tela cheia | Botões do canto superior direito |

**Toque:** joystick virtual para mover, botões para atacar, interagir e alternar corrida. O botão da arma alterna estaca/pistola. A mira acompanha o movimento e auxilia ataques contra inimigos próximos. Alimento e medicamento podem ser usados tocando em seus ícones no inventário durante a partida, além das opções da bancada. Esses mesmos ícones funcionam por clique no computador. Não há controle de gamepad nem remapeamento de teclas nesta versão. Em telas pequenas, a orientação horizontal oferece mais espaço para o cenário e a interface.

### O que está implementado

- Bairro original de 2.560 × 2.048 unidades, com casa de Neville, biblioteca, clínica, mercado, posto, oficina, laboratório, estufa e residências.
- Câmera que acompanha o personagem, colisão com construções/carros e navegação de inimigos por A*.
- Sete recursos: madeira, alimento, medicamento, combustível, alho, amostras e munição. Os pontos de coleta não se renovam.
- Combate direcional com estaca, pistola e ruído; fôlego, alimentação, saúde, impacto, projéteis e invulnerabilidade breve após sofrer dano.
- Dia/noite, cerco, barricadas, gerador e alho que desacelera ameaças e reduz a pressão sobre a entrada.
- Bancada para reparar, abastecer, renovar proteção, melhorar a estaca, tratar ferimentos, alimentar-se, descansar e pesquisar.
- Pesquisa em três etapas, desbloqueada pelo manual de bacteriologia. Cada etapa custa duas amostras e um combustível.
- Encontro opcional com um cão, com confiança conquistada por alimento uma vez por dia; ele não combate.
- Encontro com Ruth no terceiro dia, decisão narrativa, dois epílogos alternativos e derrota por perda de saúde.
- Diário, mapa, minimapa, objetivo contextual, tutorial, salvamento automático, pausa, áudio ajustável e redução de movimento.

As construções comuns funcionam como obstáculos e marcos de exploração, com suprimentos no entorno. **O abrigo é o interior navegável da versão.** A campanha é individual e local, sem contas, multiplayer ou serviço de saves em nuvem. As regras estão em [model.ts](src/game/model.ts), e o mapa em [world.ts](src/game/world.ts).

## Executar o projeto

### Pré-requisitos

- **Node.js 22.12 ou superior**, com npm. Essa versão mínima dentro da linha 22 atende ao Vite fixado no lockfile.
- Navegador moderno com Canvas, WebGL e Web Audio.
- Git para inspecionar/preservar o histórico. GitHub CLI (`gh`) e conta autenticada somente para publicar pelo script.

Na pasta do projeto:

```sh
npm ci
npm run dev
```

Abra o endereço informado pelo Vite. Não abra `index.html` diretamente como arquivo: os módulos precisam de um servidor HTTP.

### Comandos

| Comando | Resultado |
| --- | --- |
| `npm ci` | Instala exatamente as dependências do `package-lock.json`. |
| `npm run dev` | Inicia o servidor de desenvolvimento. |
| `npm run typecheck` | Verifica tipos TypeScript, sem emitir arquivos. |
| `npm test` | Executa os testes de regras com `node:test` e `tsx`. |
| `npm run build` | Confere tipos, atualiza `public/cronograma.html` a partir do plano e compila em `dist/`. |
| `npm run preview` | Serve o build de produção localmente. Execute o build antes. |
| `node scripts/render-schedule.mjs` | Atualiza apenas o HTML do Gantt. |

Uma verificação completa antes da entrega ou do deploy:

```sh
npm run typecheck
npm test
npm run build
npm run preview
```

Os testes cobrem ciclos, custos de pesquisa, oficina, escolhas, consumíveis, coleta única, cão, colisões, rotas, armas, dificuldade e saves corrompidos, além de uma simulação completa de campanha. Eles verificam regras; a avaliação da interface e de uma partida real exige o navegador. Veja o [roteiro de avaliação](docs/avaliacao.md) e os [resultados de validação registrados](docs/validacao.md).

## Publicar no GitHub Pages e importar o planejamento

O procedimento detalhado está em [docs/publicacao.md](docs/publicacao.md). O script publica **commits já existentes**, configura Pages e cria ou atualiza o Project e suas issues. Ele exige branch `main` e árvore de trabalho limpa, preserva remotes existentes e não faz `force push`.

Primeiro, valide o plano sem login ou mutações remotas:

```sh
npm run publish:github -- --repo DevArthur16/eu-sou-a-lenda-ultimo-amanhecer --dry-run
```

Depois de autenticar a conta correta com permissões para repositório, workflows e Projects:

```sh
gh auth login --hostname github.com --scopes repo,workflow,project
gh auth status
npm run publish:github -- --repo DevArthur16/eu-sou-a-lenda-ultimo-amanhecer --remote github --public
```

`--public` autoriza criar um repositório novo público; não muda a visibilidade de um repositório existente. O remote adicional `github` permite preservar um `origin` que já aponte para outro destino. Para reutilizar um Project conhecido, passe `--project-number NUMERO`. `--skip-projects` publica somente código/Pages e deixa a etapa do cronograma remoto pendente.

O workflow de Pages instala dependências, confere tipos, testa, compila e publica `dist/`. Confirme o **SHA**, o job de deploy concluído e o endereço retornado pelo GitHub antes de anunciar a publicação. No Project, salve a visualização **Roadmap** usando os campos **Start date** e **Target date**. A configuração visual dessa view não é feita automaticamente pelo script.

## Cronograma e commits

O plano possui **37 tarefas**, com IDs, fases, dependências, estimativas, critérios de aceite, estados e evidências. A fonte editável é [tarefas.json](docs/tarefas.json); também há [CSV](docs/tarefas.csv), [Gantt em Markdown](docs/cronograma.md) e uma página de Gantt com filtros, busca, detalhes e exportação.

As barras de planejamento não são tempo trabalhado. O Roadmap do GitHub usa datas; o Gantt do site conserva o detalhamento por horas. Estados e evidências devem ser atualizados apenas quando houver comprovação.

O histórico registra etapas efetivamente executadas, sem retroagir datas, inventar evolução ou criar commits vazios. Para revisar:

```sh
git log --reverse --date=iso-strict --format="%h | %ad | %an | %s"
git log --stat
git status --short
```

Um ZIP comum pode não incluir a pasta `.git`; nesse caso, consulte o repositório publicado ou o pacote de histórico que acompanhar a entrega. Código-fonte, datas de planejamento e histórico Git são evidências distintas.

## Estrutura e documentação

| Caminho | Responsabilidade |
| --- | --- |
| `src/game/model.ts` | Estado, economia, relógio, combate, IA, pesquisa, escolhas e validação do save |
| `src/game/world.ts` | Mapa, pontos de coleta, obstáculos, colisão e A* |
| `src/game/runtime.ts` | Integração real com Excalibur, entrada, HUD, menus e persistência |
| `src/game/renderer.ts` e `src/art/painter.ts` | Câmera, luz, desenho original e efeitos |
| `src/game/audio.ts` | Ambiência e efeitos sintetizados |
| `src/game/story.ts` | Textos originais de diário e epílogos |
| `src/ui/` | Site e estilos da interface |
| `public/art/` | Ilustração de abertura e favicon originais |
| `tests/` | Testes das regras |
| `scripts/` e `.github/workflows/` | Gantt, publicação, integração e deploy |

- [Como jogar, sem spoilers](docs/como-jogar.md)
- [Adaptação literária — contém spoilers](docs/adaptacao-literaria.md)
- [Arquitetura e limites técnicos](docs/arquitetura.md)
- [Proveniência dos assets](docs/assets.md)
- [Planejamento](docs/cronograma.md)
- [Publicação](docs/publicacao.md)
- [Avaliação](docs/avaliacao.md)
- [Resultados de validação e limites verificados](docs/validacao.md)

## Relação com o romance

O estudo abrange os 21 capítulos do PDF de 148 páginas fornecido. A campanha trabalha a manutenção do abrigo, a investigação autodidata, a solidão, o vínculo com o cão e a mudança de perspectiva trazida por Ruth. **A pesquisa busca compreensão; não descobre uma cura.**

O livro se estende por anos, enquanto a campanha condensa seus temas em três dias e oferece escolhas criadas para o jogo. Números de recursos, receitas, mapa, combate e efeitos defensivos são abstrações. Os epílogos jogáveis são alternativos e estão identificados como releituras. As notas literárias separam acontecimentos do romance de decisões de adaptação, com referências por página.

## Salvamento e acesso

O progresso e as configurações ficam no `localStorage` deste navegador e deste endereço. Não são enviados a um servidor. Outro navegador, outro domínio, modo privado ou limpeza de dados podem não ter acesso à mesma partida. Falhas de armazenamento não impedem o jogo; a interface informa quando não consegue salvar.

Menus usam HTML, foco de teclado e mensagens textuais; o som pode ser desligado. A opção de redução de movimento limita tremor e efeitos atmosféricos. O cenário e os mapas continuam sendo interfaces visuais, sem equivalente textual completo para navegação não visual. Não se declara certificação de acessibilidade.

## Licenças e créditos

O **código, os textos de adaptação e os assets originais** são disponibilizados sob [MIT](LICENSE), dentro do escopo descrito nessa licença. A arte é desenhada em código; o áudio é sintetizado sem samples ou músicas externas. O requisito de assets desenhados ou provenientes exclusivamente do itch.io foi atendido pela opção de criação original.

O romance *Eu Sou a Lenda*, seu título, personagens e demais elementos literários permanecem sujeitos aos direitos de seus respectivos titulares. A licença do projeto não concede direitos sobre o livro nem autoriza sua redistribuição. O PDF e sua extração integral não integram o repositório.

**Excalibur 1.0.1** é uma dependência de terceiros sob BSD 2-Clause. Seu aviso e sua licença estão reproduzidos em [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md), separados da licença do código original.

