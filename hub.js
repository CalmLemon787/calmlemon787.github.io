(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const i18n = window.calmlemonI18n;
  const t = (key, vars) => (i18n ? i18n.t(key, vars) : key);
  const doors = ['issue-04.html', 'lost-attention.html', 'invite.html'];

  /* ---------- Reveal on scroll ---------- */

  const revealNodes = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: .08, rootMargin: '0px 0px -30px 0px' });
    revealNodes.forEach((node) => observer.observe(node));
  } else {
    revealNodes.forEach((node) => node.classList.add('is-visible'));
  }

  /* ---------- Navigation ---------- */

  const header = $('#siteHeader');
  const navLinks = $('#navLinks');
  const menuToggle = $('#menuToggle');

  function setMenu(open) {
    if (!menuToggle || !navLinks) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', t(open ? 'home.menu.close' : 'home.menu.open'));
    navLinks.classList.toggle('is-open', open);
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', () => setMenu(menuToggle.getAttribute('aria-expanded') !== 'true'));
  }
  $$('#navLinks a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('click', (event) => {
    if (!navLinks || !navLinks.classList.contains('is-open')) return;
    if (header && !header.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navLinks && navLinks.classList.contains('is-open')) {
      setMenu(false);
      if (menuToggle) menuToggle.focus();
    }
  });
  document.addEventListener('calmlemon:langchange', () => {
    if (menuToggle) {
      const open = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenu(open);
    }
  });

  /* ---------- Random door ---------- */

  $$('[data-random-door]').forEach((button) => {
    button.addEventListener('click', () => {
      const current = window.location.pathname.split('/').pop() || 'index.html';
      let options = doors.filter((door) => door !== current);
      if (!options.length) options = doors;
      const choice = options[Math.floor(Math.random() * options.length)];
      window.location.href = choice;
    });
  });
})();
