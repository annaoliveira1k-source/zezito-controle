/* ════════════════════════════════════════════════════
   app.js · Gestão 5X · Sistema Zezito Padaria
   Dados persistidos em localStorage do navegador
════════════════════════════════════════════════════ */

// ── Estado global ──────────────────────────────────
let MES  = 3;
let ANO  = 2025;

// ── Dados iniciais (funcionários da planilha original) ──
const FUNC_INICIAIS = [
  {nome:"ANA PAULA PEREIRA",          admissao:"2021-10-01", vencExp:"2022-04-01", prorrog:"2022-07-01", sindicato:"SITRAB"},
  {nome:"ANDREIA APARECIDA DA SILVA", admissao:"2022-03-01", vencExp:"2022-09-01", prorrog:"2022-12-01", sindicato:"SITRAB"},
  {nome:"DENISE CRISTINA DE OLIVEIRA",admissao:"2021-06-01", vencExp:"2021-12-01", prorrog:"2022-03-01", sindicato:"SITRAB"},
  {nome:"GRACIELA DE OLIVEIRA SANTOS",admissao:"2020-08-01", vencExp:"2021-02-01", prorrog:"2021-05-01", sindicato:"SITRAB"},
  {nome:"JESSICA SANTOS RODRIGUES",   admissao:"2023-01-02", vencExp:"2023-07-02", prorrog:"2023-10-02", sindicato:"SITRAB"},
  {nome:"JOAO MARCOS DE OLIVEIRA",    admissao:"2019-05-01", vencExp:"2019-11-01", prorrog:"2020-02-01", sindicato:"SITRAB"},
  {nome:"JOSE CARLOS FERREIRA",       admissao:"2021-03-01", vencExp:"2021-09-01", prorrog:"2021-12-01", sindicato:"SITRAB"},
  {nome:"LARISSA SOUZA LIMA",         admissao:"2022-07-01", vencExp:"2023-01-01", prorrog:"2023-04-01", sindicato:"SITRAB"},
  {nome:"LUIZ HENRIQUE COSTA",        admissao:"2020-11-02", vencExp:"2021-05-02", prorrog:"2021-08-02", sindicato:"SITRAB"},
  {nome:"MARCIO ROBERTO ALVES",       admissao:"2018-04-02", vencExp:"2018-10-02", prorrog:"2019-01-02", sindicato:"SITRAB"},
  {nome:"MARIA APARECIDA SILVA",      admissao:"2017-09-01", vencExp:"2018-03-01", prorrog:"2018-06-01", sindicato:"SITRAB"},
  {nome:"PAULO SERGIO NASCIMENTO",    admissao:"2022-02-01", vencExp:"2022-08-01", prorrog:"2022-11-01", sindicato:"SITRAB"},
  {nome:"PRISCILA FERNANDA MOREIRA",  admissao:"2023-03-01", vencExp:"2023-09-01", prorrog:"2023-12-01", sindicato:"SITRAB"},
  {nome:"RAFAEL AUGUSTO SANTOS",      admissao:"2021-08-02", vencExp:"2022-02-02", prorrog:"2022-05-02", sindicato:"SITRAB"},
  {nome:"RENATA CRISTINA OLIVEIRA",   admissao:"2019-12-02", vencExp:"2020-06-02", prorrog:"2020-09-02", sindicato:"SITRAB"},
  {nome:"RODRIGO MARCOS PEREIRA",     admissao:"2020-03-02", vencExp:"2020-09-02", prorrog:"2020-12-02", sindicato:"SITRAB"},
  {nome:"SANDRA REGINA FERREIRA",     admissao:"2018-07-02", vencExp:"2019-01-02", prorrog:"2019-04-02", sindicato:"SITRAB"},
  {nome:"THIAGO ALEXANDRE COSTA",     admissao:"2022-10-03", vencExp:"2023-04-03", prorrog:"2023-07-03", sindicato:"SITRAB"},
];

