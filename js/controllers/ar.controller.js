/* ==========================================================
   EcoRobo
   AR Controller

   Responsável por controlar a tela de Realidade Aumentada
   (protótipo MindAR, pasta ar/, rodando num iframe).

   MODO DE TESTE (Rodada 20): o marcador (ar/targets.mind) e o
   modelo 3D (ar/modelos/cansScaleUpdate.glb) são placeholders
   — servem só pra validar que a integração funciona de ponta a
   ponta. Ver ar/PENDENCIAS.md pro que falta pra virar a versão
   final.

   Comunicação com a experiência AR via postMessage (mesmo
   padrão do jogo — ver game.controller.js e ar/scripts/ar.js):

   App -> AR
     { ecoRoboCategory: "Metal" }        diz qual categoria de
                                          resíduo foi escaneada

   AR -> App
     { ecoRoboStatus: "ready" }          script carregado,
                                         pronto pra receber a
                                         categoria
     { ecoRoboStatus: "cameraReady" }    câmera já está de pé
                                         e o modelo foi
                                         posicionado
     { ecoRoboStatus: "targetFound" }    marcador reconhecido
     { ecoRoboStatus: "targetLost" }     marcador perdido
========================================================== */

import {

    renderNavbar,
    renderFooter

}

from

"../components.js";

import {

    voltarDaExperiencia

}

from

"../experiencias.js";

/* ==========================================================
   Chave usada pra passar a categoria escaneada da tela de
   Resultado/Detalhes do Item pra essa tela (mesmo padrão de
   sessionStorage já usado pra "gameCategory").
========================================================== */

const CATEGORIA_KEY = "arCategory";

/* ==========================================================
   Listener de mensagens da experiência AR atualmente ativo —
   guardado num módulo (não local à função) pelo mesmo motivo
   já corrigido em game.controller.js: sem isso, cada visita a
   essa tela empilharia um novo listener em "window" (que nunca
   é recriado entre navegações), com listeners antigos vivos
   referenciando um iframe já destruído.
========================================================== */

let listenerDeMensagemAtivo = null;

document.addEventListener("pageChanged", (event) => {

    if(event.detail !== "ar"){

        removerListenerDeMensagem();

    }

});

/* ==========================================================
   Inicialização
========================================================== */

export async function initArController(){

    // Voltar leva pro Detalhe do item (se veio do Catálogo) ou
    // pra Home (se veio do Resultado) — ver experiencias.js.
    await renderNavbar({

        showBack: true,

        onBack: voltarDaExperiencia

    });

    await renderFooter();

    carregarAR();

}

/* ==========================================================
   Carrega a experiência AR dentro do iframe.
========================================================== */

function carregarAR(){

    acompanharPermissaoCamera();

    document

        .getElementById("arTentarDeNovo")

        ?.addEventListener("click", tentarDeNovo);

    const categoria = sessionStorage.getItem(CATEGORIA_KEY);

    sessionStorage.removeItem(CATEGORIA_KEY);

    atualizarSubtitulo(categoria);

    const iframe = document.getElementById("arFrame");

    if(!iframe){

        return;

    }

    removerListenerDeMensagem();

    listenerDeMensagemAtivo =
        (event) => tratarMensagemDoAR(event, iframe, categoria);

    window.addEventListener("message", listenerDeMensagemAtivo);

    iframe.src = "ar/pages/mindTest.html";

}

function removerListenerDeMensagem(){

    if(!listenerDeMensagemAtivo){

        return;

    }

    window.removeEventListener("message", listenerDeMensagemAtivo);

    listenerDeMensagemAtivo = null;

}

/* ==========================================================
   Mensagens vindas da experiência AR
========================================================== */

function tratarMensagemDoAR(event, iframe, categoria){

    const status = event.data?.ecoRoboStatus;

    if(!status){

        return;

    }

    if(status === "ready"){

        if(categoria && iframe?.contentWindow){

            iframe.contentWindow.postMessage(

                { ecoRoboCategory: categoria },

                "*"

            );

        }

        return;

    }

    if(status === "cameraError"){

        descobrirMotivoEMostrarErro(event.data?.erro);

        return;

    }

    if(status === "cameraReady"){

        esconderLoadingOverlay();

        atualizarStatusMarcador("🔍 Procurando marcador...");

        return;

    }

    if(status === "targetFound"){

        atualizarStatusMarcador("✅ Marcador encontrado!");

        return;

    }

    if(status === "targetLost"){

        atualizarStatusMarcador("🔍 Procurando marcador...");

        return;

    }

}

/* ==========================================================
   Permissão da câmera

   Enquanto o navegador espera a pessoa responder o pedido de
   câmera, o overlay explica o que fazer (antes ficava só
   "Abrindo câmera..." sem dizer que precisava tocar em
   Permitir). A Permissions API não existe em todo navegador
   (ex.: Firefox não aceita "camera") — aí só mostra a dica
   depois de alguns segundos.
========================================================== */

