import '../styles/site.css';
import '../styles/navigation.css';
import '../styles/closing.css';
import '../styles/landing.css';
import '../styles/coverage.css';
import { services, imageFiles } from './services.js';
import { initNavigation } from './navigation.js';
import { initQuote } from './quote.js';
import { actionLabel, finishSelection, fromPicker } from './selection-entry.js';
import { coverageVariants as variants, describeGlassZones, protectionPackage, protectionQuote, readProtection, saveProtection } from './protection-selection.js';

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
const glassSelection = section.querySelector('.coverage-glass-selected');
let preview;

function updateGlassSelection() {
  const { labels, note } = describeGlassZones(readProtection().zones, preview);
  const copy = [labels && 'Бронирование — ' + labels, note].filter(Boolean);
  glassSelection.textContent = copy.length ? copy.join('. ') + '.' : '';
  glassSelection.hidden = !copy.length;
}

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
  updateGlassSelection();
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

showPreview(protectionPackage(history.state?.coveragePreview ?? readProtection().packageId) ?? protectionPackage('risk-areas'));
window.addEventListener('pageshow', updateGlassSelection);
request.hidden = false;
if (fromPicker) request.textContent = actionLabel('Рассчитать этот пакет');
request.addEventListener('click', () => {
  const draft = { ...readProtection(), packageId: preview.id };
  finishSelection(openQuote, protectionQuote(draft), undefined, saveProtection(draft, serviceId));
});
