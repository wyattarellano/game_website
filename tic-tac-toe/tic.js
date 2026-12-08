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
const gameState = {
  board: Array(9).fill(null),
  turn: "X",
  result: null,
};

const allButtons = document.querySelectorAll("#board button");
const message = document.querySelector("#message");

/** @type {number[][]} */
const wins = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

/**
 * This function changes the msg based on the result
 */
function changeMsg() {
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
 * This function changes the result if the game is over
 */
function checkEnd() {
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
 *
 * @returns {boolean}
 */
function over() {
  return gameState.result !== null;
}

/**
 *
 * @param {HTMLElement} button
 */
function record(button) {
  gameState.board[Number(button.dataset.square)] = gameState.turn;
}

function switchTurn() {
  if (gameState.turn === "X") {
    gameState.turn = "O";
  } else {
    gameState.turn = "X";
  }
}

/**
 *
 * @param {HTMLElement} button
 */
function move(button) {
  if (over() || gameState.board[Number(button.dataset.square)] !== null) {
    return;
  } else {
    record(button);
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
