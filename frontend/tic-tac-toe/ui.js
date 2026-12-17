// @ts-check
import { gameState } from "./state.js";
import { countTotal } from "./logic.js";
import { getResults } from "./api.js";

const message = document.querySelector("#message");
const allButtons = document.querySelectorAll("#board button");
const scoreboard = document.querySelector("scoreboard");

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

export async function writeScoreboard() {
  if (!(scoreboard instanceof HTMLElement)) {
    return;
  }
  const results = await getResults();
  const total = countTotal(results);
  scoreboard.textContent = `X: ${total.X}, O: ${total.O}, draw: ${total.draw}`;
}
