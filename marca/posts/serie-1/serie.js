/* Depois do ../post.js: o ponto final não cai sozinho na linha de baixo (prende à última palavra). */
document.querySelectorAll('.com-ponto .ponto').forEach(function (p) {
  var t = p.previousSibling; if (!t || t.nodeType !== 3) return;
  var i = t.data.lastIndexOf(' '), w = document.createElement('span');
  w.style.whiteSpace = 'nowrap'; w.textContent = t.data.slice(i + 1); t.data = t.data.slice(0, i + 1);
  p.before(w); w.appendChild(p);
});
/* ícones: <svg class="ico" data-ico="nome"> recebe o desenho */
(function () {
  var I = {
    site: 'M3,0H27A3,3 0 0 1 30,3V27A3,3 0 0 1 27,30H3A3,3 0 0 1 0,27V3A3,3 0 0 1 3,0Z M3,9V27H27V9Z M6,13H24V16H6Z M6,19H16V22H6Z',
    cardapio: 'M8,0H22A3,3 0 0 1 25,3V27A3,3 0 0 1 22,30H8A3,3 0 0 1 5,27V3A3,3 0 0 1 8,0ZM8,3V27H22V3Z M11,7H19V10H11Z M11,13H19V16H11Z M11,19H16V22H11Z',
    pedido: 'M3,0H27A3,3 0 0 1 30,3V19A3,3 0 0 1 27,22H15L6,30V22H3A3,3 0 0 1 0,19V3A3,3 0 0 1 3,0ZM3,3V19H27V3Z M7,8H23V11H7Z M7,13H17V16H7Z',
    agenda: 'M7,0H10V4H20V0H23V4H27A3,3 0 0 1 30,7V27A3,3 0 0 1 27,30H3A3,3 0 0 1 0,27V7A3,3 0 0 1 3,4H7Z M3,12V27H27V12Z M17,17H23V23H17Z',
    horario: 'M3,0H27A3,3 0 0 1 30,3V27A3,3 0 0 1 27,30H3A3,3 0 0 1 0,27V3A3,3 0 0 1 3,0ZM3,3V27H27V3Z M13.5,7H16.5V13.5H22V16.5H13.5Z',
    mapa: 'M3,0H27A3,3 0 0 1 30,3V19A3,3 0 0 1 27,22H19L15,30L11,22H3A3,3 0 0 1 0,19V3A3,3 0 0 1 3,0ZM3,3V19H27V3Z M12,8H18V14H12Z',
    lanchonete: 'M0,12V10A8,8 0 0 1 8,2H22A8,8 0 0 1 30,10V12Z M0,15H30V20H0Z M0,23H30V27A3,3 0 0 1 27,30H3A3,3 0 0 1 0,27Z',
    barbearia: 'M3,17H9A3,3 0 0 1 12,20V27A3,3 0 0 1 9,30H3A3,3 0 0 1 0,27V20A3,3 0 0 1 3,17ZM3,20V27H9V20Z M21,17H27A3,3 0 0 1 30,20V27A3,3 0 0 1 27,30H21A3,3 0 0 1 18,27V20A3,3 0 0 1 21,17ZM21,20V27H27V20Z M6.9,15.8L24.9,-0.2L27.1,2.2L9.1,18.2Z M20.9,18.2L2.9,2.2L5.1,-0.2L23.1,15.8Z',
    escritorio: 'M9,8V3A3,3 0 0 1 12,0H18A3,3 0 0 1 21,3V8H18V3H12V8Z M3,8H27A3,3 0 0 1 30,11V27A3,3 0 0 1 27,30H3A3,3 0 0 1 0,27V11A3,3 0 0 1 3,8ZM3,11V16H27V11ZM3,19V27H27V19Z',
    outros: 'M8,7V3A3,3 0 0 1 11,0H27A3,3 0 0 1 30,3V17A3,3 0 0 1 27,20H25V17H27V3H11V7Z M3,10H19A3,3 0 0 1 22,13V27A3,3 0 0 1 19,30H3A3,3 0 0 1 0,27V13A3,3 0 0 1 3,10ZM3,13V27H19V13Z'
  };
  document.querySelectorAll('svg[data-ico]').forEach(function (s) {
    s.setAttribute('viewBox', '-1 -1 32 32'); s.setAttribute('aria-hidden', 'true');
    s.innerHTML = '<path fill-rule="evenodd" d="' + (I[s.dataset.ico] || '') + '"/>';
  });
})();
