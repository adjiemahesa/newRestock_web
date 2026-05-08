/**
 * i18n.js — Simple JSON-based translation system
 * Usage: Add data-i18n="key" to elements, call i18n.apply('en')
 */

const i18n = {
  currentLang: 'en',
  translations: {},

  async load(lang) {
    if (this.translations[lang]) return;
    try {
      const depth = getPageDepth();
      const prefix = depth > 0 ? '../'.repeat(depth) : '';
      const res = await fetch(`${prefix}lang/${lang}.json`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      this.translations[lang] = await res.json();
    } catch (err) {
      console.error(`[i18n] Failed to load "${lang}":`, err);
    }
  },

  async apply(lang) {
    await this.load(lang);
    this.currentLang = lang;
    document.documentElement.setAttribute('lang', lang === 'id' ? 'id' : 'en');

    const t = this.translations[lang];
    if (!t) return;

    // Replace all data-i18n elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const value = this.getNestedValue(t, key);
      if (value) el.innerHTML = value;
    });

    // Replace placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      const value = this.getNestedValue(t, key);
      if (value) el.setAttribute('placeholder', value);
    });

    // Save preference
    localStorage.setItem('restocktech-lang', lang);
  },

  getNestedValue(obj, path) {
    return path.split('.').reduce((o, k) => (o && o[k] !== undefined) ? o[k] : null, obj);
  },

  init() {
    const saved = localStorage.getItem('restocktech-lang');
    if (saved) this.apply(saved);
  }
};
