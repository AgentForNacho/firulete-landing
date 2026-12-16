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
