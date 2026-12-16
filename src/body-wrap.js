import '../styles/site.css';
import '../styles/navigation.css';
import '../styles/closing.css';
import '../styles/landing.css';
import '../styles/coverage.css';
import { createCarZonePreview } from './car-zone-preview.js';
import { services, imageFiles } from './services.js';
import { initNavigation } from './navigation.js';
import { initQuote } from './quote.js';
import { actionLabel, finishSelection } from './selection-entry.js';
import { bodyProtectionZones, coverageVariants as variants, describeGlassZones, protectionCoverage, protectionPackage, protectionQuote, readProtection, saveProtection } from './protection-selection.js';

const serviceId = document.body.dataset.service;
const openQuote = initQuote(services, imageFiles, { defaultService: serviceId });
document.querySelector('.site-header').setAttribute('data-scrolled', '');
initNavigation();

const section = document.querySelector('#coverage');
const controls = section.querySelector('.coverage-options');
const visual = section.querySelector('.coverage-visual > img');
const zonePicker = section.querySelector('.coverage-zones');
const zoneIds = Object.keys(bodyProtectionZones);
const diagram = createCarZonePreview('front', zoneIds);
visual.after(diagram.element);
const details = section.querySelector('.coverage-description');
const name = section.querySelector('.coverage-name');
const parts = section.querySelector('.coverage-parts');
const request = section.querySelector('.coverage-request');
const glassSelection = section.querySelector('.coverage-glass-selected');
const custom = {
  id: 'custom',
  title: 'Отдельные детали',
  description: 'Отметьте детали на схеме. Мастер уточнит границы оклейки и стоимость.',
  parts: [],
};
const committed = readProtection();
const previous = history.state?.coveragePreview;
const picked = new Set(previous?.bodyZones ?? committed.bodyZones);
let preview;

const zoneControls = zoneIds.map(id => {
  const label = document.createElement('label');
  const input = document.createElement('input');
  input.type = 'checkbox';
  input.value = id;
  input.checked = picked.has(id);
  label.append(input, bodyProtectionZones[id]);
  zonePicker.append(label);
  input.addEventListener('change', () => {
    if (input.checked) picked.add(id);
    else picked.delete(id);
    updateCustomZones();
    rememberPreview();
  });
  return input;
});

function draftChoice() {
  return preview === custom ? { packageId: '', bodyZones: [...picked] } : { packageId: preview.id, bodyZones: [] };
}

function updateCustomZones() {
  for (const input of zoneControls) diagram.show(input.value, input.checked ? .67 : 0);
  request.disabled = !picked.size;
  updateGlassSelection();
}

function rememberPreview() {
  history.replaceState({ ...history.state, coveragePreview: { id: preview.id, bodyZones: [...picked] } }, '');
}

function updateGlassSelection() {
  const { labels, note } = describeGlassZones(readProtection().zones, protectionCoverage(draftChoice()));
  const copy = [labels && 'Бронирование — ' + labels, note].filter(Boolean);
  glassSelection.textContent = copy.length ? copy.join('. ') + '.' : '';
  glassSelection.hidden = !copy.length;
}

function showPreview(variant) {
  preview = variant;
  for (const button of controls.children) {
    button.setAttribute('aria-pressed', String(button.dataset.variant === variant.id));
  }
  const individual = variant === custom;
  zonePicker.hidden = !individual;
  visual.hidden = individual;
  diagram.element.hidden = !individual;
  if (!individual) {
    visual.src = import.meta.env.BASE_URL + 'assets/coverage/' + variant.id + '.webp';
    visual.alt = `Схема оклейки BMW M4 CSL — ${variant.title}`;
  }
  name.textContent = variant.title;
  details.textContent = variant.description;
  parts.replaceChildren(...variant.parts.map(part => {
    const item = document.createElement('li');
    item.textContent = part;
    return item;
  }));
  parts.hidden = individual;
  request.disabled = false;
  request.textContent = actionLabel(individual ? 'Рассчитать выбранное' : 'Рассчитать этот пакет');
  if (individual) updateCustomZones();
  else updateGlassSelection();
}

for (const variant of [...variants, custom]) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'button button-outline';
  button.dataset.variant = variant.id;
  button.setAttribute('aria-controls', 'coverage-details');
  button.textContent = variant.title;
  button.addEventListener('click', () => {
    showPreview(variant);
    rememberPreview();
  });
  controls.append(button);
}

const initial = previous?.id ?? (typeof previous === 'string' ? previous : null) ?? (committed.bodyZones.length ? 'custom' : committed.packageId);
showPreview(initial === 'custom' ? custom : protectionPackage(initial) ?? protectionPackage('risk-areas'));
window.addEventListener('pageshow', updateGlassSelection);
request.hidden = false;
request.addEventListener('click', () => {
  const draft = { ...readProtection(), ...draftChoice() };
  finishSelection(openQuote, protectionQuote(draft), undefined, saveProtection(draft, serviceId));
});
