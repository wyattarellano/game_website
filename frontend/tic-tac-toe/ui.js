// @ts-check
import { gameState } from "./state.js";

const message = document.querySelector("#message");
const allButtons = document.querySelectorAll("#board button");

/**
 * This function changes the msg based on the result
 */
export function changeMsg() {
  if (!(message instanceof HTMLElement)) {
    return;
  }
  if (gameState.result === null) {
    message.textContent = `${gameState.turn}'s turn!`;
  } else if (gameState.result !== "draw") {
    message.textContent = `${gameState.result} WINS!`;
  } else {
    message.textContent = "Draw!";
  }
}

/**
 * Clears the buttons
 */
export function clearButtons() {
  for (const button of allButtons) {
    button.textContent = "";
  }
}