// ── Chaves de localStorage ──────────────────────────
const KEY_FUNC  = 'zezito_funcionarios';
const KEY_FALT  = 'zezito_faltas';   // { "2025-3-ID-dia": true }
const KEY_ATES  = 'zezito_atestados';
const KEY_DESC  = 'zezito_descontos'; // { "2025-3-ID": {farmacia, bonus} }

// ── Helpers de storage ──────────────────────────────
function loadFuncionarios() {
  const raw = localStorage.getItem(KEY_FUNC);
  if (raw) return JSON.parse(raw);
  // Primeira vez: popula com dados da planilha
  const lista = FUNC_INICIAIS.map((f, i) => ({ id: i + 1, ...f, ativo: true }));
  localStorage.setItem(KEY_FUNC, JSON.stringify(lista));
  return lista;
}

function saveFuncionarios(lista) {
  localStorage.setItem(KEY_FUNC, JSON.stringify(lista));
}

function loadFaltas()    { return JSON.parse(localStorage.getItem(KEY_FALT)  || '{}'); }
function saveFaltas(d)   { localStorage.setItem(KEY_FALT, JSON.stringify(d)); }
function loadAtestados() { return JSON.parse(localStorage.getItem(KEY_ATES)  || '{}'); }
function saveAtestados(d){ localStorage.setItem(KEY_ATES, JSON.stringify(d)); }
function loadDescontos() { return JSON.parse(localStorage.getItem(KEY_DESC)  || '{}'); }
function saveDescontos(d){ localStorage.setItem(KEY_DESC, JSON.stringify(d)); }

// ── Chave de célula ─────────────────────────────────
function fKey(funcId, dia) { return `${ANO}-${MES}-${funcId}-${dia}`; }
function dKey(funcId)      { return `${ANO}-${MES}-${funcId}`; }

// ── Dias no mês ─────────────────────────────────────
function diasNoMes(m, a) { return new Date(a, m, 0).getDate(); }

// ── Utilitários de data ─────────────────────────────
function fmtDate(str) {
  if (!str) return '—';
  const [y, m, d] = str.split('-');
  return `${d}/${m}/${y}`;
}

const MESES = ['','Janeiro','Fevereiro','Março','Abril','Maio','Junho',
               'Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];

function compLabel() { return `${MESES[MES]} / ${ANO}`; }

// ══════════════════════════════════════════════════
//  FERIADOS 2026
// ══════════════════════════════════════════════════
const FERIADOS_2026 = [
  { mes:1,  dia:1,  nome:'Confraternização Universal',  tipo:'N' },
  { mes:2,  dia:16, nome:'Carnaval',                    tipo:'F' },
  { mes:2,  dia:17, nome:'Carnaval',                    tipo:'F' },
  { mes:4,  dia:3,  nome:'Paixão de Cristo',            tipo:'N' },
  { mes:4,  dia:21, nome:'Tiradentes',                  tipo:'N' },
  { mes:5,  dia:1,  nome:'Dia do Trabalho',             tipo:'N' },
  { mes:6,  dia:4,  nome:'Corpus Christi',              tipo:'F' },
  { mes:7,  dia:9,  nome:'Revolução Constitucionalista', tipo:'E' },
   { mes:9,  dia:7,  nome:'Indepedência do Brasil',     tipo:'N' },
  { mes:10, dia:4,  nome:'Eleições — 1º Turno',         tipo:'F' },
  { mes:10, dia:25, nome:'Eleições — 2º Turno',         tipo:'F' },
  { mes:11, dia:2,  nome:'Finados',                     tipo:'N' },
  { mes:11, dia:5,  nome:'Aniversário da Cidade',       tipo:'M' },
  { mes:11, dia:15, nome:'Proclamação da República',    tipo:'N' },
  { mes:11, dia:20, nome:'Dia da Consciência Negra',    tipo:'N' },
  { mes:12, dia:10, nome:'Nossa Senhora Aparecida',     tipo:'N' },
  { mes:12, dia:25, nome:'Natal',                       tipo:'N' },
];

const DIAS_SEMANA = ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];
const TIPO_LABEL  = { N:'Nacional', F:'Facultativo', M:'Municipal', E: 'Estadual' };
const TIPO_COLOR  = { N:'teal', F:'warn', M:'purple' };

