let moonEl = document.querySelector(".moon");
let sunEl = document.querySelector(".sun");
console.log(sunEl, moonEl);
let mode = localStorage.getItem("mode");
console.log(mode);
if (mode == "darck") {
  document.body.classList.add("darkMode");
  sunEl.classList.remove("hidden");
  moonEl.classList.add("hidden");
} else {
  document.body.classList.remove("darkMode");
}

moonEl.addEventListener(`click`, () => {
  document.body.classList.add("darkMode");
  sunEl.classList.remove("hidden");
  moonEl.classList.add("hidden");
  localStorage.setItem("mode", "darck");
});

sunEl.addEventListener(`click`, () => {
  document.body.classList.remove("darkMode");
  moonEl.classList.remove("hidden");
  sunEl.classList.add("hidden");
  localStorage.setItem("mode", "light");
});
