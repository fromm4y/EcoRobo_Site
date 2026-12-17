import * as THREE from "three";

import { MindARThree } from "mindar-image-three";

import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

import { carregarModelo } from "./modelManager.js";

import { normalizarCategoria } from "../../utils/categories.js";

/* ==========================================================
   Modelos 3D por categoria (chave canônica, ver
   utils/categories.js) — arquivos em ar/modelos/, do Miguel
   (entrega de 17/12/2026). Quando há mais de um, aparecem lado
   a lado em cima do marcador.
========================================================== */

const MODELOS_POR_CATEGORIA = {

  plastic: ["PlasticBottles.glb", "PlasticBag.glb"],

  metal: ["Lata_coca.glb", "Lata_pepsi.glb"],

  glass: ["GlassBottle.glb", "GlassJar.glb"],

  paper: ["PaperNewspaper.glb"],

  organic: ["OrganicWaste.glb"]

};

const CATEGORIA_PADRAO = "plastic";

/* ==========================================================
   Marcadores: UM arquivo .mind por categoria (ar/targets/)

   Os 5 cartões (ar/marcadores/*.jpg) têm o mesmo robô e o
   mesmo símbolo de reciclagem no meio, e o MindAR enxerga em
   preto e branco (a cor do cartão não conta). No teste de
   17/12/2026, mostrando qualquer cartão o MindAR reconhecia
   quase todos os 5 alvos. Com um .mind único, apontar pro
   cartão de Metal podia mostrar o modelo de Plástico.

   Como o app já sabe a categoria escaneada, carregamos só o
   alvo dela: o modelo mostrado é sempre o certo. Efeito
   colateral: qualquer um dos 5 cartões dispara a AR.

   Pra ter um .mind com os 5 juntos (um cartão = um modelo),
   os cartões precisam ser bem diferentes entre si em preto e
   branco (ver ar/PENDENCIAS.md).
========================================================== */

/* Tamanho (em larguras do marcador) do maior lado do modelo */
const TAMANHO_UM_MODELO = 0.9;

const TAMANHO_VARIOS_MODELOS = 0.6;

/* Vão entre modelos e largura máxima do conjunto */
const ESPACO_ENTRE_MODELOS = 0.04;

const LARGURA_MAXIMA = 1;

export async function iniciarAR() {

  const categoria =
    normalizarCategoria(await aguardarCategoria()) || CATEGORIA_PADRAO;

  const mindarThree = new MindARThree({

    container: document.querySelector("#ar-container"),

    imageTargetSrc: `../targets/${categoria}.mind`,

  });

  const { renderer, scene, camera } = mindarThree;

  // Sem nenhuma luz, o material do .glb (MeshStandardMaterial —
  // material padrão exportado por Blender/etc, precisa de luz
  // pra ser visível) renderiza completamente preto. O
  // mindar-image-three não adiciona nenhuma luz sozinho.
  // Ambient (luz geral) + Directional (dá volume/relevo).
  scene.add(new THREE.AmbientLight(0xffffff, 1));

  const luzDirecional = new THREE.DirectionalLight(0xffffff, 1);

  luzDirecional.position.set(0.5, 1, 0.5);

  scene.add(luzDirecional);

  // Ambiente pra reflexo: os modelos de vidro/plástico usam
  // MeshPhysicalMaterial, que sem nada pra refletir fica escuro
  scene.environment = new THREE.PMREMGenerator(renderer)

    .fromScene(new RoomEnvironment(), 0.04).texture;

  const anchor = mindarThree.addAnchor(0);

  anchor.group.add(await montarModelos(categoria));

  anchor.onTargetFound = () => {

    console.log("Imagem encontrada");

    avisarApp({ ecoRoboStatus: "targetFound" });

  };

  anchor.onTargetLost = () => {

    console.log("Imagem perdida");

    avisarApp({ ecoRoboStatus: "targetLost" });

  };

  try {

    await mindarThree.start();

  } catch (error) {

    // Câmera negada, sem câmera ou em uso por outro app: avisa
    // o app pai pra mostrar uma mensagem em vez de ficar
    // "Abrindo câmera..." pra sempre (ver ar.controller.js)
    // O MindAR rejeita SEM dizer o motivo (error vem vazio), por
    // isso a mensagem explícita. O app pai descobre o motivo
    // pelo estado da permissão (ver mostrarErroCamera).
    console.error("[AR] A câmera não abriu.", error ?? "(o MindAR não informa o motivo)");

    avisarApp({ ecoRoboStatus: "cameraError", erro: error?.name || "Desconhecido" });

    return;

  }

  esconderCarregando();

  avisarApp({ ecoRoboStatus: "cameraReady" });

  renderer.setAnimationLoop(() => {

    renderer.render(scene, camera);

  });

}

/* ==========================================================
   Espera a categoria do resíduo vinda do app (mesmo padrão do
   "ecoRoboScene" do jogo — ver game.controller.js).

   Manda "ready" assim que o listener já está de pé, avisando o
   app pai que pode mandar a categoria agora. Se ninguém
   responder dentro do prazo (ex: essa página aberta direto,
   fora do iframe, pra teste manual), cai no modelo padrão.
========================================================== */

function aguardarCategoria(timeoutMs = 2000) {

  return new Promise((resolve) => {

    function aoReceberMensagem(event) {

      const categoria = event.data?.ecoRoboCategory;

      if (categoria) {

        window.removeEventListener("message", aoReceberMensagem);

        resolve(categoria);

      }

    }

    window.addEventListener("message", aoReceberMensagem);

    avisarApp({ ecoRoboStatus: "ready" });

    setTimeout(() => {

      window.removeEventListener("message", aoReceberMensagem);

      resolve(null);

    }, timeoutMs);

  });

}