// Retorna os feriados do mês/ano atual como Set de dias: { dia: {nome, tipo} }
function feriadosDoMes(m, a) {
  if (a !== 2026) return {};
  const map = {};
  FERIADOS_2026.filter(f => f.mes === m).forEach(f => { map[f.dia] = f; });
  return map;
}

// ── Contadores mensais ──────────────────────────────
function contarFaltas(funcId) {
  const d = loadFaltas();
  const total = diasNoMes(MES, ANO);
  let n = 0;
  for (let i = 1; i <= total; i++) if (d[fKey(funcId, i)]) n++;
  return n;
}

function contarAtestados(funcId) {
  const d = loadAtestados();
  const total = diasNoMes(MES, ANO);
  let n = 0;
  for (let i = 1; i <= total; i++) if (d[fKey(funcId, i)]) n++;
  return n;
}

// ── Regra da Cesta ──────────────────────────────────
// Atestado → R$ 0,00 (perde integralmente)
// 0 faltas  → R$ 200,00
// 1 falta   → R$ 100,00
// 2+ faltas → R$ 0,00
function calcCesta(funcId) {
  const f = contarFaltas(funcId);
  const a = contarAtestados(funcId);
  if (a > 0)  return 0;
  if (f === 0) return 200;
  if (f === 1) return 100;
  return 0;
}

function fmtMoeda(v) { return `R$ ${Number(v).toFixed(2).replace('.',',')}` }

// ══════════════════════════════════════════════════
//  NAVEGAÇÃO
// ══════════════════════════════════════════════════
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.sn-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('page-' + name).classList.add('active');
  document.getElementById('btn-' + name).classList.add('active');

  // Renderiza a página
  if (name === 'painel')       renderPainel();
  if (name === 'funcionarios') renderFuncionarios();
  if (name === 'faltas')       renderGrade('F');
  if (name === 'atestados')    renderGrade('A');
  if (name === 'descontos')    renderDescontos();
  if (name === 'feriados')     renderFeriados();
}

function changeComp() {
  MES = parseInt(document.getElementById('selMes').value);
  ANO = parseInt(document.getElementById('selAno').value);
  document.getElementById('navComp').textContent = compLabel();
  // Re-renderiza a página ativa
  const active = document.querySelector('.page.active');
  if (active) showPage(active.id.replace('page-',''));
}

// ══════════════════════════════════════════════════
//  PAINEL
// ══════════════════════════════════════════════════
function renderPainel() {
  document.getElementById('painelComp').textContent = compLabel();
  const funcs = loadFuncionarios().filter(f => f.ativo);
  let cesta200 = 0, comDesc = 0, totalFaltas = 0;

  const tbody = document.getElementById('tbodyPainel');
  tbody.innerHTML = '';

  funcs.forEach(f => {
    const nF    = contarFaltas(f.id);
    const nA    = contarAtestados(f.id);
    const cesta = calcCesta(f.id);
    const desc  = loadDescontos()[dKey(f.id)] || { farmacia: 0, bonus: 0, ficha: 0 };
    const total = cesta + Number(desc.bonus) - Number(desc.farmacia) - Number(desc.ficha);

    if (cesta === 200) cesta200++;
    if (nF > 0 || nA > 0) comDesc++;
    totalFaltas += nF;

    // Cor da cesta
    const cestaColor = cesta === 200 ? 'var(--teal)' : cesta === 100 ? 'var(--warn)' : 'var(--red)';

    const status = (nF === 0 && nA === 0)
      ? '<span class="badge-ok">✓ Sem ocorrência</span>'
      : '<span class="badge-warn">⚠ Com ocorrência</span>';

    tbody.innerHTML += `<tr>
      <td>${f.nome}</td>
      <td style="font-family:'JetBrains Mono',monospace;text-align:center">${nF}</td>
      <td style="font-family:'JetBrains Mono',monospace;text-align:center">${nA}</td>
      <td style="color:${cestaColor};font-weight:700">${fmtMoeda(cesta)}</td>
      <td>${fmtMoeda(desc.farmacia)}</td>
      <td>${fmtMoeda(desc.bonus)}</td>
      <td>${fmtMoeda(desc.ficha)}</td>
      <td style="font-weight:700;color:${total>=0?'var(--teal)':'var(--red)'}">${fmtMoeda(total)}</td>
      <td>${status}</td>
    </tr>`;
  });

  document.getElementById('statTotal').textContent    = funcs.length;
  document.getElementById('statCesta200').textContent = cesta200;
  document.getElementById('statComDesc').textContent  = comDesc;
  document.getElementById('statFaltas').textContent   = totalFaltas;
}

