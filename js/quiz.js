/* ==========================================================
   EcoRobo
   Quiz pós-escaneamento
   ----------------------------------------------------------
   Monta um mini quiz (QUIZ_PERGUNTAS_POR_RODADA perguntas
   sorteadas da categoria do resíduo) dentro de um container
   da página. Usado por result.controller.js.

   Tudo é montado com textContent (nunca innerHTML com dado
   variável), então não há risco de injeção de HTML.

   opcoes.aoTerminar({ categoria, acertos, total }) é chamado
   ao fim de cada rodada (usado pra salvar a nota no perfil).
========================================================== */

import {

    QUIZ_POR_CATEGORIA,
    QUIZ_PERGUNTAS_POR_RODADA

}

from

"./data/quiz.js";

import {

    normalizarCategoria

}

from

"../utils/categories.js";

/* ==========================================================
   Ponto de entrada

   Retorna false (e esconde o container) se a categoria não
   tiver perguntas cadastradas.
========================================================== */

export function iniciarQuiz(container, categoria, opcoes = {}){

    if(!container){

        return false;

    }

    const banco = QUIZ_POR_CATEGORIA[normalizarCategoria(categoria)];

    if(!banco || banco.length === 0){

        container.classList.add("hidden");

        return false;

    }

    container.classList.remove("hidden");

    container._aoTerminar = opcoes.aoTerminar;

    novaRodada(container, categoria, banco);

    return true;

}

/* ==========================================================
   Rodada
========================================================== */

function novaRodada(container, categoria, banco){

    const perguntas = embaralhar(banco)

        .slice(0, QUIZ_PERGUNTAS_POR_RODADA)

        .map(prepararPergunta);

    const estado = {

        perguntas,

        atual: 0,

        acertos: 0

    };

    renderizarPergunta(container, categoria, banco, estado);

}

/* Embaralha as alternativas e recalcula o índice da correta,
   pra resposta certa não ficar sempre na mesma posição. */
function prepararPergunta(original){

    const opcoes = embaralhar(

        original.opcoes.map((texto, indice) => ({

            texto,

            correta: indice === original.correta

        }))

    );

    return {

        pergunta: original.pergunta,

        explicacao: original.explicacao,

        opcoes

    };

}

/* ==========================================================
   Pergunta
========================================================== */

function renderizarPergunta(container, categoria, banco, estado){

    const item = estado.perguntas[estado.atual];

    const total = estado.perguntas.length;

    container.replaceChildren();

    container.append(

        criar("h3", "", "🧠 Teste seu conhecimento"),

        criar("span", "quiz-progress", `Pergunta ${estado.atual + 1} de ${total}`),

        criar("p", "quiz-question", item.pergunta)

    );

    const lista = criar("div", "quiz-options");

    const feedback = criar("div", "quiz-feedback hidden");

    item.opcoes.forEach(opcao => {

        const botao = criar("button", "quiz-option", opcao.texto);

        botao.type = "button";

        botao.addEventListener("click", () => {

            responder(botao, opcao, lista, feedback, item, () => {

                estado.atual++;

                if(estado.atual < total){

                    renderizarPergunta(container, categoria, banco, estado);

                }

                else{

                    renderizarFinal(container, categoria, banco, estado);

                }

            }, estado, total);

        });

        lista.append(botao);

    });

    container.append(lista, feedback);

}

/* ==========================================================
   Resposta
========================================================== */

function responder(botao, opcao, lista, feedback, item, avancar, estado, total){

    // Trava todas as alternativas e mostra qual era a certa
    lista.querySelectorAll(".quiz-option").forEach((b, indice) => {

        b.disabled = true;

        if(item.opcoes[indice].correta){

            b.classList.add("correct");

        }

    });

    if(opcao.correta){

        estado.acertos++;

    }

    else{

        botao.classList.add("wrong");

    }

    const ultima = estado.atual + 1 >= total;

    const botaoProxima = criar(

        "button",

        "primary-button",

        ultima ? "Ver resultado" : "Próxima pergunta →"

    );

    botaoProxima.type = "button";

    botaoProxima.addEventListener("click", avancar);

    feedback.replaceChildren(

        criar("strong", "", opcao.correta ? "✅ Acertou!" : "❌ Quase!"),

        criar("p", "", item.explicacao),

        botaoProxima

    );

    feedback.classList.remove("hidden");

    feedback.classList.toggle("is-correct", opcao.correta);

    feedback.classList.toggle("is-wrong", !opcao.correta);

    feedback.scrollIntoView({ behavior: "smooth", block: "nearest" });

}

/* ==========================================================
   Resultado final
========================================================== */

function renderizarFinal(container, categoria, banco, estado){

    const total = estado.perguntas.length;

    const { acertos } = estado;

    if(typeof container._aoTerminar === "function"){

        container._aoTerminar({ categoria, acertos, total });

    }

    const mensagem =

        acertos === total

        ? "Mandou muito! Você é fera em reciclagem 🌟"

        : acertos >= Math.ceil(total / 2)

        ? "Muito bem! Tá no caminho certo 🌱"

        : "Bora tentar de novo? Cada resposta ensina algo novo 💚";

    const botaoRefazer = criar("button", "secondary-button", "🔄 Refazer quiz");

    botaoRefazer.type = "button";

    botaoRefazer.addEventListener("click", () => {

        novaRodada(container, categoria, banco);

    });

    container.replaceChildren(

        criar("h3", "", "🧠 Teste seu conhecimento"),

        criar("p", "quiz-score", `${acertos} de ${total}`),

        criar("p", "quiz-final-message", mensagem),

        botaoRefazer

    );

}

/* ==========================================================
   Utilitários
========================================================== */

function criar(tag, classe = "", texto = ""){

    const el = document.createElement(tag);

    if(classe){

        el.className = classe;

    }

    if(texto){

        el.textContent = texto;

    }

    return el;

}

function embaralhar(lista){

    const copia = [...lista];

    for(let i = copia.length - 1; i > 0; i--){

        const j = Math.floor(Math.random() * (i + 1));

        [copia[i], copia[j]] = [copia[j], copia[i]];

    }

    return copia;

}
