# 🌱 EcoRobo

> Aprenda a reciclar e cuide da sua cidade: fotografe um resíduo, a IA diz o que é e onde descartar, e você aprende jogando.

![Status](https://img.shields.io/badge/status-em%20desenvolvimento-green)
![License](https://img.shields.io/badge/license-MIT-orange)

---

## 📖 O que é

O **EcoRobo** é um app web (PWA) de educação ambiental pensado pra Barueri/SP. Ele tem dois propósitos:

1. **Ensinar reciclagem** — a pessoa fotografa um resíduo, a IA (Google Gemini) identifica a categoria, mostra a lixeira certa, tempo de decomposição e dicas, e libera um **quiz**, um **minijogo** e uma experiência de **Realidade Aumentada**.
2. **Cuidar da cidade** — mostra **onde descartar** (ecopontos e pontos de coleta de Barueri) e ajuda a **avisar a Prefeitura sobre lixo na rua**, montando a mensagem pronta pros canais oficiais da Ouvidoria (OUV Barueri).

> ⚠️ O EcoRobo **não envia** a denúncia: ele prepara a mensagem e abre o canal oficial. Nunca dizemos que foi enviada.

---

## ✨ Funcionalidades

| Tela | O que faz |
|---|---|
| **Login / Cadastro** | E-mail e senha ou Google (Firebase Auth) |
| **Home** | Boas-vindas, estatísticas, atalhos "Cuide da sua cidade", últimos escaneamentos, notícias ambientais (G1, sorteadas a cada recarga) |
| **Câmera → Resultado** | Foto comprimida no navegador → `POST /api/analisar-residuo` → categoria, lixeira, decomposição, dicas, quiz e botões de Jogo/AR |
| **Quiz** | 3 perguntas sorteadas (de 5) por categoria; a nota vai pro perfil |
| **Catálogo / Detalhe** | Tudo que a pessoa já escaneou, com filtro por categoria |
| **Jogo** | Minijogo GDevelop (iframe) — abre direto na fase da categoria |
| **Realidade Aumentada** | MindAR (iframe) com modelo 3D sobre um marcador |
| **Onde descartar** | 27 pontos de Barueri (ecopontos, pilhas, eletrônicos), busca, filtros, "Como chegar" |
| **Avisar sobre lixo** | Formulário → mensagem pronta → OUV, WhatsApp, e-mail, telefone ou compartilhar |
| **Perfil** | Estatísticas, conquistas, nota do quiz, tema claro/escuro |

Funciona **offline** pra navegação (service worker com pré-cache); IA, notícias e Firestore precisam de internet.

---

## 🧱 Stack

- **Front-end:** HTML, CSS e JavaScript puro (ES modules), SPA sem framework e sem build
- **Back-end:** funções serverless da **Vercel** em `api/`
  - `api/analisar-residuo.js` — proxy pro Gemini (`gemini-2.5-flash`); a chave fica só no servidor
  - `api/noticias.js` — RSS do G1 com cache de 10 min
- **Firebase** (projeto `ecorobo-7361a`, SDK via CDN gstatic 11.9.1): Auth + Firestore (plano Spark, **sem Storage** — fotos vão em base64 no próprio documento)
- **Jogos:** GDevelop exportado em HTML5 (`game/`)
- **AR:** MindAR + Three.js (`ar/`)

---

## 🗂 Estrutura

```
index.html            shell da SPA (#app) + registro do service worker
service-worker.js     cache offline (network-first + pré-cache)
manifest.json         PWA
pages/*.html          conteúdo de cada tela (carregado pelo router)
css/*.css             um CSS por tela + style/variables/components
components/*.html     navbar, bottom nav, loader...
js/
  app.js              inicialização + mapa página → controller
  router.js           rotas, CSS por página, páginas protegidas
  navigation.js       pilha do botão "voltar" (sessionStorage)
  controllers/        um controller por tela (initXController)
  data/               quiz.js, pontos_descarte.js (dados locais)
  quiz.js             componente do quiz
  experiencias.js     botões Jogo/AR + voltar pra origem certa
  state/app_state.js  cache de usuário/catálogo na sessão
models/               UserModel, WasteModel, StatisticsModel...
services/             firebase_service, firestore_service, gemini_service...
utils/
  categories.js       ⭐ fonte única das categorias
  html.js             escaparHtml()
  constants.js        conquistas, cenas do jogo...
  statistics_helper.js
api/                  funções serverless (Vercel)
ar/                   AR do Miguel (MindAR)
game/                 export do GDevelop
firestore.rules       regras de segurança
firestore.indexes.json
```

### Como adicionar uma tela

1. `pages/x.html` + `css/x.css`
2. `js/controllers/x.controller.js` exportando `initXController`
3. Rota e CSS em `js/router.js` (e em `protectedPages` se exigir login)
4. Registrar em `pageControllers` no `js/app.js`
5. Incluir os arquivos em `APP_FILES` no `service-worker.js` e subir o `CACHE_NAME`

---

## ♻️ Categorias

Fonte única: **`utils/categories.js`**. Toda comparação usa a **chave canônica** (`plastic`, `metal`, `glass`, `paper`, `organic`); o rótulo em português (`Plástico`...) é só pra tela e é o que fica salvo no campo `category` do Firestore (itens novos também ganham `categoryKey`).

| Chave | Rótulo | Lixeira | CO₂/item* | Jogo |
|---|---|---|---|---|
| `plastic` | Plástico | Vermelho | 1,5 kg | Praia |
| `metal` | Metal | Amarelo | 2 kg | Ferro velho |
| `glass` | Vidro | Verde | 0,3 kg | Fundo do Mar |
| `paper` | Papel | Azul | 0,9 kg | *(falta)* |
| `organic` | Orgânico | Marrom | 0,1 kg | *(falta)* |

\* estimativa educativa.

`normalizarCategoria()` aceita qualquer grafia ("plastico", "Plastic", "PLÁSTICO") — se o Gemini variar, nada quebra.

**Categoria nova:** `utils/categories.js` → `CATEGORIAS_VALIDAS` em `api/analisar-residuo.js` → (opcional) `GAME_SCENE_BY_CATEGORY`, `MODELO_POR_CATEGORIA` em `ar/scripts/ar.js` e `js/data/quiz.js`.

---

## 🔥 Firebase

- **Coleções:** `users/{uid}` (perfil + `statistics` + configurações), `wastes/{id}` e `games/{id}` (com campo `userId`)
- **Regras** (`firestore.rules`): cada pessoa só lê/escreve os próprios dados; foto até ~1 MB; o resto é negado
- **Índices** (`firestore.indexes.json`): `userId` + `createdAt desc` em `wastes` e `games`

Publicar regras e índices:

```bash
npx firebase-tools deploy --only firestore:rules,firestore:indexes
```

No Console: ative **E-mail/senha** e **Google** em *Authentication → Sign-in method* e adicione o domínio da Vercel (e `localhost`) em *Authorized domains*.

---

## ⚙️ Rodando o projeto

1. Gere uma chave em [aistudio.google.com/apikey](https://aistudio.google.com/apikey)
2. Copie `.env.example` → `.env` e preencha `GEMINI_API_KEY` (nunca commitar)
3. Rode com backend de verdade:

```bash
npx vercel dev
```

> ❌ **Live Server / preview estático não funciona** pra IA: ele não executa `api/` e o `POST` dá 405.

**Deploy:** importe o repo na [Vercel](https://vercel.com) e adicione `GEMINI_API_KEY` em *Environment Variables*. Não tem passo de build.

---

## 👥 Time

| Pessoa | Frente |
|---|---|
| **May** | Programação e melhorias do app |
| **Nicolas** | Jogos (GDevelop) |
| **Miguel** | Realidade Aumentada (ver `ar/PENDENCIAS.md`) |
| **Vinicius** | Conteúdo e comunidade (pontos de descarte, textos) |

---

## 🚧 Próximos passos

- Fases de **Papel** e **Orgânico** no jogo
- **5 marcadores + 5 modelos `.glb`** na AR (hoje só o de teste)
- Ícones reais do PWA
- Confirmar horários dos ecopontos
- Testes em celular de verdade (câmera, toque, AR com `ar/marcador-teste.png`)

---

## 📄 Licença

MIT — ver [LICENSE](LICENSE).
