(() => {
  'use strict';

  const locales = window.calmlemonLocales || {};
  const supported = ['zh', 'en', 'ja', 'es'];
  const htmlLang = { zh: 'zh-CN', en: 'en', ja: 'ja', es: 'es' };
  const storageKey = 'calmlemon_lang';

  function normalize(value) {
    if (!value) return null;
    const lowered = String(value).trim().toLowerCase();
    if (lowered.startsWith('zh')) return 'zh';
    if (lowered.startsWith('en')) return 'en';
    if (lowered.startsWith('ja')) return 'ja';
    if (lowered.startsWith('es')) return 'es';
    return null;
  }

  function queryLanguage() {
    try {
      return normalize(new URLSearchParams(window.location.search).get('lang'));
    } catch (_) {
      return null;
    }
  }

  function storedLanguage() {
    try {
      return normalize(window.localStorage.getItem(storageKey));
    } catch (_) {
      return null;
    }
  }

  let current = queryLanguage() || storedLanguage() || 'en';

  function interpolate(value, vars) {
    if (typeof value !== 'string' || !vars) return value;
    return value.replace(/\{(\w+)\}/g, (match, key) => (
      Object.prototype.hasOwnProperty.call(vars, key) ? String(vars[key]) : match
    ));
  }

  function lookup(language, key) {
    const dictionary = locales[language] || {};
    return Object.prototype.hasOwnProperty.call(dictionary, key) ? dictionary[key] : undefined;
  }

  function t(key, vars) {
    let value = lookup(current, key);
    if (value === undefined) value = lookup('zh', key);
    if (value === undefined) value = lookup('en', key);
    if (value === undefined) return key;
    return interpolate(value, vars);
  }

  function setMeta(selector, attribute, value) {
    const node = document.head.querySelector(selector);
    if (node) node.setAttribute(attribute, value);
  }

  function applyMeta() {
    const page = document.body && document.body.dataset.page;
    if (!page) return;
    document.title = String(t(`meta.${page}.title`));
    setMeta('meta[name="description"]', 'content', String(t(`meta.${page}.description`)));
    setMeta('meta[property="og:title"]', 'content', String(t(`meta.${page}.ogTitle`)));
    setMeta('meta[property="og:description"]', 'content', String(t(`meta.${page}.ogDescription`)));
  }

  function apply(root = document) {
    root.querySelectorAll('[data-i18n]').forEach((node) => {
      const value = t(node.dataset.i18n);
      if (typeof value === 'string') node.innerHTML = value;
    });
    root.querySelectorAll('[data-i18n-aria-label]').forEach((node) => {
      const value = t(node.dataset.i18nAriaLabel);
      if (typeof value === 'string') node.setAttribute('aria-label', value);
    });
    root.querySelectorAll('[data-i18n-placeholder]').forEach((node) => {
      const value = t(node.dataset.i18nPlaceholder);
      if (typeof value === 'string') node.setAttribute('placeholder', value);
    });
    applyMeta();
    document.documentElement.lang = htmlLang[current] || 'en';
    document.documentElement.dataset.lang = current;
    document.querySelectorAll('[data-lang-switcher]').forEach((select) => {
      select.value = current;
    });
  }

  function updateUrl(language) {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('lang', language);
      window.history.replaceState(null, '', url.toString());
    } catch (_) {
      // History can be restricted on file:// in some browsers; the language still applies.
    }
  }

  function setLang(value, options = {}) {
    const next = normalize(value);
    if (!next || !supported.includes(next)) return false;
    const changed = next !== current;
    current = next;
    try { window.localStorage.setItem(storageKey, current); } catch (_) { /* private mode */ }
    apply();
    if (options.updateUrl !== false) updateUrl(current);
    if (changed) {
      document.dispatchEvent(new CustomEvent('calmlemon:langchange', { detail: { lang: current } }));
    }
    return true;
  }

  document.addEventListener('change', (event) => {
    const select = event.target.closest && event.target.closest('[data-lang-switcher]');
    if (select) setLang(select.value);
  });

  window.calmlemonI18n = {
    t,
    apply,
    setLang,
    normalize,
    languages: supported,
    htmlLang,
    locales,
    get lang() { return current; }
  };

  apply();
})();