// ══════════════════════════════════════════════════
//  FUNCIONÁRIOS
// ══════════════════════════════════════════════════
function renderFuncionarios() {
  const tbody = document.getElementById('tbodyFunc');
  tbody.innerHTML = '';
  loadFuncionarios().forEach(f => {
    const status = f.ativo
      ? '<span class="badge-ok">Ativo</span>'
      : '<span class="badge-dem">Demitido</span>';
    tbody.innerHTML += `<tr>
      <td>${f.nome}</td>
      <td>${fmtDate(f.admissao)}</td>
      <td>${fmtDate(f.vencExp)}</td>
      <td>${f.sindicato || '—'}</td>
      <td>${status}</td>
      <td>
        <button class="btn-icon" onclick="editarFunc(${f.id})" title="Editar">✎</button>
        <button class="btn-icon del" onclick="excluirFunc(${f.id})" title="Excluir">✕</button>
      </td>
    </tr>`;
  });
}

function abrirModalFunc(id) {
  document.getElementById('funcId').value = '';
  document.getElementById('funcNome').value = '';
  document.getElementById('funcAdmissao').value = '';
  document.getElementById('funcVencExp').value = '';
  document.getElementById('funcProrrog').value = '';
  document.getElementById('funcSindicato').value = '';
  document.getElementById('modalFuncTitle').textContent = 'Cadastrar Funcionário';
  document.getElementById('modalFunc').classList.add('open');
  setTimeout(()=> document.getElementById('funcNome').focus(), 100);
}

function editarFunc(id) {
  const f = loadFuncionarios().find(x => x.id === id);
  if (!f) return;
  document.getElementById('funcId').value         = f.id;
  document.getElementById('funcNome').value        = f.nome;
  document.getElementById('funcAdmissao').value    = f.admissao || '';
  document.getElementById('funcVencExp').value     = f.vencExp  || '';
  document.getElementById('funcProrrog').value     = f.prorrog  || '';
  document.getElementById('funcSindicato').value   = f.sindicato|| '';
  document.getElementById('modalFuncTitle').textContent = 'Editar Funcionário';
  document.getElementById('modalFunc').classList.add('open');
}

function fecharModalFunc() {
  document.getElementById('modalFunc').classList.remove('open');
}

function salvarFunc() {
  const nome = document.getElementById('funcNome').value.trim();
  if (!nome) { toast('Informe o nome do funcionário', 'err'); return; }

  const lista = loadFuncionarios();
  const idExist = document.getElementById('funcId').value;

  if (idExist) {
    const idx = lista.findIndex(f => f.id == idExist);
    lista[idx] = { ...lista[idx],
      nome,
      admissao:   document.getElementById('funcAdmissao').value,
      vencExp:    document.getElementById('funcVencExp').value,
      prorrog:    document.getElementById('funcProrrog').value,
      sindicato:  document.getElementById('funcSindicato').value,
    };
  } else {
    const newId = lista.length ? Math.max(...lista.map(f=>f.id)) + 1 : 1;
    lista.push({
      id: newId, ativo: true, nome,
      admissao:   document.getElementById('funcAdmissao').value,
      vencExp:    document.getElementById('funcVencExp').value,
      prorrog:    document.getElementById('funcProrrog').value,
      sindicato:  document.getElementById('funcSindicato').value,
    });
  }

  saveFuncionarios(lista);
  fecharModalFunc();
  renderFuncionarios();
  toast('Funcionário salvo!', 'ok');
}

