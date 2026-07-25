/******************************************************************
 * FICHIER : login.js
 *
 * RÔLE :
 * Gérer le formulaire de connexion avec Supabase.
 ******************************************************************/

import { login } from "../config/auth.js";

const form = document.querySelector("#formulaire");

if (form) {

    form.addEventListener("submit", async (e) => {

        e.preventDefault();

        const email = form.email.value.trim();
        const password = form.password.value;

        if (!email || !password) {
            alert("Veuillez remplir tous les champs.");
            return;
        }

        const { data, error } = await login(email, password);

        if (error) {
            alert(error.message);
            return;
        }

        console.log("Utilisateur connecté :", data.user);

        window.location.href = "dashboard.html";

    });

}