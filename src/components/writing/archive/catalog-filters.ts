import { bindBookmarks } from "./bookmarks";

const normalize = (value: string) =>
  value.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").trim();

function setupCatalog() {
  const catalog = document.getElementById("catalog");
  const nav = document.getElementById("archive-nav");
  const input = document.querySelector<HTMLInputElement>("#archive-search");
  if (!catalog || !nav || !input) return;

  const chips = [...nav.querySelectorAll<HTMLButtonElement>("button[data-filter]")];
  const clear = document.getElementById("archive-search-clear");
  const reset = document.getElementById("archive-reset");
  const counter = document.getElementById("archive-count");
  const unit = document.getElementById("archive-unit");
  const empty = document.getElementById("archive-empty");
  const articles = [...catalog.querySelectorAll<HTMLElement>(".archive-item")].map(item => ({
    item,
    category: item.dataset.category,
    text: normalize(item.dataset.search ?? ""),
    inCollection: item.hasAttribute("data-in-collection"),
    bookmark: item.querySelector<HTMLButtonElement>("button[data-save]"),
  }));
  const total = Number(counter?.dataset.total ?? articles.length);
  let category = "all";

  const render = () => {
    const terms = normalize(input.value).split(/\s+/).filter(Boolean);
    const filtered = category !== "all" || terms.length > 0;
    catalog.toggleAttribute("data-filtered", filtered);
    chips.forEach(chip => chip.setAttribute("aria-pressed", String(chip.dataset.filter === category)));

    // The unfiltered issue lists each collection once. Its notes are searchable individually.
    let matches = 0;
    for (const entry of articles) {
      const matchesType = category === "saved"
        ? entry.bookmark?.getAttribute("aria-pressed") === "true"
        : category === "all" || entry.category === category;
      entry.item.hidden =
        (!filtered && entry.inCollection) ||
        !matchesType ||
        !terms.every(term => entry.text.includes(term));
      if (!entry.item.hidden) matches++;
    }
    const count = filtered ? matches : total;
    if (counter && counter.textContent !== String(count)) counter.textContent = String(count);
    if (unit) {
      const label = count === 1 ? unit.dataset.one : unit.dataset.many;
      if (label && unit.textContent !== label) unit.textContent = label;
    }
    if (empty) {
      empty.hidden = matches !== 0;
      empty.toggleAttribute("data-saved-empty", !matches && category === "saved" && !terms.length);
    }
    if (clear) clear.hidden = !input.value;
    if (reset) reset.hidden = !filtered;
  };

  const restore = () => {
    const params = new URLSearchParams(location.search);
    const type = params.get("tipo");
    category = type && chips.some(chip => chip.dataset.filter === type) ? type : "all";
    input.value = params.get("q") ?? "";
    render();
  };

  const update = () => {
    // When the toolbar sticks, bring the start of the results back just below it.
    const offset = catalog.getBoundingClientRect().top - nav.getBoundingClientRect().bottom;
    if (offset < -1) window.scrollBy({ top: offset, behavior: "instant" });
    render();
    const url = new URL(location.href);
    // A shared filter should open on its results, even after visiting the footer.
    url.hash = "";
    if (category === "all") url.searchParams.delete("tipo");
    else url.searchParams.set("tipo", category);
    const query = input.value.trim();
    if (query) url.searchParams.set("q", query);
    else url.searchParams.delete("q");
    if (url.href !== location.href) history.replaceState(history.state, "", url);
  };

  const clearSearch = () => {
    input.value = "";
    update();
    input.focus({ preventScroll: true });
  };

  chips.forEach(chip => chip.addEventListener("click", () => {
    category = chip.dataset.filter || "all";
    update();
  }));
  bindBookmarks(catalog, button => {
    if (category !== "saved") return;
    render();
    if (!button) return;
    // A removed saved item loses focus. Move to the next result or the filter.
    const index = articles.findIndex(entry => entry.bookmark === button);
    const next = articles.slice(index + 1).find(entry => !entry.item.hidden)
      ?? articles.findLast(entry => !entry.item.hidden);
    (next?.bookmark ?? chips.find(chip => chip.dataset.filter === "saved"))?.focus();
  });
  input.addEventListener("input", update);
  input.form?.addEventListener("submit", event => event.preventDefault());
  clear?.addEventListener("click", clearSearch);
  reset?.addEventListener("click", () => {
    category = "all";
    clearSearch();
  });
  input.addEventListener("keydown", event => {
    if (event.key !== "Escape" || event.isComposing) return;
    event.preventDefault();
    if (input.value) clearSearch();
    else input.blur();
  });
  document.addEventListener("keydown", event => {
    if (event.key !== "/" || event.defaultPrevented || event.isComposing ||
        event.metaKey || event.ctrlKey || event.altKey) return;
    const target = event.target;
    if (target instanceof HTMLElement &&
        (target.isContentEditable || target.closest("input, textarea, select, [role=textbox], dialog"))) return;
    event.preventDefault();
    input.focus();
    input.select();
  });
  window.addEventListener("popstate", restore);
  window.addEventListener("pageshow", restore);
  restore();
}

setupCatalog();
