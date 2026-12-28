(() => {
  'use strict';

  const ticket = document.getElementById('inviteTicket');
  const openButton = document.getElementById('openInvite');
  const reveal = document.getElementById('inviteReveal');
  const stayButton = document.getElementById('stayHere');
  const confettiLayer = document.getElementById('confettiLayer');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const t = (key) => (window.calmlemonI18n ? window.calmlemonI18n.t(key) : key);
  let lastFocused = null;
  let hasOpened = false;

  function confetti(count = 42) {
    if (reduceMotion || !confettiLayer) return;
    const colors = ['#e6482e', '#f3c849', '#335c8c', '#a7b392', '#f4ead8', '#efb3a3'];
    for (let i = 0; i < count; i += 1) {
      const piece = document.createElement('i');
      piece.className = 'confetti-piece';
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.background = colors[i % colors.length];
      piece.style.width = `${6 + Math.random() * 7}px`;
      piece.style.height = `${10 + Math.random() * 9}px`;
      piece.style.borderRadius = Math.random() > .55 ? '50%' : '1px';
      piece.style.setProperty('--dx', `${(Math.random() - .5) * 320}px`);
      piece.style.setProperty('--rot', `${(Math.random() - .5) * 1100}deg`);
      piece.style.setProperty('--dur', `${2.4 + Math.random() * 1.6}s`);
      confettiLayer.appendChild(piece);
      window.setTimeout(() => piece.remove(), 4200);
    }
  }

  function openReveal() {
    if (!reveal || !ticket || !openButton) return;
    hasOpened = true;
    lastFocused = document.activeElement;
    openButton.disabled = true;
    openButton.textContent = t('invite.opening');
    ticket.classList.add('is-torn');
    confetti(44);
    window.setTimeout(() => {
      reveal.hidden = false;
      document.body.classList.add('modal-open');
      const primary = reveal.querySelector('.btn-primary');
      if (primary) primary.focus({ preventScroll: true });
    }, reduceMotion ? 80 : 520);
  }

  function closeReveal() {
    if (!reveal || reveal.hidden) return;
    reveal.hidden = true;
    document.body.classList.remove('modal-open');
    if (openButton) {
      openButton.disabled = false;
      openButton.innerHTML = t('invite.reopen');
    }
    if (lastFocused instanceof HTMLElement) lastFocused.focus({ preventScroll: true });
  }

  if (openButton) openButton.addEventListener('click', openReveal);
  if (stayButton) stayButton.addEventListener('click', closeReveal);
  if (reveal) {
    reveal.addEventListener('click', (event) => {
      if (event.target === reveal) closeReveal();
    });
  }
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && reveal && !reveal.hidden) closeReveal();
  });
  document.addEventListener('calmlemon:langchange', () => {
    if (!openButton || openButton.disabled) return;
    openButton.innerHTML = t(hasOpened ? 'invite.reopen' : 'invite.open');
  });
})();
