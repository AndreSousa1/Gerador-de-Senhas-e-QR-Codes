# Gerador de Senhas e QR Codes com Node.js

Aplicação de terminal em **Node.js** para:

- **Gerar QR Codes** no terminal (modo normal ou compacto)
- **Gerar senhas**:
  - **Automáticas** A partir de variáveis de ambiente `.env`
  - **Personalizadas** Escolhendo maiúsculas, minúsculas, números, caracteres especiais e tamanho

## Sumário

- [Instalação](#instalação)
- [Configuração (.env)](#configuração-env)
- [Como executar](#como-executar)
- [Scripts npm](#scripts-npm)

## Instalação

Dentro da pasta do projeto, instale as dependências:
npm i;

## Configuração .env

Para geração de senhas, crie um arquivo .env:
UPPERCASE_LETTERS=true
LOWERCASE_LETTERS=true
NUMBERS=true
SPECIAL_CHARACTERS=true
PASSWORD_LENGTH=12

## Como executar

node --env-file=.env src/index.js
npm run start:dev

## Scripts npm

"scripts": {
"start:dev": "node --env-file=.env src/index.js",
"start:watch": "node --env-file=.env --watch src/index.js"
}
