"use strict";

/* ==========================================================================
   Mariana G. Guzmán García — Portafolio y CV web
   app.js · Vanilla JS (ES6+) · Sin dependencias externas
   Controladores independientes (Single Responsibility):
     - StorageHelper              · persistencia en localStorage
     - Announcer                  · región aria-live
     - ThemeController            · modo claro / oscuro
     - TextSizeController         · tamaño de texto ampliado (A+)
     - LanguageController         · idioma ES / EN en tiempo real
     - TabsController             · pestañas accesibles (patrón WAI-ARIA)
     - CertificationsController   · filtros por categoría
     - ScrollProgressController   · barra de progreso de lectura (decorativa)
     - RevealController           · revelado de contenido al hacer scroll
     - Model3DController          · integración <model-viewer> accesible
   ========================================================================== */

(function () {
  const STORAGE_KEYS = Object.freeze({
    theme:    "mg-theme",
    textSize: "mg-textsize",
    lang:     "mg-lang"
  });

  const DARK_SCHEME_QUERY = "(prefers-color-scheme: dark)";

  /* -------------------------------------------------------------------------
     Traducciones (EN). El idioma ES se obtiene por snapshot del HTML original.
     ------------------------------------------------------------------------- */
  const I18N_EN = {
    title: "Mariana G. Guzmán García · Learning Technology & Accessibility Specialist",
    text: {
      skip:              "Skip to main content",
      "prefs.theme":     "Dark mode",
      "prefs.size":      "Large text (A+)",
      "nav.about":       "About",
      "nav.merian":      "Merian Project",
      "nav.skills":      "Skills",
      "nav.experience":  "Experience",
      "nav.education":   "Education",
      "nav.certifications": "Certifications",
      "nav.contact":     "Contact",
      "hero.eyebrow":    "Professional portfolio & web résumé",
      "hero.roles":      "Learning Technology Specialist · Digital Learning Developer · Accessibility Specialist",
      "hero.location":   "Oaxaca de Juárez, Mexico",
      "hero.email":      "Email mggzmn91@gmail.com",
      "hero.linkedin":   "LinkedIn profile (opens in a new tab)",
      "hero.portfolio":  "Portfolio on GitHub Pages (opens in a new tab)",
      "about.title":     "Professional profile",
      "about.body":      "Systems Engineer with a Master's degree in Educational Technology and Digital Competencies, specialized in the design and architecture of accessible, interactive digital learning ecosystems (LXD). Solid experience combining Full Stack web development, LMS platform management and e-learning standards (SCORM 1.2/2004) with international accessibility regulations (WCAG, Section 508, ADA) and UX principles. Proven track record leading engineering teams, optimizing the usability of educational content and turning pedagogical needs into scalable technological solutions.",
      "merian.title":    "Featured project · Merian Framework",
      "merian.subtitle": "Enterprise HTML5 framework and hybrid e-Learning presentation engine.",
      "merian.tab1":     "Hybrid architecture",
      "merian.tab2":     "Modular subsystems",
      "merian.tab3":     "Multimedia & SCORM",
      "merian.panel1.title": "Two presentation paradigms",
      "merian.panel1.body":  "An engine capable of rendering the same content under two experience modes, with no external dependencies:",
      "merian.panel2.title": "Over 10 subsystems under Clean Architecture and SOLID",
      "merian.panel2.body":  "Decoupled, specialized modules that ensure maintainability and scalability:",
      "merian.panel3.title": "Multimedia, accessibility and SCORM orchestration",
      "merian.panel3.item1": "Centralized audio and modal coordination without track overlapping.",
      "merian.panel3.item2": "Integrated WebVTT (.vtt) subtitles.",
      "merian.panel3.item3": "Automatic pause on tab change to reduce cognitive load.",
      "merian.panel3.item4": "Dual SCORM 1.2 / 2004 interoperability.",
      "merian.panel3.item5": "Technical knowledge base of 46 documents.",
      "merian.cta":      "View the live Merian demo (opens in a new tab)",
      "skills.title":    "Key skills",
      "skills.edu.title": "Educational technology",
      "skills.edu.body":  "LMS management and support, SCORM 1.2/2004, Adobe Captivate, instructional design, EXD method, gamification (Gameful Learning) and learning analytics.",
      "skills.a11y.title": "Accessibility, UX and AI",
      "skills.a11y.body":  "WCAG 2.1 AA standards, Section 508, ADA, inclusive design, user-centered design (UX), accessible multimedia creation and responsible AI principles.",
      "skills.dev.title":  "Web development",
      "skills.dev.body":   "JavaScript (ES6+), Clean Architecture & SOLID, Observer APIs, HTML5, CSS3, PHP, Laravel, Vue.js, MySQL and development of interactive resources (SCOs).",
      "skills.lead.title": "Leadership and management",
      "skills.lead.body":  "Engineering team leadership, agile methodologies, technical recruiting, mentoring, technical documentation and budget management.",
      "exp.title":          "Professional experience",
      "exp.job1.period":    "February 2026 – Present",
      "exp.job1.role":      "Learning Technology Specialist",
      "exp.job1.org":       "Independent / Freelance",
      "exp.job1.b1":        "Design and architecture of digital learning experiences, hybrid presentation engines (Merian Framework), branching simulations and content applying the EXD method, UX principles and learning analytics.",
      "exp.job1.b2":        "Integration of pedagogical strategies with international digital accessibility standards (WCAG 2.1 AA) to guarantee inclusive, multi-device educational environments.",
      "exp.job2.period":    "November 2023 – February 2026",
      "exp.job2.role":      "Engineering Lead",
      "exp.job2.org":       "Mexico Development Center",
      "exp.job2.b1":        "Leadership, training and mentoring of technical teams, actively participating in recruiting, interviewing, selection and professional development processes.",
      "exp.job2.b2":        "Technical analysis and incident resolution on LMS platforms to optimize performance, usability and user experience.",
      "exp.job2.b3":        "Development of interactive, responsive learning experiences (JavaScript, HTML, CSS), ensuring cross-browser compatibility and compliance with WCAG and Section 508 criteria.",
      "exp.job3.period":    "February 2021 – November 2023",
      "exp.job3.role":      "Full Stack Web Developer",
      "exp.job3.org":       "Mexico Development Center",
      "exp.job3.b1":        "Took over support, technical maintenance and stabilization of a third-party LMS platform and its interactive learning resources (SCOs) in the absence of prior documentation.",
      "exp.job3.b2":        "Development of responsive interfaces and PHP features for course license management, integrating SCORM standards and Adobe Captivate.",
      "exp.job3.b3":        "Execution of digital accessibility audits and improvements under Section 508 requirements and multi-device compatibility.",
      "exp.job4.period":    "December 2020 – February 2021",
      "exp.job4.role":      "Freelance Educational Technology Specialist",
      "exp.job4.org":       "Independent Consulting",
      "exp.job4.b1":        "Digital education consulting for the transition of teaching processes to virtual environments, designing instructional sequences and accessible, student-centered work plans.",
      "exp.job5.period":    "November 2019 – April 2020",
      "exp.job5.role":      "Web Programmer (Laravel & Vue.js)",
      "exp.job5.org":       "Ideas Eficientes DC SA de CV (Guadalajara)",
      "exp.job5.b1":        "Full Stack development (Laravel, Vue.js) of an inventory management system for the textile industry, optimizing tracking from cutting to finished product through responsive interfaces.",
      "exp.job6.period":    "January 2019 – October 2019",
      "exp.job6.role":      "Honorary Web Developer & Educational Content Designer",
      "exp.job6.org":       "General Coordination of Educational Inclusion and Innovation (Mexico City)",
      "exp.job6.b1":        "Development of an internal PHP and MySQL system for the organization's operational management.",
      "exp.job6.b2":        "Design of instructional sequences, preparation of accessible technical documentation and delivery of hands-on workshops for a programming school.",
      "exp.job7.period":    "September 2017 – July 2018",
      "exp.job7.role":      "IT Assistant",
      "exp.job7.org":       "Secretariat of National Defense (SEDENA · Oaxaca)",
      "exp.job7.b1":        "Database management, system maintenance and consolidation of large volumes of state personnel information through statistical reports in Excel.",
      "edu.title":          "Academic background",
      "edu.item1.title":    "Master's Degree in Educational Technology and Digital Competencies",
      "edu.item1.meta":     "UNIR Mexico · 2019 – 2020",
      "edu.item2.title":    "Diploma in Educational Neurotechnology and Innovation",
      "edu.item2.meta":     "UNIR Mexico · 2020",
      "edu.item3.title":    "Diploma in Foundations of the Digital Educational Community",
      "edu.item3.meta":     "UNIR Mexico · 2019 – 2020",
      "edu.item4.title":    "Diploma in Digital Resources for the Classroom",
      "edu.item4.meta":     "UNIR Mexico · 2019",
      "edu.item5.title":    "Diploma in Marketing, Advertising and Social Media",
      "edu.item5.meta":     "ENEB · 2018 – 2019",
      "edu.item6.title":    "B.Eng. in Computer Systems Engineering",
      "edu.item6.meta":     "Specialization in Web Development",
      "cert.title":         "Licenses and certifications",
      "cert.filter.all":    "All",
      "cert.filter.lxd":    "Instructional design, LXD and accessibility",
      "cert.filter.dev":    "Web development, AI and management",
      "cert.c1.title":      "Google UX Design Professional Certificate (v.3)",
      "cert.c1.meta":       "Coursera · 2026",
      "cert.c2.title":      "Learning Experience Design: Orientation to the Profession",
      "cert.c2.meta":       "University of Michigan · 2026",
      "cert.c3.title":      "Create Video, Audio and Infographics for Online Learning",
      "cert.c3.meta":       "Macquarie University · 2026",
      "cert.c4.title":      "An Introduction to Accessibility and Inclusive Design",
      "cert.c4.meta":       "University of Illinois Urbana-Champaign · 2026",
      "cert.c5.title":      "Instructional Design Foundations and Applications",
      "cert.c5.meta":       "University of Illinois Urbana-Champaign · 2026",
      "cert.c6.title":      "Instructional Design for Active Learning",
      "cert.c6.meta":       "Tecnológico de Monterrey · 2026",
      "cert.c7.title":      "Instructional Design Models for Digital Environments",
      "cert.c7.meta":       "Tecnológico de Monterrey · 2026",
      "cert.c8.title":      "GL101x: Leading Change — Go Beyond Gamification with Gameful Learning",
      "cert.c8.meta":       "University of Michigan · 2026",
      "cert.c9.title":      "Best Practices in Online Teaching and the Educator's New Role",
      "cert.c9.meta":       "IE Foundation · 2020",
      "cert.c10.title":     "Responsible AI: Applying AI Principles with Google Cloud",
      "cert.c10.meta":      "Google Cloud · 2026",
      "cert.c11.title":     "Project Management with Agile Methodologies",
      "cert.c11.meta":      "Fundación Telefónica · 2021",
      "cert.c12.title":     "Become a Full-Stack Web Developer",
      "cert.c12.meta":      "LinkedIn Learning · 2020",
      "cert.c13.title":     "JavaScript Algorithms and Data Structures",
      "cert.c13.meta":      "freeCodeCamp · 2020",
      "cert.c14.title":     "Responsive Web Design",
      "cert.c14.meta":      "freeCodeCamp · 2020",
      "cert.c15.title":     "Fundamentals of Digital Marketing",
      "cert.c15.meta":      "Google Spain · 2017",
      "footer.title":       "Contact",
      "footer.lead":        "Available to collaborate on e-learning, digital accessibility and learning experience development projects.",
      "footer.email":       "Email mggzmn91@gmail.com",
      "footer.linkedin":    "LinkedIn profile (opens in a new tab)",
      "footer.portfolio":   "Portfolio on GitHub Pages (opens in a new tab)",
      "footer.rights":      "© 2026 Mariana G. Guzmán García. All rights reserved.",
      "footer.a11y":        "Designed according to WCAG 2.1 level AA."
    },
    html: {
      "merian.panel1.item1": "<strong>Sequential slide mode:</strong> linear, PowerPoint-style step-by-step navigation.",
      "merian.panel1.item2": "<strong>Navigable website mode:</strong> section-by-section browsing with dynamic scroll and visibility synchronization.",
      "merian.panel2.item1": "<strong>Visibility engine:</strong> IntersectionObserver and ResizeObserver.",
      "merian.panel2.item2": "<strong>Table of contents:</strong> synchronized in real time with the visible section.",
      "merian.panel2.item3": "<strong>Interactive glossary:</strong> linked terms within the content.",
      "merian.panel2.item4": "<strong>Quiz Engine:</strong> assessment engine built with the Strategy pattern.",
      "merian.panel2.item5": "<strong>ConsoleNav:</strong> debugging console for QA.",
      "merian.panel2.item6": "<strong>Audio / Modal Coordinator:</strong> centralized audio and modal orchestration."
    },
    aria: {
      "prefs.label":       "Inclusive preferences",
      "prefs.themeGroup":  "Color theme",
      "prefs.sizeGroup":   "Text size",
      "prefs.langGroup":   "Language",
      "nav.label":         "Main navigation",
      "hero.contactLabel": "Contact details",
      "merian.stackLabel": "Project technologies",
      "merian.tabsLabel":  "Merian project details",
      "cert.filterLabel":  "Filter certifications by category"
    },
    msg: {
      themeDark:      "Dark mode enabled",
      themeLight:     "Light mode enabled",
      sizeLarge:      "Large text enabled",
      sizeNormal:     "Normal text size restored",
      lang:           "Language changed to English",
      filterAll:      "Showing all certifications ({count})",
      filterCategory: "Showing {count} certifications in the selected category"
    }
  };

  /* -------------------------------------------------------------------------
     StorageHelper · encapsula el acceso a localStorage con tolerancia a fallos
     ------------------------------------------------------------------------- */
  const StorageHelper = {
    get(key) {
      try {
        return window.localStorage.getItem(key);
      } catch (_) {
        return null;
      }
    },
    set(key, value) {
      try {
        window.localStorage.setItem(key, value);
      } catch (_) {
        /* Almacenamiento no disponible (modo privado): se ignora. */
      }
    }
  };

  /* -------------------------------------------------------------------------
     Announcer · canal único para la región aria-live="polite"
     ------------------------------------------------------------------------- */
  const Announcer = {
    region: null,
    init() {
      this.region = document.getElementById("live-region");
    },
    /**
     * Anuncia un mensaje accesible con un pequeño retraso para garantizar
     * que AT lo lea incluso cuando el texto es idéntico al anterior.
     * @param {string} message
     */
    say(message) {
      if (!this.region) return;
      this.region.textContent = "";
      window.setTimeout(() => {
        this.region.textContent = message;
      }, 60);
    }
  };

  /* -------------------------------------------------------------------------
     Snapshot del idioma ES (evita duplicar contenido — principio DRY)
     ------------------------------------------------------------------------- */
  const EsSnapshot = {
    text:  {},
    html:  {},
    aria:  {},
    title: document.title,
    capture() {
      document.querySelectorAll("[data-i18n]").forEach((el) => {
        this.text[el.getAttribute("data-i18n")] = el.textContent;
      });
      document.querySelectorAll("[data-i18n-html]").forEach((el) => {
        this.html[el.getAttribute("data-i18n-html")] = el.innerHTML;
      });
      document.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {
        this.aria[el.getAttribute("data-i18n-aria-label")] = el.getAttribute("aria-label");
      });
    }
  };

  /* -------------------------------------------------------------------------
     ThemeController · modo claro / oscuro con persistencia y seguimiento
     del sistema operativo cuando el usuario no ha elegido manualmente.
     ------------------------------------------------------------------------- */
  const ThemeController = {
    button:     null,
    mediaQuery: null,
    init() {
      this.button     = document.getElementById("theme-toggle");
      this.mediaQuery = window.matchMedia(DARK_SCHEME_QUERY);

      const stored       = StorageHelper.get(STORAGE_KEYS.theme);
      const initialTheme = stored || (this.mediaQuery.matches ? "dark" : "light");
      this.apply(initialTheme);

      this.button.addEventListener("click", () => this.toggle());

      const handleSystemChange = (event) => {
        if (StorageHelper.get(STORAGE_KEYS.theme)) return;
        this.apply(event.matches ? "dark" : "light");
      };
      if (typeof this.mediaQuery.addEventListener === "function") {
        this.mediaQuery.addEventListener("change", handleSystemChange);
      }
    },
    /**
     * Aplica el tema y sincroniza el estado accesible del botón.
     * @param {"light"|"dark"} theme
     */
    apply(theme) {
      document.documentElement.setAttribute("data-theme", theme);
      const isDark = theme === "dark";
      this.button.setAttribute("aria-pressed", String(isDark));
    },
    toggle() {
      const current = document.documentElement.getAttribute("data-theme");
      const next    = current === "dark" ? "light" : "dark";
      this.apply(next);
      StorageHelper.set(STORAGE_KEYS.theme, next);
      Announcer.say(
        next === "dark"
          ? LanguageController.getMessage("themeDark")
          : LanguageController.getMessage("themeLight")
      );
    }
  };

  /* -------------------------------------------------------------------------
     TextSizeController · tamaño de texto ampliado (A+) con persistencia
     ------------------------------------------------------------------------- */
  const TextSizeController = {
    button: null,
    init() {
      this.button = document.getElementById("text-toggle");
      const stored = StorageHelper.get(STORAGE_KEYS.textSize);
      this.apply(stored === "large");

      this.button.addEventListener("click", () => {
        const next = !document.documentElement.classList.contains("is-large-text");
        this.apply(next);
        StorageHelper.set(STORAGE_KEYS.textSize, next ? "large" : "normal");
        Announcer.say(
          next
            ? LanguageController.getMessage("sizeLarge")
            : LanguageController.getMessage("sizeNormal")
        );
      });
    },
    /**
     * @param {boolean} isLarge
     */
    apply(isLarge) {
      document.documentElement.classList.toggle("is-large-text", isLarge);
      this.button.setAttribute("aria-pressed", String(isLarge));
    }
  };

  /* -------------------------------------------------------------------------
     LanguageController · cambio de idioma ES / EN en tiempo real
     ------------------------------------------------------------------------- */
  const LanguageController = {
    buttons:     [],
    current:     "es",
    initialised: false,
    init() {
      this.buttons = Array.from(document.querySelectorAll("[data-lang]"));
      const stored = StorageHelper.get(STORAGE_KEYS.lang);
      this.current = stored === "en" ? "en" : "es";

      EsSnapshot.capture();
      this.render(this.current);

      this.buttons.forEach((button) => {
        button.addEventListener("click", () => {
          const lang = button.getAttribute("data-lang");
          if (lang === this.current) return;
          this.setLanguage(lang);
        });
      });
      this.initialised = true;
    },
    /**
     * Cambia el idioma activo, lo renderiza y emite un evento de cambio.
     * @param {"es"|"en"} lang
     */
    setLanguage(lang) {
      if (lang !== "es" && lang !== "en") return;
      this.current = lang;
      this.render(lang);
      StorageHelper.set(STORAGE_KEYS.lang, lang);
      Announcer.say(this.getMessage("lang"));
      document.dispatchEvent(new CustomEvent("app:languagechange", { detail: { lang } }));
    },
    render(lang) {
      const isEnglish = lang === "en";

      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        el.textContent = this.resolve("text", key, isEnglish);
      });
      document.querySelectorAll("[data-i18n-html]").forEach((el) => {
        const key = el.getAttribute("data-i18n-html");
        el.innerHTML = this.resolve("html", key, isEnglish);
      });
      document.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {
        const key = el.getAttribute("data-i18n-aria-label");
        el.setAttribute("aria-label", this.resolve("aria", key, isEnglish));
      });

      document.documentElement.lang = lang;
      document.title = isEnglish ? I18N_EN.title : EsSnapshot.title;

      this.buttons.forEach((button) => {
        const isActive = button.getAttribute("data-lang") === lang;
        button.setAttribute("aria-pressed", String(isActive));
      });
    },
    /**
     * Resuelve el texto localizado con respaldo al snapshot ES.
     * @param {"text"|"html"|"aria"} type
     * @param {string} key
     * @param {boolean} isEnglish
     * @returns {string}
     */
    resolve(type, key, isEnglish) {
      if (isEnglish && I18N_EN[type] && I18N_EN[type][key] !== undefined) {
        return I18N_EN[type][key];
      }
      return EsSnapshot[type][key];
    },
    /**
     * Devuelve un mensaje localizado, reemplazando tokens {key}.
     * @param {string} key
     * @param {Record<string,string|number>} [params]
     * @returns {string}
     */
    getMessage(key, params) {
      const dictionary = this.current === "en" ? I18N_EN.msg : MESSAGES_ES;
      let message = dictionary[key] || "";
      if (params) {
        Object.keys(params).forEach((token) => {
          message = message.replace(`{${token}}`, String(params[token]));
        });
      }
      return message;
    }
  };

  /* Mensajes en ES (los EN viven en I18N_EN.msg). */
  const MESSAGES_ES = Object.freeze({
    themeDark:      "Modo oscuro activado",
    themeLight:     "Modo claro activado",
    sizeLarge:      "Tamaño de texto ampliado activado",
    sizeNormal:     "Tamaño de texto normal restaurado",
    lang:           "Idioma cambiado a español",
    filterAll:      "Mostrando todas las certificaciones ({count})",
    filterCategory: "Mostrando {count} certificaciones de la categoría seleccionada"
  });

  /* -------------------------------------------------------------------------
     TabsController · patrón WAI-ARIA Tablist con navegación por teclado
     (flechas, Home, End)
     ------------------------------------------------------------------------- */
  const TabsController = {
    KEY_MAP: Object.freeze({
      ArrowLeft:  -1,
      ArrowRight:  1,
      ArrowUp:    -1,
      ArrowDown:   1
    }),
    init() {
      document.querySelectorAll("[data-tabs]").forEach((container) =>
        this.setup(container)
      );
    },
    /**
     * Inicializa un grupo de pestañas con sus paneles.
     * @param {HTMLElement} container
     */
    setup(container) {
      const tabs   = Array.from(container.querySelectorAll('[role="tab"]'));
      const panels = tabs.map((tab) =>
        document.getElementById(tab.getAttribute("aria-controls"))
      );

      tabs.forEach((tab, index) => {
        tab.addEventListener("click",   () =>
          this.activate(tabs, panels, index)
        );
        tab.addEventListener("keydown", (event) =>
          this.handleKeydown(event, tabs, panels, index)
        );
      });
    },
    /**
     * @param {KeyboardEvent} event
     * @param {HTMLElement[]} tabs
     * @param {HTMLElement[]} panels
     * @param {number} index
     */
    handleKeydown(event, tabs, panels, index) {
      const { key } = event;
      let targetIndex = null;

      if (key === "Home") {
        targetIndex = 0;
      } else if (key === "End") {
        targetIndex = tabs.length - 1;
      } else if (this.KEY_MAP[key] !== undefined) {
        const offset = this.KEY_MAP[key];
        targetIndex  = (index + offset + tabs.length) % tabs.length;
      }

      if (targetIndex === null) return;

      event.preventDefault();
      this.activate(tabs, panels, targetIndex);
      tabs[targetIndex].focus();
    },
    /**
     * @param {HTMLElement[]} tabs
     * @param {HTMLElement[]} panels
     * @param {number} activeIndex
     */
    activate(tabs, panels, activeIndex) {
      tabs.forEach((tab, index) => {
        const isActive = index === activeIndex;
        tab.setAttribute("aria-selected", String(isActive));
        tab.tabIndex = isActive ? 0 : -1;
        if (panels[index]) {
          panels[index].hidden = !isActive;
        }
      });
    }
  };

  /* -------------------------------------------------------------------------
     CertificationsController · filtros interactivos por categoría
     ------------------------------------------------------------------------- */
  const CertificationsController = {
    FILTERS: Object.freeze({ all: "all", lxd: "lxd", dev: "dev" }),
    buttons:      [],
    items:        [],
    status:       null,
    activeFilter: "all",
    init() {
      this.buttons = Array.from(document.querySelectorAll(".filter-btn"));
      this.items   = Array.from(document.querySelectorAll(".cert-item"));
      this.status  = document.getElementById("filter-status");

      this.buttons.forEach((button) => {
        button.addEventListener("click", () =>
          this.apply(button.getAttribute("data-filter"))
        );
      });

      this.refreshStatus();
      document.addEventListener("app:languagechange", () => this.refreshStatus());
    },
    /**
     * @param {string} filter
     */
    apply(filter) {
      if (!Object.prototype.hasOwnProperty.call(this.FILTERS, filter)) return;
      this.activeFilter = filter;

      this.buttons.forEach((button) => {
        const isActive = button.getAttribute("data-filter") === filter;
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
      });

      this.items.forEach((item) => {
        const matches =
          filter === this.FILTERS.all ||
          item.getAttribute("data-category") === filter;
        item.hidden = !matches;
      });

      const count = this.items.filter((item) => !item.hidden).length;
      this.status.textContent = this.buildStatusMessage(count);
    },
    refreshStatus() {
      const count = this.items.filter((item) => !item.hidden).length;
      this.status.textContent = this.buildStatusMessage(count);
    },
    /**
     * @param {number} count
     * @returns {string}
     */
    buildStatusMessage(count) {
      return this.activeFilter === this.FILTERS.all
        ? LanguageController.getMessage("filterAll",      { count })
        : LanguageController.getMessage("filterCategory", { count });
    }
  };

  /* -------------------------------------------------------------------------
     ScrollProgressController · barra de progreso de lectura (decorativa)
     ------------------------------------------------------------------------- */
  const ScrollProgressController = {
    bar:          null,
    handleScroll: null,
    init() {
      this.bar = document.querySelector(".scroll-progress__bar");
      if (!this.bar) return;

      this.handleScroll = () => this.render();
      window.addEventListener("scroll", this.handleScroll, { passive: true });
      window.addEventListener("resize", this.handleScroll, { passive: true });
      this.render();
    },
    render() {
      const doc       = document.documentElement;
      const scrollable = doc.scrollHeight - doc.clientHeight;
      const ratio      = scrollable > 0 ? doc.scrollTop / scrollable : 0;
      const progress   = Math.min(100, Math.max(0, ratio * 100));
      this.bar.style.setProperty("--scroll-progress", `${progress}%`);
    }
  };

  /* -------------------------------------------------------------------------
     RevealController · revelado progresivo con IntersectionObserver.
     Si el usuario prefiere movimiento reducido, no se oculta nada.
     ------------------------------------------------------------------------- */
  const RevealController = {
    SELECTOR: [
      ".hero__text > *",
      ".hero__model",
      ".about__text > *",
      ".about__model",
      ".section__title",
      ".section__lead",
      ".chips",
      ".tabs",
      ".cta-row",
      ".card",
      ".timeline__item",
      ".education-item",
      ".filters",
      ".cert-list",
      ".footer__content > *",
      ".footer__model"
    ].join(","),
    observer: null,
    init() {
      const prefersReducedMotion =
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReducedMotion || !("IntersectionObserver" in window)) return;

      const elements = Array.from(document.querySelectorAll(this.SELECTOR));
      if (elements.length === 0) return;

      this.observer = new IntersectionObserver(
        (entries) => this.onIntersect(entries),
        { threshold: 0.1, rootMargin: "0px 0px -8% 0px" }
      );

      elements.forEach((element) => {
        element.classList.add("reveal");
        this.observer.observe(element);
      });
    },
    /**
     * @param {IntersectionObserverEntry[]} entries
     */
    onIntersect(entries) {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        this.observer.unobserve(entry.target);
      });
    }
  };

  /* -------------------------------------------------------------------------
     Model3DController · gestión accesible de los elementos <model-viewer>
     Responsabilidades:
       1. Detectar prefers-reduced-motion y detener la rotación automática.
       2. Pausar la rotación de modelos fuera del viewport (IntersectionObserver).
       3. Reanudar la rotación solo para modelos visibles y si el usuario
          no prefiere movimiento reducido.
       4. Escuchar cambios dinámicos en prefers-reduced-motion (p.ej. el usuario
          cambia la configuración del SO en tiempo real).
     Nunca expone text alternativo en modelos marcados aria-hidden="true";
     esa responsabilidad pertenece al HTML.
     ------------------------------------------------------------------------- */
  const Model3DController = {
    models:            [],
    reducedMotion:     false,
    motionQuery:       null,
    visibilityObserver: null,

    init() {
      this.motionQuery   = window.matchMedia("(prefers-reduced-motion: reduce)");
      this.reducedMotion = this.motionQuery.matches;

      /* Escucha cambios en la preferencia del sistema. */
      const handleMotionChange = (event) => {
        this.reducedMotion = event.matches;
        this.applyMotionPreference();
      };
      if (typeof this.motionQuery.addEventListener === "function") {
        this.motionQuery.addEventListener("change", handleMotionChange);
      }

      /* Recoge todos los <model-viewer> del documento. */
      this.models = Array.from(document.querySelectorAll("model-viewer"));
      if (this.models.length === 0) return;

      this.applyMotionPreference();
      this.setupVisibilityObserver();
    },

    /**
     * Activa o desactiva la rotación automática según la preferencia de movimiento.
     * Cuando reducedMotion es true, siempre detiene; cuando es false, respeta
     * si el modelo estaba activo por el observer de visibilidad.
     */
    applyMotionPreference() {
      this.models.forEach((model) => {
        if (this.reducedMotion) {
          this.pauseModel(model);
        } else if (model.dataset.inViewport === "true") {
          this.resumeModel(model);
        }
      });
    },

    /**
     * Observa la visibilidad de cada modelo en el viewport para pausar
     * los que están fuera de pantalla, ahorrando recursos de GPU.
     */
    setupVisibilityObserver() {
      if (!("IntersectionObserver" in window)) return;

      this.visibilityObserver = new IntersectionObserver(
        (entries) => this.onVisibilityChange(entries),
        { threshold: 0.1 }
      );

      this.models.forEach((model) => {
        this.visibilityObserver.observe(model);
      });
    },

    /**
     * @param {IntersectionObserverEntry[]} entries
     */
    onVisibilityChange(entries) {
      entries.forEach((entry) => {
        const model = /** @type {HTMLElement} */ (entry.target);
        if (entry.isIntersecting) {
          model.dataset.inViewport = "true";
          if (!this.reducedMotion) {
            this.resumeModel(model);
          }
        } else {
          model.dataset.inViewport = "false";
          this.pauseModel(model);
        }
      });
    },

    /**
     * Pausa la rotación de un <model-viewer>.
     * @param {Element} model
     */
    pauseModel(model) {
      if (typeof model.pause === "function") {
        model.pause();
      }
      model.removeAttribute("auto-rotate");
    },

    /**
     * Reanuda la rotación de un <model-viewer>.
     * @param {Element} model
     */
    resumeModel(model) {
      model.setAttribute("auto-rotate", "");
      if (typeof model.play === "function") {
        model.play();
      }
    }
  };

  /* -------------------------------------------------------------------------
     Bootstrap — inicialización ordenada en DOMContentLoaded
     ------------------------------------------------------------------------- */
  function init() {
    Announcer.init();
    LanguageController.init();
    ThemeController.init();
    TextSizeController.init();
    TabsController.init();
    CertificationsController.init();
    ScrollProgressController.init();
    RevealController.init();
    Model3DController.init();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
