if (window.location.hash === "#english") {
  window.location.replace("support.html#english");
}

const positions = [
  { caption: "起始局面 · 红方先行" },
  { caption: "第 1 着 · 红方炮二平五", from: "906 909", to: "559 909" },
  { caption: "第 2 着 · 黑方马８进７", from: "906 82", to: "789 306" },
  { caption: "第 3 着 · 红方马二进三", from: "906 1136", to: "789 909" },
  { caption: "第 4 着 · 黑方马２进３", from: "213 82", to: "330 306" },
];
const demo = document.querySelector("#opening");
const image = demo.querySelector(".board");
const markers = demo.querySelector(".opening-markers");
const origin = demo.querySelector("#opening-origin");
const target = demo.querySelector("#opening-target");
const caption = demo.querySelector("#position");
const previous = demo.querySelector("#back");
const next = demo.querySelector("#forward");
const steps = [...demo.querySelectorAll(".opening-steps button")];
let step = 1;

const frameUrl = index => `assets/opening-${index}.webp?v=2`;

function showMarkers() {
  const { from, to } = positions[step];
  if (!from || !image.complete || !image.naturalWidth) {
    markers.setAttribute("visibility", "hidden");
    return;
  }

  origin.setAttribute("transform", `translate(${from})`);
  target.setAttribute("transform", `translate(${to})`);
  markers.removeAttribute("visibility");
}

function showPosition(index) {
  if (index < 0 || index >= positions.length || index === step) return;

  steps[step].removeAttribute("aria-current");
  step = index;
  steps[step].setAttribute("aria-current", "step");
  image.src = frameUrl(step);
  image.alt = `中炮对屏风马开局示例，${positions[step].caption}`;
  caption.textContent = positions[step].caption;
  showMarkers();
  previous.disabled = step === 0;
  next.disabled = step === positions.length - 1;
  if ((document.activeElement === previous && previous.disabled) ||
      (document.activeElement === next && next.disabled)) {
    steps[step].focus();
  }
}

image.addEventListener("load", showMarkers);
image.addEventListener("error", showMarkers);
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
    if (index !== step) new Image().src = frameUrl(index);
  });
});
