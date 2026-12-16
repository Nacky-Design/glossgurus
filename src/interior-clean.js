import '../styles/site.css';
import '../styles/navigation.css';
import '../styles/closing.css';
import '../styles/landing.css';
import '../styles/interior-clean.css';
import { services, imageFiles } from './services.js';
import { initNavigation } from './navigation.js';
import { initQuote } from './quote.js';
import { actionLabel, confirmService, savedSelection } from './selection-entry.js';

const serviceId = document.body.dataset.service;
const openQuote = initQuote(services, imageFiles, { defaultService: serviceId });
document.querySelector('.site-header').setAttribute('data-scrolled', '');
initNavigation();

const form = document.querySelector('.interior-clean-config');
const scope = form.elements.scope;
const parts = form.querySelector('.interior-clean-parts');
const zones = [...parts.querySelectorAll('input')];
const error = form.querySelector('.interior-clean-error');
const requestLabel = form.querySelector('.interior-clean-request span');

const preview = history.state?.interiorCleanPreview ?? savedSelection(serviceId);
if (preview) {
  scope.value = preview.scope;
  for (const zone of zones) zone.checked = preview.parts.includes(zone.value);
}

function render() {
  parts.disabled = scope.value !== 'specific-parts';
  parts.hidden = parts.disabled;
  error.hidden = true;
  requestLabel.textContent = actionLabel(scope.value === 'whole-interior' || scope.value === 'specific-parts'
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
  const lines = [];
  if (scope.value === 'whole-interior') lines.push('Объём — весь салон');
  if (scope.value === 'specific-parts') {
    const selected = zones.filter(zone => zone.checked).map(zone => zone.nextElementSibling.textContent.toLowerCase());
    if (!selected.length) {
      error.textContent = 'Отметьте хотя бы одну зону или запросите оценку мастера.';
      error.hidden = false;
      zones[0].focus();
      return;
    }
    lines.push('Зоны — ' + selected.join(', '));
  }
  if (scope.value === 'consultation') lines.push('Запрос — оценка мастера');
  const config = { scope: scope.value, parts: scope.value === 'specific-parts' ? zones.filter(zone => zone.checked).map(zone => zone.value) : [] };
  confirmService(openQuote, { serviceId, selection: lines.length ? { summary: lines.join('. ') + '.', lines } : undefined }, config);
});

render();
form.hidden = false;
