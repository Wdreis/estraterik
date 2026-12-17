// Botão de minimizar ao lado do título de cada quadro. A escolha fica salva no navegador.
(function () {
  const css = document.createElement('style');
  css.textContent =
    '.sec-oculto{display:none!important}' +
    '.btn-recolher{flex:none;margin-left:8px;width:22px;height:22px;border-radius:6px;cursor:pointer;' +
    'background:rgba(200,160,70,.08);border:1px solid rgba(200,160,70,.35);color:#C8A046;' +
    'font:700 14px/1 inherit;display:inline-flex;align-items:center;justify-content:center;vertical-align:middle}' +
    '.btn-recolher:hover{background:rgba(200,160,70,.2)}' +
    '@media print{.btn-recolher{display:none}}';
  document.head.appendChild(css);

  const TITULOS = '.section-title, .chart-title';

  // Tudo que vem depois do título até o próximo título de seção pertence ao quadro
  function conteudo(titulo) {
    const grafico = titulo.classList.contains('chart-title');
    let no = !grafico && titulo.parentElement.classList.contains('rank-header') ? titulo.parentElement : titulo;
    const itens = [];
    // filtros do cabeçalho do ranking também somem
    if (no !== titulo) itens.push(...Array.from(no.children).filter(f => f !== titulo));
    while ((no = no.nextElementSibling)) {
      if (!grafico && (no.matches('.section-title, footer') || no.querySelector('.section-title'))) break;
      itens.push(no);
    }
    return itens;
  }

  function aplicar(titulo, btn, fechado) {
    conteudo(titulo).forEach(el => el.classList.toggle('sec-oculto', fechado));
    btn.textContent = fechado ? '+' : '−';
    btn.title = fechado ? 'Mostrar' : 'Minimizar';
    btn.setAttribute('aria-expanded', String(!fechado));
  }

  document.querySelectorAll(TITULOS).forEach(titulo => {
    const nome = (titulo.childNodes[0].textContent || '').trim();
    const chave = 'recolher|' + location.pathname.replace(/\.html$/, '') + '|' + nome;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn-recolher';
    titulo.appendChild(btn);
    let fechado = false;
    try { fechado = localStorage.getItem(chave) === '1'; } catch (_) {}
    aplicar(titulo, btn, fechado);
    btn.addEventListener('click', () => {
      fechado = !fechado;
      try { localStorage.setItem(chave, fechado ? '1' : '0'); } catch (_) {}
      aplicar(titulo, btn, fechado);
    });
  });
})();
