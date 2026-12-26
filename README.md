# WebShop

Catálogo de produtos com busca, página de detalhes e curtidas, feito com Next.js e React. Projeto da disciplina de Programação Web I.

**[Abrir o site](https://web-shop-coral.vercel.app)**

**Tecnologias:** Next.js 16 (App Router), React 19, JavaScript e CSS Modules

## O que tem

- Lista de produtos com busca que filtra enquanto você digita
- Página própria para cada produto, com rota dinâmica
- Botão de curtir em cada cartão, com contador
- Páginas de início, sobre e carrinho, com cabeçalho e rodapé em comum

Os produtos ficam em um arquivo do projeto, sem banco de dados. O carrinho ainda é só a tela, e as curtidas voltam a zero ao recarregar.

## O que pratiquei

- **Componentes:** cartão, busca, curtir, cabeçalho e rodapé separados e reaproveitados
- **Estado e props:** a página guarda o texto da busca e passa para o campo, que avisa a cada mudança
- **Servidor e navegador:** só os componentes com interação usam `"use client"`
- **Rotas do Next.js:** páginas por pasta e rota dinâmica em `produtos/[id]`

## Como rodar

Você precisa do Node.js 20.9 ou mais novo.

```bash
git clone https://github.com/caetano0062/WebShop.git
cd WebShop
npm install
npm run dev
```

Abra **http://localhost:3000**.

## Organização

```
src/
  app/
    page.js              início
    produtos/page.js     lista e busca
    produtos/[id]/       detalhes de um produto
    carrinho/  sobre/
  components/            cartão, busca, curtir, cabeçalho e rodapé
  data/produtos.js       dados do catálogo
```

## Próximos passos

- Carrinho funcionando, com quantidade e total
- Curtidas salvas entre visitas
- Produtos vindos de uma API com banco de dados

---

Feito por [Felipe Caetano](https://caetano0062.github.io/)
