/* Bloco da Banca Kazuo (esquema universal + grupo cardapio). Campos no topo de ../cardapio.js.
   Para ver este bloco na outra prévia: c.html?dados=c ou d.html?dados=c. O tema é só referência: o visual é da página. */
window.SITE = {
  negocio: {
    nome: "Banca Kazuo", apelido: "Kazuo", tipo: "Pastel e caldo de cana", schema: "FastFoodRestaurant",
    resumo: "Pastel aberto na hora e caldo de cana moído no balcão, na esquina da feira de quinta da Vila Sônia.",
    endereco: "Rua dos Pinhais, 214", bairro: "Vila Sônia", cidade: "São Paulo", uf: "SP",
    whatsapp: "5500900000083", telefone: "(00) 90000-0083",
    instagram: "@bancakazuo", linkInstagram: "https://instagram.com/bancakazuo",
    linkMapa: "https://maps.google.com/?q=Rua+dos+Pinhais+214+Vila+Sonia+Sao+Paulo",
    pagamento: "Pix, cartão de débito e crédito, dinheiro e vale-refeição"
  },
  tema: {
    cores: { fundo: "#1c1713", superficie: "#28211b", "superficie-2": "#352b23", palha: "#3d3322", texto: "#e6ded2", "texto-2": "#cbbca8", destaque: "#e2c35a", "texto-sobre-destaque": "#1c1713", foco: "#e6ded2", erro: "#f0a38a" },
    fontes: { titulo: "Gloock", texto: "Instrument Sans" }
  },
  horarios: {
    principal: { rotulo: "Balcão e entrega", dias: { 0: [[9, 15]], 1: [], 2: [[10, 20]], 3: [[10, 20]], 4: [[8, 20]], 5: [[10, 20]], 6: [[9, 21]] }, obs: "Na quinta abrimos às 8h por causa da feira." }
  },
  rotulos: { catalogo: "Cardápio", acao: "Pedir no WhatsApp", area: "Onde entregamos" },
  wa: { principal: "Olá, vim pelo cardápio da Banca Kazuo e quero fazer um pedido." },
  area: {
    titulo: "Onde entregamos",
    locais: [
      { nome: "Vila Sônia", minutos: 30, taxa: 5 },
      { nome: "Jardim Bonfiglioli", minutos: 40, taxa: 7 },
      { nome: "Butantã", minutos: 45, taxa: 8 },
      { nome: "Morumbi", minutos: 50, taxa: 9 }
    ],
    obs: "Fora desses bairros, chame no WhatsApp."
  },
  catalogo: [
    { categoria: "Pastéis", nota: "Massa aberta aqui, frita na hora em óleo trocado todo dia. Tamanho de feira, 18 cm.", itens: [
      { nome: "Pastel de carne", desc: "Carne moída refogada com cebola, azeitona e ovo cozido.", preco: 13, foto: "carne", selo: "Mais pedido",
        opcoes: [
          { grupo: "Tamanho", tipo: "um", opcoes: [ { nome: "Feira, 18 cm", preco: 0 }, { nome: "Grande, 25 cm", preco: 6 } ] },
          { grupo: "Adicionais", tipo: "varios", opcoes: [ { nome: "Queijo", preco: 3 }, { nome: "Catupiry", preco: 4 }, { nome: "Bacon", preco: 4 }, { nome: "Ovo", preco: 2 } ] }
        ] },
      { nome: "Pastel de queijo", desc: "Muçarela que puxa, com orégano.", preco: 12, foto: "queijo",
        opcoes: [ { grupo: "Tamanho", tipo: "um", opcoes: [ { nome: "Feira, 18 cm", preco: 0 }, { nome: "Grande, 25 cm", preco: 6 } ] } ] },
      { nome: "Frango com catupiry", desc: "Frango desfiado no tempero da casa e catupiry.", preco: 14, foto: "frango",
        opcoes: [ { grupo: "Tamanho", tipo: "um", opcoes: [ { nome: "Feira, 18 cm", preco: 0 }, { nome: "Grande, 25 cm", preco: 6 } ] } ] },
      { nome: "Pastel de pizza", desc: "Muçarela, presunto, tomate e orégano.", preco: 13, foto: "pizza" },
      { nome: "Palmito", desc: "Palmito pupunha com molho branco.", preco: 15 },
      { nome: "Carne-seca com abóbora", desc: "Carne-seca desfiada e purê de abóbora cabotiá.", preco: 17 },
      { nome: "Camarão", desc: "Camarão refogado com catupiry.", preco: 22, esgotado: true }
    ] },
    { categoria: "Garapa", nota: "A cana é moída na frente de você. Gelo à parte, se preferir.", itens: [
      { nome: "Garapa 500 ml", desc: "Caldo de cana puro, moído na hora.", preco: 10, foto: "garapa",
        opcoes: [ { grupo: "Sabor", tipo: "um", opcoes: [ { nome: "Pura", preco: 0 }, { nome: "Com limão", preco: 1 }, { nome: "Com abacaxi", preco: 2 }, { nome: "Com gengibre", preco: 1 } ] },
                  { grupo: "Gelo", tipo: "um", opcoes: [ { nome: "Com gelo", preco: 0 }, { nome: "Sem gelo", preco: 0 } ] } ] },
      { nome: "Garapa 300 ml", desc: "O copo da feira.", preco: 7,
        opcoes: [ { grupo: "Sabor", tipo: "um", opcoes: [ { nome: "Pura", preco: 0 }, { nome: "Com limão", preco: 1 }, { nome: "Com abacaxi", preco: 2 } ] } ] },
      { nome: "Jarra de 1 litro", desc: "Para dividir na mesa. Vai em garrafa na entrega.", preco: 18, foto: "jarra" }
    ] },
    { categoria: "Combos", itens: [
      { nome: "Pastel e garapa", desc: "Um pastel de feira com garapa de 300 ml.", preco: 18, foto: "combo",
        opcoes: [ { grupo: "Sabor do pastel", tipo: "um", opcoes: [ { nome: "Carne", preco: 0 }, { nome: "Queijo", preco: 0 }, { nome: "Frango com catupiry", preco: 1 }, { nome: "Pizza", preco: 0 }, { nome: "Palmito", preco: 2 } ] } ] },
      { nome: "Dois pastéis e jarra", desc: "Dois pastéis de feira e uma jarra de 1 litro.", preco: 40 }
    ] },
    { categoria: "Salgados", itens: [
      { nome: "Coxinha", desc: "Frango com massa de batata, frita na hora.", preco: 8, foto: "coxinha" },
      { nome: "Bolinho de bacalhau", desc: "Seis unidades, com limão.", preco: 19 },
      { nome: "Quibe", desc: "Recheado com coalhada seca.", preco: 8 }
    ] },
    { categoria: "Doces", itens: [
      { nome: "Pudim de leite", desc: "Fatia generosa, calda de caramelo.", preco: 9, foto: "pudim" },
      { nome: "Pastel de banana", desc: "Banana com canela e açúcar.", preco: 12 },
      { nome: "Romeu e Julieta", desc: "Goiabada com queijo minas.", preco: 13 }
    ] },
    { categoria: "Bebidas", itens: [
      { nome: "Refrigerante lata", desc: "Consulte os sabores do dia.", preco: 6 },
      { nome: "Água", desc: "Com ou sem gás, 500 ml.", preco: 4 },
      { nome: "Café coado", desc: "Copo de 150 ml.", preco: 4 }
    ] }
  ],
  fotos: {
    capa:    { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Past%C3%A9is_e_caldo_de_cana.jpg/1280px-Past%C3%A9is_e_caldo_de_cana.jpg", alt: "Dois pastéis num prato e um copo de caldo de cana", legenda: "Foto ilustrativa", credito: "“Pastéis e caldo de cana”, Melsj, CC BY-SA 4.0", pagina: "https://commons.wikimedia.org/w/index.php?curid=138387392" },
    carne:   { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Pastel_de_Feira_02.jpg/960px-Pastel_de_Feira_02.jpg", alt: "Pastel de feira dourado, visto de perto", credito: "“Pastel de Feira 02”, Avelludo, CC BY-SA 4.0", pagina: "https://commons.wikimedia.org/w/index.php?curid=152584328" },
    queijo:  { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Brazilian_pastel.jpg/960px-Brazilian_pastel.jpg", alt: "Pastel aberto com queijo derretido", credito: "“Brazilian pastel”, BuenosAiresPhotographer, CC BY-SA 2.0", pagina: "https://commons.wikimedia.org/w/index.php?curid=5825555" },
    frango:  { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Pastel_de_Feira_01.jpg/960px-Pastel_de_Feira_01.jpg", alt: "Pastel num prato branco", credito: "“Pastel de Feira 01”, Avelludo, CC BY-SA 4.0", pagina: "https://commons.wikimedia.org/w/index.php?curid=152584324" },
    pizza:   { src: "https://live.staticflickr.com/2196/2635830778_6cf3524076_b.jpg", alt: "Pastéis fritos num prato", credito: "“11/365 - Pastels”, @bastique, CC BY-SA 2.0", pagina: "https://www.flickr.com/photos/14429081@N00/2635830778" },
    garapa:  { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Glass_of_sugarcane_juice.jpg/960px-Glass_of_sugarcane_juice.jpg", alt: "Copo de caldo de cana com gelo", credito: "“Glass of sugarcane juice”, Fgnievinski, CC BY-SA 4.0", pagina: "https://commons.wikimedia.org/w/index.php?curid=91426877" },
    jarra:   { src: "https://pd.w.org/2026/08/2696a772803e9bcb2.83958146-1024x1024.jpg", alt: "Três canecas de caldo de cana numa mesa de madeira", credito: "“Three clear mugs of fresh sugarcane juice”, Fiza Adil, CC0", pagina: "https://wordpress.org/photos/photo/2696a77280/" },
    combo:   { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Past%C3%A9is_e_caldo_de_cana.jpg/960px-Past%C3%A9is_e_caldo_de_cana.jpg", alt: "Pastéis e caldo de cana", credito: "“Pastéis e caldo de cana”, Melsj, CC BY-SA 4.0", pagina: "https://commons.wikimedia.org/w/index.php?curid=138387392" },
    coxinha: { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Coxinha_brasile%C3%B1a_%28hecho_en_Puerto_Iguaz%C3%BA%2C_Argentina%29.jpg/960px-Coxinha_brasile%C3%B1a_%28hecho_en_Puerto_Iguaz%C3%BA%2C_Argentina%29.jpg", alt: "Coxinhas numa assadeira", credito: "“Coxinha brasileña”, Horacio Cambeiro, CC BY 3.0", pagina: "https://commons.wikimedia.org/w/index.php?curid=178616436" },
    pudim:   { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Bar_Guanabara_-_pudim_de_leite_%284775596146%29.jpg/960px-Bar_Guanabara_-_pudim_de_leite_%284775596146%29.jpg", alt: "Pudim de leite com calda num prato", credito: "“Bar Guanabara - pudim de leite”, Monica Kaneko, CC BY-SA 2.0", pagina: "https://commons.wikimedia.org/w/index.php?curid=78787452" }
  },
  cardapio: { modo: "cardapio", envio: ["whatsapp", "direto"], mesa: true, retirada: true, entrega: true, pedidoMinimo: 25, aviso: "Pastel frito na hora: conte de 10 a 15 minutos no balcão.",
              exemploObs: "Ex.: bem sequinho, sem azeitona", exemploBusca: "Buscar pastel, garapa…" },
  aviso: "Exemplo fictício para demonstração. Nome, endereço, telefone, preços e pratos são inventados; as fotos são ilustrativas e não mostram a casa."
};
