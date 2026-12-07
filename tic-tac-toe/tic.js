// @ts-check

const board = document.querySelector("#board");
console.log(board);

const firstButton = document.querySelector("#board button");
if (firstButton instanceof HTMLElement) {
  console.log(firstButton.dataset.square);
}

const allButtons = document.querySelectorAll("#board button");
console.log(allButtons);

const len = allButtons.length;
console.log(len);
