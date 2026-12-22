# Bloco de configuração dos modelos: esquema universal

Decisão do dono (2026-12-07): **qualquer modelo pode ser configurado para qualquer negócio**, seja lanchonete, barbearia, escritório, loja ou clínica. Por isso todos os modelos usam **o mesmo esquema de campos**. O visual do modelo (o tema) é dele; o conteúdo vem do bloco.

Escopo atual: os 13 modelos escolhidos (`docs/escolhidos.md`).

## Arquivos (em `previas/v0.2/`)
- **`motor.js`:** monta a página a partir de `window.SITE`. As ligações `data-*` estão documentadas no topo do arquivo.
- **`viva.js`:** traz as partes interativas genéricas `montar`, `agendar` e `checklist`, escolhidas em `SITE.viva.tipo`.
- **`btn.css` + `btn.js`:** botões dos modelos de lanchonete, barbearia e escritório. Só CSS por cima da classe `.btn`; a página define `--btn-raio` (e `--btn-vao:0px` se o botão já tiver `gap`). Carregue o CSS depois do `<style>` da página.
- **`botoes.css` + `botoes.js`:** botões dos modelos de clínica, salão, academia, oficina e imobiliária (classe `.acao`, ícone em `data-ic`, `data-desliza` para o fundo que corre entre as opções).
- **`nicho.css` + `nicho.js`:** base desses cinco modelos: perguntas, horários, `data-resto` (seções que o modelo não desenhou), nome no rodapé, entrada das seções ao rolar e o objeto `N` com as funções de apoio. Ordem no fim do `<body>`: `motor`, `comum`, `viva`, `nicho`, `botoes`, script da página. `?hora=11:10&data=2027-01-12` fixa o relógio nos testes.
- **`exemplo.js` e `exemplos/*.js`:** quatro blocos prontos (lanchonete, barbearia, advocacia, contabilidade). Para ver qualquer modelo com outro negócio sem editar nada, abra `modelo.html?exemplo=barbearia`. O exemplo troca todo o conteúdo e mantém o tema do modelo.
- **`comum.js`:** entrada `[data-sobe]` e `statusAberto`.

Ordem dos scripts no modelo:
- no `<head>`: o bloco `window.SITE` e logo depois `../exemplo.js`;
- no fim do `<body>`: `../motor.js`, `../comum.js`, `../viva.js` e por último o script da página.

## Esquema universal
```js
window.SITE = {
  negocio: { nome, apelido, tipo, profissao?, schema, resumo, endereco, bairro, cidade, uf,
             whatsapp: "5500900000070", telefone: "(00) 90000-0070", email,
             instagram, linkInstagram, linkMapa, pagamento, registro? },  // registro: "CRC-UF ..." / "OAB/UF ..." da casa
  regras: { precos: true | false },     // false: nenhum preço aparece no site (advocacia)
  tema: { cores: {...}, fontes: {...}, linkFontes? },   // visual do modelo: o exemplo não troca
  horarios: { principal: { rotulo, dias: {0:[[abre,fecha]],...}, obs },
              secundario?: { rotulo, dias, obs } },     // ex.: entrega
  rotulos: { catalogo, acao, pacotes, equipe, planos, area, ... },  // todo texto de interface trocável
  wa: { principal, montar?, agendar?, checklist?, ... }, // mensagens de WhatsApp
  viva: { tipo: "montar" | "agendar" | "checklist" | "aulas" | "revisao" | "imoveis" | "nenhum", titulo?, texto? },
  destaques: [{ nome, preco? }],                          // primeira tela
  catalogo: [{ categoria, foto?, nota?, itens: [{ nome, desc?, preco?, duracao?, docs?: [...], foto? }] }],
  pacotes: { titulo, foto?, itens: [{ nome, desc, preco, de? }] },   // combos, pacotes
  porDia?: { 0: { nome, desc, preco, itens? }, ... },     // item ou combo de cada dia
  montar?: [{ grupo, tipo: "um"|"varios", base?, opcoes: [{ nome, valor?, preco, duracao?, padrao? }] }],
  equipe: [{ nome, papel, registro?, artigo?: "o"|"a", dias?: [..], desc?, foto? }],
  planos: { titulo, texto, itens: [{ nome, preco, desc }] },          // clube, assinatura, planos
  faq: [{ pergunta, resposta }],
  historia: [{ ano, titulo?, texto, foto? }],
  area: { titulo, locais: [{ nome, tempo?, minutos?, taxa? }], obs },  // entrega, bairros atendidos
  artigos: [{ titulo, resumo, data }],
  links: [{ rotulo, url }],                                // iFood, 99Food, Booksy...
  privacidade?,
  fotos: { capa, ambiente, detalhe, extra1, extra2, ... }, // chaves padrão: { src, alt, legenda, credito }
  galeria: ["capa", "ambiente", ...],                      // ordem das fotos nas faixas, mosaicos e galerias
  textos: { ... },   // frases próprias do modelo: TODAS opcionais, com reserva tirada dos campos universais
  extra: { ... },    // recursos próprios do modelo: TODOS opcionais; sem eles o modelo fica neutro
  aviso
};
```

