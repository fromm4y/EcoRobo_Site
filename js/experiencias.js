/* ==========================================================
   EcoRobo
   Botões de experiência: Jogo + Realidade Aumentada
   ----------------------------------------------------------
   Toda categoria tem as DUAS experiências (decisão de
   02/12/2026 — antes era uma OU outra, via GAME_CATEGORIES).

   Usado pela tela de Resultado e pelo Detalhe do item.

   Enquanto uma categoria ainda não tem cena própria no jogo
   (ver GAME_SCENE_BY_CATEGORY), game.controller.js abre o
   menu do jogo pra pessoa escolher um minijogo.
========================================================== */

import {

    navigate

}

from

"./router.js";

export function configurarBotoesExperiencia(category){

    ligar("btnGame", () => {

        // Lido e apagado por game.controller.js
        sessionStorage.setItem("gameCategory", category);

        navigate("game");

    });

    ligar("btnAr", () => {

        // Lido e apagado por ar.controller.js
        sessionStorage.setItem("arCategory", category);

        navigate("ar");

    });

}

function ligar(id, acao){

    const botao = document.getElementById(id);

    if(!botao){

        return;

    }

    // onclick (e não addEventListener) pra nunca acumular
    // listeners se a função for chamada de novo na mesma tela
    botao.onclick = acao;

}
