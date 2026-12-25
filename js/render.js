// js/render.js
// Pure DOM renderer. Reads state, writes DOM. Zero side effects.
// ES2024 module.

import { I18n } from "./i18n.js";

export const Renderer = {

  renderAll(state) {
    this.renderIdentity(state);
    this.renderAbout(state);
    this.renderExperience(state);
    this.renderProject(state);
    this.renderSkills(state);
    this.renderEducation(state);
    this.renderCertifications(state);
    this.renderLanguages(state);
  },

  renderIdentity(state) {
    const { header } = state;
    const lang = state.meta.lang;

    const name = document.getElementById("hero-title");
    if (name) {
      name.innerHTML = `<span class="name-line">${header.name.split(" ").slice(0, 2).join(" ")}</span><em class="name-line name-line--italic">${header.name.split(" ").slice(2).join(" ")}</em>`;
    }

    const title = document.getElementById("header-title");
    if (title) title.textContent = lang === "en" ? header.titleEn : header.titleEs;

    const loc = document.getElementById("header-location");
    if (loc) loc.textContent = header.location;

    const avail = document.getElementById("header-availability");
    if (avail) avail.textContent = lang === "en" ? header.availabilityEn : header.availabilityEs;

    const email = document.getElementById("header-email");
    if (email) { email.href = `mailto:${header.email}`; email.textContent = header.email; }

    const li = document.getElementById("header-linkedin");
    if (li) li.href = header.linkedin;

    const gh = document.getElementById("header-github");
    if (gh) gh.href = header.github;

    const merian = document.getElementById("header-merian");
    if (merian) merian.href = header.merian;
  },

  renderAbout(state) {
    const lang = state.meta.lang;
    // Update both sidebar bio and main about section
    const sidebarBio = document.getElementById("summary-text");
    const mainAbout  = document.getElementById("about-text");
    const text = lang === "en" ? state.summary.en : state.summary.es;
    if (sidebarBio) sidebarBio.textContent = text;
    if (mainAbout)  mainAbout.textContent  = text;
  },

  renderExperience(state) {
    const lang = state.meta.lang;
    const list = document.getElementById("experience-list");
    if (!list) return;

    list.innerHTML = "";
    const frag = document.createDocumentFragment();

    state.experience.forEach((job, idx) => {
      const li = document.createElement("li");
      li.className = "exp-item";

      const role   = lang === "en" ? job.role.en : job.role.es;
      const period = I18n.formatPeriod(job.period.start, job.period.end, lang);
      const badge  = idx === 0
        ? `<span class="exp-item__badge">${I18n.t("exp.current")}</span>`
        : "";

      const bulletsHTML = job.bullets
        .map(b => `<li>${lang === "en" ? b.en : b.es}</li>`)
        .join("");

      li.innerHTML = `
        <div class="exp-item__content">
          <p class="exp-item__role">${role}</p>
          <p class="exp-item__org">${job.org}</p>
          <ul class="exp-item__bullets">${bulletsHTML}</ul>
        </div>
        <div class="exp-item__period">
          <time>${period}</time>
          ${badge}
        </div>
      `;
      frag.appendChild(li);
    });

    list.appendChild(frag);
  },

  renderProject(state) {
    const lang = state.meta.lang;
    const project = state.projects[0];
    if (!project) return;

    const sub = document.getElementById("project-subtitle");
    if (sub) sub.textContent = lang === "en" ? project.subtitleEn : project.subtitleEs;

    const ctaLabel = document.getElementById("project-cta-label");
    if (ctaLabel) ctaLabel.textContent = I18n.t("project.cta");

    // Stack chips
    const stackEl = document.getElementById("project-stack");
    if (stackEl) {
      stackEl.innerHTML = project.stack
        .map(t => `<li class="stack-chip">${t}</li>`)
        .join("");
    }

    // Tabs
    const tablist = document.getElementById("project-tablist");
    const panels  = document.getElementById("project-panels");
    if (!tablist || !panels) return;

    tablist.innerHTML = "";
    panels.innerHTML  = "";

    project.tabs.forEach((tab, idx) => {
      const isFirst  = idx === 0;
      const label    = lang === "en" ? tab.labelEn   : tab.labelEs;
      const title    = lang === "en" ? tab.titleEn   : tab.titleEs;
      const body     = lang === "en" ? tab.bodyEn    : tab.bodyEs;
      const items    = lang === "en" ? tab.itemsEn   : tab.itemsEs;
      const panelId  = `panel-${tab.id}`;
      const tabId    = `tab-${tab.id}`;

      // Tab button
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "project-tab";
      btn.setAttribute("role", "tab");
      btn.id = tabId;
      btn.setAttribute("aria-controls", panelId);
      btn.setAttribute("aria-selected", String(isFirst));
      btn.tabIndex = isFirst ? 0 : -1;
      btn.textContent = label;
      tablist.appendChild(btn);

      // Panel
      const panel = document.createElement("div");
      panel.className = "project-tabs__panel";
      panel.setAttribute("role", "tabpanel");
      panel.id = panelId;
      panel.setAttribute("aria-labelledby", tabId);
      panel.tabIndex = 0;
      panel.hidden = !isFirst;

      const bodyHTML  = body ? `<p>${body}</p>` : "";
      const itemsHTML = items.map(i => `<li>${i}</li>`).join("");
      panel.innerHTML = `<h3>${title}</h3>${bodyHTML}<ul>${itemsHTML}</ul>`;
      panels.appendChild(panel);
    });
  },

  renderSkills(state) {
    const lang = state.meta.lang;
    const grid = document.getElementById("skills-grid");
    if (!grid) return;

    grid.innerHTML = "";
    const frag = document.createDocumentFragment();

    state.skills.forEach(skill => {
      const article = document.createElement("article");
      article.className = "bento-card";
      article.setAttribute("role", "listitem");
      const title = lang === "en" ? skill.titleEn : skill.titleEs;
      const body  = lang === "en" ? skill.bodyEn  : skill.bodyEs;
      article.innerHTML = `
        <span class="bento-card__icon" aria-hidden="true">${skill.icon}</span>
        <h3 class="bento-card__title">${title}</h3>
        <p class="bento-card__body">${body}</p>
      `;
      frag.appendChild(article);
    });

    grid.appendChild(frag);
  },

  renderEducation(state) {
    const lang = state.meta.lang;
    const list = document.getElementById("education-list");
    if (!list) return;

    list.innerHTML = "";
    const frag = document.createDocumentFragment();

    state.education.forEach(item => {
      const li = document.createElement("li");
      li.className = "edu-item";
      const degree = lang === "en" ? item.degreeEn : item.degreeEs;
      const meta   = [item.institution, item.years].filter(Boolean).join(" · ");
      li.innerHTML = `
        <span class="edu-item__degree">${degree}</span>
        <span class="edu-item__meta">${meta}</span>
      `;
      frag.appendChild(li);
    });

    list.appendChild(frag);
  },

  renderCertifications(state) {
    const lang = state.meta.lang;
    const list = document.getElementById("cert-list");
    if (!list) return;

    list.innerHTML = "";
    const frag = document.createDocumentFragment();

    state.certifications.forEach(cert => {
      const li = document.createElement("li");
      li.className = "cert-item";
      li.dataset.category = cert.category;
      li.dataset.id = cert.id;

      const badge = I18n.t(`cert.badge.${cert.category}`);

      li.innerHTML = `
        <span class="cert-item__title">${cert.title}</span>
        <span class="cert-item__foot">
          <span class="cert-item__issuer">${cert.issuer} · ${cert.year}</span>
          <span class="cert-item__badge">${badge}</span>
        </span>
      `;
      frag.appendChild(li);
    });

    list.appendChild(frag);
  },

  renderLanguages(state) {
    const lang = state.meta.lang;
    const list = document.getElementById("languages-list");
    if (!list) return;

    list.innerHTML = "";
    const frag = document.createDocumentFragment();

    state.languages.forEach(item => {
      const level = lang === "en" ? item.levelEn : item.level;
      const li = document.createElement("li");
      li.className = "lang-item";
      li.innerHTML = `
        <div class="lang-item__info">
          <span class="lang-item__name">${item.lang}</span>
          <span class="lang-item__level">${level}</span>
        </div>
        <div class="lang-item__track"
             role="meter"
             aria-valuenow="${item.proficiency}"
             aria-valuemin="0"
             aria-valuemax="100"
             aria-label="${item.lang}: ${level}">
          <div class="lang-item__fill" style="--pct:${item.proficiency}%"></div>
        </div>
      `;
      frag.appendChild(li);
    });

    list.appendChild(frag);
  },
};
