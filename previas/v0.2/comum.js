// Partes comuns das prévias: entrada das seções e status "aberto agora".
(function () {
  var reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');
  var alvos = document.querySelectorAll('[data-sobe]');
  if (reduz || !('IntersectionObserver' in window)) {
    alvos.forEach(function (el) { el.classList.add('visto'); });
    return;
  }
  var io = new IntersectionObserver(function (itens) {
    itens.forEach(function (it) {
      if (!it.isIntersecting) return;
      var filhos = it.target.querySelectorAll(':scope > *');
      filhos.forEach(function (f, i) { f.style.transitionDelay = (i * 75) + 'ms'; });
      it.target.classList.add('visto');
      io.unobserve(it.target);
    });
  }, { rootMargin: '0px 0px -10% 0px' });
  alvos.forEach(function (el) { io.observe(el); });
})();

// horarios: { 0: [[abre, fecha]], 1: ... } em horas decimais; 0 = domingo
window.statusAberto = function (horarios, agora) {
  agora = agora || new Date();
  var dia = agora.getDay();
  var h = agora.getHours() + agora.getMinutes() / 60;
  var hoje = horarios[dia] || [];
  for (var i = 0; i < hoje.length; i++) {
    if (h >= hoje[i][0] && h < hoje[i][1]) {
      var falta = hoje[i][1] - h;
      var txt = falta < 1 ? 'Aberto, fecha em ' + Math.max(1, Math.round(falta * 60)) + ' min' : 'Aberto até ' + fmt(hoje[i][1]);
      return { aberto: true, texto: txt };
    }
    if (h < hoje[i][0]) return { aberto: false, texto: 'Fechado, abre hoje às ' + fmt(hoje[i][0]) };
  }
  var nomes = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
  for (var d = 1; d <= 7; d++) {
    var p = horarios[(dia + d) % 7];
    if (p && p.length) return { aberto: false, texto: 'Fechado, abre ' + (d === 1 ? 'amanhã' : nomes[(dia + d) % 7]) + ' às ' + fmt(p[0][0]) };
  }
  return { aberto: false, texto: 'Fechado' };
  function fmt(x) { var hh = Math.floor(x), mm = Math.round((x - hh) * 60); return hh + 'h' + (mm ? String(mm).padStart(2, '0') : ''); }
};

