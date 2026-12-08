// @ts-check

/** @type {(null | "X" | "O")[]} */
const board = Array(9).fill(null);
/** @type {"X" | "O"} */
let turn = "X";
/** @type {null | "X" | "O" | "draw"} */
let result = null;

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
  if (result === null) {
    message.textContent = `${turn}'s turn!`;
  } else if (result !== "draw") {
    message.textContent = `${result} WINS!`;
  } else {
    message.textContent = "Draw!";
  }
}

/**
 * This function changes the result if the game is over
 */
function checkEnd() {
  for (const line of wins) {
    const check = new Set([board[line[0]], board[line[1]], board[line[2]]]);
    if (check.size === 1 && !check.has(null)) {
      result = board[line[0]];
      return;
    }
  }
  if (!board.includes(null)) {
    result = "draw";
  }
}

/**
 *
 * @returns {boolean}
 */
function over() {
  return result !== null;
}

/**
 *
 * @param {HTMLElement} button
 */
function record(button) {
  board[Number(button.dataset.square)] = turn;
}

function switchTurn() {
  if (turn === "X") {
    turn = "O";
  } else {
    turn = "X";
  }
}

/**
 *
 * @param {HTMLElement} button
 */
function move(button) {
  if (over() || board[Number(button.dataset.square)] !== null) {
    return;
  } else {
    record(button);
    button.textContent = turn;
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
