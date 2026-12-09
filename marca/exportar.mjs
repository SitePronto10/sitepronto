// Exporta todos os marca/posts/*.html para PNG no tamanho exato (feed, stories e destaques).
// Uso:   node marca/exportar.mjs [pasta-de-saida] [filtro]
//        pasta padrão: <temp do sistema>/site-pronto-png (fora do projeto, de propósito)
//        filtro: só exporta arquivos cujo nome contém o texto (ex.: story)
// Precisa de Node 22+ e Chrome/Edge instalados. Usa o cliente de navegador da taste-skill
// (scripts/lib/cdp.mjs, o mesmo do inspect.mjs); não instala nada.
// Sobe um servidor local só durante a exportação, para os iframes das prévias carregarem.
import { createServer } from 'node:http';
import { createReadStream, existsSync, mkdirSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, extname, join, resolve, sep } from 'node:path';
import { homedir, tmpdir } from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';

const AQUI = dirname(fileURLToPath(import.meta.url));     // .../modelos-sites/marca
const RAIZ = resolve(AQUI, '..');                          // .../modelos-sites
const POSTS = join(AQUI, 'posts');
const SAIDA = resolve(process.argv[2] || join(tmpdir(), 'site-pronto-png'));
const FILTRO = process.argv[3] || '';

const CDP = process.env.TASTE_CDP ||
  join(homedir(), '.claude/plugins/cache/taste-skill/taste-skill/2.0.0/skills/taste-skill/scripts/lib/cdp.mjs');
if (!existsSync(CDP)) { console.error('Não achei o cdp.mjs da taste-skill em ' + CDP + '. Defina TASTE_CDP com o caminho.'); process.exit(1); }
const { Browser, sleep } = await import(pathToFileURL(CDP).href);

if (SAIDA === RAIZ || SAIDA.startsWith(RAIZ + sep)) console.warn('Aviso: a pasta de saída está dentro do projeto. A regra é não guardar PNG aqui.');
mkdirSync(SAIDA, { recursive: true });

const TIPOS = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.json': 'application/json', '.woff2': 'font/woff2' };
const servidor = createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let f = resolve(RAIZ, '.' + p);
  if (!f.startsWith(RAIZ)) { res.writeHead(403).end(); return; }
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!existsSync(f)) { res.writeHead(404).end(); return; }
  res.writeHead(200, { 'content-type': TIPOS[extname(f).toLowerCase()] || 'application/octet-stream' });
  createReadStream(f).pipe(res);
});
await new Promise((r) => servidor.listen(0, '127.0.0.1', r));
const BASE = 'http://127.0.0.1:' + servidor.address().port + '/marca/posts/';

const arquivos = readdirSync(POSTS).filter((n) => n.endsWith('.html') && n.includes(FILTRO)).sort();
const browser = await Browser.launch();
let feitos = 0;
try {
  for (const nome of arquivos) {
    const html = readFileSync(join(POSTS, nome), 'utf8');
    // tamanho: <meta name="tamanho" content="LxA"> no arquivo; sem ele, pelo nome
    // (stories-*/story-*/destaque-* = 1080x1920; o resto = feed 1080x1350)
    const m = html.match(/<meta name="tamanho" content="(\d+)x(\d+)"/);
    const vertical = /^(stories?|destaques?)-/.test(nome);
    const [w, h] = m ? [+m[1], +m[2]] : [1080, vertical ? 1920 : 1350];
    const page = await browser.newPage({ width: w, height: h, dsf: 1 });
    const base = nome.replace(/\.html$/, '');
    // um arquivo pode declarar variações (ex.: capas de destaque): window.VARIACOES = ['a','b'] lido de ?v=
    await page.goto(BASE + nome, { settleMs: 300 });
    const variacoes = await page.eval('window.VARIACOES || null');
    const lista = variacoes ? variacoes.map((v) => [BASE + nome + '?v=' + encodeURIComponent(v), base + '-' + v]) : [[BASE + nome, base]];
    for (const [url, saida] of lista) {
      if (variacoes) await page.goto(url, { settleMs: 300 });
      // espera as fontes; se a página usa o post.js, espera também os iframes (window.__pronto)
      await page.eval('document.fonts.ready.then(() => true)');
      for (let i = 0; i < 100 && !(await page.eval(`!!window.__pronto || !document.querySelector('script[src$="post.js"]')`)); i++) await sleep(100);
      await sleep(600);
      const arq = join(SAIDA, saida + '.png');
      await page.screenshot({ path: arq, format: 'png', clip: { x: 0, y: 0, width: w, height: h } });
      console.log(`${saida}.png  ${w}x${h}`);
      feitos++;
    }
    if (page.consoleErrors.length) console.warn('  erros de script em ' + nome + ': ' + page.consoleErrors.join(' | '));
    await page.close();
  }
} finally {
  await browser.close();
  servidor.close();
}
console.log(`\n${feitos} PNG em ${SAIDA}`);
