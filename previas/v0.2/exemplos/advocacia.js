// Exemplo pronto no esquema universal: escritório de advocacia. Usado com ?exemplo=advocacia
// Regras da OAB: sem preço (regras.precos: false), sem promessa de resultado, sem depoimentos, sem autoelogio.
window.SITE_EXEMPLO = {
  negocio: {
    nome: "Andrade Souza Advocacia", apelido: "Andrade Souza", tipo: "escritório de advocacia", profissao: "advocacia", schema: "LegalService",
    resumo: "Direito de família, trabalho e consumidor na Rua das Palmeiras, 90, sala 3, Centro.",
    endereco: "Rua das Palmeiras, 90, sala 3", bairro: "Centro", cidade: "", uf: "",
    whatsapp: "5500900000003", telefone: "(00) 90000-0003", email: "contato@exemplo.com",
    instagram: "", linkInstagram: "", linkMapa: "#", pagamento: "",
    registro: "Sociedade de advogados OAB/UF 0.000"
  },
  regras: { precos: false },
  horarios: { principal: { rotulo: "Atendimento", dias: { 1: [[9, 18]], 2: [[9, 18]], 3: [[9, 18]], 4: [[9, 18]], 5: [[9, 17]] } } },
  rotulos: { catalogo: "Áreas de atuação", acao: "Marcar uma conversa", equipe: "Advogados", area: "Onde fica" },
  wa: { principal: "Olá, gostaria de marcar uma primeira conversa", checklist: "Olá, gostaria de marcar uma primeira conversa", agendar: "Olá, gostaria de marcar uma conversa" },
  viva: { tipo: "checklist", titulo: "O que levar na primeira conversa" },
  destaques: [ { nome: "Família" }, { nome: "Trabalho" }, { nome: "Consumidor" } ],
  catalogo: [
    { categoria: "Áreas", itens: [
      { nome: "Família", desc: "Divórcio, pensão alimentícia, guarda e inventário.", docs: ["Documento com foto", "Certidão de casamento ou nascimento", "Comprovante de residência", "Comprovantes de renda"] },
      { nome: "Trabalho", desc: "Rescisão, horas extras, FGTS e verbas trabalhistas.", docs: ["Documento com foto", "Carteira de trabalho", "Holerites", "Termo de rescisão, se houver"] },
      { nome: "Consumidor", desc: "Cobrança indevida, produto com defeito e serviço não prestado.", docs: ["Documento com foto", "Nota fiscal ou contrato", "Protocolos de atendimento", "Fotos ou prints do problema"] } ]}
  ],
  pacotes: {},
  montar: [],
  equipe: [
    { nome: "Marina Andrade", papel: "Advogada", registro: "OAB/UF 000.000", artigo: "a" },
    { nome: "Paulo Souza", papel: "Advogado", registro: "OAB/UF 000.001", artigo: "o" }
  ],
  planos: {},
  faq: [ { pergunta: "Como é a primeira conversa?", resposta: "Você conta o que aconteceu e traz os documentos que tiver. A conversa serve para entender o caso; não há promessa de resultado." } ],
  historia: [],
  area: {},
  artigos: [ { titulo: "Pensão alimentícia: o que considerar", resumo: "Um resumo informativo sobre como a pensão costuma ser definida.", data: "2026-11-10" } ],
  links: [],
  privacidade: "Os dados enviados servem só para responder ao seu contato e não são compartilhados.",
  fotos: {
    capa: { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Hampshire_County_Law_Books.jpg/960px-Hampshire_County_Law_Books.jpg", alt: "Lombadas de livros de registro antigos", legenda: "Foto ilustrativa", credito: "“Hampshire County Law Books”, Whoisjohngalt, CC BY-SA 4.0" },
    detalhe: { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Remington_typewriter_1907_%2802%29.jpg/960px-Remington_typewriter_1907_%2802%29.jpg", alt: "Máquina de escrever antiga", legenda: "Foto ilustrativa", credito: "“Remington typewriter 1907 (02)”, Gianni Careddu, CC BY-SA 4.0" },
    ambiente: { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Copyright_Card_Catalog_Files.jpg/960px-Copyright_Card_Catalog_Files.jpg", alt: "Sala de arquivo com fichários de madeira", legenda: "Foto ilustrativa", credito: "“Copyright Card Catalog Files”, Michael Holley, domínio público" },
    extra1: { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Card_catalogue_drawers.jpg/1920px-Card_catalogue_drawers.jpg", alt: "Gavetas de fichário", legenda: "Foto ilustrativa", credito: "“Card catalogue drawers”, Carolina Prysyazhnyuk, CC BY-SA 2.0" }
  },
  galeria: ["capa", "ambiente", "detalhe", "extra1"],
  textos: {}, extra: {},
  aviso: "Exemplo fictício: nomes, registros, endereço e telefone são de exemplo."
};
