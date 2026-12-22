# Guia de design: modelos de sites para negócios locais

Base de conhecimento do projeto. Junta o playbook do TekoCut, as estratégias do SKOLĒ, a skill taste-skill v2, o Unslop, o Humanizer e as pesquisas de dezembro de 2026. Objetivo: sites que vendem e **não têm cara de IA**.

Quando as fontes discordam, vale a ordem abaixo:
1. Regras legais (seção 7).
2. Regras da casa da taste-skill (seção 3). São feitas para páginas públicas.
3. Os playbooks TekoCut/SKOLĒ, que valem para o **processo** (seção 1). As regras de visual deles eram para apps.

---

## 1. Processo

1. **Inventário do cliente antes de qualquer tela.** Listar de 8 a 12 coisas que só esse negócio tem: o nome e o que ele significa, a rua e o bairro, a fachada, as cores do lugar, o ano, o número de cadeiras, o horário em que o forno acende, a regra da casa, o que é impresso (comanda, cartão de fidelidade, placa).
2. **Argumento.** Uma linha por seção, cada uma com uma afirmação e a sua prova. Seção sem afirmação sai da página. É isso que quebra a ordem padrão "hero, logos, 3 cards, depoimento, CTA".
3. **Direção.** Usar `draw.mjs` da taste-skill (setores `restaurant`, `hospitality`, `health`, `finance`, `other`…) com `--options 3`. Escolher a direção que carrega um item do inventário, não a mais familiar.
4. **A ideia em uma frase:** "Nesta página, **[algo do cliente]** vira **[o recurso da direção]**." Fazer o teste do concorrente: trocar pelo vizinho. Se a frase continuar valendo, a ideia é genérica.
5. **Uma coisa viva.** Uma única interação feita do conteúdo real do cliente, por exemplo:
   - "aberto agora / fecha em 2 h";
   - montar o lanche e ver o preço;
   - escolher o corte e ver a duração e o preço;
   - simulador de honorários **só onde a lei permite**.

   Precisa funcionar no polegar e ter uma versão simples sem JavaScript.
6. **Propostas antes de código.** Uma página HTML com 4 a 6 variantes lado a lado (A, B, C…), mais prints no celular (390×844) e no PC (1280×800). O dono escolhe uma letra com AskUserQuestion e só então ela vira código. Sempre incluir a opção "o atual, melhorado" quando houver um atual. Rejeição também é resultado.
7. **Textos antes do HTML.** O texto da página inteira primeiro (seção 4).
8. **Construção na ordem:**
   - tokens;
   - hero no celular e no PC;
   - cada seção com composição diferente da vizinha;
   - imagens;
   - a coisa viva;
   - estados e acessibilidade;
   - só por último, o movimento.
9. **Portão.** `lint.mjs` + `inspect.mjs` da taste-skill (1440, 768 e 390 px), sem nenhum FAIL. Depois, olhar os prints e criticar com `references/critique.md`, no máximo 3 rodadas.
10. **Entrega.** Prints reais, uma lista "O que testar" com ★ no que não foi testado, os créditos das imagens e a lista do conteúdo de exemplo que o cliente precisa trocar.

Comandos (rodar da raiz do modelo; precisa de Node 22+ e Chrome):
```
S=~/.claude/plugins/cache/taste-skill/taste-skill/2.0.0/skills/taste-skill
node $S/scripts/draw.mjs --sector restaurant --brief "..." --sections list,about,gallery,contact,footer --options 3
node $S/scripts/assets.mjs "rua augusta são paulo"      # fotos abertas com licença comercial
node $S/scripts/lint.mjs .   &&   node $S/scripts/inspect.mjs index.html
py ~/.claude/skills/replica-design/contrast.py tokens.json   # WCAG
```

## 2. Tokens

- **Uma fonte da verdade:** `tokens.json` com cores **por função**: `fundo`, `superficie`, `superficie-2`, `borda`, `texto`, `texto-2`, `destaque`, `texto-sobre-destaque`, `foco`, `erro`, `sucesso`. Além disso: escala de tipo, espaço e raio. O CSS (`--tk-*`) é gerado a partir dele.
- **Nenhum hex nem px solto** nos componentes. Se faltar um valor, ele entra no tokens.json.
- **Contraste:** texto 4,5:1; texto grande, ícones e linhas 3:1. Verificar com `contrast.py`.
- **Trocar de cliente = trocar tokens + conteúdo.** O modelo é feito para isso: cores, fontes, textos e fotos ficam num arquivo de dados (`cliente.json`) e o HTML não muda.

