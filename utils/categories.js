/* ==========================================================
   EcoRobo
   Categorias de resíduo (fonte única)
   ----------------------------------------------------------
   Toda a lógica do app compara categorias pela CHAVE canônica
   (plastic, metal, glass, paper, organic). O rótulo em
   português ("Plástico") é só pra mostrar na tela e é o que
   fica gravado no Firestore (campo "category"), como sempre
   foi — então os escaneamentos antigos continuam valendo.

   normalizarCategoria() aceita qualquer variação que possa
   aparecer (rótulo, chave, inglês, sem acento, maiúscula/
   minúscula, espaços) e devolve a chave. Assim, se o Gemini
   responder "plastico" ou "Plastic", nada quebra.

   Pra adicionar uma categoria nova:
   1. Inclua aqui (chave, rótulo, statsKey, CO₂, lixeira).
   2. Inclua o rótulo em CATEGORIAS_VALIDAS no
      api/analisar-residuo.js (lá é a lista que o Gemini pode
      responder).
   3. Se quiser jogo/AR/quiz: GAME_SCENE_BY_CATEGORY
      (utils/constants.js), MODELO_POR_CATEGORIA
      (ar/scripts/ar.js) e js/data/quiz.js.
========================================================== */

export const CATEGORIAS = {

    plastic: {

        chave: "plastic",

        rotulo: "Plástico",

        // Campo contador em StatisticsModel
        statsKey: "plastic",

        // CO₂ economizado por item reciclado, em kg (estimativa
        // educativa, não é um valor cientificamente rigoroso)
        co2: 1.5,

        // Cor da lixeira da coleta seletiva no Brasil
        lixeira: "Vermelho",

        apelidos: ["plastico", "plastic", "plasticos", "pet"]

    },

    metal: {

        chave: "metal",

        rotulo: "Metal",

        statsKey: "metal",

        co2: 2,

        lixeira: "Amarelo",

        apelidos: ["metal", "metais", "aluminio", "lata"]

    },

    glass: {

        chave: "glass",

        rotulo: "Vidro",

        statsKey: "glass",

        co2: 0.3,

        lixeira: "Verde",

        apelidos: ["vidro", "glass", "vidros"]

    },

    paper: {

        chave: "paper",

        rotulo: "Papel",

        statsKey: "paper",

        co2: 0.9,

        lixeira: "Azul",

        apelidos: ["papel", "paper", "papelao", "papeis"]

    },

    organic: {

        chave: "organic",

        rotulo: "Orgânico",

        statsKey: "organic",

        co2: 0.1,

        lixeira: "Marrom",

        apelidos: ["organico", "organic", "organicos"]

    }

};

/* ==========================================================
   Índice "texto normalizado" -> chave, montado uma vez
========================================================== */

function limpar(texto){

    return String(texto ?? "")

        .normalize("NFD")

        .replace(/[̀-ͯ]/g, "")

        .trim()

        .toLowerCase();

}

const INDICE = {};

Object.values(CATEGORIAS).forEach(categoria => {

    [categoria.chave, categoria.rotulo, ...categoria.apelidos]

        .forEach(texto => {

            INDICE[limpar(texto)] = categoria.chave;

        });

});

/* ==========================================================
   API
========================================================== */

/* "Plástico", "plastico", "Plastic", "plastic" -> "plastic".
   Devolve null se não reconhecer. */
export function normalizarCategoria(valor){

    return INDICE[limpar(valor)] || null;

}

/* Dados completos da categoria (ou null) */
export function dadosCategoria(valor){

    const chave = normalizarCategoria(valor);

    return chave ? CATEGORIAS[chave] : null;

}

/* Rótulo oficial em português. Se não reconhecer, devolve o
   próprio valor (pra nunca sumir texto da tela). */
export function rotuloCategoria(valor){

    return dadosCategoria(valor)?.rotulo || String(valor ?? "");

}

/* true se as duas categorias são a mesma, em qualquer grafia */
export function mesmaCategoria(a, b){

    const chaveA = normalizarCategoria(a);

    return chaveA !== null && chaveA === normalizarCategoria(b);

}
