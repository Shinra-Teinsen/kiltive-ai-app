/******************************************************************
 * FICHIER : register.js
 *
 * RÔLE :
 * Gérer l'inscription d'un nouvel utilisateur.
 ******************************************************************/
import { signUp } from "../config/auth.js";

// Récupération du formulaire
const form = document.querySelector("#formulaire");

// Vérifie que le formulaire existe
if (form) {

    form.addEventListener("submit", async (e) => {

        e.preventDefault();

        // Récupération des données
        const name = form.name.value.trim();
        const email = form.email.value.trim();
        const password = form.password.value;

        // Vérification
        if (!name || !email || !password) {
            alert("Veuillez remplir tous les champs.");
            return;
        }

        try {

            // Création du compte
            const { data, error } = await signUp(name, email, password);

            if (error) {
                alert(error.message);
                return;
            }

            alert("Compte créé avec succès !");

            // Redirection
            window.location.href = "dashboard.html";

        } catch (err) {

            console.error(err);
            alert("Une erreur est survenue.");

        }

    });

}