// Exporta marca/posts/serie-1/*.html para PNG (file://, para os prints de fora do projeto carregarem).
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { homedir } from 'node:os';
import { pathToFileURL } from 'node:url';
const PASTA = 'C:/Users/Micro/Desktop/SOCIEDADE/modelos-sites/marca/posts/serie-1';
const SAIDA = 'C:/Users/Micro/AppData/Local/Temp/claude/s/597970895266/scratchpad/posts-serie1/png';
const FILTRO = process.argv[2] || '';
const { Browser, sleep } = await import(pathToFileURL(join(homedir(), '.claude/plugins/cache/taste-skill/taste-skill/2.0.0/skills/taste-skill/scripts/lib/cdp.mjs')).href);
const b = await Browser.launch();
for (const nome of readdirSync(PASTA).filter((n) => n.endsWith('.html') && n.includes(FILTRO)).sort()) {
  const m = readFileSync(join(PASTA, nome), 'utf8').match(/<meta name="tamanho" content="(\d+)x(\d+)"/);
  const [w, h] = [+m[1], +m[2]];
  const p = await b.newPage({ width: w, height: h, dsf: 1 });
  await p.goto(pathToFileURL(join(PASTA, nome)).href + (process.env.GUIA ? '?guia=1' : ''), { settleMs: 300 });
  await p.eval('document.fonts.ready.then(() => true)');
  for (let i = 0; i < 100 && !(await p.eval('!!window.__pronto')); i++) await sleep(100);
  await sleep(500);
  const extra = await p.eval(`[...document.querySelectorAll('h1,.titulo')].map(e=>{const lh=parseFloat(getComputedStyle(e).lineHeight)||1;return e.textContent.trim().slice(0,30)+': '+Math.round(e.getBoundingClientRect().height/lh)+' linhas'}).join(' | ')`);
  await p.screenshot({ path: join(SAIDA, nome.replace('.html', (process.env.GUIA ? '-guia' : '') + '.png')), format: 'png', clip: { x: 0, y: 0, width: w, height: h } });
  console.log(nome, w + 'x' + h, extra, p.consoleErrors.join(' '));
  await p.close();
}
await b.close();