function excluirFunc(id) {
  const f = loadFuncionarios().find(x => x.id === id);
  if (!f) return;
  if (!confirm(`Excluir "${f.nome}"? Esta ação não pode ser desfeita.`)) return;
  const lista = loadFuncionarios().filter(x => x.id !== id);
  saveFuncionarios(lista);
  renderFuncionarios();
  toast('Funcionário excluído.', 'ok');
}

// ══════════════════════════════════════════════════
//  GRADE DE FALTAS / ATESTADOS
// ══════════════════════════════════════════════════
function renderGrade(tipo) {
  const compEl = document.getElementById(tipo === 'F' ? 'faltasComp' : 'atestadosComp');
  if (compEl) compEl.textContent = compLabel();

  const thead = document.getElementById(tipo === 'F' ? 'gradeF-head' : 'gradeA-head');
  const tbody = document.getElementById(tipo === 'F' ? 'gradeF-body' : 'gradeA-body');

  const nDias   = diasNoMes(MES, ANO);
  const funcs   = loadFuncionarios().filter(f => f.ativo);
  const dados   = tipo === 'F' ? loadFaltas() : loadAtestados();
  const ferMap  = feriadosDoMes(MES, ANO);

  // Cabeçalho — destaca dias de feriado
  let headHtml = '<tr><th class="th-nome">Funcionário</th>';
  for (let d = 1; d <= nDias; d++) {
    const fer = ferMap[d];
    const diaSem = DIAS_SEMANA[new Date(ANO, MES-1, d).getDay()];
    if (fer) {
      const tc = TIPO_COLOR[fer.tipo];
      headHtml += `<th class="th-fer th-fer-${tc}" title="${fer.nome} (${TIPO_LABEL[fer.tipo]})">${d}<br><span>${diaSem}</span></th>`;
    } else {
      headHtml += `<th title="${diaSem}">${d}</th>`;
    }
  }
  headHtml += '<th class="th-total">Total</th></tr>';
  thead.innerHTML = headHtml;

  // Linhas
  tbody.innerHTML = '';
  funcs.forEach(f => {
    let total = 0;
    let row = `<tr><td class="td-nome">${f.nome}</td>`;

    for (let d = 1; d <= nDias; d++) {
      const k      = fKey(f.id, d);
      const marcado = !!dados[k];
      const fer    = ferMap[d];
      if (marcado) total++;

      if (fer) {
        // Dia de feriado — célula diferente, não marca como falta
        const tc = TIPO_COLOR[fer.tipo];
        row += `<td class="td-fer td-fer-${tc}" title="${fer.nome}">—</td>`;
      } else {
        const cls   = marcado ? (tipo === 'F' ? 'cell-f' : 'cell-a') : 'cell-empty';
        const label = marcado ? tipo : '·';
        row += `<td><span class="${cls}" onclick="toggleCell('${tipo}','${k}','${f.id}','${d}')">${label}</span></td>`;
      }
    }

    row += `<td class="td-total">${total}</td></tr>`;
    tbody.innerHTML += row;
  });
}

function toggleCell(tipo, key, funcId, dia) {
  if (tipo === 'F') {
    const d = loadFaltas();
    if (d[key]) delete d[key]; else d[key] = true;
    saveFaltas(d);
    renderGrade('F');
  } else {
    const d = loadAtestados();
    if (d[key]) delete d[key]; else d[key] = true;
    saveAtestados(d);
    renderGrade('A');
  }
}

