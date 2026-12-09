(() => {
  "use strict";
  const root = document.querySelector("[data-carousel]");
  if (!root) return;
  const flavors = [
    ["abacaxi", "Abacaxi", "#ebe79a"],
    ["coco", "Água de Coco", "#c5e3f0"],
    ["limao", "Limão", "#d9e8a1"],
    ["morango", "Morango", "#f6c4d6"],
    ["neutro", "Neutro", "#e0e1e3"],
    ["uva", "Uva", "#eca8d8"]
  ];
  const stage = root.querySelector(".stage");
  const buttons = [...root.querySelectorAll("[data-index]")];
  const counter = document.getElementById("flavor-counter");
  const label = document.getElementById("flavor-name");
  const pack = document.getElementById("flavor-pack");
  const status = document.getElementById("flavor-status");
  let index = 2;
  let touch;
  function select(next, direction = 1) {
    next = (next + flavors.length) % flavors.length;
    if (next === index) return;
    index = next;
    const [slug, name, accent] = flavors[index];
    const count = String(index + 1).padStart(2, "0");
    stage.classList.remove("change");
    stage.style.setProperty("--accent", accent);
    stage.style.setProperty("--enter", direction > 0 ? "1.5rem" : "-1.5rem");
    pack.dataset.pack = slug;
    label.textContent = name;
    counter.textContent = count + " / 06";
    buttons.forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
    status.textContent = name + ". Sabor " + (index + 1) + " de " + flavors.length + ".";
    void stage.offsetWidth;
    stage.classList.add("change");
  }
  buttons.forEach((button, i) => button.addEventListener("click", () => select(i, i < index ? -1 : 1)));
  root.querySelectorAll("[data-step]").forEach(button => button.addEventListener("click", () => {
    const step = Number(button.dataset.step);
    select(index + step, step);
  }));
  root.addEventListener("keydown", event => {
    const step = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0;
    if (!step || event.altKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    select(index + step, step);
  });
  stage.addEventListener("pointerdown", event => {
    if (event.pointerType !== "touch" || !event.isPrimary) return;
    touch = { x: event.clientX, y: event.clientY, id: event.pointerId };
  });
  stage.addEventListener("pointerup", event => {
    if (!touch || touch.id !== event.pointerId) return;
    const x = event.clientX - touch.x;
    const y = event.clientY - touch.y;
    touch = undefined;
    if (Math.abs(x) < 40 || Math.abs(x) < 1.4 * Math.abs(y)) return;
    const step = x < 0 ? 1 : -1;
    select(index + step, step);
  });
  stage.addEventListener("pointercancel", () => { touch = undefined; });
})();
