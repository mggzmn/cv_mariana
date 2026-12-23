// js/controllers.js
// All UI controllers as factory functions.
// Each returns a cleanup function. AbortController for listener teardown.
// ES2024 module. Zero legacy APIs.

import { Storage }  from "./storage.js";
import { I18n }     from "./i18n.js";
import { Renderer } from "./render.js";

// ─── Theme ───────────────────────────────────────────────────────────────────
function ThemeController(state) {
  const btn = document.getElementById("theme-toggle");
  if (!btn) return () => {};

  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  const ac = new AbortController();

  function resolve(theme) {
    return theme === "auto" ? (mq.matches ? "dark" : "light") : theme;
  }

  function apply(theme) {
    const resolved = resolve(theme);
    document.documentElement.dataset.theme = resolved;
    btn.setAttribute("aria-pressed", String(resolved === "dark"));
  }

  apply(state.meta.theme);

  btn.addEventListener("click", () => {
    const current = document.documentElement.dataset.theme;
    const next = current === "dark" ? "light" : "dark";
    state.meta.theme = next;
    apply(next);
    Storage.save(state);
    window.showToast?.(I18n.t(next === "dark" ? "toast.theme.dark" : "toast.theme.light"));
  }, { signal: ac.signal });

  mq.addEventListener("change", (e) => {
    if (state.meta.theme === "auto") apply("auto");
  }, { signal: ac.signal });

  return () => ac.abort();
}

// ─── Text size ────────────────────────────────────────────────────────────────
function TextSizeController(state) {
  const btn = document.getElementById("text-toggle");
  if (!btn) return () => {};

  const ac = new AbortController();

  function apply(isLarge) {
    document.documentElement.classList.toggle("is-large-text", isLarge);
    btn.setAttribute("aria-pressed", String(isLarge));
  }

  apply(state.meta.textSize === "large");

  btn.addEventListener("click", () => {
    const next = !document.documentElement.classList.contains("is-large-text");
    state.meta.textSize = next ? "large" : "normal";
    apply(next);
    Storage.save(state);
    window.showToast?.(I18n.t(next ? "toast.size.large" : "toast.size.normal"));
  }, { signal: ac.signal });

  return () => ac.abort();
}

// ─── Language ─────────────────────────────────────────────────────────────────
function LangController(state) {
  const ac = new AbortController();

  function apply(lang) {
    state.meta.lang = lang;
    I18n.setLang(lang);
    Renderer.renderAll(state);
    // Re-init tabs after re-render
    TabsController();
    document.querySelectorAll("[data-lang]").forEach(btn => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
    });
    Storage.save(state);
    document.dispatchEvent(new CustomEvent("cv:langchange", { detail: { lang }, bubbles: true }));
    window.showToast?.(I18n.t(`toast.lang.${lang}`));
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-lang]");
    if (!btn || btn.dataset.lang === state.meta.lang) return;
    apply(btn.dataset.lang);
  }, { signal: ac.signal });

  return () => ac.abort();
}

// ─── Scroll progress + active nav ─────────────────────────────────────────────
function ScrollController() {
  const fill     = document.querySelector(".reading-progress__fill");
  const navLinks = document.querySelectorAll(".aside-nav__link[href^='#']");
  const ac       = new AbortController();

  function updateProgress() {
    if (!fill) return;
    const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
    const pct = scrollHeight > clientHeight
      ? (scrollTop / (scrollHeight - clientHeight)) * 100
      : 0;
    fill.style.setProperty("--progress", `${Math.min(100, Math.max(0, pct))}%`);
  }

  window.addEventListener("scroll", updateProgress, { passive: true, signal: ac.signal });
  window.addEventListener("resize", updateProgress, { passive: true, signal: ac.signal });
  updateProgress();

  // Active nav link
  if ("IntersectionObserver" in window && navLinks.length) {
    const sections = [...navLinks]
      .map(a => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(a => {
          const isActive = a.getAttribute("href") === `#${entry.target.id}`;
          a.classList.toggle("is-active", isActive);
          isActive ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current");
        });
      });
    }, { threshold: 0.3, rootMargin: "-20% 0px -60% 0px" });

    sections.forEach(s => obs.observe(s));
    ac.signal.addEventListener("abort", () => obs.disconnect());
  }

  return () => ac.abort();
}

