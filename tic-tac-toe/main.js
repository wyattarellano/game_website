// @ts-check
import { gameState } from "./state.js";
import { changeMsg } from "./ui.js";
import { checkEnd, over, record, switchTurn } from "./logic.js";

const allButtons = document.querySelectorAll("#board button");

/**
 *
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

changeMsg();
