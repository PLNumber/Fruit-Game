import { Game } from "./core/Game.js";

const canvas = document.getElementById("gameCanvas");
const startButton = document.getElementById("startButton");
const restartButton = document.getElementById("restartButton");

const game = new Game(canvas);

startButton.addEventListener("click", () => {
  game.start();
});

restartButton.addEventListener("click", () => {
  game.restart();
});

game.renderReadyScreen();
