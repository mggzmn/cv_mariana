// js/storage.js
// Persistence layer — localStorage, JSON export/import.
// ES2024 module. Zero legacy APIs.

const STORAGE_KEY = "mg-cv-data";

let _saveTimer = null;

export const Storage = {
  /**
   * Loads persisted state from localStorage.
   * Returns null if nothing is stored, storage is unavailable, or the stored
   * data version is older than the current CV_DATA version (stale cache).
   * @param {string} [currentVersion] - semver string from CV_DATA.meta.version
   * @returns {object | null}
   */
  load(currentVersion) {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;

      const parsed = JSON.parse(raw);

      // Version mismatch: discard stale cached data so the new CV_DATA seed loads.
      if (currentVersion && parsed?.meta?.version !== currentVersion) {
        this.clear();
        return null;
      }

      return structuredClone(parsed);
    } catch {
      return null;
    }
  },

  save(data) {
    clearTimeout(_saveTimer);
    _saveTimer = setTimeout(() => {
      try {
        const clone = structuredClone(data);
        clone.meta.lastSaved = new Date().toISOString();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(clone));
      } catch {
        // Storage unavailable (private mode, quota exceeded) — silent fail.
      }
    }, 300);
  },

  clear() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // silent fail
    }
  },

  exportJSON(data) {
    const clone = structuredClone(data);
    const blob = new Blob([JSON.stringify(clone, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const anchor = Object.assign(document.createElement("a"), {
      href: url,
      download: `cv-mariana-${new Date().toISOString().slice(0, 10)}.json`,
    });
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  },

  async importJSON(file) {
    const text = await file.text();
    return JSON.parse(text);
  },
};
