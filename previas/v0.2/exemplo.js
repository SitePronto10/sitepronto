// exemplo.js: aplica um bloco de exemplo pronto sobre qualquer modelo, sem editar o arquivo.
// Uso: abra o modelo com ?exemplo=lanchonete | barbearia | advocacia | contabilidade
// Carregue no <head>, LOGO DEPOIS do bloco window.SITE:  <script src="../exemplo.js"></script>
// O exemplo troca todo o conteúdo e mantém só o visual do modelo (tema).
(function () {
  var m = /[?&]exemplo=([a-z-]+)/.exec(location.search);
  if (!m) return;
  var base = document.currentScript.src.replace(/exemplo\.js(\?.*)?$/, ''); // pasta onde está este arquivo
  window.__aplicarExemplo = function () {
    var E = window.SITE_EXEMPLO; if (!E || !window.SITE) return;
    var tema = window.SITE.tema;
    window.SITE = JSON.parse(JSON.stringify(E));
    window.SITE.tema = tema;
  };
  document.write('<script src="' + base + 'exemplos/' + m[1] + '.js"><\/script><script>window.__aplicarExemplo()<\/script>');
})();