// Assinatura da Site Pronto: linha pequena no fim do rodapé de todo modelo.
// Entra logo depois do último texto do rodapé, no mesmo bloco, para herdar fundo, cor e alinhamento.
(function () {
  function poe() {
    if (document.querySelector('.assinatura-sp')) return;
    var pes = document.querySelectorAll('footer'), alvo = pes.length ? pes[pes.length - 1] : document.body;
    var ref = null, todos = alvo.querySelectorAll('*');
    for (var i = todos.length - 1; i >= 0; i--) {
      var e = todos[i];
      if (/^(SCRIPT|STYLE|TEMPLATE|SVG|BUTTON)$/i.test(e.tagName) || !e.offsetParent) continue;
      // texto dentro de um <details> fechado não conta (fica escondido)
      var fechado = e.closest('details:not([open])'); if (fechado && !e.closest('summary')) continue;
      var proprio = [].some.call(e.childNodes, function (n) { return n.nodeType === 3 && n.textContent.trim(); });
      if (proprio) { ref = e; break; }
    }
    // sobe dos elementos em linha (span, a, summary...) até o bloco que contém o texto
    var ancora = ref;
    while (ancora && ancora !== alvo && (ancora.tagName === 'SUMMARY' || /^inline/.test(getComputedStyle(ancora).display))) ancora = ancora.parentElement;
    var p = document.createElement('p');
    p.className = 'assinatura-sp';
    p.style.cssText = 'font-size:12px;line-height:1.4;opacity:.75;margin:12px 0 0;letter-spacing:.02em;text-align:inherit;flex-basis:100%;grid-column:1/-1;width:100%';
    var a = document.createElement('a');
    a.href = 'https://www.instagram.com/sitepronto.ofc/'; a.target = '_blank'; a.rel = 'noopener';
    a.style.cssText = 'color:inherit;text-decoration:none';
    a.textContent = 'Dev by SitePronto';
    p.appendChild(a);
    if (ancora && ancora !== alvo) {
      ancora.parentNode.insertBefore(p, ancora.nextSibling);   // a cor vem do bloco onde entrou
    } else {
      alvo.appendChild(p);
      p.style.padding = '0 20px 16px';
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', poe); else poe();
})();

// Marca d'água das prévias: "Sua foto" sobre cada foto e um selo "Sua marca" ao lado de cada lugar
// onde aparece o nome do negócio, para o cliente ver o que será trocado pelo conteúdo dele.
// No site entregue ao cliente, desligue com  window.SITE = { demo: false, ... }  (ou abra com ?limpo).
(function () {
  if ((window.SITE && window.SITE.demo === false) || /[?&]limpo\b/.test(location.search)) return;
  var css = document.createElement('style');
  css.textContent =
    '.sp-marca,.sp-tag{position:absolute!important;margin:0!important;transform:none!important;max-width:none!important;min-width:0!important;min-height:0!important;flex:none!important;grid-area:auto!important;inset:auto;opacity:1!important;animation:none!important;transition:none!important;box-sizing:border-box!important}' +
    '.sp-marca{z-index:3;pointer-events:none;display:flex;align-items:center;justify-content:center;' +
    'font:800 14px/1 Arial,Helvetica,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#fff;white-space:nowrap;overflow:hidden}' +
    '.sp-marca span{background:rgba(20,20,20,.42);border:1.5px solid rgba(255,255,255,.7);padding:.5em .8em;color:#fff}' +
    '.sp-tag{z-index:3;pointer-events:none;font:800 10px/1 Arial,Helvetica,sans-serif;letter-spacing:.08em;' +
    'text-transform:uppercase;background:#FFD100;color:#141414;padding:3px 5px;white-space:nowrap;font-stretch:normal;font-style:normal}';
  document.head.appendChild(css);
  var marcas = [];
  // a marca entra no bloco que já serve de referência de posição para o elemento (offsetParent):
  // nenhum estilo da página é mudado
  function casa(el) { return el.offsetParent || document.body; }
  function poeFoto(img) {
    if (img.closest('[data-sem-marca]') || /\.svg(\?|$)/i.test(img.currentSrc || img.src)) return;
    var m = document.createElement('div'); m.className = 'sp-marca'; m.setAttribute('aria-hidden', 'true');
    var s = document.createElement('span'); s.textContent = 'Sua foto'; m.appendChild(s);
    marcas.push([img, m, 'foto']);
  }
  function poeNome(el) {
    var t = document.createElement('span'); t.className = 'sp-tag'; t.setAttribute('aria-hidden', 'true'); t.textContent = 'Sua marca';
    marcas.push([el, t, 'nome']);
  }
  function largura(el) { // até onde vai o texto de verdade (um título pode ocupar a largura toda com pouco texto)
    var r = document.createRange(), m = 0; r.selectNodeContents(el);
    [].forEach.call(r.getClientRects(), function (x) { m = Math.max(m, x.right); });
    return m;
  }
  function base(el, m) { // coloca a marca no bloco certo e devolve a origem das coordenadas dele
    var p = casa(el);
    if (m.parentNode !== p) p.appendChild(m);
    // body comum: conta da página (outro bloco pode ser referência sem position, ex.: com backdrop-filter ou transform)
    if ((p === document.body || p === document.documentElement) && getComputedStyle(p).position === 'static') return { x: -scrollX, y: -scrollY };
    var rp = p.getBoundingClientRect();
    return { x: rp.left + p.clientLeft - p.scrollLeft, y: rp.top + p.clientTop - p.scrollTop };
  }
  function bate(m, el) { // a marca cobre outro texto ou botão?
    var r = m.getBoundingClientRect(), pts = [[r.left + 2, r.top + r.height / 2], [r.right - 2, r.top + r.height / 2]];
    m.style.visibility = 'hidden';
    var ruim = pts.some(function (pt) {
      var e = document.elementFromPoint(pt[0], pt[1]);
      return e && !e.contains(el) && !el.contains(e) && e !== el && /^(A|BUTTON|NAV|LI|SPAN|B|STRONG|P|H[1-6]|IMG)$/.test(e.tagName) && (e.textContent.trim() || e.tagName === 'IMG');
    });
    m.style.visibility = '';
    return ruim;
  }
  function limite(m) { // borda direita visível: a tela ou o primeiro bloco que corta o que passa dele
    var d = innerWidth;
    for (var p = m.parentElement; p && p !== document.body; p = p.parentElement) {
      var ov = getComputedStyle(p).overflowX;
      if (ov !== 'visible') d = Math.min(d, p.getBoundingClientRect().right);
    }
    return d;
  }
  function posiciona() {
    marcas.forEach(function (x) {
      var el = x[0], m = x[1];
      var vis = el.offsetWidth > 0 && el.offsetHeight > 0 && getComputedStyle(el).visibility !== 'hidden' && !el.hidden && !el.closest('[hidden]');
      if (!vis) { m.style.display = 'none'; return; }
      var o = base(el, m), r = el.getBoundingClientRect();
      if (x[2] === 'foto') {
        m.style.display = r.width < 90 || r.height < 60 ? 'none' : 'flex';
        // foto de fundo (mais da metade da tela): a marca vai para o canto, para não cobrir o título
        var fundo = r.width * r.height > innerWidth * innerHeight * 0.5;
        m.style.fontSize = Math.max(10, Math.min(fundo ? 13 : 22, r.width / 14)) + 'px';
        if (fundo) {
          m.style.width = 'auto'; m.style.height = 'auto';
          var vtop = Math.max(r.top, 0) + 72;
          m.style.left = (Math.min(r.right, innerWidth) - 16 - m.offsetWidth - o.x) + 'px'; m.style.top = (Math.min(vtop, r.bottom - 40) - o.y) + 'px';
        } else {
          m.style.left = (r.left - o.x) + 'px'; m.style.top = (r.top - o.y) + 'px'; m.style.width = r.width + 'px'; m.style.height = r.height + 'px';
        }
      } else {
        m.style.display = 'block';
        var fim = largura(el) || r.right, tw = m.offsetWidth, th = m.offsetHeight;
        var lh = parseFloat(getComputedStyle(el).lineHeight) || r.height;
        // 1º: à direita do texto, na altura da primeira linha; 2º: em cima; 3º: embaixo
        var lugares = [[fim + 8, r.top + Math.min(r.height, lh) / 2 - th / 2], [r.left, r.top - th - 4], [r.left, r.bottom + 4]];
        for (var k = 0; k < lugares.length; k++) {
          var L = lugares[k];
          m.style.left = (L[0] - o.x) + 'px'; m.style.top = (L[1] - o.y) + 'px';
          var mr = m.getBoundingClientRect();
          if (mr.right <= limite(m) - 2 && mr.left >= 0 && !bate(m, el)) break;
        }
      }
    });
  }
  function normal(t) { return String(t || '').replace(/\s+/g, '').toLowerCase(); }   // sem espaços: títulos montados em pedaços também batem
  function inicia() {
    [].forEach.call(document.images, function (img) {
      var w = img.getAttribute('width'), h = img.getAttribute('height');
      if (w && h && +w < 60 && +h < 60) return;
      poeFoto(img);
    });
    // nome do negócio: onde o texto do elemento é o nome ou o apelido (o elemento mais interno), até 8 lugares
    var n = (window.SITE && window.SITE.negocio) || {}, alvos = [normal(n.nome), normal(n.apelido)].filter(Boolean), achados = [];
    if (alvos.length) {
      [].forEach.call(document.body.querySelectorAll('h1,h2,h3,h4,p,a,b,strong,span,div,em'), function (el) {
        if (achados.length >= 8 || el.closest('script,style,template,.sp-tag,[data-sem-marca]')) return;
        if (alvos.indexOf(normal(el.textContent)) < 0) return;
        var filhoIgual = [].some.call(el.children, function (c) { return alvos.indexOf(normal(c.textContent)) >= 0; });
        if (filhoIgual || !el.offsetWidth) return;
        if (achados.some(function (a) { return a.contains(el) || el.contains(a); })) return;
        achados.push(el);
      });
      achados.forEach(poeNome);
    }
    posiciona();
    addEventListener('resize', posiciona);
    var pendente = 0; addEventListener('scroll', function () { if (!pendente) pendente = requestAnimationFrame(function () { pendente = 0; posiciona(); }); }, true);
    addEventListener('load', posiciona);
    if (document.fonts) document.fonts.ready.then(posiciona);
    [].forEach.call(document.images, function (img) { if (!img.complete) img.addEventListener('load', posiciona); });
    if (window.ResizeObserver) { var ro = new ResizeObserver(posiciona); marcas.forEach(function (x) { ro.observe(x[0]); }); }
    setTimeout(posiciona, 600); setTimeout(posiciona, 2000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inicia); else inicia();
})();
