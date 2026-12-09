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
