"use strict";

const iconPaths = {
  bookmark: '<path d="M6 4h12v16l-6-4-6 4z"/>',
  out: '<path d="M7 17 17 7M7 7h10v10"/>',
  down: '<path d="M12 4v15m-6-6 6 6 6-6"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  search: '<circle cx="10.8" cy="10.8" r="6.3"/><path d="m16 16 4.2 4.2"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  grid: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h1m-1 6h1m-1 6h1"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  pin: '<path d="M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/>',
};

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

const storeKey = "khalil-nyc-saved";
function getSaved() {
  try {
    const saved = JSON.parse(localStorage.getItem(storeKey) ?? "[]");
    return new Set(Array.isArray(saved) ? saved.filter(slug => staffDirectory.some(person => person.slug === slug)) : []);
  } catch {
    return new Set();
  }
}

const pageSize = 12;
const state = { filters: {}, limit: pageSize, list: false, savedOnly: false, saved: getSaved() };
const search = document.querySelector("#search");
const grid = document.querySelector("#profiles");
const dialog = document.querySelector("#profile-dialog");
const heading = document.querySelector("#directory-title");
const count = document.querySelector("#result-count");
const savedToggle = document.querySelector("#show-saved");
const gridToggle = document.querySelector("#grid-view");
const listToggle = document.querySelector("#list-view");
const resetButton = document.querySelector("#reset");
const savedCount = document.querySelector("#saved-count");
const loadMore = document.querySelector("#load-more");
let opener = null;
let activeProfile = null;

function icon(name) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name]}</svg>`;
}
document.querySelectorAll("[data-icon]").forEach(node => { node.innerHTML = icon(node.dataset.icon); });

function escapeHTML(text) {
  return String(text).replace(/[&<>"']/g, character => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]
  ));
}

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

function fallbackClass(person) {
  const gender = person.gender.toLowerCase();
  return ["female", "male"].includes(gender) ? gender : "unspecified";
}

function portrait(person, eager = false) {
  const avatar = `<div class="portrait avatar ${fallbackClass(person)}" aria-hidden="true"${person.image ? " hidden" : ""}><span class="shoulders"></span><span class="clothing"></span><span class="head"></span></div>`;
  if (!person.image) return avatar;
  return `<img class="portrait" src="${escapeHTML(person.image)}" width="960" height="720" alt="" loading="${eager ? "eager" : "lazy"}" decoding="async">${avatar}`;
}

function listenForImageErrors(container) {
  for (const img of container.querySelectorAll("img.portrait")) {
    const showAvatar = () => {
      img.hidden = true;
      img.nextElementSibling.hidden = false;
    };
    if (img.complete && img.naturalWidth === 0) showAvatar();
    else img.addEventListener("error", showAvatar, { once: true });
  }
}

function tags(items) {
  return `<ul class="tags">${items.map(item => `<li>${escapeHTML(item)}</li>`).join("")}</ul>`;
}

function bookmark(person) {
  const saved = state.saved.has(person.slug);
  return `<button type="button" class="icon-button" data-save="${person.slug}" aria-pressed="${saved}" aria-label="${saved ? "Remove saved profile for" : "Save profile for"} ${escapeHTML(person.name)}">${icon("bookmark")}</button>`;
}

function card(person, index) {
  const focus = [...person.focus].sort((a, b) => Number(tagsForCards.includes(b)) - Number(tagsForCards.includes(a))).slice(0, 3);
  const locations = person.locations.join(" · ");
  return `<article class="card">
    <div class="card-visual">${portrait(person, index < 3)}${bookmark(person)}</div>
    <div class="card-copy">
      <p class="role">${escapeHTML(person.role)}</p>
      <h3>${escapeHTML(person.name)}</h3>
      ${locations ? `<p class="card-location">${icon("pin")} ${escapeHTML(locations)}</p>` : ""}
      ${person.summary ? `<p class="summary">${escapeHTML(person.summary)}</p>` : ""}
      ${focus.length ? tags(focus) : ""}
      <div class="card-actions"><button type="button" data-profile="${person.slug}" aria-label="View profile for ${escapeHTML(person.name)}">View profile <span aria-hidden="true">${icon("arrow")}</span></button></div>
    </div></article>`;
}

function updateBookmark(button, person) {
  const saved = state.saved.has(person.slug);
  button.setAttribute("aria-pressed", String(saved));
  button.setAttribute("aria-label", `${saved ? "Remove saved profile for" : "Save profile for"} ${person.name}`);
}

function render({ append = false, keepLimit = false } = {}) {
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
    grid.insertAdjacentHTML("beforeend", visible.slice(previous).map((person, index) => card(person, index + previous)).join(""));
  } else {
    grid.innerHTML = visible.length ? visible.map(card).join("") : `<div class="empty">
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

