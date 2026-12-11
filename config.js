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
    { nome: "Protetor Solar Facial ISDIN Fusion Water Magic Color FPS 50 – 50ml", categoria: "Beleza", preco: "", selo: "", link: "https://meli.la/2o1bXTW", imagem: "https://http2.mlstatic.com/D_Q_NP_2X_705809-MLA99442043664_112025-V.webp", ilustracao: "" },
    { nome: "Headphone AIWA HP-02-B Bluetooth com Cancelamento de Ruído", categoria: "Eletrônicos", preco: "", selo: "", link: "https://meli.la/317fNq6", imagem: "https://http2.mlstatic.com/D_Q_NP_2X_799382-MLA100027685329_122025-V.webp", ilustracao: "" },
    { nome: "Headphone Sem Fio Bluetooth 5.3 Super Bass Dobrável – Branco", categoria: "Eletrônicos", preco: "", selo: "", link: "https://meli.la/1yjfjji", imagem: "https://http2.mlstatic.com/D_Q_NP_2X_718887-MLA111233100081_052026-V.webp", ilustracao: "" },
    { nome: "Escova Secadora Britânia Soft 1300W Bivolt", categoria: "Beleza", preco: "", selo: "", link: "https://meli.la/1zfZBKh", imagem: "https://http2.mlstatic.com/D_Q_NP_2X_878925-MLA121532297759_112026-V.webp", ilustracao: "" },
    { nome: "Escova Secadora 3 em 1 Alisa, Modela e Seca 1200W 127V", categoria: "Beleza", preco: "", selo: "", link: "https://meli.la/2HBQHnd", imagem: "https://http2.mlstatic.com/D_Q_NP_2X_763942-MLB119740275548_112026-V.webp", ilustracao: "" },
    { nome: "Aspirador e Soprador Portátil Xiudeen XD12L com Filtro HEPA", categoria: "Automotivo", preco: "", selo: "", link: "https://meli.la/143MZqJ", imagem: "https://http2.mlstatic.com/D_Q_NP_2X_996080-MLA117698648634_102026-V.webp", ilustracao: "" },
    { nome: "Aspirador Portátil Sem Fio Drecell 80W para Carro", categoria: "Automotivo", preco: "", selo: "", link: "https://meli.la/1VNCquY", imagem: "https://http2.mlstatic.com/D_Q_NP_2X_625503-MLA96139235715_102025-V.webp", ilustracao: "" },
    { nome: "Aspirador Automotivo 12V com Filtro, LED e Cabo de 3,7m", categoria: "Automotivo", preco: "", selo: "", link: "https://meli.la/2ZU5cah", imagem: "https://http2.mlstatic.com/D_Q_NP_2X_855713-MLB117356418413_092026-V.webp", ilustracao: "" },
    { nome: "Mini Aspirador e Soprador Portátil 3 em 1 USB 120W", categoria: "Automotivo", preco: "", selo: "", link: "https://meli.la/2Fv4W5W", imagem: "https://http2.mlstatic.com/D_Q_NP_2X_721247-MLB115151809912_082026-V.webp", ilustracao: "" },
    { nome: "Headset Gamer Sem Fio Redragon H510-PRO com LED", categoria: "Games", preco: "", selo: "", link: "https://meli.la/2znCEYA", imagem: "https://http2.mlstatic.com/D_Q_NP_2X_685800-MLA95634757877_102025-V.webp", ilustracao: "" },
    { nome: "Fone Bluetooth 5.4 Kaidi KD780 TWS – Branco", categoria: "Eletrônicos", preco: "", selo: "", link: "https://meli.la/1nzhqPU", imagem: "https://http2.mlstatic.com/D_Q_NP_2X_827212-MLB104466894488_012026-V.webp", ilustracao: "" },
    { nome: "Fone Bluetooth JBL Wave Buds 2 TWS – Azul", categoria: "Eletrônicos", preco: "", selo: "", link: "https://meli.la/2mvCN1k", imagem: "https://http2.mlstatic.com/D_Q_NP_2X_811984-MLA99445406304_112025-V.webp", ilustracao: "" },
    { nome: "Tenda Cercado Dobrável para Cães e Gatos – Cinza G", categoria: "Pet", preco: "", selo: "", link: "https://meli.la/2tQN8vc", imagem: "https://http2.mlstatic.com/D_Q_NP_2X_979817-MLB111841998060_062026-V.webp", ilustracao: "" },
    { nome: "Mouse Gamer Redragon Cobra M711 RGB 12.400 DPI", categoria: "Games", preco: "", selo: "Mais vendido", link: "https://meli.la/1q7DKa7", imagem: "https://http2.mlstatic.com/D_Q_NP_2X_898286-MLA95664298408_102025-V.webp", ilustracao: "" },
    { nome: "Mouse Gamer Exbom RGB 3200 DPI 7 Botões", categoria: "Games", preco: "", selo: "", link: "https://meli.la/1Yxmbho", imagem: "https://http2.mlstatic.com/D_Q_NP_2X_969238-MLA117004825152_102026-V.webp", ilustracao: "" },
    { nome: "Teclado Titanis USB com Fio ABNT2", categoria: "Informática", preco: "", selo: "Mais vendido", link: "https://meli.la/2aPqdR5", imagem: "https://http2.mlstatic.com/D_Q_NP_2X_714792-MLA99598037550_122025-V.webp", ilustracao: "" },
    { nome: "Kit Teclado e Mouse Maxprint USB ABNT2 – Preto", categoria: "Informática", preco: "", selo: "", link: "https://meli.la/1Z3RhNH", imagem: "https://http2.mlstatic.com/D_Q_NP_2X_999816-MLA100069122229_122025-V.webp", ilustracao: "" },
    { nome: "Kit Teclado e Mouse Sem Fio ABNT2 2.4GHz", categoria: "Informática", preco: "", selo: "Mais vendido", link: "https://meli.la/1RTQ6sv", imagem: "https://http2.mlstatic.com/D_Q_NP_2X_653951-MLA120757791447_112026-V.webp", ilustracao: "" },
    { nome: "Teclado Gamer Gurumania Semimecânico RGB", categoria: "Games", preco: "", selo: "Mais vendido", link: "https://meli.la/27N4PJ9", imagem: "https://http2.mlstatic.com/D_Q_NP_2X_664235-MLA112022117474_062026-V.webp", ilustracao: "" }
  ]
};