// ─── Scroll reveal ────────────────────────────────────────────────────────────
function RevealController() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  if (!("IntersectionObserver" in window)) return () => {};

  const selector = [
    ".identity",
    ".aside-bio",
    ".aside-contact",
    ".cv-section",
    ".bento-card",
    ".exp-item",
    ".edu-item",
    ".cert-item",
    ".lang-item",
  ].join(",");

  const els = document.querySelectorAll(selector);
  if (!els.length) return () => {};

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });

  els.forEach(el => { el.classList.add("reveal"); obs.observe(el); });
  return () => obs.disconnect();
}

// ─── WAI-ARIA Tabs ────────────────────────────────────────────────────────────
function TabsController() {
  document.querySelectorAll("[data-tabs]").forEach(container => {
    // Clone tabs to clear stale listeners after re-render
    const tabs = [...container.querySelectorAll('[role="tab"]')].map(tab => {
      const clone = tab.cloneNode(true);
      tab.replaceWith(clone);
      return clone;
    });
    const panels = tabs.map(t => document.getElementById(t.getAttribute("aria-controls")));

    function activate(idx) {
      tabs.forEach((tab, i) => {
        const active = i === idx;
        tab.setAttribute("aria-selected", String(active));
        tab.tabIndex = active ? 0 : -1;
        if (panels[i]) panels[i].hidden = !active;
      });
    }

    tabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => { activate(idx); tab.focus(); });
      tab.addEventListener("keydown", e => {
        const count = tabs.length;
        const keyMap = {
          ArrowLeft:  (idx - 1 + count) % count,
          ArrowRight: (idx + 1) % count,
          Home: 0,
          End:  count - 1,
        };
        if (!(e.key in keyMap)) return;
        e.preventDefault();
        activate(keyMap[e.key]);
        tabs[keyMap[e.key]].focus();
      });
    });
  });

  return () => {};
}

// ─── Cert filter ──────────────────────────────────────────────────────────────
function FilterController(state) {
  const root   = document.querySelector(".cert-filters");
  const status = document.getElementById("filter-status");
  const ac     = new AbortController();
  let activeFilter = "all";

  function announce(count) {
    if (!status) return;
    status.textContent = "";
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const key = activeFilter === "all" ? "cert.status.all" : "cert.status.filtered";
        status.textContent = I18n.t(key, { count });
      });
    });
  }

  function applyFilter(filter) {
    activeFilter = filter;
    let visible = 0;
    document.querySelectorAll(".cert-item").forEach(item => {
      const match = filter === "all" || item.dataset.category === filter;
      item.hidden = !match;
      if (match) visible++;
    });
    document.querySelectorAll(".cert-filter").forEach(btn => {
      const active = btn.dataset.filter === filter;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    announce(visible);
  }

  if (root) {
    root.addEventListener("click", e => {
      const btn = e.target.closest(".cert-filter");
      if (btn) applyFilter(btn.dataset.filter ?? "all");
    }, { signal: ac.signal });
  }

  document.addEventListener("cv:langchange", () => {
    const count = document.querySelectorAll(".cert-item:not([hidden])").length;
    announce(count);
  }, { signal: ac.signal });

  applyFilter("all");
  return () => ac.abort();
}

// ─── Toast (Popover API) ──────────────────────────────────────────────────────
function ToastController() {
  const toastEl = document.getElementById("toast");
  let timer = null;
  const hasPopover = toastEl && "showPopover" in toastEl;

  window.showToast = (msg, type = "info") => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.dataset.type = type;

    if (hasPopover) {
      try { toastEl.showPopover(); } catch { /* already open */ }
    } else {
      toastEl.classList.remove("toast--hidden");
      toastEl.classList.add("toast--visible");
    }

    clearTimeout(timer);
    timer = setTimeout(() => {
      if (hasPopover) {
        try { toastEl.hidePopover(); } catch { /* already closed */ }
      } else {
        toastEl.classList.remove("toast--visible");
        toastEl.classList.add("toast--hidden");
      }
    }, 3000);
  };

  return () => {
    clearTimeout(timer);
    window.showToast = undefined;
  };
}