function showProfile(person, button) {
  opener = button;
  activeProfile = person;
  const profile = person.profile;
  const location = profile.office || person.locations.join(" · ");
  const contactLinks = profile.emails.map(email =>
    `<a href="mailto:${escapeHTML(email)}">${escapeHTML(email)}</a>`
  );
  if (profile.phone) {
    contactLinks.push(`<a href="${escapeHTML(profile.phone.href)}">${escapeHTML(profile.phone.label)}</a>`);
  }

  const body = document.querySelector("#profile-body");
  body.innerHTML = `
    <div class="drawer-cover">${portrait(person, true)}</div>
    <div class="drawer-copy">
      <p class="role">${escapeHTML(person.role)}</p>
      <h2 id="profile-title">${escapeHTML(person.name)}</h2>
      ${location ? `<p class="location">${icon("pin")} ${profile.office ? "Office: " : "Listed region: "}${escapeHTML(location)}</p>` : ""}
      ${profile.availability ? `<p class="profile-availability">${escapeHTML(profile.availability)}</p>` : ""}
      ${contactLinks.length ? `<section class="profile-contact"><h3>Contact</h3><ul>${contactLinks.map(link => `<li>${link}</li>`).join("")}</ul></section>` : ""}
      <section class="profile-bio">
        <h3>Biography</h3>
        ${profile.biography.map(paragraph => `<p>${escapeHTML(paragraph)}</p>`).join("")}
      </section>
      ${profile.sections.map(({ label, items }) => `<section><h3>${escapeHTML(label)}</h3>${tags(items)}</section>`).join("")}
      ${profile.categories.length ? `<details class="profile-categories"><summary>Official directory categories</summary>${tags(profile.categories)}</details>` : ""}
      <div class="drawer-links">
        ${profile.availability ? "" : `<a class="button gold" href="https://khalilcenter.com/request-appointment">Request an appointment ${icon("out")}</a>`}
        <a class="button outline" href="${escapeHTML(person.source)}">Read the official profile ${icon("out")}</a>
      </div>
    </div>`;
  listenForImageErrors(body);
  dialog.showModal();
  dialog.scrollTop = 0;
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
    if (profileButton && !window.getSelection()?.toString()) {
      showProfile(bySlug.get(profileButton.dataset.profile), profileButton);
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
    try {
      localStorage.setItem(storeKey, JSON.stringify([...state.saved]));
    } catch {
      // The shortlist still works in memory if storage is unavailable.
    }
    if (state.savedOnly) {
      render();
      (grid.querySelector("[data-save]") || grid.querySelector("[data-empty-action]") || savedToggle).focus();
    } else {
      updateBookmark(button, person);
      savedCount.textContent = String(state.saved.size);
      savedCount.hidden = state.saved.size === 0;
    }
  } else if (button.dataset.profile) {
    showProfile(bySlug.get(button.dataset.profile), button);
  }
});
document.querySelector("#close-profile").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener("close", () => {
  const profileButton = opener?.isConnected ? opener : grid.querySelector(`[data-profile="${activeProfile?.slug}"]`);
  (profileButton || search).focus({ preventScroll: true });
  opener = null;
  activeProfile = null;
});
render();
