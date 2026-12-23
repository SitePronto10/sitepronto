// Vitrine Site Pronto: trilho de modelos que passa para o lado, site em tela cheia, lista de todos e demonstrações.
// Fica fora do HTML para a política de segurança (CSP) aceitar só scripts deste site.
// Se o site estiver dentro de um iframe de outro domínio, sai dele (contra clickjacking).
(function(){try{if(window.top!==window.self&&window.top.location.hostname!==location.hostname)throw 0}catch(e){window.top.location=window.self.location}})();
(function(){
  document.documentElement.classList.add('js');
  var M=window.MODELOS||[],BASE='previas/v0.2/',IMG='vitrine/img/',V='?v=2';
  var CALMO=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(id){return document.getElementById(id)}
  function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
  function limita(x,a,b){return Math.max(a,Math.min(b,x))}
  function grande(){return matchMedia('(min-width:901px)').matches}
  var palco=document.querySelector('.palco'),trilho=$('trilho'),ramos=$('ramos'),nome=$('nome'),barras=$('barras');
  var atual=-1,slides=[],abas={},grupos=[];
  M.forEach(function(m){if(grupos.indexOf(m.grupo)<0)grupos.push(m.grupo)});
  function doGrupo(g){return M.filter(function(m){return m.grupo===g})}

  // ---------- montagem ----------
  grupos.forEach(function(g){
    var b=el('button','',g);b.type='button';
    b.onclick=function(){mexeu=true;ir(M.indexOf(doGrupo(g)[0]))};
    abas[g]=b;ramos.appendChild(b)});
  M.forEach(function(m,i){
    var a=el('a','slide');a.href=BASE+m.arq+'.html';a.draggable=false;
    a.setAttribute('aria-label','Abrir o modelo '+m.nome+', '+m.grupo);
    var pc=el('span','pc'),cel=el('span','cel'),ip=el('img'),ic=el('img');
    ip.alt=ic.alt='';ip.draggable=ic.draggable=false;pc.appendChild(ip);cel.appendChild(ic);a.appendChild(pc);a.appendChild(cel);
    a.onclick=function(e){
      if(arrastou){e.preventDefault();return}
      if(e.ctrlKey||e.metaKey||e.shiftKey)return;
      e.preventDefault();if(i===atual)abre(m);else ir(i)};
    a.onfocus=function(){if(a.matches(':focus-visible')&&i!==atual)ir(i)};
    trilho.appendChild(a);
    slides.push({a:a,pc:pc,cel:cel,ip:ip,ic:ic,rgb:rgb(m.cor)})});
  // só baixa as imagens perto da que está na tela
  function carrega(c){for(var i=Math.max(0,c-2);i<=Math.min(M.length-1,c+2);i++){
    if(!slides[i].ic.src)slides[i].ic.src=IMG+M[i].img+'-m.webp'+V;
    if(grande()&&!slides[i].ip.src)slides[i].ip.src=IMG+M[i].img+'-d.webp'+V}}

  // ---------- cor do palco ----------
  function rgb(h){return [1,3,5].map(function(i){return parseInt(h.substr(i,2),16)})}
  function lum(c){var l=c.map(function(v){v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*l[0]+.7152*l[1]+.0722*l[2]}
  function pinta(p){
    var a=limita(Math.floor(p),0,M.length-1),b=Math.min(a+1,M.length-1),t=limita(p-a,0,1),A=slides[a].rgb,B=slides[b].rgb;
    var c=A.map(function(v,i){return Math.round(v+(B[i]-v)*t)});
    palco.style.setProperty('--cor','rgb('+c.join(',')+')');
    palco.style.setProperty('--letra',lum(c)>.19?'#141414':'#ffffff')}

  // ---------- passada ----------
  var passo=1,quadro=0,mexeu=false;
  function mede(){passo=slides[0].a.getBoundingClientRect().width||1}
  function pos(){return trilho.scrollLeft/passo}
  function desenha(){
    quadro=0;var p=pos();pinta(p);
    if(!CALMO)slides.forEach(function(s,i){
      var d=i-p;if(Math.abs(d)>2.2)return;
      var k=Math.min(Math.abs(d),1),g=grande();
      s.pc.style.transform='translateX('+(d*-26)+'px) rotateY('+(limita(d,-1,1)*-16)+'deg) scale('+(1-k*.12)+')';
      s.cel.style.transform='translateX('+(d*(g?34:0))+'px) rotateY('+(limita(d,-1,1)*(g?-16:-24))+'deg) scale('+(1-k*(g?.06:.13))+')'});
    var i=limita(Math.round(p),0,M.length-1);if(i!==atual)troca(i)}
  function pede(){if(!quadro)quadro=requestAnimationFrame(desenha)}
  function troca(i){
    var antes=atual,m=M[i],g=doGrupo(m.grupo),n=g.indexOf(m);atual=i;carrega(i);
    nome.style.setProperty('--dir',i<antes?-1:1);
    nome.replaceChildren(el('b','frase',m.nome),el('span','',m.estilo));
    if(antes>=0){nome.classList.remove('troca');void nome.offsetWidth;nome.classList.add('troca')}
    $('conta').textContent=g.length>1?(n+1)+' de '+g.length:'1 modelo';
    if(barras.children.length!==g.length)barras.replaceChildren.apply(barras,g.map(function(){return el('i')}));
    [].forEach.call(barras.children,function(b,x){b.classList.toggle('on',x<=n)});
    $('volta').disabled=i===0;$('vai').disabled=i===M.length-1;
    $('abrir').href=BASE+m.arq+'.html';$('quero').href=$('v-quero').href=zap(m);
    slides.forEach(function(s,x){s.a.tabIndex=x===i?0:-1});
    grupos.forEach(function(x){abas[x].setAttribute('aria-pressed',x===m.grupo)});
    var t=abas[m.grupo];ramos.scrollTo({left:t.offsetLeft-ramos.offsetLeft-(ramos.clientWidth-t.offsetWidth)/2,behavior:CALMO||antes<0?'auto':'smooth'})}
  // "Quero este": WhatsApp da Site Pronto com o modelo escolhido na mensagem
  function zap(m){return 'https://wa.me/5573999129130?text='+encodeURIComponent('Olá! Vim pela vitrine da Site Pronto e quero um site com o modelo '+m.nome+' ('+m.grupo+').')}
  function ir(i){
    i=limita(i,0,M.length-1);carrega(i);
    if(CALMO){trilho.scrollTo({left:i*passo,behavior:'instant'});return}
    if(Math.abs(i-pos())<=2.1){trilho.scrollTo({left:i*passo,behavior:'smooth'});return}
    trilho.classList.add('some'); // longe: apaga, pula e acende, sem correr por todos
    setTimeout(function(){trilho.scrollTo({left:i*passo,behavior:'instant'});desenha();trilho.classList.remove('some')},170)}
  trilho.addEventListener('scroll',pede,{passive:true});
  ['touchstart','wheel','pointerdown'].forEach(function(t){trilho.addEventListener(t,function(){mexeu=true},{passive:true})});
  $('volta').onclick=function(){mexeu=true;ir(atual-1)};
  $('vai').onclick=function(){mexeu=true;ir(atual+1)};
  palco.addEventListener('keydown',function(e){
    if(e.key==='ArrowRight'){e.preventDefault();ir(atual+1)}else if(e.key==='ArrowLeft'){e.preventDefault();ir(atual-1)}});
  addEventListener('resize',function(){var i=Math.max(atual,0);mede();trilho.scrollTo({left:i*passo,behavior:'instant'});carrega(i);pede()});

  // arrastar com o mouse (o toque já é nativo)
  var pega=null,arrastou=false;
  trilho.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'||e.button)return;arrastou=false;pega={x:e.clientX,s:trilho.scrollLeft,i:atual}});
  addEventListener('pointermove',function(e){if(!pega)return;var d=e.clientX-pega.x;
    if(!arrastou&&Math.abs(d)>6){arrastou=true;trilho.classList.add('pega')}
    if(arrastou)trilho.scrollLeft=pega.s-d});
  function solta(e){if(!pega)return;var d=e.clientX-pega.x,i=pega.i;pega=null;if(!arrastou)return;
    ir(Math.abs(d)>60?Math.max(0,Math.round(i-d/passo+(d<0?.35:-.35))):i);
    setTimeout(function(){trilho.classList.remove('pega');arrastou=false},CALMO?0:480)}
  addEventListener('pointerup',solta);addEventListener('pointercancel',solta);

  mede();carrega(0);desenha();
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){mede();pede()});
  // no celular, o trilho dá um empurrãozinho para mostrar que passa para o lado
  if(!CALMO)setTimeout(function(){
    if(mexeu||grande()||scrollY>200||!trilho.animate)return;
    trilho.animate([{transform:'none'},{transform:'translateX(-46px)'},{transform:'none'}],{duration:950,easing:'cubic-bezier(.45,0,.2,1)'})},1300);

  // ---------- janelas (site em tela cheia e lista de todos) ----------
  // O botão voltar do celular fecha a janela em vez de sair da página.
  var visor=$('visor'),todos=$('todos'),area=$('v-area'),com=$('v-com'),noVisor=null,guardaY=0,depois=null;
  function mostra(d){guardaY=scrollY;d.showModal();document.documentElement.classList.add('preso');history.pushState({janela:1},'')}
  function fecha(){history.back()}
  addEventListener('popstate',function(){
    [visor,todos].forEach(function(d){if(d.open)d.close()});
    document.documentElement.classList.remove('preso');
    area.replaceChildren();area.className='v-area';
    scrollTo({top:guardaY,behavior:'instant'});
    if(depois){var f=depois;depois=null;f()}});
  [visor,todos].forEach(function(d){
    d.addEventListener('cancel',function(e){e.preventDefault();fecha()});
    d.querySelector('.fechar').onclick=fecha});

  var modo='pc';
  function abre(m){
    noVisor=m;com.value='';$('v-nome').textContent=m.nome;
    var r=(grande()?slides[atual].pc:slides[atual].cel).getBoundingClientRect();
    mostra(visor);
    if(!CALMO&&visor.animate)visor.animate([
      {clipPath:'inset('+Math.max(0,r.top)+'px '+Math.max(0,innerWidth-r.right)+'px '+Math.max(0,innerHeight-r.bottom)+'px '+Math.max(0,r.left)+'px round 24px)'},
      {clipPath:'inset(0px 0px 0px 0px round 0px)'}],{duration:420,easing:'cubic-bezier(.3,.8,.2,1)'});
    carregaSite()}
  function carregaSite(){
    var f=document.createElement('iframe');f.title='Modelo '+noVisor.nome;
    f.src=BASE+noVisor.arq+'.html'+(com.value?'?exemplo='+com.value:'');
    area.className='v-area'+(grande()&&modo==='cel'?' cel-modo':'');area.replaceChildren(f);
    // enquanto o site carrega, fica a imagem dele (só no exemplo original: com outro negócio o conteúdo é diferente)
    if(!com.value){var capa=el('img','capa');capa.alt='';capa.src=IMG+noVisor.img+(grande()&&modo==='pc'?'-d':'-m')+'.webp'+V;area.appendChild(capa)}
    area.appendChild(el('p','abrindo','Abrindo o site…'));
    void area.offsetWidth;area.classList.add('vai');
    // aparece quando o texto e as fotos do topo estão prontos; as fotos têm no máximo 2,5 s
    var pronto=false,desde=0;function liga(){if(pronto||!f.isConnected)return;pronto=true;clearInterval(olho);area.classList.add('ok');prepara(f)}
    var olho=setInterval(function(){
      if(!f.isConnected){clearInterval(olho);return}
      try{var d=f.contentDocument;if(!d||d.location.href==='about:blank'||d.readyState==='loading')return;
        desde=desde||performance.now();
        var falta=[].some.call(d.images,function(i){var r=i.getBoundingClientRect();return !i.complete&&r.width&&r.top<f.clientHeight&&r.bottom>0});
        if(!falta||performance.now()-desde>2500)liga()}catch(e){}},100);
    f.addEventListener('load',function(){liga();externos(f)})}
  com.onchange=carregaSite;
  document.querySelectorAll('.v-modo button').forEach(function(b){b.onclick=function(){modo=b.dataset.modo;
    document.querySelectorAll('.v-modo button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
    area.classList.toggle('cel-modo',modo==='cel')}});
  $('abrir').onclick=function(e){if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();abre(M[atual])};

  // O modelo roda dentro da janela: links para seções rolam só o modelo, sem mexer no histórico,
  // e WhatsApp, Instagram e mapa abrem numa aba nova.
  function prepara(f){
    var w,d;
    try{w=f.contentWindow;d=w.document;if(!d||!d.documentElement||d.location.origin!==location.origin)return}catch(e){return}
    d.addEventListener('click',function(e){
      var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a||e.defaultPrevented)return;
      var id=decodeURIComponent(a.getAttribute('href').slice(1)),t=id?d.getElementById(id):null;
      if(id&&!t)return;
      e.preventDefault();
      var topo=0;
      if(t){var css=w.getComputedStyle(t),html=w.getComputedStyle(d.documentElement);
        topo=t.getBoundingClientRect().top+w.scrollY-(parseFloat(css.scrollMarginTop)||0)-(parseFloat(html.scrollPaddingTop)||0)}
      w.scrollTo({top:Math.max(0,topo),behavior:CALMO?'auto':'smooth'});
    },true);
    d.addEventListener('keydown',function(e){if(e.key==='Escape'&&!e.defaultPrevented&&!d.querySelector('dialog[open]'))fecha()});
    externos(f);
    if(w.navigation&&w.navigation.addEventListener)w.navigation.addEventListener('navigate',function(e){
      var u;try{u=new URL(e.destination.url)}catch(x){return}
      if(!e.hashChange&&u.origin!==location.origin&&e.cancelable){e.preventDefault();window.open(u.href,'_blank','noopener')}})}

  function externos(f){
    try{[].forEach.call(f.contentDocument.querySelectorAll('a[href]'),function(a){
      if(/^https?:/i.test(a.href)&&new URL(a.href).origin!==location.origin){a.target='_blank';a.rel='noopener'}})}catch(e){}}

  // lista de todos: montada só quando alguém abre
  function abreTodos(){
    var G=$('t-grupos');
    if(!G.children.length)grupos.forEach(function(g){
      var s=el('section','t-grupo'),l=el('div','t-lista');s.appendChild(el('h3','frase',g));s.appendChild(l);
      doGrupo(g).forEach(function(m){
        var b=el('button'),i=el('img');b.type='button';i.loading='lazy';i.width=390;i.height=600;i.alt='';i.src=IMG+m.img+'-m.webp'+V;
        b.appendChild(i);b.appendChild(document.createTextNode(m.nome));
        b.onclick=function(){depois=function(){scrollTo({top:0,behavior:'instant'});ir(M.indexOf(m))};fecha()};
        l.appendChild(b)});
      G.appendChild(s)});
    mostra(todos);todos.scrollTop=0}
  document.querySelectorAll('[data-todos]').forEach(function(b){b.onclick=abreTodos});
  document.querySelectorAll('[data-qtd]').forEach(function(e){e.textContent=M.length});

  // ---------- demonstrações ----------
  function pulsa(e){e.classList.remove('pulsa');void e.offsetWidth;e.classList.add('pulsa')}
  var itens=document.querySelectorAll('.pede button');
  function mensagem(){
    var s=[].filter.call(itens,function(b){return b.getAttribute('aria-pressed')==='true'}).map(function(b){return '1 '+b.textContent});
    $('msg').textContent=s.length?'Olá! Quero '+(s.length>1?s.slice(0,-1).join(', ')+' e '+s[s.length-1]:s[0])+'. Vou retirar no balcão.':'Olá! Quero fazer um pedido.'}
  itens.forEach(function(b){b.onclick=function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');mensagem()}});mensagem();

  var preco=28;
  document.querySelectorAll('[data-preco]').forEach(function(b){b.onclick=function(){
    preco=limita(preco+Number(b.dataset.preco),10,99);
    document.querySelectorAll('.preco').forEach(function(e){e.textContent='R$ '+preco;pulsa(e)})}});

  var faixa=$('faixa');
  function hora(){
    var v=Number(faixa.value),h=Math.floor(v/60),m=String(v%60).padStart(2,'0'),ab=v>=1080&&v<1410;
    $('hora').textContent=h+'h'+m;$('sit').classList.toggle('sim',ab);
    $('sit').textContent=ab?'Aberto até 23h30':v<1080?'Fechado, abre hoje às 18h':'Fechado, abre amanhã às 18h';
    faixa.setAttribute('aria-valuetext',h+'h'+m)}
  var ag=new Date();faixa.value=Math.floor((ag.getHours()*60+ag.getMinutes())/10)*10;faixa.oninput=hora;hora();

  // ---------- entrada das seções ----------
  var alvos=document.querySelectorAll('.sobe');
  if(CALMO||!('IntersectionObserver' in window)){alvos.forEach(function(a){a.classList.add('visto')});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;
    [].forEach.call(e.target.children,function(f,i){f.style.transitionDelay=(i*80)+'ms'});e.target.classList.add('visto');io.unobserve(e.target)})},{rootMargin:'0px 0px -8% 0px'});
  alvos.forEach(function(a){io.observe(a)});
})();
