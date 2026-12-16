import { initServicePage } from './service-page.js';
import '../styles/restyle.css';
import { actionLabel, finishSelection, fromPicker, savedSelection } from './selection-entry.js';
import { dechromeOrderSelection, describeDechrome, readDechrome } from './dechrome-selection.js';
import { editorSession, setOrderItems } from './order-store.js';

const serviceId = document.body.dataset.service;
const openQuote = initServicePage(serviceId);

const vinyl = document.querySelector('#vinyl');
const form = vinyl.querySelector('.vinyl-config');
const fields = form.elements;
const original = vinyl.querySelector('.vinyl-original');
const customValue = vinyl.querySelector('[data-custom-value]');
const quoteLabel = vinyl.querySelector('.vinyl-quote span');
const reset = vinyl.querySelector('.vinyl-reset');
const result = vinyl.querySelector('.vinyl-result p');
const dechromeToggle = vinyl.querySelector('.vinyl-extra');
const dechromeState = vinyl.querySelector('.vinyl-dechrome-state');
const dechromeLink = vinyl.querySelector('.vinyl-dechrome-link');
let dechrome = readDechrome();

for (const swatch of form.querySelectorAll('.vinyl-palette input')) {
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
if (editorSession?.photoColor) {
  fields.color.value = 'custom';
  fields.custom.value = editorSession.photoColor;
}

function updatePreview() {
  const color = fields.color.value;
  const finish = fields.finish.value;
  const coverage = fields.coverage.value;
  const hasCustom = color === 'custom';
  const parts = fields.parts.closest('label');
  fields.custom.disabled = !hasCustom;
  customValue.hidden = !hasCustom;
  customValue.textContent = fields.custom.value.toUpperCase();
  parts.hidden = coverage !== 'particular-parts';
  vinyl.style.setProperty('--vinyl-color', (hasCustom ? fields.custom.value : color) || '#b3b5b7');
  vinyl.dataset.finish = finish;
  vinyl.toggleAttribute('data-colored', Boolean(color));
  vinyl.removeAttribute('data-original');
  original.disabled = !color;
  original.setAttribute('aria-pressed', 'false');
  updateQuoteControls();
  const colorLabel = hasCustom ? customValue.textContent : form.querySelector('[name="color"]:checked')?.nextElementSibling.textContent;
  const finishLabel = form.querySelector('[name="finish"]:checked')?.nextElementSibling.textContent;
  const sample = [colorLabel, finishLabel].filter(Boolean).join(' · ');
  result.textContent = sample ? `${sample}. Сверим с образцами плёнок в студии.` : 'Цвет и финиш можно сверить на образцах в студии.';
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
  const label = dechrome ? 'Изменить' : 'Настроить';
  dechromeLink.firstElementChild.textContent = label;
  dechromeLink.setAttribute('aria-label', label + ' антихром');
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
original.addEventListener('click', () => {
  const showOriginal = vinyl.toggleAttribute('data-original');
  original.setAttribute('aria-pressed', String(showOriginal));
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
  if (fields.coverage.value) lines.push('Объём — ' + fields.coverage.selectedOptions[0].textContent);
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

const reference = vinyl.querySelector('.vinyl-reference');
const photoInput = reference.querySelector('input');
const photoLabel = reference.querySelector('.vinyl-photo-label');
const photo = reference.querySelector('.vinyl-photo');
const photoMessage = reference.querySelector('.vinyl-photo-message');
const removePhoto = reference.querySelector('.vinyl-remove-photo');
const acceptedPhotos = new Set(['image/jpeg', 'image/png', 'image/webp']);
let photoUrl;
let photoAttempt = 0;

if (editorSession?.photoUrl) {
  photo.src = editorSession.photoUrl;
  photo.hidden = false;
  reference.open = true;
  photoLabel.textContent = 'Выбрать другое фото';
  photoMessage.textContent = 'Фото из шага «Автомобиль».';
}

photoInput.addEventListener('change', async () => {
  const file = photoInput.files[0];
  if (!file) return;
  photoInput.value = '';
  const attempt = ++photoAttempt;
  if (!acceptedPhotos.has(file.type) || file.size > 15 * 1024 * 1024) {
    photoMessage.textContent = 'Выберите JPG, PNG или WebP до 15 МБ.';
    return;
  }
  const url = URL.createObjectURL(file);
  const candidate = new Image();
  candidate.src = url;
  try {
    await candidate.decode();
    if (attempt !== photoAttempt) return;
    if (photoUrl) URL.revokeObjectURL(photoUrl);
    photoUrl = url;
    photo.src = url;
    photo.hidden = false;
    removePhoto.hidden = false;
    photoLabel.textContent = 'Заменить фото';
    photoMessage.textContent = 'Фото открыто для сравнения.';
  } catch {
    if (attempt === photoAttempt) photoMessage.textContent = 'Фото не открылось. Попробуйте другой файл.';
  } finally {
    if (url !== photoUrl) URL.revokeObjectURL(url);
  }
});

removePhoto.addEventListener('click', () => {
  photoAttempt++;
  URL.revokeObjectURL(photoUrl);
  photoUrl = undefined;
  photo.removeAttribute('src');
  photo.hidden = true;
  photoLabel.textContent = 'Добавить фото';
  photoMessage.textContent = 'Фото убрано.';
  removePhoto.hidden = true;
  photoInput.focus();
});

updatePreview();
syncDechrome();
form.hidden = false;
reference.hidden = false;
original.hidden = false;
