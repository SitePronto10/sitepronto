/* cardapio.js: motor dos webcardápios (prévias c.html e d.html)
 *
 * A página traz só o HTML, o CSS e o bloco window.SITE (em dados/<letra>.js). Este arquivo faz o resto:
 * estado, carrinho, cálculo, horário e status, mensagem do WhatsApp, envio direto simulado, localStorage.
 *
 * ORDEM DOS SCRIPTS: <script src="dados/c.js"></script> no <head>; <script src="cardapio.js"></script> no fim do <body>.
 *
 * URL
 *   ?modo=cardapio | pedido   sobrepõe SITE.cardapio.modo
 *   ?mesa=7                   já abre o pedido como "Mesa 7"
 *   ?dados=d                  carrega dados/d.js por cima do bloco da página (o visual continua o da página)
 *   #pedido                   abre a revisão do pedido se houver item salvo
 *
 * BLOCO window.SITE (esquema universal de docs/config-modelos.md; só os campos usados aqui)
 *   negocio:  { nome, tipo, resumo, endereco, bairro, cidade, uf, whatsapp: "55009...", telefone,
 *               instagram, linkInstagram, linkMapa, pagamento, schema }
 *   tema:     referência do visual; o motor não aplica (o tema é da página)
 *   horarios: { principal: { dias: { 0: [[abre, fecha]], 1: [], ... }, obs } }   horas decimais: 23.5 = 23h30
 *   rotulos:  { acao: "Pedir no WhatsApp", ... }   trocam o texto de [data-rotulo="chave"]
 *   wa:       { principal: "mensagem do botão de WhatsApp" }
 *   area:     { locais: [{ nome, minutos, taxa }], obs }   bairros de entrega
 *   catalogo: [{ categoria, nota?, itens: [{ nome, desc?, preco, foto?, selo?, esgotado?,
 *               opcoes?: [{ grupo, tipo: "um" | "varios", padrao?, opcoes: [{ nome, preco }] }] }] }]
 *               tipo "um"     = escolha obrigatória: o "+" abre o detalhe (vem marcada a opção `padrao`, ou a 1ª)
 *               tipo "varios" = adicional opcional: o "+" adiciona direto; tocar no nome abre o detalhe
 *               selo só se for verdade ("Mais pedido"); nunca número de vendas ou nota
 *   fotos:    { capa, <chave>: { src, alt, credito, pagina } }   item.foto aponta para a chave
 *   cardapio: { modo: "cardapio" | "pedido", envio: ["whatsapp", "direto"], entrega, retirada, mesa,
 *               pedidoMinimo?, aviso?, exemploObs?, exemploBusca? }
 *               pedidoMinimo vale só para entrega; aviso aparece na revisão do pedido
 *   aviso:    texto de "exemplo fictício" do rodapé
 *
 * GANCHOS NO HTML (todos opcionais; o motor ignora o que não existir)
 *   topo:    #capa-img #nome #resumo #fatos #aviso-loja #btn-wa (cardápio) #link-wa (pedido) #link-mapa
 *   menu:    #barra (fixa no topo) #cats #campo-busca #btn-busca (abre a busca) #secoes #vazio-busca
 *   rodapé:  #end #link-mapa2 #area #horas #horas-obs #pag #insta #tel #wa-rodape #aviso #creditos
 *            [data-caber] encolhe o texto até caber numa linha
 *   fixos:   #fixa (barra de baixo) #veu #detalhe #pedido (painéis)
 *
 * MARCAÇÃO QUE O MOTOR GERA (para o CSS da página)
 *   html[data-modo="cardapio|pedido"]  html[data-loja="aberta|fechada"]
 *   section.secao > .secao-topo (h2, p.nota) + .lista > article.item
 *   article.item[.com-foto][.sozinho][.esgotado][.no-carrinho] > .foto, .corpo (.selo, h3 > .nome, .desc), .linha (.preco, .ctl)
 *     .sozinho = foto que sobraria sozinha numa fileira de duas (a 1ª de uma sequência ímpar de itens com foto)
 *   .ctl: button.mais | .qtd.qtd-item (− n +) | .no-pedido
 *   #fixa: .btn#fixa-btn (.fixa-qtd .fixa-rot .fixa-total) | .fixa-fechada
 *   painéis: .painel-int .painel-topo .fechar .det-foto .det-corpo .grupo .opcao .campo .qtd .rodape-painel
 *            .linhas .secao-painel .escolha .contas .total .problemas .envios .recebido .demo
 */
