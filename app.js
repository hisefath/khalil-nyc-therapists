"use strict";

const tagsForCards = ["Anxiety", "Depression", "Trauma", "Life transitions", "Addiction", "Spiritual development"];
const quickChoices = [
  ["locations", "New York"], ["focus", "Anxiety"], ["focus", "Trauma"],
  ["focus", "Life transitions"], ["care", "Couples therapy"],
];
const facets = [
  { key: "locations", label: "Location" },
  { key: "focus", label: "Specialty" },
  { key: "languages", label: "Language" },
  { key: "care", label: "Type of care" },
];

const pageSize = 12;
const state = { filters: {}, limit: pageSize, list: false, savedOnly: false, saved: getSaved() };
const search = document.querySelector("#search");
const grid = document.querySelector("#profiles");
const heading = document.querySelector("#directory-title");
const count = document.querySelector("#result-count");
const savedToggle = document.querySelector("#show-saved");
const gridToggle = document.querySelector("#grid-view");
const listToggle = document.querySelector("#list-view");
const resetButton = document.querySelector("#reset");
const savedCount = document.querySelector("#saved-count");
const loadMore = document.querySelector("#load-more");

const bySlug = new Map(staffDirectory.map(person => [person.slug, person]));
const textKey = text => text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
const searchText = new Map(staffDirectory.map(person => [person.slug, textKey([
  person.name, person.role, person.summary, ...person.locations, person.profile.office,
  ...person.profile.biography, ...person.profile.categories,
  ...person.profile.sections.flatMap(section => section.items),
].join(" "))]));
const facetValue = (key, value) => key === "languages" ? value.split(" (")[0] : value;
const filterValues = key => [...new Set(staffDirectory.flatMap(person => person[key].map(value => facetValue(key, value))))].sort();

for (const { key, label } of facets) {
  const options = filterValues(key).map(value => `<option>${escapeHTML(value)}</option>`).join("");
  document.querySelector("#facets").insertAdjacentHTML("beforeend", `
    <label class="facet"><span class="sr-only">${label}</span>
      <select data-filter="${key}"><option value="">${label}</option>${options}</select>
      <span data-icon="chevron" aria-hidden="true">${icon("chevron")}</span>
    </label>`);
}

const quickFilters = document.querySelector("#quick-filters");
for (const [key, option] of quickChoices) {
  quickFilters.insertAdjacentHTML("beforeend", `<button type="button" class="chip" data-quick="${key}" value="${option}" aria-pressed="false">${option}</button>`);
}

function bookmark(person) {
  const saved = state.saved.has(person.slug);
  return `<button type="button" class="icon-button" data-save="${person.slug}" aria-pressed="${saved}" aria-label="${saved ? "Remove saved profile for" : "Save profile for"} ${escapeHTML(person.name)}">${icon("bookmark")}</button>`;
}

function card(person, index, enter = false) {
  const focus = [...person.focus].sort((a, b) => Number(tagsForCards.includes(b)) - Number(tagsForCards.includes(a))).slice(0, 3);
  const locations = person.locations.join(" · ");
  return `<article class="card${enter ? " card-enter" : ""}"${enter ? ` style="--entry-delay:${Math.min(index % pageSize, 5) * 26}ms"` : ""}>
    <div class="card-visual">${portrait(person, index < 3)}${bookmark(person)}</div>
    <div class="card-copy">
      <p class="role">${escapeHTML(person.role)}</p>
      <h3>${escapeHTML(person.name)}</h3>
      ${locations ? `<p class="card-location">${icon("pin")} ${escapeHTML(locations)}</p>` : ""}
      ${person.summary ? `<p class="summary">${escapeHTML(person.summary)}</p>` : ""}
      ${focus.length ? tags(focus) : ""}
      <div class="card-actions"><a href="${profileHref(person)}" data-profile="${person.slug}" aria-label="View profile for ${escapeHTML(person.name)}">View profile <span aria-hidden="true">${icon("arrow")}</span></a></div>
    </div></article>`;
}

function updateBookmark(button, person) {
  const saved = state.saved.has(person.slug);
  button.setAttribute("aria-pressed", String(saved));
  button.setAttribute("aria-label", `${saved ? "Remove saved profile for" : "Save profile for"} ${person.name}`);
}