const TEXTO_PERMITIR = "📷 Toque em \"Permitir\" pra liberar a câmera.";

let dicaTimeout = null;

async function acompanharPermissaoCamera(){

    clearTimeout(dicaTimeout);

    dicaTimeout = setTimeout(() => {

        if(textoOverlay()?.textContent === "Abrindo câmera..."){

            atualizarOverlay(`${TEXTO_PERMITIR} Se nada aparecer, confira se a câmera não está sendo usada por outro app.`);

        }

    }, 4000);

    try{

        const permissao = await navigator.permissions.query({ name: "camera" });

        const aplicar = () => {

            if(permissao.state === "prompt"){

                atualizarOverlay(TEXTO_PERMITIR);

            }

            else if(permissao.state === "denied"){

                mostrarErroCamera("NotAllowedError");

            }

            else if(permissao.state === "granted"){

                atualizarOverlay("Abrindo câmera...");

            }

        };

        aplicar();

        permissao.onchange = () => {

            // Ignora se a pessoa já saiu da tela de AR
            if(document.getElementById("arLoadingOverlay")){

                aplicar();

            }

        };

    }

    catch(error){

        // Navegador sem suporte: fica só com a dica por tempo

    }

}

const MENSAGENS_ERRO_CAMERA = {

    NotAllowedError: "🚫 A câmera está bloqueada. Toque no cadeado ao lado do endereço do site, libere a Câmera e toque em \"Tentar de novo\".",

    NotFoundError: "📷 Não encontramos nenhuma câmera neste aparelho.",

    NotReadableError: "📷 A câmera está sendo usada por outro app. Feche o outro app e toque em \"Tentar de novo\".",

    SemResposta: "📷 A câmera não foi liberada. Toque em \"Tentar de novo\" e depois em \"Permitir\"."

};

/* O MindAR não informa por que a câmera falhou. Quando o motivo
   vem desconhecido, pergunta ao navegador o estado da
   permissão pra mostrar a mensagem certa. */
async function descobrirMotivoEMostrarErro(nomeDoErro){

    if(MENSAGENS_ERRO_CAMERA[nomeDoErro]){

        mostrarErroCamera(nomeDoErro);

        return;

    }

    try{

        const permissao = await navigator.permissions.query({ name: "camera" });

        if(permissao.state === "denied"){

            mostrarErroCamera("NotAllowedError");

            return;

        }

        if(permissao.state === "prompt"){

            mostrarErroCamera("SemResposta");

            return;

        }

    }

    catch(error){

        // Navegador sem Permissions API: cai na mensagem genérica

    }

    mostrarErroCamera(nomeDoErro);

}

function mostrarErroCamera(nomeDoErro){

    clearTimeout(dicaTimeout);

    const overlay = document.getElementById("arLoadingOverlay");

    if(!overlay){

        return;

    }

    overlay.classList.remove("hidden");

    document.getElementById("arSpinner")?.classList.add("hidden");

    document.getElementById("arTentarDeNovo")?.classList.remove("hidden");

    atualizarStatusMarcador("");

    atualizarOverlay(

        MENSAGENS_ERRO_CAMERA[nomeDoErro] ||

        "😕 Não foi possível abrir a câmera. Toque em \"Tentar de novo\"."

    );

}

function tentarDeNovo(){

    document.getElementById("arSpinner")?.classList.remove("hidden");

    document.getElementById("arTentarDeNovo")?.classList.add("hidden");

    atualizarOverlay("Abrindo câmera...");

    acompanharPermissaoCamera();

    const iframe = document.getElementById("arFrame");

    if(iframe){

        // Recarrega a experiência AR (pede a câmera de novo)
        iframe.src = "ar/pages/mindTest.html";

    }

}

function textoOverlay(){

    return document.getElementById("arLoadingTexto");

}

function atualizarOverlay(texto){

    const elemento = textoOverlay();

    if(elemento){

        elemento.textContent = texto;

    }

}

/* ==========================================================
   Esconde o overlay de carregamento (fica visível até a
   câmera avisar que já está de pé — ver "cameraReady" acima).
========================================================== */

function esconderLoadingOverlay(){

    clearTimeout(dicaTimeout);

    document

        .getElementById("arLoadingOverlay")

        ?.classList.add("hidden");

}

/* ==========================================================
   Subtítulo/status da tela
========================================================== */

function atualizarSubtitulo(categoria){

    const subtitulo = document.getElementById("arSubtitle");

    if(!subtitulo){

        return;

    }

    subtitulo.textContent =

        categoria

        ? `Realidade Aumentada: ${categoria}`

        : "Aponte a câmera pro marcador de teste.";

}

function atualizarStatusMarcador(texto){

    const status = document.getElementById("arStatus");

    if(!status){

        return;

    }

    status.textContent = texto;

}
