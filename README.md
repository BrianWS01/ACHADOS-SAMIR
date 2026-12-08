# Achadinhos do Brimo Samir

Catálogo de produtos de afiliado do Mercado Livre. Site estático (HTML + CSS + JS), sem build.

## Como atualizar os produtos (dono do site)

1. Crie uma planilha no Google Sheets com esta primeira linha:

   | nome | categoria | preco | selo | link | imagem | destaque |
   |------|-----------|-------|------|------|--------|----------|

   - **link**: o link de afiliado gerado no painel do Mercado Livre
   - **imagem**: endereço da foto (clique com o botão direito na foto do anúncio > "Copiar endereço da imagem")
   - **preco**: ex. `149,90` (opcional; vazio mostra "Ver preço atual")
   - **selo**: ex. `-40%`, `Mais vendido`, `Frete grátis` (opcional)
   - **destaque**: `sim` para aparecer primeiro (opcional)
2. **Arquivo > Compartilhar > Publicar na Web**, escolha a aba e o formato **CSV**, publique e copie o link.
3. Cole o link em `planilhaCSV` no arquivo `config.js`.

Pronto: toda alteração na planilha aparece no site em alguns minutos, sem mexer em código.

## Rodar localmente

Abra `index.html` no navegador, ou sirva a pasta:

```
npx serve .
```

## Publicar

Netlify, Vercel ou GitHub Pages: aponte para a raiz do repositório, sem comando de build.
