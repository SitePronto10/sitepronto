/* Bloco da Chapa Norte (esquema universal + grupo cardapio). Campos no topo de ../cardapio.js.
   Para ver este bloco na outra prévia: c.html?dados=d ou d.html?dados=d. O tema é só referência: o visual é da página. */
window.SITE = {
  negocio: {
    nome: "Chapa Norte", apelido: "Chapa", tipo: "Lanches na chapa", schema: "FastFoodRestaurant",
    resumo: "Bauru de rosbife, x-salada e batata frita, feitos na chapa de ferro do balcão, no Centro de Bauru.",
    endereco: "Rua Primeiro de Agosto, 845", bairro: "Centro", cidade: "Bauru", uf: "SP",
    whatsapp: "5500900000084", telefone: "(00) 90000-0084",
    instagram: "@chapanorte", linkInstagram: "https://instagram.com/chapanorte",
    linkMapa: "https://maps.google.com/?q=Rua+Primeiro+de+Agosto+845+Centro+Bauru",
    pagamento: "Pix, cartão de débito e crédito, dinheiro"
  },
  tema: {
    cores: { fundo: "#f4f4f1", superficie: "#ffffff", "superficie-2": "#e8e8e3", texto: "#121412", "texto-2": "#4d524e", destaque: "#1f6f43", "texto-sobre-destaque": "#ffffff", foco: "#1f6f43", erro: "#9c2f1f" },
    fontes: { titulo: "Geist", texto: "Geist" }
  },
  horarios: {
    principal: { rotulo: "Balcão e entrega", dias: { 0: [[18, 23]], 1: [], 2: [[11, 14.5], [18, 23.5]], 3: [[11, 14.5], [18, 23.5]], 4: [[11, 14.5], [18, 23.5]], 5: [[11, 14.5], [18, 23.75]], 6: [[11, 14.5], [18, 23.75]] }, obs: "Segunda a chapa descansa." }
  },
  rotulos: { catalogo: "Cardápio", acao: "Pedir no WhatsApp", area: "Onde entregamos" },
  wa: { principal: "Olá, vim pelo cardápio da Chapa Norte e quero fazer um pedido." },
  area: {
    titulo: "Onde entregamos",
    locais: [
      { nome: "Centro", minutos: 25, taxa: 6 },
      { nome: "Vila Falcão", minutos: 35, taxa: 8 },
      { nome: "Jardim Brasil", minutos: 40, taxa: 9 },
      { nome: "Bela Vista", minutos: 45, taxa: 10 }
    ],
    obs: "Outros bairros, só retirada."
  },
  catalogo: [
    { categoria: "Lanches", nota: "Pão francês da padaria da esquina, assado no fim da tarde.", itens: [
      { nome: "Bauru da casa", desc: "Rosbife fatiado fino, queijo derretido no banho-maria, tomate e pepino no pão francês.", preco: 26, foto: "bauru", selo: "Mais pedido",
        opcoes: [
          { grupo: "Pão", tipo: "um", opcoes: [ { nome: "Francês", preco: 0 }, { nome: "Francês sem miolo", preco: 0 }, { nome: "Pão de forma na chapa", preco: 2 } ] },
          { grupo: "Adicionais", tipo: "varios", opcoes: [ { nome: "Queijo extra", preco: 4 }, { nome: "Ovo", preco: 3 }, { nome: "Bacon", preco: 5 } ] }
        ] },
      { nome: "X-salada", desc: "Hambúrguer de 120 g, queijo, alface, tomate e maionese da casa.", preco: 24, foto: "xsalada",
        opcoes: [
          { grupo: "Ponto da carne", tipo: "um", opcoes: [ { nome: "Ao ponto", preco: 0 }, { nome: "Bem passado", preco: 0 } ] },
          { grupo: "Adicionais", tipo: "varios", opcoes: [ { nome: "Queijo extra", preco: 4 }, { nome: "Ovo", preco: 3 }, { nome: "Bacon", preco: 5 } ] }
        ] },
      { nome: "Cheeseburger duplo", desc: "Dois hambúrgueres de 90 g, queijo prato duplo, cebola na chapa.", preco: 31, foto: "cheese",
        opcoes: [ { grupo: "Ponto da carne", tipo: "um", opcoes: [ { nome: "Ao ponto", preco: 0 }, { nome: "Bem passado", preco: 0 } ] } ] },
      { nome: "Misto quente", desc: "Presunto e queijo no pão de forma, prensado na chapa.", preco: 14 },
      { nome: "X-egg", desc: "Hambúrguer, ovo de gema mole, queijo e maionese.", preco: 25 },
      { nome: "Beirute de frango", desc: "Pão sírio, frango grelhado, queijo, alface e tomate.", preco: 34, esgotado: true }
    ] },
    { categoria: "Porções", itens: [
      { nome: "Batata frita", desc: "Cortada aqui, frita duas vezes.", preco: 22, foto: "batata",
        opcoes: [ { grupo: "Tamanho", tipo: "um", opcoes: [ { nome: "Média, 300 g", preco: 0 }, { nome: "Grande, 500 g", preco: 8 } ] },
                  { grupo: "Por cima", tipo: "varios", opcoes: [ { nome: "Cheddar", preco: 6 }, { nome: "Bacon", preco: 6 } ] } ] },
      { nome: "Mandioca frita", desc: "Com sal grosso e salsinha.", preco: 24 },
      { nome: "Anéis de cebola", desc: "Empanados na farinha panko.", preco: 26 }
    ] },
    { categoria: "Bebidas", itens: [
      { nome: "Suco de laranja", desc: "Espremido na hora, 400 ml.", preco: 11, foto: "suco",
        opcoes: [ { grupo: "Açúcar", tipo: "um", opcoes: [ { nome: "Sem açúcar", preco: 0 }, { nome: "Com açúcar", preco: 0 } ] } ] },
      { nome: "Milkshake", desc: "Sorvete batido com leite, 300 ml.", preco: 19, foto: "shake",
        opcoes: [ { grupo: "Sabor", tipo: "um", opcoes: [ { nome: "Chocolate", preco: 0 }, { nome: "Morango", preco: 0 }, { nome: "Doce de leite", preco: 2 } ] } ] },
      { nome: "Refrigerante lata", desc: "Consulte os sabores do dia.", preco: 7 },
      { nome: "Água", desc: "Com ou sem gás, 500 ml.", preco: 5 }
    ] },
    { categoria: "Doces", itens: [
      { nome: "Brigadeiro de colher", desc: "Pote de 150 g com granulado.", preco: 9, foto: "brigadeiro" },
      { nome: "Mousse de maracujá", desc: "Feita no dia.", preco: 10 }
    ] }
  ],
  fotos: {
    capa:       { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Bauru_portugu%C3%AAs.jpg/1280px-Bauru_portugu%C3%AAs.jpg", alt: "Sanduíche de presunto, queijo, alface e tomate num prato", credito: "“Bauru português”, Deyvid Setti e Eloy Olindo Setti, CC BY-SA 3.0", pagina: "https://commons.wikimedia.org/w/index.php?curid=12467781" },
    bauru:      { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Bauru_portugu%C3%AAs.jpg/960px-Bauru_portugu%C3%AAs.jpg", alt: "Sanduíche no pão francês", credito: "“Bauru português”, Deyvid Setti e Eloy Olindo Setti, CC BY-SA 3.0", pagina: "https://commons.wikimedia.org/w/index.php?curid=12467781" },
    xsalada:    { src: "https://live.staticflickr.com/54/126852483_f5c3241402_b.jpg", alt: "X-salada cortado ao meio", credito: "“X-Salada”, mpellegr, CC BY 2.0", pagina: "https://www.flickr.com/photos/22603251@N00/126852483" },
    cheese:     { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Steamed_cheeseburger.jpg/960px-Steamed_cheeseburger.jpg", alt: "Cheeseburger visto de lado", credito: "“Steamed cheeseburger”, Connie Ma, CC BY-SA 2.0", pagina: "https://commons.wikimedia.org/w/index.php?curid=58337166" },
    batata:     { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/French_fries_box.jpg/960px-French_fries_box.jpg", alt: "Batata frita numa caixa", credito: "“French fries box”, Benreis, CC BY-SA 4.0", pagina: "https://commons.wikimedia.org/w/index.php?curid=90981504" },
    suco:       { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/A_glass_of_orange_juice_%282015-10-10%29.JPG/960px-A_glass_of_orange_juice_%282015-10-10%29.JPG", alt: "Copo de suco de laranja com canudo", credito: "“A glass of orange juice”, Lombroso, CC BY-SA 4.0", pagina: "https://commons.wikimedia.org/w/index.php?curid=44158996" },
    shake:      { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Milkshake_on_table_with_patterns.jpg/960px-Milkshake_on_table_with_patterns.jpg", alt: "Milkshake com chantili numa mesa de azulejo", credito: "“Milkshake on table with patterns”, Martin Michlmayr, CC BY-SA 4.0", pagina: "https://commons.wikimedia.org/w/index.php?curid=99210382" },
    brigadeiro: { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Brigadeiro.jpg/960px-Brigadeiro.jpg", alt: "Brigadeiros com granulado", credito: "“Brigadeiro”, Mayra (Maych), CC BY-SA 2.0", pagina: "https://commons.wikimedia.org/w/index.php?curid=1682526" }
  },
  cardapio: { modo: "cardapio", envio: ["whatsapp", "direto"], mesa: true, retirada: true, entrega: true, pedidoMinimo: 30, aviso: "Lanche sai da chapa em uns 12 minutos.",
              exemploObs: "Ex.: sem cebola, pão bem tostado", exemploBusca: "Buscar lanche, porção…" },
  aviso: "Exemplo fictício para demonstração. Nome, endereço, telefone, preços e lanches são inventados; as fotos são ilustrativas e não mostram a casa."
};