## 3. Regras visuais (taste-skill + Unslop + playbooks)

**Proibido:**
- Gradiente (fundo, botão, texto). A única exceção é um véu neutro sobre foto, para dar leitura ao texto.
- Glass e blur, glow, sombra em coisa parada. Sombra só no que flutua de verdade: menu, modal.
- Paleta de assistente: violeta ou índigo; creme com terracota ou ferrugem.
- Eyebrow, que é o rótulo pequeno acima do título; pílula "Novo" acima do hero; rótulos pequenos em CAIXA ALTA espaçada.
- Monoespaçada fora de código; numeração 01/02/03; linhas finas, caixas com contorno de 1 px, grades riscadas.
- Cards com ícone no topo; fileiras de cards iguais; card dentro de card; bento como seção de recursos.
- Emoji, ✨, varinha, robô, blobs, formas decorativas, painel falso feito de barrinhas.
- Palavra do título destacada (itálico, serifa, cor, sublinhado).
- Navegação em pílula flutuante; tudo centralizado; raio "macio" de 12–16 px em tudo.
- Fileira "Trusted by" com logos, fileira de avatares, 5 estrelas sem fonte.

**Fazer:**
- **Tipo:**
  - Duas ou três medidas fazendo o trabalho: uma muito grande e uma pequena. No máximo 5 tamanhos na página e no máximo 2 famílias, em geral 1.
  - Display com tracking de −0,02 a −0,05 em e entrelinha de 0,85 a 1,05.
  - Texto de 16 a 20 px, entrelinha de 1,45 a 1,6, 45 a 75 caracteres por linha.
  - Nenhum texto abaixo de 13 px. Texto corrido em tinta cheia, não em cinza.
- **Títulos com 2 linhas ou menos em qualquer largura** (cerca de 32 caracteres no hero). Usar `text-wrap: balance`.
- **Cor:** um fundo, uma tinta e um destaque. O destaque fica só na ação principal e no máximo em mais uma coisa. Tirar as cores do próprio cliente: fachada, uniforme, embalagem, a pintura da rua. As superfícies se separam por um degrau de tom, nunca por linha ou sombra. Uma seção pode trocar a cor do campo inteiro.
- **Espaço:**
  - Uma grade e margens de 16 a 32 px.
  - Entre seções, de 120 a 220 px no desktop, mais do que qualquer espaço interno.
  - Alinhado à esquerda, com no máximo um momento centralizado.
- **Botões:** cor chapada e canto arredondado (nunca quadrado: parece feito por IA e agressivo), com a mesma curva na página toda e resposta ao cursor e ao toque. Use `botoes.css` ou `btn.css`. Um primário por tela; o secundário vira link. Navegação: nome do negócio, 3 a 5 links e uma ação.
- **Ícones:** um conjunto só, em SVG. Preferir **Phosphor** ou Tabler (o Lucide é o padrão do shadcn e lembra IA), com um tamanho e um traço, na cor do texto. Ícone só onde ajuda a encontrar algo.
- **Imagens**, nesta ordem de preferência:
  1. do cliente;
  2. arquivos abertos do mundo dele (`assets.mjs`: mapa antigo da rua, cartão-postal do bairro, gravura do ofício), sempre creditados e nunca apresentados como se fossem dele;
  3. desenho em código feito do próprio assunto;
  4. foto de banco só como **marcador de lugar** (é o que mais entrega "template");
  5. só tipo e cor.

  Mínimo de 4 imagens reais por página. Uma imagem dominante vale mais que seis pequenas. Cantos retos, o mesmo corte e o mesmo tratamento em todas. Nada sobreposto a um título.
- **O vazio não é solução.** Página sem enfeite e sem nada no lugar parece vazia. O espaço se preenche com escala, conteúdo completo, foto do assunto ou um campo de cor. Deixar vazio de propósito no máximo uma vez por página.
- **Rodapé:** um fechamento desenhado, com o nome em largura total. Não é um mapa do site.

