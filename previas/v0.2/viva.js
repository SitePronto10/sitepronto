// viva.js: partes interativas genéricas, usadas por qualquer modelo.
// Ordem no fim do <body>: motor.js, comum.js, viva.js, script da página.
// No bloco:  viva: { tipo: "montar" | "agendar" | "checklist" | "nenhum", titulo, texto }
// No HTML do modelo:
//   [data-viva-secao]           a seção inteira da parte interativa (some com tipo "nenhum")
//   [data-viva-nativo="montar"] a parte interativa própria do modelo e o tipo que ela atende
//   [data-viva]                 onde a versão genérica é desenhada quando o tipo pedido não é o nativo
// Cores: o modelo pode definir --viva-acento e --viva-sobre-acento no CSS.
(function () {
  var S = window.SITE, M = window.MOTOR;
  if (!S || !M) return;
  var nativo = document.querySelector('[data-viva-nativo]');
  var tipoNativo = nativo ? nativo.getAttribute('data-viva-nativo') : null;
  var tipo = (S.viva && S.viva.tipo) || tipoNativo || 'nenhum';
  var alvo = document.querySelector('[data-viva]');
  var secao = document.querySelector('[data-viva-secao]');
  window.VIVA = { tipo: tipo, nativo: tipo === tipoNativo };

  if (tipo === 'nenhum') { if (secao) secao.hidden = true; if (nativo) nativo.hidden = true; if (alvo) alvo.hidden = true; return; }
  if (tipo === tipoNativo) { if (alvo) alvo.hidden = true; return; }
  if (nativo) nativo.hidden = true;
  if (!alvo) return;

  var R = function (k, p) { return M.rotulo(k, p); };
  var css = document.createElement('style');
  css.textContent =
    '.viva{display:grid;gap:28px;color:inherit;font:inherit;max-width:880px}' +
    '.viva h3{font:inherit;font-weight:600;font-size:1.25em;letter-spacing:-.01em;margin:0 0 6px}' +
    '.viva p{margin:0}' +
    '.viva fieldset{border:0;padding:0;margin:0;min-width:0}' +
    '.viva legend{font-weight:600;margin-bottom:10px;padding:0}' +
    '.viva .chips{display:flex;flex-wrap:wrap;gap:8px}' +
    '.viva .chip{position:relative;display:inline-flex;align-items:center;gap:10px;min-height:48px;padding:8px 16px;cursor:pointer;background:color-mix(in srgb,currentColor 8%,transparent);border-radius:var(--viva-raio,4px);transition:background-color .15s ease-out}' +
    '.viva .chip:hover{background:color-mix(in srgb,currentColor 14%,transparent)}' +
    '.viva .chip input{position:absolute;opacity:0;width:1px;height:1px}' +
    '.viva .chip:has(input:checked){background:var(--viva-acento,currentColor);color:var(--viva-sobre-acento,#fff)}' +
    '.viva .chip:has(input:focus-visible){outline:3px solid currentColor;outline-offset:3px}' +
    '.viva .chip small{font-size:.9em;opacity:.85;font-variant-numeric:tabular-nums}' +
    '.viva .conta{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px 32px;padding:24px;background:color-mix(in srgb,currentColor 8%,transparent);border-radius:var(--viva-raio,4px)}' +
    '.viva .conta strong{font-size:1.5em;font-variant-numeric:tabular-nums}' +
    '.viva .resumo{flex-basis:100%}' +
    '.viva .vazio{opacity:.85}' +
    '.viva-btn{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:0 24px;background:var(--viva-acento,currentColor);color:var(--viva-sobre-acento,#fff);text-decoration:none;font-weight:600;border-radius:var(--viva-raio,4px)}' +
    '.viva-btn:hover{opacity:.9}';
  document.head.appendChild(css);

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function dur(m) { if (!m) return ''; var h = Math.floor(m / 60), r = m % 60; return h ? h + ' h' + (r ? ' ' + r + ' min' : '') : r + ' min'; }
  function itens() { var l = []; (S.catalogo || []).forEach(function (c) { (c.itens || []).forEach(function (i) { l.push(i); }); }); return l; }
  function chip(nome, valor, tipoInput, rotulo, extra, marcado) {
    var l = el('label', 'chip'), i = el('input'); i.type = tipoInput; i.name = nome; i.value = valor; if (marcado) i.checked = true;
    l.appendChild(i); l.appendChild(el('span', null, rotulo)); if (extra) l.appendChild(el('small', null, extra)); return l;
  }
  function grupo(legenda) { var f = el('fieldset'); f.appendChild(el('legend', null, legenda)); var c = el('div', 'chips'); f.appendChild(c); return { f: f, c: c }; }
  function extraItem(i) { var p = []; if (!M.semPreco && i.preco != null) p.push(M.brl(i.preco, true)); if (i.duracao) p.push(dur(i.duracao)); return p.join(' · '); }

  var box = el('div', 'viva');
  var cab = el('div');
  cab.appendChild(el('h3', null, (S.viva && S.viva.titulo) || R('vivaTitulo_' + tipo, { montar: 'Monte o seu pedido', agendar: 'Agende o seu horário', checklist: 'O que levar' }[tipo])));
  if (S.viva && S.viva.texto) cab.appendChild(el('p', null, S.viva.texto));
  box.appendChild(cab);
  var form = el('form'); form.onsubmit = function () { return false; }; form.style.display = 'grid'; form.style.gap = '24px';
  box.appendChild(form);
  var conta = el('div', 'conta'), total = el('strong'), btn = el('a', 'viva-btn', R('vivaBotao', 'Enviar no WhatsApp')), resumo = el('p', 'resumo');
  btn.target = '_blank'; btn.rel = 'noopener';
  conta.appendChild(total); conta.appendChild(btn); conta.appendChild(resumo);
  box.appendChild(conta);
  alvo.innerHTML = ''; alvo.appendChild(box);

  var abertura = (S.wa && (S.wa[tipo] || S.wa.principal || S.wa.pedido)) || 'Olá';

  if (tipo === 'montar') {
    var grupos = S.montar && S.montar.length ? S.montar : (S.catalogo || []).map(function (c) {
      return { grupo: c.categoria, tipo: 'varios', base: true, opcoes: (c.itens || []).map(function (i) { return { nome: i.nome, preco: i.preco || 0, duracao: i.duracao }; }) };
    });
    grupos.forEach(function (g, gi) {
      var G = grupo(g.grupo);
      g.opcoes.forEach(function (o, oi) {
        var x = g.base ? M.brl(o.preco, true) : (o.preco ? '+' + M.brl(o.preco, true) : '');
        if (M.semPreco) x = '';
        if (o.duracao) x = (x ? x + ' · ' : '') + dur(o.duracao);
        G.c.appendChild(chip('g' + gi, oi, g.tipo === 'um' ? 'radio' : 'checkbox', o.nome, x, o.padrao || (g.tipo === 'um' && oi === 0 && !g.opcoes.some(function (y) { return y.padrao; }))));
      });
      form.appendChild(G.f);
    });
    var calc = function () {
      var t = 0, d = 0, partes = [];
      grupos.forEach(function (g, gi) {
        [].forEach.call(form.querySelectorAll('input[name="g' + gi + '"]:checked'), function (i) { var o = g.opcoes[+i.value]; t += o.preco || 0; d += o.duracao || 0; partes.push(o.valor || o.nome); });
      });
      var linha = partes.join(', ');
      total.textContent = partes.length ? [M.semPreco ? '' : M.brl(t), dur(d)].filter(Boolean).join(' · ') || R('vivaPronto', 'Pronto') : R('vivaVazio', 'Escolha os itens');
      resumo.textContent = linha;
      btn.href = M.wa(abertura + (linha ? ':\n' + linha + (!M.semPreco && t ? '\nTotal: ' + M.brl(t) : '') + (d ? '\nTempo: ' + dur(d) : '') : ''));
    };
    form.addEventListener('change', calc); calc();
  }

  if (tipo === 'agendar') {
    var lista = itens(), equipe = (S.equipe || []).filter(function (p) { return p && p.nome; });
    var dias = (S.horarios && S.horarios.principal && (S.horarios.principal.dias || S.horarios.principal)) || {};
    var NOMES = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
    var Gs = grupo(R('agendarServico', 'O que você quer')), Gq = grupo(R('agendarCom', 'Com quem')), Gd = grupo(R('agendarDia', 'Dia')), Gh = grupo(R('agendarHora', 'Horário'));
    lista.forEach(function (i, k) { Gs.c.appendChild(chip('s', k, 'radio', i.nome, extraItem(i), k === 0)); });
    if (lista.length) form.appendChild(Gs.f);
    if (equipe.length > 1) {
      Gq.c.appendChild(chip('q', -1, 'radio', R('qualquer', 'Quem estiver livre'), '', true));
      equipe.forEach(function (p, k) { Gq.c.appendChild(chip('q', k, 'radio', p.nome, p.papel || '', false)); });
      form.appendChild(Gq.f);
    }
    form.appendChild(Gd.f); form.appendChild(Gh.f);
    var hoje = new Date();
    var desenharDias = function () {
      var q = +(form.querySelector('input[name="q"]:checked') || { value: -1 }).value, pessoa = equipe[q];
      var marcado = (form.querySelector('input[name="d"]:checked') || {}).value;
      Gd.c.innerHTML = ''; var n = 0;
      for (var k = 0; k < 21 && n < 7; k++) {
        var dt = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() + k), dw = dt.getDay();
        if (!(dias[dw] && dias[dw].length)) continue;
        if (pessoa && pessoa.dias && pessoa.dias.indexOf(dw) < 0) continue;
        var rot = k === 0 ? 'Hoje' : k === 1 ? 'Amanhã' : NOMES[dw] + ' ' + dt.getDate() + '/' + (dt.getMonth() + 1);
        Gd.c.appendChild(chip('d', dt.toISOString().slice(0, 10), 'radio', rot, '', marcado ? marcado === dt.toISOString().slice(0, 10) : n === 0));
        n++;
      }
      if (!Gd.c.querySelector(':checked') && Gd.c.querySelector('input')) Gd.c.querySelector('input').checked = true;
      desenharHoras();
    };
    var desenharHoras = function () {
      Gh.c.innerHTML = '';
      var d = (form.querySelector('input[name="d"]:checked') || {}).value; if (!d) return;
      var dt = new Date(d + 'T12:00:00'), dw = dt.getDay(), it = lista[+(form.querySelector('input[name="s"]:checked') || { value: 0 }).value] || {};
      var passo = 0.5, dura = (it.duracao || 30) / 60, agora = new Date(), eHoje = dt.toDateString() === agora.toDateString();
      var h0 = agora.getHours() + agora.getMinutes() / 60;
      (dias[dw] || []).forEach(function (f) {
        for (var h = f[0]; h + dura <= f[1] + 1e-9; h += passo) {
          if (eHoje && h <= h0 + 0.5) continue;
          var hh = Math.floor(h), mm = Math.round((h - hh) * 60), txt = hh + 'h' + (mm ? String(mm).padStart(2, '0') : '');
          Gh.c.appendChild(chip('h', txt, 'radio', txt, '', false));
        }
      });
      if (!Gh.c.children.length) Gh.c.appendChild(el('p', 'vazio', R('semHorario', 'Sem horário neste dia. Escolha outro.')));
      else Gh.c.querySelector('input').checked = true;
    };
    var calcA = function () {
      var it = lista[+(form.querySelector('input[name="s"]:checked') || { value: 0 }).value];
      var q = +(form.querySelector('input[name="q"]:checked') || { value: -1 }).value;
      var dEl = form.querySelector('input[name="d"]:checked'), hEl = form.querySelector('input[name="h"]:checked');
      var dRot = dEl ? dEl.parentNode.querySelector('span').textContent : '';
      var partes = [it && it.nome, equipe[q] && ('com ' + (equipe[q].artigo || 'o') + ' ' + equipe[q].nome), dRot && dRot.toLowerCase(), hEl && ('às ' + hEl.value)].filter(Boolean);
      total.textContent = it ? [extraItem(it)].filter(Boolean).join('') || it.nome : R('vivaVazio', 'Escolha um horário');
      resumo.textContent = partes.join(', ');
      btn.href = M.wa(abertura + (partes.length ? ': ' + partes.join(', ') : ''));
    };
    form.addEventListener('change', function (e) {
      if (e.target.name === 'q') desenharDias(); else if (e.target.name === 'd' || e.target.name === 's') desenharHoras();
      calcA();
    });
    desenharDias(); calcA();
  }

  if (tipo === 'checklist') {
    var comDocs = itens().filter(function (i) { return i.docs && i.docs.length; });
    if (!comDocs.length) { if (secao) secao.hidden = true; else alvo.hidden = true; return; }
    var Ga = grupo(R('checklistItem', 'Qual é o assunto'));
    comDocs.forEach(function (i, k) { Ga.c.appendChild(chip('a', k, 'radio', i.nome, '', k === 0)); });
    form.appendChild(Ga.f);
    var Gc = grupo(R('checklistDocs', 'Marque o que você já tem')); form.appendChild(Gc.f);
    var desenharDocs = function () {
      var it = comDocs[+form.querySelector('input[name="a"]:checked').value]; Gc.c.innerHTML = '';
      it.docs.forEach(function (d, k) { Gc.c.appendChild(chip('c', k, 'checkbox', d, '', false)); });
    };
    var calcC = function () {
      var it = comDocs[+form.querySelector('input[name="a"]:checked').value];
      var tem = [], falta = [];
      [].forEach.call(Gc.c.querySelectorAll('input'), function (i) { (i.checked ? tem : falta).push(it.docs[+i.value]); });
      total.textContent = tem.length + ' ' + R('checklistDe', 'de') + ' ' + it.docs.length + ' ' + R('checklistProntos', 'prontos');
      resumo.textContent = falta.length ? R('checklistFalta', 'Ainda falta') + ': ' + falta.join(', ') : R('checklistTudo', 'Tudo separado.');
      btn.href = M.wa(abertura + ' (' + it.nome + ').' + (tem.length ? '\n' + R('checklistTenho', 'Já tenho') + ': ' + tem.join(', ') : '') + (falta.length ? '\n' + R('checklistFaltaMsg', 'Ainda não tenho') + ': ' + falta.join(', ') : ''));
    };
    form.addEventListener('change', function (e) { if (e.target.name === 'a') desenharDocs(); calcC(); });
    desenharDocs(); calcC();
  }
})();
