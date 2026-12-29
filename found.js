(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const i18n = window.calmlemonI18n;
  const t = (key, vars) => (i18n ? i18n.t(key, vars) : key);

  const progress = $('#claimProgress');
  const intro = $('#claimIntro');
  const step1 = $('#claimStep1');
  const step2 = $('#claimStep2');
  const step3 = $('#claimStep3');
  const result = $('#claimResult');
  const treatment = $('#claimTreatment');
  const startButton = $('#claimStartButton');
  const scan = $('#claimScan');
  const scanLog = $('#claimScanLog');
  const scanBar = $('#claimScanBar');
  const resultCopy = $('#claimResultCopy');
  const resultCondition = $('#claimCondition');
  const treatmentButton = $('#claimTreatmentButton');
  const againButton = $('#claimAgainButton');
  const againButton2 = $('#claimAgainButton2');
  const countdown = $('#treatmentCountdown');
  const treatmentLead = $('.claim-treatment-lead', treatment);
  const treatmentDone = $('#claimTreatmentDone');

  if (!intro || !step1 || !step2 || !step3 || !result || !treatment) return;

  const state = {
    answer1: null,
    answer2: null,
    answer3: null,
    timer: 0,
    ticker: 0
  };

  function clearTimers() {
    window.clearTimeout(state.timer);
    window.clearInterval(state.ticker);
    state.timer = 0;
    state.ticker = 0;
  }

  function setProgress(value) {
    if (progress) progress.style.width = `${value}%`;
  }

  function showStep(node, value) {
    [intro, step1, step2, step3, result, treatment].forEach((step) => {
      if (step) step.hidden = step !== node;
    });
    setProgress(value);
  }

  function resetClaim() {
    clearTimers();
    state.answer1 = null;
    state.answer2 = null;
    state.answer3 = null;
    if (scan) scan.hidden = true;
    if (scanLog) scanLog.textContent = '';
    if (scanBar) scanBar.style.width = '0%';
    const options = $('#claimStep3 .claim-options');
    if (options) options.hidden = false;
    if (countdown) countdown.hidden = false;
    if (treatmentLead) treatmentLead.hidden = false;
    if (treatmentDone) treatmentDone.hidden = true;
    showStep(intro, 0);
  }

  function finishClaim() {
    clearTimers();
    const verdict = t(`found.verdict.${state.answer1 || 'none'}`);
    const condition = t(`found.condition.${state.answer2 || 'scattered'}`);
    if (resultCopy) resultCopy.textContent = t('found.result.copy', { verdict });
    if (resultCondition) resultCondition.textContent = condition;
    showStep(result, 100);
  }

  function runScan() {
    clearTimers();
    if (scan) scan.hidden = false;
    const options = $('#claimStep3 .claim-options');
    if (options) options.hidden = true;
    if (scanLog) scanLog.textContent = '';
    if (scanBar) scanBar.style.width = '0%';
    const lines = t('found.scan.lines');
    const widths = [26, 52, 78, 100];
    let index = 0;

    function nextLine() {
      if (!document.contains(scanLog)) return;
      if (index >= lines.length) {
        state.timer = window.setTimeout(finishClaim, 520);
        return;
      }
      const row = document.createElement('div');
      row.textContent = lines[index];
      if (index === 0) row.className = 'dim';
      scanLog.appendChild(row);
      if (scanBar) scanBar.style.width = `${widths[index] || 100}%`;
      index += 1;
      state.timer = window.setTimeout(nextLine, index === lines.length ? 520 : 380);
    }
    nextLine();
  }

  function startTreatment() {
    clearTimers();
    showStep(treatment, 100);
    if (countdown) {
      countdown.hidden = false;
      countdown.textContent = '10';
    }
    if (treatmentLead) treatmentLead.hidden = false;
    if (treatmentDone) treatmentDone.hidden = true;
    let seconds = 10;
    state.ticker = window.setInterval(() => {
      seconds -= 1;
      if (seconds > 0) {
        if (countdown) countdown.textContent = String(seconds);
        return;
      }
      clearTimers();
      if (countdown) countdown.hidden = true;
      if (treatmentLead) treatmentLead.hidden = true;
      if (treatmentDone) treatmentDone.hidden = false;
    }, 1000);
  }

  if (startButton) {
    startButton.addEventListener('click', () => {
      state.answer1 = null;
      state.answer2 = null;
      state.answer3 = null;
      showStep(step1, 28);
    });
  }

  $$('[data-claim1]').forEach((button) => {
    button.addEventListener('click', () => {
      state.answer1 = button.dataset.claim1;
      showStep(step2, 50);
    });
  });

  $$('[data-claim2]').forEach((button) => {
    button.addEventListener('click', () => {
      state.answer2 = button.dataset.claim2;
      showStep(step3, 75);
    });
  });

  $$('[data-claim3]').forEach((button) => {
    button.addEventListener('click', () => {
      state.answer3 = button.dataset.claim3;
      runScan();
    });
  });

  if (treatmentButton) treatmentButton.addEventListener('click', startTreatment);
  if (againButton) againButton.addEventListener('click', resetClaim);
  if (againButton2) againButton2.addEventListener('click', resetClaim);
  document.addEventListener('calmlemon:langchange', resetClaim);

  resetClaim();
})();
