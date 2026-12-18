import { initServiceCarPreview } from './service-car-preview.js';
import { initServicePage } from './service-page.js';
import '../styles/dechrome.css';
import { actionLabel, finishSelection, fromPicker } from './selection-entry.js';
import { describeDechrome, normalizeDechrome, readDechrome, writeDechrome } from './dechrome-selection.js';

const serviceId = document.body.dataset.service;
const openQuote = initServicePage(serviceId);

const form = document.querySelector('.dechrome-config');
const fields = form.elements;
const parts = form.querySelector('.dechrome-parts');
const partsNote = form.querySelector('#dechrome-parts-note');
const partOptions = [...parts.querySelectorAll('input')];
const status = form.querySelector('.dechrome-saved');
const error = form.querySelector('.dechrome-error');
const request = form.querySelector('.dechrome-quote');
const remove = form.querySelector('.dechrome-remove');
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
  request.disabled = !parts.disabled && !partOptions.some(option => option.checked);
  partsNote.textContent = parts.disabled ? 'Доступны при выборе «Отдельные детали».' : 'Отметьте нужные детали.';
  error.hidden = true;
  remove.hidden = !committed;
  status.hidden = !committed;
  status.textContent = committed ? `В расчёте — ${describeDechrome(committed)}.` : '';
  const configured = (fields.mode.value && fields.mode.value !== 'consultation') || fields.finish.value;
  request.firstElementChild.textContent = actionLabel(configured ? 'Запросить расчёт' : 'Запросить консультацию');
}

function showError(message) {
  error.textContent = message;
  error.hidden = false;
}

const preview = history.state?.dechromePreview;
renderDraft(preview?.base === JSON.stringify(committed) ? preview.draft : committed);
updateControls();
form.hidden = false;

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

form.addEventListener('submit', event => {
  event.preventDefault();
  if (request.disabled) return;
  const draft = currentDraft();
  const selection = normalizeDechrome({ ...draft, mode: draft.mode || 'consultation' });
  const hasSelection = Boolean(draft.mode || draft.finish);
  let saved = true;
  if (hasSelection || fromPicker) {
    saved = writeDechrome(selection);
    if (saved) {
      committed = selection;
      updateControls();
      savePreview();
    }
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
  status.hidden = false;
  status.textContent = 'Антихром убран из расчёта.';
  fields.mode[0].focus();
});

initServiceCarPreview(form, serviceId);
