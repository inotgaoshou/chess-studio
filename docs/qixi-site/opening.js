if (window.location.hash === "#english") {
  window.location.replace("support.html#english");
}

const positions = [
  "起始局面 · 红方先行",
  "第 1 着 · 红方炮二平五",
  "第 2 着 · 黑方马８进７",
  "第 3 着 · 红方马二进三",
  "第 4 着 · 黑方马２进３",
];
const demo = document.querySelector("#opening");
const image = demo.querySelector(".board");
const caption = demo.querySelector("#position");
const previous = demo.querySelector("#back");
const next = demo.querySelector("#forward");
const steps = [...demo.querySelectorAll(".opening-steps button")];
let step = 1;

function showPosition(index) {
  if (index < 0 || index >= positions.length || index === step) return;

  steps[step].removeAttribute("aria-current");
  step = index;
  steps[step].setAttribute("aria-current", "step");
  image.src = `assets/opening-${step}.webp`;
  image.alt = `中炮对屏风马开局示例，${positions[step]}`;
  caption.textContent = positions[step];
  previous.disabled = step === 0;
  next.disabled = step === positions.length - 1;
  if ((document.activeElement === previous && previous.disabled) ||
      (document.activeElement === next && next.disabled)) {
    steps[step].focus();
  }
}

previous.addEventListener("click", () => showPosition(step - 1));
next.addEventListener("click", () => showPosition(step + 1));
steps.forEach((button, index) => button.addEventListener("click", () => showPosition(index)));

demo.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

  event.preventDefault();
  showPosition(step + (event.key === "ArrowLeft" ? -1 : 1));
});

demo.querySelector(".controls").hidden = false;
demo.querySelector(".opening-steps").hidden = false;

// Fetch the other small positions after first paint without delaying the hero.
window.addEventListener("load", () => {
  positions.forEach((_, index) => {
    if (index !== step) new Image().src = `assets/opening-${index}.webp`;
  });
});
