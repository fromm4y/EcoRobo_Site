/* ==========================================================
   EcoRobo
   Game Controller

   Responsável por controlar a tela do Minigame (jogo
   exportado do GDevelop, pasta game/, rodando num iframe).

   Ponte com o jogo (instalada PELO APP, de fora do iframe)
   ----------------------------------------------------------
   O jogo é da mesma origem, então o app acessa o "gdjs" de
   dentro do iframe e registra um callback que roda a cada
   quadro (registerRuntimeScenePostEventsCallback, API pública
   do GDevelop). Com isso:
   • esconde o "Abrindo minijogo..." quando a 1ª cena roda;
   • pula o menu (START Scene) direto pra fase da categoria;
   • percebe o fim da partida (cena "Vitória", ou volta pro
     menu) e conta +1 jogo nas estatísticas.

   Por que não dentro de game/index.html? Antes era assim, e
   toda reexportação do GDevelop apagava a ponte e travava a
   tela (Rodada 23 e export de 14/12/2026). Agora a pasta game/
   pode ser substituída inteira pelo export novo, sem edição.
========================================================== */

import {

    renderNavbar

}

from

"../components.js";

import {

    getCurrentUser

}

from

"../auth.js";

import FirestoreService

from

"../../services/firestore_service.js";

import StatisticsModel

from

"../../models/statistics.model.js";

import {

    setAppState

}

from

"../state/app_state.js";

import {

    GAME_SCENE_BY_CATEGORY

}

from

"../../utils/constants.js";

import {

    voltarDaExperiencia

}

from

"../experiencias.js";

import {

    normalizarCategoria,
    rotuloCategoria

}

from

"../../utils/categories.js";

/* ==========================================================
   Chave usada pra passar a categoria escaneada da tela de
   Resultado pra essa tela (mesmo padrão de sessionStorage já
   usado pra "selectedImage" — dado de uso único, uma tela
   escreve e a próxima lê e apaga).
========================================================== */

const CATEGORIA_KEY = "gameCategory";

/* ==========================================================
   Inicialização
========================================================== */

export async function initGameController(){

    // Voltar leva pro Detalhe do item (se veio do Catálogo) ou
    // pra Home (se veio do Resultado) — ver experiencias.js.
    await renderNavbar({

        showBack: true,

        onBack: voltarDaExperiencia

    });

    // Sem a barra de navegação de baixo nesta tela: ela é fixa
    // e cobria o joystick do jogo (relatório de testes de
    // 02/12/2026). Pra sair, a pessoa usa o "←" do topo.

    carregarJogo();

}

/* ==========================================================
   Nomes de cena com significado especial no projeto GDevelop
   (conferir em game/data.js a cada reexportação)
========================================================== */

const CENA_MENU = "START Scene";

const CENA_VITORIA = "Vitória";

/* ==========================================================
   Carrega o jogo
========================================================== */

function carregarJogo(){

    const categoria = sessionStorage.getItem(CATEGORIA_KEY);

    sessionStorage.removeItem(CATEGORIA_KEY);

    const cena = GAME_SCENE_BY_CATEGORY[normalizarCategoria(categoria)];

    atualizarSubtitulo(categoria, cena);

    const iframe = document.getElementById("gameFrame");

    if(!iframe){

        return;

    }

    // "Jogar de novo" recarrega o jogo na mesma fase
    const botaoDeNovo = document.getElementById("gameReplay");

    if(botaoDeNovo){

        botaoDeNovo.onclick = () => abrirJogo(iframe, cena, categoria);

    }

    abrirJogo(iframe, cena, categoria);

}

function abrirJogo(iframe, cena, categoria){

    document.getElementById("gameLoadingOverlay")?.classList.remove("hidden");

    document.getElementById("gameEnd")?.classList.add("hidden");

    iframe.addEventListener(

        "load",

        () => instalarPonte(iframe, cena, categoria),

        { once: true }

    );

    // Força recarregar mesmo se o src for igual (Jogar de novo)
    iframe.src = "about:blank";

    iframe.src = "game/index.html";

}