function render({ append = false, keepLimit = false, entrance = false } = {}) {
  if (!append && !keepLimit) state.limit = pageSize;
  const query = textKey(search.value.trim()).split(/\s+/).filter(Boolean);
  const filters = Object.entries(state.filters).filter(([, value]) => value !== "");
  const results = staffDirectory.filter(person => {
    if (state.savedOnly && !state.saved.has(person.slug)) return false;
    const searchable = searchText.get(person.slug);
    return query.every(word => searchable.includes(word)) &&
      filters.every(([key, value]) => person[key].some(option => facetValue(key, option) === value));
  });

  heading.textContent = state.savedOnly ? "Saved profiles" : "Meet the team";
  count.textContent = `${results.length} ${results.length === 1 ? "profile" : "profiles"}`;
  savedToggle.setAttribute("aria-pressed", String(state.savedOnly));
  savedCount.textContent = String(state.saved.size);
  savedCount.hidden = state.saved.size === 0;
  gridToggle.setAttribute("aria-pressed", String(!state.list));
  listToggle.setAttribute("aria-pressed", String(state.list));
  resetButton.hidden = filters.length === 0 && query.length === 0;

  for (const select of document.querySelectorAll("[data-filter]")) {
    select.value = state.filters[select.dataset.filter] ?? "";
    select.classList.toggle("active", Boolean(select.value));
  }
  for (const chip of quickFilters.querySelectorAll("[data-quick]")) {
    chip.setAttribute("aria-pressed", String(state.filters[chip.dataset.quick] === chip.value));
  }

  grid.classList.toggle("is-list", state.list);
  const visible = results.slice(0, state.limit);
  const previous = append ? grid.children.length : 0;
  if (append && previous > 0) {
    grid.insertAdjacentHTML("beforeend", visible.slice(previous).map((person, index) => card(person, index + previous, true)).join(""));
  } else {
    grid.innerHTML = visible.length ? visible.map((person, index) => card(person, index, entrance)).join("") : `<div class="empty">
    <h3>${state.savedOnly && !state.saved.size ? "Your shortlist is empty" : "No matching profiles"}</h3>
    <p>${state.savedOnly && !state.saved.size ? "Save a profile to come back to it later on this browser." : "Try a broader search or clear your filters."}</p>
    <button type="button" class="button outline" data-empty-action>${state.savedOnly && !state.saved.size ? "Browse staff" : "Clear filters"}</button>
  </div>`;
  }
  loadMore.hidden = visible.length >= results.length;
  loadMore.textContent = `Show ${Math.min(pageSize, results.length - visible.length)} more profiles`;
  listenForImageErrors(grid);
  if (append) grid.children[previous]?.querySelector("[data-profile]")?.focus({ preventScroll: true });
}

function setView(list) {
  if (state.list === list) return;
  state.list = list;
  if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.startViewTransition(() => render({ keepLimit: true }));
  } else {
    render({ keepLimit: true });
  }
}

function clearFilters() {
  state.filters = {};
  search.value = "";
  render();
}

search.addEventListener("input", () => render());
loadMore.addEventListener("click", () => {
  state.limit += pageSize;
  render({ append: true });
});
resetButton.addEventListener("click", () => {
  clearFilters();
  search.focus();
});
document.querySelector("#facets").addEventListener("change", event => {
  const select = event.target.closest("[data-filter]");
  if (!select) return;
  state.filters[select.dataset.filter] = select.value;
  render();
});
quickFilters.addEventListener("click", event => {
  const chip = event.target.closest("[data-quick]");
  if (!chip) return;
  const key = chip.dataset.quick;
  state.filters[key] = state.filters[key] === chip.value ? "" : chip.value;
  render();
});
gridToggle.addEventListener("click", () => setView(false));
listToggle.addEventListener("click", () => setView(true));
savedToggle.addEventListener("click", () => {
  state.savedOnly = !state.savedOnly;
  clearFilters();
  document.querySelector("#directory").scrollIntoView();
});
grid.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) {
    const profileButton = event.target.closest(".card")?.querySelector("[data-profile]");
    if (profileButton && !event.target.closest("a") && !window.getSelection()?.toString()) {
      profileButton.click();
    }
    return;
  }
  if (button.hasAttribute("data-empty-action")) {
    if (!state.saved.size) state.savedOnly = false;
    clearFilters();
    search.focus();
  } else if (button.dataset.save) {
    const person = bySlug.get(button.dataset.save);
    if (state.saved.has(person.slug)) state.saved.delete(person.slug);
    else state.saved.add(person.slug);
    saveProfiles(state.saved);
    if (state.savedOnly) {
      render();
      (grid.querySelector("[data-save]") || grid.querySelector("[data-empty-action]") || savedToggle).focus();
    } else {
      updateBookmark(button, person);
      savedCount.textContent = String(state.saved.size);
      savedCount.hidden = state.saved.size === 0;
    }
  }
});

window.addEventListener("pageshow", event => {
  if (event.persisted) {
    state.saved = getSaved();
    render({ keepLimit: true });
  }
});

render({ entrance: true });
