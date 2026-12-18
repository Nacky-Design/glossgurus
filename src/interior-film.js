import { initServiceCarPreview } from './service-car-preview.js';
import { initServicePage } from './service-page.js';
import { actionLabel, confirmService, savedSelection } from './selection-entry.js';

const serviceId = document.body.dataset.service;
const openQuote = initServicePage(serviceId);

const form = document.querySelector('#interior-film-config');
const options = [...form.querySelectorAll('[name="part"]')];
const other = form.elements.other;
const requestLabel = form.querySelector('.service-selection-request span');

const preview = history.state?.interiorFilmPreview ?? savedSelection(serviceId);
if (preview) {
  for (const option of options) option.checked = preview.parts.includes(option.value);
  other.value = preview.other;
}

function updateRequest() {
  requestLabel.textContent = actionLabel(options.some(option => option.checked) || other.value.trim()
    ? 'Запросить расчёт'
    : 'Запросить консультацию');
}

function savePreview() {
  const interiorFilmPreview = { parts: options.filter(option => option.checked).map(option => option.value), other: other.value };
  history.replaceState({ ...history.state, interiorFilmPreview }, '');
}

form.addEventListener('input', updateRequest);
form.addEventListener('change', savePreview);
form.addEventListener('submit', event => {
  event.preventDefault();
  const selected = options.filter(option => option.checked).map(option => option.nextElementSibling.firstElementChild.textContent.toLowerCase());
  const custom = other.value.trim();
  const lines = [];
  if (selected.length) lines.push('Детали — ' + selected.join(', '));
  if (custom) lines.push('Другая деталь — ' + custom);
  if (lines.length) lines.push('Проверить совместимость плёнки с деталями автомобиля');
  savePreview();
  const config = { parts: options.filter(option => option.checked).map(option => option.value), other: custom };
  confirmService(openQuote, { serviceId, selection: lines.length ? { summary: lines.join('. ') + '.', lines } : undefined }, config);
});

updateRequest();
form.hidden = false;

initServiceCarPreview(form, serviceId);
