// Lista dos modelos da vitrine. Caminhos relativos à pasta vitrine/.
window.MODELOS = [
  { cod: "V1", nome: "Chapa 47", grupo: "Lanchonete", estilo: "Cartaz de balcão, monte o pedido", arq: "lanchonete/v1", tipo: "lanchonete" },
  { cod: "D2", nome: "Prensa", grupo: "Lanchonete", estilo: "Direto, preço gigante", arq: "lanchonete/direto-2", tipo: "lanchonete" },
  { cod: "T3", nome: "Turno", grupo: "Lanchonete", estilo: "Combo do dia", arq: "lanchonete/tecnologico-3", tipo: "lanchonete" },
  { cod: "A1", nome: "Camada", grupo: "Lanchonete", estilo: "Animado, burger que se empilha", arq: "lanchonete/animado-1", tipo: "lanchonete" },
  { cod: "P2", nome: "Quintal Amaro", grupo: "Lanchonete", estilo: "O lugar em primeiro plano", arq: "lanchonete/premium-2", tipo: "lanchonete" },
  { cod: "P3", nome: "Moenda", grupo: "Lanchonete", estilo: "Fotos num trilho", arq: "lanchonete/premium-3", tipo: "lanchonete" },
  { cod: "D1", nome: "Parede Verde", grupo: "Barbearia", estilo: "Tabela pintada na parede", arq: "barbearia/direto-1", tipo: "barbearia" },
  { cod: "D3", nome: "Vinte e Três", grupo: "Barbearia", estilo: "Uma tela com abas", arq: "barbearia/direto-3", tipo: "barbearia" },
  { cod: "H3", nome: "Nogueira", grupo: "Barbearia", estilo: "História da casa", arq: "barbearia/historia-3", tipo: "barbearia" },
  { cod: "A3", nome: "Bento", grupo: "Barbearia", estilo: "Navalha como ponteiro", arq: "barbearia/animado-3", tipo: "barbearia" },
  { cod: "P2", nome: "Granito", grupo: "Barbearia", estilo: "Galeria horizontal", arq: "barbearia/premium-2", tipo: "barbearia" },
  { cod: "V2", nome: "Dia 20", grupo: "Escritório", estilo: "Contagem até o próximo prazo", arq: "escritorio/v2", tipo: "contabilidade" },
  { cod: "P2", nome: "Prado Nunes", grupo: "Escritório", estilo: "O dia circulado no calendário", arq: "escritorio/premium-2", tipo: "contabilidade" },
  { cod: "CL", nome: "Couto & Lima", grupo: "Escritório", estilo: "Pastas e lista de papéis", arq: "escritorio/pasta", tipo: "contabilidade" },
  { cod: "C1", nome: "Aroeira", grupo: "Clínica", estilo: "Agenda por dentista na abertura", arq: "clinica/aroeira", tipo: "clinica" },
  { cod: "S1", nome: "Casa Íris", grupo: "Salão", estilo: "A visita montada numa linha do tempo", arq: "salao/iris", tipo: "salao" },
  { cod: "F1", nome: "Ferro Norte", grupo: "Academia", estilo: "Anilha gigante, aulas da semana", arq: "academia/ferro-norte", tipo: "academia" },
  { cod: "O1", nome: "Oficina Paiva", grupo: "Oficina", estilo: "Revisão pela quilometragem", arq: "oficina/paiva", tipo: "oficina" },
  { cod: "I1", nome: "Morada Sul", grupo: "Imobiliária", estilo: "Busca escrita como frase", arq: "imobiliaria/morada-sul", tipo: "imobiliaria" }
];
window.MODELOS.forEach(function (m) { m.img = m.arq.replace("/", "-"); });
