/* Método RA — formulário do Diagnóstico Gratuito
   ---------------------------------------------------------------
   ONDE AS RESPOSTAS VÃO PARAR:
   Cole abaixo, entre as aspas, o endereço do "App da Web" da planilha do Google
   (termina em /exec). O código da planilha está em planilha-google/codigo.gs.
   Enquanto estiver vazio, nada é enviado (modo teste).
*/
const ENVIAR_RESPOSTAS_PARA = 'https://script.google.com/macros/s/AKfycbxy4drg_sWfcT7HS4_pCt7vj2ODmq-BZjIjLvmnqX1jVMUybIwUqs3nzuDURB8pG7b9/exec';

/* AS PERGUNTAS
   type: 'text' (resposta curta), 'long' (texto longo), 'choice' (uma opção),
         'multi' (várias opções), 'scale' (nota de 0 a 10)
   req: true = obrigatória */
const PERGUNTAS = [
  { id: 'nome', type: 'text', title: 'Como você gostaria de ser chamada?', ph: 'Seu nome', req: true },
  { id: 'whats', type: 'text', inputType: 'tel', title: 'Qual seu WhatsApp para contato?', ph: '(11) 99999-9999', req: true },
  { id: 'insta', type: 'text', title: 'Qual o @ do seu Instagram?', ph: '@seuperfil', req: true },
  { id: 'email', type: 'text', inputType: 'email', title: 'Qual é o seu e-mail?', ph: 'nome@exemplo.com', req: true },
  { id: 'civil', type: 'choice', title: 'Estado civil', opts: ['Solteira', 'Casada', 'Divorciada', 'Viúva'], req: true },
  { id: 'filhos', type: 'choice', title: 'Tem filhos? Quantos?', opts: ['Não', '1', '2', '3 ou mais'], req: true },
  { id: 'prof', type: 'text', title: 'Profissão', ph: 'Sua profissão', req: true },
  { id: 'saude', type: 'choice', title: 'Média mensal investida em saúde e estética', desc: 'Apenas valores aproximados', opts: ['Até R$500', 'R$500 - R$1.000', 'R$1.000 - R$3.000', 'R$3.000 - R$6.000', 'R$6.000 ou mais'], req: true },
  { id: 'ultimo', type: 'choice', title: 'Qual o último investimento relevante que você fez? Qual valor aproximado?', desc: 'Valor aproximado', opts: ['Até R$500', 'R$500 - R$1.000', 'R$1.000 - R$3.000', 'R$3.000 - R$6.000', 'R$6.000+'], req: true },
  { id: 'urg', type: 'scale', title: 'Quanto essa mudança é urgente ou prioritária hoje na sua vida?', req: true },
  { id: 'renda', type: 'choice', title: 'Qual a média de renda mensal?', desc: 'Opcional', opts: ['Até R$1.500', 'R$1.500 - R$3.000', 'R$3.000 - R$5.000', 'R$5.000 - R$8.000', 'R$8.000 - R$10.000', 'R$10.000+', 'Prefiro não responder'], req: false },
  { id: 'desejo', type: 'long', title: 'Qual o maior desejo em relação ao seu corpo?', req: true },
  { id: 'dific', type: 'long', title: 'Quais dificuldades você encontra quando tenta atingir esse desejo?', req: true },
  { id: 'tentou', type: 'multi', title: 'O que você tentou fazer e não deu certo para reduzir a barriga?', opts: ['Cardio', 'Dieta', 'Academia / Abdominais', 'Procedimentos estéticos', 'Outros'], req: true },
  { id: 'tentouOutro', type: 'text', title: 'O que mais você tentou fazer para reduzir a barriga?', ph: 'Conte aqui', req: true, cond: (a) => (a.tentou || []).includes('Outros') },
  { id: 'sentir', type: 'long', title: 'Como você se sentiria ao realizar esse desejo?', req: true },
  { id: 'atrapalha', type: 'multi', title: 'O que te atrapalha nesse processo de redução da barriga?', opts: ['Disciplina', 'Tempo', 'Constância', 'Procrastinação', 'Investimento financeiro'], req: true },
  { id: 'merece', type: 'long', title: 'Por que você merece ganhar o diagnóstico abdominal comigo?', req: true }
];