// ══════════════════════════════════════════════════
//  DESCONTOS
// ══════════════════════════════════════════════════
function renderDescontos() {
  document.getElementById('descontosComp').textContent = compLabel();
  const tbody = document.getElementById('tbodyDesc');
  tbody.innerHTML = '';
  const funcs = loadFuncionarios().filter(f => f.ativo);
  const descs = loadDescontos();

  funcs.forEach(f => {
    const nF    = contarFaltas(f.id);
    const nA    = contarAtestados(f.id);
    const cesta = calcCesta(f.id);
    const desc  = descs[dKey(f.id)] || { farmacia: 0, bonus: 0, ficha: 0 };
    const total = cesta + Number(desc.bonus) - Number(desc.farmacia) - Number(desc.ficha);

    const cestaColor = cesta === 200 ? 'var(--teal)' : cesta === 100 ? 'var(--warn)' : 'var(--red)';
    const cestaCell  = `<span style="color:${cestaColor};font-weight:700">${fmtMoeda(cesta)}</span>`;

    tbody.innerHTML += `<tr>
      <td>${f.nome}</td>
      <td style="font-family:'JetBrains Mono',monospace;text-align:center">${nF}</td>
      <td style="font-family:'JetBrains Mono',monospace;text-align:center">${nA}</td>
      <td>${cestaCell}</td>
      <td>${fmtMoeda(desc.farmacia)}</td>
      <td>${fmtMoeda(desc.bonus)}</td>
      <td>${fmtMoeda(desc.ficha)}</td>
      <td style="font-weight:700;color:${total>=0?'var(--teal)':'var(--red)'}">${fmtMoeda(total)}</td>
      <td><button class="btn-icon" onclick="abrirModalDesc(${f.id})" title="Editar">✎</button></td>
    </tr>`;
  });
}

function abrirModalDesc(funcId) {
  const f = loadFuncionarios().find(x => x.id === funcId);
  if (!f) return;
  const desc = loadDescontos()[dKey(funcId)] || { farmacia: 0, bonus: 0, ficha: 0 };
  document.getElementById('descFuncId').value          = funcId;
  document.getElementById('descFuncNome').textContent  = f.nome;
  document.getElementById('descFarmacia').value        = desc.farmacia;
  document.getElementById('descBonus').value           = desc.bonus;
  document.getElementById('descFicha').value           = desc.ficha || 0;
  document.getElementById('modalDesc').classList.add('open');
}

function fecharModalDesc() {
  document.getElementById('modalDesc').classList.remove('open');
}

function salvarDesc() {
  const funcId   = parseInt(document.getElementById('descFuncId').value);
  const farmacia = parseFloat(document.getElementById('descFarmacia').value) || 0;
  const bonus    = parseFloat(document.getElementById('descBonus').value)    || 0;
  const ficha    = parseFloat(document.getElementById('descFicha').value)    || 0;
  const descs    = loadDescontos();
  descs[dKey(funcId)] = { farmacia, bonus, ficha };
  saveDescontos(descs);
  fecharModalDesc();
  renderDescontos();
  toast('Descontos salvos!', 'ok');
}

// ══════════════════════════════════════════════════
//  NOVO PERÍODO — limpa faltas/atestados do mês atual
// ══════════════════════════════════════════════════
function novoPeriodo() {
  if (!confirm(`Limpar todas as faltas e atestados de ${compLabel()}?\n\nEsta ação não pode ser desfeita.`)) return;

  const nDias = diasNoMes(MES, ANO);
  const funcs = loadFuncionarios();
  const faltas = loadFaltas();
  const ates   = loadAtestados();
  const descs  = loadDescontos();

  funcs.forEach(f => {
    for (let d = 1; d <= nDias; d++) {
      delete faltas[fKey(f.id, d)];
      delete ates[fKey(f.id, d)];
    }
    delete descs[dKey(f.id)];
  });

  saveFaltas(faltas);
  saveAtestados(ates);
  saveDescontos(descs);

  showPage('painel');
  toast(`Período ${compLabel()} limpo!`, 'ok');
}

