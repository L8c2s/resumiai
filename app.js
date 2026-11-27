// Protótipo estático: não há IA nem servidor. Os resumos são simulados.
const app = document.getElementById('app');

const TIPOS = {
  pdf:    { nome: 'PDF',    titulo: 'PDFs',   icone: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6v20h12V6zM14 2v4h4M9 11h6M9 15h6"/></svg>', desc: 'Envie um PDF para análise.' },
  imagem: { nome: 'Imagem', titulo: 'Imagem', icone: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>', desc: 'Extração automática de texto via OCR.' },
  link:   { nome: 'Link',   titulo: 'Link',   icone: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg>', desc: 'Resumo de páginas na web.' },
  texto:  { nome: 'Texto',  titulo: 'Texto',  icone: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 7V4h14v3M12 4v16M9 20h6"/></svg>',  desc: 'Cole o conteúdo.' }
};

const EXEMPLO = {
  resumo: 'A Inteligência Artificial (IA) representa um dos campos mais revolucionários da tecnologia moderna, transformando fundamentalmente a forma como interagimos com máquinas e processamos informações.',
  topicos: [
    'Definição e conceitos fundamentais de IA',
    'Machine Learning e Deep Learning como subcampos principais',
    'Aplicações práticas em diversos setores (saúde, finanças, educação)',
    'Desafios éticos e questões de privacidade',
    'Futuro da IA e tendências emergentes'
  ]
};

const INICIAIS = [
  ['Introdução à Inteligência Artificial', 'pdf', 'Ontem, 14:30'],
  ['O Brasil Colonial e o Ciclo do Ouro', 'imagem', '2 dias atrás, 22:20'],
  ['A Divisão Celular: Mitose e Meiose', 'pdf', '4 dias atrás, 12:20'],
  ['Funções de Primeiro Grau e Gráficos Cartesianos', 'link', '5 dias atrás, 23:20'],
  ['O Processo de Urbanização e o Êxodo Rural', 'texto', '8 dias atrás, 04:20'],
  ['Maquiavel e as Estratégias do Poder Político', 'texto', '15 dias atrás, 15:20'],
  ['O Iluminismo e a Razão como Guia Humano', 'link', '50 dias atrás, 21:20']
].map(([titulo, tipo, data], i) => ({ id: i + 1, titulo, tipo, data }));

let novos = [];
try { novos = JSON.parse(localStorage.getItem('resumos')) || []; } catch (e) {}
const todos = () => [...novos, ...INICIAIS];

let espera;

// Evita que o texto digitado pelo usuário seja interpretado como HTML
const limpar = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const icone = tipo => `<span class="icone ${tipo}">${TIPOS[tipo].icone}</span>`;

function inicio() {
  const conta = t => todos().filter(r => r.tipo === t).length;
  const cartao = (tipo, n, rotulo) => `<div class="estatistica"><div>${icone(tipo)}${n}</div>${rotulo}</div>`;
  app.innerHTML = `
    <h1>Olá, bem-vindo de volta!</h1>
    <p class="sub">O que você gostaria de resumir hoje?</p>
    <a class="botao" href="#fonte">+ Novo Resumo</a>
    <div class="grade">
      ${cartao('pdf', todos().length, 'Resumos criados')}
      ${cartao('pdf', conta('pdf'), 'PDFs')}
      ${cartao('link', conta('link'), 'Links')}
      ${cartao('imagem', conta('imagem'), 'Imagens')}
    </div>
    <div class="linha" style="margin-top:16px"><h3>Histórico Recente</h3><a href="#historico">Ver tudo</a></div>
    ${todos().slice(0, 2).map(r => `
      <a class="item" href="#resumo/${r.id}">
        <span>${limpar(r.titulo)}<small>${limpar(r.data)}</small></span>
        <span class="selo">${TIPOS[r.tipo].nome}</span>
      </a>`).join('')}`;
}

function historico() {
  app.innerHTML = `
    <h1>Histórico de Resumos</h1>
    <p class="sub">Todos os seus resumos anteriores</p>
    <div class="grade tres">
      ${todos().map(r => `
        <a class="cartao" href="#resumo/${r.id}">
          ${icone(r.tipo)}<h3>${limpar(r.titulo)}</h3><small>${limpar(r.data)}</small>
        </a>`).join('')}
    </div>`;
}

function fonte() {
  app.innerHTML = `
    <div class="centro"><h1>Escolha a fonte do conteúdo</h1>
    <p class="sub">Selecione de onde você deseja extrair o conteúdo para resumir</p></div>
    <div class="grade">
      ${Object.entries(TIPOS).map(([id, t]) => `
        <a class="cartao" href="#configurar/${id}">${icone(id)}<h3>${t.titulo}</h3><p>${t.desc}</p></a>`).join('')}
    </div>`;
}

function configurar(tipo) {
  if (!TIPOS[tipo]) return fonte();
  const arquivo = tipo === 'pdf' || tipo === 'imagem';
  const entrada = arquivo
    ? `<h2>Upload do Arquivo</h2>
       <label class="upload" id="area"><span style="font-size:28px">↑</span><br><b id="nome">Clique para fazer upload ou arraste o arquivo</b><br>
       <small>${tipo === 'pdf' ? 'Suporta PDF' : 'Suporta imagens'}</small>
       <input type="file" id="arquivo" accept="${tipo === 'pdf' ? '.pdf' : 'image/*'}"></label>`
    : tipo === 'link'
      ? `<h2>Link da página</h2><input class="campo" id="entrada" type="url" placeholder="https://...">`
      : `<h2>Seu texto</h2><textarea class="campo" id="entrada" placeholder="Cole o conteúdo aqui"></textarea>`;
  const grupo = (nome, opcoes, colunas) => `<div class="grade ${colunas}" data-grupo="${nome}">
    ${opcoes.map((o, i) => `<button type="button" class="opcao" aria-pressed="${i === 0}">${o}</button>`).join('')}</div>`;

  app.innerHTML = `
    <h1>Configurar Resumo</h1>
    <p>Fonte selecionada: <b>${TIPOS[tipo].nome}</b></p>
    <div class="painel">${entrada}</div>
    <div class="painel"><h2>Tamanho do Resumo</h2>${grupo('tamanho', ['Curto', 'Médio', 'Longo'], 'tres')}</div>
    <div class="painel"><h2>Formato</h2>${grupo('formato', ['Texto Corrido', 'Tópicos', 'Acadêmico', 'Simplificado'], '')}</div>
    <p class="erro" id="erro" role="alert"></p>
    <button type="button" class="botao" id="gerar">Gerar Resumo</button>`;

  app.querySelectorAll('[data-grupo]').forEach(g => g.addEventListener('click', e => {
    if (!e.target.matches('.opcao')) return;
    g.querySelectorAll('.opcao').forEach(b => b.setAttribute('aria-pressed', b === e.target));
  }));

  let escolhido = '';
  if (arquivo) {
    const area = document.getElementById('area');
    const escolher = f => {
      if (!f) return;
      const valido = tipo === 'pdf' ? /\.pdf$/i.test(f.name) : f.type.startsWith('image/');
      escolhido = valido ? f.name : '';
      document.getElementById('nome').textContent = valido ? f.name : 'Tipo de arquivo não suportado';
    };
    document.getElementById('arquivo').addEventListener('change', e => escolher(e.target.files[0]));
    area.addEventListener('dragover', e => { e.preventDefault(); area.classList.add('arrastando'); });
    area.addEventListener('dragleave', () => area.classList.remove('arrastando'));
    area.addEventListener('drop', e => {
      e.preventDefault();
      area.classList.remove('arrastando');
      escolher(e.dataTransfer.files[0]);
    });
  }

  document.getElementById('gerar').addEventListener('click', () => {
    const valor = arquivo ? escolhido : document.getElementById('entrada').value.trim();
    const valido = tipo === 'link' ? /^https?:\/\/\S+\.\S+/.test(valor) : valor !== '';
    if (!valido) {
      document.getElementById('erro').textContent = arquivo ? 'Escolha um arquivo.'
        : tipo === 'link' ? 'Informe um link começando com http:// ou https://' : 'Cole um texto.';
      return;
    }
    const selecionado = g => app.querySelector(`[data-grupo="${g}"] [aria-pressed="true"]`).textContent;
    criar(tipo, valor, selecionado('tamanho'), selecionado('formato'));
  });
}

function criar(tipo, valor, tamanho, formato) {
  const r = { id: Date.now(), tipo, data: new Date().toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' }) };
  if (tipo === 'texto') {
    // Para texto colado: usa as primeiras frases (não é IA)
    const frases = valor.split(/(?<=[.!?])\s+|\n+/).filter(Boolean);
    const parte = frases.slice(0, { 'Curto': 2, 'Médio': 4, 'Longo': 8 }[tamanho]);
    r.titulo = valor.split(/\s+/).slice(0, 6).join(' ');
    r.original = valor;
    r.resumo = formato === 'Tópicos' ? parte.map(f => '• ' + f).join('\n') : parte.join(' ');
  } else {
    r.titulo = valor;
    r.original = 'Fonte: ' + valor;
  }
  location.hash = 'processando';
  espera = setTimeout(() => {
    novos.unshift(r);
    try { localStorage.setItem('resumos', JSON.stringify(novos)); } catch (e) {}
    location.replace('#resumo/' + r.id);
  }, 2500);
}

function processando() {
  app.innerHTML = `
    <div class="centro" role="status"><h1 style="margin-top:80px">Processando seu conteúdo</h1>
    <p class="sub">Aguarde enquanto geramos seu conteúdo...</p><div class="girando"></div></div>`;
}

function resumo(id) {
  const r = todos().find(x => x.id === Number(id));
  if (!r) return inicio();
  const texto = r.resumo || `${EXEMPLO.resumo}\n\nTópicos Principais\n${EXEMPLO.topicos.map((t, i) => `${i + 1} - ${t}`).join('\n')}`;
  const original = r.original || 'Texto original não disponível neste exemplo.';
  // Sem IA, só o primeiro exemplo e os textos colados têm conteúdo próprio
  const aviso = r.resumo || r.id === 1 ? '' : '<p class="sub">Conteúdo de demonstração (protótipo sem IA).</p>';
  const minutos = Math.max(1, Math.ceil(texto.split(/\s+/).length / 200));

  app.innerHTML = `
    <div class="linha" style="justify-content:flex-start"><h1>${limpar(r.titulo)}</h1><span class="selo ok">concluído</span></div>
    <p class="sub">Tempo estimado de leitura: ${r.id === 1 ? '5 minutos' : minutos + ' min'}</p>
    <div class="painel">
      <div class="abas" role="tablist">
        <button type="button" role="tab" aria-selected="true">Resumo</button>
        <button type="button" role="tab" aria-selected="false">Texto Original</button>
      </div>
      ${aviso}
      <div class="conteudo" id="conteudo">${limpar(texto)}</div>
      <div class="acoes">
        <button type="button" class="botao" id="exportar">Exportar PDF</button>
        <button type="button" class="botao secundario" id="compartilhar">Compartilhar</button>
      </div>
      <p class="sub" id="status" role="status"></p>
    </div>`;

  const abas = app.querySelectorAll('[role="tab"]');
  abas.forEach((aba, i) => aba.addEventListener('click', () => {
    abas.forEach(a => a.setAttribute('aria-selected', a === aba));
    document.getElementById('conteudo').textContent = i === 0 ? texto : original;
  }));
  document.getElementById('exportar').addEventListener('click', () => window.print());
  document.getElementById('compartilhar').addEventListener('click', async () => {
    const status = document.getElementById('status');
    try {
      if (navigator.share) await navigator.share({ title: r.titulo, text: texto });
      else {
        await navigator.clipboard.writeText(`${r.titulo}\n\n${texto}`);
        status.textContent = 'Resumo copiado!';
      }
    } catch (e) {
      if (e.name !== 'AbortError') status.textContent = 'Não foi possível compartilhar.';
    }
  });
}

const TELAS = { inicio, historico, fonte, configurar, processando, resumo };

function navegar() {
  let [tela, parametro] = location.hash.slice(1).split('/');
  if (tela !== 'processando') { clearTimeout(espera); espera = null; }
  // Recarregar a página durante o processamento volta ao início
  if (!TELAS[tela] || (tela === 'processando' && !espera)) tela = 'inicio';
  TELAS[tela](parametro);
  document.getElementById('voltar').style.visibility = tela === 'inicio' ? 'hidden' : 'visible';
  window.scrollTo(0, 0);
}

document.getElementById('voltar').addEventListener('click', () => {
  history.length > 1 ? history.back() : (location.hash = 'inicio');
});
window.addEventListener('hashchange', navegar);
navegar();
