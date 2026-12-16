import '../styles/site.css';
import '../styles/navigation.css';
import '../styles/closing.css';
import '../styles/landing.css';
import '../styles/service-selection.css';
import '../styles/glass-protection.css';
import { createCarZonePreview } from './car-zone-preview.js';
import { services, imageFiles } from './services.js';
import { initNavigation } from './navigation.js';
import { initQuote } from './quote.js';
import { actionLabel, finishSelection, fromPicker } from './selection-entry.js';
import { describeGlassZones, protectionCoverage, protectionQuote, readProtection, saveProtection } from './protection-selection.js';

const serviceId = document.body.dataset.service;
const openQuote = initQuote(services, imageFiles, { defaultService: serviceId });
document.querySelector('.site-header').setAttribute('data-scrolled', '');
initNavigation();

const form = document.querySelector('.glass-config');
const options = [...form.querySelectorAll('[name="zone"]')];
const packageRow = form.querySelector('.glass-package');
const packageName = form.querySelector('.glass-package-name');
const headlightsNote = form.querySelector('#glass-headlights-note');
const status = form.querySelector('.glass-status');
const error = form.querySelector('.glass-error');
const request = form.querySelector('.glass-request');
const photo = document.querySelector('.glass-photo');
const diagram = createCarZonePreview('front', options.map(option => option.value));
photo.querySelector('img').replaceWith(diagram.element);
photo.querySelector('figcaption').textContent = 'Схема зон защиты. Панорама обозначена на крыше.';

let committed = readProtection();

function checkedZones() {
  return options.filter(option => option.checked).map(option => option.value);
}

function restoreZones(zones) {
  for (const option of options) option.checked = zones.includes(option.value);
}

function savePreview() {
  history.replaceState({ ...history.state, glassPreview: { zones: checkedZones(), base: JSON.stringify(committed.zones) } }, '');
}

function render() {
  for (const option of options) diagram.show(option.value, option.checked ? .68 : 0);
  const coverage = protectionCoverage(committed);
  packageRow.hidden = !coverage;
  packageName.textContent = coverage ? `В расчёте защита кузова · ${coverage.title.toLowerCase()}` : '';
  const { note } = describeGlassZones(['headlights'], coverage);
  headlightsNote.textContent = note || 'Защита наружной поверхности оптики';
  request.firstElementChild.textContent = actionLabel(checkedZones().length || coverage ? 'Рассчитать выбранное' : 'Запросить консультацию');
}

const preview = history.state?.glassPreview;
restoreZones(preview?.base === JSON.stringify(committed.zones) ? preview.zones : committed.zones);
render();
form.hidden = false;

window.addEventListener('pageshow', () => {
  const latest = readProtection();
  if (JSON.stringify(latest.zones) !== JSON.stringify(committed.zones)) restoreZones(latest.zones);
  committed = latest;
  render();
  savePreview();
});

form.addEventListener('change', () => {
  render();
  savePreview();
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const draft = { ...readProtection(), zones: checkedZones(), consultation: fromPicker };
  const saved = saveProtection(draft, serviceId);
  if (saved) {
    committed = draft;
    render();
    savePreview();
  }
  finishSelection(openQuote, protectionQuote(draft), undefined, saved);
});

form.querySelector('.glass-remove').addEventListener('click', () => {
  const draft = { ...readProtection(), packageId: '', bodyZones: [] };
  if (!saveProtection(draft, 'body-wrap')) {
    error.textContent = 'Не получилось убрать пакет из расчёта.';
    error.hidden = false;
    return;
  }
  committed = draft;
  error.hidden = true;
  render();
  savePreview();
  status.textContent = 'Пакет защиты кузова убран из расчёта.';
  request.focus();
});
