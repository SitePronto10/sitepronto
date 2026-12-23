// Exemplo pronto no esquema universal: barbearia ou salão. Usado com ?exemplo=barbearia
window.SITE_EXEMPLO = {
  negocio: {
    nome: "Barbearia Ferreira", apelido: "Ferreira", tipo: "barbearia", schema: "HairSalon",
    resumo: "Corte, barba e acabamento na Rua Sete, 48, Centro. Com hora marcada pelo WhatsApp.",
    endereco: "Rua Sete, 48", bairro: "Centro", cidade: "", uf: "",
    whatsapp: "5500900000002", telefone: "(00) 90000-0002", email: "",
    instagram: "@barbeariaferreira", linkInstagram: "#", linkMapa: "#",
    pagamento: "Pix, cartão de débito e crédito."
  },
  regras: { precos: true },
  horarios: { principal: { rotulo: "Atendimento", dias: { 2: [[9, 19]], 3: [[9, 19]], 4: [[9, 19]], 5: [[9, 20]], 6: [[8, 17]] } } },
  rotulos: { catalogo: "Serviços", acao: "Agendar no WhatsApp", equipe: "Quem atende", planos: "Clube", area: "Onde fica" },
  wa: { principal: "Olá, quero agendar um horário", agendar: "Olá, quero agendar", montar: "Olá, quero agendar estes serviços" },
  viva: { tipo: "agendar" },
  destaques: [ { nome: "Corte", preco: 40 }, { nome: "Barba", preco: 30 }, { nome: "Corte e barba", preco: 60 } ],
  catalogo: [
    { categoria: "Cabelo", itens: [
      { nome: "Corte", desc: "Tesoura ou máquina, com lavagem", preco: 40, duracao: 40 },
      { nome: "Corte infantil", desc: "Até 12 anos", preco: 35, duracao: 30 },
      { nome: "Pezinho", desc: "Acabamento entre um corte e outro", preco: 15, duracao: 15 } ]},
    { categoria: "Barba", itens: [
      { nome: "Barba", desc: "Toalha quente e navalha", preco: 30, duracao: 30 },
      { nome: "Corte e barba", preco: 60, duracao: 70 },
      { nome: "Sobrancelha", preco: 15, duracao: 10 } ]}
  ],
  pacotes: {},
  montar: [],
  equipe: [
    { nome: "Rafael", papel: "Barbeiro", artigo: "o", dias: [2, 3, 4, 5, 6] },
    { nome: "Joana", papel: "Barbeira", artigo: "a", dias: [3, 4, 5, 6] }
  ],
  planos: { titulo: "Clube", texto: "Pagamento mensal, sem fidelidade.", itens: [ { nome: "Clube corte", preco: 110, desc: "Até 4 cortes no mês" }, { nome: "Clube corte e barba", preco: 170, desc: "Até 4 cortes e 4 barbas no mês" } ] },
  faq: [ { pergunta: "Precisa marcar horário?", resposta: "É melhor marcar. Sem hora marcada, atendemos se houver cadeira livre." } ],
  historia: [],
  area: {},
  artigos: [],
  links: [],
  fotos: {
    capa: { src: "../fotos/old-barbershop-in-west-texas-img-4596-62e5.webp", alt: "Cadeiras de barbeiro antigas num salão", legenda: "Foto ilustrativa", credito: "“Old barbershop in West Texas”, Billy Hathorn, CC BY-SA 3.0" },
    detalhe: { src: "../fotos/straight-razor-cropped-541e.webp", alt: "Navalha aberta", legenda: "Foto ilustrativa", credito: "“Straight Razor cropped”, Horst.Burkhardt, CC BY-SA 3.0" },
    ambiente: { src: "../fotos/chjpdmf0zs9sci9pbwfnzxmvd2vic2l0zs8ymdiy-1578.webp", alt: "Interior de barbearia antiga", legenda: "Foto ilustrativa", credito: "“Barber shop interior, Shawnee Town”, Carol M. Highsmith, CC0" },
    extra1: { src: "../fotos/shaving-with-a-wacker-straight-razor-684f.webp", alt: "Barba feita com navalha", legenda: "Foto ilustrativa", credito: "“Shaving with a Wacker straight razor”, Frank Schulenburg, CC0" }
  },
  galeria: ["capa", "ambiente", "detalhe", "extra1"],
  textos: {}, extra: {},
  aviso: "Exemplo fictício: nome, endereço, telefone e preços são de exemplo."
};
