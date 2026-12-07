# 🧠 Gerador de Frases Customizáveis

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19">
  <img src="https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
</p>

## 📌 Sobre o Projeto

O **Gerador de Frases Customizáveis** é uma aplicação interativa desenvolvida para oferecer frases aleatórias em três categorias: **Motivação, Humor Técnico e Bem-Estar**.

Desenvolvido com base nos desafios práticos da plataforma Sujeito Programador, o projeto permite explorar diferentes conteúdos, copiar frases para a área de transferência e visualizar transições animadas durante a navegação.

A aplicação foi desenvolvida com React, utilizando gerenciamento de estado, manipulação de arrays, renderização condicional e recursos nativos do navegador para proporcionar uma experiência simples, dinâmica e intuitiva.

## 🌐 Demonstração

Acesse a aplicação publicada na Vercel:

<p align="center">
  <a href="https://gerador-de-frases-ecru.vercel.app/">
    <img src="https://img.shields.io/badge/Acessar%20Projeto-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Acessar projeto na Vercel">
  </a>
</p>

## 🚀 Funcionalidades

- **Categorias de frases:** navegação entre Motivação, Humor Técnico e Bem-Estar.
- **Geração aleatória:** seleção de frases com base na categoria escolhida.
- **Cópia para a área de transferência:** permite copiar o conteúdo da frase com um único clique.
- **Animações de transição:** efeitos visuais durante a exibição de novas frases.
- **Feedback de interação:** indicação visual de que uma frase foi copiada, com retorno automático ao estado inicial.
- **Interface interativa:** atualização dinâmica do conteúdo sem necessidade de recarregar a página.

## 🛠️ Tecnologias e Conceitos Aplicados

- **React:** desenvolvimento de interfaces reativas e gerenciamento de estado.
- **JavaScript:** manipulação de arrays, geração de números aleatórios e lógica de seleção de frases.
- **CSS3:** estilização da interface e criação de animações.
- **React Hooks:** utilização de estados e efeitos para controlar as interações e os comportamentos temporizados.
- **Clipboard API:** integração com a API nativa do navegador para copiar textos.
- **Renderização condicional:** controle da exibição de frases e dos estados visuais da aplicação.

## 🧩 Detalhes de Implementação

### Organização das Frases

As frases são armazenadas em uma estrutura de dados organizada por categorias. Cada categoria possui uma coleção própria, permitindo selecionar e exibir conteúdos de acordo com a opção escolhida pelo usuário.

### Seleção Aleatória

A aplicação utiliza `Math.random()` e `Math.floor()` para selecionar uma frase aleatória dentro da categoria ativa, considerando a quantidade de elementos disponíveis.

### Animações e Estados Visuais

O React controla a exibição das frases e os estados das animações. Para permitir a repetição do efeito de entrada em interações consecutivas, a classe de animação é removida temporariamente antes de ser aplicada novamente.

### Cópia de Frases

A aplicação utiliza `navigator.clipboard.writeText()` para copiar o conteúdo selecionado para a área de transferência.

Após a cópia, o botão apresenta um feedback visual temporário, indicando que a ação foi realizada.

## 💻 Como Executar o Projeto Localmente

### Pré-requisitos

- Node.js instalado.
- npm disponível no ambiente de desenvolvimento.

### Instalação

1. Acesse a pasta do projeto:

   ```bash
   cd projeto-gerador-de-frases
   ```

2. Instale as dependências:

   ```bash
   npm install
   ```

3. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

4. Acesse o endereço local exibido no terminal para visualizar a aplicação no navegador.

## 👨‍💻 Autor

**Rafael Santana**

Estudante de Engenharia da Computação, com foco em desenvolvimento Full-Stack e Engenharia de Software.

<p align="center">
  <a href="https://github.com/devRafaelSantana-Code">
    <img src="https://img.shields.io/badge/GitHub-devRafaelSantana--Code-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Rafael Santana">
  </a>
</p>

<p align="center">
  Projeto desenvolvido para fins educacionais e para consolidação de conhecimentos em React, JavaScript, CSS3, gerenciamento de estado e desenvolvimento de interfaces interativas.
</p>