**Movimento** (só no fim):
- Uma assinatura.
- Entrada escalonada por seção: título → texto → imagem, de 60 a 90 ms, subindo de 16 a 32 px.
- Resposta visual em todo controle.
- Uma imagem em movimento: um loop sem som, ou uma deriva lenta.
- Só transform e opacity, de 150 a 300 ms com ease-out.
- `prefers-reduced-motion` desliga o deslocamento.
- Nada de pulse, ping, bounce, `transition-all`, `hover:scale` em card ou parallax.

## 4. Textos (pt-BR)

- **Hero:** o nome do negócio, o que ele é ou o lugar. Cerca de 5 palavras. Uma frase de apoio com no máximo 22 palavras, concreta: o que é, onde fica, para quem.
- **A primeira tela responde à primeira pergunta:** o que é, se está aberto, onde fica, como pedir ou agendar.
- **Conteúdo completo:** o cardápio inteiro com preços, todos os serviços com preço e duração. Seção magra é o que mais faz uma página limpa perder.
- **Botões** dizem a ação, com 1 a 3 palavras: "Pedir no WhatsApp", "Ver cardápio", "Agendar corte", "Como chegar". Nada de "Saiba mais" ou "Comece agora".
- **Microcopy:** sem ponto final e sem "!" em botões e rótulos. Erro diz o que aconteceu e o que fazer.
- **Proibido (Unslop e Humanizer adaptados):**
  - "Bem-vindo ao nosso site", "Seja bem-vindo!";
  - "Qualidade e excelência", "Compromisso com você", "Tradição e confiança", "Atendimento diferenciado", "Paixão pelo que fazemos";
  - "Soluções inovadoras", "Transforme / Eleve / Potencialize / Revolucione", "Experiência única", "Tudo em um só lugar", "Referência no mercado", "Somos líderes";
  - "Não é apenas X, é Y"; tríades forçadas ("rápido, prático e seguro");
  - travessão em toda frase;
  - "conta com", "se destaca por", "serve como" no lugar de "tem" ou "é";
  - frase de efeito no fim ("Afinal, você merece o melhor");
  - subtítulo que repete o título;
  - "+10.000 clientes satisfeitos" sem fonte;
  - rótulos de enfeite: "Nossa filosofia", "Os detalhes".
- **Teste do nome:** troque o nome do negócio. Se a frase ainda serve para outro, reescreva com um fato: "desde 1998", "garantia de 90 dias", "entrega até 23h no Tatuapé".
- **Prova nunca é inventada.** Nada de clientes, depoimentos, notas ou números falsos. Conteúdo de exemplo (nome de prato, preço) é permitido e esperado, desde que listado para o cliente confirmar.
- **Telefones de exemplo sempre com DDD 00.**
- **Microtipografia:**
  - aspas curvas (“ ”), reticências (…), meia-risca em intervalos (9h–18h);
  - espaço inseparável entre número e unidade;
  - `tabular-nums` em preços.

## 5. O que todo modelo tem (celular primeiro)

- **Primeira dobra:** se está aberto agora, onde fica, o botão de WhatsApp e a nota do Google com link para o perfil.
- **Fixos:**
  - WhatsApp fixo no rodapé da tela;
  - botões "Como chegar" e "Ligar";
  - horários em texto, nunca dentro de imagem;
  - formas de pagamento (Pix, cartão);
  - Instagram.
- **Mapa e Instagram** carregam só quando tocados.
- **WhatsApp:** `https://wa.me/5500XXXXXXXXX?text=Olá%2C%20quero%20...`, com a mensagem já escrita conforme o botão.
- **Avaliações:** 3 a 5 copiadas do Google, com nome e link para o perfil ("Avaliar no Google": `search.google.com/local/writereview?placeid=...`). Avaliações ao vivo exigem a Places API, que é paga.
- **Dados estruturados** (JSON-LD): `name`, `address`, `geo`, `openingHoursSpecification`, `telephone` (+55), `priceRange`, `url`; `menu` e `servesCuisine` em restaurante. **Não marcar `aggregateRating`.** Tipos:

  | Negócio | Tipo |
  |---|---|
  | Lanchonete | `FastFoodRestaurant` / `Restaurant` |
  | Barbearia (não existe BarberShop) | `HairSalon` |
  | Salão | `BeautySalon` |
  | Dentista | `Dentist` |
  | Contabilidade | `AccountingService` |
  | Advocacia | `LegalService` / `Attorney` |
  | Oficina | `AutoRepair` |
  | Pet shop | `PetStore` |
  | Academia | `ExerciseGym` |

