/**
 * Método RA — recebe as respostas do Diagnóstico Gratuito do site
 * e salva cada uma como uma linha nesta planilha.
 * Também manda um e-mail de aviso para a dona da planilha a cada resposta nova.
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
  ['pagina', 'Página de origem']
];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const dados = JSON.parse(e.postData.contents);
    const aba = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (aba.getLastRow() === 0) {
      aba.appendRow(COLUNAS.map(c => c[1]));
      aba.setFrozenRows(1);
      aba.getRange(1, 1, 1, COLUNAS.length).setFontWeight('bold');
    }
    const quando = dados.enviado_em ? new Date(dados.enviado_em) : new Date();
    aba.appendRow(COLUNAS.map(([id]) => id === 'enviado_em' ? quando : (dados[id] ?? '')));

    if (AVISAR_POR_EMAIL) {
      const dona = Session.getEffectiveUser().getEmail();
      const corpo = COLUNAS.slice(1).map(([id, nome]) => nome + ': ' + (dados[id] ?? '')).join('\n');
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
