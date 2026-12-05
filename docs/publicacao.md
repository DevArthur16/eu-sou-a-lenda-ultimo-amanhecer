# Publicação no GitHub Pages e GitHub Projects

O pedido original usa os nomes “Google Sites” e “Google Projects”, mas referencia a documentação de **GitHub Pages** e **GitHub Projects**. Este projeto segue os serviços dos links: o repositório guarda o código e os commits, Pages hospeda o site e o jogo, e Projects acompanha as tarefas.

Este guia descreve o procedimento reproduzível de publicação. A existência dos arquivos de workflow ou do script não significa que o repositório, o site ou o Project já tenham sido criados. A entrega deve apresentar apenas URLs efetivamente obtidas e verificadas.

## 1. Conferir a versão local

Requisitos: **Node.js 22.12 ou superior**, npm, Git e [GitHub CLI](https://cli.github.com/). A versão mínima dentro da linha 22 atende ao requisito do Vite instalado pelo lockfile. Na pasta do projeto:

```sh
npm ci
npm run typecheck
npm test
npm run build
```

O resultado de produção fica em `dist/`. O site é estático e não depende de servidor de aplicação. Os caminhos precisam funcionar no subdiretório de um site de projeto do Pages; a configuração Vite usa uma base relativa para isso.

Para jogar localmente durante o desenvolvimento:

```sh
npm run dev
```

Abra o endereço informado pelo Vite. Para conferir o resultado compilado, execute `npm run preview`. Abrir o HTML diretamente com `file://` pode impedir o carregamento dos módulos; use um servidor HTTP.

## 2. Autenticar o GitHub

A conta e o destino precisam ser conferidos antes da publicação. O script não solicita nem grava senhas ou tokens. Ele utiliza a sessão do `gh`:

```sh
gh auth login --hostname github.com --scopes repo,workflow,project
gh auth status
```

Se já houver uma sessão com permissões insuficientes:

```sh
gh auth refresh --hostname github.com --scopes repo,workflow,project
```

Para tokens clássicos, o script verifica o escopo `project` antes das mutações. Tokens de acesso detalhado e GitHub Apps podem não expor essa lista; nesse caso, o script verifica leitura e a API confirma a autorização de escrita quando a ação é executada. Criar/configurar Pages requer permissão administrativa/Pages do repositório. A conta autenticada deve corresponder ao proprietário pessoal indicado, ou ter associação ativa com a organização escolhida.

## 3. Revisar e publicar os commits existentes

O script exige branch `main`, árvore de trabalho limpa e pelo menos um commit. Ele não cria uma história fictícia, não altera datas de commits e não executa force push.

Confira os commits e alterações:

```sh
git status
git log --oneline --decorate --reverse
```

Primeiro valide o plano sem qualquer chamada remota:

```sh
node scripts/github-publish.mjs --repo DevArthur16/eu-sou-a-lenda-ultimo-amanhecer --dry-run
```

Para criar um novo repositório público e publicar:

```sh
node scripts/github-publish.mjs --repo DevArthur16/eu-sou-a-lenda-ultimo-amanhecer --public
```

A opção `--public` autoriza somente a criação de um repositório novo. Ela não altera a visibilidade de um repositório existente. O proprietário e o nome são argumentos explícitos; adapte-os se estiver usando outra conta.

Se `origin` já estiver ligado a outro serviço ou repositório, use um remote adicional:

```sh
node scripts/github-publish.mjs --repo DevArthur16/eu-sou-a-lenda-ultimo-amanhecer --remote github --public
```

O remote existente será preservado. Um destino que já contém commits sem um remote correspondente no checkout é recusado; examine o histórico antes de configurar esse vínculo. Alterações remotas divergentes também fazem o push normal falhar, sem sobrescrevê-las.

## 4. Conferir GitHub Pages

O script habilita `build_type: workflow` e dispara `.github/workflows/pages.yml` quando não há uma execução em andamento ou concluída com sucesso para o mesmo commit. O workflow:

1. Instala as versões fixadas no lockfile com `npm ci`.
2. Confere tipos e executa os testes.
3. Compila site e jogo em `dist/`.
4. Envia o artefato estático ao Pages.
5. Publica a versão no ambiente `github-pages`.

A configuração usa as ações oficiais `checkout@v6`, `setup-node@v6`, `configure-pages@v6`, `upload-pages-artifact@v5` e `deploy-pages@v5`, verificadas nas fontes oficiais em 5 de dezembro de 2026. O workflow solicita a linha Node 22 e resolve uma versão disponível dessa linha; o ambiente local deve usar pelo menos 22.12. O runtime interno das ações é gerenciado pelo GitHub.

Na aba **Actions**, abra **Publicar GitHub Pages** e confira a execução correspondente ao SHA enviado. Só trate o site como publicado depois do job `deploy` terminar com sucesso e o endereço retornado abrir o site e iniciar o jogo. Em **Settings → Pages**, a fonte deve aparecer como **GitHub Actions**.

O endereço esperado de um projeto costuma seguir o formato `https://PROPRIETARIO.github.io/REPOSITORIO/`, mas o script apresenta o `html_url` efetivamente retornado pela API. Esse endereço configurado, sozinho, não comprova disponibilidade do deploy. Se a primeira execução partir antes de Pages ser habilitado, repita o script para disparar uma nova execução. Erros de indexação temporária de um workflow também podem ser resolvidos repetindo o comando após o push aparecer no GitHub.

## 5. Criar o cronograma no GitHub Projects

A fonte de verdade do planejamento é [tarefas.json](tarefas.json). Cada tarefa contém ID estável, fase, datas, horas, dependências, estado, critérios de aceite e evidências. Atualize apenas os estados comprovados antes da importação.

O script cria ou reutiliza um Project cujo título inclui o repositório, vincula-o ao código e cria uma issue por tarefa. Depois configura os campos:

| Campo | Tipo | Uso |
| --- | --- | --- |
| Start date | Data | Início da barra do Roadmap |
| Target date | Data | Fim da barra do Roadmap |
| Phase | Texto | Etapa do desenvolvimento |
| Status | Seleção única | Todo, In Progress ou Done |

As dependências, os horários e os critérios ficam no corpo das issues. O estado `blocked` permanece em Todo e é identificado no texto. `completed` fecha a issue; o script não reabre issues encerradas manualmente. O restante do corpo da issue, fora dos marcadores gerenciados, é preservado.

Para usar um Project existente, informe o número obtido em sua URL:

```sh
node scripts/github-publish.mjs --repo DevArthur16/eu-sou-a-lenda-ultimo-amanhecer --project-number 1
```

Esse número é apenas um exemplo de argumento; não afirma que o Project 1 é o projeto desta entrega. Confira o proprietário e o número reais antes de executá-lo.

### Visualização Roadmap

No Project, crie uma nova visualização e escolha **Roadmap**. Em **Date fields**, selecione **Start date** e **Target date** e salve a visualização. O GitHub posiciona itens usando datas e oferece zoom de mês, trimestre ou ano. Como a execução foi planejada para um único dia, o detalhamento por horas está no [Gantt da documentação](cronograma.md), enquanto o Roadmap exibe as datas.

O script não promete criar a configuração visual da view nem cálculo automático de caminho crítico. A existência da view e a seleção correta dos campos devem ser verificadas na interface do GitHub. As dependências continuam explicitadas nas issues e no JSON.

## Retomar após uma falha

O script para no primeiro erro relevante e informa o bloqueio. Repositório, commits, Project e issues já criados são preservados. Ao repetir o comando, o Project é localizado pelo título ou número e as issues pelos marcadores `ultimo-amanhecer:Txx`, evitando duplicação. Se houver mais de uma correspondência, ele interrompe a execução para evitar escolher o destino errado.

Para publicar somente código e Pages, sem modificar Projects ou issues:

```sh
node scripts/github-publish.mjs --repo DevArthur16/eu-sou-a-lenda-ultimo-amanhecer --skip-projects
```

Esse modo deixa a etapa de cronograma remoto pendente. Ele não equivale à entrega completa solicitada.

## O que é verificável localmente

Sintaxe do script, integridade do JSON, IDs únicos, dependências sem ciclos e disponibilidade dos arquivos de workflow podem ser conferidos sem login. A criação de repositório, permissões, publicação do Pages e importação de Projects exigem autenticação real e resposta do GitHub. O relatório final deve distinguir essas verificações.

## Fontes oficiais

- [Criar um site GitHub Pages](https://docs.github.com/pt/pages/getting-started-with-github-pages/creating-a-github-pages-site)
- [Workflows personalizados do Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
- [API REST de GitHub Pages](https://docs.github.com/en/rest/pages/pages)
- [API de GitHub Projects e permissões](https://docs.github.com/en/issues/planning-and-tracking-with-projects/automating-your-project/using-the-api-to-manage-projects)
- [Configurar layout Roadmap](https://docs.github.com/en/issues/planning-and-tracking-with-projects/customizing-views-in-your-project/customizing-the-roadmap-layout)
- [Manual do GitHub CLI Projects](https://cli.github.com/manual/gh_project)
- [Release configure-pages v6.0.0](https://github.com/actions/configure-pages/releases/tag/v6.0.0)
- [Release upload-pages-artifact v5.0.0](https://github.com/actions/upload-pages-artifact/releases/tag/v5.0.0)
- [Release deploy-pages v5.0.1](https://github.com/actions/deploy-pages/releases/tag/v5.0.1)
