/* ==========================================================
   EcoRobo
   Authentication Controller
========================================================== */

import {

    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signOut,
    updateProfile,
    GoogleAuthProvider,
    signInWithPopup,
    getAdditionalUserInfo

}

from

"https://www.gstatic.com/firebasejs/11.9.1/firebase-auth.js";

import { auth }

from

"../services/firebase_service.js";

import FirestoreService

from

"../services/firestore_service.js";

import UserModel

from

"../models/user.model.js";

const USER_KEY = "ecorobo_user";

/* ==========================================================
   Salva usuário no Local Storage
========================================================== */

export function saveUser(user){

    localStorage.setItem(

        USER_KEY,

        JSON.stringify(user)

    );

}

/* ==========================================================
   Recupera usuário salvo
========================================================== */

export function getCurrentUser(){

    const data = localStorage.getItem(USER_KEY);

    if(!data){

        return null;

    }

    return JSON.parse(data);

}

/* ==========================================================
   Remove usuário
========================================================== */

export function clearUser(){

    localStorage.removeItem(USER_KEY);

}

/* ==========================================================
   Verifica autenticação
========================================================== */

export function isAuthenticated(){

    return getCurrentUser() !== null;

}

/* ==========================================================
   Login
========================================================== */

export async function login(email,password){

    try{

        const credential =

            await signInWithEmailAndPassword(

                auth,

                email,

                password

            );

        const firebaseUser = credential.user;

        const user = {

            uid: firebaseUser.uid,

            name: firebaseUser.displayName ?? "",

            email: firebaseUser.email,

            photoUrl: firebaseUser.photoURL ?? ""

        };

        saveUser(user);

        return{

            success:true,

            user

        };

    }

    catch(error){

        console.error(error);

        return{

            success:false,

            message:error.message

        };

    }

}

/* ==========================================================
   Login com Google

   Abre o popup do Google. Na PRIMEIRA vez (isNewUser), cria o
   documento users/{uid} igual ao cadastro por e-mail.

   Usa isNewUser (e não "o perfil existe?") de propósito: o
   getUser() devolve null também quando dá erro de rede/
   permissão, e recriar o perfil nesse caso apagaria as
   estatísticas da pessoa.
========================================================== */

const MENSAGENS_GOOGLE = {

    "auth/popup-closed-by-user": "Login cancelado.",

    "auth/cancelled-popup-request": "Login cancelado.",

    "auth/popup-blocked": "O navegador bloqueou a janela do Google. Libere pop-ups pra este site e tente de novo.",

    "auth/unauthorized-domain": "Este endereço ainda não está autorizado no Firebase (Authentication > Configurações > Domínios autorizados).",

    "auth/operation-not-allowed": "O login com Google não está ativado no Firebase.",

    "auth/account-exists-with-different-credential": "Já existe uma conta com esse e-mail. Entre com e-mail e senha.",

    "auth/network-request-failed": "Sem conexão. Verifique sua internet."

};

export async function loginComGoogle(){

    try{

        const provider = new GoogleAuthProvider();

        provider.setCustomParameters({ prompt: "select_account" });

        const credential = await signInWithPopup(auth, provider);

        const firebaseUser = credential.user;

        const user = {

            uid: firebaseUser.uid,

            name: firebaseUser.displayName ?? "",

            email: firebaseUser.email,

            photoUrl: firebaseUser.photoURL ?? ""

        };

        if(getAdditionalUserInfo(credential)?.isNewUser){

            await FirestoreService.createUser(

                new UserModel({

                    ...user,

                    createdAt: new Date()

                })

            );

        }

        saveUser(user);

        return{

            success:true,

            user

        };

    }

    catch(error){

        console.error(error);

        return{

            success:false,

            code:error.code,

            message:MENSAGENS_GOOGLE[error.code] || "Não foi possível entrar com o Google. Tente novamente."

        };

    }

}

/* ==========================================================
   Cadastro
========================================================== */

export async function register(

    name,

    email,

    password

){

    try{

        const credential =

            await createUserWithEmailAndPassword(

                auth,

                email,

                password

            );

        await updateProfile(

            credential.user,

            {

                displayName:name

            }

        );

        const user={

            uid:credential.user.uid,

            name,

            email,

            photoUrl:""

        };

        saveUser(user);

        await FirestoreService.createUser(

            new UserModel({

                ...user,

                createdAt: new Date()

            })

        );

        return{

            success:true,

            user

        };

    }

    catch(error){

        console.error(error);

        return{

            success:false,

            message:error.message

        };

    }

}

/* ==========================================================
   Logout
========================================================== */

export async function logout(){

    try{

        await signOut(auth);

        clearUser();

        return true;

    }

    catch(error){

        console.error(error);

        return false;

    }

}

/* ==========================================================
   Atualizar perfil local
========================================================== */

export function updateUser(data){

    const current = getCurrentUser();

    if(!current){

        return;

    }

    const updated = {

        ...current,

        ...data

    };

    saveUser(updated);

}