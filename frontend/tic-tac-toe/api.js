// @ts-check
import { gameState } from "./state.js";

/**
 * Sends a result to the frontend
 * @param {"X" | "O" | "draw"} result
 */
export async function sendResult(result) {
  try {
    const response = await fetch("/api/results", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ game: "tic-tac-toe", result: result }),
    });
    if (!response.ok) {
      console.error("Server rejected:", response.status);
    }
  } catch (error) {
    console.error("Could not reach server");
  }
}

export function saveIfOver() {
  if (gameState.result !== null) {
    sendResult(gameState.result);
  }
}
