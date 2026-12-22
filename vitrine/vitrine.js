// Vitrine Site Pronto: provador, cartões dos modelos e entrada das seções.
// Fica fora do HTML para a política de segurança (CSP) aceitar só scripts deste site.
// Se o site estiver dentro de um iframe de outro domínio, sai dele (contra clickjacking).
(function(){try{if(window.top!==window.self&&window.top.location.hostname!==location.hostname)throw 0}catch(e){window.top.location=window.self.location}})();
(function(){
  document.documentElement.classList.add('js');
  function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
  function foto(cls,src,w,h){var i=el('img',cls);i.src=src;i.alt='';i.loading='lazy';i.width=w;i.height=h;return i}
  var M=window.MODELOS||[],BASE='previas/v0.2/',IMG='vitrine/img/';
  var atual=M[0],ex='',L=document.getElementById('lista'),botoes=[];
  var grupos=[];M.forEach(function(m){if(grupos.indexOf(m.grupo)<0)grupos.push(m.grupo)});
  document.getElementById('qtd').textContent=M.length;

  // lista do provador, por segmento
  grupos.forEach(function(g){
    var h=document.createElement('h3');h.textContent=g;L.appendChild(h);
    M.filter(function(m){return m.grupo===g}).forEach(function(m){
      var b=document.createElement('button');b.type='button';b.textContent=m.nome;
      var s=document.createElement('small');s.textContent=m.estilo.split(',')[0];b.appendChild(s);
      b.onclick=function(){escolhe(m)};b._m=m;botoes.push(b);L.appendChild(b)});
  });

  // cartões de todos os modelos
  var G=document.getElementById('grupos');
  // segmento com um modelo só não ganha linha própria: vão todos juntos em "Outros segmentos"
  var sos=grupos.filter(function(g){return M.filter(function(m){return m.grupo===g}).length===1}),OUTROS='Outros segmentos';
  grupos.filter(function(g){return sos.indexOf(g)<0}).concat(sos.length?[OUTROS]:[]).forEach(function(g){
    var ms=M.filter(function(m){return g===OUTROS?sos.indexOf(m.grupo)>=0:m.grupo===g}),sec=document.createElement('div');sec.className='grupo sobe';
    var h3=document.createElement('h3');h3.className='frase';h3.textContent=g+' ';
    var sm=document.createElement('small');sm.textContent=ms.length+(ms.length===1?' modelo':' modelos');h3.appendChild(sm);
    var c=document.createElement('div');c.className='cards';sec.appendChild(h3);sec.appendChild(c);
    ms.forEach(function(m){
      var a=document.createElement('a');a.className='card';a.href=BASE+m.arq+'.html';
      var tela=el('div','tela');tela.appendChild(foto('d',IMG+m.img+'-d.webp',960,600));tela.appendChild(foto('m',IMG+m.img+'-m.webp',390,844));
      var info=el('div','info');info.appendChild(el('b','',m.nome));info.appendChild(el('span','ver','Provar →'));
      a.appendChild(tela);a.appendChild(info);a.appendChild(el('span','est',g===OUTROS?m.grupo+' · '+m.estilo:m.estilo));
      a.setAttribute('aria-label',m.nome+', '+m.grupo+': ver no provador');
      a.onclick=function(e){if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();escolhe(m);(grande()?document.getElementById('provador'):document.querySelector('.palco-cab')).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})};
      c.appendChild(a)});
    G.appendChild(sec)});

  // provador
  var fpc=document.getElementById('f-pc'),fcel=document.getElementById('f-cel'),ipc=document.getElementById('i-pc'),icel=document.getElementById('i-cel');
  function escala(){[[fpc,1280],[fcel,390]].forEach(function(p){var w=p[0].parentNode.clientWidth;if(w)p[0].style.transform='scale('+w/p[1]+')'})}
  function grande(){return matchMedia('(min-width:901px)').matches}

  // O modelo roda dentro do provador. Sem isto, um link "#servicos" do modelo (ou um scrollIntoView dele)
  // rola também a vitrine em volta, e a tela "pula". Aqui a rolagem fica só dentro do modelo.
  var travaAte=0,travaY=0,travaX=0;
  function trava(ms){ // segura a vitrine parada por um instante
    if(performance.now()>travaAte){travaY=scrollY;travaX=scrollX}
    travaAte=performance.now()+(ms||900);
  }
  addEventListener('scroll',function(){
    if(performance.now()<travaAte&&(scrollY!==travaY||scrollX!==travaX))scrollTo({top:travaY,left:travaX,behavior:'instant'});
  },{passive:true});
  // quem mexe na vitrine de verdade solta a trava
  ['wheel','touchstart','keydown','mousedown'].forEach(function(t){addEventListener(t,function(){travaAte=0},{passive:true})});

  function prepara(f){
    var w,d;
    try{w=f.contentWindow;d=w.document;if(!d||!d.documentElement||d.location.origin!==location.origin)return}catch(e){return}
    // a rolagem dentro do modelo não passa para a vitrine quando chega ao fim
    var st=d.createElement('style');st.textContent='html,body{overscroll-behavior:contain}';(d.head||d.documentElement).appendChild(st);
    // links para seções do próprio modelo: rola só o modelo
    d.addEventListener('click',function(e){
      var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a||e.defaultPrevented)return;
      var id=decodeURIComponent(a.getAttribute('href').slice(1)),t=id?d.getElementById(id):null;
      if(id&&!t)return;
      e.preventDefault();trava();
      var topo=0;
      if(t){var css=w.getComputedStyle(t),html=w.getComputedStyle(d.documentElement);
        topo=t.getBoundingClientRect().top+w.scrollY-(parseFloat(css.scrollMarginTop)||0)-(parseFloat(html.scrollPaddingTop)||0)}
      var suave=!matchMedia('(prefers-reduced-motion: reduce)').matches;
      w.scrollTo({top:Math.max(0,topo),behavior:suave?'smooth':'auto'});
    },true);
    // o que o próprio modelo rola por código (abas, galerias, foco) também não move a vitrine
    var EP=w.Element.prototype,orig=EP.scrollIntoView;
    EP.scrollIntoView=function(){trava();return orig.apply(this,arguments)};
    var HP=w.HTMLElement.prototype,foco=HP.focus;
    HP.focus=function(o){trava();return foco.call(this,Object.assign({preventScroll:false},o||{}))};
    w.addEventListener('hashchange',function(){trava()});
    // WhatsApp, Instagram, mapa: abrem numa aba nova, não dentro do provador
    [].forEach.call(d.querySelectorAll('a[href]'),function(a){
      if(/^https?:/i.test(a.href)&&new URL(a.href).origin!==location.origin){a.target='_blank';a.rel='noopener'}
    });
    if(w.navigation&&w.navigation.addEventListener)w.navigation.addEventListener('navigate',function(e){
      var u;try{u=new URL(e.destination.url)}catch(x){return}
      if(e.hashChange){trava();return}
      if(u.origin!==location.origin&&e.cancelable){e.preventDefault();window.open(u.href,'_blank','noopener')}
    });
  }
  [fpc,fcel].forEach(function(f){f.addEventListener('load',function(){prepara(f)})});
  function mostra(){
    var u=BASE+atual.arq+'.html'+(ex?'?exemplo='+ex:'');
    document.getElementById('p-nome').textContent=atual.nome;
    document.getElementById('p-est').textContent=atual.grupo+' · '+atual.estilo;
    document.getElementById('abrir').href=u;
    // "Quero este": WhatsApp da Site Pronto com o modelo escolhido na mensagem
    document.getElementById('quero').href='https://wa.me/5573999129130?text='+encodeURIComponent('Olá! Vim pela vitrine da Site Pronto e quero um site com o modelo '+atual.nome+' ('+atual.grupo+').');
    // o print aparece na hora; o site de verdade carrega por cima
    ipc.src=IMG+atual.img+'-d.webp';icel.src=IMG+atual.img+'-m.webp';
    [ipc,icel].forEach(function(i){i.style.visibility=ex?'hidden':'visible'});
    if(grande())fpc.src=u;else fpc.removeAttribute('src');
    fcel.src=u;
    botoes.forEach(function(b){b.setAttribute('aria-pressed',b._m===atual)});
  }
  function escolhe(m){atual=m;mostra()}
  document.querySelectorAll('.barra button').forEach(function(b){b.onclick=function(){ex=b.dataset.ex;
    document.querySelectorAll('.barra button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});mostra()}});
  mostra();escala();addEventListener('resize',function(){escala();if(grande()&&!fpc.getAttribute('src'))mostra()});

  // entrada das seções
  var alvos=document.querySelectorAll('.sobe');
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window)){alvos.forEach(function(a){a.classList.add('visto')});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;
    [].forEach.call(e.target.children,function(f,i){f.style.transitionDelay=(i*80)+'ms'});e.target.classList.add('visto');io.unobserve(e.target)})},{rootMargin:'0px 0px -8% 0px'});
  alvos.forEach(function(a){io.observe(a)});
})();
