/* ==========================================================
   EcoRobo
   Service Worker
   ----------------------------------------------------------
   Funcionamento offline do EcoRobo.

   • Pré-cache: todas as páginas, estilos, componentes e
     scripts do app ficam guardados na instalação, então a
     navegação entre telas funciona sem internet (incluindo
     "Onde descartar", que é 100% local).
   • Network-first: online, sempre busca a versão mais nova
     (o código muda toda hora); offline, cai pro cache.
   • Fica de fora: /api/ (IA e notícias precisam de rede),
     requisições não-GET e o tráfego do Firestore/Auth.

   ⚠️ Criou página/arquivo novo? Adicione em APP_FILES e
   suba o número do CACHE_NAME.
========================================================== */

const CACHE_NAME = "ecorobo-v4";

const APP_FILES = [

    "./",
    "./index.html",
    "./manifest.json",
    "./assets/icons/icon-192.png",
    "./assets/icons/logo.svg",
    "./assets/icons/ui/home.png",
    "./assets/icons/ui/camera.png",
    "./assets/icons/ui/book-open-cover.png",
    "./assets/icons/ui/box-open.png",
    "./assets/icons/ui/user-robot.png",
    "./assets/icons/ui/door-open.png",
    "./assets/icons/ui/mode-landscape.png",

    // Páginas (carregadas pelo router)
    "./pages/ar.html",
    "./pages/aviso.html",
    "./pages/camera.html",
    "./pages/catalog.html",
    "./pages/descarte.html",
    "./pages/game.html",
    "./pages/home.html",
    "./pages/item-detail.html",
    "./pages/login.html",
    "./pages/profile.html",
    "./pages/register.html",
    "./pages/result.html",

    // Estilos
    "./css/animations.css",
    "./css/ar.css",
    "./css/aviso.css",
    "./css/camera.css",
    "./css/catalog.css",
    "./css/components.css",
    "./css/descarte.css",
    "./css/game.css",
    "./css/home.css",
    "./css/login.css",
    "./css/profile.css",
    "./css/register.css",
    "./css/responsive.css",
    "./css/result.css",
    "./css/style.css",
    "./css/variables.css",

    // Componentes
    "./components/bottom_nav.html",
    "./components/card.html",
    "./components/empty-state.html",
    "./components/footer.html",
    "./components/loader.html",
    "./components/modal.html",
    "./components/navbar.html",

    // Scripts
    "./js/app.js",
    "./js/auth.js",
    "./js/camera.js",
    "./js/catalog.js",
    "./js/components.js",
    "./js/controllers/ar.controller.js",
    "./js/controllers/aviso.controller.js",
    "./js/controllers/camera.controller.js",
    "./js/controllers/catalog.controller.js",
    "./js/controllers/descarte.controller.js",
    "./js/controllers/game.controller.js",
    "./js/controllers/home.controller.js",
    "./js/controllers/item-detail.controller.js",
    "./js/controllers/login.controller.js",
    "./js/controllers/profile.controller.js",
    "./js/controllers/register.controller.js",
    "./js/controllers/result.controller.js",
    "./js/data/pontos_descarte.js",
    "./js/data/quiz.js",
    "./js/experiencias.js",
    "./js/firebase.js",
    "./js/game.js",
    "./js/gemini.js",
    "./js/mock/news.mock.js",
    "./js/navigation.js",
    "./js/profile.js",
    "./js/quiz.js",
    "./js/router.js",
    "./js/state/app_state.js",
    "./js/storage.js",
    "./js/theme.js",
    "./js/utils.js",
    "./models/achievement.model.js",
    "./models/game.model.js",
    "./models/statistics.model.js",
    "./models/user.model.js",
    "./models/waste.model.js",
    "./services/api_service.js",
    "./services/camera.service.js",
    "./services/firebase_service.js",
    "./services/firestore_service.js",
    "./services/gemini_service.js",
    "./services/storage_service.js",
    "./utils/categories.js",
    "./utils/constants.js",
    "./utils/date.js",
    "./utils/format.js",
    "./utils/helpers.js",
    "./utils/html.js",
    "./utils/image_compressor.js",
    "./utils/statistics_helper.js",
    "./utils/validators.js",

];

/* Origens externas que vale guardar (SDK do Firebase e
   fontes). Firestore/Auth (googleapis.com) NÃO entram:
   são dados vivos e streaming. */
const ORIGENS_CACHEAVEIS = [

    "https://www.gstatic.com",
    "https://fonts.googleapis.com",
    "https://fonts.gstatic.com"

];

/* ==========================================================
   Instalação

   Cada arquivo é guardado separado: se um faltar (404), os
   outros entram mesmo assim — cache.addAll() falharia tudo.
========================================================== */

self.addEventListener("install", event => {

    self.skipWaiting();

    event.waitUntil(

        caches.open(CACHE_NAME).then(cache =>

            Promise.allSettled(

                APP_FILES.map(arquivo =>

                    cache.add(arquivo).catch(erro => {

                        console.warn("[SW] Não deu pra guardar", arquivo, erro);

                    })

                )

            )

        )

    );

});

/* ==========================================================
   Ativação: apaga caches de versões antigas
========================================================== */

self.addEventListener("activate", event => {

    event.waitUntil(

        caches.keys()

            .then(keys => Promise.all(

                keys

                    .filter(key => key !== CACHE_NAME)

                    .map(key => caches.delete(key))

            ))

            .then(() => self.clients.claim())

    );

});

/* ==========================================================
   Requisições (network-first)

   Histórico: a estratégia antiga era cache-first com
   CACHE_NAME fixo, e arquivos ficavam presos em versões
   velhas (bug da Rodada 6). Por isso network-first.
========================================================== */

function podeGuardar(request){

    const url = new URL(request.url);

    if(url.origin === self.location.origin){

        return !url.pathname.startsWith("/api/");

    }

    return ORIGENS_CACHEAVEIS.includes(url.origin);

}

self.addEventListener("fetch", event => {

    // Cache API só guarda GET; o resto passa direto
    if(event.request.method !== "GET" || !podeGuardar(event.request)){

        return;

    }

    event.respondWith(

        fetch(event.request)

            .then(response => {

                // Só guarda resposta boa (nada de 404/500 no cache)
                if(response.ok){

                    const copia = response.clone();

                    caches.open(CACHE_NAME)

                        .then(cache => cache.put(event.request, copia));

                }

                return response;

            })

            .catch(async () => {

                const emCache = await caches.match(event.request);

                if(emCache){

                    return emCache;

                }

                // Offline abrindo o app por outra URL: entrega o shell
                if(event.request.mode === "navigate"){

                    return caches.match("./index.html");

                }

                return Response.error();

            })

    );

});