## Regras para todo modelo
1. **Todo bloco no esquema universal funciona.** A página precisa ficar completa e neutra com qualquer bloco que use só os campos universais, como os quatro exemplos, que não têm `textos` nem `extra`. Não pode sobrar hambúrguer, navalha ou "OAB" de outro negócio, e não pode sobrar título vazio.
2. **`textos` têm reserva.** Toda frase de `textos` tem uma reserva calculada. Exemplos:
   - título: `textos.titulo || negocio.nome`;
   - subtítulo: `textos.subtitulo || negocio.resumo`;
   - nome de seção: `rotulos.x || "padrão do modelo"`.
3. **`extra` tem padrão neutro.** Desenho ligado a um tipo de negócio só aparece se `extra.desenho` pedir. Sem `extra`, ele vira foto ou some.
4. **Seções somem quando vazias.** Toda seção de conteúdo tem `data-se`. O link do menu que aponta para ela some junto.
5. **Preços obedecem a `regras.precos`.** Os `data-preco` somem sozinhos. O resto do que fala em dinheiro (pacotes, planos, pagamento, taxas) recebe `data-com-preco` ou é verificado no script com `MOTOR.semPreco`.
6. **Parte interativa:**
   - **Marcação:** a seção recebe `data-viva-secao`, a parte própria do modelo recebe `data-viva-nativo="<tipo>"` e o lugar da genérica recebe `data-viva`.
   - **Tipo do modelo:** se `viva.tipo` for o tipo do modelo, aparece a parte própria.
   - **Tipos próprios de um modelo só:** `aulas` (academia, usa `extra.aulas`), `revisao` (oficina, `extra.revisao`) e `imoveis` (imobiliária, `extra.imoveis`). O comentário no topo de cada página explica os campos.
   - **Tipo diferente:** aparece a genérica do `viva.js`, com as cores `--viva-acento`, `--viva-sobre-acento` e `--viva-raio` definidas no CSS do modelo.
   - **`"nenhum"`:** a seção some.
   - **Dados:** a parte própria lê os dados dos campos universais (`catalogo`, `montar`, `porDia`, `area`, `equipe`).
7. **Rótulos de interface:** use `data-rotulo="chave"`. O texto do HTML é o padrão, e o bloco pode trocar.
8. **Registro e nome do schema:** o registro profissional de cada pessoa sai de `equipe[].registro`; o do negócio, de `negocio.registro`. O nome do schema sai de `negocio.schema`.

9. **Assinatura:** o `comum.js` põe "Dev by SitePronto" (pequeno, link para o Instagram) logo depois do último texto visível do rodapé. Não escreva a assinatura no HTML; só carregue o `comum.js`.

10. **Marca d'água das prévias:** o `comum.js` põe "Sua foto" sobre cada foto e um selo "Sua marca" ao lado de cada lugar onde aparece `negocio.nome` ou `negocio.apelido`. Não muda nenhum estilo da página. No site entregue ao cliente, desligue com `demo: false` no bloco `window.SITE` (ou abra com `?limpo` para conferir). Para tirar a marca de uma foto específica, ponha `data-sem-marca` nela ou num bloco acima.

## Segurança (GitHub Pages)
O Pages não deixa configurar cabeçalhos, então a proteção vai no HTML:
- toda página tem `<meta http-equiv="Content-Security-Policy">` logo depois do `<meta charset>`. Nos modelos ela libera só o próprio site, o Google Fonts, o Fontshare, imagens por https e formulário para o WhatsApp. Fonte, script ou formulário de outro serviço precisa entrar na política, senão é bloqueado;
- a vitrine (`index.html`) não tem script no HTML: tudo fica em `vitrine/vitrine.js`, e a política só aceita scripts do próprio site. Ela também sai de dentro de iframe de outro domínio;
- script de CDN só com `integrity` (SRI), como no esboço D;
- todas as páginas têm `referrer` `strict-origin-when-cross-origin`, e os links externos com `target="_blank"` levam `rel="noopener"`;
- o HTTPS do Pages está forçado. Nada de chave, senha ou dado de cliente no repositório: ele é público.

## Teste obrigatório
Abra o modelo com cada exemplo: `?exemplo=lanchonete`, `?exemplo=barbearia`, `?exemplo=advocacia` e `?exemplo=contabilidade`. Em cada um, confira:
- não sobra conteúdo do exemplo original do modelo;
- nenhum texto, título ou figura fica vazio, e o layout não quebra em 390 px e 1440 px;
- em advocacia não aparece nenhum "R$", plano nem forma de pagamento;
- a parte interativa funciona (a própria ou a genérica) e o link do WhatsApp sai certo;
- não há erro de console.

Sem `?exemplo`, o modelo continua igual ao que o dono escolheu.

## Armadilhas conhecidas
- No CSS, o `<template>` conta como filho. Use `:first-of-type` e `nth-of-type`, não `nth-child`.
- Em `data-foto`, use o caminho completo (`fotos.capa`) ou uma chave que exista em `SITE.fotos`.
- O motor só monta o link do Google Fonts com pesos. Fonte de outro serviço ou com eixos fica em `tema.linkFontes` e é carregada pela página.