/* ==========================================================
   Ponte (ver cabeçalho do arquivo)
========================================================== */

function instalarPonte(iframe, cena, categoria){

    let janela;

    try{

        janela = iframe.contentWindow;

    }

    catch(erro){

        janela = null;

    }

    const gdjs = janela?.gdjs;

    if(typeof gdjs?.registerRuntimeScenePostEventsCallback !== "function"){

        // Jogo abre do mesmo jeito; só não pula pra fase certa
        console.warn("[EcoRobo] Não deu pra conectar no jogo (gdjs indisponível).");

        esconderLoadingOverlay();

        return;

    }

    let comecou = false;

    let ultimaCena = null;

    let estaNumaFase = false;

    gdjs.registerRuntimeScenePostEventsCallback(runtimeScene => {

        const nome = runtimeScene.getName();

        if(!comecou){

            comecou = true;

            esconderLoadingOverlay();

            if(cena && nome === CENA_MENU){

                // Fora do quadro atual: trocar de cena no meio
                // do próprio callback da cena é arriscado
                janela.setTimeout(() => {

                    try{

                        runtimeScene.getGame().getSceneStack().replace(cena);

                    }

                    catch(erro){

                        console.error("[EcoRobo] Não deu pra abrir a fase", cena, erro);

                    }

                }, 0);

            }

        }

        if(nome === ultimaCena){

            return;

        }

        ultimaCena = nome;

        if(nome === CENA_VITORIA || nome === CENA_MENU){

            if(estaNumaFase){

                estaNumaFase = false;

                aoTerminarPartida(nome === CENA_VITORIA, categoria);

            }

            return;

        }

        estaNumaFase = true;

    });

}

function aoTerminarPartida(venceu, categoria){

    registrarPartidaJogada(categoria).catch(erro => {

        console.error("[EcoRobo] Erro ao salvar a partida", erro);

    });

    // Na Vitória o jogo para (não tem botão lá dentro), então
    // o app oferece jogar de novo
    if(venceu){

        const fim = document.getElementById("gameEnd");

        fim?.classList.remove("hidden");

        fim?.scrollIntoView({ behavior: "smooth", block: "nearest" });

    }

}

/* ==========================================================
   Esconde o overlay de carregamento (que cobre tanto o
   carregamento inicial quanto a splash padrão do GDevelop).
========================================================== */

function esconderLoadingOverlay(){

    document

        .getElementById("gameLoadingOverlay")

        ?.classList.add("hidden");

}

/* ==========================================================
   Subtítulo da tela
========================================================== */

function atualizarSubtitulo(categoria, cena){

    const subtitulo = document.getElementById("gameSubtitle");

    if(!subtitulo){

        return;

    }

    // As fases ficam DENTRO do jogo (iframe), não num menu do
    // app — por isso "na tela do jogo".
    subtitulo.textContent =

        cena

        ? `Minijogo: ${rotuloCategoria(categoria)}`

        : categoria

        ? `Ainda não tem fase de ${rotuloCategoria(categoria)}. Escolha outra fase na tela do jogo 👇`

        : "Escolha uma fase na tela do jogo 👇";

}

/* ==========================================================
   Registrar Partida Jogada

   Incrementa totalGames nas estatísticas do usuário — mesma
   fonte que a Home e o Perfil já leem (Firestore + cache
   local do app_state). Os minijogos ainda não têm uma
   condição clara de vitória/derrota dentro do GDevelop, então
   cada partida que chega na Vitória (ou volta pro menu)
   conta igual, independente de pontuação.
========================================================== */

async function registrarPartidaJogada(){

    const usuario = getCurrentUser();

    if(!usuario){

        return;

    }

    const dadosUsuario = await FirestoreService.getUserData(usuario.uid);

    const statistics =
        dadosUsuario?.statistics || new StatisticsModel();

    statistics.totalGames = (statistics.totalGames || 0) + 1;

    await FirestoreService.updateStatistics(usuario.uid, statistics);

    setAppState({ statistics });

}
