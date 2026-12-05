# Roteiro de avaliação e evidências

Este documento define como avaliar a entrega. A lista é um roteiro de verificação; itens sem resultado registrado não devem ser interpretados como testes executados. O estado efetivo fica em `docs/tarefas.json`, nas evidências do relatório de entrega e no histórico Git.

## Critérios da solicitação

| Critério | Como verificar | Evidência esperada |
| --- | --- | --- |
| Leitura e relação com o livro | Conferir notas literárias e os capítulos/páginas citados | `docs/adaptacao-literaria.md` |
| Jogo topdown de sobrevivência | Iniciar, explorar, coletar, preparar abrigo, enfrentar a noite e completar ou perder a campanha | Versão executável e código de regras |
| Godot ou Excalibur | Conferir dependência e uso real de motor, cena/atores e atualização | `package.json` e código-fonte |
| Assets desenhados ou de itch.io | Rastrear arte e efeitos até suas fontes | `docs/assets.md`, `src/art/` e `public/art/` |
| Site do jogo | Abrir apresentação, controles e jogo em endereço acessível | URL verificada do deploy |
| Cronograma com todas as tarefas | Conferir JSON, Gantt e issues correspondentes | `docs/cronograma.md` e GitHub Project |
| Commits do desenvolvimento | Inspecionar mudanças reais por etapa, autores e datas | `git log --stat` e histórico remoto |

## Percurso de uma partida

1. Abra o site e leia a apresentação, os controles e os créditos.
2. Comece uma campanha e identifique Neville, o abrigo, o horário e o objetivo.
3. Caminhe, corra, teste limites do mapa e colisões, aproxime-se de um recurso e colete-o.
4. Confirme que o inventário muda uma única vez e que a interação exige proximidade.
5. Use a oficina/abrigo e confira o consumo de recursos e o efeito da preparação.
6. Investigue os itens de pesquisa e abra o diário para acompanhar a progressão.
7. Observe o anoitecer, encontre um inimigo e confira movimento, ataque, dano e feedback.
8. Pause a partida e confirme que os sistemas deixam de avançar enquanto a pausa está aberta.
9. Retome, salve quando aplicável, volte ao menu e confira a retomada do progresso.
10. Alcance uma derrota ou um desfecho e inicie uma nova campanha sem reaproveitar estado indevido.

## Casos que podem comprometer o jogo

| Área | Verificação |
| --- | --- |
| Economia | Recursos não ficam negativos; fabricar/curar não funciona sem custo disponível. |
| Combate | Distância, intervalo entre ataques e invulnerabilidade temporária são respeitados. |
| IA | População inimiga tem limite e não cresce indefinidamente; inimigos não bloqueiam a saída dos menus. |
| Progressão | Mudanças de dia ocorrem uma única vez; objetivos e final dependem do estado correto. |
| Save | Dados ausentes, inválidos ou de outra versão não travam a inicialização. |
| Interface | Botões clicáveis, foco visível, textos legíveis e menus sem sobreposição. |
| Responsividade | Site e menus se adaptam à largura; limites de suporte ao jogo são informados. |
| Áudio | Só inicia após interação; controle de som funciona e não multiplica fontes a cada reinício. |
| Publicação | Assets usam caminhos compatíveis com o subdiretório do GitHub Pages. |

## Validação automatizada

```sh
npm run typecheck
npm test
npm run build
node --check scripts/github-publish.mjs
node scripts/github-publish.mjs --repo DevArthur16/eu-sou-a-lenda-ultimo-amanhecer --dry-run
```

Os workflows `ci.yml` e `pages.yml` repetem os testes de tipos, regras e build. O registro deve conter o comando executado, resultado e SHA correspondente. Um teste de regra isolado não comprova que toda a campanha foi jogada manualmente.

## Evidência de commits

```sh
git log --reverse --date=iso-strict --format="%h | %ad | %an | %s"
git log --stat
git status --short
```

A avaliação deve considerar o conteúdo e a evolução real. Não se alteram datas para simular um cronograma antigo, nem se criam commits vazios para aparentar trabalho. Se uma etapa tiver vários sistemas integrados, seu commit pode cobrir mais de uma tarefa, desde que a mensagem e as evidências sejam claras.

## Publicação externa

Só marque T33 como concluída quando os commits aparecerem no repositório correto. T34 exige deploy concluído e teste do endereço publicado. T35 exige tarefas e campos no Project correto. T36 exige a view Roadmap salva com os campos de datas. A ausência de autenticação ou de permissão mantém essas etapas bloqueadas, mesmo que o pacote local esteja completo.

## Registro desta preparação documental

- `scripts/github-publish.mjs`: verificação sintática por `node --check` executada durante a preparação.
- Validação local do publicador: `--dry-run` passou, incluindo IDs únicos e ausência de ciclos; nenhuma chamada remota.
- JSON/CSV/Gantt: 37 tarefas definidas com IDs, dependências, estimativas e critérios de aceite.
- Ações do GitHub: versões e configuração consultadas em documentação e releases oficiais.
- Execução remota do script: não realizada durante a preparação documental; depende de sessão `gh` autenticada.