// ══════════════════════════════════════════════════
//  EXPORTAR RELATÓRIO (abre janela de impressão)
// ══════════════════════════════════════════════════
function exportarRelatorio() {
  const funcs  = loadFuncionarios().filter(f => f.ativo);
  const nDias  = diasNoMes(MES, ANO);

  let rows = '';
  funcs.forEach(f => {
    const nF    = contarFaltas(f.id);
    const nA    = contarAtestados(f.id);
    const cesta = calcCesta(f.id);
    const desc  = loadDescontos()[dKey(f.id)] || { farmacia: 0, bonus: 0 };
    rows += `<tr>
      <td>${f.nome}</td>
      <td>${nF}</td><td>${nA}</td>
      <td>R$ ${cesta.toFixed(2)}</td>
      <td>R$ ${Number(desc.farmacia).toFixed(2)}</td>
      <td>R$ ${Number(desc.bonus).toFixed(2)}</td>
    </tr>`;
  });

  const html = `<!DOCTYPE html><html><head><meta charset="UTF-8">
  <title>Relatório ${compLabel()}</title>
  <style>
    body{font-family:Arial,sans-serif;font-size:12px;padding:20px}
    h2{margin-bottom:4px}p{color:#666;margin-bottom:16px}
    table{width:100%;border-collapse:collapse}
    th{background:#1a1a1a;color:#fff;padding:8px 10px;text-align:left;font-size:11px}
    td{padding:7px 10px;border-bottom:1px solid #eee}
    tr:nth-child(even) td{background:#f9f9f9}
  </style></head><body>
  <h2>Relatório de Descontos — ${compLabel()}</h2>
  <p>Zezito Padaria e Confeitaria · Gerado em ${new Date().toLocaleDateString('pt-BR')}</p>
  <table>
    <thead><tr><th>Funcionário</th><th>Faltas</th><th>Atestados</th><th>Cesta</th><th>Farmácia</th><th>Bônus</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>
  <script>window.print();window.onafterprint=()=>window.close()<\/script>
  </body></html>`;

  const w = window.open('', '_blank', 'width=900,height=600');
  w.document.write(html);
  w.document.close();
}

// ══════════════════════════════════════════════════
//  FERIADOS — renderiza a aba
// ══════════════════════════════════════════════════
function renderFeriados() {
  const grid = document.getElementById('feriadosGrid');
  grid.innerHTML = '';

  // Agrupa por mês
  const porMes = {};
  FERIADOS_2026.forEach(f => {
    if (!porMes[f.mes]) porMes[f.mes] = [];
    porMes[f.mes].push(f);
  });

  Object.keys(porMes).sort((a,b) => a-b).forEach(m => {
    const bloco = document.createElement('div');
    bloco.className = 'fer-mes';

    const mesNome = MESES[parseInt(m)];
    bloco.innerHTML = `<div class="fer-mes-titulo">${mesNome}</div>`;

    porMes[m].forEach(f => {
      const data    = new Date(2026, f.mes - 1, f.dia);
      const diaSem  = DIAS_SEMANA[data.getDay()];
      const tc      = TIPO_COLOR[f.tipo];
      const tipoLabel = TIPO_LABEL[f.tipo];

      bloco.innerHTML += `
        <div class="fer-item fer-item-${tc}">
          <div class="fer-data">
            <span class="fer-dia">${String(f.dia).padStart(2,'0')}</span>
            <span class="fer-dsem">${diaSem}</span>
          </div>
          <div class="fer-info">
            <span class="fer-nome">${f.nome}</span>
            <span class="fer-tipo fer-tipo-${tc}">${tipoLabel}</span>
          </div>
        </div>`;
    });

    grid.appendChild(bloco);
  });
}

// ══════════════════════════════════════════════════
//  TOAST
// ══════════════════════════════════════════════════
let _toastTimer;
function toast(msg, tipo = '') {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.className   = 'toast show ' + tipo;
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => el.className = 'toast', 2800);
}

// ══════════════════════════════════════════════════
//  INICIALIZAÇÃO
// ══════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  // Sincroniza selects com estado
  document.getElementById('selMes').value = MES;
  document.getElementById('selAno').value = ANO;
  document.getElementById('navComp').textContent = compLabel();

  // Garante que os dados iniciais existam
  loadFuncionarios();

  // Renderiza painel inicial
  renderPainel();

  // Fecha modal clicando fora
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', e => {
      if (e.target === overlay) {
        overlay.classList.remove('open');
      }
    });
  });
});
