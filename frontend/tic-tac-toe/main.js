// @ts-check
import { gameState } from "./state.js";
import { changeMsg, clearButtons, writeScoreboard } from "./ui.js";
import { checkEnd, over, record, switchTurn, reset } from "./logic.js";
import { saveIfOver } from "./api.js";

const allButtons = document.querySelectorAll("#board button");
const newGameButton = document.querySelector("#new-game");

/**
 * @param {HTMLElement} button
 */
function move(button) {
  const boardSpot = Number(button.dataset.square);
  if (over() || gameState.board[boardSpot] !== null) {
    return;
  } else {
    record(boardSpot);
    button.textContent = gameState.turn;
    checkEnd();
    saveIfOver();
    switchTurn();
    changeMsg();
  }
}

for (const button of allButtons) {
  button.addEventListener("click", () => {
    if (button instanceof HTMLElement) {
      move(button);
    }
  });
}

if (newGameButton instanceof HTMLElement) {
  newGameButton.addEventListener("click", () => {
    reset();
    clearButtons();
    changeMsg();
  });
}

changeMsg();
writeScoreboard();
