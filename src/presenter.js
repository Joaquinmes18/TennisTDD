import Tennis from "./tennis.js"; // Asegúrate de que la ruta y extensión sean correctas

// Inicializamos el juego
const game = new Tennis();

// Obtenemos los elementos del HTML
const p1Button = document.querySelector("#p1-button");
const p2Button = document.querySelector("#p2-button");
const scoreDisplay = document.querySelector("#score-display");

// Evento para el botón del Jugador 1
p1Button.addEventListener("click", () => {
    game.player1Scores();
    scoreDisplay.innerText = game.score();
});

// Evento para el botón del Jugador 2
p2Button.addEventListener("click", () => {
    game.player2Scores();
    scoreDisplay.innerText = game.score();
});