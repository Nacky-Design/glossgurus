import { initServiceCarPreview } from './service-car-preview.js';
import { initServicePage } from './service-page.js';
import '../styles/maintenance.css';
import { actionLabel, finishSelection, fromPicker } from './selection-entry.js';
import { editorSession } from './order-store.js';
import { describeMaintenance, maintenanceQuote, readMaintenance, saveMaintenance } from './maintenance-selection.js';

const serviceId = document.body.dataset.service;
const openQuote = initServicePage(serviceId);

const form = document.querySelector('#wash-config');
const { washType } = form.elements;
const request = form.querySelector('.service-selection-request');
const related = form.querySelector('.maintenance-related');
const reviewNote = form.querySelector('.maintenance-review');
const relatedLink = form.querySelector('.maintenance-summary a');
const remove = form.querySelector('.maintenance-remove');
const status = form.querySelector('.maintenance-status');
let committed = readMaintenance();

function restoreWashType(value) {
  const selected = form.querySelector('[name="washType"]:checked');
  if (selected) selected.checked = false;
  washType.value = value;
}

function savePreview() {
  const washPreview = { value: washType.value, base: committed.washType };
  history.replaceState({ ...history.state, washPreview }, '');
}

function hasNewWashChoice() {
  return washType.value !== '' && washType.value !== committed.washType;
}

function render() {
  const { care, review } = describeMaintenance({ ...committed, washType: washType.value });
  related.hidden = !care;
  related.textContent = care ? 'В расчёте — ' + care : '';
  reviewNote.hidden = !review;
  reviewNote.textContent = review;
  remove.hidden = !care;
  relatedLink.textContent = hasNewWashChoice() ? 'Добавить уход к выбранной мойке' : (care ? 'Изменить уход' : 'Подобрать детейлинг-уход');
  const calculate = care ? 'Рассчитать мойку и уход' : 'Запросить расчёт';
  request.firstElementChild.textContent = actionLabel(washType.value && washType.value !== 'consultation' ? calculate : 'Запросить консультацию');
}

function commit(draft, target = serviceId) {
  if (!saveMaintenance(draft, target)) return false;
  committed = draft;
  render();
  savePreview();
  status.textContent = '';
  return true;
}

const legacyPreview = history.state?.washPreview;
if (typeof legacyPreview === 'string') {
  history.replaceState({ ...history.state, washPreview: { value: legacyPreview, base: committed.washType } }, '');
}

function restorePreview() {
  committed = readMaintenance();
  const preview = history.state?.washPreview;
  restoreWashType(preview?.base === committed.washType ? preview.value : committed.washType);
  status.textContent = '';
  render();
}

restorePreview();
form.hidden = false;

// Reapply the current draft after the browser has restored its form controls.
window.addEventListener('pageshow', () => requestAnimationFrame(restorePreview));

form.addEventListener('change', () => {
  render();
  savePreview();
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const draft = { ...readMaintenance(), washType: washType.value || (fromPicker ? 'consultation' : '') };
  finishSelection(openQuote, maintenanceQuote(serviceId, draft), undefined, commit(draft));
});

relatedLink.addEventListener('click', event => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !hasNewWashChoice()) return;
  if (commit({ ...readMaintenance(), washType: washType.value })) {
    if (editorSession) {
      event.preventDefault();
      editorSession.openRelated('care', true);
    }
    return;
  }
  event.preventDefault();
  status.textContent = 'Не получилось перенести мойку. Расчёт можно запросить здесь.';
});

remove.addEventListener('click', () => {
  const draft = { ...readMaintenance(), procedures: [] };
  if (!commit(draft, 'care')) {
    status.textContent = 'Не получилось обновить расчёт.';
    return;
  }
  status.textContent = 'Уход убран из расчёта.';
  request.focus();
});

initServiceCarPreview(form, serviceId);
