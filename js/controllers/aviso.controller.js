/* ==========================================================
   EcoRobo
   Avisar sobre Lixo Controller
   ----------------------------------------------------------
   Monta a mensagem de "descarte irregular" (modelo do
   Vinicius) e encaminha a pessoa pro canal oficial da
   Prefeitura de Barueri.

   REGRAS IMPORTANTES:
   - O app NUNCA afirma que o aviso foi enviado: sem
     integração com a Prefeitura, quem envia é a pessoa.
   - Nada é salvo (nem Firestore, nem localStorage). Foto e
     localização ficam só na memória desta tela. Isso evita
     guardar foto + GPS de menores de idade sem as Security
     Rules e uma política de privacidade definidas.
========================================================== */

import {

    renderNavbar,
    renderFooter,
    showToast

}

from

"../components.js";

/* ==========================================================
   Canais oficiais da Ouvidoria Geral de Barueri
   (fonte: portal da Prefeitura, conferido em 02/12/2026)
========================================================== */

const WHATSAPP_PREFEITURA = "551141983151";

const EMAIL_OUVIDORIA = "ouvidoria@barueri.sp.gov.br";

const ASSUNTO = "Comunicação de descarte irregular de resíduos";

/* App OUV Barueri: no Android abre direto a página do app na
   Google Play (que oferece "Abrir" se já estiver instalado).
   Nos outros aparelhos abre a página do OUV no portal, que
   tem os links da Google Play e da App Store. */
const OUV_PLAY_STORE =
    "https://play.google.com/store/apps/details?id=br.gov.sp.barueri.AloBarueri&hl=pt_BR";

const OUV_PORTAL =
    "https://portal.barueri.sp.gov.br/cidadao/ouvidoria/-ouv-barueri";

/* ==========================================================
   Estado da tela
========================================================== */

let fotoSelecionada = null;

let fotoPreviewUrl = null;

let localizacao = null;

/* ==========================================================
   Inicialização
========================================================== */

export async function initAvisoController(){

    limparEstado();

    await renderNavbar({ showBack: true });

    await renderFooter();

    preencherDataDeHoje();

    configurarEventos();

    atualizarPrevia();

}

function limparEstado(){

    if(fotoPreviewUrl){

        URL.revokeObjectURL(fotoPreviewUrl);

    }

    fotoSelecionada = null;

    fotoPreviewUrl = null;

    localizacao = null;

}

function preencherDataDeHoje(){

    const campo = document.getElementById("avisoData");

    if(!campo){

        return;

    }

    // Data local (toISOString daria a data em UTC, que à noite
    // no Brasil já é "amanhã")
    const hoje = new Date();

    const local = new Date(hoje.getTime() - hoje.getTimezoneOffset() * 60000);

    campo.value = local.toISOString().slice(0, 10);

    campo.max = campo.value;

}

/* ==========================================================
   Eventos
========================================================== */

function configurarEventos(){

    document

        .getElementById("avisoForm")

        ?.addEventListener("input", atualizarPrevia);

    document

        .getElementById("avisoForm")

        ?.addEventListener("submit", (event) => event.preventDefault());

    document

        .getElementById("avisoFoto")

        ?.addEventListener("change", aoEscolherFoto);

    document

        .getElementById("avisoLocalizacao")

        ?.addEventListener("click", pegarLocalizacao);

    document

        .getElementById("avisoWhatsapp")

        ?.addEventListener("click", abrirWhatsapp);

    document

        .getElementById("avisoCopiar")

        ?.addEventListener("click", copiarMensagem);

    document

        .getElementById("avisoOuv")

        ?.addEventListener("click", abrirOuv);

    document

        .getElementById("avisoEmail")

        ?.addEventListener("click", abrirEmail);

    document

        .getElementById("avisoCompartilhar")

        ?.addEventListener("click", compartilhar);

}

/* ==========================================================
   Foto
========================================================== */

function aoEscolherFoto(event){

    const arquivo = event.target.files?.[0];

    if(!arquivo){

        return;

    }

    if(!arquivo.type.startsWith("image/")){

        showToast("Escolha um arquivo de imagem.", "error");

        return;

    }

    limparFoto();

    fotoSelecionada = arquivo;

    fotoPreviewUrl = URL.createObjectURL(arquivo);

    const preview = document.getElementById("avisoFotoPreview");

    if(preview){

        preview.src = fotoPreviewUrl;

        preview.classList.remove("hidden");

    }

    const texto = document.getElementById("avisoFotoTexto");

    if(texto){

        texto.textContent = "Toque pra trocar a foto";

    }

    atualizarBotaoCompartilhar();

    atualizarPrevia();

}

