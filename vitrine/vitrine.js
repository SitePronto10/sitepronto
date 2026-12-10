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
  grupos.forEach(function(g){
    var ms=M.filter(function(m){return m.grupo===g}),sec=document.createElement('div');sec.className='grupo sobe';
    var h3=document.createElement('h3');h3.className='frase';h3.textContent=g+' ';
    var sm=document.createElement('small');sm.textContent=ms.length+' modelos';h3.appendChild(sm);
    var c=document.createElement('div');c.className='cards';sec.appendChild(h3);sec.appendChild(c);
    ms.forEach(function(m){
      var a=document.createElement('a');a.className='card';a.href=BASE+m.arq+'.html';
      var tela=el('div','tela');tela.appendChild(foto('d',IMG+m.img+'-d.webp',960,600));tela.appendChild(foto('m',IMG+m.img+'-m.webp',390,844));
      var info=el('div','info');info.appendChild(el('b','',m.nome));info.appendChild(el('span','ver','Provar →'));
      a.appendChild(tela);a.appendChild(info);a.appendChild(el('span','est',m.estilo));
      a.setAttribute('aria-label',m.nome+', '+m.grupo+': ver no provador');
      a.onclick=function(e){if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();escolhe(m);document.getElementById('provador').scrollIntoView()};
      c.appendChild(a)});
    G.appendChild(sec)});

  // provador
  var fpc=document.getElementById('f-pc'),fcel=document.getElementById('f-cel'),ipc=document.getElementById('i-pc'),icel=document.getElementById('i-cel');
  function escala(){[[fpc,1280],[fcel,390]].forEach(function(p){var w=p[0].parentNode.clientWidth;if(w)p[0].style.transform='scale('+w/p[1]+')'})}
  function grande(){return matchMedia('(min-width:901px)').matches}
  function mostra(){
    var u=BASE+atual.arq+'.html'+(ex?'?exemplo='+ex:'');
    document.getElementById('p-nome').textContent=atual.nome;
    document.getElementById('p-est').textContent=atual.grupo+' · '+atual.estilo;
    document.getElementById('abrir').href=u;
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
