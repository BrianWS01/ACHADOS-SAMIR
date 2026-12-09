// ============================================================
//  CONFIGURAÇÃO DO SITE — edite só este arquivo
// ============================================================
window.SITE = {
  nome: "Achadinhos do Brimo Samir",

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
    { nome: "Ombrelone Guarda-Sol 2,70m Central com Base – Bege", categoria: "Casa e Jardim", preco: "", selo: "Prepare-se para o verão", link: "https://meli.la/2MgmXQx", imagem: "assets/produtos/ombrelone.png", ilustracao: "assets/produtos/guarda-sol.svg", destaque: "sim" },
    { nome: "Controle Sem Fio Sony DualSense PS5 – Branco", categoria: "Games", preco: "", selo: "Mais vendido", link: "https://meli.la/1PTPVQp", imagem: "https://http2.mlstatic.com/D_Q_NP_2X_948051-MLA119960877876_112026-V.webp", ilustracao: "" },
    { nome: "Notebook Acer Aspire Go 15 Intel Core i3 13ª Ger. 8GB 256GB SSD", categoria: "Informática", preco: "", selo: "Oferta", link: "https://meli.la/2WbG6rd", imagem: "https://http2.mlstatic.com/D_Q_NP_2X_692920-MLA100061644521_122025-V.webp", ilustracao: "" },
    { nome: "Fone Bluetooth soundcore P30i Anker com Cancelamento de Ruído", categoria: "Eletrônicos", preco: "", selo: "Mais vendido", link: "https://meli.la/1mgZDSd", imagem: "https://http2.mlstatic.com/D_Q_NP_2X_760745-MLA95700724020_102025-V.webp", ilustracao: "" },
    { nome: "Parafusadeira Furadeira de Impacto 21V com Maleta – The Black Tools", categoria: "Ferramentas", preco: "", selo: "Oferta imperdível", link: "https://meli.la/1z7E9nE", imagem: "https://http2.mlstatic.com/D_Q_NP_2X_660718-MLA99503122958_112025-V.webp", ilustracao: "" },
    { nome: "Cadeira de Praia e Camping até 150kg – Leve 2,3kg Preta", categoria: "Praia e Camping", preco: "", selo: "Prepare-se para o verão", link: "https://meli.la/18vDPdN", imagem: "https://http2.mlstatic.com/D_Q_NP_2X_704208-MLA92735541173_092025-V.webp", ilustracao: "" },
    { nome: "Cadeira de Praia Camping Dobrável Alta 110kg Aço Preta", categoria: "Praia e Camping", preco: "", selo: "", link: "https://meli.la/1eZrDQv", imagem: "https://http2.mlstatic.com/D_Q_NP_2X_703453-MLB120692984740_112026-V.webp", ilustracao: "" },
    { nome: "Cadeira de Praia Dobrável LuvinCo em Aço", categoria: "Praia e Camping", preco: "", selo: "", link: "https://meli.la/1cXaaZm", imagem: "https://http2.mlstatic.com/D_Q_NP_2X_714833-MLA117433078313_092026-V.webp", ilustracao: "" },
    { nome: "Copo Térmico Gigante 1,2L Inox com Tampa e Canudo – Azul-claro", categoria: "Garrafas e Copos", preco: "", selo: "", link: "https://meli.la/2mh7X5j", imagem: "https://http2.mlstatic.com/D_Q_NP_2X_882393-MLA116365909886_092026-V.webp", ilustracao: "" },
    { nome: "Caneca Térmica 800ml Inox 304 com Alça e Canudo", categoria: "Garrafas e Copos", preco: "", selo: "", link: "https://meli.la/1cyUdh7", imagem: "https://http2.mlstatic.com/D_Q_NP_2X_753236-MLB120644220334_112026-V.webp", ilustracao: "" },
    { nome: "Cesta de Natal Bauducco G", categoria: "Natal", preco: "", selo: "Achadinho de Natal", link: "https://meli.la/1Y9YPEu", imagem: "https://http2.mlstatic.com/D_Q_NP_2X_894871-MLB93424989192_092025-V.webp", ilustracao: "" },
    { nome: "Protetor Solar Facial Episol FPS 70 Mantecorp – Tom 2 Claro", categoria: "Beleza", preco: "", selo: "", link: "https://meli.la/2c2EU6C", imagem: "https://http2.mlstatic.com/D_Q_NP_2X_604484-MLA99833162607_112025-V.webp", ilustracao: "" },
    { nome: "Protetor Solar Facial ISDIN Fusion Water Magic Color FPS 50 – 50ml", categoria: "Beleza", preco: "", selo: "", link: "https://meli.la/2o1bXTW", imagem: "https://http2.mlstatic.com/D_Q_NP_2X_705809-MLA99442043664_112025-V.webp", ilustracao: "" }
  ]
};
