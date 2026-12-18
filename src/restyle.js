import { initServicePage } from './service-page.js';
import '../styles/restyle.css';
import { actionLabel, finishSelection, fromPicker, savedSelection } from './selection-entry.js';
import { dechromeOrderSelection, describeDechrome, readDechrome } from './dechrome-selection.js';
import { setOrderItems } from './order-store.js';
import { initVinylPreview } from './vinyl-preview.js';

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
const renderVinylPhoto = initVinylPreview(vinyl);
const hexColor = /^#[0-9a-f]{6}$/i;
const dechromeConsultation = 'детали и финиш уточним с мастером';
let canResetDechrome = false;
let unknownColor = false;

for (const swatch of form.querySelectorAll('.vinyl-palette input:not([value=custom])')) {
  swatch.parentElement.style.setProperty('--swatch', swatch.value);
}

const saved = history.state?.vinylPreview ?? savedSelection(serviceId);
if (saved) {
  const savedColor = typeof saved.color === 'string' ? saved.color.toLowerCase() : '';
  fields.color.value = savedColor;
  if (hexColor.test(saved.custom)) fields.custom.value = saved.custom;
  if (savedColor && fields.color.value !== savedColor) {
    if (hexColor.test(savedColor)) {
      fields.color.value = 'custom';
      fields.custom.value = savedColor;
    } else {
      const selected = form.querySelector('[name="color"]:checked');
      if (selected) selected.checked = false;
      unknownColor = true;
    }
  }
  fields.finish.value = saved.finish;
  fields.coverage.value = saved.coverage;
  fields.parts.value = saved.parts;
}

function updatePreview() {
  const color = fields.color.value;
  const hasCustom = color === 'custom';
  fields.custom.disabled = !hasCustom;
  customControls.hidden = !hasCustom;
  customSwatch.style.setProperty('--swatch', fields.custom.value);
  customValue.textContent = fields.custom.value.toUpperCase();
  renderVinylPhoto({
    color,
    colorName: form.querySelector('[name="color"]:checked')?.nextElementSibling.textContent,
    finish: fields.finish.value,
    finishName: form.querySelector('[name="finish"]:checked')?.nextElementSibling.textContent,
    unknownColor,
  });
}

function updateQuoteControls() {
  fields.parts.closest('label').hidden = fields.coverage.value !== 'particular-parts';
  const hasVinylSelection = Boolean(fields.color.value || fields.finish.value || fields.coverage.value);
  reset.disabled = !hasVinylSelection && !unknownColor && !canResetDechrome;
  quoteLabel.textContent = actionLabel(hasVinylSelection || fields.dechrome.checked ? 'Рассчитать этот вариант' : 'Запросить консультацию');
}

function savePreview() {
  const vinylPreview = {
    color: fields.color.value,
    custom: fields.custom.value,
    finish: fields.finish.value,
    coverage: fields.coverage.value,
    parts: fields.parts.value,
  };
  history.replaceState({ ...history.state, vinylPreview }, '');
}

function currentDechrome() {
  const selection = readDechrome();
  const stored = savedSelection('dechrome');
  const addedFromVinyl = stored?.addedFromVinyl === true && selection?.mode === 'consultation' && !selection.finish;
  return {
    selected: Boolean(selection || stored),
    addedFromVinyl,
    description: selection && !addedFromVinyl ? describeDechrome(selection) : dechromeConsultation,
  };
}

function syncDechrome() {
  const dechrome = currentDechrome();
  fields.dechrome.checked = dechrome.selected;
  canResetDechrome = dechrome.addedFromVinyl;
  updateQuoteControls();
  return dechrome;
}

function changeDechrome() {
  const dechrome = currentDechrome();
  if (fields.dechrome.checked && !dechrome.selected) {
    const work = dechromeOrderSelection({ mode: 'consultation', parts: [], finish: '', addedFromVinyl: true });
    work.lines = ['Отделка — ' + dechromeConsultation];
    setOrderItems({ dechrome: work });
  } else if (!fields.dechrome.checked && dechrome.selected) {
    if (dechrome.addedFromVinyl || window.confirm(`В расчёте сохранён антихром (${dechrome.description}). Убрать работу вместе с её настройками?`)) {
      setOrderItems({ dechrome: null });
    }
  }
  syncDechrome();
}

window.addEventListener('pageshow', syncDechrome);

form.addEventListener('input', event => {
  const { name } = event.target;
  if (name === 'dechrome') return;
  if (name === 'parts') {
    savePreview();
    return;
  }
  if (name === 'color') unknownColor = false;
  if (name === 'color' || name === 'finish' || name === 'custom') updatePreview();
  updateQuoteControls();
});
form.addEventListener('change', event => {
  if (event.target === fields.dechrome) changeDechrome();
  else savePreview();
});
reset.addEventListener('click', () => {
  if (currentDechrome().addedFromVinyl) setOrderItems({ dechrome: null });
  form.reset();
  unknownColor = false;
  updatePreview();
  syncDechrome();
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
  const dechrome = syncDechrome();
  const quoteService = !fromPicker && dechrome.selected && !lines.length ? 'dechrome' : serviceId;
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
  const saved = setOrderItems(changes);
  if (dechrome.selected) lines.push((quoteService === 'dechrome' ? 'Отделка — ' : 'Антихром — ') + dechrome.description);
  finishSelection(openQuote, { serviceId: quoteService, selection: lines.length ? { summary: lines.join('. ') + '.', lines } : undefined }, undefined, saved);
});

updatePreview();
syncDechrome();
form.hidden = false;