function limparFoto(){

    if(fotoPreviewUrl){

        URL.revokeObjectURL(fotoPreviewUrl);

    }

    fotoSelecionada = null;

    fotoPreviewUrl = null;

}

/* O botão "Compartilhar com foto" só aparece quando o
   navegador consegue compartilhar arquivo (Web Share API —
   funciona no Android/iPhone; no computador normalmente não). */
function atualizarBotaoCompartilhar(){

    const botao = document.getElementById("avisoCompartilhar");

    if(!botao){

        return;

    }

    const podeCompartilhar =

        Boolean(fotoSelecionada) &&

        typeof navigator.canShare === "function" &&

        navigator.canShare({ files: [fotoSelecionada] });

    botao.classList.toggle("hidden", !podeCompartilhar);

}

/* ==========================================================
   Localização
========================================================== */

function pegarLocalizacao(){

    const status = document.getElementById("avisoLocalizacaoStatus");

    if(!("geolocation" in navigator)){

        if(status) status.textContent = "Seu navegador não permite pegar a localização.";

        return;

    }

    if(status) status.textContent = "Buscando sua localização...";

    navigator.geolocation.getCurrentPosition(

        (posicao) => {

            localizacao = {

                lat: posicao.coords.latitude.toFixed(6),

                lng: posicao.coords.longitude.toFixed(6)

            };

            if(status) status.textContent = "✅ Localização adicionada à mensagem.";

            atualizarPrevia();

        },

        () => {

            if(status) status.textContent = "Não foi possível pegar a localização. Sem problema: o endereço já basta.";

        },

        { enableHighAccuracy: true, timeout: 10000 }

    );

}

/* ==========================================================
   Mensagem
========================================================== */

const CAMPOS_OBRIGATORIOS = {

    avisoEndereco: "endereço",

    avisoBairro: "bairro",

    avisoTipo: "tipo de resíduo",

    avisoDescricao: "descrição",

    avisoData: "data"

};

function valor(id){

    return document.getElementById(id)?.value.trim() || "";

}

function camposFaltando(){

    return Object.entries(CAMPOS_OBRIGATORIOS)

        .filter(([id]) => !valor(id))

        .map(([, nome]) => nome);

}

function formatarData(iso){

    if(!iso){

        return "";

    }

    const [ano, mes, dia] = iso.split("-");

    return `${dia}/${mes}/${ano}`;

}

/* Modelo de mensagem do Vinicius. Campos vazios aparecem como
   "[a preencher]".

   formatoWhatsapp: true coloca *negrito* (sintaxe do WhatsApp).
   Na prévia e no "Copiar" fica sem asterisco, porque o texto
   copiado costuma ir pra formulário web (OUV), onde o
   asterisco apareceria literalmente. */
function montarMensagem({ formatoWhatsapp = false } = {}){

    const campo = (id) => valor(id) || "[a preencher]";

    const b = (texto) => formatoWhatsapp ? `*${texto}*` : texto;

    const linhas = [

        b("Assunto: Comunicação de descarte irregular de resíduos"),

        "",

        "Olá! Gostaria de comunicar uma ocorrência de descarte irregular de resíduos em via pública.",

        "",

        `${b("Local da ocorrência:")} ${campo("avisoEndereco")}`,

        `${b("Bairro:")} ${campo("avisoBairro")}`,

        `${b("Ponto de referência:")} ${valor("avisoReferencia") || "Não informado"}`,

        `${b("Tipo de resíduo:")} ${campo("avisoTipo")}`,

        `${b("Descrição:")} ${campo("avisoDescricao")}`,

        `${b("Data da identificação:")} ${formatarData(valor("avisoData")) || "[a preencher]"}`

    ];

    if(localizacao){

        linhas.push(`${b("Localização no mapa:")} https://maps.google.com/?q=${localizacao.lat},${localizacao.lng}`);

    }

    linhas.push(

        "",

        `${b("Registro fotográfico:")} ${fotoSelecionada ? "foto enviada junto com esta mensagem" : "sem foto"}`,

        "",

        "Solicito, por gentileza, a avaliação da situação e, se possível, as providências necessárias para a limpeza e destinação adequada dos resíduos.",

        "",

        "Agradeço pela atenção e pelo cuidado com o meio ambiente e com a nossa cidade.",

        "",

        "Atenciosamente,",

        "Cidadão participante do EcoRobo."

    );

    return linhas.join("\n");

}