- **Desempenho em Android barato:**
  - HTML/CSS estático, sem framework pesado;
  - imagens em AVIF/WebP com `width`/`height` e `loading="lazy"`;
  - uma fonte com subset, embutida (sem CDN);
  - meta de LCP abaixo de 2,5 s, INP abaixo de 200 ms e CLS abaixo de 0,1 no 4G.
- **Acessibilidade:**
  - foco visível;
  - alvos de toque com pelo menos 44 px;
  - rótulo em todo campo e `aria-label` em botão que só tem ícone;
  - nada que dependa de passar o mouse;
  - verificar com axe.

## 6. Por nicho

| Nicho | Precisa ter | Páginas |
|---|---|---|
| Lanchonete / hamburgueria | Cardápio em HTML (nunca PDF) com fotos e preços, combos, botões iFood / 99Food / pedido no WhatsApp, horário do delivery separado do salão, área de entrega | Uma |
| Barbearia / salão | Serviços com preço e duração, "Agendar" (Booksy, Trinks, AppBarber ou WhatsApp com a mensagem pronta), galeria de cortes, profissionais, clube de assinatura | Uma |
| Advocacia | Áreas de atuação em tom informativo, equipe com número da OAB, artigos e perguntas frequentes, contato | Várias (uma página por área, para SEO local) |
| Contabilidade | Serviços, equipe com número do CRC, conteúdo informativo, contato. Sem preço por padrão | Várias |
| Clínica / odonto | Especialidades, corpo clínico com CRM/CRO e responsável técnico, convênios, estrutura, agendamento | Várias |
| Pet shop / academia / oficina | Serviços e planos, horários, agendamento (banho e tosa, aula experimental, revisão), fotos reais do lugar | Uma |

## 7. Regras legais (obrigatórias)

- **Advocacia** (OAB, Provimento 205/2021). Proibido:
  - preço, honorários, desconto ou gratuidade;
  - autoelogio, frases persuasivas ou comparação com colegas;
  - anunciar especialidade sem título;
  - incentivar o litígio ou prometer resultado;
  - citar casos ou decisões;
  - falar do tamanho ou da estrutura física do escritório, ou ostentar;
  - usar o logo ou os símbolos da OAB;
  - chatbot que substitua o advogado.

  Mostrar nome e número da OAB. Por prudência, sem depoimentos. O visual é sóbrio.
- **Contabilidade** (CFC, NBC PG 01):
  - publicidade informativa e moderada;
  - nome, categoria e número do CRC visíveis;
  - nada de depreciar colegas nem de afirmações desproporcionais.
- **Odontologia** (CFO):
  - proibido preço, gratuidade e forma de pagamento;
  - "antes e depois" só com termo de consentimento e só de casos do próprio dentista.
- **Medicina** (CFM, Res. 2.336/2023):
  - pode mostrar preço de consulta e o ambiente;
  - "antes e depois" só com caráter educativo;
  - sem sensacionalismo.
- **LGPD:**
  - política de privacidade dizendo quem é o responsável e para que os dados servem;
  - formulário pede só o mínimo;
  - clínica não pede dado de saúde no formulário;
  - banner de cookies **só** se houver analytics ou pixel, e sem caixa pré-marcada. Modelo sem rastreador não tem banner.

## 8. Recursos

- **Esqueleto HTML/Tailwind (sem React):**
  - **HyperUI** (MIT);
  - **Preline** (MIT + "Fair Use": exige crédito e link ao repositório);
  - peças sóbrias do **uiverse** (MIT, conferir cada uma).

  Usar só como estrutura e sempre reestilizar com os tokens.
