// @ts-check
import { gameState, wins } from "./state.js";

/**
 * This function changes the result if the game is over
 */
export function checkEnd() {
  for (const line of wins) {
    const check = new Set([
      gameState.board[line[0]],
      gameState.board[line[1]],
      gameState.board[line[2]],
    ]);
    if (check.size === 1 && !check.has(null)) {
      gameState.result = gameState.board[line[0]];
      return;
    }
  }
  if (!gameState.board.includes(null)) {
    gameState.result = "draw";
  }
}

/**
 * @returns {boolean}
 */
export function over() {
  return gameState.result !== null;
}

/**
 * @param {number} boardSpot
 */
export function record(boardSpot) {
  gameState.board[boardSpot] = gameState.turn;
}

/**
 * Function switches the turn
 */
export function switchTurn() {
  if (gameState.turn === "X") {
    gameState.turn = "O";
  } else {
    gameState.turn = "X";
  }
}

/**
 * reset board
 */
export function reset() {
  gameState.board.fill(null);
  gameState.turn = "X";
  gameState.result = null;
}

/**
 * Count the total
 * @param {{ game:(  "tic-tac-toe" ), result: ("X" | "O" | "draw")}[]} totals
 * @returns
 */
export function countTotal(totals) {
  const gameWins = {
    X: 0,
    O: 0,
    draw: 0,
  };
  for (const win of totals) {
    gameWins[win.result] += 1;
  }
  return gameWins;
}
