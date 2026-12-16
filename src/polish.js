import '../styles/site.css';
import '../styles/navigation.css';
import '../styles/closing.css';
import '../styles/landing.css';
import '../styles/service-selection.css';
import '../styles/polish.css';
import { services, imageFiles } from './services.js';
import { initNavigation } from './navigation.js';
import { initQuote } from './quote.js';
import { actionLabel, confirmService, savedSelection } from './selection-entry.js';

const serviceId = document.body.dataset.service;
const openQuote = initQuote(services, imageFiles, { defaultService: serviceId });
document.querySelector('.site-header').setAttribute('data-scrolled', '');
initNavigation();

const form = document.querySelector('#polish-config');
const { goal, ceramic } = form.elements;
const requestLabel = form.querySelector('.service-selection-request span');
const preview = history.state?.polishPreview ?? savedSelection(serviceId);

if (preview) {
  goal.value = preview.goal;
  ceramic.checked = preview.ceramic;
}

function updateRequest() {
  requestLabel.textContent = actionLabel(goal.value && goal.value !== 'consultation' ? 'Запросить расчёт' : 'Запросить консультацию');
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
  const config = { goal: goal.value, ceramic: ceramic.checked };
  confirmService(openQuote, { serviceId, selection: lines.length ? { summary: lines.join('. ') + '.', lines } : undefined }, config);
});

updateRequest();
form.hidden = false;
