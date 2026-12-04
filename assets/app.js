/* Núcleo · E-CLIC — aplicação.
   Tudo roda no navegador: os dados estão em assets/data-*.js e o estado fica em localStorage. */
(function () {
  'use strict';

  var N = window.NUCLEO || {};
  var P = N.projeto;
  var MODS = ['doc', 'cad', 'hd', 'plan'];
  var MOD_NOME = { doc: 'Documentos', cad: 'Cadastro', hd: 'Horas e Despesas', plan: 'Planejamento', geral: 'Plataforma' };
  var MOD_COR = { doc: 'var(--blue)', cad: 'var(--coral)', hd: 'var(--ocre)', plan: '#4d7c5b' };
  var LS = 'nucleo-eclic:v1';
  var VIEWS = ['conceito', 'passo', 'planilha', 'duvidas'];
  var LENTES = [
    { id: 'enxergar', ic: '◎', nome: 'Enxergar' },
    { id: 'passo', ic: '1·2', nome: 'Passo a passo' },
    { id: 'dia', ic: '≈', nome: 'No dia a dia' },
    { id: 'trabalho', ic: 'Σ', nome: 'No seu trabalho' },
    { id: 'erro', ic: '!', nome: 'Onde se erra' }
  ];
  var LAB_NOME = { csv: 'Gerador de planilhas', codigo: 'Leitor de código', indicadores: 'Calculadora de indicadores', janela: 'Simulador da janela de horas' };
  var LAB_TXT = {
    csv: 'Monte planilhas de carga com os cabeçalhos dos arquivos enviados e dos manuais, valide datas e números e baixe o CSV pronto.',
    codigo: 'Leia um código de documento em segmentos e teste a regra de codificação do projeto antes de cadastrá-la no sistema.',
    indicadores: 'Confira o cálculo de MEC, DEC, DAC, DAF e DIC com os totais do relatório.',
    janela: 'Simule o efeito de Padrão, Ampliados e Permanência na janela de lançamento de horas.'
  };
  var DICAS = {
    conceito: 'Leia o bloco, feche os olhos e explique em voz alta. Se travar, você achou o ponto a revisar.',
    passo: 'Faça o passo a passo em uma tela de teste. Depois escreva o seu, com os nomes que você usa.',
    planilha: 'Baixe o modelo do sistema e compare com o que o gerador produziu antes de enviar.',
    duvidas: 'Se a dúvida não está aqui, anote no tira-dúvidas e leve para o treinamento.'
  };
  var REVISAO = ['d01', 'd06', 'd09', 'd15', 'd16', 'd21', 'd22', 'c05', 'h03', 'h10'];
  var SIM_MODOS = [
    { id: 'revisao', nome: 'Revisão rápida', n: 10, desc: 'As 10 questões mais importantes de todos os módulos, para conferir o essencial.', prova: true },
    { id: 'doc', nome: 'Documentos', n: 28, desc: 'Todo o banco do módulo de Documentos.' },
    { id: 'cad', nome: 'Cadastro', n: 14, desc: 'Clientes, fornecedores, colaboradores, projetos, disciplinas e usuários.' },
    { id: 'hd', nome: 'Horas e Despesas', n: 20, desc: 'Configurações, lançamento, aprovação e relatórios.' },
    { id: 'plan', nome: 'Planejamento', n: 8, desc: 'Questões de prévia, feitas a partir do kick-off e das planilhas.' },
    { id: 'completo', nome: 'Completo', n: 30, desc: '30 questões sorteadas de todos os módulos.' },
    { id: 'misto', nome: 'Misto', n: 12, desc: '3 questões de cada módulo.' }
  ];

  /* ------------------------------------------------------------------ */
  /* estado                                                              */
  /* ------------------------------------------------------------------ */
  var DEF = {
    tema: 'claro', mod: 'doc', topico: 'doc-1', view: 'conceito', lidos: {}, etapa: 2,
    lente: 'enxergar', lenteAtual: 'enxergar', quiz: { hist: [], resp: {}, ultima: {} },
    duv: [], csv: {}, cod: null, ultimo: null, duvFiltro: 'todas'
  };
  var state = carregar();

  function carregar() {
    var s = {};
    try { s = JSON.parse(localStorage.getItem(LS) || '{}') || {}; } catch (e) { s = {}; }
    Object.keys(DEF).forEach(function (k) { if (s[k] === undefined) s[k] = DEF[k]; });
    s.quiz = Object.assign({}, DEF.quiz, s.quiz || {});
    if (!Array.isArray(s.quiz.hist)) s.quiz.hist = [];
    if (!s.quiz.resp) s.quiz.resp = {};
    if (!s.quiz.ultima) s.quiz.ultima = {};
    if (!Array.isArray(s.duv)) s.duv = [];
    if (!s.csv) s.csv = {};
    if (!s.lidos) s.lidos = {};
    if (!N.modulos || !N.modulos[s.mod]) s.mod = 'doc';
    if (!N.modulos[s.mod].topicos.some(function (t) { return t.id === s.topico; })) s.topico = N.modulos[s.mod].topicos[0].id;
    if (VIEWS.indexOf(s.view) < 0) s.view = 'conceito';
    if (!P.etapas[s.etapa - 1]) s.etapa = 2;
    return s;
  }
  function salvar() { try { localStorage.setItem(LS, JSON.stringify(state)); } catch (e) { /* modo privado */ } }

  /* ------------------------------------------------------------------ */
  /* utilidades                                                          */
  /* ------------------------------------------------------------------ */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function uri(a) { return encodeURI(a); }
  /* texto com marcas permitidas (b, i, code…): só escapa o & solto */
  function rico(s) { return String(s == null ? '' : s).replace(/&(?!amp;|lt;|gt;|quot;|#\d+;|#x[0-9a-fA-F]+;)/g, '&amp;'); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function hoje() { var d = new Date(); return pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear(); }
  function embaralhar(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function toast(msg) {
    var t = $('#toast'); if (!t) return;
    t.textContent = msg; t.classList.add('on');
    clearTimeout(t._timer); t._timer = setTimeout(function () { t.classList.remove('on'); }, 2600);
  }
  function copiar(texto, ok) {
    function fallback() {
      var ta = document.createElement('textarea'); ta.value = texto; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); toast(ok || 'Copiado.'); } catch (e) { toast('Não foi possível copiar.'); }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(texto).then(function () { toast(ok || 'Copiado.'); }, fallback);
    else fallback();
  }
  function abrirDialogo(d) { if (!d) return; if (d.showModal) { if (!d.open) d.showModal(); } else d.setAttribute('open', ''); }
  function fecharDialogo(d) { if (!d) return; if (d.close) d.close(); else d.removeAttribute('open'); }
  var arqCache = {};
  function checarArquivo(url) {
    if (arqCache[url]) return arqCache[url];
    if (!window.fetch) return (arqCache[url] = Promise.resolve(true));
    arqCache[url] = fetch(url, { method: 'HEAD' }).then(function (r) { return r.ok; }).catch(function () { return true; });
    return arqCache[url];
  }
  function modDoTopico(id) {
    for (var i = 0; i < MODS.length; i++) { if (N.modulos[MODS[i]].topicos.some(function (t) { return t.id === id; })) return MODS[i]; }
    return null;
  }
  function ajustarVista() {
    if (state.view === 'conceito' || state.view === 'duvidas') return;
    var t = topicoAtual();
    if (!secoesDaVista(t, state.view).length) state.view = 'conceito';
  }
  function topicoAtual() {
    var m = N.modulos[state.mod];
    return m.topicos.filter(function (t) { return t.id === state.topico; })[0] || m.topicos[0];
  }
  function manualDoModulo(id) {
    return P.manuais.filter(function (x) { return x.id === id; })[0] || P.manuais[0];
  }
  function totalTopicos() { var n = 0; MODS.forEach(function (m) { n += N.modulos[m].topicos.length; }); return n; }
  function totalLidos() { var n = 0; MODS.forEach(function (m) { N.modulos[m].topicos.forEach(function (t) { if (state.lidos[t.id]) n++; }); }); return n; }

  /* ------------------------------------------------------------------ */
  /* topo: tema, progresso, navegação                                    */
  /* ------------------------------------------------------------------ */
  function aplicarTema() {
    document.body.classList.toggle('dark', state.tema === 'escuro');
    var meta = $('meta[name=theme-color]'); if (meta) meta.setAttribute('content', state.tema === 'escuro' ? '#1d211e' : '#f5f0e7');
  }
  function renderProgresso() {
    var total = totalTopicos(), lidos = totalLidos(), pct = total ? Math.round(lidos / total * 100) : 0;
    var ring = $('#progress-ring'); if (ring) ring.style.strokeDashoffset = String(100.5 * (1 - pct / 100));
    var num = $('#progress-number'); if (num) num.textContent = pct + '%';
    var det = $('#progress-detail'); if (det) det.textContent = lidos + ' de ' + total;
  }
  function iniciarTopo() {
    $('#theme-toggle').addEventListener('click', function () { state.tema = state.tema === 'escuro' ? 'claro' : 'escuro'; aplicarTema(); salvar(); });
    var links = $$('.topnav a');
    function marcar() {
      var y = window.scrollY + 180, atual = links[0];
      links.forEach(function (a) { var sec = $(a.getAttribute('href')); if (sec && sec.offsetTop <= y) atual = a; });
      links.forEach(function (a) { a.classList.toggle('active', a === atual); });
    }
    window.addEventListener('scroll', marcar, { passive: true });
    marcar();
  }

  /* ------------------------------------------------------------------ */
  /* herói                                                               */
  /* ------------------------------------------------------------------ */
  function renderHeroi() {
    var e = P.etapas[state.etapa - 1];
    $('#hero-etapa').textContent = 'Etapa ' + pad(e.n) + ' de ' + pad(P.etapas.length) + ' · ' + e.t;
    var ul = $('#para-hoje');
    ul.innerHTML = (P.hoje[e.n] || []).map(function (h) {
      return '<li><b>' + esc(MOD_NOME[h.m]) + '</b> <span>' + esc(h.txt) + '</span> <button data-goto="' + h.m + ':' + h.t + '">abrir</button></li>';
    }).join('');
  }
  function irPara(mod, topico, view, rolar) {
    if (!N.modulos[mod]) return;
    state.mod = mod;
    state.topico = topico && N.modulos[mod].topicos.some(function (t) { return t.id === topico; }) ? topico : N.modulos[mod].topicos[0].id;
    if (view) state.view = view;
    ajustarVista();
    state.lenteAtual = state.lente;
    state.ultimo = { mod: state.mod, topico: state.topico, view: state.view };
    salvar();
    renderEstudo();
    if (rolar !== false) { var s = $('#estudo'); if (s) s.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  }

  /* ------------------------------------------------------------------ */
  /* trilhas                                                             */
  /* ------------------------------------------------------------------ */
  function renderTrilhas() {
    var n = state.etapa, e = P.etapas[n - 1], prox = P.etapas[n], dep = P.etapas[n + 1];
    var passos = P.etapas.map(function (x) {
      var cls = x.n < n ? 'done' : (x.n === n ? 'now' : '');
      var rot = x.n < n ? 'feita' : (x.n === n ? 'agora' : (x.n === n + 1 ? 'próxima' : ''));
      return '<button class="' + cls + '" data-step="' + x.n + '" title="Etapa ' + x.n + ': ' + esc(x.t) + '" aria-label="Definir etapa ' + x.n + ' como atual"><i>' + x.n + '</i><small>' + rot + '</small></button>';
    }).join('');
    $('#ciclo-atual').innerHTML =
      '<div class="cycle-top"><span>Etapa ' + pad(e.n) + '</span><strong>Agora</strong></div>' +
      '<h3>' + esc(e.t) + '</h3>' +
      '<div class="subject-pills"><span class="pill">' + esc(e.resp) + '</span><span class="pill blue">' + esc(e.dur) + '</span></div>' +
      '<p class="ciclo-resumo">' + esc(e.resumo) + '</p>' +
      '<div class="week-line" id="step-line" style="--steps:' + P.etapas.length + '" aria-label="Etapas da implantação">' + passos + '</div>' +
      '<div class="step-actions"><button class="ghost" id="avancar-etapa">' + (n < P.etapas.length ? 'Concluir e avançar →' : 'Voltar à etapa 1') + '</button><button class="ghost" data-open-planner>Ver as sete etapas</button></div>';

    $('#ciclo-prox').innerHTML = prox
      ? '<div class="cycle-top"><span>Etapa ' + pad(prox.n) + '</span><strong>Próxima</strong></div><h3>' + esc(prox.t) + '</h3><p>' + esc(prox.resumo) + '</p><div class="locked-line">' + esc(prox.dur) + ' <span>→</span></div>'
      : '<div class="cycle-top"><span>Fim</span><strong>Concluído</strong></div><h3>Implantação concluída</h3><p>Acompanhe os relatórios e indicadores, mantenha o manual interno atualizado e cadastre novos projetos e usuários.</p><div class="locked-line">Operação <span>→</span></div>';
    $('#ciclo-depois').innerHTML = dep
      ? '<div class="cycle-top"><span>Etapa ' + pad(dep.n) + '</span><strong>Depois</strong></div><h3>' + esc(dep.t) + '</h3><p>' + esc(dep.resumo) + '</p><div class="locked-line">' + esc(dep.dur) + ' <span>→</span></div>'
      : '<div class="cycle-top"><span>Depois</span><strong>Rotina</strong></div><h3>O ciclo recomeça no cadastro</h3><p>Novos projetos, novas disciplinas e novos colaboradores passam pelas mesmas telas: projeto, configuração, cadastro e importação.</p><div class="locked-line">Cadastro <span>→</span></div>';
  }
  function renderPlanner() {
    $('#planner-grid').innerHTML = P.etapas.map(function (e) {
      var cls = e.n === state.etapa ? 'atual' : (e.n < state.etapa ? 'feita' : '');
      return '<article class="' + cls + '"><b>' + pad(e.n) + '</b><strong>' + esc(e.t) + '</strong><span>' + esc(e.resp) + '</span>' +
        '<p>' + esc(e.resumo) + '</p><ul>' + e.entregas.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
        '<span>' + esc(e.dur) + '</span>' +
        '<button class="planner-pick" data-step="' + e.n + '">' + (e.n === state.etapa ? 'Etapa atual' : 'Definir como atual') + '</button></article>';
    }).join('');
  }

  /* ------------------------------------------------------------------ */
  /* sala de estudo                                                      */
  /* ------------------------------------------------------------------ */
  function renderModSwitch() {
    $('#mod-switch').innerHTML = MODS.map(function (id) {
      var m = N.modulos[id];
      return '<button data-mod="' + id + '" class="' + (id === state.mod ? 'active' : '') + '" role="tab" aria-selected="' + (id === state.mod) + '" title="' + esc(m.resumo) + '"><span class="dot" style="--dot:' + MOD_COR[id] + '"></span>' + esc(m.nome) + '</button>';
    }).join('');
  }
  function renderTopicTabs() {
    var m = N.modulos[state.mod];
    var h = $('#topic-tabs');
    h.style.setProperty('--cols', m.topicos.length);
    h.innerHTML = m.topicos.map(function (t) {
      return '<button data-topic="' + t.id + '" role="tab" aria-selected="' + (t.id === state.topico) + '" class="' + (t.id === state.topico ? 'active ' : '') + (t.previa ? 'previa ' : '') + (state.lidos[t.id] ? 'lido' : '') + '">' +
        '<span>Tópico</span>' + t.n + '<small>' + esc(t.resumo) + '</small>' + (t.previa ? '<em>prévia</em>' : '') + '</button>';
    }).join('');
  }
  function secoesDaVista(t, v) { return t.secoes.filter(function (s) { return s.v === v; }); }
  function duvidasDoTopico(id) { return N.duvidas.filter(function (d) { return d.t === id; }); }

  function htmlConceito(t, m) {
    var man = manualDoModulo(m.id === 'plan' ? 'kick' : m.id);
    var h = '<header class="lesson-header"><div>' +
      '<p class="lesson-kicker">' + esc(m.nome) + ' · tópico ' + t.n + ' de ' + m.topicos.length + '</p>' +
      '<h2>' + esc(t.titulo) + '</h2><p class="chamada">' + esc(t.chamada) + '</p>' +
      '<div class="topic-tools"><span class="fonte">' + esc(t.fonte) + (t.previa ? ' <span class="stamp">prévia</span>' : '') + ' · <a href="' + uri(man.arq) + '" target="_blank" rel="noopener" data-arq="' + esc(man.arq) + '">abrir PDF</a></span>' +
      '<button class="mark-btn' + (state.lidos[t.id] ? ' on' : '') + '" id="marcar-lido">' + (state.lidos[t.id] ? '✓ Tópico estudado' : 'Marcar como estudado') + '</button></div>' +
      '</div></header>';
    var secs = secoesDaVista(t, 'conceito');
    h += '<div class="blocos">' + secs.map(function (s, i) {
      var id = 'sec-' + t.id + '-c' + i;
      return '<section class="bloco" id="' + id + '"><h4><span>' + pad(i + 1) + '</span>' + esc(s.t) + '</h4><p>' + rico(s.p) + '</p>' +
        (s.lista ? '<ul>' + s.lista.map(function (li) { return '<li>' + rico(li) + '</li>'; }).join('') + '</ul>' : '') +
        (s.alerta ? '<p class="alerta">' + rico(s.alerta) + '</p>' : '') + '</section>';
    }).join('') + '</div>';
    if (t.tabela) {
      h += '<section class="formulas"><h3>' + esc(t.tabela.titulo) + '</h3><div class="tw"><table class="ftable"><tbody>' +
        t.tabela.linhas.map(function (l) { return '<tr><td>' + esc(l[0]) + '</td><td>' + esc(l[1]) + '</td><td>' + esc(l[2]) + '</td></tr>'; }).join('') +
        '</tbody></table></div>' + (t.tabela.nota ? '<p class="nota-tabela">' + esc(t.tabela.nota) + '</p>' : '') + '</section>';
    }
    h += htmlLentes(t);
    if (t.lab) h += '<div class="lab-chamada"><p><b>Laboratório.</b> ' + esc(LAB_TXT[t.lab]) + '</p><button class="ghost" data-open-lab="' + t.lab + '">Abrir laboratório →</button></div>';
    var prox = proximoTopico(t.id);
    if (prox) h += '<div class="lab-chamada prox"><p>Próximo: <b>' + esc(MOD_NOME[prox.mod]) + ' · ' + esc(prox.t.titulo) + '</b></p><button class="ghost" data-goto="' + prox.mod + ':' + prox.t.id + '">Continuar →</button></div>';
    return h;
  }
  function proximoTopico(id) {
    var lista = [];
    MODS.forEach(function (m) { N.modulos[m].topicos.forEach(function (t) { lista.push({ mod: m, t: t }); }); });
    for (var i = 0; i < lista.length - 1; i++) if (lista[i].t.id === id) return lista[i + 1];
    return null;
  }
  function htmlLentes(t) {
    var L = LENTES.filter(function (l) { return l.id === state.lenteAtual; })[0] || LENTES[0];
    var corpo;
    if (L.id === 'passo') corpo = '<ol>' + (t.lentes.passo || []).map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ol>';
    else corpo = '<p>' + esc(t.lentes[L.id] || '') + '</p>';
    var pref = state.lente === L.id;
    return '<section class="jeitos-semana"><h3>Cinco jeitos de entender</h3><div class="lens-tabs" role="tablist" aria-label="Jeitos de entender">' +
      LENTES.map(function (l) { return '<button data-lens="' + l.id + '" role="tab" aria-selected="' + (l.id === L.id) + '" class="' + (l.id === L.id ? 'active ' : '') + (l.id === state.lente ? 'pref' : '') + '"><i>' + l.ic + '</i>' + l.nome + '</button>'; }).join('') +
      '</div><div class="lens-panel"><div class="lens-icon" aria-hidden="true">' + L.ic + '</div><div><div class="lens-label">' + L.nome + '</div><div class="lens-body">' + corpo + '</div>' +
      '<div class="lens-foot"><button class="ghost' + (pref ? ' on' : '') + '" id="lente-pref">' + (pref ? '✓ Este é o meu jeito' : 'Guardar como meu jeito') + '</button><small>O jeito salvo abre primeiro nos próximos tópicos.</small></div></div></div></section>';
  }
  function htmlPasso(t) {
    var secs = secoesDaVista(t, 'passo');
    if (!secs.length) return '<div class="view-empty"><b>Este tópico não tem passo a passo</b>Os passos deste conteúdo estão em outro tópico ou no próprio conceito. Use a lista da esquerda para navegar.</div>';
    return secs.map(function (s, i) {
      var id = 'sec-' + t.id + '-p' + i;
      return '<section class="passo" id="' + id + '"><h4><span>' + pad(i + 1) + '</span>' + esc(s.t) + '</h4><ol>' + s.passos.map(function (p) { return '<li>' + rico(p) + '</li>'; }).join('') + '</ol>' + (s.nota ? '<p class="nota">' + esc(s.nota) + '</p>' : '') + '</section>';
    }).join('');
  }
  function htmlPlanilha(t) {
    var secs = secoesDaVista(t, 'planilha');
    if (!secs.length) return '<div class="view-empty"><b>Este tópico não tem planilha de carga</b>Mesmo assim, o gerador do laboratório monta os modelos de Datas e Custos, atividades, subcontratações, colaboradores, revisões e checklist.<p><button class="ghost" data-open-lab="csv">Abrir o gerador de planilhas →</button></p></div>';
    return secs.map(function (s, i) {
      var id = 'sec-' + t.id + '-l' + i;
      return '<section class="planilha" id="' + id + '"><h4><span>' + pad(i + 1) + '</span>' + esc(s.t) + '</h4><div class="tw"><table class="tv left"><thead><tr>' + s.cols.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        s.linhas.map(function (l) { return '<tr>' + l.map(function (c) { return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>' +
        (s.nota ? '<p class="nota">' + esc(s.nota) + '</p>' : '') + (s.tpl ? '<button class="ghost" data-open-lab="csv" data-tpl="' + s.tpl + '">Abrir no gerador de planilhas →</button>' : '') + '</section>';
    }).join('');
  }
  function htmlDuvidas(t) {
    var ds = duvidasDoTopico(t.id);
    if (!ds.length) return '<div class="view-empty"><b>Nenhuma dúvida registrada para este tópico</b>Se você travou aqui, escreva no tira-dúvidas e leve a pergunta para o treinamento ou para o administrador do sistema.<p><a class="ghost" href="#duvidas" style="text-decoration:none">Ir para o tira-dúvidas →</a></p></div>';
    return '<div class="duv-lista" style="padding:30px 5vw 40px">' + ds.map(function (d, i) {
      var id = 'sec-' + t.id + '-d' + i;
      return '<details class="duv-item" id="' + id + '"><summary><span class="duv-tag ' + (d.m === 'cad' ? 'lp' : '') + '">' + esc(MOD_NOME[d.m]) + '</span><span class="duv-perg">' + esc(d.q) + '</span></summary><div class="duv-resp">' + esc(d.a) + '</div><p class="duv-meta">' + esc(d.fonte) + '</p></details>';
    }).join('') + '</div>';
  }

  function renderEstudo() {
    var m = N.modulos[state.mod], t = topicoAtual();
    document.body.setAttribute('data-mod', state.mod);
    renderModSwitch(); renderTopicTabs();
    $('#view-conceito').innerHTML = htmlConceito(t, m);
    $('#view-passo').innerHTML = htmlPasso(t);
    $('#view-planilha').innerHTML = htmlPlanilha(t);
    $('#view-duvidas').innerHTML = htmlDuvidas(t);
    VIEWS.forEach(function (v) { $('#view-' + v).classList.toggle('on', v === state.view); });
    $$('#views-row .view-link').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-view') === state.view); });
    var lb = $('#view-lab-btn');
    if (lb) { lb.setAttribute('data-view-lab', t.lab || 'csv'); lb.classList.toggle('lab-off', !t.lab); lb.title = LAB_NOME[t.lab] || LAB_NOME.csv; }
    var nd = duvidasDoTopico(t.id).length;
    $('#qcount').textContent = nd ? String(nd) : '';
    renderListaSecoes(t);
    $('#index-note p').textContent = DICAS[state.view] || DICAS.conceito;
    var man = manualDoModulo(m.id === 'plan' ? 'kick' : m.id);
    $$('#view-conceito a[data-arq]').forEach(function (a) { a.href = uri(man.arq); });
    marcarLinksPDF();
  }
  function renderListaSecoes(t) {
    var lista = $('#seclist'), h = '';
    if (state.view === 'conceito' || state.view === 'passo' || state.view === 'planilha') {
      var prefix = { conceito: '-c', passo: '-p', planilha: '-l' }[state.view];
      secoesDaVista(t, state.view).forEach(function (s, i) {
        h += '<button class="qitem" data-sec="sec-' + t.id + prefix + i + '"><b class="st">' + pad(i + 1) + '</b><span class="tt">' + esc(s.t) + '</span></button>';
      });
      if (!h) h = '<p class="sec-vazio">Nada nesta vista.</p>';
    } else if (state.view === 'duvidas') {
      duvidasDoTopico(t.id).forEach(function (d, i) { h += '<button class="qitem" data-sec="sec-' + t.id + '-d' + i + '"><b class="st">' + pad(i + 1) + '</b><span class="tt">' + esc(d.q) + '</span></button>'; });
      if (!h) h = '<p class="sec-vazio">Nenhuma dúvida neste tópico.</p>';
    }
    lista.innerHTML = h;
  }

  /* ------------------------------------------------------------------ */
  /* vocabulário                                                         */
  /* ------------------------------------------------------------------ */
  var vocabFiltro = 'todos', vocabBusca = '', vocabLista = [];
  function renderVocab() {
    var grupos = [];
    N.glossario.forEach(function (x) { if (grupos.indexOf(x.g) < 0) grupos.push(x.g); });
    $('#vocab-grupos').innerHTML = '<button class="vocab-grupo' + (vocabFiltro === 'todos' ? ' on' : '') + '" data-grupo="todos">Todos<small>' + N.glossario.length + '</small></button>' +
      grupos.map(function (g) {
        var n = N.glossario.filter(function (x) { return x.g === g; }).length;
        return '<button class="vocab-grupo' + (vocabFiltro === g ? ' on' : '') + '" data-grupo="' + esc(g) + '">' + esc(g) + '<small>' + n + '</small></button>';
      }).join('');
    var q = vocabBusca.trim().toLowerCase();
    vocabLista = N.glossario.filter(function (x) {
      if (vocabFiltro !== 'todos' && x.g !== vocabFiltro) return false;
      if (!q) return true;
      return (x.t + ' ' + x.d + ' ' + (x.nao || '') + ' ' + (x.onde || '')).toLowerCase().indexOf(q) >= 0;
    });
    $('#vocab-total').textContent = vocabLista.length + ' de ' + N.glossario.length;
    $('#vocab-grid').innerHTML = vocabLista.length ? vocabLista.map(function (x, i) {
      return '<button class="ideia-card termo-card" data-termo="' + i + '"><span class="termo-grupo">' + esc(x.g) + '</span><b>' + esc(x.t) + '</b><span class="ideia-frase">' + esc(x.d) + '</span>' + (x.nao ? '<span class="ideia-meta">não confunda</span>' : '') + '</button>';
    }).join('') : '<p class="duv-vazio">Nenhum termo com esse filtro.</p>';
  }
  function abrirTermo(i, lista) {
    var L = lista || vocabLista;
    var x = L[i]; if (!x) return;
    $('#termo-corpo').innerHTML =
      '<span class="termo-grupo">' + esc(x.g) + '</span><h2 id="termo-titulo">' + esc(x.t) + '</h2><p class="ideia-frase-grande">' + esc(x.d) + '</p>' +
      (x.onde ? '<div class="termo-sec"><h4>Onde aparece</h4><p>' + esc(x.onde) + '</p></div>' : '') +
      (x.nao ? '<div class="termo-sec"><h4>Não confunda</h4><ul class="termo-nao"><li>' + esc(x.nao) + '</li></ul></div>' : '') +
      '<div class="termo-nav ideia-nav"><button class="ghost" data-termo-nav="-1"' + (i <= 0 ? ' disabled' : '') + '>← anterior</button><span>' + (i + 1) + ' de ' + L.length + '</span><button class="ghost" data-termo-nav="1"' + (i >= L.length - 1 ? ' disabled' : '') + '>próximo →</button></div>';
    abrirDialogo($('#termo-dialog'));
    $('#termo-dialog')._i = i;
    $('#termo-dialog')._lista = L;
  }

  /* ------------------------------------------------------------------ */
  /* simulado                                                            */
  /* ------------------------------------------------------------------ */
  var sim = null;
  function renderSimRows() {
    var h = state.quiz.hist.slice(0, 5).map(function (x) {
      return '<div class="sim-row"><strong>' + x.nota + '</strong><small>' + esc(x.nome) + ' · ' + x.acertos + ' de ' + x.total + ' · ' + esc(x.data) + '</small></div>';
    }).join('');
    if (!h) h = '<div class="sim-row"><strong>—</strong><small>nenhum ensaio ainda</small></div>';
    $('#sim-rows').innerHTML = h;
  }
  function renderSimOpcoes() {
    var semPrevia = $('#sim-so-material').checked;
    $('#sim-opts').innerHTML = SIM_MODOS.map(function (m) {
      var n = m.id === 'revisao' ? REVISAO.filter(function (id) { return !semPrevia || !q(id).previa; }).length : (m.id === 'completo' ? Math.min(30, N.quiz.filter(function (x) { return !semPrevia || !x.previa; }).length) : (m.id === 'misto' ? (semPrevia ? 9 : 12) : N.quiz.filter(function (x) { return x.m === m.id && (!semPrevia || !x.previa); }).length));
      return '<button data-sim="' + m.id + '" class="' + (m.prova ? 'sim-prova ' : '') + (sim && sim.modo === m.id ? 'active' : '') + '"><b>' + esc(m.nome) + ' · ' + n + '</b><small>' + esc(m.desc) + '</small></button>';
    }).join('');
  }
  function q(id) { return N.quiz.filter(function (x) { return x.id === id; })[0]; }
  function montarSim(modo, semPrevia) {
    var qs = N.quiz.filter(function (x) { return !semPrevia || !x.previa; });
    var lista;
    if (modo === 'revisao') lista = REVISAO.map(q).filter(function (x) { return x && (!semPrevia || !x.previa); });
    else if (modo === 'completo') lista = embaralhar(qs).slice(0, 30);
    else if (modo === 'misto') {
      lista = [];
      MODS.forEach(function (m) { lista = lista.concat(embaralhar(qs.filter(function (x) { return x.m === m; })).slice(0, 3)); });
      lista = embaralhar(lista);
    } else lista = qs.filter(function (x) { return x.m === modo; });
    lista = embaralhar(lista);
    var ant = state.quiz.ultima[modo];
    if (ant && lista.length > 1 && lista[0].id === ant) lista.push(lista.shift());
    return lista;
  }
  function abrirSim() {
    sim = { modo: 'revisao', lista: [], i: 0, acertos: 0, respostas: [] };
    $('#sim-setup').hidden = false; $('#quiz-area').hidden = true; $('#quiz-result').hidden = true;
    $('#sim-msg').hidden = true;
    renderSimOpcoes();
    abrirDialogo($('#sim-dialog'));
  }
  function comecarSim() {
    var semPrevia = $('#sim-so-material').checked;
    var lista = montarSim(sim.modo, semPrevia);
    if (!lista.length) { var m = $('#sim-msg'); m.hidden = false; m.textContent = 'Esse modo ficou sem questões com o filtro marcado.'; return; }
    sim.lista = lista; sim.i = 0; sim.acertos = 0; sim.respostas = [];
    state.quiz.ultima[sim.modo] = lista[0].id; salvar();
    $('#sim-setup').hidden = true; $('#quiz-result').hidden = true; $('#quiz-area').hidden = false;
    mostrarQuestao();
  }
  function mostrarQuestao() {
    var x = sim.lista[sim.i], n = sim.lista.length;
    $('#quiz-label').textContent = 'Questão ' + (sim.i + 1) + ' de ' + n;
    $('#quiz-bar').style.width = Math.round((sim.i + 1) / n * 100) + '%';
    var mod = N.modulos[x.m], top = mod.topicos.filter(function (t) { return t.id === x.t; })[0];
    $('#quiz-topic').textContent = MOD_NOME[x.m] + ' · ' + (top ? top.titulo : '');
    $('#quiz-q').innerHTML = '<p class="q-enunciado">' + esc(x.q) + '</p><div class="alts" id="quiz-alts">' +
      x.a.map(function (a, i) { return '<button class="alt" data-alt="' + i + '"><span class="l">' + 'ABCD'[i] + '</span><span>' + esc(a) + '</span><span class="m"></span></button>'; }).join('') +
      '</div><div id="quiz-fb"></div>';
    var nx = $('#next-question'); nx.disabled = true;
    nx.firstChild.textContent = sim.i === n - 1 ? 'Ver resultado' : 'Próxima';
  }
  function responder(i) {
    var x = sim.lista[sim.i], ok = i === x.c;
    $$('#quiz-alts .alt').forEach(function (b, k) {
      b.disabled = true;
      if (k === x.c) b.classList.add('ok');
      else if (k === i) b.classList.add('bad');
    });
    $('#quiz-alts').classList.add('done');
    if (ok) sim.acertos++;
    sim.respostas.push({ id: x.id, ok: ok, esc: i });
    state.quiz.resp[x.id] = ok ? 1 : 0;
    $('#quiz-fb').innerHTML = '<div class="feedback' + (ok ? '' : ' bad') + '"><strong>' + (ok ? 'Certa.' : 'Não é essa.') + '</strong>' + esc(x.e) + '</div>' +
      (x.r ? '<div class="dica"><strong>Onde se erra</strong>' + esc(x.r) + '</div>' : '');
    $('#next-question').disabled = false;
  }
  function proximaQuestao() {
    if (sim.i < sim.lista.length - 1) { sim.i++; mostrarQuestao(); return; }
    mostrarResultado();
  }
  function mostrarResultado() {
    var n = sim.lista.length, nota = Math.round(sim.acertos / n * 100) / 10;
    var modo = SIM_MODOS.filter(function (m) { return m.id === sim.modo; })[0];
    state.quiz.hist.unshift({ modo: sim.modo, nome: modo.nome, acertos: sim.acertos, total: n, nota: String(nota).replace('.', ','), data: hoje() });
    state.quiz.hist = state.quiz.hist.slice(0, 8); salvar(); renderSimRows();
    $('#quiz-area').hidden = true; $('#quiz-result').hidden = false;
    $('#result-mark').textContent = String(nota).replace('.', ',');
    $('#quiz-score').textContent = String(sim.acertos); $('#quiz-total').textContent = String(n);
    $('#quiz-nota').textContent = String(nota).replace('.', ',');
    $('#quiz-message').textContent = nota >= 9 ? 'Ótimo. Você domina o essencial deste conteúdo.' : (nota >= 7 ? 'Bom resultado. Revise os itens errados e refaça o ensaio.' : 'Errar aqui é descobrir onde estudar. Volte aos tópicos das questões erradas.');
    $('#quiz-review').innerHTML = sim.respostas.map(function (r) {
      var x = q(r.id);
      return '<div class="review-item"><span class="mk ' + (r.ok ? 'ok' : 'bad') + '">' + (r.ok ? '✓' : '✗') + '</span><div><b>' + esc(x.q) + '</b><p>' + esc(x.a[x.c]) + '</p></div><button class="ghost" data-goto="' + x.m + ':' + x.t + '" data-close-sim>Estudar</button></div>';
    }).join('');
  }

  /* ------------------------------------------------------------------ */
  /* tira-dúvidas                                                        */
  /* ------------------------------------------------------------------ */
  var duvBusca = '';
  function popularDuvSelects() {
    var sel = $('#duv-disc');
    sel.innerHTML = MODS.map(function (m) { return '<option value="' + m + '">' + esc(MOD_NOME[m]) + '</option>'; }).join('') + '<option value="geral">Plataforma (licenças, hospedagem, suporte)</option>';
    sel.value = state.mod;
    popularDuvTopicos();
  }
  function popularDuvTopicos() {
    var m = $('#duv-disc').value, sel = $('#duv-top');
    if (m === 'geral') { sel.innerHTML = '<option value="doc-1">Acesso e plataforma</option><option value="doc-6">Plugins, licenças e suporte</option>'; }
    else sel.innerHTML = N.modulos[m].topicos.map(function (t) { return '<option value="' + t.id + '">' + t.n + ' · ' + esc(t.titulo) + '</option>'; }).join('');
    sel.value = m === state.mod ? state.topico : sel.options[0].value;
    atualizarRoteiro();
  }
  var ROTEIROS = {
    doc: 'Documentos: item, subitem ou aprovador que não aparecem são do responsável pelo projeto. Fluxo por engano, atividade errada ou documento bloqueado também. Senha é com o administrador do sistema. Melhoria ou customização é com o suporte da Profits.',
    cad: 'Cadastro: permissões, e-mail de verificação e reset de senha são do administrador do sistema. Cargos, áreas, status e feriados também são cadastros de administrador.',
    hd: 'Horas e Despesas: data fora da janela é com o gerente. Item, subitem, aprovador e tipo de despesa são do responsável pelo projeto. Alocação é com o gestor do projeto. Sistema travado: F5 e depois administrador.',
    plan: 'Planejamento: o manual do módulo não está no material enviado. Leve as dúvidas para o treinamento dos administradores ou para a consultoria com especialista.',
    geral: 'Plataforma: hospedagem, licenças, customizações, tempo de inatividade e atualizações são tratados com o suporte da Profits.'
  };
  function atualizarRoteiro() {
    var m = $('#duv-disc').value, r = $('#duv-roteiro');
    r.hidden = false;
    r.innerHTML = '<b>Quem procurar</b>' + esc(ROTEIROS[m] || '');
  }
  function renderDuvidas() {
    var mods = ['todas', 'doc', 'cad', 'hd', 'plan', 'geral'];
    $('#duv-filtros').innerHTML = mods.map(function (m) { return '<button type="button" data-f="' + m + '" class="' + (state.duvFiltro === m ? 'active' : '') + '">' + (m === 'todas' ? 'Todas' : esc(MOD_NOME[m])) + '</button>'; }).join('');
    var q = duvBusca.trim().toLowerCase();
    var lista = N.duvidas.filter(function (d) {
      if (state.duvFiltro !== 'todas' && d.m !== state.duvFiltro) return false;
      if (!q) return true;
      return (d.q + ' ' + d.a).toLowerCase().indexOf(q) >= 0;
    });
    $('#duv-total').textContent = lista.length + ' de ' + N.duvidas.length;
    $('#duv-itens').innerHTML = lista.length ? lista.map(function (d) {
      return '<details class="duv-item"><summary><span class="duv-tag ' + (d.m === 'cad' || d.m === 'plan' ? 'lp' : '') + '">' + esc(MOD_NOME[d.m]) + '</span><span class="duv-perg">' + esc(d.q) + '</span></summary><div class="duv-resp">' + esc(d.a) + '</div><p class="duv-meta">' + esc(d.fonte) + '</p></details>';
    }).join('') : '<p class="duv-vazio">Nenhuma dúvida com esse filtro.</p>';
    renderMinhas();
  }
  function renderMinhas() {
    var h = state.duv.length ? '<p class="duv-minhas-tit">Suas dúvidas neste navegador (' + state.duv.length + ')</p>' : '';
    h += state.duv.map(function (d, i) {
      return '<div class="duv-pend"><span class="duv-relogio">◷</span><div><b>' + esc(d.texto) + '</b><small>' + esc(MOD_NOME[d.m] || '') + ' · ' + esc(d.top) + ' · ' + esc(d.data) + '</small>' +
        '<div class="duv-minhas-acoes"><button type="button" class="ghost" data-duv-copia="' + i + '">Copiar texto</button><button type="button" class="ghost" data-duv-email="' + i + '">Abrir no e-mail</button><button type="button" class="ghost" data-duv-exclui="' + i + '">Excluir</button></div></div></div>';
    }).join('');
    $('#duv-minhas').innerHTML = h;
  }
  function textoDuv(d) {
    return 'Dúvida sobre o E-CLIC\nMódulo: ' + (MOD_NOME[d.m] || d.m) + '\nTela/tópico: ' + d.top + '\n\n' + d.texto;
  }
  var imgDuv = null;
  function iniciarDuvidas() {
    popularDuvSelects();
    var ta = $('#duv-texto'), conta = $('#duv-conta');
    function contar() { conta.textContent = ta.value.length + '/2000'; }
    ta.addEventListener('input', contar);
    $('#duv-disc').addEventListener('change', popularDuvTopicos);
    $('#duv-top').addEventListener('change', atualizarRoteiro);
    function mostrarImg(src, nome) {
      imgDuv = { src: src, nome: nome };
      $('#duv-img').src = src; $('#duv-img-info').textContent = nome || 'Imagem colada';
      $('#duv-print').hidden = false;
    }
    ta.addEventListener('paste', function (ev) {
      var items = (ev.clipboardData || {}).items || [];
      for (var i = 0; i < items.length; i++) {
        if (items[i].type.indexOf('image') === 0) {
          ev.preventDefault();
          var f = items[i].getAsFile(), r = new FileReader();
          r.onload = function () { mostrarImg(r.result, f.name || 'print colado'); };
          r.readAsDataURL(f); break;
        }
      }
    });
    $('#duv-arquivo').addEventListener('change', function () {
      var f = this.files && this.files[0]; if (!f) return;
      var r = new FileReader(); r.onload = function () { mostrarImg(r.result, f.name); }; r.readAsDataURL(f);
    });
    $('#duv-tira').addEventListener('click', function () { imgDuv = null; $('#duv-print').hidden = true; $('#duv-arquivo').value = ''; });
    $('#duv-form').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var msg = $('#duv-msg'), txt = ta.value.trim();
      if (txt.length < 10) { msg.className = 'duv-msg erro'; msg.textContent = 'Escreva um pouco mais para a dúvida ficar compreensível.'; return; }
      var topSel = $('#duv-top');
      state.duv.unshift({ m: $('#duv-disc').value, top: topSel.options[topSel.selectedIndex].text, texto: txt, data: hoje() + ' ' + pad(new Date().getHours()) + ':' + pad(new Date().getMinutes()), img: !!imgDuv });
      state.duv = state.duv.slice(0, 30); salvar();
      ta.value = ''; contar(); imgDuv = null; $('#duv-print').hidden = true; $('#duv-arquivo').value = '';
      msg.className = 'duv-msg ok';
      msg.textContent = 'Dúvida guardada neste navegador. Copie o texto abaixo e envie ao administrador do sistema ou ao suporte.';
      renderMinhas();
    });
    $('#duv-busca').addEventListener('input', function () { duvBusca = this.value; renderDuvidas(); });
    $('#duv-filtros').addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-f]'); if (!b) return;
      state.duvFiltro = b.getAttribute('data-f'); salvar(); renderDuvidas();
    });
    $('#duv-minhas').addEventListener('click', function (ev) {
      var c = ev.target.closest('[data-duv-copia]'), e = ev.target.closest('[data-duv-email]'), x = ev.target.closest('[data-duv-exclui]');
      if (c) copiar(textoDuv(state.duv[+c.getAttribute('data-duv-copia')]), 'Texto copiado.');
      if (e) {
        var d = state.duv[+e.getAttribute('data-duv-email')];
        window.location.href = 'mailto:' + P.suporte.email + '?subject=' + encodeURIComponent('Dúvida E-CLIC · ' + (MOD_NOME[d.m] || '')) + '&body=' + encodeURIComponent(textoDuv(d));
      }
      if (x) { state.duv.splice(+x.getAttribute('data-duv-exclui'), 1); salvar(); renderMinhas(); toast('Dúvida excluída.'); }
    });
    renderDuvidas();
  }

  /* ------------------------------------------------------------------ */
  /* busca em linguagem livre                                            */
  /* ------------------------------------------------------------------ */
  function normalizar(s) {
    return String(s == null ? '' : s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }
  function compacto(s) { return normalizar(s).replace(/[^a-z0-9]/g, ''); }
  var PARADAS = {};
  ('a o as os um uma uns umas de do da dos das em no na nos nas por pelo pela pelos pelas para com sem sob sobre entre que quem qual quais quando onde como porque porque se mas mais menos muito muita muitos muitas pouco pouca ja ainda so tambem nao sim e ou ao aos meu minha meus minhas seu sua seus suas este esta estes estas esse essa esses essas aquele aquela aqueles aquelas aquilo isso isto eu voce ele ela eles elas me te lhe lhes teu tua teus tuas dele dela deles delas nosso nossa nossos nossas vosso vossa foi era ser sao esta estao estou estamos tem ha pode podem podia deve devem fazer faz fez fazem feito feita feitos feitas faco diz dizer fala falar vejo ver olho olhar clico clicar abro abrir entro entrar saio sair vou vai ficou fica ficar aparece aparecendo apareceu mostra mostrando mostrou tela erro problema duvida questao ajuda ajude saber consigo consegue conseguir precisa precisam quer querem poderia deveria deveriam precisando tentando tentei tentar tento depois antes agora hoje aqui ali entao assim').split(' ').forEach(function (w) { PARADAS[w] = 1; });
  function radical(t) {
    if (t.length > 5 && t.slice(-2) === 'es') return t.slice(0, -2);
    if (t.length > 4 && t.slice(-1) === 's') return t.slice(0, -1);
    return t;
  }
  function termosDe(texto) {
    var vistos = {}, out = [];
    normalizar(texto).split(/[^a-z0-9]+/).forEach(function (w) {
      if (w.length < 3 || PARADAS[w]) return;
      var r = radical(w);
      if (!vistos[r]) { vistos[r] = 1; out.push(r); }
    });
    return out.slice(0, 12);
  }
  function pontua(termo, tit, txt, titC, txtC) {
    var p = 0, pre = termo.length >= 7 ? termo.slice(0, 6) : null;
    if (tit.indexOf(termo) >= 0 || titC.indexOf(termo) >= 0) p += 10;
    else if (pre && (tit.indexOf(pre) >= 0 || titC.indexOf(pre) >= 0)) p += 6;
    if (txt.indexOf(termo) >= 0 || txtC.indexOf(termo) >= 0) p += 3;
    else if (pre && (txt.indexOf(pre) >= 0 || txtC.indexOf(pre) >= 0)) p += 1;
    return p;
  }
  var indiceBusca = null;
  function construirIndice() {
    if (indiceBusca) return indiceBusca;
    var idx = [];
    MODS.forEach(function (m) {
      N.modulos[m].topicos.forEach(function (t) {
        var porVista = { conceito: [], passo: [], planilha: [], duvidas: [] }, tudo = [];
        t.secoes.forEach(function (s) {
          var txt = [s.t, s.p, (s.lista || []).join(' '), s.alerta, s.nota, (s.passos || []).join(' '), (s.cols || []).join(' '), (s.linhas || []).map(function (l) { return l.join(' '); }).join(' ')].join(' ');
          porVista[s.v].push(txt); tudo.push(txt);
        });
        if (t.tabela) { var tt = [t.tabela.titulo, t.tabela.nota, t.tabela.linhas.map(function (l) { return l.join(' '); }).join(' ')].join(' '); porVista.conceito.push(tt); tudo.push(tt); }
        if (t.lentes) { var ll = [t.lentes.enxergar, (t.lentes.passo || []).join(' '), t.lentes.dia, t.lentes.trabalho, t.lentes.erro].join(' '); porVista.conceito.push(ll); tudo.push(ll); }
        var dts = duvidasDoTopico(t.id).map(function (d) { return d.q + ' ' + d.a; }).join(' ');
        porVista.duvidas.push(dts); tudo.push(dts);
        var tit = [t.titulo, t.resumo, t.chamada].join(' ');
        var txtTudo = tudo.join(' ');
        idx.push({
          tipo: 'topico', mod: m, topico: t.id, n: t.n, titulo: t.titulo, fonte: t.fonte,
          tit: normalizar(tit), txt: normalizar(txtTudo), titC: compacto(tit), txtC: compacto(txtTudo),
          vistas: { conceito: normalizar(porVista.conceito.join(' ')), passo: normalizar(porVista.passo.join(' ')), planilha: normalizar(porVista.planilha.join(' ')), duvidas: normalizar(porVista.duvidas.join(' ')) },
          orig: { conceito: porVista.conceito.join(' '), passo: porVista.passo.join(' '), planilha: porVista.planilha.join(' '), duvidas: porVista.duvidas.join(' ') }
        });
      });
    });
    N.duvidas.forEach(function (d) {
      var txt = d.q + ' ' + d.a;
      idx.push({ tipo: 'duvida', mod: d.m, topico: d.t, titulo: d.q, fonte: d.fonte, resposta: d.a, tit: normalizar(d.q), txt: normalizar(txt), titC: compacto(d.q), txtC: compacto(txt), original: txt });
    });
    N.glossario.forEach(function (x, i) {
      var txt = [x.t, x.d, x.onde, x.nao].join(' ');
      idx.push({ tipo: 'termo', indice: i, titulo: x.t, grupo: x.g, definicao: x.d, tit: normalizar(x.t), txt: normalizar(txt), titC: compacto(x.t), txtC: compacto(txt), original: txt });
    });
    N.quiz.forEach(function (x) {
      var txt = [x.q, x.a.join(' '), x.e, x.r].join(' ');
      idx.push({ tipo: 'quiz', mod: x.m, topico: x.t, titulo: x.q, certa: x.a[x.c], justificativa: x.e, tit: normalizar(x.q), txt: normalizar(txt), titC: compacto(x.q), txtC: compacto(txt), original: txt });
    });
    indiceBusca = idx;
    return idx;
  }
  function trecho(orig, norm, termos) {
    var pos = -1;
    termos.forEach(function (t) {
      var p = norm.indexOf(t);
      if (p < 0 && t.length >= 7) p = norm.indexOf(t.slice(0, 6));
      if (p >= 0 && (pos < 0 || p < pos)) pos = p;
    });
    if (pos < 0) return orig.slice(0, 170);
    var ini = Math.max(0, pos - 55), fim = Math.min(orig.length, pos + 135);
    return (ini > 0 ? '…' : '') + orig.slice(ini, fim).trim() + (fim < orig.length ? '…' : '');
  }
  function destacar(texto, termos) {
    var norm = normalizar(texto), marcas = [];
    termos.forEach(function (t) {
      var p = norm.indexOf(t), n = 0;
      while (p >= 0 && n < 6) {
        var ini = p, fim = p + t.length;
        while (ini > 0 && /[a-z0-9]/.test(norm.charAt(ini - 1))) ini--;
        while (fim < norm.length && /[a-z0-9]/.test(norm.charAt(fim))) fim++;
        marcas.push([ini, fim]);
        p = norm.indexOf(t, p + t.length); n++;
      }
    });
    if (!marcas.length) return esc(texto);
    marcas.sort(function (a, b) { return a[0] - b[0]; });
    var h = '', pos = 0;
    marcas.forEach(function (mk) {
      if (mk[0] < pos) return;
      h += esc(texto.slice(pos, mk[0])) + '<mark>' + esc(texto.slice(mk[0], mk[1])) + '</mark>';
      pos = mk[1];
    });
    return h + esc(texto.slice(pos));
  }
  function htmlResultado(a, termos) {
    var e = a.e;
    if (e.tipo === 'topico') {
      return '<div class="busca-card">' +
        '<div class="busca-card-top"><span class="duv-tag">' + esc(MOD_NOME[e.mod]) + '</span><b>' + esc(e.n + ' · ' + e.titulo) + '</b></div>' +
        '<p>' + destacar(trecho(e.orig[a.vista], e.vistas[a.vista], termos), termos) + '</p>' +
        '<div class="busca-card-acoes"><button type="button" class="ghost" data-busca-topico="' + e.mod + ':' + e.topico + ':' + a.vista + '">Abrir tópico →</button><span>' + esc(e.fonte) + '</span></div></div>';
    }
    if (e.tipo === 'duvida') {
      return '<div class="busca-card">' +
        '<div class="busca-card-top"><span class="duv-tag">' + esc(MOD_NOME[e.mod] || 'Plataforma') + '</span><b>' + destacar(e.titulo, termos) + '</b></div>' +
        '<p>' + destacar(e.resposta, termos) + '</p>' +
        '<div class="busca-card-acoes"><span>' + esc(e.fonte) + '</span></div></div>';
    }
    if (e.tipo === 'termo') {
      return '<div class="busca-card">' +
        '<div class="busca-card-top"><span class="termo-grupo">' + esc(e.grupo) + '</span><b>' + destacar(e.titulo, termos) + '</b></div>' +
        '<p>' + destacar(e.definicao, termos) + '</p>' +
        '<div class="busca-card-acoes"><button type="button" class="ghost" data-busca-termo="' + e.indice + '">Abrir ficha →</button></div></div>';
    }
    return '<div class="busca-card">' +
      '<div class="busca-card-top"><span class="duv-tag">' + esc(MOD_NOME[e.mod]) + '</span><b>' + destacar(e.titulo, termos) + '</b></div>' +
      '<p><b>Certa:</b> ' + destacar(e.certa, termos) + '</p>' +
      '<p>' + destacar(e.justificativa, termos) + '</p>' +
      '<div class="busca-card-acoes"><button type="button" class="ghost" data-busca-topico="' + e.mod + ':' + e.topico + ':conceito">Abrir tópico →</button></div></div>';
  }
  function renderBusca() {
    var campo = $('#busca-duvida'), box = $('#busca-resultados');
    if (!campo || !box) return;
    var bruto = campo.value.trim();
    $('#busca-limpar').hidden = !bruto;
    if (!bruto) { box.innerHTML = ''; return; }
    var termos = termosDe(bruto);
    if (!termos.length) {
      box.innerHTML = '<p class="busca-vazio">Escreva a tela, o passo ou a mensagem que apareceu. Ex.: “senha”, “check-out”, “janela de horas”, “GRD”.</p>';
      return;
    }
    var achados = [];
    construirIndice().forEach(function (e) {
      var pontos = 0, cob = 0;
      termos.forEach(function (t) {
        var p = pontua(t, e.tit, e.txt, e.titC, e.txtC);
        if (p > 0) cob++;
        pontos += p;
      });
      if (pontos > 0) {
        pontos += 20 * (cob / termos.length);
        var vista = 'conceito', melhor = -1;
        if (e.tipo === 'topico') {
          ['conceito', 'passo', 'planilha', 'duvidas'].forEach(function (v) {
            var s = 0;
            termos.forEach(function (t) { if (e.vistas[v].indexOf(t) >= 0) s += 3; });
            if (s > melhor) { melhor = s; vista = v; }
          });
        }
        achados.push({ e: e, pontos: pontos, vista: vista });
      }
    });
    achados.sort(function (a, b) { return b.pontos - a.pontos; });
    if (!achados.length) {
      box.innerHTML = '<p class="busca-vazio">Nada encontrado com essas palavras. Tente o nome da tela, do botão ou da mensagem. Se não achar, use o formulário abaixo para guardar a dúvida.</p>';
      return;
    }
    var grupos = [
      { tipo: 'topico', nome: 'Tópicos', max: 6 },
      { tipo: 'duvida', nome: 'Dúvidas respondidas', max: 5 },
      { tipo: 'termo', nome: 'Vocabulário', max: 5 },
      { tipo: 'quiz', nome: 'Questões do simulado', max: 3 }
    ];
    var h = '<p class="busca-total">' + achados.length + (achados.length === 1 ? ' resultado' : ' resultados') + ' para “' + esc(bruto) + '”</p>';
    grupos.forEach(function (g) {
      var lista = achados.filter(function (a) { return a.e.tipo === g.tipo; }).slice(0, g.max);
      if (!lista.length) return;
      h += '<h4 class="busca-grupo">' + g.nome + '</h4>';
      lista.forEach(function (a) { h += htmlResultado(a, termos); });
    });
    box.innerHTML = h;
  }
  function iniciarBusca() {
    var campo = $('#busca-duvida');
    if (!campo) return;
    campo.addEventListener('input', renderBusca);
    $('#busca-limpar').addEventListener('click', function () { campo.value = ''; renderBusca(); campo.focus(); });
    $('#busca-resultados').addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-busca-topico]');
      if (b) { var p = b.getAttribute('data-busca-topico').split(':'); irPara(p[0], p[1], p[2]); return; }
      var t = ev.target.closest('[data-busca-termo]');
      if (t) {
        abrirTermo(+t.getAttribute('data-busca-termo'), N.glossario);
        var s = $('#glossario'); if (s) s.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  /* ------------------------------------------------------------------ */
  /* biblioteca                                                          */
  /* ------------------------------------------------------------------ */
  function renderBiblioteca() {
    $('#bib-manuais').innerHTML = P.manuais.map(function (x) {
      return '<article class="bib-card ' + x.cor + '"><small>' + esc(x.rev) + ' · ' + x.pgs + ' páginas</small><b>' + esc(x.t) + '</b><p>' + esc(x.resumo) + '</p>' +
        '<a class="bib-link" href="' + uri(x.arq) + '" target="_blank" rel="noopener" data-arq="' + esc(x.arq) + '">Abrir PDF</a></article>';
    }).join('');
    var tpls = P.templates.filter(function (t) { return t.arquivo; });
    $('#bib-modelos').innerHTML = tpls.map(function (t) {
      return '<article class="bib-card ' + t.modulo + '"><small>' + esc(t.origem) + '</small><b>' + esc(t.nome) + '</b><p><code>' + esc(t.cabecalho) + '</code></p>' +
        '<a class="bib-link" href="' + uri(t.arquivo) + '" download data-arq="' + esc(t.arquivo) + '" data-rot="CSV">Baixar CSV</a> <button class="bib-link" data-open-lab="csv" data-tpl="' + t.id + '">Abrir no gerador</button></article>';
    }).join('');
    $('#bib-leituras').innerHTML = P.leituras.map(function (l) {
      return '<div class="leitura"><div><small>' + esc(l.fonte) + '</small><b>' + esc(l.t) + '</b><p>' + esc(l.resumo) + '</p></div><a href="' + esc(l.url) + '" target="_blank" rel="noopener">Abrir ↗</a></div>';
    }).join('');
    $('#total-disc').textContent = P.disciplinas.length + ' valores';
    $('#total-tipos').textContent = P.tiposDoc.length + ' valores';
    renderChips('disc', P.disciplinas); renderChips('tipos', P.tiposDoc);
    checarArquivo(uri(P.manuais[0].arq)).then(ajustarTextosBib);
    $('#busca-disc').addEventListener('input', function () { renderChips('disc', P.disciplinas, this.value); });
    $('#busca-tipos').addEventListener('input', function () { renderChips('tipos', P.tiposDoc, this.value); });
    marcarLinksPDF();
  }
  function ajustarTextosBib(temPdf) {
    if (typeof document === 'undefined') return;
    var intro = $('#bib-intro'), pm = $('#bib-manuais-p'), pmod = $('#bib-modelos-p');
    if (!intro || !pm || !pmod) return;
    if (temPdf) return; /* os textos do HTML já valem para o caso com os arquivos */
    intro.textContent = 'Os quatro manuais do projeto, os modelos de planilha e os textos do blog do E-CLIC que explicam o porquê de cada controle. Os PDFs e os CSVs não são publicados neste site.';
    pm.textContent = 'As páginas citadas em cada tópico são as da revisão indicada. Os PDFs não são publicados: use o manual que você tem do projeto.';
    pmod.textContent = 'Os modelos não são publicados, mas o gerador do laboratório monta todos eles com os cabeçalhos dos arquivos do projeto e dos manuais. Confira no sistema antes de usar.';
  }
  function renderChips(id, lista, busca) {
    var q = (busca || '').trim().toLowerCase();
    var ls = lista.filter(function (x) { return !q || x.toLowerCase().indexOf(q) >= 0; });
    $('#chips-' + id).innerHTML = ls.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') || '<span>Nada encontrado.</span>';
  }
  function marcarLinksPDF() {
    $$('a[data-arq]').forEach(function (a) {
      if (a._checado) return; a._checado = true;
      checarArquivo(uri(a.getAttribute('data-arq'))).then(function (ok) {
        /* o link pode ter sido trocado por outra renderização, ou a página já ter sido fechada */
        if (ok || !a.parentNode || typeof document === 'undefined') return;
        var s = document.createElement('span'); s.className = 'bib-link off'; s.textContent = (a.getAttribute('data-rot') || 'PDF') + ' fora deste site';
        a.parentNode.replaceChild(s, a);
      });
    });
  }

  /* ------------------------------------------------------------------ */
  /* laboratório: gerador de planilhas                                   */
  /* ------------------------------------------------------------------ */
  var csvTpl = 'datas', csvEnc = 'cp1252';
  function tpl(id) { return P.templates.filter(function (t) { return t.id === id; })[0]; }
  function linhasDoTpl(id) {
    if (!state.csv[id]) state.csv[id] = (tpl(id).exemplo || []).map(function (l) { return Object.assign({}, l); });
    return state.csv[id];
  }
  function validar(col, v) {
    v = String(v == null ? '' : v);
    if (/[\r\n]/.test(v)) return 'quebra de linha';
    v = v.trim();
    if (!v) return col.obrig ? 'obrigatório' : '';
    if (col.tipo === 'data') {
      if (!/^\d{2}\/\d{2}\/\d{4}$/.test(v)) return 'use dd/mm/aaaa';
      var p = v.split('/'), d = +p[0], m = +p[1], a = +p[2], dt = new Date(a, m - 1, d);
      if (dt.getFullYear() !== a || dt.getMonth() !== m - 1 || dt.getDate() !== d) return 'data inválida';
    }
    if (col.tipo === 'num' && !/^-?\d+(?:[.,]\d+)?$/.test(v)) return 'apenas números';
    if (col.tipo === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'e-mail inválido';
    return '';
  }
  function gerarCSV(t, linhas) {
    var out = [t.cabecalho], avisos = 0;
    linhas.forEach(function (l) {
      var vals = t.cols.map(function (c) {
        var v = String(l[c.k] == null ? '' : l[c.k]).replace(/[\r\n]+/g, ' ');
        if (v.indexOf(t.sep) >= 0) { v = v.split(t.sep).join(','); avisos++; }
        return v;
      });
      out.push(vals.join(t.sep) + (t.fim || ''));
    });
    return { texto: out.join('\r\n') + '\r\n', avisos: avisos };
  }
  function encodeCP1252(str) {
    var map = { 0x20AC: 0x80, 0x201A: 0x82, 0x0192: 0x83, 0x201E: 0x84, 0x2026: 0x85, 0x2020: 0x86, 0x2021: 0x87, 0x02C6: 0x88, 0x2030: 0x89, 0x0160: 0x8A, 0x2039: 0x8B, 0x0152: 0x8C, 0x017D: 0x8E, 0x2018: 0x91, 0x2019: 0x92, 0x201C: 0x93, 0x201D: 0x94, 0x2022: 0x95, 0x2013: 0x96, 0x2014: 0x97, 0x02DC: 0x98, 0x2122: 0x99, 0x0161: 0x9A, 0x203A: 0x9B, 0x0153: 0x9C, 0x017E: 0x9E, 0x0178: 0x9F };
    var out = new Uint8Array(str.length);
    for (var i = 0; i < str.length; i++) {
      var c = str.charCodeAt(i);
      out[i] = (c < 0x80 || (c >= 0xA0 && c <= 0xFF)) ? c : (map[c] || 0x3F);
    }
    return out;
  }
  function renderCsv() {
    var t = tpl(csvTpl), linhas = linhasDoTpl(csvTpl);
    var h = '<p class="lab-lead">Escolha o modelo, preencha as linhas e baixe o CSV. Os cabeçalhos são os dos arquivos enviados e dos manuais. O gerador não envia nada para o sistema: ele só monta o arquivo.</p>' +
      '<div class="csv-top"><label>Modelo <select id="csv-tpl">' + P.templates.map(function (x) { return '<option value="' + x.id + '"' + (x.id === csvTpl ? ' selected' : '') + '>' + esc(x.nome) + ' · ' + esc(MOD_NOME[x.modulo]) + '</option>'; }).join('') + '</select></label>' +
      '<label>Codificação <select id="csv-enc" class="compact"><option value="cp1252"' + (csvEnc === 'cp1252' ? ' selected' : '') + '>Windows-1252 (como os modelos)</option><option value="utf8"' + (csvEnc === 'utf8' ? ' selected' : '') + '>UTF-8 com BOM</option></select></label></div>' +
      '<p class="csv-cols"><b>Cabeçalho:</b> <code>' + esc(t.cabecalho) + '</code><br>' + esc(t.origem) + '. ' + esc(t.nota) + '</p>' +
      '<div class="csv-wrap"><table class="csv-tab"><thead><tr>' + t.cols.map(function (c) { return '<th>' + esc(c.t) + (c.obrig ? '<i>*</i>' : '') + '</th>'; }).join('') + '<th></th></tr></thead><tbody id="csv-body">' +
      (linhas.length ? '' : '<tr><td colspan="' + (t.cols.length + 1) + '" class="csv-vazio">Nenhuma linha. Clique em "Adicionar linha".</td></tr>') + '</tbody></table></div>' +
      '<div class="csv-actions"><button class="ghost" id="csv-add">+ Adicionar linha</button><button class="ghost" id="csv-exemplo">Carregar exemplo</button><button class="ghost" id="csv-limpar">Limpar tudo</button><button class="primary-button" id="csv-baixar">Baixar CSV <span>↓</span></button><button class="ghost" id="csv-copiar">Copiar conteúdo</button></div>' +
      '<pre class="csv-preview" id="csv-preview"></pre><p class="csv-msg" id="csv-msg" role="status"></p>' +
      '<p class="lab-rodape">Campos com asterisco são obrigatórios. O arquivo sai com separador ponto e vírgula e fim de linha CRLF. Dentro das células, use vírgula no lugar do ponto e vírgula e não use quebra de linha.</p>';
    $('#lab-csv').innerHTML = h;
    var body = $('#csv-body');
    linhas.forEach(function (l, i) {
      var tr = document.createElement('tr');
      t.cols.forEach(function (c) {
        var td = document.createElement('td'), v = l[c.k] == null ? '' : l[c.k], campo;
        if (c.tipo === 'lista') {
          campo = document.createElement('select');
          campo.innerHTML = '<option value="">Selecione…</option>' + P[c.opcoes].map(function (o) { return '<option value="' + esc(o) + '">' + esc(o) + '</option>'; }).join('');
          campo.value = v;
        } else {
          campo = document.createElement('input'); campo.type = 'text'; campo.value = v;
          campo.placeholder = c.ex || (c.tipo === 'data' ? 'dd/mm/aaaa' : '');
          if (c.dica) campo.title = c.dica;
        }
        campo.setAttribute('data-i', i); campo.setAttribute('data-k', c.k);
        campo.setAttribute('aria-label', c.t + ', linha ' + (i + 1));
        var er = validar(c, v); if (er) campo.classList.add('err');
        campo.addEventListener('input', function () {
          linhas[i][c.k] = this.value;
          var e = validar(c, this.value); this.classList.toggle('err', !!e); this.title = e || c.dica || '';
          salvar(); atualizarPreview();
        });
        td.appendChild(campo); tr.appendChild(td);
      });
      var tdA = document.createElement('td'); tdA.className = 'act';
      tdA.innerHTML = '<button class="rm" aria-label="Remover linha ' + (i + 1) + '">×</button>';
      tdA.firstChild.addEventListener('click', function () { linhas.splice(i, 1); salvar(); renderCsv(); });
      tr.appendChild(tdA); body.appendChild(tr);
    });
    $('#csv-tpl').addEventListener('change', function () { csvTpl = this.value; renderCsv(); });
    $('#csv-enc').addEventListener('change', function () { csvEnc = this.value; atualizarPreview(); });
    $('#csv-add').addEventListener('click', function () { var l = {}; t.cols.forEach(function (c) { l[c.k] = ''; }); linhas.push(l); salvar(); renderCsv(); });
    $('#csv-exemplo').addEventListener('click', function () { state.csv[csvTpl] = (t.exemplo && t.exemplo.length ? t.exemplo : [exemploDoTpl(t)]).map(function (l) { return Object.assign({}, l); }); salvar(); renderCsv(); });
    $('#csv-limpar').addEventListener('click', function () { state.csv[csvTpl] = []; salvar(); renderCsv(); });
    $('#csv-baixar').addEventListener('click', function () { baixarCsv(); });
    $('#csv-copiar').addEventListener('click', function () { copiar(gerarCSV(t, linhas).texto, 'Conteúdo copiado.'); });
    atualizarPreview();
  }
  function exemploDoTpl(t) { var l = {}; t.cols.forEach(function (c) { l[c.k] = c.ex || (c.tipo === 'lista' ? P[c.opcoes][0] : ''); }); return l; }
  function atualizarPreview() {
    var t = tpl(csvTpl), linhas = linhasDoTpl(csvTpl), r = gerarCSV(t, linhas), pre = $('#csv-preview'), msg = $('#csv-msg');
    if (!pre) return;
    var linhasTxt = r.texto.replace(/\r\n$/, '').split('\r\n');
    pre.innerHTML = linhasTxt.map(function (l, i) { return (i === 0 ? '<span class="cab">' : '') + esc(l) + (i === 0 ? '</span>' : ''); }).join('\n');
    var erros = 0;
    linhas.forEach(function (l) { t.cols.forEach(function (c) { if (validar(c, l[c.k])) erros++; }); });
    if (!linhas.length) { msg.className = 'csv-msg'; msg.textContent = 'Adicione pelo menos uma linha para baixar o arquivo.'; }
    else if (erros) { msg.className = 'csv-msg erro'; msg.textContent = erros + ' campo(s) com problema: campos em vermelho. Corrija antes de carregar no sistema.'; }
    else { msg.className = 'csv-msg ok'; msg.textContent = 'Pronto: ' + linhas.length + ' linha(s).' + (r.avisos ? ' ' + r.avisos + ' ponto(s) e vírgula dentro de células foram trocados por vírgula.' : ''); }
  }
  function baixarCsv() {
    var t = tpl(csvTpl), linhas = linhasDoTpl(csvTpl);
    if (!linhas.length) { toast('Adicione pelo menos uma linha.'); return; }
    var texto = gerarCSV(t, linhas).texto, bytes, tipo;
    if (csvEnc === 'utf8') {
      var b = new TextEncoder().encode(texto), out = new Uint8Array(b.length + 3);
      out[0] = 0xEF; out[1] = 0xBB; out[2] = 0xBF; out.set(b, 3); bytes = out; tipo = 'text/csv;charset=utf-8';
    } else { bytes = encodeCP1252(texto); tipo = 'text/csv;charset=windows-1252'; }
    var blob = new Blob([bytes], { type: tipo }), url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = t.nome + '.csv'; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(url); document.body.removeChild(a); }, 500);
    toast('Arquivo ' + t.nome + '.csv gerado.');
  }

  /* ------------------------------------------------------------------ */
  /* laboratório: leitor de código                                      */
  /* ------------------------------------------------------------------ */
  var COD_DEF = {
    entrada: 'SKBSES001-01-1-EL-ARR-0001-0',
    revisao: true,
    siglas: 'EL=Elétrica',
    campos: [
      { nome: 'Projeto', sig: 'Código do projeto' },
      { nome: 'Campo 2', sig: 'A definir com a regra do projeto' },
      { nome: 'Campo 3', sig: 'A definir com a regra do projeto' },
      { nome: 'Disciplina', sig: 'Sigla da disciplina' },
      { nome: 'Campo 5', sig: 'A definir com a regra do projeto' },
      { nome: 'Sequencial', sig: 'Número do documento' }
    ]
  };
  function codState() { if (!state.cod) state.cod = JSON.parse(JSON.stringify(COD_DEF)); return state.cod; }
  function renderCodigo() {
    var c = codState();
    var h = '<p class="lab-lead"><b>Rascunho de regra de codificação.</b> A regra oficial é a cadastrada em Configurações > Regras de Codificação. O que está aqui serve para a equipe discutir o padrão antes de cadastrar. Os campos 2, 3 e 5 do exemplo não têm significado conhecido no material: edite os nomes.</p>' +
      '<label class="sr-only" for="cod-in">Código ou nome do arquivo</label><input class="cod-in" id="cod-in" value="' + esc(c.entrada) + '" spellcheck="false" autocomplete="off">' +
      '<div class="cod-segs" id="cod-segs"></div><p class="cod-ex" id="cod-ex"></p>' +
      '<h3 class="lab-secao">Campos da regra</h3><div class="cod-head"><span>Nome do campo</span><span>Significado</span><span>Segmento do exemplo</span><span></span></div><div class="cod-rules" id="cod-rules"></div>' +
      '<div class="csv-actions"><button class="ghost" id="cod-add">+ Adicionar campo</button><label class="ghost"><input type="checkbox" id="cod-rev" ' + (c.revisao ? 'checked' : '') + '> o último segmento é a revisão</label></div>' +
      '<label class="duv-rot" for="cod-siglas">Siglas conhecidas</label><input class="cod-in" id="cod-siglas" value="' + esc(c.siglas) + '" style="font-size:13px" spellcheck="false">' +
      '<p class="lab-rodape">Para importar um arquivo, o nome dele é o código mais a revisão, separados por <code>-</code>, <code>_</code> ou <code>=</code>. Exemplo do material: <code>SKBSES001-01-1-EL-ARR-0001-0.pdf</code>.</p>';
    $('#lab-codigo').innerHTML = h;
    var rules = $('#cod-rules');
    c.campos.forEach(function (f, i) {
      var row = document.createElement('div'); row.className = 'cod-rule';
      row.innerHTML = '<input value="' + esc(f.nome) + '" aria-label="Nome do campo ' + (i + 1) + '"><input value="' + esc(f.sig) + '" aria-label="Significado do campo ' + (i + 1) + '"><input value="' + esc(segExemplo(i)) + '" disabled aria-label="Segmento ' + (i + 1) + ' do exemplo"><button class="rm" aria-label="Remover campo ' + (i + 1) + '">×</button>';
      row.children[0].addEventListener('input', function () { f.nome = this.value; salvar(); decodificar(); });
      row.children[1].addEventListener('input', function () { f.sig = this.value; salvar(); decodificar(); });
      row.children[3].addEventListener('click', function () { c.campos.splice(i, 1); salvar(); renderCodigo(); });
      rules.appendChild(row);
    });
    $('#cod-in').addEventListener('input', function () { c.entrada = this.value; salvar(); decodificar(); });
    $('#cod-siglas').addEventListener('input', function () { c.siglas = this.value; salvar(); decodificar(); });
    $('#cod-rev').addEventListener('change', function () { c.revisao = this.checked; salvar(); decodificar(); });
    $('#cod-add').addEventListener('click', function () { c.campos.push({ nome: 'Campo ' + (c.campos.length + 1), sig: 'A definir' }); salvar(); renderCodigo(); });
    decodificar();
  }
  function segExemplo(i) { return (COD_DEF.entrada.split('-')[i] || ''); }
  function decodificar() {
    var c = codState(), entrada = (c.entrada || '').trim().replace(/\.(pdf|dwg|docx|xlsx|zip)$/i, ''), segs = entrada ? entrada.split('-') : [];
    var mapa = {};
    (c.siglas || '').split(/[;,]/).forEach(function (p) { var x = p.split('='); if (x.length === 2) mapa[x[0].trim().toUpperCase()] = x[1].trim(); });
    var nCampos = c.campos.length, rev = c.revisao ? segs[segs.length - 1] : null, corpo = c.revisao ? segs.slice(0, -1) : segs;
    var h = '', ok = corpo.length === nCampos;
    c.campos.forEach(function (f, i) {
      var v = corpo[i] || '—', sig = mapa[v.toUpperCase()];
      h += '<div class="cod-seg' + (sig ? ' ok' : '') + '"><small>' + esc(f.nome) + '</small><b>' + esc(v) + '</b><span>' + esc(sig ? f.sig + ': ' + sig : f.sig) + '</span></div>';
    });
    if (c.revisao) h += '<div class="cod-seg rev"><small>Revisão</small><b>' + esc(rev || '—') + '</b><span>separada por hífen no nome do arquivo</span></div>';
    $('#cod-segs').innerHTML = h;
    var ex = $('#cod-ex');
    if (!entrada) ex.textContent = 'Digite um código ou o nome de um arquivo.';
    else if (!ok) ex.innerHTML = 'O código tem <b>' + corpo.length + '</b> segmento(s) e a regra tem <b>' + nCampos + '</b> campo(s). Ajuste a regra ou o código.';
    else ex.innerHTML = 'Código: <code>' + esc(corpo.join('-')) + '</code>' + (c.revisao ? ' · revisão <code>' + esc(rev) + '</code> · nome do arquivo para importação: <code>' + esc(corpo.join('-') + '-' + rev) + '</code>' : '');
  }

  /* ------------------------------------------------------------------ */
  /* laboratório: indicadores                                           */
  /* ------------------------------------------------------------------ */
  var INDS = [
    { id: 'mec', nome: 'MEC', sub: 'Média de Erro de Checklist', a: 'A · total de itens corretos e incorretos', b: 'B · total de itens incorretos', calc: function (a, b) { return a ? b / a : null; }, fmt: function (v) { return v == null ? '—' : v.toFixed(3).replace('.', ',') + ' (' + Math.round(v * 100) + '%)'; }, nota: 'Considera apenas o primeiro checklist preenchido por revisão do documento.' },
    { id: 'dec', nome: 'DEC', sub: 'Documentos com Erro em Checklist', a: 'A · documentos com checklists', b: 'B · documentos com ao menos 1 item incorreto', calc: function (a, b) { return a ? b / a : null; }, fmt: pct, nota: 'Considera apenas o primeiro checklist preenchido por revisão.' },
    { id: 'dac', nome: 'DAC', sub: 'Documentos Aprovados pelo Cliente', a: 'A · documentos verificados pelo cliente', b: 'B · verificados e aprovados', calc: function (a, b) { return a ? b / a : null; }, fmt: pct, nota: 'Considera apenas o primeiro retorno do cliente.' },
    { id: 'daf', nome: 'DAF', sub: 'Diferença de Avanço Físico', a: 'A · documentos com data planejada no mês', b: 'B · emitidos no prazo', calc: function (a, b) { return a ? b / a : null; }, fmt: pct, nota: 'O texto do manual fala em "não emitidos no prazo", mas a fórmula usa os emitidos no prazo. Confirme a leitura com a Profits.' },
    { id: 'dic', nome: 'DIC', sub: 'Dias para Incorporação de Comentários', a: 'C · documentos com retorno recusado ou com comentários', b: 'Σ(B − A) · soma dos dias entre retorno e emissão', calc: function (a, b) { return a ? b / a : null; }, fmt: function (v) { return v == null ? '—' : v.toFixed(1).replace('.', ',') + ' dias'; }, nota: 'Considera apenas documentos emitidos depois do markup e os que não passaram da meta cadastrada.' }
  ];
  function pct(v) { return v == null ? '—' : (Math.round(v * 1000) / 10).toString().replace('.', ',') + '%'; }
  function renderIndicadores() {
    $('#lab-indicadores').innerHTML = '<p class="lab-lead">Digite os totais do relatório e confira o valor do indicador. As fórmulas são as do manual de Documentos, capítulo 8.</p><div class="ind-grid">' +
      INDS.map(function (x) {
        return '<div class="ind-card" data-ind="' + x.id + '"><h5>' + x.nome + ' <small>' + esc(x.sub) + '</small></h5><p>' + esc(x.nota) + '</p>' +
          '<label>' + esc(x.a) + '<input type="number" min="0" step="1" data-in="a" placeholder="0"></label><label>' + esc(x.b) + '<input type="number" min="0" step="1" data-in="b" placeholder="0"></label>' +
          '<div class="ind-res"><span>Resultado</span><strong data-out>—</strong></div></div>';
      }).join('') + '</div><p class="lab-rodape">As métricas e metas de cada indicador são editáveis em Tabelas Auxiliares > Indicadores. Os indicadores também são exportáveis para Excel.</p>';
    $$('#lab-indicadores .ind-card').forEach(function (card) {
      var x = INDS.filter(function (i) { return i.id === card.getAttribute('data-ind'); })[0];
      function calc() {
        var a = parseFloat($('[data-in=a]', card).value), b = parseFloat($('[data-in=b]', card).value);
        $('[data-out]', card).textContent = (isNaN(a) || isNaN(b)) ? '—' : x.fmt(x.calc(a, b));
      }
      $$('input', card).forEach(function (i) { i.addEventListener('input', calc); });
    });
  }

  /* ------------------------------------------------------------------ */
  /* laboratório: janela de horas                                       */
  /* ------------------------------------------------------------------ */
  var JAN = { padrao: 7, ampliados: 30, permanencia: 5, ampliado: false, ref: null };
  function renderJanela() {
    var ref = JAN.ref || hoje();
    $('#lab-janela').innerHTML = '<p class="lab-lead">Simule o efeito de Padrão, Ampliados e Permanência. A data de referência é hoje por padrão; troque para testar um lançamento atrasado.</p>' +
      '<div class="jan-grid"><div class="jan-ctl">' +
      '<label>Padrão (dias)<input type="number" id="jan-padrao" min="0" value="' + JAN.padrao + '"></label>' +
      '<label>Ampliados (dias)<input type="number" id="jan-ampliados" min="0" value="' + JAN.ampliados + '"></label>' +
      '<label>Permanência (dias)<input type="number" id="jan-perm" min="0" value="' + JAN.permanencia + '"></label>' +
      '<label>Data de referência<input type="text" id="jan-ref" value="' + esc(ref) + '" placeholder="dd/mm/aaaa"></label>' +
      '<label class="chk"><input type="checkbox" id="jan-amp"' + (JAN.ampliado ? ' checked' : '') + '> cadastro ampliado habilitado</label>' +
      '</div><div class="jan-res" id="jan-res"></div></div>' +
      '<div class="ind-nota">Simulação simplificada. O manual não diz se a contagem é feita a partir de hoje ou do fim do ciclo de pagamento, nem como os dias úteis entram. Use para discutir a política interna de lançamento e confirme os detalhes com a Profits.</div>';
    ['jan-padrao', 'jan-ampliados', 'jan-perm', 'jan-ref', 'jan-amp'].forEach(function (id) { $('#' + id).addEventListener('input', lerJanela); });
    lerJanela();
  }
  function lerJanela() {
    JAN.padrao = Math.max(0, parseInt($('#jan-padrao').value, 10) || 0);
    JAN.ampliados = Math.max(0, parseInt($('#jan-ampliados').value, 10) || 0);
    JAN.permanencia = Math.max(0, parseInt($('#jan-perm').value, 10) || 0);
    JAN.ampliado = $('#jan-amp').checked;
    var v = $('#jan-ref').value, p = v.split('/'), base = new Date(+p[2], +p[1] - 1, +p[0]);
    JAN.ref = v;
    var res = $('#jan-res');
    if (isNaN(base.getTime())) { res.innerHTML = '<p>Digite a data de referência no formato dd/mm/aaaa.</p>'; return; }
    var dias = JAN.ampliado ? JAN.ampliados : JAN.padrao, diasNomes = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
    var h = '<h5>' + (JAN.ampliado ? 'Cadastro ampliado ativo: ' + dias + ' dias' : 'Janela padrão: ' + dias + ' dias') + '</h5>' +
      '<p>De <b>' + fmtData(addDias(base, -dias)) + '</b> a <b>' + fmtData(base) + '</b> as datas ficam disponíveis para lançamento. ' +
      (JAN.ampliado ? 'A liberação é desabilitada automaticamente após ' + JAN.permanencia + ' dia(s) de permanência.' : 'Para datas mais antigas, o cadastro ampliado precisa ser habilitado no módulo de Cadastro.') + '</p>' +
      '<div class="jan-dias">';
    for (var i = 27; i >= 0; i--) {
      var d = addDias(base, -i), dif = i, cls = dif === 0 ? 'ok' : (dif <= JAN.padrao ? 'ok' : (JAN.ampliado && dif <= JAN.ampliados ? 'amp' : 'fech'));
      h += '<div class="jan-dia ' + cls + '"><b>' + pad(d.getDate()) + '</b>' + diasNomes[d.getDay()] + '<br>' + pad(d.getMonth() + 1) + '</div>';
    }
    h += '</div><div class="jan-leg"><span><i class="ok"></i>no prazo padrão</span><span><i class="amp"></i>só com cadastro ampliado</span><span><i></i>fora da janela</span></div>';
    res.innerHTML = h;
  }
  function addDias(d, n) { var x = new Date(d.getTime()); x.setDate(x.getDate() + n); return x; }
  function fmtData(d) { return pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear(); }

  /* ------------------------------------------------------------------ */
  /* laboratório: painel                                                 */
  /* ------------------------------------------------------------------ */
  var labAtual = 'csv';
  function abrirLab(ferramenta, tplId) {
    if (tplId && tpl(tplId)) csvTpl = tplId;
    labAtual = ferramenta || labAtual;
    $$('#lab-tabs button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-lab') === labAtual); });
    ['csv', 'codigo', 'indicadores', 'janela'].forEach(function (k) { $('#lab-' + k).classList.toggle('on', k === labAtual); });
    if (labAtual === 'csv') renderCsv(); else if (labAtual === 'codigo') renderCodigo(); else if (labAtual === 'indicadores') renderIndicadores(); else renderJanela();
    abrirDialogo($('#lab-dialog'));
  }

  /* ------------------------------------------------------------------ */
  /* eventos globais                                                     */
  /* ------------------------------------------------------------------ */
  function iniciarEventos() {
    document.addEventListener('click', function (ev) {
      var t = ev.target;
      var close = t.closest('[data-close-dialog]');
      if (close) { fecharDialogo(close.closest('dialog')); return; }
      if (t.tagName === 'DIALOG') { var r = t.getBoundingClientRect(); if (t.clientX < r.left || t.clientX > r.right || t.clientY < r.top || t.clientY > r.bottom) fecharDialogo(t); return; }
      var g = t.closest('[data-goto]');
      if (g) { var p = g.getAttribute('data-goto').split(':'); if (t.hasAttribute('data-close-sim')) fecharDialogo($('#sim-dialog')); irPara(p[0], p[1]); return; }
      var pl = t.closest('[data-open-planner]');
      if (pl) { renderPlanner(); abrirDialogo($('#planner-dialog')); return; }
      var st = t.closest('[data-step]');
      if (st) { state.etapa = +st.getAttribute('data-step'); salvar(); renderHeroi(); renderTrilhas(); if ($('#planner-dialog').open) renderPlanner(); return; }
      var lb = t.closest('[data-open-lab]');
      if (lb) { abrirLab(lb.getAttribute('data-open-lab'), lb.getAttribute('data-tpl')); return; }
      var tm = t.closest('[data-termo]');
      if (tm) { abrirTermo(+tm.getAttribute('data-termo')); return; }
      var tn = t.closest('[data-termo-nav]');
      if (tn) { var dlg = $('#termo-dialog'); abrirTermo(dlg._i + +tn.getAttribute('data-termo-nav'), dlg._lista || vocabLista); return; }
      var gp = t.closest('[data-grupo]');
      if (gp) { vocabFiltro = gp.getAttribute('data-grupo'); renderVocab(); return; }
    });

    $('#continuar').addEventListener('click', function () {
      var u = state.ultimo;
      if (u && N.modulos[u.mod]) irPara(u.mod, u.topico, u.view);
      else { var h = (P.hoje[state.etapa] || [])[0]; if (h) irPara(h.m, h.t); else irPara(state.mod, state.topico); }
    });
    $('#trilhas').addEventListener('click', function (ev) {
      if (!ev.target.closest('#avancar-etapa')) return;
      state.etapa = state.etapa < P.etapas.length ? state.etapa + 1 : 1; salvar(); renderHeroi(); renderTrilhas();
      toast('Etapa atual: ' + P.etapas[state.etapa - 1].t);
    });
    $('#start-sim').addEventListener('click', abrirSim);

    /* sala de estudo */
    $('#estudo').addEventListener('click', function (ev) {
      var t = ev.target;
      var m = t.closest('#mod-switch [data-mod]');
      if (m) { var id = m.getAttribute('data-mod'); irPara(id, null, null, false); return; }
      var tp = t.closest('[data-topic]');
      if (tp) { state.topico = tp.getAttribute('data-topic'); ajustarVista(); state.lenteAtual = state.lente; state.ultimo = { mod: state.mod, topico: state.topico, view: state.view }; salvar(); renderEstudo(); return; }
      var vw = t.closest('[data-view]');
      if (vw) { state.view = vw.getAttribute('data-view'); state.ultimo = { mod: state.mod, topico: state.topico, view: state.view }; salvar(); renderEstudo(); return; }
      var lab = t.closest('[data-view-lab]');
      if (lab) { abrirLab(lab.getAttribute('data-view-lab')); return; }
      var sc = t.closest('[data-sec]');
      if (sc) {
        var el = document.getElementById(sc.getAttribute('data-sec'));
        $$('#seclist .qitem').forEach(function (b) { b.classList.toggle('active', b === sc); });
        if (el) { if (el.tagName === 'DETAILS') el.open = true; el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
        return;
      }
      var ln = t.closest('[data-lens]');
      if (ln) { state.lenteAtual = ln.getAttribute('data-lens'); renderEstudo(); return; }
      if (t.closest('#lente-pref')) { state.lente = state.lenteAtual; salvar(); renderEstudo(); toast('Jeito salvo: ' + LENTES.filter(function (l) { return l.id === state.lente; })[0].nome + '.'); return; }
      if (t.closest('#marcar-lido')) {
        var id2 = topicoAtual().id;
        if (state.lidos[id2]) delete state.lidos[id2]; else state.lidos[id2] = true;
        salvar(); renderEstudo(); renderProgresso();
        return;
      }
    });

    /* vocabulário */
    $('#vocab-busca').addEventListener('input', function () { vocabBusca = this.value; renderVocab(); });

    /* simulado */
    $('#sim-opts').addEventListener('click', function (ev) { var b = ev.target.closest('[data-sim]'); if (!b) return; sim.modo = b.getAttribute('data-sim'); renderSimOpcoes(); });
    $('#sim-so-material').addEventListener('change', renderSimOpcoes);
    $('#begin-quiz').addEventListener('click', comecarSim);
    $('#sim-dialog').addEventListener('click', function (ev) {
      var a = ev.target.closest('[data-alt]'); if (a && !a.disabled) { responder(+a.getAttribute('data-alt')); return; }
      if (ev.target.closest('#next-question')) { proximaQuestao(); return; }
      if (ev.target.closest('#sim-again')) { abrirSim(); }
    });

    /* laboratório */
    $('#lab-tabs').addEventListener('click', function (ev) { var b = ev.target.closest('[data-lab]'); if (b) abrirLab(b.getAttribute('data-lab')); });
  }

  /* ------------------------------------------------------------------ */
  /* início                                                              */
  /* ------------------------------------------------------------------ */
  function iniciar() {
    var boot = $('#boot'); if (boot) boot.parentNode.removeChild(boot);
    aplicarTema();
    renderProgresso();
    iniciarTopo();
    renderHeroi();
    renderTrilhas();
    renderEstudo();
    renderVocab();
    renderSimRows();
    iniciarDuvidas();
    iniciarBusca();
    renderBiblioteca();
    iniciarEventos();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
