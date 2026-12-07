// ============================================================
//  CONFIGURAÇÃO DO SITE — edite só este arquivo
// ============================================================
window.SITE = {
  nome: "Achados Laranja",
  whatsapp: "5500000000000",        // DDI + DDD + número, só dígitos
  whatsappTexto: "(00) 00000-0000",
  instagram: "achadoslaranja",      // sem @

  // Planilha do Google publicada como CSV:
  // Arquivo > Compartilhar > Publicar na Web > (aba) > Valores separados por vírgula (.csv)
  // Cole aqui o link gerado. Deixe "" para usar os produtos de exemplo abaixo.
  // Colunas da planilha (1ª linha): nome | categoria | preco | selo | link | imagem | destaque
  planilhaCSV: "",

  // Produtos de exemplo (usados quando planilhaCSV estiver vazio ou falhar)
  exemplos: [
    { nome: "Fone Bluetooth com cancelamento de ruído", categoria: "Eletrônicos", preco: 149.9, selo: "Mais vendido", link: "https://www.mercadolivre.com.br/", imagem: "", destaque: "sim" },
    { nome: "Air Fryer 4L digital", categoria: "Casa e Cozinha", preco: 329, selo: "-35%", link: "https://www.mercadolivre.com.br/", imagem: "", destaque: "sim" },
    { nome: "Garrafa térmica inox 1L", categoria: "Esporte", preco: 59.9, selo: "", link: "https://www.mercadolivre.com.br/", imagem: "" },
    { nome: "Smartwatch com monitor cardíaco", categoria: "Eletrônicos", preco: 199, selo: "-40%", link: "https://www.mercadolivre.com.br/", imagem: "", destaque: "sim" },
    { nome: "Tênis de corrida leve", categoria: "Moda", preco: 189.9, selo: "Frete grátis", link: "https://www.mercadolivre.com.br/", imagem: "" },
    { nome: "Secador de cabelo 2000W íon", categoria: "Beleza", preco: 139.9, selo: "", link: "https://www.mercadolivre.com.br/", imagem: "" },
    { nome: "Mochila impermeável para notebook", categoria: "Moda", preco: 119, selo: "Mais vendido", link: "https://www.mercadolivre.com.br/", imagem: "" },
    { nome: "Kit 6 lâmpadas LED inteligentes", categoria: "Casa e Cozinha", preco: 89.9, selo: "", link: "https://www.mercadolivre.com.br/", imagem: "" },
    { nome: "Jogo de panelas antiaderente 5 peças", categoria: "Casa e Cozinha", preco: 249, selo: "-30%", link: "https://www.mercadolivre.com.br/", imagem: "" },
    { nome: "Blocos de montar 500 peças", categoria: "Brinquedos", preco: 79.9, selo: "", link: "https://www.mercadolivre.com.br/", imagem: "" },
    { nome: "Carregador turbo 33W USB-C", categoria: "Eletrônicos", preco: 49.9, selo: "Frete grátis", link: "https://www.mercadolivre.com.br/", imagem: "" },
    { nome: "Caixa de som portátil à prova d'água", categoria: "Eletrônicos", preco: 169, selo: "", link: "https://www.mercadolivre.com.br/", imagem: "" }
  ]
};