- **Evitar:** shadcn, Magic UI, Aceternity, 21st.dev (React e cara de IA), temas prontos do daisyUI e Dribbble como referência.
- **Inspiração:**
  - Typewolf e SiteInspire (os melhores contra a cara de IA);
  - Recent.design (antigo Godly);
  - One Page Love e Lapa Ninja (comida);
  - Awwwards por categoria, com moderação.

  Para cada nicho, olhar sites reais de negócios locais, por exemplo:
  - [Holy Burger](https://www.holyburger.com.br) (uma unidade só, perfil de cliente nosso);
  - [Lanchonete da Cidade](https://www.lanchonetedacidade.com.br).
- **Fotos:**
  - **Unsplash/Pexels:** uso comercial livre. Não revender o arquivo, não usar como logo, não sugerir endosso de pessoa.
  - **Arquivos abertos via `assets.mjs`** (Openverse, Wikimedia, Art Institute of Chicago, The Met), com créditos.
- **Fontes:**
  - **Google Fonts (OFL)**, empacotadas via @fontsource. Evitar Inter, Poppins e Montserrat.
  - **Fontshare:** permite uso comercial, mas **não** permite redistribuir os arquivos. Conferir o EULA antes de embutir no site do cliente.
- **Cor e tipo:** Realtime Colors (testa a paleta num site e checa o contraste), Huemint, Coolors, Fontpair.
- **Skills instaladas:**
  - `taste-skill` (principal: draw, assets, lint, inspect, critique);
  - `redesign-skill` (revisar um modelo existente);
  - `replica-design` (tokens + `contrast.py`);
  - `brandkit`;
  - `pixel-art` (ícones e mascotes);
  - `karpathy-guidelines` (mudança mínima);
  - `dataviz`.
- **Unslop** (heydamir, CC BY 4.0, Damir Sokolovsky, github.com/heydamir/unslop):
  - faz auditoria antes de editar, uma linha por sinal;
  - modo pesado, com 9 passadas, ou polish;
  - propõe uma direção em 5 linhas (Product, Character, World, Moments, Signature) antes de mexer.

  As regras estão incorporadas aqui; não está instalado.
- **Humanizer** (blader, MIT): 26 padrões de escrita de IA, já incorporados na seção 4.

## 9. Venda e entrega

- **Preços de referência (2025–2026):**
  - landing page com freelancer: R$ 500 a 3.000;
  - institucional: R$ 3.000 a 15.000;
  - manutenção: cerca de R$ 50 a 200 por mês;
  - ou assinatura sem taxa inicial (a partir de cerca de R$ 200 por mês).
- **Abordagem:** demo com o nome, o cardápio e as fotos reais do negócio (tirados do Google e do Instagram), enviada pelo WhatsApp como link no ar + print no celular.
- **Hospedagem do cliente:**
  - **Cloudflare Pages:** grátis, uso comercial, domínio próprio com SSL. É a escolhida.
  - **Netlify:** grátis, conferir os termos antes.
  - **Vercel Hobby:** proíbe uso comercial.
  - **GitHub Pages:** não serve para site de negócio.
- **Armazenamento:**
  - no PC ficam só regras, contexto e código;
  - brutos (fotos de cliente, prints, exports) vão para o GitHub e saem do disco.

## 10. Checklist antes de mostrar um modelo

- [ ] Inventário, argumento e frase da ideia escritos; a ideia passa no teste do concorrente.
- [ ] Uma coisa viva com conteúdo real, que funciona no polegar e tem versão sem JS.
- [ ] Só tokens; contraste conferido.
- [ ] Títulos com até 2 linhas em 390, 768 e 1440 px.
- [ ] `lint.mjs` e `inspect.mjs` sem FAIL; prints criticados.
- [ ] Pelo menos 4 imagens reais, creditadas quando abertas.
- [ ] Primeira dobra com status de aberto, endereço, WhatsApp e nota.
- [ ] JSON-LD válido, sem `aggregateRating`.
- [ ] Regras legais do nicho conferidas.
- [ ] Nenhuma frase da lista proibida; telefones com DDD 00.
- [ ] Lista de conteúdo de exemplo e créditos para o cliente.
