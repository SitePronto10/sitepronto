/* Monta o post a partir de window.POST (o bloco editável no topo de cada arquivo).
   Convenções do HTML:
   data-campo="x"   recebe o texto de POST.x (some se estiver vazio); classe com-ponto ganha o ponto amarelo
   data-lista="x"   recebe um <li> por item de POST.x
   class="tela"     data-modelo="x" abre POST.x num iframe de celular (390x844);
                    data-print="y" mostra a imagem POST.y no lugar (tem prioridade);
                    data-vazio="..." é o texto do espaço reservado quando não há nenhum dos dois
   data-posicao     quadradinhos da posição no carrossel, a partir de POST.posicao = [atual, total]
   ?campo=texto na URL troca um campo de texto; ?guia=1 mostra as áreas que o Instagram cobre (só para conferir). */
(function () {
  const P = window.POST || {};
  const q = new URLSearchParams(location.search);
  // qualquer campo de texto pode ser trocado pela URL (?titulo=...), útil para pré-visualizar variações
  q.forEach((v, k) => { if (typeof P[k] === 'string') P[k] = v; });
  const arte = document.getElementById('arte');

  document.querySelectorAll('[data-campo]').forEach((el) => {
    const v = P[el.dataset.campo];
    if (v === undefined || v === null || String(v).trim() === '') { el.hidden = true; return; }
    el.textContent = v;
    if (el.classList.contains('com-ponto')) {
      const s = document.createElement('span'); s.className = 'ponto'; s.setAttribute('aria-hidden', 'true');
      el.appendChild(s);
    }
  });

  document.querySelectorAll('[data-lista]').forEach((el) => {
    (P[el.dataset.lista] || []).forEach((t) => { const li = document.createElement('li'); li.textContent = t; el.appendChild(li); });
  });

  document.querySelectorAll('[data-posicao]').forEach((el) => {
    const [atual, total] = P.posicao || [1, 1];
    for (let i = 1; i <= total; i++) { const s = document.createElement('span'); if (i === atual) s.className = 'atual'; el.appendChild(s); }
  });

  const esperas = [];
  document.querySelectorAll('.tela').forEach((t) => {
    const print = P[t.dataset.print], modelo = P[t.dataset.modelo];
    if (print) {
      const img = new Image(); img.alt = ''; img.src = print; t.appendChild(img);
      esperas.push(new Promise((r) => { img.onload = img.onerror = r; }));
    } else if (modelo) {
      const f = document.createElement('iframe');
      f.title = 'Prévia do modelo'; f.setAttribute('tabindex', '-1'); f.setAttribute('scrolling', 'no');
      f.src = modelo; t.appendChild(f);
      const escala = () => { f.style.transform = 'scale(' + (t.clientWidth / 390) + ')'; };
      escala();
      esperas.push(new Promise((r) => { f.onload = () => setTimeout(r, 1800); }));
    } else {
      const v = document.createElement('div'); v.className = 'vazio'; v.textContent = t.dataset.vazio || 'Print aqui'; t.appendChild(v);
    }
  });

  // Encaixa na janela quando aberto num navegador comum; na exportação a janela tem o tamanho exato.
  function encaixa() {
    const W = arte.offsetWidth, H = arte.offsetHeight;
    const s = Math.min(1, innerWidth / W, innerHeight / H);
    arte.style.transform = s < 1 ? 'scale(' + s + ')' : '';
  }
  encaixa(); addEventListener('resize', encaixa);

  if (q.get('guia')) {
    const story = document.body.classList.contains('story');
    const faixas = story ? [['top', 0, 260], ['bottom', 0, 380]] : [];
    faixas.forEach(([lado, , h]) => { const g = document.createElement('div'); g.className = 'guia'; g.style[lado] = 0; g.style.height = h + 'px'; arte.appendChild(g); });
    if (!story) ['left', 'right'].forEach((lado) => { const g = document.createElement('div'); g.className = 'guia'; g.style.top = 0; g.style.bottom = 0; g.style[lado] = 0; g.style.width = '34px'; arte.appendChild(g); });
  }

  const limite = new Promise((r) => setTimeout(r, 9000));
  Promise.race([Promise.all([document.fonts.ready, ...esperas]), limite]).then(() => { window.__pronto = true; });
})();
