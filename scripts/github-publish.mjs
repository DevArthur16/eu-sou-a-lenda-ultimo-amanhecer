#!/usr/bin/env node
/**
 * Publishes the existing, committed project to GitHub and imports its plan.
 * Uses the authenticated GitHub CLI. No token is read, stored or printed.
 * Re-running preserves unrelated issues and remote history. See docs/publicacao.md.
 */
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2);
const options = { remote: 'origin', public: false, dryRun: false, skipProjects: false };
const valueOptions = new Map([['--repo', 'repo'], ['--remote', 'remote'], ['--project-number', 'projectNumber'], ['--project-title', 'projectTitle']]);
const usage = `Uso: node scripts/github-publish.mjs --repo PROPRIETARIO/REPOSITORIO [opções]

  --public                 Autoriza criar um NOVO repositório público.
  --remote NOME            Remote Git a usar; padrão: origin. Nunca o sobrescreve.
  --project-number N       Usa um Project existente do proprietário informado.
  --project-title TEXTO    Nome do Project; padrão inclui o repositório completo.
  --skip-projects          Publica código/Pages sem modificar Projects ou issues.
  --dry-run                Valida arquivos e plano local; nenhuma chamada remota.
  --help                   Mostra esta ajuda.

Pré-requisitos: Node 22+, Git, gh autenticado e commits em main.
A execução configura e dispara Pages; só um workflow concluído confirma o deploy.
`;
for (let i = 0; i < argv.length; i++) {
  const arg = argv[i];
  if (arg === '--help' || arg === '-h') { console.log(usage); process.exit(0); }
  if (valueOptions.has(arg)) {
    const value = argv[++i];
    if (!value || value.startsWith('--')) throw new Error(`Falta valor para ${arg}.`);
    options[valueOptions.get(arg)] = value;
  } else if (arg === '--public') options.public = true;
  else if (arg === '--dry-run') options.dryRun = true;
  else if (arg === '--skip-projects') options.skipProjects = true;
  else throw new Error(`Opção desconhecida: ${arg}. Use --help.`);
}

