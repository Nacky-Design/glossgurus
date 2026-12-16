import '../styles/site.css';
import '../styles/navigation.css';
import '../styles/closing.css';
import '../styles/landing.css';
import '../styles/service-selection.css';
import { services, imageFiles } from './services.js';
import { initNavigation } from './navigation.js';
import { initQuote } from './quote.js';

const serviceId = document.body.dataset.service;
const openQuote = initQuote(services, imageFiles, { defaultService: serviceId });
document.querySelector('.site-header').setAttribute('data-scrolled', '');
initNavigation();

const form = document.querySelector('#wash-config');
const { washType } = form.elements;
const requestLabel = form.querySelector('.service-selection-request span');
const preview = history.state?.washPreview;

if (preview) washType.value = preview;

function updateRequest() {
  requestLabel.textContent = washType.value && washType.value !== 'consultation' ? 'Запросить расчёт' : 'Запросить консультацию';
}

form.addEventListener('change', () => {
  updateRequest();
  history.replaceState({ ...history.state, washPreview: washType.value }, '');
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const lines = [];
  const selected = form.querySelector('[name="washType"]:checked');
  if (washType.value === 'consultation') {
    lines.push('Запрос — помощь с выбором мойки');
  } else if (selected) {
    const label = document.getElementById(selected.getAttribute('aria-labelledby')).textContent;
    lines.push('Предпочтение — ' + label.toLowerCase(), 'Уточнить состав и стоимость мойки');
  }
  openQuote({ serviceId, selection: lines.length ? { summary: lines.join('. ') + '.', lines } : undefined });
});

updateRequest();
form.hidden = false;
