// script.js

// EFECTO DE BIENVENIDA

window.addEventListener("load", () => {

    setTimeout(() => {

        alert("🎮 Bienvenido a GAMING UNIVERSE");

    }, 1000);

});

// EFECTO DE TITULO

const titulo = document.querySelector(".hero h2");

setInterval(() => {

    titulo.style.opacity =
    titulo.style.opacity == "0.6" ? "1" : "0.6";

}, 800);
// VOLTEAR CARDS

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("click", () => {

        card.classList.toggle("flipped");

    });

});
// VOLTEAR CARDS

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("click", () => {

        card.classList.toggle("flipped");

    });

});

// FORMULARIO REDIRECCION

const form = document.getElementById("gameForm");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const game = document.getElementById("gameSelect").value;

    const links = {
        minecraft: "https://www.minecraft.net/es-es/download",
        freefire: "https://ff.garena.com/",
        fortnite: "https://www.fortnite.com/download",
        amongus: "https://www.innersloth.com/games/among-us/",
        hollow: "https://www.hollowknight.com/",
        gta: "https://store.rockstargames.com/",
        warzone: "https://www.callofduty.com/warzone",
        resident: "https://www.residentevil.com/",
        cyberpunk: "https://www.cyberpunk.net/"
    };

    if(links[game]){
        window.open(links[game], "_blank");
    } else {
        alert("Selecciona un juego válido");
    }

});