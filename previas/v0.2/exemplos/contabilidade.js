// Exemplo pronto no esquema universal: escritório de contabilidade. Usado com ?exemplo=contabilidade
window.SITE_EXEMPLO = {
  negocio: {
    nome: "Contábil Horizonte", apelido: "Horizonte", tipo: "escritório de contabilidade", profissao: "contabilidade", schema: "AccountingService",
    resumo: "Abertura de empresa, MEI, Simples Nacional e imposto de renda na Av. Brasil, 1500, Jardim Primavera.",
    endereco: "Av. Brasil, 1500", bairro: "Jardim Primavera", cidade: "", uf: "",
    whatsapp: "5500900000004", telefone: "(00) 90000-0004", email: "contato@exemplo.com",
    instagram: "@contabilhorizonte", linkInstagram: "#", linkMapa: "#",
    pagamento: "Boleto ou Pix, todo mês.", registro: "CRC-UF 000000/O-0"
  },
  regras: { precos: true },
  horarios: { principal: { rotulo: "Atendimento", dias: { 1: [[8, 17]], 2: [[8, 17]], 3: [[8, 17]], 4: [[8, 17]], 5: [[8, 16]] } } },
  rotulos: { catalogo: "Serviços", acao: "Falar com o escritório", equipe: "Equipe", planos: "Planos", area: "Onde fica" },
  wa: { principal: "Olá, quero falar sobre a contabilidade da minha empresa", checklist: "Olá, quero começar com vocês", agendar: "Olá, quero marcar uma conversa", montar: "Olá, tenho interesse nestes serviços" },
  viva: { tipo: "checklist", titulo: "Documentos para começar" },
  destaques: [ { nome: "MEI, a partir de", preco: 89 }, { nome: "Simples Nacional, a partir de", preco: 290 } ],
  catalogo: [
    { categoria: "Serviços", itens: [
      { nome: "Abertura de empresa", desc: "Do CNPJ ao alvará.", docs: ["RG e CPF dos sócios", "Comprovante de endereço", "Endereço do negócio", "Atividade que vai exercer"] },
      { nome: "MEI", desc: "Guia mensal, declaração anual e nota fiscal.", preco: 89, docs: ["CNPJ do MEI", "Acesso gov.br", "Notas emitidas no ano"] },
      { nome: "Troca de contador", desc: "A gente pede os documentos ao contador antigo.", docs: ["Contrato social", "Últimas declarações", "Senhas dos sistemas"] },
      { nome: "Imposto de renda", desc: "Declaração de pessoa física.", preco: 180, docs: ["Informes de rendimento", "Recibos de despesas médicas", "Declaração do ano anterior"] } ]}
  ],
  pacotes: {},
  montar: [],
  equipe: [ { nome: "Luciana Prado", papel: "Contadora", registro: "CRC-UF 000000/O-1", artigo: "a" } ],
  planos: { titulo: "Planos", texto: "Valores de exemplo; o preço final depende do caso.", itens: [ { nome: "MEI", preco: 89, desc: "Guia mensal e declaração anual" }, { nome: "Simples Nacional", preco: 290, desc: "Até 3 funcionários" } ] },
  faq: [ { pergunta: "Quando vence o DAS?", resposta: "Todo dia 20. Informação geral; confirme a sua situação com o escritório." } ],
  historia: [],
  area: {},
  artigos: [],
  links: [],
  privacidade: "Os dados enviados servem só para responder ao seu contato e não são compartilhados.",
  fotos: {
    capa: { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Nealon_pp131-132_%283301343384%29.jpg/960px-Nealon_pp131-132_%283301343384%29.jpg", alt: "Livro de contas antigo aberto", legenda: "Foto ilustrativa", credito: "“Nealon pp131-132”, Deseronto Archives, sem restrições conhecidas" },
    detalhe: { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Mechanical-calculator-Brunsviga-15-01.jpg/960px-Mechanical-calculator-Brunsviga-15-01.jpg", alt: "Calculadora mecânica de manivela", legenda: "Foto ilustrativa", credito: "“Mechanical calculator Brunsviga 15”, CEphoto, Uwe Aranas, CC BY-SA 3.0" },
    ambiente: { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/2019-08-04_Mechanical_calculator_1.jpg/960px-2019-08-04_Mechanical_calculator_1.jpg", alt: "Calculadora de escritório antiga", legenda: "Foto ilustrativa", credito: "“2019-08-04 Mechanical calculator 1”, Maksym Kozlenko, CC BY-SA 4.0" },
    extra1: { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Backlit_carbon_paper.jpg/960px-Backlit_carbon_paper.jpg", alt: "Papel-carbono contra a luz", legenda: "Foto ilustrativa", credito: "“Backlit carbon paper”, Brent Gilliard, CC BY-SA 2.0" }
  },
  galeria: ["capa", "detalhe", "ambiente", "extra1"],
  textos: {}, extra: {},
  aviso: "Exemplo fictício: nomes, registros, endereço, telefone e preços são de exemplo."
};
