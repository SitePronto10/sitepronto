/* Botões da v0.3. Carregue logo depois do base.js.
   data-ic="zap|agenda|anilha|chave|porta" põe o ícone; BOTAO.texto(el, t) troca o texto sem perder o ícone. */
(function () {
  const S = (d) => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const IC = {
    zap: S('<path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9l-5.05.9"/><path d="M9 10a.5.5 0 0 0 1 0v-1a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"/>'),
    agenda: S('<path d="M5 6h14a1.5 1.5 0 0 1 1.5 1.5v11a1.5 1.5 0 0 1-1.5 1.5h-14a1.5 1.5 0 0 1-1.5-1.5v-11a1.5 1.5 0 0 1 1.5-1.5zM8 3.5v4M16 3.5v4"/><path class="visto" pathLength="1" d="M8.2 13.6l2.7 2.7 5-5"/>'),
    chave: S('<path d="M7 10h3v-3l-3.5-3.5a6 6 0 0 1 8 8l6 6a2 2 0 0 1-3 3l-6-6a6 6 0 0 1-8-8l3.5 3.5"/>'),
    porta: S('<path d="M5 20.5v-16a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v16M2.5 20.5h19"/><g class="folha"><path d="M5 3.5h14v17h-14z" fill="currentColor" stroke="none"/><circle class="macaneta" cx="15.8" cy="12.4" r="1.3" stroke="none"/></g>'),
    anilha: '<svg class="ic anel" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="20" fill="#121314"/><circle cx="20" cy="20" r="17.6" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1"/><circle cx="20" cy="20" r="12.4" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-dasharray="12.99 12.99"/><circle cx="20" cy="20" r="5" fill="#fff"/><circle cx="20" cy="20" r="2.1" fill="#121314"/></svg>'
  };
  function texto(el, t) { const x = el.querySelector('.tx'); if (!x) { el.textContent = t; return; } x.firstChild.textContent = t; x.dataset.t = t; }
  function monta(el) {
    const t = el.textContent.trim(), so = el.querySelector('.so-pc') ? el.innerHTML : null;
    el.innerHTML = (IC[el.dataset.ic] || '') + '<span class="tx"><span></span></span>';
    if (so) { el.querySelector('.tx').firstChild.innerHTML = so; } else texto(el, t);
    const onde = (e) => { const r = el.getBoundingClientRect(); el.style.setProperty('--x', e.clientX - r.left + 'px'); el.style.setProperty('--y', e.clientY - r.top + 'px'); };
    el.addEventListener('pointerenter', onde); el.addEventListener('pointerleave', onde);
  }
  /* fundo da opção escolhida que desliza de um botão para o outro */
  function desliza(cx) {
    const f = document.createElement('span'); f.className = 'desl'; f.setAttribute('aria-hidden', 'true');
    let pronto = false;
    const vai = () => {
      const b = cx.querySelector('[aria-pressed=true]'); if (!f.isConnected) cx.append(f);
      if (!b) { f.style.opacity = 0; return; }
      f.style.cssText = `opacity:1;width:${b.offsetWidth}px;height:${b.offsetHeight}px;transform:translate(${b.offsetLeft}px,${b.offsetTop}px)${pronto ? '' : ';transition:none'}`;
      if (!pronto && b.offsetWidth) requestAnimationFrame(() => { pronto = true; });
    };
    new MutationObserver((l) => { if (l.some((m) => m.type === 'attributes' || [...m.addedNodes].some((n) => n !== f))) vai(); }).observe(cx, { subtree: true, childList: true, attributes: true, attributeFilter: ['aria-pressed'] });
    new ResizeObserver(vai).observe(cx); document.fonts.ready.then(vai);
  }
  document.querySelectorAll('.acao').forEach(monta);
  document.querySelectorAll('[data-desliza]').forEach(desliza);
  window.BOTAO = { texto };
})();
