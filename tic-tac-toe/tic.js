// @ts-check

const allButtons = document.querySelectorAll("#board button");

for (const button of allButtons) {
  button.addEventListener("click", () => {
    if (button instanceof HTMLElement) {
      console.log(button.dataset.square);
    }
  });
}
