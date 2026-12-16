// @ts-check

/**
 * @typedef {Object} State
 * @property {(null | "X" | "O")[]} board
 * @property {"X" | "O"} turn
 * @property {null | "X" | "O" | "draw"} result
 */

/**
 * @type {State}
 */
export const gameState = {
  board: Array(9).fill(null),
  turn: "X",
  result: null,
};

/** @type {number[][]} */
export const wins = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];
