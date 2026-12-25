// js/i18n.js
// Bilingual ES/EN translation engine.
// All UI strings live here — no DOM snapshot tricks.
// ES2024 module.

export const TRANSLATIONS = {
  es: {
    // ── Document ──────────────────────────────────────────────────────────────
    "doc.title": "Mariana G. Guzmán García · Learning Technology & Accessibility Specialist",

    // ── Skip link ─────────────────────────────────────────────────────────────
    "skip": "Saltar al contenido",

    // ── Toolbar ───────────────────────────────────────────────────────────────
    "toolbar.label": "Preferencias y acciones",

    // ── Preference labels (describe the NEXT action) ──────────────────────────
    "prefs.langGroup":        "Idioma",
    // These keys are used in controllers.js via refreshPreferenceLabels()
    "prefs.theme.toDark":     "Tema oscuro",
    "prefs.theme.toLight":    "Tema claro",
    "prefs.size.toLarge":     "Texto grande",
    "prefs.size.toNormal":    "Texto normal",
    // Legacy keys — kept for any older data-i18n references in HTML
    "prefs.theme":            "Modo oscuro",
    "prefs.size":             "Texto grande (A+)",

    // ── Status badge (populated by Renderer, but key kept here as fallback) ──
    "hero.available": "Disponible para proyectos",

    // ── Navigation ────────────────────────────────────────────────────────────
    "nav.label":          "Secciones del currículum",
    "nav.about":          "Sobre mí",
    "nav.merian":         "Proyecto Merian",
    "nav.skills":         "Competencias",
    "nav.experience":     "Experiencia",
    "nav.education":      "Formación",
    "nav.certifications": "Certificaciones",
    "nav.languages":      "Idiomas",
    "nav.contact":        "Contacto",
    "aside.label":        "Identidad y contacto",

    // ── Toolbar actions ───────────────────────────────────────────────────────
    "action.print":  "Imprimir / PDF",
    "action.export": "Exportar JSON",
    "action.import": "Importar JSON",

    // ── Section titles ────────────────────────────────────────────────────────
    "section.about":          "Perfil profesional",
    "section.projects":       "Proyecto destacado · Merian Framework",
    "section.skills":         "Áreas de especialización",
    "section.experience":     "Experiencia profesional",
    "section.education":      "Formación académica",
    "section.certifications": "Licencias y certificaciones",
    "section.languages":      "Idiomas",
    "section.contact":        "Contacto",

    // ── Experience ────────────────────────────────────────────────────────────
    "exp.list.label": "Historial profesional",
    "exp.current":    "Actual",

    // ── Projects ──────────────────────────────────────────────────────────────
    "project.cta":        "Ver demo en vivo (nueva pestaña)",
    "project.stack.label": "Stack tecnológico",
    "project.tabs.label":  "Detalles del proyecto Merian",

    // ── Certifications ────────────────────────────────────────────────────────
    "cert.filter.label":     "Filtrar por categoría",
    "cert.filter.all":       "Todas",
    "cert.filter.lxd":       "LXD & Accesibilidad",
    "cert.filter.dev":       "Dev & IA",
    "cert.badge.lxd":        "LXD",
    "cert.badge.dev":        "Dev",
    "cert.status.all":       "Mostrando {count} certificaciones",
    "cert.status.filtered":  "Mostrando {count} certificaciones en la categoría seleccionada",

    // ── Footer ────────────────────────────────────────────────────────────────
    "footer.lead":   "Disponible para colaborar en proyectos de e-learning, accesibilidad digital y desarrollo de experiencias de aprendizaje.",
    "footer.rights": "© 2026 Mariana G. Guzmán García. Todos los derechos reservados.",
    "footer.a11y":   "Diseñado conforme a WCAG 2.2 nivel AA.",

    // ── Toast / announcement messages ─────────────────────────────────────────
    "toast.theme.dark":    "Modo oscuro activado",
    "toast.theme.light":   "Modo claro activado",
    "toast.size.large":    "Texto grande activado",
    "toast.size.normal":   "Tamaño de texto restaurado",
    "toast.lang.es":       "Idioma cambiado a español",
    "toast.lang.en":       "Language changed to English",
    "toast.export.ok":     "CV exportado como JSON",
    "toast.import.ok":     "CV importado correctamente",
    "toast.import.error":  "Error al importar: archivo inválido",
  },

  en: {
    "doc.title": "Mariana G. Guzmán García · Learning Technology & Accessibility Specialist",
    "skip": "Skip to main content",
    "toolbar.label": "Preferences and actions",
    "prefs.langGroup":        "Language",
    "prefs.theme.toDark":     "Dark mode",
    "prefs.theme.toLight":    "Light mode",
    "prefs.size.toLarge":     "Large text",
    "prefs.size.toNormal":    "Normal text",
    "prefs.theme":            "Dark mode",
    "prefs.size":             "Large text (A+)",
    "hero.available":         "Available for projects",
    "nav.label":          "Résumé sections",
    "nav.about":          "About",
    "nav.merian":         "Merian Project",
    "nav.skills":         "Skills",
    "nav.experience":     "Experience",
    "nav.education":      "Education",
    "nav.certifications": "Certifications",
    "nav.languages":      "Languages",
    "nav.contact":        "Contact",
    "aside.label":        "Identity and contact",
    "action.print":  "Print / PDF",
    "action.export": "Export JSON",
    "action.import": "Import JSON",
    "section.about":          "Professional profile",
    "section.projects":       "Featured project · Merian Framework",
    "section.skills":         "Areas of expertise",
    "section.experience":     "Professional experience",
    "section.education":      "Academic background",
    "section.certifications": "Licenses and certifications",
    "section.languages":      "Languages",
    "section.contact":        "Contact",
    "exp.list.label": "Professional history",
    "exp.current":    "Current",
    "project.cta":         "View live demo (new tab)",
    "project.stack.label": "Tech stack",
    "project.tabs.label":  "Merian project details",
    "cert.filter.label":    "Filter by category",
    "cert.filter.all":      "All",
    "cert.filter.lxd":      "LXD & Accessibility",
    "cert.filter.dev":      "Dev & AI",
    "cert.badge.lxd":       "LXD",
    "cert.badge.dev":       "Dev",
    "cert.status.all":      "Showing {count} certifications",
    "cert.status.filtered": "Showing {count} certifications in the selected category",
    "footer.lead":   "Available to collaborate on e-learning, digital accessibility, and learning experience development projects.",
    "footer.rights": "© 2026 Mariana G. Guzmán García. All rights reserved.",
    "footer.a11y":   "Designed according to WCAG 2.2 level AA.",
    "toast.theme.dark":   "Dark mode enabled",
    "toast.theme.light":  "Light mode enabled",
    "toast.size.large":   "Large text enabled",
    "toast.size.normal":  "Normal text size restored",
    "toast.lang.es":      "Idioma cambiado a español",
    "toast.lang.en":      "Language changed to English",
    "toast.export.ok":    "CV exported as JSON",
    "toast.import.ok":    "CV imported successfully",
    "toast.import.error": "Import error: invalid file",
  },
};

