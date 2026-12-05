# Registro de validação

**Projeto:** Eu Sou a Lenda: Último Amanhecer  
**Data do registro:** 5 de dezembro de 2026

Este registro reúne os resultados efetivamente obtidos durante a preparação da entrega. Ele distingue testes do modelo, observação da interface no navegador e publicação externa. Um resultado de simulação não é apresentado como uma partida humana completa; a existência de workflows não é apresentada como um deploy concluído.

## Testes automatizados

Comando da suíte:

```sh
npm test
```

| Grupo | Fonte | Resultado registrado |
| --- | --- | --- |
| Regras e casos de borda | [`tests/model.test.ts`](../tests/model.test.ts) | **23 testes aprovados** |
| Simulação de campanha | [`tests/campaign.test.ts`](../tests/campaign.test.ts) | **1 teste aprovado** |
| Total | Suíte executada por `node:test` e `tsx` | **24 testes aprovados** |

Os testes de modelo verificam a contagem de dias no amanhecer, custos completos de pesquisa, proximidade da bancada, preservação das transições de horário, descanso, condições dos desfechos, consumíveis, coleta sem duplicação, confiança do cão, colisão, rotas A*, direção e obstáculos de ataques, munição, diferença de dano entre modos e validação de saves ausentes ou corrompidos.

### Campanha simulada em Sobrevivência

O teste inicia uma partida normal no modo **Sobrevivência**, com semente **1976**, e percorre uma rota reproduzível de exploração. Coleta recursos existentes, retorna ao abrigo, melhora a estaca, prepara as defesas, conclui as três pesquisas, atravessa duas noites e encontra Ruth no mundo antes de escolher escutá-la.

O percurso usa os movimentos, interações e custos normais do modelo. **Não usa teleporte, injeção de recursos, alteração artificial do relógio, exclusão de inimigos ou invulnerabilidade forçada.** A proteção breve que já faz parte da regra de dano continua funcionando normalmente. A manutenção é feita pelas mesmas funções de alimentação, medicamento e oficina usadas pelo jogo.

| Medida | Resultado |
| --- | --- |
| Tempo simulado | **595,9 segundos**, aproximadamente 9 min 56 s |
| Noites atravessadas | **2** |
| Pesquisa ao final | **3/3** |
| Menor saúde registrada | **54/100** |
| Saúde final | **92/100** |
| Inimigos eliminados | **41** |
| Desfecho alcançado | **Compreensão** |

Esses números descrevem **essa estratégia automatizada, nessa semente e nessa versão das regras**. O tempo simulado não é o tempo de execução do processo de testes. A prova demonstra que o caminho de progressão é alcançável com recursos legítimos; não mede dificuldade percebida, satisfação ou habilidade de uma pessoa. Também não substitui um teste completo de entrada, áudio e renderização no navegador.

## Verificações no navegador: computador

| Fluxo observado | Resultado |
| --- | --- |
| Apresentação do site | Composição, arte e acesso ao jogo inspecionados visualmente. |
| Abertura do jogo | Cenário desenhado no canvas e HUD visíveis e inspecionados. |
| Oficina: barricadas | Operação verificada com custo de **3 madeiras**. |
| Oficina: gerador | Operação verificada com custo de **1 combustível**. |
| Oficina: alho | Operação verificada com custo de **1 alho**. |
| Salvamento e retomada | Voltar e continuar preservou o estado observado da partida. |
| Mapa | Abertura do painel verificada. |
| Diário | Abertura do painel verificada. |
| Troca de arma | **Q** equipou a pistola. |
| Disparo | Um disparo reduziu a munição de **12 para 11**. |
| Anoitecer | A espera do abrigo levou a **18:00**, alterou o objetivo para sobreviver, anunciou a noite, mostrou um inimigo e liberou a anotação sobre a luz. |
| Página de entrega | Código, histórico Git, documentos e links do cronograma inspecionados na interface. |

Essas verificações cobrem os fluxos registrados, e não equivalem à conclusão manual de toda a campanha. O registro automatizado acima cobre a progressão longa do modelo; os fluxos desta seção cobrem a interface observada.

## Telas menores e toque

O site foi inspecionado em viewports de **390 × 844** e **844 × 390**, cobrindo orientações vertical e horizontal.

- A inspeção de viewport comprova apenas o que foi observado nessas dimensões.
- **O toque físico não foi testado em aparelho real.** Não se declara validação completa de joystick, multitouch ou desempenho móvel.
- O HUD de baixa altura foi corrigido e inspecionado novamente em **844 × 390**: objetivo, mapa, inventário e vitais ficaram separados, com campo de jogo visível. O menu em **390 × 844** foi aberto e conferido.
- O código oferece controles de toque e botões clicáveis de alimento e medicamento no inventário. A existência desses controles não substitui a validação física mencionada acima.

## Gantt e planejamento

| Verificação | Resultado |
| --- | --- |
| Quantidade de tarefas no cronograma | **37 tarefas** |
| Busca por `Ruth` | O filtro retornou **2 tarefas** |
| Detalhes da tarefa T19 | A abertura do detalhe funcionou |

