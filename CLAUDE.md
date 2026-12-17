# CLAUDE.md — contexto do EcoRobo pra agentes de código

Leia o `README.md` primeiro (propósito, stack, estrutura). Aqui ficam as **regras de trabalho** e as armadilhas.

## Regras do time

- **Sempre abrir PR** pra qualquer entrega. Nada direto na `main`.
- Todo texto que aparece pra pessoa usuária é em **pt-BR**.
- **Nunca** colocar a `GEMINI_API_KEY` (ou qualquer segredo) em código do navegador. A IA passa sempre por `api/analisar-residuo.js`.
- **Não inventar nem trocar assets da AR** (modelos `.glb`, marcadores, `targets.mind`) — são do Miguel. Mexer em `ar/` só pra integração com o app.
- **Não editar o export do GDevelop** em `game/` — é do Nicolas. Export novo = substituir a pasta inteira; a ponte com o app fica em `js/controllers/game.controller.js` (via `gdjs.registerRuntimeScenePostEventsCallback`), não no `game/index.html`. Cenas especiais: `START Scene` (menu) e `Vitória` (fim).
- Sem URLs de imagem externas: placeholders em SVG inline.
- Mudança estrutural grande (trocar router, framework, banco): propor plano e esperar confirmação.
- O aviso de lixo **nunca** pode dizer que "foi enviada": o app só prepara a mensagem e abre o canal oficial.

## Arquitetura em 30 segundos

- SPA vanilla com ES modules, sem build. `js/router.js` busca `pages/x.html` e joga em `#app`, troca o CSS da página (`#page-style`) e dispara `pageChanged`; `js/app.js` chama o controller certo (`pageControllers`).
- Tela nova: ver "Como adicionar uma tela" no README (inclui o `service-worker.js`).
- Firebase via CDN (`https://www.gstatic.com/firebasejs/11.9.1/...`), projeto **`ecorobo-7361a`**. Config em `services/firebase_service.js`.
- Dados entre telas via `sessionStorage`: `gameCategory`, `arCategory`, `catalogItemId`, `experienceOrigin`, `ecorobo_app_state`, `ecorobo_nav_stack`. Sessão em `localStorage["ecorobo_user"]`.
- "Voltar": `navigate(page, { isBack: true })` não empilha; ao voltar de Jogo/AR use `voltarDaExperiencia()`.
- Estatísticas são read-modify-write em `users/{uid}.statistics` (`utils/statistics_helper.js` + `FirestoreService.updateStatistics`).

## Categorias (importante)

- Fonte única: `utils/categories.js`. Compare **sempre** com `normalizarCategoria()` / `mesmaCategoria()`, nunca com string crua.
- Mostrar na tela: `rotuloCategoria()`.
- Firestore guarda o rótulo em `category` (compatível com dados antigos) e, nos itens novos, `categoryKey`.
- O jogo (`GAME_SCENE_BY_CATEGORY`), o quiz e a AR (`MODELOS_POR_CATEGORIA` e `ar/targets/<chave>.mind`) são indexados pela **chave**; a AR normaliza o que recebe do app.

## Segurança

- Dado variável em `innerHTML` → `escaparHtml()` de `utils/html.js` (ou use `textContent`).
- Regras em `firestore.rules` (dono-só). Mudou modelo de dados? Revise as regras e o limite de tamanho da foto.

## Detalhes que pegam

- Fim de linha do repo é **LF**.
- Live Server não roda `api/` → use `npx vercel dev`.
- Service worker é network-first; arquivo novo precisa entrar em `APP_FILES` e o `CACHE_NAME` sobe de versão.
- Ícones da interface: `assets/icons/ui/*.png` usados como máscara CSS (`<span class="ui-icon ui-icon-home">`), cor = `currentColor`. Ícone novo: PNG preto com fundo transparente + classe `.ui-icon-x` em `css/components.css` + `APP_FILES`. A barra de baixo de verdade é `components/footer.html`.
- Fotos são base64 no documento (sem Firebase Storage); o compressor mantém abaixo de ~700 KB.

## Estado atual (dez/2026)

- ✅ IA, catálogo, quiz com nota no perfil, conquistas, Onde descartar, Avisar sobre lixo, login Google, regras, offline.
- ✅ Jogo com as 5 categorias (Praia, Ferro velho, Fundo do Mar, Cidade, Jardim).
- ✅ AR com os modelos e cartões do Miguel. Um `.mind` por categoria porque os cartões são parecidos demais em P&B (ver `ar/PENDENCIAS.md`).
- ⏳ Ícones reais do PWA. Teste em celular real.