export const I18n = {
  current: "es",

  /**
   * Returns the translated string for `key` in the current language.
   * Falls back to "es". Replaces {token} placeholders with params values.
   * @param {string} key
   * @param {Record<string, string | number>} [params]
   * @returns {string}
   */
  t(key, params) {
    const dict = TRANSLATIONS[this.current] ?? TRANSLATIONS.es;
    let str = dict[key] ?? TRANSLATIONS.es[key] ?? key;
    if (params) {
      for (const [token, value] of Object.entries(params)) {
        str = str.replaceAll(`{${token}}`, String(value));
      }
    }
    return str;
  },

  /**
   * Updates all [data-i18n], [data-i18n-html], [data-i18n-aria-label] and
   * [data-i18n-placeholder] elements under the given root (defaults to document).
   * @param {string} lang
   * @param {Document | Element} [root]
   */
  setLang(lang, root = document) {
    if (lang !== "es" && lang !== "en") return;
    this.current = lang;
    document.documentElement.lang = lang;
    document.title = this.t("doc.title");

    root.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      el.textContent = this.t(key);
    });

    root.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.dataset.i18nHtml;
      el.innerHTML = this.t(key);
    });

    root.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {
      const key = el.dataset.i18nAriaLabel;
      el.setAttribute("aria-label", this.t(key));
    });

    root.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      el.placeholder = this.t(key);
    });
  },

  /**
   * Formats an ISO date string to a localised short month+year string.
   * Uses UTC noon to avoid timezone edge-case date shifts.
   * @param {string} isoDate - e.g. "2026-02-01"
   * @param {string} [lang]
   * @returns {string} e.g. "feb. 2026" / "Feb 2026"
   */
  formatDate(isoDate, lang = this.current) {
    const [year, month, day] = isoDate.split("-").map(Number);
    const date = new Date(Date.UTC(year, month - 1, day ?? 1, 12, 0, 0));
    return new Intl.DateTimeFormat(lang === "en" ? "en-US" : "es-MX", {
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    }).format(date);
  },

  /**
   * Formats a date range into a human-readable period string.
   * @param {string} start - ISO date
   * @param {string | null} end - ISO date or null for "present"
   * @param {string} [lang]
   * @returns {string}
   */
  formatPeriod(start, end, lang = this.current) {
    const startStr = this.formatDate(start, lang);
    const endStr = end
      ? this.formatDate(end, lang)
      : lang === "en"
        ? "Present"
        : "Presente";
    return `${startStr} – ${endStr}`;
  },
};
