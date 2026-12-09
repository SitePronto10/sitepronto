// motor.js: monta a página a partir do bloco window.SITE (o "bloco de configuração").
// Carregue no fim do <body>, ANTES do comum.js:  <script src="../motor.js"></script><script src="../comum.js"></script>
// Ligações no HTML (o caminho começa em SITE; dentro de uma lista, ".campo" é o item atual e "#" é a posição, começando em 1):
//   data-texto="negocio.nome"              texto do elemento
//   data-preco="item.preco"  (ou ".preco")  preço formatado "R$ 19,00"; data-preco-curto -> "R$ 19"
//   data-attr="href:links.ifood;alt:.nome" atributos
//   data-foto="fotos.capa"                 <img>: src e alt vêm da foto
//   data-se="links.ifood" / data-senao="x" mostra o elemento só se o valor existir / não existir
//   data-wa="wa.pedido"                    link do WhatsApp com a mensagem (o número vem de negocio.whatsapp)
//   data-tel                               link tel: do negocio.whatsapp
//   data-horario="horarios.salao"          linhas "Terça a sexta, 18h–23h"
//   data-status="horarios.salao"           "Aberto até 23h" (precisa do comum.js)
//   data-lista="cardapio"                  repete o <template> de dentro do elemento para cada item
//   data-creditos                          texto dos créditos montado de todas as fotos
//   data-rotulo="catalogo"                troca o texto de interface por SITE.rotulos.catalogo (se existir; senão fica o texto do HTML)
//   data-com-preco                         some quando SITE.regras.precos === false (os data-preco somem sozinhos)
//   data-viva                              lugar da parte interativa genérica (viva.js), conforme SITE.viva.tipo
(function () {
  var S = window.SITE;
  if (!S) return;

  function get(o, p) { return p.split('.').reduce(function (a, k) { return a == null ? a : a[k]; }, o); }
  function val(p, ctx) {
    p = p.trim();
    if (p === '#') return ctx ? ctx.i + 1 : '';
    if (p === '.') return ctx ? ctx.item : undefined;
    if (p.charAt(0) === '.') return ctx ? get(ctx.item, p.slice(1)) : undefined;
    return get(S, p);
  }
  var semPreco = !!(S.regras && S.regras.precos === false); // regras.precos:false esconde todo preço (ex.: advocacia)
  function vazio(v) { return !v || (Array.isArray(v) && !v.length) || (typeof v === 'object' && !Array.isArray(v) && !Object.keys(v).length); }
  function brl(v, curto) {
    if (semPreco || v == null || v === '') return '';
    if (typeof v === 'string') return v;
    var s = 'R$ ' + v.toFixed(2).replace('.', ',');
    return curto && v % 1 === 0 ? 'R$ ' + v : s;
  }
  function soDigitos(s) { return String(s || '').replace(/\D/g, ''); }
  function wa(msg) { return 'https://wa.me/' + soDigitos(S.negocio && S.negocio.whatsapp) + (msg ? '?text=' + encodeURIComponent(msg) : ''); }

  var DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
  function hora(x) { var h = Math.floor(x), m = Math.round((x - h) * 60); return h + 'h' + (m ? String(m).padStart(2, '0') : ''); }
  function linhasHorario(dias) {
    // dias: {0:[[abre,fecha]],...}; agrupa dias seguidos (segunda primeiro) com o mesmo horário
    var ordem = [1, 2, 3, 4, 5, 6, 0], grupos = [];
    ordem.forEach(function (d) {
      var t = (dias[d] || []).map(function (f) { return hora(f[0]) + '–' + hora(f[1]); }).join(' e ') || 'fechado';
      var g = grupos[grupos.length - 1];
      if (g && g.t === t) g.fim = d; else grupos.push({ ini: d, fim: d, t: t });
    });
    grupos = grupos.filter(function (g) { return g.t !== 'fechado'; }).concat(grupos.filter(function (g) { return g.t === 'fechado'; }));
    return grupos.map(function (g) {
      var n = DIAS[g.ini].charAt(0).toUpperCase() + DIAS[g.ini].slice(1);
      if (g.fim !== g.ini) n += (ordem.indexOf(g.fim) - ordem.indexOf(g.ini) === 1 ? ' e ' : ' a ') + DIAS[g.fim];
      return n + ', ' + g.t;
    });
  }
  function diasDe(v) { return v && v.dias ? v.dias : v; }

  var pendentesStatus = [];
  function ligar(el, ctx) {
    var a;
    if ((a = el.getAttribute('data-texto')) != null) { var t = val(a, ctx); el.textContent = t == null ? '' : t; }
    if ((a = el.getAttribute('data-preco')) != null) { el.textContent = brl(val(a, ctx)); if (semPreco) el.hidden = true; }
    if ((a = el.getAttribute('data-preco-curto')) != null) { el.textContent = brl(val(a, ctx), true); if (semPreco) el.hidden = true; }
    if (semPreco && el.hasAttribute('data-com-preco')) el.hidden = true;
    if ((a = el.getAttribute('data-rotulo')) != null && S.rotulos && S.rotulos[a] != null) el.textContent = S.rotulos[a];
    if ((a = el.getAttribute('data-attr')) != null) a.split(';').forEach(function (par) {
      var i = par.indexOf(':'); if (i < 0) return;
      var v = val(par.slice(i + 1), ctx), nome = par.slice(0, i).trim();
      if (v === false) el.removeAttribute(nome); else if (v === true) el.setAttribute(nome, ''); else if (v != null) el.setAttribute(nome, v);
    });
    if ((a = el.getAttribute('data-foto')) != null) {
      // nome simples ("capa") procura primeiro em SITE.fotos
      var f = (a.indexOf('.') < 0 && S.fotos && S.fotos[a]) ? S.fotos[a] : val(a, ctx);
      if (typeof f === 'string') f = (S.fotos || {})[f]; // a foto pode ser o nome de uma entrada de SITE.fotos
      if (f && f.src) { el.src = f.src; el.alt = f.alt || ''; } else el.hidden = true;
    }
    if ((a = el.getAttribute('data-se')) != null) { var s = val(a, ctx); if (vazio(s)) el.hidden = true; }
    if ((a = el.getAttribute('data-senao')) != null) { var s2 = val(a, ctx); if (!vazio(s2)) el.hidden = true; }
    if ((a = el.getAttribute('data-wa')) != null) el.href = wa(a ? val(a, ctx) : '');
    if (el.hasAttribute('data-tel')) el.href = 'tel:+' + soDigitos(S.negocio.whatsapp);
    if ((a = el.getAttribute('data-horario')) != null) {
      el.textContent = '';
      linhasHorario(diasDe(val(a, ctx)) || {}).forEach(function (l, i) { if (i) el.appendChild(document.createElement('br')); el.appendChild(document.createTextNode(l)); });
    }
    if ((a = el.getAttribute('data-status')) != null) pendentesStatus.push([el, diasDe(val(a, ctx)) || {}]);
    if (el.hasAttribute('data-creditos')) el.textContent = textoCreditos();
  }
  function percorrer(raiz, ctx) {
    Array.prototype.slice.call(raiz.children).forEach(function (el) {
      if (el.tagName === 'TEMPLATE') return;
      ligar(el, ctx);
      if (el.hasAttribute('data-lista')) lista(el, ctx); else percorrer(el, ctx);
    });
  }
  function lista(el, ctx) {
    var tpl = el.querySelector(':scope > template');
    if (!tpl) return;
    var arr = val(el.getAttribute('data-lista'), ctx) || [];
    // filhos com data-fixo ficam (depois dos itens gerados) e também recebem as ligações
    Array.prototype.slice.call(el.children).forEach(function (c) {
      if (c === tpl) return;
      if (c.hasAttribute('data-fixo')) { ligar(c, ctx); if (c.hasAttribute('data-lista')) lista(c, ctx); else percorrer(c, ctx); }
      else c.remove();
    });
    var antes = el.querySelector(':scope > [data-fixo]');
    arr.forEach(function (item, i) {
      var frag = tpl.content.cloneNode(true), c2 = { item: item, i: i, pai: ctx };
      Array.prototype.slice.call(frag.children).forEach(function (n) {
        ligar(n, c2);
        if (n.hasAttribute('data-lista')) lista(n, c2); else percorrer(n, c2);
      });
      el.insertBefore(frag, antes);
    });
  }

  function textoCreditos() {
    var fotos = S.fotos || {}, vistos = {}, partes = [];
    Object.keys(fotos).forEach(function (k) {
      var f = fotos[k]; if (!f || !f.credito || vistos[f.src]) return;
      vistos[f.src] = 1; partes.push(f.credito);
    });
    return (S.aviso || (semPreco ? 'Exemplo fictício: nome, endereço e telefone são de exemplo.' : 'Exemplo fictício: nome, endereço, telefone e preços são de exemplo.')) +
      (partes.length ? ' Fotos ilustrativas: ' + partes.join('; ') + '.' : '');
  }

  function tema() {
    var r = document.documentElement.style, t = S.tema || {};
    Object.keys(t.cores || {}).forEach(function (k) { r.setProperty('--' + k, t.cores[k]); });
    var fontes = t.fontes || {}, familias = [];
    Object.keys(fontes).forEach(function (k) {
      var f = fontes[k]; if (!f) return;
      var nome = f.split(':')[0];
      r.setProperty('--fonte-' + k, '"' + nome + '", ' + (t.reserva && t.reserva[k] || 'system-ui, sans-serif'));
      if (f.indexOf(':') > 0 && familias.indexOf(f) < 0) familias.push(f);
    });
    if (familias.length) {
      var l = document.createElement('link'); l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?' + familias.map(function (f) {
        var p = f.split(':'); return 'family=' + p[0].replace(/ /g, '+') + ':wght@' + p[1];
      }).join('&') + '&display=swap';
      document.head.appendChild(l);
    }
  }

  function cabecalho() {
    var n = S.negocio || {}, m = S.meta || {};
    document.title = m.titulo || [n.nome, [n.tipo, n.bairro].filter(Boolean).join(', ')].filter(Boolean).join(' · ');
    var d = document.querySelector('meta[name="description"]');
    if (!d) { d = document.createElement('meta'); d.name = 'description'; document.head.appendChild(d); }
    d.content = m.descricao || n.resumo || '';
    var ld = { '@context': 'https://schema.org', '@type': n.schema || 'LocalBusiness', name: n.nome, telephone: '+' + soDigitos(n.whatsapp),
      address: { '@type': 'PostalAddress', streetAddress: n.endereco, addressLocality: n.cidade || n.bairro, addressRegion: n.uf, addressCountry: 'BR' } };
    var hp = S.horarios && (S.horarios.principal || S.horarios[Object.keys(S.horarios)[0]]);
    var dd = diasDe(hp);
    if (dd) {
      var en = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      ld.openingHoursSpecification = [];
      Object.keys(dd).forEach(function (k) { (dd[k] || []).forEach(function (f) {
        var hm = function (x) { var h = Math.floor(x), mi = Math.round((x - h) * 60); return String(h % 24).padStart(2, '0') + ':' + String(mi).padStart(2, '0'); };
        ld.openingHoursSpecification.push({ '@type': 'OpeningHoursSpecification', dayOfWeek: en[k], opens: hm(f[0]), closes: hm(f[1]) });
      }); });
    }
    var s = document.createElement('script'); s.type = 'application/ld+json'; s.textContent = JSON.stringify(ld);
    document.head.appendChild(s);
  }

  var st = document.createElement('style'); st.textContent = '[hidden]{display:none!important}'; document.head.appendChild(st);
  tema();
  cabecalho();
  ligar(document.body, null);
  percorrer(document.body, null);
  document.addEventListener('DOMContentLoaded', function () {
    if (!window.statusAberto) return;
    pendentesStatus.forEach(function (p) { p[0].textContent = window.statusAberto(p[1]).texto; });
  });

  window.MOTOR = { semPreco: semPreco, rotulo: function (k, padrao) { return (S.rotulos && S.rotulos[k] != null) ? S.rotulos[k] : padrao; }, get: function (p) { return get(S, p); }, brl: brl, wa: wa, linhasHorario: linhasHorario, montar: function (el, ctx) { ligar(el, ctx); percorrer(el, ctx); } };
})();
