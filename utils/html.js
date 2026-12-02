/* ==========================================================
   EcoRobo
   Escape de HTML
   ----------------------------------------------------------
   Use sempre que for interpolar dado variável (nome do item,
   categoria, texto vindo da IA/Firestore) dentro de uma
   template string que vai pra innerHTML. Assim um nome como
   `<img onerror=...>` aparece como texto, não vira código.
========================================================== */

const TROCAS = {

    "&": "&amp;",

    "<": "&lt;",

    ">": "&gt;",

    "\"": "&quot;",

    "'": "&#39;"

};

export function escaparHtml(valor){

    return String(valor ?? "").replace(/[&<>"']/g, c => TROCAS[c]);

}
