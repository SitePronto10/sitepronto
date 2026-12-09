// Captura prints do webcardápio D em 390x844 (dsf 3), relógio fixo numa sexta 20h (loja aberta).
import { createServer } from 'node:http';
import { createReadStream, existsSync, statSync, writeFileSync } from 'node:fs';
import { extname, join, resolve } from 'node:path';
import { homedir } from 'node:os';
import { pathToFileURL } from 'node:url';
const RAIZ = 'C:/Users/Micro/Desktop/SOCIEDADE/modelos-sites';
const SAIDA = 'C:/Users/Micro/AppData/Local/Temp/claude/s/597970895266/scratchpad/posts-serie1/prints';
const { Browser, sleep } = await import(pathToFileURL(join(homedir(), '.claude/plugins/cache/taste-skill/taste-skill/2.0.0/skills/taste-skill/scripts/lib/cdp.mjs')).href);
const TIPOS = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml' };
const srv = createServer((req, res) => {
  let f = resolve(RAIZ, '.' + decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (!f.startsWith(resolve(RAIZ)) || !existsSync(f) || statSync(f).isDirectory()) { res.writeHead(404).end(); return; }
  res.writeHead(200, { 'content-type': TIPOS[extname(f)] || 'application/octet-stream' }); createReadStream(f).pipe(res);
});
await new Promise((r) => srv.listen(0, '127.0.0.1', r));
const URL0 = 'http://127.0.0.1:' + srv.address().port + '/previas/webcardapio/d.html?modo=pedido';
const RELOGIO = `(()=>{const fixo=new Date('2026-12-11T20:00:00-03:00').getTime(),t0=Date.now(),D=Date;
class F extends D{constructor(...a){if(a.length===0)super(fixo+(D.now()-t0));else super(...a);}static now(){return fixo+(D.now()-t0);}}window.Date=F;})();`;
const CARRINHO = (linhas, dados) => `localStorage.setItem('webcardapio-chapa-norte', ${JSON.stringify(JSON.stringify({ linhas, dados }))})`;
const b = await Browser.launch();
const p = await b.newPage({ width: 390, height: 844, dsf: 3, mobile: true });
await p.send('Emulation.setTimezoneOverride', { timezoneId: 'America/Sao_Paulo' });
await p.send('Page.addScriptToEvaluateOnNewDocument', { source: RELOGIO });
async function abrir(linhas, dados) {
  await p.goto(URL0, { settleMs: 300 });
  await p.eval(CARRINHO(linhas, dados || {}));
  await p.goto(URL0, { settleMs: 2500 });
  await p.eval('Promise.race([new Promise(r=>setTimeout(r,8000)),document.fonts.ready.then(()=>Promise.all([...document.images].filter(i=>i.loading!=="lazy"&&!i.complete).map(i=>new Promise(r=>{i.onload=i.onerror=r}))))]).then(()=>1)');
}
const foto = (n) => p.screenshot({ path: join(SAIDA, n + '.png'), format: 'png' }).then(() => console.log(n));
const BAURU = { id: 'bauru-da-casa', esc: { 0: [0], 1: [] }, qtd: 1, obs: '' };
const BATATA = { id: 'batata-frita', esc: { 0: [0], 1: [] }, qtd: 1, obs: '' };
const SUCO = { id: 'suco-de-laranja', esc: { 0: [0] }, qtd: 1, obs: '' };
const DADOS = { tipo: 'entrega', bairro: 'Centro', endereco: 'Rua das Acácias, 120', nome: 'Marina', pagamento: 'pix' };

// 1. tela inicial, sem pedido
await abrir([]);
console.log(await p.eval(`document.querySelector('#fatos').innerText`));
await foto('inicio');
// 2. lista de lanches com um bauru no pedido
await abrir([BAURU]);
await p.eval(`(()=>{const s=document.querySelector('#cat-lanches');document.documentElement.style.scrollBehavior='auto';scrollTo(0,s.getBoundingClientRect().top+scrollY-130);return true})()`);
await sleep(800); await foto('lanches');
await p.eval(`(()=>{const s=document.querySelector('#cat-lanches .item:nth-child(2)');scrollTo(0,s.getBoundingClientRect().top+scrollY-140);return true})()`);
await sleep(800); await foto('lanches-b');
// 3. pedido montado
await abrir([BAURU, BATATA, SUCO], DADOS);
await p.eval(`document.querySelector('#fixa-btn').click()`); await sleep(900);
await foto('pedido-0');
for (const id of ['rot-tipo', 'rot-pag']) {
  await p.eval(`(()=>{const ped=document.querySelector('#pedido'),h=document.getElementById('${id}');ped.scrollTop=h.getBoundingClientRect().top-ped.getBoundingClientRect().top+ped.scrollTop-(('${id}'==='rot-tipo')?60:80);return true})()`);
  await p.eval('document.activeElement.blur(),1'); await sleep(500); await foto('pedido-' + id);
}
// 4. mensagem que vai para o WhatsApp
const msg = await p.eval(`(()=>{document.addEventListener('click',e=>e.preventDefault());const a=document.querySelector('#enviar-wa');a.click();return decodeURIComponent(a.href.split('text=')[1]||'')})()`);
writeFileSync(join(SAIDA, 'mensagem.txt'), msg); console.log(msg);
if (p.consoleErrors.length) console.log('ERROS', p.consoleErrors);
await b.close(); srv.close();
