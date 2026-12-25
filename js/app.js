// js/app.js — ES2024 module entry point.
// Boot sequence: load state → apply theme/lang pre-paint → render → control.

import { CV_DATA }     from "./data.js";
import { Storage }     from "./storage.js";
import { I18n }        from "./i18n.js";
import { Renderer }    from "./render.js";
import { Controllers } from "./controllers.js";

// ── 1. Load persisted state or fall back to seed data ─────────────────────────
// Pass the current data version so stale localStorage caches are discarded.
const state = Storage.load(CV_DATA.meta.version) ?? structuredClone(CV_DATA);

// ── 2. Apply theme + text-size before first paint (no flash) ─────────────────
const resolvedTheme =
  state.meta.theme === "auto"
    ? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
    : state.meta.theme;

document.documentElement.dataset.theme = resolvedTheme;

if (state.meta.textSize === "large") {
  document.documentElement.classList.add("is-large-text");
}

// ── 3. Apply language ─────────────────────────────────────────────────────────
document.documentElement.lang = state.meta.lang;
I18n.current = state.meta.lang;

// ── 4. Initial DOM render from state ─────────────────────────────────────────
Renderer.renderAll(state);

// ── 5. Apply static i18n strings (labels, aria, etc.) ────────────────────────
I18n.setLang(state.meta.lang);

// ── 6. Boot all controllers ───────────────────────────────────────────────────
Controllers.init(state);
