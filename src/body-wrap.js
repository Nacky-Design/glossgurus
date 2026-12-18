import { formatRussianText } from './typography.js';
import { initServicePage } from './service-page.js';
import '../styles/coverage.css';
import { bodyZoneOpacity, createCarZonePreview, detailZoneOpacity } from './car-zone-preview.js';
import { actionLabel, finishSelection } from './selection-entry.js';
import { bodyProtectionZones, coverageVariants as variants, describeGlassZones, protectionCoverage, protectionPackage, protectionQuote, readProtection, saveProtection } from './protection-selection.js';

const serviceId = document.body.dataset.service;
const openQuote = initServicePage(serviceId);

const section = document.querySelector('#coverage');
const controls = section.querySelector('.coverage-options');
const visual = section.querySelector('.coverage-visual > img');
const zonePicker = section.querySelector('.coverage-zones');
const zoneIds = Object.keys(bodyProtectionZones);
const previewZones = new Set([...zoneIds, ...variants.flatMap(variant => variant.previewZones)]);
const diagram = createCarZonePreview('front', previewZones);
diagram.element.removeAttribute('aria-hidden');
diagram.element.querySelector('img').alt = visual.alt;
visual.replaceWith(diagram.element);
const details = section.querySelector('.coverage-description');
const name = section.querySelector('.coverage-name');
const parts = section.querySelector('.coverage-parts');
const request = section.querySelector('.coverage-request');
const glassSelection = section.querySelector('.coverage-glass-selected');
const custom = {
  id: 'custom',
  title: 'Отдельные детали',
  description: 'Отметьте детали в списке. Мастер уточнит границы оклейки и стоимость.',
  parts: [],
};
const committed = readProtection();
const previous = history.state?.coveragePreview;
const picked = new Set(previous?.bodyZones ?? committed.bodyZones);
let preview;

for (const id of zoneIds) {
  const label = document.createElement('label');
  label.className = 'service-choice service-choice--row';
  const input = document.createElement('input');
  input.type = 'checkbox';
  input.value = id;
  input.checked = picked.has(id);
  label.append(input, bodyProtectionZones[id]);
  zonePicker.append(label);
  input.addEventListener('change', () => {
    if (input.checked) picked.add(id);
    else picked.delete(id);
    updateCoverageZones();
    rememberPreview();
  });
}

function draftChoice() {
  return preview === custom ? { packageId: '', bodyZones: [...picked] } : { packageId: preview.id, bodyZones: [] };
}

function updateCoverageZones() {
  const individual = preview === custom;
  const selected = individual ? picked : new Set(preview.previewZones);
  const opacity = preview.id === 'full-body' ? bodyZoneOpacity : detailZoneOpacity;
  for (const zone of previewZones) diagram.show(zone, selected.has(zone) ? opacity : 0);
  request.disabled = individual && !picked.size;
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
  name.textContent = variant.title;
  details.textContent = formatRussianText(variant.description);
  parts.replaceChildren(...variant.parts.map(part => {
    const item = document.createElement('li');
    item.textContent = part;
    return item;
  }));
  parts.hidden = individual;
  request.firstElementChild.textContent = actionLabel(individual ? 'Рассчитать выбранное' : 'Рассчитать этот пакет');
  updateCoverageZones();
}

for (const variant of [...variants, custom]) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'service-choice';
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