Essas observações se referem ao Gantt do site, gerado a partir de `docs/tarefas.json`. Não comprovam importação no GitHub Projects nem criação de sua view Roadmap.

## Publicação externa — verificação anterior à normalização

O login no GitHub foi concluído. O repositório público do projeto foi criado, e a execução de importação **47574235684** terminou com sucesso, preservando os oito commits originais. Na conferência posterior à importação, o planejamento continha **37 issues: 33 concluídas e 4 abertas**. Esses números registram aquele momento; a tabela abaixo apresenta o estado final conferido após Pages e Project.

| Entrega | Estado final verificado | Evidência |
| --- | --- | --- |
| Repositório e histórico | Publicado; importação concluída com sucesso | [DevArthur16/eu-sou-a-lenda-ultimo-amanhecer](https://github.com/DevArthur16/eu-sou-a-lenda-ultimo-amanhecer) · [Importação concluída](https://github.com/DevArthur16/eu-sou-a-lenda-ultimo-amanhecer/actions/runs/47574235684) |
| GitHub Pages | Publicado; site e abertura da campanha conferidos no navegador | [Jogar](https://devarthur16.github.io/eu-sou-a-lenda-ultimo-amanhecer/) · [Deploy verificado](https://github.com/DevArthur16/eu-sou-a-lenda-ultimo-amanhecer/actions/runs/47574357770) |
| GitHub Project e tarefas | Público; 37 tarefas em Done, vinculadas ao repositório | [Project / tabela](https://github.com/users/DevArthur16/projects/1/views/2) |
| Roadmap / Gantt no GitHub | Visualização salva; 37 tarefas com Start date e Target date em 05/12/2026 | [Cronograma · Gantt](https://github.com/users/DevArthur16/projects/1/views/1) |
| Estado final das issues | 37 concluídas / 0 abertas | [Sincronização final concluída](https://github.com/DevArthur16/eu-sou-a-lenda-ultimo-amanhecer/actions/runs/47575695732) |
| Versão verificada no deploy citado | Commit `5b7799b850ca8ce1d06a56865ce6b821f7e0a73c` | [Commit do primeiro deploy validado](https://github.com/DevArthur16/eu-sou-a-lenda-ultimo-amanhecer/commit/5b7799b850ca8ce1d06a56865ce6b821f7e0a73c) |

A execução de Pages **47574357770** concluiu os jobs de build e deploy com sucesso. Os logs registram **24 testes aprovados e nenhuma falha**, incluindo a campanha de 595,9 segundos simulados. No endereço público, foram conferidos apresentação, cenário, início da campanha, mapa, pausa e salvamento ao voltar ao site. Nenhum erro originado pelo próprio site foi observado no console durante essa conferência. O SHA citado identifica o código desse deploy; a página `projeto.html` gera o SHA e o histórico exatos de cada build posterior.

O histórico de desenvolvimento e as verificações locais continuam documentados nas outras seções. O procedimento de publicação e atualização está em [publicação](publicacao.md).

## Reproduzir e atualizar as evidências

Para executar as verificações locais do código que será entregue:

```sh
npm ci
npm run typecheck
npm test
npm run build
```

O teste de campanha imprime `CAMPANHA VERIFICADA` com métricas e etapas do percurso. Para repetir somente essa simulação:

```sh
node --import tsx --test tests/campaign.test.ts
```

Ao alterar regras, mapa ou custos, execute novamente os testes pertinentes e atualize as métricas com o novo resultado. Ao concluir o ajuste de layout ou a publicação, acrescente a evidência observada e o SHA correspondente. Não transforme resultados desta versão em aprovação automática de mudanças posteriores.

## Verificação do pacote — registro anterior à normalização

No commit `09ffef2`, o build de produção com typecheck e a suíte de 24 testes passaram. O ZIP de código foi extraído em uma pasta separada: continha 57 entradas, incluindo o runtime, o teste de campanha e a documentação, sem PDF ou dependências. O build da cópia sem `.git` passou usando as dependências já instaladas do projeto; não se afirma uma segunda instalação de rede. `git bundle verify` confirmou histórico completo. O fechamento seguinte altera apenas o registro de evidências, sem mudança nas regras ou na interface validadas.

<!-- history-normalization:start -->
## Normalização posterior da autoria

Por autorização do proprietário, a identidade registrada dos commits foi normalizada para **DevArthur16**. A reescrita preservou as árvores de arquivos, mensagens, datas de autoria, datas de gravação e relações entre os commits de desenvolvimento. Os identificadores foram alterados quando necessário. A revisão documental posterior atualiza as referências e os arquivos de distribuição.

Os SHAs e links de execução das seções históricas acima permanecem exatamente ligados às verificações realizadas naquelas versões. Esta manutenção de metadados não é apresentada como uma nova execução dos testes nem como confirmação de um novo deploy. A correspondência entre as versões está em [historico.md](historico.md).
<!-- history-normalization:end -->
