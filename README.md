#  Quick Notes — Firefox Extension

Uma extensão para Firefox que permite salvar anotações rápidas
vinculadas a cada site que você visita.

##  Funcionalidades

-  Notas salvas por site automaticamente
-  Armazenamento local persistente
-  Apagar nota do site atual
-  Exportar todas as notas como `.txt`

##  Como instalar localmente

1. Clone o repositório
   git clone https://github.com/seu-usuario/quick-notes-extension.git

2. Abra o Firefox e acesse `about:debugging`
3. Clique em **"Este Firefox"**
4. Clique em **"Carregar extensão temporária"**
5. Selecione o arquivo `manifest.json`

##  Tecnologias

- HTML, CSS, JavaScript
- Firefox WebExtensions API
- browser.storage.local

##  Estrutura do projeto

quick-notes-extension/
├── manifest.json
├── popup.html
├── popup.js
├── popup.css
└── icons/
    └── icon48.png


##  Licença

MIT