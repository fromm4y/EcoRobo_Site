/* ==========================================================
   EcoRobo
   Firebase Service
========================================================== */

import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-firestore.js";


// Configuração do Firebase
const firebaseConfig = {

    apiKey: "AIzaSyD7ZDF9CYik6QyvOF5iU6AYuyDFDfisaX0",

    authDomain: "ecorobo-7361a.firebaseapp.com",

    projectId: "ecorobo-7361a",

    storageBucket: "ecorobo-7361a.firebasestorage.app",

    messagingSenderId: "296221499687",

    appId: "1:296221499687:web:15d0cf2dbfb3242ed10902"

};


// Inicializa o Firebase
const app = initializeApp(firebaseConfig);


// Serviços utilizados
export const auth = getAuth(app);

export const db = getFirestore(app);

export default app;