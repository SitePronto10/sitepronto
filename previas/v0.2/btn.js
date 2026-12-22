/* Acompanha o btn.css: guarda o ponto por onde o cursor entra e sai de cada botão, inclusive os criados depois. */
(function () {
  function onde(e) {
    var b = e.target.closest && e.target.closest('.btn,.viva-btn'); if (!b || (e.relatedTarget && b.contains(e.relatedTarget))) return;
    var r = b.getBoundingClientRect(); b.style.setProperty('--x', e.clientX - r.left + 'px'); b.style.setProperty('--y', e.clientY - r.top + 'px');
  }
  document.addEventListener('pointerover', onde, { passive: true }); document.addEventListener('pointerout', onde, { passive: true });
})();
