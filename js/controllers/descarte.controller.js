/* ==========================================================
   EcoRobo
   Onde Descartar Controller
   ----------------------------------------------------------
   Lista os pontos de descarte de js/data/pontos_descarte.js
   com busca e filtro por tipo. Sem mapa embutido por enquanto
   (a planilha não tem latitude/longitude): cada ponto tem um
   botão "Como chegar" que abre o Google Maps com o endereço.
========================================================== */

import {

    renderNavbar,
    renderFooter

}

from

"../components.js";

import {

    PONTOS_DESCARTE,
    PONTOS_ATUALIZADOS_EM

}

from

"../data/pontos_descarte.js";

/* ==========================================================
   Tipos (filtros)
========================================================== */

const TIPOS = {

    todos: { rotulo: "Todos", icone: "♻️" },

    ecoponto: { rotulo: "Ecopontos", icone: "🏭" },

    pilhas: { rotulo: "Pilhas e baterias", icone: "🔋" },

    eletronicos: { rotulo: "Eletrônicos", icone: "💻" }

};

let filtroAtual = "todos";

let buscaAtual = "";

/* ==========================================================
   Inicialização
========================================================== */

export async function initDescarteController(){

    filtroAtual = "todos";

    buscaAtual = "";

    await renderNavbar({ showBack: true });

    await renderFooter();

    const data = document.getElementById("descarteData");

    if(data){

        data.textContent = PONTOS_ATUALIZADOS_EM;

    }

    renderizarFiltros();

    document

        .getElementById("descarteBusca")

        ?.addEventListener("input", (event) => {

            buscaAtual = event.target.value;

            renderizarLista();

        });

    renderizarLista();

}

/* ==========================================================
   Filtros
========================================================== */

function renderizarFiltros(){

    const container = document.getElementById("descarteFiltros");

    if(!container){

        return;

    }

    container.replaceChildren(

        ...Object.entries(TIPOS).map(([chave, tipo]) => {

            const botao = criar("button", "descarte-chip", `${tipo.icone} ${tipo.rotulo}`);

            botao.type = "button";

            botao.setAttribute("role", "tab");

            botao.dataset.tipo = chave;

            botao.addEventListener("click", () => {

                filtroAtual = chave;

                atualizarChipsAtivos();

                renderizarLista();

            });

            return botao;

        })

    );

    atualizarChipsAtivos();

}

function atualizarChipsAtivos(){

    document.querySelectorAll(".descarte-chip").forEach(chip => {

        const ativo = chip.dataset.tipo === filtroAtual;

        chip.classList.toggle("active", ativo);

        chip.setAttribute("aria-selected", String(ativo));

    });

}

/* ==========================================================
   Lista
========================================================== */

function renderizarLista(){

    const lista = document.getElementById("descarteLista");

    const contagem = document.getElementById("descarteContagem");

    if(!lista){

        return;

    }

    const termo = normalizar(buscaAtual.trim());

    const pontos = PONTOS_DESCARTE.filter(ponto => {

        if(filtroAtual !== "todos" && ponto.tipo !== filtroAtual){

            return false;

        }

        if(!termo){

            return true;

        }

        return normalizar(

            `${ponto.nome} ${ponto.endereco} ${ponto.materiais}`

        ).includes(termo);

    });

    if(contagem){

        contagem.textContent =

            pontos.length === 1

            ? "1 ponto encontrado"

            : `${pontos.length} pontos encontrados`;

    }

    if(pontos.length === 0){

        lista.replaceChildren(

            criar("p", "descarte-vazio", "Nenhum ponto encontrado 😕 Tente outra busca ou filtro.")

        );

        return;

    }

    lista.replaceChildren(...pontos.map(criarCard));

}

/* ==========================================================
   Card de um ponto

   Montado com textContent: os textos vêm de um arquivo do
   próprio projeto, mas assim fica seguro mesmo se um dia
   vierem do Firestore.
========================================================== */

function criarCard(ponto){

    const tipo = TIPOS[ponto.tipo] || TIPOS.todos;

    const card = criar("article", "descarte-card");

    const badge = criar("span", `descarte-badge tipo-${ponto.tipo}`, `${tipo.icone} ${tipo.rotulo}`);

    const titulo = criar("h3", "", ponto.nome);

    const endereco = criar("p", "descarte-endereco", `📍 ${ponto.endereco} · ${ponto.cidade}/${ponto.estado}`);

    const materiais = linha("Recebe", ponto.materiais);

    const horario = linha("Horário", ponto.horario);

    const detalhes = criar("details", "descarte-detalhes");

    detalhes.append(

        criar("summary", "", "Orientações"),

        criar("p", "", ponto.orientacoes)

    );

    const acoes = criar("div", "descarte-acoes");

    const comoChegar = link(

        "🗺️ Como chegar",

        "https://www.google.com/maps/search/?api=1&query=" +

        encodeURIComponent(`${ponto.endereco}, ${ponto.cidade} - ${ponto.estado}`),

        "descarte-botao primario"

    );

    acoes.append(comoChegar, ...criarLinksContato(ponto.contato));

    const fonte = link("Fonte oficial ↗", ponto.fonte, "descarte-link pequeno");

    card.append(badge, titulo, endereco, materiais, horario, detalhes, acoes, fonte);

    return card;

}

function linha(rotulo, texto){

    const p = criar("p", "descarte-linha");

    p.append(criar("strong", "", `${rotulo}: `), document.createTextNode(texto));

    return p;

}

/* ==========================================================
   Contato

   Transforma cada telefone do texto em um botão: "tel:" pra
   ligar, ou WhatsApp quando o texto diz "WhatsApp" logo antes
   do número. Ex.: "(11) 4193-2620 | WhatsApp (11) 9 4222-2043"
========================================================== */

function criarLinksContato(contato = ""){

    const regex = /(WhatsApp\s*)?\((\d{2})\)\s*([\d ]{4,6}-\d{4})/gi;

    const links = [];

    for(const match of contato.matchAll(regex)){

        const ehWhats = Boolean(match[1]);

        const digitos = (match[2] + match[3]).replace(/\D/g, "");

        const numero = `(${match[2]}) ${match[3]}`;

        links.push(

            ehWhats

            ? link(`💬 WhatsApp`, `https://wa.me/55${digitos}`, "descarte-botao")

            : link(`📞 ${numero}`, `tel:+55${digitos}`, "descarte-botao")

        );

    }

    return links;

}

/* ==========================================================
   Utilitários
========================================================== */

function link(texto, href, classe){

    const a = criar("a", classe, texto);

    a.href = href;

    if(href.startsWith("http")){

        a.target = "_blank";

        a.rel = "noopener noreferrer";

    }

    return a;

}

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

/* Busca sem diferenciar acento/maiúscula ("orgânico" acha "organico") */
function normalizar(texto){

    return texto

        .normalize("NFD")

        .replace(/[̀-ͯ]/g, "")

        .toLowerCase();

}