(function () {
  const raiz = document.getElementById('diag-app');
  if (!raiz) return;
  const inicio = raiz.querySelector('.diag-inicio');
  const area = raiz.querySelector('.diag-area');
  let passo = -1;
  let respostas = {};
  // Identificador desta pessoa, para a planilha atualizar a mesma linha
  const idResposta = Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  const PARCIAL_A_PARTIR_DE = 2; // salva como "Incompleto" depois de nome e WhatsApp
  let erro = false;

  const visiveis = () => PERGUNTAS.filter(q => !q.cond || q.cond(respostas));
  const preenchido = (v) => Array.isArray(v) ? v.length > 0 : (v !== undefined && v !== null && String(v).trim() !== '');
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function desenhar() {
    const lista = visiveis();
    inicio.hidden = passo >= 0;
    area.hidden = passo < 0;
    if (passo < 0) return;

    if (passo >= lista.length) {
      area.innerHTML =
        '<div class="diag-caixa diag-fim">' +
        '<h2>Obrigada por responder, ' + esc(respostas.nome || '') + '!</h2>' +
        '<p class="intro">Caso você seja selecionada, eu ou alguém da minha equipe entrará em contato para agendar o dia e a hora da nossa reunião. Boa sorte!</p>' +
        '</div>';
      area.querySelector('h2').focus?.();
      return;
    }

    const q = lista[passo];
    const v = respostas[q.id];
    const pct = Math.round(passo / lista.length * 100) + '%';
    let campo = '';

    if (q.type === 'text') {
      campo = '<label for="diag-campo" class="so-leitor">' + esc(q.title) + '</label>' +
        '<input id="diag-campo" class="diag-campo" type="' + (q.inputType || 'text') + '" placeholder="' + esc(q.ph || 'Digite sua resposta aqui') + '" value="' + esc(v || '') + '">';
    } else if (q.type === 'long') {
      campo = '<label for="diag-campo" class="so-leitor">' + esc(q.title) + '</label>' +
        '<textarea id="diag-campo" class="diag-texto-longo" rows="4" placeholder="Escreva com detalhes">' + esc(v || '') + '</textarea>';
    } else if (q.type === 'choice' || q.type === 'multi') {
      const multi = q.type === 'multi';
      campo = '<p class="dica">' + (multi ? 'Escolha quantas quiser' : 'Escolha apenas uma resposta') + '</p><div class="diag-opcoes">' +
        q.opts.map((o, i) => {
          const on = multi ? (v || []).includes(o) : v === o;
          return '<button type="button" class="diag-opcao" data-op="' + esc(o) + '" aria-pressed="' + on + '"><span class="letra">' + 'ABCDEFGHIJ'[i] + '</span>' + esc(o) + '</button>';
        }).join('') + '</div>';
    } else if (q.type === 'scale') {
      campo = '<div class="diag-escala">' +
        Array.from({ length: 11 }, (_, n) => '<button type="button" class="diag-opcao" data-nota="' + n + '" aria-pressed="' + (v === n) + '">' + n + '</button>').join('') +
        '</div><div class="diag-progresso"><span>Nada urgente</span><span>Totalmente prioritário</span></div>';
    }

    area.innerHTML =
      '<div class="diag-caixa">' +
      '<div class="diag-progresso"><span>Pergunta ' + (passo + 1) + ' de ' + lista.length + '</span><span>' + pct + ' concluído</span></div>' +
      '<div class="diag-barra"><div style="width:' + pct + '"></div></div>' +
      '<h2 class="pergunta" tabindex="-1">' + esc(q.title) + '</h2>' +
      (q.desc ? '<p class="descricao">' + esc(q.desc) + '</p>' : '') +
      campo +
      (erro ? '<p class="diag-erro" role="alert">Esta pergunta é obrigatória.</p>' : '') +
      '<div class="botoes">' +
      '<button type="button" class="diag-botao-contorno" data-acao="voltar">Anterior</button>' +
      '<button type="button" class="diag-botao" data-acao="seguir">' + (passo === lista.length - 1 ? 'Enviar' : 'Continuar') + '</button>' +
      '</div></div>';

    const entrada = area.querySelector('#diag-campo');
    if (entrada) {
      entrada.addEventListener('input', e => { respostas[q.id] = e.target.value; });
      entrada.addEventListener('keydown', e => { if (e.key === 'Enter' && q.type === 'text') seguir(); });
      entrada.focus();
    } else {
      area.querySelector('.pergunta').focus();
    }
    area.querySelectorAll('[data-op]').forEach(b => b.addEventListener('click', () => {
      const o = b.dataset.op;
      if (q.type === 'multi') {
        const atual = respostas[q.id] || [];
        respostas[q.id] = atual.includes(o) ? atual.filter(x => x !== o) : [...atual, o];
      } else {
        respostas[q.id] = o;
      }
      erro = false; desenhar();
    }));
    area.querySelectorAll('[data-nota]').forEach(b => b.addEventListener('click', () => {
      respostas[q.id] = Number(b.dataset.nota); erro = false; desenhar();
    }));
    area.querySelector('[data-acao="voltar"]').addEventListener('click', () => { passo = Math.max(-1, passo - 1); erro = false; desenhar(); });
    area.querySelector('[data-acao="seguir"]').addEventListener('click', seguir);
  }

  function seguir() {
    const lista = visiveis();
    const q = lista[passo];
    if (q.req && !preenchido(respostas[q.id])) { erro = true; desenhar(); return; }
    erro = false;
    passo += 1;
    if (passo >= lista.length) enviar('Completo');
    else if (passo >= PARCIAL_A_PARTIR_DE) enviar('Incompleto');
    desenhar();
  }

  function enviar(situacao) {
    const dados = { enviado_em: new Date().toISOString(), pagina: location.pathname, situacao, id: idResposta };
    visiveis().forEach(q => { const v = respostas[q.id]; dados[q.id] = Array.isArray(v) ? v.join(', ') : (v ?? ''); });
    if (!ENVIAR_RESPOSTAS_PARA) { console.log('Modo teste: respostas não enviadas', dados); return; }
    // Enviado como texto simples para funcionar com a planilha do Google (Apps Script)
    fetch(ENVIAR_RESPOSTAS_PARA, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(dados) })
      .catch(() => console.warn('Não foi possível enviar as respostas.'));
  }

  raiz.querySelector('[data-acao="comecar"]').addEventListener('click', () => { passo = 0; desenhar(); });
  desenhar();
})();