function fail(message) { throw new Error(message); }
function command(binary, args, { input, allowFailure = false } = {}) {
  const result = spawnSync(binary, args, {
    cwd: root, input, encoding: 'utf8', shell: false, maxBuffer: 16 * 1024 * 1024,
    env: { ...process.env, GH_PROMPT_DISABLED: '1', GIT_TERMINAL_PROMPT: '0', NO_COLOR: '1' }
  });
  if (result.error) fail(`${binary} indisponível: ${result.error.message}`);
  if (result.status !== 0 && !allowFailure) {
    const detail = (result.stderr || result.stdout || '').trim()
      .replace(/(?:gh[pousr]_[A-Za-z0-9_]+|github_pat_[A-Za-z0-9_]+)/g, '[credencial removida]');
    fail(`${binary} falhou (${result.status}): ${detail}`);
  }
  return { ok: result.status === 0, output: result.stdout.trim(), error: result.stderr.trim() };
}
function git(args, opts) { return command('git', args, opts); }
function gh(args, opts) { return command('gh', args, opts); }
function api(endpoint, { method = 'GET', body, allow404 = false } = {}) {
  const args = ['api', endpoint, '--hostname', 'github.com', '--method', method, '-H', 'Accept: application/vnd.github+json'];
  if (body !== undefined) args.push('--input', '-');
  const result = gh(args, { input: body === undefined ? undefined : JSON.stringify(body), allowFailure: allow404 });
  if (!result.ok) {
    if (allow404 && /(?:HTTP 404|"status"\s*:\s*"?404)/.test(result.error + result.output)) return null;
    fail(`API GitHub recusou ${method} ${endpoint}: ${result.error || result.output}`);
  }
  return result.output ? JSON.parse(result.output) : null;
}
function graph(query, variables = {}) {
  const response = api('graphql', { method: 'POST', body: { query, variables } });
  if (response.errors?.length) fail(response.errors.map(e => e.message).join('\n'));
  return response.data;
}
function pages(endpoint) {
  const all = [];
  for (let page = 1; ; page++) {
    const separator = endpoint.includes('?') ? '&' : '?';
    const values = api(`${endpoint}${separator}per_page=100&page=${page}`);
    if (!Array.isArray(values)) fail(`Resposta paginada inesperada para ${endpoint}.`);
    all.push(...values);
    if (values.length < 100) return all;
  }
}
function normalizeRemote(url) {
  return url.trim().replace(/^git@github\.com:/, '')
    .replace(/^https:\/\/github\.com\//, '').replace(/^ssh:\/\/git@github\.com\//, '')
    .replace(/\/$/, '').replace(/\.git$/, '').toLowerCase();
}
function validatePlan(plan) {
  if (!Array.isArray(plan.tasks) || !plan.tasks.length) fail('tarefas.json não contém tarefas.');
  const ids = new Set();
  const validStates = new Set(['pending', 'in_progress', 'blocked', 'completed']);
  for (const task of plan.tasks) {
    if (!/^T\d{2,3}$/.test(task.id) || ids.has(task.id)) fail(`ID ausente, inválido ou duplicado: ${task.id}`);
    ids.add(task.id);
    if (!task.title || !validStates.has(task.status)) fail(`Título/status inválido em ${task.id}.`);
    for (const key of ['start_date', 'target_date']) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(task[key]) || Number.isNaN(Date.parse(task[key]))) fail(`Data inválida em ${task.id}: ${key}.`);
    }
    if (task.target_date < task.start_date) fail(`Fim anterior ao início em ${task.id}.`);
    if (!Array.isArray(task.acceptance) || !task.acceptance.length) fail(`Falta aceite em ${task.id}.`);
    if (!Array.isArray(task.dependencies)) fail(`Dependências inválidas em ${task.id}.`);
  }
  const byId = new Map(plan.tasks.map(task => [task.id, task]));
  const active = new Set(), visited = new Set();
  function visit(id) {
    if (active.has(id)) fail(`Ciclo de dependência em ${id}.`);
    if (visited.has(id)) return;
    active.add(id);
    for (const dependency of byId.get(id).dependencies) {
      if (!ids.has(dependency)) fail(`Dependência inexistente ${dependency} em ${id}.`);
      visit(dependency);
    }
    active.delete(id); visited.add(id);
  }
  for (const id of ids) visit(id);
}

async function main() {
  if (!/^[A-Za-z0-9](?:[A-Za-z0-9-]{0,38})\/[A-Za-z0-9._-]+$/.test(options.repo || '')) fail('Informe --repo PROPRIETARIO/REPOSITORIO.');
  if (!/^[A-Za-z0-9][A-Za-z0-9_-]*$/.test(options.remote)) fail('Nome de remote inválido.');
  if (options.projectNumber && !/^[1-9]\d*$/.test(options.projectNumber)) fail('--project-number deve ser um inteiro positivo.');
  const [owner, repository] = options.repo.split('/');
  const plan = JSON.parse(readFileSync(resolve(root, 'docs/tarefas.json'), 'utf8'));
  validatePlan(plan);
  for (const path of ['package.json', 'package-lock.json', '.github/workflows/pages.yml', '.github/workflows/ci.yml']) {
    if (!existsSync(resolve(root, path))) fail(`Arquivo necessário ausente: ${path}.`);
  }
  const packageJson = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'));
  for (const script of ['build', 'test', 'typecheck']) if (!packageJson.scripts?.[script]) fail(`Falta o script npm ${script}.`);
  if (options.dryRun) {
    console.log(`Plano válido: ${plan.tasks.length} tarefas; dependências sem ciclos; destino ${options.repo}.`);
    console.log(`A execução real usará o remote ${options.remote}, enviará main e configurará Pages com Actions.`);
    console.log(options.skipProjects ? 'Projects/Issues serão ignorados.' : 'Projects receberá issues, datas, fases e status do JSON.');
    console.log('Dry-run concluído. Nenhum login, arquivo remoto ou estado Git foi alterado.');
    return;
  }
  if (resolve(git(['rev-parse', '--show-toplevel']).output) !== root) fail('Execute no checkout original do projeto.');
  if (git(['status', '--porcelain']).output) fail('Há mudanças locais sem commit. Revise e faça commit antes de publicar.');
  if (git(['branch', '--show-current']).output !== 'main') fail('A publicação espera o branch main. Selecione main sem descartar alterações.');
  const sha = git(['rev-parse', 'HEAD']).output;
  const remoteResult = git(['remote', 'get-url', options.remote], { allowFailure: true });
  if (remoteResult.ok && normalizeRemote(remoteResult.output) !== options.repo.toLowerCase()) {
    fail(`O remote ${options.remote} já aponta para outro destino. Use --remote github para criar outro remote; o existente foi preservado.`);
  }
  console.log('Verificando conta e permissões...');
  const identityResult = gh(['api', 'user', '--hostname', 'github.com', '--include']);
  const separator = identityResult.output.search(/\r?\n\r?\n/);
  if (separator < 0) fail('Não foi possível interpretar a conta autenticada.');
  const viewer = JSON.parse(identityResult.output.slice(separator).trim());
  const ownerInfo = api(`users/${owner}`);
  if (ownerInfo.type === 'User' && viewer.login.toLowerCase() !== owner.toLowerCase()) {
    fail(`Conta autenticada: ${viewer.login}. O proprietário solicitado é ${owner}. Selecione a conta correta com gh auth switch.`);
  }
  if (ownerInfo.type === 'Organization') {
    const membership = api(`user/memberships/orgs/${owner}`);
    if (membership.state !== 'active') fail(`A conta ${viewer.login} não tem associação ativa com ${owner}.`);
  }
  if (!options.skipProjects) {
    const scopes = identityResult.output.slice(0, separator).match(/^x-oauth-scopes:\s*(.*)$/mi);
    if (scopes && !scopes[1].split(',').map(s => s.trim()).includes('project')) {
      fail('O token clássico não tem escopo project. Execute gh auth refresh -h github.com -s repo,workflow,project e tente novamente.');
    }
    const ownerType = ownerInfo.type === 'Organization' ? 'organization' : 'user';
    graph(`query($login:String!){${ownerType}(login:$login){id projectsV2(first:1){totalCount}}}`, { login: owner });
    // Fine-grained tokens and GitHub Apps may omit scope headers. The query checks
    // visibility; the first mutation still authoritatively checks write access.
  }
  let repo = api(`repos/${options.repo}`, { allow404: true });
  if (!repo) {
    if (!options.public) fail('O repositório não existe. Inclua --public para autorizar a criação de um novo repositório público.');
    console.log(`Criando repositório público ${options.repo}...`);
    gh(['repo', 'create', options.repo, '--public', '--description', 'Jogo de sobrevivência topdown inspirado no romance Eu Sou a Lenda, com Excalibur e arte original.', '--disable-wiki']);
    repo = api(`repos/${options.repo}`);
  } else {
    if (!repo.permissions?.push || !repo.permissions?.admin) fail('A conta precisa poder enviar código e administrar Pages neste repositório.');
    if (!remoteResult.ok) {
      const branches = api(`repos/${options.repo}/branches?per_page=1`);
      if (branches.length) fail('O destino já tem commits e este checkout não tem o remote correspondente. Inspecione o repositório e configure o remote conscientemente antes de continuar.');
    }
    if (!options.skipProjects && !repo.has_issues) fail('Issues estão desativadas no repositório. Ative-as antes de importar o cronograma.');
    console.log(`Reutilizando ${options.repo}; a visibilidade existente foi preservada.`);
  }
  if (!remoteResult.ok) git(['remote', 'add', options.remote, repo.clone_url]);
  // Git authentication uses gh for this operation only. It does not alter the
  // user's global credential helper or expose an access token in the URL.
  const upstream = git(['rev-parse', '--abbrev-ref', '--symbolic-full-name', '@{u}'], { allowFailure: true });
  git(['-c', 'credential.helper=', '-c', 'credential.helper=!gh auth git-credential', 'push', ...(upstream.ok ? [] : ['-u']), options.remote, 'main']);
  console.log(`Commit enviado: ${sha}`);

  console.log('Configurando GitHub Pages...');
  const existingPages = api(`repos/${options.repo}/pages`, { allow404: true });
  if (!existingPages) api(`repos/${options.repo}/pages`, { method: 'POST', body: { build_type: 'workflow' } });
  else if (existingPages.build_type !== 'workflow') api(`repos/${options.repo}/pages`, { method: 'PUT', body: { build_type: 'workflow' } });
  const pageInfo = api(`repos/${options.repo}/pages`);
  const runs = api(`repos/${options.repo}/actions/workflows/pages.yml/runs?per_page=10`, { allow404: true });
  const currentRun = runs?.workflow_runs?.find(run => run.head_sha === sha &&
    (run.status !== 'completed' || run.conclusion === 'success'));
  if (currentRun) console.log(`Workflow existente para este commit: ${currentRun.html_url}`);
  else {
    api(`repos/${options.repo}/actions/workflows/pages.yml/dispatches`, { method: 'POST', body: { ref: 'main' } });
    console.log('Workflow de Pages disparado. Verifique seu resultado na aba Actions.');
  }

  let project;
  if (!options.skipProjects) {
    console.log('Preparando Project e tarefas...');
    const title = options.projectTitle || `Último Amanhecer — ${options.repo}`;
    if (options.projectNumber) {
      project = JSON.parse(gh(['project', 'view', options.projectNumber, '--owner', owner, '--format', 'json']).output);
    } else {
      const list = JSON.parse(gh(['project', 'list', '--owner', owner, '--closed', '--limit', '1000', '--format', 'json']).output);
      const matches = list.projects.filter(item => item.title === title);
      if (matches.length > 1) fail('Há mais de um Project com este título. Especifique --project-number.');
      project = matches[0];
      if (!project) project = JSON.parse(gh(['project', 'create', '--owner', owner, '--title', title, '--format', 'json']).output);
    }
    if (project.closed) fail('O Project selecionado está fechado. Reabra-o conscientemente antes de importar.');
    gh(['project', 'link', String(project.number), '--owner', owner, '--repo', options.repo]);
    function getFields() {
      return graph(`query($id:ID!){node(id:$id){... on ProjectV2{fields(first:100){nodes{
        ... on ProjectV2Field{id name dataType}
        ... on ProjectV2SingleSelectField{id name dataType options{id name}}
      }}}}}`, { id: project.id }).node.fields.nodes;
    }
    let fields = getFields();
    for (const [name, dataType] of [['Start date', 'DATE'], ['Target date', 'DATE'], ['Phase', 'TEXT']]) {
      const field = fields.find(item => item.name === name);
      if (field && field.dataType !== dataType) fail(`O campo ${name} existe com tipo incompatível. Nada foi removido.`);
      if (!field) gh(['project', 'field-create', String(project.number), '--owner', owner, '--name', name, '--data-type', dataType, '--format', 'json']);
    }
    fields = getFields();
    const statusField = fields.find(item => item.name === 'Status' && item.options);
    if (!statusField) fail('O Project não possui campo Status de seleção única. Configure-o antes de retomar.');
    const normalized = s => s.toLowerCase().replace(/\s+/g, ' ').trim();
    function statusOption(state, issue) {
      const name = state === 'completed' || issue.state === 'closed' ? 'done' : state === 'in_progress' ? 'in progress' : 'todo';
      const equivalents = {
        'done': ['done', 'concluído', 'concluída', 'completed'],
        'in progress': ['in progress', 'em andamento', 'in_progress'],
        'todo': ['todo', 'to do', 'a fazer', 'pendente']
      }[name];
      const option = statusField.options.find(item => equivalents.includes(normalized(item.name)));
      if (!option) fail(`Não há opção de Status correspondente a ${name}. Ajuste o campo e tente novamente.`);
      return option.id;
    }
    const existingIssues = pages(`repos/${options.repo}/issues?state=all`).filter(issue => !issue.pull_request);
    const issueMap = new Map();
    const marker = task => `<!-- ultimo-amanhecer:${task.id} -->`;
    const endMarker = task => `<!-- /ultimo-amanhecer:${task.id} -->`;
    function managedBody(task, linkDependencies = true) {
      const dependencies = task.dependencies.length ? task.dependencies.map(id => {
        const issue = issueMap.get(id); return linkDependencies && issue ? `${id}: #${issue.number}` : id;
      }).join(', ') : 'Nenhuma.';
      return [marker(task), `## ${task.id} — ${task.title}`, '', `**Fase:** ${task.phase}`,
        `**Estado no plano:** ${task.status}`, `**Início planejado:** ${task.start_date} ${task.start_time} (${plan.timezone})`,
        `**Fim planejado:** ${task.target_date} ${task.end_time} (${plan.timezone})`,
        `**Dependências:** ${dependencies}`, '', '## Critérios de aceite', '',
        ...task.acceptance.map(text => `- [${task.status === 'completed' ? 'x' : ' '}] ${text}`), '',
        '## Evidências', '', ...(task.evidence?.length ? task.evidence.map(text => `- ${text}`) : ['Ainda não registradas.']), '',
        `Fonte: [docs/tarefas.json](https://github.com/${options.repo}/blob/main/docs/tarefas.json).`,
        'As datas acima são planejamento, não duração real nem datas atribuídas a commits.', endMarker(task)].join('\n');
    }
    for (const task of plan.tasks) {
      const matches = existingIssues.filter(issue => issue.body?.includes(marker(task)));
      if (matches.length > 1) fail(`Mais de uma issue contém a identidade ${task.id}; resolva a duplicidade antes de retomar.`);
      let issue = matches[0];
      if (!issue) issue = api(`repos/${options.repo}/issues`, { method: 'POST', body: {
        title: `[${task.id}] ${task.title}`, body: managedBody(task, false)
      } });
      issueMap.set(task.id, issue);
    }
    for (const task of plan.tasks) {
      let issue = issueMap.get(task.id);
      const start = issue.body.indexOf(marker(task));
      const end = issue.body.indexOf(endMarker(task), start);
      if (end < 0) fail(`Bloco gerenciado incompleto em ${task.id}. Preserve-o ou corrija-o antes de retomar.`);
      const body = issue.body.slice(0, start) + managedBody(task) + issue.body.slice(end + endMarker(task).length);
      const patch = {};
      if (body !== issue.body) patch.body = body;
      if (task.status === 'completed' && issue.state !== 'closed') { patch.state = 'closed'; patch.state_reason = 'completed'; }
      if (Object.keys(patch).length) issue = api(`repos/${options.repo}/issues/${issue.number}`, { method: 'PATCH', body: patch });
      const item = graph(`mutation($project:ID!,$content:ID!){addProjectV2ItemById(input:{projectId:$project,contentId:$content}){item{id}}}`, {
        project: project.id, content: issue.node_id
      }).addProjectV2ItemById.item;
      graph(`mutation($p:ID!,$i:ID!,$sf:ID!,$ef:ID!,$pf:ID!,$st:ID!,$sd:Date!,$ed:Date!,$phase:String!,$option:String!){
        start:updateProjectV2ItemFieldValue(input:{projectId:$p,itemId:$i,fieldId:$sf,value:{date:$sd}}){projectV2Item{id}}
        end:updateProjectV2ItemFieldValue(input:{projectId:$p,itemId:$i,fieldId:$ef,value:{date:$ed}}){projectV2Item{id}}
        phase:updateProjectV2ItemFieldValue(input:{projectId:$p,itemId:$i,fieldId:$pf,value:{text:$phase}}){projectV2Item{id}}
        status:updateProjectV2ItemFieldValue(input:{projectId:$p,itemId:$i,fieldId:$st,value:{singleSelectOptionId:$option}}){projectV2Item{id}}
      }`, { p: project.id, i: item.id, sf: fields.find(f => f.name === 'Start date').id,
        ef: fields.find(f => f.name === 'Target date').id, pf: fields.find(f => f.name === 'Phase').id,
        st: statusField.id, sd: task.start_date, ed: task.target_date, phase: task.phase, option: statusOption(task.status, issue) });
      console.log(`${task.id}: ${issue.html_url}`);
    }
    console.log(`Project: ${project.url}`);
    console.log('Abra uma view Roadmap, selecione Start date / Target date e salve. Esse ajuste visual não é automatizado por este script.');
  }
  console.log(`Repositório: ${repo.html_url}`);
  console.log(`Pages configurado: ${pageInfo.html_url}`);
  console.log(`Acompanhe o deploy: https://github.com/${options.repo}/actions/workflows/pages.yml`);
  console.log('A importação de tarefas não comprova conclusão; os status refletem o JSON e issues já encerradas.');
}

main().catch(error => {
  console.error(`\nPublicação interrompida: ${error.message}`);
  console.error('Etapas remotas já concluídas foram preservadas. Corrija o bloqueio e repita o mesmo comando; não use force push.');
  process.exitCode = 1;
});
