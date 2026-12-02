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

    navigate,
    getCurrentPage

}

from

"./router.js";

import {

    popPage

}

from

"./navigation.js";

import {

    rotuloCategoria

}

from

"../utils/categories.js";

/* ==========================================================
   De onde a pessoa abriu o Jogo/AR

   Quem veio do Detalhe do item (Catálogo) volta pra ele.
   Quem veio do Resultado volta pra Home: voltar pro Resultado
   tentaria analisar a foto de novo (ela já foi consumida) e
   mostraria erro.
========================================================== */

const ORIGEM_KEY = "experienceOrigin";

export function voltarDaExperiencia(){

    const origem = sessionStorage.getItem(ORIGEM_KEY);

    sessionStorage.removeItem(ORIGEM_KEY);

    // Funciona como um "voltar" de verdade: tira da pilha a
    // página de onde a pessoa veio (empilhada ao abrir o
    // Jogo/AR) e navega com isBack, pra NÃO empilhar o Jogo/AR.
    // Sem isso, o "←" do Detalhe levava de volta pro Jogo
    // (bug da 2ª rodada de testes, 02/12/2026).
    popPage();

    navigate(

        origem === "itemDetail" ? "itemDetail" : "home",

        { isBack: true }

    );

}

export function configurarBotoesExperiencia(categoriaRecebida){

    const origem = getCurrentPage();

    // Rótulo oficial ("Plástico"), seja qual for a grafia que
    // chegou — é o que o MODELO_POR_CATEGORIA da AR espera
    const category = rotuloCategoria(categoriaRecebida);

    ligar("btnGame", () => {

        // Lido e apagado por game.controller.js
        sessionStorage.setItem("gameCategory", category);

        sessionStorage.setItem(ORIGEM_KEY, origem);

        navigate("game");

    });

    ligar("btnAr", () => {

        // Lido e apagado por ar.controller.js
        sessionStorage.setItem("arCategory", category);

        sessionStorage.setItem(ORIGEM_KEY, origem);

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
