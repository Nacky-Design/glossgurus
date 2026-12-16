import '../styles/site.css';
import '../styles/navigation.css';
import '../styles/closing.css';
import '../styles/landing.css';
import '../styles/service-selection.css';
import '../styles/polish.css';
import { services, imageFiles } from './services.js';
import { initNavigation } from './navigation.js';
import { initQuote } from './quote.js';

const serviceId = document.body.dataset.service;
const openQuote = initQuote(services, imageFiles, { defaultService: serviceId });
document.querySelector('.site-header').setAttribute('data-scrolled', '');
initNavigation();

const form = document.querySelector('#polish-config');
const { goal, ceramic } = form.elements;
const requestLabel = form.querySelector('.service-selection-request span');
const preview = history.state?.polishPreview;

if (preview) {
  goal.value = preview.goal;
  ceramic.checked = preview.ceramic;
}

function updateRequest() {
  requestLabel.textContent = goal.value && goal.value !== 'consultation' ? 'Запросить расчёт' : 'Запросить консультацию';
}

form.addEventListener('change', () => {
  updateRequest();
  const polishPreview = { goal: goal.value, ceramic: ceramic.checked };
  history.replaceState({ ...history.state, polishPreview }, '');
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const lines = [];
  const selected = form.querySelector('[name="goal"]:checked');
  if (goal.value === 'consultation') {
    lines.push('Запрос — консультация по состоянию кузова');
  } else if (selected) {
    const label = document.getElementById(selected.getAttribute('aria-labelledby')).textContent;
    lines.push('Цель — ' + label.toLowerCase());
  }
  if (ceramic.checked) lines.push('Дополнительно — обсудить керамическое покрытие');
  openQuote({ serviceId, selection: lines.length ? { summary: lines.join('. ') + '.', lines } : undefined });
});

updateRequest();
form.hidden = false;
