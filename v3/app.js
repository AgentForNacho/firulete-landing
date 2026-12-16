(() => {
  "use strict";
  const switcher = document.querySelector(".use-switch");
  if (!switcher) return;
  const buttons = [...switcher.querySelectorAll("[data-use]")];
  const panels = [...document.querySelectorAll("[data-panel]")];
  if (!buttons.length || buttons.length !== panels.length) return;

  const activate = (key) => {
    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.dataset.use === key));
    }
    for (const panel of panels) panel.hidden = panel.dataset.panel !== key;
  };

  for (const button of buttons) button.addEventListener("click", () => activate(button.dataset.use));
  activate(buttons[0].dataset.use);
  switcher.hidden = false;
})();

(() => {
  "use strict";
  const scene = document.querySelector(".lab-scene");
  const plane = scene?.querySelector(".lab-plane");
  const sidebar = document.querySelector(".lab-parts");
  if (!plane || !sidebar) return;
  const pins = [...plane.querySelectorAll("[data-pin]")];
  const arrows = [...plane.querySelectorAll("[data-arrow]")];
  const parts = [...sidebar.querySelectorAll("[data-part]")];
  const sync = () => {
    for (const pin of pins) {
      pin.setAttribute("aria-pressed", String(parts.find(part => part.dataset.part === pin.dataset.pin)?.open ?? false));
    }
    for (const arrow of arrows) {
      arrow.classList.toggle("is-active", Boolean(parts.find(part => part.dataset.part === arrow.dataset.arrow)?.open));
    }
  };
  for (const part of parts) {
    part.open = part.dataset.part === "1";
    part.addEventListener("toggle", sync);
  }
  for (const pin of pins) {
    pin.hidden = false;
    pin.addEventListener("click", () => {
      const selected = parts.find(part => part.dataset.part === pin.dataset.pin);
      const opening = !selected?.open;
      for (const part of parts) part.open = opening && part === selected;
      sync();
    });
  }
  sync();
})();
