import { initServiceCarPreview } from './service-car-preview.js';
import { initServicePage } from './service-page.js';
import { actionLabel, confirmService, savedSelection } from './selection-entry.js';

const serviceId = document.body.dataset.service;
const openQuote = initServicePage(serviceId);

const form = document.querySelector('.interior-clean-config');
const scope = form.elements.scope;
const parts = form.querySelector('.interior-clean-parts');
const zones = [...parts.querySelectorAll('input')];
const partsNote = form.querySelector('#cleaning-parts-note');
const request = form.querySelector('.interior-clean-request');
const scopeNotes = {
  '': 'Доступны при выборе «Отдельные зоны».',
  'whole-interior': 'Все зоны входят в выбранный объём.',
  consultation: 'Зоны уточнит мастер.',
};

const preview = history.state?.interiorCleanPreview ?? savedSelection(serviceId);
if (preview) {
  scope.value = preview.scope;
  for (const zone of zones) zone.checked = preview.parts?.includes(zone.value) ?? false;
}

function render() {
  parts.disabled = scope.value !== 'specific-parts';
  request.disabled = !parts.disabled && !zones.some(zone => zone.checked);
  partsNote.textContent = scopeNotes[scope.value] ?? (request.disabled ? 'Отметьте хотя бы одну зону.' : 'Можно выбрать несколько зон.');
  request.firstElementChild.textContent = actionLabel(scope.value === 'whole-interior' || scope.value === 'specific-parts'
    ? 'Запросить расчёт'
    : 'Запросить консультацию');
}

form.addEventListener('change', () => {
  render();
  const interiorCleanPreview = { scope: scope.value, parts: zones.filter(zone => zone.checked).map(zone => zone.value) };
  history.replaceState({ ...history.state, interiorCleanPreview }, '');
});

form.addEventListener('submit', event => {
  event.preventDefault();
  if (request.disabled) return;
  const lines = [];
  if (scope.value === 'whole-interior') lines.push('Объём — весь салон');
  if (scope.value === 'specific-parts') {
    const selected = zones.filter(zone => zone.checked).map(zone => zone.nextElementSibling.textContent.toLowerCase());
    lines.push('Зоны — ' + selected.join(', '));
  }
  if (scope.value === 'consultation') lines.push('Запрос — оценка мастера');
  const config = { scope: scope.value, parts: scope.value === 'specific-parts' ? zones.filter(zone => zone.checked).map(zone => zone.value) : [] };
  confirmService(openQuote, { serviceId, selection: lines.length ? { summary: lines.join('. ') + '.', lines } : undefined }, config);
});

render();
form.hidden = false;

initServiceCarPreview(form, serviceId);
