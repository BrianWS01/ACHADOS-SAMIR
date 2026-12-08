// ============================================================
//  CONFIGURAÇÃO DO SITE — edite só este arquivo
// ============================================================
window.SITE = {
  nome: "Achadinhos do Brimo Samir",

  // Visual do topo: "vitrine" (cards flutuando) ou "destaque" (um produto por vez)
  topo: "vitrine",

  // Planilha do Google publicada como CSV:
  // Arquivo > Compartilhar > Publicar na Web > (aba) > Valores separados por vírgula (.csv)
  // Cole aqui o link gerado. Deixe "" para usar os produtos de exemplo abaixo.
  // Colunas da planilha (1ª linha): nome | categoria | preco | selo | link | imagem | ilustracao | destaque
  // imagem: link da foto oficial (https://...). ilustracao: reserva se a foto faltar ou não carregar (assets/produtos/nome.svg)
  planilhaCSV: "",

  // Produtos do site (usados quando planilhaCSV estiver vazio ou falhar)
  exemplos: [
    { nome: "Garrafa Térmica Stanley AeroLight Flip Straw Black 473ml", categoria: "Garrafas e Copos", preco: "", selo: "Achadinho Stanley", link: "https://meli.la/1bwT3ET", imagem: "assets/produtos/stanley.png", ilustracao: "assets/produtos/stanley.svg", destaque: "sim" },
    { nome: "Ventilador WAP Flow Turbo 180W 8 Pás – Mesa e Parede", categoria: "Casa", preco: "", selo: "O calor chegou", link: "https://www.mercadolivre.com.br/ventilador-parede-mesa-8-pas-180w-wap-flow-turbo-wv01pr/p/MLB75010251?matt_tool_id=71935069&source=affiliate-profile&wid=MLB5095744569", imagem: "assets/produtos/ventilador.png", ilustracao: "assets/produtos/ventilador.svg", destaque: "sim" },
    { nome: "Árvore de Natal Premium 1,50m com 500 galhos", categoria: "Natal", preco: "", selo: "Achadinho de Natal", link: "https://meli.la/1dmQoto", imagem: "assets/produtos/arvore.jpg", ilustracao: "assets/produtos/arvore.svg", destaque: "sim" },
    { nome: "Ombrelone Guarda-Sol 2,70m Central com Base – Bege", categoria: "Casa e Jardim", preco: "", selo: "Prepare-se para o verão", link: "https://meli.la/2MgmXQx", imagem: "assets/produtos/ombrelone.png", ilustracao: "assets/produtos/guarda-sol.svg", destaque: "sim" }
  ]
};
