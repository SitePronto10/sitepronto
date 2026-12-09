// Exemplo pronto no esquema universal: lanchonete. Usado com ?exemplo=lanchonete
window.SITE_EXEMPLO = {
  negocio: {
    nome: "Lanchonete Ipê", apelido: "Ipê", tipo: "lanchonete", schema: "FastFoodRestaurant",
    resumo: "Lanches na chapa, porções e sucos na Rua das Acácias, 210, Vila Nova. Salão e entrega.",
    endereco: "Rua das Acácias, 210", bairro: "Vila Nova", cidade: "", uf: "",
    whatsapp: "5500900000001", telefone: "(00) 90000-0001", email: "",
    instagram: "@lanchoneteipe", linkInstagram: "#", linkMapa: "#",
    pagamento: "Pix, cartão de débito e crédito e dinheiro."
  },
  regras: { precos: true },
  horarios: {
    principal: { rotulo: "Salão", dias: { 2: [[11, 22]], 3: [[11, 22]], 4: [[11, 22]], 5: [[11, 23]], 6: [[11, 23]], 0: [[11, 21]] } },
    secundario: { rotulo: "Entrega", dias: { 2: [[18, 22]], 3: [[18, 22]], 4: [[18, 22]], 5: [[18, 22.5]], 6: [[18, 22.5]], 0: [[18, 21]] }, obs: "Último pedido 30 min antes de fechar" }
  },
  rotulos: { catalogo: "Cardápio", acao: "Pedir no WhatsApp", pacotes: "Combos", area: "Entrega", equipe: "Quem faz" },
  wa: { principal: "Olá, Ipê, quero fazer um pedido", montar: "Olá, Ipê, quero este pedido", agendar: "Olá, Ipê, quero reservar uma mesa" },
  viva: { tipo: "montar" },
  destaques: [ { nome: "X-Salada", preco: 22 }, { nome: "Porção de batata", preco: 20 }, { nome: "Suco natural", preco: 9 } ],
  catalogo: [
    { categoria: "Lanches", itens: [
      { nome: "X-Burger", desc: "Carne, queijo e maionese da casa", preco: 19 },
      { nome: "X-Salada", desc: "Carne, queijo, alface e tomate", preco: 22 },
      { nome: "X-Frango", desc: "Filé de frango na chapa, queijo e salada", preco: 24 },
      { nome: "Misto quente", desc: "Presunto e queijo no pão de forma", preco: 12 } ]},
    { categoria: "Porções", foto: "detalhe", itens: [
      { nome: "Batata frita", desc: "Serve duas pessoas", preco: 20 },
      { nome: "Mandioca frita", desc: "Serve duas pessoas", preco: 22 } ]},
    { categoria: "Bebidas", itens: [
      { nome: "Suco natural", desc: "Laranja, limão ou maracujá", preco: 9 },
      { nome: "Refrigerante lata", preco: 6 } ]}
  ],
  pacotes: { titulo: "Combos", itens: [ { nome: "Combo X-Salada", desc: "X-Salada, batata pequena e lata", preco: 34 } ] },
  montar: [],
  equipe: [],
  planos: {},
  faq: [ { pergunta: "Vocês entregam em qual região?", resposta: "Nos bairros da lista de entrega. Fora dela, chame no WhatsApp antes de pedir." } ],
  historia: [],
  area: { titulo: "Taxa de entrega por bairro", locais: [ { nome: "Vila Nova", tempo: "25–35 min", minutos: 30, taxa: 4 }, { nome: "Jardim Sol", tempo: "30–40 min", minutos: 35, taxa: 6 }, { nome: "Parque Azul", tempo: "35–45 min", minutos: 40, taxa: 8 } ], obs: "Fora desses bairros, chame no WhatsApp." },
  artigos: [],
  links: [ { rotulo: "iFood", url: "#" } ],
  fotos: {
    capa: { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Smash_burger_-_Cambridge%2C_MA.jpg/960px-Smash_burger_-_Cambridge%2C_MA.jpg", alt: "Hambúrguer com queijo derretido, visto de cima", legenda: "Foto ilustrativa", credito: "“Smash burger - Cambridge, MA”, Daderot, CC0" },
    detalhe: { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/French_fries_box.jpg/960px-French_fries_box.jpg", alt: "Batata frita em close", legenda: "Foto ilustrativa", credito: "“French fries box”, Benreis, CC BY-SA 4.0" },
    ambiente: { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Fresh_burger_buns_%286211726607%29.jpg/960px-Fresh_burger_buns_%286211726607%29.jpg", alt: "Pães de hambúrguer num prato", legenda: "Foto ilustrativa", credito: "“Fresh burger buns”, jeffreyw, CC BY 2.0" },
    extra1: { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Chocolate_Milkshake_%28Rudford%27s_Restaurant%29.jpg/960px-Chocolate_Milkshake_%28Rudford%27s_Restaurant%29.jpg", alt: "Milk-shake de chocolate", legenda: "Foto ilustrativa", credito: "“Chocolate Milkshake (Rudford's Restaurant)”, Visitor7, CC BY-SA 3.0" }
  },
  galeria: ["capa", "detalhe", "ambiente", "extra1"],
  textos: {}, extra: {},
  aviso: "Exemplo fictício: nome, endereço, telefone e preços são de exemplo."
};
