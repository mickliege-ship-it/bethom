/* =========================================================
   BeThom - Menu mobile (bouton ☰)
   Au clic, on ouvre ou ferme le menu en ajoutant ou retirant
   la classe "menu-ouvert" (définie dans css/style.css).
   ========================================================= */

const boutonMenu = document.querySelector(".menu-bouton");
const menu = document.querySelector("#menu-principal");

// Clic sur le bouton : ouvre ou ferme le menu
boutonMenu.addEventListener("click", function () {
    const estOuvert = menu.classList.toggle("menu-ouvert");
    boutonMenu.setAttribute("aria-expanded", estOuvert);
    boutonMenu.setAttribute("aria-label", estOuvert ? "Fermer le menu" : "Ouvrir le menu");
});

// Clic sur un lien du menu : on referme le menu
menu.querySelectorAll("a").forEach(function (lien) {
    lien.addEventListener("click", function () {
        menu.classList.remove("menu-ouvert");
        boutonMenu.setAttribute("aria-expanded", "false");
        boutonMenu.setAttribute("aria-label", "Ouvrir le menu");
    });
});
