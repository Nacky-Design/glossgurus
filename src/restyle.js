import { initServicePage } from './service-page.js';
import '../styles/restyle.css';
import { actionLabel, finishSelection, fromPicker, savedSelection } from './selection-entry.js';
import { dechromeOrderSelection, describeDechrome, readDechrome } from './dechrome-selection.js';
import { setOrderItems } from './order-store.js';

const serviceId = document.body.dataset.service;
const openQuote = initServicePage(serviceId);

const vinyl = document.querySelector('#vinyl');
const form = vinyl.querySelector('.vinyl-config');
const fields = form.elements;
const customSwatch = vinyl.querySelector('.vinyl-custom-swatch');
const customControls = vinyl.querySelector('.vinyl-custom');
const customValue = vinyl.querySelector('[data-custom-value]');
const quoteLabel = vinyl.querySelector('.vinyl-quote span');
const reset = vinyl.querySelector('.vinyl-reset');
const result = vinyl.querySelector('.vinyl-result');
const dechromeToggle = vinyl.querySelector('.vinyl-extra');
const dechromeState = vinyl.querySelector('.vinyl-dechrome-state');
const dechromeLink = vinyl.querySelector('.vinyl-dechrome-link');
let dechrome = readDechrome();

for (const swatch of form.querySelectorAll('.vinyl-palette input:not([value=custom])')) {
  swatch.parentElement.style.setProperty('--swatch', swatch.value);
}

const saved = history.state?.vinylPreview ?? savedSelection(serviceId);
if (saved) {
  fields.color.value = saved.color;
  fields.custom.value = saved.custom;
  fields.finish.value = saved.finish;
  fields.coverage.value = saved.coverage;
  fields.parts.value = saved.parts;
  fields.dechrome.checked = saved.dechrome;
}

function updatePreview() {
  const color = fields.color.value;
  const finish = fields.finish.value;
  const coverage = fields.coverage.value;
  const hasCustom = color === 'custom';
  const parts = fields.parts.closest('label');
  fields.custom.disabled = !hasCustom;
  customControls.hidden = !hasCustom;
  customSwatch.style.setProperty('--swatch', fields.custom.value);
  customValue.textContent = fields.custom.value.toUpperCase();
  parts.hidden = coverage !== 'particular-parts';
  vinyl.style.setProperty('--vinyl-color', (hasCustom ? fields.custom.value : color) || '#b3b5b7');
  vinyl.dataset.finish = finish;
  vinyl.toggleAttribute('data-colored', Boolean(color));
  updateQuoteControls();
  const colorLabel = hasCustom ? customValue.textContent : form.querySelector('[name="color"]:checked')?.nextElementSibling.textContent;
  const finishLabel = form.querySelector('[name="finish"]:checked')?.nextElementSibling.textContent;
  result.textContent = [colorLabel, finishLabel].filter(Boolean).join(' · ');
}

function updateQuoteControls() {
  const hasVinylSelection = Boolean(fields.color.value || fields.finish.value || fields.coverage.value || fields.dechrome.checked);
  reset.disabled = !hasVinylSelection;
  quoteLabel.textContent = actionLabel(hasVinylSelection || dechrome ? 'Рассчитать этот вариант' : 'Запросить консультацию');
}

function savePreview() {
  const vinylPreview = {
    color: fields.color.value,
    custom: fields.custom.value,
    finish: fields.finish.value,
    coverage: fields.coverage.value,
    parts: fields.parts.value,
    dechrome: fields.dechrome.checked,
  };
  history.replaceState({ ...history.state, vinylPreview }, '');
}

function syncDechrome() {
  dechrome = readDechrome();
  if (dechrome && fields.dechrome.checked) {
    fields.dechrome.checked = false;
    savePreview();
  }
  dechromeToggle.hidden = Boolean(dechrome);
  dechromeState.hidden = !dechrome;
  dechromeState.textContent = dechrome ? `Антихром · ${describeDechrome(dechrome)}` : '';
  dechromeLink.firstElementChild.textContent = dechrome ? 'Изменить детали антихрома' : 'Выбрать детали антихрома';
  updateQuoteControls();
}

dechromeLink.addEventListener('click', event => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  history.replaceState({ ...history.state, returningFromDechrome: true }, '');
});

window.addEventListener('pageshow', () => {
  syncDechrome();
  if (!history.state?.returningFromDechrome) return;
  const { returningFromDechrome, ...state } = history.state;
  history.replaceState(state, '');
  dechromeLink.focus({ preventScroll: true });
});

form.addEventListener('input', event => {
  if (event.target !== fields.parts) updatePreview();
});
form.addEventListener('change', savePreview);
reset.addEventListener('click', () => {
  form.reset();
  updatePreview();
  savePreview();
});
customSwatch.querySelector('input').addEventListener('click', () => {
  updatePreview();
  if (typeof fields.custom.showPicker === 'function') {
    try {
      fields.custom.showPicker();
      return;
    } catch { /* Some browsers support only the input's normal activation. */ }
  }
  fields.custom.click();
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const color = form.querySelector('[name="color"]:checked');
  const finish = form.querySelector('[name="finish"]:checked');
  const parts = fields.parts.value.trim();
  const lines = [];
  if (color) {
    const label = color.value === 'custom' ? '' : color.nextElementSibling.textContent + ' ';
    const hex = color.value === 'custom' ? fields.custom.value : color.value;
    lines.push(`Ориентир по цвету — ${label}${hex.toUpperCase()}`);
  }
  if (finish) lines.push('Финиш — ' + finish.nextElementSibling.textContent);
  if (fields.coverage.value) lines.push('Объём — ' + form.querySelector('[name=coverage]:checked + span').textContent);
  if (fields.coverage.value === 'particular-parts' && parts) lines.push('Детали — ' + parts);
  const extra = dechrome ?? (fields.dechrome.checked ? { mode: 'consultation', parts: [], finish: '' } : null);
  const addedDechrome = extra && !dechrome;
  const quoteService = !fromPicker && extra && !lines.length ? 'dechrome' : serviceId;
  const work = { config: {
    color: fields.color.value,
    custom: fields.custom.value,
    finish: fields.finish.value,
    coverage: fields.coverage.value,
    parts: fields.coverage.value === 'particular-parts' ? parts : '',
    dechrome: false,
  }, lines: lines.length ? [...lines] : ['Нужна консультация'] };
  const changes = {};
  if (quoteService === serviceId) changes[serviceId] = work;
  if (addedDechrome) changes.dechrome = dechromeOrderSelection(extra);
  const saved = setOrderItems(changes);
  if (saved && addedDechrome) syncDechrome();
  if (extra) lines.push((quoteService === 'dechrome' ? 'Отделка — ' : 'Антихром — ') + describeDechrome(extra));
  finishSelection(openQuote, { serviceId: quoteService, selection: lines.length ? { summary: lines.join('. ') + '.', lines } : undefined }, undefined, saved);
});

updatePreview();
syncDechrome();
form.hidden = false;
