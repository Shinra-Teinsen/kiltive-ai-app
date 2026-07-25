/******************************************************************
 * FICHIER : auth.js
 *
 * RÔLE :
 * Fonctions authentification Supabase.
 *
 * Ce fichier communique uniquement avec Supabase.
 ******************************************************************/


// ======================================
// INSCRIPTION
// ======================================
import { supabaseClient } from "./supabase.js";

export async function signUp(name, email, password) {

    return await supabaseClient.auth.signUp({

        email,

        password,

        options: {

            data: {

                full_name: name

            }

        }

    });

}



// ======================================
// CONNEXION
// ======================================

export async function login(email, password) {

    return await supabaseClient.auth.signInWithPassword({

        email,

        password

    });

}



// ======================================
// DECONNEXION
// ======================================

export async function logout() {

    return await supabaseClient.auth.signOut();

}



// ======================================
// UTILISATEUR CONNECTE
// ======================================

export async function getCurrentUser() {

    const { data } = await supabaseClient.auth.getUser();

    return data.user;

}



// ======================================
// SESSION
// ======================================

export async function getSession() {

    const { data } = await supabaseClient.auth.getSession();

    return data.session;

}