(function () {
  'use strict';
  var eu = document.currentScript;
  var base = eu && eu.src ? eu.src.replace(/[^\/]*$/, '') : '';
  var q = new URLSearchParams(location.search);
  var outro = (q.get('dados') || '').toLowerCase();
  if (/^[a-z0-9-]{1,30}$/.test(outro)) {
    var s = document.createElement('script');
    s.src = base + 'dados/' + outro + '.js';
    s.onload = s.onerror = iniciar;
    document.head.appendChild(s);
  } else iniciar();

  function iniciar() {
    var S = window.SITE; if (!S) return;
    var N = S.negocio || {}, C = S.cardapio || {}, raiz = document.documentElement;
    var modo = q.get('modo');
    if (modo !== 'pedido' && modo !== 'cardapio') modo = C.modo === 'pedido' ? 'pedido' : 'cardapio';
    var PEDIDO = modo === 'pedido';
    raiz.setAttribute('data-modo', modo);
    var mesaURL = (q.get('mesa') || '').replace(/\D/g, '').slice(0, 4);
    var reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var $ = function (s, r) { return (r || document).querySelector(s); };
    var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
    var ICO = {
      mais: '<svg viewBox="0 0 256 256" aria-hidden="true"><path fill="currentColor" d="M224 128a8 8 0 0 1-8 8h-80v80a8 8 0 0 1-16 0v-80H40a8 8 0 0 1 0-16h80V40a8 8 0 0 1 16 0v80h80a8 8 0 0 1 8 8Z"/></svg>',
      menos: '<svg viewBox="0 0 256 256" aria-hidden="true"><path fill="currentColor" d="M224 128a8 8 0 0 1-8 8H40a8 8 0 0 1 0-16h176a8 8 0 0 1 8 8Z"/></svg>',
      x: '<svg viewBox="0 0 256 256" aria-hidden="true"><path fill="currentColor" d="M205.7 194.3a8 8 0 0 1-11.4 11.4L128 139.3l-66.3 66.4a8 8 0 0 1-11.4-11.4l66.4-66.3-66.4-66.3a8 8 0 0 1 11.4-11.4l66.3 66.4 66.3-66.4a8 8 0 0 1 11.4 11.4L139.3 128Z"/></svg>'
    };

    /* ---------- utilidades ---------- */
    function brl(v) { var s = (Math.round(v * 100) / 100).toFixed(2).split('.'); return 'R$ ' + s[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ',' + s[1]; }
    function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
    function norm(s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
    function slug(s) { return norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
    function wa(t) { return 'https://wa.me/' + N.whatsapp + '?text=' + encodeURIComponent(t); }
    function hora(x) { var h = Math.floor(x), m = Math.round((x - h) * 60); return h + 'h' + (m ? String(m).padStart(2, '0') : ''); }
    function txt(id, v) { var el = document.getElementById(id); if (el) el.textContent = v == null ? '' : v; return el; }
    function href(id, v) { var el = document.getElementById(id); if (el) el.href = v; return el; }
    function foto(k) { return k && S.fotos && S.fotos[k]; }
    function itens(n) { return n + (n === 1 ? ' item' : ' itens'); }

    function statusAberto(dias, agora) {
      agora = agora || new Date();
      var dia = agora.getDay(), h = agora.getHours() + agora.getMinutes() / 60, hoje = dias[dia] || [];
      for (var i = 0; i < hoje.length; i++) {
        if (h >= hoje[i][0] && h < hoje[i][1]) { var falta = hoje[i][1] - h; return { aberto: true, texto: falta < 1 ? 'Aberto, fecha em ' + Math.max(1, Math.round(falta * 60)) + ' min' : 'Aberto até ' + hora(hoje[i][1]) }; }
        if (h < hoje[i][0]) return { aberto: false, texto: 'Fechado, abre hoje às ' + hora(hoje[i][0]), volta: 'Abre hoje às ' + hora(hoje[i][0]) };
      }
      var nomes = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
      for (var d = 1; d <= 7; d++) {
        var p = dias[(dia + d) % 7];
        if (p && p.length) { var quando = (d === 1 ? 'amanhã' : nomes[(dia + d) % 7]) + ' às ' + hora(p[0][0]); return { aberto: false, texto: 'Fechado, abre ' + quando, volta: 'Abre ' + quando }; }
      }
      return { aberto: false, texto: 'Fechado', volta: '' };
    }
    var DIAS = (S.horarios && S.horarios.principal && S.horarios.principal.dias) || {};
    function status() { return statusAberto(DIAS); }
    var st0 = status(), aberta = st0.aberto;
    raiz.setAttribute('data-loja', aberta ? 'aberta' : 'fechada');

    /* ---------- itens ---------- */
    var ITENS = {}, CATS = S.catalogo || [];
    CATS.forEach(function (cat) {
      cat.id = 'cat-' + slug(cat.categoria);
      (cat.itens || []).forEach(function (it) {
        var id = it.id || slug(it.nome), k = 2;
        while (ITENS[id] && ITENS[id] !== it) id = slug(it.nome) + '-' + k++;
        it.id = id; ITENS[id] = it;
      });
    });
    function obrigatorio(it) { return (it.opcoes || []).some(function (g) { return g.tipo === 'um'; }); }

    /* ---------- carrinho (sobrevive a recarregar) ---------- */
    var LS = 'webcardapio-' + slug(N.nome || 'loja');
    var st = (function () {
      var o; try { o = JSON.parse(localStorage.getItem(LS)) || {}; } catch (e) { o = {}; }
      o.linhas = (o.linhas || []).filter(function (l) { return l && ITENS[l.id] && !ITENS[l.id].esgotado && l.qtd > 0; });
      o.dados = o.dados || {};
      return o;
    })();
    function salvar() { try { localStorage.setItem(LS, JSON.stringify({ linhas: st.linhas, dados: st.dados, numero: st.numero })); } catch (e) {} }
    function limpaEsc(e) { var o = {}; Object.keys(e || {}).forEach(function (k) { if (e[k] && e[k].length) o[k] = e[k].slice(); }); return o; }
    function chave(l) { var e = limpaEsc(l.esc); return l.id + '|' + Object.keys(e).sort().map(function (k) { return k + ':' + e[k].join(','); }).join(';') + '|' + (l.obs || ''); }
    function precoLinha(l) {
      var it = ITENS[l.id], p = it.preco || 0;
      (it.opcoes || []).forEach(function (g, gi) { ((l.esc || {})[gi] || []).forEach(function (oi) { if (g.opcoes[oi]) p += g.opcoes[oi].preco || 0; }); });
      return p;
    }
    function descLinha(l) {
      var it = ITENS[l.id], out = [];
      (it.opcoes || []).forEach(function (g, gi) {
        var sel = ((l.esc || {})[gi] || []).map(function (oi) { return g.opcoes[oi]; }).filter(Boolean);
        if (!sel.length) return;
        if (g.tipo === 'um') out.push(g.grupo + ': ' + sel[0].nome);
        else sel.forEach(function (o) { out.push('+ ' + o.nome + (o.preco ? ' (' + brl(o.preco) + ')' : '')); });
      });
      return out;
    }
    function adicionar(l) {
      l.esc = limpaEsc(l.esc);
      var k = chave(l), ex = st.linhas.filter(function (x) { return chave(x) === k; })[0];
      if (ex) ex.qtd = Math.min(30, ex.qtd + l.qtd); else st.linhas.push(l);
      mudou();
    }
    function tirarUm(id) {
      for (var i = st.linhas.length - 1; i >= 0; i--) if (st.linhas[i].id === id) { if (--st.linhas[i].qtd < 1) st.linhas.splice(i, 1); break; }
      mudou();
    }
    function qtdItem(id) { return st.linhas.reduce(function (s, l) { return s + (l.id === id ? l.qtd : 0); }, 0); }
    function subtotal() { return st.linhas.reduce(function (s, l) { return s + precoLinha(l) * l.qtd; }, 0); }
    function contagem() { return st.linhas.reduce(function (s, l) { return s + l.qtd; }, 0); }
    var locais = (S.area && S.area.locais) || [];
    function local(n) { return locais.filter(function (l) { return l.nome === n; })[0]; }
    function taxa() { return st.dados.tipo === 'entrega' && local(st.dados.bairro) ? (local(st.dados.bairro).taxa || 0) : 0; }
    function tipos() { var t = []; if (C.entrega && locais.length) t.push('entrega'); if (C.retirada) t.push('retirada'); if (C.mesa || mesaURL) t.push('mesa'); return t.length ? t : ['retirada']; }
    if (mesaURL) { st.dados.tipo = 'mesa'; st.dados.mesa = mesaURL; }
    else if (tipos().indexOf(st.dados.tipo) < 0) st.dados.tipo = tipos()[0];
    var NOME_TIPO = { entrega: 'Entrega', retirada: 'Retirada', mesa: 'Mesa' };
    function rotuloPag(p) {
      if (p === 'pix') return 'Pix';
      if (p === 'dinheiro') return 'Dinheiro';
      return { entrega: 'Cartão na entrega', retirada: 'Cartão na retirada', mesa: 'Cartão na mesa' }[st.dados.tipo] || 'Cartão';
    }
    function valorTroco() { var v = parseFloat(String(st.dados.troco || '').replace(/[^\d,.]/g, '').replace(/\./g, '').replace(',', '.')); return isNaN(v) ? 0 : v; }
    function vazio(v) { return !v || !String(v).trim(); }
    /* trava: impede o envio e aparece sempre; o resto só aparece depois que a pessoa tenta enviar */
    function problemas() {
      var p = [], d = st.dados, sub = subtotal();
      if (!aberta) p.push({ t: 'A loja está fechada agora. ' + (status().volta || '') + '. O envio libera no horário de funcionamento', trava: 1 });
      if (!st.linhas.length) p.push({ t: 'Seu pedido está vazio', trava: 1 });
      if (d.tipo === 'entrega' && C.pedidoMinimo && sub < C.pedidoMinimo) p.push({ t: 'O pedido mínimo para entrega é ' + brl(C.pedidoMinimo) + '. Faltam ' + brl(C.pedidoMinimo - sub), trava: 1 });
      if (vazio(d.nome)) p.push({ t: 'Escreva seu nome', campo: 'f-nome' });
      if (d.tipo === 'entrega') {
        if (!local(d.bairro)) p.push({ t: 'Escolha o bairro da entrega', campo: 'f-bairro' });
        if (vazio(d.endereco)) p.push({ t: 'Escreva o endereço com número', campo: 'f-end' });
      }
      if (d.tipo === 'mesa' && vazio(d.mesa)) p.push({ t: 'Informe o número da mesa', campo: 'f-mesa' });
      if (!d.pagamento) p.push({ t: 'Escolha a forma de pagamento', campo: 'f-pag-pix' });
      if (d.pagamento === 'dinheiro' && d.troco && valorTroco() < sub + taxa()) p.push({ t: 'O troco precisa ser para um valor acima do total', campo: 'f-troco' });
      return p;
    }
    function textoPagamento() {
      var d = st.dados, t = rotuloPag(d.pagamento);
      if (d.pagamento === 'dinheiro') t += valorTroco() ? ', troco para ' + brl(valorTroco()) : ', sem troco';
      return t;
    }
    function mensagem() {
      var d = st.dados, L = [], sub = subtotal();
      L.push('Olá! Quero fazer um pedido na *' + N.nome + '*');
      L.push('');
      st.linhas.forEach(function (l) {
        L.push('*' + l.qtd + 'x ' + ITENS[l.id].nome + '*  ' + brl(precoLinha(l) * l.qtd));
        descLinha(l).forEach(function (s) { L.push('   ' + s); });
        if (l.obs) L.push('   Obs.: ' + l.obs);
      });
      L.push('');
      L.push('Subtotal: ' + brl(sub));
      if (d.tipo === 'entrega') L.push('Taxa de entrega (' + d.bairro + '): ' + brl(taxa()));
      L.push('*Total: ' + brl(sub + taxa()) + '*');
      L.push('');
      if (d.tipo === 'entrega') { L.push('*Entrega*'); L.push('Endereço: ' + d.endereco.trim() + ', ' + d.bairro); }
      else if (d.tipo === 'retirada') L.push('*Retirada no balcão*');
      else L.push('*Mesa ' + d.mesa + '*');
      L.push('Nome: ' + d.nome.trim());
      L.push('Pagamento: ' + textoPagamento());
      return L.join('\n');
    }

    /* aviso para leitor de tela quando algo entra no pedido */
    var voz = document.createElement('p'); voz.className = 'oculto'; voz.setAttribute('aria-live', 'polite'); document.body.appendChild(voz);
    function anunciar(t) { voz.textContent = ''; setTimeout(function () { voz.textContent = t; }, 30); }

    /* ---------- topo ---------- */
    var capa = foto('capa'), capaImg = $('#capa-img');
    if (capaImg) { if (capa) { capaImg.src = capa.src; capaImg.alt = capa.alt || ''; } else if (capaImg.closest('figure')) capaImg.closest('figure').hidden = true; }
    if (N.nome) document.title = N.nome + (N.tipo ? ' · ' + N.tipo.toLowerCase() : '') + ' · cardápio';
    txt('nome', N.nome); txt('resumo', N.resumo);
    $$('[data-nome]').forEach(function (el) { el.textContent = N.nome; });
    $$('[data-rotulo]').forEach(function (el) { var k = el.getAttribute('data-rotulo'); if (S.rotulos && S.rotulos[k]) el.textContent = S.rotulos[k]; });
    function faixaEntrega() {
      if (!C.entrega || !locais.length) return null;
      var mins = locais.map(function (l) { return l.minutos; }).filter(Boolean), tx = locais.map(function (l) { return l.taxa || 0; });
      return { tempo: mins.length ? Math.min.apply(0, mins) + '–' + Math.max.apply(0, mins) + ' min' : '', taxa: Math.min.apply(0, tx), taxaMax: Math.max.apply(0, tx) };
    }
    function pintarTopo() {
      var s = status(), f = faixaEntrega(), h = [];
      h.push('<li class="status' + (s.aberto ? '' : ' fechado') + '">' + esc(s.texto) + '</li>');
      if (f) {
        if (f.tempo) h.push('<li>Entrega em ' + f.tempo + '</li>');
        h.push('<li>Taxa ' + (f.taxa === f.taxaMax ? brl(f.taxa) : 'de ' + brl(f.taxa) + ' a ' + brl(f.taxaMax)) + '</li>');
        if (PEDIDO && C.pedidoMinimo) h.push('<li>Mínimo ' + brl(C.pedidoMinimo) + ' para entrega</li>');
      }
      h.push('<li>' + esc(N.bairro) + '</li>');
      var ul = $('#fatos'); if (ul) ul.innerHTML = h.join('');
      var av = $('#aviso-loja');
      if (av) {
        av.hidden = s.aberto || !PEDIDO;
        av.innerHTML = s.aberto ? '' : '<strong>Fechado agora.</strong> ' + esc(s.volta ? s.volta + '.' : '') + ' Dá para ver o cardápio; os pedidos abrem no horário.';
      }
    }
    pintarTopo();
    href('link-mapa', N.linkMapa); href('link-mapa2', N.linkMapa);
    var btnWa = $('#btn-wa'), linkWa = $('#link-wa');
    if (btnWa) { btnWa.href = wa(S.wa && S.wa.principal || ''); btnWa.hidden = PEDIDO; }
    if (linkWa) { linkWa.href = wa(S.wa && S.wa.principal || ''); linkWa.hidden = !PEDIDO; }

    /* ---------- cardápio ---------- */
    function htmlCtl(it) {
      if (!PEDIDO || it.esgotado || !aberta) return '';
      var n = qtdItem(it.id), nome = esc(it.nome), id = it.id;
      if (obrigatorio(it)) return (n ? '<span class="no-pedido">' + n + ' no pedido</span>' : '') + '<button class="mais" type="button" data-add="' + id + '" aria-label="Escolher e adicionar ' + nome + '">' + ICO.mais + '</button>';
      if (!n) return '<button class="mais" type="button" data-add="' + id + '" aria-label="Adicionar ' + nome + '">' + ICO.mais + '</button>';
      return '<div class="qtd qtd-item" role="group" aria-label="Quantidade de ' + nome + '">' +
        '<button type="button" data-menos="' + id + '" aria-label="Tirar um ' + nome + '">' + ICO.menos + '</button><output>' + n + '</output>' +
        '<button type="button" data-add="' + id + '" aria-label="Mais um ' + nome + '">' + ICO.mais + '</button></div>';
    }
    function htmlItem(it, sozinho) {
      var f = foto(it.foto), ver = PEDIDO && !it.esgotado;
      var cls = 'item' + (f ? ' com-foto' : '') + (sozinho ? ' sozinho' : '') + (it.esgotado ? ' esgotado' : '');
      var img = f ? '<img src="' + esc(f.src) + '" alt="' + esc(f.alt) + '" width="480" height="480" loading="lazy" decoding="async">' : '';
      return '<article class="' + cls + '" data-id="' + it.id + '" data-busca="' + esc(norm(it.nome + ' ' + (it.desc || ''))) + '">' +
        (f ? (ver ? '<button class="foto" type="button" data-ver="' + it.id + '" tabindex="-1" aria-hidden="true">' + img + '</button>' : '<div class="foto">' + img + '</div>') : '') +
        '<div class="corpo">' +
          (it.selo && !it.esgotado ? '<span class="selo">' + esc(it.selo) + '</span>' : '') +
          '<h3>' + (ver ? '<button class="nome" type="button" data-ver="' + it.id + '">' + esc(it.nome) + '</button>' : '<span class="nome">' + esc(it.nome) + '</span>') + '</h3>' +
          (it.desc ? '<p class="desc">' + esc(it.desc) + '</p>' : '') +
        '</div>' +
        '<div class="linha">' + (it.esgotado ? '<span class="preco esgotado-rot">Esgotado hoje</span>' : '<span class="preco">' + brl(it.preco || 0) + '</span>') +
          '<span class="ctl" data-ctl="' + it.id + '">' + htmlCtl(it) + '</span></div>' +
      '</article>';
    }
    function htmlSecao(cat) {
      var its = cat.itens || [], soz = {};
      /* numa sequência ímpar de itens com foto, a primeira ocupa a fileira toda (as páginas usam ou ignoram) */
      for (var i = 0; i < its.length;) {
        if (!foto(its[i].foto)) { i++; continue; }
        var j = i; while (j < its.length && foto(its[j].foto)) j++;
        if ((j - i) % 2) soz[i] = 1;
        i = j;
      }
      return '<section class="secao" id="' + cat.id + '" aria-labelledby="' + cat.id + '-t">' +
        '<div class="secao-topo"><h2 id="' + cat.id + '-t">' + esc(cat.categoria) + '</h2>' + (cat.nota ? '<p class="nota">' + esc(cat.nota) + '</p>' : '') + '</div>' +
        '<div class="lista">' + its.map(function (it, k) { return htmlItem(it, soz[k]); }).join('') + '</div></section>';
    }
    var secoes = $('#secoes');
    if (secoes) secoes.innerHTML = CATS.map(htmlSecao).join('');
    var cats = $('#cats');
    if (cats) cats.innerHTML = CATS.map(function (cat) { return '<a href="#' + cat.id + '" data-cat="' + cat.id + '">' + esc(cat.categoria) + '</a>'; }).join('');

    function pintarCtls() {
      var ativo = document.activeElement, tipoAtivo = ativo && ativo.closest && ativo.closest('.ctl') ? (ativo.hasAttribute('data-menos') ? 'menos' : 'add') : null;
      var ctlAtivo = tipoAtivo && ativo.closest('.ctl');
      $$('[data-ctl]').forEach(function (el) {
        var it = ITENS[el.getAttribute('data-ctl')], h = htmlCtl(it);
        if (el._h === h) return;
        el._h = h; el.innerHTML = h;
        var item = el.closest('.item'); if (item) item.classList.toggle('no-carrinho', qtdItem(it.id) > 0);
        if (el === ctlAtivo) { var alvo = el.querySelector('[data-' + tipoAtivo + ']') || el.querySelector('button'); if (alvo) alvo.focus(); }
      });
    }
    $$('[data-ctl]').forEach(function (el) { el._h = el.innerHTML; var it = ITENS[el.getAttribute('data-ctl')]; if (qtdItem(it.id)) el.closest('.item').classList.add('no-carrinho'); });

    /* abas: a categoria atual fica marcada ao rolar */
    var barra = $('#barra'), links = $$('#cats a'), marcada = null;
    function alturaBarra() { return barra ? barra.getBoundingClientRect().height : 0; }
    function marcar(id) {
      if (id === marcada) return; marcada = id;
      links.forEach(function (a) {
        var on = a.getAttribute('data-cat') === id;
        a.setAttribute('aria-current', on ? 'true' : 'false');
        if (on && cats) cats.scrollTo({ left: a.offsetLeft - cats.offsetLeft - 16, behavior: reduz ? 'auto' : 'smooth' });
      });
    }
    function atual() {
      var vis = $$('.secao').filter(function (s) { return !s.hidden; }); if (!vis.length) return;
      var lim = alturaBarra() + 32, cur = vis[0].id;
      vis.forEach(function (s) { if (s.getBoundingClientRect().top <= lim) cur = s.id; });
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4 && vis[vis.length - 1].getBoundingClientRect().top < innerHeight) cur = vis[vis.length - 1].id;
      marcar(cur);
    }
    var pedidoRolagem = false;
    addEventListener('scroll', function () { if (pedidoRolagem) return; pedidoRolagem = true; requestAnimationFrame(function () { pedidoRolagem = false; atual(); }); }, { passive: true });
    if (cats) cats.addEventListener('click', function (e) {
      var a = e.target.closest('a[data-cat]'); if (!a) return;
      var sec = document.getElementById(a.getAttribute('data-cat')); if (!sec) return;
      e.preventDefault();
      scrollTo({ top: sec.getBoundingClientRect().top + scrollY - alturaBarra() + 1, behavior: reduz ? 'auto' : 'smooth' });
      marcar(sec.id);
    });
    if (CATS.length) marcar(CATS[0].id);
    atual();

    /* busca: filtra na hora */
    var campo = $('#campo-busca');
    if (campo && C.exemploBusca) campo.placeholder = C.exemploBusca;
    function filtrar() {
      var t = norm(campo.value.trim()), algum = false;
      $$('.secao').forEach(function (sec) {
        var vis = 0;
        $$('.item', sec).forEach(function (el) { var ok = !t || el.getAttribute('data-busca').indexOf(t) >= 0; el.hidden = !ok; if (ok) vis++; });
        sec.hidden = !vis; if (vis) algum = true;
        var a = $('#cats a[data-cat="' + sec.id + '"]'); if (a) a.hidden = !vis;
      });
      var v = $('#vazio-busca'); if (v) { v.hidden = algum; v.textContent = algum ? '' : 'Nada com “' + campo.value.trim() + '”. Tente outra palavra.'; }
      var menu = $('#cardapio') || secoes;
      if (t && menu) { var topo = menu.getBoundingClientRect().top + scrollY - alturaBarra(); if (scrollY > topo) scrollTo(0, topo); }
      atual();
    }
    if (campo) campo.addEventListener('input', filtrar);
    var vb = $('#vazio-busca'); if (vb) vb.hidden = true;
    var btnBusca = $('#btn-busca');
    if (btnBusca && barra && campo) btnBusca.addEventListener('click', function () {
      var on = !barra.classList.contains('buscando');
      barra.classList.toggle('buscando', on); btnBusca.setAttribute('aria-expanded', on);
      if (on) campo.focus(); else { campo.value = ''; filtrar(); }
    });

    /* ---------- rodapé ---------- */
    txt('end', [N.endereco, N.bairro, N.cidade + (N.uf ? '/' + N.uf : '')].filter(Boolean).join(', '));
    if (C.entrega && locais.length) txt('area', 'Entregamos em ' + locais.map(function (l) { return l.nome; }).join(', ') + '. ' + ((S.area && S.area.obs) || ''));
    var ordem = [1, 2, 3, 4, 5, 6, 0], NOMES_DIA = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'], hoje = new Date().getDay();
    var horas = $('#horas');
    if (horas) horas.innerHTML = ordem.map(function (d) {
      var p = DIAS[d] || [];
      return '<li' + (d === hoje ? ' class="hoje"' : '') + '><span>' + NOMES_DIA[d] + '</span><span>' + (p.length ? p.map(function (x) { return hora(x[0]) + '–' + hora(x[1]); }).join(', ') : 'Fechado') + '</span></li>';
    }).join('');
    txt('horas-obs', S.horarios && S.horarios.principal && S.horarios.principal.obs);
    txt('pag', N.pagamento);
    var insta = txt('insta', N.instagram ? 'Instagram ' + N.instagram : ''); if (insta) insta.href = N.linkInstagram || '#';
    txt('tel', N.telefone); href('wa-rodape', wa(S.wa && S.wa.principal || ''));
    txt('aviso', S.aviso);
    var credEl = $('#creditos');
    if (credEl && S.fotos) {
      var vistos = {};
      credEl.innerHTML = Object.keys(S.fotos).map(function (k) { var f = S.fotos[k]; if (!f.credito || vistos[f.credito]) return ''; vistos[f.credito] = 1; return '<p>' + esc(f.credito) + (f.pagina ? '. <a href="' + esc(f.pagina) + '" target="_blank" rel="noopener">Fonte</a>' : '') + '</p>'; }).join('') +
        '<p>Fotos de arquivo, ilustrativas: não mostram a casa nem o que ela serve.</p>';
    }
    function caber() {
      $$('[data-caber]').forEach(function (el) {
        el.style.fontSize = '';
        var fs = parseFloat(getComputedStyle(el).fontSize), w = el.clientWidth, sw = el.scrollWidth;
        if (sw > w) el.style.fontSize = Math.floor(fs * w / sw * 0.98) + 'px';
      });
    }
    caber(); addEventListener('resize', caber);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(caber);
    (function () {
      var ld = { '@context': 'https://schema.org', '@type': N.schema || 'Restaurant', name: N.nome, telephone: '+' + N.whatsapp, servesCuisine: N.tipo, priceRange: '$',
        address: { '@type': 'PostalAddress', streetAddress: N.endereco, addressLocality: N.cidade, addressRegion: N.uf, addressCountry: 'BR' } };
      var s = document.createElement('script'); s.type = 'application/ld+json'; s.textContent = JSON.stringify(ld); document.head.appendChild(s);
    })();

    /* ---------- barra fixa de baixo ---------- */
    var fixa = $('#fixa'), passouTopo = false, descendo = false, ultimoY = scrollY;
    /* só cardápio: o botão de WhatsApp sai da frente enquanto a pessoa desce lendo e volta quando ela sobe ou chega ao fim */
    if (!PEDIDO) addEventListener('scroll', function () {
      var y = scrollY, fim = y + innerHeight > document.documentElement.scrollHeight - 160;
      if (Math.abs(y - ultimoY) < 6 && !fim) return;
      var d = fim ? false : y > ultimoY; ultimoY = y;
      if (d !== descendo) { descendo = d; pintarFixa(); }
    }, { passive: true });
    function pintarFixa() {
      if (!fixa) return;
      var n = contagem(), h, vis;
      if (!PEDIDO) {
        h = '<a class="btn" id="fixa-btn" href="' + esc(wa(S.wa && S.wa.principal || '')) + '"><span>' + esc((S.rotulos && S.rotulos.acao) || 'Pedir no WhatsApp') + '</span><span>' + esc(N.telefone) + '</span></a>';
        vis = passouTopo && !descendo;
      } else if (!aberta) {
        h = '<div class="fixa-fechada" role="status"><span><strong>Fechado agora.</strong> ' + esc(status().volta || '') + '</span>' +
          (n ? '<button class="link" type="button" id="fixa-btn">Ver pedido</button>' : '') + '</div>';
        vis = true;
      } else {
        h = '<button class="btn" type="button" id="fixa-btn"><span class="fixa-qtd">' + n + '<span class="oculto">' + (n === 1 ? ' item' : ' itens') + '</span></span><span class="fixa-rot">Ver pedido</span><span class="fixa-total">' + brl(subtotal()) + '</span></button>';
        vis = n > 0;
      }
      if (fixa._h !== h) { fixa._h = h; fixa.innerHTML = h; }
      fixa.classList.toggle('visivel', vis);
      document.body.classList.toggle('com-fixa', vis);
    }
    if (!PEDIDO && btnWa && 'IntersectionObserver' in window) new IntersectionObserver(function (e) { passouTopo = !e[0].isIntersecting && e[0].boundingClientRect.top < 0; pintarFixa(); }).observe(btnWa);
    pintarFixa();
    if (fixa) fixa.addEventListener('click', function (e) { if (PEDIDO && e.target.closest('#fixa-btn')) { e.preventDefault(); abrirPedido(); } });

    function mudou() { salvar(); pintarCtls(); pintarFixa(); }

    /* ---------- painéis ---------- */
    var veu = $('#veu'), ultimoFoco = null;
    function abrir(p) {
      if (!document.querySelector('.painel.aberto')) ultimoFoco = document.activeElement;
      if (veu) veu.classList.add('aberto');
      p.classList.add('aberto'); p.scrollTop = 0; document.body.classList.add('travado');
      var f = p.querySelector('.fechar'); if (f) f.focus({ preventScroll: true });
    }
    function fechar(p) {
      p.classList.remove('aberto');
      if (!document.querySelector('.painel.aberto')) { document.body.classList.remove('travado'); if (veu) veu.classList.remove('aberto'); if (ultimoFoco && ultimoFoco.isConnected && ultimoFoco.focus) ultimoFoco.focus({ preventScroll: true }); }
    }
    if (veu) veu.addEventListener('click', function () { $$('.painel.aberto').forEach(fechar); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { var p = $$('.painel.aberto').pop(); if (p) fechar(p); } });
    function topoPainel(titulo, id) { return '<div class="painel-topo"><strong' + (id ? ' id="' + id + '"' : '') + '>' + esc(titulo) + '</strong><button class="fechar" type="button" aria-label="Fechar">' + ICO.x + '</button></div>'; }
    function qtdHtml(attrs, n, rot) {
      return '<div class="qtd" role="group" aria-label="' + esc(rot) + '"><button type="button" ' + attrs + ' data-passo="-1" aria-label="Diminuir">' + ICO.menos + '</button><output aria-live="polite">' + n + '</output><button type="button" ' + attrs + ' data-passo="1" aria-label="Aumentar">' + ICO.mais + '</button></div>';
    }

    /* detalhe do item */
    var det = $('#detalhe');
    function abrirDetalhe(id) {
      var it = ITENS[id]; if (!it || it.esgotado || !det) return;
      var f = foto(it.foto), sel = {}, qtd = 1;
      (it.opcoes || []).forEach(function (g, gi) { sel[gi] = g.tipo === 'um' ? [typeof g.padrao === 'number' ? g.padrao : 0] : []; });
      det.innerHTML =
        '<div class="painel-int det">' + topoPainel(it.nome) +
          (f ? '<div class="det-foto"><img src="' + esc(f.src) + '" alt="' + esc(f.alt) + '" width="960" height="720"></div>' : '') +
          '<div class="det-corpo"><h2 id="det-nome">' + esc(it.nome) + '</h2>' +
          (it.desc ? '<p class="desc">' + esc(it.desc) + '</p>' : '') +
          '<p class="preco-base">' + brl(it.preco || 0) + '</p>' +
          (it.opcoes || []).map(function (g, gi) {
            var um = g.tipo === 'um';
            return '<fieldset class="grupo"><legend>' + esc(g.grupo) + '</legend><p class="regra">' + (um ? 'Obrigatório · escolha 1' : 'Opcional · escolha quantos quiser') + '</p>' +
              g.opcoes.map(function (o, oi) {
                return '<label class="opcao"><input type="' + (um ? 'radio' : 'checkbox') + '" name="g' + gi + '" value="' + oi + '"' + (um && sel[gi][0] === oi ? ' checked' : '') + '><span>' + esc(o.nome) + '</span><span class="valor">' + (o.preco ? '+ ' + brl(o.preco) : '') + '</span></label>';
              }).join('') + '</fieldset>';
          }).join('') +
          (aberta ? '<div class="campo"><label for="det-obs">Observação <span class="opc">(opcional)</span></label><textarea id="det-obs" maxlength="140" rows="2" enterkeyhint="done" placeholder="' + esc(C.exemploObs || 'Ex.: sem cebola') + '"></textarea></div>' : '') +
        '</div></div>' +
        '<div class="rodape-painel"><div class="int">' +
          (aberta ? qtdHtml('data-q', 1, 'Quantidade') + '<button class="btn" type="button" id="det-add"><span>Adicionar</span><span id="det-total"></span></button>'
                  : '<p class="det-fechada"><strong>Fechado agora.</strong> ' + esc(status().volta || '') + '</p>') +
        '</div></div>';
      function pintar() {
        var o = $('.qtd output', det); if (o) o.textContent = qtd;
        var t = $('#det-total', det); if (t) t.textContent = brl(precoLinha({ id: id, esc: sel }) * qtd);
      }
      $$('input', det).forEach(function (inp) {
        inp.addEventListener('change', function () {
          var gi = +inp.name.slice(1), g = it.opcoes[gi];
          sel[gi] = g.tipo === 'um' ? [+inp.value] : $$('input[name="g' + gi + '"]:checked', det).map(function (x) { return +x.value; });
          pintar();
        });
      });
      $$('[data-q]', det).forEach(function (b) { b.addEventListener('click', function () { qtd = Math.max(1, Math.min(30, qtd + +b.getAttribute('data-passo'))); pintar(); }); });
      $('.fechar', det).addEventListener('click', function () { fechar(det); });
      var add = $('#det-add', det);
      if (add) add.addEventListener('click', function () {
        adicionar({ id: id, esc: JSON.parse(JSON.stringify(sel)), qtd: qtd, obs: $('#det-obs', det).value.trim() });
        anunciar(itens(qtd) + ' de ' + it.nome + ' no pedido');
        fechar(det);
      });
      pintar(); abrir(det);
    }

    /* toques na lista: "+" adiciona direto (ou abre o detalhe se tem escolha obrigatória); nome e foto abrem o detalhe */
    document.addEventListener('click', function (e) {
      if (!PEDIDO) return;
      var t = e.target, b;
      if ((b = t.closest('#secoes [data-add]'))) {
        var it = ITENS[b.getAttribute('data-add')]; if (!it || !aberta) return;
        if (obrigatorio(it)) return abrirDetalhe(it.id);
        adicionar({ id: it.id, esc: {}, qtd: 1, obs: '' });
        anunciar(it.nome + ': ' + qtdItem(it.id) + ' no pedido');
        return;
      }
      if ((b = t.closest('#secoes [data-menos]'))) { var id = b.getAttribute('data-menos'); tirarUm(id); anunciar(ITENS[id].nome + ': ' + qtdItem(id) + ' no pedido'); return; }
      if ((b = t.closest('#secoes [data-ver]'))) return abrirDetalhe(b.getAttribute('data-ver'));
      var row = t.closest('#secoes .item:not(.esgotado)');
      if (row && !t.closest('button, a, .ctl')) abrirDetalhe(row.getAttribute('data-id'));
    });

    /* revisão e envio: uma tela só, na ordem itens → como receber → dados → pagamento → total → enviar */
    var ped = $('#pedido'), tentou = false;
    function abrirPedido() { if (!ped) return; tentou = false; pintarPedido(); abrir(ped); }
    function radios(nome, valores, atual, rotulo, idBase) {
      return valores.map(function (v) { return '<label><input type="radio" name="' + nome + '" value="' + v + '"' + (idBase ? ' id="' + idBase + v + '"' : '') + (atual === v ? ' checked' : '') + '>' + esc(rotulo(v)) + '</label>'; }).join('');
    }
    function pintarPedido() {
      var d = st.dados, sub = subtotal(), tps = tipos(), env = C.envio || ['whatsapp'], h = [];
      h.push('<div class="painel-int">' + topoPainel('Seu pedido', 'ped-titulo'));
      /* 1. itens */
      h.push('<div class="secao-painel primeira">');
      if (st.linhas.length) {
        h.push('<ul class="linhas">' + st.linhas.map(function (l, i) {
          var ds = descLinha(l), nome = ITENS[l.id].nome;
          return '<li><span class="nome">' + esc(nome) + '</span><span class="preco">' + brl(precoLinha(l) * l.qtd) + '</span>' +
            (ds.length || l.obs ? '<span class="extra">' + ds.map(esc).join(' · ') + (l.obs ? (ds.length ? ' · ' : '') + 'Obs.: ' + esc(l.obs) : '') + '</span>' : '') +
            '<div class="ctl-linha">' + qtdHtml('data-l="' + i + '"', l.qtd, 'Quantidade de ' + nome) + '<button type="button" class="remover" data-rm="' + i + '">Remover</button></div></li>';
        }).join('') + '</ul>');
      } else h.push('<p class="vazio-pedido">Seu pedido está vazio.</p>');
      h.push('<button type="button" class="link mais-itens" data-voltar>Adicionar mais itens</button>');
      if (C.aviso) h.push('<p class="nota-pedido">' + esc(C.aviso) + '</p>');
      h.push('</div>');
      /* 2. como receber */
      h.push('<div class="secao-painel"><h3 id="rot-tipo">Como você quer receber</h3>');
      if (tps.length > 1) h.push('<div class="escolha" role="radiogroup" aria-labelledby="rot-tipo">' + radios('tipo', tps, d.tipo, function (t) { return NOME_TIPO[t]; }) + '</div>');
      else h.push('<p>' + NOME_TIPO[tps[0]] + '</p>');
      if (d.tipo === 'retirada') h.push('<p class="info-tipo">Retire no balcão: ' + esc(N.endereco + ', ' + N.bairro) + '.</p>');
      if (d.tipo === 'entrega' && local(d.bairro) && local(d.bairro).minutos) h.push('<p class="info-tipo">Chega em cerca de ' + local(d.bairro).minutos + ' min.</p>');
      h.push('</div>');
      /* 3. dados */
      h.push('<div class="secao-painel"><h3>Seus dados</h3>' +
        '<div class="campo"><label for="f-nome">Nome</label><input id="f-nome" data-k="nome" type="text" autocomplete="name" autocapitalize="words" enterkeyhint="next" value="' + esc(d.nome || '') + '"></div>');
      if (d.tipo === 'entrega') {
        h.push('<div class="campo"><label for="f-bairro">Bairro</label><select id="f-bairro" data-k="bairro" autocomplete="address-level3"><option value="">Escolha o bairro</option>' +
          locais.map(function (l) { return '<option value="' + esc(l.nome) + '"' + (d.bairro === l.nome ? ' selected' : '') + '>' + esc(l.nome) + ' · taxa ' + brl(l.taxa || 0) + '</option>'; }).join('') + '</select>' +
          (S.area && S.area.obs ? '<p class="dica">' + esc(S.area.obs) + '</p>' : '') + '</div>' +
          '<div class="campo"><label for="f-end">Endereço com número</label><input id="f-end" data-k="endereco" type="text" autocomplete="street-address" enterkeyhint="next" value="' + esc(d.endereco || '') + '" placeholder="Rua, número e complemento"></div>');
      }
      if (d.tipo === 'mesa') h.push('<div class="campo"><label for="f-mesa">Número da mesa</label><input id="f-mesa" data-k="mesa" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off" value="' + esc(d.mesa || '') + '"></div>');
      h.push('</div>');
      /* 4. pagamento */
      h.push('<div class="secao-painel"><h3 id="rot-pag">Pagamento</h3><div class="escolha" role="radiogroup" aria-labelledby="rot-pag">' + radios('pag', ['pix', 'cartao', 'dinheiro'], d.pagamento, rotuloPag, 'f-pag-') + '</div>' +
        (d.pagamento === 'dinheiro' ? '<div class="campo"><label for="f-troco">Troco para quanto? <span class="opc">(vazio se não precisar)</span></label><input id="f-troco" data-k="troco" type="text" inputmode="decimal" autocomplete="off" value="' + esc(d.troco || '') + '" placeholder="Ex.: 50"></div>' : '') +
        '</div>');
      /* 5. total */
      h.push('<div class="contas"><div><span>Subtotal</span><span>' + brl(sub) + '</span></div>' +
        (d.tipo === 'entrega' ? '<div><span>Taxa de entrega' + (local(d.bairro) ? ' (' + esc(d.bairro) + ')' : '') + '</span><span>' + (local(d.bairro) ? brl(taxa()) : 'escolha o bairro') + '</span></div>' : '') +
        '<div class="total"><span>Total</span><span id="ped-total">' + brl(sub + taxa()) + '</span></div></div>');
      /* 6. enviar */
      h.push('<ul class="problemas" id="problemas" aria-live="polite"></ul><div class="envios">' +
        (env.indexOf('whatsapp') >= 0 ? '<a class="btn" id="enviar-wa" href="#" target="_blank" rel="noopener">Enviar pelo WhatsApp</a>' : '') +
        (env.indexOf('direto') >= 0 ? '<button class="btn' + (env.indexOf('whatsapp') >= 0 ? ' sec' : '') + '" type="button" id="enviar-direto">Enviar direto para a loja</button>' : '') +
        '</div></div>');
      ped.innerHTML = h.join('');

      $('.fechar', ped).addEventListener('click', function () { fechar(ped); });
      $('[data-voltar]', ped).addEventListener('click', function () { fechar(ped); });
      $$('[data-l]', ped).forEach(function (b) { b.addEventListener('click', function () { var i = +b.getAttribute('data-l'), l = st.linhas[i]; l.qtd = Math.min(30, l.qtd + +b.getAttribute('data-passo')); if (l.qtd < 1) st.linhas.splice(i, 1); depois(); }); });
      $$('[data-rm]', ped).forEach(function (b) { b.addEventListener('click', function () { st.linhas.splice(+b.getAttribute('data-rm'), 1); depois(); }); });
      $$('input[name="tipo"]', ped).forEach(function (r) { r.addEventListener('change', function () { st.dados.tipo = r.value; depois(); }); });
      $$('input[name="pag"]', ped).forEach(function (r) { r.addEventListener('change', function () { st.dados.pagamento = r.value; depois(); }); });
      $$('[data-k]', ped).forEach(function (inp) {
        var k = inp.getAttribute('data-k'), sel = inp.tagName === 'SELECT';
        inp.addEventListener(sel ? 'change' : 'input', function () { st.dados[k] = inp.value; salvar(); if (sel) depois(); else validar(); });
      });
      var bw = $('#enviar-wa', ped), bd = $('#enviar-direto', ped);
      if (bw) bw.addEventListener('click', function (e) { if (problemas().length) { e.preventDefault(); tentou = true; validar(true); } else bw.href = wa(mensagem()); });
      if (bd) bd.addEventListener('click', function () { if (problemas().length) { tentou = true; validar(true); return; } enviarDireto(); });
      validar();
    }
    function depois() {
      mudou();
      var y = ped.scrollTop, a = document.activeElement && document.activeElement.id;
      pintarPedido(); ped.scrollTop = y;
      if (a && document.getElementById(a)) document.getElementById(a).focus({ preventScroll: true });
    }
    function validar(mostrar) {
      var ul = $('#problemas', ped); if (!ul) return;
      var p = problemas(), ver = p.filter(function (x) { return x.trava || tentou; }), trava = p.some(function (x) { return x.trava; });
      ul.innerHTML = ver.map(function (x) { return '<li' + (x.trava ? ' class="trava"' : '') + '>' + esc(x.t) + '</li>'; }).join('');
      $$('#enviar-wa, #enviar-direto', ped).forEach(function (b) { b.setAttribute('aria-disabled', trava ? 'true' : 'false'); });
      var bw = $('#enviar-wa', ped); if (bw) bw.href = p.length ? '#' : wa(mensagem());
      $$('[data-k]', ped).forEach(function (inp) { inp.removeAttribute('aria-invalid'); });
      if (tentou) p.forEach(function (x) { var el = x.campo && document.getElementById(x.campo); if (el && el.hasAttribute('data-k')) el.setAttribute('aria-invalid', 'true'); });
      if (mostrar && p.length) {
        var primeiro = p.filter(function (x) { return x.campo; })[0], el = primeiro && !trava && document.getElementById(primeiro.campo);
        if (el) { el.focus({ preventScroll: true }); el.scrollIntoView({ block: 'center', behavior: reduz ? 'auto' : 'smooth' }); }
        else ul.scrollIntoView({ block: 'center', behavior: reduz ? 'auto' : 'smooth' });
      }
    }
    function enviarDireto() {
      st.numero = (st.numero || 11) + 1;
      var num = String(st.numero).padStart(4, '0'), d = st.dados, total = subtotal() + taxa();
      var resumo = d.tipo === 'entrega' ? 'Entrega em ' + d.endereco + ', ' + d.bairro : d.tipo === 'mesa' ? 'Mesa ' + d.mesa : 'Retirada no balcão';
      ped.innerHTML = '<div class="painel-int recebido">' + topoPainel('Pedido enviado', 'ped-titulo') +
        '<h2 tabindex="-1" id="rec-t">Pedido recebido nº ' + num + '</h2>' +
        '<p class="rec-txt">' + esc(d.nome) + ', a ' + esc(N.nome) + ' já está com o seu pedido de ' + brl(total) + '.</p>' +
        '<p class="rec-txt2">' + esc(resumo) + ' · ' + esc(textoPagamento()) + '</p>' +
        '<p class="demo">Demonstração: nesta prévia o envio direto é simulado e nada foi enviado a nenhuma loja.</p>' +
        '<div class="envios"><button class="btn" type="button" id="voltar">Voltar ao cardápio</button></div></div>';
      st.linhas = []; mudou();
      $('.fechar', ped).addEventListener('click', function () { fechar(ped); });
      $('#voltar', ped).addEventListener('click', function () { fechar(ped); });
      ped.scrollTop = 0; $('#rec-t', ped).focus();
    }

    /* o horário muda sozinho: a página acompanha sem recarregar */
    setInterval(function () {
      pintarTopo();
      var s = status().aberto; if (s === aberta) return;
      aberta = s; raiz.setAttribute('data-loja', aberta ? 'aberta' : 'fechada');
      pintarCtls(); pintarFixa(); if (ped && ped.classList.contains('aberto')) validar();
    }, 30000);

    if (location.hash === '#pedido' && PEDIDO && st.linhas.length) abrirPedido();
  }
})();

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
