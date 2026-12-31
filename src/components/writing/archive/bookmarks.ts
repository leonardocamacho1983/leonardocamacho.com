// One key per canonical path lets tabs save different stories independently.
const prefix = "lc:archive:saved:";

function mark(button: HTMLButtonElement, saved: boolean) {
  button.setAttribute("aria-pressed", String(saved));
  button.querySelector("svg")?.setAttribute("fill", saved ? "currentColor" : "none");
  const label = saved ? button.dataset.labelRemove : button.dataset.labelSave;
  if (label) {
    button.setAttribute("aria-label", label);
    button.title = label;
  }
}

export function bindBookmarks(root: Element, onChange?: (button?: HTMLButtonElement) => void) {
  const buttons = root.querySelectorAll<HTMLButtonElement>("button[data-save]");
  if (!buttons.length) return;
  let canPersist = true;
  const restore = () => {
    if (!canPersist) return;
    try {
      buttons.forEach(button => mark(button, localStorage.getItem(prefix + button.dataset.save) === "1"));
    } catch {
      // When storage is blocked, keep the current selection until navigation.
      canPersist = false;
    }
    onChange?.();
  };
  buttons.forEach(button => button.addEventListener("click", () => {
    const saved = button.getAttribute("aria-pressed") !== "true";
    mark(button, saved);
    if (canPersist) {
      const key = prefix + button.dataset.save;
      try {
        if (saved) localStorage.setItem(key, "1");
        else localStorage.removeItem(key);
      } catch {
        canPersist = false;
      }
    }
    onChange?.(button);
  }));
  window.addEventListener("pageshow", restore);
  window.addEventListener("storage", event => {
    if (event.key === null || event.key.startsWith(prefix)) restore();
  });
  restore();
}
