// @ts-check

const board = Array(9).fill(null);
/** @type {"X" | "O"} */
let turn = "X";
/** @type {null | "X" | "O" | "draw"} */
let result = null;

const allButtons = document.querySelectorAll("#board button");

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

function win() {
  for (const line of wins) {
    let check = new Set([board[line[0]], board[line[1]], board[line[2]]]);
    if (check.size === 1 && !check.has(null)) {
      if (check.has("X")) {
        result = "X";
        return;
      } else {
        result = "O";
        return;
      }
    }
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
    win();
    switchTurn();
  }
}

for (const button of allButtons) {
  button.addEventListener("click", () => {
    if (button instanceof HTMLElement) {
      move(button);
    }
  });
}
