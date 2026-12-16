"use strict";

const iconPaths = {
  bookmark: '<path d="M6 4h12v16l-6-4-6 4z"/>',
  out: '<path d="M7 17 17 7M7 7h10v10"/>',
  down: '<path d="M12 4v15m-6-6 6 6 6-6"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  search: '<circle cx="10.8" cy="10.8" r="6.3"/><path d="m16 16 4.2 4.2"/>',
  left: '<path d="M20 12H4m7 7-7-7 7-7"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  grid: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h1m-1 6h1m-1 6h1"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  pin: '<path d="M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/>',
};

const storeKey = "khalil-nyc-saved";
function getSaved() {
  try {
    const saved = JSON.parse(localStorage.getItem(storeKey) ?? "[]");
    return new Set(Array.isArray(saved) ? saved.filter(slug => staffDirectory.some(person => person.slug === slug)) : []);
  } catch {
    return new Set();
  }
}

function icon(name) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name]}</svg>`;
}
document.querySelectorAll("[data-icon]").forEach(node => { node.innerHTML = icon(node.dataset.icon); });

function escapeHTML(text) {
  return String(text).replace(/[&<>"']/g, character => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]
  ));
}

function portrait(person, eager = false, profilePage = false) {
  const gender = person.gender?.toLowerCase();
  const avatarArtwork = {
    female: "assets/avatars/navy-hijab.svg",
    male: "assets/avatars/navy-thobe-kufi.svg",
  }[gender];
  const hidden = person.image ? " hidden" : "";
  const avatar = avatarArtwork
    ? `<img class="portrait avatar" src="${avatarArtwork}" width="440" height="510" alt="" decoding="async"${hidden}>`
    : `<svg class="portrait avatar" viewBox="0 0 440 510" aria-hidden="true"${hidden}>
        <path fill="#355476" d="M53 442c10-96 67-154 167-154s157 58 167 154c-47 30-105 44-167 44S100 472 53 442Z"/>
        <path fill="#c69475" d="M155 171c0-49 27-86 65-86s65 37 65 86v51c0 42-30 77-65 77s-65-35-65-77Z"/>
      </svg>`;
  if (!person.image) return avatar;
  const src = profilePage ? `assets/profile-portraits/${encodeURIComponent(person.slug)}.webp` : person.image;
  return `<img class="portrait" src="${escapeHTML(src)}" width="${profilePage ? 820 : 960}" height="${profilePage ? 950 : 720}" alt="" loading="${eager ? "eager" : "lazy"}" decoding="async">${avatar}`;
}

function listenForImageErrors(container) {
  for (const img of container.querySelectorAll("img.portrait:not(.avatar)")) {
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

function saveProfiles(saved) {
  try {
    localStorage.setItem(storeKey, JSON.stringify([...saved]));
  } catch {
    // The current view can still update if browser storage is unavailable.
  }
}
function profileHref(person) {
  return `profile.html?staff=${encodeURIComponent(person.slug)}`;
}
