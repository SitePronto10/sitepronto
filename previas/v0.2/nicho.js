// nicho.js: o que é comum aos modelos clínica, salão, academia, oficina e imobiliária.
// Ordem no fim do <body>: motor.js, comum.js, viva.js, nicho.js, botoes.js e o script da página.
//   data-t="textos.titulo|negocio.nome"  primeiro texto que existir; sem nenhum, fica o do HTML
//   data-resto="pacotes planos area ..."  blocos que o modelo não desenha por conta própria
//   data-faq, data-horas, data-menu="id" (some junto com a seção), .marca (nome na largura toda)
// Para conferir em outro momento: ?hora=14:30&data=2027-01-12
(function () {
  const S = window.SITE, M = window.MOTOR, q = new URLSearchParams(location.search), d = new Date();
  if (q.get('data')) { const [a, m, x] = q.get('data').split('-'); d.setFullYear(+a, +m - 1, +x); }
  if (q.get('hora')) { const [h, m] = q.get('hora').split(':'); d.setHours(+h, +m || 0, 0, 0); }
  const NOMES = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
  const MES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  const $ = (i) => document.getElementById(i);
  const cheio = (v) => Array.isArray(v) ? v.length > 0 : v && typeof v === 'object' ? Object.keys(v).length > 0 : !!v;
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const some = (e) => { if (e) e.hidden = true; };
  /* hora decimal -> "8h30" */
  const hd = (x) => { const h = Math.floor(x + 1e-9), m = Math.round((x - h) * 60); return h + 'h' + (m ? String(m).padStart(2, '0') : ''); };
  const real = (v, zero) => M.semPreco || v == null || v === '' ? '' : typeof v === 'string' ? v : 'R$ ' + v.toLocaleString('pt-BR', v % 1 ? { minimumFractionDigits: 2 } : {});
  const dur = (m) => !m ? '' : m < 60 ? m + ' min' : Math.floor(m / 60) + 'h' + (m % 60 ? String(m % 60).padStart(2, '0') : '');
  const dias = (S.horarios && S.horarios.principal && (S.horarios.principal.dias || S.horarios.principal)) || {};
  const itens = (S.catalogo || []).flatMap((c) => (c.itens || []).map((i) => ({ ...i, categoria: c.categoria })));
  const no = (n) => (/s[áa]bado|domingo/.test(n) ? 'no ' : 'na ') + n;
  const zapIc = { mais: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>' };

  /* textos com reserva */
  document.querySelectorAll('[data-t]').forEach((e) => {
    for (const p of e.dataset.t.split('|')) { const v = M.get(p.trim()); if (typeof v === 'string' && v) { e.textContent = v; return; } }
    if (!e.textContent.trim()) some(e);
  });

  /* título da primeira tela: linhas prontas em textos.titulo ou o nome do negócio, no máximo em 2 linhas */
  function titulo(h) {
    const T = S.textos || {}, linhas = Array.isArray(T.titulo) ? T.titulo : null;
    h.textContent = '';
    (linhas || [T.titulo || S.negocio.nome]).forEach((l) => { const s = el('span'); s.append(el('i', '', l)); h.append(s, ' '); });
    if (linhas) return;
    h.classList.add('livre');
    const cabe = () => { h.style.fontSize = ''; let f = parseFloat(getComputedStyle(h).fontSize); for (let k = 0; k < 30; k++) { const lh = parseFloat(getComputedStyle(h).lineHeight) || f; if (h.scrollWidth <= h.clientWidth + 1 && h.firstChild.getBoundingClientRect().height <= lh * 2.35) break; f *= .93; h.style.fontSize = f + 'px'; } };
    cabe(); document.fonts.ready.then(cabe); addEventListener('resize', cabe);
  }

  /* entrada das seções: título, itens e fotos chegam quando aparecem na tela. Usa translate/scale soltos, para não brigar com o transform de cada página */
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) addEventListener('DOMContentLoaded', () => {
    const curva = 'cubic-bezier(.22,1,.36,1)', par = new Map();
    const io = new IntersectionObserver((l) => { let i = 0; l.forEach((e) => { if (!e.isIntersecting) return; io.unobserve(e.target); const a = par.get(e.target); a.effect.updateTiming({ delay: Math.min(i++, 7) * 65 }); a.play(); }); }, { rootMargin: '0px 0px -7% 0px' });
    document.querySelectorAll('main h2:not(.oculto), main section li, main .rua, main .faq details, main .horas-lista > div, main .disco, main .todos button, main .ft > img, main figure > img, main .largo > img, .rodape-site .marca').forEach((e) => {
      if (e.closest('[data-sobe],[data-viva],dialog') || e.getBoundingClientRect().top < innerHeight || !e.getClientRects().length) return;
      const f = e.tagName === 'IMG', a = e.animate(f ? [{ scale: 1.12, opacity: .2 }, { scale: 1, opacity: 1 }] : [{ translate: '0 34px', opacity: 0 }, { translate: '0 0', opacity: 1 }], { duration: f ? 1300 : 850, easing: curva, fill: 'backwards' });
      a.pause(); par.set(e, a); io.observe(e);
    });
  });

  /* nome na largura toda do rodapé */
  document.querySelectorAll('.marca').forEach((m) => {
    if (getComputedStyle(m).textTransform !== 'uppercase' && /[gjpqyç]/.test(m.textContent)) m.classList.add('desce');
    const f = () => { m.style.fontSize = '100px'; const l = m.parentElement.clientWidth - parseFloat(getComputedStyle(m.parentElement).paddingLeft) * 2; m.style.fontSize = Math.min(l / m.getBoundingClientRect().width * 100, innerHeight * .62) + 'px'; };
    f(); document.fonts.ready.then(f); addEventListener('resize', f);
  });

  /* perguntas */
  document.querySelectorAll('[data-faq]').forEach((b) => {
    (S.faq || []).forEach((p, i) => { const x = el('details'); x.name = 'faq'; if (!i) x.open = true; const s = el('summary', '', p.pergunta); s.insertAdjacentHTML('beforeend', zapIc.mais); x.append(s, el('p', '', p.resposta)); b.append(x); });
    if (!cheio(S.faq)) some(b.closest('section'));
  });

  /* horários */
  document.querySelectorAll('[data-horas]').forEach((b) => {
    const dl = el('dl', 'horas-lista'), H = S.horarios || {};
    const poe = (h) => M.linhasHorario(h.dias || h).forEach((l) => { const k = l.lastIndexOf(', '), v = el('div'); v.append(el('dt', '', l.slice(0, k)), el('dd', '', l.slice(k + 2))); dl.append(v); });
    if (H.principal) { poe(H.principal); if (H.principal.obs) dl.append(el('p', '', H.principal.obs)); }
    if (H.secundario && H.secundario.dias) { dl.append(el('p', 't', H.secundario.rotulo || '')); poe(H.secundario); if (H.secundario.obs) dl.append(el('p', '', H.secundario.obs)); }
    b.append(dl);
  });

  /* blocos que o modelo não desenha */
  document.querySelectorAll('[data-resto]').forEach((b) => {
    const lista = (tit, arr, obs, id) => {
      if (!arr.length) return;
      const s = el('div', 'bl-lista'), u = el('ul'), dir = el('div'); if (id) s.id = id;
      arr.forEach((x) => { const li = el('li'); li.append(el(x.u ? 'a' : 'b', '', x.n)); if (x.u) { const a = li.firstChild; a.href = x.u; a.target = '_blank'; a.rel = 'noopener'; a.style.fontWeight = 600; } if (x.v) li.append(el('span', 'v num', x.v)); if (x.d) li.append(el('p', '', x.d)); u.append(li); });
      dir.append(u); if (obs) dir.append(el('p', 'obs', obs)); s.append(el('h2', 'tit', tit), dir); b.append(s);
    };
    const R = M.rotulo;
    b.dataset.resto.split(' ').forEach((k) => {
      const v = S[k]; if (!cheio(v)) return;
      if (k === 'pacotes') lista(v.titulo || R('pacotes', 'Pacotes'), (v.itens || []).map((i) => ({ n: i.nome, v: real(i.preco), d: i.desc })), '', k);
      if (k === 'planos' && !M.semPreco) lista(v.titulo || R('planos', 'Planos'), (v.itens || []).map((i) => ({ n: i.nome, v: real(i.preco), d: i.desc })), v.texto, k);
      if (k === 'area') lista(v.titulo || R('area', 'Onde atende'), (v.locais || []).map((i) => ({ n: i.nome, v: real(i.taxa), d: i.tempo })), v.obs, k);
      if (k === 'historia') lista(R('historia', 'A história'), v.map((i) => ({ n: [i.ano, i.titulo].filter(Boolean).join(', '), d: i.texto })), '', k);
      if (k === 'artigos') lista(R('artigos', 'Para ler'), v.map((i) => ({ n: i.titulo, d: i.resumo })), '', k);
      if (k === 'links') lista(R('links', 'Outros canais'), v.filter((i) => i.url).map((i) => ({ n: i.rotulo || i.url, u: i.url })), '', k);
    });
    if (!b.children.length) some(b.closest('section') || b);
  });

  /* a parte interativa genérica só aparece quando a do modelo não serve */
  const sv = document.querySelector('[data-viva-secao]');
  if (sv && window.VIVA && window.VIVA.nativo) some(sv);
  const nativo = !!(window.VIVA && window.VIVA.nativo);
  document.body.classList.toggle('viva-propria', nativo);

  /* desenho do ofício (anilha, chave, porta...) só quando o bloco pede */
  if (!(S.extra && S.extra.desenho)) document.querySelectorAll('[data-ic]').forEach((e) => { if (/anilha|chave|porta/.test(e.dataset.ic)) e.dataset.ic = 'zap'; });

  /* link do menu some junto com a seção */
  function menu() { document.querySelectorAll('[data-menu]').forEach((a) => { const s = $(a.dataset.menu); if (!s || s.hidden || s.closest('[hidden]')) some(a); }); }
  addEventListener('DOMContentLoaded', menu);

  document.querySelectorAll('[data-mail]').forEach((a) => { const m = S.negocio.email; if (m) { a.href = 'mailto:' + m; a.textContent = m; } else some(a); });
  document.querySelectorAll('[data-mapa]').forEach((a) => { const m = S.negocio.linkMapa; if (m && m !== '#') { a.href = m; a.target = '_blank'; a.rel = 'noopener'; } else a.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent([S.negocio.endereco, S.negocio.bairro, S.negocio.cidade, S.negocio.uf].filter(Boolean).join(', ')); a.target = '_blank'; a.rel = 'noopener'; });

  window.N = { S, M, X: S.extra || {}, T: S.textos || {}, F: S.fotos || {}, $, el, some, cheio, hd, real, dur, dias, itens, no, NOMES, MES, titulo, nativo, data: d, dia: d.getDay(), h: d.getHours() + d.getMinutes() / 60, status: () => window.statusAberto(dias, d).texto, local: [S.negocio.endereco, S.negocio.bairro].filter(Boolean).join(', ').replace(new RegExp('(, ' + (S.negocio.bairro || '~') + ')\\1$'), '$1'), foto: (k, alt) => (S.fotos && S.fotos[k]) || (S.fotos && S.fotos[alt]) || null };
})();