/* ==========================================================
   Comunicação com o app (mesmo padrão de postMessage já usado
   pelo jogo — ver game.controller.js). Só manda mensagem se
   essa página estiver mesmo dentro de um iframe.
========================================================== */

function avisarApp(mensagem) {

  if (window.parent && window.parent !== window) {

    window.parent.postMessage(mensagem, "*");

  }

}

/* ==========================================================
   Carrega os modelos da categoria e encaixa em cima do
   marcador. Os .glb vêm em metros e com tamanhos bem
   diferentes (lata 12 cm, garrafas 79 cm) e alguns fora do
   centro — aqui cada um é centralizado e escalado, sem
   precisar mexer nos arquivos.
========================================================== */

async function montarModelos(categoria) {

  const arquivos = MODELOS_POR_CATEGORIA[categoria] || [];

  const grupo = new THREE.Group();

  const tamanho =
    arquivos.length > 1 ? TAMANHO_VARIOS_MODELOS : TAMANHO_UM_MODELO;

  const modelos = await Promise.all(

    arquivos.map((arquivo) =>

      carregarModelo(`../modelos/${arquivo}`).catch(() => null)

    )

  );

  // Lado a lado pela largura REAL de cada um (espaço fixo fazia
  // a fileira larga de garrafas plásticas sair do cartão)
  let proximoX = 0;

  modelos.filter(Boolean).forEach((modelo) => {

    ajustarMateriais(modelo);

    const encaixado = encaixar(modelo, tamanho);

    const largura =
      new THREE.Box3().setFromObject(encaixado).getSize(new THREE.Vector3()).x;

    encaixado.position.x = proximoX + largura / 2;

    proximoX += largura + ESPACO_ENTRE_MODELOS;

    grupo.add(encaixado);

  });

  // Se o conjunto ficou mais largo que o cartão, encolhe tudo
  const larguraTotal =
    new THREE.Box3().setFromObject(grupo).getSize(new THREE.Vector3()).x;

  if (larguraTotal > LARGURA_MAXIMA) {

    grupo.scale.setScalar(LARGURA_MAXIMA / larguraTotal);

  }

  centralizarNoCartao(grupo);

  return grupo;

}

/* ==========================================================
   Ajustes de material pra AR (só em memória, os .glb ficam
   intactos — teste de 17/12/2026):

   • Vidro com "transmission" (vidro físico do Blender) precisa
     enxergar a cena 3D atrás dele, e na AR atrás só tem o vídeo
     da câmera (que não faz parte da cena). Resultado: a garrafa
     sumia e o pote ficava escuro. Vira vidro "clássico":
     semitransparente, liso e com reflexo.
   • Material branco/cinza sem textura cujo NOME diz a cor
     ("Blue_bottle", "Red_cap"...): a cor se perdeu no export,
     então pintamos pelo nome.
========================================================== */

const COR_PELO_NOME = [

  [/blue|azul/i, 0x4fa3e0],

  [/red|vermelh/i, 0xe53935],

  [/green|verde/i, 0x43a047],

  [/yellow|amarel/i, 0xf9c80e]

];

function ajustarMateriais(modelo) {

  modelo.traverse((objeto) => {

    if (!objeto.isMesh) {

      return;

    }

    [].concat(objeto.material).forEach((material) => {

      if (material.transmission > 0) {

        material.transmission = 0;

        material.transparent = true;

        material.opacity = Math.max(material.opacity, 0.55);

        material.metalness = 0;

        material.metalnessMap = null;

        material.roughness = 0.1;

        material.roughnessMap = null;

        material.envMapIntensity = 1.5;

        material.depthWrite = false;

        material.needsUpdate = true;

      }

      const semCor =
        !material.map && material.color &&
        Math.min(material.color.r, material.color.g, material.color.b) > 0.5;

      if (semCor) {

        const nome = `${material.name} ${objeto.name}`;

        const achado = COR_PELO_NOME.find(([regra]) => regra.test(nome));

        if (achado) {

          material.color.setHex(achado[1]);

        }

      }

    });

  });

}

/* Centraliza o conjunto (1 ou 2 modelos) no meio do cartão.
   Fica no plano do cartão (z centralizado): trazer pra frente
   aproxima da câmera e a perspectiva amplia demais (testado). */
function centralizarNoCartao(grupo) {

  const caixa = new THREE.Box3().setFromObject(grupo);

  if (caixa.isEmpty()) {

    return;

  }

  const centro = caixa.getCenter(new THREE.Vector3());

  grupo.position.set(-centro.x, -centro.y, -centro.z);

}

function encaixar(modelo, tamanho) {

  const caixa = new THREE.Box3().setFromObject(modelo);

  const medidas = caixa.getSize(new THREE.Vector3());

  const centro = caixa.getCenter(new THREE.Vector3());

  const escala = tamanho / Math.max(medidas.x, medidas.y, medidas.z, 1e-6);

  modelo.scale.multiplyScalar(escala);

  modelo.position.sub(centro.multiplyScalar(escala));

  const embrulho = new THREE.Group();

  embrulho.add(modelo);

  return embrulho;

}

function esconderCarregando() {

  document.getElementById("loading")?.classList.add("hidden");

}
