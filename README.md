# 📱 Gerador de QR Code (TypeScript)

Uma ferramenta CLI robusta construída em TypeScript para gerar QR Codes a partir de textos ou URLs, suportando geração individual ou em lote.

## 🚀 Funcionalidades

- Interface de linha de comando interativa
- Geração de QR Code único
- Geração de QR Codes em lote
- Suporte a argumentos CLI diretos
- Configuração de tamanho e nível de correção de erro

## 🛠️ Tecnologias

- TypeScript
- Node.js
- Biblioteca `qrcode`
- Tipagem estrita e POO (Programação Orientada a Objetos)

## 📦 Como executar

1. Clone o repositório
2. Navegue até o diretório do projeto:
   ```bash
   cd 5-qrcode-generator-ts
   ```
3. Instale as dependências:
   ```bash
   npm install
   ```
4. Execute em modo de desenvolvimento:
   ```bash
   npm run dev
   ```
5. Ou compile e execute:
   ```bash
   npm run build
   npm start
   ```

## 💻 Uso via CLI Direta

Você pode pular o menu interativo passando argumentos diretamente:
```bash
npm run dev "https://github.com" meu-github.png
```

## 📄 Licença

Este projeto está sob a licença MIT.
