const button = document.querySelector(".btn");
const second = document.getElementById("sec");

let isBoolean = true;
let dong_ho;
let count = 0;

button.addEventListener("click", function () {
  if (isBoolean) {
    const container = document.querySelector(".container-grid");
    for (let i = container.children.length; i >= 0; i--) {
      container.appendChild(container.children[(Math.random() * i) | 0]);
    }
    function clock() {
      count++;
      let text = count.toString();
      second.innerHTML = text.padStart(2, "0");
    }
    dong_ho = setInterval(clock, 1000);
    button.innerHTML = "Kết thúc";
    isBoolean = false;
  } else {
    clearInterval(dong_ho);
    button.innerHTML = "Bắt đầu";
    second.innerHTML = "00";
    isBoolean = true;
  }
});
//Left
function moveLeft() {
  const dark = document.querySelector(".bg-dark");
  const siblings = dark.previousElementSibling;

  if (siblings) {
    siblings.before(dark);
  }
}
const left = document.querySelector(".left");
left.addEventListener("click", () => {
  moveLeft();
});
const btnA = document.querySelector(".keyA");
btnA.addEventListener("click", (event) => {
  moveLeft();
});

// Right
function moveRight() {
  const dark = document.querySelector(".bg-dark");
  const siblings = dark.nextElementSibling;
  if (siblings) {
    siblings.after(dark);
  }
}
const right = document.querySelector(".right");
right.addEventListener("click", (event) => {
  moveRight();
});
const btnD = document.querySelector(".keyD");
btnD.addEventListener("click", (event) => {
  moveRight();
});
// Up
// function moveUp() {
//   const dark = document.querySelector(".bg-dark");
//   const container = document.querySelector(".container-grid");
//   const sibling = dark.previousElementSibling;
//   if (sibling) {
//     container.insertBefore(dark, sibling);
//   }
// }
// const up = document.querySelector(".up");
// up.addEventListener("click", (event) => {
//   moveUp();
// });
