const loader = document.querySelector(".loader-container");

setTimeout(() => {

    // Faire disparaître le spinner
    loader.classList.add("fade-out");


    // Attendre la fin du fade avant de changer de page
    setTimeout(() => {

        window.location.href = "pages/login.html";

    }, 500);


}, 4000);