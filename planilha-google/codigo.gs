/**
 * Método RA — recebe as respostas do Diagnóstico Gratuito do site
 * e salva cada pessoa como uma linha nesta planilha.
 * A linha aparece como "Incompleto" assim que a pessoa informa nome e WhatsApp,
 * é atualizada a cada resposta e vira "Completo" quando ela clica em Enviar.
 * O e-mail de aviso é enviado só quando o diagnóstico é concluído.
 */
const AVISAR_POR_EMAIL = true;

const COLUNAS = [
  ['enviado_em', 'Data e hora'],
  ['nome', 'Nome'],
  ['whats', 'WhatsApp'],
  ['insta', 'Instagram'],
  ['email', 'E-mail'],
  ['civil', 'Estado civil'],
  ['filhos', 'Filhos'],
  ['prof', 'Profissão'],
  ['saude', 'Investimento mensal em saúde e estética'],
  ['ultimo', 'Último investimento relevante'],
  ['urg', 'Urgência (0 a 10)'],
  ['renda', 'Renda mensal'],
  ['desejo', 'Maior desejo'],
  ['dific', 'Dificuldades'],
  ['tentou', 'O que já tentou'],
  ['tentouOutro', 'Outros (o que mais tentou)'],
  ['sentir', 'Como se sentiria'],
  ['atrapalha', 'O que atrapalha'],
  ['merece', 'Por que merece o diagnóstico'],
  ['pagina', 'Página de origem'],
  ['situacao', 'Situação'],
  ['id', 'ID (não mexer)']
];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const dados = JSON.parse(e.postData.contents);
    const aba = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    const titulos = COLUNAS.map(c => c[1]);
    aba.getRange(1, 1, 1, titulos.length).setValues([titulos]).setFontWeight('bold');
    aba.setFrozenRows(1);

    const colId = COLUNAS.findIndex(c => c[0] === 'id') + 1;
    const colSit = COLUNAS.findIndex(c => c[0] === 'situacao') + 1;
    const situacao = dados.situacao || 'Completo';
    const quando = dados.enviado_em ? new Date(dados.enviado_em) : new Date();

    // Procura a linha desta pessoa pelo ID (para atualizar em vez de repetir)
    let linha = 0;
    if (dados.id && aba.getLastRow() > 1) {
      const achou = aba.getRange(2, colId, aba.getLastRow() - 1, 1).createTextFinder(String(dados.id)).matchEntireCell(true).findNext();
      if (achou) linha = achou.getRow();
    }
    // Nunca volta de "Completo" para "Incompleto"
    if (linha && situacao !== 'Completo' && aba.getRange(linha, colSit).getValue() === 'Completo') {
      return ContentService.createTextOutput('ok');
    }

    const valores = COLUNAS.map(([id]) => {
      if (id === 'enviado_em') return quando;
      if (id === 'situacao') return situacao;
      return dados[id] ?? '';
    });
    if (linha) aba.getRange(linha, 1, 1, valores.length).setValues([valores]);
    else aba.appendRow(valores);

    if (AVISAR_POR_EMAIL && situacao === 'Completo') {
      const dona = Session.getEffectiveUser().getEmail();
      const corpo = COLUNAS.slice(1, -2).map(([id, nome]) => nome + ': ' + (dados[id] ?? '')).join('\n');
      MailApp.sendEmail(dona, 'Novo diagnóstico: ' + (dados.nome || 'sem nome'), corpo + '\n\nPlanilha: ' + SpreadsheetApp.getActiveSpreadsheet().getUrl());
    }
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}

/* Abra este endereço no navegador para conferir se está publicado: deve aparecer "Diagnóstico Método RA no ar". */
function doGet() {
  return ContentService.createTextOutput('Diagnóstico Método RA no ar');
}