// ─── Print ────────────────────────────────────────────────────────────────────
function PrintController() {
  const btn = document.getElementById("btn-print");
  if (!btn) return () => {};
  const ac = new AbortController();
  btn.addEventListener("click", () => window.print(), { signal: ac.signal });
  return () => ac.abort();
}

// ─── Export ───────────────────────────────────────────────────────────────────
function ExportController(state) {
  const btn = document.getElementById("btn-export");
  if (!btn) return () => {};
  const ac = new AbortController();
  btn.addEventListener("click", async () => {
    const { Storage } = await import("./storage.js");
    Storage.exportJSON(state);
    window.showToast?.(I18n.t("toast.export.ok"));
  }, { signal: ac.signal });
  return () => ac.abort();
}

// ─── Import ───────────────────────────────────────────────────────────────────
function ImportController(state) {
  const btn = document.getElementById("btn-import");
  if (!btn) return () => {};

  const ac = new AbortController();
  const input = Object.assign(document.createElement("input"), {
    type: "file",
    accept: ".json,application/json",
    className: "sr-only",
    tabIndex: -1,
  });
  input.setAttribute("aria-hidden", "true");
  document.body.appendChild(input);

  btn.addEventListener("click", () => input.click(), { signal: ac.signal });

  input.addEventListener("change", async () => {
    const file = input.files?.[0];
    if (!file) return;
    try {
      const { Storage } = await import("./storage.js");
      const imported = await Storage.importJSON(file);
      Object.assign(state, imported);
      Renderer.renderAll(state);
      Storage.save(state);
      window.showToast?.(I18n.t("toast.import.ok"));
    } catch {
      window.showToast?.(I18n.t("toast.import.error"), "error");
    }
    input.value = "";
  }, { signal: ac.signal });

  return () => { ac.abort(); input.remove(); };
}

// ─── 3D Model (pause off-screen, respect reduced-motion) ──────────────────────
function Model3DController() {
  const mq     = window.matchMedia("(prefers-reduced-motion: reduce)");
  const models = document.querySelectorAll("model-viewer");
  if (!models.length) return () => {};

  const ac = new AbortController();

  function pause(m) {
    m.removeAttribute("auto-rotate");
    if (typeof m.pause === "function") m.pause();
  }

  function resume(m) {
    if (mq.matches) return;
    m.setAttribute("auto-rotate", "");
    if (typeof m.play === "function") m.play();
  }

  if (mq.matches) { models.forEach(pause); return () => {}; }
  if (!("IntersectionObserver" in window)) return () => {};

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => e.isIntersecting ? resume(e.target) : pause(e.target));
  }, { threshold: 0.1 });

  models.forEach(m => obs.observe(m));
  mq.addEventListener("change", (e) => {
    if (e.matches) models.forEach(pause);
  }, { signal: ac.signal });

  return () => { obs.disconnect(); ac.abort(); };
}

// ─── Main export ──────────────────────────────────────────────────────────────
export const Controllers = {
  init(state) {
    const cleanups = [
      ToastController(),
      ThemeController(state),
      TextSizeController(state),
      LangController(state),
      ScrollController(),
      RevealController(),
      TabsController(),
      FilterController(state),
      PrintController(),
      ExportController(state),
      ImportController(state),
      Model3DController(),
    ];
    return () => cleanups.forEach(fn => fn?.());
  },
};
