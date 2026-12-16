import '../styles/site.css';
import '../styles/navigation.css';
import '../styles/closing.css';
import '../styles/landing.css';
import '../styles/coverage.css';
import { services, imageFiles } from './services.js';
import { initNavigation } from './navigation.js';
import { initQuote } from './quote.js';
import variants from '../content/landings/body-wrap.json';

const serviceId = document.body.dataset.service;
const openQuote = initQuote(services, imageFiles, { defaultService: serviceId });
document.querySelector('.site-header').setAttribute('data-scrolled', '');
initNavigation();

const section = document.querySelector('#coverage');
const controls = section.querySelector('.coverage-options');
const visual = section.querySelector('.coverage-visual img');
const details = section.querySelector('.coverage-description');
const name = section.querySelector('.coverage-name');
const parts = section.querySelector('.coverage-parts');
const request = section.querySelector('.coverage-request');
let preview;

function showPreview(variant) {
  preview = variant;
  for (const button of controls.children) {
    button.setAttribute('aria-pressed', String(button.dataset.variant === variant.id));
  }
  visual.src = import.meta.env.BASE_URL + 'assets/coverage/' + variant.id + '.webp';
  visual.alt = `Схема оклейки BMW M4 CSL — ${variant.title}`;
  name.textContent = variant.title;
  details.textContent = variant.description;
  parts.replaceChildren(...variant.parts.map(part => {
    const item = document.createElement('li');
    item.textContent = part;
    return item;
  }));
}

for (const variant of variants) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'button button-outline';
  button.dataset.variant = variant.id;
  button.setAttribute('aria-controls', 'coverage-details');
  button.textContent = variant.title;
  button.addEventListener('click', () => {
    showPreview(variant);
    history.replaceState({ ...history.state, coveragePreview: variant.id }, '');
  });
  controls.append(button);
}

showPreview(variants.find(variant => variant.id === (history.state?.coveragePreview ?? 'risk-areas')) ?? variants[1]);
request.hidden = false;
request.addEventListener('click', () => openQuote({
  serviceId,
  selection: {
    summary: 'Выбранный пакет — ' + preview.title,
    lines: ['Пакет — ' + preview.title],
  },
}));