function atualizarPrevia(){

    const previa = document.getElementById("avisoPrevia");

    if(previa){

        previa.textContent = montarMensagem();

    }

    const faltando = camposFaltando();

    const aviso = document.getElementById("avisoFaltando");

    if(aviso){

        aviso.textContent =

            faltando.length

            ? `Falta preencher: ${faltando.join(", ")}.`

            : "✅ Tudo pronto pra enviar!";

        aviso.classList.toggle("ok", faltando.length === 0);

    }

}

/* Bloqueia as ações enquanto faltar campo obrigatório */
function mensagemPronta(){

    const faltando = camposFaltando();

    if(faltando.length === 0){

        return true;

    }

    showToast(`Falta preencher: ${faltando.join(", ")}.`, "error");

    const primeiro = Object.keys(CAMPOS_OBRIGATORIOS).find(id => !valor(id));

    document.getElementById(primeiro)?.focus();

    return false;

}

/* ==========================================================
   Ações (nenhuma delas "envia" de verdade: só abre o canal
   oficial com a mensagem pronta)
========================================================== */

function abrirWhatsapp(){

    if(!mensagemPronta()){

        return;

    }

    const url =

        `https://wa.me/${WHATSAPP_PREFEITURA}?text=${encodeURIComponent(montarMensagem({ formatoWhatsapp: true }))}`;

    window.open(url, "_blank", "noopener");

    showToast(

        fotoSelecionada

        ? "Mensagem pronta! Anexe a foto e confirme o envio no WhatsApp 💬"

        : "Mensagem pronta! Confirme o envio no WhatsApp 💬"

    );

}

/* Copia a mensagem (sem asteriscos). Retorna true se deu certo. */
async function copiarParaAreaDeTransferencia(){

    try{

        await navigator.clipboard.writeText(montarMensagem());

        return true;

    }

    catch(error){

        console.error(error);

        return false;

    }

}

async function copiarMensagem(){

    if(!mensagemPronta()){

        return;

    }

    if(await copiarParaAreaDeTransferencia()){

        showToast("Mensagem copiada! Cole no canal oficial da Prefeitura 📋");

    }

    else{

        showToast("Não deu pra copiar. Selecione o texto da prévia e copie manualmente.", "error");

    }

}

async function abrirOuv(){

    if(!mensagemPronta()){

        return;

    }

    // Abre a aba ANTES do await: navegadores de celular
    // bloqueiam window.open que acontece depois de uma espera
    const ehAndroid = /android/i.test(navigator.userAgent);

    window.open(ehAndroid ? OUV_PLAY_STORE : OUV_PORTAL, "_blank", "noopener");

    const copiou = await copiarParaAreaDeTransferencia();

    showToast(

        copiou

        ? "Mensagem copiada! No OUV, escolha o tipo de manifestação e cole o texto 📲"

        : "Abra o OUV e copie o texto da prévia manualmente.",

        copiou ? "success" : "error"

    );

}

function abrirEmail(){

    if(!mensagemPronta()){

        return;

    }

    const url =

        `mailto:${EMAIL_OUVIDORIA}` +

        `?subject=${encodeURIComponent(ASSUNTO)}` +

        `&body=${encodeURIComponent(montarMensagem())}`;

    window.location.href = url;

    showToast(

        fotoSelecionada

        ? "E-mail pronto! Anexe a foto e confirme o envio ✉️"

        : "E-mail pronto! Confirme o envio no seu app de e-mail ✉️"

    );

}

async function compartilhar(){

    if(!mensagemPronta() || !fotoSelecionada){

        return;

    }

    try{

        await navigator.share({

            text: montarMensagem({ formatoWhatsapp: true }),

            files: [fotoSelecionada]

        });

        showToast("Agora é só escolher o WhatsApp da Prefeitura e confirmar o envio 💬");

    }

    catch(error){

        // AbortError = a pessoa fechou a janela de compartilhar
        if(error.name !== "AbortError"){

            console.error(error);

            showToast("Não deu pra compartilhar. Use o botão do WhatsApp.", "error");

        }

    }

}
