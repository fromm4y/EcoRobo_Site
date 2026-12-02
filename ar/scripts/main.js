import { iniciarAR } from "./ar.js";
import { iniciarUI } from "./ui.js";

async function iniciar() {
  iniciarUI();

  await iniciarAR();
}

iniciar().catch((error) => {

  // Qualquer outra falha ao montar a AR (ex.: modelo 3D ou
  // targets.mind que não carregou) também avisa o app, em vez
  // de virar um "Uncaught (in promise)" com a tela travada
  console.error("[AR] Erro ao iniciar a experiência:", error);

  if (window.parent && window.parent !== window) {

    window.parent.postMessage({ ecoRoboStatus: "cameraError", erro: "Desconhecido" }, "*");

  }

});
