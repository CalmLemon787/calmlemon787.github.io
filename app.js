(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const STORAGE_KEY = 'mac_button_count';
  const i18n = window.calmlemonI18n;
  const t = (key, vars) => (i18n ? i18n.t(key, vars) : key);

  const storage = {
    get(key) {
      try { return window.localStorage.getItem(key); } catch (_) { return null; }
    },
    set(key, value) {
      try { window.localStorage.setItem(key, value); } catch (_) { /* private mode is fine too */ }
    },
    remove(key) {
      try { window.localStorage.removeItem(key); } catch (_) { /* nothing to clean */ }
    }
  };

  /* ---------- Toast ---------- */

  let toastTimer = null;
  function toast(message) {
    const node = $('#toast');
    if (!node) return;
    node.textContent = message;
    node.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => node.classList.remove('is-visible'), 2600);
  }

  /* ---------- Confetti ---------- */

  function confetti(count = 28) {
    if (reduceMotion) return;
    const layer = $('#confettiLayer');
    if (!layer) return;
    const colors = ['#e6482e', '#f3c849', '#335c8c', '#a7b392', '#f4ead8', '#efb3a3'];
    for (let i = 0; i < count; i += 1) {
      const piece = document.createElement('i');
      piece.className = 'confetti-piece';
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.background = colors[i % colors.length];
      piece.style.width = `${6 + Math.random() * 7}px`;
      piece.style.height = `${10 + Math.random() * 9}px`;
      piece.style.borderRadius = Math.random() > .55 ? '50%' : '1px';
      piece.style.setProperty('--dx', `${(Math.random() - .5) * 280}px`);
      piece.style.setProperty('--rot', `${(Math.random() - .5) * 1000}deg`);
      piece.style.setProperty('--dur', `${2.2 + Math.random() * 1.5}s`);
      layer.appendChild(piece);
      window.setTimeout(() => piece.remove(), 3900);
    }
  }

  /* ---------- Clipboard ---------- */

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) { /* use fallback below */ }
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    let copied = false;
    try { copied = document.execCommand('copy'); } catch (_) { copied = false; }
    area.remove();
    return copied;
  }

  /* ---------- Reveal on scroll ---------- */

  const revealNodes = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .08, rootMargin: '0px 0px -30px 0px' });
    revealNodes.forEach((node) => revealObserver.observe(node));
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

  if (header && 'IntersectionObserver' in window) {
    const sections = ['issue', 'lab', 'manifesto', 'newsletter'].map((id) => document.getElementById(id)).filter(Boolean);
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        $$('#navLinks a').forEach((link) => link.classList.toggle('is-active', link.getAttribute('href') === `#${entry.target.id}`));
      });
    }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
    sections.forEach((section) => navObserver.observe(section));
  }

  /* ---------- Modal manager ---------- */

  const modal = $('#modal');
  const modalShell = $('.modal-shell', modal);
  const modalKicker = $('#modalKicker');
  const modalTitle = $('#modalTitle');
  const modalContent = $('#modalContent');
  let lastFocused = null;
  let activeCleanup = null;

  function clearActiveCleanup() {
    if (typeof activeCleanup === 'function') {
      try { activeCleanup(); } catch (_) { /* cleanup should never break closing */ }
    }
    activeCleanup = null;
  }

  function showModal({ kicker, title, html, className = '', init = null }) {
    clearActiveCleanup();
    const wasOpen = Boolean(modal && !modal.hidden);
    const returnTarget = wasOpen
      ? lastFocused
      : (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    if (wasOpen) closeModal(false);
    lastFocused = returnTarget;
    modalKicker.textContent = kicker;
    modalTitle.textContent = title;
    modalContent.innerHTML = html;
    modalShell.classList.remove('is-narrow', 'is-article');
    if (className) modalShell.classList.add(className);
    modal.hidden = false;
    document.body.classList.add('modal-open');
    const scroller = $('.modal-scroll', modal);
    if (scroller) scroller.scrollTop = 0;
    activeCleanup = typeof init === 'function' ? init() : null;
    window.requestAnimationFrame(() => {
      const closeButton = $('.modal-close', modal);
      if (closeButton) closeButton.focus({ preventScroll: true });
    });
  }

  function closeModal(restoreFocus = true) {
    if (!modal || modal.hidden) return;
    clearActiveCleanup();
    modal.hidden = true;
    modalContent.innerHTML = '';
    modalShell.classList.remove('is-narrow', 'is-article');
    document.body.classList.remove('modal-open');
    if (restoreFocus && lastFocused && document.contains(lastFocused)) {
      lastFocused.focus({ preventScroll: true });
    }
  }

  modal.addEventListener('click', (event) => {
    if (event.target.closest('[data-close-modal]')) {
      closeModal();
      return;
    }
    const experimentTrigger = event.target.closest('[data-open-experiment]');
    if (experimentTrigger) {
      openExperiment(experimentTrigger.dataset.openExperiment);
      return;
    }
    if (event.target.closest('[data-clear-storage]')) {
      storage.remove(STORAGE_KEY);
      toast(t('toast.clear'));
    }
  });

  document.addEventListener('keydown', (event) => {
    if (modal && !modal.hidden) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeModal();
        return;
      }
      if (event.key === 'Tab') {
        const focusable = $$('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])', modalShell)
          .filter((el) => !el.disabled && el.offsetParent !== null);
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && (document.activeElement === first || !modalShell.contains(document.activeElement))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    } else if (event.key === 'Escape' && navLinks && navLinks.classList.contains('is-open')) {
      setMenu(false);
      if (menuToggle) menuToggle.focus();
    }
  });

  /* ---------- Articles ---------- */

  const articleIds = ['waste-time', 'daydream-report', 'tomato'];

  function getArticle(id) {
    if (!articleIds.includes(id)) return null;
    return {
      kicker: t(`article.${id}.kicker`),
      title: t(`article.${id}.title`),
      html: t(`article.${id}.html`)
    };
  }

  function openArticle(id) {
    const article = getArticle(id);
    if (!article) return;
    showModal({ ...article, className: 'is-article' });
  }

  $$('[data-article]').forEach((button) => {
    button.addEventListener('click', () => openArticle(button.dataset.article));
  });

  /* ---------- Info pages ---------- */

  const infoIds = ['rules', 'privacy', 'contact'];

  function getInfoPage(id) {
    if (!infoIds.includes(id)) return null;
    return {
      kicker: t(`info.${id}.kicker`),
      title: t(`info.${id}.title`),
      html: t(`info.${id}.html`)
    };
  }

  $$('[data-info]').forEach((button) => {
    button.addEventListener('click', () => {
      const page = getInfoPage(button.dataset.info);
      if (page) showModal({ ...page, className: 'is-narrow' });
    });
  });

  /* =========================================================
     Experiment 01 · The button
     ========================================================= */

  function initButton() {
    const button = $('#forbiddenButton', modalContent);
    const result = $('#buttonResult', modalContent);
    const countNode = $('#buttonCount', modalContent);
    let count = Number.parseInt(storage.get(STORAGE_KEY) || '0', 10);
    if (!Number.isFinite(count) || count < 0) count = 0;

    function labelIndex(value) {
      if (value <= 0) return 0;
      if (value === 1) return 1;
      if (value === 2) return 2;
      if (value === 3) return 3;
      if (value === 4) return 4;
      if (value <= 9) return 5;
      return 6;
    }

    function paintLabel() {
      const labels = t('exp.button.labels');
      button.innerHTML = labels[labelIndex(count)] || labels[0];
    }

    function paintCount() {
      countNode.textContent = t('exp.button.count', { n: count });
      paintLabel();
    }

    function messageFor(value) {
      const messages = t('exp.button.messages');
      const index = Math.min(Math.max(value, 1), messages.length) - 1;
      return messages[index];
    }

    function certificateMarkup(value) {
      const serial = String(Math.min(value, 9999)).padStart(4, '0');
      return `
        <div class="certificate-card">
          <div>
            <p class="cert-kicker">${t('exp.button.cert.kicker')}</p>
            <h3>${t('exp.button.cert.title')}</h3>
            <p>${t('exp.button.cert.body', { n: value })}</p>
            <p class="cert-serial">${t('exp.button.cert.serial', { serial })}</p>
          </div>
          <div class="cert-stamp" aria-hidden="true">${t('exp.button.cert.stamp')}</div>
        </div>
        <div class="cert-actions">
          <button class="btn btn-primary btn-small" type="button" id="certDownload">${t('exp.button.cert.download')}</button>
          <button class="btn btn-ghost btn-small" type="button" data-close-modal>${t('exp.button.cert.close')}</button>
        </div>`;
    }

    function downloadCertificate(value) {
      const serial = String(Math.min(value, 9999)).padStart(4, '0');
      const language = i18n ? i18n.lang : 'zh';
      const canvas = document.createElement('canvas');
      canvas.width = 1200;
      canvas.height = 820;
      const ctx = canvas.getContext('2d');

      ctx.fillStyle = '#fbf5e9';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = '#19251f';
      ctx.lineWidth = 12;
      ctx.strokeRect(28, 28, 1144, 764);
      ctx.lineWidth = 3;
      ctx.strokeRect(48, 48, 1104, 724);

      ctx.fillStyle = '#c4321e';
      ctx.beginPath();
      ctx.arc(1040, 150, 76, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fbf5e9';
      ctx.font = 'bold 23px "Avenir Next", "Helvetica Neue", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('calmlemon', 1040, 146);
      const stampFont = language === 'ja'
        ? 'bold 23px "Hiragino Sans", "Hiragino Kaku Gothic ProN", sans-serif'
        : 'bold 25px "Songti SC", "STSong", serif';
      ctx.font = stampFont;
      ctx.fillText(t('exp.button.canvas.stamp'), 1040, 179);

      ctx.textAlign = 'left';
      ctx.fillStyle = '#c4321e';
      ctx.font = '600 19px "Menlo", monospace';
      ctx.fillText('calmlemon  /  CERTIFICATE OF HONESTY', 92, 115);

      const displayFont = language === 'ja'
        ? '"Hiragino Mincho ProN", "Hiragino Sans", serif'
        : language === 'zh'
          ? '"Songti SC", "STSong", serif'
          : 'Georgia, "Times New Roman", serif';
      const bodyFont = language === 'ja'
        ? '"Hiragino Sans", "Hiragino Kaku Gothic ProN", sans-serif'
        : language === 'zh'
          ? '"PingFang SC", "Hiragino Sans GB", sans-serif'
          : 'Georgia, "Times New Roman", serif';
      const titleSize = { zh: 78, ja: 64, en: 58, es: 50 }[language] || 58;
      const bodySize = { zh: 29, ja: 25, en: 26, es: 23 }[language] || 26;
      const bodyGap = language === 'zh' ? 54 : 48;

      ctx.fillStyle = '#19251f';
      ctx.font = `bold ${titleSize}px ${displayFont}`;
      ctx.fillText(t('exp.button.canvas.title'), 88, 235);

      ctx.fillStyle = '#3e4a43';
      ctx.font = `${bodySize}px ${bodyFont}`;
      const lines = [
        t('exp.button.canvas.line1'),
        t('exp.button.canvas.line2'),
        t('exp.button.canvas.line3', { n: value })
      ];
      lines.forEach((line, index) => ctx.fillText(line, 92, 334 + index * bodyGap));

      const grantedSize = { zh: 34, ja: 27, en: 28, es: 24 }[language] || 27;
      ctx.fillStyle = '#19251f';
      ctx.font = `bold ${grantedSize}px ${bodyFont}`;
      ctx.fillText(t('exp.button.canvas.granted'), 92, 548);

      ctx.strokeStyle = '#19251f';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(92, 634);
      ctx.lineTo(688, 634);
      ctx.stroke();

      ctx.fillStyle = '#3e4a43';
      ctx.font = `22px ${bodyFont}`;
      ctx.fillText(t('exp.button.canvas.awarded'), 92, 680);
      ctx.font = '18px "Menlo", monospace';
      ctx.fillStyle = '#77766c';
      ctx.fillText(`CERTIFICATE NO. ${serial}  /  NOT LEGALLY BINDING, ONLY JOYFULLY BINDING`, 92, 722);

      canvas.toBlob((blob) => {
        if (!blob) {
          toast(t('exp.button.cert.error'));
          return;
        }
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = t('exp.button.cert.filename');
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 2000);
        toast(t('exp.button.cert.success'));
      }, 'image/png');
    }

    button.addEventListener('click', () => {
      count += 1;
      storage.set(STORAGE_KEY, String(count));
      button.classList.remove('is-shaking');
      // Restart the small wiggle animation.
      void button.offsetWidth;
      button.classList.add('is-shaking');
      paintCount();

      const message = `<div class="result-bubble">${messageFor(count)}</div>`;
      if (count >= 5) {
        result.innerHTML = `${message}${certificateMarkup(count)}`;
        const download = $('#certDownload', result);
        if (download) download.addEventListener('click', () => downloadCertificate(count));
        if (count === 5) confetti(30);
      } else {
        result.innerHTML = message;
      }
    });

    paintCount();
  }

  /* =========================================================
     Experiment 02 · Breathing, allegedly
     ========================================================= */

  function initBreath() {
    const orb = $('#breathOrb', modalContent);
    const roundNode = $('#breathRound', modalContent);
    const phaseNode = $('#breathPhase', modalContent);
    const countdownNode = $('#breathCountdown', modalContent);
    const bar = $('#breathBar', modalContent);
    const actions = $('#breathActions', modalContent);
    const result = $('#breathResult', modalContent);
    const durations = [4000, 4000, 6000];
    const phases = t('exp.breath.phases').map((label, index) => ({
      id: ['inhale', 'hold', 'exhale'][index],
      label,
      duration: durations[index]
    }));
    const totalRounds = 3;
    const cycleMs = 14000;
    const totalMs = cycleMs * totalRounds;
    let active = false;
    let raf = 0;
    let startedAt = 0;
    let currentPhase = -1;
    let currentRound = -1;

    function setOrb(phaseId, label, duration = 400) {
      orb.dataset.phase = phaseId;
      orb.style.transitionDuration = `${duration}ms`;
      orb.textContent = label;
    }

    function stopTicking() {
      if (raf) window.cancelAnimationFrame(raf);
      raf = 0;
    }

    function reset() {
      stopTicking();
      active = false;
      currentPhase = -1;
      currentRound = -1;
      setOrb('idle', t('exp.breath.ready'), 300);
      roundNode.textContent = '0';
      phaseNode.textContent = t('exp.breath.clickStart');
      countdownNode.textContent = '';
      bar.style.width = '0%';
      actions.hidden = false;
      actions.innerHTML = `<button class="btn btn-primary" id="breathStart" type="button">${t('exp.breath.start')}</button>`;
      result.innerHTML = '';
    }

    function finish(skipped) {
      stopTicking();
      active = false;
      setOrb('idle', t(skipped ? 'exp.breath.skippedOrb' : 'exp.breath.doneOrb'), 400);
      phaseNode.textContent = t(skipped ? 'exp.breath.phaseSkipped' : 'exp.breath.phaseDone');
      countdownNode.textContent = '';
      if (!skipped) bar.style.width = '100%';
      actions.hidden = true;
      const conclusion = t(skipped ? 'exp.breath.skippedConclusion' : 'exp.breath.doneConclusion');
      const small = t(skipped ? 'exp.breath.skippedSmall' : 'exp.breath.doneSmall');
      result.innerHTML = `
        <div class="result-bubble">${conclusion}</div>
        <small>${small}</small>
        <div class="exp-actions">
          <button class="btn btn-primary btn-small" id="breathAgain" type="button">${t('exp.breath.again')}</button>
          <button class="btn btn-ghost btn-small" type="button" data-close-modal>${t('exp.breath.gotIt')}</button>
        </div>`;
    }

    function tick(now) {
      if (!active) return;
      const elapsed = Math.min(now - startedAt, totalMs);
      const round = Math.min(totalRounds, Math.floor(elapsed / cycleMs) + 1);
      const within = elapsed % cycleMs;
      let phaseIndex = 2;
      let phaseStart = cycleMs - phases[2].duration;
      if (within < phases[0].duration) {
        phaseIndex = 0;
        phaseStart = 0;
      } else if (within < phases[0].duration + phases[1].duration) {
        phaseIndex = 1;
        phaseStart = phases[0].duration;
      }
      const phase = phases[phaseIndex];
      if (phaseIndex !== currentPhase || round !== currentRound) {
        currentPhase = phaseIndex;
        currentRound = round;
        roundNode.textContent = String(round);
        phaseNode.textContent = t('exp.breath.round', { n: round, phase: phase.label });
        setOrb(phase.id, phase.label, phase.duration);
      }
      const remaining = Math.max(0, phase.duration - (within - phaseStart));
      countdownNode.textContent = t('exp.breath.seconds', { n: Math.ceil(remaining / 1000) });
      bar.style.width = `${Math.min(100, (elapsed / totalMs) * 100)}%`;

      if (elapsed >= totalMs) {
        finish(false);
        return;
      }
      raf = window.requestAnimationFrame(tick);
    }

    function start() {
      stopTicking();
      result.innerHTML = '';
      active = true;
      currentPhase = -1;
      currentRound = -1;
      bar.style.width = '0%';
      actions.hidden = false;
      startedAt = performance.now();
      actions.innerHTML = `<button class="btn btn-ghost btn-small" id="breathStop" type="button">${t('exp.breath.stop')}</button><button class="link-btn" id="breathSkip" type="button">${t('exp.breath.skip')}</button>`;
      raf = window.requestAnimationFrame(tick);
    }

    actions.addEventListener('click', (event) => {
      if (event.target.closest('#breathStart')) start();
      else if (event.target.closest('#breathStop')) reset();
      else if (event.target.closest('#breathSkip')) finish(true);
      else if (event.target.closest('#breathAgain')) start();
    });
    result.addEventListener('click', (event) => {
      if (event.target.closest('#breathAgain')) start();
    });

    reset();
    return () => {
      stopTicking();
      active = false;
    };
  }

  /* =========================================================
     Experiment 03 · Emergency busy mode
     ========================================================= */

  function initBusy() {
    const intro = $('#busyIntro', modalContent);
    const sim = $('#busySim', modalContent);
    const enter = $('#busyEnter', modalContent);
    const generate = $('#busyGenerate', modalContent);
    const copy = $('#busyCopy', modalContent);
    const exit = $('#busyExit', modalContent);
    const weekly = $('#busyWeeklyText', modalContent);
    const templates = t('exp.busy.templates');
    let templateIndex = 0;

    if (enter) {
      enter.addEventListener('click', () => {
        intro.hidden = true;
        sim.hidden = false;
        const firstButton = $('#busyGenerate', modalContent);
        if (firstButton) firstButton.focus({ preventScroll: true });
      });
    }

    if (generate) {
      generate.addEventListener('click', () => {
        templateIndex = (templateIndex + 1) % templates.length;
        weekly.textContent = templates[templateIndex];
        weekly.style.animation = 'none';
        void weekly.offsetWidth;
        weekly.style.animation = 'popIn .28s ease';
      });
    }

    if (copy) {
      copy.addEventListener('click', async () => {
        const ok = await copyText(weekly.textContent);
        toast(t(ok ? 'exp.busy.copySuccess' : 'exp.busy.copyFail'));
      });
    }

    if (exit) exit.addEventListener('click', () => closeModal());
  }

  /* =========================================================
     Experiment 04 · High-EQ mouthpiece
     ========================================================= */

  function initReply() {
    const chips = $$('[data-scenario]', modalContent);
    const tones = $$('[data-tone]', modalContent);
    const textNode = $('#replyText', modalContent);
    const copyButton = $('#replyCopy', modalContent);
    const scenarios = t('exp.reply.responses');
    let activeScenario = null;
    let activeTone = 'good';
    let currentText = '';
    let typeTimer = 0;

    function stopTyping() {
      if (typeTimer) window.clearInterval(typeTimer);
      typeTimer = 0;
    }

    function typeOut(text) {
      stopTyping();
      currentText = text;
      textNode.classList.remove('is-placeholder');
      textNode.textContent = '';
      if (reduceMotion) {
        textNode.textContent = text;
        return;
      }
      const caret = document.createElement('span');
      caret.className = 'caret';
      caret.setAttribute('aria-hidden', 'true');
      textNode.appendChild(caret);
      let index = 0;
      typeTimer = window.setInterval(() => {
        if (!document.contains(textNode)) {
          stopTyping();
          return;
        }
        const char = text.charAt(index);
        index += 1;
        caret.before(document.createTextNode(char));
        if (index >= text.length) {
          stopTyping();
          caret.remove();
        }
      }, 27);
    }

    function generate() {
      if (!activeScenario) return;
      chips.forEach((chip) => chip.classList.toggle('is-active', chip.dataset.scenario === activeScenario));
      const text = scenarios[activeScenario][activeTone];
      typeOut(text);
    }

    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        activeScenario = chip.dataset.scenario;
        generate();
      });
    });

    tones.forEach((toneButton) => {
      toneButton.addEventListener('click', () => {
        activeTone = toneButton.dataset.tone;
        tones.forEach((item) => {
          item.classList.toggle('is-active', item === toneButton);
          item.setAttribute('aria-pressed', String(item === toneButton));
        });
        if (activeScenario) generate();
      });
    });

    if (copyButton) {
      copyButton.addEventListener('click', async () => {
        if (!activeScenario || !currentText) {
          toast(t('exp.reply.noScenario'));
          return;
        }
        const ok = await copyText(currentText);
        toast(t(ok ? 'exp.reply.copySuccess' : 'exp.reply.copyFail'));
      });
    }

    return stopTyping;
  }

  /* =========================================================
     Experiment 05 · Today's character score
     ========================================================= */

  function initLuck() {
    const idle = $('#luckIdle', modalContent);
    const start = $('#luckStart', modalContent);
    const screen = $('#luckScreen', modalContent);
    const log = $('#luckLog', modalContent);
    const bar = $('#luckBar', modalContent);
    const result = $('#luckResult', modalContent);
    const lines = t('exp.luck.lines');
    const progress = [12, 39, 62, 82, 100];
    let timers = [];
    let running = false;

    function clearTimers() {
      timers.forEach((id) => window.clearTimeout(id));
      timers = [];
    }

    function again() {
      result.innerHTML = '';
      run();
    }

    function run() {
      clearTimers();
      running = true;
      idle.hidden = true;
      screen.hidden = false;
      log.textContent = '';
      bar.style.width = '0%';
      result.innerHTML = '';

      let index = 0;
      function nextLine() {
        if (!document.contains(log)) return;
        if (index >= lines.length) {
          timers.push(window.setTimeout(finish, 520));
          return;
        }
        const row = document.createElement('div');
        row.textContent = lines[index];
        if (index === 1 || index === 3) row.className = 'dim';
        log.appendChild(row);
        bar.style.width = `${progress[index]}%`;
        index += 1;
        timers.push(window.setTimeout(nextLine, index === lines.length ? 520 : 380));
      }
      nextLine();
    }

    function finish() {
      if (!document.contains(result)) return;
      running = false;
      const score = Math.min(99, 68 + Math.floor(Math.random() * 32));
      const titles = t('exp.luck.titles');
      let title = titles.normal;
      if (score >= 92) title = titles.high;
      else if (score >= 84) title = titles.good;
      else if (score >= 76) title = titles.mid;
      result.innerHTML = `
        <div class="luck-result">
          <p class="luck-result-label">${t('exp.luck.resultLabel')}</p>
          <div class="luck-score"><strong>${score}</strong><span>/ 100</span></div>
          <h3 class="luck-title">${title}</h3>
          <p class="luck-note">${t('exp.luck.note', { missing: 100 - score })}</p>
          <div class="luck-facts">
            <div class="luck-fact"><span>${t('exp.luck.fact1Label')}</span>${t('exp.luck.fact1Value')}</div>
            <div class="luck-fact"><span>${t('exp.luck.fact2Label')}</span>${t('exp.luck.fact2Value')}</div>
            <div class="luck-fact"><span>${t('exp.luck.fact3Label')}</span>${t('exp.luck.fact3Value')}</div>
          </div>
          <div class="luck-actions">
            <button class="btn btn-primary btn-small" id="luckAgain" type="button">${t('exp.luck.again')}</button>
            <button class="btn btn-ghost btn-small" type="button" data-close-modal>${t('exp.luck.accept')}</button>
          </div>
        </div>`;
      if (score >= 92) confetti(22);
    }

    if (start) start.addEventListener('click', run);
    result.addEventListener('click', (event) => {
      if (event.target.closest('#luckAgain')) again();
    });

    return () => {
      clearTimers();
      running = false;
    };
  }

  /* =========================================================
     Experiment 06 · The wheel of minor affairs
     ========================================================= */

  function initWheel() {
    const outer = $('#wheelOuter', modalContent);
    const pointer = $('.wheel-pointer', modalContent);
    const spin = $('#wheelSpin', modalContent);
    const result = $('#wheelResult', modalContent);
    const challenges = t('exp.wheel.challenges');
    const rotations = 0;
    let currentRotation = rotations;
    let spinning = false;
    let spinTimer = 0;
    let activeIndex = -1;
    let startNode = null;

    // Build labels once.
    $$('.wheel-label', modalContent).forEach((label, index) => label.remove());
    challenges.forEach((challenge, index) => {
      const label = document.createElement('span');
      label.className = `wheel-label ${index === 0 || index === 4 || index === 6 ? 'tone-light' : 'tone-dark'}`;
      label.style.setProperty('--a', `${index * 45 + 22.5}deg`);
      label.textContent = challenge.label;
      outer.insertBefore(label, $('.wheel-center', outer));
    });

    function resetSpinButton(label) {
      if (!spin) return;
      spin.disabled = false;
      spin.innerHTML = `${label} <span aria-hidden="true">↗</span>`;
    }

    function spinWheel() {
      if (spinning) return;
      spinning = true;
      activeIndex = Math.floor(Math.random() * challenges.length);
      const targetCenter = activeIndex * 45 + 22.5;
      const currentMod = ((currentRotation % 360) + 360) % 360;
      const delta = (360 - ((currentMod + targetCenter) % 360)) % 360;
      const jitter = Math.random() * 10 - 5;
      const fullTurns = reduceMotion ? 0 : (5 + Math.floor(Math.random() * 3));
      const nextRotation = currentRotation + fullTurns * 360 + delta + jitter;
      outer.style.transitionDuration = reduceMotion ? '0.01ms' : '4.2s';
      outer.style.transform = `rotate(${nextRotation}deg)`;
      spin.disabled = true;
      spin.textContent = t('exp.wheel.loading');
      result.innerHTML = `<p class="wheel-wait">${t('exp.wheel.turning')}</p>`;
      if (pointer) pointer.style.transition = 'transform .2s ease';

      window.clearTimeout(spinTimer);
      spinTimer = window.setTimeout(() => {
        if (!document.contains(outer)) return;
        spinning = false;
        currentRotation = nextRotation;
        resetSpinButton(t('exp.wheel.again'));
        const challenge = challenges[activeIndex];
        result.innerHTML = `
          <div class="wheel-challenge">
            <span class="wheel-challenge-label">${t('exp.wheel.fateLabel')}</span>
            <h3>${challenge.title}</h3>
            <p>${challenge.desc}</p>
          </div>
          <div class="wheel-result-actions">
            <button class="btn btn-ghost btn-small" type="button" data-close-modal>${t('exp.wheel.accept')}</button>
          </div>`;
        confetti(18);
      }, reduceMotion ? 400 : 4350);
    }

    if (spin) spin.addEventListener('click', spinWheel);
    result.innerHTML = `<p class="wheel-wait">${t('exp.wheel.idle')}</p>`;
    startNode = spin;

    return () => {
      window.clearTimeout(spinTimer);
      if (startNode) startNode.disabled = false;
    };
  }

  /* ---------- Experiment registry ---------- */

  const experimentDefs = {
    button: { className: 'is-narrow', init: initButton },
    breath: { className: 'is-narrow', init: initBreath },
    busy: { className: '', init: initBusy },
    reply: { className: '', init: initReply },
    luck: { className: 'is-narrow', init: initLuck },
    wheel: { className: 'is-narrow', init: initWheel }
  };

  const experimentOrder = ['button', 'breath', 'busy', 'reply', 'luck', 'wheel'];

  function openExperiment(name) {
    const definition = experimentDefs[name];
    if (!definition) return;
    showModal({
      kicker: t(`exp.${name}.kicker`),
      title: t(`exp.${name}.title`),
      html: t(`exp.${name}.html`),
      className: definition.className,
      init: definition.init
    });
  }

  $$('[data-experiment]').forEach((button) => {
    button.addEventListener('click', () => openExperiment(button.dataset.experiment));
  });

  $$('[data-random-exp]').forEach((button) => {
    button.addEventListener('click', () => {
      const name = experimentOrder[Math.floor(Math.random() * experimentOrder.length)];
      openExperiment(name);
    });
  });

  /* ---------- Newsletter (a very honest fake form) ---------- */

  const newsletterForm = $('#newsletterForm');
  if (newsletterForm) {
    const emailInput = $('#newsletterEmail');
    const submitButton = $('#newsletterSubmit');
    const note = $('#newsletterNote');
    let signupTimer = 0;

    function resetNewsletterState() {
      window.clearTimeout(signupTimer);
      note.classList.remove('is-error', 'is-success');
      note.textContent = t('home.news.note');
      submitButton.disabled = false;
      submitButton.innerHTML = t('home.news.button');
    }

    emailInput.addEventListener('input', () => {
      note.classList.remove('is-error', 'is-success');
      note.textContent = t('home.news.note');
    });

    newsletterForm.addEventListener('submit', (event) => {
      event.preventDefault();
      window.clearTimeout(signupTimer);
      const value = emailInput.value.trim();
      const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      if (!looksLikeEmail) {
        note.textContent = t('home.news.invalid');
        note.classList.remove('is-success');
        note.classList.add('is-error');
        emailInput.focus();
        return;
      }
      note.classList.remove('is-error', 'is-success');
      note.textContent = t('home.news.saving');
      submitButton.disabled = true;
      submitButton.textContent = t('home.news.subscribing');
      signupTimer = window.setTimeout(() => {
        note.textContent = t('home.news.success');
        note.classList.add('is-success');
        submitButton.disabled = false;
        submitButton.innerHTML = t('home.news.button');
        emailInput.value = '';
        confetti(18);
        toast(t('home.news.toast'));
      }, 1200);
    });

    document.addEventListener('calmlemon:langchange', resetNewsletterState);
  }

  document.addEventListener('calmlemon:langchange', () => {
    if (modal && !modal.hidden) closeModal(false);
    window.clearTimeout(toastTimer);
    const toastNode = $('#toast');
    if (toastNode) toastNode.classList.remove('is-visible');
  });

})();
