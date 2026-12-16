import '../styles/site.css';
import '../styles/navigation.css';
import '../styles/closing.css';
import '../styles/landing.css';
import '../styles/dechrome.css';
import { services, imageFiles } from './services.js';
import { initNavigation } from './navigation.js';
import { initQuote } from './quote.js';
import { actionLabel, finishSelection, fromPicker } from './selection-entry.js';
import { describeDechrome, normalizeDechrome, readDechrome, writeDechrome } from './dechrome-selection.js';

const serviceId = document.body.dataset.service;
const openQuote = initQuote(services, imageFiles, { defaultService: serviceId });
document.querySelector('.site-header').setAttribute('data-scrolled', '');
initNavigation();

const form = document.querySelector('.dechrome-config');
const fields = form.elements;
const parts = form.querySelector('.dechrome-parts');
const partOptions = [...parts.querySelectorAll('input')];
const status = form.querySelector('.dechrome-saved');
const error = form.querySelector('.dechrome-error');
const request = form.querySelector('.dechrome-quote');
const returnLink = form.querySelector('.dechrome-return');
const remove = form.querySelector('.dechrome-remove');
const fromVinyl = new URLSearchParams(location.search).get('from') === 'vinyl';
const returnUrl = new URL(returnLink.href);
const referrer = document.referrer && new URL(document.referrer);
let canGoBack = fromVinyl && referrer && history.length > 1 && referrer.origin === returnUrl.origin && referrer.pathname === returnUrl.pathname;
let committed = readDechrome();

function renderDraft(draft) {
  form.reset();
  if (!draft) return;
  fields.mode.value = draft.mode;
  fields.finish.value = draft.finish;
  for (const option of partOptions) option.checked = draft.parts.includes(option.value);
}

function currentDraft() {
  return {
    mode: fields.mode.value,
    finish: fields.finish.value,
    parts: partOptions.filter(option => option.checked).map(option => option.value),
  };
}

function savePreview() {
  history.replaceState({ ...history.state, dechromePreview: { draft: currentDraft(), base: JSON.stringify(committed) } }, '');
}

function updateControls() {
  parts.disabled = fields.mode.value !== 'selected-parts';
  parts.hidden = parts.disabled;
  error.hidden = true;
  remove.hidden = !committed;
  status.hidden = !committed;
  status.textContent = committed ? `В расчёте — ${describeDechrome(committed)}.` : '';
  const hasSelection = Boolean(fields.mode.value || fields.finish.value);
  returnLink.hidden = !fromVinyl || !hasSelection;
  request.firstElementChild.textContent = fromVinyl
    ? (hasSelection ? 'Сохранить и вернуться' : 'Вернуться к винилу')
    : actionLabel(hasSelection ? 'Запросить расчёт' : 'Запросить консультацию');
}

function showError(message) {
  error.textContent = message;
  error.hidden = false;
}

function returnToVinyl() {
  if (canGoBack) history.back();
  else location.assign(returnUrl);
}

const preview = history.state?.dechromePreview;
renderDraft(preview?.base === JSON.stringify(committed) ? preview.draft : committed);
updateControls();
form.hidden = false;
if (!fromVinyl) request.setAttribute('aria-haspopup', 'dialog');

form.addEventListener('change', () => {
  updateControls();
  savePreview();
});

window.addEventListener('pageshow', () => {
  const latest = readDechrome();
  if (JSON.stringify(latest) === JSON.stringify(committed)) return;
  committed = latest;
  renderDraft(committed);
  updateControls();
  savePreview();
});

window.addEventListener('hashchange', () => { canGoBack = false; });
returnLink.addEventListener('click', event => {
  if (!canGoBack || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  returnToVinyl();
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const draft = currentDraft();
  const selection = normalizeDechrome({ ...draft, mode: draft.mode || 'consultation' });
  if (!selection) {
    showError('Отметьте хотя бы одну деталь или выберите помощь с подбором.');
    partOptions[0].focus();
    return;
  }
  const hasSelection = Boolean(draft.mode || draft.finish);
  let saved = true;
  if (hasSelection || fromPicker) {
    saved = writeDechrome(selection);
    if (saved) {
      committed = selection;
      updateControls();
      savePreview();
    } else if (fromVinyl) {
      showError('Не получилось сохранить выбор в этой вкладке.');
      return;
    }
  }
  if (fromVinyl) {
    returnToVinyl();
    return;
  }
  const description = describeDechrome(selection);
  finishSelection(openQuote, { serviceId, selection: hasSelection ? { summary: description + '.', lines: ['Отделка — ' + description] } : undefined }, undefined, saved);
});

remove.addEventListener('click', () => {
  if (!writeDechrome(null)) {
    showError('Не получилось убрать антихром из расчёта.');
    return;
  }
  committed = null;
  renderDraft(null);
  updateControls();
  savePreview();
  if (fromVinyl) returnToVinyl();
  else {
    status.hidden = false;
    status.textContent = 'Антихром убран из расчёта.';
    fields.mode[0].focus();
  }
});
