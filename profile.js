"use strict";

const page = document.querySelector("#profile");
const slug = new URLSearchParams(window.location.search).get("staff");
const person = staffDirectory.find(entry => entry.slug === slug);
const appointmentUrl = "https://khalilcenter.com/request-appointment";
const backLink = document.querySelector("#profile-back");

if (document.referrer) {
  const previous = new URL(document.referrer);
  const current = new URL(window.location.href);
  if (previous.origin === current.origin &&
      [new URL(".", current).pathname, new URL("index.html", current).pathname].includes(previous.pathname)) {
    backLink.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      window.history.back();
    });
  }
}

function renderProfile(person) {
  const profile = person.profile;
  const saved = getSaved();
  const location = profile.office || person.locations.join(" · ");
  const languages = profile.sections.find(section => section.label === "Languages");
  const specialties = profile.sections.filter(section => section !== languages);
  const focus = specialties.find(section => section.label === "Clinical focus");
  const clinic = /psychotherap|psycholog|counsel|clinician|clinical social worker|therapist|psychiatr/i.test(person.role) &&
    !/religious consultant|board|development|marketing|operations|billing/i.test(person.role);
  const primaryAction = clinic && !profile.availability
    ? `<a class="button gold" href="${appointmentUrl}">Request an appointment ${icon("out")}</a>`
    : `<a class="button gold" href="${escapeHTML(person.source)}">Official profile ${icon("out")}</a>`;

  const contactLinks = [];
  if (profile.phone) {
    contactLinks.push(`<a href="${escapeHTML(profile.phone.href)}">${escapeHTML(profile.phone.label)}</a>`);
  }
  if (profile.emails.length) {
    contactLinks.push(...profile.emails.map(email => `<a href="mailto:${escapeHTML(email)}">${escapeHTML(email)}</a>`));
  }

  page.innerHTML = `
    <article class="person-page" aria-labelledby="person-name">
      <div class="person-hero">
        <header class="person-identity">
          <p class="person-role">${escapeHTML(person.role)}</p>
          <h1 id="person-name">${escapeHTML(person.name)}</h1>
          ${location ? `<p class="person-location">${icon("pin")} <span>${profile.office ? "Office · " : "Listed region · "}${escapeHTML(location)}</span></p>` : ""}
          ${profile.availability ? `<p class="person-notice">${escapeHTML(profile.availability)}</p>` : ""}
          <div class="person-actions">
            ${primaryAction}
            <button class="person-save" id="save-person" type="button" aria-pressed="${saved.has(person.slug)}">${icon("bookmark")} <span>${saved.has(person.slug) ? "Saved" : "Save profile"}</span></button>
          </div>
          ${focus ? `<section class="person-focus" aria-labelledby="focus-preview"><h2 id="focus-preview">Clinical focus</h2>
            ${tags(focus.items.slice(0, 3))}
            <a href="#clinical-focus">See all focus areas ${icon("arrow")}</a>
          </section>` : ""}
        </header>
        <div class="person-photo${person.image ? "" : " is-illustrated"}">
          <svg class="portrait-arch" viewBox="0 0 420 505" fill="none" aria-hidden="true">
            <path pathLength="1" d="M24 501V225C24 122 83 66 210 17c127 49 186 105 186 208v276"/>
            <path pathLength="1" d="M46 501V228c0-90 51-142 164-187 113 45 164 97 164 187v273"/>
            <circle cx="210" cy="17" r="4"/>
            <path class="arch-star" d="M66 154v18m-9-9h18m274-30v13m-6.5-6.5h13"/>
          </svg>
          ${portrait(person, true, true)}
          ${person.image ? `<svg class="orbit-loader" viewBox="0 0 64 64" aria-hidden="true">
          <circle cx="32" cy="32" r="25"/><circle cx="32" cy="32" r="25" pathLength="100"/>
          <path d="M32 24v16m-8-8h16"/>
        </svg>` : ""}
        </div>
        <div class="person-overview">
          ${languages ? `<section aria-labelledby="person-languages"><h2 id="person-languages">Languages</h2>${tags(languages.items)}</section>` : ""}
          ${contactLinks.length ? `<section aria-labelledby="person-contact"><h2 id="person-contact">Contact</h2><ul class="person-contact">${contactLinks.map(link => `<li>${link}</li>`).join("")}</ul></section>` : ""}
          ${clinic && !profile.availability ? `<a class="person-source" href="${escapeHTML(person.source)}">Official profile ${icon("out")}</a>` : ""}
        </div>
      </div>
      <div class="person-information">
        <section class="person-bio" aria-labelledby="person-biography">
          <h2 id="person-biography">About ${escapeHTML(person.name)}</h2>
          ${profile.biography.map(paragraph => `<p>${escapeHTML(paragraph)}</p>`).join("")}
        </section>
        ${specialties.length || profile.categories.length ? `<div class="person-sections">
          ${specialties.map(section => `<details class="person-detail"${section === focus ? ' id="clinical-focus"' : ""} open><summary>${escapeHTML(section.label)} ${icon("chevron")}</summary>${tags(section.items)}</details>`).join("")}
          ${profile.categories.length ? `<details class="person-detail person-directory-tags"><summary>Official directory categories ${icon("chevron")}</summary>${tags(profile.categories)}</details>` : ""}
        </div>` : ""}
      </div>
    </article>`;
  listenForImageErrors(page);
  const photo = page.querySelector(".person-photo");
  const image = photo.querySelector("img");
  if (image && !image.complete) {
    photo.dataset.loading = "";
    const ready = () => delete photo.dataset.loading;
    image.addEventListener("load", ready, { once: true });
    image.addEventListener("error", ready, { once: true });
  }
  const saveButton = document.querySelector("#save-person");
  saveButton.addEventListener("click", () => {
    const adding = !saved.has(person.slug);
    if (adding) saved.add(person.slug);
    else saved.delete(person.slug);
    saveProfiles(saved);
    saveButton.setAttribute("aria-pressed", String(adding));
    saveButton.querySelector("span").textContent = adding ? "Saved" : "Save profile";
  });
}

if (person) {
  document.title = `${person.name} · Khalil Center Staff Directory`;
  renderProfile(person);
} else {
  page.innerHTML = `<section class="empty"><h1>Profile unavailable</h1>
    <p>Browse the directory to find a staff profile.</p>
    <a class="button outline" href="index.html#directory">Browse staff ${icon("arrow")}</a>
  </section>`;
}
